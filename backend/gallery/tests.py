import re
import zipfile
from io import BytesIO
from types import SimpleNamespace
from unittest.mock import patch

from django.conf import settings
from django.contrib.auth import get_user_model
from django.core import mail
from django.core.cache import cache
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import Client, TestCase, override_settings
from django.urls import reverse
from PIL import Image
from rest_framework.test import APIClient

from rest_framework.authtoken.models import Token

from .models import (
    CreditAccount,
    GalleryImage,
    Membership,
    NewsletterSubscriber,
    Order,
    OrderItem,
    Subscription,
)


def make_image_file(name="cartoon.png") -> SimpleUploadedFile:
    """A tiny valid PNG for uploads."""
    buf = BytesIO()
    Image.new("RGB", (8, 8), color="orange").save(buf, format="PNG")
    return SimpleUploadedFile(name, buf.getvalue(), content_type="image/png")


class GalleryApiTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_superuser(
            username="admin", email="admin@example.com", password="pass"
        )
        self.staff_client = APIClient()
        self.staff_client.force_authenticate(self.user)
        self.anon_client = APIClient()

    def create_image(self, title="Published cartoon", published=True):
        return GalleryImage.objects.create(
            title=title,
            category=GalleryImage.Category.EVERYDAY,
            image=make_image_file(),
            is_published=published,
        )

    def test_public_list_only_returns_published(self):
        self.create_image(title="visible", published=True)
        self.create_image(title="hidden", published=False)

        resp = self.anon_client.get(reverse("gallery-list"))

        self.assertEqual(resp.status_code, 200)
        titles = [item["title"] for item in resp.data["results"]]
        self.assertEqual(titles, ["visible"])

    def test_public_detail_by_uuid(self):
        img = self.create_image()

        resp = self.anon_client.get(
            reverse("gallery-detail", kwargs={"pk": img.pk})
        )

        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data["id"], str(img.pk))
        self.assertTrue(resp.data["image_url"].endswith(img.image.url))

    def test_public_detail_hides_unpublished(self):
        img = self.create_image(published=False)

        resp = self.anon_client.get(
            reverse("gallery-detail", kwargs={"pk": img.pk})
        )

        self.assertEqual(resp.status_code, 404)

    def test_anonymous_cannot_create(self):
        resp = self.anon_client.post(
            reverse("admin-gallery-list"), {"title": "nope"}, format="multipart"
        )

        # Token auth makes unauthenticated requests 401; session/basic use 403.
        self.assertIn(resp.status_code, (401, 403))

    def test_staff_can_upload_and_defaults_to_published(self):
        resp = self.staff_client.post(
            reverse("admin-gallery-list"),
            {
                "title": "New upload",
                "tag": "Test",
                "category": GalleryImage.Category.EVERYDAY,
                "image": make_image_file(),
            },
            format="multipart",
        )

        self.assertEqual(resp.status_code, 201)
        self.assertTrue(resp.data["is_published"])
        self.assertTrue(GalleryImage.objects.filter(title="New upload").exists())

    def test_staff_can_update_and_delete(self):
        img = self.create_image()
        detail_url = reverse("admin-gallery-detail", kwargs={"pk": img.pk})

        patch = self.staff_client.patch(detail_url, {"title": "Renamed"}, format="json")
        self.assertEqual(patch.status_code, 200)
        self.assertEqual(patch.data["title"], "Renamed")

        delete = self.staff_client.delete(detail_url)
        self.assertEqual(delete.status_code, 204)
        self.assertFalse(GalleryImage.objects.filter(pk=img.pk).exists())

@override_settings(STRIPE_SECRET_KEY="")
class AccountCreditApiTests(TestCase):
    """Register/login, subscribe for credits, and credit-based checkout.

    These exercise the simulated-credits path, which only exists when Stripe is
    not configured — the same state as a fresh local checkout.
    """

    def setUp(self):
        self.client = APIClient()
        self.images = [
            GalleryImage.objects.create(
                title=f"Cartoon {i}",
                category=GalleryImage.Category.EVERYDAY,
                image=make_image_file(),
            )
            for i in range(3)
        ]

    def register(self, email="user@example.com", password="password123"):
        return self.client.post(
            reverse("auth-register"),
            {"email": email, "password": password},
            format="json",
        )

    def auth(self, token):
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token}")

    def test_register_returns_token_and_zero_credits(self):
        resp = self.register()
        self.assertEqual(resp.status_code, 201)
        self.assertTrue(resp.data["token"])
        self.assertEqual(resp.data["user"]["credits"], 0)

    def test_duplicate_email_rejected(self):
        self.register()
        resp = self.register()
        self.assertEqual(resp.status_code, 400)

    def test_login_returns_token_and_credits(self):
        self.register()
        resp = self.client.post(
            reverse("auth-login"),
            {"email": "user@example.com", "password": "password123"},
            format="json",
        )
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data["user"]["credits"], 0)

    def test_login_wrong_password_rejected(self):
        self.register()
        resp = self.client.post(
            reverse("auth-login"),
            {"email": "user@example.com", "password": "wrong-password"},
            format="json",
        )
        self.assertEqual(resp.status_code, 400)

    def test_me_requires_auth(self):
        resp = self.client.get(reverse("me"))
        self.assertIn(resp.status_code, (401, 403))

    def test_subscribe_grants_plan_credits(self):
        token = self.register().data["token"]
        self.auth(token)
        resp = self.client.post(reverse("subscribe"), {"plan_size": 10}, format="json")
        self.assertEqual(resp.status_code, 201)
        # One credit per cartoon: the 10-cartoon pack grants 10 credits.
        self.assertEqual(resp.data["credits"], 10)
        me = self.client.get(reverse("me"))
        self.assertEqual(me.data["credits"], 10)

    def test_subscribe_unknown_plan_rejected(self):
        token = self.register().data["token"]
        self.auth(token)
        resp = self.client.post(reverse("subscribe"), {"plan_size": 15}, format="json")
        self.assertEqual(resp.status_code, 400)

    def test_checkout_deducts_engraved_cost(self):
        token = self.register().data["token"]
        self.auth(token)
        self.client.post(reverse("subscribe"), {"plan_size": 10}, format="json")

        resp = self.client.post(
            reverse("checkout"),
            {
                "image_ids": [str(img.id) for img in self.images],
                "engraving": True,
                "url": "acme.com",
            },
            format="json",
        )
        self.assertEqual(resp.status_code, 201)
        self.assertEqual(resp.data["order"]["engraved_url"], "acme.com")
        # One credit per cartoon — the engraving is included in the price.
        self.assertEqual(resp.data["credits"], 10 - 3)
        self.assertEqual(resp.data["order"]["credits_used"], 3)
        self.assertEqual(resp.data["order"]["image_count"], 3)
        self.assertEqual(len(resp.data["order"]["items"]), 3)
        self.assertTrue(resp.data["order"]["engraving"])

    def test_checkout_two_engraved_images_cost_two_credits(self):
        token = self.register().data["token"]
        self.auth(token)
        self.client.post(reverse("subscribe"), {"plan_size": 10}, format="json")

        resp = self.client.post(
            reverse("checkout"),
            {
                "image_ids": [str(img.id) for img in self.images[:2]],
                "engraving": True,
                "url": "acme.com",
            },
            format="json",
        )
        self.assertEqual(resp.status_code, 201)
        self.assertEqual(resp.data["order"]["credits_used"], 2)
        self.assertEqual(resp.data["credits"], 8)

    def test_checkout_costs_one_credit_per_image_whatever_the_plan(self):
        token = self.register().data["token"]
        self.auth(token)
        # A big pack grants more credits; it does not change the per-image rate.
        sub = self.client.post(reverse("subscribe"), {"plan_size": 50}, format="json")
        self.assertEqual(sub.data["credits"], 50)

        resp = self.client.post(
            reverse("checkout"),
            {
                "image_ids": [str(img.id) for img in self.images[:2]],
                "engraving": True,
                "url": "acme.com",
            },
            format="json",
        )
        self.assertEqual(resp.status_code, 201)
        # Two images cost two credits, whatever pack the credits came from.
        self.assertEqual(resp.data["order"]["credits_used"], 2)
        self.assertEqual(resp.data["credits"], 48)

    def test_checkout_cost_is_one_credit_per_cartoon(self):
        from .plans import checkout_cost

        self.assertEqual(checkout_cost(1), 1)
        self.assertEqual(checkout_cost(2), 2)
        self.assertEqual(checkout_cost(10), 10)
        self.assertEqual(checkout_cost(50), 50)

    def test_checkout_requires_url_when_engraving(self):
        token = self.register().data["token"]
        self.auth(token)
        self.client.post(reverse("subscribe"), {"plan_size": 10}, format="json")

        resp = self.client.post(
            reverse("checkout"),
            {
                "image_ids": [str(img.id) for img in self.images[:2]],
                "engraving": True,
            },
            format="json",
        )
        self.assertEqual(resp.status_code, 400)
        self.assertIn("url", resp.data)

    def test_checkout_plain_images_cost_one_credit_each(self):
        token = self.register().data["token"]
        self.auth(token)
        self.client.post(reverse("subscribe"), {"plan_size": 10}, format="json")

        resp = self.client.post(
            reverse("checkout"),
            {"image_ids": [str(img.id) for img in self.images]},
            format="json",
        )
        self.assertEqual(resp.status_code, 201)
        self.assertEqual(resp.data["order"]["credits_used"], 3)
        self.assertEqual(resp.data["credits"], 7)

    def test_an_active_member_checks_out_without_spending_credits(self):
        token = self.register().data["token"]
        self.auth(token)
        user = get_user_model().objects.get(username="user@example.com")
        Membership.objects.create(user=user, status=Membership.Status.ACTIVE)

        resp = self.client.post(
            reverse("checkout"),
            {
                "image_ids": [str(img.id) for img in self.images],
                "engraving": True,
                "url": "acme.com",
            },
            format="json",
        )
        self.assertEqual(resp.status_code, 201)
        self.assertEqual(resp.data["order"]["credits_used"], 0)
        # The balance never went negative and nothing was deducted.
        self.assertEqual(resp.data["credits"], 0)

    def test_a_canceled_membership_pays_like_everyone_else(self):
        token = self.register().data["token"]
        self.auth(token)
        user = get_user_model().objects.get(username="user@example.com")
        Membership.objects.create(user=user, status=Membership.Status.CANCELED)

        resp = self.client.post(
            reverse("checkout"),
            {"image_ids": [str(img.id) for img in self.images]},
            format="json",
        )
        self.assertEqual(resp.status_code, 400)
        self.assertEqual(resp.data["required"], 3)

    def test_me_reports_membership_state(self):
        token = self.register().data["token"]
        self.auth(token)
        me = self.client.get(reverse("me"))
        self.assertEqual(me.data["membership"]["status"], "none")
        self.assertFalse(me.data["membership"]["active"])

    def test_checkout_insufficient_credits(self):
        token = self.register().data["token"]
        self.auth(token)

        resp = self.client.post(
            reverse("checkout"),
            {"image_ids": [str(img.id) for img in self.images]},
            format="json",
        )
        self.assertEqual(resp.status_code, 400)
        self.assertEqual(resp.data["required"], 3)
        self.assertEqual(resp.data["credits"], 0)

    def test_checkout_requires_auth(self):
        resp = self.client.post(
            reverse("checkout"),
            {"image_ids": [str(img.id) for img in self.images]},
            format="json",
        )
        self.assertIn(resp.status_code, (401, 403))

    def test_checkout_rejects_unknown_image(self):
        token = self.register().data["token"]
        self.auth(token)
        self.client.post(reverse("subscribe"), {"plan_size": 10}, format="json")

        resp = self.client.post(
            reverse("checkout"),
            {"image_ids": ["00000000-0000-0000-0000-000000000000"]},
            format="json",
        )
        self.assertEqual(resp.status_code, 400)


class StripeApiTests(TestCase):
    """Stripe checkout-session creation and webhook credit granting."""

    def setUp(self):
        self.user = get_user_model().objects.create_user(
            username="stripe@example.com",
            email="stripe@example.com",
            password="password123",
        )
        CreditAccount.objects.create(user=self.user, balance=0)
        self.client = APIClient()
        self.client.force_authenticate(self.user)

    @override_settings(STRIPE_SECRET_KEY="")
    def test_config_reports_stripe_disabled_without_key(self):
        resp = APIClient().get(reverse("config"))
        self.assertEqual(resp.status_code, 200)
        self.assertFalse(resp.data["stripe_enabled"])

    @override_settings(STRIPE_SECRET_KEY="")
    def test_checkout_session_requires_stripe_config(self):
        resp = self.client.post(
            reverse("stripe-checkout-session"), {"plan_size": 10}, format="json"
        )
        self.assertEqual(resp.status_code, 400)

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy",
        STRIPE_PRICE_IDS={1: "price_single", 10: "price_ten", 50: "price_fifty"},
        FRONTEND_URL="http://localhost:5178",
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_checkout_session_returns_url(self, client_cls):
        # stripe-python returns a StripeObject, not a dict — no .get().
        client_cls.return_value.prices.retrieve.return_value = SimpleNamespace(
            to_dict=lambda: {"unit_amount": 15000, "currency": "usd"}
        )
        client_cls.return_value.checkout.sessions.create.return_value = (
            SimpleNamespace(url="https://checkout.stripe.test/session", id="cs_test_1")
        )
        resp = self.client.post(
            reverse("stripe-checkout-session"), {"plan_size": 10}, format="json"
        )
        self.assertEqual(resp.status_code, 201)
        self.assertEqual(resp.data["url"], "https://checkout.stripe.test/session")
        params = client_cls.return_value.checkout.sessions.create.call_args.args[0]
        self.assertEqual(params["metadata"]["plan_size"], "10")
        self.assertEqual(params["metadata"]["user_id"], str(self.user.id))
        # The session charges the configured Stripe Price for this plan.
        self.assertEqual(params["line_items"][0]["price"], "price_ten")
        self.assertEqual(params["line_items"][0]["quantity"], 1)
        self.assertNotIn("payment_method_types", params)
        self.assertTrue(params["integration_identifier"].startswith("nearinsanity-"))

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy",
        STRIPE_PRICE_IDS={10: "price_ten"},
        FRONTEND_URL="http://localhost:5178",
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_checkout_session_refuses_a_price_that_disagrees_with_plans(
        self, client_cls
    ):
        # The Price says $110; plans.py says $150. Charging it would repeat the
        # mistake that kept the old site from selling anything.
        client_cls.return_value.prices.retrieve.return_value = {
            "unit_amount": 11000,
            "currency": "usd",
        }
        resp = self.client.post(
            reverse("stripe-checkout-session"), {"plan_size": 10}, format="json"
        )
        self.assertEqual(resp.status_code, 500)
        self.assertIn("misconfigured", resp.data["detail"])
        client_cls.return_value.checkout.sessions.create.assert_not_called()

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy",
        STRIPE_PRICE_IDS={10: "price_ten"},
        FRONTEND_URL="http://localhost:5178",
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_checkout_session_refuses_a_non_usd_price(self, client_cls):
        client_cls.return_value.prices.retrieve.return_value = {
            "unit_amount": 15000,
            "currency": "eur",
        }
        resp = self.client.post(
            reverse("stripe-checkout-session"), {"plan_size": 10}, format="json"
        )
        self.assertEqual(resp.status_code, 500)
        client_cls.return_value.checkout.sessions.create.assert_not_called()

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy",
        STRIPE_PRICE_IDS={},
        FRONTEND_URL="http://localhost:5178",
    )
    def test_checkout_session_requires_a_configured_price(self):
        resp = self.client.post(
            reverse("stripe-checkout-session"), {"plan_size": 10}, format="json"
        )
        self.assertEqual(resp.status_code, 400)
        self.assertIn("No Stripe price", resp.data["detail"])

    @override_settings(STRIPE_WEBHOOK_SECRET="")
    def test_webhook_requires_secret(self):
        resp = APIClient().post(
            reverse("stripe-webhook"), data=b"{}", content_type="application/json"
        )
        self.assertEqual(resp.status_code, 400)

    @override_settings(STRIPE_WEBHOOK_SECRET="whsec_test")
    def test_webhook_rejects_invalid_signature(self):
        resp = APIClient().post(
            reverse("stripe-webhook"),
            data=b"{}",
            content_type="application/json",
            HTTP_STRIPE_SIGNATURE="invalid",
        )
        self.assertEqual(resp.status_code, 400)

    @override_settings(STRIPE_WEBHOOK_SECRET="whsec_test")
    @patch("gallery.views.stripe.Webhook.construct_event")
    def test_webhook_handles_stripe_object_events(self, construct):
        """stripe-python 17 returns StripeObject (no .get) — must convert."""

        class FakeStripeObject:
            def __init__(self, data):
                self._data = data

            def to_dict(self):
                return self._data

        construct.return_value = FakeStripeObject(
            {
                "type": "checkout.session.completed",
                "data": {
                    "object": {
                        "id": "cs_test_obj",
                        "amount_total": 15000,
                        "payment_status": "paid",
                        "metadata": {
                            "plan_size": "10",
                            "user_id": str(self.user.id),
                        },
                    }
                },
            }
        )
        resp = APIClient().post(
            reverse("stripe-webhook"),
            data=b"{}",
            content_type="application/json",
            HTTP_STRIPE_SIGNATURE="sig",
        )
        self.assertEqual(resp.status_code, 200)
        self.user.credit_account.refresh_from_db()
        self.assertEqual(self.user.credit_account.balance, 10)

    @override_settings(STRIPE_WEBHOOK_SECRET="whsec_test")
    @patch("gallery.views.stripe.Webhook.construct_event")
    def test_webhook_grants_credits_once(self, construct):
        construct.return_value = {
            "type": "checkout.session.completed",
            "data": {
                "object": {
                    "id": "cs_test_abc",
                    "amount_total": 15000,
                    "payment_status": "paid",
                    "metadata": {
                        "plan_size": "10",
                        "user_id": str(self.user.id),
                    },
                }
            },
        }
        client = APIClient()
        payload = b"{}"
        first = client.post(
            reverse("stripe-webhook"),
            data=payload,
            content_type="application/json",
            HTTP_STRIPE_SIGNATURE="sig",
        )
        self.assertEqual(first.status_code, 200)

        self.user.credit_account.refresh_from_db()
        self.assertEqual(self.user.credit_account.balance, 10)
        self.assertEqual(self.user.credit_account.tier, 10)

        # Duplicate delivery (Stripe retries) must not double-grant.
        second = client.post(
            reverse("stripe-webhook"),
            data=payload,
            content_type="application/json",
            HTTP_STRIPE_SIGNATURE="sig",
        )
        self.assertEqual(second.status_code, 200)
        self.user.credit_account.refresh_from_db()
        self.assertEqual(self.user.credit_account.balance, 10)


class HomepageGalleryTests(TestCase):
    """Homepage showcase: flagged images first, latest fill the rest."""

    def setUp(self):
        self.client = APIClient()

    def make(self, title, flagged=False, published=True):
        return GalleryImage.objects.create(
            title=title,
            category=GalleryImage.Category.EVERYDAY,
            image=make_image_file(),
            show_on_homepage=flagged,
            is_published=published,
        )

    def test_returns_latest_four_when_nothing_flagged(self):
        for i in range(6):
            self.make(f"Cartoon {i}")
        resp = self.client.get(reverse("gallery-homepage"))
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(len(resp.data), 4)
        # Newest first.
        self.assertEqual(
            [item["title"] for item in resp.data],
            ["Cartoon 5", "Cartoon 4", "Cartoon 3", "Cartoon 2"],
        )

    def test_flagged_first_then_latest_fill(self):
        self.make("Oldest")
        first = self.make("Flagged A", flagged=True)
        self.make("Middle")
        second = self.make("Flagged B", flagged=True)
        self.make("Newest")
        resp = self.client.get(reverse("gallery-homepage"))
        titles = [item["title"] for item in resp.data]
        self.assertEqual(len(titles), 4)
        self.assertIn("Flagged A", titles)
        self.assertIn("Flagged B", titles)
        # Flagged images lead.
        self.assertEqual(set(titles[:2]), {"Flagged A", "Flagged B"})
        # Remaining slots are the newest non-flagged.
        self.assertEqual(set(titles[2:]), {"Newest", "Middle"})
        self.assertEqual(resp.data[0]["id"], str(second.id))

    def test_unpublished_flagged_excluded(self):
        self.make("Hidden flagged", flagged=True, published=False)
        self.make("Visible")
        resp = self.client.get(reverse("gallery-homepage"))
        titles = [item["title"] for item in resp.data]
        self.assertNotIn("Hidden flagged", titles)
        self.assertIn("Visible", titles)

    def test_flag_exposed_in_serializer(self):
        self.make("Flagged", flagged=True)
        resp = self.client.get(reverse("gallery-list"))
        self.assertTrue(resp.data["results"][0]["show_on_homepage"])


class HeroGalleryTests(TestCase):
    """Hero endpoint returns only the newest flagged published image."""

    def setUp(self):
        self.client = APIClient()

    def make(self, title, hero=False, published=True):
        return GalleryImage.objects.create(
            title=title,
            category=GalleryImage.Category.EVERYDAY,
            image=make_image_file(),
            show_in_hero=hero,
            is_published=published,
        )

    def test_empty_when_nothing_flagged(self):
        self.make("Plain")
        resp = self.client.get(reverse("gallery-hero"))
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data, [])

    def test_flagged_returned_newest_first(self):
        first = self.make("First flagged", hero=True)
        latest = self.make("Second flagged", hero=True)
        resp = self.client.get(reverse("gallery-hero"))
        self.assertEqual(len(resp.data), 2)
        self.assertEqual(resp.data[0]["id"], str(latest.id))
        self.assertEqual(resp.data[1]["id"], str(first.id))

    def test_returns_at_most_three_flagged(self):
        for i in range(5):
            self.make(f"Flagged {i}", hero=True)
        resp = self.client.get(reverse("gallery-hero"))
        self.assertEqual(len(resp.data), 3)
        self.assertEqual(
            [item["title"] for item in resp.data],
            ["Flagged 4", "Flagged 3", "Flagged 2"],
        )

    def test_unpublished_flagged_excluded(self):
        self.make("Hidden", hero=True, published=False)
        resp = self.client.get(reverse("gallery-hero"))
        self.assertEqual(resp.data, [])

    def test_flag_exposed_in_serializer(self):
        self.make("Flagged", hero=True)
        resp = self.client.get(reverse("gallery-list"))
        self.assertTrue(resp.data["results"][0]["show_in_hero"])


class StatsApiTests(TestCase):
    """The staff dashboard counts endpoint."""

    def setUp(self):
        User = get_user_model()
        self.staff = User.objects.create_user(
            username="staff@example.com",
            email="staff@example.com",
            password="password123",
            is_staff=True,
        )
        self.customer = User.objects.create_user(
            username="customer@example.com",
            email="customer@example.com",
            password="password123",
        )
        self.staff_token = Token.objects.create(user=self.staff)
        self.customer_token = Token.objects.create(user=self.customer)
        GalleryImage.objects.create(
            title="Published",
            category=GalleryImage.Category.EVERYDAY,
            image=make_image_file(),
        )
        GalleryImage.objects.create(
            title="Draft",
            category=GalleryImage.Category.EVERYDAY,
            image=make_image_file(),
            is_published=False,
        )
        Subscription.objects.create(
            user=self.customer,
            plan_size=10,
            amount=150,
            credits_granted=10,
        )

    def test_staff_can_read_counts(self):
        client = APIClient()
        client.credentials(HTTP_AUTHORIZATION=f"Token {self.staff_token.key}")
        resp = client.get(reverse("stats"))
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data["gallery_images"], 2)
        self.assertEqual(resp.data["published_gallery_images"], 1)
        self.assertEqual(resp.data["users"], 2)
        self.assertEqual(resp.data["subscriptions"], 1)

    def test_customer_is_forbidden(self):
        client = APIClient()
        client.credentials(HTTP_AUTHORIZATION=f"Token {self.customer_token.key}")
        self.assertEqual(client.get(reverse("stats")).status_code, 403)

    def test_anonymous_is_unauthorized(self):
        self.assertEqual(APIClient().get(reverse("stats")).status_code, 401)


class AdminCsrfTests(TestCase):
    """The Django admin has to work when it is reached through a proxy.

    Behind nginx the browser's Origin header keeps the front-end port while the
    proxied Host header may not, so Django's CSRF check compares two different
    strings. Every origin the admin is served from must be trusted, or the
    login page fails with "CSRF verification failed".
    """

    def _csrf_token(self, client: Client, host: str) -> str:
        page = client.get("/admin/login/", HTTP_HOST=host)
        return page.cookies["csrftoken"].value

    def test_admin_login_accepts_a_trusted_proxy_origin(self):
        origin = settings.CSRF_TRUSTED_ORIGINS[0]
        client = Client(enforce_csrf_checks=True)
        token = self._csrf_token(client, "localhost")
        resp = client.post(
            "/admin/login/",
            {
                "username": "nobody@example.com",
                "password": "wrong-password",
                "csrfmiddlewaretoken": token,
                "next": "/admin/",
            },
            HTTP_HOST="localhost",
            HTTP_ORIGIN=origin,
        )
        self.assertEqual(resp.status_code, 200)
        self.assertNotIn(b"CSRF verification failed", resp.content)

    def test_admin_login_still_rejects_an_untrusted_origin(self):
        client = Client(enforce_csrf_checks=True)
        token = self._csrf_token(client, "localhost")
        resp = client.post(
            "/admin/login/",
            {
                "username": "nobody@example.com",
                "password": "wrong-password",
                "csrfmiddlewaretoken": token,
                "next": "/admin/",
            },
            HTTP_HOST="localhost",
            HTTP_ORIGIN="http://attacker.example",
        )
        self.assertEqual(resp.status_code, 403)
        self.assertIn(b"CSRF verification failed", resp.content)


class MembershipApiTests(TestCase):
    """All-Access membership: subscription checkout and lifecycle sync."""

    def setUp(self):
        self.user = get_user_model().objects.create_user(
            username="member@example.com",
            email="member@example.com",
            password="password123",
        )
        CreditAccount.objects.create(user=self.user, balance=0)
        self.client = APIClient()
        self.client.force_authenticate(self.user)

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy",
        STRIPE_PRICE_IDS={"membership": "price_member"},
        FRONTEND_URL="http://localhost:5178",
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_membership_session_uses_subscription_mode(self, client_cls):
        client_cls.return_value.prices.retrieve.return_value = SimpleNamespace(
            to_dict=lambda: {
                "unit_amount": 2500,
                "currency": "usd",
                "type": "recurring",
                "recurring": {"interval": "month"},
            }
        )
        client_cls.return_value.checkout.sessions.create.return_value = (
            SimpleNamespace(url="https://checkout.stripe.test/sub", id="cs_sub_1")
        )
        resp = self.client.post(reverse("stripe-membership-session"), format="json")
        self.assertEqual(resp.status_code, 201)
        params = client_cls.return_value.checkout.sessions.create.call_args.args[0]
        self.assertEqual(params["mode"], "subscription")
        self.assertEqual(params["line_items"][0]["price"], "price_member")
        # The subscription carries the user id, because the lifecycle events
        # that follow are the ones that actually create the membership.
        self.assertEqual(
            params["subscription_data"]["metadata"]["user_id"], str(self.user.id)
        )

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy",
        STRIPE_PRICE_IDS={"membership": "price_member"},
        FRONTEND_URL="http://localhost:5178",
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_membership_session_refuses_a_one_off_price(self, client_cls):
        client_cls.return_value.prices.retrieve.return_value = SimpleNamespace(
            to_dict=lambda: {
                "unit_amount": 2500,
                "currency": "usd",
                "type": "one_time",
                "recurring": None,
            }
        )
        resp = self.client.post(reverse("stripe-membership-session"), format="json")
        self.assertEqual(resp.status_code, 500)
        client_cls.return_value.checkout.sessions.create.assert_not_called()

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy",
        STRIPE_PRICE_IDS={"membership": "price_member"},
        FRONTEND_URL="http://localhost:5178",
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_membership_session_refuses_a_price_that_disagrees_with_plans(
        self, client_cls
    ):
        client_cls.return_value.prices.retrieve.return_value = SimpleNamespace(
            to_dict=lambda: {
                "unit_amount": 9900,
                "currency": "usd",
                "type": "recurring",
                "recurring": {"interval": "month"},
            }
        )
        resp = self.client.post(reverse("stripe-membership-session"), format="json")
        self.assertEqual(resp.status_code, 500)
        client_cls.return_value.checkout.sessions.create.assert_not_called()

    def _send_subscription_event(self, event_type: str, **overrides):
        payload = {
            "id": "sub_test_1",
            "customer": "cus_test_1",
            "status": "active",
            "current_period_end": 1798761600,
            "cancel_at_period_end": False,
            "metadata": {"user_id": str(self.user.id)},
        }
        payload.update(overrides)
        event = {"type": event_type, "data": {"object": payload}}
        with override_settings(STRIPE_WEBHOOK_SECRET="whsec_test"):
            with patch(
                "gallery.views.stripe.Webhook.construct_event", return_value=event
            ):
                return APIClient().post(
                    reverse("stripe-webhook"),
                    data=b"{}",
                    content_type="application/json",
                    HTTP_STRIPE_SIGNATURE="sig",
                )

    def test_webhook_activates_a_membership(self):
        resp = self._send_subscription_event("customer.subscription.created")
        self.assertEqual(resp.status_code, 200)
        membership = Membership.objects.get(user=self.user)
        self.assertEqual(membership.status, Membership.Status.ACTIVE)
        self.assertTrue(membership.is_active)
        self.assertEqual(membership.stripe_subscription_id, "sub_test_1")
        self.assertEqual(membership.stripe_customer_id, "cus_test_1")

    def test_webhook_marks_a_failed_payment_as_past_due(self):
        self._send_subscription_event("customer.subscription.created")
        self._send_subscription_event(
            "customer.subscription.updated", status="past_due"
        )
        membership = Membership.objects.get(user=self.user)
        self.assertEqual(membership.status, Membership.Status.PAST_DUE)
        self.assertFalse(membership.is_active)

    def test_webhook_cancels_a_membership(self):
        self._send_subscription_event("customer.subscription.created")
        self._send_subscription_event("customer.subscription.deleted")
        membership = Membership.objects.get(user=self.user)
        self.assertEqual(membership.status, Membership.Status.CANCELED)
        self.assertFalse(membership.is_active)

    def test_webhook_ignores_a_subscription_without_a_user(self):
        resp = self._send_subscription_event(
            "customer.subscription.created", metadata={}
        )
        self.assertEqual(resp.status_code, 200)
        self.assertFalse(Membership.objects.filter(user=self.user).exists())

    @override_settings(STRIPE_SECRET_KEY="sk_test_dummy", FRONTEND_URL="http://x.test")
    def test_portal_requires_a_membership(self):
        resp = self.client.post(reverse("stripe-portal"), format="json")
        self.assertEqual(resp.status_code, 400)

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy", FRONTEND_URL="http://localhost:5178"
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_portal_returns_a_manage_url(self, client_cls):
        Membership.objects.create(
            user=self.user,
            status=Membership.Status.ACTIVE,
            stripe_customer_id="cus_test_1",
        )
        client_cls.return_value.billing_portal.sessions.create.return_value = (
            SimpleNamespace(url="https://billing.stripe.test/session")
        )
        resp = self.client.post(reverse("stripe-portal"), format="json")
        self.assertEqual(resp.status_code, 201)
        self.assertEqual(resp.data["url"], "https://billing.stripe.test/session")
        params = (
            client_cls.return_value.billing_portal.sessions.create.call_args.args[0]
        )
        self.assertEqual(params["customer"], "cus_test_1")


class NewsletterApiTests(TestCase):
    """Public newsletter signup — the replacement for the mailto: handoff."""

    def setUp(self):
        # Throttle history lives in the cache and is shared between tests.
        cache.clear()
        self.client = APIClient()

    def signup(self, email="fan@example.com", **extra):
        return self.client.post(
            reverse("newsletter"), {"email": email, **extra}, format="json"
        )

    def test_signup_stores_the_address(self):
        resp = self.signup("Fan@Example.com")
        self.assertEqual(resp.status_code, 201)
        self.assertTrue(resp.data["subscribed"])
        # Stored lowercased so one person cannot be on the list twice.
        self.assertTrue(
            NewsletterSubscriber.objects.filter(email="fan@example.com").exists()
        )

    def test_signup_is_idempotent(self):
        self.signup()
        resp = self.signup()
        self.assertEqual(resp.status_code, 201)
        self.assertEqual(NewsletterSubscriber.objects.count(), 1)

    def test_signup_rejects_an_invalid_email(self):
        resp = self.signup("not-an-email")
        self.assertEqual(resp.status_code, 400)
        self.assertEqual(NewsletterSubscriber.objects.count(), 0)

    def test_signup_reactivates_an_unsubscribed_address(self):
        NewsletterSubscriber.objects.create(email="gone@example.com", is_active=False)
        resp = self.signup("gone@example.com")
        self.assertEqual(resp.status_code, 201)
        subscriber = NewsletterSubscriber.objects.get(email="gone@example.com")
        self.assertTrue(subscriber.is_active)

    def test_signup_needs_no_account(self):
        resp = APIClient().post(
            reverse("newsletter"), {"email": "anon@example.com"}, format="json"
        )
        self.assertEqual(resp.status_code, 201)


class GuestCheckoutTests(TestCase):
    """Buying a pack without registering first."""

    def setUp(self):
        cache.clear()
        self.client = APIClient()

    def guest_session(self, **overrides):
        session = {
            "id": "cs_test_guest",
            "payment_status": "paid",
            "amount_total": 15000,
            "customer_details": {"email": "Guest@Example.com"},
            "metadata": {"plan_size": "10", "guest": "1"},
        }
        session.update(overrides)
        return session

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy",
        STRIPE_PRICE_IDS={1: "price_single", 10: "price_ten", 50: "price_fifty"},
        FRONTEND_URL="http://localhost:5178",
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_guest_checkout_needs_no_account(self, client_cls):
        client_cls.return_value.prices.retrieve.return_value = {
            "unit_amount": 15000,
            "currency": "usd",
        }
        client_cls.return_value.checkout.sessions.create.return_value = SimpleNamespace(
            url="https://checkout.stripe.test/guest", id="cs_test_guest"
        )
        resp = self.client.post(
            reverse("stripe-guest-checkout-session"), {"plan_size": 10}, format="json"
        )
        self.assertEqual(resp.status_code, 201)
        self.assertEqual(resp.data["url"], "https://checkout.stripe.test/guest")

        params = client_cls.return_value.checkout.sessions.create.call_args.args[0]
        self.assertEqual(params["metadata"]["guest"], "1")
        self.assertNotIn("user_id", params["metadata"])
        # Stripe substitutes the session id on the way back.
        self.assertIn("{CHECKOUT_SESSION_ID}", params["success_url"])

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy",
        STRIPE_PRICE_IDS={10: "price_ten"},
        FRONTEND_URL="http://localhost:5178",
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_guest_checkout_refuses_a_mismatched_price(self, client_cls):
        client_cls.return_value.prices.retrieve.return_value = {
            "unit_amount": 11000,
            "currency": "usd",
        }
        resp = self.client.post(
            reverse("stripe-guest-checkout-session"), {"plan_size": 10}, format="json"
        )
        self.assertEqual(resp.status_code, 500)
        client_cls.return_value.checkout.sessions.create.assert_not_called()

    @override_settings(STRIPE_SECRET_KEY="")
    def test_guest_checkout_requires_stripe(self):
        resp = self.client.post(
            reverse("stripe-guest-checkout-session"), {"plan_size": 10}, format="json"
        )
        self.assertEqual(resp.status_code, 400)

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy", FRONTEND_URL="http://localhost:5178"
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_claim_creates_the_account_and_grants_credits(self, client_cls):
        client_cls.return_value.checkout.sessions.retrieve.return_value = (
            self.guest_session()
        )
        resp = self.client.post(
            reverse("stripe-claim"), {"session_id": "cs_test_guest"}, format="json"
        )
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data["status"], "claimed")
        self.assertEqual(resp.data["email"], "guest@example.com")
        self.assertEqual(resp.data["credits"], 10)
        self.assertTrue(resp.data["token"])

        user = get_user_model().objects.get(username="guest@example.com")
        self.assertFalse(user.has_usable_password())
        self.assertEqual(user.credit_account.balance, 10)

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy", FRONTEND_URL="http://localhost:5178"
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_claim_only_works_once(self, client_cls):
        client_cls.return_value.checkout.sessions.retrieve.return_value = (
            self.guest_session()
        )
        first = self.client.post(
            reverse("stripe-claim"), {"session_id": "cs_test_guest"}, format="json"
        )
        self.assertEqual(first.status_code, 200)

        second = self.client.post(
            reverse("stripe-claim"), {"session_id": "cs_test_guest"}, format="json"
        )
        self.assertEqual(second.status_code, 409)
        self.assertEqual(second.data["status"], "already_claimed")

        user = get_user_model().objects.get(username="guest@example.com")
        self.assertEqual(user.credit_account.balance, 10)  # granted once

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy", FRONTEND_URL="http://localhost:5178"
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_claim_never_hands_a_token_to_an_existing_account(self, client_cls):
        existing = get_user_model().objects.create_user(
            username="guest@example.com",
            email="guest@example.com",
            password="password123",
        )
        CreditAccount.objects.create(user=existing, balance=0)
        client_cls.return_value.checkout.sessions.retrieve.return_value = (
            self.guest_session()
        )
        resp = self.client.post(
            reverse("stripe-claim"), {"session_id": "cs_test_guest"}, format="json"
        )
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data["status"], "existing_account")
        self.assertNotIn("token", resp.data)
        # The money still turns into credits on the account they own.
        existing.credit_account.refresh_from_db()
        self.assertEqual(existing.credit_account.balance, 10)

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy", FRONTEND_URL="http://localhost:5178"
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_claim_waits_for_an_unpaid_session(self, client_cls):
        client_cls.return_value.checkout.sessions.retrieve.return_value = (
            self.guest_session(payment_status="unpaid")
        )
        resp = self.client.post(
            reverse("stripe-claim"), {"session_id": "cs_test_guest"}, format="json"
        )
        self.assertEqual(resp.status_code, 202)
        self.assertEqual(resp.data["status"], "pending")
        self.assertFalse(
            get_user_model().objects.filter(username="guest@example.com").exists()
        )

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy", FRONTEND_URL="http://localhost:5178"
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_claim_ignores_a_signed_in_checkout(self, client_cls):
        session = self.guest_session()
        session["metadata"] = {"plan_size": "10", "user_id": "someone"}
        client_cls.return_value.checkout.sessions.retrieve.return_value = session
        resp = self.client.post(
            reverse("stripe-claim"), {"session_id": "cs_test_guest"}, format="json"
        )
        self.assertEqual(resp.status_code, 400)

    @override_settings(
        STRIPE_SECRET_KEY="sk_test_dummy", FRONTEND_URL="http://localhost:5178"
    )
    @patch("gallery.views.stripe.StripeClient")
    def test_claim_then_set_password_allows_a_normal_login(self, client_cls):
        client_cls.return_value.checkout.sessions.retrieve.return_value = (
            self.guest_session()
        )
        claimed = self.client.post(
            reverse("stripe-claim"), {"session_id": "cs_test_guest"}, format="json"
        )
        token = claimed.data["token"]

        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token}")
        resp = self.client.post(
            reverse("auth-set-password"), {"password": "a-good-password"}, format="json"
        )
        self.assertEqual(resp.status_code, 200)

        self.client.credentials()  # back to anonymous
        login = self.client.post(
            reverse("auth-login"),
            {"email": "guest@example.com", "password": "a-good-password"},
            format="json",
        )
        self.assertEqual(login.status_code, 200)
        self.assertEqual(login.data["user"]["credits"], 10)

    @override_settings(STRIPE_WEBHOOK_SECRET="whsec_test")
    @patch("gallery.views.stripe.Webhook.construct_event")
    def test_webhook_creates_the_account_for_a_guest_session(self, construct):
        """The webhook usually lands before the buyer's claim does."""
        construct.return_value = {
            "type": "checkout.session.completed",
            "data": {"object": self.guest_session()},
        }
        resp = APIClient().post(
            reverse("stripe-webhook"),
            data=b"{}",
            content_type="application/json",
            HTTP_STRIPE_SIGNATURE="sig",
        )
        self.assertEqual(resp.status_code, 200)

        user = get_user_model().objects.get(username="guest@example.com")
        self.assertEqual(user.credit_account.balance, 10)
        self.assertFalse(user.has_usable_password())

        # And the claim can still hand out the token afterwards.
        with override_settings(STRIPE_SECRET_KEY="sk_test_dummy"), patch(
            "gallery.views.stripe.StripeClient"
        ) as client_cls:
            client_cls.return_value.checkout.sessions.retrieve.return_value = (
                self.guest_session()
            )
            claimed = APIClient().post(
                reverse("stripe-claim"), {"session_id": "cs_test_guest"}, format="json"
            )
        self.assertEqual(claimed.status_code, 200)
        self.assertEqual(claimed.data["credits"], 10)  # not double-granted


@override_settings(STRIPE_SECRET_KEY="sk_test_dummy")
class SimulatedPaymentGuardTests(TestCase):
    """The free-credits endpoint must be unreachable once Stripe is live."""

    def test_subscribe_refuses_when_stripe_is_configured(self):
        user = get_user_model().objects.create_user(
            username="paid@example.com", email="paid@example.com", password="password123"
        )
        CreditAccount.objects.create(user=user, balance=0)
        client = APIClient()
        client.force_authenticate(user)
        resp = client.post(reverse("subscribe"), {"plan_size": 50}, format="json")
        self.assertEqual(resp.status_code, 400)
        user.credit_account.refresh_from_db()
        self.assertEqual(user.credit_account.balance, 0)
        self.assertFalse(Subscription.objects.exists())


@override_settings(
    STRIPE_SECRET_KEY="sk_test_dummy",
    FRONTEND_URL="http://localhost:5178",
    EMAIL_HOST="smtp.example.com",
    EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend",
    DEFAULT_FROM_EMAIL="info@nearinsanity.test",
)
class GuestWelcomeEmailTests(TestCase):
    """The email is the only way back in for a guest buyer, so test the chain."""

    def setUp(self):
        cache.clear()
        mail.outbox = []
        self.client = APIClient()

    def guest_session(self):
        return {
            "id": "cs_test_guest",
            "payment_status": "paid",
            "amount_total": 15000,
            "customer_details": {"email": "guest@example.com"},
            "metadata": {"plan_size": "10", "guest": "1"},
        }

    def claim(self):
        with patch("gallery.views.stripe.StripeClient") as client_cls:
            client_cls.return_value.checkout.sessions.retrieve.return_value = (
                self.guest_session()
            )
            return self.client.post(
                reverse("stripe-claim"),
                {"session_id": "cs_test_guest"},
                format="json",
            )

    def test_guest_purchase_emails_a_sign_in_link(self):
        resp = self.claim()
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(resp.data["welcome_email_sent"])

        self.assertEqual(len(mail.outbox), 1)
        message = mail.outbox[0]
        self.assertEqual(message.to, ["guest@example.com"])
        self.assertEqual(message.from_email, "info@nearinsanity.test")
        self.assertIn("10 credits", message.body)
        self.assertIn("/signin?reset=", message.body)
        # The gallery link is how they actually spend the credits.
        self.assertIn("http://localhost:5178/gallery", message.body)

    def test_the_emailed_link_sets_a_password_and_signs_in(self):
        self.claim()
        link = re.search(r"http\S+/signin\?reset=\S+", mail.outbox[0].body).group(0)
        uid, token = link.split("reset=", 1)[1].split(".", 1)

        resp = APIClient().post(
            reverse("auth-set-password-with-token"),
            {"uid": uid, "token": token, "password": "brand-new-pass"},
            format="json",
        )
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(resp.data["token"])
        self.assertEqual(resp.data["user"]["credits"], 10)

        # The link is single-use: changing the password invalidates the token.
        again = APIClient().post(
            reverse("auth-set-password-with-token"),
            {"uid": uid, "token": token, "password": "another-password"},
            format="json",
        )
        self.assertEqual(again.status_code, 400)

        login = APIClient().post(
            reverse("auth-login"),
            {"email": "guest@example.com", "password": "brand-new-pass"},
            format="json",
        )
        self.assertEqual(login.status_code, 200)

    def test_a_tampered_link_is_refused(self):
        self.claim()
        link = re.search(r"http\S+/signin\?reset=\S+", mail.outbox[0].body).group(0)
        uid, token = link.split("reset=", 1)[1].split(".", 1)

        resp = APIClient().post(
            reverse("auth-set-password-with-token"),
            {"uid": uid, "token": token + "x", "password": "brand-new-pass"},
            format="json",
        )
        self.assertEqual(resp.status_code, 400)

    @override_settings(EMAIL_HOST="")
    def test_without_smtp_the_email_is_not_promised(self):
        mail.outbox = []
        resp = self.claim()
        self.assertEqual(resp.status_code, 200)
        self.assertFalse(resp.data["welcome_email_sent"])
        self.assertEqual(len(mail.outbox), 0)

    @override_settings(EMAIL_HOST="")
    def test_an_existing_account_gets_no_welcome_email(self):
        user = get_user_model().objects.create_user(
            username="guest@example.com",
            email="guest@example.com",
            password="password123",
        )
        CreditAccount.objects.create(user=user, balance=0)
        mail.outbox = []
        resp = self.claim()
        self.assertEqual(resp.data["status"], "existing_account")
        self.assertEqual(len(mail.outbox), 0)


class LibraryApiTests(TestCase):
    """What an account already owns: listing, downloads, and the buy guard."""

    def setUp(self):
        self.user = get_user_model().objects.create_user(
            username="owner@example.com",
            email="owner@example.com",
            password="password123",
        )
        self.account = CreditAccount.objects.create(user=self.user, balance=5)
        self.owned = GalleryImage.objects.create(
            title="Already bought",
            category=GalleryImage.Category.EVERYDAY,
            image=make_image_file("owned.png"),
        )
        self.fresh = GalleryImage.objects.create(
            title="Not bought yet",
            category=GalleryImage.Category.EVERYDAY,
            image=make_image_file("fresh.png"),
        )
        order = Order.objects.create(
            user=self.user,
            image_count=1,
            engraving=True,
            engraved_url="acme.com",
            credits_used=1,
            amount=1,
        )
        OrderItem.objects.create(order=order, image=self.owned)
        self.client = APIClient()
        self.client.force_authenticate(self.user)

    def test_library_requires_auth(self):
        resp = APIClient().get(reverse("library"))
        self.assertIn(resp.status_code, (401, 403))

    def test_library_lists_only_owned_cartoons(self):
        resp = self.client.get(reverse("library"))
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data["count"], 1)
        self.assertEqual(resp.data["items"][0]["id"], str(self.owned.id))
        self.assertTrue(resp.data["items"][0]["download_url"].endswith("/download/"))

    def test_download_returns_an_attachment(self):
        resp = self.client.get(reverse("library-download", args=[self.owned.id]))
        self.assertEqual(resp.status_code, 200)
        self.assertIn("attachment", resp["Content-Disposition"])
        self.assertIn("already-bought", resp["Content-Disposition"])

    def test_download_refuses_an_unowned_cartoon(self):
        resp = self.client.get(reverse("library-download", args=[self.fresh.id]))
        self.assertEqual(resp.status_code, 404)

    def test_download_all_bundles_the_library(self):
        resp = self.client.get(reverse("library-download-all"))
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp["Content-Type"], "application/zip")
        payload = b"".join(resp.streaming_content)
        with zipfile.ZipFile(BytesIO(payload)) as archive:
            self.assertEqual(len(archive.namelist()), 1)
            self.assertIn("already-bought", archive.namelist()[0])

    def test_download_all_is_empty_without_purchases(self):
        self.user.orders.all().delete()
        resp = self.client.get(reverse("library-download-all"))
        self.assertEqual(resp.status_code, 404)

    def test_gallery_marks_owned_cartoons_for_the_signed_in_user(self):
        resp = self.client.get(reverse("gallery-list"))
        rows = {row["id"]: row["owned"] for row in resp.data["results"]}
        self.assertTrue(rows[str(self.owned.id)])
        self.assertFalse(rows[str(self.fresh.id)])

    def test_gallery_never_marks_owned_for_anonymous_visitors(self):
        resp = APIClient().get(reverse("gallery-list"))
        self.assertTrue(all(row["owned"] is False for row in resp.data["results"]))

    def test_checkout_refuses_a_cartoon_already_owned(self):
        resp = self.client.post(
            reverse("checkout"),
            {"image_ids": [str(self.owned.id)], "engraving": True, "url": "acme.com"},
            format="json",
        )
        self.assertEqual(resp.status_code, 400)
        self.assertIn("already in your library", resp.data["detail"])
        self.assertEqual(resp.data["owned_ids"], [str(self.owned.id)])
        self.account.refresh_from_db()
        self.assertEqual(self.account.balance, 5)  # nothing was spent

    def test_checkout_still_sells_an_unowned_cartoon(self):
        resp = self.client.post(
            reverse("checkout"),
            {"image_ids": [str(self.fresh.id)], "engraving": True, "url": "acme.com"},
            format="json",
        )
        self.assertEqual(resp.status_code, 201)
        self.account.refresh_from_db()
        self.assertEqual(self.account.balance, 4)

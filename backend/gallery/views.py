from __future__ import annotations

import logging
import tempfile
import zipfile

from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.auth.tokens import default_token_generator
from django.http import FileResponse
from django.shortcuts import get_object_or_404
from django.utils.encoding import force_str
from django.utils.http import urlsafe_base64_decode
from rest_framework import generics, viewsets
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import GalleryImage, OrderItem, Subscription
from .serializers import AdminGalleryImageSerializer, GalleryImageSerializer

logger = logging.getLogger(__name__)


def _owned_image_ids(user) -> set:
    """IDs of the cartoons this account has already bought."""
    return set(
        OrderItem.objects.filter(order__user=user).values_list("image_id", flat=True)
    )


class GalleryListView(generics.ListAPIView):
    """Public, read-only list of published gallery images.

    Signed-in callers also get `owned` on each row, so the gallery can mark
    what is already in their library instead of offering to sell it twice.
    """

    serializer_class = GalleryImageSerializer
    queryset = GalleryImage.objects.filter(is_published=True)

    def get_serializer_context(self):
        context = super().get_serializer_context()
        user = getattr(self.request, "user", None)
        context["owned_ids"] = (
            _owned_image_ids(user)
            if user is not None and user.is_authenticated
            else set()
        )
        return context


class GalleryDetailView(generics.RetrieveAPIView):
    """Public, read-only detail for one published gallery image (by UUID)."""

    serializer_class = GalleryImageSerializer
    queryset = GalleryImage.objects.filter(is_published=True)
    lookup_field = "pk"
    lookup_url_kwarg = "pk"

    def get_object(self):
        queryset = self.get_queryset()
        return get_object_or_404(queryset, pk=self.kwargs["pk"])


class HomepageGalleryView(generics.ListAPIView):
    """Images for the homepage pack showcase.

    Flagged images come first (newest flagged first); any remaining slots are
    filled with the newest non-flagged images, up to four total.
    """

    serializer_class = GalleryImageSerializer
    pagination_class = None

    def get_queryset(self):
        base = GalleryImage.objects.filter(is_published=True)
        flagged = list(base.filter(show_on_homepage=True).order_by("-created_at")[:4])
        if len(flagged) < 4:
            excluded = [image.id for image in flagged]
            flagged += list(
                base.exclude(id__in=excluded)
                .order_by("-created_at")[: 4 - len(flagged)]
            )
        return flagged


class HeroGalleryView(generics.ListAPIView):
    """Cartoons featured in the homepage hero.

    Returns up to three published images flagged for the hero, newest first.
    Empty when nothing is flagged, so the client keeps its default artwork.
    """

    serializer_class = GalleryImageSerializer
    pagination_class = None

    def get_queryset(self):
        return list(
            GalleryImage.objects.filter(
                is_published=True, show_in_hero=True
            ).order_by("-created_at")[:3]
        )


class StatsView(APIView):
    """Storefront counts for staff dashboards.

    Uses the same token auth as the storefront sign-in. Staff-only because the
    totals include business metrics.
    """

    permission_classes = [IsAdminUser]

    def get(self, request):
        gallery = GalleryImage.objects
        return Response(
            {
                "gallery_images": gallery.count(),
                "published_gallery_images": gallery.filter(
                    is_published=True
                ).count(),
                "users": get_user_model().objects.count(),
                "subscriptions": Subscription.objects.count(),
            }
        )


class AdminGalleryViewSet(viewsets.ModelViewSet):
    """Full CRUD for staff — upload, edit, publish, or delete gallery images.

    Requires a logged-in staff/admin user (session auth from the Django
    admin). Route paths use the image's UUID.
    """

    permission_classes = [IsAdminUser]
    serializer_class = AdminGalleryImageSerializer
    queryset = GalleryImage.objects.all()
    lookup_field = "pk"
    lookup_url_kwarg = "pk"

# ---------------------------------------------------------------------------
# Accounts, credits, subscriptions, orders
# ---------------------------------------------------------------------------

from django.db import transaction  # noqa: E402
from rest_framework.authtoken.models import Token  # noqa: E402
from rest_framework.permissions import AllowAny, IsAuthenticated  # noqa: E402
from rest_framework.response import Response  # noqa: E402
from rest_framework.throttling import ScopedRateThrottle  # noqa: E402
from rest_framework.views import APIView  # noqa: E402

from .models import (  # noqa: E402
    CreditAccount,
    CreditTransaction,
    Membership,
    NewsletterSubscriber,
    Order,
    OrderItem,
    Subscription,
)
from .plans import MEMBERSHIP_PRICE, PLANS, checkout_cost  # noqa: E402
from .serializers import (  # noqa: E402
    CheckoutSerializer,
    LoginSerializer,
    NewsletterSerializer,
    OrderSerializer,
    PasswordTokenSerializer,
    RegisterSerializer,
    SetPasswordSerializer,
    SubscribeSerializer,
    SubscriptionSerializer,
)


def _membership_payload(user) -> dict:
    membership = Membership.objects.filter(user=user).first()
    if membership is None:
        return {
            "status": "none",
            "active": False,
            "current_period_end": None,
            "cancel_at_period_end": False,
        }
    return {
        "status": membership.status,
        "active": membership.is_active,
        "current_period_end": membership.current_period_end,
        "cancel_at_period_end": membership.cancel_at_period_end,
    }


def _user_payload(user) -> dict:
    account, _ = CreditAccount.objects.get_or_create(user=user)
    return {
        "email": user.email or user.username,
        "credits": account.balance,
        "tier": account.tier,
        "membership": _membership_payload(user),
        # A guest account starts without one; the account page nags until it
        # is set, because otherwise the browser token is the only way in.
        "has_password": user.has_usable_password(),
    }


class RegisterView(APIView):
    """Create an email/password account and return an auth token."""

    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        token = Token.objects.create(user=user)
        return Response(
            {"token": token.key, "user": _user_payload(user)}, status=201
        )


class LoginView(APIView):
    """Email + password login returning an auth token."""

    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data["user"]
        token, _ = Token.objects.get_or_create(user=user)
        return Response({"token": token.key, "user": _user_payload(user)})


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        Token.objects.filter(user=request.user).delete()
        return Response(status=204)


class NewsletterSubscribeView(APIView):
    """Add an address to the Friday cartoon list.

    Public and idempotent: signing up twice is a success, not an error. The
    response never says whether the address was already on the list, so the
    endpoint cannot be used to test which emails are subscribed.
    """

    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "newsletter"

    def post(self, request):
        serializer = NewsletterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data["email"]
        source = serializer.validated_data.get("source") or "site"

        subscriber, created = NewsletterSubscriber.objects.get_or_create(
            email=email, defaults={"source": source}
        )
        # A previously unsubscribed address that signs up again is welcome back.
        if not created and not subscriber.is_active:
            subscriber.is_active = True
            subscriber.save(update_fields=["is_active", "updated_at"])

        return Response({"subscribed": True}, status=201)


class SetPasswordView(APIView):
    """Give the signed-in account a password.

    A guest checkout creates the account without one, so this is how that buyer
    can sign in again from another browser later.
    """

    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = SetPasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        request.user.set_password(serializer.validated_data["password"])
        request.user.save(update_fields=["password"])
        return Response({"ok": True})


class SetPasswordWithTokenView(APIView):
    """Set a password from the link in the welcome email.

    A guest buyer's account is created without a password, and the email is the
    only way back in from another browser. The link carries Django's signed
    password-reset token, so it expires (three days) and stops working as soon
    as the password is set. Succeeding signs the buyer in, which is what they
    came for.
    """

    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "claim"

    def post(self, request):
        serializer = PasswordTokenSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        user = None
        try:
            user = User.objects.get(pk=force_str(urlsafe_base64_decode(data["uid"])))
        except (User.DoesNotExist, ValueError, TypeError, UnicodeDecodeError):
            user = None

        if user is None or not default_token_generator.check_token(
            user, data["token"]
        ):
            return Response(
                {
                    "detail": (
                        "That link has expired or already been used. Email Bob "
                        "and he will send a new one."
                    )
                },
                status=400,
            )

        user.set_password(data["password"])
        user.save(update_fields=["password"])
        token, _ = Token.objects.get_or_create(user=user)
        return Response({"token": token.key, "user": _user_payload(user)})


class MeView(APIView):
    """Current account: email + credit balance."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(_user_payload(request.user))


class SubscribeView(APIView):
    """Grant credits for a plan without taking money — local development only.

    This is the pre-Stripe path the storefront falls back to when no Stripe key
    is configured. With Stripe configured it would hand out free credits to any
    signed-in account, so it is refused outright; the storefront never calls it
    in that state.
    """

    permission_classes = [IsAuthenticated]

    def post(self, request):
        if settings.STRIPE_SECRET_KEY:
            return Response(
                {"detail": "Card payments are enabled — use the Stripe checkout."},
                status=400,
            )
        serializer = SubscribeSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        plan = PLANS[serializer.validated_data["plan_size"]]

        with transaction.atomic():
            account, _ = CreditAccount.objects.select_for_update().get_or_create(
                user=request.user
            )
            subscription = Subscription.objects.create(
                user=request.user,
                plan_size=plan["size"],
                amount=plan["price"],
                credits_granted=plan["credits"],
            )
            account.balance += plan["credits"]
            account.tier = plan["size"]
            account.save(update_fields=["balance", "tier", "updated_at"])
            CreditTransaction.objects.create(
                account=account,
                delta=plan["credits"],
                balance_after=account.balance,
                reason=CreditTransaction.Reason.SUBSCRIPTION,
            )

        return Response(
            {
                "subscription": SubscriptionSerializer(subscription).data,
                "credits": account.balance,
            },
            status=201,
        )


class CheckoutView(APIView):
    """Spend credits on the selected cartoons (one credit per image)."""

    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = CheckoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        image_ids = serializer.validated_data["image_ids"]
        engraving = serializer.validated_data["engraving"]
        engraved_url = serializer.validated_data["url"]

        images = list(
            GalleryImage.objects.filter(id__in=image_ids, is_published=True)
        )
        if len(images) != len(image_ids):
            return Response(
                {"detail": "One or more selected images were not found."},
                status=400,
            )

        count = len(images)
        already_owned = set(
            OrderItem.objects.filter(
                order__user=request.user, image_id__in=image_ids
            ).values_list("image_id", flat=True)
        )
        if already_owned:
            # Buying the same panel twice spends a credit for nothing; the
            # gallery hides the buy action, this catches a stale selection.
            return Response(
                {
                    "detail": (
                        "Some of those cartoons are already in your library — "
                        "download them from your account instead."
                    ),
                    "owned_ids": [str(image_id) for image_id in already_owned],
                },
                status=400,
            )

        with transaction.atomic():
            account, _ = CreditAccount.objects.select_for_update().get_or_create(
                user=request.user
            )
            # An active membership includes the catalog, so it spends no credits.
            membership = Membership.objects.filter(user=request.user).first()
            member = bool(membership and membership.is_active)
            cost = 0 if member else checkout_cost(count)
            if account.balance < cost:
                return Response(
                    {
                        "detail": f"Not enough credits: need {cost}, have {account.balance}.",
                        "credits": account.balance,
                        "required": cost,
                    },
                    status=400,
                )

            order = Order.objects.create(
                user=request.user,
                image_count=count,
                engraving=engraving,
                engraved_url=engraved_url,
                credits_used=cost,
                amount=cost,
            )
            OrderItem.objects.bulk_create(
                [OrderItem(order=order, image=image) for image in images]
            )

            account.balance -= cost
            account.save(update_fields=["balance", "updated_at"])
            CreditTransaction.objects.create(
                account=account,
                delta=-cost,
                balance_after=account.balance,
                reason=CreditTransaction.Reason.CHECKOUT,
            )

        return Response(
            {"order": OrderSerializer(order).data, "credits": account.balance},
            status=201,
        )


# ---------------------------------------------------------------------------
# Library — what this account already owns
# ---------------------------------------------------------------------------

def _download_filename(image: GalleryImage) -> str:
    """A tidy attachment name: the slug, with the stored file's extension."""
    stored = image.image.name if image.image else ""
    suffix = ""
    if "." in stored.rsplit("/", 1)[-1]:
        suffix = "." + stored.rsplit(".", 1)[-1]
    return f"{(image.slug or 'near-insanity-cartoon')}{suffix}"


def _library_rows(user) -> list[OrderItem]:
    """One row per owned cartoon, newest purchase first.

    A cartoon bought twice (before the checkout guard existed) appears once,
    with the most recent order's date.
    """
    rows: list[OrderItem] = []
    seen: set = set()
    for item in (
        OrderItem.objects.filter(order__user=user)
        .select_related("image", "order")
        .order_by("-order__created_at", "image__title")
    ):
        if item.image_id in seen:
            continue
        seen.add(item.image_id)
        rows.append(item)
    return rows


class LibraryView(APIView):
    """Everything the signed-in account has bought, with download links."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        rows = _library_rows(request.user)
        items = []
        for item in rows:
            image = item.image
            items.append(
                {
                    "id": str(image.id),
                    "title": image.title,
                    "tag": image.tag,
                    "image_url": (
                        request.build_absolute_uri(image.image.url)
                        if image.image
                        else None
                    ),
                    "download_url": request.build_absolute_uri(
                        f"/api/v1/library/{image.id}/download/"
                    ),
                    "purchased_at": item.order.created_at,
                }
            )
        return Response({"count": len(items), "items": items})


class LibraryDownloadView(APIView):
    """Download one owned cartoon as an attachment.

    The gallery images are served publicly, so this does not make the artwork
    secret — it makes "download" a real, entitled action with a proper filename
    instead of a right-click on a preview.
    """

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        item = (
            OrderItem.objects.filter(order__user=request.user, image_id=pk)
            .select_related("image")
            .first()
        )
        if item is None or not item.image.image:
            return Response(
                {"detail": "That cartoon is not in your library."}, status=404
            )
        return FileResponse(
            open(item.image.image.path, "rb"),
            as_attachment=True,
            filename=_download_filename(item.image),
        )


class LibraryDownloadAllView(APIView):
    """Every owned cartoon in one zip."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        rows = [row for row in _library_rows(request.user) if row.image.image]
        if not rows:
            return Response({"detail": "Your library is empty."}, status=404)

        # SpooledTemporaryFile keeps a small library in memory and spills a
        # large one to disk instead of eating the worker's RAM.
        bundle = tempfile.SpooledTemporaryFile(max_size=20 * 1024 * 1024)
        with zipfile.ZipFile(bundle, "w", zipfile.ZIP_DEFLATED) as archive:
            used: set = set()
            for item in rows:
                name = _download_filename(item.image)
                base, dot, ext = name.rpartition(".")
                counter = 2
                while name in used:
                    name = f"{base}-{counter}.{ext}" if dot else f"{base}-{counter}"
                    counter += 1
                used.add(name)
                with open(item.image.image.path, "rb") as handle:
                    archive.writestr(name, handle.read())

        bundle.seek(0)
        return FileResponse(
            bundle,
            as_attachment=True,
            filename="near-insanity-cartoons.zip",
            content_type="application/zip",
        )


# ---------------------------------------------------------------------------
# Stripe payments
# ---------------------------------------------------------------------------

import secrets  # noqa: E402
import string  # noqa: E402
from datetime import datetime, timezone as dt_timezone  # noqa: E402

import stripe  # noqa: E402
from decimal import Decimal  # noqa: E402

from django.contrib.auth import get_user_model  # noqa: E402
from django.db import IntegrityError  # noqa: E402
from django.utils import timezone  # noqa: E402

from .emails import send_guest_welcome  # noqa: E402

User = get_user_model()

# The Stripe redirect puts the session id in the URL; this is the placeholder
# Stripe replaces when it sends the buyer back.
SESSION_PLACEHOLDER = "{CHECKOUT_SESSION_ID}"


def _as_dict(obj) -> dict:
    """stripe-python 17 returns StripeObject instances, which have no .get()."""
    return obj.to_dict() if hasattr(obj, "to_dict") else dict(obj)


def _price_problem(
    client, price_id: str, expected_cents: int, *, monthly: bool = False
) -> tuple[int, str] | None:
    """Why this Stripe Price cannot be sold at the advertised amount, or None.

    Returns (http_status, reason): 502 when Stripe itself failed, 500 when the
    Price disagrees with plans.py. The advertised price lives in plans.py; the
    charged amount lives on the Stripe Price. They are two sources of truth, so
    every checkout checks them against each other before taking money. This is
    the bug that kept the old site from selling anything: it advertised $10 and
    charged $110.
    """
    try:
        data = _as_dict(client.prices.retrieve(price_id))
    except stripe.StripeError as exc:
        return 502, str(exc)

    if (data.get("currency") or "").lower() != "usd":
        return 500, f"price currency is {data.get('currency')}, not usd"
    if data.get("unit_amount") != expected_cents:
        return 500, (
            f"price is {data.get('unit_amount')} cents, "
            f"plans.py says {expected_cents}"
        )
    if monthly:
        recurring = data.get("recurring") or {}
        if data.get("type") != "recurring" or recurring.get("interval") != "month":
            return 500, "price is not a monthly recurring price"
    return None


def _session_email(session) -> str:
    """The address Stripe collected for this checkout, lowercased."""
    details = session.get("customer_details") or {}
    return (details.get("email") or session.get("customer_email") or "").strip().lower()


def _account_for_session(session) -> tuple[object | None, bool]:
    """The account a paid session belongs to, creating it for a guest.

    Returns (user, created). A signed-in checkout carries `user_id` in the
    session metadata; a guest checkout carries only the email Stripe collected,
    so the account is created here — without a password, which the buyer can
    set on the claim screen.
    """
    user_id = (session.get("metadata") or {}).get("user_id")
    if user_id:
        try:
            return User.objects.get(pk=user_id), False
        except (User.DoesNotExist, ValueError):
            return None, False

    email = _session_email(session)
    if not email:
        return None, False

    existing = User.objects.filter(username=email).first() or User.objects.filter(
        email__iexact=email
    ).first()
    if existing is not None:
        return existing, False

    try:
        # Nested atomic() is a savepoint, so losing this race does not poison
        # the caller's transaction.
        with transaction.atomic():
            user = User.objects.create_user(username=email, email=email)
    except IntegrityError:
        return User.objects.filter(username=email).first(), False

    CreditAccount.objects.get_or_create(user=user)
    logger.info("Created account %s from a guest checkout.", email)
    return user, True


def _fulfil_paid_session(session) -> tuple[object | None, bool]:
    """Grant a paid session's credits exactly once. Returns (user, created).

    Idempotent: the session id is stored on the Subscription, so a repeated
    webhook delivery — or a webhook racing the buyer's claim — never grants
    twice.
    """
    metadata = session.get("metadata") or {}
    try:
        plan_size = int(metadata.get("plan_size", 0))
    except (TypeError, ValueError):
        return None, False
    session_id = session.get("id") or ""
    if plan_size not in PLANS:
        return None, False

    plan = PLANS[plan_size]
    with transaction.atomic():
        already = (
            Subscription.objects.filter(stripe_session_id=session_id).first()
            if session_id
            else None
        )
        if already is not None:
            return already.user, False

        user, created = _account_for_session(session)
        if user is None:
            return None, False

        account, _ = CreditAccount.objects.select_for_update().get_or_create(user=user)
        amount = Decimal(session.get("amount_total") or 0) / Decimal("100")

        try:
            with transaction.atomic():
                subscription = Subscription.objects.create(
                    user=user,
                    plan_size=plan_size,
                    amount=amount,
                    credits_granted=plan["credits"],
                    provider="stripe",
                    stripe_session_id=session_id,
                )
        except IntegrityError:
            # Another delivery of the same session won the race and granted.
            existing = Subscription.objects.filter(
                stripe_session_id=session_id
            ).first()
            return (existing.user if existing else None), False

        account.balance += plan["credits"]
        account.tier = plan_size
        account.save(update_fields=["balance", "tier", "updated_at"])
        CreditTransaction.objects.create(
            account=account,
            delta=plan["credits"],
            balance_after=account.balance,
            reason=CreditTransaction.Reason.SUBSCRIPTION,
        )
        # A guest account was created with no password, so this is the only way
        # back in from another browser.
        needs_welcome = created and not user.has_usable_password()

    # Outside the transaction: a slow SMTP server must not hold the row locks.
    if needs_welcome and send_guest_welcome(user, plan["credits"]):
        Subscription.objects.filter(pk=subscription.pk).update(
            welcome_email_sent=True
        )

    return user, created


class ConfigView(APIView):
    """Public runtime config the storefront needs (e.g. Stripe availability)."""

    permission_classes = [AllowAny]

    def get(self, request):
        return Response({"stripe_enabled": bool(settings.STRIPE_SECRET_KEY)})


class StripeCheckoutSessionView(APIView):
    """Create a Stripe Checkout Session for a plan purchase."""

    permission_classes = [IsAuthenticated]

    def post(self, request):
        if not settings.STRIPE_SECRET_KEY:
            return Response({"detail": "Stripe is not configured."}, status=400)

        serializer = SubscribeSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        plan_size = serializer.validated_data["plan_size"]
        plan = PLANS[plan_size]

        price_id = settings.STRIPE_PRICE_IDS.get(plan_size)
        if not price_id:
            return Response(
                {"detail": f"No Stripe price is configured for the {plan['name']}."},
                status=400,
            )

        client = stripe.StripeClient(settings.STRIPE_SECRET_KEY)

        problem = _price_problem(client, price_id, int(plan["price"] * 100))
        if problem is not None:
            code, reason = problem
            logger.error(
                "Stripe price %s (%s) cannot be sold: %s. Refusing to start a checkout.",
                price_id,
                plan["name"],
                reason,
            )
            if code == 502:
                return Response({"detail": reason}, status=502)
            return Response(
                {
                    "detail": (
                        "This pack is misconfigured and cannot be bought right "
                        "now. Please email Bob and he will sort it out."
                    )
                },
                status=500,
            )
        # Tag the session so checkout flows are identifiable in the Dashboard.
        identifier = "nearinsanity-" + "".join(
            secrets.choice(string.ascii_lowercase) for _ in range(8)
        )
        try:
            session = client.checkout.sessions.create(
                {
                    "mode": "payment",
                    "line_items": [{"price": price_id, "quantity": 1}],
                    "customer_email": request.user.email or None,
                    "client_reference_id": str(request.user.id),
                    "metadata": {
                        "plan_size": str(plan_size),
                        "user_id": str(request.user.id),
                    },
                    "success_url": f"{settings.FRONTEND_URL}/checkout?status=success",
                    "cancel_url": f"{settings.FRONTEND_URL}/pricing?status=cancelled",
                    "integration_identifier": identifier,
                }
            )
        except stripe.StripeError as exc:
            return Response({"detail": str(exc)}, status=502)

        return Response({"url": session.url, "id": session.id}, status=201)


class StripeGuestCheckoutSessionView(APIView):
    """Start a Stripe Checkout for a pack without an account first.

    The buyer pays, Stripe collects the email, and the account is created from
    it when the payment lands — so nobody has to register before they can buy.
    Stripe sends them back to /checkout with the session id, which the claim
    endpoint below exchanges for a token.
    """

    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "guest-checkout"

    def post(self, request):
        if not settings.STRIPE_SECRET_KEY:
            return Response({"detail": "Stripe is not configured."}, status=400)

        serializer = SubscribeSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        plan_size = serializer.validated_data["plan_size"]
        plan = PLANS[plan_size]

        price_id = settings.STRIPE_PRICE_IDS.get(plan_size)
        if not price_id:
            return Response(
                {"detail": f"No Stripe price is configured for the {plan['name']}."},
                status=400,
            )

        client = stripe.StripeClient(settings.STRIPE_SECRET_KEY)
        problem = _price_problem(client, price_id, int(plan["price"] * 100))
        if problem is not None:
            code, reason = problem
            logger.error(
                "Stripe price %s (%s) cannot be sold: %s. Refusing to start a guest checkout.",
                price_id,
                plan["name"],
                reason,
            )
            if code == 502:
                return Response({"detail": reason}, status=502)
            return Response(
                {
                    "detail": (
                        "This pack is misconfigured and cannot be bought right "
                        "now. Please email Bob and he will sort it out."
                    )
                },
                status=500,
            )

        identifier = "nearinsanity-" + "".join(
            secrets.choice(string.ascii_lowercase) for _ in range(8)
        )
        try:
            session = client.checkout.sessions.create(
                {
                    "mode": "payment",
                    "line_items": [{"price": price_id, "quantity": 1}],
                    # No user_id: this checkout has no account behind it yet.
                    "metadata": {"plan_size": str(plan_size), "guest": "1"},
                    "success_url": (
                        f"{settings.FRONTEND_URL}/checkout?status=success"
                        f"&session_id={SESSION_PLACEHOLDER}"
                    ),
                    "cancel_url": f"{settings.FRONTEND_URL}/pricing?status=cancelled",
                    "integration_identifier": identifier,
                }
            )
        except stripe.StripeError as exc:
            return Response({"detail": str(exc)}, status=502)

        return Response({"url": session.url, "id": session.id}, status=201)


class StripeClaimView(APIView):
    """Exchange a guest Checkout session for an account token.

    The buyer lands back on /checkout with the session id in the URL. That id is
    the receipt, so it is also the credential — but only once, and only for an
    account that has no password yet. An account that already has a password is
    never handed a token here; the credits are simply added to it and the buyer
    signs in as usual.
    """

    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "claim"

    def post(self, request):
        if not settings.STRIPE_SECRET_KEY:
            return Response({"detail": "Stripe is not configured."}, status=400)

        session_id = str(request.data.get("session_id") or "").strip()
        if not session_id.startswith("cs_"):
            return Response({"detail": "Missing checkout session."}, status=400)

        client = stripe.StripeClient(settings.STRIPE_SECRET_KEY)
        try:
            session = _as_dict(client.checkout.sessions.retrieve(session_id))
        except stripe.StripeError:
            return Response({"detail": "We could not find that purchase."}, status=404)

        if (session.get("metadata") or {}).get("guest") != "1":
            return Response(
                {"detail": "That purchase is already on an account — please sign in."},
                status=400,
            )

        # A delayed payment method can land here before the money clears.
        if session.get("payment_status") != "paid":
            return Response({"status": "pending"}, status=202)

        user, _created = _fulfil_paid_session(session)
        if user is None:
            return Response(
                {"detail": "That purchase has no email attached to it."}, status=400
            )

        email = user.email or user.username

        if user.has_usable_password():
            return Response({"status": "existing_account", "email": email})

        with transaction.atomic():
            subscription = (
                Subscription.objects.select_for_update()
                .filter(stripe_session_id=session_id)
                .first()
            )
            if subscription is None:
                return Response({"status": "pending"}, status=202)
            if subscription.claimed_at is not None:
                return Response(
                    {
                        "status": "already_claimed",
                        "email": email,
                        "detail": (
                            "This purchase was already set up in another "
                            "browser. Sign in with your email."
                        ),
                    },
                    status=409,
                )
            subscription.claimed_at = timezone.now()
            subscription.save(update_fields=["claimed_at"])

        account, _ = CreditAccount.objects.get_or_create(user=user)
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {
                "status": "claimed",
                "token": token.key,
                "email": email,
                "credits": account.balance,
                "user": _user_payload(user),
                # Whether the "set a password" email actually went out, so the
                # screen only promises a message that exists.
                "welcome_email_sent": subscription.welcome_email_sent,
            }
        )


class StripeMembershipSessionView(APIView):
    """Start an All-Access membership subscription.

    Separate from the pack checkout because Stripe treats a recurring price
    differently: mode is "subscription", and the lifecycle that follows is
    driven by customer.subscription.* events rather than one completed payment.
    """

    permission_classes = [IsAuthenticated]

    def post(self, request):
        if not settings.STRIPE_SECRET_KEY:
            return Response({"detail": "Stripe is not configured."}, status=400)

        price_id = settings.STRIPE_PRICE_IDS.get("membership")
        if not price_id:
            return Response(
                {"detail": "No Stripe price is configured for the membership."},
                status=400,
            )

        client = stripe.StripeClient(settings.STRIPE_SECRET_KEY)

        problem = _price_problem(
            client, price_id, int(MEMBERSHIP_PRICE * 100), monthly=True
        )
        if problem is not None:
            code, reason = problem
            logger.error(
                "Stripe membership price %s cannot be sold: %s. "
                "Refusing to start a checkout.",
                price_id,
                reason,
            )
            if code == 502:
                return Response({"detail": reason}, status=502)
            return Response(
                {"detail": "The membership is misconfigured and cannot be bought right now."},
                status=500,
            )

        identifier = "nearinsanity-" + "".join(
            secrets.choice(string.ascii_lowercase) for _ in range(8)
        )
        try:
            session = client.checkout.sessions.create(
                {
                    "mode": "subscription",
                    "line_items": [{"price": price_id, "quantity": 1}],
                    "customer_email": request.user.email or None,
                    "client_reference_id": str(request.user.id),
                    # Metadata on both the session and the subscription: the
                    # subscription events are what actually drive the
                    # membership, and they carry their own copy.
                    "metadata": {"user_id": str(request.user.id)},
                    "subscription_data": {
                        "metadata": {"user_id": str(request.user.id)}
                    },
                    "success_url": f"{settings.FRONTEND_URL}/membership?status=success",
                    "cancel_url": f"{settings.FRONTEND_URL}/membership?status=cancelled",
                    "integration_identifier": identifier,
                }
            )
        except stripe.StripeError as exc:
            return Response({"detail": str(exc)}, status=502)

        return Response({"url": session.url, "id": session.id}, status=201)


class StripePortalView(APIView):
    """Open the Stripe billing portal for the signed-in member.

    A subscription the customer cannot cancel is a trap, so cancelling and
    updating the card both happen in Stripe's own portal rather than in a
    hand-built screen here.
    """

    permission_classes = [IsAuthenticated]

    def post(self, request):
        if not settings.STRIPE_SECRET_KEY:
            return Response({"detail": "Stripe is not configured."}, status=400)

        membership = Membership.objects.filter(user=request.user).first()
        customer_id = membership.stripe_customer_id if membership else ""
        if not customer_id:
            return Response(
                {"detail": "There is no membership to manage for this account."},
                status=400,
            )

        client = stripe.StripeClient(settings.STRIPE_SECRET_KEY)
        try:
            session = client.billing_portal.sessions.create(
                {
                    "customer": customer_id,
                    "return_url": f"{settings.FRONTEND_URL}/signin",
                }
            )
        except stripe.StripeError as exc:
            return Response({"detail": str(exc)}, status=502)

        return Response({"url": session.url}, status=201)


class StripeWebhookView(APIView):
    """Grant credits when Stripe confirms a completed checkout.

    Idempotent: the Stripe session id is stored on the Subscription, so
    repeated webhook deliveries never double-grant credits.
    """

    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):
        if not settings.STRIPE_WEBHOOK_SECRET:
            return Response(
                {"detail": "Stripe webhook secret is not configured."}, status=400
            )

        signature = request.headers.get("Stripe-Signature", "")
        try:
            raw_event = stripe.Webhook.construct_event(
                request.body, signature, settings.STRIPE_WEBHOOK_SECRET
            )
        except (ValueError, stripe.SignatureVerificationError):
            return Response({"detail": "Invalid Stripe signature."}, status=400)

        # stripe-python 17 returns StripeObject instances; convert to plain
        # dicts so the handler can use .get() safely.
        event = raw_event.to_dict() if hasattr(raw_event, "to_dict") else raw_event

        event_type = event.get("type")

        # Fulfil one-time pack purchases on completed or async-paid sessions.
        if event_type in (
            "checkout.session.completed",
            "checkout.session.async_payment_succeeded",
        ):
            session = event["data"]["object"]
            if session.get("mode") != "subscription" and session.get(
                "payment_status"
            ) == "paid":
                self._grant_credits(session)

        # The membership is driven by the subscription, not by the payment.
        if event_type in (
            "customer.subscription.created",
            "customer.subscription.updated",
            "customer.subscription.deleted",
        ):
            self._sync_membership(
                event["data"]["object"], deleted=event_type.endswith(".deleted")
            )

        return Response({"received": True})

    _MEMBERSHIP_STATUSES = {
        "active": Membership.Status.ACTIVE,
        "trialing": Membership.Status.ACTIVE,
        "past_due": Membership.Status.PAST_DUE,
        "unpaid": Membership.Status.PAST_DUE,
        "canceled": Membership.Status.CANCELED,
        "incomplete_expired": Membership.Status.CANCELED,
    }

    def _sync_membership(self, subscription, deleted: bool = False) -> None:
        """Mirror a Stripe subscription onto the local Membership row."""
        metadata = subscription.get("metadata") or {}
        user_id = metadata.get("user_id")
        if not user_id:
            logger.warning(
                "Stripe subscription %s has no user_id metadata; ignoring.",
                subscription.get("id"),
            )
            return

        try:
            user = User.objects.get(pk=user_id)
        except (User.DoesNotExist, ValueError):
            logger.warning("Stripe subscription %s maps to a missing user.", user_id)
            return

        stripe_status = subscription.get("status") or ""
        if deleted or stripe_status == "canceled":
            status = Membership.Status.CANCELED
        else:
            status = self._MEMBERSHIP_STATUSES.get(
                stripe_status, Membership.Status.CANCELED
            )

        period_end = subscription.get("current_period_end")
        with transaction.atomic():
            membership, _ = Membership.objects.select_for_update().get_or_create(
                user=user
            )
            membership.status = status
            membership.stripe_customer_id = str(subscription.get("customer") or "")
            membership.stripe_subscription_id = str(subscription.get("id") or "")
            membership.current_period_end = (
                datetime.fromtimestamp(int(period_end), tz=dt_timezone.utc)
                if period_end
                else None
            )
            membership.cancel_at_period_end = bool(
                subscription.get("cancel_at_period_end")
            )
            membership.save()

    def _grant_credits(self, session) -> None:
        # Shared with the claim endpoint: a guest session has no user_id, so the
        # account is created from the email Stripe collected.
        _fulfil_paid_session(session)

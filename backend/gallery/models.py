import uuid

from django.conf import settings
from django.db import models
from django.utils import timezone


class GalleryImage(models.Model):
    """A cartoon artwork shown in the storefront gallery.

    Every row is keyed by a UUID (per the project's "all IDs are UUIDs"
    rule). Images are uploaded through the Django admin and served to the
    public via the REST API below.
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=200)
    slug = models.SlugField(
        max_length=220,
        unique=True,
        blank=True,
        help_text="URL-friendly identifier; auto-generated from the title if left blank.",
    )
    tag = models.CharField(
        max_length=100,
        blank=True,
        default="",
        help_text="Short category shown on the card, e.g. “Strange everyday moments”.",
    )

    class Category(models.TextChoices):
        WORKPLACE = "workplace", "Workplace Humor"
        POLITICAL = "political", "Political Satire"
        ABSURD = "absurd", "Absurd Humor"
        SCHOOL = "school", "School Humor"
        BUSINESS = "business", "Business Humor"
        EVERYDAY = "everyday", "Everyday Life"
        OTHER = "other", "Other"

    category = models.CharField(
        max_length=20,
        choices=Category.choices,
        help_text="Required primary category used by the storefront.",
    )
    description = models.TextField(
        blank=True,
        default="",
        help_text="Optional longer description of the cartoon.",
    )
    image = models.ImageField(
        upload_to="art/gallery/%Y/%m/",
        help_text="The cartoon artwork (jpg, png, or webp).",
    )
    alt_text = models.CharField(
        max_length=300,
        blank=True,
        default="",
        help_text="Accessible alt text; defaults to the title if left blank.",
    )
    is_published = models.BooleanField(
        default=True,
        help_text="Unpublished images are hidden from the public API.",
    )
    show_on_homepage = models.BooleanField(
        default=False,
        help_text="Feature this cartoon in the homepage pack showcase.",
    )
    show_in_hero = models.BooleanField(
        default=False,
        help_text="Feature this cartoon in the homepage hero (latest flagged wins).",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "gallery image"
        verbose_name_plural = "gallery images"

    def __str__(self) -> str:
        return self.title

    def save(self, *args, **kwargs) -> None:
        if not self.slug:
            from django.utils.text import slugify

            base = slugify(self.title) or "image"
            slug, n = base, 1
            while GalleryImage.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                n += 1
                slug = f"{base}-{n}"
            self.slug = slug
        super().save(*args, **kwargs)

class CreditAccount(models.Model):
    """Credit balance attached to a user (their email account).

    One account per user. Credits are image credits: each subscription grants
    as many credits as cartoons in the plan, and checkout spends one credit
    per selected cartoon.
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="credit_account",
    )
    balance = models.PositiveIntegerField(default=0)
    tier = models.PositiveIntegerField(
        default=10,
        help_text="Plan size the credits came from (10/20/30/50); sets the URL rate.",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "credit account"
        verbose_name_plural = "credit accounts"

    def __str__(self) -> str:
        return f"{self.user.email or self.user.username}: {self.balance} credits"


class CreditTransaction(models.Model):
    """Append-only ledger of credit changes (grants and spends)."""

    class Reason(models.TextChoices):
        SUBSCRIPTION = "subscription", "Subscription"
        CHECKOUT = "checkout", "Checkout"
        ADJUSTMENT = "adjustment", "Adjustment"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    account = models.ForeignKey(
        CreditAccount, on_delete=models.CASCADE, related_name="transactions"
    )
    delta = models.IntegerField()
    balance_after = models.PositiveIntegerField()
    reason = models.CharField(max_length=20, choices=Reason.choices)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "credit transaction"
        verbose_name_plural = "credit transactions"

    def __str__(self) -> str:
        sign = "+" if self.delta >= 0 else ""
        return f"{sign}{self.delta} ({self.reason})"


class Subscription(models.Model):
    """A funnel plan purchase — a Stripe payment, or a simulated one in local dev.

    Guest purchases (no account at checkout time) create the account from the
    email Stripe collected; `claimed_at` records the one time that buyer
    exchanged the Checkout session for a token.
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="subscriptions"
    )
    plan_size = models.PositiveIntegerField(help_text="1 / 10 / 50 cartoons")
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    credits_granted = models.PositiveIntegerField()
    provider = models.CharField(
        max_length=20, default="simulated", help_text="simulated or stripe"
    )
    stripe_session_id = models.CharField(
        max_length=255,
        blank=True,
        default="",
        db_index=True,
        help_text="Stripe Checkout session that paid for this (idempotency key).",
    )
    claimed_at = models.DateTimeField(
        null=True,
        blank=True,
        help_text="When a guest buyer exchanged this session for an account token.",
    )
    welcome_email_sent = models.BooleanField(
        default=False,
        help_text=(
            "Whether the 'set a password' email went out. Only guest purchases "
            "send one, and only once."
        ),
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        constraints = [
            # Two Stripe deliveries for the same session must not grant twice,
            # even when they race each other.
            models.UniqueConstraint(
                fields=["stripe_session_id"],
                condition=~models.Q(stripe_session_id=""),
                name="unique_stripe_session_id",
            )
        ]

    def __str__(self) -> str:
        return f"{self.user.email or self.user.username}: {self.plan_size}-pack"


class Order(models.Model):
    """A checkout: N selected cartoons paid for with credits."""

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="orders"
    )
    image_count = models.PositiveIntegerField()
    engraving = models.BooleanField(default=False)
    engraved_url = models.CharField(
        max_length=255,
        blank=True,
        default="",
        help_text="Website address printed on the artwork when engraving is on.",
    )
    credits_used = models.PositiveIntegerField()
    amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"Order {self.id} ({self.image_count} images)"


class OrderItem(models.Model):
    """One cartoon included in an order."""

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
    image = models.ForeignKey(GalleryImage, on_delete=models.PROTECT)

    def __str__(self) -> str:
        return f"{self.order_id} → {self.image_id}"


class Membership(models.Model):
    """An All-Access subscription, mirroring the state Stripe holds.

    The entitlement is access while the subscription is live: an active member
    can take any published panel through checkout without spending credits.
    Cartoons already taken stay licensed; cancelling stops future access. Packs
    remain a perpetual purchase, which is the difference the two products sell.
    """

    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        PAST_DUE = "past_due", "Past due"
        CANCELED = "canceled", "Canceled"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="membership",
    )
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.CANCELED
    )
    stripe_customer_id = models.CharField(max_length=255, blank=True, default="")
    stripe_subscription_id = models.CharField(
        max_length=255, blank=True, default="", db_index=True
    )
    current_period_end = models.DateTimeField(null=True, blank=True)
    cancel_at_period_end = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "membership"
        verbose_name_plural = "memberships"

    def __str__(self) -> str:
        return f"{self.user.email or self.user.username}: {self.status}"

    @property
    def is_active(self) -> bool:
        """True while the subscription is paid up and inside its period."""
        if self.status != self.Status.ACTIVE:
            return False
        if self.current_period_end is None:
            return True
        return self.current_period_end > timezone.now()


class NewsletterSubscriber(models.Model):
    """One person on the Friday cartoon email list.

    The storefront posts an address here instead of opening a mailto: link, so
    the list lives in one place and Bob can export it from the admin rather
    than copying addresses out of his inbox. Sending is still done by hand.
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    email = models.EmailField(unique=True)
    source = models.CharField(
        max_length=50,
        blank=True,
        default="site",
        help_text="Where the signup came from, e.g. “homepage”.",
    )
    is_active = models.BooleanField(
        default=True,
        help_text="Untick to keep the address on file but stop mailing it.",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "newsletter subscriber"
        verbose_name_plural = "newsletter subscribers"

    def __str__(self) -> str:
        return self.email

    def save(self, *args, **kwargs) -> None:
        # Postgres compares unique values case-sensitively, so store one form.
        self.email = (self.email or "").strip().lower()
        super().save(*args, **kwargs)

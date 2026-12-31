from typing import Optional

from django.contrib.auth import authenticate, get_user_model
from rest_framework import serializers

from .models import (
    CreditAccount,
    GalleryImage,
    NewsletterSubscriber,
    Order,
    OrderItem,
    Subscription,
)
from .plans import PLANS

User = get_user_model()


class GalleryImageSerializer(serializers.ModelSerializer):
    """Public + admin representation of a gallery image.

    `id` is the UUID primary key; `image` is the absolute media URL.
    """

    image = serializers.ImageField(read_only=True)
    image_url = serializers.SerializerMethodField()
    category_display = serializers.CharField(
        source="get_category_display", read_only=True
    )
    # True when the signed-in caller already owns this cartoon; the gallery
    # hides the buy action for those.
    owned = serializers.SerializerMethodField()
    # ModelSerializer drops the model's `default=True` for BooleanFields —
    # declare it explicitly so new uploads are published by default.
    is_published = serializers.BooleanField(default=True)

    class Meta:
        model = GalleryImage
        fields = (
            "id",
            "title",
            "slug",
            "tag",
            "category",
            "category_display",
            "description",
            "image",
            "image_url",
            "alt_text",
            "is_published",
            "show_on_homepage",
            "show_in_hero",
            "owned",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("id", "created_at", "updated_at")

    def get_owned(self, obj: GalleryImage) -> bool:
        owned_ids = self.context.get("owned_ids")
        return bool(owned_ids) and obj.id in owned_ids

    def get_image_url(self, obj: GalleryImage) -> Optional[str]:
        request = self.context.get("request")
        if not obj.image:
            return None
        url = obj.image.url
        if request is not None:
            return request.build_absolute_uri(url)
        return url


class AdminGalleryImageSerializer(GalleryImageSerializer):
    """Write-capable serializer for staff use (accepts an uploaded file)."""

    image = serializers.ImageField(required=False, allow_null=True)

    class Meta(GalleryImageSerializer.Meta):
        pass

    def validate(self, attrs):
        attrs = super().validate(attrs)
        instance = getattr(self, "instance", None)
        image = attrs.get("image")
        # Keep the existing file when an update doesn't supply a new one.
        if image is None and instance is not None and instance.image:
            attrs["image"] = instance.image
        return attrs


# ---------------------------------------------------------------------------
# Accounts, credits, subscriptions, orders
# ---------------------------------------------------------------------------


class UserSerializer(serializers.Serializer):
    email = serializers.EmailField()
    credits = serializers.IntegerField()
    tier = serializers.IntegerField()


class RegisterSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(min_length=8, write_only=True)

    def validate_email(self, value: str) -> str:
        email = value.strip().lower()
        if User.objects.filter(username=email).exists():
            raise serializers.ValidationError("An account with this email already exists.")
        return email

    def create(self, validated_data):
        email = validated_data["email"]
        user = User.objects.create_user(
            username=email, email=email, password=validated_data["password"]
        )
        CreditAccount.objects.create(user=user, balance=0)
        return user


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        user = authenticate(
            username=attrs["email"].strip().lower(), password=attrs["password"]
        )
        if user is None:
            raise serializers.ValidationError("Invalid email or password.")
        attrs["user"] = user
        return attrs


class SubscribeSerializer(serializers.Serializer):
    plan_size = serializers.IntegerField()

    def validate_plan_size(self, value: int) -> int:
        if value not in PLANS:
            raise serializers.ValidationError(
                f"Unknown plan size. Choose one of: {', '.join(map(str, PLANS))}."
            )
        return value


class CheckoutSerializer(serializers.Serializer):
    image_ids = serializers.ListField(
        child=serializers.UUIDField(), min_length=1, max_length=50
    )
    engraving = serializers.BooleanField(default=False)
    url = serializers.CharField(
        max_length=255, required=False, allow_blank=True, default=""
    )

    def validate_image_ids(self, value):
        unique = list(dict.fromkeys(value))
        if len(unique) != len(value):
            raise serializers.ValidationError("Duplicate images in the selection.")
        return value

    def validate(self, attrs):
        attrs = super().validate(attrs)
        url = (attrs.get("url") or "").strip()
        if attrs.get("engraving"):
            if not url:
                raise serializers.ValidationError(
                    {"url": "Enter the website URL to engrave."}
                )
            if len(url) > 255:
                raise serializers.ValidationError(
                    {"url": "The URL is too long (max 255 characters)."}
                )
        attrs["url"] = url
        return attrs


class OrderItemSerializer(serializers.ModelSerializer):
    image_id = serializers.UUIDField(source="image.id", read_only=True)
    title = serializers.CharField(source="image.title", read_only=True)

    class Meta:
        model = OrderItem
        fields = ("id", "image_id", "title")


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = (
            "id",
            "image_count",
            "engraving",
            "engraved_url",
            "credits_used",
            "amount",
            "created_at",
            "items",
        )


class SubscriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subscription
        fields = ("id", "plan_size", "amount", "credits_granted", "created_at")


class NewsletterSerializer(serializers.Serializer):
    """Public newsletter signup — email plus an optional source label."""

    email = serializers.EmailField()
    source = serializers.CharField(
        max_length=50, required=False, allow_blank=True, default="site"
    )

    def validate_email(self, value: str) -> str:
        return value.strip().lower()

    def create(self, validated_data):
        return NewsletterSubscriber.objects.create(**validated_data)


class SetPasswordSerializer(serializers.Serializer):
    """Used by a guest buyer to give their new account a real password."""

    password = serializers.CharField(min_length=8, write_only=True)


class PasswordTokenSerializer(serializers.Serializer):
    """The uid + signed token from the welcome email, plus the new password."""

    uid = serializers.CharField()
    token = serializers.CharField()
    password = serializers.CharField(min_length=8, write_only=True)
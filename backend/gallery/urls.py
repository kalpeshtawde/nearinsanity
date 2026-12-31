from django.urls import include, path
from rest_framework.routers import DefaultRouter
from rest_framework.schemas import get_schema_view

from . import views

router = DefaultRouter()
router.register(r"gallery", views.AdminGalleryViewSet, basename="admin-gallery")

urlpatterns = [
    # Public read-only API (published images only)
    path("gallery/", views.GalleryListView.as_view(), name="gallery-list"),
    path("gallery/hero/", views.HeroGalleryView.as_view(), name="gallery-hero"),
    path(
        "gallery/homepage/",
        views.HomepageGalleryView.as_view(),
        name="gallery-homepage",
    ),
    path("gallery/<uuid:pk>/", views.GalleryDetailView.as_view(), name="gallery-detail"),
    # Accounts + credits (token auth)
    path("auth/register/", views.RegisterView.as_view(), name="auth-register"),
    path("auth/login/", views.LoginView.as_view(), name="auth-login"),
    path("auth/logout/", views.LogoutView.as_view(), name="auth-logout"),
    path(
        "auth/set-password/",
        views.SetPasswordView.as_view(),
        name="auth-set-password",
    ),
    path(
        "auth/set-password-with-token/",
        views.SetPasswordWithTokenView.as_view(),
        name="auth-set-password-with-token",
    ),
    path("newsletter/", views.NewsletterSubscribeView.as_view(), name="newsletter"),
    path("me/", views.MeView.as_view(), name="me"),
    path("subscribe/", views.SubscribeView.as_view(), name="subscribe"),
    path("checkout/", views.CheckoutView.as_view(), name="checkout"),
    # The signed-in account's own library
    path("library/", views.LibraryView.as_view(), name="library"),
    path(
        "library/download/",
        views.LibraryDownloadAllView.as_view(),
        name="library-download-all",
    ),
    path(
        "library/<uuid:pk>/download/",
        views.LibraryDownloadView.as_view(),
        name="library-download",
    ),
    # Runtime config + Stripe payments
    path("config/", views.ConfigView.as_view(), name="config"),
    path(
        "stripe/checkout-session/",
        views.StripeCheckoutSessionView.as_view(),
        name="stripe-checkout-session",
    ),
    path(
        "stripe/guest-checkout-session/",
        views.StripeGuestCheckoutSessionView.as_view(),
        name="stripe-guest-checkout-session",
    ),
    path("stripe/claim/", views.StripeClaimView.as_view(), name="stripe-claim"),
    path(
        "stripe/membership-session/",
        views.StripeMembershipSessionView.as_view(),
        name="stripe-membership-session",
    ),
    path(
        "stripe/portal/",
        views.StripePortalView.as_view(),
        name="stripe-portal",
    ),
    path("stripe/webhook/", views.StripeWebhookView.as_view(), name="stripe-webhook"),
    # Staff dashboard metrics (token auth, staff only)
    path("stats/", views.StatsView.as_view(), name="stats"),
    # Staff CRUD API (requires admin login)
    path("admin/", include(router.urls)),
    # OpenAPI schema (JSON)
    path(
        "schema/",
        get_schema_view(title="Near Insanity API", version="v1"),
        name="openapi-schema",
    ),
]
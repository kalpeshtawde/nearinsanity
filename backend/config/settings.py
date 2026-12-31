"""
Django settings for the Near Insanity backend.

Configuration is driven by environment variables (with sensible local
defaults) so the same codebase runs in dev and production.
"""

import os
from pathlib import Path

from dotenv import load_dotenv

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent

# Load environment-specific secrets from backend/.env (gitignored).
# Local dev points at the postgres:15 Docker container (DB_PORT=5441);
# production sets the same variables to the server's physical Postgres.
load_dotenv(BASE_DIR / ".env")


# SECURITY WARNING: keep the secret key used in production secret!
SECRET_KEY = os.environ.get(
    "DJANGO_SECRET_KEY", "django-insecure-9av1@+vyqrw=jo3&4_$($8kbazhaha*yzbax7qr!ca9#b%0i0h"
)

# SECURITY WARNING: don't run with debug turned on in production!
DEBUG = os.environ.get("DJANGO_DEBUG", "1") == "1"

ALLOWED_HOSTS = [
    host.strip()
    for host in os.environ.get("DJANGO_ALLOWED_HOSTS", "localhost,127.0.0.1").split(",")
    if host.strip()
]

# Where the React frontend runs in development (for CORS).
FRONTEND_ORIGIN = os.environ.get("FRONTEND_ORIGIN", "http://localhost:5178")

# Origins allowed to send CSRF-protected POSTs — the Django admin login and the
# admin's own forms. Django compares the browser's Origin header against the
# request Host; behind a proxy those differ (the Host header can lose its port),
# so every origin the admin is reachable from has to be listed here.
# Override with a comma-separated DJANGO_CSRF_TRUSTED_ORIGINS.
_csrf_origins = [FRONTEND_ORIGIN]
if DEBUG:
    # Local nginx front end (docker-compose.prod.yml maps it to 8087).
    _csrf_origins += ["http://localhost:8087", "http://127.0.0.1:8087"]
CSRF_TRUSTED_ORIGINS = [
    origin.strip()
    for origin in os.environ.get(
        "DJANGO_CSRF_TRUSTED_ORIGINS", ",".join(_csrf_origins)
    ).split(",")
    if origin.strip()
]


# Application definition

INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    # Third-party
    "corsheaders",
    "rest_framework",
    "rest_framework.authtoken",
    # Local
    "gallery",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    # Serves /static/ from STATIC_ROOT through gunicorn (no nginx disk reads).
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.debug",
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"


# Database
# https://docs.djangoproject.com/en/4.2/ref/settings/#databases
#
# PostgreSQL. Credentials come from backend/.env (per-environment):
#   - local dev: postgres:15 Docker container (see docker-compose.db.yml)
#   - production: the server's physical Postgres 15

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": os.environ.get("DB_NAME", "nearinsanity"),
        "USER": os.environ.get("DB_USER", "nearinsanity"),
        "PASSWORD": os.environ.get("DB_PASSWORD", "nearinsanity_dev"),
        "HOST": os.environ.get("DB_HOST", "127.0.0.1"),
        "PORT": os.environ.get("DB_PORT", "5441"),
        "CONN_MAX_AGE": 60,
    }
}


# Password validation
# https://docs.djangoproject.com/en/4.2/ref/settings/#auth-password-validators

AUTH_PASSWORD_VALIDATORS = [
    {
        "NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator",
    },
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator",},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator",},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator",},
]


# Internationalization
# https://docs.djangoproject.com/en/4.2/topics/i18n/

LANGUAGE_CODE = "en-us"

TIME_ZONE = "UTC"

USE_I18N = True

USE_TZ = True


# Static files (CSS, JavaScript, Images)
# https://docs.djangoproject.com/en/4.2/howto/static-files/

STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"

# WhiteNoise storage: compressed + hashed static files.
STORAGES = {
    "default": {
        "BACKEND": "django.core.files.storage.FileSystemStorage",
    },
    "staticfiles": {
        "BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage",
    },
}

# Dev convenience: let runserver fall back to static file finders so new
# assets appear without re-running collectstatic.
WHITENOISE_USE_FINDERS = DEBUG

# Uploaded media (gallery images)
MEDIA_URL = "media/"
MEDIA_ROOT = BASE_DIR / "media"

# Default primary key field type
# https://docs.djangoproject.com/en/4.2/ref/settings/#default-auto-field

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"


# CORS
# https://pypi.org/project/django-cors-headers/

CORS_ALLOWED_ORIGINS = [
    FRONTEND_ORIGIN,
    "http://localhost:5178",
    "http://127.0.0.1:5178",
]

# The library download needs to read the server's filename so the saved file
# keeps its real extension.
CORS_EXPOSE_HEADERS = ["Content-Disposition"]

# Dev convenience: allow any localhost/127.0.0.1 port (preview proxies, other
# dev hosts). Tightened to explicit origins in production.
if DEBUG:
    CORS_ALLOWED_ORIGIN_REGEXES = [
        r"^http://localhost(:\d+)?$",
        r"^http://127\.0\.0\.1(:\d+)?$",
    ]


# Django REST Framework
# https://www.django-rest-framework.org/api-guide/settings/

REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        # Token auth for the storefront SPA (Authorization: Token <key>).
        "rest_framework.authentication.TokenAuthentication",
        "rest_framework.authentication.SessionAuthentication",
        # Convenient for API scripts/tools (curl -u ...). Safe in production
        # only when served over HTTPS.
        "rest_framework.authentication.BasicAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.IsAuthenticatedOrReadOnly",
    ],
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 50,
    "DEFAULT_RENDERER_CLASSES": [
        "rest_framework.renderers.JSONRenderer",
        "rest_framework.renderers.BrowsableAPIRenderer",
    ],
    "DEFAULT_SCHEMA_CLASS": "rest_framework.schemas.openapi.AutoSchema",
    # Only the views that opt in (ScopedRateThrottle) are throttled; these are
    # the public write endpoints, so a bot cannot hammer them.
    "DEFAULT_THROTTLE_RATES": {
        "newsletter": "10/hour",
        "guest-checkout": "10/hour",
        "claim": "20/hour",
    },
}


# Stripe. Prices are created in the Dashboard and referenced by ID, keyed by
# plan size. The amount on each Price must agree with gallery/plans.py — the
# checkout view verifies it before charging, so a stale Price fails loudly
# instead of quietly charging a customer something other than the advert.
STRIPE_PRICE_IDS = {
    1: os.environ.get("STRIPE_PRICE_SINGLE", ""),
    10: os.environ.get("STRIPE_PRICE_10", ""),
    50: os.environ.get("STRIPE_PRICE_50", ""),
    "membership": os.environ.get("STRIPE_PRICE_MEMBERSHIP", ""),
}
STRIPE_SECRET_KEY = os.environ.get("STRIPE_SECRET_KEY", "")
STRIPE_WEBHOOK_SECRET = os.environ.get("STRIPE_WEBHOOK_SECRET", "")

# Where Stripe redirects back to after a successful payment (the frontend).
FRONTEND_URL = os.environ.get("FRONTEND_URL", FRONTEND_ORIGIN)

# Transactional email. The storefront sends one kind of message today: the
# "your pack is ready, here is a link to set a password" note for guest buyers,
# whose account was created from the address Stripe collected.
#
# With no EMAIL_HOST nothing is sent (gallery.emails returns early) and the
# claim screen stops promising an email, so a half-configured deploy cannot
# tell a buyer to check an inbox that will never receive anything.
EMAIL_HOST = os.environ.get("EMAIL_HOST", "")
EMAIL_PORT = int(os.environ.get("EMAIL_PORT", "587"))
EMAIL_HOST_USER = os.environ.get("EMAIL_HOST_USER", "")
EMAIL_HOST_PASSWORD = os.environ.get("EMAIL_HOST_PASSWORD", "")
EMAIL_USE_TLS = os.environ.get("EMAIL_USE_TLS", "1") == "1"
EMAIL_USE_SSL = os.environ.get("EMAIL_USE_SSL", "0") == "1"
EMAIL_TIMEOUT = 10
DEFAULT_FROM_EMAIL = os.environ.get(
    "DEFAULT_FROM_EMAIL", "Near Insanity <info@nearinsanity.com>"
)
EMAIL_ENABLED = bool(EMAIL_HOST)
EMAIL_BACKEND = (
    "django.core.mail.backends.smtp.EmailBackend"
    if EMAIL_ENABLED
    else "django.core.mail.backends.console.EmailBackend"
)


# Production hardening (applied when DJANGO_DEBUG=0; the site is served
# behind nginx with TLS terminated at the edge).
if not DEBUG:
    # Trust the scheme/proto forwarded by nginx (needed for absolute URLs
    # in the API to be https).
    SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
    # Allow session/cookie use over HTTPS and CSRF from the frontend origin.
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_REFERRER_POLICY = "same-origin"
    X_FRAME_OPTIONS = "DENY"
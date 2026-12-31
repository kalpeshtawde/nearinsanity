"""Transactional email for the storefront.

One message exists today: the welcome note for a guest buyer. That account was
created from the address Stripe collected and has no password, so the email is
the only way back in from another browser. The link it carries is a signed,
expiring password-setup token, so it doubles as a sign-in link.
"""

import logging

from django.conf import settings
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_encode

logger = logging.getLogger(__name__)


def password_setup_link(user) -> str:
    """The storefront link that lets `user` choose a password.

    The uid and token are joined with a dot because urlsafe base64 uses the
    hyphen, which would make the pair ambiguous to split.
    """
    uid = urlsafe_base64_encode(force_bytes(user.pk))
    token = default_token_generator.make_token(user)
    return f"{settings.FRONTEND_URL}/signin?reset={uid}.{token}"


def send_guest_welcome(user, credits: int) -> bool:
    """Tell a guest buyer where their cartoons are and how to get back in.

    Returns False when email is not configured or the send failed, so the claim
    screen can be honest about whether to expect a message. A mail outage must
    never fail the purchase, so nothing here raises.
    """
    if not settings.EMAIL_HOST:
        logger.info(
            "EMAIL_HOST is not set; skipping the welcome email to %s.", user.email
        )
        return False

    credits_label = "1 credit is" if credits == 1 else f"{credits} credits are"
    body = f"""Hi,

Thanks for your order — {credits_label} on your Near Insanity account ({user.email}).

Pick your cartoons: {settings.FRONTEND_URL}/gallery
Set a password, and sign in from any device: {password_setup_link(user)}

That link is good for three days. Every cartoon comes with the commercial
license, and your website is engraved on the artwork — type the address at
checkout.

— Bob Johnson
Near Insanity
"""

    try:
        send_mail(
            subject="Your Near Insanity cartoons are ready",
            message=body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[user.email],
            fail_silently=False,
        )
    except Exception:
        logger.exception("Could not send the welcome email to %s.", user.email)
        return False

    return True

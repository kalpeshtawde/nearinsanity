"""Funnel plan catalog — server-side source of truth for credits and prices.

A cartoon costs $20 and that price includes engraving the buyer's website on
the artwork. There is no separate URL charge, so a plan's price is also the
full amount Stripe charges.

Credits count cartoons, not dollars: a plan grants one credit per cartoon, and
a checkout spends one credit per selected image.

Plans (mirrors the frontend PACK_PRICING):
  - single cartoon: $20  ->   1 credit
  - 10-pack:        $150 ->  10 credits  ($15.00 a cartoon, saves $50)
  - 50-pack:        $500 ->  50 credits  ($10.00 a cartoon, saves $500)
"""

from __future__ import annotations

from decimal import Decimal

PER_CARTOON_PRICE = Decimal("20")

# All-Access membership: a monthly subscription rather than a credit pack. The
# entitlement is access while it is live (see gallery.models.Membership).
MEMBERSHIP_PRICE = Decimal("25")

PLANS: dict[int, dict] = {
    1: {
        "name": "Single Cartoon",
        "size": 1,
        "price": Decimal("20"),
        "credits": 1,
    },
    10: {
        "name": "10-Cartoon Starter Pack",
        "size": 10,
        "price": Decimal("150"),
        "credits": 10,
    },
    50: {
        "name": "50-Cartoon Agency Pack",
        "size": 50,
        "price": Decimal("500"),
        "credits": 50,
    },
}


def list_price(size: int) -> Decimal:
    """Undiscounted price for `size` cartoons at the single-cartoon rate."""
    return PER_CARTOON_PRICE * size


def saving(size: int) -> Decimal:
    """How much a plan saves against the single-cartoon rate."""
    return list_price(size) - PLANS[size]["price"]


def checkout_cost(count: int) -> int:
    """Credits for `count` cartoons — one credit each, engraving included."""
    return count

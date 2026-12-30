#!/bin/sh
# Entrypoint for the local Stripe CLI container.
#
# `stripe listen` authenticates with an API key, so this never needs the
# interactive `stripe login` (whose token expires). The app stores its key as
# STRIPE_SECRET_KEY; the CLI reads STRIPE_API_KEY, so map it across here rather
# than duplicating the secret in a second place.
set -eu

if [ -z "${STRIPE_API_KEY:-}" ] && [ -n "${STRIPE_SECRET_KEY:-}" ]; then
  STRIPE_API_KEY="$STRIPE_SECRET_KEY"
  export STRIPE_API_KEY
fi

if [ -z "${STRIPE_API_KEY:-}" ]; then
  echo "stripe: no API key. Set STRIPE_SECRET_KEY in backend/.env." >&2
  exit 1
fi

# Refuse to run against live credentials. This container exists so a local test
# purchase can grant credits; in production Stripe calls the public webhook URL
# directly and this service is not part of the stack. The guard is here so that
# a live key in the environment — a copied .env, a wrong compose file — fails
# loudly instead of quietly opening a second webhook path against real payments.
case "$STRIPE_API_KEY" in
  sk_test_* | rk_test_*) ;;
  *)
    echo "stripe: refusing to start — STRIPE_API_KEY is not a test-mode key." >&2
    echo "stripe: webhook forwarding is for local development only." >&2
    exit 1
    ;;
esac

exec stripe "$@"

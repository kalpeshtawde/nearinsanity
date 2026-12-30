# Stripe CLI, used to forward webhook events to the local backend.
#
# LOCAL DEVELOPMENT ONLY. Production receives webhooks directly from Stripe at
# the public URL (https://nearinsanity.com/api/v1/stripe/webhook/), so this
# image is wired up in docker-compose.dev.yml and never in the prod compose.
#
# The version is pinned so a rebuild cannot silently pick up a new CLI.
FROM alpine:3.20

ARG STRIPE_CLI_VERSION=1.55.11
# BuildKit supplies TARGETARCH (amd64 / arm64); fall back to the host's own
# machine type when the legacy builder is used.
ARG TARGETARCH

RUN apk add --no-cache curl tar ca-certificates \
 && arch="${TARGETARCH:-$(uname -m)}" \
 && case "$arch" in \
      amd64 | x86_64) stripe_arch="x86_64" ;; \
      arm64 | aarch64) stripe_arch="arm64" ;; \
      *) echo "unsupported architecture: $arch" >&2; exit 1 ;; \
    esac \
 && curl -fsSL -o /tmp/stripe.tar.gz \
      "https://github.com/stripe/stripe-cli/releases/download/v${STRIPE_CLI_VERSION}/stripe_${STRIPE_CLI_VERSION}_linux_${stripe_arch}.tar.gz" \
 && tar -xzf /tmp/stripe.tar.gz -C /usr/local/bin stripe \
 && rm /tmp/stripe.tar.gz \
 && stripe --version

COPY docker/stripe-entrypoint.sh /usr/local/bin/stripe-entrypoint
RUN chmod +x /usr/local/bin/stripe-entrypoint

ENTRYPOINT ["/usr/local/bin/stripe-entrypoint"]
CMD ["listen"]

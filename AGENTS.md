# Near Insanity — working notes

React 18 + Vite storefront (`src/`) in front of a Django/DRF backend
(`backend/`). Read this before changing prices, catalog counts, or checkout.

## Commands

```bash
# Frontend (Vite on :5178, proxies /api to the backend on :8001)
npm run dev
npm run build          # tsc --noEmit && vite build; run this before finishing

# Backend (Python 3.9 venv, Postgres from docker-compose.dev.yml on :5441)
cd backend
.venv/bin/python manage.py migrate
.venv/bin/python manage.py makemigrations gallery
.venv/bin/python manage.py test gallery      # 74 tests, ~21s
```

`backend/config/settings.py` calls `load_dotenv(backend/.env)`, so **tests run
with whatever keys are in `.env`** (including real Stripe test keys). Tests that
exercise the simulated-credits path wrap the class in
`@override_settings(STRIPE_SECRET_KEY="")`.

## Rules that exist because they were bugs

- **Prices have two sources of truth.** `src/pages/cartoon-data.ts` (display)
  and `backend/gallery/plans.py` (charged). They must agree, and the Stripe
  Price must match too — every checkout verifies the Price against `plans.py`
  and refuses to charge if they differ. The old site advertised $10 and charged
  $110.
- **Never hardcode the catalog size.** Use `useCatalogCount()` from
  `src/pages/gallery-api.ts`. The homepage used to claim "50+" while the gallery
  showed 33.
- **Engraving is included** in the price. There is no engraving add-on, no
  per-tier rate, and no 20/30 packs.
- **There is no chat widget.** The third-party chat embed was removed from the
  site and from the privacy policy; do not add one back without a price source
  that cannot drift from `plans.py`.
- **Email is a checkout dependency, not a nicety.** A guest buyer's account is
  created with no password, so the welcome email is the only way back in from
  another browser. Without `EMAIL_HOST` nothing is sent and the claim screen
  stops promising a message (it reads `welcome_email_sent` from the claim
  response), so a half-configured deploy cannot tell a buyer to check an inbox
  that will never receive anything.
- **Ownership is `OrderItem`.** A cartoon a customer owns is an `OrderItem`
  row joined to their `Order` — do not add a second entitlement table. The
  library page, the download endpoints, the gallery's `owned` flag and the
  checkout's "already in your library" guard all read that one source.
- **Guest checkout is the default purchase path.** Anonymous buyers go straight
  to Stripe (`/api/v1/stripe/guest-checkout-session/`); the account is created
  from the email Stripe collected and claimed once at
  `/checkout?status=success&session_id=…`. `/api/v1/subscribe/` is a
  local-dev-only endpoint that grants free credits and is refused whenever
  `STRIPE_SECRET_KEY` is set.
- **`dist/` is gitignored.** CI builds the Docker images; do not commit builds.

## Where things live

| Concern | File |
| --- | --- |
| Routes | `src/App.tsx` (`parseRouteFromPath`) |
| Storefront pages | `src/pages/cartoon-pages.tsx` |
| Marketing homepage | `src/pages/v2/HomeV2.tsx` |
| Account / checkout client | `src/pages/auth.tsx` |
| Gallery API + catalog count | `src/pages/gallery-api.ts` |
| Prices (frontend) | `src/pages/cartoon-data.ts` |
| Prices + plans (backend) | `backend/gallery/plans.py` |
| Checkout / Stripe / webhooks | `backend/gallery/views.py` |
| Library (owned + downloads) | `backend/gallery/views.py` (`LibraryView`), `src/pages/library-api.ts` |
| Account page | `LibraryPage` in `src/pages/cartoon-pages.tsx` (`/account`) |
| Welcome + password email | `backend/gallery/emails.py` |
| Models, newsletter list | `backend/gallery/models.py` |

/**
 * Compatibility theme for the existing storefront pages (gallery, pricing,
 * offers, contact, sign-in, checkout) so they match the v2 design system.
 *
 * The old pages are scoped under `.ni-root` and driven by CSS variables. This
 * sheet remaps those variables to the v2 palette/fonts and upgrades the shared
 * components (buttons, cards, forms, lightbox, selection bar) without touching
 * their behavior.
 */

export const LEGACY_V2_CSS = `
.ni2-legacy.ni-root {
  --ni-paper: var(--ni2-paper);
  --ni-paper-light: var(--ni2-cream);
  --ni-paper-deep: var(--ni2-paper-2);
  --ni-ink: var(--ni2-ink);
  --ni-ink-soft: var(--ni2-ink-soft);
  --ni-line: var(--ni2-line);
  --ni-red: var(--ni2-magenta);
  --ni-yellow: var(--ni2-lime);
  --ni-blue: var(--ni2-cyan);
  --ni-shadow: 8px 8px 0 rgba(11, 10, 30, 0.14);
  --ni-font-display: var(--ni2-font-display);
  --ni-font-body: var(--ni2-font-body);
  --ni-header-h: 104px;

  min-height: 0;
  background: transparent;
  background-image: none;
  color: var(--ni-ink);
  font-family: var(--ni-font-body);
  font-size: 16.5px;
  overflow-x: clip;
}

.ni2-legacy.ni-root ::selection {
  background: var(--ni2-lime);
  color: var(--ni2-ink);
}

.ni2-legacy.ni-root :focus-visible {
  outline-color: #00a8ff;
}

/* Align the old page containers with the v2 shell (1240 max, 34px gutters). */
.ni2-legacy .ni-section {
  max-width: 1240px;
  padding-left: clamp(18px, 4vw, 34px);
  padding-right: clamp(18px, 4vw, 34px);
  scroll-margin-top: 104px;
}

.ni2-legacy .ni-section--band,
.ni2-legacy .ni-section--packs,
.ni2-legacy .ni-section--personalize {
  max-width: none;
  padding-left: clamp(18px, 4vw, 34px);
  padding-right: clamp(18px, 4vw, 34px);
}

.ni2-legacy .ni-section--band > *,
.ni2-legacy .ni-section--packs > *,
.ni2-legacy .ni-section--personalize > * {
  max-width: 1172px;
}

.ni2-legacy .ni-page-head__inner,
.ni2-legacy .ni-offer-layout,
.ni2-legacy .ni-other-strip {
  max-width: 1172px;
}

.ni2-legacy .ni-gallery {
  gap: 22px;
}

.ni2-legacy .ni-page-head {
  padding-top: clamp(44px, 6vw, 76px);
}

.ni2-legacy .ni-contact-card {
  max-width: 720px;
}

.ni2-legacy .ni-auth-card {
  max-width: 560px;
}

/* The sign-in page uses a full-width card inside its two-column shell. */
.ni2-legacy .ni-auth-card.ni-auth-card--wide {
  max-width: none;
}

.ni2-legacy .ni-pricing {
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 1300px) {
  .ni2-legacy .ni-pricing {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .ni2-legacy .ni-pricing {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .ni2-legacy .ni-pricing {
    grid-template-columns: 1fr;
  }
}

/* Typography */
.ni2-legacy .ni-section-head__title,
.ni2-legacy .ni-offer-card__title,
.ni2-legacy .ni-offer__title,
.ni2-legacy .ni-pricing-card__name,
.ni2-legacy .ni-contact-card__name,
.ni2-legacy .ni-auth-card h3,
.ni2-legacy .ni-checkout-summary h3,
.ni2-legacy .ni-card__title,
.ni2-legacy .ni-lightbox__title,
.ni2-legacy .ni-placeholder__title {
  font-weight: 800;
  letter-spacing: -0.03em;
}

.ni2-legacy .ni-section-head__blurb,
.ni2-legacy .ni-offer-card__desc,
.ni2-legacy .ni-pricing-card__blurb,
.ni2-legacy .ni-contact-card__role,
.ni2-legacy .ni-auth-card p,
.ni2-legacy .ni-checkout-summary__sub {
  color: var(--ni2-ink-soft);
}

/* Errors are alerts, not body copy — this has to out-rank the rule above. */
.ni2-legacy .ni-auth-card p.ni-auth-error,
.ni2-legacy .ni-checkout-summary p.ni-auth-error {
  color: var(--ni2-magenta-deep);
}

.ni2-legacy .ni-kicker {
  background: var(--ni2-lime);
  color: var(--ni2-ink);
  border-radius: 999px;
  transform: rotate(-1deg);
  font-weight: 800;
  letter-spacing: 0.14em;
}

/* Buttons */
.ni2-legacy .ni-btn {
  border-radius: 999px;
  box-shadow: 0 4px 0 var(--ni2-ink);
  font-family: var(--ni2-font-body);
  font-weight: 800;
  padding: 12px 22px;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease;
}

.ni2-legacy .ni-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 var(--ni2-ink);
}

.ni2-legacy .ni-btn--primary {
  background: var(--ni2-ink);
  color: var(--ni2-paper);
  box-shadow: 0 4px 0 var(--ni2-ink);
}

.ni2-legacy .ni-btn--primary:hover {
  box-shadow: 0 6px 0 var(--ni2-ink);
}

.ni2-legacy .ni-btn--outline {
  background: transparent;
  color: var(--ni2-ink);
}

.ni2-legacy .ni-btn--outline:hover {
  background: var(--ni2-paper-2);
  box-shadow: 0 5px 0 rgba(11, 10, 30, 0.2);
}

/* Disabled means "busy", not "broken": mute the fill instead of fading an
   ink button into muddy grey. */
.ni2-legacy .ni-btn:disabled,
.ni2-legacy .ni-btn:disabled:hover {
  background: var(--ni2-paper-2);
  border-color: var(--ni2-line);
  color: var(--ni2-ink-soft);
  box-shadow: none;
  transform: none;
  opacity: 1;
  cursor: progress;
}

.ni2-legacy .ni-iconbtn {
  background: var(--ni2-cream);
  border-color: var(--ni2-ink);
  border-radius: 50%;
}

/* Cards and panels */
.ni2-legacy .ni-card,
.ni2-legacy .ni-pricing-card,
.ni2-legacy .ni-contact-card,
.ni2-legacy .ni-auth-card,
.ni2-legacy .ni-offer-card,
.ni2-legacy .ni-checkout-item,
.ni2-legacy .ni-checkout-summary,
.ni2-legacy .ni-engrave-card,
.ni2-legacy .ni-showcard,
.ni2-legacy .ni-lightbox,
.ni2-legacy .ni-offer__pending {
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  box-shadow: 8px 8px 0 rgba(11, 10, 30, 0.14);
}

.ni2-legacy .ni-card:hover {
  transform: translateY(-5px) rotate(-0.4deg);
  box-shadow: 8px 10px 0 var(--ni2-ink);
}

.ni2-legacy .ni-card__frame,
.ni2-legacy .ni-showcard__frame,
.ni2-legacy .ni-engrave-card__frame {
  background: var(--ni2-paper-2);
  border: 2px solid var(--ni2-ink);
  border-radius: 10px;
}

.ni2-legacy .ni-showcard,
.ni2-legacy .ni-showcard--1,
.ni2-legacy .ni-showcard--2,
.ni2-legacy .ni-showcard--3,
.ni2-legacy .ni-showcard--4 {
  transform: none;
}

.ni2-legacy .ni-showcard:hover {
  transform: translateY(-4px);
}

.ni2-legacy .ni-engrave-card,
.ni2-legacy .ni-engrave-card:nth-child(even) {
  transform: none;
}

.ni2-legacy .ni-engrave-card:hover {
  transform: translateY(-4px);
}

.ni2-legacy .ni-card__tag,
.ni2-legacy .ni-checkout-item__tag,
.ni2-legacy .ni-lightbox__tag {
  color: var(--ni2-magenta-deep);
  font-weight: 800;
}

.ni2-legacy .ni-card__callout {
  color: var(--ni2-magenta-deep);
  border-color: var(--ni2-magenta);
  background: rgba(255, 46, 147, 0.08);
}

.ni2-legacy .ni-funnel-badge {
  color: var(--ni2-magenta-deep);
  border-color: var(--ni2-magenta);
  background: rgba(255, 46, 147, 0.08);
}

.ni2-legacy .ni-pricing-card--membership {
  border-color: var(--ni2-magenta);
}

.ni2-legacy .ni-pricing-card__cta {
  padding-left: 14px;
  padding-right: 14px;
  font-size: 0.9rem;
  white-space: nowrap;
}

/* Offer rail */
.ni2-legacy .ni-offer-rail__item {
  border-radius: 999px;
  border-color: var(--ni2-line);
  background: rgba(255, 255, 255, 0.55);
}

.ni2-legacy .ni-offer-rail__item:not(.is-active):hover {
  background: var(--ni2-lime);
}

.ni2-legacy .ni-offer-rail__item.is-active {
  background: var(--ni2-ink);
  border-color: var(--ni2-ink);
  color: var(--ni2-paper);
  box-shadow: 4px 4px 0 rgba(11, 10, 30, 0.18);
}

/* Forms */
.ni2-legacy .ni-auth-form input,
.ni2-legacy .ni-checkout-url input {
  background: var(--ni2-paper);
  border: 2px solid var(--ni2-ink);
  border-radius: 12px;
  color: var(--ni2-ink);
}

.ni2-legacy .ni-auth-form input:focus-visible,
.ni2-legacy .ni-checkout-url input:focus-visible {
  outline: 3px solid var(--ni2-cyan);
  outline-offset: 2px;
}

/* A field flagged by checkout validation turns magenta, not just its message. */
.ni2-legacy .ni-checkout-url input[aria-invalid='true'] {
  border-color: var(--ni2-magenta);
}

.ni2-legacy .ni-mode-toggle {
  background: var(--ni2-paper);
  border-radius: 999px;
}

.ni2-legacy .ni-mode-toggle button {
  border-radius: 999px;
}

.ni2-legacy .ni-mode-toggle button.is-selected {
  background: var(--ni2-ink);
  color: var(--ni2-lime);
}

/* Selection bar */
.ni2-legacy .ni-select-bar {
  border: 2px solid var(--ni2-lime);
  box-shadow: 0 10px 30px rgba(11, 10, 30, 0.35);
}

.ni2-legacy .ni-select-bar__clear {
  color: rgba(241, 243, 255, 0.72);
}

.ni2-legacy .ni-select-bar__plan {
  color: var(--ni2-lime);
}

.ni2-legacy .ni-select-bar__cta {
  background: var(--ni2-lime);
  border-color: var(--ni2-lime);
  color: var(--ni2-ink);
}

.ni2-legacy .ni-select-bar__cta:hover {
  background: var(--ni2-cyan);
  border-color: var(--ni2-cyan);
}

/* Lightbox */
.ni2-legacy .ni-overlay {
  background: rgba(11, 10, 30, 0.82);
  backdrop-filter: blur(6px);
}

.ni2-legacy .ni-lightbox {
  box-shadow: 12px 12px 0 rgba(200, 255, 77, 0.9);
}

.ni2-legacy .ni-lightbox__figure img {
  background: var(--ni2-paper-2);
  border-radius: 8px;
}

/* Checkout */
.ni2-legacy .ni-checkout-item img {
  border: 2px solid var(--ni2-ink);
  border-radius: 8px;
}

.ni2-legacy .ni-checkout-summary {
  top: 104px;
}

.ni2-legacy .ni-checkout-engrave,
.ni2-legacy .ni-checkout-url {
  border-radius: 12px;
}

.ni2-legacy .ni-checkout__clear {
  border-radius: 999px;
}

.ni2-legacy .ni-paid-banner {
  background: var(--ni2-lime);
  color: var(--ni2-ink);
}

/* Misc */
.ni2-legacy .ni-gallery-note {
  border-top-color: var(--ni2-line);
}

.ni2-legacy .ni-license li::before {
  color: var(--ni2-magenta);
}

.ni2-legacy .ni-other-strip a,
.ni2-legacy .ni-offer__gallery-link {
  text-decoration-color: var(--ni2-magenta);
}

.ni2-legacy .ni-placeholder__scribble {
  color: var(--ni2-magenta);
}
`;

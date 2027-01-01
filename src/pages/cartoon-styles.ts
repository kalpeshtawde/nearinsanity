/**
 * Route-scoped styles for the Near Insanity concept preview.
 * Every selector lives under `.ni-root`, and the <style> tag is rendered only
 * while the demo is mounted — the ISHA Systems pages are never affected.
 */

export const NI_CSS = `
.ni-root,
.ni-root *,
.ni-root *::before,
.ni-root *::after {
  box-sizing: border-box;
}

.ni-root {
  /* Guard against horizontal scroll from the tilted hero frame. Using clip
     (unlike hidden) does not create a scroll container, so sticky still works. */
  overflow-x: clip;
  --ni-paper: #F6EFDF;
  --ni-paper-light: #FCF7EA;
  --ni-paper-deep: #EEE1C4;
  --ni-ink: #26201A;
  --ni-ink-soft: #5B5144;
  --ni-line: rgba(38, 32, 26, 0.16);
  --ni-red: #E4572E;
  --ni-yellow: #F5B301;
  --ni-blue: #2E6DA4;
  --ni-shadow: 6px 6px 0 rgba(38, 32, 26, 0.14);
  --ni-font-display: 'Fraunces', Georgia, serif;
  --ni-font-body: 'Public Sans', system-ui, -apple-system, sans-serif;

  min-height: 100vh;
  background-color: var(--ni-paper);
  background-image: radial-gradient(rgba(38, 32, 26, 0.05) 1px, transparent 1.4px);
  background-size: 22px 22px;
  color: var(--ni-ink);
  font-family: var(--ni-font-body);
  font-size: 17px;
  line-height: 1.6;
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

.ni-root ::selection {
  background: var(--ni-yellow);
  color: var(--ni-ink);
}

.ni-root :focus-visible {
  outline: 3px solid var(--ni-blue);
  outline-offset: 2px;
}

.ni-root button {
  font-family: inherit;
  cursor: pointer;
}

.ni-root code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.82em;
  background: var(--ni-paper-deep);
  border-radius: 4px;
  padding: 1px 5px;
}

/* ---------------- Header ---------------- */

.ni-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(246, 239, 223, 0.92);
  backdrop-filter: blur(8px);
  border-bottom: 2px solid var(--ni-ink);
}

.ni-header__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.ni-wordmark {
  display: inline-flex;
  align-items: center;
  background: none;
  border: 0;
  padding: 0;
  color: var(--ni-ink);
  line-height: 1;
}

/* Custom logo: winged toaster + stacked comic wordmark. */
.ni-logo {
  display: block;
  height: 68px;
  width: auto;
}

@media (max-width: 640px) {
  .ni-logo {
    height: 44px;
  }
  .ni-header__inner {
    padding: 8px 14px;
    gap: 8px;
  }
  .ni-nav {
    gap: 4px;
  }
  .ni-nav a,
  .ni-nav button {
    padding: 7px 10px;
    font-size: 0.86rem;
  }
  .ni-nav button.ni-nav-cta {
    padding: 7px 12px;
  }
}

.ni-logo__near,
.ni-logo__insanity {
  font-family: 'Bangers', 'Comic Sans MS', 'Segoe Print', cursive;
  fill: var(--ni-ink);
}

.ni-logo__near {
  font-size: 48px;
  letter-spacing: 0.02em;
}

.ni-logo__insanity {
  font-size: 40px;
  letter-spacing: 0.02em;
}

.ni-nav {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.ni-nav a,
.ni-nav button {
  background: none;
  border: 0;
  padding: 9px 14px;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--ni-ink);
  text-decoration: none;
  border-radius: 999px;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.ni-nav a:hover,
.ni-nav button:hover {
  background: var(--ni-yellow);
}

/* Current page indicator (e.g. Gallery while on /gallery). */
.ni-nav a[aria-current='page'] {
  background: var(--ni-paper-deep);
  font-weight: 800;
}

/* Compact dark pill CTA (Try Live Preview) on the far right. */
.ni-nav button.ni-nav-cta {
  background: var(--ni-ink);
  color: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  padding: 8px 18px;
  font-weight: 700;
}

.ni-nav button.ni-nav-cta:hover {
  background: var(--ni-red);
  border-color: var(--ni-red);
}

/* ---------------- Shared bits ---------------- */

.ni-kicker {
  display: inline-block;
  background: var(--ni-yellow);
  color: var(--ni-ink);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 999px;
  transform: rotate(-1deg);
}

.ni-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: 14px;
  font-size: 1.02rem;
  font-weight: 700;
  padding: 14px 26px;
  border: 2px solid var(--ni-ink);
  text-decoration: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}

.ni-btn--primary {
  background: var(--ni-ink);
  color: var(--ni-paper-light);
  box-shadow: 5px 5px 0 rgba(38, 32, 26, 0.35);
}

.ni-btn--primary:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0 rgba(38, 32, 26, 0.35);
}

.ni-btn--outline {
  background: transparent;
  color: var(--ni-ink);
}

.ni-btn--outline:hover {
  background: var(--ni-yellow);
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 rgba(38, 32, 26, 0.2);
}

/* ---------------- Sections / page heads ---------------- */

.ni-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: clamp(64px, 8vw, 110px) 24px;
  scroll-margin-top: 96px;
}

/* Page-level header (gallery, offer pages) */
.ni-page-head {
  padding-top: clamp(72px, 10vw, 140px);
}

/* Match the offer card container (1120px) so headings align with the card. */
.ni-section--band .ni-page-head__inner {
  max-width: 1120px;
  margin: 0 auto;
}

.ni-page-head__pills {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.ni-section--band {
  background: var(--ni-paper-light);
  border-top: 2px solid var(--ni-ink);
  border-bottom: 2px solid var(--ni-ink);
  max-width: none;
}

.ni-section--band > * {
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

.ni-section--packs {
  background: var(--ni-paper-deep);
  border-top: 2px solid var(--ni-ink);
  border-bottom: 2px solid var(--ni-ink);
  max-width: none;
}

.ni-section--packs > * {
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

.ni-section-head {
  margin-bottom: 44px;
}

.ni-section-head__title {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: clamp(2.1rem, 4.6vw, 3.1rem);
  letter-spacing: -0.02em;
  line-height: 1.05;
  margin: 16px 0 10px;
}

.ni-section-head__blurb {
  color: var(--ni-ink-soft);
  max-width: 58ch;
  margin: 0;
  font-size: 1.06rem;
}

/* ---------------- Hero ---------------- */

.ni-hero {
  max-width: 1200px;
  margin: 0 auto;
  padding: clamp(64px, 9vw, 128px) 24px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 56px;
  align-items: center;
}

@media (min-width: 1120px) {
  .ni-hero {
    grid-template-columns: 1.02fr 1fr;
    gap: 64px;
  }
}

.ni-hero__title {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: clamp(2.9rem, 7vw, 5.1rem);
  line-height: 0.98;
  letter-spacing: -0.03em;
  margin: 22px 0 18px;
}

.ni-hero__title em {
  font-style: italic;
  color: var(--ni-red);
}

.ni-hero__lead {
  font-size: 1.18rem;
  color: var(--ni-ink-soft);
  max-width: 46ch;
  margin: 0 0 30px;
}

.ni-hero__actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

/* Longer sales headline: smaller scale, wraps naturally, still fits mobile. */
.ni-hero__title--long {
  font-size: clamp(1.75rem, 4.2vw, 3.4rem);
  line-height: 1.1;
}

/* ---------------- Sales letter ---------------- */

.ni-letter {
  max-width: 760px;
  margin: 0 auto;
}

.ni-letter h2 {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 46px 0 14px;
}

.ni-letter h2:first-child {
  margin-top: 0;
}

.ni-letter p {
  margin: 0 0 16px;
  font-size: 1.05rem;
  line-height: 1.65;
}

.ni-letter__list {
  margin: 0 0 18px;
  padding-left: 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 1.03rem;
  line-height: 1.6;
}

.ni-letter__list li::marker {
  color: var(--ni-red);
}

.ni-letter__cta {
  margin: 26px 0 10px;
}

.ni-letter__fineprint {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ni-ink-soft);
}

/* Anchor targets: keep the pack heading clear of the sticky header.
   --ni-header-h is measured at runtime (it wraps on small screens). */
#ni-offers,
#starter-pack {
  scroll-margin-top: calc(var(--ni-header-h, 90px) + 16px);
}

.ni-anchor {
  display: block;
  height: 0;
  overflow: hidden;
}

.ni-hero__art-col {
  justify-self: center;
  width: 100%;
  max-width: 560px;
  /* Room for the -1.5deg tilt and the offset shadow on narrow screens. */
  padding: 10px 14px;
}

/* ---------------- Cartoon cards ---------------- */

.ni-card {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  width: 100%;
  text-align: left;
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 6px;
  padding: 14px;
  box-shadow: var(--ni-shadow);
  color: var(--ni-ink);
  text-decoration: none;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.ni-card:hover {
  transform: translateY(-4px) rotate(0deg);
  box-shadow: 9px 9px 0 rgba(38, 32, 26, 0.18);
}

.ni-card__frame {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 auto;
  min-height: 0;
  background: #fff;
  border: 1.5px solid var(--ni-line);
  overflow: hidden;
}

.ni-card__frame img {
  display: block;
  width: 100%;
  height: 100%;
  /* Full frame, captions and all — never cropped or overlaid. */
  object-fit: contain;
}

.ni-card__caption {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 14px 4px 4px;
}

.ni-card__title {
  font-family: var(--ni-font-display);
  font-weight: 700;
  font-size: 1.12rem;
  line-height: 1.25;
}

.ni-card__tag {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ni-ink-soft);
}

/* Hero callout: live example domain engraved on every cartoon. */
.ni-card__callout {
  align-self: flex-start;
  margin-top: 8px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--ni-red);
  border: 1.5px solid var(--ni-red);
  border-radius: 999px;
  padding: 4px 12px;
  background: rgba(228, 87, 46, 0.06);
}

/* Hero artwork: a tilted, framed piece. */
.ni-hero__art {
  transform: rotate(-1.5deg);
}

.ni-hero__art:hover {
  transform: rotate(0deg) translateY(-4px);
}

/* ---------------- Gallery ---------------- */

/* Responsive grid that scales to Bob's full catalog — extra entries in the
   CARTOONS array simply flow into new columns/rows. */
.ni-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
  /* Cards stretch to the tallest in the row, so the buy/download button on
     every card sits on the same line. */
  align-items: stretch;
}

.ni-gallery-note {
  margin: 34px 0 0;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--ni-ink-soft);
  border-top: 2px solid var(--ni-line);
  padding-top: 18px;
}

/* ---------------- Placeholder (artwork not dropped in yet) ---------------- */

.ni-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 280px;
  padding: 28px 18px;
  text-align: center;
  color: var(--ni-ink-soft);
}

.ni-placeholder__scribble {
  color: var(--ni-red);
  opacity: 0.85;
}

.ni-placeholder__title {
  font-family: var(--ni-font-display);
  font-weight: 700;
  font-size: 1.15rem;
  color: var(--ni-ink);
}

.ni-placeholder__hint {
  font-size: 0.85rem;
  max-width: 40ch;
}

/* ---------------- Lightbox ---------------- */

.ni-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(38, 32, 26, 0.84);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.ni-lightbox {
  position: relative;
  width: 100%;
  max-width: 1000px;
  max-height: 92vh;
  overflow-y: auto;
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 8px;
  box-shadow: 10px 10px 0 rgba(0, 0, 0, 0.35);
}

.ni-lightbox__figure {
  margin: 0;
  padding: 20px 20px 0;
  text-align: center;
}

.ni-lightbox__figure img {
  display: block;
  max-width: 100%;
  max-height: 72vh;
  width: auto;
  height: auto;
  margin: 0 auto;
  background: #fff;
}

.ni-lightbox__caption {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 16px 8px 22px;
}

.ni-lightbox__title {
  font-family: var(--ni-font-display);
  font-weight: 700;
  font-size: 1.45rem;
  line-height: 1.2;
}

.ni-lightbox__tag {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ni-ink-soft);
}

.ni-lightbox__credit {
  font-size: 0.85rem;
  color: var(--ni-ink-soft);
  margin-top: 4px;
}

.ni-iconbtn {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 2px solid var(--ni-ink);
  font-size: 1.05rem;
  line-height: 1;
  transition: transform 0.15s ease, background-color 0.15s ease;
}

.ni-iconbtn:hover {
  background: var(--ni-yellow);
  transform: rotate(6deg);
}

.ni-iconbtn--close {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 2;
  background: var(--ni-ink);
  color: var(--ni-paper-light);
}

.ni-navbtn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 2px solid var(--ni-ink);
  background: var(--ni-paper-light);
  font-size: 1.15rem;
  transition: background-color 0.15s ease, transform 0.15s ease;
}

.ni-navbtn:hover {
  background: var(--ni-yellow);
}

.ni-navbtn--prev {
  left: 12px;
}

.ni-navbtn--next {
  right: 12px;
}

@media (max-width: 640px) {
  .ni-navbtn {
    width: 38px;
    height: 38px;
    font-size: 1rem;
  }
  .ni-navbtn--prev {
    left: 6px;
  }
  .ni-navbtn--next {
    right: 6px;
  }
}

/* ---------------- How it works (homepage intro) ---------------- */

.ni-section--intro {
  background: var(--ni-paper-light);
  border-top: 2px solid var(--ni-ink);
  border-bottom: 2px solid var(--ni-ink);
  max-width: none;
}

.ni-section--intro > * {
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

.ni-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
  margin-top: 40px;
}

.ni-step {
  position: relative;
  background: var(--ni-paper);
  border: 2px solid var(--ni-ink);
  border-radius: 8px;
  padding: 26px 24px;
  box-shadow: var(--ni-shadow);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ni-step__num {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 0.95rem;
  color: var(--ni-red);
}

.ni-step__title {
  font-family: var(--ni-font-display);
  font-weight: 700;
  font-size: 1.25rem;
  line-height: 1.2;
}

.ni-step__text {
  margin: 0;
  color: var(--ni-ink-soft);
  font-size: 0.98rem;
}

.ni-step__link {
  margin-top: auto;
  font-weight: 700;
  color: var(--ni-ink);
  text-decoration: underline;
  text-decoration-color: var(--ni-red);
  text-underline-offset: 4px;
}

/* Sample custom domain engraved on the front frame's plaque. */
.ni-plaque-tag {
  position: absolute;
  left: 10%;
  right: 10%;
  bottom: 4%;
  display: block;
  padding: 3px 7px;
  background: rgb(100, 69, 51);
  border-radius: 2px;
  color: #F6EFDF;
  font-family: var(--ni-font-display);
  font-weight: 600;
  font-size: clamp(0.62rem, 1.1vw, 0.78rem);
  line-height: 1.15;
  letter-spacing: 0.02em;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ---------------- Offer pages ---------------- */

.ni-offer__title {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: clamp(2.6rem, 6vw, 4.2rem);
  letter-spacing: -0.02em;
  line-height: 1;
  margin: 20px 0 8px;
}

.ni-offer__gallery-link {
  display: inline-block;
  margin: 12px 0 34px;
  font-weight: 700;
  color: var(--ni-ink);
  text-decoration: underline;
  text-decoration-color: var(--ni-red);
  text-underline-offset: 4px;
}

.ni-offer__pending {
  border: 2px dashed var(--ni-line);
  border-radius: 10px;
  padding: 16px 18px;
  background: var(--ni-paper-light);
  color: var(--ni-ink-soft);
  font-size: 0.98rem;
}

/* ---------------- Offer layout (card + vertical tier rail) ---------------- */

.ni-offer-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  max-width: 1120px;
  margin: 0 auto;
}

@media (min-width: 1100px) {
  .ni-offer-layout {
    grid-template-columns: minmax(0, 1fr);
    align-items: stretch;
  }
}

/* Vertical rail: all five offers stacked from the card's top edge. */
.ni-offer-rail {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ni-offer-rail__item {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  min-height: 56px;
  border-radius: 14px;
  border: 1px solid var(--ni-ink);
  padding: 12px 14px;
  background: rgba(255, 255, 255, 0.6);
  color: var(--ni-ink);
  text-decoration: none;
  transition: background-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
}

.ni-offer-rail__item:not(.is-active) {
  padding-right: 34px;
}

.ni-offer-rail__item:not(.is-active):hover {
  background: var(--ni-yellow);
  transform: translateX(-2px);
}

.ni-offer-rail__item.is-active {
  background: #1c1917;
  border-color: #1c1917;
  color: #fff;
}

.ni-offer-rail__line1 {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-weight: 700;
  font-size: 0.95rem;
}

.ni-offer-rail__price {
  font-weight: 600;
  font-size: 0.78rem;
  opacity: 0.82;
  white-space: nowrap;
}

.ni-offer-rail__domain {
  font-size: 0.74rem;
  font-weight: 600;
  opacity: 0.78;
}

.ni-offer-rail__arrow {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--ni-red);
}

/* ---------------- Main offer card (single column, big art) ---------------- */

.ni-offer-card {
  display: flex;
  flex-direction: column;
  gap: 28px;
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 14px;
  padding: clamp(26px, 4vw, 40px);
  box-shadow: var(--ni-shadow);
}

.ni-offer-card__top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.ni-funnel-badge {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--ni-red);
  border: 1.5px solid var(--ni-red);
  border-radius: 999px;
  padding: 4px 12px;
  background: rgba(228, 87, 46, 0.06);
}

.ni-offer-card__title {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: clamp(2rem, 4.4vw, 2.8rem);
  letter-spacing: -0.02em;
  line-height: 1.05;
  margin: 0;
}

.ni-offer__lede {
  margin: 0 0 10px;
  color: var(--ni-ink-soft);
  font-size: 1.05rem;
  max-width: 58ch;
}

.ni-offer__guarantee {
  margin: 14px 0 0;
  padding: 12px 14px;
  border: 2px solid var(--ni-ink);
  background: var(--ni-paper-light);
  font-size: 0.92rem;
  line-height: 1.45;
  max-width: 46ch;
}

.ni-offer-card__desc {
  margin: 0;
  color: var(--ni-ink-soft);
  font-size: 1.02rem;
  max-width: 52ch;
}

/* Large 2×2 artwork showcase — the primary selling point. */
.ni-showcase {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  width: 100%;
  margin: 6px 0 2px;
}

.ni-showcase--single {
  grid-template-columns: minmax(0, 1fr);
  max-width: 620px;
}

.ni-showcard {
  display: block;
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 8px;
  padding: 10px;
  box-shadow: var(--ni-shadow);
  transition: transform 0.18s ease;
}

.ni-showcard__frame {
  position: relative;
  display: block;
  background: #fff;
  border: 1.5px solid var(--ni-line);
  overflow: hidden;
}

.ni-showcard__frame img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

.ni-showcard--1 { transform: rotate(-1.5deg); }
.ni-showcard--2 { transform: rotate(1deg); }
.ni-showcard--3 { transform: rotate(0.8deg); }
.ni-showcard--4 { transform: rotate(-0.8deg); }

.ni-showcard:hover {
  transform: rotate(0deg);
  z-index: 2;
}

/* Bottom row: pricing & CTA alongside license checkmarks. */
.ni-offer-card__bottom {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  border-top: 2px solid var(--ni-line);
  padding-top: 24px;
}

@media (min-width: 900px) {
  .ni-offer-card__bottom {
    grid-template-columns: 1.1fr 1fr;
    gap: 40px;
    align-items: center;
  }
}

.ni-offer-card__pricing {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* With Your Website URL vs. Unbranded Pack selector. */
.ni-mode-toggle {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  background: var(--ni-paper);
  border: 2px solid var(--ni-ink);
  border-radius: 12px;
  padding: 6px;
}

.ni-mode-toggle button {
  font-family: var(--ni-font-body);
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--ni-ink-soft);
  background: transparent;
  border: 0;
  border-radius: 8px;
  padding: 12px 10px;
  min-height: 44px;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.ni-mode-toggle button.is-selected {
  background: var(--ni-ink);
  color: var(--ni-paper-light);
}

.ni-price-display {
  margin: 4px 0 0;
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: clamp(2.6rem, 5vw, 3.6rem);
  line-height: 1;
}

.ni-price-display span {
  font-size: 0.45em;
  font-weight: 600;
  color: var(--ni-ink-soft);
}

.ni-price-sub {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--ni-ink-soft);
}

.ni-offer-card__cta {
  width: 100%;
  justify-content: center;
  margin-top: 4px;
}

.ni-license {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ni-license li {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 0.92rem;
  font-weight: 600;
}

.ni-license li::before {
  content: '✓';
  flex-shrink: 0;
  font-weight: 800;
  color: var(--ni-red);
}

/* ---------------- Other offers strip ---------------- */

.ni-other-strip {
  max-width: 1120px;
  margin: 26px auto 0;
  text-align: center;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--ni-ink-soft);
}

.ni-other-strip a {
  color: var(--ni-ink);
  font-weight: 700;
  text-decoration: underline;
  text-decoration-color: var(--ni-red);
  text-underline-offset: 3px;
}

/* ---------------- Engraved samples ---------------- */

.ni-section--personalize {
  background: var(--ni-paper-light);
  border-top: 2px solid var(--ni-ink);
  border-bottom: 2px solid var(--ni-ink);
  max-width: none;
}

.ni-section--personalize > * {
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

/* 2×2 grid of engraved Thanksgiving frames. */
.ni-engrave {
  display: grid;
  grid-template-columns: 1fr;
  gap: 26px;
}

@media (min-width: 720px) {
  .ni-engrave {
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }
}

.ni-engrave-card {
  margin: 0;
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 10px;
  padding: 12px;
  box-shadow: var(--ni-shadow);
  transform: rotate(-0.6deg);
  transition: transform 0.18s ease;
}

.ni-engrave-card:nth-child(even) {
  transform: rotate(0.6deg);
}

.ni-engrave-card:hover {
  transform: rotate(0deg);
}

.ni-engrave-card__frame {
  display: block;
  background: #fff;
  border: 1.5px solid var(--ni-line);
  overflow: hidden;
}

.ni-engrave-card__frame img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

.ni-engrave-card__caption {
  display: block;
  text-align: center;
  padding: 12px 4px 4px;
  font-family: var(--ni-font-display);
  font-weight: 700;
  font-size: 1.25rem;
  color: var(--ni-red);
}

/* ---------------- Footer ---------------- */

.ni-footer {
  border-top: 2px solid var(--ni-ink);
  background: var(--ni-paper-light);
}

.ni-footer__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 26px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.ni-footer__brand {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 1.1rem;
}

.ni-footer__brand em {
  font-style: italic;
  color: var(--ni-red);
}

.ni-footer__meta {
  font-size: 0.86rem;
  color: var(--ni-ink-soft);
}

.ni-footer__right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.ni-footer__credit {
  font-size: 0.82rem;
  color: var(--ni-ink-soft);
}

.ni-footer__credit a {
  color: var(--ni-red);
  font-weight: 700;
  text-decoration: none;
}

.ni-footer__credit a:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .ni-footer__right {
    align-items: flex-start;
  }
}

/* ---------------- Selection + checkout ---------------- */

.ni-card-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* Checkbox pinned to the bottom-right corner of each gallery card. */
.ni-select-check {
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 3;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  cursor: pointer;
}

/* The real input is invisible but covers the circle (keyboard + click). */
.ni-select-check input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
  z-index: 2;
}

/* Visual circle (inputs can't render ::after, so the check lives here). */
.ni-select-check__mark {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 2.5px solid var(--ni-ink);
  border-radius: 50%;
  background: var(--ni-paper-light);
  box-shadow: 2px 2px 0 rgba(38, 32, 26, 0.28);
  transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
}

.ni-select-check:hover .ni-select-check__mark {
  transform: scale(1.08);
}

.ni-select-check input:checked + .ni-select-check__mark {
  background: var(--ni-red);
  border-color: var(--ni-red);
}

.ni-select-check input:checked + .ni-select-check__mark::after {
  content: '';
  width: 13px;
  height: 7px;
  border-left: 3px solid #fff;
  border-bottom: 3px solid #fff;
  transform: rotate(-45deg) translate(1px, -2px);
}

.ni-select-check input:focus-visible + .ni-select-check__mark {
  outline: 3px solid var(--ni-yellow);
  outline-offset: 2px;
}

/* Buy action under each gallery card. The checkbox sits above it, still in the
   bottom-right corner of the card itself. */
.ni-card-wrap--buy .ni-select-check {
  bottom: 66px;
}

.ni-card__buy-btn {
  display: block;
  width: 100%;
  margin-top: 8px;
  padding: 11px 14px;
  font-family: inherit;
  font-size: 0.92rem;
  font-weight: 700;
  color: #fff;
  background: var(--ni-red);
  border: 2px solid var(--ni-ink);
  border-radius: 6px;
  box-shadow: 3px 3px 0 rgba(38, 32, 26, 0.28);
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.ni-card__buy-btn:hover {
  transform: translateY(-2px);
  box-shadow: 5px 5px 0 rgba(38, 32, 26, 0.28);
}

.ni-card__buy-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* An owned cartoon: the download replaces the buy action. */
.ni-card__buy-btn--owned {
  background: var(--ni-ink);
  color: var(--ni-paper-light);
}

/* "Purchased" pill on a cartoon the account already owns. */
.ni-owned-tag {
  position: absolute;
  top: 22px;
  left: 22px;
  z-index: 3;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--ni-ink);
  color: var(--ni-paper-light);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  box-shadow: 2px 2px 0 rgba(38, 32, 26, 0.3);
}

/* Library header: count on the left, "download all" on the right. */
.ni-library__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  /* auto side margins: the band section centres its children, and a bare
     zero here would drop this strip out of line with the grid below it. */
  margin: 6px auto 26px;
  padding: 14px 18px;
  border: 2px solid var(--ni-ink);
  border-radius: 6px;
  background: var(--ni-paper-light);
  box-shadow: var(--ni-shadow);
  font-weight: 700;
}

@media (max-width: 560px) {
  .ni-library__bar {
    flex-direction: column;
    align-items: stretch;
  }

  .ni-library__bar .ni-btn {
    justify-content: center;
    width: 100%;
  }
}

/* Floating selection bar (bottom center, visible once items are picked). */
.ni-select-bar {
  position: fixed;
  left: 50%;
  bottom: 16px;
  transform: translateX(-50%);
  z-index: 900;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 12px 10px 18px;
  background: var(--ni-ink);
  color: var(--ni-paper);
  border-radius: 999px;
  box-shadow: 6px 6px 0 rgba(38, 32, 26, 0.28);
  font-size: 0.92rem;
  white-space: nowrap;
}

.ni-select-bar__count {
  font-weight: 800;
}

.ni-select-bar__plan {
  color: var(--ni-yellow);
  font-weight: 700;
}

.ni-select-bar__clear {
  background: none;
  border: none;
  padding: 0;
  color: rgba(246, 239, 223, 0.8);
  text-decoration: underline;
  cursor: pointer;
  font-size: 0.85rem;
  font-family: inherit;
}

.ni-select-bar__cta {
  display: inline-block;
  background: var(--ni-red);
  color: #fff;
  font-family: inherit;
  font-weight: 800;
  font-size: 0.92rem;
  padding: 8px 18px;
  border-radius: 999px;
  text-decoration: none;
  border: 2px solid var(--ni-red);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.ni-select-bar__cta:hover {
  background: transparent;
  color: var(--ni-red);
}

/* Checkout page */
.ni-checkout {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 34px;
  align-items: start;
  margin-top: 10px;
}

.ni-checkout__items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 18px;
}

.ni-checkout-item {
  position: relative;
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 6px;
  padding: 10px;
  box-shadow: var(--ni-shadow);
}

.ni-checkout-item img {
  display: block;
  width: 100%;
  height: auto;
  border: 1.5px solid var(--ni-line);
}

.ni-checkout-item__meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 2px 0;
}

.ni-checkout-item__title {
  font-family: var(--ni-font-display);
  font-weight: 700;
  font-size: 1rem;
  line-height: 1.25;
}

.ni-checkout-item__tag {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ni-ink-soft);
}

.ni-checkout-item__remove {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 30px;
  height: 30px;
}

.ni-checkout-summary {
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 6px;
  box-shadow: var(--ni-shadow);
  padding: 22px;
  position: sticky;
  top: 90px;
  /* Keep the box clear of the sticky header when the selection bar jumps here. */
  scroll-margin-top: 96px;
}

.ni-checkout-summary h3 {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 1.5rem;
  margin: 0 0 4px;
}

.ni-checkout-summary__sub {
  margin: 0 0 14px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ni-ink-soft);
}

.ni-checkout-summary__rows {
  margin: 16px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ni-checkout-summary__rows > div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 0.95rem;
}

.ni-checkout-summary__rows dt {
  color: var(--ni-ink-soft);
}

.ni-checkout-summary__rows dd {
  font-weight: 700;
  margin: 0;
}

.ni-checkout-summary__total {
  border-top: 2px solid var(--ni-line);
  padding-top: 10px;
}

.ni-checkout-summary__total dt,
.ni-checkout-summary__total dd {
  font-size: 1.15rem;
  font-weight: 900;
  color: var(--ni-ink);
}

.ni-checkout-summary__cta {
  width: 100%;
  margin-top: 6px;
  text-align: center;
}

.ni-checkout-summary__link {
  display: block;
  margin-top: 14px;
  text-align: center;
  color: var(--ni-ink-soft);
  font-weight: 600;
}

.ni-checkout__clear {
  margin-top: 26px;
}

/* Disabled primary actions read as unavailable. */
.ni-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  box-shadow: none;
}

/* Engraving question inside the checkout summary */
.ni-checkout-engrave {
  margin: 4px 0 16px;
  padding: 14px;
  border: 1.5px dashed var(--ni-line);
  border-radius: 6px;
  background: rgba(245, 179, 1, 0.08);
}

.ni-checkout-engrave h4 {
  margin: 0 0 4px;
  font-family: var(--ni-font-display);
  font-weight: 700;
  font-size: 1.05rem;
}

.ni-checkout-engrave p {
  margin: 0 0 10px;
  font-size: 0.86rem;
  color: var(--ni-ink-soft);
}

/* The URL alert sits under the field with its own breathing room. */
.ni-checkout-engrave p.ni-auth-error {
  margin: 10px 0 0;
  font-size: 0.88rem;
}

.ni-checkout-url {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 12px;
  font-weight: 700;
  font-size: 0.88rem;
}

.ni-checkout-url input {
  font: inherit;
  font-weight: 500;
  padding: 9px 12px;
  border: 2px solid var(--ni-ink);
  border-radius: 6px;
  background: #fff;
  color: var(--ni-ink);
}

.ni-checkout-url input:focus-visible {
  outline: 3px solid var(--ni-yellow);
  outline-offset: 1px;
}

/* Pricing page */
.ni-pricing {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 26px;
  align-items: stretch;
  margin-top: 10px;
}

.ni-pricing-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 6px;
  padding: 20px;
  box-shadow: var(--ni-shadow);
}

.ni-pricing-card--membership {
  border-color: var(--ni-red);
}

.ni-pricing-card__name {
  margin: 4px 0 0;
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 1.3rem;
  line-height: 1.2;
}

.ni-pricing-card__blurb {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ni-ink-soft);
}

.ni-pricing-card__price {
  margin: 6px 0 0;
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 2rem;
  line-height: 1;
}

.ni-pricing-card__price span {
  font-family: var(--ni-font-body);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ni-ink-soft);
}

.ni-pricing-card__addon {
  margin: 0 0 16px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ni-ink-soft);
}

.ni-pricing-card__addon strong {
  color: var(--ni-red);
}

.ni-pricing-card__cta {
  margin-top: auto;
  text-align: center;
}

@media (max-width: 860px) {
  .ni-checkout {
    grid-template-columns: 1fr;
  }
  .ni-checkout-summary {
    position: static;
  }
  .ni-select-bar {
    flex-wrap: wrap;
    justify-content: center;
    max-width: calc(100vw - 24px);
    white-space: normal;
    text-align: center;
    border-radius: 18px;
  }
}

/* ---------------- Contact ---------------- */

.ni-contact-card {
  max-width: 560px;
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 6px;
  box-shadow: var(--ni-shadow);
  padding: 28px 24px 24px;
}

.ni-contact-card__name {
  margin: 0;
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: clamp(1.6rem, 3vw, 2rem);
  line-height: 1.1;
}

.ni-contact-card__role {
  margin: 6px 0 20px;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--ni-ink-soft);
}

.ni-contact-list {
  list-style: none;
  margin: 0 0 22px;
  padding: 0;
  border-top: 2px solid var(--ni-line);
}

.ni-contact-list li {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 14px 0;
  border-bottom: 2px solid var(--ni-line);
}

.ni-contact-list__label {
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ni-ink-soft);
}

.ni-contact-list a {
  font-weight: 700;
  color: var(--ni-ink);
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-decoration-color: var(--ni-yellow);
  text-underline-offset: 3px;
}

.ni-contact-list a:hover {
  color: var(--ni-red);
  text-decoration-color: var(--ni-red);
}

.ni-contact-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

/* ---------------- Account + credits ---------------- */

/* Account menu: name in the header, click reveals email + Sign out. */
.ni-user-menu {
  position: relative;
}

.ni-user-menu__button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: 0;
  padding: 9px 14px;
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--ni-ink);
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.ni-user-menu__button:hover {
  background: var(--ni-yellow);
}

.ni-user-menu__panel {
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  z-index: 200;
  min-width: 220px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px;
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 12px;
  box-shadow: var(--ni-shadow);
}

.ni-user-menu__email {
  padding: 4px 8px;
  font-size: 0.8rem;
  color: var(--ni-ink-soft);
  overflow: hidden;
  text-overflow: ellipsis;
}

.ni-user-menu__panel button {
  text-align: left;
  background: none;
  border: 0;
  border-radius: 8px;
  padding: 10px 8px;
  font-family: inherit;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--ni-ink);
  cursor: pointer;
}

.ni-user-menu__panel button:hover {
  background: var(--ni-paper-deep);
}

.ni-credits-chip {
  display: inline-block;
  background: var(--ni-yellow);
  color: var(--ni-ink);
  font-weight: 800;
  font-size: 0.85rem;
  padding: 6px 14px;
  border-radius: 999px;
  border: 2px solid var(--ni-ink);
}

.ni-credits-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  background: rgba(245, 179, 1, 0.12);
  border: 1.5px solid rgba(245, 179, 1, 0.5);
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 0.9rem;
  margin-bottom: 14px;
}

.ni-credits-row--anon {
  justify-content: center;
  color: var(--ni-ink-soft);
  font-weight: 600;
}

.ni-auth-card {
  max-width: 460px;
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 6px;
  box-shadow: var(--ni-shadow);
  padding: 24px;
}

.ni-auth-card h3 {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 1.3rem;
  margin: 0 0 6px;
}

.ni-auth-card p {
  margin: 0 0 14px;
  color: var(--ni-ink-soft);
  font-size: 0.92rem;
}

.ni-auth-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 16px;
}

.ni-auth-form label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-weight: 700;
  font-size: 0.9rem;
}

.ni-auth-form input {
  font: inherit;
  padding: 10px 12px;
  border: 2px solid var(--ni-ink);
  border-radius: 6px;
  background: #fff;
  color: var(--ni-ink);
}

.ni-auth-form input:focus-visible {
  outline: 3px solid var(--ni-yellow);
  outline-offset: 1px;
}

.ni-auth-error {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin: 0;
  padding: 10px 14px;
  background: rgba(255, 46, 147, 0.08);
  border: 2px solid var(--ni-red);
  border-radius: 10px;
  color: var(--ni-red);
  font-weight: 700;
  font-size: 0.9rem;
  line-height: 1.45;
}

.ni-auth-error__action {
  display: inline;
  background: none;
  border: 0;
  padding: 0;
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 800;
  color: inherit;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
  cursor: pointer;
}

.ni-auth-error__action:hover {
  color: var(--ni-ink);
}

.ni-auth-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 8px;
}

.ni-checkout-order {
  font-size: 0.95rem;
  color: var(--ni-ink-soft);
  margin: 0 0 18px;
}

.ni-checkout-order code {
  font-size: 0.9rem;
  background: var(--ni-paper-deep);
  padding: 2px 8px;
  border-radius: 4px;
}

/* Payment-return banner */
.ni-paid-banner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  background: var(--ni-yellow);
  color: var(--ni-ink);
  font-weight: 700;
  font-size: 0.92rem;
  padding: 10px 16px;
  border-bottom: 2px solid var(--ni-ink);
}

.ni-paid-banner button {
  background: var(--ni-ink);
  color: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 999px;
  padding: 5px 14px;
  font: inherit;
  font-weight: 800;
  cursor: pointer;
}

/* ---------------- Sign in / account page ---------------- */

.ni-auth-page {
  padding-top: clamp(52px, 6.5vw, 92px);
  padding-bottom: clamp(52px, 6.5vw, 92px);
}

.ni-auth-shell {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: clamp(28px, 5vw, 64px);
  align-items: start;
}

.ni-auth-story__title {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: clamp(2.25rem, 4.8vw, 3.5rem);
  line-height: 0.98;
  letter-spacing: -0.02em;
  margin: 18px 0 14px;
}

.ni-auth-story__title em {
  font-style: normal;
  color: var(--ni-red);
  text-decoration: underline;
  text-decoration-thickness: 4px;
  text-underline-offset: 6px;
}

.ni-auth-story__lead {
  max-width: 46ch;
  margin: 0 0 26px;
  color: var(--ni-ink-soft);
  font-size: 1.05rem;
}

/* Fanned artwork + engraved plaque */
.ni-auth-collage {
  position: relative;
  height: clamp(200px, 23vw, 262px);
  margin: 0 10px 24px 0;
}

.ni-auth-collage__frame {
  position: absolute;
  margin: 0;
  padding: 5px;
  background: #fff;
  border: 2px solid var(--ni-ink);
  border-radius: 6px;
  box-shadow: var(--ni-shadow);
}

.ni-auth-collage__frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #fff;
}

.ni-auth-collage__frame--1 {
  left: 0;
  top: 10%;
  width: 44%;
  height: 72%;
  transform: rotate(-3.5deg);
  z-index: 2;
}

.ni-auth-collage__frame--2 {
  left: 29%;
  top: 0;
  width: 43%;
  height: 84%;
  transform: rotate(1.5deg);
  z-index: 3;
}

.ni-auth-collage__frame--3 {
  right: 0;
  top: 14%;
  width: 40%;
  height: 70%;
  transform: rotate(4deg);
  z-index: 1;
}

.ni-auth-collage__plaque {
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-50%) rotate(-1.5deg);
  z-index: 4;
  background: var(--ni-ink);
  color: var(--ni-paper-light);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  padding: 5px 12px;
  border-radius: 4px;
  white-space: nowrap;
}

.ni-auth-collage__stamp {
  position: absolute;
  right: 0;
  top: 0;
  transform: rotate(5deg);
  z-index: 4;
  background: var(--ni-yellow);
  border: 2px solid var(--ni-ink);
  border-radius: 999px;
  font-size: 0.64rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 5px 10px;
}

/* Business proof */
.ni-auth-proof {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin: 0 0 20px;
  padding: 16px 0;
  border-top: 2px solid var(--ni-ink);
  border-bottom: 2px solid var(--ni-ink);
  list-style: none;
}

.ni-auth-proof li {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ni-auth-proof strong {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 1.55rem;
  line-height: 1;
}

.ni-auth-proof span {
  font-size: 0.74rem;
  line-height: 1.25;
  color: var(--ni-ink-soft);
}

.ni-auth-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 22px;
}

.ni-auth-chip {
  font-size: 0.78rem;
  font-weight: 700;
  padding: 5px 12px;
  border: 1.5px solid var(--ni-ink);
  border-radius: 999px;
  background: var(--ni-paper-deep);
}

.ni-auth-note {
  max-width: 52ch;
  margin: 0;
  padding: 18px 20px 16px;
  background: var(--ni-paper-deep);
  border-left: 5px solid var(--ni-red);
  border-radius: 0 8px 8px 0;
  font-size: 0.96rem;
  color: var(--ni-ink);
}

.ni-auth-note__sign {
  display: block;
  margin-top: 8px;
  font-family: 'Caveat', cursive;
  font-size: 1.2rem;
  color: var(--ni-ink-soft);
}

/* Form column */
.ni-auth-panel {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.ni-auth-card--wide {
  max-width: none;
  padding: 26px clamp(20px, 3vw, 30px);
  border-radius: 12px;
}

.ni-auth-card__head {
  margin-bottom: 18px;
}

.ni-auth-card__title {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: clamp(1.5rem, 2.6vw, 1.95rem);
  line-height: 1.05;
  letter-spacing: -0.01em;
  margin: 0 0 6px;
}

.ni-auth-card__head p {
  margin: 0;
  font-size: 0.92rem;
  color: var(--ni-ink-soft);
}

.ni-auth-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-weight: 700;
  font-size: 0.9rem;
}

.ni-auth-pw {
  position: relative;
  display: block;
}

.ni-auth-pw input {
  width: 100%;
  padding-right: 76px;
}

.ni-auth-pw__toggle {
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  border: 0;
  border-radius: 4px;
  background: none;
  color: var(--ni-ink);
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-decoration-color: var(--ni-red);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 7px 9px;
}

.ni-auth-pw__toggle:hover {
  background: var(--ni-paper-deep);
}

.ni-auth-hint {
  margin: 0;
  font-size: 0.82rem;
  color: var(--ni-ink-soft);
}

.ni-auth-hint a {
  color: var(--ni-ink);
  font-weight: 800;
  text-decoration-color: var(--ni-red);
  text-decoration-thickness: 2px;
}

.ni-auth-submit {
  width: 100%;
  justify-content: center;
  margin-top: 4px;
}

.ni-auth-submit:disabled {
  opacity: 0.6;
  cursor: progress;
}

.ni-auth-trust {
  list-style: none;
  margin: 18px 0 0;
  padding: 16px 0 0;
  border-top: 1.5px dashed var(--ni-line);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px 14px;
  font-size: 0.79rem;
  font-weight: 600;
  color: var(--ni-ink-soft);
}

.ni-auth-trust li {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  line-height: 1.3;
}

.ni-auth-trust li::before {
  content: '✓';
  color: var(--ni-red);
  font-weight: 900;
}

.ni-auth-fineprint {
  margin: 14px 0 0;
  font-size: 0.74rem;
  line-height: 1.45;
  color: var(--ni-ink-soft);
}

.ni-auth-fineprint a {
  color: inherit;
  font-weight: 700;
}

/* Pack summary */
.ni-auth-plan {
  background: var(--ni-ink);
  color: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 12px;
  padding: 20px 22px;
  box-shadow: var(--ni-shadow);
}

.ni-auth-plan__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.ni-auth-plan__head h3 {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 1.15rem;
  margin: 0;
}

.ni-auth-plan .ni-funnel-badge {
  color: var(--ni-yellow);
  border-color: var(--ni-yellow);
  background: transparent;
  white-space: nowrap;
}

.ni-auth-plan__list {
  list-style: none;
  margin: 0 0 14px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
  font-size: 0.87rem;
}

.ni-auth-plan__list li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 9px;
  border-bottom: 1px solid rgba(246, 239, 223, 0.18);
}

.ni-auth-plan__list li span {
  color: rgba(246, 239, 223, 0.76);
}

.ni-auth-plan__list li strong {
  white-space: nowrap;
}

.ni-auth-plan__total {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.ni-auth-plan__total strong {
  font-family: var(--ni-font-display);
  font-size: 2rem;
  letter-spacing: -0.02em;
}

.ni-auth-plan__note {
  margin: 10px 0 0;
  font-size: 0.75rem;
  color: rgba(246, 239, 223, 0.7);
}

/* Benefits band */
.ni-auth-benefits {
  padding-top: clamp(48px, 6vw, 84px);
  padding-bottom: clamp(36px, 4vw, 56px);
}

.ni-auth-benefits__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.ni-auth-benefit {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 10px;
  box-shadow: var(--ni-shadow);
}

.ni-auth-benefit__num {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 0.95rem;
  color: var(--ni-red);
}

.ni-auth-benefit h3 {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 1.08rem;
  line-height: 1.15;
  margin: 0;
}

.ni-auth-benefit p {
  margin: 0;
  font-size: 0.87rem;
  color: var(--ni-ink-soft);
}

/* Business case */
.ni-auth-biz {
  padding-top: clamp(36px, 4vw, 56px);
}

.ni-auth-biz__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.ni-auth-biz__card {
  padding-top: 14px;
  border-top: 3px solid var(--ni-ink);
}

.ni-auth-biz__card h3 {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 1.15rem;
  margin: 0 0 6px;
}

.ni-auth-biz__card p {
  margin: 0;
  font-size: 0.92rem;
  color: var(--ni-ink-soft);
}

.ni-auth-math {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: clamp(14px, 3vw, 30px);
  margin-top: 28px;
  padding: 20px 24px;
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 12px;
  box-shadow: var(--ni-shadow);
}

.ni-auth-math > div {
  display: flex;
  flex-direction: column;
}

.ni-auth-math span {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ni-ink-soft);
}

.ni-auth-math strong {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  line-height: 1;
}

.ni-auth-math em {
  font-style: normal;
  font-size: 0.76rem;
  color: var(--ni-ink-soft);
}

.ni-auth-math .ni-auth-math__arrow {
  font-size: 1.6rem;
  font-weight: 900;
  line-height: 1;
  color: var(--ni-red);
  text-transform: none;
  letter-spacing: 0;
}

.ni-auth-biz__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}

/* Signed-in dashboard */
.ni-auth-account {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 24px clamp(20px, 3vw, 28px);
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 12px;
  box-shadow: var(--ni-shadow);
}

.ni-auth-account__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.ni-auth-account__head h2 {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 1.7rem;
  margin: 10px 0 2px;
}

.ni-auth-account__head p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ni-ink-soft);
  word-break: break-word;
}

.ni-auth-account__signout {
  background: none;
  border: 1.5px solid var(--ni-ink);
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 0.8rem;
  font-weight: 700;
}

.ni-auth-account__signout:hover {
  background: var(--ni-yellow);
}

.ni-auth-balance {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 10px;
  padding: 14px 18px;
  background: var(--ni-yellow);
  border: 2px solid var(--ni-ink);
  border-radius: 10px;
}

.ni-auth-balance span {
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.ni-auth-balance strong {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 2.4rem;
  line-height: 1;
}

.ni-auth-balance em {
  font-style: normal;
  font-size: 0.76rem;
  font-weight: 700;
}

.ni-auth-account__meta {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

.ni-auth-account__meta li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 8px;
  font-size: 0.88rem;
  border-bottom: 1.5px dashed var(--ni-line);
}

.ni-auth-account__meta li span {
  color: var(--ni-ink-soft);
}

.ni-auth-offer {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px;
  border: 2px dashed var(--ni-ink);
  border-radius: 10px;
}

.ni-auth-offer h3 {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 1.15rem;
  margin: 0;
}

.ni-auth-offer p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ni-ink-soft);
}

.ni-auth-quick {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.ni-auth-quick a {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px;
  background: var(--ni-paper);
  border: 1.5px solid var(--ni-ink);
  border-radius: 8px;
  color: var(--ni-ink);
  text-decoration: none;
  transition: background-color 0.15s ease, transform 0.15s ease;
}

.ni-auth-quick a:hover {
  background: var(--ni-yellow);
  transform: translate(-1px, -1px);
}

.ni-auth-quick strong {
  font-size: 0.92rem;
}

.ni-auth-quick span {
  font-size: 0.76rem;
  color: var(--ni-ink-soft);
}

/* Purchase confirmation */
.ni-auth-receipt {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 28px clamp(20px, 3vw, 30px);
  background: var(--ni-paper-light);
  border: 2px solid var(--ni-ink);
  border-radius: 12px;
  box-shadow: var(--ni-shadow);
}

.ni-auth-receipt__check {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--ni-yellow);
  border: 2px solid var(--ni-ink);
  font-size: 1.3rem;
  font-weight: 900;
}

.ni-auth-receipt h2 {
  font-family: var(--ni-font-display);
  font-weight: 900;
  font-size: 1.85rem;
  margin: 0;
}

.ni-auth-receipt p {
  margin: 0;
  font-size: 0.92rem;
  color: var(--ni-ink-soft);
}

.ni-auth-receipt dl {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px 12px;
  margin: 4px 0;
  padding: 14px 0;
  border-top: 2px solid var(--ni-ink);
  border-bottom: 2px solid var(--ni-ink);
  font-size: 0.9rem;
}

.ni-auth-receipt dt {
  color: var(--ni-ink-soft);
}

.ni-auth-receipt dd {
  margin: 0;
  font-weight: 800;
  text-align: right;
  word-break: break-word;
}

@media (max-width: 960px) {
  .ni-auth-shell {
    grid-template-columns: 1fr;
  }
  /* Sign-in form first on small screens; the pitch follows. */
  .ni-auth-story {
    order: 2;
  }
  .ni-auth-panel {
    order: 1;
  }
  .ni-auth-benefits__grid {
    grid-template-columns: 1fr 1fr;
  }
  .ni-auth-biz__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .ni-auth-proof {
    grid-template-columns: 1fr 1fr;
  }
  .ni-auth-trust,
  .ni-auth-quick,
  .ni-auth-benefits__grid {
    grid-template-columns: 1fr;
  }
  .ni-auth-collage {
    height: 190px;
  }
  .ni-auth-math {
    gap: 12px;
  }
}

/* ---------------- Reduced motion ---------------- */

@media (prefers-reduced-motion: reduce) {
  .ni-root .ni-card,
  .ni-root .ni-btn,
  .ni-root .ni-nav a,
  .ni-root .ni-nav button,
  .ni-root .ni-iconbtn,
  .ni-root .ni-navbtn,
  .ni-root .ni-offer-rail__item,
  .ni-root .ni-showcard,
  .ni-root .ni-engrave-card {
    transition: none;
  }
  .ni-root .ni-card:hover,
  .ni-root .ni-hero__art:hover {
    transform: none;
  }
}
`;
/**
 * v2 concept styles — a full visual reset scoped to `.ni2-root`.
 *
 * Direction: modern comic magazine. Deep ink backdrops, warm paper panels,
 * acid-lime and magenta accents, oversized Bricolage Grotesque display type,
 * handwritten Caveat annotations, halftone textures, and hard offset shadows.
 * Nothing here leaks into the existing storefront styles.
 */

export const NI2_CSS = `
/* ---------------------------------------------------------------- */
/* Tokens + base                                                     */
/* ---------------------------------------------------------------- */

.ni2-root,
.ni2-root *,
.ni2-root *::before,
.ni2-root *::after {
  box-sizing: border-box;
}

.ni2-root {
  --ni2-ink: #0b0a1e;
  --ni2-ink-2: #171433;
  --ni2-ink-soft: #514c73;
  --ni2-paper: #f1f3ff;
  --ni2-paper-2: #e2e7ff;
  --ni2-cream: #fbfbff;
  --ni2-magenta: #ff2e93;
  --ni2-magenta-deep: #c8006c;
  --ni2-lime: #c8ff4d;
  --ni2-cyan: #6fe6ff;
  --ni2-violet: #a98bff;
  --ni2-pink: #ffa6d5;
  --ni2-mint: #7dffc8;
  --ni2-line: rgba(11, 10, 30, 0.14);
  --ni2-font-display: 'Bricolage Grotesque', 'Trebuchet MS', system-ui, sans-serif;
  --ni2-font-body: 'Manrope', system-ui, -apple-system, sans-serif;
  --ni2-font-hand: 'Caveat', 'Segoe Script', cursive;
  --ni2-shadow: 10px 10px 0 var(--ni2-ink);

  overflow-x: clip;
  background: var(--ni2-paper);
  color: var(--ni2-ink);
  font-family: var(--ni2-font-body);
  font-size: 16.5px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  scroll-behavior: smooth;
}

.ni2-root ::selection {
  background: var(--ni2-lime);
  color: var(--ni2-ink);
}

.ni2-root :focus-visible {
  outline: 3px solid #00a8ff;
  outline-offset: 3px;
  border-radius: 4px;
}

.ni2-root :where(h1, h2, h3, h4, p, figure, ul, ol) {
  margin: 0;
}

.ni2-root :where(ul, ol) {
  padding: 0;
  list-style: none;
}

.ni2-root img {
  display: block;
  max-width: 100%;
}

.ni2-root :where(a) {
  color: inherit;
}

.ni2-root :where(button) {
  font: inherit;
  color: inherit;
  cursor: pointer;
}

.ni2-root section[id] {
  scroll-margin-top: 104px;
}

.ni2-shell {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 clamp(18px, 4vw, 34px);
}

.ni2-section {
  position: relative;
  padding: clamp(70px, 8.5vw, 122px) 0;
}

.ni2-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* Accent helpers reused by covers, thumbs and placeholders. */
.ni2-accent--lime { background: var(--ni2-lime); }
.ni2-accent--magenta { background: var(--ni2-magenta); }
.ni2-accent--cyan { background: var(--ni2-cyan); }
.ni2-accent--violet { background: var(--ni2-violet); }
.ni2-accent--pink { background: var(--ni2-pink); }
.ni2-accent--mint { background: var(--ni2-mint); }

/* ---------------------------------------------------------------- */
/* Scroll progress + reveal                                          */
/* ---------------------------------------------------------------- */

.ni2-progress {
  position: fixed;
  inset: 0 0 auto 0;
  height: 3px;
  z-index: 260;
  background: linear-gradient(90deg, var(--ni2-lime), var(--ni2-magenta));
  transform-origin: left center;
  will-change: transform;
}

.ni2-reveal {
  opacity: 0;
  transform: translateY(26px);
  transition:
    opacity 0.7s cubic-bezier(0.2, 0.7, 0.2, 1),
    transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
  transition-delay: var(--d, 0ms);
}

.ni2-reveal.is-in {
  opacity: 1;
  transform: none;
}

/* ---------------------------------------------------------------- */
/* Buttons, kickers, links                                           */
/* ---------------------------------------------------------------- */

.ni2-btn {
  position: relative;
  display: inline-flex;
  white-space: nowrap;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 12px 22px;
  border: 2px solid var(--ni2-ink);
  border-radius: 999px;
  background: transparent;
  color: var(--ni2-ink);
  font-family: var(--ni2-font-body);
  font-size: 0.98rem;
  font-weight: 800;
  line-height: 1.1;
  text-decoration: none;
  box-shadow: 0 4px 0 var(--ni2-ink);
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background-color 0.18s ease,
    color 0.18s ease;
  overflow: hidden;
}

.ni2-btn svg {
  flex: none;
}

.ni2-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 var(--ni2-ink);
}

.ni2-btn:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 var(--ni2-ink);
}

.ni2-btn--ink {
  background: var(--ni2-ink);
  color: var(--ni2-paper);
}

.ni2-btn--lime {
  background: var(--ni2-lime);
  color: var(--ni2-ink);
}

.ni2-btn--outline {
  background: transparent;
  color: var(--ni2-ink);
}

.ni2-btn--outline:hover {
  background: var(--ni2-paper-2);
}

.ni2-btn--ghost {
  background: transparent;
  color: var(--ni2-paper);
  border-color: var(--ni2-paper);
  box-shadow: 0 4px 0 rgba(241, 243, 255, 0.35);
}

.ni2-btn--ghost:hover {
  background: rgba(241, 243, 255, 0.1);
  box-shadow: 0 6px 0 rgba(241, 243, 255, 0.45);
}

.ni2-btn--ghost:active {
  box-shadow: 0 1px 0 rgba(241, 243, 255, 0.45);
}

.ni2-btn--lg {
  padding: 16px 28px;
  font-size: 1.06rem;
}

.ni2-btn--sm {
  padding: 9px 16px;
  font-size: 0.88rem;
  box-shadow: 0 3px 0 var(--ni2-ink);
}

.ni2-btn--lime::after,
.ni2-btn--ink::after {
  content: '';
  position: absolute;
  inset: -20% -40%;
  background: linear-gradient(
    110deg,
    transparent 32%,
    rgba(255, 255, 255, 0.45) 46%,
    transparent 60%
  );
  transform: translateX(-130%);
  transition: transform 0.65s ease;
  pointer-events: none;
}

.ni2-btn--lime:hover::after,
.ni2-btn--ink:hover::after {
  transform: translateX(130%);
}

.ni2-kicker {
  display: inline-block;
  background: var(--ni2-lime);
  color: var(--ni2-ink);
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transform: rotate(-1.5deg);
}

.ni2-kicker--ink {
  background: var(--ni2-ink);
  color: var(--ni2-lime);
}

.ni2-link-arrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 0.95rem;
  text-decoration: none;
  border-bottom: 2px solid var(--ni2-ink);
  padding-bottom: 3px;
  transition: gap 0.18s ease, color 0.18s ease;
}

.ni2-link-arrow:hover {
  gap: 13px;
  color: var(--ni2-magenta-deep);
}

.ni2-link-inline {
  background: none;
  border: 0;
  padding: 0;
  font-weight: 800;
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* ---------------------------------------------------------------- */
/* Section headings                                                  */
/* ---------------------------------------------------------------- */

.ni2-section-head {
  max-width: 720px;
  margin-bottom: 42px;
}

.ni2-section-head--center {
  text-align: center;
  margin-left: auto;
  margin-right: auto;
}

.ni2-section-head__title {
  font-family: var(--ni2-font-display);
  font-weight: 800;
  font-size: clamp(2.15rem, 4.6vw, 3.5rem);
  line-height: 0.99;
  letter-spacing: -0.035em;
  margin: 18px 0 14px;
}

.ni2-section-head__title em {
  font-style: normal;
  color: var(--ni2-magenta);
}

.ni2-section-head__blurb {
  color: var(--ni2-ink-soft);
  font-size: 1.04rem;
  max-width: 60ch;
}

.ni2-section-head--cream .ni2-section-head__title {
  color: var(--ni2-paper);
}

.ni2-section-head--cream .ni2-section-head__title em {
  color: var(--ni2-cyan);
}

.ni2-section-head--cream .ni2-section-head__blurb {
  color: rgba(241, 243, 255, 0.72);
}

/* ---------------------------------------------------------------- */
/* Marquee + spin badge                                              */
/* ---------------------------------------------------------------- */

.ni2-marquee {
  overflow: hidden;
  width: 100%;
}

.ni2-announce .ni2-marquee,
.ni2-ticker .ni2-marquee {
  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
}

.ni2-marquee__track {
  display: flex;
  width: max-content;
  animation: ni2-marquee 32s linear infinite;
}

.ni2-marquee__group {
  display: flex;
  align-items: center;
  flex: none;
}

@keyframes ni2-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.ni2-spin {
  width: 118px;
  height: 118px;
  color: var(--ni2-lime);
}

.ni2-spin svg {
  width: 100%;
  height: 100%;
  animation: ni2-spin 20s linear infinite;
}

.ni2-spin text {
  fill: currentColor;
  font-family: var(--ni2-font-body);
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

@keyframes ni2-spin {
  to { transform: rotate(360deg); }
}

/* ---------------------------------------------------------------- */
/* Announcement bar + header                                         */
/* ---------------------------------------------------------------- */

.ni2-announce {
  background: var(--ni2-ink);
  color: var(--ni2-paper);
  border-bottom: 1px solid rgba(241, 243, 255, 0.15);
  padding: 7px 0;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

.ni2-announce__row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 0 16px;
  text-align: center;
}

.ni2-announce__item {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  white-space: nowrap;
}

.ni2-announce__item svg {
  color: var(--ni2-lime);
}

.ni2-header {
  position: sticky;
  top: 0;
  z-index: 90;
  background: rgba(241, 243, 255, 0.9);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 2px solid var(--ni2-ink);
  transition: box-shadow 0.2s ease;
}

.ni2-header.is-scrolled {
  box-shadow: 0 6px 0 rgba(11, 10, 30, 0.07);
}

.ni2-header__inner {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 18px;
  padding-top: 11px;
  padding-bottom: 11px;
}

.ni2-logo {
  justify-self: start;
}

.ni2-nav {
  justify-self: center;
}

.ni2-header__actions {
  justify-self: end;
}

.ni2-logo {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  flex: none;
}

.ni2-logo__mark {
  width: 46px;
  height: 46px;
  color: var(--ni2-magenta);
  transform: rotate(-4deg);
  filter: drop-shadow(3px 3px 0 rgba(11, 10, 30, 0.16));
  transition: transform 0.25s ease;
}

.ni2-logo__mark svg {
  width: 100%;
  height: 100%;
  display: block;
}

.ni2-logo:hover .ni2-logo__mark {
  transform: rotate(3deg) scale(1.06);
}

.ni2-logo__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  line-height: 1;
  font-family: var(--ni2-font-display);
}

.ni2-logo__near {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--ni2-ink);
  padding-left: 1px;
}

.ni2-logo__dot {
  flex: none;
  width: 6px;
  height: 6px;
  background: var(--ni2-lime);
  border: 1px solid var(--ni2-ink);
  transform: rotate(45deg);
}

.ni2-logo__rule {
  flex: 1;
  height: 2px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--ni2-magenta), var(--ni2-lime));
}

.ni2-logo__insanity {
  font-size: 1.45rem;
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 0.95;
}

.ni2-nav {
  display: flex;
  align-items: center;
  gap: 2px;
}

.ni2-nav__link {
  position: relative;
  padding: 9px 13px;
  font-size: 0.92rem;
  font-weight: 700;
  text-decoration: none;
  border-radius: 999px;
  transition: background-color 0.16s ease;
}

.ni2-nav__link::after {
  content: '';
  position: absolute;
  left: 13px;
  right: 13px;
  bottom: 5px;
  height: 2px;
  background: var(--ni2-magenta);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.2s ease;
}

.ni2-nav__link:hover::after {
  transform: scaleX(1);
}

.ni2-header__actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.ni2-iconbtn {
  display: inline-grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 2px solid var(--ni2-ink);
  border-radius: 50%;
  background: var(--ni2-cream);
  transition: background-color 0.16s ease, transform 0.16s ease;
}

.ni2-iconbtn:hover {
  background: var(--ni2-lime);
  transform: rotate(-6deg);
}

.ni2-iconbtn--dark {
  background: var(--ni2-ink);
  color: var(--ni2-paper);
  border-color: var(--ni2-ink);
}

.ni2-iconbtn--dark:hover {
  background: var(--ni2-magenta);
  color: var(--ni2-paper);
}

.ni2-user-menu {
  position: relative;
}

.ni2-user-menu__button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 190px;
  padding: 8px 12px;
  border: 2px solid var(--ni2-ink);
  border-radius: 999px;
  background: var(--ni2-cream);
  color: var(--ni2-ink);
  font-size: 0.8rem;
  font-weight: 800;
}

.ni2-user-menu__email {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ni2-user-menu__panel {
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  z-index: 130;
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 230px;
  padding: 10px;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 14px;
  box-shadow: 6px 6px 0 rgba(11, 10, 30, 0.18);
}

.ni2-user-menu__email-full {
  padding: 4px 8px;
  font-size: 0.7rem;
  color: var(--ni2-ink-soft);
  word-break: break-all;
}

.ni2-user-menu__credits {
  align-self: flex-start;
  margin: 0 8px 4px;
  padding: 2px 8px;
  border: 1.5px solid var(--ni2-ink);
  border-radius: 999px;
  background: var(--ni2-lime);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.ni2-user-menu__panel a,
.ni2-user-menu__panel button {
  display: block;
  width: 100%;
  padding: 8px;
  border: 0;
  border-radius: 8px;
  background: none;
  text-align: left;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  color: var(--ni2-ink);
}

.ni2-user-menu__panel a:hover,
.ni2-user-menu__panel button:hover {
  background: var(--ni2-paper-2);
}

.ni2-account-loading {
  padding: 8px 10px;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--ni2-ink-soft);
  white-space: nowrap;
}

.ni2-mobile-menu__account {
  font-size: 0.82rem;
  color: rgba(241, 243, 255, 0.68);
  word-break: break-all;
}

.ni2-signin {
  white-space: nowrap;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  padding: 8px 10px;
  border-radius: 999px;
}

.ni2-signin:hover {
  background: var(--ni2-paper-2);
}

.ni2-burger {
  display: none;
  width: 40px;
  height: 40px;
  border: 2px solid var(--ni2-ink);
  border-radius: 50%;
  background: var(--ni2-cream);
  place-items: center;
}

/* Mobile menu */
.ni2-mobile-menu {
  position: fixed;
  inset: 0;
  z-index: 150;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 100px clamp(20px, 6vw, 40px) 40px;
  background: var(--ni2-ink);
  color: var(--ni2-paper);
  opacity: 0;
  transform: translateY(-10px);
  pointer-events: none;
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.ni2-mobile-menu[hidden] {
  display: none;
}

.ni2-mobile-menu__close {
  position: absolute;
  top: 22px;
  right: clamp(20px, 6vw, 40px);
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 2px solid var(--ni2-paper);
  border-radius: 50%;
  background: transparent;
  color: var(--ni2-paper);
  transition: background-color 0.16s ease, color 0.16s ease, transform 0.16s ease;
}

.ni2-mobile-menu__close:hover {
  background: var(--ni2-lime);
  color: var(--ni2-ink);
  transform: rotate(-6deg);
}

.ni2-mobile-menu.is-open {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}

.ni2-mobile-menu__nav {
  display: flex;
  flex-direction: column;
}

.ni2-mobile-menu__nav a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom: 1px solid rgba(241, 243, 255, 0.16);
  font-family: var(--ni2-font-display);
  font-size: clamp(1.9rem, 8vw, 2.8rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  text-decoration: none;
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.ni2-mobile-menu.is-open .ni2-mobile-menu__nav a {
  opacity: 1;
  transform: none;
}

.ni2-mobile-menu__nav a:hover {
  color: var(--ni2-lime);
}

.ni2-mobile-menu__foot {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}

.ni2-mobile-menu__contact {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  color: rgba(241, 243, 255, 0.75);
}

/* ---------------------------------------------------------------- */
/* Hero                                                              */
/* ---------------------------------------------------------------- */

.ni2-hero {
  position: relative;
  overflow: clip;
  background: var(--ni2-ink);
  color: var(--ni2-paper);
  padding: clamp(44px, 6vw, 86px) 0 clamp(34px, 4.5vw, 58px);
  isolation: isolate;
}

.ni2-hero::before {
  content: '';
  position: absolute;
  left: -220px;
  bottom: -240px;
  width: 620px;
  height: 620px;
  background: radial-gradient(circle, rgba(111, 230, 255, 0.24), transparent 66%);
  filter: blur(24px);
  z-index: -1;
  pointer-events: none;
}

.ni2-hero__glow {
  position: absolute;
  inset: -30% -10% auto auto;
  width: 720px;
  height: 720px;
  background:
    radial-gradient(circle at 35% 35%, rgba(255, 46, 147, 0.5), transparent 62%),
    radial-gradient(circle at 68% 60%, rgba(111, 230, 255, 0.32), transparent 58%),
    radial-gradient(circle at 50% 80%, rgba(169, 139, 255, 0.34), transparent 60%);
  filter: blur(30px);
  z-index: -1;
  animation: ni2-drift 18s ease-in-out infinite alternate;
}

.ni2-hero__halftone {
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: radial-gradient(rgba(241, 243, 255, 0.13) 1px, transparent 1.2px);
  background-size: 17px 17px;
  mask-image: linear-gradient(105deg, transparent 38%, #000 78%);
  -webkit-mask-image: linear-gradient(105deg, transparent 38%, #000 78%);
  opacity: 0.55;
  pointer-events: none;
}

@keyframes ni2-drift {
  from { transform: translate3d(0, -20px, 0) scale(1); }
  to { transform: translate3d(-40px, 30px, 0) scale(1.08); }
}

.ni2-hero__inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(32px, 5vw, 60px);
  align-items: center;
}

.ni2-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  border: 1px solid rgba(241, 243, 255, 0.28);
  border-radius: 999px;
  padding: 7px 15px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(241, 243, 255, 0.82);
}

.ni2-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ni2-lime);
  box-shadow: 0 0 0 0 rgba(200, 255, 77, 0.7);
  animation: ni2-pulse 2.4s ease-out infinite;
}

@keyframes ni2-pulse {
  0% { box-shadow: 0 0 0 0 rgba(200, 255, 77, 0.65); }
  70% { box-shadow: 0 0 0 9px rgba(200, 255, 77, 0); }
  100% { box-shadow: 0 0 0 0 rgba(200, 255, 77, 0); }
}

.ni2-hero__title {
  font-family: var(--ni2-font-display);
  font-weight: 800;
  font-size: clamp(2.5rem, 5.2vw, 5rem);
  line-height: 1;
  letter-spacing: -0.045em;
  margin: 10px 0 24px;
}

.ni2-hero__line {
  display: block;
}

@media (min-width: 921px) {
  .ni2-hero__line {
    white-space: nowrap;
  }
}

.ni2-mark {
  display: inline-block;
  background: var(--ni2-lime);
  color: var(--ni2-ink);
  padding: 0 0.1em 0.03em;
  border-radius: 0.08em;
  transform: rotate(-1.5deg);
  box-shadow: 6px 6px 0 rgba(200, 255, 77, 0.22);
}

.ni2-hero__lead {
  max-width: 46ch;
  font-size: clamp(1.02rem, 1.3vw, 1.16rem);
  line-height: 1.7;
  color: rgba(241, 243, 255, 0.76);
}

.ni2-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 34px;
}

.ni2-hero__proof {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin-top: 34px;
  padding-top: 24px;
  border-top: 1px solid rgba(241, 243, 255, 0.16);
  font-size: 0.8rem;
  font-weight: 700;
  color: rgba(241, 243, 255, 0.62);
}

.ni2-hero__proof li {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.ni2-hero__proof svg {
  color: var(--ni2-lime);
}

/* Hero gallery */
.ni2-hero__art {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
}

.ni2-hero__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.ni2-hero__panel {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: 3px solid var(--ni2-paper);
  border-radius: 16px;
  background: var(--ni2-paper-2);
  overflow: hidden;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.38);
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.ni2-hero__panel--main {
  grid-column: span 2;
  box-shadow:
    8px 10px 0 rgba(200, 255, 77, 0.9),
    0 20px 44px rgba(0, 0, 0, 0.38);
}

.ni2-hero__panel img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: var(--ni2-paper-2);
  transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.ni2-hero__panel:hover {
  transform: translateY(-4px);
}

.ni2-hero__panel--main:hover {
  box-shadow:
    8px 12px 0 rgba(200, 255, 77, 0.9),
    0 24px 50px rgba(0, 0, 0, 0.4);
}

.ni2-hero__panel:not(.ni2-hero__panel--main):hover {
  box-shadow: 0 22px 46px rgba(0, 0, 0, 0.45);
}

.ni2-hero__panel:hover img {
  transform: scale(1.03);
}

.ni2-hero__engraved {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 14px 0 0;
  color: var(--ni2-paper);
  font-size: 0.9rem;
  line-height: 1.4;
  opacity: 0.92;
}

.ni2-hero__engraved svg {
  flex: none;
  margin-top: 2px;
  color: var(--ni2-lime);
}

.ni2-hero__plaque {
  position: absolute;
  left: 50%;
  bottom: 12px;
  transform: translateX(-50%);
  background: rgba(11, 10, 30, 0.88);
  color: var(--ni2-lime);
  border: 1px solid rgba(200, 255, 77, 0.55);
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  white-space: nowrap;
}

.ni2-hero__tagline {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 18px 0 0;
  font-family: var(--ni2-font-hand);
  font-size: clamp(1.4rem, 2.4vw, 2.1rem);
  line-height: 1.1;
  color: var(--ni2-lime);
  transform: rotate(-1deg);
}

.ni2-hero__tagline svg {
  flex: none;
}

@keyframes ni2-wobble {
  0%, 100% { transform: rotate(-12deg); }
  50% { transform: rotate(-5deg) scale(1.04); }
}

/* ---------------------------------------------------------------- */
/* Ticker                                                            */
/* ---------------------------------------------------------------- */

.ni2-ticker {
  background: var(--ni2-cyan);
  border-top: 2px solid var(--ni2-ink);
  border-bottom: 2px solid var(--ni2-ink);
  color: var(--ni2-ink);
  padding: 12px 0;
}

.ni2-ticker__item {
  display: inline-flex;
  align-items: center;
  gap: 22px;
  padding-right: 26px;
  white-space: nowrap;
  font-family: var(--ni2-font-display);
  font-size: 0.98rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

.ni2-ticker__item svg {
  color: var(--ni2-magenta-deep);
}

/* ---------------------------------------------------------------- */
/* Cartoon of the day                                                */
/* ---------------------------------------------------------------- */

.ni2-cod {
  background: var(--ni2-paper);
}

.ni2-cod__grid {
  display: grid;
  grid-template-columns: 0.92fr 1.08fr;
  gap: clamp(38px, 6vw, 74px);
  align-items: center;
}

.ni2-cod__meta {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 18px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-cod__meta svg {
  color: var(--ni2-magenta);
}

.ni2-cod__title {
  font-family: var(--ni2-font-display);
  font-size: clamp(2.1rem, 4.3vw, 3.4rem);
  font-weight: 800;
  line-height: 0.98;
  letter-spacing: -0.035em;
  margin: 14px 0 14px;
}

.ni2-cod__line {
  font-family: var(--ni2-font-hand);
  font-size: clamp(1.4rem, 2.3vw, 1.85rem);
  line-height: 1.2;
  color: var(--ni2-ink-soft);
  max-width: 30ch;
}

.ni2-cod__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.ni2-reactions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px;
  margin-top: 26px;
}

.ni2-react {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border: 2px solid var(--ni2-ink);
  border-radius: 999px;
  background: var(--ni2-cream);
  font-size: 0.85rem;
  font-weight: 800;
  transition: background-color 0.16s ease, color 0.16s ease, transform 0.16s ease;
}

.ni2-react:hover {
  transform: translateY(-2px);
  background: var(--ni2-paper-2);
}

.ni2-react.is-on {
  background: var(--ni2-magenta);
  color: var(--ni2-paper);
}

.ni2-react.is-on svg {
  fill: currentColor;
}

.ni2-reactions__hint {
  font-size: 0.78rem;
  color: var(--ni2-ink-soft);
  font-style: italic;
}

.ni2-cod__artwrap {
  position: relative;
}

.ni2-cod__badge {
  position: absolute;
  top: -18px;
  right: 16px;
  z-index: 3;
  background: var(--ni2-magenta);
  color: var(--ni2-paper);
  border: 2px solid var(--ni2-ink);
  border-radius: 999px;
  padding: 6px 13px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  transform: rotate(4deg);
  box-shadow: 3px 3px 0 var(--ni2-ink);
}

.ni2-cod__arrow {
  position: absolute;
  right: -4px;
  bottom: -54px;
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--ni2-magenta);
}

.ni2-cod__arrow svg {
  width: 82px;
  height: 54px;
}

.ni2-cod__arrow em {
  font-family: var(--ni2-font-hand);
  font-size: 1.2rem;
  font-style: normal;
  color: var(--ni2-ink-soft);
  white-space: nowrap;
}

/* ---------------------------------------------------------------- */
/* Frames + tape                                                     */
/* ---------------------------------------------------------------- */

.ni2-frame {
  position: relative;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  padding: 12px 12px 0;
  box-shadow: 14px 14px 0 rgba(11, 10, 30, 0.16);
  transform: rotate(-1.2deg);
  animation: ni2-frameIn 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
}

@keyframes ni2-frameIn {
  from { opacity: 0; transform: rotate(3deg) scale(0.97); }
  to { opacity: 1; transform: rotate(-1.2deg) scale(1); }
}

.ni2-frame__media {
  overflow: hidden;
  border-radius: 10px;
  background: var(--ni2-paper-2);
}

.ni2-frame__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ni2-frame figcaption {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 4px 13px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-tape {
  position: absolute;
  width: 88px;
  height: 24px;
  background: rgba(200, 255, 77, 0.85);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
  z-index: 2;
  pointer-events: none;
}

.ni2-tape--tl {
  top: -15px;
  left: -16px;
  transform: rotate(-42deg);
}

/* ---------------------------------------------------------------- */
/* Stats                                                             */
/* ---------------------------------------------------------------- */

.ni2-stats {
  background: var(--ni2-ink);
  color: var(--ni2-paper);
  border-top: 2px solid var(--ni2-ink);
  border-bottom: 2px solid var(--ni2-ink);
  padding: 34px 0;
}

.ni2-stats__inner {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.ni2-stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-left: 18px;
  border-left: 1px solid rgba(241, 243, 255, 0.18);
}

.ni2-stat:first-child {
  border-left: 0;
  padding-left: 0;
}

.ni2-stat strong {
  font-family: var(--ni2-font-display);
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  font-weight: 800;
  line-height: 1;
  color: var(--ni2-cyan);
  letter-spacing: -0.02em;
}

.ni2-stat span {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(241, 243, 255, 0.62);
}

/* ---------------------------------------------------------------- */
/* Categories                                                        */
/* ---------------------------------------------------------------- */

.ni2-cats {
  background: var(--ni2-paper-2);
}

.ni2-cat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.ni2-cat-grid > .ni2-reveal {
  height: 100%;
}

.ni2-cat {
  --cat-accent: var(--ni2-lime);
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  height: 100%;
  min-height: 236px;
  padding: 22px;
  text-align: left;
  border: 2px solid var(--ni2-ink);
  border-radius: 20px;
  background: var(--cat-accent);
  color: var(--ni2-ink);
  overflow: hidden;
  transition:
    transform 0.22s cubic-bezier(0.2, 0.7, 0.2, 1),
    box-shadow 0.22s ease;
}

.ni2-cat--lime { --cat-accent: var(--ni2-lime); }
.ni2-cat--magenta { --cat-accent: #ff8ac7; }
.ni2-cat--cyan { --cat-accent: var(--ni2-cyan); }
.ni2-cat--violet { --cat-accent: var(--ni2-violet); }
.ni2-cat--pink { --cat-accent: var(--ni2-pink); }
.ni2-cat--mint { --cat-accent: var(--ni2-mint); }

.ni2-cat:hover {
  transform: translateY(-6px) rotate(-0.6deg);
  box-shadow: 10px 12px 0 var(--ni2-ink);
}

.ni2-cat__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.ni2-cat__count {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  border: 1.5px solid var(--ni2-ink);
  border-radius: 999px;
  padding: 4px 10px;
  background: rgba(251, 251, 255, 0.55);
}

.ni2-cat__arrow {
  transition: transform 0.22s ease;
}

.ni2-cat:hover .ni2-cat__arrow {
  transform: translate(4px, -4px);
}

.ni2-cat__art {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  margin: 12px 0 14px;
  border: 2px solid var(--ni2-ink);
  border-radius: 12px;
  overflow: hidden;
  background: var(--ni2-paper-2);
}

.ni2-cat__art img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: var(--ni2-paper-2);
  transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.ni2-cat:hover .ni2-cat__art img {
  transform: scale(1.04);
}

.ni2-cat__iconbadge {
  position: absolute;
  right: 8px;
  bottom: 8px;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 2px solid var(--ni2-ink);
  border-radius: 50%;
  background: var(--ni2-cream);
}

.ni2-cat__name {
  font-family: var(--ni2-font-display);
  font-size: 1.4rem;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.03em;
}

.ni2-cat__blurb {
  margin-top: 8px;
  font-size: 0.88rem;
  line-height: 1.45;
  color: rgba(11, 10, 30, 0.72);
}

.ni2-cat__go {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: auto;
  padding-top: 18px;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.ni2-cat:hover .ni2-cat__go {
  opacity: 1;
  transform: none;
}

/* ---------------------------------------------------------------- */
/* Gallery                                                           */
/* ---------------------------------------------------------------- */

.ni2-gallery {
  background: var(--ni2-cream);
  border-top: 2px solid var(--ni2-ink);
}

.ni2-gallery__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 26px;
}

.ni2-gallery__head .ni2-section-head {
  margin-bottom: 0;
}

.ni2-sort {
  display: inline-flex;
  flex: none;
  border: 2px solid var(--ni2-ink);
  border-radius: 999px;
  overflow: hidden;
  background: var(--ni2-paper);
}

.ni2-sort button {
  border: 0;
  background: transparent;
  padding: 9px 16px;
  font-size: 0.8rem;
  font-weight: 800;
  transition: background-color 0.16s ease, color 0.16s ease;
}

.ni2-sort button.is-on {
  background: var(--ni2-ink);
  color: var(--ni2-paper);
}

.ni2-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 30px 0 26px;
}

.ni2-tabs button {
  border: 2px solid var(--ni2-ink);
  border-radius: 999px;
  background: transparent;
  padding: 7px 16px;
  font-size: 0.84rem;
  font-weight: 800;
  transition: background-color 0.16s ease, color 0.16s ease, transform 0.16s ease;
}

.ni2-tabs button:hover {
  transform: translateY(-2px);
  background: var(--ni2-paper-2);
}

.ni2-tabs button.is-on {
  background: var(--ni2-ink);
  color: var(--ni2-lime);
}

.ni2-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.ni2-grid > .ni2-reveal {
  height: 100%;
  animation: ni2-gridIn 0.4s ease both;
}

@keyframes ni2-gridIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.ni2-card {
  --card-accent: var(--ni2-lime);
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--ni2-paper);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  overflow: hidden;
  transition: transform 0.22s cubic-bezier(0.2, 0.7, 0.2, 1), box-shadow 0.22s ease;
}

.ni2-card--lime { --card-accent: var(--ni2-lime); }
.ni2-card--magenta { --card-accent: #ff8ac7; }
.ni2-card--cyan { --card-accent: var(--ni2-cyan); }
.ni2-card--violet { --card-accent: var(--ni2-violet); }
.ni2-card--pink { --card-accent: var(--ni2-pink); }
.ni2-card--mint { --card-accent: var(--ni2-mint); }

.ni2-card:hover {
  transform: translateY(-5px) rotate(-0.4deg);
  box-shadow: 8px 10px 0 var(--ni2-ink);
}

.ni2-card__hit {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
}

.ni2-card__art {
  position: relative;
  display: block;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--ni2-paper-2);
  border-bottom: 2px solid var(--ni2-ink);
}

.ni2-card__art > img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: var(--ni2-paper-2);
  transition: transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.ni2-card:hover .ni2-card__art > img {
  transform: scale(1.05);
}

.ni2-card__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  padding: 14px;
  background: linear-gradient(to top, rgba(11, 10, 30, 0.72), transparent 58%);
  opacity: 0;
  transition: opacity 0.22s ease;
}

.ni2-card__overlay > span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--ni2-lime);
  color: var(--ni2-ink);
  border-radius: 999px;
  padding: 7px 13px;
  font-size: 0.78rem;
  font-weight: 800;
  transform: translateY(6px);
  transition: transform 0.22s ease;
}

.ni2-card:hover .ni2-card__overlay {
  opacity: 1;
}

.ni2-card:hover .ni2-card__overlay > span {
  transform: none;
}

.ni2-card__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px 16px;
}

.ni2-card__meta h3 {
  font-family: var(--ni2-font-display);
  font-size: 1.08rem;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.ni2-card__tag {
  display: inline-block;
  margin-top: 5px;
  background: var(--card-accent);
  border: 1.5px solid var(--ni2-ink);
  border-radius: 999px;
  padding: 2px 9px;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.ni2-card__share {
  flex: none;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 2px solid var(--ni2-ink);
  border-radius: 50%;
  background: var(--ni2-cream);
  transition: background-color 0.16s ease, transform 0.16s ease;
}

.ni2-card__share:hover {
  background: var(--ni2-lime);
  transform: rotate(-8deg);
}

.ni2-gallery__note {
  display: block;
  margin-top: 28px;
  font-size: 0.8rem;
  line-height: 1.55;
  color: var(--ni2-ink-soft);
}

.ni2-gallery__note svg {
  vertical-align: -2px;
  margin-right: 5px;
  color: var(--ni2-magenta);
}

.ni2-gallery__note a {
  font-weight: 800;
  text-underline-offset: 3px;
}

/* Pending panel */
.ni2-pending {
  position: relative;
  display: grid;
  place-content: center;
  gap: 10px;
  width: 100%;
  height: 100%;
  min-height: 100%;
  padding: 22px;
  background: var(--ni2-paper-2);
  color: var(--ni2-ink);
  overflow: hidden;
  text-align: center;
}

.ni2-pending--lime { background: var(--ni2-lime); }
.ni2-pending--magenta { background: #ff8ac7; }
.ni2-pending--cyan { background: var(--ni2-cyan); }
.ni2-pending--violet { background: var(--ni2-violet); }
.ni2-pending--pink { background: var(--ni2-pink); }
.ni2-pending--mint { background: var(--ni2-mint); }

.ni2-pending::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(11, 10, 30, 0.16) 1px, transparent 1.2px);
  background-size: 12px 12px;
  opacity: 0.5;
}

.ni2-pending__burst {
  position: absolute;
  top: -26px;
  right: 8px;
  font-family: var(--ni2-font-display);
  font-size: 7rem;
  font-weight: 800;
  line-height: 1;
  opacity: 0.22;
  transform: rotate(9deg);
}

.ni2-pending__line {
  position: relative;
  z-index: 1;
  max-width: 26ch;
  margin: 0 auto;
  font-family: var(--ni2-font-display);
  font-size: clamp(1rem, 1.5vw, 1.2rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.ni2-pending__tag {
  position: absolute;
  left: 12px;
  bottom: 12px;
  z-index: 1;
  background: var(--ni2-paper);
  border: 1.5px solid var(--ni2-ink);
  border-radius: 999px;
  padding: 3px 9px;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

/* ---------------------------------------------------------------- */
/* Caption contest                                                   */
/* ---------------------------------------------------------------- */

.ni2-contest {
  background: var(--ni2-ink);
  color: var(--ni2-paper);
  border-top: 2px solid var(--ni2-ink);
  border-bottom: 2px solid var(--ni2-ink);
  overflow: clip;
}

.ni2-contest::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(241, 243, 255, 0.1) 1px, transparent 1.2px);
  background-size: 16px 16px;
  opacity: 0.5;
  pointer-events: none;
}

.ni2-contest__grid {
  position: relative;
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: clamp(36px, 5.5vw, 70px);
  align-items: center;
}

.ni2-comic {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: stretch;
  min-height: 420px;
  padding: 48px 24px 48px;
  background: var(--ni2-paper);
  color: var(--ni2-ink);
  border: 3px solid var(--ni2-ink);
  border-radius: 18px;
  box-shadow: 14px 14px 0 var(--ni2-magenta);
  transform: rotate(-1.4deg);
  overflow: hidden;
}

.ni2-comic::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(11, 10, 30, 0.13) 1px, transparent 1.2px);
  background-size: 14px 14px;
  opacity: 0.55;
}

.ni2-comic__label {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 1;
  background: var(--ni2-ink);
  color: var(--ni2-paper);
  border-radius: 999px;
  padding: 4px 11px;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.ni2-comic__art {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  margin-top: 14px;
  border: 2px solid var(--ni2-ink);
  border-radius: 10px;
  overflow: hidden;
  background: var(--ni2-paper-2);
}

.ni2-comic__art img {
  position: absolute;
  top: -11%;
  left: 0;
  width: 100%;
  height: 122%;
  object-fit: cover;
  object-position: center top;
}

.ni2-comic__bubble {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border: 2px solid var(--ni2-ink);
  border-radius: 50%;
  background: var(--ni2-cream);
  color: var(--ni2-magenta);
  font-family: var(--ni2-font-hand);
  font-size: 2rem;
  font-weight: 700;
  line-height: 1;
  box-shadow: 3px 3px 0 var(--ni2-ink);
}

.ni2-comic__bubble::after {
  content: '';
  position: absolute;
  left: 4px;
  bottom: -8px;
  width: 12px;
  height: 12px;
  background: var(--ni2-cream);
  border-right: 2px solid var(--ni2-ink);
  border-bottom: 2px solid var(--ni2-ink);
  transform: rotate(35deg);
}

.ni2-comic__hint {
  position: absolute;
  bottom: 16px;
  z-index: 1;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: rgba(11, 10, 30, 0.55);
}

.ni2-contest__body .ni2-section-head {
  margin-bottom: 26px;
}

.ni2-caption-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ni2-caption-form label,
.ni2-news__form label {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.ni2-caption-form textarea {
  width: 100%;
  resize: vertical;
  min-height: 96px;
  padding: 14px 16px;
  border: 2px solid rgba(241, 243, 255, 0.26);
  border-radius: 14px;
  background: rgba(241, 243, 255, 0.06);
  color: var(--ni2-paper);
  font-family: var(--ni2-font-body);
  font-size: 1rem;
  line-height: 1.5;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}

.ni2-caption-form textarea::placeholder {
  color: rgba(241, 243, 255, 0.4);
}

.ni2-caption-form textarea:focus {
  outline: none;
  border-color: var(--ni2-lime);
  background: rgba(241, 243, 255, 0.1);
}

.ni2-caption-form textarea[aria-invalid='true'] {
  border-color: var(--ni2-magenta);
}

.ni2-caption-form__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.ni2-caption-form__count {
  font-size: 0.78rem;
  font-weight: 700;
  color: rgba(241, 243, 255, 0.5);
}

.ni2-caption-form__error {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--ni2-magenta);
}

.ni2-caption-form__fine {
  font-size: 0.72rem;
  color: rgba(241, 243, 255, 0.42);
}

.ni2-success {
  position: relative;
  display: flex;
  gap: 16px;
  padding: 22px;
  border: 2px solid var(--ni2-lime);
  border-radius: 16px;
  background: rgba(200, 255, 77, 0.08);
  overflow: visible;
}

.ni2-success__check {
  flex: none;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--ni2-lime);
  color: var(--ni2-ink);
  animation: ni2-popIn 0.45s cubic-bezier(0.2, 0.9, 0.3, 1.4) both;
}

@keyframes ni2-popIn {
  from { transform: scale(0.4) rotate(-20deg); opacity: 0; }
  to { transform: scale(1) rotate(0); opacity: 1; }
}

.ni2-success h3 {
  font-family: var(--ni2-font-display);
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.ni2-success p {
  margin: 5px 0 12px;
  font-size: 0.92rem;
  color: rgba(241, 243, 255, 0.76);
}

.ni2-success__burst {
  position: absolute;
  top: 50%;
  left: 40px;
  width: 0;
  height: 0;
  pointer-events: none;
}

.ni2-success__burst i {
  position: absolute;
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: var(--ni2-lime);
  animation: ni2-confetti 0.9s ease-out both;
  animation-delay: calc(var(--i) * 22ms);
}

.ni2-success__burst i:nth-child(3n) { background: var(--ni2-magenta); }
.ni2-success__burst i:nth-child(3n + 1) { background: var(--ni2-cyan); }

@keyframes ni2-confetti {
  0% { transform: rotate(calc(var(--i) * 36deg)) translateY(0) scale(1); opacity: 1; }
  100% { transform: rotate(calc(var(--i) * 36deg)) translateY(-84px) scale(0.3); opacity: 0; }
}

.ni2-entries {
  margin-top: 26px;
  padding-top: 20px;
  border-top: 1px solid rgba(241, 243, 255, 0.18);
}

.ni2-entries h3 {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(241, 243, 255, 0.6);
  margin-bottom: 12px;
}

.ni2-entries li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 10px 0;
  border-bottom: 1px solid rgba(241, 243, 255, 0.12);
}

.ni2-entries li p {
  font-size: 0.9rem;
  color: rgba(241, 243, 255, 0.9);
}

.ni2-entries li span {
  font-size: 0.75rem;
  color: rgba(241, 243, 255, 0.48);
}

.ni2-vote {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 1.5px solid rgba(241, 243, 255, 0.3);
  border-radius: 999px;
  background: transparent;
  padding: 5px 11px;
  font-size: 0.75rem;
  font-weight: 800;
  transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}

.ni2-vote:hover {
  border-color: var(--ni2-lime);
  color: var(--ni2-lime);
}

.ni2-vote.is-on {
  background: var(--ni2-magenta);
  border-color: var(--ni2-magenta);
  color: var(--ni2-paper);
}

.ni2-vote.is-on svg {
  fill: currentColor;
}

/* ---------------------------------------------------------------- */
/* Business                                                          */
/* ---------------------------------------------------------------- */

.ni2-biz {
  background: var(--ni2-paper-2);
  border-bottom: 2px solid var(--ni2-ink);
  padding-top: clamp(56px, 7vw, 96px);
  padding-bottom: clamp(64px, 8vw, 110px);
}

.ni2-biz__grid {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: clamp(38px, 5.5vw, 70px);
  align-items: center;
}

.ni2-biz__title {
  font-family: var(--ni2-font-display);
  font-size: clamp(2.2rem, 4.6vw, 3.6rem);
  font-weight: 800;
  line-height: 0.98;
  letter-spacing: -0.04em;
  margin: 20px 0 18px;
}

.ni2-biz__title em {
  font-style: normal;
  color: var(--ni2-magenta);
}

.ni2-biz__lead {
  max-width: 52ch;
  color: var(--ni2-ink-soft);
  font-size: 1.02rem;
}

.ni2-biz__list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 20px;
  margin: 26px 0;
}

.ni2-biz__list li {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 0.9rem;
  font-weight: 700;
}

.ni2-biz__check {
  flex: none;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border: 2px solid var(--ni2-ink);
  border-radius: 50%;
  background: var(--ni2-lime);
}

.ni2-biz__prices {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 28px 0;
}

.ni2-biz__prices > div {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 12px 14px;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 14px;
  box-shadow: 4px 4px 0 rgba(11, 10, 30, 0.12);
}

.ni2-biz__prices span {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-biz__prices strong {
  font-family: var(--ni2-font-display);
  font-size: 1.12rem;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.ni2-biz__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.ni2-biz__showcase {
  width: 100%;
}

/* Campaign preview shell */

.ni2-showcase {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.ni2-showcase__live {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ni2-ink-soft);
  font-size: 8.5px;
  letter-spacing: 0.12em;
  white-space: nowrap;
}

.ni2-showcase__live i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ni2-lime);
  animation: ni2-pulse 2.4s ease-out infinite;
}

.ni2-showcase__live.is-paused {
  opacity: 0.55;
}

.ni2-showcase__live.is-paused i {
  animation: none;
}

.ni2-showcase__tabs {
  display: flex;
  gap: 6px;
  width: 100%;
  max-width: 460px;
  margin: 0 auto;
  padding: 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.ni2-showcase__tabs::-webkit-scrollbar {
  display: none;
}

.ni2-showcase__tab {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border: 2px solid transparent;
  border-radius: 999px;
  background: transparent;
  font-size: 0.78rem;
  font-weight: 800;
  white-space: nowrap;
  transition: background-color 0.16s ease, color 0.16s ease;
}

.ni2-showcase__tab:hover {
  background: var(--ni2-cream);
}

.ni2-showcase__tab.is-on {
  background: var(--ni2-ink);
  color: var(--ni2-lime);
  border-color: var(--ni2-ink);
}

.ni2-showcase__progress {
  display: block;
  width: 100%;
  max-width: 460px;
  margin: 0 auto;
  height: 4px;
  border-radius: 999px;
  background: rgba(11, 10, 30, 0.14);
  overflow: hidden;
}

.ni2-showcase__progress i {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--ni2-magenta);
  animation: ni2-showcaseProgress 4.5s linear forwards;
}

.ni2-showcase__progress.is-paused i {
  animation-play-state: paused;
}

@keyframes ni2-showcaseProgress {
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
}

.ni2-showcase__stage {
  min-height: 430px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  padding: 0;
}

.ni2-showcase__stagehead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  max-width: 460px;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-showcase__stage-title {
  color: var(--ni2-ink);
}

.ni2-showcase__stage-meta {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex: none;
}

.ni2-showcase__stage-count {
  flex: none;
}

.ni2-showcase__mock {
  width: 100%;
  max-width: 460px;
  animation: ni2-mockIn 0.32s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

@keyframes ni2-mockIn {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.ni2-showcase__note {
  width: 100%;
  max-width: 460px;
  margin: 0 auto;
  padding: 0;
  border: 0;
  background: none;
  font-size: 0.68rem;
  color: var(--ni2-ink-soft);
}

/* Mockups */

.ni2-mock {
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 5px 5px 0 rgba(11, 10, 30, 0.14);
}

.ni2-mock__bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  border-bottom: 2px solid var(--ni2-ink);
  background: var(--ni2-paper);
}

.ni2-mock__avatar {
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1.5px solid var(--ni2-ink);
  border-radius: 50%;
  background: var(--ni2-lime);
  font-family: var(--ni2-font-display);
  font-size: 11px;
  font-weight: 800;
}

.ni2-mock__avatar--magenta {
  background: var(--ni2-magenta);
  color: var(--ni2-paper);
}

.ni2-mock__from {
  display: flex;
  flex-direction: column;
  gap: 1px;
  flex: 1;
  min-width: 0;
  line-height: 1.2;
}

.ni2-mock__from strong {
  font-size: 0.76rem;
}

.ni2-mock__from span {
  font-size: 0.64rem;
  color: var(--ni2-ink-soft);
}

.ni2-mock__time {
  font-size: 0.6rem;
  color: var(--ni2-ink-soft);
  white-space: nowrap;
}

.ni2-mock__body {
  padding: 13px 14px 14px;
}

.ni2-mock__eyebrow {
  display: block;
  font-size: 8px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ni2-magenta-deep);
}

.ni2-mock h4 {
  font-family: var(--ni2-font-display);
  font-size: 1.05rem;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin: 6px 0;
}

.ni2-mock__body > p {
  font-size: 0.7rem;
  line-height: 1.45;
  color: var(--ni2-ink-soft);
  margin-bottom: 10px;
}

.ni2-mock__img {
  position: relative;
  overflow: hidden;
  border: 2px solid var(--ni2-ink);
  border-radius: 8px;
  background: var(--ni2-paper-2);
}

.ni2-mock__img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ni2-mock--email .ni2-mock__img {
  height: 190px;
}

.ni2-mock--blog .ni2-mock__img {
  height: 170px;
}

.ni2-mock--email .ni2-mock__img img,
.ni2-mock--blog .ni2-mock__img img {
  object-position: center top;
}

.ni2-mock__plaque {
  position: absolute;
  left: 50%;
  bottom: 6px;
  transform: translateX(-50%);
  background: rgba(11, 10, 30, 0.85);
  color: var(--ni2-lime);
  border: 1px solid rgba(200, 255, 77, 0.55);
  border-radius: 999px;
  padding: 2px 8px;
  font-size: 7px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
}

.ni2-mock__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 10px;
}

.ni2-mock__btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 10px;
  border-radius: 999px;
  background: var(--ni2-ink);
  color: var(--ni2-paper);
  font-size: 0.64rem;
  font-weight: 800;
}

.ni2-mock__muted {
  font-size: 0.6rem;
  color: var(--ni2-ink-soft);
}

.ni2-mock__img--social {
  height: 238px;
  border-left: 0;
  border-right: 0;
  border-radius: 0;
}

.ni2-mock__actions {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px 12px;
  border-bottom: 2px solid var(--ni2-ink);
  font-size: 0.66rem;
  font-weight: 800;
}

.ni2-mock__actions span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.ni2-mock__caption {
  padding: 9px 12px 12px;
  font-size: 0.7rem;
  line-height: 1.45;
  color: var(--ni2-ink-soft);
}

.ni2-mock__caption strong {
  color: var(--ni2-ink);
}

.ni2-mock--ad {
  position: relative;
}

.ni2-mock__adbadge {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 2;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--ni2-ink);
  color: var(--ni2-paper);
  font-size: 7.5px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.ni2-mock__adgrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.ni2-mock__adcopy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 6px;
  padding: 20px 14px;
}

.ni2-mock__adcopy h4 {
  margin: 0;
  font-size: 1.12rem;
}

.ni2-mock__adcopy p {
  margin: 0;
  font-size: 0.7rem;
  line-height: 1.45;
  color: var(--ni2-ink-soft);
}

.ni2-mock__adcopy .ni2-mock__btn {
  margin-top: 4px;
}

.ni2-mock__img--ad {
  border: 0;
  border-left: 2px solid var(--ni2-ink);
  border-radius: 0;
  min-height: 260px;
}

.ni2-mock__adfoot {
  display: block;
  padding: 6px 12px;
  border-top: 2px solid var(--ni2-ink);
  background: var(--ni2-paper);
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-mock__bloghead {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 12px;
  border-bottom: 2px solid var(--ni2-ink);
  background: var(--ni2-paper);
  font-size: 8px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-mock__brand {
  color: var(--ni2-ink);
}

.ni2-mock--blog .ni2-mock__body {
  padding: 12px 13px 14px;
}

.ni2-mock--blog h4 {
  font-size: 1.12rem;
  margin: 5px 0 8px;
}

.ni2-mock--blog .ni2-mock__body > p {
  margin: 8px 0 6px;
}

.ni2-mock__byline {
  font-size: 0.62rem;
  color: var(--ni2-ink-soft);
}

/* ---------------------------------------------------------------- */
/* Campaigns                                                         */
/* ---------------------------------------------------------------- */

.ni2-campaigns {
  background: var(--ni2-paper-2);
  border-top: 2px solid var(--ni2-ink);
  border-bottom: 2px solid var(--ni2-ink);
}

.ni2-campaign-scroll {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 12px;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
  scrollbar-color: var(--ni2-ink) transparent;
}

.ni2-campaign-scroll > .ni2-reveal {
  flex: 0 0 268px;
  scroll-snap-align: start;
}

.ni2-campaign-scroll::-webkit-scrollbar {
  height: 8px;
}

.ni2-campaign-scroll::-webkit-scrollbar-thumb {
  background: var(--ni2-ink);
  border-radius: 999px;
}

.ni2-campaign {
  --camp-accent: var(--ni2-lime);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  min-height: 250px;
  padding: 20px;
  text-align: left;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.ni2-campaign--lime { --camp-accent: var(--ni2-lime); }
.ni2-campaign--magenta { --camp-accent: #ff8ac7; }
.ni2-campaign--cyan { --camp-accent: var(--ni2-cyan); }
.ni2-campaign--violet { --camp-accent: var(--ni2-violet); }
.ni2-campaign--mint { --camp-accent: var(--ni2-mint); }

.ni2-campaign:hover {
  transform: translateY(-5px);
  box-shadow: 7px 8px 0 var(--ni2-ink);
  background: var(--camp-accent);
}

.ni2-campaign__day {
  display: inline-grid;
  place-items: center;
  min-width: 46px;
  padding: 4px 10px;
  background: var(--camp-accent);
  border: 2px solid var(--ni2-ink);
  border-radius: 999px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.ni2-campaign:hover .ni2-campaign__day {
  background: var(--ni2-cream);
}

.ni2-campaign h3 {
  font-family: var(--ni2-font-display);
  font-size: 1.32rem;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.025em;
  margin: 18px 0 8px;
}

.ni2-campaign p {
  font-size: 0.86rem;
  line-height: 1.45;
  color: var(--ni2-ink-soft);
}

.ni2-campaign:hover p {
  color: rgba(11, 10, 30, 0.75);
}

.ni2-campaign__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 16px;
  font-size: 0.78rem;
  font-weight: 800;
}

@media (min-width: 921px) {
  .ni2-campaign-scroll {
    overflow: visible;
  }

  .ni2-campaign-scroll > .ni2-reveal {
    flex: 1 1 0;
    min-width: 0;
  }
}

/* ---------------------------------------------------------------- */
/* Trust + FAQ                                                       */
/* ---------------------------------------------------------------- */

.ni2-trust {
  background: var(--ni2-cream);
}

.ni2-trust__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: clamp(56px, 7vw, 90px);
}

.ni2-trust__grid > .ni2-reveal {
  height: 100%;
}

.ni2-trust-card {
  --trust-accent: var(--ni2-lime);
  height: 100%;
  padding: 22px;
  background: var(--ni2-paper);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.ni2-trust-card--lime { --trust-accent: var(--ni2-lime); }
.ni2-trust-card--cyan { --trust-accent: var(--ni2-cyan); }
.ni2-trust-card--magenta { --trust-accent: #ff8ac7; }
.ni2-trust-card--violet { --trust-accent: var(--ni2-violet); }

.ni2-trust-card:hover {
  transform: translateY(-4px);
  box-shadow: 6px 7px 0 var(--ni2-ink);
}

.ni2-trust-card__icon {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 2px solid var(--ni2-ink);
  border-radius: 14px;
  background: var(--trust-accent);
  transform: rotate(-4deg);
}

.ni2-trust-card h3 {
  font-family: var(--ni2-font-display);
  font-size: 1.08rem;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 16px 0 7px;
}

.ni2-trust-card p {
  font-size: 0.86rem;
  line-height: 1.5;
  color: var(--ni2-ink-soft);
}

.ni2-faq {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: clamp(30px, 5vw, 66px);
  align-items: start;
  padding-top: clamp(40px, 5vw, 60px);
  border-top: 2px solid var(--ni2-ink);
}

.ni2-faq__intro h3 {
  font-family: var(--ni2-font-display);
  font-size: clamp(1.8rem, 3vw, 2.4rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.03em;
  margin: 16px 0 10px;
}

.ni2-faq__intro p {
  color: var(--ni2-ink-soft);
  font-size: 0.95rem;
  margin-bottom: 18px;
  max-width: 34ch;
}

.ni2-faq__item {
  border-bottom: 2px solid var(--ni2-ink);
}

.ni2-faq__item:first-child {
  border-top: 2px solid var(--ni2-ink);
}

.ni2-faq__item > button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  width: 100%;
  padding: 18px 0;
  border: 0;
  background: none;
  text-align: left;
  font-family: var(--ni2-font-display);
  font-size: 1.06rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.ni2-faq__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 2px solid var(--ni2-ink);
  border-radius: 50%;
  background: var(--ni2-cream);
  transition: background-color 0.18s ease, transform 0.18s ease;
}

.ni2-faq__item.is-open .ni2-faq__icon {
  background: var(--ni2-lime);
  transform: rotate(180deg);
}

.ni2-faq__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.32s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.ni2-faq__item.is-open .ni2-faq__panel {
  grid-template-rows: 1fr;
}

.ni2-faq__panel > div {
  overflow: hidden;
}

.ni2-faq__panel p {
  padding: 0 44px 20px 0;
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--ni2-ink-soft);
}

/* ---------------------------------------------------------------- */
/* Blog                                                              */
/* ---------------------------------------------------------------- */

.ni2-blog {
  background: var(--ni2-paper);
  border-top: 2px solid var(--ni2-ink);
}

.ni2-blog__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 26px;
  margin-bottom: 38px;
}

.ni2-blog__head .ni2-section-head {
  margin-bottom: 0;
}

.ni2-blog__all {
  flex: none;
  margin-bottom: 4px;
}

.ni2-blog__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.ni2-blog__grid > .ni2-reveal {
  height: 100%;
}

.ni2-post {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  overflow: hidden;
  color: inherit;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.ni2-post:hover {
  transform: translateY(-5px);
  box-shadow: 8px 9px 0 var(--ni2-ink);
}

.ni2-post__cover {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-bottom: 2px solid var(--ni2-ink);
  color: var(--ni2-ink);
}

.ni2-post__cover--dots {
  background-image: radial-gradient(rgba(11, 10, 30, 0.35) 2px, transparent 2.2px);
  background-size: 16px 16px;
}

.ni2-post__cover--rays {
  background-image: repeating-conic-gradient(
    from 0deg at 50% 120%,
    rgba(11, 10, 30, 0.24) 0deg 9deg,
    transparent 9deg 18deg
  );
}

.ni2-post__cover--waves {
  background-image: repeating-linear-gradient(
    45deg,
    rgba(11, 10, 30, 0.22) 0 6px,
    transparent 6px 14px
  );
}

.ni2-post__num {
  position: absolute;
  left: 14px;
  bottom: 2px;
  font-family: var(--ni2-font-display);
  font-size: 5.4rem;
  font-weight: 800;
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 2px var(--ni2-ink);
  opacity: 0.85;
}

.ni2-post__icon {
  position: absolute;
  top: 16px;
  right: 16px;
  transform: rotate(8deg);
}

.ni2-post__badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: var(--ni2-cream);
  border: 1.5px solid var(--ni2-ink);
  border-radius: 999px;
  padding: 3px 9px;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.ni2-post__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 18px;
}

.ni2-post__meta {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ni2-magenta-deep);
}

.ni2-post h3 {
  font-family: var(--ni2-font-display);
  font-size: 1.24rem;
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.025em;
  margin: 10px 0 8px;
}

.ni2-post p {
  font-size: 0.87rem;
  line-height: 1.5;
  color: var(--ni2-ink-soft);
}

.ni2-post__cta {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: auto;
  padding-top: 16px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ni2-magenta-deep);
  transition: gap 0.18s ease;
}

.ni2-post:hover .ni2-post__cta {
  gap: 12px;
}

/* ---------------------------------------------------------------- */
/* Blog pages (/blog and /blog/<slug>)                               */
/* ---------------------------------------------------------------- */

.ni2-blogpage {
  min-height: 100vh;
}

.ni2-blogpage__head {
  position: relative;
  padding: clamp(52px, 7vw, 92px) 0 clamp(38px, 5vw, 56px);
  border-bottom: 2px solid var(--ni2-ink);
  overflow: clip;
}

.ni2-blogpage__head::after {
  content: '';
  position: absolute;
  top: -120px;
  right: -80px;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: rgba(200, 255, 77, 0.5);
  pointer-events: none;
}

.ni2-blogpage__head > .ni2-shell {
  position: relative;
  z-index: 1;
}

.ni2-blogpage__title {
  font-family: var(--ni2-font-display);
  font-size: clamp(2.6rem, 6.4vw, 4.6rem);
  font-weight: 800;
  line-height: 0.96;
  letter-spacing: -0.04em;
  margin: 18px 0 16px;
  max-width: 18ch;
}

.ni2-blogpage__title em {
  font-style: normal;
  color: var(--ni2-magenta);
}

.ni2-blogpage__dek {
  max-width: 56ch;
  font-size: 1.05rem;
  color: var(--ni2-ink-soft);
}

.ni2-blogpage__list {
  padding-top: clamp(44px, 5vw, 64px);
}

/* Article */

.ni2-postpage__head {
  position: relative;
  padding: clamp(40px, 5.5vw, 72px) 0 clamp(30px, 4vw, 44px);
  border-bottom: 2px solid var(--ni2-ink);
  overflow: clip;
}

.ni2-postpage__head::after {
  content: '';
  position: absolute;
  right: -60px;
  bottom: -160px;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: rgba(169, 139, 255, 0.45);
  pointer-events: none;
}

.ni2-postpage__head > .ni2-shell {
  position: relative;
  z-index: 1;
}

.ni2-postpage__back {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--ni2-ink-soft);
  transition: color 0.18s ease, gap 0.18s ease;
}

.ni2-postpage__back:hover {
  gap: 9px;
  color: var(--ni2-magenta-deep);
}

.ni2-postpage__topline {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 22px;
}

.ni2-postpage__meta {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-postpage__meta svg {
  color: var(--ni2-magenta-deep);
}

.ni2-postpage__head h1 {
  font-family: var(--ni2-font-display);
  font-size: clamp(2.35rem, 5.4vw, 4.1rem);
  font-weight: 800;
  line-height: 0.98;
  letter-spacing: -0.04em;
  margin: 20px 0 16px;
  max-width: 22ch;
}

.ni2-postpage__dek {
  max-width: 58ch;
  font-size: 1.08rem;
  line-height: 1.6;
  color: var(--ni2-ink-soft);
}

.ni2-postpage__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 296px;
  gap: clamp(32px, 5vw, 64px);
  align-items: start;
  padding-top: clamp(36px, 4.5vw, 56px);
  padding-bottom: clamp(60px, 7vw, 100px);
}

@media (min-width: 1140px) {
  .ni2-postpage__layout {
    grid-template-columns: minmax(0, 720px) 296px;
    justify-content: space-between;
  }
}

.ni2-postpage__cover {
  position: relative;
  aspect-ratio: 21 / 9;
  margin-bottom: clamp(26px, 3.4vw, 38px);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  overflow: hidden;
  color: var(--ni2-ink);
  box-shadow: 8px 9px 0 rgba(11, 10, 30, 0.16);
}

.ni2-postpage__cover .ni2-post__num {
  left: 20px;
  bottom: 4px;
  font-size: clamp(4.4rem, 8vw, 7rem);
}

.ni2-postpage__cover .ni2-post__icon {
  top: 22px;
  right: 22px;
}

.ni2-postpage__body > p {
  font-size: 1.02rem;
  line-height: 1.72;
  color: var(--ni2-ink-soft);
  margin-bottom: 1.15em;
}

.ni2-postpage__body > p:first-of-type {
  font-size: 1.16rem;
  line-height: 1.62;
  color: var(--ni2-ink);
}

.ni2-postpage__body h2 {
  font-family: var(--ni2-font-display);
  font-size: clamp(1.45rem, 2.6vw, 1.95rem);
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.03em;
  margin: 2.1em 0 0.55em;
}

.ni2-postpage__body ul {
  display: grid;
  gap: 12px;
  margin: 0 0 1.5em;
  padding: 0;
  list-style: none;
}

.ni2-postpage__body li {
  position: relative;
  padding-left: 30px;
  font-size: 0.99rem;
  line-height: 1.62;
  color: var(--ni2-ink-soft);
}

.ni2-postpage__body li::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 0.55em;
  width: 10px;
  height: 10px;
  border: 2px solid var(--ni2-ink);
  border-radius: 50%;
  background: var(--ni2-lime);
}

.ni2-postpage__quote {
  position: relative;
  margin: 2.2em 0;
  padding: 26px 26px 24px;
  background: var(--ni2-lime);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  box-shadow: 7px 7px 0 var(--ni2-ink);
}

.ni2-postpage__quote p {
  margin: 0;
  font-family: var(--ni2-font-display);
  font-size: clamp(1.15rem, 2.2vw, 1.45rem);
  font-weight: 700;
  line-height: 1.24;
  letter-spacing: -0.02em;
}

.ni2-postpage__quotemark {
  position: absolute;
  top: -13px;
  left: 20px;
  box-sizing: content-box;
  padding: 3px;
  background: var(--ni2-paper);
  border-radius: 50%;
}

.ni2-postpage__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: clamp(36px, 4.5vw, 52px);
  padding: 22px 24px;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
}

.ni2-postpage__foot strong {
  display: block;
  font-family: var(--ni2-font-display);
  font-size: 1.1rem;
  letter-spacing: -0.02em;
}

.ni2-postpage__foot p {
  max-width: 46ch;
  margin-top: 4px;
  font-size: 0.88rem;
  color: var(--ni2-ink-soft);
}

/* Sidebar */

.ni2-postpage__aside {
  position: sticky;
  top: 110px;
  display: grid;
  gap: 12px;
}

.ni2-postpage__aside h2 {
  margin-bottom: 2px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ni2-magenta-deep);
}

.ni2-postpage__next {
  display: grid;
  grid-template-columns: 44px 1fr auto;
  grid-template-areas:
    'art meta icon'
    'art title icon';
  align-items: center;
  gap: 2px 12px;
  padding: 14px;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 14px;
  color: inherit;
  text-decoration: none;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.ni2-postpage__next:hover {
  transform: translateY(-3px);
  box-shadow: 5px 6px 0 var(--ni2-ink);
}

.ni2-postpage__nextart {
  grid-area: art;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 2px solid var(--ni2-ink);
  border-radius: 10px;
}

.ni2-postpage__nextmeta {
  grid-area: meta;
  font-size: 8.5px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-postpage__next strong {
  grid-area: title;
  font-family: var(--ni2-font-display);
  font-size: 0.95rem;
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.02em;
}

.ni2-postpage__next > svg {
  grid-area: icon;
  color: var(--ni2-ink-soft);
}

.ni2-postpage__allposts {
  margin-top: 8px;
  font-size: 0.85rem;
}

.ni2-postpage__missing {
  max-width: 640px;
  margin: 0 auto;
  text-align: center;
}

.ni2-postpage__missing h1 {
  margin: 18px 0 12px;
  font-family: var(--ni2-font-display);
  font-size: clamp(2rem, 4.4vw, 3rem);
  letter-spacing: -0.035em;
}

.ni2-postpage__missing p {
  margin-bottom: 24px;
  color: var(--ni2-ink-soft);
}

/* ---------------------------------------------------------------- */
/* Newsletter                                                        */
/* ---------------------------------------------------------------- */

.ni2-news {
  position: relative;
  background: var(--ni2-cyan);
  color: var(--ni2-ink);
  border-top: 2px solid var(--ni2-ink);
  border-bottom: 2px solid var(--ni2-ink);
  overflow: clip;
}

.ni2-news__shape {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.ni2-news__shape--a {
  width: 360px;
  height: 360px;
  top: -180px;
  left: -90px;
  background: rgba(255, 46, 147, 0.55);
}

.ni2-news__shape--b {
  width: 280px;
  height: 280px;
  right: 8%;
  bottom: -170px;
  background: rgba(169, 139, 255, 0.6);
}

.ni2-news__inner {
  position: relative;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: clamp(32px, 5vw, 70px);
  align-items: center;
}

.ni2-news__copy h2 {
  font-family: var(--ni2-font-display);
  font-size: clamp(2.3rem, 5vw, 4rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.04em;
  margin: 20px 0 16px;
}

.ni2-news__copy h2 em {
  font-style: normal;
  color: var(--ni2-magenta-deep);
}

.ni2-news__copy > p {
  max-width: 46ch;
  font-size: 1rem;
  color: rgba(11, 10, 30, 0.74);
}

.ni2-news__proof {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 18px;
  font-size: 0.8rem;
  font-weight: 700;
  color: rgba(11, 10, 30, 0.6);
}

.ni2-news__form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 22px;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  box-shadow: 8px 8px 0 rgba(11, 10, 30, 0.28);
}

.ni2-news__row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.ni2-news__row input {
  flex: 1 1 180px;
  min-width: 0;
  padding: 12px 15px;
  border: 2px solid var(--ni2-ink);
  border-radius: 999px;
  background: var(--ni2-paper);
  font-family: var(--ni2-font-body);
  font-size: 0.95rem;
  color: var(--ni2-ink);
}

.ni2-news__row input:focus {
  outline: none;
  box-shadow: 0 0 0 3px var(--ni2-cyan);
}

.ni2-news__row input[aria-invalid='true'] {
  border-color: var(--ni2-magenta-deep);
}

.ni2-news__error {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--ni2-magenta-deep);
}

.ni2-news__fine {
  font-size: 0.72rem;
  color: var(--ni2-ink-soft);
}

.ni2-news__done {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 22px;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  box-shadow: 8px 8px 0 rgba(11, 10, 30, 0.28);
}

.ni2-news__done h3 {
  font-family: var(--ni2-font-display);
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.ni2-news__done p {
  font-size: 0.9rem;
  color: var(--ni2-ink-soft);
}

.ni2-news__sticker {
  position: absolute;
  top: 26px;
  right: 6%;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 74px;
  height: 74px;
  border-radius: 50%;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  font-family: var(--ni2-font-display);
  font-size: 1rem;
  font-weight: 800;
  transform: rotate(10deg);
  box-shadow: 4px 4px 0 rgba(11, 10, 30, 0.35);
  animation: ni2-wobble 6s ease-in-out infinite;
}

/* ---------------------------------------------------------------- */
/* Footer                                                            */
/* ---------------------------------------------------------------- */

.ni2-footer {
  position: relative;
  background: var(--ni2-ink);
  color: var(--ni2-paper);
  padding: clamp(54px, 7vw, 90px) 0 0;
  overflow: hidden;
}

.ni2-footer__top {
  display: grid;
  grid-template-columns: 1.15fr 1.85fr;
  gap: clamp(30px, 5vw, 70px);
  padding-bottom: 40px;
}

.ni2-footer__wordmark {
  font-family: var(--ni2-font-display);
  font-size: clamp(1.8rem, 3.4vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1;
}

.ni2-footer__wordmark em {
  font-style: normal;
  color: var(--ni2-lime);
}

.ni2-footer__brand p {
  max-width: 34ch;
  margin-top: 14px;
  font-size: 0.9rem;
  color: rgba(241, 243, 255, 0.6);
}

.ni2-socials {
  display: flex;
  gap: 8px;
  margin-top: 20px;
}

.ni2-social {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1.5px solid rgba(241, 243, 255, 0.28);
  border-radius: 50%;
  background: transparent;
  color: var(--ni2-paper);
  transition: background-color 0.16s ease, color 0.16s ease, transform 0.16s ease;
}

.ni2-social:hover {
  background: var(--ni2-lime);
  color: var(--ni2-ink);
  transform: rotate(-8deg);
}

.ni2-footer__cols {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.ni2-footer__col h3 {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(241, 243, 255, 0.48);
  margin-bottom: 14px;
}

.ni2-footer__col li {
  margin-bottom: 8px;
}

.ni2-footer__col a {
  font-size: 0.88rem;
  color: rgba(241, 243, 255, 0.82);
  text-decoration: none;
  transition: color 0.16s ease;
}

.ni2-footer__col a:hover {
  color: var(--ni2-lime);
}

.ni2-footer__contact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 28px;
  padding: 18px 0;
  border-top: 1px solid rgba(241, 243, 255, 0.16);
  border-bottom: 1px solid rgba(241, 243, 255, 0.16);
  font-size: 0.85rem;
}

.ni2-footer__contact > span {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.ni2-footer__contact a {
  color: rgba(241, 243, 255, 0.82);
}

.ni2-footer__contact svg {
  color: var(--ni2-lime);
}

.ni2-footer__note {
  margin-left: auto;
  font-size: 0.72rem;
  color: rgba(241, 243, 255, 0.4);
}

.ni2-footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  padding: 18px 0;
  font-size: 0.72rem;
  color: rgba(241, 243, 255, 0.45);
}

.ni2-footer__bottom a {
  color: rgba(241, 243, 255, 0.72);
}

.ni2-footer__mega {
  font-family: var(--ni2-font-display);
  font-size: clamp(3.6rem, 12.5vw, 11rem);
  font-weight: 800;
  line-height: 0.72;
  letter-spacing: -0.05em;
  text-align: center;
  color: transparent;
  -webkit-text-stroke: 1px rgba(241, 243, 255, 0.16);
  white-space: nowrap;
  user-select: none;
  padding-top: 14px;
  margin-bottom: -0.12em;
}

/* ---------------------------------------------------------------- */
/* Overlays: search + lightbox                                       */
/* ---------------------------------------------------------------- */

.ni2-overlay {
  position: fixed;
  inset: 0;
  z-index: 220;
  display: grid;
  place-items: center;
  padding: clamp(14px, 3vw, 30px);
}

.ni2-overlay__backdrop {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  background: rgba(11, 10, 30, 0.78);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  cursor: default;
  animation: ni2-fade 0.2s ease both;
}

@keyframes ni2-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

.ni2-search {
  position: relative;
  width: min(660px, 100%);
  max-height: min(80vh, 720px);
  display: flex;
  flex-direction: column;
  padding: 16px;
  background: var(--ni2-paper);
  border: 3px solid var(--ni2-ink);
  border-radius: 22px;
  box-shadow: 14px 14px 0 rgba(200, 255, 77, 0.9);
  animation: ni2-overlayIn 0.28s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

@keyframes ni2-overlayIn {
  from { opacity: 0; transform: translateY(16px) scale(0.97); }
  to { opacity: 1; transform: none; }
}

.ni2-search__bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 6px 14px;
  border-bottom: 2px solid var(--ni2-ink);
  color: var(--ni2-ink-soft);
}

.ni2-search__bar input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  font-family: var(--ni2-font-body);
  font-size: 1.02rem;
  font-weight: 600;
  color: var(--ni2-ink);
}

.ni2-search__bar input:focus {
  outline: none;
}

.ni2-search__label {
  padding: 12px 6px 8px;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-search__results {
  overflow-y: auto;
  padding-right: 4px;
}

.ni2-search__results li button {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 9px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  text-align: left;
  transition: background-color 0.14s ease;
}

.ni2-search__results li button:hover {
  background: var(--ni2-paper-2);
}

.ni2-search__thumb {
  flex: none;
  display: grid;
  place-items: center;
  width: 62px;
  height: 46px;
  border: 1.5px solid var(--ni2-ink);
  border-radius: 8px;
  overflow: hidden;
}

.ni2-search__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ni2-search__meta {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  flex: 1;
}

.ni2-search__title {
  font-family: var(--ni2-font-display);
  font-size: 0.98rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ni2-search__tag {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-search__empty {
  padding: 22px 10px;
  font-size: 0.9rem;
  color: var(--ni2-ink-soft);
}

/* Lightbox */
.ni2-lightbox__panel {
  position: relative;
  width: min(980px, 100%);
  max-height: 92vh;
  overflow-y: auto;
  padding: 18px;
  background: var(--ni2-paper);
  border: 3px solid var(--ni2-ink);
  border-radius: 20px;
  box-shadow: 14px 14px 0 rgba(200, 255, 77, 0.9);
  animation: ni2-overlayIn 0.28s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.ni2-lightbox__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 12px;
}

.ni2-lightbox__tag {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-lightbox__art {
  display: grid;
  place-items: center;
  min-height: 220px;
  max-height: 60vh;
  overflow: hidden;
  background: var(--ni2-ink);
  border: 2px solid var(--ni2-ink);
  border-radius: 12px;
}

.ni2-lightbox__art img {
  width: 100%;
  height: 100%;
  max-height: 60vh;
  object-fit: contain;
}

.ni2-lightbox__art .ni2-pending {
  min-height: 320px;
}

.ni2-lightbox__foot {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  padding: 16px 2px 6px;
}

.ni2-lightbox__foot h2 {
  font-family: var(--ni2-font-display);
  font-size: clamp(1.35rem, 2.4vw, 1.9rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.05;
}

.ni2-lightbox__foot p {
  margin-top: 5px;
  font-family: var(--ni2-font-hand);
  font-size: 1.3rem;
  line-height: 1.2;
  color: var(--ni2-ink-soft);
}

.ni2-lightbox__nav {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px;
  border: 2px solid var(--ni2-ink);
  border-radius: 999px;
  background: var(--ni2-cream);
}

.ni2-lightbox__nav button {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  transition: background-color 0.14s ease;
}

.ni2-lightbox__nav button:hover {
  background: var(--ni2-lime);
}

.ni2-lightbox__nav span {
  font-size: 0.74rem;
  font-weight: 800;
  min-width: 46px;
  text-align: center;
}

.ni2-lightbox__share {
  margin-left: 2px;
}

/* ---------------------------------------------------------------- */
/* Toast + floating action                                           */
/* ---------------------------------------------------------------- */

.ni2-toast {
  position: fixed;
  left: 50%;
  bottom: 26px;
  z-index: 300;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: 2px solid var(--ni2-lime);
  border-radius: 999px;
  background: var(--ni2-ink);
  color: var(--ni2-paper);
  font-size: 0.84rem;
  font-weight: 800;
  transform: translateX(-50%);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  animation: ni2-toastIn 0.25s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.ni2-toast svg {
  color: var(--ni2-lime);
}

@keyframes ni2-toastIn {
  from { opacity: 0; transform: translate(-50%, 14px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

/* ---------------------------------------------------------------- */
/* Legal / policy page (/privacy)                                    */
/* ---------------------------------------------------------------- */

.ni2-legal__head {
  position: relative;
  padding: clamp(38px, 5vw, 68px) 0 clamp(28px, 3.6vw, 42px);
  border-bottom: 2px solid var(--ni2-ink);
  overflow: clip;
}

.ni2-legal__head::after {
  content: '';
  position: absolute;
  right: -70px;
  bottom: -170px;
  width: 310px;
  height: 310px;
  border-radius: 50%;
  background: rgba(169, 139, 255, 0.45);
  pointer-events: none;
}

.ni2-legal__head > .ni2-shell {
  position: relative;
  z-index: 1;
}

.ni2-legal__head h1 {
  font-family: var(--ni2-font-display);
  font-size: clamp(2.4rem, 5.6vw, 4.1rem);
  font-weight: 800;
  line-height: 0.98;
  letter-spacing: -0.04em;
  margin: 18px 0 14px;
  max-width: 20ch;
}

.ni2-legal__head h1 em {
  font-style: normal;
  color: var(--ni2-magenta-deep);
}

.ni2-legal__dek {
  max-width: 62ch;
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--ni2-ink-soft);
}

.ni2-legal__meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-legal__meta svg {
  color: var(--ni2-magenta-deep);
}

.ni2-legal__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 288px;
  gap: clamp(28px, 4vw, 56px);
  align-items: start;
  padding-top: clamp(30px, 4vw, 48px);
  padding-bottom: clamp(56px, 7vw, 96px);
}

.ni2-legal__main {
  min-width: 0;
  max-width: 760px;
}

.ni2-legal__summary {
  padding: 24px 24px 22px;
  background: var(--ni2-lime);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  box-shadow: 7px 7px 0 var(--ni2-ink);
}

.ni2-legal__summary h2 {
  font-family: var(--ni2-font-display);
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 14px;
}

.ni2-legal__summary ul {
  display: grid;
  gap: 10px;
}

.ni2-legal__summary li {
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.5;
}

.ni2-legal__summary li svg {
  margin-top: 3px;
  padding: 2px;
  background: var(--ni2-ink);
  color: var(--ni2-lime);
  border-radius: 50%;
  box-sizing: content-box;
}

.ni2-legal__part {
  margin-top: clamp(36px, 4.6vw, 56px);
}

.ni2-legal__parthead h2 {
  font-family: var(--ni2-font-display);
  font-size: clamp(1.9rem, 3.6vw, 2.6rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.035em;
  margin: 14px 0 10px;
}

.ni2-legal__parthead p {
  max-width: 60ch;
  font-size: 0.98rem;
  color: var(--ni2-ink-soft);
}

.ni2-legal__section {
  scroll-margin-top: 110px;
  padding-top: 26px;
  margin-top: 26px;
  border-top: 2px solid var(--ni2-line);
}

.ni2-legal__section h3 {
  display: flex;
  gap: 10px;
  font-family: var(--ni2-font-display);
  font-size: clamp(1.22rem, 2.2vw, 1.5rem);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
}

.ni2-legal__num {
  color: var(--ni2-magenta-deep);
}

.ni2-legal__section p {
  font-size: 1rem;
  line-height: 1.7;
  color: var(--ni2-ink-soft);
  margin-bottom: 1em;
}

.ni2-legal__section p a,
.ni2-legal__note a {
  font-weight: 700;
  color: var(--ni2-ink);
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-decoration-color: var(--ni2-lime);
  text-underline-offset: 3px;
}

.ni2-legal__section p a:hover,
.ni2-legal__note a:hover {
  color: var(--ni2-magenta-deep);
  text-decoration-color: var(--ni2-magenta-deep);
}

.ni2-legal__list {
  display: grid;
  gap: 10px;
  margin: 0 0 1.2em;
}

.ni2-legal__list li {
  position: relative;
  padding-left: 24px;
  font-size: 0.98rem;
  line-height: 1.62;
  color: var(--ni2-ink-soft);
}

.ni2-legal__list li::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 0.55em;
  width: 9px;
  height: 9px;
  border: 2px solid var(--ni2-ink);
  border-radius: 50%;
  background: var(--ni2-lime);
}

.ni2-legal__table {
  margin: 0 0 1.3em;
  border-top: 2px solid var(--ni2-line);
}

.ni2-legal__table > div {
  display: grid;
  grid-template-columns: 168px minmax(0, 1fr);
  gap: 8px 18px;
  padding: 13px 0;
  border-bottom: 2px solid var(--ni2-line);
}

.ni2-legal__table dt {
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ni2-ink);
  padding-top: 2px;
}

.ni2-legal__table dd {
  font-size: 0.96rem;
  line-height: 1.6;
  color: var(--ni2-ink-soft);
}

.ni2-legal__section p.ni2-legal__note {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
  padding: 14px 16px;
  margin: 0 0 1.3em;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 14px;
  font-size: 0.93rem;
  font-weight: 600;
  line-height: 1.55;
  color: var(--ni2-ink-soft);
}

.ni2-legal__note svg {
  margin-top: 2px;
  color: var(--ni2-magenta-deep);
}

.ni2-legal__contact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
  margin-top: clamp(40px, 5vw, 60px);
  padding: 24px 24px 22px;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  box-shadow: 7px 7px 0 rgba(11, 10, 30, 0.14);
}

.ni2-legal__contact h2 {
  font-family: var(--ni2-font-display);
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 6px;
}

.ni2-legal__contact p {
  max-width: 46ch;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--ni2-ink-soft);
}

.ni2-legal__contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ni2-legal__toc {
  position: sticky;
  top: 104px;
  padding: 20px 20px 22px;
  background: var(--ni2-cream);
  border: 2px solid var(--ni2-ink);
  border-radius: 18px;
  box-shadow: 6px 6px 0 rgba(11, 10, 30, 0.14);
  max-height: calc(100vh - 130px);
  overflow-y: auto;
}

.ni2-legal__toc--mobile {
  display: none;
}

.ni2-legal__toc h2,
.ni2-legal__toc--mobile summary {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ni2-ink-soft);
}

.ni2-legal__tocgroup + .ni2-legal__tocgroup {
  margin-top: 16px;
}

.ni2-legal__toc-label {
  margin: 14px 0 8px;
  font-family: var(--ni2-font-display);
  font-size: 0.92rem;
  font-weight: 800;
  letter-spacing: -0.01em;
}

.ni2-legal__toc ol {
  display: grid;
  gap: 2px;
}

.ni2-legal__toc a {
  display: flex;
  gap: 9px;
  padding: 4px 8px;
  font-size: 0.86rem;
  font-weight: 600;
  line-height: 1.35;
  text-decoration: none;
  color: var(--ni2-ink-soft);
  border-left: 3px solid transparent;
  border-radius: 0 6px 6px 0;
  transition: color 0.16s ease, background-color 0.16s ease, border-color 0.16s ease;
}

.ni2-legal__toc a span {
  font-weight: 800;
  color: var(--ni2-magenta-deep);
  font-variant-numeric: tabular-nums;
}

.ni2-legal__toc a:hover {
  color: var(--ni2-ink);
  background: var(--ni2-paper-2);
  border-left-color: var(--ni2-lime);
}

.ni2-legal__totop {
  margin-top: 18px;
  font-size: 0.82rem;
}

@media (max-width: 1000px) {
  .ni2-legal__layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .ni2-legal__toc--desktop {
    display: none;
  }

  .ni2-legal__toc--mobile {
    display: block;
    position: static;
    order: -1;
    max-height: none;
    padding: 16px 18px;
  }

  .ni2-legal__toc--mobile summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    cursor: pointer;
    list-style: none;
    padding: 2px 0;
  }

  .ni2-legal__toc--mobile summary::-webkit-details-marker {
    display: none;
  }

  .ni2-legal__toc--mobile summary::after {
    content: '';
    width: 9px;
    height: 9px;
    border-right: 2px solid var(--ni2-ink);
    border-bottom: 2px solid var(--ni2-ink);
    transform: translateY(-2px) rotate(45deg);
    transition: transform 0.2s ease;
  }

  .ni2-legal__toc--mobile[open] summary::after {
    transform: translateY(2px) rotate(-135deg);
  }

  .ni2-legal__toc--mobile nav {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 0 20px;
    align-items: start;
    margin-top: 10px;
    padding-top: 12px;
    border-top: 2px solid var(--ni2-line);
  }

  .ni2-legal__totop {
    display: none;
  }
}

@media (max-width: 520px) {
  .ni2-legal__table > div {
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
  }

  .ni2-legal__summary,
  .ni2-legal__contact {
    padding: 18px 16px;
    box-shadow: 5px 5px 0 rgba(11, 10, 30, 0.18);
  }

  .ni2-legal__contact-actions,
  .ni2-legal__contact-actions .ni2-btn {
    width: 100%;
  }
}

/* ---------------------------------------------------------------- */
/* Responsive                                                        */
/* ---------------------------------------------------------------- */

@media (max-width: 1400px) {
  .ni2-user-menu__button {
    max-width: 120px;
  }
}

@media (max-width: 1300px) {
  .ni2-user-menu {
    display: none;
  }

  .ni2-account-loading {
    display: none;
  }
}

@media (max-width: 1200px) {
  .ni2-header__inner {
    gap: 10px;
  }

  .ni2-hero__actions .ni2-btn--lg {
    padding: 14px 20px;
    font-size: 1rem;
  }

  .ni2-nav__link {
    padding: 9px 7px;
    font-size: 0.84rem;
  }

  .ni2-nav__link::after {
    left: 7px;
    right: 7px;
  }

  .ni2-signin {
    display: none;
  }

  .ni2-user-menu {
    display: none;
  }

  .ni2-header__actions .ni2-btn {
    padding: 9px 14px;
  }

  .ni2-trust__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 1000px) {
  .ni2-header__inner {
    display: flex;
    justify-content: space-between;
  }

  .ni2-nav,
  .ni2-signin {
    display: none;
  }

  .ni2-user-menu {
    display: none;
  }

  .ni2-cat__go {
    opacity: 1;
    transform: none;
  }

  .ni2-burger {
    display: grid;
  }

  .ni2-hero__inner,
  .ni2-cod__grid,
  .ni2-biz__grid,
  .ni2-contest__grid,
  .ni2-news__inner {
    grid-template-columns: 1fr;
  }

  .ni2-hero__copy {
    text-align: center;
  }

  .ni2-root .ni2-hero__lead {
    margin-left: auto;
    margin-right: auto;
  }

  .ni2-hero__actions,
  .ni2-hero__proof {
    justify-content: center;
  }

  .ni2-root .ni2-hero__proof {
    max-width: 560px;
    margin-left: auto;
    margin-right: auto;
  }

  .ni2-hero__art {
    max-width: 560px;
    margin: 8px auto 0;
  }

  .ni2-biz__showcase {
    max-width: 700px;
    margin: 0 auto;
  }

  .ni2-cod__artwrap {
    order: -1;
  }

  .ni2-cod__arrow {
    display: none;
  }

  .ni2-cat-grid,
  .ni2-grid,
  .ni2-blog__grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .ni2-gallery__head,
  .ni2-blog__head {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
  }

  .ni2-faq {
    grid-template-columns: 1fr;
  }

  .ni2-postpage__layout {
    grid-template-columns: 1fr;
  }

  .ni2-postpage__aside {
    position: static;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ni2-postpage__aside h2,
  .ni2-postpage__allposts {
    grid-column: 1 / -1;
  }

  .ni2-faq__intro {
    max-width: 46ch;
  }

  .ni2-footer__top {
    grid-template-columns: 1fr;
  }

  .ni2-footer__note {
    margin-left: 0;
  }

  .ni2-news__sticker {
    width: 60px;
    height: 60px;
    font-size: 0.85rem;
    top: 14px;
    right: 16px;
  }
}

@media (max-width: 720px) {
  .ni2-root {
    font-size: 16px;
  }

  .ni2-header__inner {
    padding-top: 8px;
    padding-bottom: 8px;
    gap: 10px;
  }

  .ni2-logo {
    gap: 9px;
  }

  .ni2-logo__mark {
    width: 40px;
    height: 40px;
  }

  .ni2-logo__near {
    gap: 5px;
    font-size: 0.82rem;
    letter-spacing: 0.16em;
  }

  .ni2-logo__dot {
    width: 5px;
    height: 5px;
  }

  .ni2-logo__insanity {
    font-size: 1.25rem;
  }

  .ni2-header__actions .ni2-btn {
    display: none;
  }

  .ni2-hero {
    padding-top: 34px;
  }

  .ni2-hero__title {
    font-size: clamp(2.7rem, 12vw, 4rem);
  }

  .ni2-hero__grid {
    gap: 10px;
  }

  .ni2-hero__panel {
    border-width: 2px;
    border-radius: 12px;
  }

  .ni2-stats__inner {
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
  }

  .ni2-stat:nth-child(3) {
    border-left: 0;
    padding-left: 0;
  }

  .ni2-cat-grid,
  .ni2-grid,
  .ni2-blog__grid,
  .ni2-trust__grid {
    grid-template-columns: 1fr;
  }

  .ni2-postpage__aside {
    grid-template-columns: 1fr;
  }

  .ni2-postpage__cover {
    aspect-ratio: 16 / 9;
  }

  .ni2-cat {
    min-height: 210px;
  }

  .ni2-tabs {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 6px;
    scrollbar-width: none;
  }

  .ni2-tabs::-webkit-scrollbar {
    display: none;
  }

  .ni2-tabs button {
    flex: none;
  }

  .ni2-comic {
    min-height: 340px;
  }

  .ni2-biz__prices {
    grid-template-columns: 1fr 1fr;
  }

  .ni2-biz__prices > div:last-child {
    grid-column: span 2;
  }

  .ni2-footer__cols {
    grid-template-columns: 1fr 1fr;
  }

  .ni2-footer__bottom {
    flex-direction: column;
  }

  .ni2-lightbox__foot {
    flex-direction: column;
  }

  .ni2-lightbox__nav {
    align-self: flex-start;
  }


  .ni2-toast {
    bottom: 70px;
    max-width: calc(100vw - 32px);
    text-align: center;
  }
}

@media (max-width: 520px) {
  .ni2-showcase__stage {
    min-height: 0;
  }

  .ni2-mock__adgrid {
    grid-template-columns: 1fr;
  }

  .ni2-mock__adcopy {
    padding: 16px 14px;
  }

  .ni2-mock__img--ad {
    min-height: 170px;
    border-left: 0;
    border-top: 2px solid var(--ni2-ink);
  }

  .ni2-cod__actions,
  .ni2-biz__actions {
    flex-direction: column;
    align-items: stretch;
  }

  .ni2-cod__actions .ni2-btn,
  .ni2-biz__actions .ni2-btn {
    width: 100%;
  }

  .ni2-caption-form__row {
    align-items: stretch;
  }

  .ni2-caption-form__row .ni2-btn {
    width: 100%;
  }

  .ni2-news__row {
    flex-direction: column;
  }

  .ni2-news__row input {
    flex: none;
    width: 100%;
  }

  .ni2-news__row .ni2-btn {
    flex: none;
    width: 100%;
  }

  .ni2-footer__cols {
    grid-template-columns: 1fr;
  }

  .ni2-footer__contact {
    flex-direction: column;
    align-items: flex-start;
  }

  .ni2-news__sticker {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ni2-root *,
  .ni2-root *::before,
  .ni2-root *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }

  .ni2-reveal {
    opacity: 1 !important;
    transform: none !important;
  }

  .ni2-marquee__track {
    animation: none !important;
  }
}
`;

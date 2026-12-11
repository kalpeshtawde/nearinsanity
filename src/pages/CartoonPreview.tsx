import { useEffect, useRef, useState } from 'react';
import { NI_CSS } from './cartoon-styles';
import {
  CheckoutPage,
  ContactPage,
  GalleryPage,
  HomePage,
  OfferPage,
  PricingPage,
  SelectionBar,
  SigninPage,
} from './cartoon-pages';
import { AuthProvider, useAuth } from './auth';
import { SelectionProvider } from './selection';

/**
 * Near Insanity — standalone concept preview for Bob Johnson's digital
 * cartoon storefront (prospective client mockup).
 *
 * Multi-page demo rooted at /cartoon-preview (the finished storefront would
 * live entirely on nearinsanity.com):
 *   /cartoon-preview            — homepage
 *   /gallery    — shared cartoon gallery
 *   /packs/10   — 10-cartoon pack
 *   /packs/20   — 20-cartoon pack
 *   /packs/30   — 30-cartoon pack
 *   /packs/50   — 50-cartoon pack
 *   /membership — membership offer
 *   /contact    — contact details
 *
 * Deliberately self-contained: the demo renders outside the ISHA Systems
 * chrome (no header/footer/nav/theme) with its own layout, typography, colors,
 * and fonts. All CSS lives in the scoped <style> tag below and every selector
 * is prefixed with `.ni-root`; the Google Fonts <link> is injected on mount
 * and removed on unmount — so other pages are never affected.
 *
 * Frontend-only demo: no checkout, Stripe, accounts, uploads, signup,
 * referral tracking, or downloadable image generation. Noindex is applied via
 * seo.ts (applyNearInsanityPreviewSeo).
 */

/** Working brand name for the prototype. */
const BRAND = 'Near Insanity';

/** Custom logo: winged toaster + stacked comic wordmark. */
function NiLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 130"
      className={className}
      role="img"
      aria-label="Near Insanity"
    >
      {/* Winged toaster, three-quarter view (mirrors the route favicon) */}
      <g transform="translate(2 26)">
        <path
          d="M12 34 C 3 30, 0 20, 6 10 C 10 14, 12 23, 14 30 Z"
          fill="#F6EFDF"
          stroke="#26201A"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M54 30 C 60 27, 63 20, 60 13 C 57 17, 55 23, 54 27 Z"
          fill="#F6EFDF"
          stroke="#26201A"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* burnt-orange toast popping from the slot */}
        <rect
          x="27"
          y="6"
          width="15"
          height="16"
          rx="3"
          transform="rotate(5 34.5 14)"
          fill="#E4572E"
          stroke="#26201A"
          strokeWidth="3.5"
        />
        {/* top face */}
        <path
          d="M14 32 L 26 22 H 58 L 48 32 Z"
          fill="#F6EFDF"
          stroke="#26201A"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* toast slot on the top face */}
        <path d="M23 29 L 53 23" stroke="#26201A" strokeWidth="3.5" strokeLinecap="round" />
        {/* front face */}
        <path
          d="M14 32 H 48 V 56 Q 48 62 42 62 H 20 Q 14 62 14 56 Z"
          fill="#F6EFDF"
          stroke="#26201A"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* right face */}
        <path
          d="M48 32 L 58 22 V 52 L 48 62 Z"
          fill="#F6EFDF"
          stroke="#26201A"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* side lever + knob */}
        <path d="M55 30 V 46" stroke="#26201A" strokeWidth="3" strokeLinecap="round" />
        <circle cx="55" cy="38" r="2.6" fill="#26201A" />
        {/* feet */}
        <path d="M20 62 v 3 M42 62 v 3" stroke="#26201A" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* stacked comic wordmark: NEAR tilted, INSANITY level, left-aligned */}
      <text
        x="86"
        y="56"
        transform="rotate(-4 130 56)"
        textAnchor="start"
        className="ni-logo__near"
      >
        NEAR
      </text>
      <text x="86" y="100" textAnchor="start" className="ni-logo__insanity">
        INSANITY
      </text>
    </svg>
  );
}

/** Smooth-scroll to a section id, respecting reduced motion. */
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

/** Friendly display name derived from the account email. */
function displayName(email: string): string {
  const local = email.split('@')[0] || email;
  return local
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Shared sticky header: logo home link + page-flow nav + live-preview CTA. */
function Header({ route }: { route: string }) {
  const { account, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the account menu on outside click or Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);
  // Section links live on the homepage; from any other page, navigate home
  // first (with a ?scroll= target) and then glide to the section.
  const goToSection = (id: string) => {
    if (route === 'home') {
      scrollToSection(id);
    } else {
      window.location.assign(`/?scroll=${id}`);
    }
  };

  return (
    <header className="ni-header">
      <div className="ni-header__inner">
        <a className="ni-wordmark" href="/" aria-label={`${BRAND} — homepage`}>
          <NiLogo className="ni-logo" />
        </a>
        <nav className="ni-nav" aria-label="Page">
          <button type="button" onClick={() => goToSection('how-it-works')}>
            How It Works
          </button>
          <button type="button" onClick={() => goToSection('ni-offers')}>
            Packs
          </button>
          <a
            href="/pricing"
            aria-current={route === 'pricing' ? 'page' : undefined}
          >
            Pricing
          </a>
          <a
            href="/gallery"
            aria-current={route === 'gallery' ? 'page' : undefined}
          >
            Gallery
          </a>
          <a
            href="/contact"
            aria-current={route === 'contact' ? 'page' : undefined}
          >
            Contact
          </a>
          <button
            type="button"
            className="ni-nav-cta"
            onClick={() => goToSection('ni-personalize')}
          >
            Engraving Sample
          </button>
          {account ? (
            <>
              <span className="ni-credits-chip" title={account.email}>
                {account.credits} credit{account.credits === 1 ? '' : 's'}
              </span>
              <div className="ni-user-menu" ref={menuRef}>
                <button
                  type="button"
                  className="ni-user-menu__button"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((open) => !open)}
                >
                  {displayName(account.email)}
                  <span aria-hidden="true">▾</span>
                </button>
                {menuOpen && (
                  <div className="ni-user-menu__panel" role="menu">
                    <span className="ni-user-menu__email">{account.email}</span>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        void logout();
                      }}
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <a
              href="/signin"
              aria-current={route === 'signin' ? 'page' : undefined}
            >
              Sign in
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="ni-footer">
      <div className="ni-footer__inner">
        <span className="ni-footer__brand">
          Near <em>Insanity</em>
        </span>
        <div className="ni-footer__right">
          <span className="ni-footer__meta">
            © 2026 Bob Johnson · Near Insanity Digital Cartoons
          </span>
          <span className="ni-footer__credit">
            Developed &amp; maintained by{' '}
            <a
              href="https://ishasystems.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              ISHA Systems
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

/** Shows a confirmation after returning from Stripe Checkout. */
function StripeReturnBanner() {
  const { refresh } = useAuth();
  const [visible, setVisible] = useState(
    () => new URLSearchParams(window.location.search).get('status') === 'success',
  );

  useEffect(() => {
    if (!visible) return;
    // The webhook grants credits; refresh shortly after landing.
    const t = window.setTimeout(() => void refresh(), 1500);
    return () => window.clearTimeout(t);
  }, [visible, refresh]);

  if (!visible) return null;
  return (
    <div className="ni-paid-banner">
      Payment received — credits added to your account.
      <button
        type="button"
        onClick={() => {
          void refresh();
          setVisible(false);
        }}
      >
        Got it
      </button>
    </div>
  );
}

/** Route dispatch for the demo pages. */
function renderPage(route: string) {
  if (route === 'gallery') return <GalleryPage />;
  if (route === 'checkout') return <CheckoutPage />;
  if (route === 'pricing') return <PricingPage />;
  if (route === 'signin') return <SigninPage />;
  if (route === 'contact') return <ContactPage />;
  if (
    route === 'membership' ||
    route.startsWith('packs/')
  ) {
    return <OfferPage route={route} />;
  }
  return <HomePage />;
}

export function CartoonPreview({ route }: { route: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  // Measure the sticky header (it wraps on small screens) and expose its
  // height so in-page anchor jumps clear it.
  useEffect(() => {
    const root = rootRef.current;
    const header = root?.querySelector<HTMLElement>('.ni-header');
    if (!root || !header) return;
    const update = () =>
      root.style.setProperty(
        '--ni-header-h',
        `${Math.ceil(header.getBoundingClientRect().height)}px`,
      );
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  // Scoped typography: load the preview fonts only while this route is shown.
  useEffect(() => {
    const id = 'ni-fonts';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Bangers&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;0,9..144,900;1,9..144,600;1,9..144,700&family=Public+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap';
      document.head.appendChild(link);
    }
    return () => {
      document.getElementById(id)?.remove();
    };
  }, []);

  // Match the paper tone on <body> so mobile overscroll doesn't flash white.
  useEffect(() => {
    const prevBackground = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#F6EFDF';
    return () => {
      document.body.style.backgroundColor = prevBackground;
    };
  }, []);

  // Support ?scroll=section targets (used by the header nav when arriving at
  // the homepage from another demo page) — glide to the section once the
  // layout and fonts have settled.
  useEffect(() => {
    const target = new URLSearchParams(window.location.search).get('scroll');
    if (!target) return;
    const t = window.setTimeout(() => scrollToSection(target), 150);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AuthProvider>
      <SelectionProvider>
        <div className="ni-root" ref={rootRef}>
          <style>{NI_CSS}</style>
          <Header route={route} />
          <StripeReturnBanner />
          <main>{renderPage(route)}</main>
          <SelectionBar />
          <Footer />
        </div>
      </SelectionProvider>
    </AuthProvider>
  );
}
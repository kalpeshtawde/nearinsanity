import { useEffect, useState } from 'react';
import { NI_CSS } from './cartoon-styles';
import { LEGACY_V2_CSS } from './v2/legacy-styles';
import { NI2_CSS } from './v2/styles';
import { Footer as SiteFooter, Header as SiteHeader } from './v2/chrome';
import {
  CheckoutPage,
  ContactPage,
  GalleryPage,
  HomePage,
  LibraryPage,
  OfferPage,
  PricingPage,
  SelectionBar,
  SigninPage,
} from './cartoon-pages';
import { useAuth } from './auth';

/**
 * Near Insanity — the storefront pages behind the marketing homepage.
 *
 * Every route is served on nearinsanity.com:
 *   /gallery    — shared cartoon gallery
 *   /cartoon    — single cartoon, $20
 *   /packs/10   — 10-cartoon pack, $150
 *   /packs/50   — 50-cartoon pack, $500
 *   /membership — membership offer
 *   /pricing    — the price list
 *   /checkout   — spend credits on the selected cartoons
 *   /signin     — account + plan purchase
 *   /contact    — contact details
 *
 * Deliberately self-contained: these pages render inside the v2 header and
 * footer but carry their own scoped layout, typography, colors, and fonts. All
 * CSS lives in the scoped <style> tag below and every selector is prefixed with
 * `.ni-root`; the Google Fonts <link> is injected on mount and removed on
 * unmount — so other pages are never affected.
 */

/** Shows a confirmation after returning from Stripe Checkout. */
function StripeReturnBanner() {
  const { refresh } = useAuth();
  const [visible, setVisible] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    // A guest purchase carries the session id and gets its own claim screen.
    return params.get('status') === 'success' && !params.get('session_id');
  });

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
  if (route === 'account') return <LibraryPage />;
  if (route === 'pricing') return <PricingPage />;
  if (route === 'signin') return <SigninPage />;
  if (route === 'contact') return <ContactPage />;
  if (route === 'cartoon' || route === 'membership' || route.startsWith('packs/')) {
    return <OfferPage route={route} />;
  }
  return <HomePage />;
}

export function CartoonPreview({ route }: { route: string }) {
  // Scoped typography: load the v2 fonts while a secondary page is shown.
  useEffect(() => {
    const id = 'ni-fonts';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=Caveat:wght@500..700&family=Manrope:wght@400..800&display=swap';
      document.head.appendChild(link);
    }
    return () => {
      document.getElementById(id)?.remove();
    };
  }, []);

  // Match the v2 paper tone on <body> so mobile overscroll doesn't flash.
  useEffect(() => {
    const prevBackground = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#F1F3FF';
    return () => {
      document.body.style.backgroundColor = prevBackground;
    };
  }, []);

  // The floating selection bar belongs to the shopping pages; on the account
  // page it competes with "download all" and offers to check out nothing.
  const showsSelection =
    route === 'gallery' ||
    route === 'checkout' ||
    route === 'pricing' ||
    route === 'cartoon' ||
    route === 'membership' ||
    route.startsWith('packs/');

  return (
    <div className="ni2-root ni2-site">
      <style>{NI2_CSS}</style>
      <SiteHeader />
      <div className="ni-root ni2-legacy">
        <style>{NI_CSS}</style>
        <style>{LEGACY_V2_CSS}</style>
        <StripeReturnBanner />
        <main>{renderPage(route)}</main>
        {showsSelection && <SelectionBar atCheckout={route === 'checkout'} />}
      </div>
      <SiteFooter />
    </div>
  );
}

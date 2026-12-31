import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  fetchGalleryCartoons,
  fetchHeroCartoon,
  fetchHomepageCartoons,
  useCatalogCount,
} from './gallery-api';
import { useAuth } from './auth';
import { useSelection } from './selection';
import {
  downloadFile,
  fetchLibrary,
  libraryDownloadAllUrl,
  libraryDownloadUrl,
  type LibraryItem,
} from './library-api';
import {
  ART_BASE,
  CARTOONS,
  COLLAGE_ASSETS,
  MEMBERSHIP_PRICE,
  OFFERS,
  PACK_PRICING,
  PACKS,
  PER_CARTOON_PRICE,
  THANKSGIVING_CARTOON,
  advanceResolution,
  isMissing,
  srcFor,
  type Cartoon,
  type Offer,
  type Resolution,
} from './cartoon-data';

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

function SectionHeading({
  kicker,
  title,
  blurb,
}: {
  kicker: string;
  title: string;
  blurb?: string;
}) {
  return (
    <div className="ni-section-head">
      <span className="ni-kicker">{kicker}</span>
      <h2 className="ni-section-head__title">{title}</h2>
      {blurb && <p className="ni-section-head__blurb">{blurb}</p>}
    </div>
  );
}

/** Rendered when Bob's artwork file has not been dropped in yet. */
function ArtworkPlaceholder({ cartoon }: { cartoon: Cartoon }) {
  return (
    <span className="ni-placeholder">
      <svg
        className="ni-placeholder__scribble"
        viewBox="0 0 80 60"
        width="80"
        height="60"
        aria-hidden="true"
      >
        <path
          d="M10 44 C 22 18, 34 18, 40 32 S 58 46, 68 26"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="18" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path
          d="M64 44 q -3 -6 3 -8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="ni-placeholder__title">{cartoon.title}</span>
      <span className="ni-placeholder__hint">
        Artwork pending — save the file at <code>{`${cartoon.base}.jpg`}</code>
      </span>
    </span>
  );
}

function CartoonCard({
  cartoon,
  resolved,
  onError,
  onOpen,
  className = '',
  showTag = true,
  selected = false,
  onToggle,
  onBuy,
  buyLabel,
  buying = false,
  owned = false,
  onDownload,
  downloading = false,
}: {
  cartoon: Cartoon;
  resolved: Record<string, Resolution>;
  onError: () => void;
  onOpen: () => void;
  className?: string;
  showTag?: boolean;
  selected?: boolean;
  onToggle?: () => void;
  onBuy?: () => void;
  buyLabel?: string;
  buying?: boolean;
  owned?: boolean;
  onDownload?: () => void;
  downloading?: boolean;
}) {
  return (
    <div className={`ni-card-wrap${onBuy || onDownload ? ' ni-card-wrap--buy' : ''}`}>
      {owned && <span className="ni-owned-tag">Purchased</span>}
      <button type="button" className={`ni-card ${className}`} onClick={onOpen}>
        <span className="ni-card__frame">
          {isMissing(cartoon, resolved) ? (
            <ArtworkPlaceholder cartoon={cartoon} />
          ) : (
            <img
              src={srcFor(cartoon, resolved)}
              alt={cartoon.alt}
              loading="lazy"
              onError={onError}
            />
          )}
        </span>
        <span className="ni-card__caption">
          <span className="ni-card__title">{cartoon.title}</span>
          {showTag && <span className="ni-card__tag">{cartoon.tag}</span>}
        </span>
      </button>
      {onToggle && (
        <label
          className="ni-select-check"
          title={selected ? 'Remove from selection' : 'Add to selection'}
        >
          <input
            type="checkbox"
            checked={selected}
            onChange={onToggle}
            aria-label={`${selected ? 'Remove' : 'Add'} ${cartoon.title} ${selected ? 'from' : 'to'} selection`}
          />
          <span className="ni-select-check__mark" aria-hidden="true" />
        </label>
      )}
      {onBuy && (
        <button
          type="button"
          className="ni-card__buy-btn"
          onClick={onBuy}
          disabled={buying}
          aria-label={`Buy ${cartoon.title}`}
        >
          {buying ? 'Opening checkout…' : buyLabel ?? `Buy this cartoon — $${PER_CARTOON_PRICE}`}
        </button>
      )}
      {onDownload && (
        <button
          type="button"
          className="ni-card__buy-btn ni-card__buy-btn--owned"
          onClick={onDownload}
          disabled={downloading}
          aria-label={`Download ${cartoon.title}`}
        >
          {downloading ? 'Preparing…' : 'Download'}
        </button>
      )}
    </div>
  );
}

/** Keep Tab inside a modal dialog. */
function trapFocus(e: KeyboardEvent, container: HTMLElement | null) {
  if (!container) return;
  const focusables = Array.from(
    container.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => !el.hasAttribute('disabled'));
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* ------------------------------------------------------------------ */
/* Gallery page + lightbox                                             */
/* ------------------------------------------------------------------ */

function Lightbox({
  cartoons,
  index,
  resolved,
  onError,
  onClose,
  onPrev,
  onNext,
}: {
  cartoons: Cartoon[];
  index: number;
  resolved: Record<string, Resolution>;
  onError: () => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const cartoon = cartoons[index];

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onPrev();
      } else if (e.key === 'ArrowRight') {
        onNext();
      } else if (e.key === 'Tab') {
        trapFocus(e, dialogRef.current);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, onClose, onPrev, onNext]);

  return (
    <div className="ni-overlay" onClick={onClose}>
      <div
        className="ni-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={`Cartoon preview: ${cartoon.title}`}
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="ni-iconbtn ni-iconbtn--close"
          onClick={onClose}
          aria-label="Close cartoon preview"
        >
          ✕
        </button>
        <button
          type="button"
          className="ni-navbtn ni-navbtn--prev"
          onClick={onPrev}
          aria-label="Previous cartoon"
        >
          ←
        </button>
        <figure className="ni-lightbox__figure">
          {isMissing(cartoon, resolved) ? (
            <ArtworkPlaceholder cartoon={cartoon} />
          ) : (
            <img src={srcFor(cartoon, resolved)} alt={cartoon.alt} onError={onError} />
          )}
          <figcaption className="ni-lightbox__caption">
            <span className="ni-lightbox__title">{cartoon.title}</span>
            <span className="ni-lightbox__tag">{cartoon.tag}</span>
            <span className="ni-lightbox__credit">Bob Johnson · digital cartoon</span>
          </figcaption>
        </figure>
        <button
          type="button"
          className="ni-navbtn ni-navbtn--next"
          onClick={onNext}
          aria-label="Next cartoon"
        >
          →
        </button>
      </div>
    </div>
  );
}

export function GalleryPage() {
  const [resolved, setResolved] = useState<Record<string, Resolution>>({});
  const [cartoons, setCartoons] = useState<Cartoon[]>(CARTOONS);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const { isSelected, toggle, remove } = useSelection();
  const { account, token, stripeEnabled, startGuestCheckout } = useAuth();
  const [buyingId, setBuyingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [buyError, setBuyError] = useState<string | null>(null);

  // Load published images from the backend; keep the bundled list as a
  // fallback when the API is unreachable. Re-runs after sign-in so the
  // `owned` flags arrive with the token.
  useEffect(() => {
    let alive = true;
    fetchGalleryCartoons(token)
      .then((items) => {
        if (!alive || items.length === 0) return;
        setCartoons(items);
        // A bought cartoon cannot be bought again, so drop it from the
        // selection the checkout would otherwise try to charge for.
        items
          .filter((item) => item.owned)
          .forEach((item) => remove(item.id));
      })
      .catch(() => {
        /* API unavailable — static fallback stays in place */
      });
    return () => {
      alive = false;
    };
  }, [token, remove]);

  const handleImgError = (cartoon: Cartoon) => {
    setResolved((prev) => advanceResolution(prev, cartoon.id));
  };

  /**
   * One click to own a panel: a signed-in buyer with credits goes straight to
   * checkout, everyone else pays for a single cartoon without registering
   * first. The selection lives in localStorage, so the panel is still picked
   * when they come back from Stripe.
   */
  const buyCartoon = async (cartoon: Cartoon) => {
    setBuyError(null);
    if (!isSelected(cartoon.id)) toggle(cartoon);
    if (account) {
      window.location.assign('/checkout');
      return;
    }
    if (!stripeEnabled) {
      window.location.assign('/signin?plan=1');
      return;
    }
    setBuyingId(cartoon.id);
    try {
      await startGuestCheckout(1);
    } catch (err) {
      setBuyError(
        err instanceof Error ? err.message : 'Checkout is unavailable right now.',
      );
      setBuyingId(null);
    }
  };

  const buyLabel = () =>
    account && account.credits > 0
      ? 'Use 1 credit'
      : `Buy this cartoon — $${PER_CARTOON_PRICE}`;

  /** Already bought: hand over the file instead of selling it again. */
  const downloadCartoon = async (cartoon: Cartoon) => {
    setBuyError(null);
    setDownloadingId(cartoon.id);
    try {
      await downloadFile(
        libraryDownloadUrl(cartoon.id),
        token,
        `${cartoon.title}.jpg`,
      );
    } catch (err) {
      setBuyError(err instanceof Error ? err.message : 'Download failed.');
    } finally {
      setDownloadingId(null);
    }
  };

  const openLightbox = (index: number) => {
    lastFocused.current = document.activeElement as HTMLElement | null;
    setLightboxIndex(index);
  };
  const closeLightbox = () => {
    setLightboxIndex(null);
    lastFocused.current?.focus();
  };
  const nextCartoon = () =>
    setLightboxIndex((i) => (i === null ? i : (i + 1) % cartoons.length));
  const prevCartoon = () =>
    setLightboxIndex((i) =>
      i === null ? i : (i - 1 + cartoons.length) % cartoons.length,
    );

  // Lock background scroll while the lightbox is open.
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex]);

  return (
    <>
      <section className="ni-section ni-section--band ni-page-head">
        <SectionHeading
          kicker="The cartoons"
          title="The Gallery."
          blurb="The shared catalog — full frames, captions intact. Tap any cartoon for a closer look."
        />
        <div className="ni-gallery">
          {cartoons.map((cartoon, i) => (
            <CartoonCard
              key={cartoon.id}
              cartoon={cartoon}
              resolved={resolved}
              onError={() => handleImgError(cartoon)}
              onOpen={() => openLightbox(i)}
              selected={isSelected(cartoon.id)}
              onToggle={cartoon.owned ? undefined : () => toggle(cartoon)}
              onBuy={
                cartoon.owned ? undefined : () => void buyCartoon(cartoon)
              }
              buyLabel={buyLabel()}
              buying={buyingId === cartoon.id}
              owned={cartoon.owned}
              onDownload={
                cartoon.owned ? () => void downloadCartoon(cartoon) : undefined
              }
              downloading={downloadingId === cartoon.id}
            />
          ))}
        </div>
        {buyError && (
          <p className="ni-auth-error" role="alert">
            {buyError}
          </p>
        )}
        <p className="ni-gallery-note">
          The live catalog — cartoons added in the admin panel appear here
          automatically. Buy a single cartoon from its card, or tick several and
          check out together.
        </p>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          cartoons={cartoons}
          index={lightboxIndex}
          resolved={resolved}
          onError={() => handleImgError(cartoons[lightboxIndex])}
          onClose={closeLightbox}
          onPrev={prevCartoon}
          onNext={nextCartoon}
        />
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Selection bar + checkout                                            */
/* ------------------------------------------------------------------ */

/** Floating bar shown once the user has picked cartoons. */
export function SelectionBar({ atCheckout = false }: { atCheckout?: boolean }) {
  const { selected, clear, max } = useSelection();
  const count = selected.length;
  if (count === 0) return null;

  return (
    <div className="ni-select-bar">
      <span className="ni-select-bar__count">
        {count} selected{count >= max ? ` (max ${max})` : ''}
      </span>
      <button type="button" className="ni-select-bar__clear" onClick={clear}>
        Clear
      </button>
      {atCheckout ? (
        <button
          type="button"
          className="ni-select-bar__cta"
          onClick={() => scrollToSection('checkout-summary')}
        >
          Review order <span aria-hidden="true">↓</span>
        </button>
      ) : (
        <a className="ni-select-bar__cta" href="/checkout">
          Checkout <span aria-hidden="true">→</span>
        </a>
      )}
    </div>
  );
}

/** Ids come from the gallery API as UUIDs; the offline fallback list uses slugs. */
function isCatalogId(id: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    id,
  );
}

/**
 * Landing screen for a guest who has just paid.
 *
 * The session id in the URL is the receipt: it is exchanged for an account and
 * a token exactly once. On success the buyer is sent straight to their account,
 * which is where the downloads live and where the "set a password" prompt
 * waits — so there is no intermediate screen to skip past.
 */
function GuestClaim({ sessionId }: { sessionId: string }) {
  const { account, claimPurchase } = useAuth();
  const [state, setState] = useState<
    'claiming' | 'existing' | 'already' | 'pending' | 'error'
  >('claiming');
  const [email, setEmail] = useState(account?.email ?? '');
  const [detail, setDetail] = useState('');
  const attempted = useRef(false);

  useEffect(() => {
    // Already signed in — a reload of this URL, or a second tab.
    if (account) {
      window.location.replace('/account');
      return;
    }
    // React 18 StrictMode runs effects twice in development; the session may
    // only be claimed once.
    if (attempted.current) return;
    attempted.current = true;

    claimPurchase(sessionId)
      .then((res) => {
        if (res.status === 'claimed') {
          window.location.replace('/account');
          return;
        }
        if (res.status === 'existing_account') {
          setState('existing');
          setEmail(res.email);
        } else if (res.status === 'already_claimed') {
          setState('already');
          setEmail(res.email);
          setDetail(res.detail ?? '');
        } else {
          setState('pending');
        }
      })
      .catch((err) => {
        setState('error');
        setDetail(
          err instanceof Error ? err.message : 'Could not confirm that purchase.',
        );
      });
  }, [account, claimPurchase, sessionId]);

  if (state === 'claiming') {
    return (
      <section className="ni-section ni-section--band ni-page-head">
        <SectionHeading
          kicker="Checkout"
          title="Setting up your account…"
          blurb="One moment — your cartoons are on the way."
        />
      </section>
    );
  }

  if (state === 'pending') {
    return (
      <section className="ni-section ni-section--band ni-page-head">
        <SectionHeading
          kicker="Checkout"
          title="Your payment is still clearing."
          blurb="Some payment methods take a minute to settle. Your credits land automatically as soon as Stripe confirms — open this page again shortly."
        />
        <div className="ni-auth-actions">
          <a className="ni-btn ni-btn--primary" href="/checkout">
            Check again <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    );
  }

  if (state === 'error') {
    return (
      <section className="ni-section ni-section--band ni-page-head">
        <SectionHeading
          kicker="Checkout"
          title="We could not confirm that purchase."
          blurb={detail || 'The payment went through, but this browser could not reach us.'}
        />
        <div className="ni-auth-actions">
          <a className="ni-btn ni-btn--primary" href={`mailto:${CONTACT.email}`}>
            Email Bob <span aria-hidden="true">→</span>
          </a>
          <a className="ni-btn ni-btn--outline" href="/contact">
            Contact details
          </a>
        </div>
      </section>
    );
  }

  if (state === 'already') {
    return (
      <section className="ni-section ni-section--band ni-page-head">
        <SectionHeading
          kicker="Checkout"
          title="This purchase is already set up."
          blurb={`The pack for ${email || 'your email'} was activated in another browser. Sign in to get back to it.`}
        />
        <div className="ni-auth-actions">
          <a className="ni-btn ni-btn--primary" href="/signin">
            Sign in <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="ni-section ni-section--band ni-page-head">
      <SectionHeading
        kicker="Payment received"
        title="Credits added to your account."
        blurb={`${email} already had an account, so the credits went there. Sign in with your usual password.`}
      />
      <div className="ni-auth-actions">
        <a className="ni-btn ni-btn--primary" href="/signin">
          Sign in <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

/** Checkout: review the selection, spend credits, see the matched pack. */
export function CheckoutPage() {
  const { selected, remove, clear } = useSelection();
  const { account, checkout } = useAuth();
  const [url, setUrl] = useState('');
  const [urlError, setUrlError] = useState(false);
  const urlRef = useRef<HTMLInputElement>(null);
  const [resolved, setResolved] = useState<Record<string, Resolution>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    orderId: string;
    credits: number;
    count: number;
    engraving: boolean;
    url: string;
  } | null>(null);
  const count = selected.length;

  // Coming back from a guest Stripe checkout: the session id in the URL is the
  // receipt, so hand the buyer their account before showing the empty cart.
  const params = new URLSearchParams(window.location.search);
  const claimSession =
    params.get('status') === 'success' ? params.get('session_id') : null;

  const handleImgError = (cartoon: Cartoon) => {
    setResolved((prev) => advanceResolution(prev, cartoon.id));
  };

  if (claimSession) {
    return <GuestClaim sessionId={claimSession} />;
  }

  if (result) {
    return (
      <section className="ni-section ni-section--band ni-page-head">
        <SectionHeading
          kicker="Checkout"
          title="Order complete."
          blurb={`${result.count} cartoon${result.count === 1 ? '' : 's'} checked out${
            result.engraving ? ` with your URL (${result.url}) engraved` : ''
          }. ${result.credits} credit${result.credits === 1 ? '' : 's'} remaining.`}
        />
        <p className="ni-checkout-order">
          Order reference <code>{result.orderId}</code>
        </p>
        <div className="ni-auth-actions">
          <a className="ni-btn ni-btn--primary" href="/gallery">
            Back to the gallery <span aria-hidden="true">→</span>
          </a>
          <a className="ni-btn" href="/pricing">
            Buy more credits
          </a>
        </div>
      </section>
    );
  }

  if (count === 0) {
    return (
      <section className="ni-section ni-section--band ni-page-head">
        <SectionHeading
          kicker="Checkout"
          title="Your selection is empty."
          blurb="Pick the cartoons you want from the gallery first. One cartoon is one credit."
        />
        <div className="ni-auth-actions">
          <a className="ni-btn ni-btn--primary" href="/gallery">
            Browse the gallery <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    );
  }

  // One credit buys one cartoon, and the engraving is included in that price,
  // so the order cost is simply the number of cartoons selected. A live
  // membership includes the catalog and costs nothing.
  const membershipActive = Boolean(account?.membership?.active);
  const total = membershipActive ? 0 : count;
  const credits = account?.credits ?? 0;
  const enough = account !== null && (membershipActive || credits >= total);
  const urlMissing = !url.trim();

  const complete = async () => {
    // The URL is what gets engraved, so ask for it on submit rather than
    // arriving with a dead button and an error nobody caused.
    if (urlMissing) {
      setUrlError(true);
      urlRef.current?.focus();
      return;
    }
    // A bundled fallback cartoon (slug id) is not a real catalog item, so the
    // order can never be filled — say so instead of letting the API 400.
    if (selected.some((c) => !isCatalogId(c.id))) {
      setError(
        'Some cartoons in your selection are not in the live catalog. Remove them and add them again from the gallery.',
      );
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const res = await checkout(
        selected.map((c) => c.id),
        true,
        url.trim(),
      );
      // Snapshot the order details before clearing the selection.
      setResult({
        ...res,
        count,
        engraving: true,
        url: url.trim(),
      });
      clear();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="ni-section ni-section--band ni-page-head">
      <SectionHeading
        kicker="Checkout"
        title="Review your selection."
        blurb={`${count} cartoon${count === 1 ? '' : 's'} selected — review and check out with your credits.`}
      />

      <div className="ni-checkout">
        <div className="ni-checkout__items">
          {selected.map((c) => (
            <div key={c.id} className="ni-checkout-item">
              <img
                src={srcFor(c, resolved)}
                alt={c.alt}
                loading="lazy"
                onError={() => handleImgError(c)}
              />
              <div className="ni-checkout-item__meta">
                <span className="ni-checkout-item__title">{c.title}</span>
                <span className="ni-checkout-item__tag">{c.tag}</span>
              </div>
              <button
                type="button"
                className="ni-iconbtn ni-checkout-item__remove"
                onClick={() => remove(c.id)}
                aria-label={`Remove ${c.title}`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <aside className="ni-checkout-summary" id="checkout-summary">
          <h3>
            {count} cartoon{count === 1 ? '' : 's'}
          </h3>
          <p className="ni-checkout-summary__sub">
            {membershipActive
              ? 'Included with your membership. Engraving is included too.'
              : 'One credit per cartoon. Engraving is included in the price.'}
          </p>

          {account ? (
            <div className="ni-credits-row">
              {membershipActive ? (
                <span>
                  <strong>Membership active</strong> — no credits needed
                </span>
              ) : (
                <>
                  <span>
                    Credits: <strong>{credits}</strong>
                  </span>
                  <span>
                    This order: <strong>{total}</strong> credit
                    {total === 1 ? '' : 's'}
                  </span>
                </>
              )}
            </div>
          ) : (
            <div className="ni-credits-row ni-credits-row--anon">
              <span>Sign in to check out with credits.</span>
            </div>
          )}

          <div className="ni-checkout-engrave">
            <h4>Your website URL</h4>
            <p>
              Printed on the plaque inside every cartoon. Included in the
              price — there is no extra charge.
            </p>
            <label className="ni-checkout-url">
              Website URL
              <input
                ref={urlRef}
                type="text"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (e.target.value.trim()) setUrlError(false);
                }}
                placeholder="yourbusiness.com"
                autoComplete="url"
                aria-invalid={urlError || undefined}
                required
              />
            </label>
            {urlError && (
              <p className="ni-auth-error" role="alert">
                Enter the website URL to engrave.
              </p>
            )}
          </div>

          <dl className="ni-checkout-summary__rows">
            <div>
              <dt>
                {count} cartoon{count === 1 ? '' : 's'}
              </dt>
              <dd>
                {membershipActive
                  ? 'Included'
                  : `${count} credit${count === 1 ? '' : 's'}`}
              </dd>
            </div>
            <div>
              <dt>Your website engraved</dt>
              <dd>Included</dd>
            </div>
            <div className="ni-checkout-summary__total">
              <dt>Total</dt>
              <dd>
                {membershipActive
                  ? '$0 — membership'
                  : `${total} credit${total === 1 ? '' : 's'}`}
              </dd>
            </div>
          </dl>

          {error && <p className="ni-auth-error">{error}</p>}

          {!account ? (
            <a
              className="ni-btn ni-btn--primary ni-checkout-summary__cta"
              href="/signin?next=/checkout"
            >
              Sign in to check out <span aria-hidden="true">→</span>
            </a>
          ) : enough ? (
            <button
              type="button"
              className="ni-btn ni-btn--primary ni-checkout-summary__cta"
              onClick={complete}
              disabled={busy}
            >
              {busy ? 'Checking out…' : 'Complete checkout'}
            </button>
          ) : (
            <>
              <p className="ni-auth-error">
                You need {(total - credits).toLocaleString()} more credit
                {total - credits === 1 ? '' : 's'} for this selection.
              </p>
              <a
                className="ni-btn ni-btn--primary ni-checkout-summary__cta"
                href="/pricing"
              >
                Buy credits <span aria-hidden="true">→</span>
              </a>
            </>
          )}
          <a className="ni-checkout-summary__link" href="/gallery">
            ← Continue shopping
          </a>
        </aside>
      </div>

      <div className="ni-auth-actions">
        <button
          type="button"
          className="ni-btn ni-checkout__clear"
          onClick={clear}
        >
          Clear all selections
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Simplified offer section: tier rail + clean card                    */
/* ------------------------------------------------------------------ */

/** Large 2×2 showcase of all four uploaded cartoon assets. */
function ArtShowcase({ limit = 4 }: { limit?: number }) {
  const [resolved, setResolved] = useState<Record<string, Resolution>>({});
  const [assets, setAssets] = useState<Cartoon[]>(COLLAGE_ASSETS);

  // Homepage showcase: admin-flagged cartoons first, latest filling the rest.
  // Falls back to the bundled artwork when the API is unavailable.
  useEffect(() => {
    let alive = true;
    fetchHomepageCartoons()
      .then((items) => {
        if (alive && items.length > 0) setAssets(items.slice(0, 4));
      })
      .catch(() => {
        /* API unavailable — static collage stays in place */
      });
    return () => {
      alive = false;
    };
  }, []);

  const handleImgError = (cartoon: Cartoon) => {
    setResolved((prev) => advanceResolution(prev, cartoon.id));
  };
  return (
    <div
      className={`ni-showcase${limit === 1 ? ' ni-showcase--single' : ''}`}
      aria-hidden="true"
    >
      {assets.slice(0, limit).map((cartoon, i) => (
        <a
          key={cartoon.id}
          className={`ni-showcard ni-showcard--${i + 1}`}
          href="/gallery"
          tabIndex={-1}
        >
          <span className="ni-showcard__frame">
            {isMissing(cartoon, resolved) ? (
              <ArtworkPlaceholder cartoon={cartoon} />
            ) : (
              <img
                src={srcFor(cartoon, resolved)}
                alt=""
                onError={() => handleImgError(cartoon)}
              />
            )}
            {i === 0 && <span className="ni-plaque-tag">yourbusiness.com</span>}
          </span>
        </a>
      ))}
    </div>
  );
}

function offerPrice(o: Offer) {
  return o.price ?? 0;
}

/** "cartoon" for the single, "10-cartoon pack" for packs. */
function planNoun(plan: number) {
  return plan === 1 ? 'cartoon' : `${plan}-cartoon pack`;
}

function creditsLabel(n: number) {
  return `${n.toLocaleString()} credit${n === 1 ? '' : 's'}`;
}

/** The one price line every surface shows: no add-ons, no second number. */
function priceLabel(o: Offer) {
  if (o.kind === 'membership') return `$${o.monthlyPrice}/mo`;
  return `$${offerPrice(o).toLocaleString()}`;
}

function priceUnit(o: Offer) {
  if (o.kind === 'membership') return 'per month';
  if (o.kind === 'single') return 'one cartoon';
  return `for ${o.size} cartoons`;
}

/** Plain-English license, repeated verbatim on every paid surface. */
const LICENSE_LINES = [
  'Post them on Facebook, Instagram, LinkedIn, your newsletter, or a flyer',
  'Forever — no royalties, no attribution, no per-post fees',
  'Full-resolution files, no watermarks, ready to download',
];

const MEMBERSHIP_LINES = [
  'Every panel in the catalog while you are subscribed',
  'Commercial licence for as long as the subscription runs',
  'Cancel any time — access lasts to the end of the paid month',
];

const GUARANTEE =
  'If your next post does not get more comments than your usual stock photo, email Bob and he will refund you. Keep the cartoons.';

/**
 * Buy button for a one-time offer.
 *
 * An anonymous shopper goes straight to Stripe — no account first, which is the
 * whole point of the guest checkout. A signed-in shopper is sent to the plan
 * screen so the credits land on the account they already have.
 */
function BuyCta({
  plan,
  price,
  className = 'ni-btn ni-btn--primary',
  label = 'Get it',
}: {
  plan: number;
  price: number;
  className?: string;
  label?: string;
}) {
  const { account, stripeEnabled, startGuestCheckout } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const amount = `$${price.toLocaleString()}`;

  if (account || !stripeEnabled) {
    return (
      <a className={className} href={`/signin?plan=${plan}`}>
        {label} — {amount} <span aria-hidden="true">→</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        className={className}
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setError(null);
          try {
            await startGuestCheckout(plan);
          } catch (err) {
            setError(
              err instanceof Error
                ? err.message
                : 'Checkout is unavailable right now.',
            );
            setBusy(false);
          }
        }}
      >
        {busy ? 'Opening checkout…' : `${label} — ${amount}`}
      </button>
      {error && (
        <p className="ni-auth-error" role="alert">
          {error}
        </p>
      )}
      <a className="ni-price-sub" href={`/signin?plan=${plan}`}>
        No account needed — or create one and pay in the same step.
      </a>
    </>
  );
}

/** The single clean offer card (zero nested boxes). */
function OfferCard({ offer }: { offer: Offer }) {
  if (offer.kind === 'membership') {
    return (
      <div className="ni-offer-card">
        <div className="ni-offer-card__top">
          <span className="ni-kicker">Membership</span>
          <h2 className="ni-offer-card__title">{offer.offerName}</h2>
          <p className="ni-offer-card__desc">{offer.blurb}</p>
        </div>
        <div className="ni-offer-card__bottom">
          <div className="ni-offer-card__pricing">
            <p className="ni-price-display">
              ${offer.monthlyPrice}<span>/month</span>
            </p>
            <p className="ni-price-sub">Billed monthly. Cancel any time.</p>
            <a
              className="ni-btn ni-btn--primary ni-offer-card__cta"
              href="/signin?plan=membership"
            >
              Become a member — ${offer.monthlyPrice}/mo{' '}
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <ul className="ni-license">
            {MEMBERSHIP_LINES.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  const size = offer.size;
  const pricing = size != null ? PACK_PRICING[size] : null;

  return (
    <div className="ni-offer-card">
      <div className="ni-offer-card__top">
        <span className="ni-kicker">
          {offer.kind === 'single' ? 'One cartoon' : `${size}-cartoon pack`}
        </span>
        <h2 className="ni-offer-card__title">{offer.offerName}</h2>
        <p className="ni-offer-card__desc">{offer.blurb}</p>
        <ArtShowcase limit={offer.kind === 'single' ? 1 : 4} />
      </div>

      <div className="ni-offer-card__bottom">
        <div className="ni-offer-card__pricing">
          <p className="ni-price-display">${offerPrice(offer).toLocaleString()}</p>
          <p className="ni-price-sub">
            {offer.kind === 'single'
              ? 'One cartoon, your website engraved on it, commercial license included.'
              : pricing
                ? `$${pricing.perCartoon.toFixed(2)} a cartoon — you save $${pricing.saving.toLocaleString()} against the single price.`
                : ''}
          </p>

          <BuyCta
            plan={size ?? 1}
            price={offerPrice(offer)}
            className="ni-btn ni-btn--primary ni-offer-card__cta"
          />

          <p className="ni-offer__guarantee">{GUARANTEE}</p>
        </div>

        <ul className="ni-license">
          <li>Your website engraved on the artwork</li>
          {LICENSE_LINES.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Offer section: the card, and nothing competing with it. */
export function OfferSection({
  activeKey,
  id,
}: {
  activeKey: string;
  id?: string;
}) {
  const offer = OFFERS.find((o) => o.key === activeKey) ?? OFFERS[0];
  return (
    <section className="ni-section ni-section--packs" id={id}>
      {/* Anchor used by the hero link and the sales-letter CTA. Sits at the
          card top so the sticky header does not hide the pack heading. */}
      <span id="starter-pack" className="ni-anchor" aria-hidden="true" />
      <div className="ni-offer-layout">
        <OfferCard offer={offer} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Offer pages (single cartoon, packs, membership)                     */
/* ------------------------------------------------------------------ */

function OfferPageHead({
  kicker,
  title,
  offer,
}: {
  kicker: string;
  title: string;
  offer: Offer;
}) {
  return (
    <section className="ni-section ni-section--band ni-page-head">
      <div className="ni-page-head__inner">
        <div className="ni-page-head__pills">
          <span className="ni-kicker">{kicker}</span>
        </div>
        <h1 className="ni-offer__title">{title}</h1>
        <p className="ni-offer__lede">
          {offer.kind === 'membership'
            ? `${priceLabel(offer)} — billed monthly, cancel any time.`
            : `${priceLabel(offer)} ${priceUnit(offer)} — your website engraved on the artwork, commercial license included.`}
        </p>
        <a className="ni-offer__gallery-link" href="/gallery">
          Browse the shared gallery →
        </a>
      </div>
    </section>
  );
}

export function PackOfferPage({ size }: { size: number }) {
  const offer =
    OFFERS.find((o) => o.kind === 'pack' && o.size === size) ??
    OFFERS.find((o) => o.kind === 'pack') ??
    OFFERS[0];
  return (
    <>
      <OfferPageHead
        kicker="Cartoon pack"
        title={`${size}-Cartoon Pack`}
        offer={offer}
      />
      <OfferSection activeKey={offer.key} />
    </>
  );
}

export function SingleCartoonPage() {
  const offer = OFFERS.find((o) => o.kind === 'single') ?? OFFERS[0];
  return (
    <>
      <OfferPageHead kicker="Single cartoon" title="One Cartoon" offer={offer} />
      <OfferSection activeKey={offer.key} />
    </>
  );
}

export function OfferPage({ route }: { route: string }) {
  const offer = OFFERS.find((o) => o.key === route) ?? OFFERS[0];

  if (offer.kind === 'pack' && offer.size != null) {
    return <PackOfferPage size={offer.size} />;
  }

  if (offer.kind === 'single') {
    return <SingleCartoonPage />;
  }

  return (
    <>
      <OfferPageHead kicker="Membership" title="Membership" offer={offer} />
      <OfferSection activeKey="membership" />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Pricing page                                                        */
/* ------------------------------------------------------------------ */

export function PricingPage() {
  const paid = OFFERS.filter((o) => o.kind !== 'membership');
  const membership = OFFERS.find((o) => o.kind === 'membership');
  return (
    <section className="ni-section ni-section--band ni-page-head">
      <SectionHeading
        kicker="Pricing"
        title="One price. Nothing added at checkout."
        blurb={`Every cartoon is $${PER_CARTOON_PRICE} and that price includes your website engraved on the artwork and the commercial license. Packs cost less per cartoon.`}
      />
      <div className="ni-pricing">
        {paid.map((o) => {
          const pricing = o.size != null ? PACK_PRICING[o.size] : null;
          return (
            <article key={o.key} className="ni-pricing-card">
              <h3 className="ni-pricing-card__name">{o.offerName}</h3>
              <p className="ni-pricing-card__blurb">{o.blurb}</p>

              <p className="ni-pricing-card__price">
                ${offerPrice(o).toLocaleString()}
                <span>
                  {o.kind === 'single' ? ' for one cartoon' : ` for ${o.size} cartoons`}
                </span>
              </p>
              {pricing ? (
                <p className="ni-pricing-card__addon">
                  ${pricing.perCartoon.toFixed(2)} a cartoon
                  <br />
                  <strong>
                    Save ${pricing.saving.toLocaleString()} against the single price
                  </strong>
                </p>
              ) : (
                <p className="ni-pricing-card__addon">
                  One cartoon, your website engraved
                  <br />
                  <strong>Commercial license included</strong>
                </p>
              )}

              <BuyCta
                plan={o.size ?? 1}
                price={offerPrice(o)}
                className="ni-btn ni-btn--primary ni-pricing-card__cta"
              />
            </article>
          );
        })}
        {membership && (
          <article className="ni-pricing-card ni-pricing-card--membership">
            <h3 className="ni-pricing-card__name">{membership.offerName}</h3>
            <p className="ni-pricing-card__blurb">{membership.blurb}</p>
            <p className="ni-pricing-card__price">
              ${membership.monthlyPrice}
              <span> / month</span>
            </p>
            <p className="ni-pricing-card__addon">
              Billed monthly
              <br />
              <strong>Cancel any time</strong>
            </p>
            <a
              className="ni-btn ni-btn--primary ni-pricing-card__cta"
              href="/signin?plan=membership"
            >
              Become a member <span aria-hidden="true">→</span>
            </a>
          </article>
        )}
      </div>
      <p className="ni-gallery-note">
        Prices in USD. Every cartoon comes with your website address engraved on
        the plaque and a commercial license — there is nothing to add at checkout.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact page                                                        */
/* ------------------------------------------------------------------ */

const CONTACT = {
  name: 'Bob Johnson',
  phone: '760-576-9018',
  phoneHref: 'tel:+17605769018',
  email: 'beachside11@cox.net',
};

export function ContactPage() {
  return (
    <section className="ni-section ni-section--band ni-page-head">
      <SectionHeading
        kicker="Contact"
        title="Say hello to Bob."
        blurb="Questions about a cartoon, a pack, or putting your website on the artwork? Call or email — you'll reach Bob directly."
      />
      <article className="ni-contact-card">
        <h3 className="ni-contact-card__name">{CONTACT.name}</h3>
        <p className="ni-contact-card__role">Near Insanity Digital Cartoons</p>
        <ul className="ni-contact-list">
          <li>
            <span className="ni-contact-list__label">Phone</span>
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          </li>
          <li>
            <span className="ni-contact-list__label">Email</span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </li>
        </ul>
        <div className="ni-contact-actions">
          <a className="ni-btn ni-btn--primary" href={`mailto:${CONTACT.email}`}>
            Email Bob <span aria-hidden="true">→</span>
          </a>
          <a className="ni-btn ni-btn--outline" href={CONTACT.phoneHref}>
            Call Bob
          </a>
        </div>
      </article>
      <p className="ni-gallery-note">
        Mention the pack size or the cartoon you have in mind, and Bob will
        reply with next steps.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sign in / account                                                   */
/* ------------------------------------------------------------------ */

interface AuthArt {
  src: string;
  alt: string;
}

/** Bundled panels shown until the gallery API answers (or if it is down). */
const AUTH_ART_FALLBACK: AuthArt[] = [
  {
    src: `${ART_BASE}/cartoon-too-much-to-dream.webp`,
    alt: CARTOONS[0].alt,
  },
  {
    src: `${ART_BASE}/cartoon-rock-1.webp`,
    alt: CARTOONS[1].alt,
  },
  {
    src: `${ART_BASE}/cartoon-rock-2.webp`,
    alt: CARTOONS[2].alt,
  },
];

const AUTH_PROOF = [
  { value: '$20', label: 'a cartoon, engraved' },
  { value: 'Fri', label: 'new panel every week' },
  { value: '100%', label: 'commercial license' },
];

const AUTH_USECASES = [
  'Social posts',
  'Email newsletters',
  'Website & blog art',
  'Paid ads',
  'Sales decks',
  'Print & merch',
];

const AUTH_BENEFITS = [
  {
    title: 'Credits, not commitments',
    body: 'Buy a pack once, then spend credits one cartoon at a time — engraved or plain. Credits are dollars, so the math stays visible.',
  },
  {
    title: 'Full-res, watermark-free',
    body: 'Every download is sized for screens and print, delivered as soon as your order is confirmed.',
  },
  {
    title: 'Your URL on the artwork',
    body: 'Engrave your website on the plaque and every share, repost, and printout carries your address.',
  },
  {
    title: 'A new panel every Friday',
    body: 'The gallery updates first, then the weekly email goes out. Sign in to grab the latest before your competitors do.',
  },
];

const AUTH_QUICK_LINKS = [
  {
    href: '/gallery',
    title: 'Browse the gallery',
    body: 'Every published panel, ready to checkout.',
  },
  {
    href: '/checkout',
    title: 'Finish a checkout',
    body: 'Spend credits on the cartoons you picked.',
  },
  {
    href: '/pricing',
    title: 'Compare packs',
    body: 'One cartoon for $20, or packs from $150.',
  },
  {
    href: '/contact',
    title: 'Talk to Bob',
    body: 'Custom panels and licensing questions.',
  },
];

/** Fanned artwork with the engraved plaque — the product, at a glance. */
function AuthArtCollage({ art }: { art: AuthArt[] }) {
  return (
    <div className="ni-auth-collage" aria-hidden="true">
      {art.slice(0, 3).map((item, i) => (
        <figure
          key={`${item.src}-${i}`}
          className={`ni-auth-collage__frame ni-auth-collage__frame--${i + 1}`}
        >
          <img src={item.src} alt="" loading="lazy" />
        </figure>
      ))}
      <span className="ni-auth-collage__plaque">yourbusiness.com</span>
      <span className="ni-auth-collage__stamp">Licensed for business</span>
    </div>
  );
}

/** Business-facing left column, shared by every auth state. */
function AuthStory({ art }: { art: AuthArt[] }) {
  // Read from the gallery API so this never claims more panels than exist.
  const catalogCount = useCatalogCount();
  return (
    <div className="ni-auth-story">
      <span className="ni-kicker">Member access</span>
      <h1 className="ni-auth-story__title">
        Your next campaign is already <em>drawn.</em>
      </h1>
      <p className="ni-auth-story__lead">
        Sign in to turn credits into full-resolution cartoons — then put your
        website right on the artwork so every share works like an ad.
      </p>

      <AuthArtCollage art={art} />

      <ul className="ni-auth-proof">
        {[
          {
            value: catalogCount === null ? '—' : String(catalogCount),
            label: 'cartoons in the catalog',
          },
          ...AUTH_PROOF,
        ].map((stat) => (
          <li key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </li>
        ))}
      </ul>

      <div
        className="ni-auth-chips"
        aria-label="Where businesses use the cartoons"
      >
        {AUTH_USECASES.map((useCase) => (
          <span key={useCase} className="ni-auth-chip">
            {useCase}
          </span>
        ))}
      </div>

      <p className="ni-auth-note">
        “A cartoon is the cheapest pattern interrupt you can buy. One panel
        works in an email, an ad, a deck, and a storefront window — and your URL
        rides along on every share.”
        <span className="ni-auth-note__sign">Bob Johnson, cartoonist</span>
      </p>
    </div>
  );
}

/** Pack breakdown shown beside the form when ?plan= is present. */
function AuthPlanSummary({ plan }: { plan: number }) {
  const pricing = PACK_PRICING[plan];
  if (!pricing) return null;
  return (
    <aside className="ni-auth-plan" aria-label={`${plan}-cartoon pack summary`}>
      <div className="ni-auth-plan__head">
        <h3>{plan === 1 ? 'Your cartoon' : `${plan}-cartoon pack`}</h3>
      </div>
      <ul className="ni-auth-plan__list">
        <li>
          <span>
            {plan === 1 ? 'One full-resolution cartoon' : `${plan} full-resolution cartoons`}
          </span>
          <strong>
            {plan} credit{plan === 1 ? '' : 's'}
          </strong>
        </li>
        <li>
          <span>Your website engraved</span>
          <strong>Included</strong>
        </li>
        <li>
          <span>Commercial license</span>
          <strong>Included</strong>
        </li>
      </ul>
      <div className="ni-auth-plan__total">
        <span>Total</span>
        <strong>${pricing.price.toLocaleString()}</strong>
      </div>
      <p className="ni-auth-plan__note">
        One credit buys one cartoon. Spend them on any cartoons in the gallery.
      </p>
    </aside>
  );
}

/** Membership breakdown shown beside the form for ?plan=membership. */
function AuthMembershipSummary() {
  return (
    <aside className="ni-auth-plan" aria-label="Membership summary">
      <div className="ni-auth-plan__head">
        <h3>All-Access membership</h3>
      </div>
      <ul className="ni-auth-plan__list">
        <li>
          <span>Every panel in the catalog</span>
          <strong>Included</strong>
        </li>
        <li>
          <span>Your website engraved</span>
          <strong>Included</strong>
        </li>
        <li>
          <span>Commercial license</span>
          <strong>While subscribed</strong>
        </li>
      </ul>
      <div className="ni-auth-plan__total">
        <span>Billed monthly</span>
        <strong>${MEMBERSHIP_PRICE}/mo</strong>
      </div>
      <p className="ni-auth-plan__note">
        Cancel any time and access stops at the end of the month you paid for.
        Cartoons you already took stay licensed. Packs are yours forever.
      </p>
    </aside>
  );
}

/**
 * The page behind the link in a guest buyer's welcome email.
 *
 * The link carries a signed, expiring token, so it is the whole credential:
 * setting a password here also signs them in.
 */
function ResetPasswordPanel({ uid, token }: { uid: string; token: string }) {
  const { setPasswordWithToken } = useAuth();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError('Use at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('The two passwords do not match.');
      return;
    }
    setError(null);
    setBusy(true);
    try {
      await setPasswordWithToken(uid, token, password);
      setDone(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'That link did not work.',
      );
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <section className="ni-section ni-section--band ni-page-head">
        <SectionHeading
          kicker="Account"
          title="Password set."
          blurb="You're signed in. Your credits are on this account, so pick the cartoons you want."
        />
        <div className="ni-auth-actions">
          <a className="ni-btn ni-btn--primary" href="/gallery">
            Browse the gallery <span aria-hidden="true">→</span>
          </a>
          <a className="ni-btn ni-btn--outline" href="/checkout">
            Go to checkout
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="ni-section ni-section--band ni-page-head">
      <SectionHeading
        kicker="Account"
        title="Choose a password."
        blurb="This is the link from your Near Insanity email. Set a password and you'll be signed in straight away."
      />
      <div className="ni-auth-card ni-auth-card--wide">
        <form className="ni-auth-form" onSubmit={submit}>
          <div className="ni-auth-field">
            <label htmlFor="ni-reset-password">Password</label>
            <input
              id="ni-reset-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </div>
          <div className="ni-auth-field">
            <label htmlFor="ni-reset-confirm">Password again</label>
            <input
              id="ni-reset-confirm"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </div>
          {error && (
            <p className="ni-auth-error" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="ni-btn ni-btn--primary ni-auth-submit"
            disabled={busy}
          >
            {busy ? 'Saving…' : 'Set password & sign in'}
          </button>
          <p className="ni-auth-hint">
            Use at least 8 characters. You can change it later from your account.
          </p>
        </form>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Account / library                                                   */
/* ------------------------------------------------------------------ */

/**
 * The signed-in account: what has been bought, and the files.
 *
 * This is where a guest buyer lands straight after paying, so it carries the
 * "set a password" prompt rather than burying it in a settings page.
 */
export function LibraryPage() {
  const { account, token, loading, setPassword } = useAuth();
  const [items, setItems] = useState<LibraryItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [zipping, setZipping] = useState(false);
  const [password, setPasswordValue] = useState('');
  const [pwState, setPwState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [pwError, setPwError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setItems([]);
      return;
    }
    let alive = true;
    fetchLibrary(token)
      .then((data) => {
        if (alive) setItems(data.items);
      })
      .catch((err) => {
        if (!alive) return;
        setError(
          err instanceof Error ? err.message : 'Could not load your library.',
        );
        setItems([]);
      });
    return () => {
      alive = false;
    };
  }, [token]);

  const download = async (item: LibraryItem) => {
    setError(null);
    setDownloadingId(item.id);
    try {
      await downloadFile(item.download_url, token, `${item.title}.jpg`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Download failed.');
    } finally {
      setDownloadingId(null);
    }
  };

  const downloadAll = async () => {
    setError(null);
    setZipping(true);
    try {
      await downloadFile(
        libraryDownloadAllUrl(),
        token,
        'near-insanity-cartoons.zip',
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Download failed.');
    } finally {
      setZipping(false);
    }
  };

  const savePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setPwError('Use at least 8 characters.');
      return;
    }
    setPwError(null);
    setPwState('saving');
    try {
      await setPassword(password);
      setPwState('saved');
      setPasswordValue('');
    } catch (err) {
      setPwState('idle');
      setPwError(
        err instanceof Error ? err.message : 'Could not save that password.',
      );
    }
  };

  if (loading) {
    return (
      <section className="ni-section ni-section--band ni-page-head">
        <SectionHeading
          kicker="Your account"
          title="Loading your cartoons…"
          blurb="One moment."
        />
      </section>
    );
  }

  if (!token || !account) {
    return (
      <section className="ni-section ni-section--band ni-page-head">
        <SectionHeading
          kicker="Your account"
          title="Sign in to see your cartoons."
          blurb="Downloads, credits and past orders live on your account."
        />
        <div className="ni-auth-actions">
          <a className="ni-btn ni-btn--primary" href="/signin">
            Sign in <span aria-hidden="true">→</span>
          </a>
          <a className="ni-btn ni-btn--outline" href="/gallery">
            Browse the gallery
          </a>
        </div>
      </section>
    );
  }

  const count = items?.length ?? 0;
  const needsPassword = account.has_password === false;

  return (
    <section className="ni-section ni-section--band ni-page-head">
      <SectionHeading
        kicker="Your account"
        title="Your cartoons."
        blurb={`${account.email} · ${account.credits} credit${
          account.credits === 1 ? '' : 's'
        } left. Everything you have bought is here to download, forever.`}
      />

      {needsPassword && (
        <div className="ni-auth-card ni-auth-card--wide">
          <div className="ni-auth-card__head">
            <h2 className="ni-auth-card__title">
              {pwState === 'saved' ? 'Password saved' : 'Set a password'}
            </h2>
            <p>
              {pwState === 'saved'
                ? 'You can now sign in with this email from any browser. Keep the password somewhere safe — Bob can reset it if you lose it.'
                : 'This account was created when you paid. Without a password you can only sign in from this browser.'}
            </p>
          </div>
          {pwState !== 'saved' && (
            <form className="ni-auth-form" onSubmit={savePassword}>
              <div className="ni-auth-field">
                <label htmlFor="ni-library-password">Password</label>
                <input
                  id="ni-library-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPasswordValue(e.target.value)}
                  autoComplete="new-password"
                  minLength={8}
                  placeholder="At least 8 characters"
                />
              </div>
              {pwError && (
                <p className="ni-auth-error" role="alert">
                  {pwError}
                </p>
              )}
              <button
                type="submit"
                className="ni-btn ni-btn--outline ni-auth-submit"
                disabled={pwState === 'saving' || !password}
              >
                {pwState === 'saving' ? 'Saving…' : 'Set password'}
              </button>
            </form>
          )}
        </div>
      )}

      <div className="ni-library__bar">
        <span>
          {count} cartoon{count === 1 ? '' : 's'} in your library
        </span>
        <button
          type="button"
          className="ni-btn ni-btn--primary"
          onClick={() => void downloadAll()}
          disabled={count === 0 || zipping}
        >
          {zipping ? 'Packing…' : 'Download all'}
        </button>
      </div>

      {error && (
        <p className="ni-auth-error" role="alert">
          {error}
        </p>
      )}

      {items === null ? (
        <p className="ni-gallery-note">Loading your cartoons…</p>
      ) : count === 0 ? (
        <p className="ni-gallery-note">
          Nothing here yet. <a href="/gallery">Pick a cartoon</a> and it appears
          here with a download.
        </p>
      ) : (
        <div className="ni-gallery">
          {items.map((item) => (
            <div className="ni-card-wrap ni-card-wrap--buy" key={item.id}>
              <div className="ni-card">
                <span className="ni-card__frame">
                  {item.image_url && (
                    <img src={item.image_url} alt={item.title} loading="lazy" />
                  )}
                </span>
                <span className="ni-card__caption">
                  <span className="ni-card__title">{item.title}</span>
                  {item.tag && <span className="ni-card__tag">{item.tag}</span>}
                </span>
              </div>
              <button
                type="button"
                className="ni-card__buy-btn ni-card__buy-btn--owned"
                onClick={() => void download(item)}
                disabled={downloadingId === item.id}
                aria-label={`Download ${item.title}`}
              >
                {downloadingId === item.id ? 'Preparing…' : 'Download'}
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function SigninPage() {
  const {
    account,
    login,
    register,
    subscribe,
    logout,
    stripeEnabled,
    startStripeCheckout,
    startGuestCheckout,
    startMembershipCheckout,
    openBillingPortal,
  } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailTaken, setEmailTaken] = useState(false);
  const [busy, setBusy] = useState(false);
  const [subscribedCredits, setSubscribedCredits] = useState<number | null>(null);
  const [art, setArt] = useState<AuthArt[]>(AUTH_ART_FALLBACK);

  const params = new URLSearchParams(window.location.search);
  const planRaw = params.get('plan') ?? '';
  const wantsMembership = planRaw === 'membership';
  const planParam = Number(planRaw);
  // `plan=1` is the single cartoon; packs come from PACKS.
  const plan =
    planParam === 1 || PACKS.some((p) => p.size === planParam) ? planParam : null;
  const next = params.get('next') || '/checkout';

  // The welcome email links here with a signed "set a password" token.
  const resetRaw = params.get('reset') ?? '';
  const reset = resetRaw.includes('.') ? resetRaw.split('.', 2) : null;

  // Show the live catalog when it is reachable; the bundled panels fill in.
  useEffect(() => {
    let alive = true;
    fetchHomepageCartoons()
      .then((items) => {
        if (!alive) return;
        const fromApi = items
          .filter((item) => item.imageUrl)
          .map((item) => ({
            src: item.imageUrl as string,
            alt: item.alt,
          }));
        if (fromApi.length === 0) return;
        const seen = new Set(fromApi.map((item) => item.src));
        setArt(
          [
            ...fromApi,
            ...AUTH_ART_FALLBACK.filter((item) => !seen.has(item.src)),
          ].slice(0, 3),
        );
      })
      .catch(() => {
        /* Gallery API unavailable — keep the bundled artwork. */
      });
    return () => {
      alive = false;
    };
  }, []);

  const switchMode = (nextMode: 'login' | 'register') => {
    setMode(nextMode);
    setError(null);
    setEmailTaken(false);
  };

  // After every hook, so the reset link can short-circuit the rest of the page.
  if (reset) {
    return <ResetPasswordPanel uid={reset[0]} token={reset[1]} />;
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setEmailTaken(false);
    setBusy(true);
    try {
      if (mode === 'register') {
        await register(email, password);
      } else {
        await login(email, password);
      }
      if (wantsMembership) {
        if (!stripeEnabled) {
          setError('Membership needs card payments, which are not configured yet.');
          return;
        }
        await startMembershipCheckout(); // redirects to Stripe
        return;
      }
      if (plan) {
        if (stripeEnabled) {
          await startStripeCheckout(plan); // redirects to Stripe
          return;
        }
        setSubscribedCredits(await subscribe(plan));
      } else {
        window.location.assign(next);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      setError(message);
      // The backend rejects a duplicate email — offer the sign-in path instead
      // of leaving the shopper at a dead end.
      setEmailTaken(mode === 'register' && /already exists/i.test(message));
    } finally {
      setBusy(false);
    }
  };

  const subscribeNow = async () => {
    if (!plan) return;
    setError(null);
    setBusy(true);
    try {
      if (stripeEnabled) {
        await startStripeCheckout(plan); // redirects to Stripe
        return;
      }
      setSubscribedCredits(await subscribe(plan));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  };

  // Signed in and just bought a plan.
  if (subscribedCredits !== null) {
    return (
      <section className="ni-section ni-section--band ni-auth-page">
        <div className="ni-auth-shell">
          <AuthStory art={art} />
          <div className="ni-auth-panel">
            <div className="ni-auth-receipt">
              <span className="ni-auth-receipt__check" aria-hidden="true">
                ✓
              </span>
              <h2>You&rsquo;re in.</h2>
              <p>
                {plan ? `Your ${planNoun(plan)} is active. ` : ''}
                Your credits are ready to spend in the gallery.
              </p>
              <dl>
                <dt>Account</dt>
                <dd>{account?.email ?? '—'}</dd>
                <dt>Credits added</dt>
                <dd>{subscribedCredits.toLocaleString()}</dd>
                <dt>License</dt>
                <dd>Commercial</dd>
                <dt>Engraving</dt>
                <dd>Included</dd>
              </dl>
              <a className="ni-btn ni-btn--primary ni-auth-submit" href={next}>
                Continue to checkout <span aria-hidden="true">→</span>
              </a>
              <a className="ni-btn ni-btn--outline ni-auth-submit" href="/gallery">
                Browse the gallery
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Already signed in (e.g. arrived from a plan CTA).
  if (account) {
    const membership = account.membership;
    const membershipActive = Boolean(membership?.active);
    return (
      <section className="ni-section ni-section--band ni-auth-page">
        <div className="ni-auth-shell">
          <AuthStory art={art} />
          <div className="ni-auth-panel">
            <div className="ni-auth-account">
              <div className="ni-auth-account__head">
                <div>
                  <span className="ni-kicker">Signed in</span>
                  <h2>Welcome back.</h2>
                  <p>{account.email}</p>
                </div>
                <button
                  type="button"
                  className="ni-auth-account__signout"
                  onClick={() => void logout()}
                >
                  Sign out
                </button>
              </div>

              <div className="ni-auth-balance">
                <span>Credit balance</span>
                <strong>{account.credits}</strong>
                <em>1 credit = 1 cartoon</em>
              </div>

              <ul className="ni-auth-account__meta">
                <li>
                  <span>Membership</span>
                  <strong>
                    {membershipActive
                      ? 'Active — all access'
                      : membership?.status === 'past_due'
                        ? 'Payment failed'
                        : 'Not a member'}
                  </strong>
                </li>
                <li>
                  <span>Plan tier</span>
                  <strong>{account.tier ? `${account.tier}-cartoon` : '—'}</strong>
                </li>
                <li>
                  <span>URL engraving</span>
                  <strong>Included</strong>
                </li>
                <li>
                  <span>License</span>
                  <strong>Commercial</strong>
                </li>
              </ul>

              {membership && membership.status !== 'none' && (
                <div className="ni-auth-offer">
                  <h3>
                    {membershipActive ? 'Your membership' : 'Your membership has ended'}
                  </h3>
                  <p>
                    {membershipActive
                      ? `Every panel is included while you are subscribed.${
                          membership.current_period_end
                            ? ` Next payment ${new Date(
                                membership.current_period_end,
                              ).toLocaleDateString()}.`
                            : ''
                        }${
                          membership.cancel_at_period_end
                            ? ' It will not renew.'
                            : ''
                        }`
                      : 'Subscribe again to take panels without spending credits.'}
                  </p>
                  {error && <p className="ni-auth-error">{error}</p>}
                  <button
                    type="button"
                    className="ni-btn ni-btn--outline ni-auth-submit"
                    onClick={() => void openBillingPortal()}
                  >
                    Manage or cancel membership
                  </button>
                </div>
              )}

              {wantsMembership && !membershipActive && (
                <div className="ni-auth-offer">
                  <h3>Become a member</h3>
                  <p>
                    {stripeEnabled
                      ? `$${MEMBERSHIP_PRICE} a month for every panel in the catalog. Cancel any time.`
                      : 'Card payments are not configured yet.'}
                  </p>
                  {error && <p className="ni-auth-error">{error}</p>}
                  <button
                    type="button"
                    className="ni-btn ni-btn--primary ni-auth-submit"
                    onClick={() => void startMembershipCheckout()}
                    disabled={busy}
                  >
                    {busy ? 'Redirecting…' : `Subscribe — $${MEMBERSHIP_PRICE}/mo`}
                  </button>
                </div>
              )}

              {plan && (
                <div className="ni-auth-offer">
                  <h3>Add {plan === 1 ? 'a cartoon' : `the ${plan}-cartoon pack`}</h3>
                  <p>
                    {stripeEnabled
                      ? `Pay $${PACK_PRICING[plan].price.toLocaleString()} with Stripe to add ${PACK_PRICING[plan].credits.toLocaleString()} credits to your account.`
                      : `Add ${PACK_PRICING[plan].credits.toLocaleString()} credits for $${PACK_PRICING[plan].price.toLocaleString()}.`}
                  </p>
                  {error && <p className="ni-auth-error">{error}</p>}
                  <button
                    type="button"
                    className="ni-btn ni-btn--primary ni-auth-submit"
                    onClick={subscribeNow}
                    disabled={busy}
                  >
                    {busy
                      ? 'Redirecting…'
                      : stripeEnabled
                        ? `Pay with Stripe — $${PACK_PRICING[plan].price.toLocaleString()}`
                        : `Subscribe — +${PACK_PRICING[plan].credits.toLocaleString()} credits`}
                  </button>
                </div>
              )}

              <div className="ni-auth-quick">
                {AUTH_QUICK_LINKS.map((link) => (
                  <a key={link.href} href={link.href}>
                    <strong>{link.title}</strong>
                    <span>{link.body}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="ni-section ni-section--band ni-auth-page">
        <div className="ni-auth-shell">
          <AuthStory art={art} />

          <div className="ni-auth-panel">
            <div className="ni-auth-card ni-auth-card--wide">
              <div className="ni-auth-card__head">
                <h2 className="ni-auth-card__title">
                  {wantsMembership
                    ? 'Become a member'
                    : plan
                      ? `Get ${plan === 1 ? 'your cartoon' : `the ${plan}-cartoon pack`}`
                      : mode === 'register'
                        ? 'Create your account'
                        : 'Welcome back'}
                </h2>
                <p>
                  {wantsMembership
                    ? `Sign in or create an account, then subscribe for $${MEMBERSHIP_PRICE} a month. Cancel any time.`
                    : plan
                      ? `Sign in or create an account to add ${creditsLabel(PACK_PRICING[plan].credits)}${stripeEnabled ? ' through secure Stripe checkout' : ''}.`
                      : 'Your credits, downloads, and engraved orders live here.'}
                </p>
              </div>

              <div
                className="ni-mode-toggle"
                role="radiogroup"
                aria-label="Account mode"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'login'}
                  className={mode === 'login' ? 'is-selected' : ''}
                  onClick={() => switchMode('login')}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'register'}
                  className={mode === 'register' ? 'is-selected' : ''}
                  onClick={() => switchMode('register')}
                >
                  Create account
                </button>
              </div>

              <form className="ni-auth-form" onSubmit={submit}>
                <div className="ni-auth-field">
                  <label htmlFor="ni-auth-email">Email</label>
                  <input
                    id="ni-auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="ni-auth-field">
                  <label htmlFor="ni-auth-password">Password</label>
                  <span className="ni-auth-pw">
                    <input
                      id="ni-auth-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete={
                        mode === 'register' ? 'new-password' : 'current-password'
                      }
                      minLength={8}
                      required
                    />
                    <button
                      type="button"
                      className="ni-auth-pw__toggle"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-pressed={showPassword}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </span>
                </div>
                {mode === 'login' ? (
                  <p className="ni-auth-hint">
                    Forgot your password?{' '}
                    <a href={`mailto:${CONTACT.email}?subject=Password%20reset`}>
                      Email Bob
                    </a>{' '}
                    and he&rsquo;ll reset it for you.
                  </p>
                ) : (
                  <p className="ni-auth-hint">
                    Use at least 8 characters. You start with 0 credits — buy a
                    pack after signing up, or ask Bob for a custom quote.
                  </p>
                )}
                {error && (
                  <p className="ni-auth-error" role="alert">
                    <span>{error}</span>
                    {emailTaken && (
                      <button
                        type="button"
                        className="ni-auth-error__action"
                        onClick={() => switchMode('login')}
                      >
                        Sign in instead <span aria-hidden="true">→</span>
                      </button>
                    )}
                  </p>
                )}
                <button
                  type="submit"
                  className="ni-btn ni-btn--primary ni-auth-submit"
                  disabled={busy}
                >
                  {busy
                    ? 'Working…'
                    : wantsMembership
                      ? stripeEnabled
                        ? `Sign in & subscribe — $${MEMBERSHIP_PRICE}/mo`
                        : 'Sign in'
                      : mode === 'register'
                        ? plan
                          ? stripeEnabled
                            ? `Create account & pay with Stripe — $${PACK_PRICING[plan].price.toLocaleString()}`
                            : `Create account & subscribe — $${PACK_PRICING[plan].price.toLocaleString()}`
                          : 'Create account'
                        : plan
                          ? stripeEnabled
                            ? 'Sign in & pay with Stripe'
                            : 'Sign in & subscribe'
                          : 'Sign in'}
                </button>

                {stripeEnabled && plan !== null && !wantsMembership && (
                  <button
                    type="button"
                    className="ni-btn ni-btn--outline ni-auth-submit"
                    disabled={busy}
                    onClick={async () => {
                      setError(null);
                      setBusy(true);
                      try {
                        await startGuestCheckout(plan);
                      } catch (err) {
                        setError(
                          err instanceof Error
                            ? err.message
                            : 'Checkout is unavailable right now.',
                        );
                        setBusy(false);
                      }
                    }}
                  >
                    Skip the account — pay $
                    {PACK_PRICING[plan].price.toLocaleString()} now
                  </button>
                )}
              </form>

              <ul className="ni-auth-trust">
                <li>
                  {stripeEnabled
                    ? 'Secure Stripe checkout'
                    : 'Simulated payment in this preview'}
                </li>
                <li>Commercial license included</li>
                <li>Full-res, watermark-free files</li>
                <li>New panel every Friday</li>
              </ul>

              <p className="ni-auth-fineprint">
                Questions about a pack, a license, or a custom panel? Email{' '}
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call{' '}
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>.
              </p>
            </div>

            {wantsMembership && <AuthMembershipSummary />}
            {plan && <AuthPlanSummary plan={plan} />}
          </div>
        </div>
      </section>

      <section className="ni-section ni-auth-benefits">
        <SectionHeading
          kicker="What an account unlocks"
          title="Built for the way businesses buy cartoons."
          blurb="No subscriptions to forget, no watermarks, no negotiating usage rights. Buy credits, pick panels, and post."
        />
        <div className="ni-auth-benefits__grid">
          {AUTH_BENEFITS.map((benefit, i) => (
            <article key={benefit.title} className="ni-auth-benefit">
              <span className="ni-auth-benefit__num">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{benefit.title}</h3>
              <p>{benefit.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ni-section ni-auth-biz">
        <SectionHeading
          kicker="For business owners"
          title="A cartoon budget that behaves like an ad budget."
          blurb="Every panel is a reusable asset: one cartoon can carry a week of social posts, an email, a landing page, and a printed handout — with your URL printed right on it."
        />
        <div className="ni-auth-biz__grid">
          <article className="ni-auth-biz__card">
            <h3>Stop the scroll</h3>
            <p>
              Stock photos and polished ads get filtered out. An absurd
              single-panel cartoon is a pattern interrupt people choose to
              share.
            </p>
          </article>
          <article className="ni-auth-biz__card">
            <h3>Every share is a billboard</h3>
            <p>
              Engrave your website on the plaque and the cartoon keeps
              advertising for you long after the post is published.
            </p>
          </article>
          <article className="ni-auth-biz__card">
            <h3>One license, every channel</h3>
            <p>
              Commercial use is included: social, email, web, ads, decks, and
              print. No per-channel fees, no extra paperwork.
            </p>
          </article>
        </div>

        <div className="ni-auth-math">
          <div>
            <span>One cartoon</span>
            <strong>${PER_CARTOON_PRICE}</strong>
            <em>engraved</em>
          </div>
          <span className="ni-auth-math__arrow" aria-hidden="true">
            →
          </span>
          <div>
            <span>10-cartoon pack</span>
            <strong>${PACK_PRICING[10].perCartoon.toFixed(2)}</strong>
            <em>per cartoon</em>
          </div>
          <span className="ni-auth-math__arrow" aria-hidden="true">
            =
          </span>
          <div>
            <span>50-cartoon pack</span>
            <strong>${PACK_PRICING[50].perCartoon.toFixed(2)}</strong>
            <em>per cartoon</em>
          </div>
        </div>

        <div className="ni-auth-biz__actions">
          <a className="ni-btn ni-btn--primary" href="/pricing">
            See pack pricing <span aria-hidden="true">→</span>
          </a>
          <a className="ni-btn ni-btn--outline" href="/contact">
            Ask Bob about a custom panel
          </a>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Engraved samples showcase (homepage)                                */
/* ------------------------------------------------------------------ */

/** Four engraved Thanksgiving frames — the same cartoon, four domains. */
const ENGRAVE_SAMPLES = [
  { src: `${ART_BASE}/engrave/engrave-acmecoffee.png`, domain: 'acmecoffee.com' },
  { src: `${ART_BASE}/engrave/engrave-brightdental.png`, domain: 'brightdental.co' },
  { src: `${ART_BASE}/engrave/engrave-oakstreetlaw.png`, domain: 'oakstreetlaw.com' },
  { src: `${ART_BASE}/engrave/engrave-nearinsanity.png`, domain: 'nearinsanity.com' },
];

export function EngraveSection() {
  return (
    <section className="ni-section ni-section--personalize" id="ni-personalize">
      <SectionHeading
        kicker="Engraved samples"
        title="Put your website on the artwork."
        blurb="Your address engraved on the wooden plaque, right on the frame — the same cartoon, four different domains."
      />
      <div className="ni-engrave">
        {ENGRAVE_SAMPLES.map((sample) => (
          <figure key={sample.domain} className="ni-engrave-card">
            <span className="ni-engrave-card__frame">
              <img
                src={sample.src}
                alt={`Framed Thanksgiving cartoon with ${sample.domain} engraved on the plaque`}
                loading="lazy"
              />
            </span>
            <figcaption className="ni-engrave-card__caption">{sample.domain}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sales letter (Bob Johnson's copy)                                   */
/* ------------------------------------------------------------------ */

export function SalesLetterSection() {
  return (
    <section className="ni-section ni-sales-letter">
      <div className="ni-letter">
        <h2>The Problem: Nobody Stops for Another Polished Ad</h2>
        <p>
          Your prospects scroll past hundreds of stock photos, generic AI
          graphics, and corporate sales pitches every single day. Their brains
          are trained to filter out anything that looks like an ad.
        </p>
        <p>
          If you are trying to buy attention with paid clicks or blend in with
          &ldquo;pretty&rdquo; branding visuals, you are paying top dollar just
          to be ignored.
        </p>

        <h2>
          The Shift: You Don&rsquo;t Sell Cartoons
          <br />
          You Deploy Attention Traps
        </h2>
        <p>Most people think of cartoons as mere entertainment or decoration</p>
        <p>Smart business owners use them as commercial leverage.</p>
        <p>
          When a single-panel absurd cartoon pops up in a prospect&rsquo;s
          feed, inbox, or timeline, two things happen instantly:
        </p>
        <ul className="ni-letter__list">
          <li>
            <strong>The Pattern Interrupt:</strong> Humor and absurdity bypass
            ad blindness. People stop scrolling, read the panel, and feel an
            immediate reward.
          </li>
          <li>
            <strong>The Ubiquity Effect:</strong> Because these cartoons are
            shareable, embeddable, and built to spread across social media,
            blogs, emails, and forums, your brand message travels everywhere
            online—doing the heavy lifting of prospecting while you focus on
            running your business.
          </li>
        </ul>

        <h2>What You Get Inside This Digital System</h2>
        <ul className="ni-letter__list">
          <li>
            <strong>The Traffic-First Cartoon Method:</strong> A step-by-step
            blueprint showing you exactly how to position, caption, and deploy
            single-panel absurd cartoons so prospects immediately connect the
            laugh to what your business does for them right now.
          </li>
          <li>
            <strong>The Ready-to-Deploy Cartoon Tool &amp; Vault:</strong>{' '}
            Instant access to a curated arsenal of high-converting single-panel
            absurd cartoons engineered for business visibility—no drawing,
            hiring illustrators, or creative guesswork required.
          </li>
          <li>
            <strong>Omnipresent Distribution Playbook:</strong> How to
            syndicate your cartoons across social feeds, email newsletters,
            landing pages, and niche communities so they generate compounding
            organic traffic without ongoing ad spend.
          </li>
          <li>
            <strong>Plug-and-Play Call-to-Action Bridges:</strong> Proven
            transition hooks that turn a quick chuckle into a website click,
            lead capture, or buyer inquiry without sounding pushy.
          </li>
        </ul>

        <h2>Who This Is Built For</h2>
        <ul className="ni-letter__list">
          <li>
            <strong>Small Business Owners &amp; Local Operators</strong> tired
            of lighting money on fire with underperforming digital ads.
          </li>
          <li>
            <strong>Consultants, Coaches &amp; Service Providers</strong> who
            need prospects to notice their expertise in a crowded market.
          </li>
          <li>
            <strong>Online Marketers &amp; Solopreneurs</strong> looking for a
            fast, repeatable way to drive consistent traffic without a massive
            marketing budget.
          </li>
        </ul>

        <h2>Stop Paying a Small Fortune Just to Be Seen</h2>
        <p>
          Your buyers are online right now, scrolling fast and ignoring
          traditional marketing. Give them something they actually want to look
          at—and watch what happens when your business becomes impossible to
          scroll past.
        </p>
        <p className="ni-letter__cta">
          <button
            type="button"
            className="ni-btn ni-btn--primary"
            onClick={() => scrollToSection('starter-pack')}
          >
            Get Instant Access to the Method &amp; Tool Now
          </button>
        </p>
        <p className="ni-letter__fineprint">
          Immediate digital download • Zero recurring ad fees • Ready to deploy
          today
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Homepage                                                            */
/* ------------------------------------------------------------------ */

export function HomePage() {
  const [resolved, setResolved] = useState<Record<string, Resolution>>({});
  // Hero artwork: the newest admin-flagged cartoon, else the framed
  // Thanksgiving cartoon.
  const [featured, setFeatured] = useState<Cartoon>(THANKSGIVING_CARTOON);

  useEffect(() => {
    let alive = true;
    fetchHeroCartoon()
      .then((cartoon) => {
        if (alive && cartoon) setFeatured(cartoon);
      })
      .catch(() => {
        /* API unavailable — default artwork stays in place */
      });
    return () => {
      alive = false;
    };
  }, []);

  const handleImgError = (cartoon: Cartoon) => {
    setResolved((prev) => advanceResolution(prev, cartoon.id));
  };

  return (
    <>
      {/* Hero */}
      <section className="ni-hero">
        <div className="ni-hero__copy">
          <span className="ni-kicker">Syndicated cartoons for marketing</span>
          <h1 className="ni-hero__title ni-hero__title--long">
            Stop Buying &ldquo;Pretty Pictures.&rdquo; Start Using
            Pattern-Interrupt Cartoons That Pull Buyers to Your Business 24/7.
          </h1>
          <p className="ni-hero__lead">
            Discover the plug-and-play method and tool that turns single-panel
            absurd cartoons into relentless, low-cost traffic magnets—showing
            business owners how to capture distracted prospects everywhere
            online without burning a small fortune on ads.
          </p>
          <div className="ni-hero__actions">
            <a className="ni-btn ni-btn--primary" href="/gallery">
              Browse Cartoons <span aria-hidden="true">→</span>
            </a>
            <a className="ni-btn" href="#starter-pack">
              See Starter Pack
            </a>
          </div>
        </div>
        <div className="ni-hero__art-col">
          <a className="ni-card ni-hero__art" href="/gallery">
            <span className="ni-card__frame">
              {isMissing(featured, resolved) ? (
                <ArtworkPlaceholder cartoon={featured} />
              ) : (
                <img
                  src={srcFor(featured, resolved)}
                  alt={featured.alt}
                  onError={() => handleImgError(featured)}
                />
              )}
            </span>
            <span className="ni-card__caption">
              <span className="ni-card__title">{featured.title}</span>
              <span className="ni-card__tag">{featured.tag} — open the gallery</span>
              <span className="ni-card__callout">
                yourbusiness.com — engraved on every cartoon
              </span>
            </span>
          </a>
        </div>
      </section>

      {/* How it works */}
      <section className="ni-section ni-section--intro" id="how-it-works">
        <SectionHeading
          kicker="How it works"
          title="Your marketing, with a cartoon twist."
          blurb="Businesses use Bob’s absurd cartoons in ads, social posts, and packaging — then make them their own."
        />
        <div className="ni-steps">
          <div className="ni-step">
            <span className="ni-step__num">01</span>
            <span className="ni-step__title">Browse the gallery</span>
            <p className="ni-step__text">
              Full cartoon frames, captions included, from the shared catalog.
            </p>
            <a className="ni-step__link" href="/gallery">
              See the cartoons →
            </a>
          </div>
          <div className="ni-step">
            <span className="ni-step__num">02</span>
            <span className="ni-step__title">Pick a pack</span>
            <p className="ni-step__text">
              Choose the pack size that fits your marketing — starting with 10
              cartoons.
            </p>
            <a className="ni-step__link" href="/packs/10">
              The 10-cartoon pack →
            </a>
          </div>
          <div className="ni-step">
            <span className="ni-step__num">03</span>
            <span className="ni-step__title">Add your website address</span>
            <p className="ni-step__text">
              Optional: your address engraved on the wooden plaque. See four
              examples below.
            </p>
            <a className="ni-step__link" href="#ni-personalize" onClick={(e) => { e.preventDefault(); scrollToSection('ni-personalize'); }}>
              See engraved samples →
            </a>
          </div>
        </div>
      </section>

      {/* Engraved samples showcase */}
      <EngraveSection />

      {/* Bob Johnson's sales letter */}
      <SalesLetterSection />

      {/* Unified offer: featured 10-pack + all five funnel offers */}
      <OfferSection activeKey="packs/10" id="ni-offers" />
    </>
  );
}
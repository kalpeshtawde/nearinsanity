import { useEffect, useRef, useState } from 'react';
import { Icon } from './icons';
import { useFocusTrap, useLockBody, useScrolled } from './ui';
import { CONTACT, SOCIALS, V2_CARTOONS, type V2Cartoon } from './data';
import { useAuth } from '../auth';

/* ------------------------------------------------------------------ */
/* Announcement ticker                                                 */
/* ------------------------------------------------------------------ */

const ANNOUNCEMENTS = [
  'One cartoon, $20 — your website engraved on the artwork',
];

export function Announcement() {
  return (
    <div className="ni2-announce">
      <div className="ni2-announce__row">
        {ANNOUNCEMENTS.map((item) => (
          <span className="ni2-announce__item" key={item}>
            {item}
            <Icon name="sparkle" size={12} strokeWidth={2.4} />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

const NAV = [
  { label: 'Cartoons', href: '/gallery' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Business', href: '/#business' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

function Logo() {
  return (
    <a className="ni2-logo" href="/" aria-label="Near Insanity — homepage">
      <span className="ni2-logo__mark" aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <rect
            x="2"
            y="2"
            width="44"
            height="44"
            rx="13"
            fill="currentColor"
            stroke="var(--ni2-ink)"
            strokeWidth="2.5"
          />
          <path
            d="M27 8 14 27h8l-2 13 14-19h-8z"
            fill="var(--ni2-lime)"
            stroke="var(--ni2-ink)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="ni2-logo__text">
        <span className="ni2-logo__near">
          Near
          <i className="ni2-logo__dot" aria-hidden="true" />
          <i className="ni2-logo__rule" aria-hidden="true" />
        </span>
        <span className="ni2-logo__insanity">Insanity</span>
      </span>
    </a>
  );
}

export function Header({ onSearch }: { onSearch?: () => void }) {
  const scrolled = useScrolled(18);
  const { account, token, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  useLockBody(menuOpen);
  useFocusTrap(menuRef, menuOpen);

  useEffect(() => {
    if (!menuOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!userMenuOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!userMenuRef.current?.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setUserMenuOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [userMenuOpen]);

  return (
    <>
      <Announcement />
      <header className={`ni2-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="ni2-shell ni2-header__inner">
          <Logo />

          <nav className="ni2-nav" aria-label="Primary">
            {NAV.map((item) => (
              <a key={item.label} className="ni2-nav__link" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ni2-header__actions">
            {onSearch ? (
              <button
                type="button"
                className="ni2-iconbtn"
                onClick={onSearch}
                aria-label="Search cartoons"
              >
                <Icon name="search" size={19} />
              </button>
            ) : (
              <a
                className="ni2-iconbtn"
                href="/gallery"
                aria-label="Browse the cartoon gallery"
              >
                <Icon name="search" size={19} />
              </a>
            )}
            {account ? (
              <div className="ni2-user-menu" ref={userMenuRef}>
                <button
                  type="button"
                  className="ni2-user-menu__button"
                  aria-haspopup="menu"
                  aria-expanded={userMenuOpen}
                  onClick={() => setUserMenuOpen((open) => !open)}
                >
                  <span className="ni2-user-menu__email">{account.email}</span>
                  <span aria-hidden="true">▾</span>
                </button>
                {userMenuOpen && (
                  <div className="ni2-user-menu__panel" role="menu">
                    <span className="ni2-user-menu__email-full">
                      {account.email}
                    </span>
                    <span className="ni2-user-menu__credits">
                      {account.credits} credit
                      {account.credits === 1 ? '' : 's'}
                    </span>
                    <a
                      href="/checkout"
                      role="menuitem"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Go to checkout
                    </a>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setUserMenuOpen(false);
                        void logout();
                      }}
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : token ? (
              <span className="ni2-account-loading">Account…</span>
            ) : (
              <a className="ni2-signin" href="/signin">
                Sign in
              </a>
            )}
            <a className="ni2-btn ni2-btn--ink ni2-btn--sm" href="/cartoon">
              Get a cartoon — $20
              <Icon name="arrowRight" size={17} />
            </a>
            <button
              type="button"
              className="ni2-burger"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        className={`ni2-mobile-menu${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
      >
        <button
          ref={closeRef}
          type="button"
          className="ni2-mobile-menu__close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <Icon name="close" size={22} />
        </button>
        <nav className="ni2-mobile-menu__nav" aria-label="Mobile">
          {NAV.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: `${60 + i * 45}ms` }}
            >
              <span>{item.label}</span>
              <Icon name="arrowUpRight" size={22} />
            </a>
          ))}
        </nav>
        <div className="ni2-mobile-menu__foot">
          <a
            className="ni2-btn ni2-btn--lime"
            href="/cartoon"
            onClick={() => setMenuOpen(false)}
          >
            Get a cartoon — $20
            <Icon name="arrowRight" size={18} />
          </a>
          {account ? (
            <>
              <span className="ni2-mobile-menu__account">
                {account.email} · {account.credits} credit
                {account.credits === 1 ? '' : 's'}
              </span>
              <button
                type="button"
                className="ni2-mobile-menu__contact"
                onClick={() => {
                  setMenuOpen(false);
                  void logout();
                }}
              >
                <Icon name="users" size={16} />
                Sign out
              </button>
            </>
          ) : token ? (
            <span className="ni2-mobile-menu__account">Loading account…</span>
          ) : (
            <a
              className="ni2-mobile-menu__contact"
              href="/signin"
              onClick={() => setMenuOpen(false)}
            >
              <Icon name="users" size={16} />
              Sign in
            </a>
          )}
          <a
            className="ni2-mobile-menu__contact"
            href="/contact"
            onClick={() => setMenuOpen(false)}
          >
            <Icon name="mail" size={16} />
            Contact Bob
          </a>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Search overlay                                                      */
/* ------------------------------------------------------------------ */

export function SearchOverlay({
  open,
  onClose,
  onPick,
}: {
  open: boolean;
  onClose: () => void;
  onPick: (cartoon: V2Cartoon) => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useLockBody(open);
  useFocusTrap(panelRef, open);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const results = q
    ? V2_CARTOONS.filter((c) =>
        `${c.title} ${c.tag} ${c.punchline}`.toLowerCase().includes(q),
      )
    : V2_CARTOONS.slice(0, 4);

  return (
    <div className="ni2-overlay" role="dialog" aria-modal="true" aria-label="Search cartoons">
      <button
        type="button"
        className="ni2-overlay__backdrop"
        onClick={onClose}
        aria-label="Close search"
        tabIndex={-1}
      />
      <div className="ni2-search" ref={panelRef}>
        <div className="ni2-search__bar">
          <Icon name="search" size={22} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cartoons, categories, punchlines…"
            aria-label="Search cartoons"
          />
          <button
            type="button"
            className="ni2-iconbtn ni2-iconbtn--dark"
            onClick={onClose}
            aria-label="Close search"
          >
            <Icon name="close" size={19} />
          </button>
        </div>

        <p className="ni2-search__label">
          {q ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Popular right now'}
        </p>

        <ul className="ni2-search__results">
          {results.map((cartoon) => (
            <li key={cartoon.id}>
              <button
                type="button"
                onClick={() => {
                  onPick(cartoon);
                  onClose();
                }}
              >
                <span className={`ni2-search__thumb ni2-accent--${cartoon.accent}`}>
                  {cartoon.src ? (
                    <img src={cartoon.src} alt="" loading="lazy" />
                  ) : (
                    <Icon name="sparkle" size={20} />
                  )}
                </span>
                <span className="ni2-search__meta">
                  <span className="ni2-search__title">{cartoon.title}</span>
                  <span className="ni2-search__tag">{cartoon.tag}</span>
                </span>
                <Icon name="arrowUpRight" size={18} />
              </button>
            </li>
          ))}
          {results.length === 0 && (
            <li className="ni2-search__empty">
              No panel matches “{query}” yet. Try “work”, “music”, or “absurd”.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

const FOOTER_COLS = [
  {
    title: 'Explore',
    links: [
      { label: 'Cartoon of the Day', href: '/#daily' },
      { label: 'All cartoons', href: '/gallery' },
      { label: 'Categories', href: '/#categories' },
      { label: 'Caption contest', href: '/#contest' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'For business',
    links: [
      { label: 'Single cartoon — $20', href: '/cartoon' },
      { label: '10-cartoon pack — $150', href: '/packs/10' },
      { label: '50-cartoon pack — $500', href: '/packs/50' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Membership', href: '/membership' },
      { label: 'Request a custom cartoon', href: '/contact' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Meet Bob', href: '/contact' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy & refunds', href: '/privacy' },
      { label: 'Weekly newsletter', href: '/#newsletter' },
      { label: 'Back to top', href: '/#top' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="ni2-footer" id="ni2-footer">
      <div className="ni2-shell">
        <div className="ni2-footer__top">
          <div className="ni2-footer__brand">
            <span className="ni2-footer__wordmark">
              Near <em>Insanity</em>
            </span>
            <p>
              Your daily dose of absurdity. Hand-drawn cartoons for people who
              take laughing seriously.
            </p>
            {SOCIALS.some((social) => social.href) && (
              <div className="ni2-socials">
                {SOCIALS.filter((social) => social.href).map((social) => (
                  <a
                    key={social.name}
                    className="ni2-social"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                  >
                    <Icon name={social.icon} size={18} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="ni2-footer__cols">
            {FOOTER_COLS.map((col) => (
              <div className="ni2-footer__col" key={col.title}>
                <h3>{col.title}</h3>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="ni2-footer__contact">
          <span>
            <Icon name="mail" size={15} />
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </span>
          <span>
            <Icon name="send" size={15} />
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          </span>
        </div>

        <div className="ni2-footer__bottom">
          <span>© 2026 Bob Johnson · Near Insanity Digital Cartoons</span>
          <span>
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
      <div className="ni2-footer__mega" aria-hidden="true">
        NEAR INSANITY
      </div>
    </footer>
  );
}

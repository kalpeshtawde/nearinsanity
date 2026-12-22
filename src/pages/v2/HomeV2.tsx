import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { Footer, Header, SearchOverlay } from './chrome';
import { Icon, type IconName } from './icons';
import {
  Marquee,
  PendingPanel,
  Reveal,
  SectionHead,
  useFocusTrap,
  useLockBody,
  useReducedMotion,
  useScrollProgress,
} from './ui';
import {
  BLOG_POSTS,
  CAMPAIGNS,
  CATEGORIES,
  FAQS,
  GALLERY_TABS,
  SAMPLE_CAPTIONS,
  STATS,
  V2_CARTOONS,
  type GalleryTab,
  type V2Cartoon,
} from './data';
import { NI2_CSS } from './styles';
import { fetchHeroCartoons } from '../gallery-api';
import type { Cartoon } from '../cartoon-data';

type ReactionKey = 'laugh' | 'heart' | 'mind';

interface ReactionState {
  laugh: number;
  heart: number;
  mind: number;
  mine: ReactionKey[];
}

const REACTIONS: { key: ReactionKey; icon: IconName; label: string }[] = [
  { key: 'laugh', icon: 'smile', label: 'Laugh' },
  { key: 'heart', icon: 'heart', label: 'Love' },
  { key: 'mind', icon: 'mind', label: 'Mind blown' },
];

const HERO_FALLBACK = [V2_CARTOONS[1], V2_CARTOONS[0], V2_CARTOONS[3]];

function heroFromApi(cartoon: Cartoon): V2Cartoon {
  return {
    id: cartoon.id,
    title: cartoon.title,
    tag: cartoon.tag,
    tab: 'Everyday',
    punchline: '',
    accent: 'violet',
    date: 'From the gallery',
    src: cartoon.imageUrl,
    alt: cartoon.alt,
    laughs: 0,
    hearts: 0,
    minds: 0,
  };
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero({
  items,
  onOpen,
}: {
  items: V2Cartoon[];
  onOpen: (cartoon: V2Cartoon) => void;
}) {
  const main = items[0] ?? V2_CARTOONS[1];
  const secondary = items[1] ?? V2_CARTOONS[0];
  const third = items[2] ?? V2_CARTOONS[3];

  return (
    <section className="ni2-hero" id="top">
      <div className="ni2-hero__glow" aria-hidden="true" />
      <div className="ni2-hero__halftone" aria-hidden="true" />
      <div className="ni2-shell ni2-hero__inner">
        <div className="ni2-hero__copy">
          <Reveal>
            <span className="ni2-hero__eyebrow">
              <span className="ni2-dot" aria-hidden="true" />
              For brands that refuse to blend in
            </span>
          </Reveal>
          <Reveal delay={40}>
            <p className="ni2-hero__tagline">
              <Icon name="sparkle" size={18} />
              Life is absurd. Laugh about it.
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h1
              className="ni2-hero__title"
              aria-label="Cartoons that get noticed."
            >
              <span className="ni2-hero__line">Cartoons that</span>
              <span className="ni2-hero__line">
                get <span className="ni2-mark">noticed.</span>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={170}>
            <p className="ni2-hero__lead">
              Hand-drawn single-panel cartoons for social posts, email
              newsletters, ads, and websites — with your website engraved on the
              artwork. New panel every Friday.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <div className="ni2-hero__actions">
              <a className="ni2-btn ni2-btn--lime ni2-btn--lg" href="/gallery">
                Browse cartoons
                <Icon name="arrowRight" size={19} />
              </a>
              <a className="ni2-btn ni2-btn--ghost ni2-btn--lg" href="#business">
                Business packs
                <Icon name="arrowUpRight" size={18} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={330}>
            <ul className="ni2-hero__proof">
              <li>
                <Icon name="layers" size={15} /> 50+ panels
              </li>
              <li>
                <Icon name="shield" size={15} /> Commercial license
              </li>
              <li>
                <Icon name="tag" size={15} /> URL engraved
              </li>
            </ul>
          </Reveal>
        </div>

        <div className="ni2-hero__art">
          <div className="ni2-hero__grid">
            <button
              type="button"
              className="ni2-hero__panel ni2-hero__panel--main"
              onClick={() => onOpen(main)}
              aria-label={`Open ${main.title}`}
            >
              <img src={main.src} alt={main.alt} />
              <span className="ni2-hero__plaque">yourbrand.com</span>
            </button>
            <button
              type="button"
              className="ni2-hero__panel"
              onClick={() => onOpen(secondary)}
              aria-label={`Open ${secondary.title}`}
            >
              <img src={secondary.src} alt={secondary.alt} />
            </button>
            <button
              type="button"
              className="ni2-hero__panel"
              onClick={() => onOpen(third)}
              aria-label={`Open ${third.title}`}
            >
              <img src={third.src} alt={third.alt} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Ticker                                                              */
/* ------------------------------------------------------------------ */

const TICKER = [
  'Your daily dose of absurdity',
  'New cartoon every Friday',
  'Life is absurd. Laugh about it.',
  'Put your website on the artwork',
  'Made for sharing, licensed for business',
];

function Ticker() {
  return (
    <div className="ni2-ticker">
      <Marquee duration={44}>
        {TICKER.map((item) => (
          <span className="ni2-ticker__item" key={item}>
            {item}
            <Icon name="star" size={13} strokeWidth={2.2} />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Cartoon of the day                                                  */
/* ------------------------------------------------------------------ */

function CartoonOfDay({
  cartoon,
  reactions,
  onReact,
  onRoll,
  onOpen,
}: {
  cartoon: V2Cartoon;
  reactions: ReactionState;
  onReact: (id: string, key: ReactionKey) => void;
  onRoll: () => void;
  onOpen: (cartoon: V2Cartoon) => void;
}) {
  return (
    <section className="ni2-section ni2-cod" id="daily">
      <div className="ni2-shell ni2-cod__grid">
        <Reveal className="ni2-cod__copy">
          <span className="ni2-kicker">Cartoon of the day</span>
          <div className="ni2-cod__meta">
            <Icon name="calendar" size={15} />
            {cartoon.date}
            <span aria-hidden="true">·</span>
            {cartoon.tag}
          </div>
          <h2 className="ni2-cod__title">{cartoon.title}</h2>
          <p className="ni2-cod__line">{cartoon.punchline}</p>
          <div className="ni2-cod__actions">
            <button
              type="button"
              className="ni2-btn ni2-btn--ink"
              onClick={() => onOpen(cartoon)}
            >
              Open full panel
              <Icon name="arrowUpRight" size={18} />
            </button>
            <button
              type="button"
              className="ni2-btn ni2-btn--outline"
              onClick={onRoll}
            >
              <Icon name="shuffle" size={18} />
              Roll another
            </button>
          </div>

          <div className="ni2-reactions" aria-label="React to this cartoon">
            {REACTIONS.map((reaction) => {
              const active = reactions.mine.includes(reaction.key);
              return (
                <button
                  key={reaction.key}
                  type="button"
                  className={`ni2-react${active ? ' is-on' : ''}`}
                  aria-pressed={active}
                  aria-label={`${reaction.label} — ${reactions[reaction.key]} so far`}
                  onClick={() => onReact(cartoon.id, reaction.key)}
                >
                  <Icon name={reaction.icon} size={18} />
                  <span>{reactions[reaction.key].toLocaleString()}</span>
                </button>
              );
            })}
            <span className="ni2-reactions__hint">Go on, it’s anonymous.</span>
          </div>
        </Reveal>

        <Reveal delay={120} className="ni2-cod__artwrap">
          <figure className="ni2-frame" key={cartoon.id}>
            <span className="ni2-tape ni2-tape--tl" aria-hidden="true" />
            <div className="ni2-frame__media">
              {cartoon.src ? (
                <img src={cartoon.src} alt={cartoon.alt ?? cartoon.title} />
              ) : (
                <PendingPanel
                  punchline={cartoon.punchline}
                  accent={cartoon.accent}
                />
              )}
            </div>
            <figcaption>
              <span>{cartoon.title}</span>
              <span>{cartoon.tag}</span>
            </figcaption>
          </figure>
          <span className="ni2-cod__badge">TODAY</span>
          <span className="ni2-cod__arrow" aria-hidden="true">
            <svg viewBox="0 0 90 60">
              <path
                d="M4 50 C 26 54, 44 42, 52 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="5 6"
              />
              <path
                d="M44 28 L 53 22 L 56 33"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <em>fresh every Friday</em>
          </span>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */

function Categories({
  onCategory,
}: {
  onCategory: (filter: GalleryTab) => void;
}) {
  return (
    <section className="ni2-section ni2-cats" id="categories">
      <div className="ni2-shell">
        <SectionHead
          kicker="Explore by category"
          title={
            <>
              Find your kind of <em>unhinged.</em>
            </>
          }
          blurb="Six flavors of absurd. Pick the one that matches your group chat, your boss, or your existential dread."
        />

        <div className="ni2-cat-grid">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 55}>
              <button
                type="button"
                className={`ni2-cat ni2-cat--${cat.accent}`}
                onClick={() => onCategory(cat.filter)}
              >
                <span className="ni2-cat__top">
                  <span className="ni2-cat__count">{cat.count} cartoons</span>
                  <Icon name="arrowUpRight" size={20} className="ni2-cat__arrow" />
                </span>
                <Icon name={cat.icon} size={44} className="ni2-cat__icon" />
                <span className="ni2-cat__name">{cat.name}</span>
                <span className="ni2-cat__blurb">{cat.blurb}</span>
                <span className="ni2-cat__go">
                  Browse category
                  <Icon name="arrowRight" size={16} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

function GalleryCard({
  cartoon,
  onOpen,
  onShare,
}: {
  cartoon: V2Cartoon;
  onOpen: (cartoon: V2Cartoon) => void;
  onShare: (cartoon: V2Cartoon) => void;
}) {
  return (
    <article className={`ni2-card ni2-card--${cartoon.accent}`}>
      <button
        type="button"
        className="ni2-card__hit"
        onClick={() => onOpen(cartoon)}
        aria-label={`Open ${cartoon.title}`}
      >
        <span className="ni2-card__art">
          {cartoon.src ? (
            <img src={cartoon.src} alt={cartoon.alt ?? cartoon.title} loading="lazy" />
          ) : (
            <PendingPanel punchline={cartoon.punchline} accent={cartoon.accent} />
          )}
          <span className="ni2-card__overlay">
            <span>
              Open panel
              <Icon name="arrowUpRight" size={17} />
            </span>
          </span>
        </span>
      </button>
      <div className="ni2-card__meta">
        <div>
          <h3>{cartoon.title}</h3>
          <span className="ni2-card__tag">{cartoon.tag}</span>
        </div>
        <button
          type="button"
          className="ni2-card__share"
          onClick={() => onShare(cartoon)}
          aria-label={`Share ${cartoon.title}`}
        >
          <Icon name="share" size={17} />
        </button>
      </div>
    </article>
  );
}

function Gallery({
  filter,
  setFilter,
  sort,
  setSort,
  items,
  onOpen,
  onShare,
}: {
  filter: GalleryTab;
  setFilter: (filter: GalleryTab) => void;
  sort: 'new' | 'loved';
  setSort: (sort: 'new' | 'loved') => void;
  items: V2Cartoon[];
  onOpen: (cartoon: V2Cartoon) => void;
  onShare: (cartoon: V2Cartoon) => void;
}) {
  return (
    <section className="ni2-section ni2-gallery" id="cartoons">
      <div className="ni2-shell">
        <div className="ni2-gallery__head">
          <SectionHead
            kicker="Fresh off the drawing board"
            title={
              <>
                New panels, <em>same</em> questionable sanity.
              </>
            }
            blurb="Click any panel to see it full size. Filter by mood, then share the one that ruins someone’s meeting."
          />
          <div className="ni2-sort" role="group" aria-label="Sort cartoons">
            <button
              type="button"
              className={sort === 'new' ? 'is-on' : ''}
              aria-pressed={sort === 'new'}
              onClick={() => setSort('new')}
            >
              Newest
            </button>
            <button
              type="button"
              className={sort === 'loved' ? 'is-on' : ''}
              aria-pressed={sort === 'loved'}
              onClick={() => setSort('loved')}
            >
              Most loved
            </button>
          </div>
        </div>

        <div className="ni2-tabs" role="tablist" aria-label="Filter cartoons">
          {GALLERY_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={filter === tab}
              className={filter === tab ? 'is-on' : ''}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="ni2-grid" key={`${filter}-${sort}`}>
          {items.map((cartoon, i) => (
            <Reveal key={cartoon.id} delay={i * 45}>
              <GalleryCard
                cartoon={cartoon}
                onOpen={onOpen}
                onShare={onShare}
              />
            </Reveal>
          ))}
        </div>

        <p className="ni2-gallery__note">
          <Icon name="sparkle" size={16} />
          Panels marked “art drop soon” are in Bob’s sketchbook. The full
          catalog lives in the{' '}
          <a href="/gallery">original gallery</a>.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Caption contest                                                     */
/* ------------------------------------------------------------------ */

function CaptionContest() {
  const [caption, setCaption] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle');
  const [votes, setVotes] = useState(() => SAMPLE_CAPTIONS.map((c) => c.votes));
  const [voted, setVoted] = useState<number | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (caption.trim().length < 5) {
      setStatus('error');
      return;
    }
    setStatus('done');
  };

  const vote = (index: number) => {
    if (voted === index) return;
    setVotes((prev) =>
      prev.map((count, i) => {
        if (i === index) return count + 1;
        if (i === voted) return Math.max(0, count - 1);
        return count;
      }),
    );
    setVoted(index);
  };

  return (
    <section className="ni2-section ni2-contest" id="contest">
      <div className="ni2-shell ni2-contest__grid">
        <Reveal className="ni2-contest__art">
          <div className="ni2-comic">
            <span className="ni2-comic__label">Captionless panel #014</span>
            <span className="ni2-comic__burst" aria-hidden="true">
              ?
            </span>
            <svg
              className="ni2-comic__doodle"
              viewBox="0 0 240 140"
              aria-hidden="true"
            >
              <path
                d="M14 110 C 46 84, 60 118, 88 96 S 138 66, 164 92 S 208 118, 228 88"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="2 8"
              />
              <circle cx="196" cy="38" r="9" fill="none" stroke="currentColor" strokeWidth="3" />
              <path
                d="M44 38 q 8 -14 18 -2 q 12 -12 18 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <span className="ni2-comic__caption" aria-hidden="true">
              your words here
            </span>
            <span className="ni2-comic__hint">
              Bob draws it. You write the punchline.
            </span>
          </div>
        </Reveal>

        <Reveal delay={110} className="ni2-contest__body">
          <SectionHead
            kicker="Caption contest"
            title={
              <>
                Write the <em>punchline.</em>
              </>
            }
            tone="cream"
            blurb="A new captionless panel every Wednesday. Best line gets printed under Bob’s next cartoon — and bragging rights forever."
          />

          {status === 'done' ? (
            <div className="ni2-success" role="status">
              <span className="ni2-success__check">
                <Icon name="check" size={26} strokeWidth={2.6} />
              </span>
              <div>
                <h3>You’re in the running.</h3>
                <p>
                  “{caption.trim()}” is on the board. Bob reads every entry
                  before Friday’s drop.
                </p>
                <button
                  type="button"
                  className="ni2-btn ni2-btn--ghost ni2-btn--sm"
                  onClick={() => {
                    setCaption('');
                    setStatus('idle');
                  }}
                >
                  Submit another
                </button>
              </div>
              <span className="ni2-success__burst" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, i) => (
                  <i key={i} style={{ '--i': i } as CSSProperties} />
                ))}
              </span>
            </div>
          ) : (
            <form className="ni2-caption-form" onSubmit={submit}>
              <label htmlFor="ni2-caption">Your caption</label>
              <textarea
                id="ni2-caption"
                value={caption}
                maxLength={140}
                rows={3}
                placeholder="“This meeting could have been a nap.”"
                onChange={(e) => {
                  setCaption(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                aria-invalid={status === 'error'}
                aria-describedby={status === 'error' ? 'ni2-caption-error' : undefined}
              />
              <div className="ni2-caption-form__row">
                <span className="ni2-caption-form__count">
                  {caption.length}/140
                </span>
                <button type="submit" className="ni2-btn ni2-btn--lime">
                  Enter the contest
                  <Icon name="arrowRight" size={18} />
                </button>
              </div>
              {status === 'error' && (
                <p className="ni2-caption-form__error" id="ni2-caption-error" role="alert">
                  Give us at least a few words — make it hurt (nicely).
                </p>
              )}
              <p className="ni2-caption-form__fine">
                Preview contest. Entries stay on this device for now.
              </p>
            </form>
          )}

          <div className="ni2-entries">
            <h3>This week’s entries</h3>
            <ul>
              {SAMPLE_CAPTIONS.map((entry, i) => (
                <li key={entry.author}>
                  <div>
                    <p>“{entry.text.replace(/^“|”$/g, '')}”</p>
                    <span>— {entry.author}</span>
                  </div>
                  <button
                    type="button"
                    className={`ni2-vote${voted === i ? ' is-on' : ''}`}
                    onClick={() => vote(i)}
                    aria-pressed={voted === i}
                    aria-label={`Vote for ${entry.author}’s caption`}
                  >
                    <Icon name="heart" size={15} />
                    {votes[i]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Business                                                            */
/* ------------------------------------------------------------------ */

const USE_CASES = [
  'Social media posts',
  'Email newsletters',
  'Website content',
  'Business presentations',
  'Advertising campaigns',
  'Blog articles',
  'Customer engagement',
  'Trade-show slides',
];

type BusinessFormat = 'email' | 'social' | 'ad' | 'blog';

const BUSINESS_FORMATS: {
  key: BusinessFormat;
  label: string;
  title: string;
  icon: IconName;
}[] = [
  { key: 'email', label: 'Email', title: 'Email newsletter', icon: 'mail' },
  { key: 'social', label: 'Social', title: 'Social media post', icon: 'instagram' },
  { key: 'ad', label: 'Ad', title: 'Ad campaign', icon: 'megaphone' },
  { key: 'blog', label: 'Blog', title: 'Blog article', icon: 'monitor' },
];

function CampaignMockup({ format }: { format: BusinessFormat }) {
  if (format === 'email') {
    const cartoon = V2_CARTOONS[0];
    return (
      <div className="ni2-mock ni2-mock--email">
        <div className="ni2-mock__bar">
          <span className="ni2-mock__avatar">AC</span>
          <div className="ni2-mock__from">
            <strong>Acme Coffee</strong>
            <span>hello@acmecoffee.com</span>
          </div>
          <span className="ni2-mock__time">9:41 AM</span>
        </div>
        <div className="ni2-mock__body">
          <span className="ni2-mock__eyebrow">The Monday Brew · Issue 042</span>
          <h4>A little absurdity with your morning coffee.</h4>
          <p>
            This week’s panel: a perfectly reasonable dream about a flying
            toaster.
          </p>
          <div className="ni2-mock__img">
            <img
              src={cartoon.src}
              alt={cartoon.alt ?? cartoon.title}
              loading="lazy"
            />
            <span className="ni2-mock__plaque">acmecoffee.com</span>
          </div>
          <div className="ni2-mock__foot">
            <span className="ni2-mock__btn">
              Read the cartoon
              <Icon name="arrowRight" size={13} />
            </span>
            <span className="ni2-mock__muted">View in browser</span>
          </div>
        </div>
      </div>
    );
  }

  if (format === 'social') {
    const cartoon = V2_CARTOONS[1];
    return (
      <div className="ni2-mock ni2-mock--social">
        <div className="ni2-mock__bar">
          <span className="ni2-mock__avatar ni2-mock__avatar--magenta">AC</span>
          <div className="ni2-mock__from">
            <strong>acmecoffee</strong>
            <span>Sponsored · 2h</span>
          </div>
          <Icon name="instagram" size={17} />
        </div>
        <div className="ni2-mock__img ni2-mock__img--social">
          <img
            src={cartoon.src}
            alt={cartoon.alt ?? cartoon.title}
            loading="lazy"
          />
          <span className="ni2-mock__plaque">acmecoffee.com</span>
        </div>
        <div className="ni2-mock__actions">
          <span>
            <Icon name="heart" size={15} /> 1,284
          </span>
          <span>
            <Icon name="smile" size={15} /> 96
          </span>
          <span>
            <Icon name="send" size={15} /> Share
          </span>
        </div>
        <p className="ni2-mock__caption">
          <strong>acmecoffee</strong> Monday called. It needs this panel. New
          drop every Friday.
        </p>
      </div>
    );
  }

  if (format === 'ad') {
    const cartoon = V2_CARTOONS[2];
    return (
      <div className="ni2-mock ni2-mock--ad">
        <span className="ni2-mock__adbadge">Ad</span>
        <div className="ni2-mock__adgrid">
          <div className="ni2-mock__adcopy">
            <span className="ni2-mock__eyebrow">Acme Coffee</span>
            <h4>Your brand, but funnier.</h4>
            <p>
              Pattern-interrupt cartoons for brands that refuse to blend in.
            </p>
            <span className="ni2-mock__btn">
              Shop the pack
              <Icon name="arrowRight" size={13} />
            </span>
          </div>
          <div className="ni2-mock__img ni2-mock__img--ad">
            <img
              src={cartoon.src}
              alt={cartoon.alt ?? cartoon.title}
              loading="lazy"
            />
            <span className="ni2-mock__plaque">acmecoffee.com</span>
          </div>
        </div>
        <span className="ni2-mock__adfoot">acmecoffee.com · Sponsored</span>
      </div>
    );
  }

  const cartoon = V2_CARTOONS[3];
  return (
    <div className="ni2-mock ni2-mock--blog">
      <div className="ni2-mock__bloghead">
        <span className="ni2-mock__brand">The Daily Grind</span>
        <span>5 min read</span>
      </div>
      <div className="ni2-mock__body">
        <span className="ni2-mock__eyebrow">Strategy</span>
        <h4>Why your brand needs a little absurdity</h4>
        <div className="ni2-mock__img">
          <img
            src={cartoon.src}
            alt={cartoon.alt ?? cartoon.title}
            loading="lazy"
          />
          <span className="ni2-mock__plaque">acmecoffee.com</span>
        </div>
        <p>
          Humor is a pattern interrupt. Here’s how one panel can do the work of
          a thousand stock photos.
        </p>
        <span className="ni2-mock__byline">By Acme Coffee · 5 min read</span>
      </div>
    </div>
  );
}

function Business() {
  const [format, setFormat] = useState<BusinessFormat>('email');
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const paused = hovered || focused;
  const activeIndex = BUSINESS_FORMATS.findIndex((f) => f.key === format);
  const active = BUSINESS_FORMATS[activeIndex];

  useEffect(() => {
    if (paused || reduce) return;
    const timer = window.setInterval(() => {
      setFormat((current) => {
        const index = BUSINESS_FORMATS.findIndex((f) => f.key === current);
        return BUSINESS_FORMATS[(index + 1) % BUSINESS_FORMATS.length].key;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, reduce]);

  const onTabKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const current = BUSINESS_FORMATS.findIndex((f) => f.key === format);
    const step = e.key === 'ArrowRight' ? 1 : -1;
    const next =
      (current + step + BUSINESS_FORMATS.length) % BUSINESS_FORMATS.length;
    setFormat(BUSINESS_FORMATS[next].key);
    tabsRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus();
  };

  return (
    <section className="ni2-section ni2-biz" id="business">
      <div className="ni2-shell ni2-biz__grid">
        <Reveal className="ni2-biz__copy">
          <span className="ni2-kicker">For business owners</span>
          <h2 className="ni2-biz__title">
            Make your brand impossible to ignore <em>with humor.</em>
          </h2>
          <p className="ni2-biz__lead">
            A cartoon is a pattern interrupt. It stops the scroll, softens the
            pitch, and makes your business the one people remember. Put your
            website right on the artwork and every share becomes an ad.
          </p>

          <ul className="ni2-biz__list">
            {USE_CASES.map((useCase) => (
              <li key={useCase}>
                <span className="ni2-biz__check">
                  <Icon name="check" size={13} strokeWidth={3} />
                </span>
                {useCase}
              </li>
            ))}
          </ul>

          <div className="ni2-biz__prices">
            <div>
              <span>From</span>
              <strong>$1</strong>
              <span>per cartoon</span>
            </div>
            <div>
              <span>License</span>
              <strong>Commercial</strong>
              <span>included</span>
            </div>
            <div>
              <span>Your URL</span>
              <strong>Engraved</strong>
              <span>on the plaque</span>
            </div>
          </div>

          <div className="ni2-biz__actions">
            <a className="ni2-btn ni2-btn--ink" href="/pricing">
              See business pricing
              <Icon name="arrowRight" size={18} />
            </a>
            <a className="ni2-btn ni2-btn--outline" href="/contact">
              Request a custom cartoon
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="ni2-biz__showcase">
          <div
            className="ni2-showcase"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setFocused(false);
              }
            }}
          >
            <div
              className="ni2-showcase__tabs"
              role="tablist"
              aria-label="Campaign format preview"
              ref={tabsRef}
              onKeyDown={onTabKey}
            >
              {BUSINESS_FORMATS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  id={`ni2-campaign-tab-${item.key}`}
                  aria-selected={format === item.key}
                  aria-controls="ni2-campaign-panel"
                  tabIndex={format === item.key ? 0 : -1}
                  className={`ni2-showcase__tab${format === item.key ? ' is-on' : ''}`}
                  onClick={() => setFormat(item.key)}
                >
                  <Icon name={item.icon} size={15} />
                  {item.label}
                </button>
              ))}
            </div>

            {!reduce && (
              <span
                className={`ni2-showcase__progress${paused ? ' is-paused' : ''}`}
                aria-hidden="true"
              >
                <i key={`${format}-${paused}`} />
              </span>
            )}

            <div
              className="ni2-showcase__stage"
              id="ni2-campaign-panel"
              role="tabpanel"
              aria-labelledby={`ni2-campaign-tab-${format}`}
            >
              <div className="ni2-showcase__stagehead">
                <span className="ni2-showcase__stage-title">
                  {active.title} preview
                </span>
                <span className="ni2-showcase__stage-meta">
                  <span
                    className={`ni2-showcase__live${paused ? ' is-paused' : ''}`}
                  >
                    <i aria-hidden="true" />
                    {reduce ? 'Static preview' : paused ? 'Paused' : 'Auto-playing'}
                  </span>
                  <span className="ni2-showcase__stage-count">
                    {String(activeIndex + 1).padStart(2, '0')} / 0
                    {BUSINESS_FORMATS.length}
                  </span>
                </span>
              </div>
              <div className="ni2-showcase__mock" key={format}>
                <CampaignMockup format={format} />
              </div>
            </div>

            <p className="ni2-showcase__note">
              Sample campaign layouts. Your URL is engraved on the final
              artwork.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Campaigns                                                           */
/* ------------------------------------------------------------------ */

function Campaigns() {
  return (
    <section className="ni2-section ni2-campaigns" id="campaigns">
      <div className="ni2-shell">
        <SectionHead
          kicker="Reasons to come back"
          title={
            <>
              Something funny, <em>every</em> day of the week.
            </>
          }
          blurb="Recurring drops, votes, and challenges. Follow along or join the email list and let the cartoons come to you."
        />

        <div className="ni2-campaign-scroll">
          {CAMPAIGNS.map((campaign, i) => (
            <Reveal key={campaign.title} delay={i * 50}>
              <button
                type="button"
                className={`ni2-campaign ni2-campaign--${campaign.accent}`}
                onClick={() => scrollToId('newsletter')}
              >
                <span className="ni2-campaign__day">{campaign.day}</span>
                <h3>{campaign.title}</h3>
                <p>{campaign.blurb}</p>
                <span className="ni2-campaign__link">
                  Join in
                  <Icon name="arrowUpRight" size={16} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Trust + FAQ                                                         */
/* ------------------------------------------------------------------ */

const TRUST = [
  {
    icon: 'shield' as IconName,
    title: 'Commercial license included',
    text: 'Social, email, web, ads, decks and print. One purchase, no per-post surprises.',
    accent: 'lime',
  },
  {
    icon: 'download' as IconName,
    title: 'Instant, full-resolution files',
    text: 'No watermarks. Web and print sizes, ready the moment your order lands.',
    accent: 'cyan',
  },
  {
    icon: 'calendar' as IconName,
    title: 'A new cartoon every Friday',
    text: 'Fresh panels land in the gallery weekly, so your feed never goes stale.',
    accent: 'magenta',
  },
  {
    icon: 'users' as IconName,
    title: 'A direct line to Bob',
    text: 'Call or email and reach the cartoonist — not a support queue with a ticket number.',
    accent: 'violet',
  },
];

function TrustFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="ni2-section ni2-trust" id="trust">
      <div className="ni2-shell">
        <SectionHead
          kicker="Built on trust"
          title={
            <>
              Buy once, use it <em>everywhere.</em>
            </>
          }
          blurb="Clear licensing, real files, and a human on the other end. The boring parts, handled."
        />

        <div className="ni2-trust__grid">
          {TRUST.map((item, i) => (
            <Reveal key={item.title} delay={i * 55}>
              <div className={`ni2-trust-card ni2-trust-card--${item.accent}`}>
                <span className="ni2-trust-card__icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="ni2-faq">
          <Reveal className="ni2-faq__intro">
            <span className="ni2-kicker">FAQ</span>
            <h3>Questions, answered.</h3>
            <p>
              Still stuck? Bob answers email personally, usually the same day.
            </p>
            <a className="ni2-link-arrow" href="/contact">
              Ask Bob directly
              <Icon name="arrowRight" size={17} />
            </a>
          </Reveal>

          <Reveal delay={90} className="ni2-faq__list">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div className={`ni2-faq__item${isOpen ? ' is-open' : ''}`} key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`ni2-faq-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{faq.q}</span>
                    <span className="ni2-faq__icon">
                      <Icon name={isOpen ? 'minus' : 'plus'} size={18} />
                    </span>
                  </button>
                  <div className="ni2-faq__panel" id={`ni2-faq-${i}`}>
                    <div>
                      <p>{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

function Blog() {
  return (
    <section className="ni2-section ni2-blog" id="blog">
      <div className="ni2-shell">
        <div className="ni2-blog__head">
          <SectionHead
            kicker="From the notebook"
            title={
              <>
                The serious case for <em>silly.</em>
              </>
            }
            blurb="Short reads on humor, marketing, and why absurdity sticks. New posts are on the way."
          />
          <a className="ni2-link-arrow ni2-blog__all" href="#newsletter">
            Get posts by email
            <Icon name="arrowRight" size={17} />
          </a>
        </div>

        <div className="ni2-blog__grid">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.title} delay={i * 70}>
              <article className="ni2-post">
                <div
                  className={`ni2-post__cover ni2-post__cover--${post.art} ni2-accent--${post.accent}`}
                >
                  <span className="ni2-post__num">0{i + 1}</span>
                  <Icon name="sparkle" size={30} className="ni2-post__icon" />
                  <span className="ni2-post__soon">Publishing next</span>
                </div>
                <div className="ni2-post__body">
                  <span className="ni2-post__meta">
                    {post.category}
                    <span aria-hidden="true">·</span>
                    {post.read}
                  </span>
                  <h3>{post.title}</h3>
                  <p>{post.blurb}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Newsletter                                                          */
/* ------------------------------------------------------------------ */

function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value.includes('@') || !value.includes('.')) {
      setStatus('error');
      return;
    }
    setStatus('done');
  };

  return (
    <section className="ni2-section ni2-news" id="newsletter">
      <div className="ni2-news__shape ni2-news__shape--a" aria-hidden="true" />
      <div className="ni2-news__shape ni2-news__shape--b" aria-hidden="true" />
      <div className="ni2-shell ni2-news__inner">
        <Reveal className="ni2-news__copy">
          <span className="ni2-kicker ni2-kicker--ink">The weekly dose</span>
          <h2>
            Get your weekly dose of <em>laughter.</em>
          </h2>
          <p>
            One new cartoon, one terrible pun, and the occasional
            behind-the-scenes sketch. Every Friday, straight from Bob’s desk.
          </p>
          <div className="ni2-news__proof">
            <Icon name="mail" size={16} />
            No spam. Unsubscribe anytime.
          </div>
        </Reveal>

        <Reveal delay={110} className="ni2-news__formwrap">
          {status === 'done' ? (
            <div className="ni2-news__done" role="status">
              <span className="ni2-success__check">
                <Icon name="check" size={24} strokeWidth={2.6} />
              </span>
              <div>
                <h3>You’re on the list.</h3>
                <p>
                  First dose lands Friday. Until then, the{' '}
                  <button
                    type="button"
                    className="ni2-link-inline"
                    onClick={() => scrollToId('daily')}
                  >
                    cartoon of the day
                  </button>{' '}
                  is a good place to start.
                </p>
              </div>
            </div>
          ) : (
            <form className="ni2-news__form" onSubmit={submit} noValidate>
              <label htmlFor="ni2-news-email">Email address</label>
              <div className="ni2-news__row">
                <input
                  id="ni2-news-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="you@yourbusiness.com"
                  aria-invalid={status === 'error'}
                  aria-describedby={status === 'error' ? 'ni2-news-error' : undefined}
                />
                <button type="submit" className="ni2-btn ni2-btn--ink">
                  Sign me up
                  <Icon name="send" size={17} />
                </button>
              </div>
              {status === 'error' && (
                <p className="ni2-news__error" id="ni2-news-error" role="alert">
                  That email looks a little too absurd. Try again?
                </p>
              )}
              <p className="ni2-news__fine">
                Preview form — not connected to an email provider yet.
              </p>
            </form>
          )}
        </Reveal>
      </div>
      <span className="ni2-news__sticker" aria-hidden="true">
        FREE
      </span>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Lightbox                                                            */
/* ------------------------------------------------------------------ */

function Lightbox({
  items,
  index,
  onIndex,
  onClose,
  onShare,
}: {
  items: V2Cartoon[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
  onShare: (cartoon: V2Cartoon) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useLockBody(true);
  useFocusTrap(panelRef, true);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, items.length, onClose, onIndex]);

  const cartoon = items[index];

  return (
    <div
      className="ni2-overlay ni2-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={cartoon.title}
    >
      <button
        type="button"
        className="ni2-overlay__backdrop"
        onClick={onClose}
        aria-label="Close cartoon"
        tabIndex={-1}
      />
      <div className="ni2-lightbox__panel" ref={panelRef}>
        <div className="ni2-lightbox__top">
          <span className="ni2-lightbox__tag">
            {cartoon.tag} <span aria-hidden="true">·</span> {cartoon.date}
          </span>
          <button
            ref={closeRef}
            type="button"
            className="ni2-iconbtn ni2-iconbtn--dark"
            onClick={onClose}
            aria-label="Close cartoon"
          >
            <Icon name="close" size={19} />
          </button>
        </div>

        <div className="ni2-lightbox__art">
          {cartoon.src ? (
            <img src={cartoon.src} alt={cartoon.alt ?? cartoon.title} />
          ) : (
            <PendingPanel punchline={cartoon.punchline} accent={cartoon.accent} />
          )}
        </div>

        <div className="ni2-lightbox__foot">
          <div>
            <h2>{cartoon.title}</h2>
            {cartoon.punchline && <p>{cartoon.punchline}</p>}
          </div>
          <div className="ni2-lightbox__nav">
            <button
              type="button"
              onClick={() => onIndex((index - 1 + items.length) % items.length)}
              aria-label="Previous cartoon"
            >
              <Icon name="chevronLeft" size={20} />
            </button>
            <span>
              {index + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => onIndex((index + 1) % items.length)}
              aria-label="Next cartoon"
            >
              <Icon name="chevronRight" size={20} />
            </button>
          </div>
        </div>

        <button
          type="button"
          className="ni2-btn ni2-btn--outline ni2-btn--sm ni2-lightbox__share"
          onClick={() => onShare(cartoon)}
        >
          <Icon name="share" size={16} />
          Share this panel
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function HomeV2() {
  const [filter, setFilter] = useState<GalleryTab>('All');
  const [sort, setSort] = useState<'new' | 'loved'>('new');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [lightboxItems, setLightboxItems] = useState<V2Cartoon[]>(V2_CARTOONS);
  const [apiHero, setApiHero] = useState<V2Cartoon[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [codIndex, setCodIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [reactions, setReactions] = useState<Record<string, ReactionState>>(
    () =>
      Object.fromEntries(
        V2_CARTOONS.map((c) => [
          c.id,
          { laugh: c.laughs, heart: c.hearts, mind: c.minds, mine: [] },
        ]),
      ),
  );

  const progress = useScrollProgress();

  const heroItems = useMemo(() => {
    const seen = new Set<string>();
    return [...apiHero, ...HERO_FALLBACK]
      .filter((cartoon) => {
        if (seen.has(cartoon.id)) return false;
        seen.add(cartoon.id);
        return true;
      })
      .slice(0, 3);
  }, [apiHero]);

  const items = useMemo(() => {
    const list = V2_CARTOONS.filter(
      (c) => filter === 'All' || c.tab === filter,
    );
    if (sort === 'loved') {
      return [...list].sort(
        (a, b) => b.laughs + b.hearts + b.minds - (a.laughs + a.hearts + a.minds),
      );
    }
    return list;
  }, [filter, sort]);

  useEffect(() => {
    let alive = true;
    fetchHeroCartoons(3)
      .then((items) => {
        if (alive && items.length > 0) setApiHero(items.map(heroFromApi));
      })
      .catch(() => {
        /* API unavailable — the hardcoded hero panels stay in place. */
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Scoped fonts + paper background, cleaned up on unmount.
  useEffect(() => {
    const id = 'ni2-fonts';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=Caveat:wght@500..700&family=Manrope:wght@400..800&display=swap';
      document.head.appendChild(link);
    }
    const previous = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#F1F3FF';
    return () => {
      document.getElementById(id)?.remove();
      document.body.style.backgroundColor = previous;
    };
  }, []);

  const openCartoon = (
    cartoon: V2Cartoon,
    items: V2Cartoon[] = V2_CARTOONS,
  ) => {
    setLightboxItems(items);
    const index = items.findIndex((c) => c.id === cartoon.id);
    setLightbox(index >= 0 ? index : 0);
  };

  const randomCartoon = () => {
    let next = codIndex;
    if (V2_CARTOONS.length > 1) {
      while (next === codIndex) {
        next = Math.floor(Math.random() * V2_CARTOONS.length);
      }
    }
    setCodIndex(next);
    scrollToId('daily');
  };

  const toggleReaction = (id: string, key: ReactionKey) => {
    setReactions((prev) => {
      const current = prev[id];
      const has = current.mine.includes(key);
      const next: ReactionState = {
        ...current,
        mine: has
          ? current.mine.filter((k) => k !== key)
          : [...current.mine, key],
      };
      next[key] = Math.max(0, current[key] + (has ? -1 : 1));
      return { ...prev, [id]: next };
    });
  };

  const shareCartoon = async (cartoon: V2Cartoon) => {
    const url = `${window.location.origin}/gallery`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${cartoon.title} — Near Insanity`,
          text: cartoon.punchline,
          url,
        });
        return;
      } catch {
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setToast('Link copied to clipboard');
    } catch {
      setToast('Could not copy the link');
    }
  };

  const chooseCategory = (next: GalleryTab) => {
    setFilter(next);
    scrollToId('cartoons');
  };

  const cartoonOfDay = V2_CARTOONS[codIndex % V2_CARTOONS.length];
  const codReactions = reactions[cartoonOfDay.id];

  return (
    <div className="ni2-root">
      <style>{NI2_CSS}</style>

      <div
        className="ni2-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <Header onSearch={() => setSearchOpen(true)} />

      <main>
        <Hero
          items={heroItems}
          onOpen={(cartoon) => openCartoon(cartoon, heroItems)}
        />
        <Ticker />
        <Business />

        <CartoonOfDay
          cartoon={cartoonOfDay}
          reactions={codReactions}
          onReact={toggleReaction}
          onRoll={randomCartoon}
          onOpen={openCartoon}
        />

        <section className="ni2-stats" aria-label="Near Insanity at a glance">
          <div className="ni2-shell ni2-stats__inner">
            {STATS.map((stat) => (
              <div className="ni2-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <Categories onCategory={chooseCategory} />

        <Gallery
          filter={filter}
          setFilter={setFilter}
          sort={sort}
          setSort={setSort}
          items={items}
          onOpen={openCartoon}
          onShare={shareCartoon}
        />

        <CaptionContest />
        <Campaigns />
        <TrustFaq />
        <Blog />
        <Newsletter />
      </main>

      <Footer />

      {lightbox !== null && (
        <Lightbox
          items={lightboxItems}
          index={lightbox}
          onIndex={setLightbox}
          onClose={() => setLightbox(null)}
          onShare={shareCartoon}
        />
      )}

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onPick={openCartoon}
      />

      {toast && (
        <div className="ni2-toast" role="status">
          <Icon name="check" size={16} strokeWidth={2.6} />
          {toast}
        </div>
      )}
    </div>
  );
}

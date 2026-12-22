/**
 * Shared primitives for the v2 concept: scroll reveals, small hooks, section
 * headings, and the rotating sticker badge. All motion respects
 * prefers-reduced-motion via CSS plus the useReducedMotion hook.
 */

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react';

/** True when the visitor asked the OS for reduced motion. */
export function useReducedMotion(): boolean {
  const [reduce, setReduce] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduce;
}

/** Page scroll progress, 0 → 1, throttled to animation frames. */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return progress;
}

/** True once the page has scrolled past `threshold` pixels. */
export function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

/**
 * Keep Tab focus inside an overlay and restore focus to the trigger on close.
 */
export function useFocusTrap(ref: RefObject<HTMLElement>, active: boolean) {
  useEffect(() => {
    if (!active) return;
    const el = ref.current;
    if (!el) return;
    const previous = document.activeElement as HTMLElement | null;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const focusable = Array.from(
        el.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => node.offsetParent !== null || node === document.activeElement);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      previous?.focus?.();
    };
  }, [ref, active]);
}

/** Lock body scrolling while an overlay is open. */
export function useLockBody(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [active]);
}

/** Fade-and-rise on first intersection. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`ni2-reveal${shown ? ' is-in' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/** Kicker + headline + blurb, used by every section. */
export function SectionHead({
  kicker,
  title,
  blurb,
  tone = 'ink',
  align = 'left',
}: {
  kicker: string;
  title: ReactNode;
  blurb?: string;
  tone?: 'ink' | 'cream';
  align?: 'left' | 'center';
}) {
  return (
    <Reveal
      className={`ni2-section-head ni2-section-head--${tone} ni2-section-head--${align}`}
    >
      <span className="ni2-kicker">{kicker}</span>
      <h2 className="ni2-section-head__title">{title}</h2>
      {blurb && <p className="ni2-section-head__blurb">{blurb}</p>}
    </Reveal>
  );
}

/** Rotating circular sticker. */
export function SpinBadge({
  text = 'NEW CARTOON EVERY FRIDAY • ',
  className = '',
}: {
  text?: string;
  className?: string;
}) {
  const id = useId().replace(/:/g, '');
  return (
    <div className={`ni2-spin ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path
            id={`spin-${id}`}
            d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
          />
        </defs>
        <text>
          <textPath href={`#spin-${id}`} startOffset="0">
            {text}
          </textPath>
        </text>
        <path
          d="M60 38l5.4 11.4L77 55l-11.6 5.6L60 72l-5.4-11.4L43 55l11.6-5.6z"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    </div>
  );
}

/** Duplicated-track marquee. Decorative by default. */
export function Marquee({
  children,
  duration = 32,
  reverse = false,
  className = '',
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={`ni2-marquee ${className}`} aria-hidden="true">
      <div
        className="ni2-marquee__track"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        <div className="ni2-marquee__group">{children}</div>
        <div className="ni2-marquee__group">{children}</div>
      </div>
    </div>
  );
}

/** Doodle placeholder panel used while a cartoon's artwork is in progress. */
export function PendingPanel({
  punchline,
  accent,
}: {
  punchline: string;
  accent: string;
}) {
  return (
    <div className={`ni2-pending ni2-pending--${accent}`}>
      <span className="ni2-pending__burst" aria-hidden="true">
        ?
      </span>
      <p className="ni2-pending__line">{punchline}</p>
      <span className="ni2-pending__tag">Art drop soon</span>
    </div>
  );
}

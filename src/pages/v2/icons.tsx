/**
 * Small inline icon set for the v2 concept — stroke icons on a 24px grid,
 * no icon library dependency. Every icon inherits currentColor.
 */

import type { ReactNode } from 'react';

export type IconName =
  | 'arrowRight'
  | 'arrowUpRight'
  | 'search'
  | 'menu'
  | 'close'
  | 'shuffle'
  | 'heart'
  | 'star'
  | 'share'
  | 'check'
  | 'plus'
  | 'minus'
  | 'chevronDown'
  | 'chevronLeft'
  | 'chevronRight'
  | 'play'
  | 'pause'
  | 'mail'
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'tiktok'
  | 'youtube'
  | 'pinterest'
  | 'x'
  | 'sparkle'
  | 'bolt'
  | 'shield'
  | 'download'
  | 'calendar'
  | 'quote'
  | 'briefcase'
  | 'ballot'
  | 'tornado'
  | 'cap'
  | 'coffee'
  | 'megaphone'
  | 'smile'
  | 'mind'
  | 'dice'
  | 'users'
  | 'globe'
  | 'flame'
  | 'monitor'
  | 'send'
  | 'clock'
  | 'tag'
  | 'layers';

const PATHS: Record<IconName, ReactNode> = {
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h10" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  shuffle: (
    <>
      <path d="M16 3h5v5" />
      <path d="M4 20 21 3" />
      <path d="M21 16v5h-5" />
      <path d="m15 15 6 6" />
      <path d="m4 4 5 5" />
    </>
  ),
  heart: (
    <path d="M12 20s-7-4.4-7-9.2A4 4 0 0 1 12 7a4 4 0 0 1 7 3.8C19 15.6 12 20 12 20z" />
  ),
  star: (
    <path d="m12 3 2.7 5.7 6.3.9-4.6 4.4 1.1 6.2-5.5-3-5.5 3 1.1-6.2L3 9.6l6.3-.9z" />
  ),
  share: (
    <>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.2 10.8 7.6-4.3" />
      <path d="m8.2 13.2 7.6 4.3" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  minus: <path d="M5 12h14" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronLeft: <path d="m15 18-6-6 6-6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  play: <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />,
  pause: (
    <>
      <path d="M9 5v14" />
      <path d="M15 5v14" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <path d="M15 8h-1.4A1.6 1.6 0 0 0 12 9.6V17" />
      <path d="M9.8 12.4h4.4" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 10.6V16" />
      <circle cx="8" cy="7.9" r="0.9" fill="currentColor" stroke="none" />
      <path d="M12 16v-3.1a1.9 1.9 0 0 1 3.8 0V16" />
    </>
  ),
  tiktok: (
    <>
      <path d="M14 4v9.5a4 4 0 1 1-3-3.9" />
      <path d="M14 4c.4 2.6 2 4.2 4.5 4.5" />
    </>
  ),
  youtube: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="4" />
      <path d="m11 9 4 3-4 3z" fill="currentColor" stroke="none" />
    </>
  ),
  pinterest: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 20c.8-1.6 1.5-3.7 1.9-5.5" />
      <path d="M10.2 13.6c-.6-2.4 1-4.6 3.2-4.6 1.9 0 3.1 1.2 3.1 3 0 2.3-1.2 4-3 4-1 0-1.7-.8-1.5-1.8" />
    </>
  ),
  x: (
    <>
      <path d="M4 4h4l12 16h-4z" />
      <path d="M20 4 4 20" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3l1.7 5L19 9.5l-5.3 1.7L12 16.5l-1.7-5.3L5 9.5 10.3 8z" />
      <path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z" />
    </>
  ),
  bolt: <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13z" />,
  shield: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.8-3.2 7.7-7.5 8.5-4.3-.8-7.5-3.7-7.5-8.5V6z" />
      <path d="m8.5 12 2.4 2.4 4.6-4.8" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 20h16" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
      <path d="M3 10h18" />
    </>
  ),
  quote: (
    <>
      <path d="M9 7H5.5A2.5 2.5 0 0 0 3 9.5V13h4.5A2.5 2.5 0 0 0 10 10.5V7" />
      <path d="M9 13c0 3-1.5 4.5-4 5" />
      <path d="M20 7h-3.5A2.5 2.5 0 0 0 14 9.5V13h4.5A2.5 2.5 0 0 0 21 10.5V7" />
      <path d="M20 13c0 3-1.5 4.5-4 5" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="3" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
      <path d="M3 12h18" />
    </>
  ),
  ballot: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="m8 12 2.5 2.5L16 9" />
    </>
  ),
  tornado: (
    <>
      <path d="M4 6h16" />
      <path d="M6 10h12" />
      <path d="M8 14h8" />
      <path d="M10 18h4" />
      <path d="M12 22h1" />
    </>
  ),
  cap: (
    <>
      <path d="m3 9 9-5 9 5-9 5z" />
      <path d="M7 11.5V16c0 1.7 10 1.7 10 0v-4.5" />
      <path d="M21 9v5" />
    </>
  ),
  coffee: (
    <>
      <path d="M5 8h11v6a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z" />
      <path d="M16 9h2.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M8 3v2" />
      <path d="M12 2v3" />
    </>
  ),
  megaphone: (
    <>
      <path d="M4 10v4a2 2 0 0 0 2 2h2l8 4V4L8 8H6a2 2 0 0 0-2 2z" />
      <path d="M18 9a3 3 0 0 1 0 6" />
    </>
  ),
  smile: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <path d="M9 9h.01" />
      <path d="M15 9h.01" />
    </>
  ),
  mind: (
    <>
      <path d="M12 3l1.7 5L19 9.5l-5.3 1.7L12 16.5l-1.7-5.3L5 9.5 10.3 8z" />
      <path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z" />
    </>
  ),
  dice: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="9" cy="9" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="9" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="9" cy="15" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="15" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
      <path d="M17 5.5a3.5 3.5 0 0 1 0 6.5" />
      <path d="M18.5 14.5c1.9.7 3 2.5 3 5.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" />
    </>
  ),
  flame: (
    <path d="M12 3s5 4 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 1.5-2 1-5 1-7.5z" />
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M9 20h6" />
      <path d="M12 16v4" />
    </>
  ),
  send: (
    <>
      <path d="M21 3 10.5 13.5" />
      <path d="M21 3l-6.5 18-4-8-8-4z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  tag: (
    <>
      <path d="M20.6 13.4 12 22l-9-9V4h9l8.6 8.6a1.4 1.4 0 0 1 0 2z" />
      <circle cx="7.5" cy="7.5" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </>
  ),
};

export function Icon({
  name,
  size = 20,
  strokeWidth = 1.8,
  className,
}: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}

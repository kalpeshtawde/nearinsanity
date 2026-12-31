/**
 * Data + image helpers for the Near Insanity concept preview (multi-page
 * demo rooted at /cartoon-preview). Frontend-only: no payment, signup,
 * referral tracking, or downloadable image generation.
 */

/** Where Bob's cartoon images live (public assets, served at this path). */
export const ART_BASE = '/art';

/** Image formats probed in order, so Bob can drop jpg, png, or webp files. */
export const EXTS = ['jpg', 'png', 'webp'] as const;
export type Ext = (typeof EXTS)[number];
export type Resolution = Ext | 'missing';

export interface Cartoon {
  id: string;
  title: string;
  tag: string;
  base: string; // path without extension — the loader probes jpg → png → webp
  alt: string;
  /** Absolute image URL from the gallery API; bypasses the local-file probe. */
  imageUrl?: string;
  /** True when the signed-in account already bought this cartoon. */
  owned?: boolean;
}

// The supplied cartoons. "Too Much to Dream" is the featured bedroom cartoon;
// the two rock-and-roll cartoons sit alongside it. The gallery layout scales
// to Bob's full 50-cartoon catalog — just add more entries to this array.
export const CARTOONS: Cartoon[] = [
  {
    id: 'too-much-to-dream',
    title: '“Too Much to Dream”',
    tag: 'Strange everyday moments',
    base: `${ART_BASE}/cartoon-too-much-to-dream`,
    alt: 'Bob Johnson cartoon, “Too Much to Dream”: a bedroom scene where an ordinary night of sleep turns into an absurd, overflowing dream.',
  },
  {
    id: 'rock-1',
    title: 'Rock ’n’ Roll Chaos #1',
    tag: 'Rock-and-roll chaos',
    base: `${ART_BASE}/cartoon-rock-1`,
    alt: 'Bob Johnson rock-and-roll cartoon #1: onstage pandemonium — amps, noise, and energy running wild.',
  },
  {
    id: 'rock-2',
    title: 'Rock ’n’ Roll Chaos #2',
    tag: 'Rock-and-roll chaos',
    base: `${ART_BASE}/cartoon-rock-2`,
    alt: 'Bob Johnson rock-and-roll cartoon #2: a second scene of stage-side chaos and loud, absurd rock-and-roll.',
  },
];

/** The pack sizes Bob sells. Single cartoons are sold at the list price. */
export const PACKS = [
  { size: 10, desc: 'Ten cartoons, your website engraved on every one.' },
  {
    size: 50,
    desc: 'Fifty credits — every panel in the catalog today, plus the ones still to come.',
  },
] as const;

/**
 * Single source of truth for pricing.
 *
 * A cartoon costs $20 and that price includes engraving the buyer's website on
 * the artwork — there is no separate URL charge, and no add-on to explain at
 * the invoice. Packs discount the cartoon, never the engraving:
 *   - 10-pack: $150  (list $200, saves $50, $15.00 a cartoon)
 *   - 50-pack: $500  (list $1,000, saves $500, $10.00 a cartoon)
 *
 * Credits count cartoons, not dollars: one credit buys one cartoon.
 */
export const PER_CARTOON_PRICE = 20;

/** Full retail per cartoon before pack discounts. Same $20; kept for copy. */
export const RETAIL_PER_CARTOON = 20;

/** A single cartoon bought on its own, engraving and license included. */
export const SINGLE_CARTOON_PRICE = PER_CARTOON_PRICE;

export interface PackPricing {
  size: number;
  /** One-time price in USD. Engraving and the commercial license are included. */
  price: number;
  /** size × PER_CARTOON_PRICE. */
  listPrice: number;
  /** listPrice − price. */
  saving: number;
  /** price ÷ size. */
  perCartoon: number;
  /** Credits granted — one per cartoon. */
  credits: number;
}

function packPricing(size: number, price: number): PackPricing {
  const listPrice = size * PER_CARTOON_PRICE;
  return {
    size,
    price,
    listPrice,
    saving: listPrice - price,
    perCartoon: price / size,
    credits: size,
  };
}

/** Per-pack pricing — every price surface reads from here. */
export const PACK_PRICING: Record<number, PackPricing> = {
  1: packPricing(1, SINGLE_CARTOON_PRICE),
  10: packPricing(10, 150),
  50: packPricing(50, 500),
};

/** Membership — Bob's monthly price, unchanged while the benefits are finalised. */
export const MEMBERSHIP_PRICE = 25;

export interface Offer {
  key: string; // 'cartoon' | 'packs/10' | 'packs/50' | 'membership'
  kind: 'single' | 'pack' | 'membership';
  label: string; // page heading
  offerName: string; // marketing name used in the offer list / panels
  href: string;
  size?: number; // pack size, for pack offers only
  blurb: string;
  price?: number;
  monthlyPrice?: number;
}

/** The four things Bob sells, in the order they should be offered. */
export const OFFERS: Offer[] = [
  {
    key: 'cartoon',
    kind: 'single',
    label: 'Single cartoon',
    offerName: 'Single Cartoon',
    href: '/cartoon',
    blurb:
      'One cartoon with your website engraved on it and the commercial license included.',
    price: SINGLE_CARTOON_PRICE,
  },
  {
    key: 'packs/10',
    kind: 'pack',
    label: '10-Cartoon Pack',
    offerName: '10-Cartoon Starter Pack',
    href: '/packs/10',
    size: 10,
    blurb: 'Ten cartoons — save $50 against the single price.',
    price: PACK_PRICING[10].price,
  },
  {
    key: 'packs/50',
    kind: 'pack',
    label: '50-Cartoon Pack',
    offerName: '50-Cartoon Agency Pack',
    href: '/packs/50',
    size: 50,
    blurb:
      'Fifty credits — every panel in the catalog today, plus the panels still to come. Save $500 against the single price.',
    price: PACK_PRICING[50].price,
  },
  {
    key: 'membership',
    kind: 'membership',
    label: 'Membership',
    offerName: 'All-Access Membership',
    href: '/membership',
    blurb: 'Every panel Bob has drawn, delivered to you every month.',
    monthlyPrice: MEMBERSHIP_PRICE,
  },
];

/** Fourth uploaded asset used in the fanned pack collages (the personalized
 * Thanksgiving frame with the plaque). */
export const THANKSGIVING_CARTOON: Cartoon = {
  id: 'thanksgiving-frame',
  title: 'Thanksgiving Frame',
  tag: 'Personalized',
  base: `${ART_BASE}/thanksgiving-frame`,
  alt: 'Bob Johnson’s framed Thanksgiving cartoon with a wooden plaque at the bottom.',
};

/** All four uploaded cartoon assets, cycled across the preview collages. */
export const COLLAGE_ASSETS: Cartoon[] = [
  CARTOONS[0],
  CARTOONS[1],
  CARTOONS[2],
  THANKSGIVING_CARTOON,
];

/** Resolved src for a cartoon given the current probe state. */
export function srcFor(cartoon: Cartoon, resolved: Record<string, Resolution>) {
  if (cartoon.imageUrl) return cartoon.imageUrl;
  const r = resolved[cartoon.id];
  if (!r || r === 'missing') return `${cartoon.base}.jpg`;
  return `${cartoon.base}.${r}`;
}

export function isMissing(cartoon: Cartoon, resolved: Record<string, Resolution>) {
  // API-backed cartoons always have a concrete URL — never "missing".
  return !cartoon.imageUrl && resolved[cartoon.id] === 'missing';
}

/** Advance the probe state for a failed image load (jpg → png → webp). */
export function advanceResolution(
  prev: Record<string, Resolution>,
  id: string,
): Record<string, Resolution> {
  const cur = prev[id];
  // No entry yet means the default .jpg probe is what just failed — advance
  // straight to the next candidate so the src actually changes.
  if (!cur) return { ...prev, [id]: EXTS[1] };
  const idx = cur === 'missing' ? -1 : EXTS.indexOf(cur);
  if (idx === -1 || idx >= EXTS.length - 1) {
    return { ...prev, [id]: 'missing' };
  }
  return { ...prev, [id]: EXTS[idx + 1] };
}
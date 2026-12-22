/**
 * Content for the parallel "v2" homepage concept (/v2).
 *
 * Deliberately independent from the live storefront data: this is a design
 * exploration for the client, so it can be reshaped or deleted without
 * touching the existing homepage, offers, or checkout.
 *
 * Artwork reuses the assets already in public/art. Panels without artwork yet
 * render as typographic placeholder panels instead of pretending art exists.
 */

import { ART_BASE } from '../cartoon-data';

export type Accent = 'lime' | 'magenta' | 'cyan' | 'violet' | 'pink' | 'mint';

export type GalleryTab =
  | 'All'
  | 'Everyday'
  | 'Workplace'
  | 'Politics'
  | 'Music';

export interface V2Cartoon {
  id: string;
  title: string;
  tag: string;
  tab: Exclude<GalleryTab, 'All'>;
  punchline: string;
  accent: Accent;
  date: string;
  src?: string;
  alt?: string;
  laughs: number;
  hearts: number;
  minds: number;
  /** True while the panel is a design placeholder rather than real artwork. */
  pending?: boolean;
}

export const V2_CARTOONS: V2Cartoon[] = [
  {
    id: 'too-much-to-dream',
    title: 'Too Much to Dream',
    tag: 'Everyday Life',
    tab: 'Everyday',
    punchline:
      '“I had too much to dream last night… and boy, do I have a headache.”',
    accent: 'violet',
    date: 'Dec 18',
    src: `${ART_BASE}/cartoon-too-much-to-dream.webp`,
    alt: 'A sleepy man clutches his head in bed while a winged toaster, a fish on a bicycle, and a polka-dot elephant float through his dream.',
    laughs: 908,
    hearts: 412,
    minds: 126,
  },
  {
    id: 'rock-1',
    title: 'Like a Rolling Stone',
    tag: 'Rock & Roll',
    tab: 'Music',
    punchline: '“How does it feel? Like a rolling stone.”',
    accent: 'cyan',
    date: 'Dec 11',
    src: `${ART_BASE}/cartoon-rock-1.webp`,
    alt: 'A wild rock-and-roll swirl with a guitar hero, a trophy, a record player, and a flying armchair.',
    laughs: 741,
    hearts: 530,
    minds: 208,
  },
  {
    id: 'rock-2',
    title: 'No Satisfaction',
    tag: 'Rock & Roll',
    tab: 'Music',
    punchline: '“I can’t get no satisfaction!”',
    accent: 'magenta',
    date: 'Dec 4',
    src: `${ART_BASE}/cartoon-rock-2.webp`,
    alt: 'A singer and guitarist spin out of a record while a neighbour yells and a man watches useless information on TV.',
    laughs: 655,
    hearts: 388,
    minds: 174,
  },
  {
    id: 'thanksgiving-frame',
    title: 'Nine Lives, One Pardon',
    tag: 'Holiday',
    tab: 'Everyday',
    punchline: '“Pardoned! Eight lives remaining.”',
    accent: 'mint',
    date: 'Nov 27',
    src: `${ART_BASE}/thanksgiving-frame.png`,
    alt: 'A crowned turkey receives a pardon at a Thanksgiving ceremony while a crowd celebrates and a chef looks on.',
    laughs: 512,
    hearts: 301,
    minds: 88,
  },
  {
    id: 'standup',
    title: 'The 9 A.M. Stand-Up',
    tag: 'Workplace',
    tab: 'Workplace',
    punchline: '“Let’s circle back to the thing we already decided.”',
    accent: 'lime',
    date: 'Coming Friday',
    laughs: 0,
    hearts: 0,
    minds: 0,
    pending: true,
  },
  {
    id: 'nothing-happened',
    title: 'Breaking: Nothing Happened',
    tag: 'Political Satire',
    tab: 'Politics',
    punchline: '“Sources confirm the news is mostly just a font choice.”',
    accent: 'pink',
    date: 'Coming Friday',
    laughs: 0,
    hearts: 0,
    minds: 0,
    pending: true,
  },
  {
    id: 'group-project',
    title: 'Group Project, Solo Edition',
    tag: 'School Humor',
    tab: 'Everyday',
    punchline: '“We split it evenly: I did everything, they did the vibes.”',
    accent: 'cyan',
    date: 'Coming Friday',
    laughs: 0,
    hearts: 0,
    minds: 0,
    pending: true,
  },
  {
    id: 'reply-all',
    title: 'Reply All: The Apocalypse',
    tag: 'Business Humor',
    tab: 'Workplace',
    punchline: '“One email. Forty replies. Zero information.”',
    accent: 'mint',
    date: 'Coming Friday',
    laughs: 0,
    hearts: 0,
    minds: 0,
    pending: true,
  },
];

export const GALLERY_TABS: GalleryTab[] = [
  'All',
  'Everyday',
  'Workplace',
  'Politics',
  'Music',
];

export interface Category {
  name: string;
  blurb: string;
  count: number;
  filter: GalleryTab;
  accent: Accent;
  icon: 'briefcase' | 'ballot' | 'tornado' | 'cap' | 'megaphone' | 'coffee';
}

export const CATEGORIES: Category[] = [
  {
    name: 'Workplace Humor',
    blurb: 'Meetings, managers, and the 4 p.m. “quick sync.”',
    count: 14,
    filter: 'Workplace',
    accent: 'lime',
    icon: 'briefcase',
  },
  {
    name: 'Political Satire',
    blurb: 'Equal-opportunity poking at the people in charge.',
    count: 9,
    filter: 'Politics',
    accent: 'magenta',
    icon: 'ballot',
  },
  {
    name: 'Absurd Humor',
    blurb: 'Non-sequiturs, flying toasters, and glorious nonsense.',
    count: 11,
    filter: 'All',
    accent: 'violet',
    icon: 'tornado',
  },
  {
    name: 'School Humor',
    blurb: 'Group projects, pop quizzes, and cafeteria politics.',
    count: 5,
    filter: 'Everyday',
    accent: 'cyan',
    icon: 'cap',
  },
  {
    name: 'Business Humor',
    blurb: 'Brands, buzzwords, and the eternal reply-all.',
    count: 6,
    filter: 'Workplace',
    accent: 'mint',
    icon: 'megaphone',
  },
  {
    name: 'Everyday Life',
    blurb: 'Small moments that are quietly, hilariously unhinged.',
    count: 5,
    filter: 'Everyday',
    accent: 'pink',
    icon: 'coffee',
  },
];

export interface Campaign {
  day: string;
  title: string;
  blurb: string;
  accent: Accent;
}

export const CAMPAIGNS: Campaign[] = [
  {
    day: 'MON',
    title: 'Monday Madness',
    blurb: 'A fresh absurd panel to ruin your Monday meeting — in a good way.',
    accent: 'lime',
  },
  {
    day: 'WED',
    title: 'Caption Challenge',
    blurb: 'Write the punchline for a captionless panel. Winner gets the glory.',
    accent: 'cyan',
  },
  {
    day: 'FRI',
    title: 'Funny Friday',
    blurb: 'The week’s best cartoon, straight to your inbox before lunch.',
    accent: 'magenta',
  },
  {
    day: 'WK',
    title: 'Cartoon of the Week',
    blurb: 'Vote for the panel that made you snort. It goes on the wall.',
    accent: 'violet',
  },
  {
    day: 'MO',
    title: 'Monthly Collection',
    blurb: 'A themed bundle, hand-picked by Bob and sold as one pack.',
    accent: 'mint',
  },
];

export interface BlogPost {
  title: string;
  category: string;
  read: string;
  blurb: string;
  accent: Accent;
  art: 'dots' | 'rays' | 'waves';
}

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Why Humor Makes Marketing More Effective',
    category: 'Strategy',
    read: '6 min read',
    blurb:
      'Funny gets remembered. Here’s what the research says about laughter, recall, and buying decisions.',
    accent: 'lime',
    art: 'dots',
  },
  {
    title: 'How Cartoons Help Businesses Stand Out',
    category: 'Branding',
    read: '5 min read',
    blurb:
      'A visual joke cuts through a feed of stock photos. A practical guide to building a cartoon voice.',
    accent: 'magenta',
    art: 'rays',
  },
  {
    title: 'The Power of Absurd Humor',
    category: 'Culture',
    read: '4 min read',
    blurb:
      'Why flying toasters and polka-dot elephants stick in the brain longer than another clever headline.',
    accent: 'violet',
    art: 'waves',
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'Can I use the cartoons commercially?',
    a: 'Yes. Packs include a commercial license for social posts, email newsletters, websites, ads, presentations, and print. You can put them in front of customers without extra paperwork.',
  },
  {
    q: 'Can you put my website on the artwork?',
    a: 'That’s the signature move. Bob engraves your web address on the wooden plaque inside the cartoon, priced per cartoon by pack tier. Send your URL when you order.',
  },
  {
    q: 'What do I actually receive?',
    a: 'Full-resolution digital files without watermarks, sized for both screens and print, delivered as a download link as soon as your order is confirmed.',
  },
  {
    q: 'How often do new cartoons land?',
    a: 'A new panel drops every Friday. The gallery is updated first, then the weekly email goes out with the latest one and the occasional behind-the-scenes sketch.',
  },
  {
    q: 'Can I request a custom cartoon?',
    a: 'Bob takes a small number of custom commissions each month. Call or email with the idea, the use case, and your deadline, and he’ll tell you honestly whether it’s a fit.',
  },
];

export const STATS = [
  { value: '50+', label: 'cartoons in the catalog' },
  { value: 'Fri', label: 'new panel every week' },
  { value: '$1', label: 'per cartoon in packs' },
  { value: '24/7', label: 'commercial license' },
];

export const CONTACT = {
  name: 'Bob Johnson',
  phone: '760-576-9018',
  phoneHref: 'tel:+17605769018',
  email: 'beachside11@cox.net',
};

export const SOCIALS: {
  name: string;
  icon: 'instagram' | 'tiktok' | 'youtube' | 'pinterest' | 'x';
}[] = [
  { name: 'Instagram', icon: 'instagram' },
  { name: 'TikTok', icon: 'tiktok' },
  { name: 'YouTube', icon: 'youtube' },
  { name: 'Pinterest', icon: 'pinterest' },
  { name: 'X', icon: 'x' },
];

/** Sample captions for the caption-contest demo (preview only). */
export const SAMPLE_CAPTIONS = [
  { author: 'Dana R.', text: '“My boss said ‘think outside the box.’ So I left.”', votes: 41 },
  { author: 'Miguel S.', text: '“This meeting could have been a nap.”', votes: 37 },
  { author: 'Priya K.', text: '“I’m not late, the meeting started early.”', votes: 28 },
];

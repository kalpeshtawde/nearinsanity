import type { Accent } from './data';

/** A single piece of article copy, rendered in order. */
export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  read: string;
  date: string;
  dateTime: string;
  blurb: string;
  accent: Accent;
  art: 'dots' | 'rays' | 'waves';
  body: BlogBlock[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'why-humor-makes-marketing-more-effective',
    title: 'Why Humor Makes Marketing More Effective',
    category: 'Strategy',
    read: '6 min read',
    date: 'December 18, 2026',
    dateTime: '2026-12-18',
    blurb:
      'Funny gets remembered. Here’s what the research says about laughter, recall, and buying decisions.',
    accent: 'lime',
    art: 'dots',
    body: [
      {
        type: 'p',
        text: 'Every marketing team says it wants to be memorable. Very few are willing to be funny. That is a strange gap, because the two things are closer than most brand guidelines admit.',
      },
      { type: 'h2', text: 'The memory trick you cannot buy' },
      {
        type: 'p',
        text: 'Humor is a compression algorithm for ideas. A joke has to carry a setup, a turn, and a payoff in a few seconds, which means the brain has to do real work to get it. That work is the point. Psychologists call it an elaboration effect: information we actively process sticks better than information we merely receive.',
      },
      {
        type: 'p',
        text: 'Put plainly, a chart tells you a number. A cartoon about that number makes you reconstruct the number yourself, and the reconstruction is what you remember a week later.',
      },
      {
        type: 'quote',
        text: 'A joke is a handle. It gives a stranger something to hold on to while the point sinks in.',
      },
      { type: 'h2', text: 'Laughter lowers the guard' },
      {
        type: 'p',
        text: 'Most ads ask for attention and trust at the same time, which is a hard sell from a stranger. Humor changes the terms of the exchange. When something makes us laugh, we relax the critical posture we keep up for sales pitches. The message arrives while the defenses are down.',
      },
      {
        type: 'p',
        text: 'That is why the funniest brands tend to have the shortest path from stranger to fan. They are not winning on budget. They are winning on permission.',
      },
      { type: 'h2', text: 'The line between funny and forgettable' },
      {
        type: 'p',
        text: 'Not all humor earns the same return. A pun gets a groan and leaves. A joke that is only funny because it is crude borrows attention from the brand and pays it back with interest. The humor that sells is specific: it names a real frustration the customer recognizes, then hands them a way to laugh at it.',
      },
      {
        type: 'ul',
        items: [
          'Specific beats clever. “Monday again” is wallpaper. “The 9 a.m. meeting that could have been an email” is a shared memory.',
          'The brand should be in on the joke, not the butt of it. Punch sideways at the situation, never down at the customer.',
          'One idea per panel. If the joke needs a second read to land, it is not a joke yet.',
        ],
      },
      { type: 'h2', text: 'A three-question test before you post' },
      { type: 'p', text: 'Run every gag through this before it goes live:' },
      {
        type: 'ul',
        items: [
          'Would a customer recognize this moment from their own week?',
          'Does the laugh point at the situation, not at a person or a group?',
          'If we removed the logo, would the joke still work, and would people still know it was ours?',
        ],
      },
      {
        type: 'p',
        text: 'Three yeses is a green light. Two is a rewrite. One means the joke is doing something else, and it will probably cost more attention than it earns.',
      },
      { type: 'h2', text: 'Start smaller than feels comfortable' },
      {
        type: 'p',
        text: 'The safest place to test humor is the place with the least to lose: a caption, a newsletter footer, a single panel on a Tuesday. Ship it, watch what gets forwarded, and let the audience tell you where the line is. Cartoons are useful here because they are cheap to make and easy to retire.',
      },
      {
        type: 'p',
        text: 'Being funny is not a personality the brand has to adopt all at once. It is a habit of noticing the absurd thing everyone else is politely ignoring, and saying it out loud in a form people can pass along.',
      },
    ],
  },
  {
    slug: 'how-cartoons-help-businesses-stand-out',
    title: 'How Cartoons Help Businesses Stand Out',
    category: 'Branding',
    read: '5 min read',
    date: 'December 11, 2026',
    dateTime: '2026-12-11',
    blurb:
      'A visual joke cuts through a feed of stock photos. A practical guide to building a cartoon voice.',
    accent: 'magenta',
    art: 'rays',
    body: [
      {
        type: 'p',
        text: 'Scroll through any feed for sixty seconds. Count how many images could have come from any company on earth. That is the problem a cartoon solves.',
      },
      { type: 'h2', text: 'The feed is a wall of stock photos' },
      {
        type: 'p',
        text: 'Stock photography is efficient and completely anonymous. The smiling team in the glass conference room has appeared in ten thousand campaigns, and the audience has learned to see through it in the time it takes to flick a thumb.',
      },
      {
        type: 'p',
        text: 'A hand-drawn panel interrupts that pattern. It does not look like an ad unit, so the eye stops before the brain has decided to skip it.',
      },
      { type: 'h2', text: 'A cartoon is a signature, not a decoration' },
      {
        type: 'p',
        text: 'The brands that stick around in memory have a recognizable visual voice: a typeface, a palette, a shape language, a way of framing a joke. A cartoon can be all four at once, and it scales down to a square thumbnail better than a photograph does.',
      },
      {
        type: 'p',
        text: 'The trick is consistency. One cartoon is a novelty. Twenty cartoons with the same line weight, the same colors, and the same point of view is a brand.',
      },
      {
        type: 'quote',
        text: 'You are not buying an image. You are buying a way of seeing that people recognize before they read the caption.',
      },
      { type: 'h2', text: 'Build the voice in three moves' },
      {
        type: 'ul',
        items: [
          'Pick a cast. Recurring characters — the over-caffeinated founder, the dog in the boardroom — do more for recognition than any single great panel.',
          'Pick a palette. Two or three colors, used every time, so a post is identifiable at thumbnail size.',
          'Pick a target. Decide which absurdity you are about: office life, parenting, politics, small business. Range reads as randomness.',
        ],
      },
      { type: 'h2', text: 'Put your website on the artwork' },
      {
        type: 'p',
        text: 'The signature move at Near Insanity is engraving your web address on the wooden plaque inside the cartoon. It is a small thing with an outsized effect: it turns an image people want to share into a piece of signage that travels with it.',
      },
      {
        type: 'p',
        text: 'That matters in a world where a funny image gets screenshotted, reposted, and forwarded with the credit stripped out. A cartoon with the URL drawn into the scene keeps working after the caption is gone.',
      },
      { type: 'h2', text: 'How often is often enough' },
      {
        type: 'p',
        text: 'Once a week is plenty. Frequency matters less than rhythm — the audience needs to know when to expect you more than they need volume. A Friday panel builds a small appointment in someone’s week, and appointments are worth more than impressions.',
      },
      {
        type: 'p',
        text: 'Start with one panel a week for a quarter. If people begin forwarding them unprompted, you have found your voice. If they do not, the panels are cheap enough to change course without a rebrand.',
      },
    ],
  },
  {
    slug: 'the-power-of-absurd-humor',
    title: 'The Power of Absurd Humor',
    category: 'Culture',
    read: '4 min read',
    date: 'December 4, 2026',
    dateTime: '2026-12-04',
    blurb:
      'Why flying toasters and polka-dot elephants stick in the brain longer than another clever headline.',
    accent: 'violet',
    art: 'waves',
    body: [
      {
        type: 'p',
        text: 'There is a toaster with wings somewhere in the back of your memory. You may not know why, and that is exactly the point.',
      },
      { type: 'h2', text: 'Absurdity is a pattern break' },
      {
        type: 'p',
        text: 'The brain is a prediction machine. It spends most of its energy guessing what comes next and rewards itself when the guess is right. Absurdity is a guess that is wrong in a way that is safe — a toaster that flies, an elephant in polka dots, a business meeting conducted entirely in interpretive dance.',
      },
      {
        type: 'p',
        text: 'Because the prediction fails, the event gets flagged for storage. The brain files it under “unusual, remember this,” which is a shelf most marketing never reaches.',
      },
      { type: 'h2', text: 'Why it sticks longer than clever' },
      {
        type: 'p',
        text: 'A clever line can be admired and immediately forgotten; admiration is a closed loop. An absurd image leaves a loose end. The mind keeps returning to it, trying to resolve the mismatch, and every return is another impression you did not pay for.',
      },
      {
        type: 'quote',
        text: 'A clever line is finished when you get it. An absurd image is finished only when you stop thinking about it.',
      },
      { type: 'h2', text: 'Where absurdity goes wrong' },
      {
        type: 'p',
        text: 'Absurdity fails when it is random instead of specific. Random is noise; absurd is a familiar thing with one impossible detail. The toaster works because toasters are boring. Put wings on something nobody has opinions about and the joke evaporates.',
      },
      {
        type: 'ul',
        items: [
          'Keep one foot in reality. The setting should be ordinary; the twist should be impossible.',
          'Let the caption carry the logic. The image provides the surprise; the words explain why it makes sense.',
          'Do not explain twice. If the caption and the drawing both tell the joke, the audience has nothing to do.',
        ],
      },
      { type: 'h2', text: 'Steal the structure, not the joke' },
      {
        type: 'p',
        text: 'You do not need a new species of absurdity every week. Most strong panels reuse a handful of structures: the impossible upgrade, the literal interpretation, the wrong expert, the meeting that should not exist. Learn the shapes and you can fill them with whatever your audience is living through this month.',
      },
      { type: 'h2', text: 'A weekly absurdity habit' },
      {
        type: 'p',
        text: 'Keep a note on your phone. Every time something in your day is quietly ridiculous — the printer that only works when threatened, the calendar invite with fourteen attendees and no agenda — write it down. By Friday you will have three candidates for a panel.',
      },
      {
        type: 'p',
        text: 'That is the whole practice: notice, exaggerate by one degree, and let people laugh at the thing they were already complaining about.',
      },
    ],
  },
];

/** Look up a post by its URL slug. */
export function findPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

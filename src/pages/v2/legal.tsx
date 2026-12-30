/**
 * Privacy and refund policy at /privacy — the destination for the footer's
 * "Privacy & refunds" link. Written as data so Bob can edit wording without
 * touching layout, and rendered with the same chrome + `.ni2-*` design system
 * as the blog routes.
 */

import { useEffect, type ReactNode } from 'react';
import { Footer, Header } from './chrome';
import { Icon } from './icons';
import { Reveal } from './ui';
import { CONTACT } from './data';
import { NI2_CSS } from './styles';

const UPDATED = 'December 26, 2026';

/** Scoped fonts + paper background, matching the blog routes. */
function useLegalChrome() {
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
}

const EMAIL = <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>;
const PHONE = <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>;

type Block =
  | { t: 'p'; text: ReactNode }
  | { t: 'list'; items: ReactNode[] }
  | { t: 'table'; rows: { label: string; text: ReactNode }[] }
  | { t: 'note'; text: ReactNode };

interface PolicySection {
  id: string;
  number: number;
  title: string;
  short: string;
  blocks: Block[];
}

/* ------------------------------------------------------------------ */
/* Part 1 — Privacy                                                    */
/* ------------------------------------------------------------------ */

const PRIVACY: PolicySection[] = [
  {
    id: 'who-we-are',
    number: 1,
    title: 'Who we are',
    short: 'Who we are',
    blocks: [
      {
        t: 'p',
        text: 'Near Insanity Digital Cartoons (“Near Insanity”, “we”, “us”) is an independent cartoon studio run by Bob Johnson in the United States. We operate nearinsanity.com and we are the seller for every cartoon pack, membership, commission, and download bought on it. This policy covers this website and everything sold through it.',
      },
      {
        t: 'p',
        text: (
          <>
            Privacy questions, data requests, and refund requests all go to the
            same place: {EMAIL} or {PHONE}.
          </>
        ),
      },
    ],
  },
  {
    id: 'what-we-collect',
    number: 2,
    title: 'What we collect',
    short: 'What we collect',
    blocks: [
      {
        t: 'table',
        rows: [
          {
            label: 'Account',
            text: 'Your email address and password. Passwords are stored as a one-way hash — we cannot read them. Needed to sign you in and hold your credits.',
          },
          {
            label: 'Orders and credits',
            text: 'Which cartoons you selected, whether you added your website for engraving, the address you typed, your credit balance, and a ledger of every credit granted or spent.',
          },
          {
            label: 'Payments',
            text: 'Handled by Stripe. We see a payment confirmation, the amount and currency, the card brand and last four digits, and the billing email. We never receive or store your full card number, expiry date, or security code.',
          },
          {
            label: 'Newsletter',
            text: 'The email address you give us if you sign up for the Friday email.',
          },
          {
            label: 'Messages',
            text: 'What you send us by email or phone, kept so we can answer and remember the conversation.',
          },
          {
            label: 'Chat widget',
            text: 'The site loads a Dropchat chat widget. Messages you type there, and the basic technical data that comes with them, are processed by Dropchat.',
          },
          {
            label: 'Technical data',
            text: 'IP address, browser and device type, pages viewed, referring link, and approximate location derived from your IP. Logged by our hosting provider for security, fraud prevention, and uptime.',
          },
          {
            label: 'Stored on your device',
            text: 'A sign-in token, your current cartoon selection, and small interface preferences. No advertising trackers.',
          },
        ],
      },
      {
        t: 'note',
        text: 'We do not ask for — and do not want — sensitive information such as health data, government ID numbers, or precise location. Please do not send it to us.',
      },
    ],
  },
  {
    id: 'how-we-use-it',
    number: 3,
    title: 'How we use it',
    short: 'How we use it',
    blocks: [
      {
        t: 'list',
        items: [
          'Take payment, grant credits, and deliver your downloads.',
          'Keep your credit balance and order history accurate.',
          'Issue refunds and answer support questions.',
          'Send the Friday newsletter — only if you asked for it.',
          'Detect fraud, abuse, and duplicate accounts.',
          'Keep the site secure, fix bugs, and understand which pages are useful.',
          'Meet tax, accounting, and legal obligations.',
        ],
      },
      {
        t: 'p',
        text: 'We do not sell your personal information, and we do not share it for cross-context behavioral advertising. There are no advertising networks, tracking pixels, or data brokers on this site.',
      },
    ],
  },
  {
    id: 'legal-bases',
    number: 4,
    title: 'Legal bases (EEA and UK)',
    short: 'Legal bases',
    blocks: [
      {
        t: 'table',
        rows: [
          {
            label: 'Contract',
            text: 'Processing your order, holding your credits, delivering files, and handling refunds.',
          },
          {
            label: 'Legitimate interests',
            text: 'Keeping the site secure and working, preventing fraud, and improving the storefront. We balance these against your rights and expectations.',
          },
          {
            label: 'Consent',
            text: 'The newsletter and any non-essential storage. You can withdraw at any time.',
          },
          {
            label: 'Legal obligation',
            text: 'Tax, accounting, and consumer-protection records.',
          },
        ],
      },
    ],
  },
  {
    id: 'who-we-share-it-with',
    number: 5,
    title: 'Who we share it with',
    short: 'Who we share it with',
    blocks: [
      {
        t: 'list',
        items: [
          'Stripe — payments, receipts, refunds, and fraud screening.',
          'Dropchat — the chat widget embedded on this site.',
          'Our hosting and database provider — serving the site and storing order data.',
          'Our email provider — order receipts and the newsletter.',
          'Google Fonts — serving the typefaces. The font request includes your IP address and browser, but sets no cookies for this site.',
          'Professional advisers and authorities, only when the law requires it or to establish or defend a legal claim.',
        ],
      },
      {
        t: 'p',
        text: 'Each of these receives only what it needs for its job, and each is bound by its own contract to protect it. If Near Insanity is ever sold, customer records may transfer to the buyer under the same promises in this policy.',
      },
    ],
  },
  {
    id: 'cookies',
    number: 6,
    title: 'Cookies and local storage',
    short: 'Cookies & storage',
    blocks: [
      {
        t: 'p',
        text: 'We keep this short on purpose. There are no advertising cookies and no third-party analytics that follow you around the web.',
      },
      {
        t: 'table',
        rows: [
          {
            label: 'Sign-in token',
            text: 'Keeps you signed in between visits. Essential. Cleared when you sign out.',
          },
          {
            label: 'Cart selection',
            text: 'Remembers which cartoons you have picked while you browse. Essential for checkout.',
          },
          {
            label: 'Preferences',
            text: 'Small interface settings, such as a dismissed banner.',
          },
          {
            label: 'Dropchat',
            text: 'The chat widget may set its own storage so a conversation survives a page reload.',
          },
        ],
      },
      {
        t: 'p',
        text: 'You can clear or block this storage in your browser settings. Blocking the first two stops sign-in and checkout from working, but the gallery still will.',
      },
    ],
  },
  {
    id: 'retention',
    number: 7,
    title: 'How long we keep it',
    short: 'How long we keep it',
    blocks: [
      {
        t: 'table',
        rows: [
          {
            label: 'Account and credits',
            text: 'While your account is open, then up to 30 days after you ask us to delete it.',
          },
          {
            label: 'Orders and payments',
            text: 'Seven years, because tax and accounting rules require it. These records keep the amount and order number, not your card details.',
          },
          {
            label: 'Newsletter email',
            text: 'Until you unsubscribe, plus a short suppression record so we do not add you back by accident.',
          },
          {
            label: 'Support messages',
            text: 'Up to three years, so we can pick up an old conversation.',
          },
          {
            label: 'Server logs',
            text: '30 to 90 days, then deleted or aggregated.',
          },
        ],
      },
    ],
  },
  {
    id: 'security',
    number: 8,
    title: 'How we protect it',
    short: 'How we protect it',
    blocks: [
      {
        t: 'list',
        items: [
          'The site runs over HTTPS end to end.',
          'Passwords are hashed, never stored in readable form.',
          'Card data goes straight to Stripe and never touches our servers.',
          'Database access is limited to Bob and the developer who maintains the site, with individual credentials.',
          'Backups are encrypted and kept for a limited window.',
        ],
      },
      {
        t: 'p',
        text: 'No system is perfect. If you spot a security problem, email us and we will fix it — please do not test it against other customers’ data. If a breach ever affects your information, we will tell you and the relevant authorities as the law requires.',
      },
    ],
  },
  {
    id: 'your-rights',
    number: 9,
    title: 'Your rights and choices',
    short: 'Your rights',
    blocks: [
      { t: 'p', text: 'Wherever you live, you can ask us to:' },
      {
        t: 'list',
        items: [
          'Show you a copy of the personal information we hold about you.',
          'Correct anything that is wrong.',
          'Delete your account and the data attached to it.',
          'Give you a portable copy in a common, machine-readable format.',
          'Stop marketing email — one click in any newsletter, or just tell us.',
          'Object to processing we base on legitimate interests.',
        ],
      },
      {
        t: 'p',
        text: (
          <>
            Email {EMAIL} with the request and the address on your account. We
            will confirm we are talking to the right person, then respond within
            30 days. Deletion removes your account, credits, and newsletter
            subscription; we keep only the order records we are legally required
            to keep, stripped of anything we do not need.
          </>
        ),
      },
    ],
  },
  {
    id: 'california',
    number: 10,
    title: 'California privacy rights',
    short: 'California rights',
    blocks: [
      {
        t: 'p',
        text: 'If you live in California, the CCPA/CPRA gives you the right to know what we collect and why, to delete it, to correct it, to opt out of sale or sharing (we do neither), and to limit the use of sensitive personal information (we collect none). You also have the right not to be treated differently for exercising these rights — a pack costs the same either way.',
      },
      {
        t: 'p',
        text: 'You may use an authorized agent; we may ask for proof of authorization. We respond within 45 days and will tell you if we need the extra 45-day extension.',
      },
    ],
  },
  {
    id: 'children',
    number: 11,
    title: 'Children',
    short: 'Children',
    blocks: [
      {
        t: 'p',
        text: 'Near Insanity is meant for adults buying cartoons for work and for themselves. It is not directed to children, and we do not knowingly collect information from anyone under 13 (under 16 in the EEA and UK). If a child in your care has created an account, email us and we will delete it along with any credits on it.',
      },
    ],
  },
  {
    id: 'transfers-and-changes',
    number: 12,
    title: 'International visitors and changes',
    short: 'Transfers & changes',
    blocks: [
      {
        t: 'p',
        text: 'We are based in the United States and process data there. If you are in the EEA, UK, or Switzerland, transfers rely on the European Commission’s Standard Contractual Clauses or an equivalent safeguard, and you can ask for a copy. Elsewhere, your local law may give you additional rights, which we honor.',
      },
      {
        t: 'p',
        text: 'When this policy changes we update the date at the top. If a change is material — a new category of data, a new processor, a different refund window — we will say so at the top of this page and email account holders before it takes effect.',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Part 2 — Refunds                                                    */
/* ------------------------------------------------------------------ */

const REFUNDS: PolicySection[] = [
  {
    id: 'what-you-are-buying',
    number: 13,
    title: 'What you are buying',
    short: 'What you are buying',
    blocks: [
      {
        t: 'p',
        text: 'Every product on this site is a digital file. Nothing is shipped; downloads are available as soon as your payment is confirmed.',
      },
      {
        t: 'list',
        items: [
          'Packs — 10, 20, 30, or 50 credits. One credit buys one cartoon at full resolution, without a watermark.',
          'Engraving — an optional add-on that prints your website address on the cartoon’s plaque. Priced per cartoon by pack tier, and applied by hand.',
          'Membership — $25 per month, billed monthly, adding fresh credits each month.',
          'Custom commissions — quoted separately and agreed by email before any drawing starts.',
        ],
      },
      {
        t: 'p',
        text: 'Prices are in US dollars. Sales tax, VAT, or GST is added at checkout where the law requires it.',
      },
    ],
  },
  {
    id: 'unused-credits',
    number: 14,
    title: 'The 14-day guarantee on unused credits',
    short: '14-day guarantee',
    blocks: [
      {
        t: 'p',
        text: 'If you change your mind, you have 14 days from purchase to get a full refund on a pack — as long as none of the credits from that pack have been spent. We check the credit ledger, so this is quick.',
      },
      {
        t: 'list',
        items: [
          'Refunds go back to the original payment method.',
          'The credits from the refunded pack are removed from your account.',
          'Partially used packs are refunded for the unused remainder: buy a 10-pack, use 4 credits, and within 14 days we can refund the price of the other 6.',
        ],
      },
      {
        t: 'p',
        text: 'After 14 days, unspent credits stay in your account and do not expire — they simply are not refundable for cash.',
      },
    ],
  },
  {
    id: 'keep-the-cartoons',
    number: 15,
    title: 'The keep-the-cartoons guarantee',
    short: 'Keep-the-cartoons guarantee',
    blocks: [
      {
        t: 'p',
        text: 'If your next post using a Near Insanity cartoon does not get more comments than your usual stock photo, email Bob within 30 days and he will refund that order in full. You keep the cartoons and you keep the license to use them.',
      },
      {
        t: 'p',
        text: 'This is the one case where a downloaded cartoon is refunded. It sits on top of the 14-day guarantee on unused credits, not instead of it.',
      },
      {
        t: 'p',
        text: 'Refunds go back to the original payment method, usually within 5–10 business days. If we got something wrong with a file, we fix it or refund it whether or not it was downloaded — see the next section.',
      },
    ],
  },
  {
    id: 'problems-with-files',
    number: 16,
    title: 'If something is wrong with your files',
    short: 'Faulty files',
    blocks: [
      { t: 'p', text: 'Email us within 30 days of the order if:' },
      {
        t: 'list',
        items: [
          'The file will not open, or is corrupt.',
          'You received a different cartoon from the one you selected.',
          'The resolution or format is not what the site promised.',
          'You were charged twice for the same order.',
        ],
      },
      {
        t: 'p',
        text: 'We will send a corrected file within one business day. If we cannot fix it, you choose: a replacement credit or a full refund for that cartoon.',
      },
    ],
  },
  {
    id: 'engraving',
    number: 17,
    title: 'The engraving is included',
    short: 'Engraving add-on',
    blocks: [
      {
        t: 'p',
        text: 'Engraving your website on the artwork is part of the price — there is no add-on to buy. We engrave exactly the address you type at checkout, so check it before you pay. If we print something different from what you entered, we will redo it free.',
      },
      {
        t: 'p',
        text: 'If you spot a typo in the address you entered, tell us within 7 days of the order and we will re-engrave it once at no charge.',
      },
    ],
  },
  {
    id: 'membership',
    number: 18,
    title: 'Membership and cancellations',
    short: 'Membership',
    blocks: [
      {
        t: 'p',
        text: 'Membership is $25 per month and renews automatically until you cancel.',
      },
      {
        t: 'list',
        items: [
          'Cancel any time from your account or by emailing us — no phone call, no retention script.',
          'Your membership stays active until the end of the period you already paid for.',
          'We do not prorate partial months, and we do not refund a month whose credits have been used.',
          'Cancel within 7 days of your first payment without spending any membership credits and we refund that payment in full.',
          'Credits you have already been granted stay in your account after you cancel, and do not expire.',
          'If we ever raise the price, we will tell you at least 30 days before it applies to you.',
        ],
      },
    ],
  },
  {
    id: 'failed-payments',
    number: 19,
    title: 'Failed payments, duplicates, and chargebacks',
    short: 'Billing problems',
    blocks: [
      {
        t: 'p',
        text: 'If a renewal fails, we email you and retry for a few days. Update your card and everything picks up where it left off — nothing is deleted.',
      },
      {
        t: 'p',
        text: 'If you see a charge you do not recognize, contact us before calling your bank. Duplicate charges are refunded in full, usually within 5–10 business days once the bank posts it.',
      },
      {
        t: 'p',
        text: 'A chargeback freezes the credits and the commercial license tied to that order while it is investigated. If the chargeback is resolved in your favor we restore everything; if it is not, the order is treated as unpaid and the license for those cartoons ends.',
      },
    ],
  },
  {
    id: 'how-to-request',
    number: 20,
    title: 'How to request a refund',
    short: 'How to request',
    blocks: [
      {
        t: 'p',
        text: (
          <>
            Email {EMAIL} with the address you ordered with, the order date, and
            what went wrong. Or call {PHONE} and leave a message — we call back.
          </>
        ),
      },
      {
        t: 'list',
        items: [
          'We reply within 2 business days.',
          'Approved refunds are issued to the original payment method; banks usually post them within 5–10 business days.',
          'Refunds are in the original currency and amount. We do not deduct fees.',
          'We cannot refund to a different card or account than the one that paid.',
        ],
      },
    ],
  },
  {
    id: 'statutory-rights',
    number: 21,
    title: 'Your statutory rights',
    short: 'Statutory rights',
    blocks: [
      {
        t: 'p',
        text: 'Nothing on this page limits rights you have under mandatory consumer law.',
      },
      {
        t: 'p',
        text: 'In the EEA and UK you have a 14-day right to withdraw from a distance purchase. Because these are digital downloads, you agree at checkout to immediate delivery and acknowledge that you lose the withdrawal right for each file once you download it. Unused credits are still refundable under section 14.',
      },
      {
        t: 'p',
        text: 'In Australia, our goods come with guarantees that cannot be excluded under the Australian Consumer Law: if a file is faulty you are entitled to a replacement or a refund. In other countries, local consumer law applies on top of this policy.',
      },
    ],
  },
  {
    id: 'refunded-license',
    number: 22,
    title: 'License on refunded orders',
    short: 'License on refunds',
    blocks: [
      {
        t: 'p',
        text: 'When we refund an order, the commercial license for the cartoons in that order ends. Please delete the files and take down any published uses — social posts, ads, newsletters, print runs — within 30 days. The license for any other cartoons you bought and kept is unaffected.',
      },
      {
        t: 'p',
        text: 'These policies are governed by the laws of the State of California, United States, without regard to conflict-of-law rules. If you are a consumer outside the United States, this does not remove the protection of mandatory rules in your country of residence.',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Rendering                                                           */
/* ------------------------------------------------------------------ */

function BlockList({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        if (block.t === 'p') return <p key={i}>{block.text}</p>;
        if (block.t === 'list') {
          return (
            <ul key={i} className="ni2-legal__list">
              {block.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.t === 'note') {
          return (
            <p key={i} className="ni2-legal__note">
              <Icon name="shield" size={17} />
              <span>{block.text}</span>
            </p>
          );
        }
        return (
          <dl key={i} className="ni2-legal__table">
            {block.rows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.text}</dd>
              </div>
            ))}
          </dl>
        );
      })}
    </>
  );
}

function PolicyBody({ sections }: { sections: PolicySection[] }) {
  return (
    <>
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="ni2-legal__section"
          aria-labelledby={`${section.id}-title`}
        >
          <h3 id={`${section.id}-title`}>
            <span className="ni2-legal__num">{section.number}.</span>
            {section.title}
          </h3>
          <BlockList blocks={section.blocks} />
        </section>
      ))}
    </>
  );
}

const SUMMARY = [
  'We collect what is needed to sell you a cartoon and get it to you — nothing more.',
  'Your card details go to Stripe. They never reach our servers.',
  'No advertising trackers, no data brokers, and we never sell your information.',
  'Unused credits are refundable for 14 days. If a cartoon does not get more comments than your usual stock photo, Bob refunds the order and you keep the cartoons.',
];

const TOC_GROUPS = [
  { label: 'Privacy', sections: PRIVACY },
  { label: 'Refunds & cancellations', sections: REFUNDS },
];

function TocNav() {
  return (
    <nav aria-label="Policy sections">
      {TOC_GROUPS.map((group) => (
        <div className="ni2-legal__tocgroup" key={group.label}>
          <p className="ni2-legal__toc-label">{group.label}</p>
          <ol>
            {group.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span>{section.number}</span>
                  {section.short}
                </a>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </nav>
  );
}

export function LegalPage() {
  useLegalChrome();

  return (
    <div className="ni2-root ni2-legal" id="top">
      <style>{NI2_CSS}</style>

      <Header />

      <main>
        <header className="ni2-legal__head">
          <div className="ni2-shell">
            <Reveal>
              <span className="ni2-kicker">Legal</span>
              <h1>
                Privacy &amp; <em>refunds.</em>
              </h1>
              <p className="ni2-legal__dek">
                What Near Insanity collects when you browse, buy, or download a
                cartoon — and exactly when a pack, engraving, or membership can
                be refunded. Plain language, no surprises.
              </p>
              <p className="ni2-legal__meta">
                <Icon name="calendar" size={14} />
                Last updated {UPDATED}
              </p>
            </Reveal>
          </div>
        </header>

        <div className="ni2-shell ni2-legal__layout">
          <div className="ni2-legal__main">
            <div className="ni2-legal__summary">
              <h2>The short version</h2>
              <ul>
                {SUMMARY.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={15} strokeWidth={2.6} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ni2-legal__part">
              <div className="ni2-legal__parthead">
                <span className="ni2-kicker ni2-kicker--ink">Part one</span>
                <h2>Privacy policy</h2>
                <p>
                  Applies to everyone who visits nearinsanity.com or buys from
                  it.
                </p>
              </div>
              <PolicyBody sections={PRIVACY} />
            </div>

            <div className="ni2-legal__part">
              <div className="ni2-legal__parthead">
                <span className="ni2-kicker ni2-kicker--ink">Part two</span>
                <h2>Refunds &amp; cancellations</h2>
                <p>
                  How credits, engraving, memberships, and downloads are
                  handled when something does not work out.
                </p>
              </div>
              <PolicyBody sections={REFUNDS} />
            </div>

            <Reveal className="ni2-legal__contact">
              <div>
                <h2>Still have a question?</h2>
                <p>
                  Bob answers email personally, usually the same day. For a
                  refund, include the address you ordered with and the order
                  date.
                </p>
              </div>
              <div className="ni2-legal__contact-actions">
                <a
                  className="ni2-btn ni2-btn--ink"
                  href={`mailto:${CONTACT.email}`}
                >
                  <Icon name="mail" size={17} />
                  Email Bob
                </a>
                <a className="ni2-btn ni2-btn--lime" href={CONTACT.phoneHref}>
                  <Icon name="send" size={17} />
                  {CONTACT.phone}
                </a>
              </div>
            </Reveal>
          </div>

          <aside className="ni2-legal__toc ni2-legal__toc--desktop">
            <h2>On this page</h2>
            <TocNav />
            <a className="ni2-link-arrow ni2-legal__totop" href="#top">
              Back to top
              <Icon name="arrowRight" size={16} />
            </a>
          </aside>

          <details className="ni2-legal__toc ni2-legal__toc--mobile">
            <summary>On this page</summary>
            <TocNav />
          </details>
        </div>
      </main>

      <Footer />
    </div>
  );
}

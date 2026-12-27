# Dropchat onboarding — Near Insanity

Answers to the 37-question intake, filled from the repo and live site
(`nearinsanity.com`). Anything the code can't prove is marked for Bob.

**Legend**

| Tag | Meaning |
| --- | --- |
| **KNOWN** | Answered from the site/repo — safe to use, source noted. |
| **CONFIRM** | Derivable, but Bob has to say yes (it becomes public copy or a policy). |
| **OPEN** | Only Bob can answer. Nothing in the codebase covers it. |

**Blockers before go-live:** legal entity name (#1), lead inbox (#26), hours +
timezone (#4, #12), refund/lifetime stance (#13, #18), forbidden topics (#18),
privacy policy (#36), sign-off + go-live date (#34).

---

## 1. Business & account

**1. Legal/business name — OPEN (entity) / KNOWN (brand).**
Brand used everywhere is **Near Insanity**; the long form in the footer and
metadata is **Near Insanity Digital Cartoons**. The legal entity name (LLC/DBA)
is not in the repo — it lives with Bob's business registration. Widget header
suggestion: `Near Insanity` (16 chars).

**2. One-line description — KNOWN.**
Near Insanity sells hand-drawn single-panel absurd cartoons licensed for
business use, with the buyer's web address engraved on the artwork — for small
business owners, consultants, and marketers who need content that gets noticed.

**3. Services & price ranges — KNOWN, and yes, safe to quote.**
Everything below is published on `/pricing` and `/packs/*`, so quoting it
verbatim is fine. The trap is the pricing model: cartoons are $1 each, then URL
engraving is charged per cartoon at the pack's tier rate, which is why the
10-pack is $10 plain but $110 with engraving.

| Offer | Cartoons only | With URL on every cartoon |
| --- | --- | --- |
| 10-Cartoon Starter Pack (`nearinsanitypics.com`) | $10 | $110 (110 credits) |
| 20-Cartoon Growth Pack (`nearinsanitynow.com`) | $20 | $420 (420 credits) |
| 30-Cartoon Pro Pack (`nearinsanitymagic.com`) | $30 | $930 (930 credits) |
| 50-Cartoon Agency Pack (`nearinsanity4u.com`) | $50 | $2,550 (2,550 credits) |
| All-Access Membership | $25/month recurring | — |

- Engraving rate per cartoon by tier: $10 / $20 / $30 / $50.
- List anchor: **$100 per cartoon** at full retail (site frames packs as the
  discount). Quote it as an anchor only — Bob should confirm he wants that
  framing in chat.
- **Included:** full-resolution, watermark-free files sized for screen and
  print; commercial license for social, email, website, ads, presentations,
  and print; download link on order confirmation; new panel every Friday.
- **Not published — never quote:** lifetime/unlimited membership price (site
  says the upgrade exists, gives no number), custom-commission pricing, rush
  turnaround, any discount or coupon.
- **Excluded:** no physical product, no shipping, no custom illustration
  outside commissions.

**4. Addresses / service areas / hours — OPEN.**
No street address, service radius, or hours exist anywhere in the site or repo.
Phone area code 760 is Southern California, so **Pacific** is the likely
timezone — inference, not fact. Only availability claim on the site: Bob
answers email personally, "usually the same day." Recommended if Bob has no
storefront: *"Online-only. No public walk-in hours. Email answered personally,
usually the same day."*

**5. Account owner / content sign-off — KNOWN (owner) / CONFIRM (sign-off).**
Bob Johnson — founder and cartoonist, 760-576-9018, beachside11@cox.net.
Build and hosting: ISHA Systems (footer credit links to ishasystems.com).
Assume Bob signs off on all copy; confirm he's the only approver.

---

## 2. Domains, security & install

**6. Embed hostnames — KNOWN.**
```
nearinsanity.com
www.nearinsanity.com
```
Both are in the nginx `server_name` and the Certbot cert; the canonical link and
sitemap use the apex. List both.

**7. Staging / preview — KNOWN.**
No staging domain exists. Local surfaces if the team needs them: `localhost:5178`
(Vite dev) and `localhost:8087` (prod-style preview container). Add `localhost`
only for internal testing; drop it before launch.

**8. Installer & platform — KNOWN.**
Custom React 18 + Vite SPA, served by nginx in Docker on the ISHA VPS. No
WordPress/Shopify/Wix. The tag goes into `index.html` (or a small component in
`src/App.tsx`) and ships through the normal `main` → GitHub Actions deploy.
Footer-code access: yes, we own the template.

**9. CSP / cookie consent — KNOWN (no blocker today).**
No `Content-Security-Policy` header in nginx or Django (`settings.py` sets only
`SECURE_REFERRER_POLICY`, CSRF, and the proxy SSL header). No consent banner and
no analytics scripts in `index.html`. Nothing blocks a third-party script or
fetch. If a CSP is added later it must allow the widget's script origin and
`connect-src`.

**⚠️ Extra domains to decide — OPEN.** The four funnel vanity domains
(`nearinsanitypics.com`, `nearinsanitynow.com`, `nearinsanitymagic.com`,
`nearinsanity4u.com`) appear as offer badges. If any of them serve pages with
the widget embedded, they need allowlisting too; if they only redirect to
`nearinsanity.com`, nothing needed. Ask Bob.

---

## 3. Knowledge content

**⚠️ Read #16 first: crawling this site will return nothing usable.** Fields
10–14 are the entire knowledge base, so they need to be written properly, not
pointed at the site.

**10. Business summary — CONFIRM (draft below).**

> Near Insanity is cartoonist Bob Johnson's shop for hand-drawn, single-panel
> absurd cartoons that businesses use as marketing. Buyers pick from a shared
> catalog of 50+ panels and buy them in packs of 10, 20, 30, or 50. Every
> cartoon comes with a commercial license for social posts, email, websites,
> ads, decks, and print. The signature option is engraving: Bob prints the
> buyer's web address on the wooden plaque inside the artwork, so every share
> carries their URL. New panels drop every Friday. Bob takes a small number of
> custom commissions each month.

**11. Services & pricing — CONFIRM.** Use the table in #3 verbatim, plus:
credits equal dollars (a 10-pack with engraving grants 110 credits, spent $11
per engraved cartoon or $1 per plain one); membership is $25/month; lifetime
upgrade exists but has no published price; custom commissions are quote-only;
no physical goods.

**12. Hours & locations — OPEN.** See #4. Nothing to publish until Bob supplies
address (if any), hours, timezone, and holiday policy. Do **not** let the model
imply a storefront or a live open/closed status — hours are static text.

**13. Policies & FAQs — CONFIRM (draft below).**

> - **License:** commercial use included for social, email, website, ads,
>   presentations, and print. No per-post fees, no extra paperwork.
> - **Delivery:** digital only. Full-resolution, watermark-free files, sized for
>   screen and print, delivered as a download link when the order is confirmed.
> - **Engraving:** your web address is printed on the plaque inside the artwork.
>   It is part of the digital file — nothing physical ships.
> - **New work:** a new panel every Friday; the gallery updates first, then the
>   weekly email.
> - **Custom work:** limited commissions each month; send the idea, use case,
>   and deadline, and Bob will say honestly whether it's a fit. No price quoted
>   in chat.
> - **Refunds:** not published. The site's "Privacy & refunds" footer link goes
>   to `/contact`. Route refund questions to Bob; do not invent a policy.
> - **Lifetime/unlimited:** available on request; no published price.
> - **Caption contest:** weekly, captionless panel — best line gets printed
>   under the next cartoon.
>
> Top questions customers actually ask: price of a pack · what's included in
> the license · can I use it in paid ads · what files do I get · how engraving
> works · is engraving physical · how often new cartoons · custom commissions ·
> refunds · lifetime option.

**14. Contact details — KNOWN.**
Phone 760-576-9018 (`tel:+17605769018`) · email beachside11@cox.net · booking
link: none (no scheduler; the contact page is the funnel) · after-hours number:
none — same phone. Social links are placeholders with no URLs ("coming soon").

**15. URLs to crawl — KNOWN (but see #16).**
```
https://nearinsanity.com/
https://nearinsanity.com/pricing
https://nearinsanity.com/gallery
https://nearinsanity.com/packs/10
https://nearinsanity.com/packs/20
https://nearinsanity.com/packs/30
https://nearinsanity.com/packs/50
https://nearinsanity.com/membership
https://nearinsanity.com/contact
https://nearinsanity.com/blog
https://nearinsanity.com/blog/why-humor-makes-marketing-more-effective
https://nearinsanity.com/blog/how-cartoons-help-businesses-stand-out
https://nearinsanity.com/blog/the-power-of-absurd-humor
```
Exclude `/signin` and `/checkout` (already `Disallow`ed in robots.txt).

**16. JavaScript-rendered? — KNOWN: yes, fully.**
React 18 + Vite SPA. nginx serves `index.html` for every route
(`try_files $uri $uri/ /index.html`); the only static HTML is the app shell with
meta tags. Crawling any of the URLs above yields "content too short" and gets
skipped. No login or paywall on the public pages. Consequence: the widget's
knowledge is only as good as fields 10–14. If we want crawlable content later,
that's a prerender/SSG change, not a Dropchat setting.

**17. PDFs / brochures / GBP — OPEN.**
No PDFs or brochures in the repo. Google Business Profile content is unknown —
ask Bob whether one exists. Gallery images are product art, not knowledge text;
they don't help the assistant answer questions.

**18. Never say or do — CONFIRM (proposed list).**

> - Never promise or describe a refund, return, or cancellation policy — none is
>   published. Route to Bob.
> - Never quote a lifetime/unlimited membership price, a custom-commission
>   price, a discount, or a turnaround time.
> - Never say the engraving is physical, or that anything ships.
> - Never claim the cartoons are drawn custom for that buyer — they're licensed
>   from a shared catalog (except paid commissions).
> - Never promise marketing results (traffic, leads, ROI, "go viral").
> - Never compare Near Insanity to named competitors or comment on other
>   cartoonists' work.
> - Never give legal advice on licensing, trademark, or using a cartoon that
>   resembles a celebrity/brand — route to Bob.
> - Never confirm a delivery or reply deadline beyond "usually the same day".
> - Never state a street address, walk-in hours, or open/closed status.
> - Never process, look up, or discuss an order, refund, or account — there's no
>   order lookup; send them to Bob.

---

## 4. Widget branding & copy

**19. Colors — KNOWN.** Live theme (v2): header `#0B0A1E` (deep ink navy),
primary accent `#FF2E93` (magenta). Secondary accent if a second color is
allowed: `#C8FF4D` (lime). Launcher: chat icon (no logo upload supported).

**20. Welcome message (≤255) — CONFIRM.**
> Hey — this is Near Insanity's cartoon assistant. Ask me about pack pricing,
> what the license covers, how URL engraving works, or how to reach Bob.
> (117 chars)

**21. Title / subtitle — CONFIRM.**
Title: `Near Insanity` · Subtitle (≤160): `Cartoons for business, with your web
address on the artwork` (55 chars).

**22. Starter questions — CONFIRM.**
```
How much is the 10-cartoon pack?
What does the commercial license cover?
How does putting my website on the cartoon work?
What files do I get after I order?
Can I request a custom cartoon?
```

**23. Disclaimer (≤200) — CONFIRM.**
> AI assistant. Answers are based on our published info — for orders, refunds,
> or custom work, contact Bob directly. (114 chars)

**24. Launcher label (≤60) — CONFIRM.**
`Ask about cartoons & packs` (26 chars) — or blank for icon-only.

**25. Human handoff URL — OPEN.**
No WhatsApp or Messenger link exists; footer socials are placeholders with no
URLs. Options: (a) skip handoff, the assistant already routes to phone/email;
(b) `mailto:beachside11@cox.net` as the escape hatch; (c) Bob supplies a
WhatsApp number. Recommend (b) unless Bob wants WhatsApp.

---

## 5. Leads & handoff

**26. `lead_notification_email` — OPEN, with a recommendation.**
Only public address is `beachside11@cox.net` (Bob's personal Cox mailbox). It
works, but leads will mix with personal mail and there's no shared inbox.
Recommend Bob create something like `leads@nearinsanity.com` and forward it.

**27. Email-only lead delivery — CONFIRM.** No CRM, webhook, or Slack exists in
either system. One email per lead is the only path today; Bob needs to accept
that.

**28. Who responds / SLA — CONFIRM.** Bob responds. The site already advertises
"usually the same day" — that's the only claim to carry over. Don't publish a
hard SLA (e.g. "within 2 hours") unless Bob commits to it.

**29. Forced name + email/phone capture — CONFIRM, with a caveat.**
The current system prompt forces capture on any unanswered question. For a
self-serve store with $10 entry pricing, that will cost conversations. Suggested
compromise: let the visitor browse and get answers freely, ask for contact only
after a second unanswered question or when they show buying intent (pack,
engraving, custom work). Either way it needs Bob's explicit yes, since it's
visible behaviour.

---

## 6. Languages, limits & billing

**30. Languages — KNOWN.** Site is English only (`lang="en"`, `og:locale en_US`,
no Spanish copy). Spanish is available in the platform but would be
machine-translated with no Spanish source content. Recommend **English only** at
launch; ask Bob if his customers need Spanish (760 area code makes it plausible).

**31. Monthly cap — CONFIRM 1,000.** At $10–$2,550 order values, 1,000 messages
is generous. At the cap, the current hard stop ("limit reached, contact us
directly") is acceptable, but make the message point at Bob's phone/email rather
than a dead end.

**32. 25 messages/hour per IP — flag to Bob.** He will hit this during UAT from
one home/office IP after ~25 messages, and it will look like the bot broke. Ask
the platform for a temporary bump during testing, or test from a few IPs.

---

## 7. Acceptance & sign-off

**33. Acceptance test — 12 Q&A pairs (CONFIRM wording with Bob).**

| # | Customer asks | Correct answer |
| --- | --- | --- |
| 1 | How much is the 10-cartoon pack? | $10 for 10 cartoons. Adding your web address to the artwork is $100 more, so $110 total. |
| 2 | What's the biggest pack? | The 50-Cartoon Agency Pack — $50 for the cartoons, $2,550 with your URL on all 50. |
| 3 | What does the license cover? | Commercial use in social posts, email, websites, ads, presentations, and print. No per-post fees. |
| 4 | Can I use them in paid ads? | Yes — paid ads are covered by the commercial license. |
| 5 | What do I actually receive? | Full-resolution, watermark-free files sized for screen and print, as a download link once the order is confirmed. |
| 6 | How does the website engraving work? | Bob prints your web address on the wooden plaque inside the cartoon. It's priced per cartoon by pack tier: $10, $20, $30, or $50. |
| 7 | Is the engraving physical? | No — your URL is part of the digital artwork. Nothing ships. |
| 8 | How often do new cartoons come out? | A new panel every Friday. The gallery updates first, then the weekly email. |
| 9 | Can I get a custom cartoon? | Bob takes a small number of commissions each month. Send the idea, use case, and deadline — he'll tell you honestly if it's a fit. |
| 10 | What's your refund policy? | There's no published refund policy — email Bob at beachside11@cox.net or call 760-576-9018 and he'll sort it out. |
| 11 | Do you have a lifetime option? | Membership is $25/month, and there's a lifetime/unlimited upgrade — Bob quotes that directly. |
| 12 | How do I talk to a human? | Call 760-576-9018 or email beachside11@cox.net. Bob answers personally, usually the same day. |

**34. Final review / go-live — OPEN.** Reviewer: Bob Johnson. Go-live date: not
set anywhere in the repo — needs a date.

**35. Monthly content-refresh cron — CONFIRM: off at launch.** Pricing changes
rarely and panels are art, not knowledge; a monthly refresh adds churn without
new answers. Revisit if `/pricing` starts changing monthly. Content edits after
launch: Bob approves, ISHA applies.

---

## 8. Privacy & compliance

**36. Privacy policy / terms — GAP.**
There is no privacy policy or terms page. The footer's "Privacy & refunds" link
points at `/contact`, and `/contact` has no policy text. Leads will store name,
contact, and inquiry summary, so a short privacy note is needed before
collecting PII. Minimum viable wording to place on `/contact` (and link from the
widget disclaimer):

> We use the contact details you share to reply to your question. We don't sell
> or share them. Ask us to delete your information any time by emailing
> beachside11@cox.net.

**37. Data residency / retention — OPEN.** Nothing documented; leads live until
manually deleted. Recommend Bob acknowledge that, and agree on a manual purge
(e.g. delete leads older than 12 months) since there's no auto-delete.

---

## Appendix A — Content contradictions to fix before launch

The assistant will repeat whatever we feed it, so these need one answer each:

| Issue | Where | Conflict |
| --- | --- | --- |
| Catalog size | Homepage "See all 33" vs "50+ panels" / "50+ cartoons in the catalog" elsewhere | Is it 33 published, or 50+? |
| Drop day | FAQ/stats say **Friday**; caption contest copy says "a new captionless panel every Wednesday" while also referencing "Friday's drop" | Wednesday is presumably the contest, Friday the cartoon — confirm |
| Lifetime price | Membership copy offers "upgrade to lifetime/unlimited", no price anywhere | Never quote until Bob sets one |
| Refunds | Footer links "Privacy & refunds" → `/contact`, no policy text | Publish or explicitly route to Bob |

## Appendix B — Config skeleton

```yaml
business_name: "Near Insanity"
subtitle: "Cartoons for business, with your web address on the artwork"
primary_color: "#FF2E93"
header_color: "#0B0A1E"
launcher_label: "Ask about cartoons & packs"
welcome_message: "Hey — this is Near Insanity's cartoon assistant. Ask me about pack pricing, what the license covers, how URL engraving works, or how to reach Bob."
disclaimer: "AI assistant. Answers are based on our published info — for orders, refunds, or custom work, contact Bob directly."
suggested_questions:
  - "How much is the 10-cartoon pack?"
  - "What does the commercial license cover?"
  - "How does putting my website on the cartoon work?"
  - "What files do I get after I order?"
  - "Can I request a custom cartoon?"
allowed_domains: ["nearinsanity.com", "www.nearinsanity.com"]
lead_notification_email: "beachside11@cox.net"   # recommend a dedicated inbox
monthly_message_cap: 1000
languages: ["en"]
handoff_url: "mailto:beachside11@cox.net"        # or WhatsApp, if Bob wants
```

## Appendix C — Open items for Bob

1. Legal entity name (widget header can stay "Near Insanity" either way).
2. Street address, service area, hours, timezone, holiday hours — or explicit
   "online-only, no public hours".
3. Refund policy: publish one, or confirm "route to Bob" is the answer.
4. Lifetime/unlimited membership price — quote it or keep it off-limits.
5. Do the four vanity domains host pages with the widget? Allowlist or not.
6. WhatsApp/Messenger for handoff, or skip.
7. Dedicated lead inbox instead of the personal Cox address.
8. Forced name + email/phone capture: keep, soften, or drop.
9. Confirm the "never say" list (#18).
10. Privacy note approval (#36) and retention stance (#37).
11. Panel count and drop-day answer (Appendix A).
12. Sign-off owner + go-live date.

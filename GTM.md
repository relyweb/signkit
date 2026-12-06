# SignKit go-to-market (zero cost)

Positioning: "Professional email signature in 60 seconds. No account. Free. $29/yr to remove branding — WiseStamp charges $6–10/mo."

## 1. Week 1: launch
- [ ] Set real Lemon Squeezy checkout URL in `app.js`, buy your own license with a 100% coupon, test unlock end to end.
- [ ] Use SignKit for your own email signature (Free plan, so the "Made with SignKit" link is visible).
- [ ] **Show HN**: "Show HN: SignKit – email signature generator, no account, runs in the browser". First comment: why (WiseStamp pricing, privacy, no signup), how (table-based inline HTML, ClipboardItem), what's paid.
- [ ] **Product Hunt**: schedule 12:01am PT Tue/Wed. Tagline: "Email signatures in 60 seconds. No signup." Gallery: 3 template screenshots + GIF of copy → paste into Gmail. Offer PH visitors a 50%-off yearly coupon.
- [ ] **Reddit** (read each sub's rules; give value first, link in comments if required):
  - r/smallbusiness — "I made a free email signature generator because the popular ones want $10/mo. No account needed. Feedback welcome."
  - r/realtors — "Free email signature maker with CTA button for 'Get a free home valuation' + booking link." Realtors live in email; CTA buttons are the hook.
  - r/Entrepreneur — build story: "Built a micro-SaaS in a weekend with zero hosting cost — here is what I learned."
  - r/freelance — "Look more professional to clients: free signature with your portfolio + Calendly link."
  - Also: r/sales, r/RealEstate, r/consulting, r/SideProject, r/InternetIsBeautiful.

## 2. The viral loop
Every free user's email carries "Made with SignKit" → relyweb.github.io/signkit. A free user sending 20 emails/day = ~600 impressions/month to exactly the audience (professionals who send email). Keep it:
- Small, tasteful, never removed on free (that is the upgrade reason).
- Tracked: change the link to `?ref=sig` and watch GitHub Pages traffic / Plausible-free alternative (GoatCounter free tier) for referrals.
- Upgrade nudge: Pro pitch is "remove the branding for $29/yr" — cheaper than one lunch.

## 3. Directories (submit once, one afternoon)
Product Hunt, BetaList, AlternativeTo (list as alternative to WiseStamp, Newoldstamp, MySignature, HubSpot Email Signature Generator), SaaSHub, Indie Hackers products, Uneed, Microlaunch, Fazier, StartupBase, ToolFinder, Futurepedia-style free tool lists, "awesome-free-tools" GitHub lists, Hacker News "Show HN".

## 4. SEO: 10 long-tail pages
Create one static page each (`/email-signature-for-real-estate-agents.html` etc.): H1 with the keyword, 2–3 example signatures for that niche, a pre-filled link to the tool, 300–600 words of tips, FAQ. Add to `sitemap.xml`.
1. email signature for real estate agents
2. email signature for realtors with photo
3. email signature for freelancers
4. email signature for lawyers
5. email signature for doctors / therapists
6. email signature for students
7. email signature with Calendly link
8. free Gmail signature generator no sign up
9. Outlook email signature template HTML
10. Apple Mail HTML signature how to
Bonus: "WiseStamp alternative free", "email signature for small business".

## 5. X post drafts
1. "WiseStamp: $10/mo. SignKit: free, no account, 60 seconds. Pro is $29/yr if you want the branding gone. relyweb.github.io/signkit"
2. "Your email signature is seen more than your website. Most are a mess of 4 fonts and a pixelated logo. I built a free generator that outputs clean, Outlook-safe HTML: relyweb.github.io/signkit"
3. "Fun fact: Outlook still renders email with Microsoft Word's engine. That's why every signature tool uses tables + inline styles. SignKit does too, in your browser, no signup."
4. "Realtors: add a 'Get a free home valuation' button to every email you send. 60 seconds: relyweb.github.io/signkit"
5. "Built a micro-SaaS with $0 hosting: static HTML + GitHub Pages + Lemon Squeezy license keys. No backend, no database. Thread on how:"
6. "Team mode: paste a CSV of 50 employees → 50 matching signatures in one file. Brand consistency without an IT ticket."

## 6. Weekly 30-minute routine
- 5 min: check Lemon Squeezy sales + Pages traffic/referrers (`?ref=sig` hits).
- 10 min: answer 2–3 Reddit/Quora questions about "email signature" / "Outlook signature not showing images" with genuinely helpful answers; link only when relevant.
- 10 min: ship one long-tail SEO page from the list above (or one new template idea from feedback).
- 5 min: one X post from the drafts / a before-after screenshot of a user signature.

# Talin website: implementation status

Source of truth for copy: **Talin Full Website Content v1.3**, in `talin-assets/`. Built on 2026-11-17 on the `full-website` branch.

## Built

- **Pages.** Home, About, What we do, How we work, Insights (list with topic filter, plus article pages), Careers, Contact and a 404 page. Every section follows the content document's order and wording. An automated diff checked the visible text of every page against the PDF.
- **Header and footer on every page.** The header has the six nav links and a "Get in touch" button to `/contact`. On mobile, the menu keeps keyboard focus inside it and closes on Escape.
- **Articles and open roles.** Talin's team edits them in Sanity Studio (`studio/`). Repository files override Sanity, and `CONTENT_SOURCE=local` switches Sanity off entirely. Invalid entries are dropped, the site falls back when Sanity is down, and the build checks repository files.
- **Contact form.** It has Name, Organization, Work email, Message and "Send message", followed by the exact confirmation text. Delivery goes through Resend, with honeypot, timing, rate-limit and origin checks. Until Resend is configured, the page shows an email button instead.
- **Search and sharing.** Per-page search titles and descriptions from the document, canonical URLs, Open Graph and Twitter tags, a 1200×630 sharing image, `sitemap.xml` (including articles), `robots.txt`, Organization and Article data for search engines.
- **Old links.** One-page anchors (`/#about`, `/#services` and so on) forward to the new pages.
- **Cleanup.** Removed the prototype routes, about 16 MB of unused assets, the Lovable error reporting, 46 unused UI-kit files, the Zoho careers scaffold, and the 4,300-line layered stylesheet. The new stylesheet is one organized file.
- **Checks passed.**
  - Type check, lint (0 warnings) and build.
  - axe accessibility scan on every page (0 violations after one fix).
  - No horizontal scroll at 375 px.
  - Reviewed at 375 and 1440 px.
  - Reveal animations are pure CSS, so there's no hydration mismatch, and they're off for reduced motion.

## Design revisions (2026-11-23)

Four review rounds on the `design-revisions-2` branch, merged into `main` as commit `d706651` and live at talin-landing-page.vercel.app the same day. The before/after review page with the client's notes for each round is a private Claude artifact (Talin Revision Review).

- **Every page.** Sections no longer go blank in full-page screenshots. Calmer call to action band. Footer spread evenly across the width. CID logo file reduced from 5,975 px to 960 px wide.
- **Home.** Two connected modes as one split panel. Service tiles that widen to show their summary. Why Talin as one joined grid with icons. "Who we are" label above the statement.
- **About.** Vision and mission split by a thin rule. By CID Consulting: logo beside a full-width statement with the figures (three decades, 500+ projects, 300+ clients) highlighted in the text; the separate counting figures were removed. Our commitments: title and intro beside the four words, one highlighted at a time. Flat navy leadership cards, three across.
- **What we do.** Modes stacked on the right. Five pillars in one row. Service flip cards of equal height with summaries on one baseline, a tap icon in the corner, and the agentic AI note behind an "i". What our clients gain: centred checks on a continuous line, filled in turn by a travelling light.
- **How we work.** How we partner on a light background. VALUE: full-width title, phases as slides that fit the phase in view, with the letters and arrows above.
- **Insights and Contact.** The two planned articles show as non-link "Planned" cards until an article with that title is published; no CTA band on Insights. The contact form has no preview note and matches the height of the details panel.
- **Still to review:** VALUE (round 3 change, not yet ticked by the client).

## Design revisions (2026-11-26 feedback, applied 2026-11-29)

From the designer's annotated screenshots in the internal WhatsApp group.

- **Home and About.** "Who we are" is a section title like the others. The region line is part of the statement, in the same size and colour.
- **Home.** "See how we work" sits under the two-modes panel. Latest insights shows three cards: the newest articles, filled up with the planned titles.
- **About.** The capabilities line comes before the positioning lines. By CID Consulting: the logo beside three figures (30+ years, 500+ projects, 300+ clients), then both paragraphs as one plain block.
- **How we work.** VALUE intro: the outer lines share one style, with the principle in bold between them. Each phase card follows the designer's reference: name and "Phase n of 5", the tool at the top right, a large question, offerings in two columns separated by hairlines, and the decision gate in a white bar. Later rebuilt from the designer's "VALUE Section B" file: the letters V A L U E are the tabs, tinted light to deep with a bar under the selected one; the selected phase opens on one navy panel with a corner glow in its colour; each tool has its own tag. Kept the file's order (name and tools, question, offerings in two columns, decision gate as the closing band). Changed from the file: one royal blue for every letter, the bar and the panel glow; the letters and panel are a centred 60rem block under the full-width title and intro; the arrows sit above the panel, both the same width, with no phase count; offering names sit on their own line above the description.
- **All pages.** Spacing tightened so sections take less scrolling: section padding, the gap under section titles and above section buttons, the inner-page hero height and the contact band are all smaller; the VALUE letters, panel padding and offerings list are tighter too.
- **Insights.** No call-to-action band on article pages. The band is back on the Insights page.
- **Careers.** The CID redirect box is gone. Roles from Sanity are listed, and with none the page says there are no open roles.
- **Blank cards in Windows Chrome.** Two changes:
  - Any reveal block that is on screen is now shown through an IntersectionObserver, whatever the scroll path.
  - Flip faces no longer use backface-visibility.

  Not reproduced locally, so it still needs a check in the designer's browser.

## Design revisions (2026-11-30 feedback)

From the designer's messages in the internal WhatsApp group.

- **Flip cards.** For a moment the card showed its front mirrored before the back appeared. The flip now uses a symmetric ease, so the card is edge-on exactly halfway through, when the faces swap (640 ms, was 800 ms).
- **VALUE slides.** Moving between phases felt slow and stuck. The next phase now starts fading in while the last one leaves, so there is no blank beat. The letter tabs and the bar under them follow faster too.
- **Gap.** The About figures hug their numbers instead of spreading across the row, and the gap between the logo and the story is smaller. The screenshot was not in the chat export, so this is a best reading of which gap was meant; confirm with the designer.
- Not reproduced in Windows Chrome, where the flip glitch was seen; check there.

## Pages hidden (2026-12-27)

- **Careers** is hidden until Talin decides how it will hire and take applications. **Contact** is hidden because no email service is set up for the form.
- Both are out of the header, mobile menu, footer and sitemap, and `/careers` and `/contact` redirect to the home page.
- Every "Get in Touch" button opens an email to info@talindata.com, as on the old talindata.com page. The footer still shows the email, phone, address and LinkedIn.
- To bring a page back, remove its path from `hiddenPages` in `src/content/site.ts`. For Contact, also point `primaryCta` and the buttons that use it back to `/contact`.

## Waiting on Talin or the owner

| # | Item | Effect until then |
| --- | --- | --- |
| 1 | Sanity: project `itvdkt2i` and Studio (talin.sanity.studio) are set up and connected. Still to do: invite Talin's editors | Only the owner can publish |
| 2 | Article content: only the two titles exist ("The Disappearing Apprenticeship", "The Cost Centre Trap") | A placeholder "Sample article for layout preview" (Sanity id `sample-layout-preview`) is published for style review. **Delete it before launch** |
| 3 | Resend account, `talindata.com` verified for sending, `RESEND_API_KEY` and `CONTACT_FROM` in Vercel | On talindata.com the Contact page shows an email button. On any other address (vercel.app) it shows the form and sends nothing. Since 2026-11-23 there is no "Preview" note, so the form shows the normal confirmation even though nothing is delivered |
| 4 | Privacy notice for the form (personal data; PDPL). The content document has none | Should be added before the form goes live |
| 5 | Open roles and how applications are received ("to be confirmed" in the document) | Careers lists roles published in Sanity, and says there are none when the list is empty |
| 6 | Higher-resolution approved portraits (Ahmed's is 400 px) | Current photos, shown at small sizes |
| 7 | Dalia's bio says "Co-Founder and Chairperson of CID Consulting"; her card says "Co-Founder & Chairperson". Used verbatim; worth confirming | — |
| 8 | Point talindata.com at this site | The new site is live at talin-landing-page.vercel.app for review; talindata.com still serves the old landing page from another Vercel project |
| 9 | Optional: analytics (Vercel Web Analytics is cookieless) | None |

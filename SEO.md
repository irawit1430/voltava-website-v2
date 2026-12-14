# Voltava SEO: research, what was done, what is next

Written 2026-10-08. Everything below that says "measured" was run against the live site or Google's own endpoints on that day.
Anything marked **(owner)** needs information or an account that only the owner has.

## 1. Where the site stood (measured, voltava.in, Lighthouse mobile)

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| `/` | 58 (LCP 2.3 s in the breakdown, 7.4 s simulated; TBT 710 ms) | 100 | 96 | 100 |
| `/scooters/cargo` | 98 (LCP 2.3 s, TBT 50 ms) | 100 | 96 | 100 |

Findings and what was done:

- A **console 404** on every page: Next prefetched `/contact?interest=test-ride`, whose data file cannot exist on a static host. Fixed: links with a query string no longer prefetch (`Button`, footer).
- **Cache lifetime** was Firebase's default 1 h for everything (Lighthouse: about 1.6 MB wasted on repeat visits). Fixed in `firebase.json`: hashed `/_next/static` for a year (immutable), images/fonts/video 7 days, text/xml 1 h.
- Only an **Organization** block existed. Added WebSite, ItemList, BreadcrumbList, FAQPage and a per-scooter entity (all validated against the schema.org vocabulary, 0 problems).
- Pages that set their own `openGraph` **lost the social image** (`og:image` was empty on /scooters, /products, /blog and others). Fixed: every page now carries one; each scooter has its own 1200x630 card (`public/media/og/`, built from the scene layers).
- `<html lang="en">` is now `en-IN`; the home `<h1>` read "Ride electric.Ride Voltava." (no space), fixed; sitemap `lastmod` was the build time on every URL, now real dates.
- Still open: the home page's TBT. The home loads more client JS than a product page (framer-motion reveals, the picker). If the field data (Search Console, Core Web Vitals report) confirms it, replace `Reveal` with a CSS/IntersectionObserver version.

## 2. Competitors (fetched live)

| Site | Title pattern | Structured data | Visible words |
|---|---|---|---|
| atherenergy.com | "Ather Electric Scooter in India \| Price, Colours & Features (2026)" | Organization, **FAQPage (15 Q&A)**, LocalBusiness, BreadcrumbList, WebSite | ~170 (home) |
| olaelectric.com | "Electric Scooter and EV Bike in India\| Ola Electric" | 4 blocks | ~2,960 |
| vidaworld.com | "VIDA Electric Scooter in India: Prices & Features (2026)" | Organization, ItemList | ~10 (client-rendered) |
| tvsmotor.com iQube | "TVS iQube Smart Electric Scooter: Price, Reviews, Features & Range" | **Product + AggregateRating + AggregateOffer + 10 PropertyValue** | ~3,300 |
| bajajauto.com | "Bajaj Auto - Bikes, Scooters... (2026)" | WebSite + SearchAction, Organization | ~2,300 |

Pattern: every title leads with **price / features / range** and the year; the product pages carry real specs. Voltava cannot match that until price and specs exist (see section 6), but it can win where these sites are thin: the BMS/battery angle, delivery use, and Delhi NCR test rides.

## 3. What people actually type (Google autocomplete, gl=in, 25 seeds + a-z expansion)

Autocomplete shows what is searched, **not how often**. Volumes need Keyword Planner / Search Console.

- **Price is the dominant intent**: "electric scooter price in delhi", "...under 30000 / 50000", "on road price", "price list", "emi". Biggest gap on our side.
- **"electric scooty"** is its own query family: "electric scooty price delhi", "...under 30000", "...for women", "...on rent", "...showroom near me". Now used naturally in the home FAQ and keywords.
- **Local/transactional**: "showroom near me", "dealers in delhi", "contact number", "delhi ncr", "noida", "gurgaon", "in delhi mein" (Hinglish).
- **Delivery**: "electric scooter for delivery boy", "...rent", "best electric scooter for zomato/blinkit/swiggy", "cargo electric scooter price", "electric scooter delivery box". The CARGO page title now targets "for delivery riders".
- **Rules**: "without license", "low speed electric scooter", "no registration". Big demand, **but only usable if the real top speed and motor power qualify** (owner).
- **Battery/BMS**: "electric scooter bms", "bms reset / engaged / problem / replacement", "what is bms in electric scooter", "battery life". This is where a BMS company has real authority. Home FAQ has one answer; it deserves full articles (section 7).
- **Brand**: autocomplete for "voltava" returns unrelated results (a Michigan company, "voltanova energy", a medicine). Use **"Voltava Energy Systems"** and **"Voltava electric scooter"** consistently; Organization markup now carries `alternateName` and the founder.
- **Subsidy**: "electric scooter delhi subsidy". Figures in the sources conflict (PM E-DRIVE vs Delhi policy), so no number is published until checked against official notices.

Demand context (sources below): India sold about 1.0 million electric two-wheelers by early July 2026 and about 15.6 lakh in nine months, up roughly 62% year on year; fleet deals for delivery riders (Swiggy x Bounce in Delhi-NCR, Delhivery, Zypp, Zelio's cargo scooter) are growing.

## 4. What Google says (read from developers.google.com on the day)

- **AI Overviews / AI Mode**: "There are no additional requirements" and "no special schema.org structured data that you need to add." Page must be indexed and snippet-eligible; keep important content in text, allow crawling, keep Business Profile current. llms.txt and AI-specific files are not needed, so none was added.
- **Product snippets** need `name` plus **one of** `offers`, `review`, `aggregateRating`. Voltava has none of the three (no price, no real reviews), so **no Product rich result is possible honestly**. Markup must match visible content, so nothing was invented. The scooter entity is typed `MotorizedBicycle` (a schema.org Product subtype); Search Console may list it as "not eligible", which is expected. When a price is published, add `offers` in `scooterEntity()` (`src/lib/seo.js`).
- **Site name**: WebSite markup on the home page only (`name` + `url`, optional `alternateName`). Added.
- **Titles**: unique per page, brand once, no stuffing; Google may rewrite weak ones. Scooter titles are unique and lead with the model.
- **FAQPage** rich results are limited to well-known government/health sites, so no rich result is expected; the FAQ is there for readers, long-tail queries and AI summaries.

## 5. Changed in this pass (code)

`src/lib/seo.js` (builders), `src/components/seo/JsonLd.js`, `src/data/faq.js`, `src/components/scooters/Faq.js`, per-scooter `seo` titles/descriptions in `src/data/scooters.js`, share images `public/media/og/*`, `openGraph.images` on every page, `firebase.json` headers, `sitemap.js` dates (+ the four scooter URLs), `en-IN`, prefetch fix, visible breadcrumb on scooter pages (matches the BreadcrumbList), home h1 spacing.

## 6. Needs the owner

1. **Price and key specs** (range, top speed, motor power, battery capacity, charging time, warranty). Biggest single win: price intent dominates and every competitor leads with it. Once known: add to the pages as visible text, then `offers`/`additionalProperty` in `scooterEntity()`, and change titles to "... Price, Colours & Features".
2. **Top speed and motor power** of each model: decides whether "without licence / no registration" content is allowed.
3. **Where test rides happen** (showroom, customer's address, Delhi/Noida/Gurugram...): decides the Google Business Profile type. Google: a staffed location can be a normal/hybrid profile; otherwise a service-area profile (hide the address, list real areas within about two hours' drive, video verification). One profile per metro area.
4. **Google Search Console**: add `voltava.in` as a Domain property (DNS TXT), submit `https://voltava.in/sitemap.xml`, then URL-inspect the home and the four scooter pages. Turn on GA4 (the Firebase Analytics file exists but is not wired).
5. **www.voltava.in**: `www` does not resolve; add the DNS record and redirect it to the apex so links to `www` do not break.
6. **Real profiles** for `sameAs`: LinkedIn company page, YouTube, Instagram (currently none, so none is published). Brand name collisions make these valuable.
7. **Reviews / test-ride feedback** once real riders exist: the only legitimate route to `aggregateRating` and star snippets.

## 7. Content roadmap (target query -> page)

| Priority | Page | Targets |
|---|---|---|
| 1 | Price + specs on each scooter page, "Price in Delhi" block | "electric scooter price in delhi", "electric scooty price", "on road price" |
| 2 | `/blog/what-is-bms-in-an-electric-scooter` | "what is bms in electric scooter", "electric scooter bms" |
| 2 | `/blog/electric-scooter-bms-engaged-problem-reset` (troubleshooting) | "bms engaged", "bms reset", "bms problem" |
| 3 | `/blog/electric-scooter-for-delivery-riders` + CARGO FAQ | "electric scooter for delivery boy", "cargo electric scooter price" |
| 3 | `/blog/how-to-choose-an-electric-scooter-in-india` | "how to choose electric scooter", "best electric scooter for daily use" |
| 4 | `/test-ride` landing (Delhi, Noida, Gurugram, Ghaziabad, Faridabad once confirmed) | "electric scooter showroom near me", "test ride" |
| 4 | Subsidy explainer, **only** with figures verified against PM E-DRIVE and Delhi EV policy notices | "electric scooter delhi subsidy" |

Also: a short YouTube video per scooter (YouTube autosuggest was not sampled; do it with the real seed list), and press/EV-directory listings for backlinks.

### Published

- 2026-10-15 `/blog/why-indians-love-electric-scooty`: running cost (Delhi petrol ₹102.12, DERC slabs), low-speed rules (CMVR 2(u), 25 km/h, 250 W), AIS-156 and BMS, buyer checklist, FAQPage + BlogPosting + BreadcrumbList. Targets "electric scooty", "electric scooter without licence", "low speed electric scooter", "electric scooter running/charging cost". Market figures from the brief (214% CAGR, 1.7 million riders, 99.9% reliability, "80% of buyers") were left out: no primary source.

## 8. How to measure

Search Console: Performance (queries, pages), Pages (indexing), Core Web Vitals, and the AI Overviews/AI Mode data that now appears under the Web search type. Re-run Lighthouse after each deploy; target home performance 85+. Revisit this file when price and specs land.

## Sources

- Google, [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- Google, [Product snippet structured data](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)
- Google, [Site names](https://developers.google.com/search/docs/appearance/site-names), [Title links](https://developers.google.com/search/docs/appearance/title-link)
- Google Business Profile, [Guidelines](https://support.google.com/business/answer/3038177)
- Search Engine Journal, [Google's AI search guide calls AEO and GEO "still SEO"](https://www.searchenginejournal.com/googles-new-ai-search-guide-calls-aeo-and-geo-still-seo/575026/)
- Autocar India, [Electric scooter and bike sales cross 1 million units in 2026 so far](https://www.autocarindia.com/industry/electric-scooter-and-bike-sales-cross-1-million-units-in-2026-so-far-440147)
- Autopunditz, [India electric two-wheeler sales cross 15 lakh in nine months of 2026](https://www.autopunditz.com/post/india-electric-two-wheeler-sales-cross-15-lakh-2026)
- The Week, [Swiggy partners with Bounce for e-scooters](https://www.theweek.in/wire-updates/business/2025/08/18/dcm63-biz-swiggy-bounce.html); eMobilityPlus, [Zelio 2026 Logix cargo scooter](https://emobilityplus.com/2026/01/13/zelio-e-mobility-launches-2026-logix-electric-cargo-scooter-to-power-indias-last-mile-delivery-ecosystem/amp/)
- Google autocomplete (suggestqueries.google.com, hl=en gl=in), Lighthouse runs and competitor HTML fetched 2026-10-08.

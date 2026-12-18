# wateraday.com: SEO requirements document (PRD)

- Owner: Head of SEO. Written 17 Dec 2026, SGT.
- Status: draft, waiting on Yuyu's remaining decisions (section 12). Nothing in this document has been built, deployed, submitted or sent.
- Updated 18 Dec 2026, SGT: Yuyu approved the seven keyword changes from the DataForSEO volume pull (17 Dec 2026). See section 13 and the change log at the end.
- Updated 18 Dec 2026, SGT: Yuyu approved adding `/water-intake-with-creatine` as Phase 2 slot 3, so Phase 2 now has six guides. Details are in `docs/creatine-water-intake-brief.md` and the change log at the end.
- Builds on: the 17 Dec diagnosis (box file `/workspace/wateraday/diagnosis-2026-12-17.md`).
- Copy rule for every suggestion below: natural wording, and never "official", "best" or "top-rated". No doorway or town-swap pages. No IndexNow.

How to read this document:
- **Verified** means checked by me, with the source and date given.
- **Estimate** or **guess** means a judgement, not a measurement. Treat it that way.

---

## 1. Summary

### Where things stand
- The SEO fixes from the diagnosis are in the code, but they are not live.
  - Commit `034b165` ("fix redirection and apex", 17 Dec 2026, 10:44 SGT) is on local `main`, and the working tree is clean.
  - The live site still serves the old build. Build id `3ae341169088bf789d141ba593b2d7a7` was the same at about 08:00 SGT and at 10:49 SGT.
  - The live site still has the old title, apex canonicals, the old robots.txt that blocks `/*.js$`, and `/about` returns 404.
- wateraday ranks around position 4 for "how much water should I drink" questions.
  - It has had 0 clicks ever.
  - It has had almost no impressions for "water intake calculator" (6 impressions across all time).
  - It has never shown for any "mayo" query.

### Top priorities
1. **Deploy the committed fixes.** This needs Yuyu's yes. Then confirm them live, resubmit the sitemap in Search Console, and request indexing of the homepage.
2. **Finish the trust layer.** That means contact, privacy and terms pages, the /about title, a cited method, and a homepage "By age" table checked against the source.
3. **Clean up the technical loose ends.** Schema types and dates, one robots source, real sitemap `lastmod` values, the not-found canonical, and the mobile hero height.
4. **Build six guides**, in this order (approved 18 Dec 2026, based on US search volume, §13; creatine page added as slot 3, approved by Yuyu 18 Dec 2026):
   1. how many ounces of water a day, by weight (135,000 a month)
   2. how much water is too much in a day (12,100), moved up from Phase 3
   3. how much water should I drink with creatine (5,400), at `/water-intake-with-creatine` (`docs/creatine-water-intake-brief.md`)
   4. recommended daily water intake (3,600). Mayo Clinic is a cited trust source here, not the target.
   5. pregnancy and breastfeeding (1,600 and 1,300)
   6. water for kids (Google Ads returned no data)
   - Caveat: the site is DR 13, so page 1 for the 135,000-a-month head terms will take time. Expect the long-tail sections to bring traffic first (estimate).
5. **Decide what happens to the 342 `/volume` pages** once the new homepage has 8–12 weeks of data. My recommendation is to keep a curated set and noindex the rest. At that review, also keep indexed the everyday pairs with large US search volume, even if they have no impressions yet (§9).

---

## 2. Verified current state (17 Dec 2026)

### 2.1 Code: local repo at `034b165`, read-only

| Item | State in code | Live at 10:49 SGT |
|---|---|---|
| Homepage title | `Water Intake Calculator: How Much Water Should You Drink a Day? \| Water a Day` | Old: `How Much Water Should You Drink Daily? · Water a Day` |
| Homepage meta description | "Free water intake calculator. Estimate how much water you should drink a day by weight, height, age, sex and activity, in litres, cups and ounces." | Old: "Calculate Your Optimal Daily Hydration Needs in Seconds" |
| Homepage H1 | "Water Intake Calculator: How Much Water Should You Drink a Day?" (`components/DailyWaterHero.tsx`) | Old: "How much water is your day?" |
| Calculator first render | Computed on the server with default inputs (male, 28, 70 kg, 170 cm, moderate) | Old: shows "0 L" until JS runs |
| Sources and FAQ | `components/home/HomeSourcesFaq.tsx`: H2 "What health sources say about daily water intake" (National Academies and Mayo Clinic, both linked), H2 "Water intake questions" with 6 FAQs, FAQPage JSON-LD, and a "not medical advice" line | Not live |
| Host | `siteConfig.url = https://www.wateraday.com`. Canonicals, sitemap, `app/robots.ts`, `public/robots.txt`, `.env.production` (not opened) and `wrangler.jsonc` all use www | Live still uses the apex |
| JSON-LD | Real `<script type="application/ld+json">` tags via `components/StructuredData/JsonLd.tsx`: Organization (logo `/icons/logo-square.png`), WebSite, WebApplication | Live has JSON-LD only inside the RSC payload |
| robots | `public/robots.txt` and `app/robots.ts` both say `Allow: /` and `Disallow: /api/`, with Host and Sitemap on www | Live still blocks `/*.js$` and `/*.json$` and points to the apex |
| /about | `app/(marketing)/about/page.tsx`: who runs it, how the calculator works (Mifflin–St Jeor × activity factor, read as ml), sources, not medical advice, contact via yuurrific.com | Live returns 404 |
| /about title | `About Water a Day \| Water a Day`: the brand appears twice (loose end confirmed) | n/a |
| og:image | All pages build it with `absoluteUrl()`, which uses `siteConfig.url.origin` (www), so the code looks correct. The "still apex" loose end is what the live (old) build shows | Live og:image on /dehydration, /volume-converter and /volume/* uses `https://wateraday.com/api/og?...` |
| Article schema | /dehydration, /volume-converter and every /volume page use Article with author "Yuyu", and `datePublished` = `dateModified` = `2022-04-22` hard-coded | Live shows author "Admin" |
| WebSite schema | `WebsiteJsonLd` is rendered on /dehydration, /volume-converter and /volume/* with the page URL as the WebSite `url` | Same |
| Sitemap | `app/sitemap.ts`: /, /dehydration, /volume-converter, /about, plus 19 × 18 = 342 /volume pairs (346 total). Every `lastModified` is `new Date()` | Live has 345 apex URLs, all with the same lastmod |
| Contact, privacy, terms | None. The footer links only to About | /privacy, /contact, /terms and /llms.txt all return 404 |
| Mobile hero | `min-h-[100dvh]` on the hero grid (`DailyWaterHero.tsx` line 90) | Same |
| Analytics in layout | Seline, Beam Analytics, a `sa_event` (Simple Analytics) stub, and a noscript pixel on `stats.wateraday.com` | Same |
| Repo notes | `seo/roast-roadmap.md` (17 Dec) lists items 7–9 as "next": llms.txt, referring-domain gap, hero height | n/a |

### 2.2 Search Console (seogets, `sc-domain:wateraday.com`, pulled 17 Dec 2026)

**Totals**

| Period | Clicks | Impressions | Avg position |
|---|---|---|---|
| Last 28 days (18 Nov – 15 Dec 2026) | 0 | 1,501 | 5.85 |
| Last 90 days (17 Sep – 15 Dec 2026) | 0 | 1,563 | 6.79 |
| All data (4 Aug 2025 – 15 Dec 2026) | 0 | 2,234 | 14.14 |

**Where the impressions come from**
- Homepage, all data: 1,559 impressions (page-level count), position 7.09.
- /dehydration: 225 impressions, position 4.93.
- /volume-converter: 136 impressions, position 3.26.
- 62 /volume URLs: 1,590 impressions, 0 clicks.

**Queries, all data**
- "how much water should i drink": 892 impressions, position 4.27.
- "how much water should i drink a day": 355 impressions, position 4.14.
- "how to get rid of dehydration": 87 impressions, position 2.43.
- "3785.41 * 0.910": 161 impressions, position 3.01. This looks like a calculator-style query, not a real searcher intent.
- Any query containing "calculat" or "intake": 5 queries, 6 impressions.
- "mayo", "weight", "kg", "lb", "pregnan" and "kid": 0 impressions.
- Anonymised queries: 323 impressions.

**Audience and spikes**
- Countries, 90 days: Brazil 294, Azerbaijan 142, Russia 100, US 71 (position 27.9). Singapore has no rows.
- Devices, 90 days: desktop 1,543, mobile 19.
- Daily impressions spiked between 26 Nov and 7 Dec 2026, peaking at 262 on 1 Dec.

**Limits**
- Indexing coverage: seogets only provides it for "super sites", so it is not available here.
- seogets One Click Setup isn't done: no brand, content-group or topic-cluster data.

### 2.3 Seline (project "Water a Day", pulled 17 Dec 2026)
- Last 30 days: 47 visits.
- Last 6 months: 396 visits. 253 of the sessions entered on `/`.
- Referrers listed include google.com, search.brave.com and launch directories (nicklaunches, confettisaas, tinyshelf, launchpadly, easylaunch, launchstreak). Counts were not pulled.

### 2.4 Core Web Vitals
- PageSpeed Insights API, no key, 17 Dec 2026 about 10:45 SGT: **HTTP 429 quota exceeded** for both URLs on both mobile and desktop. There is no measurement.
- Facts from this morning's live HTML fetch:
  - Homepage HTML: 181 KB.
  - /volume-converter HTML: 989 KB (342 internal pair links plus the RSC payload).
  - /volume/liter/milliliter HTML: 170 KB.
- Guess: these page sizes, `framer-motion` in the hero and three analytics scripts are the most likely CWV risks. This must be measured, not assumed.

### 2.5 Competitor reference: thewaterintakecalculator.com (diagnosis, 17 Dec)
- Exact-match domain; "Water Intake Calculator" in the title and H1.
- Mayo Clinic named on its homepage, FAQ and About pages.
- FAQPage and WebApplication schema.
- About 6 pages, registered 16 May 2025.
- Its canonical points at a replit.app host that returns 404, and it still ranks.
- The web search tool also returned these calculator pages for "water intake calculator" (not Google positions): hydrationguide.com, calculatorpark.com, aqua-calc.com, realwater.app, omnicalculator.com, gigacalculator.com, calculatorfox.org ("Mayo Clinic Water Calculator").

---

## 3. Keyword map

Evidence codes:
- **GSC**: wateraday Search Console, all data to 15 Dec 2026.
- **AC**: Google autocomplete (`suggestqueries`, hl=en, gl=us), pulled 17 Dec 2026.
- **VOL**: DataForSEO `keywords_data/google_ads/search_volume/live`, Google Ads, United States (2840), English, pulled 17 Dec 2026 (§13). Volumes are 12-month average monthly US searches. "Recent" means the average of Sep–Nov 2026.
- Google Ads gives one shared volume to close variants, so don't add variants together.
- "No data" means Google Ads returned nothing. It does not mean zero searches.
- The keyword choices below were updated on 18 Dec 2026 with these volumes (approved by Yuyu).
- Caveat: volumes are US searches, while only 71 of wateraday's impressions in the last 90 days came from the US. The site is DR 13, so the head terms are long-term targets, and the long-tail sections should bring traffic first (estimate).

### 3.1 Existing pages

| Page | Primary keyword | Secondary keywords | Evidence |
|---|---|---|---|
| `/` | water intake calculator (VOL 33,100; recent 8,433), alongside "how much water should you drink a day" (110,000; recent 126,667). Keep the current title, which covers both | how much water should I drink a day; how much water should I drink (22,200); how much water to drink a day (33,100); daily water intake calculator (27,100, shared with "daily water intake chart"); how to calculate how much water I should drink (1,300); how much water should i drink with creatine (5,400, as an FAQ that links to `/water-intake-with-creatine`, which owns the keyword from 18 Dec 2026); recommended water intake by age (880); how much water should i drink a day in litres (880). Mayo Clinic mentions stay as a trust signal only (§3.4). Dropped as a target: water intake calculator by age and weight (30) | GSC: "how much water should i drink" 892 impressions, pos 4.27; "…a day" 355, pos 4.14; "how to calculate how much water i should drink a day" 1 impression, pos 2. AC: "water intake calculator" offers "by age", "by weight", "by weight and height", "by age and weight", "kg litre", "pregnancy"; "mayo clinic water intake" offers "mayo clinic water intake calculator"; "how much water should i drink a day mayo clinic" offers "how much water to drink a day calculator mayo clinic" |
| `/about` | (brand / trust page, no target keyword) | how the water intake calculator works | Trust page |
| `/dehydration` | **dehydration symptoms** (VOL 135,000; recent 126,667) | signs of dehydration (74,000); signs of dehydration in adults (9,900); how to rehydrate (3,600); dehydration symptoms in adults (1,000); how to get rid of dehydration (480; keep as an H2, since the page is at about pos 2.4 for it) | GSC: "how to get rid of dehydration" 87 impressions, pos 2.43. AC: "signs of dehydration" offers "in adults", "in elderly", "in women" |
| `/volume-converter` | liquid volume converter | liters to gallons; cups to ml; ml to liters; ounces to liters | GSC: /volume-converter 136 impressions, pos 3.26. GSC queries: "ml in a gallon", "teaspoon to ml", "cup in liter" |
| `/volume/[from]/[to]` (each pair) | "{from} to {to}" (for example "liters to gallons") | "how many {to} in a {from}", "{from} to {to} formula" | GSC: 62 pair URLs with impressions (Appendix A) |

### 3.2 Proposed pages
Each page has a distinct intent, and none is a template swap.

| Proposed route | Primary keyword | Secondary keywords | Evidence (AC, 17 Dec) | Phase |
|---|---|---|---|---|
| `/water-intake-guidelines` | recommended daily water intake (VOL 3,600; recent 4,133) | daily water intake guidelines (40); daily water intake chart (shares 27,100 with "daily water intake calculator"). Mayo Clinic is cited as a source, not a target (§3.4). Dropped as targets: mayo clinic water intake recommendation, mayo clinic daily water intake, how many ounces of water a day mayo clinic (all no data) | AC: "mayo clinic water intake" offers "recommendation", "guide", "daily water intake"; GSC: "recommended daily water intake" 2 impressions, pos 5; VOL | 2 (4th) |
| `/water-intake-by-weight` | **how many ounces of water a day should I drink** (VOL 135,000; recent 146,667) | how many ounces of water a day (18,100); how many cups of water a day should i drink (12,100; recent 18,833); how many liters of water a day should you drink (9,900); how much water should i drink a day in oz (6,600); water intake by weight (880); how much water should I drink based on my weight (390); water intake calculator by weight (320); half your body weight in ounces of water (140); water intake by weight in kg / lb. Dropped as targets: water intake calculator by weight and height (30), half your body weight in ounces of water calculator (10), water intake calculator by body weight (no data) | AC: "water intake calculator by weight" offers "by body weight", "by weight and height", "daily … by weight"; "how much water should i drink a day in oz" offers "by weight", "calculator", "per weight"; "half your body weight in ounces of water" offers "calculator"; VOL | 2 (1st) |
| `/water-intake-for-kids` | how much water should a child drink a day (VOL: no data for any kids keyword) | water intake for kids; water intake chart for kids; how much water should a 5 year old drink; how many cups of water should a kid drink | AC: "water intake for kids" offers "per day", "chart for kids", "calculator for kids"; "how much water should a child drink" offers "a day", "in ml", "toddler"; "how much water should a 5 year old drink" offers "in litres", "in ml" | 2 (6th) |
| `/water-intake-pregnancy` | how much water should I drink while pregnant (VOL 1,600; recent 1,600) | how much water should I drink while breastfeeding (1,300); water intake pregnancy (390); water intake during pregnancy in litres (50). Dropped as targets: water intake pregnancy calculator (10), pregnancy water intake calculator (20) | AC: "water intake pregnancy" offers "calculator", "in litres", "third trimester"; "how much water should i drink while pregnant" offers "calculator", "first/second/3rd trimester"; "how much water should i drink breastfeeding" offers "calculator", "oz"; VOL | 2 (5th) |
| `/water-intake-exercise-heat` (speculative) | how much water should an athlete drink a day (VOL 390) | how much water should I drink when exercising (70); how much water should i drink during exercise (70). Dropped as targets: how much water should i drink in hot weather (10), water intake calculator for athletes (10) | AC: "how much water should i drink when exercising" offers "during/before/after exercise"; "how much water should i drink in hot weather" offers several variants | 3 |
| `/drinking-too-much-water` | **how much water is too much in a day** (VOL 12,100; recent 9,900) | can you drink too much water (8,100); can you drink too much water and die (4,400); can you drink too much water in a day (1,000) | AC: "can you drink too much water" offers "in a day", "and die", "at once"; VOL | 2 (2nd, moved up from Phase 3) |
| `/water-intake-with-creatine` | **how much water should i drink with creatine** (VOL 5,400; recent 4,733) | how much water to drink with creatine; how much water with 5g creatine; how much water should i drink with creatine a day; how much water should i drink with creatine loading phase; creatine water intake calculator; creatine water intake by weight; does creatine dehydrate you; how many ounces of water should i drink with creatine. These long-tail variants come from autocomplete and have no verified volumes. | VOL (DataForSEO, 17 Dec 2026). AC (18 Dec 2026): "how much water should i drink with creatine" offers "a day", "monohydrate", "gummies", "3g", "in oz", "5g", "women", "loading phase", "calculator"; "creatine water intake" offers "calculator", "by weight", "chart", "per kg". Brief: `docs/creatine-water-intake-brief.md` | 2 (3rd, added 18 Dec 2026) |
| `/water-intake-older-adults` (speculative) | how much water should an elderly person drink a day (VOL 110) | how much water should an elderly person drink (170); signs of dehydration in elderly (480), which could instead be a section on /dehydration. Dropped as a target: how much water should an older person drink a day (10) | AC offers several variants | 3 |

### 3.3 Variants and where they belong
Each variant gets one owning page, so pages don't compete with each other.

| Variant | Owning page | Notes |
|---|---|---|
| "mayo clinic water intake calculator" | `/` | Calculator intent. The homepage already has the Mayo FAQ and a cited source. Never imply Mayo Clinic made or endorses the tool. Trust signal only: VOL averages 8,100, but almost all of it came from a Jun–Aug 2026 spike, and it has been 10–20 a month since Sep (§3.4). |
| "mayo clinic water intake recommendation / guide" | `/water-intake-guidelines` | Information intent. Compare the National Academies, Mayo Clinic and others, each cited. These Mayo variants returned no data (VOL), so they are mentions, not targets. |
| "by weight", "half your body weight in ounces", "in oz / cups" | `/water-intake-by-weight` | Add a by-weight table in kg, lb, L, oz and cups. Explain the rules of thumb and their limits. |
| "how many ounces of water a day", "how many cups of water a day", "how many liters of water a day", and their "should i drink" forms | `/water-intake-by-weight` | Added 18 Dec. These are the page's main demand (135,000 for "how many ounces of water a day should i drink"). Answer them with amounts in oz, cups and liters, then the by-weight table. |
| "by age" | `/` for adults; `/water-intake-for-kids` for under 18 | The calculator only covers ages 18–100 (verified on /about). |
| "for kids", "5 year old", "toddler" | `/water-intake-for-kids` | No calculator reuse: the adult formula must not be applied to children. |
| "pregnancy", "breastfeeding" | `/water-intake-pregnancy` | Values must come from cited sources. No adult-calculator adjustment unless a source supports one. |
| "how to get rid of dehydration" | `/dehydration` | Already at position 2.43, so make the page answer this directly, as an H2. |
| "dehydration symptoms", "signs of dehydration" | `/dehydration` | Added 18 Dec. "dehydration symptoms" (135,000) is the page's primary keyword. |
| "with creatine", "on creatine", "creatine water intake", mixing 3 g or 5 g, loading phase | `/water-intake-with-creatine` | Added 18 Dec. The homepage keeps its creatine FAQ as the short answer and links to this page. Don't say creatine needs extra water on top of the normal daily amount; no trial sets a creatine-specific target. |

### 3.4 Mayo Clinic terms: trust signal only (approved 18 Dec 2026)
- VOL: "mayo clinic water intake calculator" averages 8,100 a month, but almost all of that came from Jun–Aug 2026 (18,100–40,500). It was 10–20 a month from Sep to Nov 2026.
- Other Mayo variants are small or have no data: "mayo clinic water intake" 50, "how much water should i drink a day mayo clinic" 10, "mayo clinic water consumption" 10. "mayo clinic water intake recommendation", "mayo clinic daily water intake" and "mayo clinic water intake guide" returned no data.
- Requirement: keep the Mayo Clinic FAQ and citation on the homepage, and cite Mayo Clinic in the guidelines guide, as trust signals. Don't target Mayo variants, don't put "Mayo Clinic" in a title, and never imply Mayo Clinic made or endorses the tool.

### 3.5 Terms dropped as targets (approved 18 Dec 2026)
Dropped as keyword targets only. They can still appear naturally in copy.
- 30 a month or less (VOL): "water intake calculator by age and weight" (30), "water intake by age" (30), "water intake calculator by weight and height" (30), "pregnancy water intake calculator" (20), "water intake pregnancy calculator" (10), "half your body weight in ounces of water calculator" (10), "daily water intake chart by age" (10), "water intake calculator for athletes" (10), "how much water should i drink in hot weather" (10), "how much water should an older person drink a day" (10).
- No data (VOL): "mayo clinic water intake recommendation", "mayo clinic daily water intake", "mayo clinic water intake guide", "water intake calculator by body weight", "calculator for daily water intake", "water intake by age and gender", "how much water should i drink breastfeeding a day".
- Kids keywords also returned no data, but they are not dropped: the kids guide stays, last in the Phase 2 order.

---

## 4. Titles, meta descriptions and headings per page

### 4.1 `/` (homepage). The code is mostly done; deploy it, then tune.
- **Title** (in code): "Water Intake Calculator: How Much Water Should You Drink a Day? | Water a Day". Keep it.
- **Meta description** (in code). Keep it. Optional later test: "Free water intake calculator. See how much water to drink a day by weight, height, age, sex and activity, in litres, cups and ounces, with National Academies and Mayo Clinic guidance."
- **H1**: "Water Intake Calculator: How Much Water Should You Drink a Day?" (in code).
- **H2s, in order:**
  - "What health sources say about daily water intake" (in code)
  - "Water intake questions" (in code)
  - "Your day in water"
  - "What changes your water needs?"
  - "Balance" → retitle to "Too little or too much water"
  - "How much water should you drink in a day?" → retitle to "Daily water intake by age and sex" (this is the table)
  - "Convert water volumes"
  - "Everyday measures"
  - "Keep learning" → retitle to "Water intake guides"
- **FAQ** (under "Water intake questions", approved 18 Dec 2026): add "How much water should I drink with creatine?" (VOL 5,400; recent 4,733). Answer from a cited source, and add it to the FAQPage JSON-LD so the markup matches the visible FAQ. Keep this FAQ after `/water-intake-with-creatine` is built, and link the answer to that page (§3.2, §5). Optional: "How much water should I drink a day to lose weight?" (1,900).
- **H3s:** keep the existing ones ("Body", "Movement", "Heat", "Environment", "Health and life stage", "Too little", "Too much", "By age", "Dehydration signs").
  - Add one H3 per new guide card under "Water intake guides".
- **"Footer" as an H2:** a visually hidden "Footer" heading shows up as an H2 on every page (live, verified). Change it to an `aria-label` on `<footer>`, not a heading.

### 4.2 `/about`
- **Title:** "About Water a Day: Who Runs It and How the Calculator Works". Set it as `absolute` so the brand isn't added twice.
- **Meta description** (in code): keep it.
- **H1:** "About Water a Day".
- **H2s:** "Who runs this site", "How the calculator works", "Sources", "Not medical advice", "Contact" (all in code).
  - Add "How we review and update content" (see section 7).

### 4.3 `/dehydration`
- **Primary keyword:** "dehydration symptoms" (VOL 135,000), approved 18 Dec 2026.
- **Title:** "Dehydration Symptoms: Signs, Causes and How to Get Rid of It | Water a Day".
- **Meta description:** "Learn the symptoms and signs of dehydration in adults, who is most at risk, how to get rid of dehydration and rehydrate safely, and when to get medical help. Sources cited."
- **H1:** "Dehydration symptoms: signs, causes and how to get rid of it".
- **H2s:**
  - "What is dehydration?"
  - "Signs of dehydration" (keep; it also covers "dehydration symptoms"), with H3s "Thirst and dry mouth", "Dizziness and headaches", "Fatigue and overheating", "Dark urine and electrolyte imbalance"
  - "Who is at risk of dehydration?", with H3s "Older adults", "Children", "Athletes", "Certain health conditions"
  - "How to get rid of dehydration", which replaces "Treating Dehydration" and answers the GSC query directly
  - "Preventing dehydration"
  - "When to get medical help" (new)
  - "Sources" (new)
  - Drop "Conclusion".
- **Headings:** use sentence case throughout.

### 4.4 `/volume-converter`
- **Title:** "Liquid Volume Converter: Litres, Cups, Ounces and Gallons | Water a Day".
- **Meta description:** "Convert litres, millilitres, cups, fluid ounces, gallons, quarts, pints, tablespoons and teaspoons. US and imperial units, with formulas and tables."
- **H1:** "Liquid Volume Converter" (currently "Convert Water Volume").
- **H2s:** "Common conversions" (new, linking to the curated pair pages), "How to convert units of volume", "Volume conversion table", "US vs imperial units" (new, short).
  - Drop "What is Volume?" and "How to Calculate Volume", or merge them into one short H2.

### 4.5 `/volume/[from]/[to]` (template)
- **Title template:** "{From} to {To} Converter ({fromSymbol} to {toSymbol}) | Water a Day", for example "Liters to US Gallons Converter (L to gal) | Water a Day".
- **Meta description template:** "Convert {from plural} to {to plural}. 1 {from} = {factor} {to plural}. Formula, worked example and a conversion table."
- **H1:** "{From} to {To}".
- **H2s:** "How to convert {from plural} to {to plural}", "{From} to {To} conversion table", "Related conversions".
- **H3s:** "Formula", "Example", "What is a {from}?", "What is a {to}?".
- **Grammar fixes:**
  - Pluralise correctly, for example "How many US liquid gallons are in a liter?" (live currently reads "How Many US liquid gallon Are in a Liter?").
  - Fix "cubic foots".
  - Use consistent capitalisation of unit names.

### 4.6 Proposed guides: title, meta, H1 and outline
All of these must be written by a person (or a Content Writer, if CoS approves), checked against the cited sources, and dated.

**`/water-intake-guidelines`** (Phase 2, 4th)
- Primary keyword: "recommended daily water intake" (VOL 3,600). Mayo Clinic is a cited source in "What Mayo Clinic says", not a target (§3.4).
- Title: "Recommended Daily Water Intake: What Health Guidelines Say | Water a Day"
- Meta: "How much water health bodies suggest each day, from the National Academies to Mayo Clinic, in litres, cups and ounces, and why your number may differ."
- H1: "Recommended daily water intake: what the guidelines say"
- H2s:
  - "National Academies adequate intake"
  - "What Mayo Clinic says"
  - "Other guidelines". Use EFSA or the UK NHS only if cited.
  - "Why total water is not the same as drinking water"
  - "Guidelines in litres, cups and ounces" (a table)
  - "Use the calculator for a personal estimate"
  - "Sources"

**`/water-intake-by-weight`** (Phase 2, 1st)
- Primary keyword: "how many ounces of water a day should I drink" (VOL 135,000), approved 18 Dec 2026.
- Title: "How Many Ounces of Water a Day Should You Drink? By Weight | Water a Day"
- Meta: "How many ounces, cups and liters of water to drink a day, with a table by body weight in kg and lb, and the common rules of thumb explained with their limits."
- H1: "How many ounces of water a day should you drink?"
- H2s:
  - "How many ounces of water a day"
  - "How many cups of water a day"
  - "How many liters of water a day"
  - "Water intake by weight table (kg and lb)"
  - "The 'half your body weight in ounces' rule: where it comes from and its limits"
  - "Why weight is only one factor"
  - "Calculate your own estimate"
  - "Sources"
- Requirement: every rule of thumb must cite a source, or be clearly labelled as a common rule with no single authoritative source.

**`/water-intake-for-kids`** (Phase 2, 6th)
- Title: "How Much Water Should a Child Drink a Day? By Age | Water a Day"
- Meta: "Daily water needs for children and teens by age, in litres, cups and ounces, based on National Academies adequate intakes, plus signs a child needs more."
- H1: "How much water should a child drink a day?"
- H2s:
  - "Water intake for kids by age" (table)
  - "How much of that comes from drinks vs food"
  - "Signs of dehydration in children"
  - "Tips to help children drink enough"
  - "When to call a doctor"
  - "Sources"
- No calculator.

**`/water-intake-pregnancy`** (Phase 2, 5th)
- Title: "Water Intake During Pregnancy and Breastfeeding | Water a Day"
- Meta: "How much water health guidelines suggest during pregnancy and breastfeeding, in litres, cups and ounces, and when to talk to your doctor or midwife."
- H1: "How much water should you drink while pregnant or breastfeeding?"
- H2s:
  - "During pregnancy"
  - "While breastfeeding"
  - "In litres, cups and ounces"
  - "Signs you may need more"
  - "When to talk to your doctor or midwife"
  - "Sources"

**`/drinking-too-much-water`** (Phase 2, 2nd; moved up from Phase 3 on 18 Dec 2026)
- Primary keyword: "how much water is too much in a day" (VOL 12,100). Secondary: "can you drink too much water" (8,100).
- Title: "How Much Water Is Too Much in a Day? | Water a Day"
- Meta: "How much water is too much in a day, the signs of drinking too much, who is at higher risk, and when to get medical help. Sources cited."
- H1: "How much water is too much in a day?"
- Outline to draft before writing: how much is too much (cited), signs of drinking too much, who is at higher risk, can you drink too much water, when to get medical help, Sources.
- Every number must come from a linked primary source. Include the medical disclaimer.

**`/water-intake-with-creatine`** (Phase 2, 3rd; added 18 Dec 2026, approved by Yuyu)
- Full brief: `docs/creatine-water-intake-brief.md` (keywords, headings, links and fact-check rules).
- Primary keyword: "how much water should i drink with creatine" (VOL 5,400; recent 4,733). Secondary variants (mixing 5 g or 3 g, daily total, loading phase, ounces, by weight or chart, calculator, "does creatine dehydrate you") come from autocomplete and have no verified volumes.
- Title: "How Much Water Should You Drink with Creatine? | Water a Day"
- Meta: "How much water to mix with a 3–5 g creatine dose, how much to drink across the day, what changes in a loading phase, and what the research says about dehydration and cramps."
- H1: "How much water should you drink with creatine?"
- Short answer under the H1: mix each 3–5 g dose with about a glass of water; across the day, drink your usual amount for your body weight, activity and heat.
- H2s:
  - "How much water to mix with creatine" (H3s: "5 g of creatine", "3 g of creatine", "Gummies, HCl and other forms")
  - "How much water to drink a day while taking creatine"
  - "Creatine water intake by body weight (chart)": the site's own calculator estimate by body weight in kg and lb, labelled as the normal estimate, not a creatine-adjusted target. No "creatine buffer".
  - "Loading phase vs maintenance: does it change how much you drink?" (H3s: "Loading phase (about 20 g a day for 5–7 days)", "Maintenance (3–5 g a day)")
  - "Does creatine dehydrate you or cause cramps?"
  - "Creatine and water weight"
  - "How much water is too much on creatine?"
  - "Signs you need more fluids"
  - "Who should ask a doctor first"
  - "Calculate your own estimate"
  - "Creatine and water questions" (visible FAQ, with FAQPage JSON-LD)
  - "Sources"
- Guardrails: don't say creatine requires extra water on top of the normal daily amount, and don't repeat the myth that creatine causes dehydration or cramps. Cite the ISSN position stand (Kreider et al. 2017) and Lopez et al. 2009. Keep mixing water and daily total separate. Verify the mixing amount (about 75 mL per gram, currently from Legion, a secondary source) against a primary or manufacturer source. Include the medical disclaimer and a visible "Last reviewed" date.

### 4.7 Fact-checking before any publish

**Homepage "By age" table (verified on the live page, 17 Dec)**
- It shows ranges such as "1-3 years 1.3-2.1 L" and "4-8 years 1.7-2.4 L".
- My understanding is that the National Academies give single adequate-intake values:
  - 1–3 y: 1.3 L
  - 4–8 y: 1.7 L
  - 9–13 y: boys 2.4 L, girls 2.1 L
  - 14–18 y: boys 3.3 L, girls 2.3 L
  - pregnancy: 3.0 L
  - lactation: 3.8 L
- **Unverified:** these values come from my memory of the National Academies report, not from a fresh read of it. Check every number against https://www.nationalacademies.org/read/10925/chapter/6 before publishing.

**Calculator method**
- `lib/water-intake.ts` treats Mifflin–St Jeor BMR × activity factor (kcal) as ml per day. A "1 ml per kcal" rule of thumb exists in older nutrition references.
- **Unverified:** I have not confirmed this rule against a source. The /about page should cite one, or describe it plainly as the site's own rule of thumb.

---

## 5. Internal linking

**Verified now (live and code)**
- The homepage links to 42 /volume pages, /volume-converter and /dehydration.
- The footer on every page has 36 "Popular volume conversions" links, 9 "Other projects" sister-site links and about 13 launch-directory badges.
- In code, /dehydration, /volume-converter and the /volume template link to `/#calculator` with the anchor "water intake calculator".

**Requirements**
1. **Hub and spoke**
   - The homepage is the hub.
   - Each new guide links to `/#calculator` once in the intro and once in its "calculate your own estimate" section. Vary the anchors naturally: "water intake calculator", "calculate your daily water intake".
   - The homepage "Water intake guides" section links to every guide, including `/water-intake-with-creatine` (card "Creatine and water").
2. **Cross-links between guides**
   - guidelines ↔ by-weight ↔ too much water ↔ kids ↔ pregnancy ↔ dehydration ↔ creatine
   - Creatine page (added 18 Dec 2026):
     - The homepage creatine FAQ links to `/water-intake-with-creatine` at the end of its answer.
     - `/water-intake-by-weight` links to it once in the body, for example in "Why weight is only one factor".
     - `/dehydration` may link to it once if it has a section on causes or myths.
     - The creatine page links to `/#calculator`, `/water-intake-by-weight`, `/drinking-too-much-water` and `/dehydration`.
   - Each guide links to 2–3 relevant siblings in the body, not in a sitewide block.
3. **Footer**
   - Add About, Contact, Privacy and Terms.
   - Cut "Popular volume conversions" from 36 links to the 8 most water-relevant pairs: L↔US fl oz, L↔US cup, ml↔US cup, L↔US gallon, plus a "All conversions" link to /volume-converter.
   - Decision for Yuyu: whether the sister-site and directory badges stay sitewide or move to /about (see section 12).
4. **/volume-converter as the hub for pair pages**
   - Pair pages link back to it (exists).
   - The converter lists only the indexable pairs, after the section 9 decision.
5. **Breadcrumbs**
   - On guides: Home › Guides › {page}.
   - On pair pages: Home › Volume converter › {pair}.
   - Add matching BreadcrumbList schema.
6. **No orphans**
   - Every sitemap URL needs at least one internal link from an indexable page.

---

## 6. Schema

| Page | Keep / add | Remove / fix |
|---|---|---|
| Layout (all pages) | Organization (name, url `https://www.wateraday.com/`, logo `/icons/logo-square.png`) | n/a |
| `/` | WebSite (home URL only), WebApplication (in code), FAQPage (in code, matches the visible FAQs) | n/a |
| `/about` | AboutPage, with `mainEntity` Person: name "Yuyu", url `https://www.yuurrific.com`, `sameAs` `https://x.com/swSalim`. No job titles or credentials | n/a |
| `/dehydration` and new guides | Article with author Person (Yuyu, url yuurrific.com), real `datePublished` and `dateModified`, image, publisher Organization; BreadcrumbList; FAQPage only where a visible FAQ exists | Remove the per-page WebSite block; replace the hard-coded `2022-04-22` dates |
| `/volume-converter` | WebPage (or WebApplication if framed as a tool), BreadcrumbList | Article type; per-page WebSite; shared 2022 date |
| `/volume/[from]/[to]` | WebPage plus BreadcrumbList | Article type (a unit pair is not an article); per-page WebSite whose `url` is the pair URL |

**Notes**
- **Known fact, not re-checked today:** Google limited FAQ rich results to well-known government and health sites in August 2023 (Google Search Central). So FAQPage here is for clarity, not a rich-result win.
- Don't add MedicalWebPage or `reviewedBy` unless a qualified reviewer actually reviews the page. Never invent one.

---

## 7. E-E-A-T and trust pages

| Page | Status (17 Dec) | Requirement |
|---|---|---|
| `/about` | In code; live 404 | Fix the title (§4.2). Add "How we review and update content": who writes, which sources are allowed (National Academies, Mayo Clinic, NHS, CDC, EFSA, peer-reviewed), how corrections are handled, and a visible "Last reviewed" date. Keep the "personal project, not a medical organisation" wording. No credentials. |
| `/contact` | Missing | A plain page with one contact email. **Decision for Yuyu:** which address. No form unless he wants one. |
| `/privacy` | Missing | Must list exactly what runs: Seline, Beam Analytics, the `sa_event` stub and the `stats.wateraday.com` pixel (verified in `app/layout.tsx`), plus Cloudflare hosting. State that calculator inputs are not stored, but only after confirming that no analytics event sends input values (not checked). If AdSense is ever added, update it first. |
| `/terms` | Missing | A short, plain terms-of-use page: information only, not medical advice, no warranty, external links. |
| Sources and method | In /about and the homepage | Every guide ends with a "Sources" list of linked primary sources. Each numeric claim maps to a source. |
| Dates | Hard-coded 2022 in schema | A visible "Last reviewed {date}" on guides, matching `dateModified`. |
| Author | Article author "Yuyu" in code | Link the author name to /about, not only yuurrific.com. Don't claim expertise he doesn't have. |
| Medical disclaimer | Homepage and /about (in code) | Also needed on every health guide. Pregnancy and kids pages must say to consult a doctor or midwife. |

---

## 8. Technical requirements

| # | Item | Verified state | Requirement and acceptance check |
|---|---|---|---|
| T1 | Deploy | Commit `034b165` is not live; build id unchanged as of 10:49 SGT, 17 Dec | Deploy with Yuyu's yes. Check: live `<title>` is the new title; `x-vinext-build-id` has changed |
| T2 | Host | Apex 301s to www (live). Code uses www everywhere | After deploy: canonical, og:url, og:image and twitter:image on /, /about, /dehydration, /volume-converter and one /volume page all start with `https://www.wateraday.com` |
| T3 | og:image | Code uses `absoluteUrl()` (www); live shows the apex | Same check as T2. If any apex URL remains, find the source and fix it |
| T4 | robots | Two sources (`public/robots.txt` and `app/robots.ts`), both `Disallow: /api/`. Live still has the old `/*.js$` block | Keep one source (`app/robots.ts`) and delete the static file, or the reverse. Allow `/api/og` so social and Google crawlers can fetch OG images. Check: live robots.txt has no `.js` rule and allows `/api/og` |
| T5 | Sitemap | 346 URLs in code; `lastModified: new Date()` on every URL | Use real last-changed dates (a constant per page, updated when content changes). After §9, include only indexable URLs. Submit in Search Console (Yuyu). Check: every `<loc>` returns 200 with no redirect, and the count matches the decision |
| T6 | Not-found pages | Root layout sets `alternates.canonical = siteConfig.url.href`. Live 404 showed canonical = homepage and robots "noindex, index" | Not-found must not inherit the homepage canonical, and must output a single `noindex`. Check: curl a made-up URL and get 404, no canonical, one robots meta with noindex |
| T7 | Mobile hero | `min-h-[100dvh]` | Remove the forced height so the estimate is visible at 390×844 without scrolling. Check with a screenshot at 390 px |
| T8 | Core Web Vitals | PSI API returned 429 (no key, 17 Dec). Homepage 181 KB HTML; /volume-converter 989 KB HTML | Re-run PSI (mobile and desktop) after deploy, with an API key or from the PSI web UI. Targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (Google's "good" thresholds). Cut /volume-converter HTML size (fewer pair links, smaller RSC payload) |
| T9 | http → https | Couldn't test from the box (empty reply on port 80 for every host, including example.com) | Hacker checks `curl -I http://wateraday.com/` and `http://www.wateraday.com/`: both should 301 to `https://www.wateraday.com/` |
| T10 | llms.txt (optional) | 404 live; listed as "next" in `seo/roast-roadmap.md` | Low priority. If built, plain text from the same source strings as the FAQ, with no new claims |
| T11 | Search Console | Property exists; seogets setup incomplete | Yuyu: resubmit the sitemap and request indexing of `/` after deploy. Optional: run seogets One Click Setup (it costs seogets AI credits) |

---

## 9. Decision: do the 342 `/volume` pages stay indexed?

### Facts (GSC, all data 4 Aug 2025 – 15 Dec 2026, page dimension)
- The sitemap has 342 pair URLs: 19 units × 18 targets.
- 62 of the 342 had any impressions; 280 had none.
- Those 62 pages total 1,590 impressions and **0 clicks**.
- Impressions per page:
  - 1 impression: 6 pages
  - 2–4: 13 pages
  - 5–19: 24 pages
  - 20 or more: 19 pages
- 24 of the 62 have an average position of 10 or better.
- Top pages:

| Page | Impressions | Avg position |
|---|---|---|
| us-liquid-gallon → milliliter | 173 | 3.77 |
| milliliter → liter | 155 | 7.23 |
| us-teaspoon → milliliter | 155 | 28.96 |
| liter → milliliter | 146 | 7.17 |
| liter → imperial-cup | 128 | 6.12 |
| milliliter → us-teaspoon | 128 | 7.42 |

- The full list of 62 is in Appendix A.
- Many pairs have little link to water (for example imperial-teaspoon ↔ cubic-foot).
- Each page is a template (about 873 words on a sampled page). A sitewide footer plus the converter hub (989 KB HTML) link to them.

### Options

**A. Keep all 342 indexed (status quo)**
- Upside: no work, and pages keep collecting long-tail impressions.
- Downside (guess): the site's topic is spread across converters, which likely dilutes the "water intake" signal. Sitewide links go mostly to pages with no clicks.

**B. Curated set (recommended)**
- Keep indexed the pairs with impressions (62) plus water-relevant everyday pairs: litres, millilitres, US cups, US fl oz and US gallons, both directions. Estimate: 60–90 URLs.
- **Added 18 Dec 2026 (approved by Yuyu):** don't noindex a pair only because it has no impressions if its conversion term has large US search volume and the units are everyday ones. Include these everyday high-volume pairs in the allowlist, both directions where the pair exists:
  - US fluid ounce ↔ milliliter ("ounces to ml" / "ml to ounces": 301,000 a month, VOL)
  - US liquid gallon ↔ US liquid quart ("gallons to quarts": 110,000)
  - liter ↔ US fluid ounce ("ounces to liters" / "liters to ounces": 90,500)
  - milliliter ↔ liter ("liters to ml": 74,000; "ml to liters": 27,100)
  - US teaspoon ↔ milliliter ("how many ml in a teaspoon": 74,000; "tsp to ml": 49,500)
  - US liquid gallon ↔ liter ("liters to gallons": 90,500; "gallons to liters": 49,500)
  - liter ↔ US cup ("liters to cups": 27,100; "cups to liters": 22,200)
  - US tablespoon ↔ milliliter ("tablespoons to ml": 27,100)
  - US liquid quart ↔ liter ("quarts to liters": 18,100)
- Some of these already have impressions (for example milliliter ↔ liter and teaspoon ↔ milliliter). Others have almost none: /volume/us-fluid-ounce/milliliter had 2 impressions all time, and /volume/us-liquid-gallon/us-liquid-quart had 5 (GSC).
- Still noindex the obscure pairs, such as imperial tablespoon ↔ cubic inch. Estimate: the allowlist stays around 70–90 URLs.
- Converters stay secondary to water intake. These SERPs belong to dedicated conversion sites (estimate), and the dilution concern above still stands.
- Set the rest to `noindex, follow` and remove them from the sitemap. Keep them live, returning 200, for users.
- Cut footer links to 8 pairs (§5).
- Upside: a tighter site focus and a smaller crawl surface, with nothing deleted.
- Downside: possible small loss of long-tail impressions on dropped pairs, which have had 0 clicks so far.

**C. Noindex all 342 and keep only /volume-converter indexed**
- Upside: the strongest focus.
- Downside: drops the 24 pages that rank on page 1 and the 1,590 impressions. Too aggressive without click data.

**D. Consolidate into the converter** (301 every pair to `/volume-converter#pair`)
- Upside: the simplest site.
- Downside: loses pair-specific intent and is hard to undo.

### Recommendation
Option **B**, carried out in **Phase 3**, after the homepage fixes have had **8–12 weeks** live. That keeps the effect of the homepage change measurable on its own.
- Re-pull page data at that point and keep any pair with ≥ 1 click or ≥ 20 impressions in the period, plus the everyday high-volume pairs listed under option B (added 18 Dec 2026).
- Judgement call: the 20-impression threshold is my choice, not a standard.
- Needs Yuyu's yes.

---

## 10. Measurement

### Baseline (GSC via seogets; Seline; 17 Dec 2026)
- **Site:**
  - 28 days to 15 Dec: 0 clicks, 1,501 impressions, avg position 5.85
  - 90 days: 0 clicks, 1,563 impressions, avg position 6.79
- **Calculator queries** (contain "calculat" or "intake"): 6 impressions all data.
- **Mayo queries:** 0.
- **"how much water should i drink" (+ "a day"):** 892 + 355 impressions, positions 4.27 and 4.14 (all data).
- **US:** 71 impressions in 90 days, position 27.9. **Mobile:** 19 impressions in 90 days.
- **Seline:** 47 visits in 30 days.

### Targets (all are estimates, not forecasts backed by data)
Measured from the deploy date:

| Metric | 4 weeks | 12 weeks |
|---|---|---|
| Queries containing "calculator" or "intake": impressions per 28 days | > 0 and rising | ≥ 200 |
| Avg position for "water intake calculator" | appears in GSC | ≤ 30 |
| Any "mayo" query in GSC | appears | n/a |
| Site clicks per 28 days | ≥ 1 | ≥ 30 |
| US share of impressions | rising | n/a |
| Mobile impressions | rising | n/a |
| New guides | indexed within 4 weeks of launch | each with ≥ 1 query on page 1–3 |

### Review cadence
- **Weekly:** the existing weekly check. One seogets comparison and a homepage fetch.
- **Monthly:** query and page review for wateraday, run once.
- **12-week checkpoint:** the §9 volume decision and the Phase 3 go or no-go.
- **Annotations:** add a seogets site annotation on the deploy date. This is a write in seogets, so it needs Yuyu's yes.

---

## 11. Phase plan and Hacker briefs
Hacker opens PRs only. Nothing is merged or deployed without Yuyu's yes. Each brief stands alone.

### Phase 0: ship what is already built (quick win)

**P0-1: Deploy commit `034b165`**
- Who: Yuyu, or Hacker with Yuyu's yes.
- Checks:
  - Live homepage `<title>` = "Water Intake Calculator: How Much Water Should You Drink a Day? | Water a Day".
  - `/about` returns 200.
  - robots.txt has no `/*.js$`.
  - Sitemap `<loc>`s are www.
  - Build id has changed from `3ae34116…`.
- Then Yuyu, in Search Console: resubmit `https://www.wateraday.com/sitemap.xml` and use URL Inspection → Request indexing for `/`.

### Phase 1: trust and technical loose ends (quick win, about 1 PR)

**P1-1: Metadata and not-found fixes**
- Files: `app/(marketing)/about/page.tsx`, `app/layout.tsx`, `app/not-found.tsx`, `components/Footer.tsx`.
- Changes:
  - About title becomes `{ absolute: 'About Water a Day: Who Runs It and How the Calculator Works' }`.
  - Remove the root-level `alternates.canonical` default, so each page sets its own.
  - not-found outputs `robots: { index: false }` and no canonical.
  - Replace the visually hidden "Footer" heading with `aria-label="Footer"` on `<footer>`.
- Checks:
  - curl /about shows the brand once in the title.
  - curl `/does-not-exist` returns 404, has no `rel="canonical"`, and has exactly one robots meta containing `noindex`.
  - No `<h2>Footer</h2>`.

**P1-2: robots and sitemap**
- Files: `app/robots.ts`, `public/robots.txt`, `app/sitemap.ts`.
- Changes:
  - Delete `public/robots.txt`, or keep it and delete `app/robots.ts`. Hacker picks whichever the framework actually serves and keeps one.
  - Rules: `allow: ['/', '/api/og']`, `disallow: '/api/'`.
  - Sitemap `lastModified` comes from a per-route constant map, not `new Date()`.
- Checks:
  - `curl https://www.wateraday.com/robots.txt` (on a preview build) shows `Allow: /api/og` and no `.js` rule.
  - Two sitemap fetches a minute apart give identical lastmod values.

**P1-3: Schema cleanup**
- Files: `components/StructuredData/*`, `app/(marketing)/dehydration/page.tsx`, `app/(tools)/volume-converter/page.tsx`, `app/(tools)/volume/[from]/[to]/page.tsx`, `app/(marketing)/about/page.tsx`.
- Changes:
  - Render `WebsiteJsonLd` only on `/`.
  - Volume pages and the converter use WebPage plus BreadcrumbList instead of Article.
  - /dehydration Article gets real `datePublished` and `dateModified` props (the values are a decision for Yuyu; don't invent them). Author is `{ '@type': 'Person', name: 'Yuyu', url: 'https://www.wateraday.com/about' }`.
  - /about adds AboutPage plus Person (name, url, sameAs `https://x.com/swSalim`), with no credentials.
- Checks:
  - Every JSON-LD block parses (`JSON.parse`).
  - No page except `/` has `"@type":"WebSite"`.
  - No `2022-04-22` left in the repo, unless Yuyu confirms it is the true publish date for /dehydration.
  - Rich Results Test shows no errors for /, /dehydration and one volume page.

**P1-4: Trust pages**
- New routes: `app/(marketing)/contact/page.tsx`, `app/(marketing)/privacy/page.tsx`, `app/(marketing)/terms/page.tsx`. Add them to the sitemap and footer.
- Content:
  - Contact: one email, the address Yuyu chooses.
  - Privacy: the exact analytics list from `app/layout.tsx` (Seline, Beam Analytics, Simple Analytics `sa_event`, the stats.wateraday.com noscript pixel), Cloudflare hosting, and what is or isn't collected. Before saying "inputs are not sent", Hacker confirms no analytics call includes calculator values.
  - Terms: information only, not medical advice, no warranty, external links.
- Checks: all three routes return 200 with a self canonical on www; they're linked in the footer and listed in the sitemap; the copy has no "official", "best" or "top-rated".

**P1-5: Homepage accuracy and mobile hero**
- Files: `components/home/DailyGuidelines.tsx` (the "By age" table), `app/(marketing)/about/page.tsx`, `components/DailyWaterHero.tsx`.
- Changes:
  - Replace the age table values with figures checked line by line against the National Academies chapter (§4.7), and link the source under the table.
  - On /about, cite a source for the "1 ml per kcal" rule, or reword it as the site's own rule of thumb.
  - Remove `min-h-[100dvh]` from the hero grid.
  - Add the FAQ "How much water should I drink with creatine?" to `components/home/HomeSourcesFaq.tsx` and to its FAQPage JSON-LD (§4.1, approved 18 Dec 2026).
- Checks:
  - Each table row matches the cited source (reviewer: Head of SEO).
  - At 390 px width, the "Your daily estimate" number is visible without scrolling.
  - The calculator's server-rendered default is still non-zero.
  - The creatine FAQ is visible and present in the FAQPage JSON-LD, and cites a source.
  - Once `/water-intake-with-creatine` exists, the FAQ answer links to it (added 18 Dec 2026).

**P1-6: /dehydration retarget (primary keyword "dehydration symptoms", approved 18 Dec 2026)**
- File: `app/(marketing)/dehydration/page.tsx`.
- Changes: apply the title, meta description and headings in §4.3, add a "When to get medical help" section and a linked "Sources" list.
- Checks: the new title and H1 (both starting "Dehydration symptoms") appear in raw HTML; the H2 "How to get rid of dehydration" exists; at least 2 linked primary sources; the content is not shortened.

**P1-7: Volume template copy**
- Files: `app/(tools)/volume/[from]/[to]/page.tsx`, `app/(tools)/volume-converter/page.tsx`, `config/metrics.ts` (add plural and symbol fields).
- Changes: apply the §4.4 and §4.5 titles, descriptions and headings, plus the pluralisation and capitalisation fixes.
- Checks: spot-check 5 pairs (L→US gal, ml→US cup, cubic-foot→L, US tbsp→ml, imperial pint→L) for correct plurals, symbols and factors.

### Phase 2: strategic content (6 guides, about 1 PR each)
- Who writes: Yuyu, or Content Writer if CoS approves. Hacker only builds the pages.
- Each guide needs:
  - the §4.6 outline
  - ≥ 1 linked primary source per numeric claim
  - a medical disclaimer
  - a visible "Last reviewed" date
  - Article and BreadcrumbList schema
  - links to `/#calculator` and to 2–3 sibling guides
  - a sitemap entry
  - a card in the homepage "Water intake guides" section
- Target: 900–1,800 words of useful content each (estimate). No padding.
- Order:
  Order updated 18 Dec 2026 by US search volume (approved by Yuyu):
  1. `/water-intake-by-weight`: "how many ounces of water a day should I drink" (135,000). Pilot this one first.
  2. `/drinking-too-much-water`: "how much water is too much in a day" (12,100). Moved up from Phase 3.
  3. `/water-intake-with-creatine`: "how much water should i drink with creatine" (5,400). Added 18 Dec 2026 (approved by Yuyu); see `docs/creatine-water-intake-brief.md` and §4.6.
  4. `/water-intake-guidelines`: "recommended daily water intake" (3,600). Mayo Clinic is a cited source only.
  5. `/water-intake-pregnancy`: "how much water should I drink while pregnant" (1,600) and "…while breastfeeding" (1,300).
  6. `/water-intake-for-kids`: "how much water should a child drink a day" (no data).
  - Caveat: the site is DR 13, so the 135,000-a-month head terms are long-term targets. The long-tail sections should bring traffic first (estimate).
- Checks per guide: returns 200 with a www self canonical; title, H1 and meta as §4.6; every number cites a source; no "official", "best" or "top-rated"; linked from the homepage and at least one sibling.

### Phase 3: after the 12-week checkpoint

**P3-1: Volume pruning (if Yuyu approves option B)**
- Files: `app/(tools)/volume/[from]/[to]/page.tsx` (`generateMetadata` → `robots: { index: false, follow: true }` for pairs not in an `INDEXED_PAIRS` allowlist), `app/sitemap.ts` (allowlist only), `components/Footer.tsx` (8 pairs), `app/(tools)/volume-converter/page.tsx` (list allowlisted pairs).
- Checks:
  - Allowlisted pairs, including the everyday high-volume pairs in §9 option B, are indexable.
  - Non-allowlisted pairs return 200 with `noindex, follow`.
  - The sitemap count equals the allowlist count plus the static pages.
  - /volume-converter HTML is under 300 KB (estimate target).

**P3-2: Speculative guides**
- Exercise and heat, older adults. ("Too much water" moved to Phase 2 on 18 Dec 2026.)
- Only if Phase 2 guides show impressions within 8 weeks.

---

## 12. Open decisions for Yuyu
1. **Deploy** commit `034b165` now (P0-1)?
2. **Contact email** for /contact and /privacy.
3. **Dates:** what /dehydration's real publish date is (schema currently says 2022-04-22, but the domain was registered 8 Mar 2024 per RDAP), and whether to show "Last reviewed" dates.
4. **Sitewide footer:**
   - keep the 9 "Other projects" sister links and about 13 launch-directory badges on every page, or move them to /about?
   - Do any directories require the badge to stay sitewide?
5. **Phase 2 writing:** Yuyu writes, or Content Writer (needs CoS's okay)?
6. **Volume pages:** approve option B at the 12-week checkpoint, or pick A, C or D now?
7. ~~Optional paid keyword volumes~~ Done: approved and pulled 17 Dec 2026, $0.12 (§13). The resulting changes were approved 18 Dec 2026.
8. **Search Console actions after deploy** (resubmit sitemap, request indexing of `/`): Yuyu does these himself, or approves someone else doing them?
9. **seogets One Click Setup** for wateraday (it costs seogets AI credits): yes or no?

---

## 13. DataForSEO volume pull (done 17 Dec 2026)
- Approved by Yuyu on 17 Dec 2026 and run the same day. Source: DataForSEO, Google Ads search volume, United States (2840), English.
- Calls and cost, as reported by the API:
  - `keywords_data/google_ads/search_volume/live`: one task, 161 keywords from §3, the autocomplete file and Search Console queries. **$0.09**.
  - `dataforseo_labs/google/keyword_ideas/live`: one call, limit 150, seeds "water intake calculator", "how much water should i drink" and "water intake for kids". **$0.03**. It returned unrelated "water" terms and added nothing usable.
  - **Total: $0.12.** The other planned calls (ranked keywords, keyword difficulty) were not run.
- Volumes are 12-month average monthly US searches. Google Ads gives one shared volume to close variants, so don't add variants together.
- Several calculator terms spiked in Jun–Aug 2026, so their 12-month averages overstate current demand. "Recent" in §3 means the average of Sep–Nov 2026.
- "No data" means Google Ads returned nothing, not zero searches. All 14 kids keywords returned no data.
- Nine phrases were over Google Ads' 10-word limit, so a shorter stand-in was sent for each. These are noted in the CSV.
- The results changed several keyword choices. Yuyu approved the seven updates on 18 Dec 2026; see the change log below.
- Caveat: the site is DR 13. The head terms (135,000 and 110,000 a month) are the right long-term targets, but expect the long-tail sections to bring traffic first (estimate).
- Raw data (box): `/workspace/wateraday/keyword-volumes-2026-12-17.csv`, `/workspace/wateraday/dataforseo-search-volume-raw-2026-12-17.json`, `/workspace/wateraday/dataforseo-keyword-ideas-raw-2026-12-17.json`. Proposal: `/workspace/wateraday/prd-update-proposal-2026-12-17.md`.

---

## Appendix A: /volume pages with any impressions
GSC, 4 Aug 2025 – 15 Dec 2026, host www.wateraday.com. 62 pages; all others in the sitemap (280) had 0 impressions.

| Path | Impressions | Clicks | Avg position |
|---|---|---|---|
| /volume/us-liquid-gallon/milliliter | 173 | 0 | 3.77 |
| /volume/milliliter/liter | 155 | 0 | 7.23 |
| /volume/us-teaspoon/milliliter | 155 | 0 | 28.96 |
| /volume/liter/milliliter | 146 | 0 | 7.17 |
| /volume/liter/imperial-cup | 128 | 0 | 6.12 |
| /volume/milliliter/us-teaspoon | 128 | 0 | 7.42 |
| /volume/liter/cubic-inch | 85 | 0 | 24.06 |
| /volume/cubic-meter/liter | 51 | 0 | 45.53 |
| /volume/us-legal-cup/liter | 37 | 0 | 41.76 |
| /volume/liter/imperial-pint | 36 | 0 | 7.67 |
| /volume/us-liquid-gallon/cubic-inch | 36 | 0 | 55.00 |
| /volume/cubic-inch/liter | 35 | 0 | 41.54 |
| /volume/imperial-pint/liter | 29 | 0 | 8.72 |
| /volume/milliliter/us-liquid-gallon | 27 | 0 | 72.56 |
| /volume/imperial-cup/milliliter | 25 | 0 | 6.52 |
| /volume/liter/cubic-foot | 23 | 0 | 8.48 |
| /volume/imperial-tablespoon/milliliter | 22 | 0 | 9.18 |
| /volume/cubic-inch/milliliter | 21 | 0 | 9.95 |
| /volume/imperial-gallon/liter | 21 | 0 | 8.52 |
| /volume/cubic-foot/us-liquid-gallon | 17 | 0 | 32.06 |
| /volume/cubic-inch/us-liquid-gallon | 17 | 0 | 21.71 |
| /volume/us-liquid-gallon/us-liquid-pint | 15 | 0 | 51.53 |
| /volume/milliliter/us-liquid-pint | 14 | 0 | 59.71 |
| /volume/liter/us-liquid-gallon | 12 | 0 | 8.83 |
| /volume/us-liquid-gallon/liter | 12 | 0 | 24.83 |
| /volume/us-liquid-pint/us-liquid-gallon | 11 | 0 | 29.73 |
| /volume/liter/us-fluid-ounce | 10 | 0 | 8.50 |
| /volume/imperial-quart/liter | 9 | 0 | 10.00 |
| /volume/liter/us-liquid-quart | 9 | 0 | 31.78 |
| /volume/liter/us-liquid-pint | 8 | 0 | 21.88 |
| /volume/us-liquid-gallon/cubic-foot | 8 | 0 | 30.38 |
| /volume/us-liquid-quart/us-liquid-gallon | 8 | 0 | 17.12 |
| /volume/milliliter/us-legal-cup | 7 | 0 | 28.00 |
| /volume/us-legal-cup/us-liquid-gallon | 7 | 0 | 13.86 |
| /volume/us-legal-cup/us-liquid-quart | 7 | 0 | 13.14 |
| /volume/liter/us-legal-cup | 6 | 0 | 33.33 |
| /volume/us-liquid-gallon/us-legal-cup | 6 | 0 | 19.83 |
| /volume/us-liquid-pint/us-legal-cup | 6 | 0 | 16.00 |
| /volume/us-liquid-quart/us-legal-cup | 6 | 0 | 18.33 |
| /volume/us-legal-cup/us-liquid-pint | 5 | 0 | 16.80 |
| /volume/us-legal-cup/us-tablespoon | 5 | 0 | 31.60 |
| /volume/us-liquid-gallon/us-liquid-quart | 5 | 0 | 23.80 |
| /volume/us-liquid-quart/liter | 5 | 0 | 10.80 |
| /volume/imperial-cup/liter | 4 | 0 | 7.00 |
| /volume/milliliter/us-fluid-ounce | 4 | 0 | 12.25 |
| /volume/us-legal-cup/milliliter | 4 | 0 | 18.50 |
| /volume/us-tablespoon/us-legal-cup | 4 | 0 | 49.25 |
| /volume/imperial-quart/cubic-meter | 3 | 0 | 10.00 |
| /volume/us-fluid-ounce/liter | 3 | 0 | 21.67 |
| /volume/imperial-fluid-ounce/imperial-gallon | 2 | 0 | 22.50 |
| /volume/us-fluid-ounce/milliliter | 2 | 0 | 6.50 |
| /volume/us-liquid-pint/liter | 2 | 0 | 26.50 |
| /volume/us-liquid-pint/milliliter | 2 | 0 | 18.50 |
| /volume/us-liquid-quart/imperial-cup | 2 | 0 | 21.00 |
| /volume/us-tablespoon/cubic-inch | 2 | 0 | 17.50 |
| /volume/us-teaspoon/us-tablespoon | 2 | 0 | 8.00 |
| /volume/cubic-inch/imperial-quart | 1 | 0 | 26.00 |
| /volume/cubic-meter/imperial-gallon | 1 | 0 | 3.00 |
| /volume/imperial-pint/us-liquid-quart | 1 | 0 | 6.00 |
| /volume/imperial-quart/imperial-tablespoon | 1 | 0 | 7.00 |
| /volume/us-liquid-gallon/us-teaspoon | 1 | 0 | 8.00 |
| /volume/us-tablespoon/us-liquid-gallon | 1 | 0 | 9.00 |

## Appendix B: sources and raw data
- Diagnosis: box `/workspace/wateraday/diagnosis-2026-12-17.md`.
- PRD working files (box `/workspace/wateraday/prd/`):
  - GSC page and query exports: `gsc_pages_alltime.json`, `gsc_queries_alltime.json`
  - Autocomplete: `autocomplete-2026-12-17.txt`
  - Live HTML captures: `live_*.html`
- Repo read at commit `034b165`, read-only. `.env*` files were not opened.
- DataForSEO volumes (17 Dec 2026): box `/workspace/wateraday/keyword-volumes-2026-12-17.csv` and the raw JSON files listed in §13.

## Change log

### 18 Dec 2026: keyword updates from the DataForSEO volumes (approved by Yuyu)
1. **By-weight guide:** primary keyword is now "how many ounces of water a day should I drink" (135,000). Title: "How Many Ounces of Water a Day Should You Drink? By Weight | Water a Day". (§3.2, §3.3, §4.6)
2. **/dehydration:** primary keyword is now "dehydration symptoms" (135,000). Title: "Dehydration Symptoms: Signs, Causes and How to Get Rid of It | Water a Day". "How to get rid of dehydration" (480) stays as an H2. (§3.1, §3.3, §4.3, P1-6)
3. **Guide order:** by-weight, then "how much water is too much in a day" (moved up from Phase 3), then guidelines, then pregnancy and breastfeeding, then kids. (§1, §3.2, §4.6, §5, §11)
4. **Mayo Clinic:** trust signal only. Keep the homepage FAQ and citations, but don't target Mayo variants. (§3.1, §3.2, §3.3, §3.4, §4.6)
5. **Homepage:** title unchanged. Added a creatine FAQ. (§3.1, §4.1, P1-5)
6. **/volume pages:** the decision stays at the 12-week review, and the everyday high-volume pairs stay indexed even without impressions. (§1, §9, P3-1)
7. **Dropped targets:** keywords with 30 or fewer searches a month, or no data, are dropped as targets but may still appear in copy. (§3.1, §3.2, §3.5)
- Also: §13 marked as done ($0.12), and the DR 13 caveat and the US Google Ads source (DataForSEO, 17 Dec 2026) were added.

### 18 Dec 2026: creatine page added as Phase 2 slot 3 (approved by Yuyu)
- Added `/water-intake-with-creatine` (primary keyword "how much water should i drink with creatine", 5,400 a month) as Phase 2 slot 3. Phase 2 now has six guides: by-weight, too much water, creatine, guidelines, pregnancy and breastfeeding, kids. (§1, §3.2, §4.6, §11)
- The homepage creatine FAQ stays and links to the new page. `/water-intake-with-creatine` owns the creatine variants. (§3.1, §3.3, §4.1, §5, P1-5)
- Research and page spec: `docs/creatine-water-intake-brief.md`. No new DataForSEO spend.

# wateraday: creatine and water intake page brief

Prepared 18 Dec 2026, SGT. Answers Yuyu's question: "for wateraday, should we create a dedicated page for creatine? if yes, research for the keywords and heading structure we need to target."

Data used: the DataForSEO pull of 17 Dec 2026 (US, Google Ads volumes, already paid for, $0.12), the Google autocomplete file saved on 17 Dec plus a fresh autocomplete check on 18 Dec, and free web searches and page reads on 18 Dec. **No new DataForSEO credits were spent.**

---

## 1. Decision

**Yes. Build a dedicated page, `/water-intake-with-creatine`, as the 3rd guide in Phase 2.**

Proposed Phase 2 order:

| Slot | Page | Primary keyword | US monthly volume |
| --- | --- | --- | --- |
| 1 | `/water-intake-by-weight` (pilot) | how many ounces of water a day should i drink | 135,000 |
| 2 | `/drinking-too-much-water` | how much water is too much in a day | 12,100 |
| **3** | **`/water-intake-with-creatine` (new)** | **how much water should i drink with creatine** | **5,400** |
| 4 | `/water-intake-guidelines` | recommended daily water intake | 3,600 |
| 5 | `/water-intake-pregnancy` | pregnancy / breastfeeding | 1,600 / 1,300 |
| 6 | `/water-intake-for-kids` | kids | no data |

Why a dedicated page rather than only the homepage FAQ:

1. **Volume.** 5,400 a month is steady: 4,400–5,400 in every month from May to Nov 2026, and 6,600–8,100 from Jan to Apr 2026 (DataForSEO monthly data). That's more than guidelines, pregnancy and breastfeeding combined (6,500).
2. **Intent is broader than one FAQ answer.** Autocomplete splits the query into several jobs: how much to *mix* a 3 g or 5 g dose with, the *daily total*, the *loading phase*, women, ounces, gummies/HCl/monohydrate, and "calculator". A short FAQ on the homepage can't cover these, and it can't rank for the calculator or chart variants.
3. **Competition is beatable for a DR 13 site (estimate).** The pages that came up for the main query are mostly supplement and fitness blogs (Naked Nutrition, Legion, Best Exercise, All About Creatine, Gymersion, G FUEL, Pumphouse, Zenos Health, Smash), not Mayo Clinic, Cleveland Clinic or Healthline. "creatine water intake calculator" returns small tool sites (bodly.app, hydrationguide.com, drhint.com, toolmagic.io, creatine.my). These are web-search results, not checked Google positions, so treat this as a signal, not a ranking measurement.
4. **There's a gap wateraday can own: an honest calculator answer.** Two of the calculator pages *add* water for creatine: hydrationguide.com adds 250–500 mL on maintenance and 0.5–1 L during loading; bodly.app adds a 250 mL "planning buffer". hydrationguide itself admits "there is no clinical trial prescribing an exact 'extra litres on creatine' figure". wateraday's homepage FAQ (committed 18 Dec) already takes the sourced position: the ISSN position stand sets no extra drinking target. A page that gives the user's normal by-weight estimate, the mixing amount, and a clear "no proven extra amount" explanation is more accurate than the calculators that rank, and it fits the site's calculator.

Keep the homepage FAQ. It stays as the short answer and links to the new page ("See the full creatine and water guide").

Caution: like the other head terms, expect long-tail sections (mixing, loading phase, dehydration myth, ounces) to bring traffic before the 5,400 head term does.

---

## 2. Keyword targets

### Verified volumes (DataForSEO, US Google Ads, pulled 17 Dec 2026)

| Keyword | Volume | Recent 3-month avg | CPC | Competition | Note |
| --- | --- | --- | --- | --- | --- |
| how much water should i drink with creatine | 5,400 | 4,733 | $0.32 | LOW (index 3) | Primary keyword |

That is the **only** creatine keyword with a volume in the saved files. The keyword-ideas file also returned four "creatinine clearance" calculator terms (33,100 each), which are a kidney-function lab calculation and **not relevant**; ignore them. Search Console's saved all-time queries have no creatine queries.

### Unverified long-tail angles (Google autocomplete, US English, 17–18 Dec 2026; no volumes)

Use these in headings and copy. Do not treat them as having known volume, and do not buy more data for them while the DataForSEO budget is small.

- **Daily total:** how much water should i drink with creatine a day; how much water to drink with creatine daily; creatine water intake per day; how much water intake while taking creatine
- **Mixing a dose:** how much water with 5g creatine; how much water to mix with 5g creatine powder; how much ml of water with 5g creatine; … with creatine 3g; how much water should i mix with my creatine
- **Units:** how much water should i drink with creatine in oz; how many ounces of water should i drink with creatine; how many oz of water a day with creatine; creatine water intake in litres
- **By weight / chart:** creatine water intake by weight; creatine water intake per kg; creatine water intake chart; creatine water intake chart according to weight
- **Calculator:** creatine water intake calculator; water intake calculator with creatine; daily water intake calculator with creatine; how much water should i drink with creatine calculator
- **Loading phase:** how much water should i drink with creatine loading phase
- **Form:** … creatine monohydrate; … creatine gummies; … creatine hcl
- **People:** … creatine women
- **Myth:** does creatine dehydrate you (plus skin, muscles, kidneys variants); does creatine cause cramps (seen in competitor sections)
- **Forums:** … reddit (autocomplete shows Reddit interest; Reddit threads appear for the query)

---

## 3. URL, title, meta, H1

- **URL:** `/water-intake-with-creatine` (matches the existing `/water-intake-*` guide pattern; the page goes in `app/(marketing)/water-intake-with-creatine/page.tsx`)
- **Title tag:** How Much Water Should You Drink with Creatine? | Water a Day
- **Meta description:** How much water to mix with a 3–5 g creatine dose, how much to drink across the day, what changes in a loading phase, and what the research says about dehydration and cramps.
- **H1:** How much water should you drink with creatine?
- **Byline and dates:** same as the other guides (breadcrumb Home › Guides › Creatine and water; visible "Last reviewed {date}. Not medical advice.").
- Title, meta and H1 avoid "official", "best" and "top-rated".

---

## 4. Heading structure

Short answer box under the H1 (no heading): two sentences. Mix each 3–5 g dose with about a glass of water; across the day, drink your usual amount for your body weight, activity and heat. No study has set an extra daily amount for creatine.

**H2: How much water to mix with creatine**
- H3: 5 g of creatine
- H3: 3 g of creatine
- H3: Gummies, HCl and other forms
- Content: the mixing amount, in ml and oz. Legion states about 75 mL (2.5 oz) per gram to dissolve monohydrate at room temperature, so about 225–375 mL (8–12 oz) for 3–5 g. Verify against a primary or label source before publishing. Note that warmer water dissolves it better, and gummies need no mixing.

**H2: How much water to drink a day while taking creatine**
- H3: Your normal daily estimate is the starting point
- Content: link to the calculator and the by-weight guide. State that the ISSN position stand and the NIH Office of Dietary Supplements do not give a creatine-specific daily fluid number (All About Creatine reports this; confirm on the ODS creatine page before citing).

**H2: Creatine water intake by body weight (chart)**
- A table using the site's own calculator method, by body weight in kg and lb, in litres, cups and oz. Columns: body weight | daily estimate from the calculator | mixing water per dose.
- Label it clearly as the site's general estimate, the same as for anyone else, **not** a creatine-adjusted target. Do not add a "creatine buffer".
- This section targets the "by weight", "chart" and "calculator" autocomplete variants without building a separate tool. Optional later: a "taking creatine?" toggle on the homepage calculator that shows this explanation. Not needed for launch.

**H2: Loading phase vs maintenance: does it change how much you drink?**
- H3: Loading phase (about 20 g a day for 5–7 days)
- H3: Maintenance (3–5 g a day)
- Content: explain that the water creatine holds is stored inside muscle, a one-time shift while stores fill, not something lost and replaced every day. ISSN: loading caused short-term fluid retention of about 0.5–1.0 L, in proportion to the early weight gain. Loading means more doses, so more mixing water, which already counts toward the daily total.

**H2: Does creatine dehydrate you or cause cramps?**
- Content: no, according to the controlled research. ISSN 2017: the peer-reviewed literature shows no evidence that creatine increases dehydration or muscle cramping. Lopez et al. 2009 systematic review and meta-analysis (Journal of Athletic Training): no evidence that creatine hinders heat tolerance or hydration status. Explain where the myth came from in one or two sentences.

**H2: Creatine and water weight**
- Content: the early scale increase is mostly water held in muscle (ISSN 0.5–1.0 L short term). Useful for people tracking weight. Keep it short.

**H2: How much water is too much on creatine?**
- Content: drinking far past thirst doesn't help and can be harmful. Link to `/drinking-too-much-water`.

**H2: Signs you need more fluids**
- Content: thirst, dark urine, training in heat, heavy sweating. Link to `/dehydration`. Note these apply to everyone, with or without creatine.

**H2: Who should ask a doctor first**
- Content: people with kidney disease, people on fluid limits, anyone under 18 before taking creatine (hydrationguide notes creatine is not recommended under 18; verify with a source).

**H2: Calculate your own estimate**
- Link to `/#calculator`.

**H2: Creatine and water questions** (FAQ, visible, with FAQPage JSON-LD)
- How much water should I drink with creatine a day?
- How much water should I mix with 5 g of creatine?
- How many ounces of water should I drink with creatine?
- Do women need a different amount of water on creatine?
- Should I drink more water during the creatine loading phase?
- Can I take creatine without water?
- Does creatine dehydrate you?

**H2: Sources**

Target length: 900–1,800 words, as the PRD sets for Phase 2 guides. No padding.

---

## 5. Internal linking

- **Homepage FAQ** "How much water should I drink with creatine?" → add a link to `/water-intake-with-creatine` at the end of the answer. Keep the FAQ text itself.
- **Homepage "Water intake guides" section** → add a card "Creatine and water".
- **`/water-intake-by-weight`** → one body link, e.g. in "Why weight is only one factor": "If you take creatine, see how much water to drink with creatine."
- **`/dehydration`** → optional one link if it has a section on causes or myths.
- **New page → out:** `/#calculator` (intro and "Calculate your own estimate"), `/water-intake-by-weight`, `/drinking-too-much-water`, `/dehydration`.
- Add to `app/sitemap.ts` with the other guides.
- Note: as of 18 Dec about 18:00 SGT, the five guide routes are in the repo and pushed to `origin/main`, but `https://www.wateraday.com/water-intake-by-weight` and the other four guides return 404, so they are not deployed yet.

---

## 6. Scientific and factual guardrails

1. **Do not say creatine requires extra water on top of the normal daily amount.** No trial has set a creatine-specific daily fluid target. This matches the homepage FAQ.
2. **Do not repeat the myth** that creatine causes dehydration or cramps. Say the research does not support it, and cite ISSN 2017 and Lopez 2009.
3. **Water retention:** ISSN 2017 reports short-term fluid retention of about 0.5–1.0 L with loading, in proportion to the early weight gain (checked on PMC, 18 Dec 2026).
4. **Separate mixing water from daily total** everywhere, so readers don't confuse "a glass with your dose" with "extra litres a day".
5. **Every number cites a linked source.** The mixing amount (about 75 mL per gram) currently comes from Legion, a secondary source; find a primary or manufacturer source, or word it as a common suggestion.
6. Include the medical disclaimer, Article and BreadcrumbList schema, and FAQPage only for the visible FAQ, as for the other Phase 2 guides.
7. Keep the calculator table consistent with the homepage calculator's method.

Sources to cite:
- ISSN position stand, Kreider et al. 2017: https://pmc.ncbi.nlm.nih.gov/articles/PMC5469049/
- Lopez et al. 2009, systematic review with meta-analyses: https://pmc.ncbi.nlm.nih.gov/articles/PMC2657025/
- Antonio et al. 2021, common questions and misconceptions about creatine: https://pmc.ncbi.nlm.nih.gov/articles/PMC7871530/
- NIH Office of Dietary Supplements, creatine (check the hydration wording before citing)

---

## 7. Next step

Yuyu decides whether to add the creatine page as Phase 2 slot 3. If yes, update the PRD's Phase 2 order and §4.6, then write it after the by-weight pilot and the too-much-water guide. Nothing in the PRD or code was changed for this brief.

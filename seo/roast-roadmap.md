# SEO Roast Roadmap: wateraday.com (2026-12-17)

Verdict: The apex domain 301s to www, then the canonical and sitemap point back at the URL that just redirected. robots.txt also blocks every JavaScript file.

| # | Tier | Issue | Revenue impact | Fix | Owner | Status |
|---|---|---|---|---|---|---|
| 1 | FATAL | `https://wateraday.com` 301s to `https://www.wateraday.com`, while canonical, Open Graph, sitemap, and robots Host all pointed at the apex | Google is told to index a URL that immediately redirects, so the calculator and conversion pages fight themselves for one listing | One host: `https://www.wateraday.com` in `config/site.ts`, robots, sitemap, `.env.production`, and Wrangler | agent | shipped in working tree |
| 2 | FATAL | Live `robots.txt` had `Disallow: /*.js$` (plus manifest and json rules) | Googlebot can be left with an unrendered calculator | Default-allow. Disallow only `/api/` | agent | shipped in working tree |
| 3 | REVENUE | Homepage calculator rendered `0L` until client JavaScript ran | Crawlers and the first paint quote a daily intake of zero, next to 2.7 L / 3.7 L guidelines | Default adult inputs are calculated during server render | agent | shipped in working tree |
| 4 | REVENUE | Every `/volume/[from]/[to]` page said the unit converts to itself ("liters per liter") | The formula pages cannot be trusted for the query they target | Copy states `1 {from} = {factor} {to}` and the multiply step | agent | shipped in working tree |
| 5 | REVENUE | Conversion, converter, and dehydration pages had fewer than 3 in-body links to the calculator | Those URLs rank (or could) without sending anyone to the tool | Reverse conversion, converter, calculator, and dehydration links in the body | agent | shipped in working tree |
| 6 | REVENUE | Article schema author was "Admin" | A fake byline on the pages AI search quotes | Author is Yuyu, matching the about page | agent | shipped in working tree |
| 7 | COMPOUNDING | No `llms.txt`. Adequate-intake figures live only in the homepage FAQ | AI answers have no single plain-text source that matches the page | `app/llms.txt/route.ts` that prints 3.7 L men / 2.7 L women from the same copy as the FAQ | founder | next |
| 8 | COMPOUNDING | Referring-domain gap not measured (Ahrefs was not available this pass) | Cannot tell whether links or the host split is what keeps money queries off page one | Pull clean referring domains vs 3 calculator competitors before buying links | founder | next |
| 9 | REVENUE | Homepage hero is `min-h-[100dvh]`, so on a phone the result can sit below the first screen | The search visitor may bounce before seeing a number | Drop the forced full-viewport height so the estimate is visible at 390px without a redesign | founder | next |

Cloudflare still 301s the apex to www. The token on this machine could not edit that rule (403). Leave the redirect as it is. If the preferred host should be `https://wateraday.com` with no www, flip that redirect first (www → apex), then change `siteConfig.url` back. Do not point the canonical at the apex while the 301 still exists.

## Fluff (ignore until rows above ship)

- Unit names get a trailing "s" in the formula line (`US liquid gallon` → `gallons` is fine; `cubic foot` is not)
- Conversion pages share one `datePublished` of 2022-04-22
- Open Graph images are still a title query string, not a designed card

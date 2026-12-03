# Timra technical SEO audit

Audit date 3 December 2026. Baseline commit `3983f86`. [Production website](https://timra-website.pages.dev/).

## Changes and findings

| Area | Baseline and update |
| --- | --- |
| Crawlability | The baseline served a genuine 404 and redirected slashless pricing to the canonical URL. Two indexable pages, Results and Systems, lacked a route from the homepage. Both are now linked, and the build checks reachability. |
| Metadata | The homepage and creative service now serve separate search intents. The shared Astro head emits canonical URLs, robots directives, Open Graph and X cards, image descriptions and article dates. |
| Structured data | Connected Organization, WebSite, WebPage, Service, BreadcrumbList and article entities. Added a Product and its actual USD 15 offer for the guide. The 30 emitted graphs passed local checks against the Schema.org vocabulary. Rich-result selection and indexing are separate from markup validation. |
| AI discovery | Kept answers and examples in static HTML. Search and training crawler controls are explicit. API paths are excluded. Google-Extended also affects non-Search Gemini grounding. |
| Images | Retained responsive WebP workflow images and explicitly reserved their space. Prioritised the guide cover on its product page. New WebP social cards include title and creator metadata. |
| Accessibility | Fixed animated card contrast and mismatched link labels. Kept scroll effects for visitors who allow motion. Reduced-motion users receive static effects and no automatic demo playback. |
| Hosting and security | Added HSTS, cache revalidation for mutable assets, and API response protections for caching, indexing, framing and referrers. Existing payment verification remains responsible for authorising downloads. |
| Dependencies | A disposable resolved install of the Astro dependency tree reported zero known npm advisories at audit time. No website runtime packages were added. |

## Search intent and page mapping

The research was qualitative. Search volume, ranking and keyword difficulty were unavailable.

| URL | Main intent |
| --- | --- |
| `/` | AI automation and agents for marketing agencies |
| `/services/creative-automation/` | Content production automation, paid social creative and AI video editing workflows |
| `/pricing/` | Agency automation pricing and packages |
| `/services/custom-ai-agents/` | Custom AI agent development |
| `/services/custom-ai-tools/` | Custom AI tools and dashboards |
| `/services/ai-workflow-automation/` | Workflow automation and integration |
| `/learn/ai-video-editing-blueprint/` | AI editing with CapCut, ChatGPT Codex or Claude Code |
| `/results/` and `/method/` | Workflow examples and Timra’s evaluation method |
| `/markets/south-africa/` | South African automation, WhatsApp enquiry follow-up and ZAR pricing |
| `/markets/united-kingdom/` | UK automation, invoice follow-up and GBP pricing |
| `/markets/united-states/` | US automation, CRM lead follow-up and USD pricing |
| `/insights/` and its articles | How to automate recurring work such as lead follow-up and invoice reminders |

The regional pages offer distinct examples and currencies. The general services and guide use shared English URLs.

## QA and performance

- All 32 routes passed the production and preview build checks. The production sitemap contains 30 URLs and the preview sitemap contains zero.
- Automated Chromium and axe checks at 360 px and 1280 px found no tested WCAG A/AA violations or horizontal page overflow. These checks do not establish full conformance.
- The baseline public links for all three creative examples returned HTTP 200. Login and access can vary by provider.
- PayPal redirect and unpaid download denial were checked using fixtures. A real purchase and external enquiry delivery were outside this test.

| Homepage Lighthouse lab metric | Mobile before | Mobile updated | Desktop before | Desktop updated |
| --- | ---: | ---: | ---: | ---: |
| Performance | 98 | 100 | 100 | 100 |
| Accessibility | 96 | 100 | 96 | 100 |
| SEO / Best practices | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| LCP | 2.48 s | 1.35 s | 0.25 s | 0.32 s |
| CLS | 0.000 | 0.000 | 0.000 | 0.000 |
| Total blocking time | 36 ms | 14 ms | 0 ms | 0 ms |
| Transfer | 323,987 B | 325,380 B | 274,383 B | 275,776 B |

Chromium ran against a locally served build. These are lab samples without production network latency or the edge analytics beacon. TBT is not INP. Field LCP, INP and CLS remain unverified.

| Image | Before | Updated |
| --- | ---: | ---: |
| Homepage social card | 48,183 B JPEG | 16,704 B WebP |
| Creative service social card | 48,183 B JPEG | 22,942 B WebP |
| Editing guide social card | 48,183 B JPEG | 20,550 B WebP |
| Guide cover | 38,630 B WebP | 38,630 B, with adjusted loading priority |

## Measurement and account access

The baseline Cloudflare Web Analytics beacon was present. GTM, GA4 and Google or Bing HTML verification tags were absent in the inspected HTML. Account ownership, indexing and sitemap submission could not be verified through the public website.

To finish that work, provide access to the production URL-prefix property in Google Search Console and the site in Bing Webmaster Tools, or their public verification values. For conversion tracking, share the existing GTM container ID and GA4 measurement ID and confirm the consent approach. Track workflow bookings, enquiry clicks, guide views, checkout starts and downloads as separate events. Count completed sales from verified payment events and exclude form and payment details from analytics.

## References

- [Google product structured data](https://developers.google.com/search/docs/appearance/structured-data/product)
- [Google crawler controls](https://developers.google.com/crawling/docs/google-extended)
- [OpenAI crawler controls](https://developers.openai.com/api/docs/bots)
- [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/)
- [Core Web Vitals](https://web.dev/articles/vitals)
- [Timra regional research](docs/search-intent.md)

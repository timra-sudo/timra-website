# Timra website

A static Astro site for Timra’s workflow automation and testing services. Page content, styles, articles, brand assets and audit checks live here. Build output is ordinary HTML, CSS, JavaScript, images and fonts. It can be served by any static host. The public pages render statically. Cloudflare Pages Functions handle guide checkout and can optionally accept project enquiries.

## Build and verify

Use Node 24.

```sh
npm install
npm run check
npm run dev
```

`npm run check` builds `dist/` and checks route files, page headings, unique metadata, canonical URLs, structured-data types, internal links, sitemap membership, index settings and transfer budgets. With no registry connection, `npm run preview:offline` renders the same data and templates into `.preview/`. Verify that output with `npm run verify -- .preview`. Only the Astro build to `dist/` is production.

## Content and enquiries

- Service, sprint, market and static copy live in `src/lib/catalog.mjs` and `src/lib/pages.mjs`. Publish a clustered guide by adding a JSON entry in `src/content/insights/`; use an existing article as the template. The article index, routes and sitemap update at build time.
- Set `PUBLIC_CONTACT_EMAIL` to the public inbox. Without direct delivery, the contact page shows an email link. An optional `PUBLIC_BOOKING_URL` links to a 20-minute booking page. When no calendar link is set, the direct form offers a call request.
- For direct delivery with Cloudflare Email Sending, verify the destination address and set up a sending domain. Set `CF_EMAIL_ACCOUNT_ID`, `ENQUIRY_EMAIL_FROM` (an address on that domain), and `ENQUIRY_EMAIL_TO` (the verified inbox) in production. Store the scoped Email Sending Write token as the encrypted `CF_EMAIL_SEND_TOKEN` secret. Alternatively, set the existing HTTPS `ENQUIRY_WEBHOOK_URL` and encrypted `ENQUIRY_WEBHOOK_TOKEN`. The relay must return `{"accepted":true}` only after taking responsibility for delivery.
- Set `PUBLIC_ENQUIRY_FORM=true` and redeploy when delivery is configured. Confirm receipt in the inbox using a controlled enquiry. Rate-limit `POST /api/enquiry` at the edge for the public form.
- Approved custom package prices belong in `src/lib/conversion.mjs`. Entries without an approved starting price show scope and an enquiry link.
- Publish measured proof only after the evidence and release review. Remove the Scoreboard’s `noindex` and build again once there are approved public receipts.

## GitHub and Cloudflare Pages

Use a repository in the Timra owner’s GitHub account. Use `main` as production branch. Connect only this repository to Cloudflare Pages. Select the Free plan, set the project root to the repository root, use `npm run check` as the build command and `dist` as the output directory. Set `NODE_VERSION=24` if the image does not use `.node-version`.

Set these values for **production**:

| Variable | Value |
| --- | --- |
| `SITE_URL` | Exact HTTPS origin, initially your actual `pages.dev` production URL |
| `TIMRA_PRODUCTION_BRANCH` | `main` or the actual production branch |
| `SITE_INDEXABLE` | `true` when the production URL is ready to index |
| `GOOGLE_SITE_VERIFICATION` | Optional HTML tag content value from Search Console |
| `PUBLIC_CONTACT_EMAIL` / `PUBLIC_BOOKING_URL` | Optional verified enquiry destinations |

Preview branches get noindex metadata and Cloudflare also serves preview noindex headers. Add a custom domain under **Pages → Custom domains**, update `SITE_URL`, redeploy, then configure a permanent redirect from the old production `pages.dev` host. Check HTTP status, 404 behaviour, canonicals, robots, sitemap and contact flow against the live host after propagation.

For Google Search Console, add the production URL-prefix property and use the meta tag setting. For a custom domain you control, verify the Domain property via DNS. Submit `/sitemap.xml` after verification and check URL Inspection for the home, sprint and one guide.
[Cloudflare Astro guide](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/) · [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Search Console verification](https://support.google.com/webmasters/answer/9008080)

## Operations

Follow [regional search and content guidance](docs/search-intent.md). Keep the source in Git, business records outside Git and font licences beside the shipped assets. A custom domain has separate registrar costs if Timra chooses to buy one.

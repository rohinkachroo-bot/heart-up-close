# Public route rendering and crawler access

Production origin: https://heartupclose.co.uk

Public pages are server-rendered by vinext. The build additionally fetches every
public route from the compiled Worker and saves its complete HTML (including
framework hydration scripts) in `dist/client/__public-pages/`. The Worker serves
these files for plain GET/HEAD requests with `X-Heart-Render: prerendered`.
Query strings, RSC requests, private client-storage pages and unknown URLs retain
the existing router, redirects and proper 404 behaviour. There is no catch-all
rewrite to the home page. Missing static HTML falls back to server rendering.

Robots allows both `*` and `Google-Extended`, excluding Journal, bookmarks,
pathway and review. This is crawler guidance, not an access control. Journal
contents remain browser-only; no personal data is included in generated files.
The sitemap excludes these private views and glossary stubs that duplicate full
guides. The 16 stubs still pre-render with their canonical URLs and stay
crawlable; their production robots policy is `noindex, follow`. The build serves
the generated sitemap as a static file,
using editorial check dates or the UTC build date for entries without a check
date. The homepage canonical includes its trailing slash. The plain-text
`/llms.txt` directory links to the main hubs and all 14 heart condition guides.

Public production pages default to index/follow. Build previews with
`NEXT_PUBLIC_ALLOW_INDEXING=false npm run build` to retain noindex/nofollow.
Development also remains noindex. Private views always remain noindex.
Clinical-review-pending notices are unchanged.

## Local verification

From the repository root, with dependencies installed:

```sh
npm run build
node node_modules/typescript/bin/tsc --noEmit
node --test --test-concurrency=4 tests/*.test.mjs
npm run verify:public
```

`npm run build` generates `public/sitemap.xml`, builds the Worker and then
pre-renders and verifies all public pages. Verification checks 200 responses,
semantic headings, unique titles/descriptions, head canonical URLs, review
notices, static asset delivery, HEAD, RSC bypass, query redirects, child mode,
private routes, unknown-path 404s, robots and sitemap consistency. The script
starts and stops isolated local Workers automatically; no browser is needed.

For manual HTTP checks after `npm start` (use the printed local port):

```sh
curl -i http://127.0.0.1:8787/conditions/vsd
curl -I http://127.0.0.1:8787/heart
curl -i 'http://127.0.0.1:8787/?view=article&id=vsd'
curl http://127.0.0.1:8787/robots.txt
curl http://127.0.0.1:8787/sitemap.xml
```

On production replace the local origin with `https://heartupclose.co.uk`.
If a fetcher still gets 403, capture response headers/body and compare with the
platform URL. Robots cannot fix network egress filters or hosting-edge bot
challenges; these occur before application routing. Before this change, direct
curl requests to `/heart` and `/conditions/vsd` already returned 200 with real
body content, while older sessions had observed 403. No application-level
subpath-deny rule was found.

## Changed files

- `app/[[...segments]]/page.tsx`: shared public indexing policy.
- `app/layout.tsx`: consistent root metadata policy.
- `public/robots.txt`: explicit crawler allowances and private exclusions.
- `app/llms.txt/route.ts`: curated plain-text directory for automated readers.
- `build/sites-worker.ts`: public HTML asset delivery and router bypass rules.
- `content/indexing.ts`: production/preview indexing policy.
- `content/page-details.ts`: private pathway exclusion and glossary metadata.
- `content/public-routes.ts`: public route and sitemap catalogue.
- `next.config.ts`: metadata in head for all fetchers.
- `package.json`: generation and verification build steps.
- `public/sitemap.xml`: generated public educational URL list.
- `scripts/generate-sitemap.mjs`: generate the tracked static sitemap.
- `scripts/prerender-public.mjs`: generate HTML and test production routing.
- `scripts/public-route-data.mjs`: read authored TypeScript content in build tools.
- `vite.config.ts`: explicit ASSETS binding without HTML redirect normalisation.
- `docs/CRAWLER-ACCESS.md`: this implementation and verification reference.

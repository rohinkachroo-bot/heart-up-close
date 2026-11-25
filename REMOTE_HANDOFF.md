# Antigravity Remote Project Handoff — Heart Up Close

## 1. Current Baseline & Deployment Setup
- **Repository:** `https://github.com/rohinkachroo-bot/heart-up-close`
- **Public Production Domain:** `https://heartupclose.co.uk/` (DNS registered at GoDaddy; moving hosting from OpenAI Sites to **Vercel** via `vercel.json`).
- **Framework:** Next.js 16.3.4 App Router (`app/layout.tsx`, `app/[[...segments]]/page.tsx`, `app/not-found.tsx`, `app/llms.txt/route.ts`, `next.config.ts`).
- **Vercel Config (`vercel.json`):** Builds native Next.js (`node scripts/generate-sitemap.mjs && pnpm exec next build`).
  - Keep `NEXT_PUBLIC_ALLOW_INDEXING=false` on Vercel **Preview** environments so preview URLs remain `noindex`.
  - Keep `NEXT_PUBLIC_ALLOW_INDEXING=true` (or unset in `NODE_ENV=production`) on Vercel **Production** once `heartupclose.co.uk` is attached.
- **Verification Commands:**
  ```bash
  pnpm exec tsc --noEmit
  node --test tests/*.test.mjs
  pnpm exec next build
  ```

## 2. Immediate Priority: Redesigning `/start` ("Getting Started") So It Matches Homepage Editorial Quality
The functional revamp of `/start` (`components/heart/Site.tsx`, `app/globals.css`, `components/heart/tools.css`) is implemented, **but visually `/start` currently looks boxy, flat, and wireframe-like compared to the warm editorial polish of `/` (Homepage)**:

1. **Fix Stray Dropdown Triangle Rendering Bug:**
   - Inside `.choice-form` (`Your selections`), `<select class="guide-select-control">` renders both the right-aligned `svg.guide-select-chevron` AND a stray solid black downward triangle (`▼`) overlapping the bottom-left border of `<select>`. Inspect computed styles on `.choice-form`, `label`, `.guide-select`, and `select` in `app/globals.css` & `components/heart/tools.css` and eliminate the duplicate arrow.
2. **Eliminate the `888px` Empty Left-Column Void & Stretched `822px` Cards in `#reading-list`:**
   - Currently `.pathway-layout` uses `grid-template-columns: 330px 1fr`, leaving `888px` of dead white space under the `420px`-tall `Your selections` box while stretching 3 short 1-sentence guide cards into bloated `822 × 285px` white rectangles.
   - Replace the lopsided sidebar + giant stacked rectangles with a **compact horizontal filter bar** (or sticky/balanced editorial layout) above a **clean 3-column guide card grid** (matching the crisp proportions of hub/home cards).
3. **Break Up "Box-on-Box-on-Box" Monotony (`2,707px` Desktop / `4,630px` Mobile):**
   - Bring `/`’s calm editorial hierarchy to `/start` (expressive serif header rhythm, cleaner scannable spacing inside the warm `#f7efe8` Pregnancy & sage `#f1f4ee` After-birth cards so Card 1 fits above the `390×844` mobile fold, a refined editorial layout for *"Before your next appointment"* rather than a `1,184px` Bootstrap-style grey rectangle, and proper framing for the bottom orientation links instead of bare `.audit-guide-links`).
4. **Non-Negotiable Clinical, Privacy & SEO Guardrails:**
   - Do not alter clinical meaning or remove verified NHS / GOV.UK / `/sources` citations; keep `"Independent clinical review pending"` visible.
   - Keep `Your Journal` strictly browser-local (`heart-by-heart-family-v1`) with explicit device-saving consent (`DeviceSaveChoice`).
   - Preserve `<link rel="canonical" href="https://heartupclose.co.uk/start">`, `/pathway` `308` permanent redirect with query preservation, and zero `?stage=` or `?audience=parents` query pollution in static SSR links.

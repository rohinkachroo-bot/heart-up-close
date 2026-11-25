# Current upgrade — 10 October 2026

See UPGRADE-VERIFICATION.md for the current 16-test suite, TypeScript, PDF/SVG checks, corrections and new browser-verification limits. The record below describes the prior release and must not be taken as browser coverage of new features.

# Verification record — 9 October 2026

This record distinguishes software/editorial verification from independent clinical review. Clinical review has **not** occurred.

## Automated checks

- **TypeScript:** `pnpm exec tsc --noEmit` passed following final UI integration and keyboard repair.
- **Production build:** the supplied Sites build completed successfully with Vinext/Vite. The final delivery build includes the review-pack and source-download assets.
- **Content and pathway checks:** `node --test tests/content.test.mjs` — 10 passed, 0 failed. Covers all14 required condition IDs, substantive sections, unique article/source IDs, source references and actual source-check date, pending clinical status, glossary/directory presence, no placeholder claims, synonym/acronym search, unknown-diagnosis route, selected-diagnosis route, pregnancy selection and shared-reading audience selection.
- **Contrast samples:** seven primary text/background pairs calculated from CSS, all at least4.5:1 (minimum5.19:1). See CONTRAST-CHECK.json. This is a palette sample, not a complete conformance audit.

## Independent browser pass

See BROWSER-QA.md for observations and limitations. Tested desktop pathway and VSD guide, article questions/bookmarks, question editing/reordering/deleting and worksheet, default in-memory reset on reload, explicit current-device saving across reload, saved-state reset across reload, search including synonyms and glossary results, local text/JSON/feedback downloads, child learning interactions and circulation controls. Downloads were inspected using synthetic data.

Responsive fixture widths390,320,768 and1200px were exercised. A narrow-header overflow was repaired and retested; no horizontal overflow remained on the sampled pages. Mobile navigation and form use passed. Keyboard samples confirmed visible focus; Escape menu handling was repaired and retested.

## Accessibility and print limits

- Target WCAG2.2 AA; no certification or complete audit is claimed.
- Actual rendered print-preview pages could not be inspected using the available browser surface. Print was invoked; source review confirms a full text-based family-notes sheet, print styles that hide controls and navigation, and before/after-print handling to expand/restore article details. **Pagination and printed-page rendering remain unverified.**
- Reduced-motion CSS is present and source-inspected: animations/transitions are disabled and smooth scrolling is overridden. **The browser could not emulate the reduced-motion preference.**
- Screen-reader behaviour,200% text-only zoom, representative family/child usability testing, and all browser/device combinations remain unverified.
- The simplified circulation map was visually sampled at desktop and narrow widths. Text/step alternatives are present. Anatomical/clinical approval remains pending.

## Editorial verification

Separate AI-assisted editorial passes assessed unsupported claims, medical personalisation and source correspondence in INDEPENDENT-EDITORIAL-REVIEW.md and INDEPENDENT-CONDITION-REVIEW.md. Corrections addressed pregnancy/postnatal pathway context, emergency wording, charity funding-source attribution and catheterisation risk-source specificity. Neither pass is clinical review. Source-access caveats and clinical questions remain in the topic review files and clinician review pack.


## 11 October 2026 — anatomical stories across conditions

28 automated tests passed; strict TypeScript and git diff checks passed. Includes server rendering all 13 new stories and verification of local assets, sources and coordinate bounds. See CONDITION-JOURNEY-REVIEW.md for the static visual/editorial checks and corrections. Browser interaction, live motion, screen readers and rendered print remain unverified for this revision.

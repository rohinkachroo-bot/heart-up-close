# Learning and language upgrade verification

10 October 2026. Software and AI-assisted editorial checks only. Independent clinical review remains pending.

## Scope delivered

- All 38 articles and 44 glossary definitions rewritten for clearer UK English; original article/section/source IDs and source-check dates preserved. See PLAIN-LANGUAGE.md for coverage and examples. No reading age or family-testing outcome is claimed.
- Four original visual stories: VSD, coarctation, tetralogy of Fallot and d-TGA. Usual/condition comparison, step controls, full text alternative and an enlarge/contained-scroll option. Five newly checked source records include usual circulation; total register now 76 records.
- Fourteen condition explanations for shared reading with children aged 6–10, available from articles and the children's selector.
- Section-linked editable notebook questions; optional reading position and read markers; continuation; full state reset.
- Real client-generated A4 consultation PDF prioritising the first three questions, with a worksheet and additional questions on later pages. No patient-specific plan is produced.
- Reviewer entry from About, guide selector, section text, local comments and JSON export. No submission or clinical approval is implied.

## Checks and corrections

`node --test tests/*.test.mjs`: 16 passing tests, including original content/pathway checks and six state/PDF tests. TypeScript `tsc --noEmit` passed after integration. Separate implementation and editorial audits are in INDEPENDENT-UPGRADE-REVIEW.md and INDEPENDENT-STORY-REVIEW.md.

The separate audit found that a raw notebook context link could reload the page and erase memory-only notes. It now uses the in-page navigation callback for ordinary clicks, preserving modifier/new-tab behaviour. The route effect opens and focuses the requested section. Reviewer comments are excluded from article print expansion and hidden in print CSS.

The parent rendered the actual SVG components with React server rendering and librsvg. Inspected usual flow plus all four condition maps. Corrected overlapping TOF/TGA labels. More importantly, separated overlapping TGA incoming and outgoing lines at the lung/body nodes so the diagram cannot visually suggest a shortcut around those organs. All routes remain conceptual, not anatomical, and need clinical review.

The actual PDF builder was exercised with a native canvas shim, then parsed and rendered by Poppler. A four-question sample produces two A4 pages; both were visually inspected. The additional-question heading was moved onto its new page with the questions. An approximately 18,000-character test produced eight pages; late-page rendering shows the end-of-note marker without clipping. The UTF-8 attachment was reopened with pypdf and retains the complete marker and non-Latin text. Synthetic data only was used. Evidence samples are in docs/qa/upgrade.

## Explicit verification limits

- This upgrade has **not** had a fresh browser pass. The current Sites workflow requires a control-browser skill that is unavailable. No preview server, browser installation or alternate browser path was used. BROWSER-QA.md and SPACING-POLISH.md describe the earlier release, not these new controls.
- In-browser downloads, mobile layout, keyboard activation of the new controls, local-storage lifecycle and native print pagination need a fresh end-to-end pass. Source inspection and unit tests are useful but do not establish those behaviours across devices.
- PDF pages are raster images, not tagged/selectable accessible text. A UTF-8 attachment and TXT/JSON exports preserve text. The native test environment did not render all non-Latin glyphs; actual glyph coverage depends on the user's fonts. The UI now explicitly asks users to check the PDF and use text/JSON if letters are missing. No universal Unicode-rendering claim is made.
- Full screen-reader, reduced-motion emulation, text zoom and representative family/child usability checks remain outstanding. No WCAG certification or clinical readiness is claimed.

Production build and private deployment are recorded in the final delivery result; this file deliberately does not treat a deployment as clinical or browser verification.

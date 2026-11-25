# Internal efficiency audit — 14 October 2026

Baseline: `b72c5388b9e53546f4970cb2311122f130c64c4a`, opened from the existing Heart Chapters Sites repository (published version 68). The current public audience and existing URL are retained. Scope is internal refactoring with no intended user-facing changes.

## Source inventory and audit

The baseline contains 280 tracked files, including 158 code/script files, eight CSS files and 50 public assets. Application entry points are `app/page.tsx` and `app/layout.tsx`; the page hydrates `components/heart/Site.tsx`. Vinext/Vite builds the Cloudflare Worker through the retained Sites plugin and worker entry point. The local-import graph from application/build entry points reaches 61 source/style files (a conservative static graph, including type imports). TypeScript covers the broader application and starter components; examples are excluded by the existing configuration.

Reviewed the route/state owner, all active heart component imports, structured content modules, Journal validation/actions/exports, search/pathways, diagram state/motion, external viewers/location suggestions, CSS entry points, public asset inventory, starter UI/dependency references and build/connector scripts. Searched static references, dynamic imports, require calls, filesystem globbing, listeners and cleanup. Optional no-unused TypeScript diagnostics identified unused bindings in FamilyTools, ReviewerWorkspace and Site; these were left alone because deleting bindings provides little benefit and the Site import also participates in CSS loading order. Starter UI components, their dependencies, historical story exports and public source archives were retained. Public files may have direct URLs even without application references. No dependency, lockfile, configuration, content data, medical wording, CSS, asset, navigation, Journal or storage-format changes were made.

## Small changes

- Search stops calculating lower-priority ranks once an alias, exact, name or fuzzy match determines the final rank. Normalisation rules, fuzzy thresholds, body matching, stable sort and article object identity are retained. No persistent search cache was introduced, so edited input remains visible.
- Source preparation now uses ordered Maps and topic Sets instead of repeated nested scans. It retains the first record per ID and URL and the original topic order. Source-list rendering uses indexed lookups and a per-list URL Set. Unknown source IDs still share the original undefined-URL duplicate behaviour.
- Removed `components/heart/Circulation.tsx`, an obsolete component with no static references, dynamic loaders, side-effect imports or active build-graph path. Shared CSS and all public assets remain intact. This has no claimed bundle-size benefit because it was already outside the active graph.

## Baseline and regression evidence

- Baseline: production build passed, normal TypeScript check passed, 81 of 82 existing tests passed.
- The existing failing test is `tests/parent-experience.test.mjs:51`, expecting the TGA phrase `Heart with TGA: Back from the lower body`. The same assertion fails before and after. Neither its expectation nor current wording was changed.
- Added differential search coverage against a frozen copy of the original ranking algorithm: content-derived titles, aliases, section titles, prefixes, case variants, mutations/misspellings, punctuation, stop words and no-match queries. Tests use normal, reversed and duplicate article lists, plus edited article inputs. Output order and article values match the baseline.
- Added differential source-index checks on real, reversed, empty and synthetic records, including repeated IDs, shared URLs, ordered topics and missing IDs. Input data is not mutated.
- Added exact SHA-256 server-rendered markup comparisons for 59 route states: all 38 articles, home, directories, glossary, sources, Journal landing, pathways, children, about, missing/unknown routes and several initial search queries. Markup is identical to the baseline. These tests do not run effects or hydrated browser interactions.
- Existing Journal legacy-data/backup, calendar, guide, flow-story, parent-usability and learning tests retain their baseline results.
- Final production build and normal TypeScript check pass. The final suite has 84 passing tests and the same one pre-existing failure (85 total).
- Generated production CSS hashes are identical to the baseline (two CSS outputs). Public assets and authored CSS are unchanged in Git.

## Measurements and limits

For the current source data, the original source preparation performed 12,255 ID/URL comparisons across 79 input records; the new implementation makes one input pass and one unique-ID pass, plus topic insertions. Across the source lists of all 38 guides, the original performed 19,354 ID comparisons; the new implementation uses 202 Map lookups. These are operation counts, not measured visitor latency.

For ten representative queries repeated in seven alternating-order batches of 1,000 searches, local median search time was 2,182.7 ms before and 2,161.3 ms after. This small difference does not establish a meaningful latency improvement. Normalisation calls across those ten queries fell from 1,420 to 1,399.

The supported managed browser capability was unavailable. No desktop/mobile screenshots, hydrated navigation, focus, responsive layouts, storage interaction, external location/viewer services or animation behaviour were exercised in a browser during this audit. Exact SSR markup and unchanged CSS/assets provide bounded evidence; they do not establish complete browser equivalence. Refactors avoid effects, event handlers, storage, URLs and animation logic. No clinical-review claims are made by these checks.

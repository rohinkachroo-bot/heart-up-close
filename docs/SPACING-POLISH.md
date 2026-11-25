# Spacing and layout polish — 9 October 2026

Scope: CSS-only corrections in `app/globals.css` and `components/heart/tools.css`. No content, sources, features, state handling, dependencies, hosting configuration, or generated downloads changed.

## Findings and corrections

- The mobile header clipped Menu and created horizontal scrolling. At the 390px fixture, usable content width was 375px and document scroll width was 410px; header actions extended to x=409.64px. Reduced mobile header flex gaps and the wordmark subtitle size, preserved the existing narrow-screen subtitle wrapping, and prevented action-group shrinking. After: scroll width equals usable width (375px).
- Header, homepage, interior pages and footer used unrelated percentage gutters. Added `--page-gutter: clamp(1rem, 4vw, 3rem)` and aligned their padding. Header and homepage now share a 1280px outer maximum; interior pages retain their intentional 1200px maximum and prose retains its narrower readable measure. Banner and footer align with the homepage at wide widths.
- Panels had independent 1.2–2rem padding rules, including notebook/children overrides and mobile rules. Added `--panel-space: clamp(1.25rem, 2.5vw, 2rem)` for panels, choice forms, search boxes, article questions and callouts. Added `--card-space: clamp(1.25rem, 2vw, 1.5rem)` for guide cards and children equipment cards. Bespoke hero artwork and teaser layouts retain their existing padding.
- Added `--section-gap: clamp(2rem, 4vw, 2.5rem)` for notebook and children section rhythm. Removed redundant final-child bottom margins inside panels and empty states, and top margins on notebook/children panel first children. Aligned notebook list heading and count, with wrapping available on narrow screens.
- Added intrinsic-width safeguards to form fieldsets/selects and grid children, used `minmax(0, 1fr)` in notebook columns, and allowed support links to wrap. These prevent long labels and selected condition names from forcing wider layouts.

## Browser verification

Used the local preview and the existing responsive QA iframe, with direct browser inspection, keyboard navigation and read-only DOM geometry. Checked homepage, conditions list, VSD article, learning pathway, notebook, children, glossary, support and about at all four fixture sizes. Every checked page reported document scroll width equal to its usable width:

| Fixture width | Usable width / scroll width | Header / main / footer gutter |
| --- | --- | --- |
| 320px | 305px / 305px | 16px |
| 390px | 375px / 375px | 16px |
| 768px | 753px / 753px | 30.72px |
| 1200px | 1185px / 1185px | 48px |

The iframe uses a 15px scrollbar, accounting for the difference between its named width and usable width. Full geometry is recorded in `qa/heart-spacing-geometry.json`. Also checked the full-width desktop preview: body width and scroll width were both 1348px; desktop navigation and notebook action fit within the header.

Visually inspected representative mobile and desktop screenshots, article/sidebar layout, notebook inputs and suggestions, pathway form, children panel/intro, glossary search and about feedback panel. Keyboard activation opened the requested pages, toggled the menu and added one notebook question; its question card introduced no overflow at 390px. These checks used temporary in-memory fixture state.

## Evidence

- `qa/heart-spacing-before-mobile.jpg`
- `qa/heart-spacing-after-mobile.jpg`
- `qa/heart-spacing-before-desktop.jpg`
- `qa/heart-spacing-after-desktop.jpg`

Screenshots include the QA fixture surrounding the site. The mobile before/after pair visibly records the clipped Menu and its correction.

## Limits

This was a representative template and spacing audit, not an exhaustive content, accessibility, cross-browser or medical review. Existing focus, reduced-motion and print selectors were retained. Print output was not rendered during this pass. Production build and regenerated downloads are handled separately by the owner before publication.

# Independent browser QA

Date: 2026-10-09. Synthetic QA data only. Browser interactions use the cloud browser UI API; no app state or storage inspection.

## Initial environment blocker

- Preview was stopped on first attempt; started using the supported `sites-preview start` command.
- Preview status reports running. A new cloud browser tab showed “This page couldn’t load”. One reload produced the same visible error. The fuller DOM and screenshot reveal an application Runtime Error: `/content/extra-sources.ts` does not provide an export named `childSources`.
- The missing export was repaired by the implementation agent. Reload then rendered the complete app, and the independent browser pass continued.

The missing export is an application integration blocker. This record is not an accessibility/clinical certification.

## Independent functional pass

| Check | Observed outcome |
| --- | --- |
| Default pathway | “Not sure / still learning” produces a general new-diagnosis reading list without selecting a condition. |
| VSD pathway | Selecting VSD adds its guide with an explicit selected-diagnosis explanation; guide opens. |
| Guide actions | VSD bookmark appears in notebook; suggested question appears as editable Question 1. |
| Notebook | Added synthetic second question; edited first question and answer; moved second up. Text/answer stay together. Delete control works. Worksheet accepts text. |
| Default memory | Reload clears synthetic question, worksheet and bookmark; condition returns to “Not sure”. |
| Explicit device save | Synthetic question survived reload after checking device-save. Saved-choice status and checked checkbox shown. |
| Reset | Confirmed reset; after reload notebook contains 0 questions and device-save is unchecked. |
| Search | VSD finds its guide. “oxygen” returns guides plus glossary definition for Pulse oximetry. |
| Standalone glossary | “Words, explained” opens 44 terms. Filtering “aorta” reduces to one Aorta definition with its source link. |
| Downloads | Text, JSON and feedback download events completed. Downloaded files inspected: synthetic question appears in text/JSON; feedback contains only synthetic feedback. |
| Children | Echo card opens explanatory text; “Read my thoughts” returns gentle explanatory feedback; Worried shows a conversation prompt. |
| Circulation | Named diagram describes full route; Next changes step1 to2, Previous restores1. Initial Previous disabled. Legend and caveats shown. |

## Responsive and visual checks

The QA fixture uses actual iframe widths, not a claimed device emulation. Native scrollbar reduces document client width by15px.

| Fixture width | Document client / scroll width | Outcome |
| --- | --- | --- |
| 390px | 375 / 375 | No horizontal overflow. Mobile menu navigation works; synthetic question form usable. |
| 320px | 305 / 305 after repair | Initially305 /308 from header-actions/menu-toggle; implementation agent tightened header. Retest passes, no horizontal scrollbar. |
| 768px | 753 /753 | No horizontal overflow on notebook. |
| 1200px | 1185 /1185 | No horizontal overflow on notebook. |

Desktop homepage screenshot showed clear two-column hero/form layout, legible text and no clipping. A clean screenshot was saved for parent visual review at `/workspace/scratch/heart-by-heart-desktop-qa.jpg`. Mobile screenshot showed stacked notebook controls, visible focus and readable wrapped labels. Narrow banner/subtitle now wrap. Circulation top and lower screenshots showed no label-to-label collisions. Vessel lines initially crossed two labels; parent shifted them away from their lines. Final 320px screenshot confirms separation. Narrow diagram labels are small; its named description and step text provide the complete route in ordinary text.

## Keyboard and limitations

- Tab from the homepage primary link focuses the next heart link with a visible3px orange outline. Notebook input and circulation Next control also visibly show focus.
- Mobile menu initially ignored Escape; implementation agent repaired it. Retest from focused Close returns menu `aria-expanded=false`. Button toggling and menu-link navigation work.
- Print notes was clicked, but the available cloud browser API did not expose a print preview. Printed-page rendering is unverified.
- No supported browser reduced-motion emulation or OS setting surface was available. Reduced-motion rendering is unverified. Parent inspected the CSS separately; source inspection is not a browser rendering check.
- This is a focused functional pass, not exhaustive keyboard/assistive-technology testing, a WCAG conformance claim, or clinical review.

No remaining functional blocker was observed in the tested journeys. Source export integration and narrow-header defects were repaired and rechecked.

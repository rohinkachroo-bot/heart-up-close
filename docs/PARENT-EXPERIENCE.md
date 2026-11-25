# Parent experience improvements — 11 October 2026

Purpose: help a parent understand their child’s condition, prepare for care and keep questions for their team. This is a usability change, not independent clinical approval.

## Systematic changes

- Home: condition finding is the primary action. New diagnosis, hospital and everyday life are direct routes. Personalised reading is optional; repeated navigation cards are removed.
- All 14 conditions: three essentials appear first, followed by Understand it, What happens next and Questions to ask. Existing detailed text remains in expandable sections. Technical VSD terminology is optional.
- All 24 other guides: practical preparation checklists and the same three-part structure. Checklists and summaries condense existing guides rather than introduce new care protocols.
- Next guides: relevant tests and family support, rather than links to different diagnoses.
- Notebook: one consistent name; saving status is visible. First question, note or saved guide prompts an explicit choice to save on this device or keep temporary. Saving remains off by default. PDF questions are the main export; technical formats, diagnosis worksheet and reading history are optional.
- Tone and trust: practical adult wording; source and review detail remains accessible but collapsed. Clinician review tools stay in their dedicated area. The local-only feedback form and author download controls are removed from family pages.
- Children: equipment cards show distinct open and close labels; arriving from a diagnosis guide selects that diagnosis.

## Verification

31 automated tests passed, covering existing content, diagrams and new parent flows. Server rendering checked all 38 guides, retained section anchors and source/review access. Search checks cover exact VSD/ASD, hole in the heart, diagnosis and echo misspellings and no results. TypeScript and production build are checked before publishing.

Live desktop checks confirmed everyday search wording, VSD diagram comparison, the TGA initial view, first-question saving, edited-question persistence after reload, PDF download and condition selection in shared reading. Test notes were cleared by disabling device saving and reloading. No supported local preview browser or mobile viewport controller is available in this environment; mobile styles are reviewed but physical phone testing is still outstanding. Physical printing and external service behaviour are not comprehensively verified. Independent clinical review remains pending.

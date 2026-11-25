# Simple, consent-gated notebook — 12 October 2026

The previous live page was used with a fictional question. Adding a question worked, but the page exposed appointment management, unassigned questions, prepare/visit/summary modes, a disabled after-visit tab, per-question status menus, reorder controls and multiple export choices before a parent could understand the core journey.

## New journey

1. Open the notebook: only a short explanation and the device-saving button are visible.
2. The explanation states that nothing written is shared with us or the care team, and that storage is limited to this browser.
3. Enable saving: localStorage must accept the initial save before the notebook opens. Questions or guides selected from other pages are held pending this explicit action and added afterwards.
4. Add a question, write an answer alongside it, and use one general notes field. Appointment date is optional; no appointment setup or mode selection is required.
5. Download a PDF using the primary download control. Older appointments, full backups, restore, text and print options remain in one secondary disclosure.
6. Turn off saving using the visible button: the notebook and saved-guide page are hidden immediately, including controls, note text and counts. The persisted copy is removed. Current page memory is retained temporarily, so re-enabling before leaving can recover it; refresh/close after switching off loses that unsaved memory.

## Simplifications and compatibility

Removed mode tabs, the unassigned-questions label, mandatory appointment creation, per-question status dropdowns and reorder controls from the main view. Important questions appear first; a plain Discussed checkbox replaces the status menu. Existing answers and source links remain intact. Legacy diagnosis notes and appointment summaries are combined losslessly for the single notes field; editing it consolidates those fields without discarding their text. Selecting an optional date moves current questions and notes into that appointment.

Existing stored appointments are available in the secondary section. A full backup retains every appointment, question, source context and saved guide. No account or network-upload integration has been added.

Saving failures are distinguished from choosing to disable saving: an initial failure keeps the gate closed; a later failed save leaves the current notebook visible so a parent can download their notes and see that changes have not been saved.

## Verification

60 automated checks passed before the final inactive-state display refinement; affected checks and TypeScript are rerun before packaging. Checks cover the locked initial page, absence of notebook input/download controls before activation, one unlocked workspace, previous-note preservation, valid backup/restore, all routes and guide anchors, and existing content/flow behaviour. The production build must pass before publishing.

Live browser testing is available for this turn. The original flow was inspected directly; post-publication checks will exercise activation, question/answer editing, reload persistence, disabling/hiding, selected-guide consent and PDF download. Results will be reported in the delivery message. All browser testing uses fictional notes.


## Appointment journal update

The notebook now opens on a named appointment overview, with upcoming visits in date order and earlier/completed visits newest first. Each visit requires a name and date. Its questions, answers and notes are isolated from other appointments. Upcoming visits are editable; past visits open as readable records and can be edited deliberately. Today remains upcoming until marked complete. Date comparisons use the visitor's local calendar day.

Questions captured from guides wait for the parent to select an existing visit or create a new one. They are never silently attached to the last viewed appointment. Older unassigned questions/answers and general notes remain visible and can be moved into a visit without dropping their contents. Existing named appointments and summaries remain intact. The PDF contains the selected visit only. The device-saving gate and privacy wording remain unchanged; one secondary disclosure holds full backup/restore and optional controls.


## Journal polish

All parent-facing notebook wording now says Journal; identifiers and the backup format stay compatible with earlier saved copies. The site-wide storage banner is removed. Each answer is edited as a draft and committed using its own Save answer button. The commit must write successfully to browser storage before reporting success. Other notes save automatically through the existing local-save effect. The Discussed checkbox and bottom Save answers button are removed; returning to appointments and editing visit details use clearly styled buttons. Unsaved answers are identified beside their field and completion/finishing a past edit is disabled until those answers are saved.


## Landing page and navigation search

Search now expands inside the header, with direct guide results and glossary terms; it preserves the current page and never places a search phrase in a URL. Escape, a close button and clicking outside dismiss it. Legacy search URLs open the home page with header search available. The personalised start card replaces the previous nested appointment block with one compact Journal link for the next upcoming visit (or a general journal summary) and three concise guide links. All saved questions, including unassigned questions, trigger this returning-parent version. Card insets, link spacing and mobile section padding are consistent.


## Refined motion

Removed the redundant Clear action from navigation search. Motion is limited to short page/hero entrances, off-screen feature/card reveals, a two-pixel hover lift on interactive cards, gentle directional link feedback and brief form/menu entrances. No looping decorations or delays to reading content were added. Reveal behaviour is progressive: without JavaScript, IntersectionObserver or with reduced motion, content remains visible. Keyboard focus reveals any off-screen animated panel. Existing educational blood-flow behaviour is unchanged.


## Calendar copies

Upcoming dated visits provide Google Calendar and Apple Calendar controls. Google opens a prefilled event for the parent to review/save; Apple downloads a standard iCalendar file created entirely in the browser. Both include only the appointment name and date, as an all-day event, so the parent can set the correct time in their calendar. Questions, answers and other notes are excluded. These are one-off copies and subsequent Journal edits do not synchronise with calendars. No account connection or calendar API credentials are required.


## Appointment times and places

Optional UK time and location are now part of visit creation/editing, saved copies, backups and exports. Calendar events with times are one-hour slots, converted from Europe/London with daylight-saving handling; date-only events remain all-day. Place autocomplete uses the Photon public geocoder with OpenStreetMap attribution, a 550 ms debounce, cancellation, a three-character minimum and per-field caching. Only the location search is sent directly to that provider, without cookies or referrer; all Journal questions/answers remain local. Manual address entry remains usable if suggestions are unavailable. The public provider has no availability guarantee and should be replaced/self-hosted if traffic outgrows its permitted reasonable use.

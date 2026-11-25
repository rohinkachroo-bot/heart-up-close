# Browser-only notebook — 12 October 2026

The appointment notebook now operates entirely in browser memory, optional local storage and user-controlled downloads. The cloud-account implementation, public configuration endpoint, Supabase SDK, SQL setup and account UI have been removed. No notebook API or upload service remains. The site remains public and requires no sign-in for its notebook or educational guides.

## How saving works

- Before the parent chooses Save on this device, notes stay in the current page only.
- Once chosen, changes save automatically under the existing `heart-by-heart-family-v1` localStorage key, including appointments, questions, answers, priorities, summaries and bookmarks.
- Subsequent visits in the same browser and site origin load that saved notebook. Closing the page normally does not erase localStorage.
- Existing flat notebooks remain compatible and appear as unassigned questions. A saved record that cannot be parsed is retained rather than silently erased.
- Switching off device saving removes the stored copy; current notes remain open until refresh or reset. Reset clears the app's notebook and saved state after confirmation.
- Download backup includes the complete notebook. Restore validates references, formats, limits and priorities, previews the contents and requires a replacement click. This offers parent-controlled transfer to another device.
- PDF, text and print exports contain the currently selected appointment, with priority questions and the after-visit summary. Earlier appointment notes remain in the full backup.

Local storage is distinct from the browser's HTTP cache. It normally persists between sessions, but clearing website data, private browsing, storage restrictions or changing browser/device/site origin can remove or hide the saved notebook. A backup is the recovery path.

## Privacy boundaries


There is no account, application-level encryption or cross-device syncing. Anyone with access to the same browser/profile may be able to read device-saved notes; downloaded files need to be kept private. Browser-only storage reduces server exposure but is not a claim of complete security or a legal exemption. No claims of clinical, privacy or accessibility certification are made.

## Retained notebook functions

Separate appointments, up to three priorities, answered/ask-again statuses, focused appointment mode, per-question answers, after-visit summaries, unanswered-question carry-forward, linked guide context, shared family notes, saved guides and validated backup/restore remain available. Notebook entry points remain prominent on the homepage, guide pages and mobile header.

## Checks

Automated checks cover old-note compatibility, appointment isolation, scoped duplicates, carry-forward without stale answers, priority exports, backup validation and the absence of notebook uploads/account integration. Existing route, content, flow and export checks are retained. TypeScript and production build pass before publishing. Live browser persistence and interaction testing remains unavailable in this session; source checks and server renders do not replace it.

# Parent usability pass — 12 October 2026

This pass reviewed the website from the tasks a parent would bring: find a named diagnosis, understand it, prepare questions, return to a guide and find family support. Live browser controls were unavailable. Findings came from the current implementation and rendered pages, not a claimed hands-on click-through. Clinical content and the approved heart animations remain.

| Parent task | Confirmed issue | Change |
|---|---|---|
| Open a shared diagnosis link | Every request initially rendered Home before client routing | The server passes the requested view and guide into the first render |
| Return to search results | Back/forward discarded the search phrase | Submitted phrases are restored from this tab's history state, without adding them to URLs |
| Find a diagnosis or hospital guide | Long directories offered no local filter | Named and abbreviation-aware filters, result count, Clear and empty-state recovery; each list retains its filter while navigating away and back in the open page |
| Save appointment questions | Preset and section questions could be added repeatedly | Shared duplicate prevention, immediate Added/Question saved states, and notebook links in feedback |
| Save notebook information | Automatic fixed saving panels could cover content and suppress notifications | Explicit consistent device-saving controls; notifications remain visible |
| Read notebook questions | All answer fields expanded alongside every question | Optional answer disclosures, with a visible notes-saved indicator |
| Remove a notebook question | Removal had no recovery | Undo restores the complete question, answer and context at its original position, preserving later edits |
| Return to useful guides | Saved cards repeated on the notebook and Saved guides pages | One Saved guides page, linked with a count from the notebook |
| Find support | The parent support destination was easy to miss; references duplicated each Visit link | Family support in the main navigation, with reference links in optional disclosures |
| Read a guide smoothly | Large repeated promotional sections and redundant decorative indexing | Promotional pre-footer only on Home; quieter directory cards and more compact section spacing |
| Print/export notes | Text exports showed internal saved-guide IDs | Export shows guide titles; the PDF action is explicitly labelled |
| Open section links | A direct section URL did not open its collapsed explanation | Initial route restoration opens and scrolls to the requested section |
| Recover from a missing page | Only a Home return was offered | Browse conditions recovery action |

## Verification

All 45 automated tests passed, including six new checks for search-history privacy, duplicate prevention, undo preservation, every main destination, all 38 direct guides, and internal navigation destinations. Existing guide, condition-route, looping-motion, reduced-motion, saving, content, search and PDF checks continue to pass. TypeScript and whitespace checks passed. Production build and deployment are validated separately by the Sites workflow.

Not performed in this session: live browser clicks, physical-phone/Safari layout checks, external link availability checks, screen-reader assessment or independent clinical review. The rendered-page tests establish structure and known destinations, not pixel-level visual quality or a real user's understanding.

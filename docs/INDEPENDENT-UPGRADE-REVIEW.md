# Independent implementation audit of learning upgrades

10 October 2026. A separate implementation agent read the current learning-state, Site, FamilyTools, consultation-PDF, ReviewerWorkspace, rules and source-register generator modules. This is a code/editorial audit, not qualified clinical review or browser/accessibility testing. Independent clinical review pending. Existing tests were read, not duplicated.

## Concrete finding requiring repair

**Memory-only notebook loss on contextual navigation.** In the inspected FamilyTools implementation, the article/section reference on a captured question is a raw `/?view=article&id=…#section-…` anchor. Ordinary activation reloads the application instead of using Site's client-side navigate function. When device saving is off (the default), this destroys the notebook, choices, reading progress, comments and feedback that existed in page memory. The destination does not restore/open the linked section through the pending-continuation mechanism either. Requested repair: pass a contextual navigation callback from Site to FamilyTools, preserve native modified/new-tab actions, and intercept ordinary left-click to set pendingContinuation before navigating. Integration re-read on 10 October 2026 confirmed the repair: Site passes onOpenContext, sets pendingContinuation and calls navigate; FamilyTools intercepts only unmodified normal left-click. The notebook stays in page memory and the existing continuation effect opens/focuses/scrolls the section. Modified/new-tab activations retain native link behaviour. This resolves the code-path finding; no browser interaction test is claimed.

## State and persistence observations

Default family and learning state are memory-only, with reading tracking off. Device persistence is explicit. The loaded storage value is shape-checked and stale article/section references are rejected. Legacy values without learning state receive empty new learning state. IDs and title text are retained in context; this provides provenance but not an immutable source snapshot. React renders notes/comments as text rather than injecting HTML.

Saving writes questions, worksheet, bookmarks, selected diagnosis/stage/audience, reading tracking/location/completion, review comments and feedback together. Saving failures turn persistence off and notify the user. Turning saving off removes the stored copy while retaining current memory state. A failed removal is explicitly disclosed. Reset clears those states, disables saving, removes storage and increments the generation that remounts FamilyTools/Children to clear local draft/interaction state. Existing browser-downloaded files cannot be erased by this reset and are not claimed to be erased.

The source checker limits saved question count to 1,000 but UI addition has no matching limit. This is a very high, unlikely threshold, yet a notebook exceeding it would save successfully and be rejected next load. There are no text-size bounds on most note/comment fields; extremely large local values can hit storage quota, which is handled by a visible failure notice. These are robustness limitations, not immediate blockers for ordinary use. Duplicate saved reviewer article/section contexts and completed IDs are not rejected, although the ordinary UI creates one reviewer comment per section and toggles completion without duplicates.

## Continue and reading tracking

Tracking is explicit. The initial article sets a first-section location, while focus/click in a section and contents navigation update the place. Continuation uses pendingContinuation to open, focus and scroll the actual target section after navigation. Clearing reading progress removes the continuation location, completion list and tracking preference. This is interaction-based progress, not an estimate of reading/comprehension and not passive scroll tracking. The UI's no-score wording is appropriate.

## Questions, review comments and downloads

Captured questions retain valid article and section IDs plus human-readable titles, remain editable and can be reordered/deleted. TXT and JSON include that provenance. Consultation PDF keeps the first three questions as priorities, then the worksheet and remaining questions/notes. Blank priority slots provide writing space. PDF pages are raster images; UI discloses non-selectable text and offers TXT/JSON. The PDF includes an embedded UTF-8 text companion, but this does not make the raster pages tagged accessible or guarantee glyph coverage on every user's device. Browser-generated canvas supports installed fonts; script support and emoji appearance depend on the environment. PDF visual inspection belongs to the parent verification pass.

ReviewerWorkspace stores original section comments in learning state, exports all comments as JSON, and explicitly states that neither export nor comments approve the content. Nothing submits to another person/service. Feedback similarly downloads a local text file. The core exports do not change the pending review flag or offer clinical recommendations.

## Source and story integration

Site combines the condition, guide, original circulation/child and new visual-story sources; source IDs are deduplicated for display. The generator includes new visual sources and records access dates separately from original article editorial dates. New diagrams' directly read primary records use 10 October 2026; older supporting source records retain their dates. Child stories refer to existing source records rather than claiming every page was independently reopened in this pass. A direct assertion pass confirmed all 14 child IDs match the conditions and every new story source ID resolves. Story diagrams retain a usual comparison, full text alternatives, stated conceptual positioning, colour conventions and an explicit pending-review status.

## Editorial spot review

Spot-read the newly simplified complex-condition paragraphs and family guides for absolute promises, doses, prognosis, emergency thresholds and confusing treatment claims. No new blocking issue identified. Guide emergency examples retain difficulty breathing without a severity prerequisite. Surgical pathways and activity/medicine instructions remain individualised through the child's team. Some question prompts use terminology such as pulmonary valve, ventricle and conduit; these are explained in the associated body text, but reviewer-led child/family testing may suggest repeating the definitions. This was not a new complete clinical or external-link audit.

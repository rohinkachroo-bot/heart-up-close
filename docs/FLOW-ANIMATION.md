# Optional flow animation

Added 10 October 2026. Scope: the four existing source-backed parent flow maps (VSD, coarctation, tetralogy of Fallot and d-TGA), plus their usual-route comparisons. This does not add diagrams or animation for all 14 conditions.

## Behavior

- Motion starts only when the parent presses **Play flow**. The default is still.
- White moving dashes overlay only the currently selected route, using that route's existing SVG `d` geometry. A negative dash offset follows the path from its start towards its existing arrowhead; anatomical paths and positions are unchanged.
- Existing steps advance about every three seconds. Playback runs from the selected step to the end once, then stops. Pressing Play at the final step starts again from step one. There is no automatic looping of the journey.
- Pause removes the moving overlay and retains the selected step. Previous/Next/Start again and either circulation-view button stop playback. Switching condition remounts the story with motion off. Timers are cleaned up on state changes and unmount.
- The TGA mixing connection remains a static dashed two-way link. Its steps still appear during playback, without asserting a single direction of mixing. TGA's separate body and lung routes retain their reviewed geometry.
- Reduced-motion preference disables Play and leaves manual steps available. JavaScript listens for preference changes and stops playback if reduction is enabled; CSS also suppresses animation independently. Printing suppresses motion and playback controls.
- The explanatory text labels the direction overlay, the current step remains available in the existing polite live region, and the decorative overlay is hidden from assistive technology.

Motion is a direction aid, not a physiological simulation. Its timing and dashes do not measure blood speed, volume, pressure or oxygen level. The existing sources, simplifications and independent-clinical-review-pending status remain applicable.

## Verification and limits

- `npx tsc --noEmit`: passed.
- `node --test tests/content.test.mjs tests/learning.test.mjs`: all 16 existing tests passed.
- 18 bounded source assertions passed: off-by-default state, optional diagram prop, existing geometry reuse, selection gate, static two-way mixing, reduced-motion listener/cleanup and CSS override, single-pass timer/cleanup, manual and view stop controls, accessible step text, forward dash offset, and both reviewed TGA route strings.
- No new dependency, research call or browser session was added. Source/type checks do not substitute for live visual or interaction testing; browser playback and a live reduced-motion preference change remain unverified in this bounded pass.

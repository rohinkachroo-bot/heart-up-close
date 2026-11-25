# Condition journeys: independent software and editorial check

Checked 11 October 2026. This is a second-agent software/editorial check, not independent clinical review or clinical approval. Clinical review remains pending, including image suitability, focus positions and visible routes.

## Scope and method

Reviewed the eight records in `content/condition-journeys-a.ts`, independently of the agent that supplied those records. Checked the source PNGs using a composite with every focus ellipse numbered, and inspected the HLHS and PDA originals separately. Checked current primary-publisher BHF and Children's Heart Federation condition pages against the short anatomy claims. This review does not establish that artwork accurately represents every subtype or repaired circulation.

Focus values use `[centre-x, centre-y, radius-x, radius-y]`. Initial rectangle-style data was converted by the supplying agent before this review. The inspected ellipses fit the regions discussed by the captions; broad overview steps deliberately include multiple structures. Where connections are partly hidden, captions explain the missing view and avoid pretending to trace the complete circulation. Movement is limited to short VSD/PDA routes. The UI uses actual path endpoints when movement stops.

## Source correspondence

| Story | Claims checked | Publisher pages inspected |
|---|---|---|
| VSD | Lower-chamber opening, usual left-to-right crossing, variable opening size/location and extra work | [BHF VSD](https://www.bhf.org.uk/informationsupport/conditions/ventricular-septal-defect) |
| ASD | Upper-chamber opening, left-to-right crossing and extra lung flow, subtype differences | [BHF ASD](https://www.bhf.org.uk/informationsupport/conditions/atrial-septal-defect) |
| PDA | Duct connecting the main arteries, persistent opening after birth and extra lung flow | [BHF PDA](https://www.bhf.org.uk/informationsupport/conditions/patent-ductus-arteriosus-pda) |
| AVSD | Complete central opening/shared valve, possible leakage and partial-form distinction | [BHF AVSD](https://www.bhf.org.uk/informationsupport/conditions/atrioventricular-septal-defect-avsd) |
| Coarctation | Narrow aorta, extra left-pump work, arm/leg pressure difference and newborn duct dependence | [BHF coarctation](https://www.bhf.org.uk/informationsupport/conditions/coarctation-of-the-aorta), [CHF coarctation](https://chfed.org.uk/heart-conditions-in-children-coarctation-of-the-aorta-information-sheet/) |
| Tetralogy of Fallot | Narrow lung route, VSD, overriding aorta and right-ventricular thickening | [CHF tetralogy](https://chfed.org.uk/heart-conditions-in-children-tetralogy-of-fallots-information-sheet/) |
| HLHS | Underdeveloped left chamber/valves/aorta, mixing and duct-supported body supply | [BHF HLHS](https://www.bhf.org.uk/informationsupport/conditions/hypoplastic-left-heart-syndrome) |
| Truncus arteriosus | Common artery, usually VSD, mixed blood supply and shared-valve variability | [BHF truncus](https://www.bhf.org.uk/informationsupport/conditions/truncus-arteriosus), [CHF truncus](https://chfed.org.uk/heart-conditions-in-children-truncus-arteriosus-information-sheet/) |

One source completeness improvement was requested and completed: the supplying agent added the BHF HLHS source to the PDA story because its final caption notes that some other conditions require the duct to remain open. The BHF PDA page supports ordinary PDA flow but does not itself support that exception. The HLHS source provides a relevant supported example. This was an attribution improvement rather than a detected false claim.

## User-facing safeguards checked

Every A story identifies an example condition or subtype, distinguishes pre-treatment/pre-repair anatomy, and states that individual anatomy varies. They do not represent an image as the reader's child's scan, promise an outcome, or prescribe medicines, doses or treatment. The HLHS medicine mention describes a possible team-led intervention rather than directing the reader to act. Colours and markers are explicitly teaching aids.

The condition renderer selects artwork by article ID. TGA and normal circulation retain the existing approved `BloodJourney` feature. Other conditions receive their own image and captions, with a separate optional usual-heart comparison. That comparison preserves ZooFari attribution, source link and CC BY-SA 3.0 licence.

Manual Back/Next/Start again controls have ordinary keyboard support and live step announcements. Path movement is optional, only offered for stories with paths, and disabled for reduced-motion preference. State resets on condition changes. Print has a dedicated full-caption and provenance block independent of collapsed details. Licensing, source-check date and pending clinical review are visible within each story's provenance.

## Limits

This check did not run a browser, assistive technology, human usability session or clinical assessment. Static image inspection and server rendering do not establish real-browser animation behavior or accessibility conformance. Condition group B is reviewed separately by the parent agent. All five new tests pass, including static server rendering of all thirteen disease stories. Strict TypeScript validation passes. Final full-suite/build results are recorded by the parent agent in the review pack.

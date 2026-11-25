# Independent story and language review — 10 October 2026

This is a separate editorial/code review by an AI assistant that did not author the stories or language revisions. It is not independent clinical approval. Independent clinical review remains pending.

## Scope and method

Read `ConditionStory.tsx`, its SVG path coordinates/arrow endpoints, `condition-stories.ts`, and the story stylesheet. Checked the direction and connections of every adult flow map and its usual-route comparison against the stated descriptions and source-backed physiology. Reviewed all 14 child cards for diagnosis-specific claims and treatment promises. Spot-read VSD, ASD, PDA, AVSD, coarctation, Fallot, d-TGA and TAPVC, plus pregnancy diagnosis, echo, going home, feeding, medicines, dental care, activity and school language.

The main four condition sources had already been checked in the authoring/integration workflow; this review did not repeat those lookups without a concrete uncertainty. One additional check retrieved the existing Children's Heart Federation APVC information sheet to confirm the child TAPVC card's right-sided venous return and atrial connection explanation. Its sections describing connections and blood passing from right to left atrium support that explanation: https://chfed.org.uk/heart-conditions-in-children-anomalous-pulmonary-venous-connection-apvc-information-sheet/ . The Queensland page timed out during this separate check; this does not establish that its public link is broken.

## Topology findings

| Map | Actual SVG connection check | Clinical interpretation |
| --- | --- | --- |
| Usual circulation | Body → right atrium → right ventricle → lungs; lungs → left atrium → left ventricle → body. Each path terminates at its named chamber/organ box. | One repeating series circulation after birth. Colours are explained as oxygen categories and learning colours, not literal blood colour. |
| VSD | The usual routes remain; the added purple arrow goes from the left ventricle's left edge towards the right ventricle's right edge. | Typical postnatal left-to-right passage is explicitly qualified as a common pattern, with size/pressure/other anatomy caveats. It is not asserted for every VSD. |
| Coarctation | Left ventricle reaches the aorta branch point. One branch reaches grouped upper-body vessels; the continuing route reaches lower body through a narrowing symbol. The line remains continuous. | An open narrowed segment after upper-body branches is shown as a common location. Interrupted arch is not implied. Return veins, lung flow and newborn duct are explicitly omitted, with the duct's importance stated. |
| Fallot | Right-ventricle-to-lung path remains but has a narrowing symbol. An opening spans the two ventricular edges. Both ventricles connect to the shared aortic entrance and then body. Double right-ventricular outline represents muscle thickening. | All four linked differences are represented. The shared entrance is explicitly a flow-map placement, not anatomical positioning. Mixed blood to body is conditional and oxygen amount is not measured by arrows. |
| d-TGA | Right ventricle connects to body; left ventricle connects to lungs. Body-return and lung-return paths therefore form separate loops. The two-way dashed link joins upper chambers. | True parallel loops, with an example atrial mixing link. Text mentions other chamber/duct links and distinguishes d-TGA from other transposition forms and postoperative routes. |

No clinical-topology blocker was found in this code review. Parent render inspection found a Fallot label overlap and assigned it to the visual author; this report does not substitute for that rendered-layout check.

## Child content and language

All 14 child explanations preserve the key difference without pretending to show an individual's current circulation. HLHS/single ventricle avoid fixed operation sequences; stenosis cards say the pump may work harder; TAPVC distinguishes lung-return veins; Ebstein describes the right-sided valve's changed position and possible backwards leakage. Every card invites the team to draw the child's own heart and says routes can change after treatment. Reveals offer ideas rather than scores or diagnosis inference. Unsupported IDs return no content.

The adult samples generally define technical words at first use, use shorter sentences, separate the diagnosis from severity, and direct treatment decisions to the child's team. Useful qualifications remain: medicines do not close an ASD, PDA can be deliberately kept open in other conditions, Fallot repair does not end follow-up, d-TGA differs from corrected TGA, and TAPVC obstruction is urgent. The medicines, feeding and going-home samples retain their safety instructions without supplying doses or universal care plans. Some necessary anatomical names remain; whole-journey text alternatives and the glossary support those terms.

## Remaining limits

Review status is consistently pending. Source access/editorial checks do not claim endorsement or clinician sign-off. This review checks source-backed meaning and code topology; it does not prove the illustrations are clinically sufficient for patient education. It does not cover browser interactions, assistive technology, real child comprehension, or rendered-label readability on every screen. The parent is separately rendering the SVGs and PDF. Managed browser QA remains unavailable in this session.

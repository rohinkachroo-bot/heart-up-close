# Condition stories: implementation and source checks

Editorial implementation check: 10 October 2026. Independent clinical review pending. This record does not constitute clinical approval, child user testing or browser QA.

## Components and scope

`components/heart/ConditionStory.tsx` exports default `ConditionStory({articleId})`, named `ChildConditionStory({articleId})` and named pure SVG `StoryDiagram({articleId, usual, route})`. Styles are in `components/heart/stories.css`; data are in `content/condition-stories.ts`. Unknown article IDs render no story. Changing article resets view and step; changing circulation view starts at its first step. Controls are ordinary labelled buttons with selected-view state, previous-step disabling and an explicit restart. Nothing auto-plays. An optional Enlarge diagram toggle displays the 560-unit drawing within a contained, focusable horizontal scroll region; a visible keyboard/scroll instruction and full text alternative support small screens without global overflow. The default view fits the available width.

The four parent visual stories are VSD, coarctation, tetralogy of Fallot and d-TGA. Each includes a usual-route comparison, step controls, full word alternative, SVG title/description, colour-and-text legend, source links and pending-review label. SVG IDs are instance-specific. Highlight width indicates the chosen step and never the amount of blood. Blue is expressly a learning convention, not blood colour. All diagrams are original conceptual route maps, not anatomical drawings. They omit valves and selected vessels. Scope is postnatal, before repair; the text excludes an individual child's current circulation.

Coarctation intentionally uses a focused aortic map: left ventricle → aorta with branches towards head/arms before the commonly located narrowing → lower body. The narrowed passage is not completely closed. Return veins, lung flow and the newborn duct are omitted and the omission is stated. VSD preserves the usual routes and adds a common left-to-right ventricular route with a qualified description of extra lung flow. TGA has body → right atrium → right ventricle → aorta → body and lungs → left atrium → left ventricle → pulmonary artery → lungs as separate parallel loops. A dashed two-way atrial connection illustrates one mixing site; other sites are named in text. The diagram does not imply that simple interchange of labels represents repaired circulation.

Fallot includes all four differences: narrowed right-ventricular lung route, VSD, a shared aorta entrance receiving blood from both ventricles, and thicker right-ventricular muscle represented by a double outline. The shared entrance is drawn below the pumps for legibility and is explicitly not anatomical positioning. The text states that flow/oxygen vary. Clinician review must inspect the actual rendering and whether these conventions are sufficiently clear.

All 14 diagnoses also have short explanations for children aged 6–10: VSD, ASD, PDA, AVSD, pulmonary stenosis, aortic stenosis, coarctation, Fallot, d-TGA, HLHS, single ventricle, TAPVC, truncus and Ebstein's anomaly. Each pairs a simple heart idea with a condition difference and an optional question/reveal button. There are no scores or wrong-answer feedback. These are shared-reading explanations, not precise anatomy or descriptions of an individual child's repaired heart. Source dates come from the underlying source records; the editorial check date is separate.

## Primary pages directly opened and read on 10 October 2026

| Source ID | Primary page | Direct support |
| --- | --- | --- |
| nhlbi-story-flow | NHLBI, https://www.nhlbi.nih.gov/health/heart/blood-flow | Usual postnatal chamber/artery/vein journey and oxygen pickup in lungs. |
| cdc-story-vsd | CDC, https://www.cdc.gov/heart-defects/about/ventricular-septal-defect.html | Ventricular opening, common left-to-right route and increased lung flow. Page dated 14 December 2025. |
| cdc-story-tof | CDC, https://www.cdc.gov/heart-defects/about/tetralogy-of-fallot.html | All four features, aorta receiving blood from both ventricles and potentially lower body oxygen. Page dated 8 January 2026. |
| leeds-story-coa | Leeds Teaching Hospitals NHS Trust, https://www.leedsth.nhs.uk/patients/resources/coarctation-of-the-aorta-in-children/ | Common narrowing after branches to head/arms, restricted lower-body circulation and increased pump work/upper pressure. |
| cincinnati-story-tga | Cincinnati Children's, https://www.cincinnatichildrens.org/health/t/transposition | Right-ventricular aorta, left-ventricular pulmonary artery, parallel loops and atrial/ventricular/duct mixing. Page last updated July 2025. |

Other condition source links are retained from the existing condition source register; this pass does not claim to have reopened every one of them. New records are exported as `visualStorySources` for main source-register integration; `allStorySources` supplies component links.

## Verification

TypeScript `npx tsc --noEmit` and focused ESLint completed successfully (exit 0) on 10 October 2026. A direct Node assertion pass checked four parent stories, all 14 condition IDs in child stories, unique source IDs and every story reference resolving to a source record. This establishes type consistency and does not establish clinical correctness or rendered legibility. Parent integration owns final build and visual inspection. Component logic was read for step bounds, view reset, unknown IDs, instance-specific SVG labels/markers, and an optional reversible child interaction. Rendering and clinical review remain separate gates.

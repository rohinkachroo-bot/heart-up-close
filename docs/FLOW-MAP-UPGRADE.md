# Flow stories — 11 October 2026

## Parent goal

## Motion and controls
Animation starts automatically once the device preference is known. Selected routes repeat on a 4.2-second cycle, travelling for 82% of it and fading before restarting. Two small markers show direction without a harsh reset. A Pause/Play button replaces the tick box. Static arrows remain visible. Motion is disabled for reduced-motion preferences, hidden tabs and diagrams outside the viewport. Navigation remains manual: Next changes the explanation, avoiding forced reading speed. Progress controls support direct step selection, Back and Start again.

## Per-condition meaning

| Guide | Main visual difference | Scope |
|---|---|---|
| VSD | Typical left-to-right crossing between lower chambers | After birth; otherwise usual connections |
| ASD | Typical left-to-right crossing between upper chambers | After birth; types and pressures vary |
| PDA | Aorta to lung artery through an open duct | Otherwise usual connections; not a duct-dependent heart |
| AVSD | Upper and lower openings plus a shared central valve | Complete AVSD; typical forward flow and shunting |
| Pulmonary stenosis | Right pump through a narrow valve towards lungs | Valve-level narrowing |
| Aortic stenosis | Left pump through a narrow valve towards body | Valve-level narrowing |
| Coarctation | Left pump through a narrowed aorta towards body | Not a newborn duct-dependent route |
| Tetralogy | Narrowed lung route and a route into the overriding aorta | Before repair; flow balance varies |
| HLHS | Atrial crossing, right pump and duct-supported body supply | Before staged treatment while duct open |
| Truncus | Both pumps into one shared artery, supplying lungs and body | Before repair; valve and branches vary |
| Single ventricle | One main pump supporting both circulations | General overview, not a specific connection or surgical stage |
| TAPVC | Lung return through a vein above the heart to right atrium; atrial opening to left side | Supracardiac example before repair |
| Ebstein | Forward right-heart flow and possible backward leakage | Conditional leakage; anatomy view explains valve position |
| TGA | Right pump to body and left pump to lungs | Before repair; mixing connections not quantified |
| Usual heart | Connected route through both pumps and lungs | After birth |

Amber indicates the selected route, not oxygen level or severity. Layout is explicitly a connections map, not anatomical position. Treatment steps keep illustrating the same example before treatment; they do not invent a repaired circulation. Primary text removes references to artwork-specific colours, hidden anatomy and viewing orientation; the full original text remains with the artwork and source references.

## Verification
All steps have a valid nonempty route selection. Automated checks cover the condition-specific connections, coordinate bounds, complete coverage, existing content and all guide rendering. Current BHF, GOSH, CDC and NHLBI source pages were consulted against the existing source register. Clinical sign-off remains pending. Live browser checks are performed after publication because this environment has no supported local preview controller. Physical mobile testing is unavailable.

## Completed live verification

All 14 condition stories passed in the published desktop browser: 61 step states had nonempty selected routes, two animated markers per selected route, indefinite repeats, and actual marker position changes. Pause removed movement, Play restored it, and pausing persisted across Next. The original illustrated view, source access and usual-heart comparison remain available. The shared engine also supplies the eight-step usual-heart story. 35 automated tests and TypeScript checks passed; the production build passed. Browser checks do not replace clinical review or physical phone testing.


## Chamber names and pulmonary stenosis revision — 11 October 2026

Maps, story headings and supporting guides now use right/left atrium and ventricle, while retaining brief descriptions of what each does. Longer node names use a slightly smaller font to fit their cards.

Pulmonary stenosis now includes the pulmonary artery, a visible narrowed valve aperture and the complete route to the lungs. Its four steps explain the usual valve function, narrowing, right-ventricular pressure/work and severity-dependent assessment/care. The original anatomical highlight for the increased-work step now focuses on the right ventricle. Marker speed remains illustrative, not a measurement of severity. References: the registered BHF pulmonary valve stenosis page and GOSH pulmonary stenosis page, checked 11 October 2026. The Ebstein atrial-opening step explicitly distinguishes the valve-route map from the optional anatomical example.

Validation before publication: 36 automated tests, TypeScript and whitespace checks passed. Live browser checks for this revision are recorded after deployment; earlier live checks above apply to the previous revision. Independent clinical review and physical-phone testing remain pending.

Live regression for the chamber-name revision: every one of the 14 condition stories and all 61 steps showed the correct selected index, nonempty highlighted routes and two indefinite-loop markers per active route. Pause removed motion and Play restored it for every condition; Start again returned each story to index zero. Marker movement was observed for every condition (several required two observations separated by a screenshot because immediately consecutive reads sampled the same frame). All eight usual-heart steps also passed. A usual-heart comparison showed all six routes and returned to the condition. Text-bound checks found tight labels in pulmonary stenosis, TAPVC and Ebstein; adaptive font sizes were adjusted before the final publication.


## RVOT and oxygen-content colours — 12 October 2026

This revision supersedes the original amber-only route convention above. Every edge now has explicit oxygen-content metadata, with blue oxygen-poor, red oxygen-rich and purple mixed routes. Arrows and moving markers share that colour; selected routes are bold while background connections are faint. The text legend and per-route oxygen labels also identify the meaning without colour. Colours do not measure saturation or mixing fraction; blue does not mean no oxygen, and real blood is always red. Mixing connections omitted from the simplified TGA and Ebstein maps remain omitted; colours describe the displayed example rather than infer an individual child's oxygen levels.

Fallot now has an explicit narrowed RVOT passage between the right ventricle and lungs. It is a muscular/outflow passage symbol, distinct from the pulmonary-stenosis valve symbol. Continuous inlet/outlet paths loop through its centre. The opening-crossing route is oxygen-poor and both displayed body routes are mixed; the caption explains that the degree of mixing varies. The first story step explains a narrowed exit from the right ventricle towards the lungs. The parent-facing diagram says “Narrow exit”, without the RVOT acronym. The narrowing can involve the muscle, valve or pulmonary arteries; the map does not quantify its severity.

Direction/oxygen teaching references: NHLBI blood flow, GOSH Tetralogy of Fallot and Leeds Teaching Hospitals Tetralogy of Fallot, read 12 October 2026. Existing registered sources and pending clinical review remain. Automated checks: all 38 tests passed, including complete route metadata, shunt-specific colours, distinct TGA loop colours and the continuous RVOT route. TypeScript and whitespace checks passed. Live verification follows publication; previous browser records describe prior revisions.

Live visual browser QA was unavailable in this session. Source/SSR, route-state, accessibility-label and production-build checks were completed; a fresh live animation/visual check and physical-phone testing remain pending for this colour revision.


## Directional arrows and reading order — 12 October 2026

Moving dots are now arrow shapes, with native SVG animateMotion rotate="auto" so their tips follow the path tangent. Oxygen-content colours, 4.2-second looping, fading resets, pause and reduced-motion behavior remain. Static arrowheads remain when movement is stopped.

All condition stories, the usual-heart story and the comparison view now put the current explanation directly beneath the SVG within one card. The Pause/Play control is beside the map title. Colour key, colour explanation, example/before-treatment scope and route details are grouped in the collapsed “How to read this map” disclosure after the story. Repeated reading hints are removed. Only active route labels appear; labels beside openings and curved routes have been moved away from travelling arrows.

SSR checks verify the diagram-to-story-to-help reading order in all 13 anatomical condition stories. The shared TGA/usual-heart component uses the same slot. A motion check verifies rotating arrow shapes replace circles. Live browser/physical-device visual verification remains unavailable in this session; clinical review remains pending.


Moving markers refined to small unfilled chevrons (>), with a 2.25-unit rounded stroke, replacing filled arrow silhouettes. Colours, tangent rotation and looping are unchanged.

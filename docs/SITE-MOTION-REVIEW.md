# Heart Chapters motion review — 14 October 2026

Source baseline: version 69, commit 3c5e361784bba03a0969c44d918a3f24c18eafe4. Motion only; all content, storage schemas, routing, assets and existing blood-flow loop timing are retained.

## Direction

Use one calm easing curve, 160–220 ms control feedback and 360 ms entrances, with at most 90 ms of grouping delay. Entrances move 7 px on desktop and 4 px on narrow screens. Opacity never starts at zero. No decorative looping, parallax, springs, animated brand, loading delay or blanket animation of reading paragraphs. Hover movement is limited to fine pointers; native focus outlines stay immediate.

The previous isolated CSS entrances and hidden-until-observed classes have been replaced with one capability-checked controller. Cards keep their own hover transform; entrances use independent translate. No animation library or dependency change.

## Page review

| Page | Motion treatment |
| --- | --- |
| Home | Hero and starting panel settle in; heart feature and two teaser panels enter once; quick links/cards respond to hover and press. |
| Getting started | Two starting cards settle in; their buttons and bookmark hints respond gently. |
| Conditions | Heading and condition cards enter once with a short grouped rhythm; filters remain immediate. |
| Hospital & Care | Card hover includes a 2 px pictogram response; each guide receives the shared reading treatment below. |
| Everyday life | Quiet pictogram response; existing colour accents stay unchanged; practical/question panels enter without moving ordinary prose. |
| Family support | Same card rhythm and hover as directories; urgent-help content is deliberately steady and immediately visible. |
| Glossary | Short opacity-only row entrances; typing/search logic unchanged. |
| Sources | Opacity-only records keep dense reference text steady; ordering and links unchanged. |
| About | Section entrances without changing prose or privacy wording. |
| Children | Introduction/equipment/panels enter once; choices ease between their existing colours; explanations fade when updated, without remounting live regions. |
| Journal gate | One light entrance; consent remains immediate. |
| Journal overview | New appointment forms, visit cards and pending questions settle into place. |
| Journal visit | Heading/feedback fades when updated; new question cards fade in; fields, priorities, save/calendar actions respond without changing stored data. |
| Saved guides | Shared guide-card motion; bookmark controls retain semantics. |
| Reading pathway | Shared heading/cards and form-state feedback. |
| Review workspace | Shared heading and field transitions; no animation of entered comments. |
| Search / mobile navigation | Brief opening surface entrances and row/arrow hover; current opening, focus, dismissal and URL behaviour retained. |
| Footer / notifications | Link feedback and short toast entrance; fixed toast centring is preserved. |

## Guide-by-guide review

The shared template supplies consistent treatment; medical text and circulation logic are not edited to create motion.

| Guide | Treatment |
| --- | --- |
| Ventricular septal defect (VSD) (vsd) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Atrial septal defect (ASD) (asd) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Patent ductus arteriosus (PDA) (pda) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Atrioventricular septal defect (AVSD) (avsd) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Pulmonary stenosis (pulmonary-stenosis) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Aortic stenosis (aortic-stenosis) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Coarctation of the aorta (coarctation) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Tetralogy of Fallot (tetralogy-of-fallot) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Transposition of the great arteries (TGA) (transposition) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Hypoplastic left heart syndrome (HLHS) (hlhs) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Single ventricle conditions (single-ventricle) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Total anomalous pulmonary venous connection (TAPVC) (tapvc) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Truncus arteriosus (truncus-arteriosus) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| Ebstein’s anomaly (ebsteins-anomaly) | Heading/actions and question-section entrances; story caption and emphasis transitions; controls, comparison and related-card responses. |
| A heart diagnosis during pregnancy (pregnancy-diagnosis) | Heading/actions and question-section entrances; related-card responses; steady reading paragraphs. |
| A diagnosis after birth (after-birth-diagnosis) | Heading/actions and question-section entrances; related-card responses; steady reading paragraphs. |
| Having an ECG (ecg) | Heading/actions and question-section entrances; restrained photo entrance and hover; related-card responses. |
| Having an echocardiogram (echo) | Heading/actions and question-section entrances; restrained photo entrance and hover; related-card responses. |
| Having a cardiac MRI (cardiac-mri) | Heading/actions and question-section entrances; restrained photo entrance and hover; related-card responses. |
| Having a cardiac CT scan (cardiac-ct) | Heading/actions and question-section entrances; restrained photo entrance and hover; related-card responses. |
| Cardiac catheterisation (cardiac-catheterisation) | Heading/actions and question-section entrances; restrained photo entrance and hover; related-card responses. |
| Understanding anaesthesia (anaesthesia) | Heading/actions and question-section entrances; restrained photo entrance and hover; related-card responses. |
| Preparing for heart surgery (surgery-preparation) | Heading/actions and question-section entrances; restrained photo entrance and hover; related-card responses. |
| What heart surgery can involve (heart-surgery) | Heading/actions and question-section entrances; restrained photo entrance and hover; related-card responses. |
| Your child in intensive care (intensive-care) | Heading/actions and question-section entrances; restrained photo entrance and hover; related-card responses. |
| Moving from intensive care to the ward (moving-to-ward) | Heading/actions and question-section entrances; restrained photo entrance and hover; related-card responses. |
| Preparing to go home (going-home) | Heading/actions and question-section entrances; restrained photo entrance and hover; related-card responses. |
| Feeding and growth (feeding-growth) | Heading/actions, practical panel and question-section entrances; pictogram hover on directory cards; steady reading paragraphs. |
| Managing heart medicines (medicines) | Heading/actions, practical panel and question-section entrances; pictogram hover on directory cards; steady reading paragraphs. |
| Looking after teeth and gums (dental-care) | Heading/actions, practical panel and question-section entrances; pictogram hover on directory cards; steady reading paragraphs. |
| Activity, play and sport (activity-play) | Heading/actions, practical panel and question-section entrances; pictogram hover on directory cards; steady reading paragraphs. |
| Nursery and the early years (nursery-early-years) | Heading/actions, practical panel and question-section entrances; pictogram hover on directory cards; steady reading paragraphs. |
| School, learning and attendance (school) | Heading/actions, practical panel and question-section entrances; pictogram hover on directory cards; steady reading paragraphs. |
| Supporting brothers and sisters (siblings) | Heading/actions, practical panel and question-section entrances; pictogram hover on directory cards; steady reading paragraphs. |
| Emotional wellbeing for your family (emotional-wellbeing) | Heading/actions, practical panel and question-section entrances; pictogram hover on directory cards; steady reading paragraphs. |
| Practical and financial help (practical-financial-help) | Heading/actions, practical panel and question-section entrances; pictogram hover on directory cards; steady reading paragraphs. |
| Preparing for adult heart services (adult-transition) | Heading/actions, practical panel and question-section entrances; pictogram hover on directory cards; steady reading paragraphs. |

## Safeguards and validation

Content is never gated by a pending/hidden class. No observer or Web Animations support means ordinary visible content. Newly inserted nodes are discovered with one batched animation frame; text updates only decorate targeted live captions/feedback. Input values are not observed. No animation state is written to Journal storage. Focused interactive controls skip/cancel enclosing animation. Reduced-motion changes, hidden tabs, printing and route teardown cancel active Web Animations; CSS motion respects reduced motion and print.

Validation: TypeScript and production build; existing tests, seven motion-lifecycle tests using capability doubles, and the retained exact-markup checks for 59 route states covering all 38 guides. The final suite has 91 passing tests and the same one pre-existing TGA wording failure (92 total). All 59 route-markup comparisons pass. TypeScript and production build pass. Eighty tracked content/asset/Journal/diagram/dependency/hosting files are byte-identical to the baseline.

Browser limitation: the supported managed browser capability is unavailable. This pass cannot establish desktop/mobile visual timing, rendering-engine compositing, real pointer/keyboard interaction, or actual device reduced-motion/printing behaviour. Lifecycle tests and identical SSR markup are bounded evidence, not a browser review. External viewers/location services were not exercised.

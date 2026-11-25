# Guide editorial review record

Prepared 9 October 2026. Independent clinical review pending. This is an editorial record, not a clinical sign-off.

## Content and evidence

The guide module contains 24 original guides with three sections and three questions each, 44 glossary entries, 33 source records and nine directory entries. Guide body lengths are 201–223 words, excluding titles, summaries and questions. Each section has source IDs; access dates record retrieval, not publisher review or clinical approval. Audience tags identify pages suitable for shared reading, not an assertion that a 200-word adult-style article is written for an unassisted six-year-old. The separate children’s area needs its own age-specific review.



## Access and source limitations

- CHF’s caring-for-heart-children index opened, but several linked PDF paths first returned cached extraction then failed with 404 when opened directly. These include July 2022 medicines, transition and medical-terms PDFs; December 2022 surgery preparation; November 2022 teeth; and nursery/teacher links. They are excluded as primary source records. The accessible index is used only to substantiate the existence and scope of its information/signposting, not detailed clinical claims from the failed leaflets.
- A first CHF homepage open returned an internal error. The accessible caring and finance pages were used for the directory instead.
- Several GOSH pages retain old displayed review dates, including ECG (2019). Stable test descriptions are used without reproducing local timings, eligibility cut-offs or outdated ward specifics. Contemporary NHS information provides the overarching context. Independent review must assess whether newer local leaflets should replace these sources.
- The UHS booklet includes detailed feeding and urgent-review thresholds. No threshold is reproduced here. Training, feed recipes, volumes, tube checks and home monitoring must remain individual.
- GOSH fast-track surgery describes a selected local pathway. The guide does not extend that pathway to every child or provide its short length-of-stay figures.
- Alder Hey imaging includes local age and duration guidance and broad reassurance. The guide does not copy universal age cut-offs or describe MRI/anaesthesia as risk-free.
- ECHO event availability and CHF funding can change; readers are asked to check directly. External links were researched but no continuing automated link monitor exists.
- The transition source is a local Evelina leaflet with historical age conventions. The guide explains the process without treating those ages as UK-wide rules.
- The usual-circulation guide is for after birth. The required usual postnatal circulation illustration is implemented as a labelled SVG flow map. No fetal or condition-specific anatomy illustration is supplied; additional condition illustrations are optional future work.

## Review priorities before clinical release

Review pregnancy choices with fetal cardiology and specialist counselling; urgent-help language with paediatric cardiology; sedation/anaesthesia preparation with anaesthesia staff; catheter consent/risk explanation with an interventional cardiologist; discharge and home contact planning with cardiac nurses; feeding/tube wording with a paediatric dietitian; antibiotic-prevention wording with cardiology/dentistry; age-specific school, exercise and transition advice with appropriate teams. The dental page intentionally avoids a blanket antibiotic recommendation. Confirm school-support terminology across UK nations and test language with parents, children, siblings and families using interpreters.

## Verification

Loaded the module through Node 24 type stripping: 24 guides, 33 sources, 44 glossary entries, nine directory entries. Body lengths counted programmatically. Final inventory and source register regenerated from the actual complete content modules, including two diagram records and three children’s-area records: 38 articles, 44 glossary entries, nine directory entries and 71 source records (69 distinct URLs). All content remains labelled independent clinical review pending.

## Independent author cross-check repairs

The separate condition-content author reviewed the guides. Discharge emergency wording was aligned with the NHS phrase “difficulty breathing”, removing a possible implied threshold of severity. The subsequent final editorial pass also removed the preceding severity prerequisite and explicitly presented the short emergency list as examples. The CHF directory grant-availability clause was removed because its directory citation points to the caring-information index. The financial-help guide retains the current grant-availability statement with its specific finance-page citation.

The catheterisation risk examples now use bleeding, blocked blood flow and reactions to contrast, documented by the previously checked GOSH catheterisation source. The unsupported rhythm-problem example was omitted rather than acquiring a new source for a nonessential example. Final `node --test tests/content.test.mjs` run: 10 tests, 10 passed, 0 failed, 0 skipped, 0 cancelled, 0 todo (exit code 0). This confirms content invariants, not clinical correctness. No browser QA was performed as part of this editorial pass.

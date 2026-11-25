# Condition content editorial record

Prepared 9 October 2026. Independent clinical review pending. This record is an editorial check, not a clinical sign-off.

All 14 contracted diagnoses are present in `content/conditions.ts`. Each has a summary, explanation, circulation difference, discovery, investigations, possible management, variability, everyday questions and support, and five questions for the team. Reader-facing copy uses UK English, contains no doses, numerical prognosis, fixed treatment timetable or universal activity limits. Source access dates record retrieval on 9 October 2026, not the publisher's own review date. The source register has 33 pages/documents with publisher, URL and topic tags. Every substantive section has source IDs.

Articles contain 567–595 words when summary, section headings and team questions are counted. Common practical prompts are original question suggestions, not a claim that every family will need each service or test. No text is copied from source material. Condition descriptions were distributed across multiple directly read pages to remain within their individual 200-word summarisation limits.

## Matters for independent clinical review

- Confirm the distinctions between complete, partial and intermediate AVSD. BHF's page broadly describes a common valve in both complete and partial forms; CHF explicitly distinguishes the partial valve arrangement. The article uses the more specific distinction and avoids inferring the child's own anatomy.
- Review neonatal and older-child wording for PDA, coarctation and valve stenosis. Broad adult-facing BHF statements about routine surgery, catheter procedures and closure of small lesions were not carried over as universal recommendations. Neonatal PDA management varies by gestation, haemodynamic effect and local practice.
- GOSH VSD and home-monitoring pages display old review dates. They are used for stable anatomy and the existence of specialist support, not current universal schedules or promises. Home monitoring is described as a programme some babies receive; its device readings and action thresholds must come from the child's team.
- HLHS text includes supported comfort care as a possible discussion, grounded in Little Hearts Matter. Review tone with antenatal parents and bereavement/palliative-care professionals. Surgical palliation must not be confused with end-of-life care. No specific family decision is recommended.
- TGA article explicitly covers d-TGA; congenitally corrected TGA is distinguished and not treated as the same pathway. Coronary anatomy and transfer during arterial switch need clinician confirmation.
- TAPVC article distinguishes total from partial connection and emphasises obstructed drainage. Queensland is a specialist public hospital source outside the UK: used for anatomy and urgency, not service pathways. Verify wording on reconnecting the venous pathway and atrial opening for variants.
- Single ventricle is a functional group, not a diagnosis. The Glenn and Fontan descriptions are simplified. Suitability and timing remain individual; no promise of proceeding through all stages is made.
- Truncus article explains conduit growth limits and repeat interventions without forecasting an individual's course. Confirm the genetic-assessment wording and its relation to 22q11 deletion syndrome.
- Ebstein's anomaly has a wide severity spectrum. The text avoids generalising the older CHF descriptions of mechanical valve replacement or historical Fontan connections to all patients.
- TOF spell discussion refers to an individual emergency plan and urgent assessment; it does not teach positioning, medicines or home treatment. Confirm alignment with the site's emergency help page.
- Family support signposts are informational, with no claimed charity endorsement of this prototype.

## Optional future condition illustrations

The required usual postnatal circulation flow map is implemented. No condition-specific anatomy diagram has been supplied; these are optional future additions. A usual postnatal flow map cannot depict these individual diagnoses. Any additional illustration must be commissioned or drawn from an independently reviewed topology and labelled as simplified; it must not be generated as a precise medical illustration.

| Article | Useful reviewed illustration |
| --- | --- |
| VSD | Ventricular wall opening and usual extra flow to lungs |
| ASD | Atrial opening; separate secundum versus primum/sinus venosus explanation |
| PDA | Usual fetal duct versus persistent postnatal connection |
| AVSD | Complete and partial valve/wall arrangements |
| Pulmonary stenosis | Valve, below-valve and above-valve sites |
| Aortic stenosis | Valve, subaortic and supravalvular sites |
| Coarctation | Aortic arch narrowing and neonatal duct route |
| Tetralogy of Fallot | Four linked anatomical findings and lung outflow route |
| TGA | Parallel circuits and mixing connections; separate arterial switch view |
| HLHS | Preoperative duct-supported circulation and separately labelled stages |
| Single ventricle | Functional group examples; Glenn and Fontan as distinct flow maps |
| TAPVC | Total drainage pathway, atrial connection and obstruction |
| Truncus | Shared artery before repair; conduit after repair |
| Ebstein's anomaly | Displaced tricuspid valve, effective right ventricle and possible atrial opening |

## Verification

- Module loaded successfully through Node type stripping: 14 articles and 33 sources.
- Contracted slugs and word counts inspected.
- First `node --test tests/content.test.mjs` attempt could not run because `content/guides.ts` was not present at that time; this is an integration dependency, not a condition module error. Rerun when the guide module is available.

- After guide delivery, the earlier integrated content test run passed eight tests. Final editorial integration rerun of `node --test tests/content.test.mjs` on 9 October 2026 passed all 10 current tests: 0 failed, 0 skipped, 0 cancelled, 0 todo; exit code 0. This confirms schema, selection rules and content invariants, not clinical approval.
- Final inventory and source register were regenerated from all exported content arrays: 38 articles, 44 glossary entries, nine directory entries and 71 source records, including diagram and children’s-area sources. No browser QA or qualified clinical review is claimed here.

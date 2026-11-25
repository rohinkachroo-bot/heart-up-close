# Independent editorial verification of conditions and selection

Reviewed 9 October 2026 by a separate implementation agent from the condition author. Independent clinical review pending. This check is not a clinician review or clinical approval.

## Scope

Read all 14 condition entries, schema and `content/rules.ts`, and the author's editorial record. Independently opened BHF AVSD and tetralogy pages, Little Hearts Matter HLHS and Children’s Health Queensland TAPVD. This is a substantive editorial and source spot check; it is not independent retrieval of every condition source or specialist validation of all variants. The generated inventory and source register identify the actual data and section attribution.

## Condition findings

- No dosing instructions, numeric prognosis, promised treatment timetable or universal exercise restrictions were found. Management language is conditional and follow-up is retained after repair. Family prompts explicitly avoid forecasting a child's future from another family’s experience.
- Anatomy scope is reasonably explicit: d-TGA is distinguished from congenitally corrected TGA; total anomalous venous connection from partial; PDA from septal openings; single ventricle is described as a functional group rather than one diagnosis. These distinctions prevent misleading equivalence.
- AVSD wording appropriately separates complete and partial forms; confirm with a congenital cardiologist because BHF’s broad common-valve description is less precise. The article's partial-form wording is not independently validated solely by BHF. Its CHF source requires its own direct evidence check.
- TOF spells are described as urgent and require an individual emergency plan. The condition page does not itself include a direct 999 instruction. The global urgent-help surface must be easy to reach from it, and clinical review should decide whether severe acute spell wording belongs in the article itself.
- HLHS includes supported comfort care without pressure. This should remain distinct from the term surgical palliation and be reviewed with fetal cardiology/palliative care and parents. No suggestion is made that every baby can proceed through the same operations.
- TAPVC relies in part on a Queensland specialist source. Its physiological explanation and urgency are suitable subjects for cross-checking; UK care access and local surgical pathways must not be inferred from an Australian page.
- Test sections describe examples without implying that all children receive all investigations. Some section source arrays include several pages without claim-level attribution; a clinician may need to resolve which source supports a specific variant detail.
- Several sections repeat generic family advice. This is usable editorial guidance, but diagnosis-specific anatomy pages are not primary evidence for every charity or service assertion. The dedicated guide sources provide stronger directory traceability.
- The required usual postnatal circulation flow map is implemented with simplification limits. No independently clinically reviewed condition-specific diagrams are included; those are optional future additions. The usual postnatal flow map must not be presented as a diagram of a selected lesion or postoperative circulation.

## Selection rules: concrete implementation findings

The inspected `buildPathway` is a deterministic educational selector. It uses a stage, an explicit diagnosis choice, category and stored array order. It does not assess symptoms, severity, age, scans or suitability for a treatment. A diagnosis is included only when its exact slug matches a condition article; unknown diagnosis adds no guessed condition. It returns a deduplicated list and gives a reason for each item. These are useful safeguards against implying personalised medical assessment.

The first inspected version ignored audience and used the first four stage matches in catalogue order. These findings were reported and the parent repaired the function. The amended version was read directly: it uses explicit editorial stage lists, excludes the postnatal echo guide from pregnancy, and includes only guides tagged for shared reading when children are selected. It returns reasons that identify general stage relevance and state that diagnosis is not inferred. No guessed condition is added for an unknown diagnosis. The dedicated children's-area link is outside this module and was not validated by this rule review.

The fixed stage lists are now easier to understand and review. They remain short editorial starting lists, not comprehensive care checklists or rankings. The hospital list includes ward transition and discharge but does not automatically include ICU or surgery preparation. Those topics must remain discoverable in the full catalogue. All recommendations should remain visibly conditional on relevance. Child shared-reading guides are not a replacement for age-specific children's content.

Condition articles span all stages, which allows convenient access but cannot infer that every condition is relevant in the same way at every stage. The parent path now adds any article with the explicitly chosen ID; normal UI choices must constrain these IDs to known diagnoses if the reason says it is a diagnosis. This is an input-validation improvement, not evidence of a medical triage function.

Search uses all query terms across title/synonyms/body and boosts title matches. It is a catalogue search, not a symptom checker. A matching term does not diagnose a child. Display unknown/no-results help and retain access to the treating team rather than auto-selecting a related diagnosis.

## Required disposition

Parent implementation owner repaired the audience and catalogue-order findings; amended rules were read as documented above. All requested material must remain marked independent clinical review pending until qualified reviewers complete and document their own review.

## Final integration recheck

On 9 October 2026 the final editorial implementation pass read the amended `content/rules.ts` directly again. It retains explicit stage lists, omits postnatal echo from pregnancy and restricts the children selection to guides tagged for shared reading. The earlier audience/catalogue-order findings remain resolved. The current 10-test content suite passed, including the pregnancy and children-selection regression checks (10 passed, 0 failed, 0 skipped, 0 cancelled, 0 todo; exit code 0). This recheck did not repeat the independent source research or perform browser QA. The generated source register includes diagram and children’s-area exports; qualified clinical review remains pending.

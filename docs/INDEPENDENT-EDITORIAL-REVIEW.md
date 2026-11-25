# Independent editorial review

9 October 2026. This is an independent editorial pass by a separate implementation agent, not clinical review. Independent clinical review pending.

## Children.tsx

Reviewed equipment copy, introduction, learning checks, feelings prompts, and source/review footer. NHS congenital heart disease, echocardiogram and ECG pages were directly opened on 9 October 2026. The brief echo and ECG explanations match those pages, including the possibility of discomfort removing electrodes. Pulse oximetry is identified as an oxygen measurement, with no interpretation threshold or advice to diagnose from a reading. No medicine doses, prognosis figures, promises of cure, unsupported painless-procedure guarantees or clinical decision instructions found.

No blocking medical editorial issue found. Minor refinement for clinical review: the echo card describes the usual chest scan without naming it “the usual kind of echo”. Current wording invites the child to ask what happens at their own appointment, which mitigates this; a future revision could make that qualifier explicit because other echo approaches exist. Feelings remain optional and are not presented as a psychological assessment. The emblem is explicitly decorative, not anatomy.

## Circulation.tsx

Directly checked against NHLBI “How Blood Flows through the Heart” and BHF “How your heart works”, retrieved on 9 October 2026. Labels, directions, valve order and oxygen-state descriptions match the usual postnatal circulation: body → venae cavae → right atrium → tricuspid valve → right ventricle → pulmonary valve/arteries → lungs → pulmonary veins → left atrium → mitral valve → left ventricle → aortic valve/aorta → body. SVG arrows connect these same nodes in the same direction; the lower-oxygen path is blue and oxygen-rich path orange. The caption states that blue is a convention, not blood colour.

No topology correction identified. The diagram explicitly labels itself a flow map, says positions/sizes are not anatomical and excludes prenatal and individual-child circulation. Coronary circulation is omitted, which is reasonable for this scoped simplified map. The required usual-circulation illustration is implemented. Optional future condition-specific illustrations are not supplied and should not be inferred from this map. Clinical review of the SVG itself is still required before representing it as approved.

## Guides.ts

Read the complete guide module, glossary and support directory after delivery. No doses, numerical prognosis, universal activity rules or treatment recommendations for individual children found. Antenatal choices are presented without directing a family towards a decision; the GOV.UK parent page directly supports discussing continuation and ending pregnancy. Fasting, medication and home-monitoring instructions are appropriately deferred to the hospital's individual plan.

Two specific corrections were requested from the owner in the original review:

1. **Priority: emergency wording.** `going-home`, “Arrange the first days”: “severe breathing difficulty” adds a severity threshold absent from NHS congenital heart disease guidance, which says call 999 for difficulty breathing. Replace with “difficulty breathing”, and ensure the prominent emergency panel uses the same scope. The article's opening phrase about symptoms becoming severe should not be read as a prerequisite for seeking help. Sudden colour change and unresponsiveness are not the only emergency signs; this short list should be presented as examples or direct readers to the full help page.
2. **Reference traceability.** The Children’s Heart Federation support-directory description says family grants are unavailable but has only sourceId `g-chf` (caring-for-heart-children page). That status is supported by `g-finance`, not the cited directory page. Since the Support schema allows one source, remove the funding-status clause from this directory item and keep it in the financial-help article, or adjust the link/source to the finance page. Do not claim all source support solely because every ID exists.

A further source-granularity question was raised: catheterisation's risk examples include rhythm problems; the directly checked GOSH catheterisation page documents bleeding, blocked blood flow and contrast reactions, while its young-person anaesthesia page chiefly covers anaesthetic risks. Add a directly supporting catheterisation risk source for arrhythmia, or use the documented examples. The statement is medically plausible, but section-level traceability should directly support it.

Directly reopened the NHS CHD, GOV.UK antenatal, CHF financial guidance, GOSH medicines and catheterisation, GOSH healthy-child, GOSH young-person anaesthesia and Alder Hey imaging pages to spot-check substantive statements. Confirmed CT uses X-rays, MRI uses a magnetic field, CT may use ECG synchronisation, liquid strengths need checking and CHF currently cannot provide family grants. Public specialist-hospital pages are valid sources, but several show old next-review dates: access date is not a guarantee the publisher has updated clinical practice. Not every one of the 33 guide-source pages was independently reopened; this is not a complete link or provenance audit.

Ordinary planning prompts, questions and emotional-support suggestions are original editorial guidance. Their presence beside sources should not imply that each suggested service is guaranteed locally. Current guide language generally qualifies this appropriately.

## Automated content checks

First attempt was blocked by the absent guide module. After delivery, `node --test tests/content.test.mjs` passed all eight tests. The condition module separately imports successfully through Node type stripping, with 14 articles and 33 source register entries. These tests establish content shape, references, routes/search logic and review status; they do not establish clinical correctness.

## Final disposition of requested repairs

Final implementation editorial recheck, 9 October 2026 (not a new clinical or full source audit):

1. `going-home` now uses “difficulty breathing”, removes the preceding severity prerequisite and labels its brief list as examples of emergency signs. This resolves the article-copy finding; this record does not independently certify the prominent UI emergency panel or browser behaviour.
2. The CHF support-directory description now omits funding availability and cites `g-chf` only for information/signposting. The financial-help guide retains grant availability with `g-finance`. This resolves the directory attribution finding.
3. The catheterisation risk examples now read bleeding, blocked blood flow and reactions to contrast, using the documented GOSH catheterisation examples. The rhythm-problem clause was omitted. This resolves the specific traceability gap without claiming every possible risk is listed.

Final `node --test tests/content.test.mjs` result: 10 tests, 10 passed, 0 failed, 0 skipped, 0 cancelled, 0 todo; exit code 0. Inventory/source register regenerated from final arrays, including two diagram and three children’s-area records (71 source records, 69 distinct URLs). No qualified clinical sign-off, child user testing, complete external-link audit or browser QA is claimed by this pass.

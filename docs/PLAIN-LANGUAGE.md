# Plain-language content review

Completed 10 October 2026. This is an editorial rewrite for parents reading UK English. It is not a clinical approval, a measured reading-age claim or evidence of user research. The site continues to say **Independent clinical review pending**. Source checks remain dated **2026-10-09**; rewriting did not create a new source check.

## Scope and approach

All **38 articles** were revised: **14 conditions** and **24 guides**. All **170 article sections** were reviewed. All **44 glossary definitions** were rewritten. The substantial condition journeys remain: each has seven sections covering the explanation, blood flow, discovery, tests, treatment, differences between children and everyday support. The shortest condition article has 513 body words after editing.

The rewrite uses short sentences, direct questions and ordinary words. Necessary names remain so parents can recognise appointment letters. Terms such as ventricle, stenosis, echo, catheter, conduit, cyanosis, sedation and transition are explained alongside their use. Dense terms are often replaced with their meaning: anatomy becomes how the heart is formed; thresholds become measurements that mean a family should get help. Tests are distinguished, rather than treating ECG, echo, MRI and CT as interchangeable.

The rewrite keeps uncertainty and individual care choices. It retains the difference between a repair and a circulation that remains different; future treatment and lifelong checks where relevant; urgent concerns; medicines and feeding precautions; pregnancy options including comfort care; and the limits of another family’s story. It gives no dose schedules or universal activity instructions.

## Before and after

These are exact excerpts from the repository before this rewrite and the revised copy.

| Location | Before | After |
| --- | --- | --- |
| VSD: blood flow | “Muscular and perimembranous describe different positions in the wall; proximity to a valve can also matter.” | “A muscular VSD is in the muscular part of the wall. A perimembranous VSD is near its thinner part. The distance from a valve can also matter.” |
| TGA: blood flow | “The body and lung circulations run alongside one another rather than forming the usual connected journey.” | “Blood takes two separate routes instead of one connected journey.” |
| ECG: preparation | “Tell them about adhesive sensitivity, sensory needs or a fear of exposing the chest.” | “Tell staff if sticky plasters irritate your child’s skin. Explain if touch, noise or showing their chest worries them.” |
| Surgery preparation | “A pre-admission assessment helps the hospital plan surgery and check your child’s health.” | “An appointment before admission helps the hospital plan surgery and check your child’s health.” |
| Glossary: ACHD | “Adult congenital heart disease; also used for specialist adult congenital heart services.” | “Short for adult congenital heart disease: a heart condition present from birth in an adult. It can also mean the specialist adult service.” |

## Coverage

Condition articles: `vsd`, `asd`, `pda`, `avsd`, `pulmonary-stenosis`, `aortic-stenosis`, `coarctation`, `tetralogy-of-fallot`, `transposition`, `hlhs`, `single-ventricle`, `tapvc`, `truncus-arteriosus`, `ebsteins-anomaly`.

Guide articles: `pregnancy-diagnosis`, `after-birth-diagnosis`, `normal-circulation`, `ecg`, `echo`, `cardiac-mri`, `cardiac-ct`, `cardiac-catheterisation`, `anaesthesia`, `surgery-preparation`, `heart-surgery`, `intensive-care`, `moving-to-ward`, `going-home`, `feeding-growth`, `medicines`, `dental-care`, `activity-play`, `nursery-early-years`, `school`, `siblings`, `emotional-wellbeing`, `practical-financial-help`, `adult-transition`.

Glossary: Aorta, Artery, Atrium, Ventricle, Valve, Pulmonary, Pulmonary artery, Pulmonary vein, Vein, Septum, Congenital, CHD, Cardiologist, Fetal cardiology, Echo, ECG, MRI, CT, Contrast, Catheter, Catheterisation, Intervention, Stent, Cannula, General anaesthetic, Anaesthetist, Sedation, CICU, PICU, NICU, HDU, Discharge, Nasogastric tube, Gastrostomy, Dietitian, Diuretic, Arrhythmia, Endocarditis, Heart failure, Pulse oximetry, Transition, ACHD, GUCH, Healthcare plan.

## Verification

`node --test tests/content.test.mjs`: **10 tests passed**. The existing tests check condition coverage and substantial sections, valid references and dates, clinical-status wording, pathways, search and absence of placeholder copy.

A separate comparison with the pre-edit repository content confirmed that all 38 articles changed and all 44 definitions changed. Article and section IDs, article titles, synonyms, categories, audience and stage rules, related links, source IDs and source registers, check dates and clinical-status wording are preserved. Glossary terms and their source mappings are preserved. No schema change was needed.

Editorial checks are distinct from clinical review. Neither the tests nor sentence-length checks establish comprehension or clinical accuracy. Independent clinical review and parent usability research remain uncompleted; no claims about either have been added.

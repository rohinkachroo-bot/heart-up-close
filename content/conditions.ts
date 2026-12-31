import {clinicalReviewForGuide} from './clinical-review.ts';
import type { Article, Source } from './schema';

// Generated from the 14 independently verified UK parent guides in parent-copy/*.md (29 December 2026).
// Independent UK paediatric cardiology consultant clinical sign-off remains pending across all 14 guides.
export const conditionSources: Source[] = [
 {
  "id": "uk-001",
  "title": "Congenital heart disease",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/conditions/congenital-heart-disease/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-002",
  "title": "When to use NHS 111 online or call 111",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-use-111/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-003",
  "title": "Right Care Right Place: NHS 24 on 111",
  "publisher": "Scottish Government",
  "url": "https://www.gov.scot/publications/right-care-right-place-2/pages/5/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-004",
  "title": "NHS 111 Wales",
  "publisher": "NHS 111 Wales",
  "url": "https://111.wales.nhs.uk/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-005",
  "title": "Urgent and emergency care services (Northern Ireland)",
  "publisher": "nidirect",
  "url": "https://www.nidirect.gov.uk/articles/urgent-and-emergency-care-services",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-006",
  "title": "Inclusive skin symptoms",
  "publisher": "NHS Digital Service Manual",
  "url": "https://service-manual.nhs.uk/content/inclusive-content/skin-symptoms",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-007",
  "title": "Endocarditis",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/conditions/endocarditis/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-008",
  "title": "Congenital heart disease: information for parents",
  "publisher": "GOV.UK / NHS England",
  "url": "https://www.gov.uk/government/publications/congenital-heart-disease-description-in-brief/congenital-heart-disease-information-for-parents-html",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-009",
  "title": "Newborn and infant physical examination (NIPE) pathway requirements",
  "publisher": "GOV.UK / NHS England",
  "url": "https://www.gov.uk/government/publications/newborn-and-infant-physical-examination-screening-pathway-requirements-specification/newborn-and-infant-physical-examination-screening-pathway-requirements-specification",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "tapvc"
  ]
 },
 {
  "id": "uk-010",
  "title": "NIPE screening programme handbook",
  "publisher": "GOV.UK / NHS England",
  "url": "https://www.gov.uk/government/publications/newborn-and-infant-physical-examination-programme-handbook/newborn-and-infant-physical-examination-screening-programme-handbook",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-011",
  "title": "Congenital heart disease recommendation",
  "publisher": "UK National Screening Committee",
  "url": "https://view-health-screening-recommendations.service.gov.uk/congenital-heart-disease/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-012",
  "title": "Routine pulse oximetry testing for newborn babies (2024 Framework)",
  "publisher": "BAPM",
  "url": "https://pubmed.ncbi.nlm.nih.gov/40157739/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-013",
  "title": "UK newborn pulse oximetry screening",
  "publisher": "University of Birmingham",
  "url": "https://www.birmingham.ac.uk/research/metabolism-systems/pulse-oximetry-screening-saving-babies-lives",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-014",
  "title": "Transcatheter endovascular closure of perimembranous VSD (HTG213)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/htg213/chapter/1-recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-015",
  "title": "Dental recall (CG19)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/cg19/chapter/Recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-016",
  "title": "Prophylaxis against infective endocarditis (CG64)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/cg64/chapter/recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-017",
  "title": "Transition from children's to adults' services (NG43)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/ng43/chapter/Recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-018",
  "title": "Antibiotic prophylaxis against infective endocarditis",
  "publisher": "SDCEP (2nd ed., March 2026)",
  "url": "https://www.antibioticprophylaxis.sdcep.org.uk/implementation-advice/patients-at-risk-of-infective-endocarditis/high-risk-patients/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-019",
  "title": "Patient discussion aid",
  "publisher": "SDCEP (2nd ed., March 2026)",
  "url": "https://www.antibioticprophylaxis.sdcep.org.uk/supporting-tools/patient-discussion-aid/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-020",
  "title": "Feeding your baby with congenital heart disease (June 2024 PDF)",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/documents/11738/Feeding_your_baby_with_Congenital_Heart_Disease_-_update_June_2024.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "avsd",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-021",
  "title": "Prenatal ultrasound scans showing a small VSD",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/procedures-and-treatments/prenatal-ultrasound-scans-showing-small-ventricular-septal-defect/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-022",
  "title": "Furosemide",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/medicines-information/medicines-directory/furosemide/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd"
  ]
 },
 {
  "id": "uk-023",
  "title": "Spironolactone",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/medicines-information/medicines-directory/spironolactone/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-024",
  "title": "Furosemide to improve heart function (Version 1, September 2025)",
  "publisher": "Medicines for Children",
  "url": "https://www.medicinesforchildren.org.uk/wp-content/uploads/sites/8/2025/11/Furosemide-to-improve-heart-function.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-025",
  "title": "Captopril for children",
  "publisher": "Oxford University Hospitals NHS",
  "url": "https://www.ouh.nhs.uk/media/otmlt2hd/70030pcaptopril.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "avsd"
  ]
 },
 {
  "id": "uk-026",
  "title": "Large VSD in children",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/ventricular-septal-defect-large-in-children/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-027",
  "title": "Small muscular VSD",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/small-ventricular-septal-defect-muscular/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-028",
  "title": "Small perimembranous VSD",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/small-ventricular-septal-defect-perimembranous/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-029",
  "title": "Ventricular septal defect (murmurs and pregnancy)",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/ventricular-septal-defect-vsd/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-030",
  "title": "Small ventricular septal defect (VSD)",
  "publisher": "Royal Brompton & Harefield NHS",
  "url": "https://www.rbht.nhs.uk/our-services/small-ventricular-septal-defect-vsd",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-031",
  "title": "Nutrition for babies born with CHD",
  "publisher": "Royal Brompton & Harefield NHS",
  "url": "https://www.rbht.nhs.uk/our-services/paediatrics/childrens-diet/nutrition-for-babies-born-chd",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-032",
  "title": "Clinical Recommendations for Paediatric Cardiology",
  "publisher": "Royal Brompton CHD ODN",
  "url": "https://www.rbht.nhs.uk/sites/nhs/files/CHD/Clinical%20Recommendations%20for%20Paediatric%20Cardiology.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pulmonary-stenosis",
   "coarctation",
   "tapvc"
  ]
 },
 {
  "id": "uk-033",
  "title": "Paediatric Cardiology Advice and Referral Pathways",
  "publisher": "NNUH & GOSH",
  "url": "https://www.nnuh.nhs.uk/publication/download/cardiology-advice-and-referral-pathways-paediatrics-ca4073-v7/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-034",
  "title": "Heart conditions",
  "publisher": "Evelina London Children's Hospital",
  "url": "https://www.evelinalondon.nhs.uk/our-services/hospital/heart-services/treatments/conditions.aspx",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-035",
  "title": "Transition to adult heart services",
  "publisher": "Evelina London Children's Hospital",
  "url": "https://www.evelinalondon.nhs.uk/our-services/hospital/heart-services/patients/transition.aspx",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-036",
  "title": "Transition to adults' services",
  "publisher": "East Midlands Congenital Heart Network",
  "url": "https://www.emchnetwork.nhs.uk/en/page/transition-to-adults-services",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-037",
  "title": "Transition SOP v4 (Feb 2025)",
  "publisher": "North West CHD Network",
  "url": "https://www.northwestchdnetwork.nhs.uk/wp-content/uploads/2026/10/NWCHDN_11_Transition-SOP_FINAL_V4_24.02.25.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pulmonary-stenosis",
   "coarctation"
  ]
 },
 {
  "id": "uk-038",
  "title": "Conditions that may present with CHD",
  "publisher": "RCEMLearning",
  "url": "https://www.rcemlearning.co.uk/modules/congenital-heart-disease/lessons/clinical-assessment-and-risk-stratification-53/topic/conditions-that-may-present-with-chd/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-039",
  "title": "ESC 2020 Adult Congenital Heart Disease Guidelines (NHS North West CHD Network)",
  "publisher": "ESC 2020 Adult Congenital Heart Disease Guidelines (NHS North West CHD Network)",
  "url": "https://www.northwestchdnetwork.nhs.uk/wp-content/uploads/2025/05/ESC-ACHD-Guidelines-2020.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pulmonary-stenosis",
   "coarctation",
   "hlhs",
   "single-ventricle",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-040",
  "title": "Ventricular septal defect (VSD)",
  "publisher": "British Heart Foundation",
  "url": "https://www.bhf.org.uk/informationsupport/conditions/ventricular-septal-defect",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-041",
  "title": "Heart Helpline",
  "publisher": "British Heart Foundation",
  "url": "https://www.bhf.org.uk/informationsupport/heart-helpline",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-042",
  "title": "Ventricular Septal Defect (VSD)",
  "publisher": "Children's Heart Federation",
  "url": "https://chfed.org.uk/how-we-help/information-service/heart-conditions/ventricular-septal-defect-vsd/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-043",
  "title": "Tube feeding children with heart conditions",
  "publisher": "Children's Heart Federation",
  "url": "https://chfed.org.uk/how-we-help/information-service/caring-for-heart-children/1308-2/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "avsd",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-044",
  "title": "Family support",
  "publisher": "Children's Heart Federation",
  "url": "https://chfed.org.uk/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pulmonary-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-045",
  "title": "Contact and parent support",
  "publisher": "Tiny Tickers",
  "url": "https://www.tinytickers.org/contact-us/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-046",
  "title": "Heart Helpline",
  "publisher": "Somerville Heart Foundation",
  "url": "https://sfhearts.org.uk/heart-helpline/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-047",
  "title": "Global CHD birth prevalence",
  "publisher": "Liu et al., International Journal of Epidemiology (2019)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6469300/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd",
   "asd",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-048",
  "title": "Spontaneous VSD closure in the first year of life",
  "publisher": "Copenhagen Baby Heart Study, Neonatology (2024)",
  "url": "https://pubmed.ncbi.nlm.nih.gov/38857582/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-049",
  "title": "Review of spontaneous VSD closure",
  "publisher": "Zhang et al., Proc Bayl Univ Med Cent (2015)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4569244/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-050",
  "title": "Ventricular septal defect",
  "publisher": "Spicer, Anderson et al., Orphanet Journal of Rare Diseases (2014)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4316658/",
  "accessed": "2026-12-29",
  "topics": [
   "vsd"
  ]
 },
 {
  "id": "uk-051",
  "title": "Reye's syndrome",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/conditions/reyes-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "asd",
   "hlhs",
   "single-ventricle",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-052",
  "title": "Endovascular closure of atrial septal defect (HTG58)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/htg58/chapter/2-Information-about-the-procedure",
  "accessed": "2026-12-29",
  "topics": [
   "asd"
  ]
 },
 {
  "id": "uk-053",
  "title": "Patent foramen ovale (PFO)",
  "publisher": "Sheffield Children's NHS Foundation Trust",
  "url": "https://library.sheffieldchildrens.nhs.uk/patent-foramen-ovale-pfo/",
  "accessed": "2026-12-29",
  "topics": [
   "asd"
  ]
 },
 {
  "id": "uk-054",
  "title": "Clinical Commissioning Policy: Percutaneous PFO closure",
  "publisher": "NHS England",
  "url": "https://www.england.nhs.uk/commissioning/wp-content/uploads/sites/12/2019/07/Clinical-Commissioning-Policy_Percutaneous-patent-foraman-ovale-closure-for-the-prevention-of-recurrent-cerebr.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "asd"
  ]
 },
 {
  "id": "uk-055",
  "title": "Atrial septal defect closure update (Oct 2026)",
  "publisher": "NHS England Lifelong CHD Network",
  "url": "https://www.lifelong.nhs.uk/wp-content/uploads/2026/10/ASD-ClosureCarlesBautista.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "asd"
  ]
 },
 {
  "id": "uk-056",
  "title": "Atrial Septal Defect in children",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/atrial-septal-defect-in-children/",
  "accessed": "2026-12-29",
  "topics": [
   "asd"
  ]
 },
 {
  "id": "uk-057",
  "title": "Atrial Septal Defect (ASD)",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/atrial-septal-defect-asd/",
  "accessed": "2026-12-29",
  "topics": [
   "asd"
  ]
 },
 {
  "id": "uk-058",
  "title": "Partial AVSD in children",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/partial-atrio-ventricular-septal-defect-in-children/",
  "accessed": "2026-12-29",
  "topics": [
   "asd",
   "avsd"
  ]
 },
 {
  "id": "uk-059",
  "title": "Repaired AVSD",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/repaired-atrioventricular-septal-defect-avsd/",
  "accessed": "2026-12-29",
  "topics": [
   "asd",
   "avsd"
  ]
 },
 {
  "id": "uk-060",
  "title": "Cardiac catheterisation",
  "publisher": "Alder Hey Children's NHS",
  "url": "https://www.alderhey.nhs.uk/conditions/patient-information-leaflets/cardiac-catheterisation/",
  "accessed": "2026-12-29",
  "topics": [
   "asd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-061",
  "title": "Going home after your child's cardiac catheterisation (PDF)",
  "publisher": "Evelina London Children's Hospital",
  "url": "https://www.evelinalondon.nhs.uk/resources/patient-information/Cardiac-catheterisation-going-home-after-this-procedure.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "asd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "hlhs",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-062",
  "title": "Atrial septal defect (ASD)",
  "publisher": "British Heart Foundation",
  "url": "https://www.bhf.org.uk/informationsupport/conditions/atrial-septal-defect",
  "accessed": "2026-12-29",
  "topics": [
   "asd"
  ]
 },
 {
  "id": "uk-063",
  "title": "Atrial Septal Defect (ASD)",
  "publisher": "Children's Heart Federation",
  "url": "https://chfed.org.uk/how-we-help/information-service/heart-conditions/atrial-septal-defect-asd/",
  "accessed": "2026-12-29",
  "topics": [
   "asd"
  ]
 },
 {
  "id": "uk-064",
  "title": "Predictors of spontaneous closure of isolated secundum ASD",
  "publisher": "Hanslik et al., Pediatrics (2006)",
  "url": "https://pubmed.ncbi.nlm.nih.gov/17015547/",
  "accessed": "2026-12-29",
  "topics": [
   "asd"
  ]
 },
 {
  "id": "uk-065",
  "title": "Specialist neonatal respiratory care for babies born preterm (NG124)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/ng124/chapter/recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "pda"
  ]
 },
 {
  "id": "uk-066",
  "title": "Endovascular closure of patent ductus arteriosus (HTG59)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/htg59/chapter/2-Information-about-the-procedure",
  "accessed": "2026-12-29",
  "topics": [
   "pda"
  ]
 },
 {
  "id": "uk-067",
  "title": "20-week screening scan",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/pregnancy/your-pregnancy-care/20-week-scan/",
  "accessed": "2026-12-29",
  "topics": [
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-068",
  "title": "Patent ductus arteriosus (PDA)",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/patent-ductus-arteriosus-pda/",
  "accessed": "2026-12-29",
  "topics": [
   "pda"
  ]
 },
 {
  "id": "uk-069",
  "title": "Patent Ductus Arteriosus (PDA) in newborn infants",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/patent-ductus-arteriosus-pda-in-newborn-infants/",
  "accessed": "2026-12-29",
  "topics": [
   "pda"
  ]
 },
 {
  "id": "uk-070",
  "title": "Cardiac surgery information leaflet",
  "publisher": "Alder Hey Children's NHS FT",
  "url": "https://www.alderhey.nhs.uk/conditions/patient-information-leaflets/cardiac-surgery-information-leaflet-2/",
  "accessed": "2026-12-29",
  "topics": [
   "pda",
   "avsd",
   "pulmonary-stenosis",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-071",
  "title": "Patent Ductus Arteriosus (PDA) neonatal guide",
  "publisher": "University Hospitals Sussex NHS FT",
  "url": "https://www.uhsussex.nhs.uk/resources/patent-ductus-arteriosus-pda-neonatal/",
  "accessed": "2026-12-29",
  "topics": [
   "pda"
  ]
 },
 {
  "id": "uk-072",
  "title": "PDA in preterm infants (TVW ODN guideline)",
  "publisher": "NHS Neonatal Network South East",
  "url": "https://neonatalnetworkssoutheast.nhs.uk/professionals/guidelines/tvw-guidelines/pda-in-preterm-infants/",
  "accessed": "2026-12-29",
  "topics": [
   "pda"
  ]
 },
 {
  "id": "uk-073",
  "title": "Patent ductus arteriosus (PDA) and parent support",
  "publisher": "Bliss",
  "url": "https://www.bliss.org.uk/parents/about-your-baby/medical-conditions/patent-ductus-arteriosus-pda",
  "accessed": "2026-12-29",
  "topics": [
   "pda"
  ]
 },
 {
  "id": "bhf-pda",
  "title": "Patent ductus arteriosus (PDA)",
  "publisher": "British Heart Foundation",
  "url": "https://www.bhf.org.uk/informationsupport/conditions/patent-ductus-arteriosus-pda",
  "accessed": "2026-12-29",
  "topics": [
   "pda"
  ]
 },
 {
  "id": "uk-074",
  "title": "Persistent Ductus Arteriosus (PDA)",
  "publisher": "Children's Heart Federation",
  "url": "https://chfed.org.uk/how-we-help/information-service/heart-conditions/persistent-ductus-arteriosus-pda/",
  "accessed": "2026-12-29",
  "topics": [
   "pda"
  ]
 },
 {
  "id": "uk-075",
  "title": "Term and preterm PDA prevalence",
  "publisher": "Dice & Bhatia, JPPT (2007)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3462096/",
  "accessed": "2026-12-29",
  "topics": [
   "pda"
  ]
 },
 {
  "id": "uk-076",
  "title": "Spontaneous PDA closure in premature babies",
  "publisher": "Nielsen et al., Acta Paediatrica (2022)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9827876/",
  "accessed": "2026-12-29",
  "topics": [
   "pda"
  ]
 },
 {
  "id": "uk-077",
  "title": "Down's syndrome and medical support",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/conditions/downs-syndrome/medical-support/",
  "accessed": "2026-12-29",
  "topics": [
   "avsd"
  ]
 },
 {
  "id": "uk-078",
  "title": "NHS Fetal Anomaly Screening Standards (from April 2026)",
  "publisher": "GOV.UK",
  "url": "https://www.gov.uk/government/publications/fetal-anomaly-screening-programme-standards/fetal-anomaly-screening-standards-valid-for-data-collected-from-1-april-2026",
  "accessed": "2026-12-29",
  "topics": [
   "avsd",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "tapvc"
  ]
 },
 {
  "id": "uk-079",
  "title": "Atrioventricular septal defect (AVSD)",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/atrioventricular-septal-defect-avsd/",
  "accessed": "2026-12-29",
  "topics": [
   "avsd"
  ]
 },
 {
  "id": "gosh-sv",
  "title": "Single Ventricle Service",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/wards-and-departments/departments/clinical-specialties/single-ventricle-service/conditions-treated-by-the-single-ventricle-service/",
  "accessed": "2026-12-29",
  "topics": [
   "avsd",
   "single-ventricle",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-080",
  "title": "Complete AVSD in children",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/complete-atrioventricular-septal-defect-in-children/",
  "accessed": "2026-12-29",
  "topics": [
   "avsd"
  ]
 },
 {
  "id": "uk-081",
  "title": "Spironolactone for heart failure",
  "publisher": "Medicines for Children",
  "url": "https://www.medicinesforchildren.org.uk/medicines/spironolactone-for-heart-failure/",
  "accessed": "2026-12-29",
  "topics": [
   "avsd",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-082",
  "title": "Captopril to improve heart function (PDF)",
  "publisher": "Medicines for Children",
  "url": "https://www.medicinesforchildren.org.uk/wp-content/uploads/sites/8/2021/07/MfC-Captopril-to-improve-heart-function.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "avsd",
   "coarctation",
   "hlhs",
   "single-ventricle"
  ]
 },
 {
  "id": "uk-083",
  "title": "The heart and circulation",
  "publisher": "Down's Syndrome Association UK",
  "url": "https://www.downs-syndrome.org.uk/about-downs-syndrome/health-and-wellbeing/the-heart-and-circulation/",
  "accessed": "2026-12-29",
  "topics": [
   "avsd"
  ]
 },
 {
  "id": "uk-084",
  "title": "Helpline",
  "publisher": "Down's Syndrome Association UK",
  "url": "https://www.downs-syndrome.org.uk/Helpline/",
  "accessed": "2026-12-29",
  "topics": [
   "avsd"
  ]
 },
 {
  "id": "uk-085",
  "title": "Cardiac guidance",
  "publisher": "Down Syndrome Medical Interest Group (DSMIG UK)",
  "url": "https://www.dsmig.org.uk/information-resources/by-topic/cardiac/",
  "accessed": "2026-12-29",
  "topics": [
   "avsd"
  ]
 },
 {
  "id": "bhf-avsd",
  "title": "Atrioventricular septal defect (AVSD)",
  "publisher": "British Heart Foundation",
  "url": "https://www.bhf.org.uk/informationsupport/conditions/atrioventricular-septal-defect-avsd",
  "accessed": "2026-12-29",
  "topics": [
   "avsd"
  ]
 },
 {
  "id": "uk-086",
  "title": "Atrioventricular Septal Defect (AVSD)",
  "publisher": "Children's Heart Federation",
  "url": "https://chfed.org.uk/how-we-help/information-service/heart-conditions/atrioventricular-septal-defect-avsd/",
  "accessed": "2026-12-29",
  "topics": [
   "avsd"
  ]
 },
 {
  "id": "uk-087",
  "title": "Contact and Helpline",
  "publisher": "Antenatal Results and Choices (ARC)",
  "url": "https://www.arc-uk.org/contact-us/",
  "accessed": "2026-12-29",
  "topics": [
   "avsd",
   "aortic-stenosis",
   "coarctation",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-088",
  "title": "Are you pregnant?",
  "publisher": "Tiny Tickers",
  "url": "https://www.tinytickers.org/support-info/are-you-pregnant/",
  "accessed": "2026-12-29",
  "topics": [
   "avsd",
   "aortic-stenosis",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-089",
  "title": "Noonan syndrome",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/conditions/noonan-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis"
  ]
 },
 {
  "id": "uk-090",
  "title": "FASP 20-week screening scan handbook",
  "publisher": "GOV.UK / NHS England",
  "url": "https://www.gov.uk/government/publications/fetal-anomaly-screening-programme-handbook/20-week-screening-scan",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis",
   "aortic-stenosis",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-091",
  "title": "Referral guidelines for accessing congenital services",
  "publisher": "BCCA / NHS England Lifelong CHD Network",
  "url": "https://www.lifelong.nhs.uk/wp-content/uploads/2026/02/BCCA_Referral_Guidelines_For_Accessing_Congenital_Services_FINAL.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis",
   "coarctation",
   "tapvc"
  ]
 },
 {
  "id": "uk-092",
  "title": "Balloon dilatation of pulmonary valve stenosis (HTG40)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/htg40/chapter/1-Recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis"
  ]
 },
 {
  "id": "uk-093",
  "title": "Percutaneous pulmonary valve implantation (HTG297): Recommendations",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/htg297/chapter/1-Recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis",
   "aortic-stenosis",
   "tetralogy-of-fallot",
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-094",
  "title": "Percutaneous pulmonary valve implantation (HTG297): Information about the procedure",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/htg297/chapter/2-Information-about-the-procedure",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis"
  ]
 },
 {
  "id": "uk-095",
  "title": "Glossary of cardiac terms",
  "publisher": "SDCEP (2nd ed., March 2026)",
  "url": "https://www.antibioticprophylaxis.sdcep.org.uk/supporting-tools/glossary-of-cardiac-terms/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis",
   "coarctation",
   "transposition",
   "tapvc",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-096",
  "title": "Pulmonary stenosis",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/pulmonary-stenosis/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis"
  ]
 },
 {
  "id": "uk-097",
  "title": "Pulmonary stenosis in children",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/pulmonary-stenosis-in-children/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis"
  ]
 },
 {
  "id": "uk-098",
  "title": "Treatment for pulmonary stenosis",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/treatment-for-pulmonary-stenosis/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis"
  ]
 },
 {
  "id": "uk-099",
  "title": "Pulmonary stenosis (monitoring and pregnancy)",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/pulmonary-stenosis/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis"
  ]
 },
 {
  "id": "uk-100",
  "title": "Transcatheter pulmonary valve replacement",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/transcatheter-pulmonary-valve-replacement/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis",
   "aortic-stenosis",
   "tetralogy-of-fallot",
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-101",
  "title": "Duct dependent congenital heart disease",
  "publisher": "NHS CATS (GOSH / Thames)",
  "url": "https://cats.nhs.uk/wp-content/uploads/cats_chd_2026.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-102",
  "title": "Duct dependent congenital heart disease",
  "publisher": "NHS SONeT (Southampton / Oxford)",
  "url": "https://www.sort.nhs.uk/Media/SONeT/Guidelines/Cardiac/Duct%20dependent%20congenital%20heart%20disease.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-103",
  "title": "Infant or child with congenital heart disease",
  "publisher": "NHS England Genomics Education",
  "url": "https://www.genomicseducation.hee.nhs.uk/genotes/in-the-clinic/presentation-infant-or-child-with-congenital-heart-disease/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis",
   "hlhs",
   "truncus-arteriosus"
  ]
 },
 {
  "id": "chf-ps",
  "title": "Pulmonary stenosis",
  "publisher": "Children's Heart Federation",
  "url": "https://chfed.org.uk/how-we-help/information-service/heart-conditions/pulmonary-stenosis/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis"
  ]
 },
 {
  "id": "uk-104",
  "title": "UK support",
  "publisher": "Noonan Syndrome Association",
  "url": "https://www.noonansyndrome.org.uk/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis"
  ]
 },
 {
  "id": "uk-105",
  "title": "Cardiology FAQs",
  "publisher": "Noonan Syndrome Association",
  "url": "https://www.noonansyndrome.org.uk/faqs/cardiology/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis"
  ]
 },
 {
  "id": "uk-106",
  "title": "Williams Syndrome Foundation (UK)",
  "publisher": "Williams Syndrome Foundation (UK)",
  "url": "https://williams-syndrome.org.uk/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis",
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-107",
  "title": "Alagille syndrome",
  "publisher": "Liver UK",
  "url": "https://liveruk.org/about-liver-disease/conditions/alagille-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis"
  ]
 },
 {
  "id": "uk-108",
  "title": "Natural history of mild pulmonary stenosis in childhood",
  "publisher": "Ardura et al., Clinical Cardiology (2004; online 2006)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6653880/",
  "accessed": "2026-12-29",
  "topics": [
   "pulmonary-stenosis"
  ]
 },
 {
  "id": "uk-109",
  "title": "Warfarin",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/medicines/warfarin/",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis",
   "hlhs",
   "single-ventricle",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-110",
  "title": "Balloon valvuloplasty for aortic valve stenosis (HTG49)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/htg49/chapter/1-Recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-111",
  "title": "Antibiotic prophylaxis against infective endocarditis: moderate risk patients",
  "publisher": "SDCEP (2nd ed., March 2026)",
  "url": "https://www.antibioticprophylaxis.sdcep.org.uk/implementation-advice/patients-at-risk-of-infective-endocarditis/moderate-risk-patients/",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis",
   "tapvc"
  ]
 },
 {
  "id": "uk-112",
  "title": "Aortic Stenosis in children",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/aortic-stenosis-in-children/",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-113",
  "title": "Aortic Stenosis Exercise Information",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://flipbooks.leedsth.nhs.uk/LN004886.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-114",
  "title": "Bicuspid Aortic Valve",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://flipbooks.leedsth.nhs.uk/LN005254.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-115",
  "title": "Subaortic Stenosis",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/subaortic-stenosis/",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-116",
  "title": "Aortic Valve Choices",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/aortic-valve-choices/",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-117",
  "title": "Aortic Valve Disease",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/aortic-valve-disease/",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-118",
  "title": "INR Testing and Warfarin",
  "publisher": "Leeds Children's Hospital",
  "url": "https://flipbooks.leedsth.nhs.uk/LN004869.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis",
   "hlhs",
   "single-ventricle",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-119",
  "title": "INR and Warfarin (children and teenagers)",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/services/congenital-heart-unit/leeds-congenital-hearts-children-and-teenagers/inr-and-warfarin/",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis",
   "hlhs",
   "single-ventricle"
  ]
 },
 {
  "id": "uk-120",
  "title": "Ross Procedure for Aortic Valve Replacement",
  "publisher": "Liverpool Heart and Chest Hospital NHS FT",
  "url": "https://www.lhch.nhs.uk/resources/download/lhch-64a69e404fb517.66013929",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-121",
  "title": "Fetal cardiology",
  "publisher": "Evelina London Children's Hospital",
  "url": "https://www.evelinalondon.nhs.uk/our-services/hospital/fetal-cardiology/overview.aspx",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis",
   "tetralogy-of-fallot",
   "transposition",
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-122",
  "title": "Bicuspid Aortic Valve and Aortopathy Guideline",
  "publisher": "South Wales and South West CHD Network",
  "url": "https://www.swswchd.co.uk/image/page/SWSW%20CHD%20New%20Guideline%20BAV%20and%20aortopathy%20Nov%202022.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-123",
  "title": "Williams syndrome",
  "publisher": "NHS England GeNotes",
  "url": "https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/williams-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-124",
  "title": "Child with supravalvular aortic stenosis",
  "publisher": "NHS England GeNotes",
  "url": "https://www.genomicseducation.hee.nhs.uk/genotes/in-the-clinic/presentation-child-with-supravalvular-aortic-stenosis/",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-125",
  "title": "Aortic valve stenosis",
  "publisher": "British Heart Foundation",
  "url": "https://www.bhf.org.uk/informationsupport/conditions/aortic-valve-stenosis",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-126",
  "title": "Heart valve replacement surgery",
  "publisher": "British Heart Foundation",
  "url": "https://www.bhf.org.uk/informationsupport/treatments/heart-valve-replacement-surgery",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-127",
  "title": "Aortic Stenosis",
  "publisher": "Children's Heart Federation",
  "url": "https://chfed.org.uk/how-we-help/information-service/heart-conditions/aortic-stenosis/",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-128",
  "title": "New diagnosis",
  "publisher": "Williams Syndrome Foundation UK",
  "url": "https://williams-syndrome.org.uk/new-diagnosis/",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-129",
  "title": "Screening first-degree relatives of patients with bicuspid aortic valve",
  "publisher": "Bray et al., European Heart Journal (2023)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10702468/",
  "accessed": "2026-12-29",
  "topics": [
   "aortic-stenosis"
  ]
 },
 {
  "id": "uk-130",
  "title": "Turner syndrome",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/conditions/turner-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-131",
  "title": "Routine pulse oximetry testing for newborn babies (2024 Framework)",
  "publisher": "BAPM",
  "url": "https://www.bapm.org/resources/routine-pulse-oximetry-testing-for-newborn-babies",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-132",
  "title": "Balloon angioplasty with or without stenting for coarctation or recoarctation of the aorta (HTG45)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/htg45/chapter/1-Recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-133",
  "title": "Patients at risk of infective endocarditis",
  "publisher": "SDCEP (2nd ed., March 2026)",
  "url": "https://www.antibioticprophylaxis.sdcep.org.uk/implementation-advice/patients-at-risk-of-infective-endocarditis/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-134",
  "title": "Coarctation of the aorta",
  "publisher": "NHS England GeNotes",
  "url": "https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/coarctation-of-the-aorta/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-135",
  "title": "Turner syndrome",
  "publisher": "NHS England GeNotes",
  "url": "https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/turner-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-136",
  "title": "Coarctation of the aorta in children",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/coarctation-of-the-aorta-in-children/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-137",
  "title": "Coarctation of the aorta",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/coarctation-of-the-aorta/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-138",
  "title": "Keyhole stent placement for coarctation of the aorta",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/transcatheter-keyhole-stent-placement-for-coarctation-of-the-aorta/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-139",
  "title": "Turner's syndrome",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/turners-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-140",
  "title": "Interrupted aortic arch",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/interrupted-aortic-arch/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-141",
  "title": "Neonatal collapse guidance",
  "publisher": "Evelina London / South Thames Retrieval Service",
  "url": "https://www.evelinalondon.nhs.uk/resources/our-services/hospital/south-thames-retrieval-service/neonatal-collapse.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation",
   "tapvc"
  ]
 },
 {
  "id": "uk-142",
  "title": "Neonatal collapse guideline",
  "publisher": "Birmingham Women's & Children's KIDS NTS",
  "url": "https://kids.bwc.nhs.uk/wp-content/uploads/2025/01/Neonatal-collapse.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation",
   "tapvc"
  ]
 },
 {
  "id": "uk-143",
  "title": "Duct-dependent congenital heart disease guideline",
  "publisher": "East Midlands Congenital Heart Network",
  "url": "https://www.emchnetwork.nhs.uk/en/guidelines/download/48",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-144",
  "title": "Dinoprostone for duct-dependent cardiac disease",
  "publisher": "Sheffield Children's NHS / Yorkshire & Humber ODN",
  "url": "https://www.sheffieldchildrens.nhs.uk/download/1716/drugs-and-prescribing/66093/dinoprostone-for-duct-dependent-cardiac-disease.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-145",
  "title": "Coarctation of the aorta clinical guideline",
  "publisher": "South West & South Wales CHD Network",
  "url": "https://www.swswchd.co.uk/image/page/SWSW%20CHD%20Network%20_New%20Coarctation%20Guideline%20Nov%202022.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-146",
  "title": "Hypertension in children and young people",
  "publisher": "NHS Greater Glasgow & Clyde",
  "url": "https://www.clinicalguidelines.scot.nhs.uk/ggc-paediatric-guidelines/ggc-paediatric-guidelines/kidney-diseases/hypertension-in-children-and-young-people-renal-unit-498/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-147",
  "title": "Propranolol for high blood pressure (PDF)",
  "publisher": "Medicines for Children",
  "url": "https://www.medicinesforchildren.org.uk/wp-content/uploads/sites/8/2025/12/Propranolol-for-high-blood-pressure.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-148",
  "title": "Atenolol for high blood pressure",
  "publisher": "Medicines for Children",
  "url": "https://www.medicinesforchildren.org.uk/medicines/atenolol-for-high-blood-pressure/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-149",
  "title": "Enalapril for high blood pressure",
  "publisher": "Medicines for Children",
  "url": "https://www.medicinesforchildren.org.uk/medicines/enalapril-for-high-blood-pressure/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation",
   "hlhs"
  ]
 },
 {
  "id": "uk-150",
  "title": "Amlodipine for high blood pressure",
  "publisher": "Medicines for Children",
  "url": "https://www.medicinesforchildren.org.uk/medicines/amlodipine-for-high-blood-pressure/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-151",
  "title": "Coarctation of the aorta",
  "publisher": "Tiny Tickers",
  "url": "https://www.tinytickers.org/support-info/what-is-chd/coarctation-of-the-aorta/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-152",
  "title": "Turner Syndrome Support Society (UK)",
  "publisher": "Turner Syndrome Support Society (UK)",
  "url": "https://tss.org.uk/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-153",
  "title": "Newborn pulse oximetry sensitivity",
  "publisher": "Ewer, International Journal of Neonatal Screening (2026)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13398345/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation",
   "transposition",
   "tapvc"
  ]
 },
 {
  "id": "uk-154",
  "title": "Prenatal echocardiographic detection of coarctation",
  "publisher": "Guo et al., Frontiers in Cardiovascular Medicine (2023)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10667901/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-155",
  "title": "Fetal aortic coarctation diagnosis",
  "publisher": "Tuo et al., Frontiers in Pediatrics (2022)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9589048/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-156",
  "title": "Hypertension after coarctation repair",
  "publisher": "Panzer et al., Translational Pediatrics (2022)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8905104/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-157",
  "title": "Turner syndrome in girls presenting with coarctation",
  "publisher": "Wong et al., The Journal of Pediatrics (2014)",
  "url": "https://pubmed.ncbi.nlm.nih.gov/24172638/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-158",
  "title": "Coarctation stenting in children and adolescents",
  "publisher": "Castaldi et al., IJC Congenital Heart Disease (2022)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11658208/",
  "accessed": "2026-12-29",
  "topics": [
   "coarctation"
  ]
 },
 {
  "id": "uk-159",
  "title": "DiGeorge syndrome (22q11 deletion)",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/conditions/digeorge-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot"
  ]
 },
 {
  "id": "leeds-tof",
  "title": "Tetralogy of Fallot in children",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/tetralogy-of-fallot-in-children/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot"
  ]
 },
 {
  "id": "uk-160",
  "title": "Hypercyanotic spell / Blue episodes",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/hypercyanotic-spell-blue-episodes-2/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot"
  ]
 },
 {
  "id": "uk-161",
  "title": "Tetralogy of Fallot (overview and long-term care)",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/tetralogy-of-fallot/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot"
  ]
 },
 {
  "id": "uk-162",
  "title": "22q11 deletion (DiGeorge Syndrome)",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/22q11-deletion-digeorge-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot",
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-163",
  "title": "Cyanotic spells (blue spells) in Tetralogy of Fallot",
  "publisher": "Alder Hey Children's NHS FT",
  "url": "https://www.alderhey.nhs.uk/conditions/patient-information-leaflets/cyanotic-spells-blue-spells-in-tetralogy-of-fallot-piag-214/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot"
  ]
 },
 {
  "id": "uk-164",
  "title": "Cyanotic Spells",
  "publisher": "Oxford University Hospitals NHS FT",
  "url": "https://www.ouh.nhs.uk/media/n5ebko5g/96016spells.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot"
  ]
 },
 {
  "id": "uk-165",
  "title": "Propranolol for tetralogy of Fallot (PDF)",
  "publisher": "Medicines for Children",
  "url": "https://www.medicinesforchildren.org.uk/wp-content/uploads/sites/8/2025/11/Propranolol-for-tetrology-of-Fallot.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot"
  ]
 },
 {
  "id": "uk-166",
  "title": "Propranolol for heart conditions",
  "publisher": "Great Ormond Street Hospital",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/medicines-information/medicines-directory/propranolol/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot"
  ]
 },
 {
  "id": "uk-167",
  "title": "Cardiac Infant Home Monitoring Programme",
  "publisher": "Great Ormond Street Hospital",
  "url": "https://www.gosh.nhs.uk/wards-and-departments/departments/clinical-specialties/cardiac-infant-home-monitoring-programme/about-the-cardiac-infant-home-monitoring-programme/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot"
  ]
 },
 {
  "id": "uk-168",
  "title": "Tetralogy of Fallot",
  "publisher": "NHS England GeNotes",
  "url": "https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/tetralogy-of-fallot/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot"
  ]
 },
 {
  "id": "uk-169",
  "title": "22q11.2 deletion syndrome",
  "publisher": "NHS England GeNotes",
  "url": "https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/22q11-2-deletion-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot",
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-170",
  "title": "Cardiac genetics and irradiated blood pathway",
  "publisher": "NHS Greater Glasgow & Clyde",
  "url": "https://www.clinicalguidelines.scot.nhs.uk/ggc-paediatric-guidelines/ggc-paediatric-guidelines/cardiac/cardiac-genetics-pathway-for-infants-with-congenital-heart-disease-and-the-appropriate-utilisation-of-irradiated-blood/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot",
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-171",
  "title": "UK 22q11.2 deletion syndrome support",
  "publisher": "Max Appeal",
  "url": "https://www.maxappeal.org.uk/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot",
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-172",
  "title": "Contact and helpline",
  "publisher": "Max Appeal",
  "url": "https://www.maxappeal.org.uk/contact-us",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot",
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-173",
  "title": "22q11.2 deletion syndrome in conotruncal heart defects",
  "publisher": "Putotto et al., Children (2022)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9222179/",
  "accessed": "2026-12-29",
  "topics": [
   "tetralogy-of-fallot",
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-174",
  "title": "Endovascular atrial septostomy (HTG53 — Recommendations)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/htg53/chapter/1-Recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "transposition"
  ]
 },
 {
  "id": "uk-175",
  "title": "Endovascular atrial septostomy (HTG53 — Information about the procedure)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/htg53/chapter/2-Information-about-the-procedure",
  "accessed": "2026-12-29",
  "topics": [
   "transposition"
  ]
 },
 {
  "id": "uk-176",
  "title": "Transposition of the Great Arteries in children",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/transposition-of-the-great-arteries-in-children/",
  "accessed": "2026-12-29",
  "topics": [
   "transposition"
  ]
 },
 {
  "id": "uk-177",
  "title": "Transposition of the great arteries: Arterial Switch",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/transposition-of-the-great-arteries-arterial-switch/",
  "accessed": "2026-12-29",
  "topics": [
   "transposition"
  ]
 },
 {
  "id": "uk-178",
  "title": "Congenitally Corrected Transposition of the Great Arteries (ccTGA)",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/congenitally-corrected-transposition-of-the-great-arteries-cctga/",
  "accessed": "2026-12-29",
  "topics": [
   "transposition"
  ]
 },
 {
  "id": "uk-179",
  "title": "The Atrial Switch (Mustard or Senning) procedure",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/the-atrial-switch-mustard-or-senning-procedure-for-transposition-of-the-great-arteries/",
  "accessed": "2026-12-29",
  "topics": [
   "transposition"
  ]
 },
 {
  "id": "uk-180",
  "title": "Balloon Atrial Septostomy for Transposition of the Great Arteries",
  "publisher": "Alder Hey Children's NHS FT",
  "url": "https://www.alderhey.nhs.uk/conditions/patient-information-leaflets/balloon-atrial-septostomy-for-transposition-of-the-great-arteries-tga/",
  "accessed": "2026-12-29",
  "topics": [
   "transposition"
  ]
 },
 {
  "id": "uk-181",
  "title": "Transposition of the great arteries",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/transposition-great-arteries/",
  "accessed": "2026-12-29",
  "topics": [
   "transposition"
  ]
 },
 {
  "id": "uk-182",
  "title": "Guideline for babies with antenatally diagnosed TGA-IVS",
  "publisher": "Birmingham Women's and Children's / KIDS NTS",
  "url": "https://kids.bwc.nhs.uk/wp-content/uploads/2026/01/TGA-IVS-Full-Guideline.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "transposition"
  ]
 },
 {
  "id": "uk-183",
  "title": "Transposition of the great arteries",
  "publisher": "NHS England GeNotes",
  "url": "https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/transposition-of-the-great-arteries/",
  "accessed": "2026-12-29",
  "topics": [
   "transposition"
  ]
 },
 {
  "id": "uk-184",
  "title": "Transposition of the great arteries (TGA)",
  "publisher": "British Heart Foundation",
  "url": "https://www.bhf.org.uk/informationsupport/conditions/transposition-of-the-great-arteries",
  "accessed": "2026-12-29",
  "topics": [
   "transposition"
  ]
 },
 {
  "id": "uk-185",
  "title": "Pregnancy outcomes after arterial switch operation (ESC ROPAC)",
  "publisher": "Tutarel et al., Journal of the American Heart Association (2021; Epub 2020)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7955508/",
  "accessed": "2026-12-29",
  "topics": [
   "transposition"
  ]
 },
 {
  "id": "uk-186",
  "title": "Hypoplastic left heart syndrome",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/hypoplastic-left-heart-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs"
  ]
 },
 {
  "id": "gosh-sv-home",
  "title": "Single Ventricle Service Home Monitoring Programme",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/procedures-and-treatments/home-monitoring-programme-single-ventricle-service/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs"
  ]
 },
 {
  "id": "uk-187",
  "title": "About the Single Ventricle Service",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/wards-and-departments/departments/clinical-specialties/single-ventricle-service/about-the-single-ventricle-service/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle"
  ]
 },
 {
  "id": "uk-188",
  "title": "Aspirin",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/medicines-information/medicines-directory/aspirin/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs"
  ]
 },
 {
  "id": "uk-189",
  "title": "HLHS Home Monitoring Programme",
  "publisher": "NHS Greater Glasgow and Clyde",
  "url": "https://www.clinicalguidelines.scot.nhs.uk/ggc-paediatric-guidelines/ggc-paediatric-guidelines/cardiac/home-monitoring-programme-for-children-with-hypoplastic-left-heart-syndrome-following-stage-1-norwood-or-hybrid-procedure/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs"
  ]
 },
 {
  "id": "uk-190",
  "title": "Fontan Circulation",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/fontan-circulation/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle"
  ]
 },
 {
  "id": "uk-191",
  "title": "Cardiac treatments",
  "publisher": "Birmingham Women's and Children's NHS FT",
  "url": "https://bwc.nhs.uk/cardiac-treatments/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs"
  ]
 },
 {
  "id": "uk-192",
  "title": "Hypoplastic left heart syndrome",
  "publisher": "NHS England GeNotes",
  "url": "https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/hypoplastic-left-heart-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs"
  ]
 },
 {
  "id": "uk-193",
  "title": "Aspirin for preventing blood clots (PDF)",
  "publisher": "Medicines for Children",
  "url": "https://www.medicinesforchildren.org.uk/wp-content/uploads/sites/8/2021/07/Aspirin-for-preventin-of-blood-clots.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-194",
  "title": "Influenza: the Green Book, Chapter 19",
  "publisher": "UKHSA / GOV.UK",
  "url": "https://www.gov.uk/government/publications/influenza-the-green-book-chapter",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-195",
  "title": "Hybrid procedure for interim management of HLHS in neonates (HTG158)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/htg158/chapter/1-Recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs"
  ]
 },
 {
  "id": "uk-196",
  "title": "End of life care for infants, children and young people (NG61)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/ng61/chapter/recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle"
  ]
 },
 {
  "id": "uk-197",
  "title": "Perinatal palliative care framework (July 2024)",
  "publisher": "BAPM / APPM",
  "url": "https://www.bapm.org/resources/palliative-care-in-perinatal-medicine-framework",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle"
  ]
 },
 {
  "id": "uk-198",
  "title": "Children's flu vaccine",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/vaccinations/child-flu-vaccine/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-199",
  "title": "ESC 2025 Guidelines for cardiovascular disease in pregnancy (NHS North West CHD Network)",
  "publisher": "ESC 2025 Guidelines for cardiovascular disease in pregnancy (NHS North West CHD Network)",
  "url": "https://www.northwestchdnetwork.nhs.uk/wp-content/uploads/2025/12/ESC-Guidelines-for-the-management-of-CVD-in-Pregnancy-2025.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-200",
  "title": "Home",
  "publisher": "Little Hearts Matter",
  "url": "https://www.lhm.org.uk/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-201",
  "title": "Contact and Support Line",
  "publisher": "Little Hearts Matter",
  "url": "https://www.lhm.org.uk/contact/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-202",
  "title": "Antenatal Support",
  "publisher": "Little Hearts Matter",
  "url": "https://www.lhm.org.uk/antenatal-support/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle"
  ]
 },
 {
  "id": "uk-203",
  "title": "Hypoplastic Left Heart Syndrome",
  "publisher": "Little Hearts Matter",
  "url": "https://www.lhm.org.uk/hypoplastic-left-heart-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs"
  ]
 },
 {
  "id": "uk-204",
  "title": "Fontan Associated Liver Disease (FALD)",
  "publisher": "Little Hearts Matter",
  "url": "https://www.lhm.org.uk/fald/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle"
  ]
 },
 {
  "id": "uk-205",
  "title": "Protein-Losing Enteropathy (PLE)",
  "publisher": "Little Hearts Matter",
  "url": "https://www.lhm.org.uk/ple/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs"
  ]
 },
 {
  "id": "lhm-fontan",
  "title": "The Fontan procedure booklet (PDF)",
  "publisher": "Little Hearts Matter",
  "url": "https://www.lhm.org.uk/wp-content/uploads/2022/02/Fontan-booklet19.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle"
  ]
 },
 {
  "id": "uk-206",
  "title": "About Us",
  "publisher": "Antenatal Results and Choices (ARC)",
  "url": "https://www.arc-uk.org/about-us/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle",
   "tapvc",
   "truncus-arteriosus",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-207",
  "title": "Free Helpline for Families",
  "publisher": "Together for Short Lives",
  "url": "https://www.togetherforshortlives.org.uk/get-support/together-for-short-lives-helpline-and-support/helpline/",
  "accessed": "2026-12-29",
  "topics": [
   "hlhs",
   "single-ventricle"
  ]
 },
 {
  "id": "uk-208",
  "title": "Functionally univentricular heart",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/functionally-univentricular-heart/",
  "accessed": "2026-12-29",
  "topics": [
   "single-ventricle"
  ]
 },
 {
  "id": "uk-209",
  "title": "Prenatal ultrasound scans showing isomerism",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/prenatal-ultrasound-scans-showing-isomerism/",
  "accessed": "2026-12-29",
  "topics": [
   "single-ventricle"
  ]
 },
 {
  "id": "uk-210",
  "title": "Paediatric Cardiology Home Monitoring Programme (PDF)",
  "publisher": "University Hospital Southampton NHS FT",
  "url": "https://www.uhs.nhs.uk/Media/UHS-website-2019/Patientinformation/Childhealth/Paediatric-cardiology-home-monitoring-programme-4202-PIL.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "single-ventricle"
  ]
 },
 {
  "id": "uk-211",
  "title": "After leaving the home monitoring programme (PDF)",
  "publisher": "University Hospital Southampton NHS FT",
  "url": "https://www.uhs.nhs.uk/Media/UHS-website-2019/Patientinformation/Childhealth/What-to-expect-after-your-child-leaves-the-home-monitoring-or-fragile-baby-programme-4204-PIL.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "single-ventricle"
  ]
 },
 {
  "id": "uk-212",
  "title": "Home Monitoring Programme for shunt or ductal stent-dependent CHD",
  "publisher": "NHS Greater Glasgow and Clyde",
  "url": "https://www.clinicalguidelines.scot.nhs.uk/ggc-paediatric-guidelines/ggc-paediatric-guidelines/cardiac/home-monitoring-programme-for-children-with-shunt-or-ductal-stent-dependent-congenital-heart-disease/",
  "accessed": "2026-12-29",
  "topics": [
   "single-ventricle"
  ]
 },
 {
  "id": "uk-213",
  "title": "Potentially unbalanced circulation in neonatal CHD",
  "publisher": "NHS Greater Glasgow and Clyde",
  "url": "https://www.clinicalguidelines.scot.nhs.uk/ggc-paediatric-guidelines/ggc-paediatric-guidelines/neonatology/potentially-unbalanced-circulation-in-neonatal-congenital-heart-disease-managment-of-1281/",
  "accessed": "2026-12-29",
  "topics": [
   "single-ventricle",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-214",
  "title": "Anaesthesia for Non-Cardiac Surgery in ACHD (PDF)",
  "publisher": "NHS North West CHD Network",
  "url": "https://www.northwestchdnetwork.nhs.uk/wp-content/uploads/2026/06/ACHD_noncardiacsurgery.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "single-ventricle"
  ]
 },
 {
  "id": "uk-215",
  "title": "Spleen problems and spleen removal",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/tests-and-treatments/spleen-problems-and-spleen-removal/",
  "accessed": "2026-12-29",
  "topics": [
   "single-ventricle"
  ]
 },
 {
  "id": "uk-216",
  "title": "Green Book Chapter 7: Immunisation of individuals with underlying medical conditions",
  "publisher": "UKHSA / GOV.UK",
  "url": "https://www.gov.uk/government/publications/immunisation-of-individuals-with-underlying-medical-conditions-the-green-book-chapter-7",
  "accessed": "2026-12-29",
  "topics": [
   "single-ventricle"
  ]
 },
 {
  "id": "uk-217",
  "title": "Information for patients with an absent or dysfunctional spleen",
  "publisher": "GOV.UK / UKHSA",
  "url": "https://www.gov.uk/government/publications/splenectomy-leaflet-and-card/information-for-patients-with-an-absent-or-dysfunctional-spleen",
  "accessed": "2026-12-29",
  "topics": [
   "single-ventricle"
  ]
 },
 {
  "id": "uk-218",
  "title": "Radiofrequency valvotomy for pulmonary atresia with intact ventricular septum (HTG57)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/htg57/chapter/1-Recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "single-ventricle"
  ]
 },
 {
  "id": "uk-219",
  "title": "Family Perinatal Palliative Care Booklet (PDF)",
  "publisher": "Together for Short Lives",
  "url": "https://www.togetherforshortlives.org.uk/app/uploads/2024/07/Family-perinatal-resource-final-DIGI.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "single-ventricle"
  ]
 },
 {
  "id": "evelina-tapvd",
  "title": "Total Anomalous Pulmonary Venous Drainage (TAPVD, PDF)",
  "publisher": "Evelina London / South Thames Retrieval Service",
  "url": "https://www.evelinalondon.nhs.uk/resources/our-services/hospital/south-thames-retrieval-service/total-anomalous-pulmonary-venous-drainage.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc"
  ]
 },
 {
  "id": "uk-220",
  "title": "3D Fetal Heart MRI and Newborn TAPVD Care",
  "publisher": "Royal Brompton & Evelina London",
  "url": "https://www.rbht.nhs.uk/news/collaboration-between-hospital-teams-saves-newborn",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc"
  ]
 },
 {
  "id": "uk-221",
  "title": "Persistent Pulmonary Hypertension of the Newborn (PDF)",
  "publisher": "Birmingham Women's & Children's KIDS NTS",
  "url": "https://kids.bwc.nhs.uk/wp-content/uploads/2021/02/PPHN.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc"
  ]
 },
 {
  "id": "uk-222",
  "title": "Newborn pulse oximetry screening",
  "publisher": "NHS Greater Glasgow & Clyde",
  "url": "https://www.clinicalguidelines.scot.nhs.uk/ggc-paediatric-guidelines/ggc-paediatric-guidelines/neonatology/newborn-pulse-oximetry-screening/",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc"
  ]
 },
 {
  "id": "uk-223",
  "title": "Transition and transfer to adult cardiac care",
  "publisher": "NHS Greater Glasgow & Clyde",
  "url": "https://www.clinicalguidelines.scot.nhs.uk/ggc-paediatric-guidelines/ggc-paediatric-guidelines/cardiac/young-people-with-congenital-cardiac-conditions-transition-and-medical-transfer-from-paediatric-to-adult-care/",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc"
  ]
 },
 {
  "id": "uk-224",
  "title": "Cyanosis: The Blue Baby",
  "publisher": "Royal College of Emergency Medicine (RCEMLearning)",
  "url": "https://www.rcemlearning.co.uk/modules/congenital-heart-disease/lessons/clinical-assessment-and-risk-stratification-53/topic/cyanosis-the-blue-baby/",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc"
  ]
 },
 {
  "id": "uk-225",
  "title": "Congenital heart conditions",
  "publisher": "British Heart Foundation",
  "url": "https://www.bhf.org.uk/informationsupport/conditions/congenital-heart-disease",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc"
  ]
 },
 {
  "id": "uk-226",
  "title": "Laterality disturbances and heart defects (PDF)",
  "publisher": "Children's Heart Federation",
  "url": "https://chfed.org.uk/wp-content/uploads/2022/07/Laterality-Disturbance-Heart-Defects.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc"
  ]
 },
 {
  "id": "uk-227",
  "title": "Antenatal detection of congenital heart disease in England",
  "publisher": "Huang et al., Heart (2026)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13151507/",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-228",
  "title": "Prenatal diagnosis and family history in TAPVC",
  "publisher": "Seale et al., Ultrasound in Obstetrics & Gynecology (2012)",
  "url": "https://pubmed.ncbi.nlm.nih.gov/22262371/",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc"
  ]
 },
 {
  "id": "uk-229",
  "title": "Neonatal obstructed TAPVC",
  "publisher": "Jones, Starling, Keith, Nicholl & Seale, Archives of Disease in Childhood Education & Practice (2014)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4251205/",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc"
  ]
 },
 {
  "id": "uk-230",
  "title": "Cardiac-related neonatal collapse",
  "publisher": "Kuok, Lambert, Janjanam & Lillie, BMJ Paediatrics Open (2025)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11836824/",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc"
  ]
 },
 {
  "id": "uk-231",
  "title": "Adult survivors after repaired TAPVC",
  "publisher": "Touray et al., CJC Pediatric and Congenital Heart Disease (2022)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10642084/",
  "accessed": "2026-12-29",
  "topics": [
   "tapvc"
  ]
 },
 {
  "id": "gosh-truncus",
  "title": "Truncus arteriosus",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/truncus-arteriosus/",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-232",
  "title": "22q11 Deletion Syndrome MDT Clinic",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/wards-and-departments/departments/clinical-specialties/general-paediatrics/outpatient-clinics-and-referral-information/",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-233",
  "title": "Combined immunodeficiency in children",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/combined-immunodeficiency-cid-children/",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-234",
  "title": "Severe combined immunodeficiency",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/severe-combined-immunodeficiency-scid/",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-235",
  "title": "Interrupted Aortic Arch in children",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/interrupted-aortic-arch-in-children/",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-236",
  "title": "Congenital heart disease in children",
  "publisher": "Royal Brompton & Harefield NHS",
  "url": "https://www.rbht.nhs.uk/our-services/congenital-heart-disease-children",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-237",
  "title": "22q11 Paediatric Service",
  "publisher": "Cardiff and Vale UHB (NHS Wales)",
  "url": "https://cavuhb.nhs.wales/our-services/immunology-home/22q11-paediatric-service/",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-238",
  "title": "Irradiated Blood Components Factsheet (PDF)",
  "publisher": "NHS Blood and Transplant (NHSBT)",
  "url": "https://nhsbtdbe.blob.core.windows.net/umbraco-assets-corp/34251/irradiated-factsheet-1924.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-239",
  "title": "Irradiated blood components guidelines",
  "publisher": "British Society for Haematology (BSH)",
  "url": "https://b-s-h.org.uk/guidelines/guidelines/guidelines-on-the-use-of-irradiated-blood-components",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-240",
  "title": "Green Book Chapter 6: Contraindications and special considerations",
  "publisher": "UKHSA / GOV.UK",
  "url": "https://www.gov.uk/government/publications/contraindications-and-special-considerations-the-green-book-chapter-6",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-241",
  "title": "Green Book Chapter 27b: Rotavirus",
  "publisher": "UKHSA / GOV.UK",
  "url": "https://www.gov.uk/government/publications/rotavirus-the-green-book-chapter-27b",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-242",
  "title": "Green Book Chapter 21: Measles",
  "publisher": "UKHSA / GOV.UK",
  "url": "https://www.gov.uk/government/publications/measles-the-green-book-chapter",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-243",
  "title": "NHS vaccinations and when to have them",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/vaccinations/nhs-vaccinations-and-when-to-have-them/",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-244",
  "title": "MMRV vaccine",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/vaccinations/mmrv-vaccine/",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-245",
  "title": "Rotavirus vaccine",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/vaccinations/rotavirus-vaccine/",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-246",
  "title": "CHD Guidelines and Resources",
  "publisher": "West Midlands Children's Network (NHS)",
  "url": "https://www.teamwmcn.nhs.uk/chd-guidelines-resources/",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-247",
  "title": "Habel et al., European Journal of Pediatrics (2014)",
  "publisher": "UK 22q11DS Consensus Group",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4032642/",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-248",
  "title": "New Diagnosis",
  "publisher": "Max Appeal",
  "url": "https://www.maxappeal.org.uk/new-diagnosis",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "uk-249",
  "title": "Consensus on common arterial trunk",
  "publisher": "Hazekamp, Barron et al. (EACTS/AEPC, 2021)",
  "url": "https://pubmed.ncbi.nlm.nih.gov/34016217/",
  "accessed": "2026-12-29",
  "topics": [
   "truncus-arteriosus"
  ]
 },
 {
  "id": "leeds-ebstein",
  "title": "Ebstein's Anomaly",
  "publisher": "Leeds Teaching Hospitals NHS Trust",
  "url": "https://www.leedsth.nhs.uk/patients/resources/ebsteins-anomaly/",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-250",
  "title": "Electrophysiology (EP) study",
  "publisher": "Great Ormond Street Hospital (GOSH)",
  "url": "https://www.gosh.nhs.uk/conditions-and-treatments/procedures-and-treatments/electrophysiology-ep-study/",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-251",
  "title": "Ebstein's Anomaly Clinical Guideline (PDF)",
  "publisher": "South West and South Wales CHD Network",
  "url": "https://www.swswchd.co.uk/image/page/SWSW%20CHD%20Ebstein%27s%20Anomaly%20Nov%202022.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-252",
  "title": "Management Guidelines for Adults with CHD (PDF)",
  "publisher": "Royal Brompton Hospital CHD ODN",
  "url": "https://www.rbht.nhs.uk/sites/nhs/files/CHD/Management%20Guidelines%20for%20Adults%20with%20Congenital%20Heart%20Disease.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-253",
  "title": "Paediatric SVT Management (PDF)",
  "publisher": "Birmingham Women's and Children's / KIDS NTS",
  "url": "https://kids.bwc.nhs.uk/wp-content/uploads/2025/04/SVT-management-1.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-254",
  "title": "Propranolol for abnormal heart rhythm (PDF)",
  "publisher": "Medicines for Children",
  "url": "https://www.medicinesforchildren.org.uk/wp-content/uploads/sites/8/2025/11/Propranolol-for-abnormal-heart-rhythm.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-255",
  "title": "Flecainide for abnormal heart rhythms (PDF)",
  "publisher": "Medicines for Children",
  "url": "https://www.medicinesforchildren.org.uk/wp-content/uploads/sites/8/2023/11/Flecainide-for-abnormal-heart-rhythms.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-256",
  "title": "Amiodarone for abnormal heart rhythm (PDF)",
  "publisher": "Medicines for Children",
  "url": "https://www.medicinesforchildren.org.uk/wp-content/uploads/sites/8/2021/07/Amiodarone-for-abnormal-heart-rhythm.pdf",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-257",
  "title": "Lithium in pregnancy",
  "publisher": "BUMPS (UKTIS)",
  "url": "https://www.medicinesinpregnancy.org/leaflets-a-z/lithium/",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-258",
  "title": "Antenatal and postnatal mental health (CG192)",
  "publisher": "NICE",
  "url": "https://www.nice.org.uk/guidance/cg192/chapter/Recommendations",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-259",
  "title": "Wolff-Parkinson-White syndrome",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/conditions/wolff-parkinson-white-syndrome/",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-260",
  "title": "Supraventricular tachycardia (SVT)",
  "publisher": "NHS",
  "url": "https://www.nhs.uk/conditions/supraventricular-tachycardia-svt/",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "uk-261",
  "title": "Heart rhythm support",
  "publisher": "Arrhythmia Alliance UK",
  "url": "https://heartrhythmalliance.org/aa/uk",
  "accessed": "2026-12-29",
  "topics": [
   "ebsteins-anomaly"
  ]
 }
];

const rawConditions: Omit<Article, 'clinicalReview'>[] = [
 {
  "id": "vsd",
  "title": "Ventricular septal defect (VSD)",
  "summary": "An opening in the wall between the heart’s two lower pumping chambers. Many small holes shrink or close naturally, while large holes are usually closed in infancy.",
  "synonyms": [
   "VSD",
   "hole",
   "holes",
   "hole in the heart",
   "muscular VSD",
   "perimembranous VSD"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "vsd",
   "VSD",
   "hole",
   "holes",
   "hole in the heart",
   "muscular VSD",
   "perimembranous VSD"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "A ventricular septal defect (VSD) is an opening in the wall (septum) between the heart's two lower chambers (ventricles). It forms early in pregnancy. Nothing you did caused it.",
     "VSD is the most common congenital heart condition (present from birth). Around 8 in 1,000 babies in England have a heart condition; about 3 in 1,000 worldwide have a VSD."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "A **ventricular septal defect (VSD)** is an opening in the wall (**septum**) between the heart's two lower chambers (**ventricles**). It forms early in pregnancy. Nothing you did caused it."
     },
     {
      "type": "paragraph",
      "text": "VSD is the most common congenital heart condition (present from birth). Around 8 in 1,000 babies in England have a heart condition; about 3 in 1,000 worldwide have a VSD."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-008",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-014",
     "uk-015",
     "uk-016",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-020",
     "uk-021",
     "uk-022",
     "uk-023",
     "uk-024",
     "uk-025",
     "uk-026",
     "uk-027",
     "uk-028",
     "uk-029",
     "uk-030",
     "uk-031",
     "uk-032",
     "uk-033",
     "uk-034",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-038",
     "uk-039",
     "uk-040",
     "uk-041",
     "uk-042",
     "uk-043",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-048",
     "uk-049",
     "uk-050"
    ]
   },
   {
    "id": "difference",
    "title": "How blood flows differently",
    "paragraphs": [
     "The left ventricle pumps oxygen-rich blood to the body at higher pressure; the right ventricle pumps blood to the lungs at lower pressure.",
     "With a VSD, extra blood crosses left to right towards the lungs. Small VSDs let only a trickle through, so babies feel well. Moderate to large VSDs send extra high-pressure blood to the lungs, causing congestion and heart strain.",
     "Types of VSD and whether they close naturally.",
     "Your team describes a VSD by size and position:",
     "Muscular VSD: Thick lower muscle wall. Small holes close most often — studies show 7 to 9 in 10 close naturally, often in year one.",
     "Perimembranous VSD: Thinner upper wall near the valves. Small holes can shrink or close, less often and more slowly.",
     "Inlet and outlet VSDs: Rarer holes beneath the valves that rarely close naturally.",
     "In UK clinics, around 7 in 10 small VSDs shrink or close over time; large VSDs rarely close naturally."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "The **left ventricle** pumps oxygen-rich blood to the body at higher pressure; the **right ventricle** pumps blood to the lungs at lower pressure."
     },
     {
      "type": "paragraph",
      "text": "With a VSD, extra blood crosses left to right towards the lungs. **Small VSDs** let only a trickle through, so babies feel well. **Moderate to large VSDs** send extra high-pressure blood to the lungs, causing congestion and heart strain."
     },
     {
      "type": "subheading",
      "text": "Types of VSD and whether they close naturally"
     },
     {
      "type": "paragraph",
      "text": "Your team describes a VSD by **size** and **position**:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Muscular VSD:** Thick lower muscle wall. Small holes close most often — studies show 7 to 9 in 10 close naturally, often in year one."
       },
       {
        "text": "**Perimembranous VSD:** Thinner upper wall near the valves. Small holes can shrink or close, less often and more slowly."
       },
       {
        "text": "**Inlet and outlet VSDs:** Rarer holes beneath the valves that rarely close naturally."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "In UK clinics, around 7 in 10 small VSDs shrink or close over time; large VSDs rarely close naturally."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-008",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-014",
     "uk-015",
     "uk-016",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-020",
     "uk-021",
     "uk-022",
     "uk-023",
     "uk-024",
     "uk-025",
     "uk-026",
     "uk-027",
     "uk-028",
     "uk-029",
     "uk-030",
     "uk-031",
     "uk-032",
     "uk-033",
     "uk-034",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-038",
     "uk-039",
     "uk-040",
     "uk-041",
     "uk-042",
     "uk-043",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-048",
     "uk-049",
     "uk-050"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "The NHS 20-week scan: Offered at 18 to 21 weeks. Larger holes may need a fetal echocardiogram (womb heart scan); small holes are often unseen before birth.",
     "Routine newborn checks: Offered within 72 hours and at 6 to 8 weeks. High newborn lung pressure delays sounds for 24 to 48 hours. A heart murmur is a swishing sound; smaller holes often sound louder, so loudness does not mean severity.",
     "Pulse oximetry: A painless oxygen sensor is offered in most UK units (not mandatory UK-wide). Isolated VSDs have normal oxygen.",
     "Heart clinic tests: Confirmed by echocardiogram (ultrasound scan). Other tests include ECG (rhythm sticker test), chest X-ray, weight checks, or rarely MRI (magnetic) or CT (X-ray) scans."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**The NHS 20-week scan:** Offered at 18 to 21 weeks. Larger holes may need a **fetal echocardiogram** (womb heart scan); small holes are often unseen before birth."
       },
       {
        "text": "**Routine newborn checks:** Offered within **72 hours** and at **6 to 8 weeks**. High newborn lung pressure delays sounds for 24 to 48 hours. A **heart murmur** is a swishing sound; smaller holes often sound louder, so loudness does not mean severity."
       },
       {
        "text": "**Pulse oximetry:** A painless oxygen sensor is offered in most UK units (not mandatory UK-wide). Isolated VSDs have normal oxygen."
       },
       {
        "text": "**Heart clinic tests:** Confirmed by **echocardiogram** (ultrasound scan). Other tests include **ECG** (rhythm sticker test), chest X-ray, weight checks, or rarely **MRI** (magnetic) or **CT** (X-ray) scans."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-008",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-014",
     "uk-015",
     "uk-016",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-020",
     "uk-021",
     "uk-022",
     "uk-023",
     "uk-024",
     "uk-025",
     "uk-026",
     "uk-027",
     "uk-028",
     "uk-029",
     "uk-030",
     "uk-031",
     "uk-032",
     "uk-033",
     "uk-034",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-038",
     "uk-039",
     "uk-040",
     "uk-041",
     "uk-042",
     "uk-043",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-048",
     "uk-049",
     "uk-050"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Babies with a small VSD rarely have symptoms. Babies with a moderate or large VSD look well at first, then show signs over month one:",
     "Fast or hard breathing (flaring nostrils or ribs drawing in)",
     "Tiring quickly, slow feeds, or head sweating during feeds",
     "Slow weight gain, frequent chest infections, or tummy, leg, or foot puffiness",
     "In a baby who has Down's syndrome, higher lung pressure lasts longer and can hide these signs, making early heart scans vital.",
     "Who to contact in the UK.",
     "In hospital, tell staff straight away. At home, follow your care plan:",
     "Cardiac liaison nurse: Call for slower feeds, tiring or sweating more, fewer wet nappies, slow weight gain, or medicine queries.",
     "Urgent GP or 111: Use your GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or a care plan. In Northern Ireland, use your GP, GP out-of-hours, or Phone First (no general 111).",
     "Call 999 straight away (do not drive to A&E) if your child: Turns blue or grey on lips, tongue, face, or skin (on brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids) Struggles to breathe, or has chest pain Seems unusually drowsy, confused, dizzy, limp, floppy, or unresponsive, or has a very fast or irregular heartbeat"
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Babies with a **small VSD** rarely have symptoms. Babies with a **moderate or large VSD** look well at first, then show signs over month one:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Fast or hard breathing (flaring nostrils or ribs drawing in)"
       },
       {
        "text": "Tiring quickly, slow feeds, or head sweating during feeds"
       },
       {
        "text": "Slow weight gain, frequent chest infections, or tummy, leg, or foot puffiness"
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "In a baby who has **Down's syndrome**, higher lung pressure lasts longer and can hide these signs, making early heart scans vital."
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, tell staff straight away. At home, follow your care plan:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse:** Call for slower feeds, tiring or sweating more, fewer wet nappies, slow weight gain, or medicine queries."
       },
       {
        "text": "**Urgent GP or 111:** Use your GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or a care plan. In **Northern Ireland**, use your GP, **GP out-of-hours**, or **Phone First** (no general 111)."
       },
       {
        "text": "**Call 999 straight away (do not drive to A&E)** if your child:",
        "subItems": [
         "Turns blue or grey on lips, tongue, face, or skin *(on **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids)*",
         "Struggles to breathe, or has chest pain",
         "Seems unusually drowsy, confused, dizzy, limp, floppy, or unresponsive, or has a very fast or irregular heartbeat"
        ]
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-008",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-014",
     "uk-015",
     "uk-016",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-020",
     "uk-021",
     "uk-022",
     "uk-023",
     "uk-024",
     "uk-025",
     "uk-026",
     "uk-027",
     "uk-028",
     "uk-029",
     "uk-030",
     "uk-031",
     "uk-032",
     "uk-033",
     "uk-034",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-038",
     "uk-039",
     "uk-040",
     "uk-041",
     "uk-042",
     "uk-043",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-048",
     "uk-049",
     "uk-050"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Monitoring without treatment.",
     "Small VSDs need only clinic checks and echocardiograms to watch for closure. For perimembranous or outlet holes, scans also check nearby valves for leaks.",
     "Medicines and feeding support.",
     "Medicines cannot close a VSD, but ease fluid build-up while your baby grows:",
     "Medicines that help the kidneys clear extra fluid (diuretics), such as furosemide and spironolactone.",
     "Medicines that relax small blood vessels (ACE inhibitors), such as captopril, usually started with a hospital test dose.",
     "Your heart team decides the exact medicine and dose; never change or stop medicines without asking them. Check liquid strength on repeat bottles (UK pharmacies stock different strengths). Avoid ibuprofen alongside furosemide unless advised; paracetamol is usually fine. A dietitian may suggest higher-calorie milk or top-ups via a soft nose-to-tummy nasogastric (NG) feeding tube.",
     "Closing a VSD: surgery and keyhole options.",
     "Closing a large VSD protects the lungs from lasting high blood pressure (pulmonary hypertension).",
     "Open-heart surgery: Usually done in year one (in UK practice, often 3 to 5 months, median around 5 months). Under general anaesthetic, a surgeon sews a patch over the hole (around 4 hours, 5 to 7 days in hospital, around 6 weeks recovery).",
     "Pulmonary artery banding: Occasionally used first in tiny babies or multiple muscular holes. A temporary band around the lung artery slows lung flow until full repair.",
     "Keyhole (catheter) closure: For selected older children, a thin tube (catheter) from a groin vessel places a plug. Cardiologists and surgeons decide together what is safest."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Monitoring without treatment"
     },
     {
      "type": "paragraph",
      "text": "Small VSDs need only clinic checks and echocardiograms to watch for closure. For perimembranous or outlet holes, scans also check nearby valves for leaks."
     },
     {
      "type": "subheading",
      "text": "Medicines and feeding support"
     },
     {
      "type": "paragraph",
      "text": "Medicines **cannot close a VSD**, but ease fluid build-up while your baby grows:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Medicines that help the kidneys clear extra fluid (diuretics)**, such as **furosemide** and **spironolactone**."
       },
       {
        "text": "**Medicines that relax small blood vessels (ACE inhibitors)**, such as **captopril**, usually started with a hospital test dose."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "Your heart team decides the exact medicine and dose; never change or stop medicines without asking them. Check liquid strength on repeat bottles (UK pharmacies stock different strengths). Avoid **ibuprofen** alongside furosemide unless advised; **paracetamol** is usually fine. A dietitian may suggest higher-calorie milk or top-ups via a soft nose-to-tummy **nasogastric (NG) feeding tube**."
     },
     {
      "type": "subheading",
      "text": "Closing a VSD: surgery and keyhole options"
     },
     {
      "type": "paragraph",
      "text": "Closing a large VSD protects the lungs from lasting high blood pressure (**pulmonary hypertension**)."
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Open-heart surgery:** Usually done in year one (in UK practice, often **3 to 5 months**, median around 5 months). Under general anaesthetic, a surgeon sews a patch over the hole (around 4 hours, **5 to 7 days** in hospital, around 6 weeks recovery)."
       },
       {
        "text": "**Pulmonary artery banding:** Occasionally used first in tiny babies or multiple muscular holes. A temporary band around the lung artery slows lung flow until full repair."
       },
       {
        "text": "**Keyhole (catheter) closure:** For selected older children, a thin tube (**catheter**) from a groin vessel places a plug. Cardiologists and surgeons decide together what is safest."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-008",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-014",
     "uk-015",
     "uk-016",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-020",
     "uk-021",
     "uk-022",
     "uk-023",
     "uk-024",
     "uk-025",
     "uk-026",
     "uk-027",
     "uk-028",
     "uk-029",
     "uk-030",
     "uk-031",
     "uk-032",
     "uk-033",
     "uk-034",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-038",
     "uk-039",
     "uk-040",
     "uk-041",
     "uk-042",
     "uk-043",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-048",
     "uk-049",
     "uk-050"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Most children with a small or repaired VSD live full, active lives.",
     "Follow-up: Small muscular VSDs are often discharged early once closed; uncomplicated surgical VSDs are usually discharged around 5 years after surgery. Children with a keyhole closure device or valve checks stay on ongoing follow-up.",
     "Adult care: Where needed, transition to adult congenital heart disease (ACHD) clinics starts around 12 to 14 (by 13 or 14 under UK guidance). Young people move at 16 to 18.",
     "Activity and pregnancy: Small or repaired VSDs carry no limits on PE, swimming, or sport. Adult pregnancy is usually very low risk; untreated high lung pressure needs specialist pre-pregnancy advice.",
     "Teeth and endocarditis: Open VSDs carry a small risk of infective endocarditis (rare heart-lining infection). Under UK guidance, routine dental antibiotics are not recommended. Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos while at risk.",
     "After repair: Check with your heart team and dentist before invasive dental work for 6 months after a patch or device, or if any leak remains.",
     "Endocarditis warning signs: Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots (less obvious on brown or black skin).",
     "Urgent check: Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work.",
     "UK support: Call British Heart Foundation (0808 802 1234), Children's Heart Federation (0300 561 0065), or Somerville Heart Foundation (0300 015 1998, young people and adults). Tiny Tickers offers online family peer support (general enquiries 0300 102 1508; non-medical)."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Most children with a small or repaired VSD live full, active lives."
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Follow-up:** Small muscular VSDs are often discharged early once closed; uncomplicated surgical VSDs are usually discharged around **5 years** after surgery. Children with a **keyhole closure device** or valve checks stay on ongoing follow-up."
       },
       {
        "text": "**Adult care:** Where needed, **transition** to **adult congenital heart disease (ACHD)** clinics starts around **12 to 14** (by 13 or 14 under UK guidance). Young people move at **16 to 18**."
       },
       {
        "text": "**Activity and pregnancy:** Small or repaired VSDs carry **no limits on PE, swimming, or sport**. Adult pregnancy is usually very low risk; untreated high lung pressure needs specialist pre-pregnancy advice."
       },
       {
        "text": "**Teeth and endocarditis:** Open VSDs carry a small risk of **infective endocarditis** (rare heart-lining infection). Under UK guidance, **routine dental antibiotics are not recommended**. Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos while at risk."
       },
       {
        "text": "**After repair:** Check with your heart team and dentist before invasive dental work for **6 months** after a patch or device, or if any leak remains."
       },
       {
        "text": "**Endocarditis warning signs:** Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*."
       },
       {
        "text": "**Urgent check:** Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work."
       },
       {
        "text": "**UK support:** Call **British Heart Foundation** (0808 802 1234), **Children's Heart Federation** (0300 561 0065), or **Somerville Heart Foundation** (0300 015 1998, young people and adults). **Tiny Tickers** offers online family peer support (general enquiries 0300 102 1508; non-medical)."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-008",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-014",
     "uk-015",
     "uk-016",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-020",
     "uk-021",
     "uk-022",
     "uk-023",
     "uk-024",
     "uk-025",
     "uk-026",
     "uk-027",
     "uk-028",
     "uk-029",
     "uk-030",
     "uk-031",
     "uk-032",
     "uk-033",
     "uk-034",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-038",
     "uk-039",
     "uk-040",
     "uk-041",
     "uk-042",
     "uk-043",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-048",
     "uk-049",
     "uk-050"
    ]
   }
  ],
  "questions": [
   "Which type of VSD does our child have, and how big is it?",
   "How likely is our child's VSD to shrink or close on its own?",
   "Is the hole putting extra strain on the heart, lungs, or nearby heart valves?",
   "What feeding, breathing, or weight-gain signs should we watch for, and how do we contact our cardiac liaison nurse?",
   "If our child needs closure, do you recommend surgery or a keyhole device, and when?",
   "What dental precautions, activity advice, and long-term follow-up apply to our child?"
  ],
  "sourceIds": [
   "uk-001",
   "uk-002",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-006",
   "uk-007",
   "uk-008",
   "uk-009",
   "uk-010",
   "uk-011",
   "uk-012",
   "uk-013",
   "uk-014",
   "uk-015",
   "uk-016",
   "uk-017",
   "uk-018",
   "uk-019",
   "uk-020",
   "uk-021",
   "uk-022",
   "uk-023",
   "uk-024",
   "uk-025",
   "uk-026",
   "uk-027",
   "uk-028",
   "uk-029",
   "uk-030",
   "uk-031",
   "uk-032",
   "uk-033",
   "uk-034",
   "uk-035",
   "uk-036",
   "uk-037",
   "uk-038",
   "uk-039",
   "uk-040",
   "uk-041",
   "uk-042",
   "uk-043",
   "uk-044",
   "uk-045",
   "uk-046",
   "uk-047",
   "uk-048",
   "uk-049",
   "uk-050"
  ],
  "checked": "2026-12-29",
  "related": [
   "asd",
   "avsd"
  ]
 },
 {
  "id": "asd",
  "title": "Atrial septal defect (ASD)",
  "summary": "An opening in the wall between the heart’s two upper chambers. Some small openings close on their own; larger ones are usually closed by keyhole device or surgery.",
  "synonyms": [
   "ASD",
   "atrial septal defect",
   "hole",
   "holes",
   "hole in the heart",
   "secundum ASD",
   "primum ASD",
   "PFO"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "asd",
   "ASD",
   "atrial septal defect",
   "hole",
   "holes",
   "hole in the heart",
   "secundum ASD",
   "primum ASD",
   "PFO"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "An atrial septal defect (ASD) is a permanent opening in the wall (atrial septum) between the upper chambers (atria). It forms early in pregnancy. Nothing you did caused it.",
     "Around 8 in 1,000 babies in England have a heart condition; 1 to 3 in 1,000 worldwide have an ASD."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "An **atrial septal defect (ASD)** is a permanent opening in the wall (**atrial septum**) between the upper chambers (**atria**). It forms early in pregnancy. Nothing you did caused it."
     },
     {
      "type": "paragraph",
      "text": "Around 8 in 1,000 babies in England have a heart condition; 1 to 3 in 1,000 worldwide have an ASD."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-051",
     "uk-008",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-052",
     "uk-015",
     "uk-016",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-053",
     "uk-054",
     "uk-055",
     "uk-033",
     "uk-032",
     "uk-056",
     "uk-057",
     "uk-058",
     "uk-059",
     "uk-060",
     "uk-061",
     "uk-022",
     "uk-024",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-039",
     "uk-062",
     "uk-041",
     "uk-063",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-064"
    ]
   },
   {
    "id": "difference",
    "title": "How an ASD differs from a PFO",
    "paragraphs": [
     "Patent foramen ovale (PFO): Every unborn baby has a normal flap (foramen ovale) that shuts like a trapdoor after birth. It is normal under 12 months and persists in 1 in 4 healthy adults. It needs no childhood treatment (UK closure is only for selected adults after certain strokes).",
     "ASD: A true gap sending extra blood to the right heart.",
     "How blood flows differently.",
     "Higher left pressure sends extra blood across an ASD towards the lungs. Pressure is low, so children feel well. Over years, larger holes stretch the right heart, risking adult breathlessness, rhythm changes, or high lung pressure.",
     "Types of ASD and whether they close naturally.",
     "Secundum ASD (most common): Central wall. Only common type that closes naturally — small holes (4 to 5 mm) often close or shrink; holes over 8 to 10 mm rarely close.",
     "Primum ASD: Low near the valves — also called partial atrioventricular septal defect (AVSD), affecting wall and valves. Never closes naturally.",
     "Sinus venosus ASD: Rarer hole near main veins, sometimes with abnormal lung vein drainage. Never closes naturally.",
     "Coronary sinus ASD: Very rare hole behind the left atrium. Never closes naturally."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Patent foramen ovale (PFO):** Every unborn baby has a normal flap (**foramen ovale**) that shuts like a trapdoor after birth. It is normal **under 12 months** and persists in **1 in 4 healthy adults**. It needs no childhood treatment (UK closure is only for selected adults after certain strokes)."
       },
       {
        "text": "**ASD:** A true gap sending extra blood to the right heart."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "How blood flows differently"
     },
     {
      "type": "paragraph",
      "text": "Higher left pressure sends extra blood across an ASD towards the lungs. Pressure is low, so children feel well. Over years, larger holes stretch the right heart, risking adult breathlessness, rhythm changes, or high lung pressure."
     },
     {
      "type": "subheading",
      "text": "Types of ASD and whether they close naturally"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Secundum ASD (most common):** Central wall. Only common type that closes naturally — small holes (4 to 5 mm) often close or shrink; holes over 8 to 10 mm rarely close."
       },
       {
        "text": "**Primum ASD:** Low near the valves — also called **partial atrioventricular septal defect (AVSD)**, affecting wall and valves. Never closes naturally."
       },
       {
        "text": "**Sinus venosus ASD:** Rarer hole near main veins, sometimes with abnormal lung vein drainage. Never closes naturally."
       },
       {
        "text": "**Coronary sinus ASD:** Very rare hole behind the left atrium. Never closes naturally."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-051",
     "uk-008",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-052",
     "uk-015",
     "uk-016",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-053",
     "uk-054",
     "uk-055",
     "uk-033",
     "uk-032",
     "uk-056",
     "uk-057",
     "uk-058",
     "uk-059",
     "uk-060",
     "uk-061",
     "uk-022",
     "uk-024",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-039",
     "uk-062",
     "uk-041",
     "uk-063",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-064"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "The NHS 20-week scan: Most ASDs cannot be diagnosed before birth, as every baby has a normal flap there — nothing was \"missed\". Larger primum ASDs may need a fetal echocardiogram (womb scan).",
     "Newborn and childhood checks: Checks happen within 72 hours and at 6 to 8 weeks. Gentle flow rarely makes newborn sounds; many are found later via a soft heart murmur (swishing sound).",
     "Pulse oximetry: A painless oxygen sensor is offered in most UK units (not mandatory UK-wide). Isolated ASDs have normal oxygen.",
     "Heart clinic tests: An echocardiogram (ultrasound scan) checks type, size, rims (tissue edges), valves, and lung veins. Other tests include ECG (rhythm sticker test), chest X-ray, or rarely MRI (magnetic) or CT (X-ray) scans."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**The NHS 20-week scan:** Most ASDs **cannot be diagnosed before birth**, as every baby has a normal flap there — nothing was \"missed\". Larger primum ASDs may need a **fetal echocardiogram** (womb scan)."
       },
       {
        "text": "**Newborn and childhood checks:** Checks happen within **72 hours** and at **6 to 8 weeks**. Gentle flow rarely makes newborn sounds; many are found later via a soft **heart murmur** (swishing sound)."
       },
       {
        "text": "**Pulse oximetry:** A painless oxygen sensor is offered in most UK units (not mandatory UK-wide). Isolated ASDs have normal oxygen."
       },
       {
        "text": "**Heart clinic tests:** An **echocardiogram** (ultrasound scan) checks type, size, **rims** (tissue edges), valves, and lung veins. Other tests include **ECG** (rhythm sticker test), chest X-ray, or rarely **MRI** (magnetic) or **CT** (X-ray) scans."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-051",
     "uk-008",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-052",
     "uk-015",
     "uk-016",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-053",
     "uk-054",
     "uk-055",
     "uk-033",
     "uk-032",
     "uk-056",
     "uk-057",
     "uk-058",
     "uk-059",
     "uk-060",
     "uk-061",
     "uk-022",
     "uk-024",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-039",
     "uk-062",
     "uk-041",
     "uk-063",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-064"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Most children with an ASD have no symptoms. Larger holes can cause:",
     "Mild breathlessness, tiring sooner in play, or frequent chest infections",
     "Rarely in babies: fast breathing, tiring with feeds, or slow weight gain",
     "In older children: fast or fluttering heartbeats (palpitations)",
     "Who to contact in the UK.",
     "In hospital, tell staff straight away. At home, follow your care plan:",
     "Cardiac liaison nurse: Call for new tiredness, breathlessness, feeding worries, groin redness, oozing, or pain after keyhole closure, or chickenpox or flu on aspirin.",
     "Urgent GP or 111: Use your GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or care plans. In Northern Ireland, use your GP, GP out-of-hours, or Phone First (no general 111).",
     "Call 999 straight away (do not drive to A&E) if your child: Turns blue or grey on lips, tongue, face, or skin (on brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids) Struggles to breathe, or seems unusually drowsy, confused, dizzy, limp, floppy, or unresponsive Has sudden chest pain (especially with dizziness or fainting after a device — needs urgent scan), or a very fast or irregular heartbeat Has heavy groin bleeding, or a cold, discoloured, or swollen leg after keyhole closure"
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Most children with an ASD **have no symptoms**. Larger holes can cause:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Mild breathlessness, tiring sooner in play, or frequent chest infections"
       },
       {
        "text": "Rarely in babies: fast breathing, tiring with feeds, or slow weight gain"
       },
       {
        "text": "In older children: fast or fluttering heartbeats (**palpitations**)"
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, tell staff straight away. At home, follow your care plan:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse:** Call for new tiredness, breathlessness, feeding worries, groin redness, oozing, or pain after keyhole closure, or **chickenpox or flu** on aspirin."
       },
       {
        "text": "**Urgent GP or 111:** Use your GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or care plans. In **Northern Ireland**, use your GP, **GP out-of-hours**, or **Phone First** (no general 111)."
       },
       {
        "text": "**Call 999 straight away (do not drive to A&E)** if your child:",
        "subItems": [
         "Turns blue or grey on lips, tongue, face, or skin *(on **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids)*",
         "Struggles to breathe, or seems unusually drowsy, confused, dizzy, limp, floppy, or unresponsive",
         "Has **sudden chest pain** (especially with dizziness or fainting after a device — needs urgent scan), or a very fast or irregular heartbeat",
         "Has heavy groin bleeding, or a cold, discoloured, or swollen leg after keyhole closure"
        ]
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-051",
     "uk-008",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-052",
     "uk-015",
     "uk-016",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-053",
     "uk-054",
     "uk-055",
     "uk-033",
     "uk-032",
     "uk-056",
     "uk-057",
     "uk-058",
     "uk-059",
     "uk-060",
     "uk-061",
     "uk-022",
     "uk-024",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-039",
     "uk-062",
     "uk-041",
     "uk-063",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-064"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Monitoring without treatment.",
     "Small secundum ASDs without right-heart stretching need only check-ups and scans to watch for closure.",
     "Medicines and post-device safety.",
     "No medicine closes an ASD. Rarely, a baby with a very large hole takes a medicine helping the kidneys clear extra fluid (diuretic, such as furosemide). Check liquid strength on repeat bottles (UK pharmacies stock different strengths).",
     "After a keyhole device, children take low-dose aspirin daily for 3 to 6 months (varying by UK centre) to prevent clots while tissue heals. Your heart team decides the exact medicine and dose; never change or stop medicines without asking them. Viral rule: for chickenpox or flu on aspirin, contact your team or GP promptly (Reye's syndrome, a very rare brain and liver illness). Never stop aspirin yourself.",
     "Closing an ASD: timing, keyhole device, and surgery.",
     "When extra blood stretches the right heart, UK teams advise closure — typically at ages 2 to 5 (before school), under general anaesthetic:",
     "Keyhole (catheter) device closure: First choice under UK guidance for suitable secundum ASDs with sturdy rims. A thin tube (catheter) from a groin vein places a mesh plug (1 to 2 nights in hospital; a couple of days' rest).",
     "Open-heart surgery: Used for large or rimless secundum ASDs and all primum, sinus venosus, and coronary sinus ASDs. Surgeons close it with stitches or a patch (5 to 7 days in hospital; weeks to recover)."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Monitoring without treatment"
     },
     {
      "type": "paragraph",
      "text": "Small secundum ASDs without right-heart stretching need only check-ups and scans to watch for closure."
     },
     {
      "type": "subheading",
      "text": "Medicines and post-device safety"
     },
     {
      "type": "paragraph",
      "text": "**No medicine closes an ASD.** Rarely, a baby with a very large hole takes a medicine helping the kidneys clear extra fluid (**diuretic**, such as **furosemide**). Check liquid strength on repeat bottles (UK pharmacies stock different strengths)."
     },
     {
      "type": "paragraph",
      "text": "After a **keyhole device**, children take **low-dose aspirin** daily for **3 to 6 months** (varying by UK centre) to prevent clots while tissue heals. Your heart team decides the exact medicine and dose; never change or stop medicines without asking them. **Viral rule:** for **chickenpox or flu** on aspirin, contact your team or GP promptly (**Reye's syndrome**, a very rare brain and liver illness). **Never stop aspirin yourself.**"
     },
     {
      "type": "subheading",
      "text": "Closing an ASD: timing, keyhole device, and surgery"
     },
     {
      "type": "paragraph",
      "text": "When extra blood stretches the right heart, UK teams advise closure — typically at **ages 2 to 5** (before school), under general anaesthetic:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Keyhole (catheter) device closure:** First choice under UK guidance for suitable **secundum ASDs** with sturdy rims. A thin tube (**catheter**) from a groin vein places a mesh plug (**1 to 2 nights** in hospital; a couple of days' rest)."
       },
       {
        "text": "**Open-heart surgery:** Used for large or rimless secundum ASDs and **all primum, sinus venosus, and coronary sinus ASDs**. Surgeons close it with stitches or a patch (**5 to 7 days** in hospital; weeks to recover)."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-051",
     "uk-008",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-052",
     "uk-015",
     "uk-016",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-053",
     "uk-054",
     "uk-055",
     "uk-033",
     "uk-032",
     "uk-056",
     "uk-057",
     "uk-058",
     "uk-059",
     "uk-060",
     "uk-061",
     "uk-022",
     "uk-024",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-039",
     "uk-062",
     "uk-041",
     "uk-063",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-064"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Most children with a small or repaired ASD live full, active lives.",
     "Follow-up: Uncomplicated closed secundum ASDs are often discharged at 5 years. Sinus venosus ASDs need ongoing rhythm checks; primum ASDs need lifelong care.",
     "Adult care: Where needed, transition to adult congenital heart disease (ACHD) clinics starts around 12 to 14 (by 13 or 14 under UK guidance). Young people move at 16 to 18.",
     "Activity and pregnancy: No long-term sport limits (briefly pause contact sport after closure). Adult pregnancy is usually very low risk; untreated high lung pressure needs specialist advice. Another child has roughly a 1 in 40 sibling heart-condition chance; ask about a postnatal scan.",
     "Teeth and endocarditis: Isolated secundum ASDs do not raise infective endocarditis (heart-lining infection) risk; routine dental antibiotics are unneeded (primum ASDs follow AVSD advice). Check before invasive dental work for 6 months after a device or patch. Brush twice daily; see an NHS dentist every 6 to 12 months.",
     "Endocarditis warning signs: Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots (less obvious on brown or black skin).",
     "Urgent check: Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work.",
     "UK support: Call British Heart Foundation (0808 802 1234), Children's Heart Federation (0300 561 0065), or Somerville Heart Foundation (0300 015 1998, young people and adults). Tiny Tickers offers online family peer support (general enquiries 0300 102 1508; non-medical)."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Most children with a small or repaired ASD live full, active lives."
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Follow-up:** Uncomplicated closed **secundum ASDs** are often discharged at **5 years**. **Sinus venosus ASDs** need ongoing rhythm checks; **primum ASDs** need lifelong care."
       },
       {
        "text": "**Adult care:** Where needed, **transition** to **adult congenital heart disease (ACHD)** clinics starts around **12 to 14** (by 13 or 14 under UK guidance). Young people move at **16 to 18**."
       },
       {
        "text": "**Activity and pregnancy:** No long-term sport limits (briefly pause contact sport after closure). Adult pregnancy is usually very low risk; untreated high lung pressure needs specialist advice. Another child has roughly a **1 in 40** sibling heart-condition chance; ask about a postnatal scan."
       },
       {
        "text": "**Teeth and endocarditis:** Isolated **secundum ASDs** do **not** raise **infective endocarditis** (heart-lining infection) risk; routine dental antibiotics are unneeded (primum ASDs follow AVSD advice). Check before invasive dental work for **6 months** after a device or patch. Brush twice daily; see an NHS dentist every 6 to 12 months."
       },
       {
        "text": "**Endocarditis warning signs:** Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*."
       },
       {
        "text": "**Urgent check:** Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work."
       },
       {
        "text": "**UK support:** Call **British Heart Foundation** (0808 802 1234), **Children's Heart Federation** (0300 561 0065), or **Somerville Heart Foundation** (0300 015 1998, young people and adults). **Tiny Tickers** offers online family peer support (general enquiries 0300 102 1508; non-medical)."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-051",
     "uk-008",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-052",
     "uk-015",
     "uk-016",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-053",
     "uk-054",
     "uk-055",
     "uk-033",
     "uk-032",
     "uk-056",
     "uk-057",
     "uk-058",
     "uk-059",
     "uk-060",
     "uk-061",
     "uk-022",
     "uk-024",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-039",
     "uk-062",
     "uk-041",
     "uk-063",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-064"
    ]
   }
  ],
  "questions": [
   "Does our child have a true ASD or a normal newborn PFO, and which type of ASD is it?",
   "How big is the hole, and could it shrink or close naturally?",
   "Is the right side of the heart stretched, and do the heart valves and lung veins look normal?",
   "If closure is needed, is a keyhole device or surgery safer, and at what age?",
   "If our child has a closure device, how long will they take aspirin, and what should we do if they catch chickenpox or flu?",
   "What dental precautions, sport advice, and long-term follow-up apply to our child?"
  ],
  "sourceIds": [
   "uk-001",
   "uk-002",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-006",
   "uk-007",
   "uk-051",
   "uk-008",
   "uk-009",
   "uk-010",
   "uk-011",
   "uk-012",
   "uk-013",
   "uk-052",
   "uk-015",
   "uk-016",
   "uk-017",
   "uk-018",
   "uk-019",
   "uk-053",
   "uk-054",
   "uk-055",
   "uk-033",
   "uk-032",
   "uk-056",
   "uk-057",
   "uk-058",
   "uk-059",
   "uk-060",
   "uk-061",
   "uk-022",
   "uk-024",
   "uk-035",
   "uk-036",
   "uk-037",
   "uk-039",
   "uk-062",
   "uk-041",
   "uk-063",
   "uk-044",
   "uk-045",
   "uk-046",
   "uk-047",
   "uk-064"
  ],
  "checked": "2026-12-29",
  "related": [
   "vsd",
   "avsd"
  ]
 },
 {
  "id": "pda",
  "title": "Patent ductus arteriosus (PDA)",
  "summary": "A newborn blood vessel between the aorta and pulmonary artery stays open after birth. Care differs for premature babies on a neonatal unit and full-term or older children.",
  "synonyms": [
   "PDA",
   "persistent ductus arteriosus",
   "arterial duct"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "pda",
   "PDA",
   "persistent ductus arteriosus",
   "arterial duct"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "UK doctors call this patent ductus arteriosus (\"patent\" means open) or persistent ductus arteriosus (PDA). Nothing you did caused it.",
     "Before birth, a short vessel (ductus arteriosus) links the pulmonary artery (to lungs) and aorta (to body). While the placenta supplies oxygen, blood bypasses the lungs.",
     "After birth, your baby breathes air and the duct usually closes within days. A PDA stays open — a vessel outside the heart, not a chamber hole.",
     "PDA is common in premature babies as their duct is still maturing. Worldwide studies suggest around 1 in 2,000 full-term births (5% to 10% of heart conditions)."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "UK doctors call this **patent ductus arteriosus** (\"patent\" means open) or **persistent ductus arteriosus (PDA)**. Nothing you did caused it."
     },
     {
      "type": "paragraph",
      "text": "Before birth, a short vessel (**ductus arteriosus**) links the **pulmonary artery** (to lungs) and **aorta** (to body). While the placenta supplies oxygen, blood bypasses the lungs."
     },
     {
      "type": "paragraph",
      "text": "After birth, your baby breathes air and the duct usually closes within days. A **PDA** stays open — a vessel **outside the heart**, not a chamber hole."
     },
     {
      "type": "paragraph",
      "text": "PDA is common in premature babies as their duct is still maturing. Worldwide studies suggest around 1 in 2,000 full-term births (5% to 10% of heart conditions)."
     }
    ],
    "sourceIds": [
     "uk-065",
     "uk-066",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-007",
     "uk-067",
     "uk-010",
     "uk-013",
     "uk-068",
     "uk-069",
     "uk-070",
     "uk-071",
     "uk-072",
     "uk-036",
     "uk-035",
     "uk-024",
     "uk-073",
     "bhf-pda",
     "uk-041",
     "uk-074",
     "uk-045",
     "uk-075",
     "uk-076"
    ]
   },
   {
    "id": "difference",
    "title": "How blood flows differently",
    "paragraphs": [
     "After birth, higher aortic pressure pushes extra blood into the lungs.",
     "Small PDA: A tiny trickle causes no strain.",
     "Larger PDA: Extra blood makes breathing harder; lasting high pressure strains lung vessels.",
     "When doctors keep the duct open on purpose.",
     "When another heart condition blocks a main blood route, UK doctors give prostaglandin (often called Prostin) to keep the duct open. A heart scan always checks the whole heart first."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "After birth, higher aortic pressure pushes extra blood into the lungs."
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Small PDA:** A tiny trickle causes no strain."
       },
       {
        "text": "**Larger PDA:** Extra blood makes breathing harder; lasting high pressure strains lung vessels."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "When doctors keep the duct open on purpose"
     },
     {
      "type": "paragraph",
      "text": "When another heart condition blocks a main blood route, UK doctors give **prostaglandin (often called Prostin)** to keep the duct open. A heart scan always checks the whole heart first."
     }
    ],
    "sourceIds": [
     "uk-065",
     "uk-066",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-007",
     "uk-067",
     "uk-010",
     "uk-013",
     "uk-068",
     "uk-069",
     "uk-070",
     "uk-071",
     "uk-072",
     "uk-036",
     "uk-035",
     "uk-024",
     "uk-073",
     "bhf-pda",
     "uk-041",
     "uk-074",
     "uk-045",
     "uk-075",
     "uk-076"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "Not spotted before birth: Every unborn baby needs this vessel, so isolated PDA cannot be seen on the NHS 20-week scan.",
     "Premature babies: Staff suspect PDA from a heart murmur (whooshing sound), strong pulses, or extra CPAP (gentle breathing support) or ventilator needs. UK teams scan babies with signs, not well babies.",
     "Full-term babies and children: Murmurs are often heard at newborn checks (within 72 hours or 6 to 8 weeks) or later. Soft newborn murmurs can be normal.",
     "Oxygen checks: Neonatal and most UK maternity units offer light-sensor oxygen checks (pulse oximetry), though not mandated UK-wide. Normal oxygen does not rule out PDA.",
     "Heart scan: A painless ultrasound (echocardiogram) confirms PDA and heart structure, alongside an ECG (heart trace), chest X-ray, or blood tests."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Not spotted before birth:** Every unborn baby needs this vessel, so isolated PDA **cannot** be seen on the NHS 20-week scan."
       },
       {
        "text": "**Premature babies:** Staff suspect PDA from a **heart murmur** (whooshing sound), strong pulses, or extra **CPAP** (gentle breathing support) or ventilator needs. UK teams scan babies with signs, not well babies."
       },
       {
        "text": "**Full-term babies and children:** Murmurs are often heard at newborn checks (within 72 hours or 6 to 8 weeks) or later. Soft newborn murmurs can be normal."
       },
       {
        "text": "**Oxygen checks:** Neonatal and most UK maternity units offer light-sensor oxygen checks (**pulse oximetry**), though not mandated UK-wide. Normal oxygen does not rule out PDA."
       },
       {
        "text": "**Heart scan:** A painless ultrasound (**echocardiogram**) confirms PDA and heart structure, alongside an **ECG** (heart trace), chest X-ray, or blood tests."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-065",
     "uk-066",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-007",
     "uk-067",
     "uk-010",
     "uk-013",
     "uk-068",
     "uk-069",
     "uk-070",
     "uk-071",
     "uk-072",
     "uk-036",
     "uk-035",
     "uk-024",
     "uk-073",
     "bhf-pda",
     "uk-041",
     "uk-074",
     "uk-045",
     "uk-075",
     "uk-076"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Signs in premature babies on a neonatal unit.",
     "Staff in the neonatal intensive care unit (NICU) watch for:",
     "Harder breathing, extra oxygen, or trouble leaving CPAP or a ventilator",
     "Oxygen dips, breathing pauses, faster heartbeat, or slow weight gain",
     "Prematurity-related lung, tummy, or brain problems linked to a large duct",
     "Signs in full-term babies and older children.",
     "A small PDA usually causes no symptoms beyond a murmur. A larger PDA can cause fast breathing, tiring or sweating with feeds, slow weight gain, chest infections, or tiring sooner during play.",
     "Who to contact in the UK.",
     "In hospital, tell your nurse or doctor straight away. At home:",
     "Cardiac liaison nurse (or neonatal outreach): Call for slower feeds, feeding sweats, slow weight gain, fewer wet nappies, or medicine questions.",
     "Urgent GP or NHS 111: Use GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or a care plan. In Northern Ireland, use GP, GP out-of-hours, or Phone First (no 111).",
     "Call 999 straight away (do not drive to A&E) if your child:",
     "Turns blue, grey, or very pale (on brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids)",
     "Struggles to breathe or has long pauses",
     "Has chest pain, dizziness, confusion, or unusual drowsiness",
     "Has a very fast or irregular heartbeat, or becomes limp or unresponsive"
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Signs in premature babies on a neonatal unit"
     },
     {
      "type": "paragraph",
      "text": "Staff in the **neonatal intensive care unit (NICU)** watch for:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Harder breathing, extra oxygen, or trouble leaving CPAP or a ventilator"
       },
       {
        "text": "Oxygen dips, breathing pauses, faster heartbeat, or slow weight gain"
       },
       {
        "text": "Prematurity-related lung, tummy, or brain problems linked to a large duct"
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Signs in full-term babies and older children"
     },
     {
      "type": "paragraph",
      "text": "A **small PDA** usually causes **no symptoms** beyond a murmur. A **larger PDA** can cause fast breathing, tiring or sweating with feeds, slow weight gain, chest infections, or tiring sooner during play."
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, tell your nurse or doctor straight away. At home:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse (or neonatal outreach):** Call for slower feeds, feeding sweats, slow weight gain, fewer wet nappies, or medicine questions."
       },
       {
        "text": "**Urgent GP or NHS 111:** Use GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or a care plan. In **Northern Ireland**, use GP, **GP out-of-hours**, or **Phone First** (no 111)."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Call 999 straight away (do not drive to A&E)** if your child:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Turns blue, grey, or very pale *(on **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids)*"
       },
       {
        "text": "Struggles to breathe or has long pauses"
       },
       {
        "text": "Has chest pain, dizziness, confusion, or unusual drowsiness"
       },
       {
        "text": "Has a very fast or irregular heartbeat, or becomes limp or unresponsive"
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-065",
     "uk-066",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-007",
     "uk-067",
     "uk-010",
     "uk-013",
     "uk-068",
     "uk-069",
     "uk-070",
     "uk-071",
     "uk-072",
     "uk-036",
     "uk-035",
     "uk-024",
     "uk-073",
     "bhf-pda",
     "uk-041",
     "uk-074",
     "uk-045",
     "uk-075",
     "uk-076"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.",
     "Pathway 1: Premature babies in a neonatal unit.",
     "Watching first: UK guidance advises not treating a preterm PDA unless it causes problems, like trouble leaving a ventilator. Studies before 32 weeks show two-thirds close by age 1, and 8 in 10 by age 5.",
     "Supportive care: Staff support breathing, balance fluids, and may use medicines helping kidneys clear extra fluid (diuretics), like furosemide, chlorothiazide, or spironolactone.",
     "Closure medicines (premature babies): For a large duct causing symptoms, UK units give 3 days of ibuprofen or paracetamol, or rarely IV indometacin. Staff check kidneys, liver, blood counts, urine, and feeds.",
     "Procedures if medicines fail: Rare, usually avoided in the first 3 weeks of life. A transport team moves your baby to a UK heart centre. Options are a thin-tube (catheter) plug or left-chest surgical clip (no heart-lung bypass machine). Babies usually return within 48 hours.",
     "Pathway 2: Full-term babies and older children.",
     "Medicines: Closure medicines do not work past the newborn stage. Temporary diuretics (like furosemide) ease symptoms. Check liquid strength on repeat bottles; ask before giving ibuprofen.",
     "Planned closure: PDAs with a heart murmur rarely close after infancy, so teams usually close them around 1 year or early childhood (sooner with symptoms). Tiny \"silent\" PDAs without a murmur may simply be watched.",
     "Keyhole closure: The usual UK treatment. Under general anaesthetic, a leg-vessel catheter places a coil or wire-mesh plug. Tissue seals it; hospital stay is 1 to 2 days with no chest scar.",
     "Closed-heart surgery: Rare, for very large or unusual ducts. A left-chest cut clips the duct without heart-lung bypass; stay is a few days."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "**Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.**"
     },
     {
      "type": "subheading",
      "text": "Pathway 1: Premature babies in a neonatal unit"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Watching first:** UK guidance advises **not** treating a preterm PDA unless it causes problems, like trouble leaving a ventilator. Studies before 32 weeks show two-thirds close by age 1, and 8 in 10 by age 5."
       },
       {
        "text": "**Supportive care:** Staff support breathing, balance fluids, and may use medicines helping kidneys clear extra fluid (**diuretics**), like **furosemide**, **chlorothiazide**, or **spironolactone**."
       },
       {
        "text": "**Closure medicines (premature babies):** For a large duct causing symptoms, UK units give **3 days** of **ibuprofen** or **paracetamol**, or rarely IV **indometacin**. Staff check kidneys, liver, blood counts, urine, and feeds."
       },
       {
        "text": "**Procedures if medicines fail:** Rare, usually avoided in the **first 3 weeks of life**. A transport team moves your baby to a UK heart centre. Options are a thin-tube (**catheter**) plug or left-chest **surgical clip** (no **heart-lung bypass machine**). Babies usually return within 48 hours."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Pathway 2: Full-term babies and older children"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Medicines:** Closure medicines do **not** work past the newborn stage. Temporary **diuretics** (like **furosemide**) ease symptoms. Check liquid strength on repeat bottles; ask before giving ibuprofen."
       },
       {
        "text": "**Planned closure:** PDAs with a heart murmur rarely close after infancy, so teams usually close them around **1 year** or early childhood (sooner with symptoms). Tiny **\"silent\" PDAs** without a murmur may simply be watched."
       },
       {
        "text": "**Keyhole closure:** The usual UK treatment. Under general anaesthetic, a leg-vessel **catheter** places a **coil** or **wire-mesh plug**. Tissue seals it; hospital stay is **1 to 2 days** with no chest scar."
       },
       {
        "text": "**Closed-heart surgery:** Rare, for very large or unusual ducts. A left-chest cut clips the duct without heart-lung bypass; stay is a few days."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-065",
     "uk-066",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-007",
     "uk-067",
     "uk-010",
     "uk-013",
     "uk-068",
     "uk-069",
     "uk-070",
     "uk-071",
     "uk-072",
     "uk-036",
     "uk-035",
     "uk-024",
     "uk-073",
     "bhf-pda",
     "uk-041",
     "uk-074",
     "uk-045",
     "uk-075",
     "uk-076"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "The outlook for an isolated PDA is excellent. Plugs and clips stay safely for life and are not outgrown.",
     "Follow-up: Children visit clinic for 1 to 2 years, then are discharged. Those with another heart condition start adult congenital heart disease (ACHD) transition around 12 to 14 (by 13 or 14 under UK guidance). Transfer finishes at 16 to 18. Premature babies keep developmental checks.",
     "Play and sport: Once recovered (or watching a small PDA), children have no limits on play, PE, swimming, or sport.",
     "Teeth and infection: An open PDA carries a small infective endocarditis (rare heart-lining infection) risk. Routine dental antibiotics are not advised. Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos while open.",
     "After a device: Ask your heart doctor and dentist about invasive dental work for the first 6 months. Once healed, risk returns to normal.",
     "Endocarditis warning signs: Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots (less obvious on brown or black skin).",
     "Urgent check: Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work.",
     "UK support: Contact Bliss (UK premature baby charity), British Heart Foundation (0808 802 1234), or Children's Heart Federation (0300 561 0065). Tiny Tickers offers online parent support (enquiries 0300 102 1508; WhatsApp 07853 010029, no medical advice)."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "The outlook for an isolated PDA is excellent. Plugs and clips stay safely for life and are not outgrown."
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Follow-up:** Children visit clinic for **1 to 2 years**, then are discharged. Those with another heart condition start **adult congenital heart disease (ACHD)** transition around **12 to 14** (by 13 or 14 under UK guidance). Transfer finishes at **16 to 18**. Premature babies keep developmental checks."
       },
       {
        "text": "**Play and sport:** Once recovered (or watching a small PDA), children have **no limits** on play, PE, swimming, or sport."
       },
       {
        "text": "**Teeth and infection:** An open PDA carries a small **infective endocarditis** (rare heart-lining infection) risk. Routine dental antibiotics are **not** advised. Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos while open."
       },
       {
        "text": "**After a device:** Ask your heart doctor and dentist about invasive dental work for the **first 6 months**. Once healed, risk returns to normal."
       },
       {
        "text": "**Endocarditis warning signs:** Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*."
       },
       {
        "text": "**Urgent check:** Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work."
       },
       {
        "text": "**UK support:** Contact **Bliss** (UK premature baby charity), **British Heart Foundation** (0808 802 1234), or **Children's Heart Federation** (0300 561 0065). **Tiny Tickers** offers online parent support (enquiries 0300 102 1508; WhatsApp 07853 010029, no medical advice)."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-065",
     "uk-066",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-007",
     "uk-067",
     "uk-010",
     "uk-013",
     "uk-068",
     "uk-069",
     "uk-070",
     "uk-071",
     "uk-072",
     "uk-036",
     "uk-035",
     "uk-024",
     "uk-073",
     "bhf-pda",
     "uk-041",
     "uk-074",
     "uk-045",
     "uk-075",
     "uk-076"
    ]
   }
  ],
  "questions": [
   "Has the scan confirmed the rest of our baby's heart is normal?",
   "How big is the PDA, and is it affecting breathing, feeding, or growth?",
   "For a premature baby: do you advise watching for now, or ibuprofen or paracetamol?",
   "For a full-term baby or child: do you advise monitoring, keyhole closure, or surgery?",
   "If we go home with an open duct, what signs mean we should call?",
   "Does our child need dental checks or antibiotics, and when can clinic visits stop?"
  ],
  "sourceIds": [
   "uk-065",
   "uk-066",
   "uk-016",
   "uk-015",
   "uk-017",
   "uk-018",
   "uk-019",
   "uk-001",
   "uk-002",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-007",
   "uk-067",
   "uk-010",
   "uk-013",
   "uk-068",
   "uk-069",
   "uk-070",
   "uk-071",
   "uk-072",
   "uk-036",
   "uk-035",
   "uk-024",
   "uk-073",
   "bhf-pda",
   "uk-041",
   "uk-074",
   "uk-045",
   "uk-075",
   "uk-076"
  ],
  "checked": "2026-12-29",
  "related": [
   "coarctation",
   "hlhs"
  ]
 },
 {
  "id": "avsd",
  "title": "Atrioventricular septal defect (AVSD)",
  "summary": "A difference in the centre of the heart involving the separating walls and middle valves. Care depends on whether it is partial or complete and whether both lower chambers are balanced.",
  "synonyms": [
   "AVSD",
   "atrioventricular canal",
   "endocardial cushion defect",
   "hole",
   "holes",
   "hole in the heart",
   "partial AVSD",
   "complete AVSD"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "avsd",
   "AVSD",
   "atrioventricular canal",
   "endocardial cushion defect",
   "hole",
   "holes",
   "hole in the heart",
   "partial AVSD",
   "complete AVSD"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "Atrioventricular Septal Defect (AVSD) happens when the central wall and valves do not form fully early in pregnancy. Nothing you did caused it. Worldwide studies suggest around 3 in 10,000 babies (3% to 4% of heart conditions).",
     "Normally, a wall divides left from right, and two valves guide blood into the lower chambers (ventricles). In AVSD, oxygen-rich blood crosses to the lungs and leaking valves strain the heart."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "**Atrioventricular Septal Defect (AVSD)** happens when the central wall and valves do not form fully early in pregnancy. Nothing you did caused it. Worldwide studies suggest around 3 in 10,000 babies (3% to 4% of heart conditions)."
     },
     {
      "type": "paragraph",
      "text": "Normally, a wall divides left from right, and two valves guide blood into the lower chambers (**ventricles**). In AVSD, oxygen-rich blood crosses to the lungs and leaking valves strain the heart."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-067",
     "uk-077",
     "uk-007",
     "uk-078",
     "uk-010",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-079",
     "gosh-sv",
     "uk-020",
     "uk-080",
     "uk-058",
     "uk-059",
     "uk-070",
     "uk-036",
     "uk-035",
     "uk-024",
     "uk-081",
     "uk-082",
     "uk-025",
     "uk-083",
     "uk-084",
     "uk-085",
     "bhf-avsd",
     "uk-041",
     "uk-086",
     "uk-043",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047"
    ]
   },
   {
    "id": "difference",
    "title": "Types of AVSD",
    "paragraphs": [
     "Complete AVSD: Upper and lower holes plus one shared central valve. High-pressure extra blood enters the lungs, and the valve often leaks.",
     "Partial AVSD: Upper hole and two separate valve openings; the left valve has a split (cleft) that leaks.",
     "Transitional AVSD: Between partial and complete — upper hole, valve changes, and small lower hole.",
     "Balanced and unbalanced AVSD.",
     "Balanced AVSD: Both lower chambers (ventricles) are well sized for a two-pump repair.",
     "Unbalanced AVSD: One ventricle is smaller, or the valve leans across. UK single-ventricle (one-pump) teams plan staged care.",
     "AVSD and Down's syndrome.",
     "Around half (40% to 60%) of babies who have Down's syndrome have a heart condition, most often AVSD; many babies with AVSD do not. Unrepaired complete AVSD raises lung pressure sooner in Down's syndrome, so timely surgery protects the lungs."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Complete AVSD:** Upper and lower holes plus **one shared central valve**. High-pressure extra blood enters the lungs, and the valve often leaks."
       },
       {
        "text": "**Partial AVSD:** Upper hole and **two separate valve openings**; the left valve has a split (cleft) that leaks."
       },
       {
        "text": "**Transitional AVSD:** Between partial and complete — upper hole, valve changes, and small lower hole."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Balanced and unbalanced AVSD"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Balanced AVSD:** Both lower chambers (**ventricles**) are well sized for a two-pump repair."
       },
       {
        "text": "**Unbalanced AVSD:** One **ventricle** is smaller, or the valve leans across. UK **single-ventricle** (one-pump) teams plan staged care."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "AVSD and Down's syndrome"
     },
     {
      "type": "paragraph",
      "text": "Around half (40% to 60%) of babies who have **Down's syndrome** have a heart condition, most often AVSD; many babies with AVSD do **not**. Unrepaired complete AVSD raises lung pressure sooner in Down's syndrome, so timely surgery protects the lungs."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-067",
     "uk-077",
     "uk-007",
     "uk-078",
     "uk-010",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-079",
     "gosh-sv",
     "uk-020",
     "uk-080",
     "uk-058",
     "uk-059",
     "uk-070",
     "uk-036",
     "uk-035",
     "uk-024",
     "uk-081",
     "uk-082",
     "uk-025",
     "uk-083",
     "uk-084",
     "uk-085",
     "bhf-avsd",
     "uk-041",
     "uk-086",
     "uk-043",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "Before birth and specialist pregnancy support.",
     "The NHS 20-week scan spots most complete AVSDs; partial AVSDs are often found later.",
     "If suspected, a specialist NHS fetal cardiology clinic (unborn-baby heart team) does a womb scan, explains anatomy, offers genetic testing, and plans birth.",
     "Unexpected scan news feels overwhelming. Impartial UK support comes from ARC (Antenatal Results and Choices) (020 7713 7486; text 07908 683004). Tiny Tickers offers free online parent-to-be peer support (enquiries 0300 102 1508, no medical advice).",
     "After birth and newborn heart screening.",
     "Routine checks: Babies have heart checks within 72 hours and at 6 to 8 weeks. Most UK maternity units offer light-sensor oxygen checks (pulse oximetry), though not mandated UK-wide. Normal oxygen does not rule out AVSD.",
     "Babies who have Down's syndrome: Under UK guidance, a senior children's doctor reviews every baby within 24 hours.",
     "Early heart scan: Every baby who has Down's syndrome needs a painless echocardiogram (heart ultrasound) within 6 weeks (sooner if unwell), even after normal checks. High newborn lung pressure can hide a heart murmur (whooshing sound).",
     "Confirming AVSD: An echocardiogram confirms type, valve leak, and chamber size, with an ECG (heart trace) or chest X-ray."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Before birth and specialist pregnancy support"
     },
     {
      "type": "paragraph",
      "text": "The **NHS 20-week scan** spots most complete AVSDs; partial AVSDs are often found later."
     },
     {
      "type": "paragraph",
      "text": "If suspected, a specialist NHS **fetal cardiology clinic** (unborn-baby heart team) does a womb scan, explains anatomy, offers genetic testing, and plans birth."
     },
     {
      "type": "paragraph",
      "text": "Unexpected scan news feels overwhelming. Impartial UK support comes from **ARC (Antenatal Results and Choices)** (020 7713 7486; text 07908 683004). **Tiny Tickers** offers free online parent-to-be peer support (enquiries 0300 102 1508, no medical advice)."
     },
     {
      "type": "subheading",
      "text": "After birth and newborn heart screening"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Routine checks:** Babies have heart checks within **72 hours** and at **6 to 8 weeks**. Most UK maternity units offer light-sensor oxygen checks (**pulse oximetry**), though not mandated UK-wide. Normal oxygen does not rule out AVSD."
       },
       {
        "text": "**Babies who have Down's syndrome:** Under UK guidance, a senior children's doctor reviews every baby **within 24 hours**."
       },
       {
        "text": "**Early heart scan:** Every baby who has Down's syndrome needs a painless **echocardiogram** (heart ultrasound) **within 6 weeks** (sooner if unwell), even after normal checks. High newborn lung pressure can hide a **heart murmur** (whooshing sound)."
       },
       {
        "text": "**Confirming AVSD:** An **echocardiogram** confirms type, valve leak, and chamber size, with an **ECG** (heart trace) or chest X-ray."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-067",
     "uk-077",
     "uk-007",
     "uk-078",
     "uk-010",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-079",
     "gosh-sv",
     "uk-020",
     "uk-080",
     "uk-058",
     "uk-059",
     "uk-070",
     "uk-036",
     "uk-035",
     "uk-024",
     "uk-081",
     "uk-082",
     "uk-025",
     "uk-083",
     "uk-084",
     "uk-085",
     "bhf-avsd",
     "uk-041",
     "uk-086",
     "uk-043",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Signs in complete and partial AVSD.",
     "Complete AVSD: Babies seem well at birth, then show signs over the first weeks to a month as lung pressure falls. Watch for fast breathing, feeding sweats or tiring, slow weight gain, chest infections, or bluish/greyish colour.",
     "Partial AVSD: Often no symptoms early on beyond a murmur. Older children may tire in play, feel breathless, grow slowly, or notice fluttering heartbeats.",
     "Who to contact in the UK.",
     "In hospital, tell your nurse or doctor straight away. At home:",
     "Cardiac liaison nurse: Call for slower feeds, feeding sweats, slow weight gain, fewer wet nappies, or medicine questions.",
     "Urgent GP or NHS 111: Use GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or a care plan. In Northern Ireland, use GP, GP out-of-hours, or Phone First (no 111).",
     "Call 999 straight away (do not drive to A&E) if your child:",
     "Turns blue, grey, or very pale (on brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids)",
     "Struggles to breathe or has long pauses",
     "Has chest pain, dizziness, confusion, or unusual drowsiness",
     "Has a very fast or irregular heartbeat, or becomes limp or unresponsive"
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Signs in complete and partial AVSD"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Complete AVSD:** Babies seem well at birth, then show signs over the **first weeks to a month** as lung pressure falls. Watch for fast breathing, feeding sweats or tiring, slow weight gain, chest infections, or bluish/greyish colour."
       },
       {
        "text": "**Partial AVSD:** Often **no symptoms** early on beyond a murmur. Older children may tire in play, feel breathless, grow slowly, or notice fluttering heartbeats."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, tell your nurse or doctor straight away. At home:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse:** Call for slower feeds, feeding sweats, slow weight gain, fewer wet nappies, or medicine questions."
       },
       {
        "text": "**Urgent GP or NHS 111:** Use GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or a care plan. In **Northern Ireland**, use GP, **GP out-of-hours**, or **Phone First** (no 111)."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Call 999 straight away (do not drive to A&E)** if your child:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Turns blue, grey, or very pale *(on **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids)*"
       },
       {
        "text": "Struggles to breathe or has long pauses"
       },
       {
        "text": "Has chest pain, dizziness, confusion, or unusual drowsiness"
       },
       {
        "text": "Has a very fast or irregular heartbeat, or becomes limp or unresponsive"
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-067",
     "uk-077",
     "uk-007",
     "uk-078",
     "uk-010",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-079",
     "gosh-sv",
     "uk-020",
     "uk-080",
     "uk-058",
     "uk-059",
     "uk-070",
     "uk-036",
     "uk-035",
     "uk-024",
     "uk-081",
     "uk-082",
     "uk-025",
     "uk-083",
     "uk-084",
     "uk-085",
     "bhf-avsd",
     "uk-041",
     "uk-086",
     "uk-043",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Medicines and feeding support before surgery.",
     "Medicines cannot close AVSD, but ease breathing and aid growth:",
     "Medicines helping kidneys clear extra fluid (diuretics), like furosemide and spironolactone.",
     "Medicines relaxing blood vessels (ACE inhibitors), like captopril.",
     "Check liquid strength on repeat bottles; ask before giving ibuprofen.",
     "Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.",
     "A children's heart dietitian and cardiac liaison nurse help with fortified, smaller feeds. If needed, a soft, temporary nasogastric (NG) feeding tube (nose to tummy) aids growth.",
     "Heart surgery and typical UK timing.",
     "AVSD cannot close naturally or by keyhole catheter. It needs open-heart surgery on a heart-lung bypass machine (leaving a central chest scar) to patch the holes and rebuild separate valves.",
     "Complete AVSD: Usually repaired at 3 to 6 months (sooner if severe) to protect lungs. Hospital stay is often 10 to 12 days (1 to 2 in intensive care).",
     "Partial AVSD: Usually repaired at 2 to 5 years, or sooner if the left valve leaks.",
     "Other pathways: Small or complex babies may first have a temporary pulmonary artery band around the lung artery to slow lung flow until repair. Babies with unbalanced AVSD follow a staged single-ventricle (one-pump) plan."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Medicines and feeding support before surgery"
     },
     {
      "type": "paragraph",
      "text": "Medicines cannot close AVSD, but ease breathing and aid growth:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Medicines helping kidneys clear extra fluid (**diuretics**), like **furosemide** and **spironolactone**."
       },
       {
        "text": "Medicines relaxing blood vessels (**ACE inhibitors**), like **captopril**."
       },
       {
        "text": "Check liquid strength on repeat bottles; ask before giving ibuprofen."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.**"
     },
     {
      "type": "paragraph",
      "text": "A **children's heart dietitian** and **cardiac liaison nurse** help with fortified, smaller feeds. If needed, a soft, temporary **nasogastric (NG) feeding tube** (nose to tummy) aids growth."
     },
     {
      "type": "subheading",
      "text": "Heart surgery and typical UK timing"
     },
     {
      "type": "paragraph",
      "text": "AVSD cannot close naturally or by keyhole catheter. It needs **open-heart surgery** on a **heart-lung bypass machine** (leaving a central chest scar) to patch the holes and rebuild separate valves."
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Complete AVSD:** Usually repaired at **3 to 6 months** (sooner if severe) to protect lungs. Hospital stay is often **10 to 12 days** (1 to 2 in intensive care)."
       },
       {
        "text": "**Partial AVSD:** Usually repaired at **2 to 5 years**, or sooner if the left valve leaks."
       },
       {
        "text": "**Other pathways:** Small or complex babies may first have a temporary **pulmonary artery band** around the lung artery to slow lung flow until repair. Babies with **unbalanced AVSD** follow a staged **single-ventricle** (one-pump) plan."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-067",
     "uk-077",
     "uk-007",
     "uk-078",
     "uk-010",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-079",
     "gosh-sv",
     "uk-020",
     "uk-080",
     "uk-058",
     "uk-059",
     "uk-070",
     "uk-036",
     "uk-035",
     "uk-024",
     "uk-081",
     "uk-082",
     "uk-025",
     "uk-083",
     "uk-084",
     "uk-085",
     "bhf-avsd",
     "uk-041",
     "uk-086",
     "uk-043",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Lifelong follow-up: Children need lifelong heart checks, even when well, for left-valve leaks, narrowing below the body valve, and rhythm. Some later need valve surgery or a pacemaker (device keeping the heartbeat steady).",
     "Adult care: Moving to adult congenital heart disease (ACHD) clinics starts around ages 12 to 14 (by 13 or 14 under UK guidance). Transfer finishes by 16 to 18. Everyone who has Down's syndrome aged 14+ gets a free NHS Annual Health Check.",
     "Play and pregnancy: Most children enjoy play, PE, and sport (limits are individual). Adults planning pregnancy need pre-pregnancy ACHD review and a womb heart scan (fetal echocardiogram).",
     "Teeth and infection: Repaired AVSD needs lifelong infective endocarditis (rare heart-lining infection) awareness. Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos. Some valve repairs need dental antibiotics — ask your heart doctor (cardiologist).",
     "Endocarditis warning signs: Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots (less obvious on brown or black skin).",
     "Urgent check: Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work.",
     "UK support: Contact British Heart Foundation (0808 802 1234), Children's Heart Federation (0300 561 0065), or Down's Syndrome Association UK (0333 1212 300). Also contact ARC (020 7713 7486), Tiny Tickers (online support; enquiries 0300 102 1508), and Somerville Heart Foundation (0300 015 1998, teenagers and adults)."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Lifelong follow-up:** Children need **lifelong heart checks**, even when well, for left-valve leaks, narrowing below the body valve, and rhythm. Some later need valve surgery or a **pacemaker** (device keeping the heartbeat steady)."
       },
       {
        "text": "**Adult care:** Moving to **adult congenital heart disease (ACHD)** clinics starts around **ages 12 to 14** (by 13 or 14 under UK guidance). Transfer finishes by **16 to 18**. Everyone who has Down's syndrome aged **14+** gets a **free NHS Annual Health Check**."
       },
       {
        "text": "**Play and pregnancy:** Most children enjoy play, PE, and sport (limits are individual). Adults planning pregnancy need pre-pregnancy ACHD review and a womb heart scan (**fetal echocardiogram**)."
       },
       {
        "text": "**Teeth and infection:** Repaired AVSD needs lifelong **infective endocarditis** (rare heart-lining infection) awareness. Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos. Some valve repairs need dental antibiotics — **ask your heart doctor (cardiologist)**."
       },
       {
        "text": "**Endocarditis warning signs:** Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*."
       },
       {
        "text": "**Urgent check:** Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work."
       },
       {
        "text": "**UK support:** Contact **British Heart Foundation** (0808 802 1234), **Children's Heart Federation** (0300 561 0065), or **Down's Syndrome Association UK** (0333 1212 300). Also contact **ARC** (020 7713 7486), **Tiny Tickers** (online support; enquiries 0300 102 1508), and **Somerville Heart Foundation** (0300 015 1998, teenagers and adults)."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-067",
     "uk-077",
     "uk-007",
     "uk-078",
     "uk-010",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-079",
     "gosh-sv",
     "uk-020",
     "uk-080",
     "uk-058",
     "uk-059",
     "uk-070",
     "uk-036",
     "uk-035",
     "uk-024",
     "uk-081",
     "uk-082",
     "uk-025",
     "uk-083",
     "uk-084",
     "uk-085",
     "bhf-avsd",
     "uk-041",
     "uk-086",
     "uk-043",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047"
    ]
   }
  ],
  "questions": [
   "Does our child have complete, partial, or transitional AVSD — and are both lower chambers balanced?",
   "If our baby has Down's syndrome, when will the first heart scan happen?",
   "Does our baby need medicines or feeding support to grow well before surgery?",
   "When do you expect to plan heart surgery, and how long is the usual hospital stay?",
   "What will lifelong heart check-ups watch for after surgery?",
   "Does our child's valve repair mean they need dental antibiotics, and what infection signs matter?"
  ],
  "sourceIds": [
   "uk-001",
   "uk-002",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-067",
   "uk-077",
   "uk-007",
   "uk-078",
   "uk-010",
   "uk-013",
   "uk-016",
   "uk-015",
   "uk-017",
   "uk-018",
   "uk-019",
   "uk-079",
   "gosh-sv",
   "uk-020",
   "uk-080",
   "uk-058",
   "uk-059",
   "uk-070",
   "uk-036",
   "uk-035",
   "uk-024",
   "uk-081",
   "uk-082",
   "uk-025",
   "uk-083",
   "uk-084",
   "uk-085",
   "bhf-avsd",
   "uk-041",
   "uk-086",
   "uk-043",
   "uk-087",
   "uk-088",
   "uk-045",
   "uk-046",
   "uk-047"
  ],
  "checked": "2026-12-29",
  "related": [
   "asd",
   "vsd",
   "single-ventricle"
  ]
 },
 {
  "id": "pulmonary-stenosis",
  "title": "Pulmonary stenosis",
  "summary": "A narrowing at or near the valve carrying blood from the right pumping chamber to the lungs. Mild narrowing is often monitored; moderate or severe narrowing is usually treated with a keyhole balloon.",
  "synonyms": [
   "PS",
   "PVS",
   "pulmonary valve stenosis",
   "balloon valvuloplasty"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "pulmonary-stenosis",
   "PS",
   "PVS",
   "pulmonary valve stenosis",
   "balloon valvuloplasty"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "Pulmonary stenosis (PS) — or pulmonary valve stenosis — narrows the route taking oxygen-poor blood to the lungs. The lower right chamber (right ventricle) pumps blood through the pulmonary valve into the pulmonary artery (lung vessel).",
     "A tighter opening makes the right ventricle work harder, thickening its wall. Mild narrowing rarely causes trouble; severe narrowing limits lung flow.",
     "It forms early in pregnancy; nothing you did caused it. Around 8 in 1,000 babies in England have a heart condition. Worldwide, 5 to 6 in 10,000 have PS (around 6%, or 1 in 16, of heart conditions)."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "**Pulmonary stenosis (PS)** — or **pulmonary valve stenosis** — narrows the route taking oxygen-poor blood to the lungs. The lower right chamber (**right ventricle**) pumps blood through the **pulmonary valve** into the **pulmonary artery** (lung vessel)."
     },
     {
      "type": "paragraph",
      "text": "A tighter opening makes the right ventricle work harder, thickening its wall. Mild narrowing rarely causes trouble; severe narrowing limits lung flow."
     },
     {
      "type": "paragraph",
      "text": "It forms early in pregnancy; nothing you did caused it. Around 8 in 1,000 babies in England have a heart condition. Worldwide, 5 to 6 in 10,000 have PS (around 6%, or 1 in 16, of heart conditions)."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-067",
     "uk-089",
     "uk-008",
     "uk-090",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-091",
     "uk-092",
     "uk-093",
     "uk-094",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-096",
     "uk-097",
     "uk-098",
     "uk-099",
     "uk-100",
     "uk-034",
     "uk-061",
     "uk-035",
     "uk-060",
     "uk-070",
     "uk-032",
     "uk-101",
     "uk-102",
     "uk-036",
     "uk-037",
     "uk-103",
     "uk-039",
     "uk-041",
     "chf-ps",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-104",
     "uk-105",
     "uk-106",
     "uk-107",
     "uk-047",
     "uk-108"
    ]
   },
   {
    "id": "difference",
    "title": "Types of pulmonary stenosis",
    "paragraphs": [
     "At the valve (valvar — most common): Usually a dome-shaped valve with joined flaps; rarely thick and stiff (dysplastic).",
     "Below the valve (subvalvar): Thick muscle or ridges inside the right ventricle.",
     "Above the valve (supravalvar and branches): Narrowing in the lung artery or its branches.",
     "Linked genetic conditions.",
     "Most children have no genetic syndrome; teams offer testing if other features appear. Noonan syndrome links with stiff valves. Williams and Alagille syndromes link with narrow lung branches (often improving with age in Williams syndrome)."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**At the valve (valvar — most common):** Usually a dome-shaped valve with joined flaps; rarely thick and stiff (**dysplastic**)."
       },
       {
        "text": "**Below the valve (subvalvar):** Thick muscle or ridges inside the right ventricle."
       },
       {
        "text": "**Above the valve (supravalvar and branches):** Narrowing in the lung artery or its branches."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Linked genetic conditions"
     },
     {
      "type": "paragraph",
      "text": "Most children have no genetic syndrome; teams offer testing if other features appear. **Noonan syndrome** links with stiff valves. **Williams** and **Alagille syndromes** link with narrow lung branches (often improving with age in Williams syndrome)."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-067",
     "uk-089",
     "uk-008",
     "uk-090",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-091",
     "uk-092",
     "uk-093",
     "uk-094",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-096",
     "uk-097",
     "uk-098",
     "uk-099",
     "uk-100",
     "uk-034",
     "uk-061",
     "uk-035",
     "uk-060",
     "uk-070",
     "uk-032",
     "uk-101",
     "uk-102",
     "uk-036",
     "uk-037",
     "uk-103",
     "uk-039",
     "uk-041",
     "chf-ps",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-104",
     "uk-105",
     "uk-106",
     "uk-107",
     "uk-047",
     "uk-108"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "The NHS 20-week scan: Offered at 18 to 21 weeks. Severe cases need fetal cardiology (unborn-baby heart) checks and a fetal echocardiogram (womb scan); mild cases are often unseen before birth.",
     "Routine newborn checks: Offered within 72 hours and at 6 to 8 weeks. Most are found via a heart murmur (whooshing sound), though unwell newborns may have none.",
     "Pulse oximetry: A painless oxygen sensor offered in most UK units (not mandatory UK-wide). It helps spot critical cases; mild cases have normal oxygen.",
     "Heart clinic tests: Confirmed by echocardiogram (heart ultrasound), plus ECG (rhythm test), chest X-ray, cardiac MRI (magnetic scan), or CT (X-ray) scan."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**The NHS 20-week scan:** Offered at **18 to 21 weeks**. Severe cases need **fetal cardiology** (unborn-baby heart) checks and a **fetal echocardiogram** (womb scan); mild cases are often unseen before birth."
       },
       {
        "text": "**Routine newborn checks:** Offered within **72 hours** and at **6 to 8 weeks**. Most are found via a **heart murmur** (whooshing sound), though unwell newborns may have none."
       },
       {
        "text": "**Pulse oximetry:** A painless oxygen sensor offered in most UK units (not mandatory UK-wide). It helps spot critical cases; mild cases have normal oxygen."
       },
       {
        "text": "**Heart clinic tests:** Confirmed by **echocardiogram** (heart ultrasound), plus **ECG** (rhythm test), chest X-ray, **cardiac MRI** (magnetic scan), or **CT** (X-ray) scan."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-067",
     "uk-089",
     "uk-008",
     "uk-090",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-091",
     "uk-092",
     "uk-093",
     "uk-094",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-096",
     "uk-097",
     "uk-098",
     "uk-099",
     "uk-100",
     "uk-034",
     "uk-061",
     "uk-035",
     "uk-060",
     "uk-070",
     "uk-032",
     "uk-101",
     "uk-102",
     "uk-036",
     "uk-037",
     "uk-103",
     "uk-039",
     "uk-041",
     "chf-ps",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-104",
     "uk-105",
     "uk-106",
     "uk-107",
     "uk-047",
     "uk-108"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Mild, moderate, and severe narrowing in children.",
     "Children with mild or moderate narrowing usually have no symptoms and grow normally. Severe narrowing can cause tiring during feeds or play, breathlessness, chest pain, dizziness, fainting, or leg or tummy puffiness.",
     "Critical pulmonary stenosis in newborn babies.",
     "In critical newborn cases, the valve is almost shut. A temporary vessel — the ductus arteriosus (arterial duct) — keeps blood reaching the lungs. When it closes in early days or weeks, a baby can collapse fast at home (call 999 for the signs below).",
     "Who to contact in the UK.",
     "In hospital, tell staff straight away. At home:",
     "Cardiac liaison nurse: Call for slower feeds, tiring more, slow weight gain, fewer wet nappies, or medicine questions.",
     "Urgent GP or 111: Use GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or a care plan. In Northern Ireland, use GP, GP out-of-hours, or Phone First (no 111).",
     "Call 999 straight away (do not drive to A&E) if your child: Turns blue, grey, pale, or mottled (on brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids) Struggles to breathe, breathes very fast, or has pauses Has cold hands and feet, refuses feeds, or becomes drowsy, limp, floppy, or unresponsive Has chest pain, dizziness, fainting during activity, or a fast or irregular heartbeat"
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Mild, moderate, and severe narrowing in children"
     },
     {
      "type": "paragraph",
      "text": "Children with **mild or moderate** narrowing usually have **no symptoms** and grow normally. **Severe** narrowing can cause tiring during feeds or play, breathlessness, chest pain, dizziness, fainting, or leg or tummy puffiness."
     },
     {
      "type": "subheading",
      "text": "Critical pulmonary stenosis in newborn babies"
     },
     {
      "type": "paragraph",
      "text": "In **critical** newborn cases, the valve is almost shut. A temporary vessel — the **ductus arteriosus** (arterial duct) — keeps blood reaching the lungs. When it closes in early days or weeks, a baby can collapse fast at home (call **999** for the signs below)."
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, tell staff straight away. At home:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse:** Call for slower feeds, tiring more, slow weight gain, fewer wet nappies, or medicine questions."
       },
       {
        "text": "**Urgent GP or 111:** Use GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or a care plan. In **Northern Ireland**, use GP, **GP out-of-hours**, or **Phone First** (no 111)."
       },
       {
        "text": "**Call 999 straight away (do not drive to A&E)** if your child:",
        "subItems": [
         "Turns blue, grey, pale, or mottled *(on **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids)*",
         "Struggles to breathe, breathes very fast, or has pauses",
         "Has cold hands and feet, refuses feeds, or becomes drowsy, limp, floppy, or unresponsive",
         "Has chest pain, dizziness, fainting during activity, or a fast or irregular heartbeat"
        ]
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-067",
     "uk-089",
     "uk-008",
     "uk-090",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-091",
     "uk-092",
     "uk-093",
     "uk-094",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-096",
     "uk-097",
     "uk-098",
     "uk-099",
     "uk-100",
     "uk-034",
     "uk-061",
     "uk-035",
     "uk-060",
     "uk-070",
     "uk-032",
     "uk-101",
     "uk-102",
     "uk-036",
     "uk-037",
     "uk-103",
     "uk-039",
     "uk-041",
     "chf-ps",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-104",
     "uk-105",
     "uk-106",
     "uk-107",
     "uk-047",
     "uk-108"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Monitoring mild pulmonary stenosis.",
     "Mild narrowing is usually stable and often improves with growth; most children never need treatment. Clinics check babies under 2 every 6 months with echocardiogram and ECG, then every 1 to 2 years.",
     "Keyhole balloon stretching (balloon valvuloplasty).",
     "First-line UK care for moderate or severe valve narrowing is keyhole balloon pulmonary valvuloplasty at a specialist centre. Under general anaesthetic, a thin tube (catheter) travels from a leg-top vein (groin) to the valve. A tiny balloon stretches it open, leaving no chest scar. Most go home that day or after 1 to 2 nights; thick muscle below the valve can take weeks to relax.",
     "Urgent care for newborn babies with critical pulmonary stenosis.",
     "Critical newborns need urgent care and prostaglandin (often called Prostin) via an intravenous (into a vein) drip to keep the duct open. Once stable, most have balloon stretching in week one. Rarely, babies need surgery, a duct mesh tube (stent), or surgical tube (shunt).",
     "Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.",
     "Open-heart surgery.",
     "Surgery is rarely needed for typical valves. It helps stiff valves (often in Noonan syndrome) or narrowing below or above the valve. Using a heart-lung bypass machine (central chest scar), surgeons open the valve, trim muscle, or add a patch. Stay is usually 5 to 7 days."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Monitoring mild pulmonary stenosis"
     },
     {
      "type": "paragraph",
      "text": "Mild narrowing is usually stable and often improves with growth; most children never need treatment. Clinics check babies under 2 every **6 months** with echocardiogram and ECG, then every **1 to 2 years**."
     },
     {
      "type": "subheading",
      "text": "Keyhole balloon stretching (balloon valvuloplasty)"
     },
     {
      "type": "paragraph",
      "text": "First-line UK care for moderate or severe valve narrowing is keyhole **balloon pulmonary valvuloplasty** at a specialist centre. Under **general anaesthetic**, a thin tube (**catheter**) travels from a leg-top vein (**groin**) to the valve. A tiny balloon stretches it open, leaving no chest scar. Most go home that day or after **1 to 2 nights**; thick muscle below the valve can take weeks to relax."
     },
     {
      "type": "subheading",
      "text": "Urgent care for newborn babies with critical pulmonary stenosis"
     },
     {
      "type": "paragraph",
      "text": "Critical newborns need urgent care and **prostaglandin (often called Prostin)** via an **intravenous (into a vein)** drip to keep the duct open. Once stable, most have balloon stretching in **week one**. Rarely, babies need surgery, a duct mesh tube (**stent**), or surgical tube (**shunt**)."
     },
     {
      "type": "paragraph",
      "text": "**Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.**"
     },
     {
      "type": "subheading",
      "text": "Open-heart surgery"
     },
     {
      "type": "paragraph",
      "text": "Surgery is rarely needed for typical valves. It helps stiff valves (often in Noonan syndrome) or narrowing below or above the valve. Using a **heart-lung bypass machine** (central chest scar), surgeons open the valve, trim muscle, or add a patch. Stay is usually **5 to 7 days**."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-067",
     "uk-089",
     "uk-008",
     "uk-090",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-091",
     "uk-092",
     "uk-093",
     "uk-094",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-096",
     "uk-097",
     "uk-098",
     "uk-099",
     "uk-100",
     "uk-034",
     "uk-061",
     "uk-035",
     "uk-060",
     "uk-070",
     "uk-032",
     "uk-101",
     "uk-102",
     "uk-036",
     "uk-037",
     "uk-103",
     "uk-039",
     "uk-041",
     "chf-ps",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-104",
     "uk-105",
     "uk-106",
     "uk-107",
     "uk-047",
     "uk-108"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Most children with mild or treated PS live full, active lives.",
     "Valve leaks: After treatment, the valve rarely seals tightly, causing backflow (pulmonary regurgitation). Mild to moderate leaks are well tolerated. Clinics review at 3 months, then every 1 to 2 years, using cardiac MRI if leaks grow.",
     "Re-narrowing and later valves: Narrowing occasionally returns (restenosis) and can often be stretched again. If severe leaks stretch the right chamber later, a pulmonary valve replacement helps. Options are keyhole (transcatheter via a groin vein, 1 to 2 days) or surgical (about 1 week).",
     "Adult care: Some teenagers with mild narrowing are discharged; treated children stay on follow-up. Moving to adult congenital heart disease (ACHD) clinics starts around ages 12 to 14 (by 13 or 14 under UK guidance). Young people transfer at 16 to 18.",
     "Play and pregnancy: Mild or treated cases usually have no limits on PE, swimming, or sport. Untreated moderate or severe cases need cardiologist (heart doctor) advice. Pregnancy is usually well tolerated after ACHD review.",
     "Teeth and infection: Native narrowing and leaks after balloon stretching have very low infective endocarditis (heart-lining infection) risk; routine dental antibiotics are not needed. Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos.",
     "When antibiotics apply: Lifelong dental antibiotics apply for a replacement valve (keyhole or surgical), or surgical valve repair using artificial material. They also apply for untreated low oxygen, shunts, or conduits (donor or artificial tubes) — ask your cardiologist and dentist.",
     "Endocarditis warning signs: Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots (less obvious on brown or black skin).",
     "Urgent check: Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work.",
     "UK support: Call British Heart Foundation (0808 802 1234), Children's Heart Federation (0300 561 0065), or Somerville Heart Foundation (0300 015 1998). Tiny Tickers offers online peer support (0300 102 1508; WhatsApp 07853 010029; non-medical).",
     "Genetic support: Contact Noonan Syndrome Association (online), Williams Syndrome Foundation (020 8567 1374), or Liver UK (0800 652 7330, nurse-led helpline for Alagille syndrome)."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Most children with mild or treated PS live full, active lives."
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Valve leaks:** After treatment, the valve rarely seals tightly, causing backflow (**pulmonary regurgitation**). Mild to moderate leaks are well tolerated. Clinics review at **3 months**, then every **1 to 2 years**, using **cardiac MRI** if leaks grow."
       },
       {
        "text": "**Re-narrowing and later valves:** Narrowing occasionally returns (**restenosis**) and can often be stretched again. If severe leaks stretch the right chamber later, a **pulmonary valve replacement** helps. Options are keyhole (**transcatheter** via a groin vein, **1 to 2 days**) or surgical (**about 1 week**)."
       },
       {
        "text": "**Adult care:** Some teenagers with mild narrowing are discharged; treated children stay on follow-up. Moving to **adult congenital heart disease (ACHD)** clinics starts around **ages 12 to 14** (by 13 or 14 under UK guidance). Young people transfer at **16 to 18**."
       },
       {
        "text": "**Play and pregnancy:** Mild or treated cases usually have **no limits** on PE, swimming, or sport. Untreated moderate or severe cases need **cardiologist** (heart doctor) advice. Pregnancy is usually well tolerated after ACHD review."
       },
       {
        "text": "**Teeth and infection:** Native narrowing and leaks after balloon stretching have very low **infective endocarditis** (heart-lining infection) risk; routine dental antibiotics are **not** needed. Brush twice daily, see an NHS dentist every **6 to 12 months**, and avoid piercings or tattoos."
       },
       {
        "text": "**When antibiotics apply:** Lifelong dental antibiotics apply for a **replacement valve** (keyhole or surgical), or **surgical valve repair using artificial material**. They also apply for **untreated low oxygen**, **shunts**, or **conduits** (donor or artificial tubes) — ask your cardiologist and dentist."
       },
       {
        "text": "**Endocarditis warning signs:** Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*."
       },
       {
        "text": "**Urgent check:** Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work."
       },
       {
        "text": "**UK support:** Call **British Heart Foundation** (0808 802 1234), **Children's Heart Federation** (0300 561 0065), or **Somerville Heart Foundation** (0300 015 1998). **Tiny Tickers** offers online peer support (0300 102 1508; WhatsApp 07853 010029; non-medical)."
       },
       {
        "text": "**Genetic support:** Contact **Noonan Syndrome Association** (online), **Williams Syndrome Foundation** (020 8567 1374), or **Liver UK** (0800 652 7330, nurse-led helpline for Alagille syndrome)."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-067",
     "uk-089",
     "uk-008",
     "uk-090",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-091",
     "uk-092",
     "uk-093",
     "uk-094",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-096",
     "uk-097",
     "uk-098",
     "uk-099",
     "uk-100",
     "uk-034",
     "uk-061",
     "uk-035",
     "uk-060",
     "uk-070",
     "uk-032",
     "uk-101",
     "uk-102",
     "uk-036",
     "uk-037",
     "uk-103",
     "uk-039",
     "uk-041",
     "chf-ps",
     "uk-044",
     "uk-045",
     "uk-046",
     "uk-104",
     "uk-105",
     "uk-106",
     "uk-107",
     "uk-047",
     "uk-108"
    ]
   }
  ],
  "questions": [
   "Where is the narrowing (at, below, or above the pulmonary valve), and is it mild, moderate, or severe?",
   "How is the right pumping chamber coping, and how often will our child need heart scans?",
   "Could our child's pulmonary stenosis be linked to a genetic condition, or need genetic testing?",
   "What warning signs should make us call our cardiac liaison nurse, urgent help, or 999 straight away?",
   "If treatment is needed, is keyhole balloon stretching suitable for our child's valve, or might surgery be needed?",
   "What activity advice, dental precautions, and long-term checks for valve leakage apply as our child grows?"
  ],
  "sourceIds": [
   "uk-001",
   "uk-002",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-006",
   "uk-007",
   "uk-067",
   "uk-089",
   "uk-008",
   "uk-090",
   "uk-009",
   "uk-010",
   "uk-011",
   "uk-012",
   "uk-013",
   "uk-091",
   "uk-092",
   "uk-093",
   "uk-094",
   "uk-016",
   "uk-015",
   "uk-017",
   "uk-018",
   "uk-095",
   "uk-019",
   "uk-096",
   "uk-097",
   "uk-098",
   "uk-099",
   "uk-100",
   "uk-034",
   "uk-061",
   "uk-035",
   "uk-060",
   "uk-070",
   "uk-032",
   "uk-101",
   "uk-102",
   "uk-036",
   "uk-037",
   "uk-103",
   "uk-039",
   "uk-041",
   "chf-ps",
   "uk-044",
   "uk-045",
   "uk-046",
   "uk-104",
   "uk-105",
   "uk-106",
   "uk-107",
   "uk-047",
   "uk-108"
  ],
  "checked": "2026-12-29",
  "related": [
   "tetralogy-of-fallot",
   "vsd"
  ]
 },
 {
  "id": "aortic-stenosis",
  "title": "Aortic stenosis",
  "summary": "A narrowing where blood leaves the left pumping chamber to supply the body, often involving a two-flap (bicuspid) aortic valve. Care ranges from regular checks to keyhole stretching, valve repair or the Ross procedure.",
  "synonyms": [
   "AS",
   "AVS",
   "aortic valve stenosis",
   "subaortic stenosis",
   "bicuspid aortic valve",
   "Ross procedure"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "aortic-stenosis",
   "AS",
   "AVS",
   "aortic valve stenosis",
   "subaortic stenosis",
   "bicuspid aortic valve",
   "Ross procedure"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "The aortic valve sits between the lower left chamber (left ventricle) and main body artery (aorta). Normally, three thin flaps open smoothly and close tightly.",
     "In aortic stenosis, this outlet narrows, so the left ventricle pumps harder and thickens. Nothing you did caused it. Studies suggest around 2 in 10,000 babies (2% to 5% of heart conditions). Sometimes the valve also leaks."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "The **aortic valve** sits between the lower left chamber (**left ventricle**) and main body artery (**aorta**). Normally, three thin flaps open smoothly and close tightly."
     },
     {
      "type": "paragraph",
      "text": "In **aortic stenosis**, this outlet narrows, so the left ventricle pumps harder and thickens. Nothing you did caused it. Studies suggest around 2 in 10,000 babies (2% to 5% of heart conditions). Sometimes the valve also leaks."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-109",
     "uk-008",
     "uk-090",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-110",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-111",
     "uk-019",
     "uk-112",
     "uk-113",
     "uk-114",
     "uk-115",
     "uk-116",
     "uk-117",
     "uk-100",
     "uk-118",
     "uk-119",
     "uk-120",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-060",
     "uk-070",
     "uk-036",
     "uk-122",
     "uk-033",
     "uk-123",
     "uk-124",
     "uk-125",
     "uk-126",
     "uk-041",
     "uk-127",
     "uk-106",
     "uk-128",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-129"
    ]
   },
   {
    "id": "difference",
    "title": "Types of aortic stenosis",
    "paragraphs": [
     "Valvar (most common): Narrowing sits at the valve flaps, often a bicuspid aortic valve (two flaps instead of three; 1% to 2% of people). Close relatives are often offered a scan.",
     "Subvalvar (subaortic): A ridge sits below the valve. Fast flow can make the valve leak, and tissue may regrow.",
     "Supravalvar: Narrowing sits above the valve. It links with Williams syndrome (rare genetic vessel and developmental condition), supported by the Williams Syndrome Foundation (020 8567 1374)."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Valvar (most common):** Narrowing sits at the valve flaps, often a **bicuspid aortic valve** (two flaps instead of three; 1% to 2% of people). Close relatives are often offered a scan."
       },
       {
        "text": "**Subvalvar (subaortic):** A ridge sits below the valve. Fast flow can make the valve leak, and tissue may regrow."
       },
       {
        "text": "**Supravalvar:** Narrowing sits above the valve. It links with **Williams syndrome** (rare genetic vessel and developmental condition), supported by the **Williams Syndrome Foundation** (020 8567 1374)."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-109",
     "uk-008",
     "uk-090",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-110",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-111",
     "uk-019",
     "uk-112",
     "uk-113",
     "uk-114",
     "uk-115",
     "uk-116",
     "uk-117",
     "uk-100",
     "uk-118",
     "uk-119",
     "uk-120",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-060",
     "uk-070",
     "uk-036",
     "uk-122",
     "uk-033",
     "uk-123",
     "uk-124",
     "uk-125",
     "uk-126",
     "uk-041",
     "uk-127",
     "uk-106",
     "uk-128",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-129"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "Before birth and specialist pregnancy support.",
     "The NHS 20-week scan (18 to 21 weeks) spots some severe cases. Milder narrowing looks subtle, so many children are diagnosed later.",
     "If suspected, an NHS fetal cardiology clinic (unborn-baby heart team) does a fetal echocardiogram (womb scan). Scans watch left-heart growth, as severe narrowing can slow it, and plan birth.",
     "Scan news feels overwhelming. Support comes from ARC (Antenatal Results and Choices) (020 7713 7486; text 07908 683004). Tiny Tickers runs free online parent-to-be peer support (non-medical enquiries 0300 102 1508; WhatsApp 07853 010029).",
     "After birth and heart tests.",
     "Newborn checks: Routine checks within 72 hours and at 6 to 8 weeks listen for a heart murmur (whooshing sound) and feel groin pulses.",
     "Oxygen checks: Most UK units offer pulse oximetry (light-sensor oxygen check), though not mandated UK-wide. Normal oxygen does not rule out aortic stenosis.",
     "Heart tests: A painless echocardiogram (heart ultrasound) and ECG (sticky-pad trace) check narrowing, leak, and pumping. Older children may have an exercise test, MRI (magnetic scan), CT (X-ray scan), catheter (thin-tube) test, or genetic testing."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Before birth and specialist pregnancy support"
     },
     {
      "type": "paragraph",
      "text": "The **NHS 20-week scan** (18 to 21 weeks) spots some severe cases. Milder narrowing looks subtle, so many children are diagnosed later."
     },
     {
      "type": "paragraph",
      "text": "If suspected, an NHS **fetal cardiology clinic** (unborn-baby heart team) does a **fetal echocardiogram** (womb scan). Scans watch left-heart growth, as severe narrowing can slow it, and plan birth."
     },
     {
      "type": "paragraph",
      "text": "Scan news feels overwhelming. Support comes from **ARC (Antenatal Results and Choices)** (020 7713 7486; text 07908 683004). **Tiny Tickers** runs free online parent-to-be peer support (non-medical enquiries 0300 102 1508; WhatsApp 07853 010029)."
     },
     {
      "type": "subheading",
      "text": "After birth and heart tests"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Newborn checks:** Routine checks within **72 hours** and at **6 to 8 weeks** listen for a **heart murmur** (whooshing sound) and feel groin pulses."
       },
       {
        "text": "**Oxygen checks:** Most UK units offer **pulse oximetry** (light-sensor oxygen check), though not mandated UK-wide. Normal oxygen does not rule out aortic stenosis."
       },
       {
        "text": "**Heart tests:** A painless **echocardiogram** (heart ultrasound) and **ECG** (sticky-pad trace) check narrowing, leak, and pumping. Older children may have an exercise test, **MRI** (magnetic scan), **CT** (X-ray scan), **catheter** (thin-tube) test, or genetic testing."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-109",
     "uk-008",
     "uk-090",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-110",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-111",
     "uk-019",
     "uk-112",
     "uk-113",
     "uk-114",
     "uk-115",
     "uk-116",
     "uk-117",
     "uk-100",
     "uk-118",
     "uk-119",
     "uk-120",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-060",
     "uk-070",
     "uk-036",
     "uk-122",
     "uk-033",
     "uk-123",
     "uk-124",
     "uk-125",
     "uk-126",
     "uk-041",
     "uk-127",
     "uk-106",
     "uk-128",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-129"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Newborn warning signs and childhood symptoms.",
     "Critical newborn narrowing: Babies may seem well while a temporary newborn vessel (arterial duct) stays open. When it closes over days or weeks, babies can collapse fast. Watch for pale, grey, or mottled skin, hard breathing, poor feeds, cold hands and feet, or floppiness.",
     "Mild childhood narrowing: Most children feel well and grow normally, with only a murmur.",
     "Urgent childhood signs: Report chest pain during activity, dizziness, or fainting (blackouts) during exercise straight away. Also report unusual breathlessness, tiring fast, or a racing heartbeat.",
     "Who to contact in the UK.",
     "In hospital, tell staff straight away. At home:",
     "Cardiac liaison nurse: Call for gradual tiredness, slower feeds, poor weight gain, medicine queries, or school letters.",
     "Urgent GP or 111: Use GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or a care plan. In Northern Ireland, use GP, GP out-of-hours, or Phone First (no 111).",
     "Call 999 straight away (do not drive to A&E) if your child:",
     "Turns blue, grey, very pale, or mottled (on brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids)",
     "Struggles to breathe, breathes very fast, or has long pauses",
     "Is a baby with cold hands and feet, poor feeding, floppiness, or drowsiness",
     "Has chest pain, dizziness, fainting during activity, or a fast, irregular heartbeat"
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Newborn warning signs and childhood symptoms"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Critical newborn narrowing:** Babies may seem well while a temporary newborn vessel (**arterial duct**) stays open. When it closes over days or weeks, babies can collapse fast. Watch for pale, grey, or mottled skin, hard breathing, poor feeds, cold hands and feet, or floppiness."
       },
       {
        "text": "**Mild childhood narrowing:** Most children feel well and grow normally, with only a murmur."
       },
       {
        "text": "**Urgent childhood signs:** Report **chest pain during activity**, **dizziness**, or **fainting (blackouts) during exercise** straight away. Also report unusual breathlessness, tiring fast, or a racing heartbeat."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, tell staff straight away. At home:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse:** Call for gradual tiredness, slower feeds, poor weight gain, medicine queries, or school letters."
       },
       {
        "text": "**Urgent GP or 111:** Use GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or a care plan. In **Northern Ireland**, use GP, **GP out-of-hours**, or **Phone First** (no 111)."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Call 999 straight away (do not drive to A&E)** if your child:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Turns blue, grey, very pale, or mottled *(on **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids)*"
       },
       {
        "text": "Struggles to breathe, breathes very fast, or has long pauses"
       },
       {
        "text": "Is a baby with cold hands and feet, poor feeding, floppiness, or drowsiness"
       },
       {
        "text": "Has chest pain, dizziness, fainting during activity, or a fast, irregular heartbeat"
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-109",
     "uk-008",
     "uk-090",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-110",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-111",
     "uk-019",
     "uk-112",
     "uk-113",
     "uk-114",
     "uk-115",
     "uk-116",
     "uk-117",
     "uk-100",
     "uk-118",
     "uk-119",
     "uk-120",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-060",
     "uk-070",
     "uk-036",
     "uk-122",
     "uk-033",
     "uk-123",
     "uk-124",
     "uk-125",
     "uk-126",
     "uk-041",
     "uk-127",
     "uk-106",
     "uk-128",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-129"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Monitoring and medicines.",
     "Mild and moderate narrowing need regular clinic scans and heart traces, often closer during teenage growth spurts.",
     "No medicine opens a narrowed valve. Critically ill newborns get prostaglandin (often called Prostin) via an intravenous (into a vein) drip to keep the arterial duct open before treatment.",
     "Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.",
     "Protecting your child's own valve first.",
     "Artificial valves do not grow, so UK teams protect your child's own valve first:",
     "Balloon aortic valvuloplasty: Under general anaesthetic, a thin tube (catheter) guides a tiny balloon to stretch the valve. Stay is usually 1 night, with no chest scar; it may later re-narrow or leak.",
     "Surgical aortic valvotomy (valve repair): Open-heart surgery on a heart-lung bypass machine opens stuck edges (usually 7 to 10 days in hospital).",
     "Subvalvar and supravalvar surgery: Below-valve ridges are removed surgically; above-valve narrowing is widened with a patch, not a balloon.",
     "Replacing the aortic valve if needed later.",
     "If your child's valve cannot stay working well, options include:",
     "Ross procedure: Surgeons move your child's own lung valve (pulmonary valve) to the aortic position so it grows without lifelong blood thinners. A donor lung valve and tube usually need planned future keyhole or surgical replacements.",
     "Mechanical valve: Durable metal valve for older children. It needs lifelong warfarin (blood thinner) and INR (clotting) checks, often by home finger-prick. Avoid ibuprofen, contact sports, and the combined oestrogen pill.",
     "Tissue valve: Animal tissue avoids lifelong warfarin, but wears out faster in young people."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Monitoring and medicines"
     },
     {
      "type": "paragraph",
      "text": "Mild and moderate narrowing need regular clinic scans and heart traces, often closer during teenage growth spurts."
     },
     {
      "type": "paragraph",
      "text": "No medicine opens a narrowed valve. Critically ill newborns get **prostaglandin (often called Prostin)** via an **intravenous (into a vein)** drip to keep the arterial duct open before treatment."
     },
     {
      "type": "paragraph",
      "text": "**Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.**"
     },
     {
      "type": "subheading",
      "text": "Protecting your child's own valve first"
     },
     {
      "type": "paragraph",
      "text": "Artificial valves do not grow, so UK teams protect your child's own valve first:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Balloon aortic valvuloplasty:** Under general anaesthetic, a thin tube (**catheter**) guides a tiny balloon to stretch the valve. Stay is usually **1 night**, with no chest scar; it may later re-narrow or leak."
       },
       {
        "text": "**Surgical aortic valvotomy (valve repair):** Open-heart surgery on a **heart-lung bypass machine** opens stuck edges (usually **7 to 10 days** in hospital)."
       },
       {
        "text": "**Subvalvar and supravalvar surgery:** Below-valve ridges are removed surgically; above-valve narrowing is widened with a patch, not a balloon."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Replacing the aortic valve if needed later"
     },
     {
      "type": "paragraph",
      "text": "If your child's valve cannot stay working well, options include:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Ross procedure:** Surgeons move your child's own lung valve (**pulmonary valve**) to the aortic position so it grows without lifelong blood thinners. A donor lung valve and tube usually need planned future keyhole or surgical replacements."
       },
       {
        "text": "**Mechanical valve:** Durable metal valve for older children. It needs lifelong **warfarin** (blood thinner) and **INR** (clotting) checks, often by home finger-prick. Avoid ibuprofen, contact sports, and the combined oestrogen pill."
       },
       {
        "text": "**Tissue valve:** Animal tissue avoids lifelong warfarin, but wears out faster in young people."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-109",
     "uk-008",
     "uk-090",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-110",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-111",
     "uk-019",
     "uk-112",
     "uk-113",
     "uk-114",
     "uk-115",
     "uk-116",
     "uk-117",
     "uk-100",
     "uk-118",
     "uk-119",
     "uk-120",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-060",
     "uk-070",
     "uk-036",
     "uk-122",
     "uk-033",
     "uk-123",
     "uk-124",
     "uk-125",
     "uk-126",
     "uk-041",
     "uk-127",
     "uk-106",
     "uk-128",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-129"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Follow-up and adult care: Children need lifelong checks for narrowing, leaks, and artery widening. Moving to adult congenital heart disease (ACHD) clinics starts around ages 12 to 14 (by 13 or 14 under UK guidance). Young people move between 16 and 18.",
     "Activity and sport: Your cardiologist (heart doctor) sets individual advice. Mild narrowing often allows normal sport once cleared. Moderate or severe narrowing usually means avoiding intense competitive sports, sprints, and heavy straining while enjoying safe play.",
     "School, warfarin, and pregnancy: Children on warfarin avoid contact sports. Teachers should allow rest breaks and report dizziness, chest pain, or fainting. Young women need pre-pregnancy heart review and a womb scan.",
     "Teeth and endocarditis: Good dental care helps prevent infective endocarditis (rare heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos.",
     "Dental antibiotics: Native aortic stenosis rarely needs routine antibiotics unless advised individually. An artificial valve, valve repaired with artificial material, keyhole valve, or Ross donor valve and tube needs lifelong antibiotics before certain dental work. Ask your cardiologist.",
     "Endocarditis warning signs: Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots (less obvious on brown or black skin).",
     "Urgent check: Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work.",
     "UK support: Call British Heart Foundation (0808 802 1234), Children's Heart Federation (0300 561 0065), or Williams Syndrome Foundation (020 8567 1374). Also ARC (020 7713 7486), Tiny Tickers (online support; enquiries 0300 102 1508), or Somerville Heart Foundation (0300 015 1998)."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Follow-up and adult care:** Children need **lifelong checks** for narrowing, leaks, and artery widening. Moving to **adult congenital heart disease (ACHD)** clinics starts around **ages 12 to 14** (by 13 or 14 under UK guidance). Young people move between **16 and 18**."
       },
       {
        "text": "**Activity and sport:** Your **cardiologist** (heart doctor) sets individual advice. Mild narrowing often allows normal sport once cleared. Moderate or severe narrowing usually means avoiding intense competitive sports, sprints, and heavy straining while enjoying safe play."
       },
       {
        "text": "**School, warfarin, and pregnancy:** Children on warfarin avoid contact sports. Teachers should allow rest breaks and report dizziness, chest pain, or fainting. Young women need pre-pregnancy heart review and a womb scan."
       },
       {
        "text": "**Teeth and endocarditis:** Good dental care helps prevent **infective endocarditis** (rare heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos."
       },
       {
        "text": "**Dental antibiotics:** Native aortic stenosis rarely needs routine antibiotics unless advised individually. An **artificial valve**, **valve repaired with artificial material**, **keyhole valve**, or **Ross donor valve and tube** needs lifelong antibiotics before certain dental work. Ask your cardiologist."
       },
       {
        "text": "**Endocarditis warning signs:** Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*."
       },
       {
        "text": "**Urgent check:** Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work."
       },
       {
        "text": "**UK support:** Call **British Heart Foundation** (0808 802 1234), **Children's Heart Federation** (0300 561 0065), or **Williams Syndrome Foundation** (020 8567 1374). Also **ARC** (020 7713 7486), **Tiny Tickers** (online support; enquiries 0300 102 1508), or **Somerville Heart Foundation** (0300 015 1998)."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-109",
     "uk-008",
     "uk-090",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-110",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-111",
     "uk-019",
     "uk-112",
     "uk-113",
     "uk-114",
     "uk-115",
     "uk-116",
     "uk-117",
     "uk-100",
     "uk-118",
     "uk-119",
     "uk-120",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-060",
     "uk-070",
     "uk-036",
     "uk-122",
     "uk-033",
     "uk-123",
     "uk-124",
     "uk-125",
     "uk-126",
     "uk-041",
     "uk-127",
     "uk-106",
     "uk-128",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-129"
    ]
   }
  ],
  "questions": [
   "Is our child's narrowing at the valve, below it, or above it — and do close family members need a heart scan?",
   "How severe is the narrowing right now, and is the valve leaking or the main artery widening?",
   "What activities, PE, or sports are safe for our child, and what warning signs should school watch for?",
   "If treatment is needed, why do you recommend keyhole balloon stretching, valve repair, or a valve replacement such as the Ross procedure?",
   "If our child has a Ross procedure or artificial valve, what future checks, medicines, or planned procedures should we expect?",
   "Does our child need antibiotics before dental treatment, and who do we contact between appointments if symptoms change?"
  ],
  "sourceIds": [
   "uk-001",
   "uk-002",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-006",
   "uk-067",
   "uk-007",
   "uk-109",
   "uk-008",
   "uk-090",
   "uk-009",
   "uk-010",
   "uk-011",
   "uk-012",
   "uk-013",
   "uk-110",
   "uk-093",
   "uk-016",
   "uk-015",
   "uk-017",
   "uk-018",
   "uk-111",
   "uk-019",
   "uk-112",
   "uk-113",
   "uk-114",
   "uk-115",
   "uk-116",
   "uk-117",
   "uk-100",
   "uk-118",
   "uk-119",
   "uk-120",
   "uk-034",
   "uk-121",
   "uk-061",
   "uk-035",
   "uk-060",
   "uk-070",
   "uk-036",
   "uk-122",
   "uk-033",
   "uk-123",
   "uk-124",
   "uk-125",
   "uk-126",
   "uk-041",
   "uk-127",
   "uk-106",
   "uk-128",
   "uk-087",
   "uk-088",
   "uk-045",
   "uk-046",
   "uk-047",
   "uk-129"
  ],
  "checked": "2026-12-29",
  "related": [
   "coarctation",
   "hlhs"
  ]
 },
 {
  "id": "coarctation",
  "title": "Coarctation of the aorta",
  "summary": "A narrowed section of the aorta, the main artery carrying oxygen-rich blood to the body. It can be urgent in a newborn or found later, and needs lifelong blood pressure and heart checks.",
  "synonyms": [
   "CoA",
   "aortic coarctation",
   "re-coarctation",
   "recoarctation"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "coarctation",
   "CoA",
   "aortic coarctation",
   "re-coarctation",
   "recoarctation"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "Coarctation of the aorta (CoA) narrows the aorta, the main artery carrying oxygen-rich blood to the body. It forms early in pregnancy; nothing you did caused it. About 8 in 1,000 babies in England have a heart condition. Worldwide, roughly 1 in 3,500 have CoA, slightly more often in boys."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "**Coarctation of the aorta (CoA)** narrows the **aorta**, the main artery carrying oxygen-rich blood to the body. It forms early in pregnancy; nothing you did caused it. About 8 in 1,000 babies in England have a heart condition. Worldwide, roughly 1 in 3,500 have CoA, slightly more often in boys."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-130",
     "uk-067",
     "uk-008",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-131",
     "uk-013",
     "uk-132",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-133",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-134",
     "uk-135",
     "uk-136",
     "uk-137",
     "uk-138",
     "uk-139",
     "uk-140",
     "uk-034",
     "uk-141",
     "uk-142",
     "uk-143",
     "uk-144",
     "uk-032",
     "uk-145",
     "uk-146",
     "uk-091",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-060",
     "uk-070",
     "uk-147",
     "uk-148",
     "uk-149",
     "uk-082",
     "uk-150",
     "uk-039",
     "uk-041",
     "uk-044",
     "uk-046",
     "uk-151",
     "uk-045",
     "uk-087",
     "uk-152",
     "uk-047",
     "uk-153",
     "uk-154",
     "uk-155",
     "uk-156",
     "uk-157",
     "uk-158"
    ]
   },
   {
    "id": "difference",
    "title": "How blood flows differently",
    "paragraphs": [
     "The lower left chamber (left ventricle) pumps into the aorta. Narrowing usually sits past the head and arm arteries, beside a newborn vessel (the arterial duct).",
     "Upper-body pressure rises while lower-body flow drops, working the left ventricle harder. Before birth, the open duct bypasses it. Once closed, tight CoA cuts lower-body flow; milder CoA uses small detour vessels, so children feel well for years.",
     "Linked heart differences and genetic checks.",
     "CoA often happens alone, or with:",
     "Bicuspid aortic valve: Two flaps instead of three (over half).",
     "Ventricular septal defect (VSD): Hole between lower chambers.",
     "Narrowed aortic arch: Longer narrowing along the curved top aorta.",
     "CoA differs from interrupted aortic arch (part of the artery is missing). Most cases have no genetic cause. UK guidance advises considering a chromosome check in girls for Turner syndrome (one X chromosome partly or fully missing)."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "The lower left chamber (**left ventricle**) pumps into the aorta. Narrowing usually sits past the head and arm arteries, beside a newborn vessel (the **arterial duct**)."
     },
     {
      "type": "paragraph",
      "text": "Upper-body pressure rises while lower-body flow drops, working the left ventricle harder. Before birth, the open duct bypasses it. Once closed, tight CoA cuts lower-body flow; milder CoA uses small detour vessels, so children feel well for years."
     },
     {
      "type": "subheading",
      "text": "Linked heart differences and genetic checks"
     },
     {
      "type": "paragraph",
      "text": "CoA often happens alone, or with:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Bicuspid aortic valve:** Two flaps instead of three (over half)."
       },
       {
        "text": "**Ventricular septal defect (VSD):** Hole between lower chambers."
       },
       {
        "text": "**Narrowed aortic arch:** Longer narrowing along the curved top aorta."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "CoA differs from **interrupted aortic arch** (part of the artery is missing). Most cases have no genetic cause. UK guidance advises considering a chromosome check in girls for **Turner syndrome** (one X chromosome partly or fully missing)."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-130",
     "uk-067",
     "uk-008",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-131",
     "uk-013",
     "uk-132",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-133",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-134",
     "uk-135",
     "uk-136",
     "uk-137",
     "uk-138",
     "uk-139",
     "uk-140",
     "uk-034",
     "uk-141",
     "uk-142",
     "uk-143",
     "uk-144",
     "uk-032",
     "uk-145",
     "uk-146",
     "uk-091",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-060",
     "uk-070",
     "uk-147",
     "uk-148",
     "uk-149",
     "uk-082",
     "uk-150",
     "uk-039",
     "uk-041",
     "uk-044",
     "uk-046",
     "uk-151",
     "uk-045",
     "uk-087",
     "uk-152",
     "uk-047",
     "uk-153",
     "uk-154",
     "uk-155",
     "uk-156",
     "uk-157",
     "uk-158"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "The NHS 20-week scan: Offered at 18–21 weeks. The open duct hides CoA before birth. Suspected cases have a fetal echocardiogram (womb heart scan) to plan specialist birth; some prove normal after duct closure.",
     "Routine newborn checks: Offered within 72 hours and at 6–8 weeks. Staff compare groin (femoral) and arm pulses and listen for a heart murmur (swishing sound).",
     "Pulse oximetry: A painless oxygen sensor offered in most UK units (not mandatory UK-wide). Normal checks or oxygen do not rule out CoA.",
     "Heart clinic tests: Right-arm vs leg blood pressure and an echocardiogram (ultrasound) confirm CoA. Other tests include ECG (rhythm test), chest X-ray, MRI (magnetic), or CT (X-ray) scans."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**The NHS 20-week scan:** Offered at 18–21 weeks. The open duct hides CoA before birth. Suspected cases have a **fetal echocardiogram** (womb heart scan) to plan specialist birth; some prove normal after duct closure."
       },
       {
        "text": "**Routine newborn checks:** Offered within **72 hours** and at **6–8 weeks**. Staff compare groin (**femoral**) and arm pulses and listen for a **heart murmur** (swishing sound)."
       },
       {
        "text": "**Pulse oximetry:** A painless oxygen sensor offered in most UK units (not mandatory UK-wide). Normal checks or oxygen do not rule out CoA."
       },
       {
        "text": "**Heart clinic tests:** Right-arm vs leg blood pressure and an **echocardiogram** (ultrasound) confirm CoA. Other tests include **ECG** (rhythm test), chest X-ray, **MRI** (magnetic), or **CT** (X-ray) scans."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-130",
     "uk-067",
     "uk-008",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-131",
     "uk-013",
     "uk-132",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-133",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-134",
     "uk-135",
     "uk-136",
     "uk-137",
     "uk-138",
     "uk-139",
     "uk-140",
     "uk-034",
     "uk-141",
     "uk-142",
     "uk-143",
     "uk-144",
     "uk-032",
     "uk-145",
     "uk-146",
     "uk-091",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-060",
     "uk-070",
     "uk-147",
     "uk-148",
     "uk-149",
     "uk-082",
     "uk-150",
     "uk-039",
     "uk-041",
     "uk-044",
     "uk-046",
     "uk-151",
     "uk-045",
     "uk-087",
     "uk-152",
     "uk-047",
     "uk-153",
     "uk-154",
     "uk-155",
     "uk-156",
     "uk-157",
     "uk-158"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Newborn babies with critical coarctation.",
     "Newborns with tight narrowing look well at first, then worsen rapidly as the duct closes (days 3–14, up to month one). Signs mimic infection:",
     "Fast, hard, or grunting breathing (flaring nostrils or ribs drawing in)",
     "Poor feeding, refusing feeds, tiring quickly, or sweating during feeds",
     "Sleepiness, floppiness, cold hands and feet, pale/grey/mottled skin, or fewer wet nappies",
     "Older babies, children, and teenagers.",
     "Older children often have no symptoms. Checks spot a murmur, weak leg pulses, or higher right-arm than leg blood pressure. Some get headaches, nosebleeds, dizziness, cold feet, or aching legs on activity.",
     "Who to contact in the UK.",
     "In hospital, tell staff straight away. At home:",
     "Cardiac liaison nurse: Call for slower feeds, tiring, headaches, aching legs, or blood pressure and medicine queries.",
     "Urgent GP or 111: Use GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or a care plan. In Northern Ireland, use GP, GP out-of-hours, or Phone First (no 111).",
     "Call 999 straight away (do not drive to A&E) if your child: Turns blue, grey, pale, or mottled (on brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids) Struggles to breathe, breathes very fast, or has pauses Has cold hands and feet, refuses feeds, or seems drowsy, limp, floppy, or unresponsive Faints, has sudden severe chest or back pain, or coughs up blood"
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Newborn babies with critical coarctation"
     },
     {
      "type": "paragraph",
      "text": "Newborns with tight narrowing look well at first, then worsen rapidly as the duct closes (days 3–14, up to month one). Signs mimic infection:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Fast, hard, or grunting breathing (flaring nostrils or ribs drawing in)"
       },
       {
        "text": "Poor feeding, refusing feeds, tiring quickly, or sweating during feeds"
       },
       {
        "text": "Sleepiness, floppiness, cold hands and feet, pale/grey/mottled skin, or fewer wet nappies"
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Older babies, children, and teenagers"
     },
     {
      "type": "paragraph",
      "text": "Older children often have **no symptoms**. Checks spot a murmur, weak leg pulses, or higher right-arm than leg blood pressure. Some get headaches, nosebleeds, dizziness, cold feet, or aching legs on activity."
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, tell staff straight away. At home:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse:** Call for slower feeds, tiring, headaches, aching legs, or blood pressure and medicine queries."
       },
       {
        "text": "**Urgent GP or 111:** Use GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or a care plan. In **Northern Ireland**, use GP, **GP out-of-hours**, or **Phone First** (no 111)."
       },
       {
        "text": "**Call 999 straight away (do not drive to A&E)** if your child:",
        "subItems": [
         "Turns blue, grey, pale, or mottled *(on **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids)*",
         "Struggles to breathe, breathes very fast, or has pauses",
         "Has cold hands and feet, refuses feeds, or seems drowsy, limp, floppy, or unresponsive",
         "Faints, has sudden severe chest or back pain, or coughs up blood"
        ]
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-130",
     "uk-067",
     "uk-008",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-131",
     "uk-013",
     "uk-132",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-133",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-134",
     "uk-135",
     "uk-136",
     "uk-137",
     "uk-138",
     "uk-139",
     "uk-140",
     "uk-034",
     "uk-141",
     "uk-142",
     "uk-143",
     "uk-144",
     "uk-032",
     "uk-145",
     "uk-146",
     "uk-091",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-060",
     "uk-070",
     "uk-147",
     "uk-148",
     "uk-149",
     "uk-082",
     "uk-150",
     "uk-039",
     "uk-041",
     "uk-044",
     "uk-046",
     "uk-151",
     "uk-045",
     "uk-087",
     "uk-152",
     "uk-047",
     "uk-153",
     "uk-154",
     "uk-155",
     "uk-156",
     "uk-157",
     "uk-158"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Keeping blood flowing in newborn babies.",
     "Critical newborns need urgent hospital care before surgery. Doctors give prostaglandin (often called Prostin) via an intravenous (into a vein) drip to keep the duct open. It can cause breathing pauses or fever, so staff watch closely and often place a breathing tube during transfer.",
     "Repairing the narrowing: surgery and keyhole options.",
     "Surgery (babies and young children): Under general anaesthetic, a surgeon removes the narrowing and joins the ends. Isolated CoA uses the left chest without a heart-lung bypass machine; a narrow arch or VSD uses the front chest on bypass. Stay is about 1 week.",
     "Keyhole treatment (older children and teens): Specialist UK centres with surgical backup guide a thin tube (catheter) from a leg artery under general anaesthetic. A balloon widens it, adding a metal mesh stent once big enough (over 8, around 25 to 30 kg) for adult size. Stay is 1 night.",
     "Blood pressure medicines.",
     "High blood pressure (hypertension) is common after repair and later. UK teams use:",
     "Beta-blockers (slow the heart), such as propranolol or atenolol — mention asthma or wheeze, and check liquid strengths.",
     "ACE inhibitors (relax blood vessels), such as enalapril or captopril — need kidney blood tests.",
     "Calcium channel blockers (relax arteries), such as amlodipine.",
     "Your child's own team decides the exact medicine and dose. Never change or stop medicines without asking them first."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Keeping blood flowing in newborn babies"
     },
     {
      "type": "paragraph",
      "text": "Critical newborns need urgent hospital care before surgery. Doctors give **prostaglandin** (often called **Prostin**) via an **intravenous (into a vein)** drip to keep the duct open. It can cause breathing pauses or fever, so staff watch closely and often place a breathing tube during transfer."
     },
     {
      "type": "subheading",
      "text": "Repairing the narrowing: surgery and keyhole options"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Surgery (babies and young children):** Under general anaesthetic, a surgeon removes the narrowing and joins the ends. Isolated CoA uses the **left chest** without a **heart-lung bypass machine**; a narrow arch or VSD uses the **front chest** on bypass. Stay is about **1 week**."
       },
       {
        "text": "**Keyhole treatment (older children and teens):** Specialist UK centres with surgical backup guide a thin tube (**catheter**) from a leg artery under general anaesthetic. A balloon widens it, adding a metal mesh **stent** once big enough (over 8, around 25 to 30 kg) for adult size. Stay is **1 night**."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Blood pressure medicines"
     },
     {
      "type": "paragraph",
      "text": "High blood pressure (**hypertension**) is common after repair and later. UK teams use:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Beta-blockers** (slow the heart), such as **propranolol** or **atenolol** — mention asthma or wheeze, and check liquid strengths."
       },
       {
        "text": "**ACE inhibitors** (relax blood vessels), such as **enalapril** or **captopril** — need kidney blood tests."
       },
       {
        "text": "**Calcium channel blockers** (relax arteries), such as **amlodipine**."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Your child's own team decides the exact medicine and dose. Never change or stop medicines without asking them first.**"
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-130",
     "uk-067",
     "uk-008",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-131",
     "uk-013",
     "uk-132",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-133",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-134",
     "uk-135",
     "uk-136",
     "uk-137",
     "uk-138",
     "uk-139",
     "uk-140",
     "uk-034",
     "uk-141",
     "uk-142",
     "uk-143",
     "uk-144",
     "uk-032",
     "uk-145",
     "uk-146",
     "uk-091",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-060",
     "uk-070",
     "uk-147",
     "uk-148",
     "uk-149",
     "uk-082",
     "uk-150",
     "uk-039",
     "uk-041",
     "uk-044",
     "uk-046",
     "uk-151",
     "uk-045",
     "uk-087",
     "uk-152",
     "uk-047",
     "uk-153",
     "uk-154",
     "uk-155",
     "uk-156",
     "uk-157",
     "uk-158"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Lifelong blood pressure and aortic checks.",
     "Most live full, active lives with lifelong specialist checks (every 1 to 2 years):",
     "Right-arm blood pressure: Always use the right arm (left-arm readings can look falsely low). Clinics compare arm and leg readings and use 24-hour monitors for late high blood pressure (around half of adults).",
     "Re-narrowing and scans: Re-narrowing (recoarctation) is usually treated by keyhole balloon or stent. Echoes check any bicuspid aortic valve; MRI or CT scans every 3 to 5 years from adolescence check for re-narrowing or bulging (aneurysm).",
     "Adult care: Moving to adult congenital heart disease (ACHD) clinics starts at 12 to 14 (by 13 or 14 under UK guidance). Young people transfer at 16 to 18.",
     "Everyday life, exercise, teeth, and future pregnancy.",
     "Activity: Aerobic exercise (walking, swimming, cycling, PE) helps blood pressure. Avoid heavy straining or weightlifting if pressure stays high, narrowing remains, or the aorta stretches.",
     "Teeth and endocarditis: CoA carries a small infective endocarditis (rare heart-lining infection) risk. Routine lifelong dental antibiotics are not needed for uncomplicated repaired CoA. Brush twice daily, see an NHS dentist every 6–12 months, and avoid piercings or tattoos.",
     "Dental antibiotics: Ask your team before invasive dental work for 6 months after a stent or vascular patch. Lifelong dental antibiotics apply after valve repair, replacement, or past endocarditis.",
     "Endocarditis warning signs: Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots (less obvious on brown or black skin).",
     "Urgent check: Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work.",
     "Future pregnancy: Most well-repaired women with controlled blood pressure do well. See your ACHD team before conceiving for scans and medicine checks; fetal scans are offered at 18–20 weeks.",
     "UK support: Call British Heart Foundation (0808 802 1234), Children's Heart Federation (0300 561 0065), or Somerville Heart Foundation (0300 015 1998). Tiny Tickers runs online peer support (enquiries 0300 102 1508; non-medical).",
     "Pregnancy and Turner support: ARC (Antenatal Results and Choices) (020 7713 7486) or Turner Syndrome Support Society UK (0300 111 7520)."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Lifelong blood pressure and aortic checks"
     },
     {
      "type": "paragraph",
      "text": "Most live full, active lives with **lifelong specialist checks** (every 1 to 2 years):"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Right-arm blood pressure:** Always use the **right arm** (left-arm readings can look falsely low). Clinics compare arm and leg readings and use **24-hour monitors** for late high blood pressure (around half of adults)."
       },
       {
        "text": "**Re-narrowing and scans:** Re-narrowing (**recoarctation**) is usually treated by keyhole balloon or stent. Echoes check any bicuspid aortic valve; **MRI or CT scans every 3 to 5 years** from adolescence check for re-narrowing or bulging (**aneurysm**)."
       },
       {
        "text": "**Adult care:** Moving to **adult congenital heart disease (ACHD)** clinics starts at **12 to 14** (by 13 or 14 under UK guidance). Young people transfer at **16 to 18**."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Everyday life, exercise, teeth, and future pregnancy"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Activity:** Aerobic exercise (walking, swimming, cycling, PE) helps blood pressure. Avoid heavy straining or weightlifting if pressure stays high, narrowing remains, or the aorta stretches."
       },
       {
        "text": "**Teeth and endocarditis:** CoA carries a small **infective endocarditis** (rare heart-lining infection) risk. Routine lifelong dental antibiotics are not needed for uncomplicated repaired CoA. Brush twice daily, see an NHS dentist every 6–12 months, and avoid piercings or tattoos."
       },
       {
        "text": "**Dental antibiotics:** Ask your team before invasive dental work for **6 months** after a stent or vascular patch. Lifelong dental antibiotics apply after valve repair, replacement, or past endocarditis."
       },
       {
        "text": "**Endocarditis warning signs:** Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*."
       },
       {
        "text": "**Urgent check:** Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work."
       },
       {
        "text": "**Future pregnancy:** Most well-repaired women with controlled blood pressure do well. See your ACHD team **before conceiving** for scans and medicine checks; fetal scans are offered at 18–20 weeks."
       },
       {
        "text": "**UK support:** Call **British Heart Foundation** (0808 802 1234), **Children's Heart Federation** (0300 561 0065), or **Somerville Heart Foundation** (0300 015 1998). **Tiny Tickers** runs online peer support (enquiries 0300 102 1508; non-medical)."
       },
       {
        "text": "**Pregnancy and Turner support:** **ARC (Antenatal Results and Choices)** (020 7713 7486) or **Turner Syndrome Support Society UK** (0300 111 7520)."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-007",
     "uk-130",
     "uk-067",
     "uk-008",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-131",
     "uk-013",
     "uk-132",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-133",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-134",
     "uk-135",
     "uk-136",
     "uk-137",
     "uk-138",
     "uk-139",
     "uk-140",
     "uk-034",
     "uk-141",
     "uk-142",
     "uk-143",
     "uk-144",
     "uk-032",
     "uk-145",
     "uk-146",
     "uk-091",
     "uk-035",
     "uk-036",
     "uk-037",
     "uk-060",
     "uk-070",
     "uk-147",
     "uk-148",
     "uk-149",
     "uk-082",
     "uk-150",
     "uk-039",
     "uk-041",
     "uk-044",
     "uk-046",
     "uk-151",
     "uk-045",
     "uk-087",
     "uk-152",
     "uk-047",
     "uk-153",
     "uk-154",
     "uk-155",
     "uk-156",
     "uk-157",
     "uk-158"
    ]
   }
  ],
  "questions": [
   "Where is the narrowing, and is the aortic arch also narrow?",
   "Are there linked differences — like a bicuspid aortic valve or VSD — or genetic tests needed?",
   "What home warning signs should we watch for, and who is our cardiac liaison nurse?",
   "Why is surgery or keyhole balloon or stent treatment best for our child's size?",
   "How will right-arm blood pressure and the aorta be checked, and are medicines needed?",
   "What exercise, dental care, and adult clinic plans apply long term?"
  ],
  "sourceIds": [
   "uk-001",
   "uk-002",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-006",
   "uk-007",
   "uk-130",
   "uk-067",
   "uk-008",
   "uk-078",
   "uk-009",
   "uk-010",
   "uk-011",
   "uk-131",
   "uk-013",
   "uk-132",
   "uk-016",
   "uk-015",
   "uk-017",
   "uk-133",
   "uk-018",
   "uk-095",
   "uk-019",
   "uk-134",
   "uk-135",
   "uk-136",
   "uk-137",
   "uk-138",
   "uk-139",
   "uk-140",
   "uk-034",
   "uk-141",
   "uk-142",
   "uk-143",
   "uk-144",
   "uk-032",
   "uk-145",
   "uk-146",
   "uk-091",
   "uk-035",
   "uk-036",
   "uk-037",
   "uk-060",
   "uk-070",
   "uk-147",
   "uk-148",
   "uk-149",
   "uk-082",
   "uk-150",
   "uk-039",
   "uk-041",
   "uk-044",
   "uk-046",
   "uk-151",
   "uk-045",
   "uk-087",
   "uk-152",
   "uk-047",
   "uk-153",
   "uk-154",
   "uk-155",
   "uk-156",
   "uk-157",
   "uk-158"
  ],
  "checked": "2026-12-29",
  "related": [
   "aortic-stenosis",
   "pda"
  ]
 },
 {
  "id": "tetralogy-of-fallot",
  "title": "Tetralogy of Fallot",
  "summary": "Four linked heart differences that reduce blood flow to the lungs and can cause sudden blue spells before repair. Open-heart surgery in infancy is followed by lifelong checks for a leaky pulmonary valve.",
  "synonyms": [
   "ToF",
   "TOF",
   "Fallot’s tetralogy",
   "tet spells",
   "hypercyanotic spells",
   "22q11.2"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "tetralogy-of-fallot",
   "ToF",
   "TOF",
   "Fallot’s tetralogy",
   "tet spells",
   "hypercyanotic spells",
   "22q11.2"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "Normally, the right ventricle (lower right chamber) pumps low-oxygen blood via the pulmonary valve and pulmonary artery (lung artery). Fresh blood leaves via the aorta (body artery).",
     "In Tetralogy of Fallot (Fallot's tetralogy), low-oxygen blood crosses a hole into the aorta. Nothing you did caused it; 3 to 4 in 10,000 babies worldwide (4% to 5% of heart conditions) have it."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Normally, the **right ventricle** (lower right chamber) pumps low-oxygen blood via the **pulmonary valve** and **pulmonary artery** (lung artery). Fresh blood leaves via the **aorta** (body artery)."
     },
     {
      "type": "paragraph",
      "text": "In **Tetralogy of Fallot (Fallot's tetralogy)**, low-oxygen blood crosses a hole into the aorta. Nothing you did caused it; 3 to 4 in 10,000 babies worldwide (4% to 5% of heart conditions) have it."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-159",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "leeds-tof",
     "uk-160",
     "uk-161",
     "uk-100",
     "uk-162",
     "uk-163",
     "uk-060",
     "uk-070",
     "uk-164",
     "uk-165",
     "uk-166",
     "uk-167",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-036",
     "uk-168",
     "uk-169",
     "uk-170",
     "uk-041",
     "uk-044",
     "uk-171",
     "uk-172",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-173"
    ]
   },
   {
    "id": "difference",
    "title": "The four features and pink or blue Fallot",
    "paragraphs": [
     "Ventricular septal defect (VSD): Large hole between lower chambers (ventricles).",
     "Pulmonary stenosis: Narrowing at, below, or above the pulmonary valve.",
     "Overriding aorta: Aorta sits over the hole.",
     "Thickened right ventricle: Muscle thickens pumping harder.",
     "Pink or blue Fallot: Mild narrowing looks pink (\"pink\" Fallot); tighter narrowing looks blue, grey, or dusky (cyanosis — \"blue\" Fallot)."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Ventricular septal defect (VSD):** Large hole between lower chambers (**ventricles**)."
       },
       {
        "text": "**Pulmonary stenosis:** Narrowing at, below, or above the **pulmonary valve**."
       },
       {
        "text": "**Overriding aorta:** **Aorta** sits over the hole."
       },
       {
        "text": "**Thickened right ventricle:** Muscle thickens pumping harder."
       },
       {
        "text": "**Pink or blue Fallot:** Mild narrowing looks pink (**\"pink\" Fallot**); tighter narrowing looks blue, grey, or dusky (**cyanosis** — **\"blue\" Fallot**)."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-159",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "leeds-tof",
     "uk-160",
     "uk-161",
     "uk-100",
     "uk-162",
     "uk-163",
     "uk-060",
     "uk-070",
     "uk-164",
     "uk-165",
     "uk-166",
     "uk-167",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-036",
     "uk-168",
     "uk-169",
     "uk-170",
     "uk-041",
     "uk-044",
     "uk-171",
     "uk-172",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-173"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "Before birth and genetic testing.",
     "The NHS 20-week scan (18 to 21 weeks) spots most England cases; milder ones appear later. An NHS fetal cardiology (unborn-baby heart) team does a fetal echocardiogram (womb scan) to plan birth.",
     "ARC (Antenatal Results and Choices) (020 7713 7486; text 07908 683004) offers support. Tiny Tickers runs online peer groups (non-medical enquiries 0300 102 1508; WhatsApp 07853 010029).",
     "Around 10% to 15% have 22q11.2 deletion (DiGeorge) syndrome (missing part of chromosome 22); some have Down's syndrome. Genetic tests guide calcium, immune, special blood-transfusion, feeding, hearing, and speech care (Max Appeal: 0300 999 2211).",
     "After birth and heart tests.",
     "Newborn checks: Routine checks within 72 hours and at 6 to 8 weeks check colour, breathing, and heart murmurs (whooshing sounds).",
     "Oxygen checks: Most UK units offer pulse oximetry (light-sensor check), though not mandated UK-wide. Normal oxygen cannot rule out \"pink\" Fallot.",
     "Heart tests: An echocardiogram (heart ultrasound) and ECG (heart trace) confirm ToF. Some need CT (X-ray), MRI (magnetic), or catheter (thin-tube) tests."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Before birth and genetic testing"
     },
     {
      "type": "paragraph",
      "text": "The **NHS 20-week scan** (18 to 21 weeks) spots most England cases; milder ones appear later. An NHS **fetal cardiology** (unborn-baby heart) team does a **fetal echocardiogram** (womb scan) to plan birth."
     },
     {
      "type": "paragraph",
      "text": "**ARC (Antenatal Results and Choices)** (020 7713 7486; text 07908 683004) offers support. **Tiny Tickers** runs online peer groups (non-medical enquiries 0300 102 1508; WhatsApp 07853 010029)."
     },
     {
      "type": "paragraph",
      "text": "Around 10% to 15% have **22q11.2 deletion (DiGeorge) syndrome** (missing part of chromosome 22); some have **Down's syndrome**. Genetic tests guide calcium, immune, special blood-transfusion, feeding, hearing, and speech care (**Max Appeal**: 0300 999 2211)."
     },
     {
      "type": "subheading",
      "text": "After birth and heart tests"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Newborn checks:** Routine checks within **72 hours** and at **6 to 8 weeks** check colour, breathing, and **heart murmurs** (whooshing sounds)."
       },
       {
        "text": "**Oxygen checks:** Most UK units offer **pulse oximetry** (light-sensor check), though not mandated UK-wide. Normal oxygen cannot rule out \"pink\" Fallot."
       },
       {
        "text": "**Heart tests:** An **echocardiogram** (heart ultrasound) and **ECG** (heart trace) confirm ToF. Some need **CT** (X-ray), **MRI** (magnetic), or **catheter** (thin-tube) tests."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-159",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "leeds-tof",
     "uk-160",
     "uk-161",
     "uk-100",
     "uk-162",
     "uk-163",
     "uk-060",
     "uk-070",
     "uk-164",
     "uk-165",
     "uk-166",
     "uk-167",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-036",
     "uk-168",
     "uk-169",
     "uk-170",
     "uk-041",
     "uk-044",
     "uk-171",
     "uk-172",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-173"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Some only have a murmur; others look blue (cyanosis), tire feeding, or grow slowly. Keep babies hydrated; seek prompt advice for vomiting, diarrhoea, fewer wet nappies, or fever (38°C+).",
     "Hypercyanotic (\"blue\" or \"Tet\") spells: step-by-step action.",
     "Outflow muscle can spasm, cutting lung flow. Triggers include crying, feeding, straining, pain, dehydration, or fever.",
     "Your baby cries hard, breathes fast, and turns bluer, greyer, or dusky, then pale or floppy. On brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids (lips look dusky).",
     "1. Stay calm: Calm voices help settle your baby.",
     "2. Cuddle and tuck knees to chest: Hold your baby against you or on their back with knees up.",
     "3. Call 999 straight away (do not drive to A&E) if a spell lasts over 1 minute, does not settle, or is a first spell. Call 999 if pale or floppy. Say: \"My child has Tetralogy of Fallot and is having a hypercyanotic spell.\"",
     "4. Always call your heart team after any suspected spell.",
     "Who to contact in the UK.",
     "In hospital, tell staff immediately. At home:",
     "Cardiac liaison nurse: Call after brief spells, or for darker colour, slow feeds, poor growth, or medicine queries.",
     "Urgent GP or 111: Use GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or a care plan. In Northern Ireland, use GP, GP out-of-hours, or Phone First (no 111).",
     "Call 999 straight away (do not drive to A&E) for a long or first spell, or if they:",
     "Turn suddenly bluer, grey, pale, or mottled (on brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids)",
     "Struggle to breathe, grunt, or turn floppy, drowsy, or unresponsive",
     "Get wheezy after propranolol (heart medicine), faint, or have a racing, dizzy heartbeat"
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Some only have a murmur; others look blue (**cyanosis**), tire feeding, or grow slowly. Keep babies hydrated; seek prompt advice for vomiting, diarrhoea, fewer wet nappies, or fever (38°C+)."
     },
     {
      "type": "subheading",
      "text": "Hypercyanotic (\"blue\" or \"Tet\") spells: step-by-step action"
     },
     {
      "type": "paragraph",
      "text": "Outflow muscle can spasm, cutting lung flow. Triggers include crying, feeding, straining, pain, dehydration, or fever."
     },
     {
      "type": "paragraph",
      "text": "Your baby cries hard, breathes fast, and turns bluer, greyer, or dusky, then pale or floppy. On **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids (lips look dusky)."
     },
     {
      "type": "steps",
      "items": [
       "**Stay calm:** Calm voices help settle your baby.",
       "**Cuddle and tuck knees to chest:** Hold your baby against you or on their back with knees up.",
       "**Call 999 straight away (do not drive to A&E)** if a spell lasts **over 1 minute**, does not settle, or is a **first spell**. Call 999 if pale or floppy. Say: **\"My child has Tetralogy of Fallot and is having a hypercyanotic spell.\"**",
       "**Always call your heart team** after **any** suspected spell."
      ]
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, tell staff immediately. At home:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse:** Call after brief spells, or for darker colour, slow feeds, poor growth, or medicine queries."
       },
       {
        "text": "**Urgent GP or 111:** Use GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or a care plan. In **Northern Ireland**, use GP, **GP out-of-hours**, or **Phone First** (no 111)."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Call 999 straight away (do not drive to A&E)** for a long or first spell, or if they:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Turn suddenly bluer, grey, pale, or mottled *(on **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids)*"
       },
       {
        "text": "Struggle to breathe, grunt, or turn floppy, drowsy, or unresponsive"
       },
       {
        "text": "Get wheezy after **propranolol** (heart medicine), faint, or have a racing, dizzy heartbeat"
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-159",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "leeds-tof",
     "uk-160",
     "uk-161",
     "uk-100",
     "uk-162",
     "uk-163",
     "uk-060",
     "uk-070",
     "uk-164",
     "uk-165",
     "uk-166",
     "uk-167",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-036",
     "uk-168",
     "uk-169",
     "uk-170",
     "uk-041",
     "uk-044",
     "uk-171",
     "uk-172",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-173"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Support and medicines before repair.",
     "Stable babies wait at home with scans. Babies prone to spells may take propranolol (a heart-calming beta-blocker). Check liquid strength every time and use an oral syringe. Report asthma or wheezing; never stop suddenly.",
     "Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.",
     "Early bridging procedures if needed.",
     "Some with very low oxygen, tiny lung arteries, or spells need a temporary step:",
     "Prostaglandin (often called Prostin): Blue newborns get an intravenous (into a vein) drip keeping a newborn vessel (arterial duct) open.",
     "Keyhole stent: Under general anaesthetic, a catheter places a mesh tube (stent) in the outlet or duct.",
     "Surgical shunt: Surgery places an artificial tube (Blalock-Taussig or BT shunt) for lung flow.",
     "Complete open-heart surgical repair.",
     "Repair happens at 4 to 12 months (often 6 months), or sooner with spells. Using a heart-lung bypass machine, surgeons patch the hole and widen the outlet with a valve patch (transannular patch) or tube (conduit). Stay is 5 to 7 days."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Support and medicines before repair"
     },
     {
      "type": "paragraph",
      "text": "Stable babies wait at home with scans. Babies prone to spells may take **propranolol** (a heart-calming **beta-blocker**). Check liquid strength every time and use an **oral syringe**. Report asthma or wheezing; **never stop suddenly**."
     },
     {
      "type": "paragraph",
      "text": "**Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.**"
     },
     {
      "type": "subheading",
      "text": "Early bridging procedures if needed"
     },
     {
      "type": "paragraph",
      "text": "Some with very low oxygen, tiny lung arteries, or spells need a temporary step:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Prostaglandin (often called Prostin):** Blue newborns get an **intravenous (into a vein)** drip keeping a newborn vessel (**arterial duct**) open."
       },
       {
        "text": "**Keyhole stent:** Under general anaesthetic, a **catheter** places a mesh tube (**stent**) in the outlet or duct."
       },
       {
        "text": "**Surgical shunt:** Surgery places an artificial tube (**Blalock-Taussig** or **BT shunt**) for lung flow."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Complete open-heart surgical repair"
     },
     {
      "type": "paragraph",
      "text": "Repair happens at **4 to 12 months (often 6 months)**, or sooner with spells. Using a **heart-lung bypass machine**, surgeons patch the hole and widen the outlet with a valve patch (**transannular patch**) or tube (**conduit**). Stay is **5 to 7 days**."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-159",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "leeds-tof",
     "uk-160",
     "uk-161",
     "uk-100",
     "uk-162",
     "uk-163",
     "uk-060",
     "uk-070",
     "uk-164",
     "uk-165",
     "uk-166",
     "uk-167",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-036",
     "uk-168",
     "uk-169",
     "uk-170",
     "uk-041",
     "uk-044",
     "uk-171",
     "uk-172",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-173"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Lifelong leaky pulmonary valve and heart rhythm checks.",
     "Leaky lung valve: Repair leaves a leaky valve (pulmonary regurgitation), slowly stretching the right ventricle.",
     "Regular scans: Lifelong echocardiograms and cardiac MRI scans (from age 10) spot stretching early.",
     "Planned valve replacement: Many teens or adults need a pulmonary valve replacement — keyhole valve (1 to 2 nights) or surgery (about a week). Tissue valves wear over time.",
     "Heart rhythm checks: Scars can cause arrhythmias (rhythm changes), checked by ECG and Holter monitor (24-hour trace). Report dizziness, fainting, or racing heartbeats.",
     "Moving to adult care: Moving to adult congenital heart disease (ACHD) clinics starts around ages 12 to 14 (by 13 or 14 under UK guidance). Young people move between 16 and 18.",
     "Everyday life, teeth, and UK support.",
     "Activity and sport: Most enjoy play, swimming, and PE. Your cardiologist (heart doctor) advises personally if stretching or rhythm issues exist.",
     "Future pregnancy: Most women cope well with pre-pregnancy review and an 18 to 20 week womb scan. Child risk is 3% to 5% (50% with 22q11.2 deletion).",
     "Teeth and endocarditis: Good dental care helps prevent infective endocarditis (heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos.",
     "Dental antibiotics: Needed before certain dental work before repair, with a shunt, stent, or conduit, or 6 months post-repair. Also with a residual leak or lifelong after valve replacement. Ask your cardiologist.",
     "Endocarditis warning signs: Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots (less obvious on brown or black skin).",
     "Urgent check: Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work.",
     "UK support: British Heart Foundation (0808 802 1234), Children's Heart Federation (0300 561 0065), or Max Appeal (0300 999 2211). Also ARC (020 7713 7486), Tiny Tickers (online support; enquiries 0300 102 1508), or Somerville Heart Foundation (0300 015 1998)."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Lifelong leaky pulmonary valve and heart rhythm checks"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Leaky lung valve:** Repair leaves a leaky valve (**pulmonary regurgitation**), slowly stretching the right ventricle."
       },
       {
        "text": "**Regular scans:** Lifelong **echocardiograms** and **cardiac MRI** scans (from age 10) spot stretching early."
       },
       {
        "text": "**Planned valve replacement:** Many teens or adults need a **pulmonary valve replacement** — **keyhole valve** (1 to 2 nights) or **surgery** (about a week). Tissue valves wear over time."
       },
       {
        "text": "**Heart rhythm checks:** Scars can cause **arrhythmias** (rhythm changes), checked by **ECG** and **Holter monitor** (24-hour trace). Report dizziness, fainting, or racing heartbeats."
       },
       {
        "text": "**Moving to adult care:** Moving to **adult congenital heart disease (ACHD)** clinics starts around **ages 12 to 14** (by 13 or 14 under UK guidance). Young people move between **16 and 18**."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Everyday life, teeth, and UK support"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Activity and sport:** Most enjoy play, swimming, and PE. Your **cardiologist** (heart doctor) advises personally if stretching or rhythm issues exist."
       },
       {
        "text": "**Future pregnancy:** Most women cope well with pre-pregnancy review and an 18 to 20 week womb scan. Child risk is 3% to 5% (50% with 22q11.2 deletion)."
       },
       {
        "text": "**Teeth and endocarditis:** Good dental care helps prevent **infective endocarditis** (heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos."
       },
       {
        "text": "**Dental antibiotics:** Needed before certain dental work **before repair**, with a **shunt, stent, or conduit**, or **6 months post-repair**. Also with a **residual leak** or **lifelong after valve replacement**. Ask your cardiologist."
       },
       {
        "text": "**Endocarditis warning signs:** Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*."
       },
       {
        "text": "**Urgent check:** Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work."
       },
       {
        "text": "**UK support:** **British Heart Foundation** (0808 802 1234), **Children's Heart Federation** (0300 561 0065), or **Max Appeal** (0300 999 2211). Also **ARC** (020 7713 7486), **Tiny Tickers** (online support; enquiries 0300 102 1508), or **Somerville Heart Foundation** (0300 015 1998)."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-159",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "leeds-tof",
     "uk-160",
     "uk-161",
     "uk-100",
     "uk-162",
     "uk-163",
     "uk-060",
     "uk-070",
     "uk-164",
     "uk-165",
     "uk-166",
     "uk-167",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-036",
     "uk-168",
     "uk-169",
     "uk-170",
     "uk-041",
     "uk-044",
     "uk-171",
     "uk-172",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-173"
    ]
   }
  ],
  "questions": [
   "How narrow is our baby's route to the lungs, and what oxygen levels are normal for them right now?",
   "Could you give us a written action plan showing how to spot a blue spell, practise the knees-to-chest position, and know when to call 999?",
   "Does our baby need genetic testing for 22q11.2 deletion syndrome, and what extra checks or support would that mean?",
   "Will our baby need propranolol or an early stent or shunt first, and when do you expect to plan complete open-heart repair?",
   "After repair, how will you check the leaky pulmonary valve, right pumping chamber, and heart rhythm as our child grows?",
   "Does our child need antibiotics before dental treatment, and what activities or sports are safe for them?"
  ],
  "sourceIds": [
   "uk-001",
   "uk-159",
   "uk-002",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-006",
   "uk-067",
   "uk-007",
   "uk-008",
   "uk-090",
   "uk-078",
   "uk-009",
   "uk-010",
   "uk-011",
   "uk-012",
   "uk-013",
   "uk-093",
   "uk-016",
   "uk-015",
   "uk-017",
   "uk-018",
   "uk-019",
   "leeds-tof",
   "uk-160",
   "uk-161",
   "uk-100",
   "uk-162",
   "uk-163",
   "uk-060",
   "uk-070",
   "uk-164",
   "uk-165",
   "uk-166",
   "uk-167",
   "uk-034",
   "uk-121",
   "uk-035",
   "uk-036",
   "uk-168",
   "uk-169",
   "uk-170",
   "uk-041",
   "uk-044",
   "uk-171",
   "uk-172",
   "uk-087",
   "uk-088",
   "uk-045",
   "uk-046",
   "uk-047",
   "uk-173"
  ],
  "checked": "2026-12-29",
  "related": [
   "pulmonary-stenosis",
   "vsd"
  ]
 },
 {
  "id": "transposition",
  "title": "Transposition of the great arteries (TGA)",
  "summary": "The two main arteries leave the opposite pumping chambers (d-TGA), creating two separate blood loops. Newborns need immediate specialist care and usually have an arterial switch operation in the first weeks of life.",
  "synonyms": [
   "TGA",
   "d-TGA",
   "arterial switch",
   "balloon atrial septostomy",
   "Rashkind"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "transposition",
   "TGA",
   "d-TGA",
   "arterial switch",
   "balloon atrial septostomy",
   "Rashkind"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "This guide covers classic TGA (called d-TGA). Normally, the lower right chamber (right ventricle) pumps used blood via the pulmonary artery (lung artery) to the lungs. The lower left chamber (left ventricle) pumps fresh blood via the aorta (body artery).",
     "In d-TGA, both arteries are swapped: fresh blood loops to the lungs, and used blood loops round the body. At birth, two openings mix blood — the foramen ovale (upper flap) and ductus arteriosus (newborn arterial duct). As they close, oxygen drops fast.",
     "Nothing you did caused it; most cases have no genetic cause. Around 3 in 10,000 babies worldwide (4% of heart conditions) have it."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "This guide covers classic TGA (called **d-TGA**). Normally, the lower right chamber (**right ventricle**) pumps used blood via the **pulmonary artery** (lung artery) to the lungs. The lower left chamber (**left ventricle**) pumps fresh blood via the **aorta** (body artery)."
     },
     {
      "type": "paragraph",
      "text": "In d-TGA, both arteries are swapped: fresh blood loops to the lungs, and used blood loops round the body. At birth, two openings mix blood — the **foramen ovale** (upper flap) and **ductus arteriosus** (newborn **arterial duct**). As they close, oxygen drops fast."
     },
     {
      "type": "paragraph",
      "text": "Nothing you did caused it; most cases have no genetic cause. Around **3 in 10,000 babies** worldwide (4% of heart conditions) have it."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-174",
     "uk-175",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-176",
     "uk-177",
     "uk-178",
     "uk-179",
     "uk-180",
     "uk-070",
     "uk-181",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-182",
     "uk-036",
     "uk-183",
     "uk-184",
     "uk-041",
     "uk-044",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-153",
     "uk-185"
    ]
   },
   {
    "id": "difference",
    "title": "Main types of TGA",
    "paragraphs": [
     "Simple TGA (most common): Switched arteries with no large lower hole; babies need urgent care.",
     "TGA with a VSD: A ventricular septal defect (VSD) — lower hole — helps mixing, though extra blood reaches the lungs.",
     "TGA with VSD and pulmonary stenosis: A narrow lung outlet (pulmonary stenosis) with a VSD needs another repair.",
     "Linked narrowing: Some babies also have coarctation of the aorta (narrow body artery), fixed during surgery.",
     "How it differs from congenitally corrected TGA (ccTGA).",
     "Congenitally corrected transposition of the great arteries (ccTGA) is a different condition. Both lower chambers and arteries are swapped, so blood flows right. Babies are not blue at birth and do not need a newborn switch."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Simple TGA (most common):** Switched arteries with no large lower hole; babies need urgent care."
       },
       {
        "text": "**TGA with a VSD:** A **ventricular septal defect (VSD)** — lower hole — helps mixing, though extra blood reaches the lungs."
       },
       {
        "text": "**TGA with VSD and pulmonary stenosis:** A narrow lung outlet (**pulmonary stenosis**) with a VSD needs another repair."
       },
       {
        "text": "**Linked narrowing:** Some babies also have **coarctation of the aorta** (narrow body artery), fixed during surgery."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "How it differs from congenitally corrected TGA (ccTGA)"
     },
     {
      "type": "paragraph",
      "text": "**Congenitally corrected transposition of the great arteries (ccTGA)** is a **different condition**. **Both** lower chambers and arteries are swapped, so blood flows right. Babies are not blue at birth and do not need a newborn switch."
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-174",
     "uk-175",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-176",
     "uk-177",
     "uk-178",
     "uk-179",
     "uk-180",
     "uk-070",
     "uk-181",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-182",
     "uk-036",
     "uk-183",
     "uk-184",
     "uk-041",
     "uk-044",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-153",
     "uk-185"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "Before birth and specialist pregnancy planning.",
     "The NHS 20-week scan (18 to 21 weeks) spots most England TGA cases. Some appear after birth. An NHS fetal cardiology (unborn-baby heart) team does a fetal echocardiogram (womb scan). Teams plan birth at or near a UK children's heart centre. Because scans cannot always tell if the upper hole is tight, teams stay ready.",
     "Support comes from ARC (Antenatal Results and Choices) (020 7713 7486; text 07908 683004). Tiny Tickers runs online parent groups (non-medical enquiries 0300 102 1508; WhatsApp 07853 010029).",
     "After birth and heart tests.",
     "Newborn checks: Undiagnosed babies look blue or dusky soon after birth. Routine NHS checks happen within 72 hours and at 6 to 8 weeks.",
     "Oxygen checks: Most UK units offer pulse oximetry (hand-and-foot light sensor), though not mandated UK-wide. It spots TGA well.",
     "Heart scans: An urgent echocardiogram (heart ultrasound) checks arteries, holes, and coronary arteries (tiny heart-muscle vessels). Teams also use an ECG (heart trace), X-ray, and occasional MRI (magnetic), CT (X-ray), or catheter (thin-tube) test."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Before birth and specialist pregnancy planning"
     },
     {
      "type": "paragraph",
      "text": "The **NHS 20-week scan** (18 to 21 weeks) spots most England TGA cases. Some appear after birth. An NHS **fetal cardiology** (unborn-baby heart) team does a **fetal echocardiogram** (womb scan). Teams plan birth **at or near a UK children's heart centre**. Because scans cannot always tell if the upper hole is tight, teams stay ready."
     },
     {
      "type": "paragraph",
      "text": "Support comes from **ARC (Antenatal Results and Choices)** (020 7713 7486; text 07908 683004). **Tiny Tickers** runs online parent groups (non-medical enquiries 0300 102 1508; WhatsApp 07853 010029)."
     },
     {
      "type": "subheading",
      "text": "After birth and heart tests"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Newborn checks:** Undiagnosed babies look blue or dusky soon after birth. Routine NHS checks happen within **72 hours** and at **6 to 8 weeks**."
       },
       {
        "text": "**Oxygen checks:** Most UK units offer **pulse oximetry** (hand-and-foot light sensor), though not mandated UK-wide. It spots TGA well."
       },
       {
        "text": "**Heart scans:** An urgent **echocardiogram** (heart ultrasound) checks arteries, holes, and **coronary arteries** (tiny heart-muscle vessels). Teams also use an **ECG** (heart trace), X-ray, and occasional **MRI** (magnetic), **CT** (X-ray), or **catheter** (thin-tube) test."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-174",
     "uk-175",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-176",
     "uk-177",
     "uk-178",
     "uk-179",
     "uk-180",
     "uk-070",
     "uk-181",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-182",
     "uk-036",
     "uk-183",
     "uk-184",
     "uk-041",
     "uk-044",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-153",
     "uk-185"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Newborn warning signs and later symptoms.",
     "Before repair: Undiagnosed newborns look blue, grey, or dusky (on brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids). Watch for fast breathing, poor feeds, cold hands or feet, weak pulses, or floppiness.",
     "Rare later signs: Most children feel well after repair. Report chest pain during activity, dizziness, fainting (blackouts), breathlessness, fast tiring, or a racing heartbeat promptly.",
     "Who to contact in the UK.",
     "In hospital, tell staff straight away. At home:",
     "Cardiac liaison nurse: Call for feed or growth worries, wound checks, medicine queries, or school letters.",
     "Urgent GP or 111: Use GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or a care plan. In Northern Ireland, use GP, GP out-of-hours, or Phone First (no 111).",
     "Call 999 straight away (do not drive to A&E) if your baby or child:",
     "Turns blue, grey, very pale, or mottled (on brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids)",
     "Struggles to breathe, breathes very fast or hard, or has long pauses",
     "Is a young baby who is floppy, very drowsy, cold, or cannot feed",
     "Has chest pain, dizziness, fainting during play or sport, or a fast, odd heartbeat"
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Newborn warning signs and later symptoms"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Before repair:** Undiagnosed newborns look blue, grey, or dusky *(on **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids)*. Watch for fast breathing, poor feeds, cold hands or feet, weak pulses, or floppiness."
       },
       {
        "text": "**Rare later signs:** Most children feel well after repair. Report **chest pain during activity**, **dizziness**, **fainting (blackouts)**, breathlessness, fast tiring, or a racing heartbeat promptly."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, tell staff straight away. At home:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse:** Call for feed or growth worries, wound checks, medicine queries, or school letters."
       },
       {
        "text": "**Urgent GP or 111:** Use GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or a care plan. In **Northern Ireland**, use GP, **GP out-of-hours**, or **Phone First** (no 111)."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Call 999 straight away (do not drive to A&E)** if your baby or child:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Turns blue, grey, very pale, or mottled *(on **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids)*"
       },
       {
        "text": "Struggles to breathe, breathes very fast or hard, or has long pauses"
       },
       {
        "text": "Is a young baby who is floppy, very drowsy, cold, or cannot feed"
       },
       {
        "text": "Has chest pain, dizziness, fainting during play or sport, or a fast, odd heartbeat"
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-174",
     "uk-175",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-176",
     "uk-177",
     "uk-178",
     "uk-179",
     "uk-180",
     "uk-070",
     "uk-181",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-182",
     "uk-036",
     "uk-183",
     "uk-184",
     "uk-041",
     "uk-044",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-153",
     "uk-185"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Newborn stabilisation and balloon septostomy.",
     "Right after birth, babies get prostaglandin (often called Prostin) via an intravenous (into a vein) drip to keep the arterial duct open. Because this can cause breathing pauses, babies may need a ventilator (breathing machine), especially for transfer.",
     "Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.",
     "If the upper hole is tight, many babies have an urgent keyhole Rashkind balloon atrial septostomy. Under sedation or general anaesthetic, a catheter goes via a groin or belly-button vein. A tiny balloon widens the hole.",
     "Arterial switch operation and other repairs.",
     "The standard UK repair is the arterial switch operation, usually in the first 1 to 2 weeks (sometimes up to 3 weeks). On a heart-lung bypass machine, surgeons swap both arteries back and close any VSD. They also move the tiny coronary arteries onto the new aorta. Stay is usually 1 to 2 weeks.",
     "Other repairs — like a Rastelli or Nikaidoh operation — are only for TGA with both a VSD and pulmonary stenosis. A Rastelli uses a donor or artificial tube (conduit) that does not grow. Children need planned future keyhole or surgical care. (Older adults often had an upper-chamber repair called an atrial switch.)"
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Newborn stabilisation and balloon septostomy"
     },
     {
      "type": "paragraph",
      "text": "Right after birth, babies get **prostaglandin (often called Prostin)** via an **intravenous (into a vein)** drip to keep the arterial duct open. Because this can cause breathing pauses, babies may need a **ventilator** (breathing machine), especially for transfer."
     },
     {
      "type": "paragraph",
      "text": "**Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.**"
     },
     {
      "type": "paragraph",
      "text": "If the upper hole is tight, many babies have an urgent keyhole **Rashkind balloon atrial septostomy**. Under sedation or general anaesthetic, a **catheter** goes via a groin or belly-button vein. A tiny balloon widens the hole."
     },
     {
      "type": "subheading",
      "text": "Arterial switch operation and other repairs"
     },
     {
      "type": "paragraph",
      "text": "The standard UK repair is the **arterial switch operation**, usually in the **first 1 to 2 weeks** (sometimes up to 3 weeks). On a **heart-lung bypass machine**, surgeons swap both arteries back and close any VSD. They also move the tiny **coronary arteries** onto the new aorta. Stay is usually **1 to 2 weeks**."
     },
     {
      "type": "paragraph",
      "text": "Other repairs — like a **Rastelli** or **Nikaidoh** operation — are only for TGA with **both** a VSD and pulmonary stenosis. A Rastelli uses a donor or artificial tube (**conduit**) that does not grow. Children need **planned future keyhole or surgical care**. *(Older adults often had an upper-chamber repair called an **atrial switch**.)*"
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-174",
     "uk-175",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-176",
     "uk-177",
     "uk-178",
     "uk-179",
     "uk-180",
     "uk-070",
     "uk-181",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-182",
     "uk-036",
     "uk-183",
     "uk-184",
     "uk-041",
     "uk-044",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-153",
     "uk-185"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Everyday life: After an arterial switch, outlook is very positive. Most enjoy school, PE, swimming, and sport guided by their cardiologist (heart doctor). Avoid heavy lifting and stay smoke-free.",
     "Lifelong checks: Clinics watch moved coronary arteries, the new aortic valve and root, and heart rhythm lifelong. They also watch branch lung arteries, sometimes widened by a balloon or mesh tube (stent).",
     "Moving to adult care: Moving to adult congenital heart disease (ACHD) clinics starts around ages 12 to 14 (by 13 or 14 under UK guidance). Young people move between 16 and 18.",
     "Future pregnancy: Most women do well after a switch, with pre-pregnancy review and an 18 to 20 week womb scan.",
     "Teeth and endocarditis: Good dental care helps prevent infective endocarditis (heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos.",
     "Dental antibiotics: Needed before certain dental work for unrepaired low-oxygen TGA, 6 months post-surgery, or a remaining defect. Lifelong cover applies for a Rastelli conduit, shunt, or artificial or repaired valve. Ask your heart doctor.",
     "Endocarditis warning signs: Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots (less obvious on brown or black skin).",
     "Urgent check: Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work.",
     "UK support: British Heart Foundation (0808 802 1234) or Children's Heart Federation (0300 561 0065). Also ARC (020 7713 7486), Tiny Tickers (online support; enquiries 0300 102 1508), or Somerville Heart Foundation (0300 015 1998)."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Everyday life:** After an arterial switch, outlook is **very positive**. Most enjoy school, PE, swimming, and sport guided by their **cardiologist** (heart doctor). Avoid heavy lifting and stay smoke-free."
       },
       {
        "text": "**Lifelong checks:** Clinics watch **moved coronary arteries**, the **new aortic valve and root**, and **heart rhythm** lifelong. They also watch **branch lung arteries**, sometimes widened by a balloon or mesh tube (**stent**)."
       },
       {
        "text": "**Moving to adult care:** Moving to **adult congenital heart disease (ACHD)** clinics starts around **ages 12 to 14** (by 13 or 14 under UK guidance). Young people move between **16 and 18**."
       },
       {
        "text": "**Future pregnancy:** Most women do well after a switch, with pre-pregnancy review and an 18 to 20 week womb scan."
       },
       {
        "text": "**Teeth and endocarditis:** Good dental care helps prevent **infective endocarditis** (heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos."
       },
       {
        "text": "**Dental antibiotics:** Needed before certain dental work for **unrepaired low-oxygen TGA**, **6 months post-surgery**, or a **remaining defect**. **Lifelong** cover applies for a **Rastelli conduit**, **shunt**, or **artificial or repaired valve**. Ask your heart doctor."
       },
       {
        "text": "**Endocarditis warning signs:** Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*."
       },
       {
        "text": "**Urgent check:** Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work."
       },
       {
        "text": "**UK support:** **British Heart Foundation** (0808 802 1234) or **Children's Heart Federation** (0300 561 0065). Also **ARC** (020 7713 7486), **Tiny Tickers** (online support; enquiries 0300 102 1508), or **Somerville Heart Foundation** (0300 015 1998)."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-001",
     "uk-002",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-006",
     "uk-067",
     "uk-007",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-174",
     "uk-175",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-176",
     "uk-177",
     "uk-178",
     "uk-179",
     "uk-180",
     "uk-070",
     "uk-181",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-182",
     "uk-036",
     "uk-183",
     "uk-184",
     "uk-041",
     "uk-044",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-153",
     "uk-185"
    ]
   }
  ],
  "questions": [
   "Does our baby have simple TGA, or is there also a hole (VSD) or narrowing to the lungs or main body artery?",
   "Where will our baby be born, and might they need prostaglandin (Prostin) or a keyhole balloon septostomy straight after birth?",
   "When is the arterial switch operation planned, and what does our baby's coronary artery pattern show?",
   "If another repair such as a Rastelli operation is needed, what future planned procedures should we expect as our child grows?",
   "After recovery, what sports and everyday activities are safe, and what will clinic checks watch as our child grows?",
   "Does our child need antibiotics before dental treatment, and who do we contact between appointments if symptoms appear?"
  ],
  "sourceIds": [
   "uk-001",
   "uk-002",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-006",
   "uk-067",
   "uk-007",
   "uk-008",
   "uk-090",
   "uk-078",
   "uk-009",
   "uk-010",
   "uk-011",
   "uk-012",
   "uk-013",
   "uk-174",
   "uk-175",
   "uk-016",
   "uk-015",
   "uk-017",
   "uk-018",
   "uk-095",
   "uk-019",
   "uk-176",
   "uk-177",
   "uk-178",
   "uk-179",
   "uk-180",
   "uk-070",
   "uk-181",
   "uk-034",
   "uk-121",
   "uk-035",
   "uk-182",
   "uk-036",
   "uk-183",
   "uk-184",
   "uk-041",
   "uk-044",
   "uk-087",
   "uk-088",
   "uk-045",
   "uk-046",
   "uk-047",
   "uk-153",
   "uk-185"
  ],
  "checked": "2026-12-29",
  "related": [
   "vsd",
   "coarctation"
  ]
 },
 {
  "id": "hlhs",
  "title": "Hypoplastic left heart syndrome (HLHS)",
  "summary": "The left side of the heart is too small to pump blood to the body. UK teams talk families calmly through all options, including the three-stage Norwood, Glenn and Fontan pathway, comfort care, or ending a pregnancy.",
  "synonyms": [
   "HLHS",
   "hypoplastic left heart",
   "Norwood",
   "Glenn",
   "Fontan",
   "interstage home monitoring"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "hlhs",
   "HLHS",
   "hypoplastic left heart",
   "Norwood",
   "Glenn",
   "Fontan",
   "interstage home monitoring"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "Normally, the right ventricle (right pump) supplies the lungs. The left ventricle (left pump) pumps red blood through the aorta (body artery).",
     "In HLHS, the left ventricle, mitral and aortic valves, and the start of the aorta are tiny or closed. The right ventricle pumps alone.",
     "After birth, red blood crosses an upper opening (foramen ovale or atrial septal defect) to mix with blue blood. It reaches the body via the pulmonary artery (lung artery) and temporary arterial duct (ductus arteriosus)."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Normally, the **right ventricle** (right pump) supplies the lungs. The **left ventricle** (left pump) pumps red blood through the **aorta** (body artery)."
     },
     {
      "type": "paragraph",
      "text": "In **HLHS**, the **left ventricle**, **mitral** and **aortic valves**, and the start of the **aorta** are tiny or closed. The **right ventricle** pumps alone."
     },
     {
      "type": "paragraph",
      "text": "After birth, red blood crosses an upper opening (**foramen ovale** or **atrial septal defect**) to mix with blue blood. It reaches the body via the **pulmonary artery** (lung artery) and temporary **arterial duct** (**ductus arteriosus**)."
     }
    ],
    "sourceIds": [
     "uk-186",
     "gosh-sv-home",
     "uk-187",
     "uk-020",
     "uk-188",
     "uk-189",
     "uk-036",
     "uk-190",
     "uk-119",
     "uk-118",
     "uk-031",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-191",
     "uk-070",
     "uk-060",
     "uk-192",
     "uk-103",
     "uk-101",
     "uk-102",
     "uk-193",
     "uk-024",
     "uk-081",
     "uk-082",
     "uk-149",
     "uk-194",
     "uk-195",
     "uk-196",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-197",
     "uk-018",
     "uk-019",
     "uk-198",
     "uk-051",
     "uk-109",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-039",
     "uk-199",
     "uk-200",
     "uk-201",
     "uk-202",
     "uk-203",
     "uk-204",
     "uk-205",
     "lhm-fontan",
     "uk-206",
     "uk-087",
     "uk-207",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047"
    ]
   },
   {
    "id": "difference",
    "title": "How blood flows differently",
    "paragraphs": [
     "When this duct closes over days, body flow fails fast. Tight upper openings occasionally need urgent keyhole widening.",
     "Nothing you did caused HLHS (1 in 5,600 babies; 2 to 3 in 100 heart babies). Other one-pump hearts have a Single Ventricle guide."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "When this duct closes over days, body flow fails fast. Tight upper openings occasionally need urgent keyhole widening."
     },
     {
      "type": "paragraph",
      "text": "Nothing you did caused HLHS (**1 in 5,600 babies**; 2 to 3 in 100 heart babies). Other one-pump hearts have a **Single Ventricle** guide."
     }
    ],
    "sourceIds": [
     "uk-186",
     "gosh-sv-home",
     "uk-187",
     "uk-020",
     "uk-188",
     "uk-189",
     "uk-036",
     "uk-190",
     "uk-119",
     "uk-118",
     "uk-031",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-191",
     "uk-070",
     "uk-060",
     "uk-192",
     "uk-103",
     "uk-101",
     "uk-102",
     "uk-193",
     "uk-024",
     "uk-081",
     "uk-082",
     "uk-149",
     "uk-194",
     "uk-195",
     "uk-196",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-197",
     "uk-018",
     "uk-019",
     "uk-198",
     "uk-051",
     "uk-109",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-039",
     "uk-199",
     "uk-200",
     "uk-201",
     "uk-202",
     "uk-203",
     "uk-204",
     "uk-205",
     "lhm-fontan",
     "uk-206",
     "uk-087",
     "uk-207",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "Before birth and UK pregnancy options.",
     "The NHS 20-week scan (18 to 21 weeks) spots around 9 in 10 cases in England. Fetal cardiology (unborn-baby heart) teams confirm it by fetal echocardiogram (womb scan) and offer genetic tests.",
     "UK teams support all three UK NHS options calmly:",
     "Three-stage surgery: Birth near a UK heart centre for early care.",
     "Comfort (palliative) care: Peace in hospital, hospice, or home with palliative teams.",
     "Ending the pregnancy: Compassionate care and impartial support.",
     "Newborn transplant is not routine UK care (donors are rare).",
     "Call ARC (Antenatal Results and Choices) (020 7713 7486; text 07908 683004) or Little Hearts Matter (0121 455 8982, daily to 10:00 PM). Also Together for Short Lives (0808 8088 100) and Tiny Tickers online groups (0300 102 1508; WhatsApp 07853 010029, no medical advice).",
     "After birth and heart tests.",
     "Scans miss some cases; nobody is to blame. Newborn checks (72 hours, 6 to 8 weeks) check colour, breathing, and pulses. Most units offer pulse oximetry (oxygen check), though not mandated UK-wide.",
     "Tests: echocardiogram (heart ultrasound), ECG (heart trace), X-ray, blood, genetic tests. Later stages use cardiac catheterisation (vessel tube), MRI (magnetic scan), or CT (X-ray scan)."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Before birth and UK pregnancy options"
     },
     {
      "type": "paragraph",
      "text": "The **NHS 20-week scan** (18 to 21 weeks) spots **around 9 in 10** cases in England. **Fetal cardiology** (unborn-baby heart) teams confirm it by **fetal echocardiogram** (womb scan) and offer genetic tests."
     },
     {
      "type": "paragraph",
      "text": "UK teams support **all three UK NHS options** calmly:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Three-stage surgery:** Birth near a UK heart centre for early care."
       },
       {
        "text": "**Comfort (palliative) care:** Peace in hospital, hospice, or home with palliative teams."
       },
       {
        "text": "**Ending the pregnancy:** Compassionate care and impartial support."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "Newborn transplant is not routine UK care (donors are rare)."
     },
     {
      "type": "paragraph",
      "text": "Call **ARC (Antenatal Results and Choices)** (020 7713 7486; text 07908 683004) or **Little Hearts Matter** (0121 455 8982, daily to 10:00 PM). Also **Together for Short Lives** (0808 8088 100) and **Tiny Tickers** online groups (0300 102 1508; WhatsApp 07853 010029, no medical advice)."
     },
     {
      "type": "subheading",
      "text": "After birth and heart tests"
     },
     {
      "type": "paragraph",
      "text": "Scans miss some cases; nobody is to blame. Newborn checks (**72 hours**, **6 to 8 weeks**) check colour, breathing, and pulses. Most units offer **pulse oximetry** (oxygen check), though not mandated UK-wide."
     },
     {
      "type": "paragraph",
      "text": "Tests: **echocardiogram** (heart ultrasound), **ECG** (heart trace), X-ray, blood, genetic tests. Later stages use **cardiac catheterisation** (vessel tube), **MRI** (magnetic scan), or **CT** (X-ray scan)."
     }
    ],
    "sourceIds": [
     "uk-186",
     "gosh-sv-home",
     "uk-187",
     "uk-020",
     "uk-188",
     "uk-189",
     "uk-036",
     "uk-190",
     "uk-119",
     "uk-118",
     "uk-031",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-191",
     "uk-070",
     "uk-060",
     "uk-192",
     "uk-103",
     "uk-101",
     "uk-102",
     "uk-193",
     "uk-024",
     "uk-081",
     "uk-082",
     "uk-149",
     "uk-194",
     "uk-195",
     "uk-196",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-197",
     "uk-018",
     "uk-019",
     "uk-198",
     "uk-051",
     "uk-109",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-039",
     "uk-199",
     "uk-200",
     "uk-201",
     "uk-202",
     "uk-203",
     "uk-204",
     "uk-205",
     "lhm-fontan",
     "uk-206",
     "uk-087",
     "uk-207",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Newborn signs and expected lower oxygen levels.",
     "Undiagnosed babies become unwell fast as the duct closes. Signs: blue, grey, pale, or mottled skin, fast breathing, poor feeds, cold limbs, weak groin pulses, or floppiness.",
     "Usual oxygen sits lower (75% to 85%) pre-Stage 3, reaching 90s% post-Fontan (lower with a relief hole). Know your personal target range; tell paramedics, GPs, and A&E.",
     "Who to contact in the UK.",
     "In hospital, alert staff. At home:",
     "Cardiac nurse / open ward: Monitoring alerts, poor feeds or growth, vomiting or diarrhoea (fluid loss risks clots), fever, or medicines.",
     "Urgent GP / 111: GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), NHS 111 Wales. Phone 111 for under-5s or care plans. Northern Ireland: GP, GP out-of-hours, Phone First (no 111).",
     "Call 999 straight away (do not drive to A&E) if your child:",
     "Turns more blue or grey than usual, pale, or mottled (brown or black skin: check lips, tongue, gums, palms, soles, eyelids)",
     "Struggles to breathe, grunts, or pauses",
     "Drops below oxygen limit, feels cold, or turns floppy",
     "Has chest pain, fainting, dizziness, or a fast, uneven heartbeat"
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Newborn signs and expected lower oxygen levels"
     },
     {
      "type": "paragraph",
      "text": "Undiagnosed babies become unwell fast as the duct closes. Signs: blue, grey, pale, or mottled skin, fast breathing, poor feeds, cold limbs, weak groin pulses, or floppiness."
     },
     {
      "type": "paragraph",
      "text": "Usual oxygen sits lower (**75% to 85%**) pre-Stage 3, reaching **90s%** post-Fontan (lower with a relief hole). Know your **personal target range**; tell paramedics, GPs, and A&E."
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, alert staff. At home:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac nurse / open ward:** Monitoring alerts, poor feeds or growth, **vomiting or diarrhoea** (fluid loss risks clots), fever, or medicines."
       },
       {
        "text": "**Urgent GP / 111:** GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), **NHS 111 Wales**. Phone 111 for under-5s or care plans. **Northern Ireland:** GP, **GP out-of-hours**, **Phone First** (no 111)."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Call 999 straight away (do not drive to A&E)** if your child:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Turns **more blue or grey than usual**, pale, or mottled *(**brown or black skin:** check lips, tongue, gums, palms, soles, eyelids)*"
       },
       {
        "text": "Struggles to breathe, grunts, or pauses"
       },
       {
        "text": "Drops below oxygen limit, feels cold, or turns floppy"
       },
       {
        "text": "Has chest pain, fainting, dizziness, or a fast, uneven heartbeat"
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-186",
     "gosh-sv-home",
     "uk-187",
     "uk-020",
     "uk-188",
     "uk-189",
     "uk-036",
     "uk-190",
     "uk-119",
     "uk-118",
     "uk-031",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-191",
     "uk-070",
     "uk-060",
     "uk-192",
     "uk-103",
     "uk-101",
     "uk-102",
     "uk-193",
     "uk-024",
     "uk-081",
     "uk-082",
     "uk-149",
     "uk-194",
     "uk-195",
     "uk-196",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-197",
     "uk-018",
     "uk-019",
     "uk-198",
     "uk-051",
     "uk-109",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-039",
     "uk-199",
     "uk-200",
     "uk-201",
     "uk-202",
     "uk-203",
     "uk-204",
     "uk-205",
     "lhm-fontan",
     "uk-206",
     "uk-087",
     "uk-207",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Newborn stabilisation before Stage 1.",
     "Newborns start prostaglandin (often called Prostin) via an intravenous (into a vein) drip in NICU (neonatal) or PICU (paediatric intensive care) to keep the duct open. Teams balance flow (often room air), support feeds, and widen tight openings by catheter.",
     "The three-stage UK surgical pathway.",
     "Three stages re-route blood so the right pump serves the body (not a two-pump cure):",
     "Stage 1 — Norwood (1 to 2 weeks): Surgery on a heart-lung bypass machine builds a body artery and widens the upper opening. Lung flow uses a small tube (modified Blalock-Taussig-Thomas shunt or Sano conduit).",
     "Hybrid: Small or high-risk babies may get lung bands and a ductal mesh tube (stent), then a bigger Stage 2.",
     "Stage 2 — Glenn / hemi-Fontan (3 to 6 months): Removes the first tube; joins upper vein to lung arteries (oxygen 75% to 85%).",
     "Stage 3 — Fontan / Total Cavopulmonary Connection (TCPC): Around 2 to 5 years (often 3 to 5). Joins lower vein to lung arteries, often with a relief hole (fenestration). Oxygen reaches the 90s%; chest fluid can lengthen stay.",
     "UK Interstage Home Monitoring Programme.",
     "The interstage gap between Stages 1 and 2 is fragile. Eligible families join UK home monitoring; some stay in hospital.",
     "Nurses teach home oxygen monitor, scales, basic life support, and nasogastric (NG) feeding tube (nose to tummy) care with dietitians. Log oxygen, weights, and feeds with weekly nurse calls and open ward access. Call for oxygen below limit or unusually high, poor feeds, weight loss, vomiting or diarrhoea, or breathing changes. Call 999 for collapse.",
     "Heart medicines and flu vaccine safety.",
     "Low-dose aspirin: Stops clots; avoid ibuprofen (paracetamol usually safe). Call your team or GP for chickenpox, flu, or 38°C+ fever with vomiting (rare Reye's syndrome, a serious liver-brain illness). Never stop aspirin yourself. Use the injected NHS flu vaccine (from 6 months), not live nasal spray.",
     "Warfarin: Used post-Fontan in some centres, checked by INR (clotting) tests.",
     "Fluid and heart medicines: Medicines helping kidneys clear extra fluid (diuretics, like furosemide, spironolactone). Also blood-vessel relaxers (ACE inhibitors, like captopril, enalapril). Check liquid strength; ask before ibuprofen.",
     "Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Newborn stabilisation before Stage 1"
     },
     {
      "type": "paragraph",
      "text": "Newborns start **prostaglandin (often called Prostin)** via an **intravenous (into a vein)** drip in **NICU** (neonatal) or **PICU** (paediatric intensive care) to keep the duct open. Teams balance flow (often room air), support feeds, and widen tight openings by catheter."
     },
     {
      "type": "subheading",
      "text": "The three-stage UK surgical pathway"
     },
     {
      "type": "paragraph",
      "text": "Three stages re-route blood so the right pump serves the body (not a two-pump cure):"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Stage 1 — Norwood (1 to 2 weeks):** Surgery on a **heart-lung bypass machine** builds a body artery and widens the upper opening. Lung flow uses a small tube (**modified Blalock-Taussig-Thomas shunt** or **Sano conduit**)."
       },
       {
        "text": "**Hybrid:** Small or high-risk babies may get lung bands and a ductal mesh tube (**stent**), then a bigger Stage 2."
       },
       {
        "text": "**Stage 2 — Glenn / hemi-Fontan (3 to 6 months):** Removes the first tube; joins upper vein to lung arteries (oxygen **75% to 85%**)."
       },
       {
        "text": "**Stage 3 — Fontan / Total Cavopulmonary Connection (TCPC):** Around **2 to 5 years** (often 3 to 5). Joins lower vein to lung arteries, often with a relief hole (**fenestration**). Oxygen reaches the **90s%**; chest fluid can lengthen stay."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "UK Interstage Home Monitoring Programme"
     },
     {
      "type": "paragraph",
      "text": "The **interstage** gap between Stages 1 and 2 is fragile. Eligible families join UK home monitoring; some stay in hospital."
     },
     {
      "type": "paragraph",
      "text": "Nurses teach **home oxygen monitor**, **scales**, **basic life support**, and **nasogastric (NG) feeding tube** (nose to tummy) care with dietitians. Log oxygen, weights, and feeds with weekly nurse calls and **open ward access**. Call for oxygen **below limit or unusually high**, poor feeds, weight loss, **vomiting or diarrhoea**, or breathing changes. Call **999** for collapse."
     },
     {
      "type": "subheading",
      "text": "Heart medicines and flu vaccine safety"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Low-dose aspirin:** Stops clots; avoid **ibuprofen** (**paracetamol** usually safe). Call your team or GP for **chickenpox, flu, or 38°C+ fever with vomiting** (rare **Reye's syndrome**, a serious liver-brain illness). Never stop aspirin yourself. Use the **injected NHS flu vaccine** (from 6 months), **not live nasal spray**."
       },
       {
        "text": "**Warfarin:** Used post-Fontan in some centres, checked by **INR** (clotting) tests."
       },
       {
        "text": "**Fluid and heart medicines:** Medicines helping kidneys clear extra fluid (**diuretics**, like **furosemide**, **spironolactone**). Also blood-vessel relaxers (**ACE inhibitors**, like **captopril**, **enalapril**). Check liquid strength; ask before ibuprofen."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.**"
     }
    ],
    "sourceIds": [
     "uk-186",
     "gosh-sv-home",
     "uk-187",
     "uk-020",
     "uk-188",
     "uk-189",
     "uk-036",
     "uk-190",
     "uk-119",
     "uk-118",
     "uk-031",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-191",
     "uk-070",
     "uk-060",
     "uk-192",
     "uk-103",
     "uk-101",
     "uk-102",
     "uk-193",
     "uk-024",
     "uk-081",
     "uk-082",
     "uk-149",
     "uk-194",
     "uk-195",
     "uk-196",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-197",
     "uk-018",
     "uk-019",
     "uk-198",
     "uk-051",
     "uk-109",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-039",
     "uk-199",
     "uk-200",
     "uk-201",
     "uk-202",
     "uk-203",
     "uk-204",
     "uk-205",
     "lhm-fontan",
     "uk-206",
     "uk-087",
     "uk-207",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Lifelong checks: Echocardiograms, ECG, MRI, blood, and exercise tests check heart, rhythm, kidneys, bones, growth, and learning. Adult congenital heart disease (ACHD) transition starts 12 to 14, finishing 16 to 18.",
     "Liver and gut: Raised vein pressure needs liver checks (from teens) and gut protein loss watch. Report lasting diarrhoea, tummy or leg swelling, or tiredness.",
     "School and daily care: Most enjoy school and self-paced activity (muscles aid flow). Avoid collision sports on warfarin; check sport with your cardiologist (heart doctor). Stay hydrated, avoid smoking, limit alcohol, carry clinic letters and ECG, and plan non-cardiac surgery with your heart team.",
     "Contraception and pregnancy: Avoid oestrogen (combined pill); progestogen-only suits. See ACHD and pregnancy heart teams first to switch warfarin safely; an 18 to 20 week womb scan is offered.",
     "Teeth and dental care: Good mouth care prevents infective endocarditis (heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months, avoid piercings or tattoos. HLHS needs lifelong antibiotics before certain dental work; tell your dentist.",
     "Warning signs: Unexplained 38°C+ fever, chills, night sweats, tiredness, weight loss, or aches. Check skin, palms, soles, or nails for spots (less obvious on brown or black skin). Contact GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly, mentioning HLHS and recent heart or dental work.",
     "UK support: Little Hearts Matter (0121 455 8982, daily to 10:00 PM) and British Heart Foundation (0808 802 1234). Also Children's Heart Federation (0300 561 0065), Somerville Heart Foundation (0300 015 1998), plus antenatal lines above."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Lifelong checks:** **Echocardiograms**, **ECG**, **MRI**, blood, and exercise tests check heart, rhythm, kidneys, bones, growth, and learning. **Adult congenital heart disease (ACHD)** transition starts **12 to 14**, finishing **16 to 18**."
       },
       {
        "text": "**Liver and gut:** Raised vein pressure needs **liver** checks (from teens) and **gut protein loss** watch. Report lasting **diarrhoea**, tummy or leg swelling, or tiredness."
       },
       {
        "text": "**School and daily care:** Most enjoy school and **self-paced activity** (muscles aid flow). Avoid collision sports on warfarin; check sport with your **cardiologist** (heart doctor). **Stay hydrated**, avoid smoking, limit alcohol, carry clinic letters and **ECG**, and **plan non-cardiac surgery with your heart team**."
       },
       {
        "text": "**Contraception and pregnancy:** Avoid oestrogen (combined pill); progestogen-only suits. See **ACHD** and pregnancy heart teams first to switch warfarin safely; an 18 to 20 week womb scan is offered."
       },
       {
        "text": "**Teeth and dental care:** Good mouth care prevents **infective endocarditis** (heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months, avoid piercings or tattoos. HLHS needs **lifelong antibiotics before certain dental work**; tell your dentist."
       },
       {
        "text": "**Warning signs:** Unexplained **38°C+ fever**, chills, night sweats, tiredness, weight loss, or aches. Check skin, palms, soles, or nails for spots *(less obvious on **brown or black skin**)*. Contact GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First **promptly**, mentioning HLHS and recent heart or dental work."
       },
       {
        "text": "**UK support:** **Little Hearts Matter** (0121 455 8982, daily to 10:00 PM) and **British Heart Foundation** (0808 802 1234). Also **Children's Heart Federation** (0300 561 0065), **Somerville Heart Foundation** (0300 015 1998), plus antenatal lines above."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-186",
     "gosh-sv-home",
     "uk-187",
     "uk-020",
     "uk-188",
     "uk-189",
     "uk-036",
     "uk-190",
     "uk-119",
     "uk-118",
     "uk-031",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-191",
     "uk-070",
     "uk-060",
     "uk-192",
     "uk-103",
     "uk-101",
     "uk-102",
     "uk-193",
     "uk-024",
     "uk-081",
     "uk-082",
     "uk-149",
     "uk-194",
     "uk-195",
     "uk-196",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-197",
     "uk-018",
     "uk-019",
     "uk-198",
     "uk-051",
     "uk-109",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-039",
     "uk-199",
     "uk-200",
     "uk-201",
     "uk-202",
     "uk-203",
     "uk-204",
     "uk-205",
     "lhm-fontan",
     "uk-206",
     "uk-087",
     "uk-207",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047"
    ]
   }
  ],
  "questions": [
   "Which parts of our baby's left heart are underdeveloped, and is the upper opening wide enough?",
   "What are all our options during pregnancy and after birth, and who can support our family?",
   "Which first-stage procedure do you recommend — a Norwood operation or a hybrid procedure — and why?",
   "What will our baby's usual oxygen level be between stages, and how does home monitoring work?",
   "Which blood-thinning or heart medicines will our child need, and what flu vaccine or viral illness rules apply?",
   "What lifelong checks will our child need after Fontan surgery, including dental antibiotics, liver checks, and school support?"
  ],
  "sourceIds": [
   "uk-186",
   "gosh-sv-home",
   "uk-187",
   "uk-020",
   "uk-188",
   "uk-189",
   "uk-036",
   "uk-190",
   "uk-119",
   "uk-118",
   "uk-031",
   "uk-034",
   "uk-121",
   "uk-061",
   "uk-035",
   "uk-191",
   "uk-070",
   "uk-060",
   "uk-192",
   "uk-103",
   "uk-101",
   "uk-102",
   "uk-193",
   "uk-024",
   "uk-081",
   "uk-082",
   "uk-149",
   "uk-194",
   "uk-195",
   "uk-196",
   "uk-016",
   "uk-015",
   "uk-017",
   "uk-197",
   "uk-018",
   "uk-019",
   "uk-198",
   "uk-051",
   "uk-109",
   "uk-001",
   "uk-002",
   "uk-067",
   "uk-007",
   "uk-006",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-008",
   "uk-090",
   "uk-078",
   "uk-010",
   "uk-011",
   "uk-012",
   "uk-013",
   "uk-039",
   "uk-199",
   "uk-200",
   "uk-201",
   "uk-202",
   "uk-203",
   "uk-204",
   "uk-205",
   "lhm-fontan",
   "uk-206",
   "uk-087",
   "uk-207",
   "uk-041",
   "uk-044",
   "uk-043",
   "uk-088",
   "uk-045",
   "uk-046",
   "uk-047"
  ],
  "checked": "2026-12-29",
  "related": [
   "single-ventricle",
   "pda"
  ]
 },
 {
  "id": "single-ventricle",
  "title": "Single ventricle conditions",
  "summary": "A group of heart conditions where only one lower pumping chamber does the main work. Care often follows a three-stage UK pathway with expected lower oxygen levels between stages and lifelong specialist follow-up.",
  "synonyms": [
   "functionally univentricular heart",
   "Fontan circulation",
   "double inlet ventricle",
   "tricuspid atresia",
   "Glenn",
   "TCPC",
   "interstage home monitoring"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "single-ventricle",
   "functionally univentricular heart",
   "Fontan circulation",
   "double inlet ventricle",
   "tricuspid atresia",
   "Glenn",
   "TCPC",
   "interstage home monitoring"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "Normally, two lower chambers (ventricles) pump blood: right to lungs (\"blue\"), left to body (\"red\").",
     "In a single ventricle condition (functionally univentricular heart), one pump sends mixed blood to lungs and body. Nothing you did caused it; these affect 5 to 6 in 100 UK children needing heart care."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Normally, two lower chambers (**ventricles**) pump blood: right to lungs (\"blue\"), left to body (\"red\")."
     },
     {
      "type": "paragraph",
      "text": "In a **single ventricle condition** (**functionally univentricular heart**), one pump sends mixed blood to lungs and body. Nothing you did caused it; these affect **5 to 6 in 100** UK children needing heart care."
     }
    ],
    "sourceIds": [
     "uk-208",
     "uk-187",
     "gosh-sv",
     "uk-209",
     "uk-020",
     "uk-190",
     "uk-118",
     "uk-119",
     "uk-210",
     "uk-211",
     "uk-212",
     "uk-213",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-070",
     "uk-060",
     "uk-031",
     "uk-036",
     "uk-101",
     "uk-102",
     "uk-214",
     "uk-193",
     "uk-024",
     "uk-082",
     "uk-081",
     "uk-001",
     "uk-067",
     "uk-002",
     "uk-007",
     "uk-198",
     "uk-051",
     "uk-109",
     "uk-215",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-216",
     "uk-217",
     "uk-194",
     "uk-197",
     "uk-196",
     "uk-218",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-039",
     "uk-199",
     "uk-200",
     "uk-201",
     "uk-202",
     "uk-204",
     "lhm-fontan",
     "uk-207",
     "uk-219",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-046"
    ]
   },
   {
    "id": "difference",
    "title": "Common single ventricle conditions",
    "paragraphs": [
     "Tricuspid atresia (missing right valve) and double inlet left ventricle (DILV) (both upper chambers feed one pump).",
     "Pulmonary atresia with intact ventricular septum (PA-IVS) (sealed lung valve) and unbalanced atrioventricular septal defect (AVSD) (one small pump).",
     "Atrial isomerism (heterotaxy): Unusual organ layout with complex heart defects. Hypoplastic left heart syndrome (HLHS) has its own guide.",
     "Expected lower oxygen levels.",
     "Mixed blood lowers baseline oxygen before Stage 3 (typically 75% to 85%). After Stage 3 (Fontan), levels reach the 90s%, or slightly less with a relief hole (fenestration).",
     "Your cardiologist (heart doctor) sets your personal target. Always tell non-cardiac doctors, paramedics, and A&E staff your usual range."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Tricuspid atresia** (missing right valve) and **double inlet left ventricle (DILV)** (both upper chambers feed one pump)."
       },
       {
        "text": "**Pulmonary atresia with intact ventricular septum (PA-IVS)** (sealed lung valve) and **unbalanced atrioventricular septal defect (AVSD)** (one small pump)."
       },
       {
        "text": "**Atrial isomerism (heterotaxy):** Unusual organ layout with complex heart defects. **Hypoplastic left heart syndrome (HLHS)** has its own guide."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Expected lower oxygen levels"
     },
     {
      "type": "paragraph",
      "text": "Mixed blood lowers baseline oxygen before Stage 3 (**typically 75% to 85%**). After Stage 3 (Fontan), levels reach the **90s%**, or slightly less with a relief hole (**fenestration**)."
     },
     {
      "type": "paragraph",
      "text": "Your **cardiologist** (heart doctor) sets your **personal target**. **Always tell non-cardiac doctors, paramedics, and A&E staff your usual range.**"
     }
    ],
    "sourceIds": [
     "uk-208",
     "uk-187",
     "gosh-sv",
     "uk-209",
     "uk-020",
     "uk-190",
     "uk-118",
     "uk-119",
     "uk-210",
     "uk-211",
     "uk-212",
     "uk-213",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-070",
     "uk-060",
     "uk-031",
     "uk-036",
     "uk-101",
     "uk-102",
     "uk-214",
     "uk-193",
     "uk-024",
     "uk-082",
     "uk-081",
     "uk-001",
     "uk-067",
     "uk-002",
     "uk-007",
     "uk-198",
     "uk-051",
     "uk-109",
     "uk-215",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-216",
     "uk-217",
     "uk-194",
     "uk-197",
     "uk-196",
     "uk-218",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-039",
     "uk-199",
     "uk-200",
     "uk-201",
     "uk-202",
     "uk-204",
     "lhm-fontan",
     "uk-207",
     "uk-219",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-046"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "Before birth and your UK choices.",
     "The NHS 20-week scan (18 to 21 weeks) spots more than 9 in 10 cases in England. A fetal cardiology (unborn-baby heart) team does a fetal echocardiogram (womb scan) and offers genetic checks.",
     "Teams calmly support all three NHS choices:",
     "Planned staged surgery: Birth near a UK heart centre; newborn transplant is not routine.",
     "Comfort (palliative) care: Palliative teams and hospices support comfort, alone or alongside active care.",
     "Ending the pregnancy: Supported kindly within NHS care.",
     "Call Little Hearts Matter (0121 455 8982, daily until 10:00 PM) or ARC (Antenatal Results and Choices) (020 7713 7486; text 07908 683004). Also Together for Short Lives (0808 8088 100) or Tiny Tickers (online groups; non-medical 0300 102 1508).",
     "After birth and heart tests.",
     "Newborn checks (72 hours, 6 to 8 weeks) check colour, breathing, pulses, and murmurs. Most units offer pulse oximetry (oxygen check), though not mandated UK-wide.",
     "Echocardiogram (heart ultrasound), ECG (heart trace), X-ray, CT (X-ray scan), MRI (magnetic scan), or catheter (thin-tube) tests guide care. Atrial isomerism needs a spleen scan."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Before birth and your UK choices"
     },
     {
      "type": "paragraph",
      "text": "The **NHS 20-week scan** (18 to 21 weeks) spots **more than 9 in 10** cases in England. A **fetal cardiology** (unborn-baby heart) team does a **fetal echocardiogram** (womb scan) and offers genetic checks."
     },
     {
      "type": "paragraph",
      "text": "Teams calmly support **all three NHS choices**:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Planned staged surgery:** Birth near a UK heart centre; newborn transplant is not routine."
       },
       {
        "text": "**Comfort (palliative) care:** Palliative teams and hospices support comfort, alone or alongside active care."
       },
       {
        "text": "**Ending the pregnancy:** Supported kindly within NHS care."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "Call **Little Hearts Matter** (0121 455 8982, daily until 10:00 PM) or **ARC (Antenatal Results and Choices)** (020 7713 7486; text 07908 683004). Also **Together for Short Lives** (0808 8088 100) or **Tiny Tickers** (online groups; non-medical 0300 102 1508)."
     },
     {
      "type": "subheading",
      "text": "After birth and heart tests"
     },
     {
      "type": "paragraph",
      "text": "Newborn checks (**72 hours**, **6 to 8 weeks**) check colour, breathing, pulses, and murmurs. Most units offer **pulse oximetry** (oxygen check), though not mandated UK-wide."
     },
     {
      "type": "paragraph",
      "text": "**Echocardiogram** (heart ultrasound), **ECG** (heart trace), X-ray, **CT** (X-ray scan), **MRI** (magnetic scan), or **catheter** (thin-tube) tests guide care. **Atrial isomerism** needs a **spleen** scan."
     }
    ],
    "sourceIds": [
     "uk-208",
     "uk-187",
     "gosh-sv",
     "uk-209",
     "uk-020",
     "uk-190",
     "uk-118",
     "uk-119",
     "uk-210",
     "uk-211",
     "uk-212",
     "uk-213",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-070",
     "uk-060",
     "uk-031",
     "uk-036",
     "uk-101",
     "uk-102",
     "uk-214",
     "uk-193",
     "uk-024",
     "uk-082",
     "uk-081",
     "uk-001",
     "uk-067",
     "uk-002",
     "uk-007",
     "uk-198",
     "uk-051",
     "uk-109",
     "uk-215",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-216",
     "uk-217",
     "uk-194",
     "uk-197",
     "uk-196",
     "uk-218",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-039",
     "uk-199",
     "uk-200",
     "uk-201",
     "uk-202",
     "uk-204",
     "lhm-fontan",
     "uk-207",
     "uk-219",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-046"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Warning signs in babies and older children.",
     "Oxygen or feeds: Bluer, greyer, or paler skin, or oxygen below target. Watch hard breathing (ribs pulling in), sweats, poor feeds, weight loss, puffiness, or fever (urgent with no spleen).",
     "Tummy bugs: Vomiting, diarrhoea, or fewer wet nappies cause dehydration and risk shunt clots; call urgently.",
     "Fontan signs: Tiring, fast heartbeats, dizziness, tummy or leg swelling with diarrhoea, or coughing rubbery plugs.",
     "Who to contact in the UK.",
     "In hospital, alert staff. At home:",
     "Cardiac liaison nurse / home team: Low oxygen, weight loss, tummy bugs, puffiness, fever, or medicines; many have open ward access.",
     "Urgent GP / 111: GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or care plans. Northern Ireland: GP, GP out-of-hours, or Phone First (no 111).",
     "Call 999 straight away (do not drive to A&E) if your child:",
     "Turns bluer, greyer, pale, or mottled than usual (brown or black skin: check lips, tongue, gums, palms, soles, eyelids)",
     "Struggles to breathe, breathes very fast, or pauses",
     "Turns limp, floppy, cold, unresponsive, or collapses",
     "Has chest pain, dizziness, fainting, or a fast, uneven heartbeat"
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Warning signs in babies and older children"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Oxygen or feeds:** Bluer, greyer, or paler skin, or oxygen below target. Watch hard breathing (ribs pulling in), sweats, poor feeds, weight loss, puffiness, or fever (urgent with no spleen)."
       },
       {
        "text": "**Tummy bugs:** **Vomiting, diarrhoea, or fewer wet nappies** cause dehydration and risk shunt clots; call urgently."
       },
       {
        "text": "**Fontan signs:** Tiring, fast heartbeats, dizziness, tummy or leg swelling with diarrhoea, or coughing rubbery plugs."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, alert staff. At home:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse / home team:** Low oxygen, weight loss, tummy bugs, puffiness, fever, or medicines; many have open ward access."
       },
       {
        "text": "**Urgent GP / 111:** GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or care plans. **Northern Ireland:** GP, **GP out-of-hours**, or **Phone First** (no 111)."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Call 999 straight away (do not drive to A&E)** if your child:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Turns **bluer, greyer, pale, or mottled than usual** *(**brown or black skin:** check lips, tongue, gums, palms, soles, eyelids)*"
       },
       {
        "text": "Struggles to breathe, breathes very fast, or pauses"
       },
       {
        "text": "Turns limp, floppy, cold, unresponsive, or collapses"
       },
       {
        "text": "Has chest pain, dizziness, fainting, or a fast, uneven heartbeat"
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-208",
     "uk-187",
     "gosh-sv",
     "uk-209",
     "uk-020",
     "uk-190",
     "uk-118",
     "uk-119",
     "uk-210",
     "uk-211",
     "uk-212",
     "uk-213",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-070",
     "uk-060",
     "uk-031",
     "uk-036",
     "uk-101",
     "uk-102",
     "uk-214",
     "uk-193",
     "uk-024",
     "uk-082",
     "uk-081",
     "uk-001",
     "uk-067",
     "uk-002",
     "uk-007",
     "uk-198",
     "uk-051",
     "uk-109",
     "uk-215",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-216",
     "uk-217",
     "uk-194",
     "uk-197",
     "uk-196",
     "uk-218",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-039",
     "uk-199",
     "uk-200",
     "uk-201",
     "uk-202",
     "uk-204",
     "lhm-fontan",
     "uk-207",
     "uk-219",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-046"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Surgery cannot build a second pump; up to three stages re-route blood.",
     "Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.",
     "Stage 1 and UK home monitoring.",
     "Newborns may need neonatal (NICU) or paediatric intensive care (PICU). Duct-dependent babies receive prostaglandin (often called Prostin) via an intravenous (into a vein) drip.",
     "Stage 1 happens in the first days or weeks:",
     "Low lung flow: Modified Blalock-Taussig-Thomas shunt (small tube), keyhole duct stent (mesh tube), or valve opening (PA-IVS).",
     "High lung flow: Pulmonary artery band (tightening band) protecting the lungs.",
     "Blocked body flow: Norwood or Damus-Kaye-Stansel (body-artery repair).",
     "Balanced flow: Some skip Stage 1 to Stage 2.",
     "UK Home Monitoring Programmes lend scales and oxygen monitors between Stages 1 and 2. Track daily oxygen, weights, and feeds with weekly nurse and dietitian calls. High-energy feeds or a nasogastric (NG) feeding tube (nose to tummy) aid growth.",
     "Stage 2 (Glenn) and Stage 3 (Fontan).",
     "Stage 2 (Glenn): Usually 3 to 6 months (up to 9 months with growth). Joins the upper vein to lung arteries and removes Stage 1 tubes or bands. Oxygen stays 75% to 85%; daily monitoring ends.",
     "Stage 3 (Fontan / Total Cavopulmonary Connection): Usually 2 to 5 years (often 3 to 5 years, before school). Joins the lower vein to lung arteries for passive flow. A relief hole (fenestration) may help; drains or low-fat feeds can lengthen stay.",
     "Medicines and spleen protection.",
     "Aspirin: Daily low-dose aspirin stops clots; avoid ibuprofen. Call your team for chickenpox or flu (rare Reye's syndrome, a liver-brain illness). Use the injected flu vaccine, not live nasal spray.",
     "Warfarin and heart drugs: Older children may take warfarin (INR clotting checks; no contact sports) or newer thinners. Some take medicines helping kidneys clear extra fluid (diuretics), like furosemide and spironolactone, or captopril (vessel relaxer).",
     "Spleen safety (atrial isomerism): Missing or weak spleens need daily protective antibiotics (penicillin V), extra vaccines, a spleen alert card, and prompt fever checks."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Surgery cannot build a second pump; up to three stages re-route blood."
     },
     {
      "type": "paragraph",
      "text": "**Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.**"
     },
     {
      "type": "subheading",
      "text": "Stage 1 and UK home monitoring"
     },
     {
      "type": "paragraph",
      "text": "Newborns may need **neonatal (NICU)** or **paediatric intensive care (PICU)**. Duct-dependent babies receive **prostaglandin (often called Prostin)** via an **intravenous (into a vein)** drip."
     },
     {
      "type": "paragraph",
      "text": "Stage 1 happens in the **first days or weeks**:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Low lung flow:** **Modified Blalock-Taussig-Thomas shunt** (small tube), keyhole **duct stent** (mesh tube), or **valve opening** (**PA-IVS**)."
       },
       {
        "text": "**High lung flow:** **Pulmonary artery band** (tightening band) protecting the lungs."
       },
       {
        "text": "**Blocked body flow:** **Norwood** or **Damus-Kaye-Stansel** (body-artery repair)."
       },
       {
        "text": "**Balanced flow:** Some skip Stage 1 to Stage 2."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "UK **Home Monitoring Programmes** lend scales and oxygen monitors between Stages 1 and 2. Track daily oxygen, weights, and feeds with weekly nurse and **dietitian** calls. High-energy feeds or a **nasogastric (NG) feeding tube** (nose to tummy) aid growth."
     },
     {
      "type": "subheading",
      "text": "Stage 2 (Glenn) and Stage 3 (Fontan)"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Stage 2 (Glenn):** Usually **3 to 6 months** (up to **9 months** with growth). Joins the upper vein to lung arteries and removes Stage 1 tubes or bands. Oxygen stays **75% to 85%**; daily monitoring ends."
       },
       {
        "text": "**Stage 3 (Fontan / Total Cavopulmonary Connection):** Usually **2 to 5 years** (often **3 to 5 years**, before school). Joins the lower vein to lung arteries for passive flow. A relief hole (**fenestration**) may help; drains or low-fat feeds can lengthen stay."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Medicines and spleen protection"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Aspirin:** Daily **low-dose aspirin** stops clots; avoid **ibuprofen**. Call your team for **chickenpox or flu** (rare **Reye's syndrome**, a liver-brain illness). Use the **injected flu vaccine, not live nasal spray**."
       },
       {
        "text": "**Warfarin and heart drugs:** Older children may take **warfarin** (**INR** clotting checks; no contact sports) or newer thinners. Some take medicines helping kidneys clear extra fluid (**diuretics**), like **furosemide** and **spironolactone**, or **captopril** (vessel relaxer)."
       },
       {
        "text": "**Spleen safety (atrial isomerism):** Missing or weak spleens need **daily protective antibiotics** (**penicillin V**), **extra vaccines**, a **spleen alert card**, and prompt fever checks."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-208",
     "uk-187",
     "gosh-sv",
     "uk-209",
     "uk-020",
     "uk-190",
     "uk-118",
     "uk-119",
     "uk-210",
     "uk-211",
     "uk-212",
     "uk-213",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-070",
     "uk-060",
     "uk-031",
     "uk-036",
     "uk-101",
     "uk-102",
     "uk-214",
     "uk-193",
     "uk-024",
     "uk-082",
     "uk-081",
     "uk-001",
     "uk-067",
     "uk-002",
     "uk-007",
     "uk-198",
     "uk-051",
     "uk-109",
     "uk-215",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-216",
     "uk-217",
     "uk-194",
     "uk-197",
     "uk-196",
     "uk-218",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-039",
     "uk-199",
     "uk-200",
     "uk-201",
     "uk-202",
     "uk-204",
     "lhm-fontan",
     "uk-207",
     "uk-219",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-046"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Heart, liver and gut: Lifelong checks watch heart, rhythm (rarely an outside pacemaker battery box), kidneys, bones, and growth. Teams monitor Fontan-associated liver disease (scarring), protein-losing enteropathy (swelling, diarrhoea), plastic bronchitis (rubbery plugs), or rarely transplant.",
     "School, play and surgery: Most attend mainstream school. Self-paced play, leg strength, and hydration help; avoid smoking, vaping, and alcohol. Tell your heart team before any non-cardiac or keyhole (laparoscopic) surgery, as tummy gas affects flow.",
     "Teeth and endocarditis: Good mouth care helps prevent infective endocarditis (heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months, avoid piercings or tattoos. Confirm lifelong dental antibiotics in writing.",
     "Endocarditis signs: Fever (38°C+), chills, night sweats, tiredness, weight loss, or aches start over days or weeks. Watch skin, palm, sole, or nail spots (less obvious on brown or black skin). Contact GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly, noting the heart condition and recent dental work.",
     "Growing up and pregnancy: Moving to adult congenital heart disease (ACHD) starts at 12 to 14, ending 16 to 18. Avoid oestrogen pills (combined pill); progestogen-only suits. Plan pregnancy early with a Pregnancy Heart Team (18 to 20 week scan offered).",
     "UK support: Little Hearts Matter (0121 455 8982) or British Heart Foundation (0808 802 1234). Also Children's Heart Federation (0300 561 0065) or Somerville Heart Foundation (0300 015 1998). Pregnancy lines are above."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Heart, liver and gut:** Lifelong checks watch heart, rhythm (rarely an outside **pacemaker** battery box), kidneys, bones, and growth. Teams monitor **Fontan-associated liver disease** (scarring), **protein-losing enteropathy** (swelling, diarrhoea), **plastic bronchitis** (rubbery plugs), or rarely transplant."
       },
       {
        "text": "**School, play and surgery:** Most attend mainstream school. Self-paced play, leg strength, and hydration help; avoid smoking, vaping, and alcohol. **Tell your heart team before any non-cardiac or keyhole (laparoscopic) surgery**, as tummy gas affects flow."
       },
       {
        "text": "**Teeth and endocarditis:** Good mouth care helps prevent **infective endocarditis** (heart-lining infection). Brush twice daily, see an NHS dentist every **6 to 12 months**, avoid piercings or tattoos. Confirm **lifelong dental antibiotics** in writing."
       },
       {
        "text": "**Endocarditis signs:** Fever (**38°C+**), chills, night sweats, tiredness, weight loss, or aches start over days or weeks. Watch skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*. Contact GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly, noting the heart condition and recent dental work."
       },
       {
        "text": "**Growing up and pregnancy:** Moving to **adult congenital heart disease (ACHD)** starts at **12 to 14**, ending **16 to 18**. Avoid **oestrogen** pills (combined pill); progestogen-only suits. Plan pregnancy early with a **Pregnancy Heart Team** (**18 to 20 week** scan offered)."
       },
       {
        "text": "**UK support:** **Little Hearts Matter** (0121 455 8982) or **British Heart Foundation** (0808 802 1234). Also **Children's Heart Federation** (0300 561 0065) or **Somerville Heart Foundation** (0300 015 1998). Pregnancy lines are above."
       }
      ]
     }
    ],
    "sourceIds": [
     "uk-208",
     "uk-187",
     "gosh-sv",
     "uk-209",
     "uk-020",
     "uk-190",
     "uk-118",
     "uk-119",
     "uk-210",
     "uk-211",
     "uk-212",
     "uk-213",
     "uk-034",
     "uk-121",
     "uk-035",
     "uk-070",
     "uk-060",
     "uk-031",
     "uk-036",
     "uk-101",
     "uk-102",
     "uk-214",
     "uk-193",
     "uk-024",
     "uk-082",
     "uk-081",
     "uk-001",
     "uk-067",
     "uk-002",
     "uk-007",
     "uk-198",
     "uk-051",
     "uk-109",
     "uk-215",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-216",
     "uk-217",
     "uk-194",
     "uk-197",
     "uk-196",
     "uk-218",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-039",
     "uk-199",
     "uk-200",
     "uk-201",
     "uk-202",
     "uk-204",
     "lhm-fontan",
     "uk-207",
     "uk-219",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-046"
    ]
   }
  ],
  "questions": [
   "Which exact single ventricle condition does our child have, and will they need Stage 1 or move straight to Stage 2?",
   "What is our baby's usual oxygen range, what are our written home monitoring red flags, and who do we call?",
   "Which blood thinner will our child take, and what are the rules for chickenpox, flu, painkillers, and the flu vaccine?",
   "Does our child have atrial isomerism (a missing or weak spleen) needing daily antibiotics, extra vaccines, and a spleen card?",
   "Does our child need lifelong antibiotics before certain dental work, and can we have this confirmed in writing?",
   "How will you check our child's Fontan circulation and liver over time, and what school and family support is available?"
  ],
  "sourceIds": [
   "uk-208",
   "uk-187",
   "gosh-sv",
   "uk-209",
   "uk-020",
   "uk-190",
   "uk-118",
   "uk-119",
   "uk-210",
   "uk-211",
   "uk-212",
   "uk-213",
   "uk-034",
   "uk-121",
   "uk-035",
   "uk-070",
   "uk-060",
   "uk-031",
   "uk-036",
   "uk-101",
   "uk-102",
   "uk-214",
   "uk-193",
   "uk-024",
   "uk-082",
   "uk-081",
   "uk-001",
   "uk-067",
   "uk-002",
   "uk-007",
   "uk-198",
   "uk-051",
   "uk-109",
   "uk-215",
   "uk-006",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-008",
   "uk-090",
   "uk-010",
   "uk-011",
   "uk-012",
   "uk-013",
   "uk-216",
   "uk-217",
   "uk-194",
   "uk-197",
   "uk-196",
   "uk-218",
   "uk-016",
   "uk-015",
   "uk-017",
   "uk-018",
   "uk-019",
   "uk-039",
   "uk-199",
   "uk-200",
   "uk-201",
   "uk-202",
   "uk-204",
   "lhm-fontan",
   "uk-207",
   "uk-219",
   "uk-206",
   "uk-087",
   "uk-088",
   "uk-045",
   "uk-041",
   "uk-044",
   "uk-043",
   "uk-046"
  ],
  "checked": "2026-12-29",
  "related": [
   "hlhs",
   "ebsteins-anomaly"
  ]
 },
 {
  "id": "tapvc",
  "title": "Total anomalous pulmonary venous connection (TAPVC)",
  "summary": "All four lung veins drain to the right side of the heart instead of the left (also called TAPVD in the UK). Obstructed TAPVC is a newborn surgical emergency; unobstructed forms need planned early surgery.",
  "synonyms": [
   "TAPVC",
   "TAPVD",
   "TAPVR",
   "total anomalous pulmonary venous drainage",
   "total anomalous pulmonary venous return",
   "pulmonary vein stenosis"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "tapvc",
   "TAPVC",
   "TAPVD",
   "TAPVR",
   "total anomalous pulmonary venous drainage",
   "total anomalous pulmonary venous return",
   "pulmonary vein stenosis"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "Normally, four pulmonary veins (lung veins) bring oxygen-rich blood to the left atrium (left upper chamber). In TAPVC (TAPVD), all four drain to body veins or the right atrium (right upper chamber).",
     "Mixed blood crosses an upper hole (atrial septal defect, or ASD) to reach the body, giving lower oxygen."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Normally, four **pulmonary veins** (lung veins) bring oxygen-rich blood to the **left atrium** (left upper chamber). In **TAPVC** (**TAPVD**), all four drain to body veins or the **right atrium** (right upper chamber)."
     },
     {
      "type": "paragraph",
      "text": "Mixed blood crosses an upper hole (**atrial septal defect**, or **ASD**) to reach the body, giving lower oxygen."
     }
    ],
    "sourceIds": [
     "evelina-tapvd",
     "uk-141",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-032",
     "uk-220",
     "uk-031",
     "uk-020",
     "uk-070",
     "uk-060",
     "uk-101",
     "uk-102",
     "uk-142",
     "uk-221",
     "uk-222",
     "uk-223",
     "uk-036",
     "uk-091",
     "uk-024",
     "uk-081",
     "uk-224",
     "uk-001",
     "uk-067",
     "uk-007",
     "uk-002",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-111",
     "uk-095",
     "uk-019",
     "uk-199",
     "uk-225",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-226",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-227",
     "uk-047",
     "uk-153",
     "uk-228",
     "uk-229",
     "uk-230",
     "uk-231"
    ]
   },
   {
    "id": "difference",
    "title": "The four types and partial drainage",
    "paragraphs": [
     "Supracardiac (above): Most common; drains up to an upper-body vein.",
     "Infracardiac (below): Passes down to liver or lower-body veins.",
     "Cardiac (inside): Drains to the right upper chamber or heart vein.",
     "Mixed: Drains to more than one abnormal place.",
     "In partial anomalous pulmonary venous connection or drainage (PAPVC or PAPVD), only some veins drain wrongly, so it is milder.",
     "Obstructed and unobstructed TAPVC and TAPVD.",
     "Obstructed (blocked): Pinched in the chest or liver, trapping lung fluid fast (most common below the heart).",
     "Unobstructed (open): Drains freely; signs build over weeks or months, though narrowing can start later.",
     "How common it is and what causes it.",
     "It affects about 1 in 12,000 babies worldwide (1% to 2% of heart conditions). Most happen by chance; nothing you did caused it. Less often, it links with heterotaxy or atrial isomerism (complex layouts). Future pregnancies get a womb scan."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Supracardiac (above):** Most common; drains up to an upper-body vein."
       },
       {
        "text": "**Infracardiac (below):** Passes down to liver or lower-body veins."
       },
       {
        "text": "**Cardiac (inside):** Drains to the right upper chamber or heart vein."
       },
       {
        "text": "**Mixed:** Drains to more than one abnormal place."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "In **partial anomalous pulmonary venous connection or drainage (PAPVC or PAPVD)**, only some veins drain wrongly, so it is milder."
     },
     {
      "type": "subheading",
      "text": "Obstructed and unobstructed TAPVC and TAPVD"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Obstructed (blocked):** Pinched in the chest or liver, trapping lung fluid fast (most common below the heart)."
       },
       {
        "text": "**Unobstructed (open):** Drains freely; signs build over weeks or months, though narrowing can start later."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "How common it is and what causes it"
     },
     {
      "type": "paragraph",
      "text": "It affects about **1 in 12,000 babies** worldwide (1% to 2% of heart conditions). Most happen by chance; nothing you did caused it. Less often, it links with **heterotaxy** or **atrial isomerism** (complex layouts). Future pregnancies get a womb scan."
     }
    ],
    "sourceIds": [
     "evelina-tapvd",
     "uk-141",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-032",
     "uk-220",
     "uk-031",
     "uk-020",
     "uk-070",
     "uk-060",
     "uk-101",
     "uk-102",
     "uk-142",
     "uk-221",
     "uk-222",
     "uk-223",
     "uk-036",
     "uk-091",
     "uk-024",
     "uk-081",
     "uk-224",
     "uk-001",
     "uk-067",
     "uk-007",
     "uk-002",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-111",
     "uk-095",
     "uk-019",
     "uk-199",
     "uk-225",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-226",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-227",
     "uk-047",
     "uk-153",
     "uk-228",
     "uk-229",
     "uk-230",
     "uk-231"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "Before birth and specialist pregnancy support.",
     "The NHS 20-week scan (18 to 21 weeks) checks the heart, yet TAPVC is hard to spot early. Fluid-filled lungs carry little blood, so the heart looks normal. Fewer than 1 in 5 cases in England are spotted early; nothing was missed.",
     "If spotted, a fetal cardiology clinic (unborn-baby heart team) does womb scans (or fetal MRI, magnetic scan) and plans birth near a heart centre. Call ARC (Antenatal Results and Choices) (020 7713 7486; text 07908 683004). Tiny Tickers runs online peer groups (enquiries 0300 102 1508, no medical advice).",
     "After birth and heart tests.",
     "Newborn checks: Checks within 72 hours and at 6 to 8 weeks check colour, breathing, and heart sounds. Blocked cases often have no heart murmur (whooshing sound).",
     "Oxygen checks: Most UK units offer pulse oximetry (oxygen check), though not mandated UK-wide. Low readings prompt scans; open cases can read near normal.",
     "Heart tests: An echocardiogram (heart ultrasound), X-ray, ECG (heart trace), and CT (X-ray scan) or MRI (magnetic scan) map all four veins."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Before birth and specialist pregnancy support"
     },
     {
      "type": "paragraph",
      "text": "The **NHS 20-week scan** (18 to 21 weeks) checks the heart, yet TAPVC is hard to spot early. Fluid-filled lungs carry little blood, so the heart looks normal. Fewer than 1 in 5 cases in England are spotted early; nothing was missed."
     },
     {
      "type": "paragraph",
      "text": "If spotted, a **fetal cardiology clinic** (unborn-baby heart team) does womb scans (or **fetal MRI**, magnetic scan) and plans birth near a heart centre. Call **ARC (Antenatal Results and Choices)** (020 7713 7486; text 07908 683004). **Tiny Tickers** runs online peer groups (enquiries 0300 102 1508, no medical advice)."
     },
     {
      "type": "subheading",
      "text": "After birth and heart tests"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Newborn checks:** Checks within **72 hours** and at **6 to 8 weeks** check colour, breathing, and heart sounds. Blocked cases often have **no heart murmur** (whooshing sound)."
       },
       {
        "text": "**Oxygen checks:** Most UK units offer **pulse oximetry** (oxygen check), though not mandated UK-wide. Low readings prompt scans; open cases can read near normal."
       },
       {
        "text": "**Heart tests:** An **echocardiogram** (heart ultrasound), X-ray, **ECG** (heart trace), and **CT** (X-ray scan) or **MRI** (magnetic scan) map all four veins."
       }
      ]
     }
    ],
    "sourceIds": [
     "evelina-tapvd",
     "uk-141",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-032",
     "uk-220",
     "uk-031",
     "uk-020",
     "uk-070",
     "uk-060",
     "uk-101",
     "uk-102",
     "uk-142",
     "uk-221",
     "uk-222",
     "uk-223",
     "uk-036",
     "uk-091",
     "uk-024",
     "uk-081",
     "uk-224",
     "uk-001",
     "uk-067",
     "uk-007",
     "uk-002",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-111",
     "uk-095",
     "uk-019",
     "uk-199",
     "uk-225",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-226",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-227",
     "uk-047",
     "uk-153",
     "uk-228",
     "uk-229",
     "uk-230",
     "uk-231"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Obstructed and unobstructed symptoms.",
     "Blocked (obstructed) — emergency: Starts in hours or days: fast hard breathing, grunting, ribs pulling in, blue or grey colour, cold mottled skin, or floppiness.",
     "Open (unobstructed) — weeks or months: Builds slowly: fast breathing, sweaty tired feeds, slow weight gain, mild blue or grey lips, chest infections, or a murmur.",
     "Who to contact in the UK.",
     "In hospital, tell staff straight away. At home:",
     "Cardiac liaison nurse: Call for slow feeds, sweats, poor weight gain, fewer wet nappies, or medicine queries.",
     "Urgent GP or 111: Use GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or a care plan. In Northern Ireland, use GP, GP out-of-hours, or Phone First (no 111).",
     "Call 999 straight away (do not drive to A&E) if your child:",
     "Turns blue, grey, very pale, or mottled (on brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids)",
     "Struggles to breathe, grunts, pulls in hard under ribs, or has pauses",
     "Has cold hands and feet, poor feeds, or becomes limp or drowsy",
     "Faints, collapses, or has a racing heartbeat with dizziness"
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Obstructed and unobstructed symptoms"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Blocked (obstructed) — emergency:** Starts in hours or days: fast hard breathing, grunting, ribs pulling in, blue or grey colour, cold mottled skin, or floppiness."
       },
       {
        "text": "**Open (unobstructed) — weeks or months:** Builds slowly: fast breathing, sweaty tired feeds, slow weight gain, mild blue or grey lips, chest infections, or a murmur."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, tell staff straight away. At home:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse:** Call for slow feeds, sweats, poor weight gain, fewer wet nappies, or medicine queries."
       },
       {
        "text": "**Urgent GP or 111:** Use GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or a care plan. In **Northern Ireland**, use GP, **GP out-of-hours**, or **Phone First** (no 111)."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Call 999 straight away (do not drive to A&E)** if your child:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Turns blue, grey, very pale, or mottled *(on **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids)*"
       },
       {
        "text": "Struggles to breathe, grunts, pulls in hard under ribs, or has pauses"
       },
       {
        "text": "Has cold hands and feet, poor feeds, or becomes limp or drowsy"
       },
       {
        "text": "Faints, collapses, or has a racing heartbeat with dizziness"
       }
      ]
     }
    ],
    "sourceIds": [
     "evelina-tapvd",
     "uk-141",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-032",
     "uk-220",
     "uk-031",
     "uk-020",
     "uk-070",
     "uk-060",
     "uk-101",
     "uk-102",
     "uk-142",
     "uk-221",
     "uk-222",
     "uk-223",
     "uk-036",
     "uk-091",
     "uk-024",
     "uk-081",
     "uk-224",
     "uk-001",
     "uk-067",
     "uk-007",
     "uk-002",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-111",
     "uk-095",
     "uk-019",
     "uk-199",
     "uk-225",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-226",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-227",
     "uk-047",
     "uk-153",
     "uk-228",
     "uk-229",
     "uk-230",
     "uk-231"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Every baby needs open-heart surgery to link lung veins to the left upper chamber.",
     "Urgent newborn care before surgery.",
     "Blocked (obstructed) TAPVC is a newborn surgical emergency; a UK team moves your baby to a heart centre.",
     "Intensive care: Babies need a breathing machine and intravenous (into a vein) medicines for blood pressure.",
     "Heart-duct medicine: Duct medicine (prostaglandin, often called Prostin) does not open blocked veins and can worsen lung fluid. Teams may start it before a scan, then focus on surgery.",
     "Rescue steps: Very sick babies rarely need heart-lung support or a keyhole stretch for a tight hole.",
     "Supportive care and open-heart surgery.",
     "Babies with open (unobstructed) TAPVC usually have planned surgery within weeks to 2 to 4 months. Before surgery:",
     "Medicines helping kidneys clear extra fluid (diuretics), like furosemide and spironolactone. Check bottle strength; ask before ibuprofen.",
     "A children's heart dietitian helps with high-energy milk or a nasogastric (NG) feeding tube (nose to tummy).",
     "Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.",
     "The operation: Under general anaesthetic on a heart-lung bypass machine (chest scar), surgeons link lung veins to the left upper chamber. They close the extra route and hole, sometimes using a stitch-sparing (sutureless) repair. Babies recover in intensive care, then the ward."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Every baby needs open-heart surgery to link lung veins to the left upper chamber."
     },
     {
      "type": "subheading",
      "text": "Urgent newborn care before surgery"
     },
     {
      "type": "paragraph",
      "text": "**Blocked (obstructed) TAPVC** is a newborn surgical emergency; a UK team moves your baby to a heart centre."
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Intensive care:** Babies need a breathing machine and **intravenous (into a vein)** medicines for blood pressure."
       },
       {
        "text": "**Heart-duct medicine:** Duct medicine (**prostaglandin**, often called **Prostin**) does not open blocked veins and can worsen lung fluid. Teams may start it before a scan, then focus on surgery."
       },
       {
        "text": "**Rescue steps:** Very sick babies rarely need heart-lung support or a keyhole stretch for a tight hole."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Supportive care and open-heart surgery"
     },
     {
      "type": "paragraph",
      "text": "Babies with **open (unobstructed) TAPVC** usually have planned surgery within weeks to **2 to 4 months**. Before surgery:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Medicines helping kidneys clear extra fluid (**diuretics**), like **furosemide** and **spironolactone**. Check bottle strength; ask before ibuprofen."
       },
       {
        "text": "A **children's heart dietitian** helps with high-energy milk or a **nasogastric (NG) feeding tube** (nose to tummy)."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.**"
     },
     {
      "type": "paragraph",
      "text": "**The operation:** Under general anaesthetic on a **heart-lung bypass machine** (chest scar), surgeons link lung veins to the left upper chamber. They close the extra route and hole, sometimes using a stitch-sparing (**sutureless**) repair. Babies recover in **intensive care**, then the ward."
     }
    ],
    "sourceIds": [
     "evelina-tapvd",
     "uk-141",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-032",
     "uk-220",
     "uk-031",
     "uk-020",
     "uk-070",
     "uk-060",
     "uk-101",
     "uk-102",
     "uk-142",
     "uk-221",
     "uk-222",
     "uk-223",
     "uk-036",
     "uk-091",
     "uk-024",
     "uk-081",
     "uk-224",
     "uk-001",
     "uk-067",
     "uk-007",
     "uk-002",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-111",
     "uk-095",
     "uk-019",
     "uk-199",
     "uk-225",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-226",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-227",
     "uk-047",
     "uk-153",
     "uk-228",
     "uk-229",
     "uk-230",
     "uk-231"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Follow-up for lung vein narrowing and heart rhythm.",
     "After isolated repair, blood flows normally and most children grow well. Lifelong checks watch two things:",
     "Lung vein narrowing (pulmonary vein stenosis): Highest risk is in the first 6 months. Scans happen at 2 to 3 weeks, 3 months, 6 months, and 1 year, then every few years.",
     "Treating narrowing: CT or MRI scans map it; balloons, mesh tubes (stents), or surgery treat it. Report fast breathing, tired feeds, or poor weight gain early.",
     "Heart rhythm: Upper-chamber surgery can cause uneven heartbeats (arrhythmias). Checks use ECGs and wearable 24-hour Holter heart monitors.",
     "Everyday life, dental care, and adult care.",
     "School, play, and pregnancy: Most enjoy school and sport, guided by their cardiologist (heart doctor). Young women need pre-pregnancy review and a womb scan.",
     "Adult care: Moving to adult congenital heart disease (ACHD) clinics starts at 12 to 14 (by 13 or 14 under UK guidance). Transfer finishes at 16 to 18.",
     "Teeth and dental care: Good mouth care helps prevent infective endocarditis (rare heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos.",
     "Dental antibiotics: Advised before repair and for 6 months after surgery. Usually not lifelong if cleanly repaired with no leftover hole, shunt, tube, or artificial valve. Confirm in writing.",
     "Endocarditis warning signs: Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots (less obvious on brown or black skin).",
     "Urgent check: Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work.",
     "UK support: Call British Heart Foundation (0808 802 1234), Children's Heart Federation (0300 561 0065), or ARC (020 7713 7486). Also Tiny Tickers (online support; enquiries 0300 102 1508) or Somerville Heart Foundation (0300 015 1998)."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Follow-up for lung vein narrowing and heart rhythm"
     },
     {
      "type": "paragraph",
      "text": "After isolated repair, blood flows normally and most children grow well. Lifelong checks watch two things:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Lung vein narrowing (pulmonary vein stenosis):** Highest risk is in the **first 6 months**. Scans happen at 2 to 3 weeks, 3 months, 6 months, and 1 year, then every few years."
       },
       {
        "text": "**Treating narrowing:** CT or MRI scans map it; balloons, mesh tubes (**stents**), or surgery treat it. Report fast breathing, tired feeds, or poor weight gain early."
       },
       {
        "text": "**Heart rhythm:** Upper-chamber surgery can cause uneven heartbeats (**arrhythmias**). Checks use **ECGs** and wearable 24-hour **Holter** heart monitors."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Everyday life, dental care, and adult care"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**School, play, and pregnancy:** Most enjoy school and sport, guided by their **cardiologist** (heart doctor). Young women need pre-pregnancy review and a womb scan."
       },
       {
        "text": "**Adult care:** Moving to **adult congenital heart disease (ACHD)** clinics starts at **12 to 14** (by 13 or 14 under UK guidance). Transfer finishes at **16 to 18**."
       },
       {
        "text": "**Teeth and dental care:** Good mouth care helps prevent **infective endocarditis** (rare heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months, and avoid piercings or tattoos."
       },
       {
        "text": "**Dental antibiotics:** Advised before repair and for **6 months after surgery**. Usually not lifelong if cleanly repaired with no leftover hole, shunt, tube, or artificial valve. Confirm in writing."
       },
       {
        "text": "**Endocarditis warning signs:** Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*."
       },
       {
        "text": "**Urgent check:** Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work."
       },
       {
        "text": "**UK support:** Call **British Heart Foundation** (0808 802 1234), **Children's Heart Federation** (0300 561 0065), or **ARC** (020 7713 7486). Also **Tiny Tickers** (online support; enquiries 0300 102 1508) or **Somerville Heart Foundation** (0300 015 1998)."
       }
      ]
     }
    ],
    "sourceIds": [
     "evelina-tapvd",
     "uk-141",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-032",
     "uk-220",
     "uk-031",
     "uk-020",
     "uk-070",
     "uk-060",
     "uk-101",
     "uk-102",
     "uk-142",
     "uk-221",
     "uk-222",
     "uk-223",
     "uk-036",
     "uk-091",
     "uk-024",
     "uk-081",
     "uk-224",
     "uk-001",
     "uk-067",
     "uk-007",
     "uk-002",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-078",
     "uk-009",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-111",
     "uk-095",
     "uk-019",
     "uk-199",
     "uk-225",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-226",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-227",
     "uk-047",
     "uk-153",
     "uk-228",
     "uk-229",
     "uk-230",
     "uk-231"
    ]
   }
  ],
  "questions": [
   "Where do our baby's lung veins connect right now, and are they blocked (obstructed) or open (unobstructed)?",
   "Does our baby need emergency surgery straight away, or can surgery be planned once they are stronger?",
   "What medicines, breathing support, or feeding help does our baby need before and after the operation?",
   "How will the team check for lung vein narrowing (pulmonary vein stenosis) in the first months after surgery?",
   "What long-term heart scan and heart rhythm checks will our child need as they grow up?",
   "Does our child need antibiotics before dental treatment, and who should we call if we are worried between visits?"
  ],
  "sourceIds": [
   "evelina-tapvd",
   "uk-141",
   "uk-034",
   "uk-121",
   "uk-061",
   "uk-035",
   "uk-032",
   "uk-220",
   "uk-031",
   "uk-020",
   "uk-070",
   "uk-060",
   "uk-101",
   "uk-102",
   "uk-142",
   "uk-221",
   "uk-222",
   "uk-223",
   "uk-036",
   "uk-091",
   "uk-024",
   "uk-081",
   "uk-224",
   "uk-001",
   "uk-067",
   "uk-007",
   "uk-002",
   "uk-006",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-008",
   "uk-090",
   "uk-078",
   "uk-009",
   "uk-010",
   "uk-011",
   "uk-012",
   "uk-013",
   "uk-016",
   "uk-015",
   "uk-017",
   "uk-018",
   "uk-111",
   "uk-095",
   "uk-019",
   "uk-199",
   "uk-225",
   "uk-041",
   "uk-044",
   "uk-043",
   "uk-226",
   "uk-206",
   "uk-087",
   "uk-088",
   "uk-045",
   "uk-046",
   "uk-227",
   "uk-047",
   "uk-153",
   "uk-228",
   "uk-229",
   "uk-230",
   "uk-231"
  ],
  "checked": "2026-12-29",
  "related": [
   "asd"
  ]
 },
 {
  "id": "truncus-arteriosus",
  "title": "Truncus arteriosus",
  "summary": "One shared main artery (common arterial trunk) supplies both the body and lungs over a large lower-chamber hole. Early surgery separates the vessels using a connecting tube (conduit) that needs planned future procedures as a child grows.",
  "synonyms": [
   "common arterial trunk",
   "persistent truncus arteriosus",
   "22q11.2",
   "DiGeorge",
   "conduit"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "truncus-arteriosus",
   "common arterial trunk",
   "persistent truncus arteriosus",
   "22q11.2",
   "DiGeorge",
   "conduit"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "Normally, the aorta (body artery) and pulmonary artery (lung artery) leave separately. In truncus arteriosus (common arterial trunk), one artery leaves over a lower hole (ventricular septal defect, or VSD) through one shared truncal valve.",
     "After birth, high-pressure blood floods the lungs and strains the heart. Nothing you did caused it. Studies suggest 8 in 100,000 babies (1% of heart conditions)."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "Normally, the **aorta** (body artery) and **pulmonary artery** (lung artery) leave separately. In **truncus arteriosus** (**common arterial trunk**), one artery leaves over a lower hole (**ventricular septal defect**, or **VSD**) through one shared **truncal valve**."
     },
     {
      "type": "paragraph",
      "text": "After birth, high-pressure blood floods the lungs and strains the heart. Nothing you did caused it. Studies suggest 8 in 100,000 babies (1% of heart conditions)."
     }
    ],
    "sourceIds": [
     "gosh-truncus",
     "uk-020",
     "uk-232",
     "uk-233",
     "uk-234",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-162",
     "uk-235",
     "uk-100",
     "uk-070",
     "uk-060",
     "uk-236",
     "uk-031",
     "uk-036",
     "uk-101",
     "uk-102",
     "uk-024",
     "uk-081",
     "uk-169",
     "uk-103",
     "uk-237",
     "uk-170",
     "uk-238",
     "uk-239",
     "uk-240",
     "uk-241",
     "uk-242",
     "uk-243",
     "uk-244",
     "uk-245",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-246",
     "uk-039",
     "uk-199",
     "uk-247",
     "uk-171",
     "uk-172",
     "uk-248",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-173",
     "uk-249"
    ]
   },
   {
    "id": "difference",
    "title": "Types and associated heart differences",
    "paragraphs": [
     "Branches and valve: Teams map lung branches. The truncal valve often has two or four flaps and may leak or narrow.",
     "Interrupted aortic arch: About 1 in 7 to 1 in 10 babies have an arch gap, relying on a newborn vessel (arterial duct) until surgery.",
     "Truncus arteriosus and 22q11.2 deletion (DiGeorge) syndrome.",
     "About 1 in 3 babies have 22q11.2 deletion (DiGeorge) syndrome, a tiny missing piece on chromosome 22. Signs vary; many live full lives, while others need calcium, immune, feeding, speech, hearing, kidney, or learning help.",
     "Nine in 10 happen by chance; 1 in 10 are inherited (50% pass-on chance). Parent tests are offered. Call Max Appeal (0300 999 2211)."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Branches and valve:** Teams map lung branches. The **truncal valve** often has two or four flaps and may leak or narrow."
       },
       {
        "text": "**Interrupted aortic arch:** About 1 in 7 to 1 in 10 babies have an arch gap, relying on a newborn vessel (**arterial duct**) until surgery."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Truncus arteriosus and 22q11.2 deletion (DiGeorge) syndrome"
     },
     {
      "type": "paragraph",
      "text": "About **1 in 3 babies** have **22q11.2 deletion (DiGeorge) syndrome**, a tiny missing piece on chromosome 22. Signs vary; many live full lives, while others need calcium, immune, feeding, speech, hearing, kidney, or learning help."
     },
     {
      "type": "paragraph",
      "text": "Nine in 10 happen by chance; 1 in 10 are inherited (50% pass-on chance). Parent tests are offered. Call **Max Appeal** (0300 999 2211)."
     }
    ],
    "sourceIds": [
     "gosh-truncus",
     "uk-020",
     "uk-232",
     "uk-233",
     "uk-234",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-162",
     "uk-235",
     "uk-100",
     "uk-070",
     "uk-060",
     "uk-236",
     "uk-031",
     "uk-036",
     "uk-101",
     "uk-102",
     "uk-024",
     "uk-081",
     "uk-169",
     "uk-103",
     "uk-237",
     "uk-170",
     "uk-238",
     "uk-239",
     "uk-240",
     "uk-241",
     "uk-242",
     "uk-243",
     "uk-244",
     "uk-245",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-246",
     "uk-039",
     "uk-199",
     "uk-247",
     "uk-171",
     "uk-172",
     "uk-248",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-173",
     "uk-249"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "Before birth and specialist pregnancy support.",
     "The NHS 20-week scan (18 to 21 weeks) spots most cases in England. An NHS fetal cardiology clinic (unborn-baby heart team) does a fetal echocardiogram (womb scan), offers genetic tests, and plans birth near a heart centre.",
     "Scan news feels hard; teams give calm time to discuss options. Call ARC (Antenatal Results and Choices) (020 7713 7486; text 07908 683004). Tiny Tickers runs online peer groups (enquiries 0300 102 1508; WhatsApp 07853 010029, no medical advice).",
     "After birth and heart tests.",
     "Newborn checks: Checks within 72 hours and at 6 to 8 weeks check colour, breathing, groin pulses, and a heart murmur (whooshing sound).",
     "Oxygen checks: Most UK units offer pulse oximetry (oxygen check), though not mandated UK-wide. Normal readings do not rule it out.",
     "Heart tests: An echocardiogram (heart ultrasound), ECG (heart trace), X-ray, and CT (X-ray scan) or MRI (magnetic scan) map the heart.",
     "Routine genetic and safety checks.",
     "UK teams offer a 22q11.2 deletion test plus four checks:",
     "Calcium: Checked around surgery; treated with calcium or vitamin D if low.",
     "Live vaccines: Non-live NHS jabs are safe. Ask a specialist before live vaccines: rotavirus, BCG (TB jab), MMRV (measles, mumps, rubella, chickenpox), or nasal flu.",
     "Irradiated blood: Teams use irradiated (specially treated) blood for transfusions or surgery while immune results are pending.",
     "Early help: Confirmed children get feeding, palate, speech, hearing, kidney, and learning checks."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Before birth and specialist pregnancy support"
     },
     {
      "type": "paragraph",
      "text": "The **NHS 20-week scan** (18 to 21 weeks) spots most cases in England. An NHS **fetal cardiology clinic** (unborn-baby heart team) does a **fetal echocardiogram** (womb scan), offers genetic tests, and plans birth near a heart centre."
     },
     {
      "type": "paragraph",
      "text": "Scan news feels hard; teams give calm time to discuss options. Call **ARC (Antenatal Results and Choices)** (020 7713 7486; text 07908 683004). **Tiny Tickers** runs online peer groups (enquiries 0300 102 1508; WhatsApp 07853 010029, no medical advice)."
     },
     {
      "type": "subheading",
      "text": "After birth and heart tests"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Newborn checks:** Checks within **72 hours** and at **6 to 8 weeks** check colour, breathing, groin pulses, and a **heart murmur** (whooshing sound)."
       },
       {
        "text": "**Oxygen checks:** Most UK units offer **pulse oximetry** (oxygen check), though not mandated UK-wide. Normal readings do not rule it out."
       },
       {
        "text": "**Heart tests:** An **echocardiogram** (heart ultrasound), **ECG** (heart trace), X-ray, and **CT** (X-ray scan) or **MRI** (magnetic scan) map the heart."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Routine genetic and safety checks"
     },
     {
      "type": "paragraph",
      "text": "UK teams offer a **22q11.2 deletion** test plus four checks:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Calcium:** Checked around surgery; treated with calcium or vitamin D if low."
       },
       {
        "text": "**Live vaccines:** Non-live NHS jabs are safe. Ask a specialist before **live vaccines**: **rotavirus**, **BCG** (TB jab), **MMRV** (measles, mumps, rubella, chickenpox), or nasal flu."
       },
       {
        "text": "**Irradiated blood:** Teams use **irradiated** (specially treated) blood for transfusions or surgery while immune results are pending."
       },
       {
        "text": "**Early help:** Confirmed children get feeding, palate, speech, hearing, kidney, and learning checks."
       }
      ]
     }
    ],
    "sourceIds": [
     "gosh-truncus",
     "uk-020",
     "uk-232",
     "uk-233",
     "uk-234",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-162",
     "uk-235",
     "uk-100",
     "uk-070",
     "uk-060",
     "uk-236",
     "uk-031",
     "uk-036",
     "uk-101",
     "uk-102",
     "uk-024",
     "uk-081",
     "uk-169",
     "uk-103",
     "uk-237",
     "uk-170",
     "uk-238",
     "uk-239",
     "uk-240",
     "uk-241",
     "uk-242",
     "uk-243",
     "uk-244",
     "uk-245",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-246",
     "uk-039",
     "uk-199",
     "uk-247",
     "uk-171",
     "uk-172",
     "uk-248",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-173",
     "uk-249"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Warning signs in babies.",
     "Babies seem well at birth, then show signs over days to weeks:",
     "Fast, hard breathing (ribs pulling in), sweats, tiring with feeds, slow weight gain, or pale, blue, or grey lips.",
     "Arch gap: Sudden pale, grey, or mottled skin, cold hands and feet, poor feeds, or floppiness.",
     "Low calcium: Jitteriness, twitching, or fits need prompt review.",
     "Who to contact in the UK.",
     "In hospital, tell staff straight away. At home:",
     "Cardiac liaison nurse: Call for slow feeds, sweats, poor weight gain, fewer wet nappies, or medicine queries.",
     "Urgent GP or 111: Use GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or a care plan. In Northern Ireland, use GP, GP out-of-hours, or Phone First (no 111).",
     "Call 999 straight away (do not drive to A&E) if your child:",
     "Turns blue, grey, very pale, or mottled (on brown or black skin, check lips, tongue, gums, palms, soles, and inside eyelids)",
     "Struggles to breathe, breathes very fast, or has long pauses",
     "Has cold hands and feet, poor feeds, twitching, fits, or floppiness",
     "Has chest pain, dizziness, fainting, or a fast, uneven heartbeat"
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Warning signs in babies"
     },
     {
      "type": "paragraph",
      "text": "Babies seem well at birth, then show signs over **days to weeks**:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Fast, hard breathing (ribs pulling in), sweats, tiring with feeds, slow weight gain, or pale, blue, or grey lips."
       },
       {
        "text": "**Arch gap:** Sudden pale, grey, or mottled skin, cold hands and feet, poor feeds, or floppiness."
       },
       {
        "text": "**Low calcium:** Jitteriness, twitching, or fits need prompt review."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, tell staff straight away. At home:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse:** Call for slow feeds, sweats, poor weight gain, fewer wet nappies, or medicine queries."
       },
       {
        "text": "**Urgent GP or 111:** Use GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or a care plan. In **Northern Ireland**, use GP, **GP out-of-hours**, or **Phone First** (no 111)."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Call 999 straight away (do not drive to A&E)** if your child:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Turns blue, grey, very pale, or mottled *(on **brown or black skin**, check lips, tongue, gums, palms, soles, and inside eyelids)*"
       },
       {
        "text": "Struggles to breathe, breathes very fast, or has long pauses"
       },
       {
        "text": "Has cold hands and feet, poor feeds, twitching, fits, or floppiness"
       },
       {
        "text": "Has chest pain, dizziness, fainting, or a fast, uneven heartbeat"
       }
      ]
     }
    ],
    "sourceIds": [
     "gosh-truncus",
     "uk-020",
     "uk-232",
     "uk-233",
     "uk-234",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-162",
     "uk-235",
     "uk-100",
     "uk-070",
     "uk-060",
     "uk-236",
     "uk-031",
     "uk-036",
     "uk-101",
     "uk-102",
     "uk-024",
     "uk-081",
     "uk-169",
     "uk-103",
     "uk-237",
     "uk-170",
     "uk-238",
     "uk-239",
     "uk-240",
     "uk-241",
     "uk-242",
     "uk-243",
     "uk-244",
     "uk-245",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-246",
     "uk-039",
     "uk-199",
     "uk-247",
     "uk-171",
     "uk-172",
     "uk-248",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-173",
     "uk-249"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Early medicines and feeding support before surgery.",
     "Medicines steady babies before surgery:",
     "Medicines helping kidneys clear extra fluid (diuretics), like furosemide and spironolactone. Check bottle strength; ask before ibuprofen.",
     "Prostaglandin (often called Prostin) via an intravenous (into a vein) drip only for an arch gap.",
     "Calcium and vitamin D if low.",
     "Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.",
     "A children's heart dietitian helps with high-energy feeds or a nasogastric (NG) feeding tube (nose to tummy).",
     "Open-heart repair in the first weeks of life.",
     "Open-heart surgery happens in the first 1 to 4 weeks to protect the lungs. Under general anaesthetic on a heart-lung bypass machine (chest scar), surgeons:",
     "Separate lung arteries and patch the VSD so the trunk feeds the body.",
     "Fit a donor or artificial valved tube (conduit) to the lungs (donor tubes need no anti-rejection drugs).",
     "Repair the truncal valve or arch if needed.",
     "Babies recover in intensive care, then the ward (2 to 4 weeks).",
     "Planned future procedures as your child grows.",
     "A conduit does not grow as your child grows and can narrow or leak. Nearly all children need planned future care from regular scans:",
     "Keyhole care: Under general anaesthetic, a groin-vein catheter (thin tube) stretches it, fits a mesh tube (stent), or places a keyhole lung valve.",
     "Open-heart surgery: Surgeons fit a larger adult-sized tube once keyhole care is not enough.",
     "Valve checks: Teams watch the truncal valve lifelong for repair or replacement."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Early medicines and feeding support before surgery"
     },
     {
      "type": "paragraph",
      "text": "Medicines steady babies before surgery:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Medicines helping kidneys clear extra fluid (**diuretics**), like **furosemide** and **spironolactone**. Check bottle strength; ask before ibuprofen."
       },
       {
        "text": "**Prostaglandin (often called Prostin)** via an **intravenous (into a vein)** drip **only** for an arch gap."
       },
       {
        "text": "Calcium and vitamin D if low."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.**"
     },
     {
      "type": "paragraph",
      "text": "A **children's heart dietitian** helps with high-energy feeds or a **nasogastric (NG) feeding tube** (nose to tummy)."
     },
     {
      "type": "subheading",
      "text": "Open-heart repair in the first weeks of life"
     },
     {
      "type": "paragraph",
      "text": "Open-heart surgery happens in the **first 1 to 4 weeks** to protect the lungs. Under general anaesthetic on a **heart-lung bypass machine** (chest scar), surgeons:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Separate lung arteries and patch the **VSD** so the trunk feeds the body."
       },
       {
        "text": "Fit a donor or artificial valved tube (**conduit**) to the lungs (donor tubes need no anti-rejection drugs)."
       },
       {
        "text": "Repair the **truncal valve** or arch if needed."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "Babies recover in **intensive care**, then the ward (**2 to 4 weeks**)."
     },
     {
      "type": "subheading",
      "text": "Planned future procedures as your child grows"
     },
     {
      "type": "paragraph",
      "text": "A **conduit does not grow as your child grows** and can narrow or leak. Nearly all children need **planned future care** from regular scans:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Keyhole care:** Under general anaesthetic, a groin-vein **catheter** (thin tube) stretches it, fits a mesh tube (**stent**), or places a **keyhole lung valve**."
       },
       {
        "text": "**Open-heart surgery:** Surgeons fit a larger adult-sized tube once keyhole care is not enough."
       },
       {
        "text": "**Valve checks:** Teams watch the **truncal valve** lifelong for repair or replacement."
       }
      ]
     }
    ],
    "sourceIds": [
     "gosh-truncus",
     "uk-020",
     "uk-232",
     "uk-233",
     "uk-234",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-162",
     "uk-235",
     "uk-100",
     "uk-070",
     "uk-060",
     "uk-236",
     "uk-031",
     "uk-036",
     "uk-101",
     "uk-102",
     "uk-024",
     "uk-081",
     "uk-169",
     "uk-103",
     "uk-237",
     "uk-170",
     "uk-238",
     "uk-239",
     "uk-240",
     "uk-241",
     "uk-242",
     "uk-243",
     "uk-244",
     "uk-245",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-246",
     "uk-039",
     "uk-199",
     "uk-247",
     "uk-171",
     "uk-172",
     "uk-248",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-173",
     "uk-249"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Follow-up and adult care: Lifelong checks (ultrasound, traces, magnetic scans) watch tube, valve, and rhythm. Moving to adult congenital heart disease (ACHD) clinics starts at 12 to 14 (by 13 or 14 under UK guidance). Transfer finishes at 16 to 18.",
     "School, play, and pregnancy: Most enjoy school and play; your cardiologist (heart doctor) sets sport advice. Adults need pre-pregnancy review, genetic advice, and a womb scan.",
     "Teeth and dental care: Good mouth care helps prevent infective endocarditis (rare heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months (key with 22q11.2 tooth decay risk), and avoid piercings or tattoos.",
     "Lifelong dental antibiotics: The conduit or valve repair material needs lifelong antibiotics before certain dental work. Keep a written plan and tell your dentist.",
     "Endocarditis warning signs: Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots (less obvious on brown or black skin).",
     "Urgent check: Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work.",
     "UK support: Call Max Appeal (0300 999 2211), British Heart Foundation (0808 802 1234), or Children's Heart Federation (0300 561 0065). Also ARC (020 7713 7486), Tiny Tickers (online support; enquiries 0300 102 1508), or Somerville Heart Foundation (0300 015 1998)."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Follow-up and adult care:** Lifelong checks (ultrasound, traces, magnetic scans) watch tube, valve, and rhythm. Moving to **adult congenital heart disease (ACHD)** clinics starts at **12 to 14** (by 13 or 14 under UK guidance). Transfer finishes at **16 to 18**."
       },
       {
        "text": "**School, play, and pregnancy:** Most enjoy school and play; your **cardiologist** (heart doctor) sets sport advice. Adults need pre-pregnancy review, genetic advice, and a womb scan."
       },
       {
        "text": "**Teeth and dental care:** Good mouth care helps prevent **infective endocarditis** (rare heart-lining infection). Brush twice daily, see an NHS dentist every 6 to 12 months (key with 22q11.2 tooth decay risk), and avoid piercings or tattoos."
       },
       {
        "text": "**Lifelong dental antibiotics:** The **conduit** or valve repair material needs **lifelong antibiotics before certain dental work**. Keep a written plan and tell your dentist."
       },
       {
        "text": "**Endocarditis warning signs:** Unexplained high temperature (38°C+), chills, night sweats, unusual tiredness, weight loss, or joint aches can start over days or weeks. Watch for skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*."
       },
       {
        "text": "**Urgent check:** Contact your GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly. Mention your child's heart condition and recent heart or dental work."
       },
       {
        "text": "**UK support:** Call **Max Appeal** (0300 999 2211), **British Heart Foundation** (0808 802 1234), or **Children's Heart Federation** (0300 561 0065). Also **ARC** (020 7713 7486), **Tiny Tickers** (online support; enquiries 0300 102 1508), or **Somerville Heart Foundation** (0300 015 1998)."
       }
      ]
     }
    ],
    "sourceIds": [
     "gosh-truncus",
     "uk-020",
     "uk-232",
     "uk-233",
     "uk-234",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "uk-162",
     "uk-235",
     "uk-100",
     "uk-070",
     "uk-060",
     "uk-236",
     "uk-031",
     "uk-036",
     "uk-101",
     "uk-102",
     "uk-024",
     "uk-081",
     "uk-169",
     "uk-103",
     "uk-237",
     "uk-170",
     "uk-238",
     "uk-239",
     "uk-240",
     "uk-241",
     "uk-242",
     "uk-243",
     "uk-244",
     "uk-245",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-093",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-019",
     "uk-246",
     "uk-039",
     "uk-199",
     "uk-247",
     "uk-171",
     "uk-172",
     "uk-248",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-046",
     "uk-047",
     "uk-173",
     "uk-249"
    ]
   }
  ],
  "questions": [
   "Where do our baby's lung arteries branch from the shared artery, and is the main body artery arch affected?",
   "How well is the shared heart valve working right now, and might it need repair during surgery?",
   "When will our baby have the genetic test for 22q11.2 deletion syndrome, and what calcium, vaccine, or blood-product precautions apply?",
   "Does our baby need early medicines or feeding support before surgery, and when do you plan open-heart repair?",
   "Which type of connecting tube (conduit) do you plan to use, and what future keyhole or surgical procedures should we expect as our child grows?",
   "Does our child need lifelong antibiotics before certain dental work, and who do we contact between appointments if symptoms change?"
  ],
  "sourceIds": [
   "gosh-truncus",
   "uk-020",
   "uk-232",
   "uk-233",
   "uk-234",
   "uk-034",
   "uk-121",
   "uk-061",
   "uk-035",
   "uk-162",
   "uk-235",
   "uk-100",
   "uk-070",
   "uk-060",
   "uk-236",
   "uk-031",
   "uk-036",
   "uk-101",
   "uk-102",
   "uk-024",
   "uk-081",
   "uk-169",
   "uk-103",
   "uk-237",
   "uk-170",
   "uk-238",
   "uk-239",
   "uk-240",
   "uk-241",
   "uk-242",
   "uk-243",
   "uk-244",
   "uk-245",
   "uk-001",
   "uk-002",
   "uk-067",
   "uk-007",
   "uk-006",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-008",
   "uk-090",
   "uk-010",
   "uk-011",
   "uk-012",
   "uk-013",
   "uk-093",
   "uk-016",
   "uk-015",
   "uk-017",
   "uk-018",
   "uk-019",
   "uk-246",
   "uk-039",
   "uk-199",
   "uk-247",
   "uk-171",
   "uk-172",
   "uk-248",
   "uk-041",
   "uk-044",
   "uk-043",
   "uk-206",
   "uk-087",
   "uk-088",
   "uk-045",
   "uk-046",
   "uk-047",
   "uk-173",
   "uk-249"
  ],
  "checked": "2026-12-29",
  "related": [
   "vsd"
  ]
 },
 {
  "id": "ebsteins-anomaly",
  "title": "Ebstein’s anomaly",
  "summary": "The right-sided tricuspid valve sits lower than usual and may leak. Effects range from mild childhood forms that only need check-ups to severe newborn cases, with checks for fast heartbeats (WPW/SVT) and Cone reconstruction if surgery is needed.",
  "synonyms": [
   "Ebstein anomaly",
   "Ebsteins anomaly",
   "tricuspid valve difference",
   "Cone reconstruction",
   "WPW",
   "SVT"
  ],
  "category": "condition",
  "audience": [
   "parents"
  ],
  "diagnosis": [
   "ebsteins-anomaly",
   "Ebstein anomaly",
   "Ebsteins anomaly",
   "tricuspid valve difference",
   "Cone reconstruction",
   "WPW",
   "SVT"
  ],
  "stages": [
   "pregnancy",
   "new-diagnosis",
   "hospital",
   "home",
   "growing-up"
  ],
  "sections": [
   {
    "id": "explanation",
    "title": "What it is and how blood flows",
    "paragraphs": [
     "The tricuspid valve separates the right chambers so blood pumps to the lungs. In Ebstein's anomaly, its flaps (leaflets) sit low, stick, and leak backwards (tricuspid regurgitation).",
     "The stretched upper part acts like an upper chamber (\"atrialised right ventricle\"), leaving a smaller pump. Under 1 in 100 heart conditions (about 1 in 20,000 babies) have it."
    ],
    "blocks": [
     {
      "type": "paragraph",
      "text": "The **tricuspid valve** separates the right chambers so blood pumps to the lungs. In **Ebstein's anomaly**, its flaps (**leaflets**) sit low, stick, and leak backwards (**tricuspid regurgitation**)."
     },
     {
      "type": "paragraph",
      "text": "The stretched upper part acts like an upper chamber (**\"atrialised right ventricle\"**), leaving a smaller pump. Under 1 in 100 heart conditions (about **1 in 20,000 babies**) have it."
     }
    ],
    "sourceIds": [
     "leeds-ebstein",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "gosh-sv",
     "uk-250",
     "uk-020",
     "uk-060",
     "uk-070",
     "uk-251",
     "uk-252",
     "uk-213",
     "uk-036",
     "uk-253",
     "uk-101",
     "uk-102",
     "uk-254",
     "uk-255",
     "uk-256",
     "uk-024",
     "uk-193",
     "uk-051",
     "uk-198",
     "uk-194",
     "uk-109",
     "uk-118",
     "uk-257",
     "uk-258",
     "uk-259",
     "uk-260",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-039",
     "uk-199",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-261",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-200",
     "uk-201",
     "uk-046",
     "uk-047",
     "uk-227"
    ]
   },
   {
    "id": "difference",
    "title": "How mild, moderate, and severe forms differ",
    "paragraphs": [
     "Mild: Small leak and heart murmur (whooshing sound). Many feel well; over half of England babies with tricuspid valve conditions including Ebstein's avoid infant procedures.",
     "Moderate: Leaks or stretching cause tiredness, breathlessness, blueness, or fast heartbeats.",
     "Severe newborn: A huge heart squeezes the lungs, needing neonatal intensive care unit (NICU) care.",
     "Common linked differences and why it happens.",
     "Opening: Most have an atrial septal defect (ASD) or patent foramen ovale (PFO) (upper opening), lowering oxygen.",
     "Wiring: Many have Wolff-Parkinson-White (WPW) syndrome (extra pathways) causing fast heartbeats.",
     "Causes: Usually chance; nothing you did caused it. UK advice reassures 98 in 100 babies exposed to lithium (mood medicine) have normal hearts. Never stop mental-health medicines without specialist advice."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Mild:** Small leak and **heart murmur** (whooshing sound). Many feel well; over half of England babies with tricuspid valve conditions including Ebstein's avoid infant procedures."
       },
       {
        "text": "**Moderate:** Leaks or stretching cause tiredness, breathlessness, blueness, or fast heartbeats."
       },
       {
        "text": "**Severe newborn:** A huge heart squeezes the lungs, needing **neonatal intensive care unit (NICU)** care."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Common linked differences and why it happens"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Opening:** Most have an **atrial septal defect (ASD)** or **patent foramen ovale (PFO)** (upper opening), lowering oxygen."
       },
       {
        "text": "**Wiring:** Many have **Wolff-Parkinson-White (WPW) syndrome** (extra pathways) causing fast heartbeats."
       },
       {
        "text": "**Causes:** Usually chance; nothing you did caused it. UK advice reassures **98 in 100** babies exposed to **lithium** (mood medicine) have normal hearts. Never stop mental-health medicines without specialist advice."
       }
      ]
     }
    ],
    "sourceIds": [
     "leeds-ebstein",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "gosh-sv",
     "uk-250",
     "uk-020",
     "uk-060",
     "uk-070",
     "uk-251",
     "uk-252",
     "uk-213",
     "uk-036",
     "uk-253",
     "uk-101",
     "uk-102",
     "uk-254",
     "uk-255",
     "uk-256",
     "uk-024",
     "uk-193",
     "uk-051",
     "uk-198",
     "uk-194",
     "uk-109",
     "uk-118",
     "uk-257",
     "uk-258",
     "uk-259",
     "uk-260",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-039",
     "uk-199",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-261",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-200",
     "uk-201",
     "uk-046",
     "uk-047",
     "uk-227"
    ]
   },
   {
    "id": "discovery",
    "title": "How it is diagnosed in the UK",
    "paragraphs": [
     "Before birth and specialist pregnancy support.",
     "In England, half to 6 in 10 cases show on the NHS 20-week scan (18 to 21 weeks). Mild cases appear later.",
     "An NHS fetal cardiology clinic (unborn-baby heart team) does fetal echocardiograms (womb scans) and plans birth near a heart centre.",
     "Severe scan news feels hard; teams give calm time for choices. Call ARC (Antenatal Results and Choices) (020 7713 7486; text 07908 683004). Tiny Tickers runs online groups (0300 102 1508, no medical advice).",
     "After birth and heart tests.",
     "Newborn checks: At 72 hours and 6 to 8 weeks, teams check colour, breathing, pulses, and murmurs.",
     "Oxygen: Most UK units offer pulse oximetry (oxygen check), though not mandated UK-wide; normal readings cannot rule out mild Ebstein's.",
     "Tests: Echocardiogram (heart ultrasound) checks valve, chambers, and ASD/PFO. ECG (electrocardiogram, heart trace) and Holter monitor (wearable recorder) check WPW. X-ray, MRI (magnetic resonance imaging, magnetic scan), and exercise tests track pumping."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Before birth and specialist pregnancy support"
     },
     {
      "type": "paragraph",
      "text": "In England, **half to 6 in 10** cases show on the **NHS 20-week scan** (18 to 21 weeks). Mild cases appear later."
     },
     {
      "type": "paragraph",
      "text": "An NHS **fetal cardiology clinic** (unborn-baby heart team) does **fetal echocardiograms** (womb scans) and plans birth near a heart centre."
     },
     {
      "type": "paragraph",
      "text": "Severe scan news feels hard; teams give calm time for choices. Call **ARC (Antenatal Results and Choices)** (020 7713 7486; text 07908 683004). **Tiny Tickers** runs online groups (0300 102 1508, no medical advice)."
     },
     {
      "type": "subheading",
      "text": "After birth and heart tests"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Newborn checks:** At **72 hours** and **6 to 8 weeks**, teams check colour, breathing, pulses, and murmurs."
       },
       {
        "text": "**Oxygen:** Most UK units offer **pulse oximetry** (oxygen check), though not mandated UK-wide; normal readings cannot rule out mild Ebstein's."
       },
       {
        "text": "**Tests:** **Echocardiogram** (heart ultrasound) checks valve, chambers, and **ASD/PFO**. **ECG** (**electrocardiogram**, heart trace) and **Holter monitor** (wearable recorder) check **WPW**. X-ray, **MRI** (**magnetic resonance imaging**, magnetic scan), and exercise tests track pumping."
       }
      ]
     }
    ],
    "sourceIds": [
     "leeds-ebstein",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "gosh-sv",
     "uk-250",
     "uk-020",
     "uk-060",
     "uk-070",
     "uk-251",
     "uk-252",
     "uk-213",
     "uk-036",
     "uk-253",
     "uk-101",
     "uk-102",
     "uk-254",
     "uk-255",
     "uk-256",
     "uk-024",
     "uk-193",
     "uk-051",
     "uk-198",
     "uk-194",
     "uk-109",
     "uk-118",
     "uk-257",
     "uk-258",
     "uk-259",
     "uk-260",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-039",
     "uk-199",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-261",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-200",
     "uk-201",
     "uk-046",
     "uk-047",
     "uk-227"
    ]
   },
   {
    "id": "symptoms",
    "title": "Symptoms and UK red flags",
    "paragraphs": [
     "Signs in babies and older children.",
     "Babies: Mild cases show no signs. Moderate or severe cases cause fast breathing, sweaty feeds, slow gain, or blue, grey, or pale lips.",
     "Older children: Tiring sooner in sport, mild blueness, chest pain, or tummy or ankle swelling.",
     "Fast heartbeats (WPW and SVT) and what to watch for.",
     "Extra WPW wiring triggers supraventricular tachycardia (SVT) (sudden very fast heartbeats).",
     "Babies: Fast breathing, pale, grey, or blue skin, sweats, poor feeds, floppiness, or racing pulse.",
     "Older children: Racing chest (palpitations), dizziness, faintness, breathlessness, chest pain, or tiredness.",
     "Calming tricks: Teams teach vagal manoeuvres (cold face pack or syringe blowing). Only use taught tricks.",
     "Who to contact in the UK.",
     "In hospital, alert staff. At home:",
     "Cardiac liaison nurse: Slow feeds, sweats, poor gain, brief flutters, or medicine queries.",
     "Urgent GP or 111: GP, NHS 111 (England), NHS 24 on 111 (Scotland; GP when open), or NHS 111 Wales. Phone 111 for under-5s or care plans. Northern Ireland: GP, GP out-of-hours, or Phone First (no 111).",
     "Call 999 straight away (do not drive to A&E) if your child:",
     "Turns blue, grey, pale, or mottled (on brown or black skin, check lips, tongue, gums, palms, soles, inside eyelids)",
     "Has a fast heartbeat not settling in minutes, ignoring taught tricks, or in an unwell baby",
     "Faints, collapses, has chest pain, feels dizzy, or struggles to breathe",
     "Is cold, floppy, drowsy, or refusing feeds"
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Signs in babies and older children"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Babies:** Mild cases show no signs. Moderate or severe cases cause fast breathing, sweaty feeds, slow gain, or blue, grey, or pale lips."
       },
       {
        "text": "**Older children:** Tiring sooner in sport, mild blueness, chest pain, or tummy or ankle swelling."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Fast heartbeats (WPW and SVT) and what to watch for"
     },
     {
      "type": "paragraph",
      "text": "Extra **WPW** wiring triggers **supraventricular tachycardia (SVT)** (sudden very fast heartbeats)."
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Babies:** Fast breathing, pale, grey, or blue skin, sweats, poor feeds, floppiness, or racing pulse."
       },
       {
        "text": "**Older children:** Racing chest (**palpitations**), dizziness, faintness, breathlessness, chest pain, or tiredness."
       },
       {
        "text": "**Calming tricks:** Teams teach **vagal manoeuvres** (cold face pack or syringe blowing). Only use taught tricks."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Who to contact in the UK"
     },
     {
      "type": "paragraph",
      "text": "In hospital, alert staff. At home:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cardiac liaison nurse:** Slow feeds, sweats, poor gain, brief flutters, or medicine queries."
       },
       {
        "text": "**Urgent GP or 111:** GP, **NHS 111** (England), **NHS 24 on 111** (Scotland; GP when open), or **NHS 111 Wales**. Phone 111 for under-5s or care plans. **Northern Ireland:** GP, **GP out-of-hours**, or **Phone First** (no 111)."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Call 999 straight away (do not drive to A&E)** if your child:"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "Turns blue, grey, pale, or mottled *(on **brown or black skin**, check lips, tongue, gums, palms, soles, inside eyelids)*"
       },
       {
        "text": "Has a fast heartbeat not settling in minutes, ignoring taught tricks, or in an unwell baby"
       },
       {
        "text": "Faints, collapses, has chest pain, feels dizzy, or struggles to breathe"
       },
       {
        "text": "Is cold, floppy, drowsy, or refusing feeds"
       }
      ]
     }
    ],
    "sourceIds": [
     "leeds-ebstein",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "gosh-sv",
     "uk-250",
     "uk-020",
     "uk-060",
     "uk-070",
     "uk-251",
     "uk-252",
     "uk-213",
     "uk-036",
     "uk-253",
     "uk-101",
     "uk-102",
     "uk-254",
     "uk-255",
     "uk-256",
     "uk-024",
     "uk-193",
     "uk-051",
     "uk-198",
     "uk-194",
     "uk-109",
     "uk-118",
     "uk-257",
     "uk-258",
     "uk-259",
     "uk-260",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-039",
     "uk-199",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-261",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-200",
     "uk-201",
     "uk-046",
     "uk-047",
     "uk-227"
    ]
   },
   {
    "id": "management",
    "title": "UK treatment and management",
    "paragraphs": [
     "Regular check-ups and medicines.",
     "Check-ups: Mild cases often need only scans and traces.",
     "Newborns: Severe babies need NICU care, sometimes prostaglandin (often called Prostin) via an intravenous (into a vein) drip.",
     "Medicines: Medicines helping kidneys clear extra fluid (diuretics, like furosemide; check strength; ask before ibuprofen). Some take low-dose aspirin (avoid ibuprofen; call for chickenpox or flu for rare Reye's syndrome, a liver-brain illness). On aspirin, use the injected NHS flu vaccine, not live nasal spray. Others take warfarin (INR clotting checks).",
     "Feeding: A heart dietitian helps with high-energy feeds or a nasogastric (NG) feeding tube (nose to tummy).",
     "Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.",
     "Treating fast heartbeats and keyhole ablation.",
     "Rhythm medicines: Propranolol, flecainide, or amiodarone steady rhythms (check strength; never stop suddenly). Keep flecainide 1 to 2 hours from milk, formula, or dairy. Call your team if a tummy bug stops eating over 24 hours.",
     "Ablation: For recurring rhythms or WPW, UK teams offer electrophysiology (EP) study and catheter ablation under general anaesthetic. Groin catheters (thin tubes) map wiring and heat or freeze the spot.",
     "Pacemaker: A pacemaker (battery device) rarely treats slow beats.",
     "Cone reconstruction and other surgical options.",
     "When leaks, stretching, low oxygen, or symptoms need surgery, teams use a heart-lung bypass machine (chest scar):",
     "Cone reconstruction (the Cone procedure): First-line UK repair reshaping flaps into a 360-degree cone and closing any ASD. Living tissue grows and avoids warfarin.",
     "Bidirectional Glenn: Sometimes added for weak right chambers, linking upper-body blood to the lungs.",
     "Valve replacement: Used if leaflets cannot be repaired; tissue valves wear over time.",
     "Keyhole ASD closure: Only after pressure checks, as closing alone can raise right pressure.",
     "Severe newborns: Critical babies may need a Starnes patch and shunt (small tube) on a single-ventricle pathway (Little Hearts Matter, 0121 455 8982)."
    ],
    "blocks": [
     {
      "type": "subheading",
      "text": "Regular check-ups and medicines"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Check-ups:** Mild cases often need only scans and traces."
       },
       {
        "text": "**Newborns:** Severe babies need **NICU** care, sometimes **prostaglandin (often called Prostin)** via an **intravenous (into a vein)** drip."
       },
       {
        "text": "**Medicines:** Medicines helping kidneys clear extra fluid (**diuretics**, like **furosemide**; check strength; ask before ibuprofen). Some take **low-dose aspirin** (avoid **ibuprofen**; call for **chickenpox or flu** for rare **Reye's syndrome**, a liver-brain illness). On aspirin, use the **injected NHS flu vaccine**, not live nasal spray. Others take **warfarin** (**INR** clotting checks)."
       },
       {
        "text": "**Feeding:** A **heart dietitian** helps with high-energy feeds or a **nasogastric (NG) feeding tube** (nose to tummy)."
       }
      ]
     },
     {
      "type": "paragraph",
      "text": "**Your child's own team decides the exact medicine and dose. Never change or stop heart medicines without speaking to them first.**"
     },
     {
      "type": "subheading",
      "text": "Treating fast heartbeats and keyhole ablation"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Rhythm medicines:** **Propranolol**, **flecainide**, or **amiodarone** steady rhythms (check strength; never stop suddenly). Keep **flecainide** **1 to 2 hours** from milk, formula, or dairy. Call your team if a tummy bug stops eating over 24 hours."
       },
       {
        "text": "**Ablation:** For recurring rhythms or **WPW**, UK teams offer **electrophysiology (EP) study and catheter ablation** under general anaesthetic. Groin **catheters** (thin tubes) map wiring and heat or freeze the spot."
       },
       {
        "text": "**Pacemaker:** A **pacemaker** (battery device) rarely treats slow beats."
       }
      ]
     },
     {
      "type": "subheading",
      "text": "Cone reconstruction and other surgical options"
     },
     {
      "type": "paragraph",
      "text": "When leaks, stretching, low oxygen, or symptoms need surgery, teams use a **heart-lung bypass machine** (chest scar):"
     },
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Cone reconstruction (the Cone procedure):** First-line UK repair reshaping flaps into a 360-degree cone and closing any **ASD**. Living tissue grows and avoids warfarin."
       },
       {
        "text": "**Bidirectional Glenn:** Sometimes added for weak right chambers, linking upper-body blood to the lungs."
       },
       {
        "text": "**Valve replacement:** Used if leaflets cannot be repaired; tissue valves wear over time."
       },
       {
        "text": "**Keyhole ASD closure:** Only after pressure checks, as closing alone can raise right pressure."
       },
       {
        "text": "**Severe newborns:** Critical babies may need a **Starnes** patch and **shunt** (small tube) on a single-ventricle pathway (**Little Hearts Matter**, 0121 455 8982)."
       }
      ]
     }
    ],
    "sourceIds": [
     "leeds-ebstein",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "gosh-sv",
     "uk-250",
     "uk-020",
     "uk-060",
     "uk-070",
     "uk-251",
     "uk-252",
     "uk-213",
     "uk-036",
     "uk-253",
     "uk-101",
     "uk-102",
     "uk-254",
     "uk-255",
     "uk-256",
     "uk-024",
     "uk-193",
     "uk-051",
     "uk-198",
     "uk-194",
     "uk-109",
     "uk-118",
     "uk-257",
     "uk-258",
     "uk-259",
     "uk-260",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-039",
     "uk-199",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-261",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-200",
     "uk-201",
     "uk-046",
     "uk-047",
     "uk-227"
    ]
   },
   {
    "id": "everyday",
    "title": "Long-term outlook and everyday life",
    "paragraphs": [
     "Follow-up: Lifelong echocardiogram, MRI, ECG, Holter monitor, and exercise checks matter. Adult congenital heart disease (ACHD) transition starts 12 to 14 (by 13 or 14), finishing 16 to 18.",
     "Sport: Most enjoy school and play; your cardiologist (heart doctor) guides sport. Larger leaks, rhythm risks, low oxygen, or blood thinners mean avoiding heavy lifts and reviewing contact sports.",
     "Contraception and pregnancy: Avoid oestrogen pills with ASD/PFO (clot risk). Plan pregnancy with pre-pregnancy review and an 18 to 20 week womb scan.",
     "Teeth: Mouth care helps prevent infective endocarditis (rare heart-lining infection). Brush twice daily, visit an NHS dentist every 6 to 12 months, and avoid piercings or tattoos.",
     "Dental antibiotics: Mild, pink, unoperated Ebstein's needs no routine antibiotics. Lifelong dental antibiotics apply for low oxygen, a replacement valve, or valve repair using artificial material. They also apply for a shunt or conduit (donor or artificial tube), and 6 months after an ASD device; confirm in writing.",
     "Endocarditis signs: Fever (38°C+), chills, sweats, tiredness, weight loss, or joint aches start over days or weeks. Watch for skin, palm, sole, or nail spots (less obvious on brown or black skin). Contact GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly, noting dental or heart work.",
     "UK support: British Heart Foundation (0808 802 1234), Children's Heart Federation (0300 561 0065), Arrhythmia Alliance UK (01789 867 501). Also ARC (020 7713 7486), Little Hearts Matter (0121 455 8982), Somerville Heart Foundation (0300 015 1998). Tiny Tickers runs online groups (0300 102 1508)."
    ],
    "blocks": [
     {
      "type": "bullets",
      "items": [
       {
        "text": "**Follow-up:** Lifelong echocardiogram, **MRI**, **ECG**, **Holter monitor**, and exercise checks matter. **Adult congenital heart disease (ACHD)** transition starts **12 to 14** (by 13 or 14), finishing **16 to 18**."
       },
       {
        "text": "**Sport:** Most enjoy school and play; your **cardiologist** (heart doctor) guides sport. Larger leaks, rhythm risks, low oxygen, or blood thinners mean avoiding heavy lifts and reviewing contact sports."
       },
       {
        "text": "**Contraception and pregnancy:** Avoid **oestrogen pills** with **ASD/PFO** (clot risk). Plan pregnancy with pre-pregnancy review and an **18 to 20 week** womb scan."
       },
       {
        "text": "**Teeth:** Mouth care helps prevent **infective endocarditis** (rare heart-lining infection). Brush twice daily, visit an NHS dentist every **6 to 12 months**, and avoid piercings or tattoos."
       },
       {
        "text": "**Dental antibiotics:** Mild, pink, unoperated Ebstein's needs **no** routine antibiotics. **Lifelong dental antibiotics** apply for low oxygen, a **replacement valve**, or **valve repair using artificial material**. They also apply for a **shunt** or **conduit** (donor or artificial tube), and **6 months** after an **ASD device**; confirm in writing."
       },
       {
        "text": "**Endocarditis signs:** Fever (**38°C+**), chills, sweats, tiredness, weight loss, or joint aches start over days or weeks. Watch for skin, palm, sole, or nail spots *(less obvious on **brown or black skin**)*. Contact GP, 111, NHS 24, or Northern Ireland GP out-of-hours or Phone First promptly, noting dental or heart work."
       },
       {
        "text": "**UK support:** **British Heart Foundation** (0808 802 1234), **Children's Heart Federation** (0300 561 0065), **Arrhythmia Alliance UK** (01789 867 501). Also **ARC** (020 7713 7486), **Little Hearts Matter** (0121 455 8982), **Somerville Heart Foundation** (0300 015 1998). **Tiny Tickers** runs online groups (0300 102 1508)."
       }
      ]
     }
    ],
    "sourceIds": [
     "leeds-ebstein",
     "uk-034",
     "uk-121",
     "uk-061",
     "uk-035",
     "gosh-sv",
     "uk-250",
     "uk-020",
     "uk-060",
     "uk-070",
     "uk-251",
     "uk-252",
     "uk-213",
     "uk-036",
     "uk-253",
     "uk-101",
     "uk-102",
     "uk-254",
     "uk-255",
     "uk-256",
     "uk-024",
     "uk-193",
     "uk-051",
     "uk-198",
     "uk-194",
     "uk-109",
     "uk-118",
     "uk-257",
     "uk-258",
     "uk-259",
     "uk-260",
     "uk-001",
     "uk-002",
     "uk-067",
     "uk-007",
     "uk-006",
     "uk-003",
     "uk-004",
     "uk-005",
     "uk-008",
     "uk-090",
     "uk-010",
     "uk-011",
     "uk-012",
     "uk-013",
     "uk-016",
     "uk-015",
     "uk-017",
     "uk-018",
     "uk-095",
     "uk-019",
     "uk-039",
     "uk-199",
     "uk-041",
     "uk-044",
     "uk-043",
     "uk-261",
     "uk-206",
     "uk-087",
     "uk-088",
     "uk-045",
     "uk-200",
     "uk-201",
     "uk-046",
     "uk-047",
     "uk-227"
    ]
   }
  ],
  "questions": [
   "How low does our child's tricuspid valve sit, how much does it leak, and is there an upper opening?",
   "Where does our child sit on the mild-to-severe range, and how often will they need scans?",
   "Does our child have extra electrical wiring or fast-heartbeat risks, and what is our step-by-step plan?",
   "Does our child need medicines now, and are there timing or tummy-bug safety rules to follow?",
   "If treatment is ever needed, would keyhole rhythm care, Cone valve repair, or another option fit best?",
   "Does our child need dental antibiotics, what sports are safe, and who do we call between visits?"
  ],
  "sourceIds": [
   "leeds-ebstein",
   "uk-034",
   "uk-121",
   "uk-061",
   "uk-035",
   "gosh-sv",
   "uk-250",
   "uk-020",
   "uk-060",
   "uk-070",
   "uk-251",
   "uk-252",
   "uk-213",
   "uk-036",
   "uk-253",
   "uk-101",
   "uk-102",
   "uk-254",
   "uk-255",
   "uk-256",
   "uk-024",
   "uk-193",
   "uk-051",
   "uk-198",
   "uk-194",
   "uk-109",
   "uk-118",
   "uk-257",
   "uk-258",
   "uk-259",
   "uk-260",
   "uk-001",
   "uk-002",
   "uk-067",
   "uk-007",
   "uk-006",
   "uk-003",
   "uk-004",
   "uk-005",
   "uk-008",
   "uk-090",
   "uk-010",
   "uk-011",
   "uk-012",
   "uk-013",
   "uk-016",
   "uk-015",
   "uk-017",
   "uk-018",
   "uk-095",
   "uk-019",
   "uk-039",
   "uk-199",
   "uk-041",
   "uk-044",
   "uk-043",
   "uk-261",
   "uk-206",
   "uk-087",
   "uk-088",
   "uk-045",
   "uk-200",
   "uk-201",
   "uk-046",
   "uk-047",
   "uk-227"
  ],
  "checked": "2026-12-29",
  "related": [
   "asd",
   "single-ventricle"
  ]
 }
];

export const conditions: Article[] = rawConditions.map((article) => ({
 ...article,
 clinicalReview: clinicalReviewForGuide(article.id),
}));

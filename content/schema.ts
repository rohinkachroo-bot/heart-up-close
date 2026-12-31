export type Stage = 'pregnancy' | 'new-diagnosis' | 'hospital' | 'home' | 'growing-up';
export type Audience = 'parents' | 'children';
export type SectionBullet = { text: string; subItems?: string[] };
export type SectionBlock =
 | { type: 'subheading'; text: string }
 | { type: 'paragraph'; text: string }
 | { type: 'bullets'; items: SectionBullet[] }
 | { type: 'steps'; items: string[] };
export type Section = { id: string; title: string; paragraphs: string[]; bullets?: string[]; blocks?: SectionBlock[]; sourceIds: string[] };
export type ClinicalReview = {
 status: 'pending' | 'reviewed';
 reviewerName?: string;
 reviewerRole?: string;
 /** Dates use YYYY-MM-DD. */
 reviewedDate?: string;
 nextReviewDate?: string;
};
export type Article = { id: string; title: string; category: 'condition' | 'start' | 'heart' | 'hospital' | 'life'; summary: string; synonyms: string[]; audience: Audience[]; diagnosis: string[]; stages: Stage[]; sections: Section[]; questions: string[]; sourceIds: string[]; checked: string; clinicalReview?: ClinicalReview; related?: string[] };
export type Source = { id: string; title: string; publisher: string; url: string; accessed: string; topics: string[] };
export type GlossaryTerm = {
 term: string;
 definition: string;
 synonyms?: string[];
 sourceIds: string[];
 // Existing entries keep their definition and source register IDs during migration.
 slug?: string;
 aliases?: string[];
 isClinicLetterAbbreviation?: boolean;
 shortSummary?: string;
 whereYouMightHearIt?: string;
 whyItMattersAndWhatToAsk?: {explanation: string; suggestedQuestion?: string};
 relatedGuides?: string[];
};
export type Support = { name: string; description: string; url: string; region: string; sourceId: string };

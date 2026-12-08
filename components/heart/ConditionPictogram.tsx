import type {ReactNode} from 'react';

export type ConditionTone = 'shunt' | 'narrowed' | 'outlet' | 'complex';

const toneById: Record<string, ConditionTone> = {
 vsd: 'shunt',
 asd: 'shunt',
 pda: 'shunt',
 avsd: 'shunt',
 'pulmonary-stenosis': 'narrowed',
 'aortic-stenosis': 'narrowed',
 coarctation: 'narrowed',
 'tetralogy-of-fallot': 'outlet',
 'truncus-arteriosus': 'outlet',
 transposition: 'outlet',
 'single-ventricle': 'complex',
 hlhs: 'complex',
 tapvc: 'complex',
 'ebsteins-anomaly': 'complex',
};

const groupLabels: Record<ConditionTone, string> = {
 shunt: 'Openings & shunts',
 narrowed: 'Narrowed valves or arteries',
 outlet: 'Shared or switched outlets',
 complex: 'Complex or single-pump',
};

export function conditionTone(articleId: string): ConditionTone {
 return toneById[articleId] ?? 'shunt';
}

export function conditionGroupLabel(articleId: string): string {
 return groupLabels[conditionTone(articleId)];
}

const pictures: Record<ConditionTone, ReactNode> = {
 shunt: (
  <>
   <rect x="11" y="13" width="42" height="38" rx="14"/>
   <path d="M32 13v11M32 40v11"/>
   <path d="M41 32H23m5-5-5 5 5 5" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 narrowed: (
  <>
   <path d="M18 11c0 10 8 13 8 21s-8 11-8 21M46 11c0 10-8 13-8 21s8 11 8 21"/>
   <path d="M32 48V17m-4.5 5L32 17l4.5 5" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 outlet: (
  <>
   <path d="M15 49c4.5 3.5 10.5 5 17 5s12.5-1.5 17-5"/>
   <path d="M22 47V36c0-8 20-8 20-18v-5m-4.5 4.5L42 13l4.5 4.5"/>
   <path d="M42 47V36c0-4-3.5-6.5-7.2-8.2M28.5 24.4C24.8 22.6 22 20.4 22 18v-5m-4.5 4.5L22 13l4.5 4.5" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 complex: (
  <>
   <path d="M16 24c-1.4 2.4-2 5.1-2 8 0 11 7.6 19 18 19s18-8 18-19c0-2.9-.6-5.6-2-8"/>
   <path d="M32 43V33M32 33c0-7-10-7-10-15v-5m-4 4 4-4 4 4M32 33c0-7 10-7 10-15v-5m-4 4 4-4 4 4" stroke="var(--orange, #b64c24)"/>
  </>
 ),
};

export default function ConditionPictogram({articleId}: {articleId: string}) {
 const tone = conditionTone(articleId);
 return (
  <span className="condition-pictogram guide-pictogram" data-condition-tone={tone} aria-hidden="true">
   <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {pictures[tone]}
   </svg>
  </span>
 );
}

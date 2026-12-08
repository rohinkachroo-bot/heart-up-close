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

const pictures: Record<string, ReactNode> = {
 vsd: (
  <>
   <rect x="11" y="12" width="42" height="40" rx="13"/>
   <path d="M11 29h42" opacity=".35"/>
   <path d="M32 12v22M32 47v5"/>
   <path d="M42 40.5H22m4.5-4.5-4.5 4.5 4.5 4.5" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 asd: (
  <>
   <rect x="11" y="12" width="42" height="40" rx="13"/>
   <path d="M11 34h42" opacity=".35"/>
   <path d="M32 12v4M32 30v22"/>
   <path d="M42 23H22m4.5-4.5-4.5 4.5 4.5 4.5" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 pda: (
  <>
   <rect x="28.5" y="16" width="9" height="21" rx="4.5" fill="var(--orange, #b64c24)" opacity=".13" stroke="none"/>
   <path d="M16 24A18 18 0 0 1 51 30v22"/>
   <path d="M12 41h27M24 41v11"/>
   <path d="M33 17v19m-4.5-4.5L33 36l4.5-4.5" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 avsd: (
  <>
   <rect x="11" y="12" width="42" height="40" rx="13"/>
   <path d="M32 12v9M32 43v9"/>
   <path d="M11 32h9M44 32h9" opacity=".45"/>
   <circle cx="32" cy="32" r="9" fill="var(--orange, #b64c24)" opacity=".12" stroke="none"/>
   <circle cx="32" cy="32" r="8.5" stroke="var(--orange, #b64c24)" strokeDasharray="3.5 3.5"/>
   <path d="M22 32h20" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 'pulmonary-stenosis': (
  <>
   <path d="M22 52V36c0-6-4-11-11-14M42 52V36c0-6 4-11 11-14"/>
   <path d="M19 14c7 3 11 7 13 11 2-4 6-8 13-11"/>
   <path d="M22 41c4-4 7-5 7-9M42 41c-4-4-7-5-7-9" stroke="var(--orange, #b64c24)"/>
   <path d="M32 50V30m-3.5 4L32 30l3.5 4" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 'aortic-stenosis': (
  <>
   <circle cx="19" cy="43" r="5.5" fill="var(--orange, #b64c24)" opacity=".14" stroke="none"/>
   <path d="M11 52v-3c0-5 2-7 2-12v-7a19 19 0 0 1 38 0v22"/>
   <path d="M27 52v-3c0-5-2-7-2-12v-7a7 7 0 0 1 14 0v22"/>
   <path d="M11 47c3.5-2.5 5.5-4.5 5.8-8M27 47c-3.5-2.5-5.5-4.5-5.8-8"/>
   <path d="M19 35v-5a13 13 0 0 1 26 0v19m-3.8-4 3.8 4 3.8-4" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 coarctation: (
  <>
   <circle cx="44.5" cy="40.5" r="5" fill="var(--orange, #b64c24)" opacity=".14" stroke="none"/>
   <path d="M13 52V30a19 19 0 0 1 38 0c0 5-4 6.5-4 10.5S51 46 51 52"/>
   <path d="M25 52V30a7 7 0 0 1 14 0c0 5 3 6.5 3 10.5S39 46 39 52"/>
   <path d="M19 46V30a13 13 0 0 1 26 0v20m-3.8-4 3.8 4 3.8-4" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 'tetralogy-of-fallot': (
  <>
   <path d="M13 31v8c0 8.5 8 14 19 14s19-5.5 19-14v-8"/>
   <path d="M32 53V41"/>
   <path d="M19 31V17m-3.5 3.5L19 17l3.5 3.5" opacity=".65"/>
   <path d="M23 44c1.5-6.5 5-10 9-11.5M41 44c-1.5-6.5-5-10-9-11.5M32 32.5V19c0-4 3.5-6.5 9-6.5h4m-3.5-3.5 3.5 3.5-3.5 3.5" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 'truncus-arteriosus': (
  <>
   <path d="M15 47c4.5 3.8 10.5 5.5 17 5.5s12.5-1.7 17-5.5"/>
   <path d="M32 52.5V46" opacity=".55"/>
   <path d="M24 45V30c0-3-1.5-5-4-6M40 45V30c0-3 1.5-5 4-6"/>
   <path d="M32 43V29M32 29c0-7-5-12-13-12h-5m4-4-4 4 4 4M32 29c0-7 5-12 13-12h5m-4-4 4 4-4 4" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 transposition: (
  <>
   <path d="M15 49c4.5 3.5 10.5 5 17 5s12.5-1.5 17-5"/>
   <path d="M22 47V36c0-8 20-8 20-18v-5m-4.5 4.5L42 13l4.5 4.5"/>
   <path d="M42 47V36c0-4-3.5-6.5-7.2-8.2M28.5 24.4C24.8 22.6 22 20.4 22 18v-5m-4.5 4.5L22 13l4.5 4.5" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 'single-ventricle': (
  <>
   <path d="M16 24c-1.4 2.4-2 5.1-2 8 0 11 7.6 19 18 19s18-8 18-19c0-2.9-.6-5.6-2-8"/>
   <path d="M32 43V33M32 33c0-7-10-7-10-15v-5m-4 4 4-4 4 4M32 33c0-7 10-7 10-15v-5m-4 4 4-4 4 4" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 hlhs: (
  <>
   <path d="M39 13a14 14 0 0 1 14 14v10a14 14 0 0 1-14 14c-2.5-12-2.5-26 0-38Z" fill="var(--orange, #b64c24)" opacity=".13" stroke="none"/>
   <rect x="11" y="13" width="42" height="38" rx="14"/>
   <path d="M39 13c-2.5 12-2.5 26 0 38" stroke="var(--orange, #b64c24)"/>
   <path d="M24 41V23m-4.5 5L24 23l4.5 5"/>
  </>
 ),
 tapvc: (
  <>
   <rect x="14" y="27" width="36" height="25" rx="10"/>
   <path d="M32 27v25" opacity=".45"/>
   <path d="M51 12c-4 0-7 2-9 5M51 22c-4 0-7-2-9-5M42 17H28c-3.5 0-5 2-5 5v16m-4-4 4 4 4-4" stroke="var(--orange, #b64c24)"/>
   <circle cx="42" cy="17" r="2.2" fill="var(--orange, #b64c24)" stroke="none"/>
  </>
 ),
 'ebsteins-anomaly': (
  <>
   <rect x="11" y="12" width="42" height="40" rx="13"/>
   <path d="M32 12v40"/>
   <path d="M36 29h13" opacity=".55"/>
   <path d="M15 29h13" strokeDasharray="2.5 3.5" opacity=".4"/>
   <path d="M21.5 31v6m-2.8-2.8 2.8 2.8 2.8-2.8" stroke="var(--orange, #b64c24)"/>
   <path d="M14 39.5 21.5 44l7.5-4.5" stroke="var(--orange, #b64c24)"/>
  </>
 ),
};

export default function ConditionPictogram({articleId}: {articleId: string}) {
 const tone = conditionTone(articleId);
 return (
  <span className="condition-pictogram guide-pictogram" data-condition-tone={tone} aria-hidden="true">
   <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {pictures[articleId] ?? pictures.vsd}
   </svg>
  </span>
 );
}

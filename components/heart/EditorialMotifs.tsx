import type {ReactNode} from 'react';

export function StartStagePictogram({articleId}: {articleId: string}) {
 const isPregnancy = articleId === 'pregnancy-diagnosis';
 return (
  <span
   className={`start-stage-pictogram guide-pictogram ${isPregnancy ? 'is-pregnancy' : 'is-after-birth'}`}
   aria-hidden="true"
  >
   <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {isPregnancy ? (
     <>
      <path d="M24 12h16a3 3 0 0 1 3 3v3c0 2.5-4.5 4-11 4s-11-1.5-11-4v-3a3 3 0 0 1 3-3Z"/>
      <path d="M23 22 11 47a27 27 0 0 0 42 0L41 22Z" fill="currentColor" opacity=".12" stroke="none"/>
      <path d="M23 22 11 47a27 27 0 0 0 42 0L41 22"/>
      <path d="M20 30a18 18 0 0 0 24 0" opacity=".45"/>
      <path d="M32 40c-1.7-2.5-5-1.4-5 1.2 0 2.5 3 4.6 5 6.3 2-1.7 5-3.8 5-6.3 0-2.6-3.3-3.7-5-1.2Z"/>
     </>
    ) : (
     <>
      <path d="M13 31c0-10 6.5-16 15-16v16Z" fill="currentColor" opacity=".1" stroke="none"/>
      <path d="M13 31c0-10 6.5-16 15-16v16"/>
      <path d="M13 31h38v7c0 6-5 10-12 10H25c-7 0-12-4-12-10v-7Z"/>
      <path d="M22 48v6M42 48v6M14 52Q32 58 50 52"/>
     </>
    )}
   </svg>
  </span>
 );
}

export function TeaserWatermark({kind}: {kind: 'children' | 'journal'}) {
 return (
  <svg
   aria-hidden="true"
   className={`teaser-watermark teaser-watermark-${kind}`}
   viewBox="0 0 140 140"
   fill="none"
  >
   {kind === 'children' ? (
    <>
     <circle cx="112" cy="28" r="68" stroke="#e4cfbe" strokeWidth="1"/>
     <circle cx="112" cy="28" r="46" stroke="#e4cfbe" strokeWidth="1"/>
     <path
      d="M98 34c-2.6-4.4-8.4-3-8.4 1.5 0 4.2 5 7.9 8.4 10.5 3.4-2.6 8.4-6.3 8.4-10.5 0-4.5-5.8-5.9-8.4-1.5Z"
      stroke="var(--orange, #b64c24)"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity=".75"
     />
     <path
      d="M74 52h12l3-6 4 10 3-7 2 3h16"
      stroke="var(--orange, #b64c24)"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity=".5"
     />
    </>
   ) : (
    <>
     <circle cx="112" cy="28" r="68" stroke="#d3dfd0" strokeWidth="1"/>
     <circle cx="112" cy="28" r="46" stroke="#d3dfd0" strokeWidth="1"/>
     <rect x="85" y="21" width="24" height="30" rx="4" stroke="#426657" strokeWidth="1.6" opacity=".72"/>
     <path d="M91 30h12M91 36h12M91 42h8" stroke="#426657" strokeWidth="1.5" strokeLinecap="round" opacity=".62"/>
    </>
   )}
  </svg>
 );
}

const childKits: Record<'echo' | 'ecg' | 'oximeter', ReactNode> = {
 echo: (
  <>
   <rect x="7" y="10" width="38" height="30" rx="5"/>
   <path d="M14 34 26 17l11 17Z" fill="currentColor" opacity=".09" stroke="none"/>
   <path
    d="M26 22c-1.8-2.8-5.5-1-5.5 2 0 2.8 3.6 5.4 5.5 7.2 1.9-1.8 5.5-4.4 5.5-7.2 0-3-3.7-4.8-5.5-2Z"
    stroke="var(--orange, #b64c24)"
   />
   <path d="M17 46h18M26 40v6M50 22l6 3-5 13-6-3Z M48 38c-5 12 11 13 5 19"/>
  </>
 ),
 ecg: (
  <>
   <circle cx="17" cy="20" r="6"/>
   <circle cx="47" cy="20" r="6"/>
   <circle cx="32" cy="14" r="6"/>
   <circle cx="17" cy="20" r="1.8" fill="var(--orange, #b64c24)" stroke="none"/>
   <circle cx="47" cy="20" r="1.8" fill="var(--orange, #b64c24)" stroke="none"/>
   <circle cx="32" cy="14" r="1.8" fill="var(--orange, #b64c24)" stroke="none"/>
   <path d="M17 26v6c0 5 5 8 15 8s15-3 15-8v-6M32 20v20"/>
   <path d="M11 52h11l4-8 5 13 4-9 3 4h15" stroke="var(--orange, #b64c24)"/>
  </>
 ),
 oximeter: (
  <>
   <path d="M9 36h18c3 0 5-2 5-5s-2-5-5-5H9"/>
   <rect x="23" y="21" width="24" height="20" rx="6"/>
   <circle cx="35" cy="31" r="6" fill="var(--orange, #b64c24)" opacity=".18" stroke="none"/>
   <circle cx="35" cy="31" r="2.6" fill="var(--orange, #b64c24)" stroke="none"/>
   <path d="M47 31h5c4 0 6 3 6 7v11c0 3-2 5-5 5H29"/>
  </>
 ),
};

export function ChildKitPictogram({kit}: {kit: 'echo' | 'ecg' | 'oximeter'}) {
 return (
  <span className="child-kit-pictogram" aria-hidden="true">
   <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {childKits[kit]}
   </svg>
  </span>
 );
}

export function ChildHeartPulseGlyph() {
 return (
  <span className="child-heart-glyph" aria-hidden="true">
   <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path
     d="M32 25.5c-2.6-4.5-8.5-3-8.5 1.8 0 4.3 5 8.1 8.5 10.9 3.5-2.8 8.5-6.6 8.5-10.9 0-4.8-5.9-6.3-8.5-1.8Z"
     fill="var(--orange, #b64c24)"
     fillOpacity=".12"
     stroke="var(--orange, #b64c24)"
    />
    <path d="M17.5 23.5a15 15 0 0 0 0 17M46.5 23.5a15 15 0 0 1 0 17"/>
    <path d="M11.5 18.5a22 22 0 0 0 0 27M52.5 18.5a22 22 0 0 1 0 27" opacity=".45"/>
   </svg>
  </span>
 );
}

export function JournalPreviewPictogram() {
 return (
  <span className="journal-preview-pictogram" aria-hidden="true">
   <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M35 53H16a5 5 0 0 1-5-5V16a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v12"/>
    <path d="M19 22h18M19 30h14M19 38h10"/>
    <rect x="37" y="39" width="16" height="13" rx="3"/>
    <path d="M41 39v-4a4 4 0 0 1 8 0v4"/>
   </svg>
  </span>
 );
}

const supportIcons: Record<'talk' | 'meet' | 'practical' | 'specific', ReactNode> = {
 talk: <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5A8.5 8.5 0 1 1 21 11.5Z"/>,
 meet: (
  <>
   <circle cx="9" cy="8.5" r="3"/>
   <path d="M3.5 19v-1.5a4.5 4.5 0 0 1 9 0V19"/>
   <circle cx="16.5" cy="9.5" r="2.5"/>
   <path d="M15.5 13.5a4 4 0 0 1 5 3.9V19"/>
  </>
 ),
 practical: (
  <>
   <circle cx="12" cy="12" r="9"/>
   <path d="m15.5 8.5-2.2 5.3-5.3 2.2 2.2-5.3 5.3-2.2Z"/>
  </>
 ),
 specific: (
  <>
   <path d="M12 21s6.5-5.6 6.5-11A6.5 6.5 0 1 0 5.5 10C5.5 15.4 12 21 12 21Z"/>
   <circle cx="12" cy="10" r="2.2"/>
  </>
 ),
};

export function SupportPathIcon({id}: {id: 'talk' | 'meet' | 'practical' | 'specific'}) {
 return (
  <span className="support-path-icon" data-support-tone={id} aria-hidden="true">
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {supportIcons[id]}
   </svg>
  </span>
 );
}

export function HeartTermGlyph({kind}: {kind: 'doors-walls' | 'picture-together'}) {
 return (
  <span className="heart-term-glyph" aria-hidden="true">
   <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {kind === 'doors-walls' ? (
     <>
      <path d="M12 16v32M52 16v32M12 32h10M42 32h10"/>
      <path d="M22 32c3-8 8-10 10-10s7 2 10 10" stroke="var(--orange, #b64c24)"/>
      <path d="M32 48V34m-4 4 4-4 4 4" stroke="var(--orange, #b64c24)"/>
     </>
    ) : (
     <>
      <rect x="10" y="13" width="44" height="38" rx="6"/>
      <path d="M20 39c0-9 6-15 12-15"/>
      <path d="M44 25c0 9-6 15-12 15" stroke="var(--orange, #b64c24)"/>
      <circle cx="32" cy="24" r="2.2" fill="currentColor" stroke="none"/>
      <circle cx="32" cy="40" r="2.2" fill="var(--orange, #b64c24)" stroke="none"/>
     </>
    )}
   </svg>
  </span>
 );
}

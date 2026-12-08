import type {ReactNode} from 'react';
export function hospitalTone(articleId:string){
 if(['cardiac-catheterisation','anaesthesia','surgery-preparation','heart-surgery'].includes(articleId))return 'procedures';
 if(['intensive-care','moving-to-ward','going-home'].includes(articleId))return 'stay';
 return 'tests';
}
const pictures:Record<string,ReactNode>={
 ecg:<><rect x="7" y="9" width="50" height="35" rx="5"/><path d="M13 28h8l4-9 7 18 5-13 3 4h11M25 44v8m14-8v8M19 53h26"/></>,
 echo:<><rect x="6" y="8" width="39" height="32" rx="4"/><path d="M13 33 26 15l12 18Z" fill="currentColor" opacity=".1" stroke="none"/><path d="M26 20c-2-3-6-1-6 2 0 3 4 6 6 8 2-2 6-5 6-8 0-3-4-5-6-2M16 46h20M26 40v6M50 22l6 3-5 13-6-3Z M48 37c-6 14 13 15 6 22"/></>,
 'cardiac-mri':<><rect x="6" y="10" width="52" height="34" rx="10"/><circle cx="25" cy="27" r="10"/><path d="M44 23h7M44 31h7"/><rect x="20" y="49" width="36" height="4" rx="2"/><path d="M46 53v6M38 59h16"/></>,
 'cardiac-ct':<><circle cx="30" cy="25" r="18"/><circle cx="30" cy="25" r="10"/><rect x="19" y="48" width="37" height="4" rx="2"/><path d="M46 52v7M38 59h16"/></>,
 'cardiac-catheterisation':<><path d="M27 41C20 35 10 27 10 19c0-10 13-13 19-4 6-9 19-6 19 4 0 8-8 15-14 21"/><path d="M8 54h14c6 0 9-4 9-10V28"/><circle cx="31" cy="25" r="2.5"/></>,
 anaesthesia:<><path d="M18 16c8-5 20-5 28 0l-3 23c-1 8-21 8-22 0ZM18 23l-7 6 10 7M46 23l7 6-10 7"/><circle cx="32" cy="32" r="5"/><path d="M32 37v10c0 9 17 12 23 5M24 17h16"/></>,
 'surgery-preparation':<><rect x="13" y="11" width="38" height="46" rx="5"/><rect x="23" y="7" width="18" height="9" rx="3" fill="var(--hospital-soft, var(--pale))"/><path d="m20 28 3 3 5-6M33 28h10m-23 13 3 3 5-6M33 41h10"/></>,
 'heart-surgery':<><path d="M32 19c-7-12-23-8-23 4 0 11 14 22 23 30 9-8 23-19 23-30 0-12-16-16-23-4Z"/><path d="M32 28v12M27 28l10 4M27 33l10 4M27 38l10 4"/></>,
 'intensive-care':<><rect x="34" y="7" width="23" height="18" rx="3"/><path d="M38 17h4l3-5 3 9 3-4h3M45 25v8M9 34v23M9 47h47v10M9 42h47v5M20 40c0-9 13-11 25-7l9 9"/><circle cx="17" cy="33" r="4"/></>,
 'moving-to-ward':<><path d="M8 31v25M8 46h48v10M8 41h48v5M24 39c3-9 16-9 28 2M15 15h32m-7-7 7 7-7 7"/><circle cx="17" cy="33" r="5"/></>,
 'going-home':<><path d="m8 29 24-21 24 21M14 25v30h36V25"/><path d="M32 33c-3-4-9-2-9 3 0 4 6 8 9 11 3-3 9-7 9-11 0-5-6-7-9-3Z"/></>,
};
export default function HospitalPictogram({articleId}:{articleId:string}){
 return <span className="hospital-pictogram guide-pictogram" data-hospital-tone={hospitalTone(articleId)} aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{pictures[articleId]??pictures.ecg}</svg></span>;
}

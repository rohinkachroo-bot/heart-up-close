import type {ComponentPropsWithoutRef} from 'react';

/** Keep the platform's keyboard and picker behaviour with one visual chevron. */
export default function GuideSelect({children,...props}:ComponentPropsWithoutRef<'select'>){
 return <div className="guide-select">
  <select {...props} className="guide-select-control">{children}</select>
  <svg className="guide-select-chevron" aria-hidden="true" focusable="false" viewBox="0 0 16 16" width="16" height="16">
   <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
 </div>;
}

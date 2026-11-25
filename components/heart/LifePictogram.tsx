import type {ReactNode} from 'react';
export function lifeTone(articleId:string){
 if(['feeding-growth','dental-care','nursery-early-years','practical-financial-help'].includes(articleId))return 'clay';
 if(['medicines','siblings','emotional-wellbeing'].includes(articleId))return 'lavender';
 return 'sage';
}
const pictures:Record<string,ReactNode>={
 'feeding-growth':<><path d="M9 37h30c0 10-6 16-15 16S9 47 9 37ZM17 58h14"/><ellipse cx="51" cy="20" rx="5" ry="8"/><path d="M51 28v25"/></>,
 medicines:<g transform="rotate(-35 32 32)"><rect x="19" y="10" width="26" height="44" rx="13"/><path d="M19 32h26"/></g>,
 'dental-care':<path d="M32 14c-5-4-13-6-18-1-7 8-1 19 2 27 2 5 3 13 7 13s4-15 9-15 5 15 9 15 5-8 7-13c3-8 9-19 2-27-5-5-13-3-18 1Z"/>,
 'activity-play':<><circle cx="32" cy="29" r="19"/><path d="M18 17c12-2 24 11 24 26M11 57h42"/></>,
 'nursery-early-years':<><rect x="9" y="33" width="22" height="22" rx="3"/><circle cx="20" cy="44" r="5"/><rect x="36" y="10" width="20" height="20" rx="3"/><path d="m46 15 5 10H41Z"/></>,
 school:<><path d="M32 17c-7-5-15-6-24-4v35c9-2 17-1 24 4 7-5 15-6 24-4V13c-9-2-17-1-24 4ZM32 17v35M15 23h10M15 31h10M39 23h10M39 31h10"/></>,
 siblings:<><circle cx="20" cy="17" r="6"/><path d="M9 51V37c0-6 5-10 11-10s11 4 11 10v14ZM16 51v7M24 51v7"/><circle cx="46" cy="22" r="5"/><path d="M37 51V39c0-5 4-8 9-8s9 3 9 8v12ZM42 51v7M50 51v7"/></>,
 'emotional-wellbeing':<><path d="M32 16c-6-9-18-6-18 3 0 8 11 16 18 22 7-6 18-14 18-22 0-9-12-12-18-3Z"/><path d="M9 48c5 1 9 6 15 6h16c6 0 10-5 15-6M9 54c5 1 9 6 15 6h16c6 0 10-5 15-6"/></>,
 'practical-financial-help':<><rect x="9" y="17" width="46" height="36" rx="5"/><path d="M10 25h44"/><text x="32" y="46" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="inherit" fontSize="23">£</text></>,
 'adult-transition':<><path d="M37 54V10h18v44M37 54h18M9 32h21m-7-7 7 7-7 7"/></>,
};
export default function LifePictogram({articleId}:{articleId:string}){
 const picture=pictures[articleId];if(!picture)return null;
 return <span className="life-pictogram guide-pictogram" data-life-tone={lifeTone(articleId)} aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{picture}</svg></span>;
}

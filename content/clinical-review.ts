import type {ClinicalReview} from './schema';

export const pendingReviewNotice='Independent clinical review pending';
const pending={status:'pending'} as const;

// Add one guide ID here only after an independent clinician has completed
// the review and agreed to the details being published.
const reviews:Readonly<Partial<Record<string,ClinicalReview>>>={};
export const clinicalReviewForGuide=(id:string):ClinicalReview=>reviews[id]??pending;

function isoDate(value?:string){
 if(!value||!/^\d{4}-\d{2}-\d{2}$/.test(value))return undefined;
 const date=new Date(value+'T00:00:00Z');
 return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value?value:undefined;
}
const monthYear=new Intl.DateTimeFormat('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});

export const reviewMonth=(date:string)=>monthYear.format(new Date(date+'T00:00:00Z'));

export function reviewDetails(review?:ClinicalReview){
 if(review?.status!=='reviewed')return null;
 return {
  reviewerName:review.reviewerName?.trim()||undefined,
  reviewerRole:review.reviewerRole?.trim()||undefined,
  reviewedDate:isoDate(review.reviewedDate),
  nextReviewDate:isoDate(review.nextReviewDate),
 };
}

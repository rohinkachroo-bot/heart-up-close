import type {Article,ClinicalReview} from '../../content/schema';
import {reviewDetails,reviewMonth} from '../../content/clinical-review';
import {routeHref} from '../../content/navigation';
import {siteOrigin} from '../../content/page-details';
import {guideFeedbackEmail} from '../../content/feedback';
import './guide-review.css';

export function GuideReviewBadge({review}:{review?:ClinicalReview}){
 const details=reviewDetails(review);
 if(!details)return null;
 const {reviewerName,reviewerRole,reviewedDate,nextReviewDate}=details;
 const reviewer=[reviewerName,reviewerRole].filter(Boolean).join(', ');
 return <p className="guide-review-badge"><strong>Clinically reviewed</strong>{reviewer&&' by '+reviewer}
  {reviewedDate&&<> · Reviewed <time dateTime={reviewedDate}>{reviewMonth(reviewedDate)}</time></>}
  {nextReviewDate&&<> · Next review <time dateTime={nextReviewDate}>{reviewMonth(nextReviewDate)}</time></>}
 </p>;
}

export function GuideFeedback({article}:{article:Article}){
 const subject=encodeURIComponent('Heart Up Close feedback: '+article.title);
 const body=encodeURIComponent('Guide: '+siteOrigin+routeHref('article',article.id)+'\n\nPlease do not include names or personal medical information.\n\n');
 return <p className="guide-feedback">Spot something unclear or out of date? <a href={`mailto:${guideFeedbackEmail}?subject=${subject}&body=${body}`}>Send feedback</a></p>;
}

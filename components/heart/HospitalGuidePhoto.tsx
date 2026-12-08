/* These images are bundled, pre-sized WebP assets. */
/* eslint-disable @next/next/no-img-element */
import {hospitalPhotos} from '../../content/hospital-photos';
export default function HospitalGuidePhoto({articleId}:{articleId:string}){
 const photo=hospitalPhotos[articleId];if(!photo)return null;
 return <figure className="hospital-guide-photo"><a href={`/hospital-photos/${photo.asset}.webp`} target="_blank" rel="noopener noreferrer" aria-label={`View larger photo: ${photo.alt}`}><img src={`/hospital-photos/${photo.asset}.webp`} alt={photo.alt} width="280" height="210" fetchPriority="high" decoding="async"/><span className="sr-only"> (opens in a new tab)</span></a><figcaption>{photo.caption}<span className="hospital-photo-example">Rooms and equipment vary between hospitals.</span><span className="hospital-photo-credit">Photo: <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.author}<span className="sr-only"> (opens in a new tab)</span></a> · <a href={photo.licenceUrl} target="_blank" rel="noopener noreferrer">{photo.licence}<span className="sr-only"> (opens in a new tab)</span></a></span></figcaption></figure>;
}

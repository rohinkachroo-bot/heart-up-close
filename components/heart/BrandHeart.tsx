/* These images are bundled, pre-sized WebP assets. */
/* eslint-disable @next/next/no-img-element */
import {brandHeartAsset} from '../../content/brand';
/** Uses the approved Canva artwork directly; no hand-drawn replacement geometry. */
export default function BrandHeart({large=false,lazy=false}:{large?:boolean;lazy?:boolean}){
 return <img src={brandHeartAsset} width={200} height={200} loading={lazy?'lazy':undefined} decoding="async" className={large?'heart-mark large':'heart-mark'} alt="" aria-hidden="true"/>;
}

export function BrandWordmark(){
 return <span className="brand-name"><span className="brand-wordmark-heart">Heart</span>{' '}<span className="brand-wordmark-detail">Up <span className="brand-wordmark-close">Close</span></span></span>;
}

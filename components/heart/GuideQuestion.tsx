import type {ReactNode} from 'react';

export default function GuideQuestion({question,saved,saving,ready,onAdd,onRemove,prompt}:{
 question:string;saved:boolean;saving:boolean;ready:boolean;onAdd:()=>void;onRemove?:()=>void;prompt?:ReactNode;
}){
 const canRemove=saved&&!!onRemove;
 return <><div className="guide-question-row"><span>{question}</span>
 <button type="button" className="button secondary" aria-pressed={saved} aria-disabled={saved&&!onRemove?true:undefined} aria-label={canRemove?`Remove question: ${question}`:saved?`Question saved: ${question}`:`Add question: ${question}`} onClick={()=>{if(!ready)return;if(saved)onRemove?.();else onAdd();}}>{saved?(saving?'Saved ✓':'Kept for this visit ✓'):'Add to questions ＋'}</button></div>{prompt}</>;
}

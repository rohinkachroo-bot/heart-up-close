import type {ReactNode} from 'react';

export default function GuideQuestion({question,saved,saving,ready,onAdd,prompt}:{
 question:string;saved:boolean;saving:boolean;ready:boolean;onAdd:()=>void;prompt?:ReactNode;
}){
 return <><div className="guide-question-row"><span>{question}</span>
 <button type="button" className="button secondary" aria-disabled={!ready||saved} aria-label={saved?`Question added: ${question}`:`Add question: ${question}`} onClick={()=>{if(ready&&!saved)onAdd();}}>{saved?(saving?'Added ✓':'Kept for this visit ✓'):'Add to questions ＋'}</button></div>{prompt}</>;
}

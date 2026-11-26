'use client';
import type {ReactNode} from 'react';
import {makeId} from '../../content/notebook-model';
import type {Article} from '../../content/schema';
import type {ReviewerComment} from '../../content/learning-state';
export function reviewerExport(comments:ReviewerComment[]):string {
 return JSON.stringify({title:'Heart Up Close — review comments',notice:'Personal comments only. This does not approve content or change its review status.',comments},null,2);
}
export default function ReviewerWorkspace({article,comments,onChange,saving,journalLink}:{article:Article;comments:ReviewerComment[];onChange:(comments:ReviewerComment[])=>void;saving?:boolean;journalLink?:ReactNode}) {
 const update=(sectionId:string,text:string)=>{const previous=comments.find(c=>c.articleId===article.id&&c.sectionId===sectionId);const section=article.sections.find(s=>s.id===sectionId)!;const rest=comments.filter(c=>!(c.articleId===article.id&&c.sectionId===sectionId));onChange(text.slice(0,3000)?[...rest,{id:previous?.id??makeId(),articleId:article.id,articleTitle:article.title,sectionId,sectionTitle:section.title,text:text.slice(0,3000)}]:rest);};
 const download=()=>{const url=URL.createObjectURL(new Blob([reviewerExport(comments)],{type:'application/json;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='heart-up-close-review-comments.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 const count=comments.length;
 return <section className="panel reviewer-workspace">
  <h2>Section comments</h2>
  <p className="reviewer-status muted">{saving===true?<>Comments are saved on this device.{journalLink&&<> {journalLink}</>}</>:saving===false?<>Comments stay in this tab only and will be lost on refresh unless you turn on device saving{journalLink?<> in {journalLink}</>:' in your Journal'}.</>:<>Comments stay in this open page unless device saving is turned on{journalLink?<> in {journalLink}</>:' in your Journal'}.</>}</p>
  {article.sections.map(section=><div className="reviewer-field" key={section.id}><label htmlFor={`review-${article.id}-${section.id}`}>{section.title}</label><div className="review-section-text">{section.paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}{section.bullets&&<ul>{section.bullets.map(bullet=><li key={bullet}>{bullet}</li>)}</ul>}</div><textarea maxLength={3000} id={`review-${article.id}-${section.id}`} rows={3} value={comments.find(c=>c.articleId===article.id&&c.sectionId===section.id)?.text||''} onChange={e=>update(section.id,e.target.value)}/></div>)}
  <div className="reviewer-export">
   <button type="button" className="button secondary" disabled={!count} aria-describedby="reviewer-export-note" onClick={download}>Download all review comments ({count})</button>
   <p id="reviewer-export-note" className="muted">{count?`Includes ${count} ${count===1?'comment':'comments'} across all guides. Keep personal information out of your comments.`:'Add a comment to any section above to download your review notes. Keep personal information out of your comments.'}</p>
  </div>
 </section>;
}

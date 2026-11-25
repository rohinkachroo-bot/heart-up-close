import {brandHeartAsset} from '../../content/brand.ts';
import {appointmentQuestions,formatAppointmentDate} from '../../content/notebook-model.ts';
import type { FamilyState } from '../../content/learning-state';
export type PdfBlock = { title?: string; text: string; newPage?: boolean };
export function consultationBlocks(state: FamilyState): PdfBlock[] {
 const appointment=(state.appointments??[]).find(a=>a.id===state.activeAppointmentId);
 if(appointment){const questions=appointmentQuestions(state);const ordered=[...questions.filter(q=>q.priority),...questions.filter(q=>!q.priority)];return [{title:appointment.label,text:[formatAppointmentDate(appointment.date),appointment.time?`Time: ${appointment.time} (UK time)`:'',appointment.location?`Location: ${appointment.location}`:''].filter(Boolean).join('\n')},...ordered.flatMap((q,i)=>[{title:`Question ${i+1}${q.priority?' · Important':''}`,text:q.text},{text:`Answer: ${q.note||'No answer recorded.'}`}]),{title:'Other notes',text:[appointment.summary,appointment.nextSteps?`Next steps:\n${appointment.nextSteps}`:'',appointment.clarify?`Still to clarify:\n${appointment.clarify}`:''].filter(Boolean).join('\n\n')||'No other notes recorded.'}];}
 const selected=state.questions;
 state={...state,questions:[...selected.filter(q=>q.priority),...selected.filter(q=>!q.priority)]};
 const questions = (start:number,end?:number) => (start===0&&end===3?Array.from({length:3},(_,i)=>state.questions[i]??{text:'________________________________________________',note:''}):state.questions.slice(start,end)).flatMap((q,i)=>[
  {title:`Question ${start+i+1}`,text:q.text||'(Question left blank)'},
  ...(q.context?[{text:`From: ${q.context.articleTitle} — ${q.context.sectionTitle}`}]:[]),
  {text:`Notes / answers: ${q.note||'________________________________________________\n________________________________________________'}`}
 ]);
 return [{title:'Our three priority questions',text:state.questions.some(q=>q.priority)?'Questions you marked most important appear first.':'Your first three questions appear here.'},...questions(0,3),
 {title:'What we understand',text:state.understand||'________________________________________________\n________________________________________________'},
 {title:'What we want to ask',text:state.ask||'________________________________________________\n________________________________________________'},
 ...(state.questions.length>3?[{title:'More questions and notes',text:'Continue the conversation when there is time.',newPage:true},...questions(3)]:[])];
}
/** Lossless pagination: every source character is kept, even in a long unbroken word. */
export function wrapPdfText(text:string,measure:(s:string)=>number,width:number):string[] {
 const lines:string[]=[];
 for(const paragraph of text.split('\n')){
  let line='';
  for(const char of Array.from(paragraph)){
   if(line&&measure(line+char)>width){const cut=line.lastIndexOf(' ');if(cut>0){lines.push(line.slice(0,cut+1));line=line.slice(cut+1);}else{lines.push(line);line='';}}
   line+=char;
  }
  lines.push(line);
 }
 return lines;
}
function ascii(s:string){return new TextEncoder().encode(s);}
/** Creates a standard multipage PDF with high-resolution rendered pages, entirely on device. */
export function pdfFromJpegs(pages:Uint8Array[], notesText:string=''):Uint8Array {
 const chunks:Uint8Array[]=[ascii('%PDF-1.4\n')], offsets=[0];let size=chunks[0].length;
 const append=(v:Uint8Array)=>{chunks.push(v);size+=v.length;};
 const object=(id:number,body:Uint8Array)=>{offsets[id]=size;append(ascii(`${id} 0 obj\n`));append(body);append(ascii('\nendobj\n'));};
 const attachmentId=3+pages.length*3;
 object(1,ascii(`<< /Type /Catalog /Pages 2 0 R /Names << /EmbeddedFiles << /Names [(consultation-notes.txt) ${attachmentId} 0 R] >> >> >>`));
 object(2,ascii(`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=>`${3+i*3} 0 R`).join(' ')}] >>`));
 pages.forEach((jpeg,i)=>{const id=3+i*3;
  object(id,ascii(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im${i} ${id+1} 0 R >> >> /Contents ${id+2} 0 R >>`));
  const head=ascii(`<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`),tail=ascii('\nendstream');const body=new Uint8Array(head.length+jpeg.length+tail.length);body.set(head);body.set(jpeg,head.length);body.set(tail,head.length+jpeg.length);object(id+1,body);
  const stream=`q 595.28 0 0 841.89 0 0 cm /Im${i} Do Q`;object(id+2,ascii(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`));
 });
 object(attachmentId,ascii(`<< /Type /Filespec /F (consultation-notes.txt) /EF << /F ${attachmentId+1} 0 R >> >>`));
 const noteBytes=ascii(notesText), attachmentHead=ascii(`<< /Type /EmbeddedFile /Subtype /text#2Fplain /Length ${noteBytes.length} >>\nstream\n`),attachmentTail=ascii('\nendstream');const attachment=new Uint8Array(attachmentHead.length+noteBytes.length+attachmentTail.length);attachment.set(attachmentHead);attachment.set(noteBytes,attachmentHead.length);attachment.set(attachmentTail,attachmentHead.length+noteBytes.length);object(attachmentId+1,attachment);
 const xref=size,count=5+pages.length*3;append(ascii(`xref\n0 ${count}\n0000000000 65535 f \n${offsets.slice(1).map(n=>`${String(n).padStart(10,'0')} 00000 n \n`).join('')}trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`));
 const output=new Uint8Array(size);let p=0;for(const chunk of chunks){output.set(chunk,p);p+=chunk.length;}return output;
}
export function buildConsultationPdf(state:FamilyState,brandImage?:CanvasImageSource|null):Uint8Array {
 const canvas=document.createElement('canvas');canvas.width=1240;canvas.height=1754;
 const ctx=canvas.getContext('2d');if(!ctx)throw new Error('PDF drawing is unavailable');
 const pages:Uint8Array[]=[];let y=0,page=0;
 const draw=(text:string,font:string,color:string,x:number,at:number)=>{ctx.font=font;ctx.fillStyle=color;ctx.fillText(text,x,at);};
 const finish=()=>{draw(`Heart Up Close  •  Private family notes  •  Page ${page}`,'20px sans-serif','#426272',90,1675);const raw=atob(canvas.toDataURL('image/jpeg',.96).split(',')[1]);pages.push(Uint8Array.from(raw,c=>c.charCodeAt(0)));};
 const begin=()=>{page++;ctx.fillStyle='#fff';ctx.fillRect(0,0,1240,1754);ctx.fillStyle='#eaf3f6';ctx.fillRect(0,0,1240,240);if(brandImage){ctx.save();ctx.drawImage(brandImage,85,32,64,64);ctx.restore();}draw('HEART UP CLOSE','bold 22px sans-serif','#183D4B',163,80);draw('Our consultation notes','46px Georgia','#16394a',90,145);draw('Personal questions and notes. This is not a care plan.','23px sans-serif','#426272',90,195);y=310;};
 begin();
 for(const block of consultationBlocks(state)){
  if(block.newPage){finish();begin();}
  if(block.title){ctx.font='bold 29px sans-serif';const titles=wrapPdfText(block.title,t=>ctx.measureText(t).width,1060);if(y+titles.length*38>1518){finish();begin();}y+=20;for(const title of titles){draw(title,'bold 29px sans-serif','#235d88',90,y);y+=38;}y+=10;}
  ctx.font='25px sans-serif';const lines=wrapPdfText(block.text,t=>ctx.measureText(t).width,1060);
  for(const line of lines){if(y>1570){finish();begin();}draw(line,'25px sans-serif','#16394a',90,y);y+=37;}
  y+=27;
 }
 finish();return pdfFromJpegs(pages,consultationBlocks(state).map(b=>[b.title,b.text].filter(Boolean).join('\n')).join('\n\n'));
}
export async function downloadConsultationPdf(state:FamilyState):Promise<void> {
 const brandImage=await new Promise<HTMLImageElement|null>((resolve)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>resolve(null);image.src=brandHeartAsset;});
 const bytes=buildConsultationPdf(state,brandImage),url=URL.createObjectURL(new Blob([bytes as BlobPart],{type:'application/pdf'}));const a=document.createElement('a');a.href=url;a.download='heart-up-close-consultation.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

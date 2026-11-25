import type {Appointment} from './learning-state';
/** Date-only events avoid guessing an appointment time or the parent's timezone. */
function dates(appointment:Pick<Appointment,'date'|'time'>){
 const parsed=new Date(`${appointment.date}T00:00:00Z`);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(appointment.date)||Number.isNaN(parsed.getTime())||parsed.toISOString().slice(0,10)!==appointment.date)throw Error('Set a valid appointment date first.');
 if(appointment.time){
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(appointment.time))throw Error('Set a valid appointment time.');
  const wall=Date.parse(`${appointment.date}T${appointment.time}:00Z`),formatter=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
  let instant=wall;
  for(let i=0;i<3;i++){const parts=Object.fromEntries(formatter.formatToParts(new Date(instant)).map(p=>[p.type,p.value]));const displayed=Date.parse(`${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}Z`);instant+=wall-displayed;}
  const result=formatter.formatToParts(new Date(instant));const p=Object.fromEntries(result.map(v=>[v.type,v.value]));if(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`!==`${appointment.date}T${appointment.time}`)throw Error('That UK time is unavailable when the clocks change. Choose another time.');
  const compact=(value:number)=>new Date(value).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
  return {start:compact(instant),end:compact(instant+3600000),timed:true};
 }
 const start=appointment.date.replaceAll('-','');parsed.setUTCDate(parsed.getUTCDate()+1);
 return {start,end:parsed.toISOString().slice(0,10).replaceAll('-',''),timed:false};
}
export function googleCalendarUrl(appointment:Pick<Appointment,'label'|'date'|'time'|'location'>){
 const {start,end}=dates(appointment),params=new URLSearchParams({action:'TEMPLATE',text:appointment.label,dates:`${start}/${end}`});
 if(appointment.location)params.set('location',appointment.location);if(appointment.time)params.set('ctz','Europe/London');return `https://calendar.google.com/calendar/render?${params}`;
}
const escapeText=(text:string)=>text.replaceAll('\\','\\\\').replace(/\r\n|\r|\n/g,'\\n').replaceAll(';','\\;').replaceAll(',','\\,');
/** iCalendar folds lines at 75 UTF-8 octets, without splitting a character. */
function fold(line:string){const encoder=new TextEncoder();let part='',size=0;const lines:string[]=[];for(const char of line){const bytes=encoder.encode(char).length;if(size+bytes>75){lines.push(part);part=' ';size=1;}part+=char;size+=bytes;}lines.push(part);return lines.join('\r\n');}
export function appleCalendarFile(appointment:Pick<Appointment,'id'|'label'|'date'|'time'|'location'>,now=new Date()){
 const {start,end,timed}=dates(appointment),stamp=now.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
 const uid=appointment.id.replace(/[^A-Za-z0-9_-]/g,'')||start;
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Heart Up Close//Appointment Journal//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:${uid}@heart-by-heart.local`,`DTSTAMP:${stamp}`,`${timed?'DTSTART':'DTSTART;VALUE=DATE'}:${start}`,`${timed?'DTEND':'DTEND;VALUE=DATE'}:${end}`,`SUMMARY:${escapeText(appointment.label)}`,...(appointment.location?[`LOCATION:${escapeText(appointment.location)}`]:[]),`TRANSP:${timed?'OPAQUE':'TRANSPARENT'}`,'END:VEVENT','END:VCALENDAR'].map(fold).join('\r\n')+'\r\n';
}

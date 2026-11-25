'use client';
import {useEffect,useRef,useState} from 'react';
function labels(value:unknown):string[]{
 if(!value||typeof value!=='object'||!Array.isArray((value as {features?:unknown}).features))return [];
 return [...new Set((value as {features:{properties?:Record<string,unknown>}[]}).features.slice(0,5).map(feature=>{const p=feature?.properties??{};return [...new Set([p.name,[p.housenumber,p.street].filter(v=>typeof v==='string').join(' '),p.city??p.town??p.village,p.postcode,p.country].filter((v):v is string=>typeof v==='string'&&!!v))].join(', ');} ).filter(Boolean))];
}
export default function LocationField({id,value,onChange}:{id:string;value:string;onChange:(value:string)=>void}){
 const [options,setOptions]=useState<string[]>([]),[status,setStatus]=useState(''),[busy,setBusy]=useState(false);
 const request=useRef<AbortController|null>(null),input=useRef<HTMLInputElement>(null);
 useEffect(()=>()=>request.current?.abort(),[]);
 const cancel=()=>{request.current?.abort();setOptions([]);setStatus('');setBusy(false);};
 const find=async()=>{
  const query=value.trim();
  if(query.length<3){setStatus('Type at least three characters to find a place.');input.current?.focus();return;}
  request.current?.abort();const controller=new AbortController();request.current=controller;
  setBusy(true);setOptions([]);setStatus('Finding places…');
  try{
   const params=new URLSearchParams({q:query,limit:'5',lang:'en',lat:'51.5',lon:'-0.12'});
   const response=await fetch(`https://photon.komoot.io/api/?${params}`,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
   if(!response.ok)throw Error();
   const found=labels(await response.json());
   if(controller.signal.aborted)return;
   setOptions(found);setStatus(found.length?`${found.length} suggestions. Choose one or keep your own entry.`:'No suggestions. You can keep the address you typed.');
  }catch{if(!controller.signal.aborted)setStatus('Suggestions unavailable. You can enter the location yourself.');}
  finally{if(!controller.signal.aborted)setBusy(false);}
 };
 return <div className="location-field">
  <label htmlFor={id}>Hospital, clinic or address (optional)</label>
  <input ref={input} id={id} name="visitLocation" type="text" autoComplete="off" maxLength={500} value={value} placeholder="Hospital, clinic or address" onChange={e=>{cancel();onChange(e.target.value);}}/>
  <button className="button secondary location-find" type="button" aria-disabled={busy} aria-describedby={`${id}-help`} onClick={()=>{if(!busy)void find();}}>Find a place</button>
  <p id={`${id}-help`} className="location-help">You can enter a location yourself. Find a place sends the text above to Photon, which uses OpenStreetMap data.</p>
  <p className="location-status" role="status">{status}</p>
  {options.length>0&&<ul className="location-results" aria-label="Place suggestions">{options.map(place=><li key={place}><button type="button" className="button secondary" onClick={()=>{cancel();onChange(place.slice(0,500));input.current?.focus();}}>{place}</button></li>)}</ul>}
 </div>;
}

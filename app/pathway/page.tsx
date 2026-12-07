import {permanentRedirect} from 'next/navigation';

type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};

export default async function PathwayRedirect({searchParams}:Props){
 const search=await searchParams;
 const query=new URLSearchParams();
 for(const key of Object.keys(search)){
  const value=search[key];
  if(typeof value==='string'&&key!=='view')query.set(key,value);
 }
 permanentRedirect('/start'+(query.size?'?'+query:'')+'#reading-list');
}

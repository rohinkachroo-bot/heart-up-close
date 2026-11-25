import {allFlowDefinitions,teachingMap,usualTeachingSteps,type FlowMap} from './flow-maps';
export type ChildHeartStep={title:string;text:string;routes:string[];more:string};
export type ChildHeartStory={title:string;steps:ChildHeartStep[];scope:string;question:string;idea:string};
const childBasics=[
 'Blood returns from the body with less oxygen. The top right room collects it, then it passes into the right pump.',
 'The right pump sends blood through the lung artery to the lungs, where it picks up oxygen.',
 'Oxygen-rich blood returns from the lungs to the top left room, then passes into the left pump.',
 'The left pump sends blood through the body artery to the body. Both sides work together as the journey continues.',
];
export const meetHeartSteps:ChildHeartStep[]=usualTeachingSteps.map((s,i)=>({...s,text:childBasics[i],more:''}));
export const childHeartStories:Record<string,ChildHeartStory>=Object.fromEntries(allFlowDefinitions.map(d=>[d.id,{title:d.map.title,steps:d.childSteps.map(s=>({...s,more:s.more??''})),scope:d.map.scope,question:d.exploration.teachBack,idea:d.exploration.takeaway}]));
export function childStoryMap(id:string,usual=false):FlowMap{return teachingMap(usual?'usual':id,false,true);}

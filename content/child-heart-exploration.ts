import {allFlowDefinitions,teachingMap,type FlowMap,type FlowEdge} from './flow-maps';
export type {RouteChoice,HeartExploration} from './flow-schema';
export const heartExplorations=Object.fromEntries(allFlowDefinitions.map(d=>[d.id,d.exploration]));
export function comparisonMap(id:string,usual=false):FlowMap{return teachingMap(id,usual,true);}
export type RouteStop={routes:string[];description:string};
export function routeStops(id:string,selection:number):RouteStop[]{
 const map=teachingMap(id),option=heartExplorations[id]?.choices[selection];
 if(!option)throw new Error('Invalid route selection for '+id);
 const byId=new Map(map.edges.map(e=>[e.id,e]));
 const describe=(ids:string[])=>ids.map(key=>{const e=byId.get(key);if(!e)throw new Error('Missing '+id+' route '+key);const name=(id:string)=>{const node=map.nodes.find(n=>n.id===id)!;return node.hidden?'where the routes join':node.childLabel??node.label;};return name(e.from)+' to '+name(e.to);}).join('; ');
 if(option.stops)return option.stops.map(routes=>({routes,description:describe(routes)}));
 if(option.together)return [{routes:option.routes,description:describe(option.routes)}];
 const remaining=option.routes.map(key=>{const e=byId.get(key);if(!e)throw new Error('Missing '+id+' route '+key);return e;});
 const result:RouteStop[]=[];
 let frontier=new Set(remaining.filter(e=>!remaining.some(other=>other.to===e.from)).map(e=>e.from));
 if(!frontier.size&&remaining[0])frontier.add(remaining[0].from);
 while(remaining.length){let part:FlowEdge[]=remaining.filter(e=>frontier.has(e.from));if(!part.length)part=[remaining[0]];const routes=part.map(e=>e.id);result.push({routes,description:describe(routes)});for(const e of part)remaining.splice(remaining.indexOf(e),1);frontier=new Set(part.map(e=>e.to));}
 return result;
}
export function explorationMap(id:string,selection:number|null,part:number|null=null):FlowMap{
 const map=teachingMap(id,false,true);const choices=heartExplorations[id].choices;
 const stops=selection===null?[]:routeStops(id,selection);
 if(part!==null&&(!Number.isInteger(part)||part<0||part>=stops.length))throw new RangeError('Invalid trace part');
 return {...map,frames:[selection===null?[]:part===null?choices[selection].routes:stops[part].routes],focusNodes:[[]],focusFeatures:[[]]};
}

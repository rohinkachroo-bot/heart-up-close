import type {FamilyState} from './learning-state';
import type {Article,Stage} from './schema';
import type {LearningChoice} from './rules';

export const stageNames:Record<Stage,string>={pregnancy:'During pregnancy','new-diagnosis':'A new diagnosis',hospital:'In hospital',home:'At home','growing-up':'Growing up'};
export const conditionShortNames:Record<string,string>={
 vsd:'VSD',
 asd:'ASD',
 pda:'PDA',
 avsd:'AVSD',
 'tetralogy-of-fallot':'ToF',
 transposition:'TGA',
 hlhs:'HLHS',
 tapvc:'TAPVC',
 coarctation:'Coarctation',
 'pulmonary-stenosis':'Pulmonary stenosis',
 'aortic-stenosis':'Aortic stenosis',
 'single-ventricle':'Single ventricle',
 'truncus-arteriosus':'Truncus',
 'ebsteins-anomaly':'Ebstein’s',
};
export function conditionShortName(id:string,fallback:string):string{
 return Object.hasOwn(conditionShortNames,id)?conditionShortNames[id]:fallback;
}
export type ChildContext={conditionSlug:Article['id']|'unknown'|null;stage:Stage|null;updatedAt?:string};
export function validContext(value:unknown,articles:Article[]):value is ChildContext{
 if(!value||typeof value!=='object')return false;
 const c=value as Partial<ChildContext>;
 return (c.conditionSlug===null||c.conditionSlug==='unknown'||articles.some(a=>a.category==='condition'&&a.id===c.conditionSlug))
  &&(c.stage===null||typeof c.stage==='string'&&Object.hasOwn(stageNames,c.stage))
  &&(c.updatedAt===undefined||typeof c.updatedAt==='string'&&Number.isFinite(Date.parse(c.updatedAt)));
}
export function setChildContext(state:FamilyState,conditionSlug:ChildContext['conditionSlug'],stage:ChildContext['stage'],now=Date.now()):FamilyState{
 // Keep local edits ordered even when they happen within the same millisecond.
 const previous=Date.parse(state.childContext?.updatedAt??'');
 return {...state,childContext:{conditionSlug,stage,updatedAt:new Date(Math.max(now,Number.isFinite(previous)?previous+1:now)).toISOString()}};
}
// A dated empty context prevents a delayed edit from resurrecting a cleared choice.
export function clearChildContext(state:FamilyState){return setChildContext(state,null,null);}
export function withoutChildContext(state:FamilyState){const {childContext:_,...rest}=state;return rest;}
export function saveGuideSlugs(state:FamilyState,slugs:string[]):FamilyState{
 return {...state,bookmarks:[...new Set([...state.bookmarks,...slugs])]};
}
export function readingChoice(query:string,context:ChildContext|undefined,fallback:LearningChoice,articles:Article[]):LearningChoice{
 const params=new URLSearchParams(query),slug=params.get('condition'),stage=params.get('stage'),audience=params.get('audience');
 return {diagnosis:slug==='unknown'||articles.some(a=>a.category==='condition'&&a.id===slug)?slug!:context?.conditionSlug??fallback.diagnosis,
 stage:stage&&Object.hasOwn(stageNames,stage)?stage as Stage:context?.stage??fallback.stage,
 audience:audience==='children'||audience==='parents'?audience:fallback.audience};
}
export function readingQuery(choice:LearningChoice){return new URLSearchParams({condition:choice.diagnosis,stage:choice.stage,audience:choice.audience}).toString();}

// The write callback is unreachable until device saving has been explicitly enabled.
export function applyFamilyEdit(next:FamilyState,deviceSaving:boolean,keepInVisit:(state:FamilyState)=>void,writeDevice:(state:FamilyState)=>void){
 if(deviceSaving)writeDevice(next);else keepInVisit(next);
}

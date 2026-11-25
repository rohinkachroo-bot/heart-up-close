import {shuntDefinitions} from './flow-definitions-shunts';
import {obstructionDefinitions} from './flow-definitions-obstruction';
import {branchingDefinitions} from './flow-definitions-branching';
import {complexDefinitions} from './flow-definitions-complex';
import {usualMap,type FlowDefinition,type FlowMap,type TeachingStep,withSteps,step} from './flow-schema';
export * from './flow-schema';
export const allFlowDefinitions:FlowDefinition[]=[...shuntDefinitions,...obstructionDefinitions,...branchingDefinitions,...complexDefinitions];
export const conditionFlows:Record<string,FlowDefinition>=Object.fromEntries(allFlowDefinitions.map(d=>[d.id,d]));
export const flowMaps:Record<string,FlowMap>={usual:usualMap,...Object.fromEntries(allFlowDefinitions.map(d=>[d.id,d.map]))};
/** Invalid frames are integration errors, never a silent last frame. */
export function flowFrame(map:FlowMap,index:number):string[]{if(!Number.isInteger(index)||index<0||index>=map.frames.length)throw new RangeError('Invalid flow frame '+index+' for '+map.title);return map.frames[index];}
export const usualTeachingSteps:TeachingStep[]=[step('Back to the right side','Blood returns from the body with less oxygen. The right atrium (RA) collects it, then it passes into the right ventricle.',['body-ra','ra-rv']),step('On to the lungs','The right ventricle pumps blood through the pulmonary artery to the lungs, where it picks up oxygen.',['rv-lungs']),step('Back to the left side','Oxygen-rich blood returns through the pulmonary veins to the left atrium (LA), then passes into the left ventricle.',['lungs-la','la-lv']),step('Out to the body','The left ventricle pumps through the aorta to the body. Both sides work together as the journey continues.',['lv-body'])];
export function teachingMap(id:string,usual=false,child=false):FlowMap{
 if(id==='usual')return withSteps(usualMap,usualTeachingSteps);
 const definition=conditionFlows[id];if(!definition)throw new Error('Unknown condition '+id);
 const base=usual?definition.usual:definition.map;
 if(!child)return base;
 const childTitle:Record<string,string>={transposition:'Two loops need a connection',tapvc:'When the lung veins take a different route',hlhs:'A one-pump heart','single-ventricle':'One pump does two jobs'};
 const childMap={...base,title:usual?base.title:(childTitle[id]??definition.title.replace(/\s*\([^)]*\)$/, '')),scope:usual?'The usual journey after birth. This is a comparison, not a picture after treatment.':'One example before treatment. Your heart team can show you how blood moves through your own heart.',notes:undefined};
 if(!usual)return withSteps(childMap,definition.childSteps);
 const indices=definition.steps.length===4?[0,1,definition.steps.length-1]:[0,1,2];
 return {...childMap,frames:indices.map(i=>base.frames[i]),focusNodes:indices.map(i=>base.focusNodes?.[i]??[]),focusFeatures:indices.map(i=>base.focusFeatures?.[i]??[])};
}

const childUsualCopy:Record<string,string[]> = {
 vsd:['A wall separates the two pumps.','The left pump sends blood towards the body.','The right pump sends blood towards the lungs.'],
 asd:['A wall separates the two top rooms.','Blood from the lungs goes from Top left to the left pump.','Blood from the body goes through Top right and the right pump to the lungs.'],
 pda:['The open duct usually closes after birth.','The body artery carries blood towards the body.','Blood from the lungs goes through Top left and the left pump to the body artery.'],
 'pulmonary-stenosis':['Blood leaves the right pump.','The valve opens wide to let blood through.','The lung artery carries blood to the lungs.'],
 'aortic-stenosis':['Blood leaves the left pump.','The valve opens wide to let blood through.','The body artery carries blood to the body.'],
 coarctation:['The left pump sends blood into the body artery.','One branch goes to the head and arms.','The open body artery carries blood to the lower body and legs.'],
 'truncus-arteriosus':['Two separate pipes carry blood out of the heart.','One leaves the right pump and one leaves the left pump.','The lung artery goes to the lungs and the body artery goes to the body.'],
 'single-ventricle':['Blood comes back to the two top rooms.','Each top room sends blood down into its own pump.','The two pumps have separate jobs: one sends blood to the lungs, and one to the body.'],
 'ebsteins-anomaly':['The valve sits between Top right and the right pump.','The right pump sends blood to the lung artery and lungs.','A valve that closes well keeps blood moving forward.'],
};
export function usualCaption(definition:FlowDefinition|undefined,index:number,child=false){
 if(!definition)return undefined;
 if(child)return (definition.childUsualSteps??childUsualCopy[definition.id]??definition.exploration.usual)[index];
 return definition.usualSteps?.[index]??definition.exploration.usual[index];
}
const usualTitles:Record<string,string[]>={
 transposition:['From the body to the lungs','From the lungs to the left heart','A wall keeps the sides separate','One connected journey'],
 'ebsteins-anomaly':['The valve at its usual level','The right pump sends blood to the lungs','Blood moves forward when the valve closes'],
};
export function usualStepTitle(id:string,index:number){return usualTitles[id]?.[index]??['Start with the usual route','Follow the usual connections','See where blood goes next','Complete the usual journey'][index];}

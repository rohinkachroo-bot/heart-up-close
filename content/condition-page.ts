import type {Article,Section} from './schema';
/** The flow story owns the basic anatomy/flow explanation. These are additional
 * terms or distinctions retained from the source guide, not a second story. */
export const conditionDetails:Record<string,string[]>={
 vsd:["Doctors may describe a VSD by its position—such as muscular (in the thick lower muscle) or perimembranous (near the thinner upper septum and heart valves)."],
 asd:["Your team may name the type by where the opening sits—for example secundum, primum or sinus venosus—which guides how it is closed."],
 pda:['A PDA is a blood vessel. It is not an opening between the heart chambers, although people sometimes call it a “hole”.'],
 avsd:['Partial AVSD usually has an opening between the atria and two separate valve openings; the left-side valve may leak. This complete-AVSD map does not show that form.','Unbalanced AVSD means one ventricle is less developed, which can change the treatment plan.'],
 'pulmonary-stenosis':['Valvar means the narrowing is at the pulmonary valve; subvalvar means below it and supravalvar means above it. Balloon valvuloplasty is a catheter procedure that can widen some narrowed valves.'],
 'aortic-stenosis':["Narrowing can be at the valve itself (such as a two-leaflet bicuspid valve), just below it (subaortic) or just above it (supravalvular).","If a valve needs replacing, the team may discuss a Ross procedure (using your child’s own pulmonary valve in the aortic position), a tissue valve or a mechanical valve. The options depend on your child."],
 coarctation:["Coarctation may occur alongside a bicuspid aortic valve or a VSD. It differs from an interrupted aortic arch, where the arch is disconnected completely."],
 'tetralogy-of-fallot':[],
 transposition:["Clinic letters often write d-TGA for this form, to distinguish it from congenitally corrected TGA (ccTGA), where the lower chambers are also reversed."],
 hlhs:['Atresia means a valve did not form an open passage; stenosis means it is narrow. These words may describe the mitral valve, the aortic valve or both.','The first stage may be a Norwood operation or, for some babies, a hybrid Stage 1 procedure. Later stages may be called the Glenn and Fontan operations. Ask what each stage would do for your child.'],
 'single-ventricle':["“Single ventricle” describes the pumping arrangement rather than one named diagnosis—ask your team for the full condition name written on clinic letters. Examples include hypoplastic left heart syndrome (HLHS), tricuspid atresia, double-inlet left ventricle (DILV) and unbalanced AVSD. Some babies have an interstage home monitoring plan for feeding, growth and oxygen levels between the first two operations."],
 tapvc:["You may also see the names TAPVR (“return”) or drainage; this map shows the supracardiac type, while intracardiac and infracardiac types connect inside or below the heart. In the mixed type, the lung veins drain by more than one route. Partial connection (PAPVC) is a different condition."],
 'truncus-arteriosus':[],
 'ebsteins-anomaly':[],
};
export type ConditionPageGroup=Section&{anchorIds:string[]};
export function conditionPageGroups(article:Article):ConditionPageGroup[]{
 const get=(id:string)=>article.sections.find(s=>s.id===id);
 const combine=(ids:string[],title:string):ConditionPageGroup=>({id:ids[0],title,anchorIds:ids.slice(1),paragraphs:ids.flatMap(id=>get(id)?.paragraphs??[]),sourceIds:[...new Set(ids.flatMap(id=>get(id)?.sourceIds??[]))]});
 const everyday=get('everyday');
 return [combine(['discovery','tests'],'Diagnosis and tests'),combine(['management','variation'],'Care and follow-up'),{id:'everyday',title:'Daily life',anchorIds:[],paragraphs:everyday?.paragraphs??[],sourceIds:everyday?.sourceIds??[]}];
}

import type {Article,Section} from './schema';
/** The flow story owns the basic anatomy/flow explanation. These are additional
 * terms or distinctions retained from the verified UK guides, not a second story. */
export const conditionDetails:Record<string,string[]>={
 vsd:["Doctors describe a VSD by size and position—such as muscular (thick lower wall, most likely to close naturally), perimembranous (thinner upper wall near the valves), or rarer inlet and outlet holes."],
 asd:["Your team names the type by where the opening sits—secundum (central, the only type that can close naturally or be closed by keyhole device), primum, or sinus venosus. An ASD is different from a normal newborn flap called a patent foramen ovale (PFO)."],
 pda:['A PDA (also called Persistent Ductus Arteriosus in UK clinics) is a normal newborn blood vessel outside the heart rather than a hole between chambers. Management differs between premature babies on a neonatal unit and full-term or older children.'],
 avsd:['Complete AVSD has upper and lower holes with one shared middle valve; partial AVSD has an upper hole and two separate valve openings (with a split left valve). This complete-AVSD map does not show partial AVSD.','Unbalanced AVSD means one lower pumping chamber is smaller, which can lead to a single-ventricle treatment plan. Around half of babies who have Down’s syndrome have a heart condition, often AVSD.'],
 'pulmonary-stenosis':['Narrowing is most often at the valve itself (valvar), though it can sit below it (subvalvar) or above it in the lung arteries (supravalvar). Keyhole balloon valvuloplasty is the usual UK first-line treatment for moderate or severe valve narrowing.'],
 'aortic-stenosis':["Narrowing can be at the valve itself (often a two-flap bicuspid aortic valve), just below it (subvalvar), or above it (supravalvar).","Early procedures aim to protect your child’s own valve first. If replacement is needed later, UK teams may discuss the Ross procedure (moving your child’s own pulmonary valve into the aortic position with a donor lung tube that needs planned future care), a mechanical valve, or a tissue valve."],
 coarctation:["Coarctation often occurs alongside a two-flap (bicuspid) aortic valve, a VSD, or a narrowed aortic arch. It differs from an interrupted aortic arch, where the arch is disconnected completely. UK guidance advises considering a Turner syndrome chromosome check in girls."],
 'tetralogy-of-fallot':["Some babies have \"pink\" Fallot with mild narrowing, while tighter narrowing causes \"blue\" Fallot and a risk of sudden hypercyanotic (\"blue\" or \"Tet\") spells before repair. Around 1 in 6 to 1 in 7 babies have 22q11.2 deletion (DiGeorge) syndrome."],
 transposition:["Clinic letters often write d-TGA for this form, to distinguish it from congenitally corrected TGA (ccTGA), where the lower chambers are also reversed and care is very different."],
 hlhs:['Atresia means a valve did not form an open passage; stenosis means it is narrow. These words may describe the mitral valve, the aortic valve, or both.','UK fetal heart teams discuss three choices neutrally: planned three-stage surgery (Norwood or Hybrid, Glenn, then Fontan/TCPC), comfort care without major surgery, or ending the pregnancy.'],
 'single-ventricle':["“Single ventricle” (functionally univentricular heart) covers several conditions—such as tricuspid atresia, double inlet left ventricle (DILV), pulmonary atresia with intact ventricular septum, unbalanced AVSD, and complex heterotaxy—while HLHS has its own guide. Between Stage 1 and Stage 2, UK centres provide an Interstage Home Monitoring Programme."],
 tapvc:["UK clinics widely call this TAPVD (total anomalous pulmonary venous drainage) as well as TAPVC or TAPVR. Obstructed TAPVC is a newborn surgical emergency; unobstructed forms need planned early surgery. Partial connection (PAPVC) is a different condition."],
 'truncus-arteriosus':["Also called Common Arterial Trunk in UK clinics. Around 1 in 3 babies have 22q11.2 deletion (DiGeorge) syndrome. The lung tube (conduit) fitted during newborn repair does not grow, so children need planned future keyhole or surgical procedures."],
 'ebsteins-anomaly':["Effects range from mild childhood forms that only need regular check-ups to rare critical newborn cases. Extra electrical wiring (WPW) can trigger fast heartbeats (SVT), and Cone reconstruction is the main modern UK surgical repair when surgery is needed."],
};
export type ConditionPageGroup=Section&{anchorIds:string[]};
export function conditionPageGroups(article:Article):ConditionPageGroup[]{
 const get=(id:string)=>article.sections.find(s=>s.id===id);
 const group=(id:string,fallbackTitle:string,anchorIds:string[]=[]):ConditionPageGroup=>{
  const sec=get(id);
  return {id,title:sec?.title??fallbackTitle,anchorIds,paragraphs:sec?.paragraphs??[],bullets:sec?.bullets,blocks:sec?.blocks,sourceIds:sec?.sourceIds??[]};
 };
 return [
  group('discovery','How it is diagnosed in the UK',['tests']),
  group('symptoms','Symptoms and UK red flags'),
  group('management','UK treatment and management',['variation']),
  group('everyday','Long-term outlook and everyday life'),
 ];
}

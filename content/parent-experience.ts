import type {Article} from './schema';

// Summaries and checklists condense the existing referenced guide content.
export const essentials: Record<string, [string,string,string]> = {
 vsd:['An opening in the wall between the two lower pumping chambers.','Some blood can cross the opening and return to the lungs. A small opening may have little effect; a larger one can make the heart work harder.','Some VSDs close as a child grows. Others need monitoring, medicines, feeding support or a procedure to close the opening.'],
 asd:['An opening in the wall between the two upper chambers.','Extra blood can pass to the right side of the heart and towards the lungs.','Some openings need monitoring; others may need closure. The size, position and effect on the heart help guide the plan.'],
 pda:['A blood vessel used before birth stays open afterwards.','It can let extra blood flow towards the lungs. Its effect depends on the opening and whether the baby was born early.','The team may monitor it or recommend treatment to close it, depending on its effect on your child.'],
 avsd:['A difference in the centre of the heart involving the separating walls and the valves.','Blood can cross between the sides of the heart, and the valves may leak. The exact arrangement varies.','Care depends on the openings and valves. Surgery may be needed, with follow-up to check how the heart and valves work.'],
 'pulmonary-stenosis':['A narrowing at or near a valve on the route from the heart to the lungs.','The right pumping chamber works harder to push blood towards the lungs.','Mild narrowing may need monitoring. Some children need a balloon procedure or surgery.'],
 'aortic-stenosis':['A narrowing at or near a valve on the route from the heart to the body.','The left pumping chamber works harder to push blood out to the body.','Some children need monitoring; others need a balloon procedure or surgery.'],
 coarctation:['A narrowed part of the aorta, the main artery carrying blood to the body.','The narrowing can make it harder for blood to reach the lower body. It can be urgent in a newborn or found much later.','Treatment can include surgery or a procedure to widen the artery. Follow-up checks the artery and blood pressure.'],
 'tetralogy-of-fallot':['Four connected heart differences, including an opening between the lower chambers and a narrowed route to the lungs.','Less blood may reach the lungs to pick up oxygen, and blood carrying less oxygen can reach the body.','Surgery and regular checks afterwards are usually needed. The amount of narrowing helps guide the plan.'],
 transposition:['The two main arteries leave the opposite pumping chambers.','Blood travels in two main loops. Connections between them allow oxygen-rich blood to reach the body.','Newborns need specialist care. An operation usually reconnects the arteries, with ongoing checks afterwards.'],
 hlhs:['The left side of the heart is too small to provide the usual pump to the body.','After birth, blood can reach the body through a temporary blood vessel while it stays open.','The team will talk through options, which can include surgery in stages or care focused on comfort.'],
 'single-ventricle':['A group of conditions in which one pumping chamber does most of the work.','Blood can mix in the heart, and the balance of flow to the lungs and body can change.','Some children have several operations in stages. Long-term checks track how the heart is working.'],
 tapvc:['All the veins bringing blood back from the lungs connect differently.','Blood from the lungs returns to the right side instead of the left. A blocked return route needs urgent treatment.','Surgery redirects the lung veins to the left side of the heart. Follow-up checks the repaired veins.'],
 'truncus-arteriosus':['One shared main artery supplies both the body and lungs.','Blood mixes before leaving the shared artery, and too much can go to the lungs. The shared valve also matters.','Repair separates these routes. The connecting tube and valves need checks, and further treatment may be needed as your child grows.'],
 'ebsteins-anomaly':['The tricuspid valve on the right side is formed and positioned differently.','The valve may leak, and the working part of the right ventricle can be smaller. Effects vary widely.','Some children need monitoring; others need treatment. Care is based on how the valve and the rest of the heart work.'],
};
export const checklists: Record<string,string[]> = {
 'pregnancy-diagnosis':['Write down what is confirmed and what remains uncertain.','Record the next appointment and your contact person.','Bring a trusted person or request an interpreter if helpful.'],
 'after-birth-diagnosis':['Keep the full diagnosis name and any drawings together.','Record the next test or appointment.','Keep the specialist contact and individual urgent-care instructions accessible.'],
 'normal-circulation':['Trace the route from the body to the lungs and back to the body.','Compare it with a drawing of your child’s circulation.'],
 ecg:['Check the appointment details.','Prepare your child for sticky patches on their skin.','Write down who will explain the results.'],
 echo:['Check whether sedation is planned and follow the hospital’s preparation instructions.','Bring a familiar comfort item if the hospital allows it.','Record who will explain the results.'],
 'cardiac-mri':['Follow the hospital’s safety and preparation instructions.','Tell staff about implants or equipment your child uses.','Discuss support for staying still or feeling anxious.'],
 'cardiac-ct':['Check the hospital’s preparation instructions.','Clarify whether contrast or anaesthesia is planned.','Record how and when you will receive the results.'],
 'cardiac-catheterisation':['Keep the hospital’s eating, drinking and medicine instructions together.','Clarify whether the procedure is a test, treatment or both.','Record the recovery instructions and contact details.'],
 anaesthesia:['Prepare an up-to-date medicine list.','Tell the team about previous anaesthetics and your child’s communication needs.','Follow the hospital’s eating and drinking instructions.'],
 'surgery-preparation':['Confirm when and where to arrive.','Keep the hospital’s medicine and fasting instructions together.','Plan travel, accommodation, sibling care and family updates.','Pack the current medicine list, documents and a comfort item.'],
 'heart-surgery':['Record what the operation is intended to change.','Clarify how the team will give updates.','Keep questions about recovery and pain relief in your Journal.'],
 'intensive-care':['Record the main contact and how updates are arranged.','Discuss ways you can take part in your child’s care.','Arrange practical support and breaks for yourself.'],
 'moving-to-ward':['Find out who to contact on the new ward.','Check what changes in monitoring and everyday care.','Keep the handover and current plan together.'],
 'going-home':['Practise medicines, feeds or equipment with staff before leaving.','Keep the written discharge plan, medicines and supplies together.','Record daytime and out-of-hours contacts.','Confirm the next appointment and individual warning signs.'],
 'feeding-growth':['Keep your child’s written feeding plan together with supply contacts.','Record who checks growth and adjusts the plan.','Complete training for any feeding equipment before using it.'],
 medicines:['Keep an up-to-date list of medicines and their purposes.','Check each new supply against the prescription and label.','Record how to obtain replacements and who answers medicine questions.'],
 'dental-care':['Tell the dentist about your child’s heart condition and medicines.','Keep the dental and heart teams’ advice together.'],
 'activity-play':['Record the activities your child wants to join.','Keep any individual activity guidance clear and specific.','Agree when restrictions or precautions will be reviewed.'],
 'nursery-early-years':['Share the relevant care plan with the setting.','Agree medicine arrangements and emergency contacts.','Discuss practical support for your child’s ordinary day.'],
 school:['Share the healthcare plan and contact details with school.','Discuss attendance, learning and participation.','Include your child in the conversation.'],
 siblings:['Use explanations that suit each child’s age.','Protect time for ordinary activities together.','Find out about sibling support if needed.'],
 'emotional-wellbeing':['Identify a person you can talk to.','Record practical pressures alongside emotional worries.','Explore family or peer support that suits you.'],
 'practical-financial-help':['List travel, accommodation, work and care costs.','Keep relevant letters and receipts together.','Check current schemes with a hospital adviser or support organisation.'],
 'adult-transition':['Keep the diagnosis and treatment history accessible.','Build confidence with appointments and medicines gradually.','Record who will coordinate the move to adult services.'],
};
const nextByGuide: Record<string,string[]> = {
 'pregnancy-diagnosis':['normal-circulation','echo','emotional-wellbeing'],
 'after-birth-diagnosis':['normal-circulation','echo','emotional-wellbeing'],
 'normal-circulation':['echo','after-birth-diagnosis','emotional-wellbeing'],
 ecg:['normal-circulation','echo','emotional-wellbeing'],
 echo:['normal-circulation','emotional-wellbeing','practical-financial-help'],
 'cardiac-mri':['anaesthesia','emotional-wellbeing','practical-financial-help'],
 'cardiac-ct':['anaesthesia','emotional-wellbeing','practical-financial-help'],
 'cardiac-catheterisation':['anaesthesia','emotional-wellbeing','practical-financial-help'],
 anaesthesia:['surgery-preparation','cardiac-catheterisation','cardiac-mri'],
 'surgery-preparation':['anaesthesia','heart-surgery','practical-financial-help'],
 'heart-surgery':['intensive-care','moving-to-ward','going-home'],
 'intensive-care':['moving-to-ward','emotional-wellbeing','practical-financial-help'],
 'moving-to-ward':['going-home','feeding-growth','medicines'],
 'going-home':['medicines','feeding-growth','activity-play'],
 'feeding-growth':['medicines','nursery-early-years','emotional-wellbeing'],
 medicines:['going-home','school','dental-care'],
 'dental-care':['surgery-preparation','medicines','school'],
 'activity-play':['school','nursery-early-years','emotional-wellbeing'],
 'nursery-early-years':['medicines','feeding-growth','school'],
 school:['activity-play','medicines','emotional-wellbeing'],
 siblings:['emotional-wellbeing','practical-financial-help','school'],
 'emotional-wellbeing':['siblings','practical-financial-help','activity-play'],
 'practical-financial-help':['emotional-wellbeing','siblings','school'],
 'adult-transition':['medicines','activity-play','emotional-wellbeing'],
};
const usualConditionGuides=['echo','feeding-growth','emotional-wellbeing'];
const surgicalGuides=['echo','heart-surgery','feeding-growth'];
const catheterGuides=['echo','cardiac-catheterisation','emotional-wellbeing'];
const nextByCondition:Record<string,string[]>={
 asd:catheterGuides,pda:['echo','cardiac-catheterisation','feeding-growth'],avsd:surgicalGuides,hlhs:surgicalGuides,transposition:['pregnancy-diagnosis','heart-surgery','intensive-care'],'truncus-arteriosus':['echo','heart-surgery','intensive-care'],tapvc:['echo','heart-surgery','intensive-care'],'ebsteins-anomaly':['echo','ecg','activity-play'],'single-ventricle':surgicalGuides,'tetralogy-of-fallot':surgicalGuides,
 'pulmonary-stenosis':catheterGuides,'aortic-stenosis':catheterGuides,coarctation:catheterGuides,
};
export function nextGuides(article: Article, articles: Article[]): Article[] {
 const ids = article.category==='condition' ? nextByCondition[article.id]??usualConditionGuides : nextByGuide[article.id] ?? ['emotional-wellbeing','practical-financial-help'];
 return ids.filter(id=>id!==article.id).map(id=>articles.find(a=>a.id===id)).filter((a):a is Article=>!!a).slice(0,3);
}

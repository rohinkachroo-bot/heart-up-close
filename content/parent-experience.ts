import type {Article} from './schema';

// Summaries and checklists condense the existing referenced guide content.
export const essentials: Record<string, [string,string,string]> = {
 vsd:['A hole in the wall between the heart’s two lower chambers (ventricles).','Extra blood crosses left to right towards the lungs; small holes often have little effect, while large holes work the heart and lungs harder.','Many small holes—especially in the lower muscle—shrink or close naturally. Large holes are usually closed in infancy, and most children live full, active lives.'],
 asd:['A hole in the wall between the heart’s two upper chambers (atria), unlike a normal newborn patent foramen ovale (PFO) flap.','Extra blood crosses left to right at low pressure, stretching the right side of the heart if the opening is large.','Only small central (secundum) holes can close naturally. Most children feel well; closure, if needed, is usually planned between ages 2 and 5 by keyhole device or surgery.'],
 pda:['A normal newborn vessel outside the heart (ductus arteriosus) stays open after birth—also called Persistent Ductus Arteriosus in UK clinics.','Extra blood flows from the main body artery towards the lungs; large open ducts can strain the heart and lungs.','Premature babies are watched closely first and treated if needed. Full-term children usually have keyhole closure, after which almost all live full, active lives.'],
 avsd:['A difference in the centre of the heart involving the separating walls and middle valves—either complete (upper and lower holes with one shared valve) or partial (upper hole with a split left valve).','Extra blood crosses left to right towards the lungs and the middle valve may leak backwards, making the heart work harder.','Needs open-heart surgery (usually 3 to 6 months for complete AVSD; older childhood for partial). Most children live active lives with lifelong valve checks.'],
 'pulmonary-stenosis':['Narrowing on the route from the right lower chamber through the pulmonary valve to the lungs.','The right pumping chamber works harder to push blood past the narrowing; critical newborn narrowing can severely limit blood reaching the lungs.','Mild cases are often simply monitored. Moderate or severe valve narrowing is usually stretched with a keyhole balloon, with checks for valve leaks or re-narrowing.'],
 'aortic-stenosis':['Narrowing where oxygen-rich blood leaves the left pumping chamber into the main body artery (aorta), often with a two-flap (bicuspid) aortic valve.','The left pumping chamber works harder to push blood out to the body; critical newborn narrowing needs urgent hospital care straight after birth.','Usually lifelong: early steps protect your child’s own valve first, with later options including the Ross procedure or valve replacement, alongside regular checks and tailored sport advice.'],
 coarctation:['A narrowed section of the aorta, the main artery carrying oxygen-rich blood to the body.','Blood flows less easily to the lower body, raising blood pressure in the arms; severe newborn narrowing becomes urgent as the arterial duct closes.','Newborns usually have surgery, while older children may have surgery or a keyhole balloon or stent. Lifelong blood pressure and aortic checks are essential.'],
 'tetralogy-of-fallot':['Four linked heart differences, including a lower-chamber hole and a narrowed route from the right chamber to the lungs.','Less blood reaches the lungs and lower-oxygen blood can enter the body, causing blueness or sudden “blue” (“Tet”) spells before repair.','Open-heart repair usually takes place around 4 to 12 months (often 6 months), followed by lifelong checks for a leaky pulmonary valve and heart rhythm.'],
 transposition:['The two main arteries leave the opposite pumping chambers (d-TGA), creating two separate blood loops instead of one connected circuit.','Newborns need urgent hospital care (prostaglandin drip and often a keyhole balloon septostomy) so oxygen-rich and oxygen-poor blood can mix.','Most babies have an arterial switch operation in the first 1 to 2 weeks of life. Everyday life and play are usually very positive, with lifelong checks.'],
 hlhs:['The left side of the heart is too small to pump blood to the body, so the right lower chamber must work as the single main pump.','After birth, blood reaches the body through the temporary arterial duct while kept open with a prostaglandin (Prostin) drip.','UK teams calmly support all three antenatal choices: three-stage surgery (Norwood or Hybrid, Glenn, Fontan) with home monitoring, comfort care, or ending the pregnancy.'],
 'single-ventricle':['A group of conditions (functionally univentricular heart) where only one lower pumping chamber is strong enough to do the main work.','Blood mixes inside the heart and is re-routed in stages, with expected lower baseline oxygen levels (typically 75% to 85%) before the Fontan stage.','Care involves up to three surgical stages, UK Interstage Home Monitoring, lifelong specialist Fontan checks, and ongoing support from Little Hearts Matter.'],
 tapvc:['All four veins carrying oxygen-rich blood from the lungs drain into the right side of the heart instead of the left (widely called TAPVD in UK clinics).','Mixed blood reaches the body through an upper-chamber opening; if the lung veins are narrowed or blocked (obstructed), pressure builds rapidly in the lungs.','Obstructed TAPVC is a newborn surgical emergency, while unobstructed forms need planned early surgery, followed by lifelong checks for lung vein narrowing and rhythm.'],
 'truncus-arteriosus':['One shared main artery (common arterial trunk) leaves the heart to supply both the body and lungs over a large lower-chamber hole.','Oxygen-rich and oxygen-poor blood mix before leaving the shared artery, sending too much blood to the lungs and straining the heart.','Early open-heart surgery separates the vessels using a lung tube (conduit) that does not grow, so children need planned future procedures and lifelong checks. Around 1 in 3 have 22q11.2 deletion (DiGeorge) syndrome.'],
 'ebsteins-anomaly':['The tricuspid valve on the right side of the heart sits lower than usual in the right pumping chamber and does not seal cleanly.','Blood leaks backwards inside the right heart, and extra electrical wiring (WPW) can trigger episodes of a very fast heartbeat (SVT).','Effects range widely from mild forms needing only check-ups to rare severe newborn cases. Treatment includes medicines, keyhole rhythm ablation, or Cone reconstruction, with lifelong follow-up.'],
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

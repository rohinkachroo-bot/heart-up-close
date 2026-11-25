import type {ConditionJourney} from './condition-journey-schema';

// focus = [centreX, centreY, radiusX, radiusY] in the image viewBox.
const checked = '2026-10-11';
const review = 'Independent clinical review pending' as const;
const by = 'CC BY 4.0';
const byUrl = 'https://creativecommons.org/licenses/by/4.0/';
const bhf = (title: string, slug: string) => ({title, publisher: 'British Heart Foundation', url: `https://www.bhf.org.uk/informationsupport/conditions/${slug}`});

export const journeysB: ConditionJourney[] = [
  {
    id: 'pulmonary-stenosis', title: 'Follow blood through pulmonary stenosis',
    intro: 'Follow blood from the right ventricle, through the pulmonary valve and artery, to the lungs. This example shows narrowing at the valve.',
    image: '/heart-art/conditions-b/pulmonary-stenosis.svg', viewBox: [345,60,245,355],
    imageAlt: 'Unlabelled heart cutaway showing a narrowed pulmonary valve on the route from the blue right ventricle to the pulmonary artery.',
    credit: 'Mariana Ruiz Villarreal (LadyofHats), via Wikimedia Commons',
    artworkUrl: 'https://commons.wikimedia.org/wiki/File:Pulmonary_valve_stenosis.svg',
    licence: 'Public domain', licenceUrl: 'https://commons.wikimedia.org/wiki/File:Pulmonary_valve_stenosis.svg',
    adaptation: 'Disease half cropped; text, leader line and black circle removed. Source anatomy and colour retained.',
    steps: [
      {title:'The route to the lungs', text:'The right ventricle pumps blood through the pulmonary valve into the pulmonary artery, which carries it to the lungs to pick up oxygen. The valve normally opens to let blood through and closes to stop it flowing backwards.', focus:[450,316,49,68]},
      {title:'The valve does not open fully', text:'Stenosis means narrowing. In pulmonary valve stenosis, the valve opens less widely than usual. Blood still travels towards the lungs, but it is harder for the right ventricle to push it through this smaller opening.', focus:[467,225,22,24], point:[466,226]},
      {title:'The right ventricle works harder', text:'The right ventricle needs more pressure to push blood through the narrowing. Over time its muscle can become thicker. Mild narrowing may have little effect; more severe narrowing can limit blood reaching the lungs. The arrows show the route, not how much blood gets through.', focus:[450,316,49,68]},
    ],
    caveat:'A valve-level example, not every form of pulmonary stenosis. Colours distinguish the two sides; the drawing does not measure oxygen levels or the severity of narrowing.',
    sources:[bhf('Pulmonary valve stenosis (PVS)','pulmonary-valve-stenosis-pvs')], checked, review,
  },
  {
    id:'aortic-stenosis', title:'A smaller opening towards the body',
    intro:'A simplified close-up of a narrowed valve opening, viewed from above. It helps explain the restriction; it is not a whole-heart picture.',
    image:'/heart-art/conditions-b/aortic-valve-closeup.svg', viewBox:[0,0,400,400],
    imageAlt:'Simplified anatomical close-up of a valve with joined leaflets leaving a small central opening, illustrating valve-level aortic stenosis.',
    credit:'Heart Up Close — original educational vector illustration',
    artworkUrl:'/heart-art/conditions-b/aortic-valve-closeup.svg',
    licence:by, licenceUrl:byUrl,
    adaptation:'Original simplified valve close-up informed by the cited congenital aortic stenosis description. Not traced from a patient scan or a third-party illustration.',
    steps:[
      {title:'The valve at the body exit',text:'The aortic valve sits between the left ventricle and the aorta, the main artery to the body. This close-up shows the opening rather than those surrounding chambers.',focus:[200,198,145,145]},
      {title:'The leaflets do not open fully',text:'Valve stenosis means the opening is narrow. In congenital aortic valve stenosis, the leaflets may be formed differently or joined together.',focus:[211,208,62,36],point:[214,210]},
      {title:'The left ventricle works harder',text:'The left ventricle has to push blood through the smaller opening. The team uses scans to assess the restriction and how well the chamber pumps.',focus:[200,198,126,126],note:'The left ventricle is outside this close-up. No pumping-chamber change is drawn here.'},
    ],
    caveat:'Simplified valve-level example. Subaortic and supravalvular narrowing are in different places and are not shown. This close-up does not show a particular child’s valve or predict their treatment.',
    sources:[bhf('Aortic valve stenosis','aortic-valve-stenosis')],checked,review,
  },
  {
    id:'single-ventricle',title:'One main pumping chamber: an example',
    intro:'Single ventricle describes several different heart arrangements. This illustration is specifically tricuspid atresia, one example before staged treatment.',
    image:'/heart-art/conditions-b/tricuspid-atresia-servier.png',viewBox:[0,0,406,511],
    imageAlt:'Servier cutaway of tricuspid atresia, showing no open connection from the right atrium to a small right ventricle and a larger left ventricle.',
    credit:'Servier Medical Art, a service provided by Les Laboratoires Servier',
    artworkUrl:'https://smart.servier.com/smart_image/congenital-heart-disease-tricuspid-atresia/',licence:by,licenceUrl:byUrl,
    adaptation:'Source PNG unchanged. Static highlights added; no operation or new blood vessel is drawn.',
    steps:[
      {title:'One specific example',text:'Here, the tricuspid valve connection from the right atrium to the right ventricle has not formed. This is called tricuspid atresia.',focus:[164,302,49,52],point:[163,307]},
      {title:'One chamber does most of the pumping',text:'The right ventricle is small. The larger left ventricle does most of the pumping work. Other single ventricle conditions can have a very different arrangement.',focus:[310,343,66,84]},
      {title:'Blood needs routes to lungs and body',text:'Before staged treatment, openings between chambers can allow blood to mix and reach both circulations. The balance of blood going to the lungs and the body guides early care.',focus:[211,247,82,73],note:'This drawing is an anatomical example, not a complete map of every connection or every child’s blood flow.'},
    ],
    caveat:'Tricuspid atresia is one example, not a picture of all single ventricle hearts. Stages, timing and suitability vary. Ask the team for a drawing of your child’s current circulation.',
    sources:[{title:'Conditions treated by the Single Ventricle Service',publisher:'Great Ormond Street Hospital',url:'https://www.gosh.nhs.uk/wards-and-departments/departments/clinical-specialties/single-ventricle-service/conditions-treated-by-the-single-ventricle-service/'},bhf('Tricuspid atresia','tricuspid-atresia'),{title:'The Glenn Procedure',publisher:'Nemours KidsHealth',url:'https://kidshealth.org/en/parents/glenn.html'}],checked,review,
  },
  {
    id:'tapvc',title:'The lung veins return by a different route',
    intro:'This established drawing shows a supracardiac example: the lung veins join a route above the heart, instead of connecting to the left atrium.',
    image:'/heart-art/conditions-b/tapvc.svg',viewBox:[40,40,470,560],
    imageAlt:'CDC supracardiac TAPVC cutaway: lung veins join a vertical vein above the heart and return through the superior vena cava to the right atrium; an atrial opening allows mixed blood to the left side.',
    credit:'Centers for Disease Control and Prevention, via Wikimedia Commons',
    artworkUrl:'https://commons.wikimedia.org/wiki/File:Tapv-575px.jpg',licence:'Public domain / CC0',licenceUrl:'https://creativecommons.org/publicdomain/zero/1.0/',
    adaptation:'Unchanged source JPEG embedded in an SVG viewport. Outer heading and abbreviation legend cropped; original anatomical abbreviations and source arrows remain.',
    steps:[
      {title:'Blood returns from the lungs',text:'The pulmonary veins carry oxygen-rich blood back from the lungs. In TAPVC, none connects normally to the left atrium.',focus:[431,268,65,48]},
      {title:'A connection above the heart',text:'In this supracardiac example, the veins join a vertical vein. Blood travels upwards to another vein above the heart, then towards the right side.',focus:[356,163,36,80],point:[352,165]},
      {title:'The blood reaches the right atrium',text:'It returns through the superior vena cava to the right atrium. Blood from the lungs mixes here with blood returning from the body.',focus:[176,324,54,83]},
      {title:'An opening lets blood reach the body',text:'An opening between the upper chambers lets some mixed blood reach the left side, which pumps it to the body. If the lung-vein route is obstructed, urgent treatment is needed.',focus:[259,326,127,75],note:'The opening is partly hidden in this view. The highlight covers the upper chambers, not the exact opening. The original arrows are simplified teaching arrows.'},
    ],
    caveat:'One supracardiac example, not every TAPVC arrangement. The source keeps its abbreviations: PVs means pulmonary veins, VV vertical vein, SVC superior vena cava, RA right atrium and LA left atrium. The drawing does not establish whether a child’s veins are obstructed.',
    sources:[{title:'Total anomalous pulmonary venous drainage (TAPVD)',publisher:'Children’s Health Queensland',url:'https://www.childrens.health.qld.gov.au/health-a-to-z/cardiac/total-anomalous-pulmonary-venous-drainage'},{title:'Total Anomalous Pulmonary Venous Return (TAPVR)',publisher:'Centers for Disease Control and Prevention',url:'https://www.cdc.gov/heart-defects/about/tapvr.html'}],checked,review,
  },
  {
    id:'ebsteins-anomaly',title:'A valve positioned further down',
    intro:'Ebstein’s anomaly affects the tricuspid valve on the right side. This established cutaway shows its lower position and the smaller working part of the right ventricle.',
    image:'/heart-art/conditions-b/ebstein-pezard.png',viewBox:[0,0,295,342],
    imageAlt:'Pezard anatomical cutaway of Ebstein’s anomaly with downward displacement of the tricuspid valve and an atrial opening; original French abbreviations and coloured arrows retained.',
    credit:'Pezard, via Wikimedia Commons',artworkUrl:'https://commons.wikimedia.org/wiki/File:Ebstein-sch%C3%A9ma.png',licence:'CC BY-SA 3.0',licenceUrl:'https://creativecommons.org/licenses/by-sa/3.0/',
    adaptation:'Original PNG unchanged. Static regional teaching highlights added, licensed CC BY-SA 3.0 with the artwork.',
    steps:[
      {title:'The tricuspid valve sits lower',text:'The valve between the right atrium and right ventricle is formed differently. Part of it sits further down towards the tip of the heart.',focus:[175,251,51,55],note:'The highlight covers the displaced valve region, including its long leaflet. It does not mark a single valve opening.'},
      {title:'Less chamber acts as a pump',text:'The part above the displaced valve acts more like the upper chamber. This can leave a smaller effective right ventricle to pump blood towards the lungs.',focus:[144,269,54,51]},
      {title:'The valve may leak',text:'If the leaflets do not close well, some blood can flow back towards the right atrium. The amount of leaking and how well the right ventricle works vary greatly.',focus:[175,251,51,55],note:'The source arrows are schematic. A highlight does not measure the amount or direction of leaking in a child.'},
      {title:'Other connections can matter',text:'Some children also have an opening between the upper chambers, as this example shows. Heart rhythm problems can also affect care, though a rhythm cannot be seen in this picture.',focus:[140,120,29,27]},
    ],
    caveat:'One established drawing of Ebstein’s anomaly, not the full range of severity. Original French labels remain: OD is the right atrium, VG the left ventricle, TP the pulmonary trunk and CIA an atrial septal opening. Independent clinical review of these highlights is pending.',
    sources:[bhf('Ebstein’s anomaly','ebsteins-anomaly'),{title:'Conditions treated by the Single Ventricle Service',publisher:'Great Ormond Street Hospital',url:'https://www.gosh.nhs.uk/wards-and-departments/departments/clinical-specialties/single-ventricle-service/conditions-treated-by-the-single-ventricle-service/'}],checked,review,
  },
];

import type {Support} from './schema';

type Resource = {label:string; url:`https://${string}`; note:string};
type Region = {id:string; label:string; coverage:string; services:Resource[]; support:Resource[]};
export const regionalSupport:Region[]=[
 {id:'london',label:'London & South East',coverage:'London has several networks. Use the hospital named in your child’s letter to help you choose the right service or charity.',
  services:[
   {label:'Great Ormond Street Hospital (GOSH)',url:'https://www.gosh.nhs.uk/wards-and-departments/departments/clinical-specialties/cardiology-information-parents-and-visitors/about-paediatric-cardiology-department/',note:'Children’s cardiology at GOSH, with clinics at partner hospitals.'},
   {label:'Evelina London congenital heart network',url:'https://www.lifelong.nhs.uk/network-partners/',note:'Evelina London Children’s Hospital and its partner services.'},
   {label:'Royal Brompton & Harefield hospitals',url:'https://www.guysandstthomas.nhs.uk/childrens-heart-and-lung-service-changes',note:'Some children’s services have moved from Royal Brompton to Evelina London. Check your letter for where to go.'}],
  support:[
   {label:'ECHO (Evelina Children’s Heart Organisation)',url:'https://echo-uk.org/about-us/who-we-support-why/',note:'Supports families cared for by the Evelina London, Royal Brompton and Harefield networks. Check which services apply to you.'},
   {label:'GOSH Charity',url:'https://www.gosh.org/what-we-do/child-and-family-support/',note:'Funds support for families at GOSH, including accommodation. Ask your hospital team about availability.'}]},
 {id:'wessex',label:'South Central & Wessex',coverage:'The Thames Valley and Wessex network includes Southampton and partner hospitals. Your child may have some appointments closer to home.',
  services:[{label:'Wessex paediatric cardiology: Southampton Children’s Hospital',url:'https://www.uhs.nhs.uk/for-visitors/southampton-childrens-hospital/childrens-services/childrens-cardiac',note:'Children’s cardiac care at University Hospital Southampton.'},
   {label:'Thames Valley & Wessex network hospitals',url:'https://tvwcypnetworks.nhs.uk/our-networks/congenital-heart-disease/congenital-heart-disease-network-our-hospitals/',note:'Find the hospitals that work with the specialist centre.'}],
  support:[{label:'Wessex Heartbeat',url:'https://www.heartbeat.co.uk/about-us',note:'Supports cardiac care in the region. Ask the charity or your ward team about family accommodation at Heartbeat House.'}]},
 {id:'south-west',label:'South West & South Wales',coverage:'The network spans the South West of England and South Wales. Bristol is the children’s surgical centre, with partner services closer to home.',
  services:[{label:'South West & South Wales CHD Network',url:'https://www.swswchd.co.uk/en/page/about',note:'Regional pathway and partner hospitals.'},
   {label:'Bristol Royal Hospital for Children',url:'https://www.uhbristol.nhs.uk/patients-and-visitors/your-hospitals/bristol-royal-hospital-for-children/the-paediatric-cardiac-service/south-wales-and-south-west-congenital-heart-disease-network/',note:'Information on children’s heart care in Bristol and the network.'}],
  support:[{label:'Heart Heroes',url:'https://heartheroes.co.uk/clubs',note:'Peer support and activities. Check the charity’s list for your nearest community group.'},
   {label:'The Grand Appeal',url:'https://www.uhbristol.nhs.uk/about-us/our-charities-and-fundraising/the-grand-appeal/',note:'Supports Bristol Royal Hospital for Children and its families. Ask the hospital what is available for your child’s stay.'}]},
 {id:'west-midlands',label:'West Midlands',coverage:'Birmingham Children’s Hospital works with partner hospitals across the West Midlands. Follow your appointment letter for the exact clinic.',
  services:[{label:'Birmingham Children’s Hospital cardiac services',url:'https://bwc.nhs.uk/cardiac',note:'Specialist children’s cardiac services in Birmingham.'},
   {label:'West Midlands congenital heart network',url:'https://www.teamwmcn.nhs.uk/chd-about-us/',note:'See how specialist and local care are organised.'}],
  support:[{label:'Young at Heart',url:'https://www.youngatheart.org.uk/',note:'Peer support and activities for heart families linked to Birmingham Children’s Hospital. Check how to join.'}]},
 {id:'east-midlands',label:'East Midlands',coverage:'The East Midlands Congenital Heart Centre is based in Leicester. The network also includes children’s heart clinics at partner hospitals.',
  services:[{label:'East Midlands Congenital Heart Network',url:'https://www.emchnetwork.nhs.uk/en/page/about-us1',note:'Information on the Leicester centre and the regional network.'}],
  support:[{label:'Keep the Beat',url:'https://www.keepthebeat.co.uk/',note:'A Leicestershire charity for children with heart conditions and their families. Check the charity’s current offer and how to get in touch.'}]},
 {id:'yorkshire',label:'Yorkshire & Humber',coverage:'Leeds is the specialist centre for the regional network. Your child may also be seen at a partner hospital.',
  services:[{label:'Leeds Children’s Hospital: congenital heart care',url:'https://www.leedsth.nhs.uk/services/congenital-heart-unit/leeds-congenital-hearts-children-and-teenagers/',note:'Children’s and young people’s heart services in Leeds.'},
   {label:'Yorkshire & Humber congenital heart network',url:'https://www.leedsth.nhs.uk/services/congenital-heart-unit/our-network/',note:'See the hospitals and clinics in the Leeds network.'}],
  support:[{label:'Children’s Heart Surgery Fund (CHSF)',url:'https://www.leedsth.nhs.uk/services/congenital-heart-unit/childrens-heart-surgery-fund/',note:'Works with the Leeds Congenital Heart Unit and supports families under its care. Check the charity’s criteria before applying for help.'}]},
 {id:'north-west',label:'North West, North Wales & Isle of Man',coverage:'Alder Hey and Royal Manchester Children’s Hospital work within the regional network, but their services differ. Some North Wales and Isle of Man families use this network; check your child’s letter.',
  services:[{label:'North West Congenital Heart Network',url:'https://www.northwestchdnetwork.nhs.uk/our-hospitals/',note:'Find Alder Hey, Royal Manchester Children’s Hospital and other partner clinics.'}],
  support:[{label:'Children’s Heart Association',url:'https://heartchild.info/web/about/our-branches/',note:'Family groups with branches in parts of the region. Check the branch list or ask your cardiac nurse about support near you.'}]},
 {id:'north-east',label:'North East & Cumbria',coverage:'The Newcastle network covers the North East and North Cumbria. Other parts of Cumbria may use a different network; check your referral.',
  services:[{label:'North East and North Cumbria CHD Network',url:'https://nenc-chdnetwork.nhs.uk/',note:'Includes children’s specialist heart care at the Freeman Hospital, Newcastle.'}],
  support:[{label:'Children’s Heart Unit Fund (CHUF)',url:'https://www.chuf.org.uk/what-we-do/north-east-and-north-cumbria-congenital-heart-disease-network/',note:'Family support linked to the Freeman Hospital and regional heart services. Ask CHUF which support is available to you.'}]},
 {id:'scotland',label:'Scotland',coverage:'The national paediatric cardiac service is based at the Royal Hospital for Children, Glasgow, and works with local teams across Scotland.',
  services:[{label:'Scottish Paediatric Congenital Cardiac Service',url:'https://www.nss.nhs.scot/specialist-healthcare/specialist-services/paediatric-congenital-cardiac-service/',note:'Information about the national NHS service and outreach clinics.'}],
  support:[{label:'Young Patients Family Fund',url:'https://www.mygov.scot/young-patients-family-fund',note:'A Scottish Government scheme for eligible families who normally live in Scotland and visit a child under 18 staying in hospital in Scotland. It can help with travel and food; outpatient visits do not qualify.'}]},
 {id:'northern-ireland',label:'Northern Ireland',coverage:'The Royal Belfast Hospital for Sick Children provides clinics, tests and care before and after surgery. Children who need heart surgery may travel to Children’s Health Ireland in Dublin through the all-island network.',
  services:[{label:'Belfast Children’s Heart Centre',url:'https://belfasttrust.hscni.net/2019/06/13/belfast-trust-officially-open-childrens-heart-centre/',note:'Children’s heart care in Belfast, including outpatient and diagnostic services.'},
   {label:'All-Island Congenital Heart Disease Network',url:'https://www.childrenshealthireland.ie/list-of-services/all-island-congenital-heart-disease-network/',note:'How teams in Belfast and Dublin work together.'}],
  support:[{label:'Children’s Heartbeat Trust',url:'https://childrensheartbeattrust.org/how-we-help/family-support/travelling-for-treatment/',note:'Supports heart families in Northern Ireland, including those who need to travel for treatment. Check who can apply and what help is offered.'}]},
];

export const specialistSupport:Support[]=[
 {name:'ARC (Antenatal Results and Choices)',description:'Impartial information and support when you are considering antenatal screening, waiting for results or facing decisions after a diagnosis in pregnancy.',url:'https://www.arc-uk.org/',region:'UK-wide · Before, during and after antenatal screening',sourceId:'g-support-arc'},
 {name:'Down’s Heart Group',description:'Information and peer support for people with Down’s syndrome and heart conditions, and for their families and carers.',url:'https://dhg.org.uk/',region:'UK charity · Down’s syndrome and heart conditions',sourceId:'g-support-dhg'},
 {name:'Max Appeal',description:'Information, peer support and events for people with 22q11.2 deletion syndrome and their families.',url:'https://www.maxappeal.org.uk/about-us',region:'UK charity · 22q11.2 deletion syndrome',sourceId:'g-support-max-appeal'},
];

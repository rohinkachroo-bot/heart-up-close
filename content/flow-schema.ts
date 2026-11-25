/** Canonical connection geometry shared by both reading modes and print. */
export type OxygenState = 'lower' | 'mixed' | 'higher';
export type FlowNode = {
 id:string; x:number; y:number; label:string; fullLabel?:string; childLabel?:string;
 detail?:string; width?:number; height?:number; hidden?:boolean; small?:boolean;
 valve?:boolean; valveState?:'narrow'|'usual';
 valveDirection?:'right'|'down'|'up'; outflow?:boolean; outflowDirection?:'vertical'|'horizontal'; shared?:boolean;
};
export type FlowEdge = {id:string;from:string;to:string;path:string;oxygen:OxygenState;label?:string;labelAt?:[number,number];conditional?:boolean};
export type FlowFeature = {id:string;path?:string;rect?:[number,number,number,number];label?:string;labelAt?:[number,number];childLabelAt?:[number,number];fill?:string;dashed?:boolean;kind?:'wall'|'region'|'opening'|'valve'|'note'};
export type FlowMap = {title:string;scope:string;viewBox?:[number,number,number,number];nodes:FlowNode[];edges:FlowEdge[];frames:string[][];focusNodes?:string[][];features?:FlowFeature[];focusFeatures?:string[][];notes?:string[]};
export type TeachingStep={title:string;text:string;routes:string[];focusNodes?:string[];focusFeatures?:string[];more?:string};
export type RouteChoice={label:string;routes:string[];explanation:string;together?:boolean;stops?:string[][]};
export type HeartExploration={usual:[string,string,string];prompt:string;choices:RouteChoice[];takeaway:string;teachBack:string};
export type FlowDefinition={id:string;title:string;map:FlowMap;usual:FlowMap;steps:TeachingStep[];usualSteps?:string[];childUsualSteps?:string[];childSteps:[TeachingStep,TeachingStep,TeachingStep];exploration:HeartExploration;sources:{title:string;url:string;publisher:string}[]};
export const oxygenKey:Record<OxygenState,{colour:string;label:string}>={lower:{colour:'#236fa6',label:'Less oxygen'},mixed:{colour:'#8055a3',label:'Mixed blood'},higher:{colour:'#c0444e',label:'More oxygen'}};
export const node=(id:string,x:number,y:number,label:string,fullLabel=label,extra:Partial<FlowNode>={}):FlowNode=>({id,x,y,label,fullLabel,...extra});
export const edge=(id:string,from:string,to:string,path:string,oxygen:OxygenState,extra:Partial<FlowEdge>={}):FlowEdge=>({id,from,to,path,oxygen,...extra});
export const step=(title:string,text:string,routes:string[]=[],extra:Partial<TeachingStep>={}):TeachingStep=>({title,text,routes,...extra});
export function withSteps(map:Omit<FlowMap,'frames'>,steps:TeachingStep[]):FlowMap{return {...map,frames:steps.map(s=>s.routes),focusNodes:steps.map(s=>s.focusNodes??[]),focusFeatures:steps.map(s=>s.focusFeatures??[])};}
export function comparison(map:FlowMap,changes:Partial<FlowMap>={}):FlowMap{return {...map,title:'Usual route · the same part',scope:'Usual circulation after birth, shown in the same layout for comparison. This is not an after-treatment picture.',...changes};}
export const source=(title:string,url:string,publisher='Children’s Hospital of Philadelphia')=>({title,url,publisher});
// ============================================================================
// TEMPLATE A: CANONICAL 4-CHAMBER CIRCULATION (viewBox: [0, 0, 640, 520])
// Used by: usual, vsd, asd, avsd, transposition
// Right heart on viewer's left (RA top, RV bottom)
// Left heart on viewer's right (LA top, LV bottom)
// Body and lungs share the central x = 310 column.
// ============================================================================

export const chamberNodes = () => [
  node('body', 310, 48, 'Body', 'Body', { width: 124, height: 56 }),
  node('ra', 165, 180, 'RA', 'Right atrium', { childLabel: 'Top right', width: 116, height: 62 }),
  node('rv', 165, 325, 'RV', 'Right ventricle', { childLabel: 'Right pump', width: 116, height: 62 }),
  node('la', 445, 180, 'LA', 'Left atrium', { childLabel: 'Top left', width: 116, height: 62 }),
  node('lv', 445, 325, 'LV', 'Left ventricle', { childLabel: 'Left pump', width: 116, height: 62 }),
  node('lungs', 310, 472, 'Lungs', 'Lungs', { width: 124, height: 56 })
];

// Separate body and lung ports, with an inner and outer right return lane.
export const usualEdges = () => [
  edge('body-ra', 'body', 'ra', 'M248 48 C165 48 165 92 165 149', 'lower'),
  edge('ra-rv', 'ra', 'rv', 'M165 211 L165 294', 'lower'),
  edge('rv-lungs', 'rv', 'lungs', 'M165 356 C165 472 202 472 248 472', 'lower'),
  edge('lungs-la', 'lungs', 'la', 'M372 472 H536 Q564 472 564 444 V208 Q564 180 536 180 H503', 'higher'),
  edge('la-lv', 'la', 'lv', 'M445 211 L445 294', 'higher'),
  edge('lv-body', 'lv', 'body', 'M503 325 H584 Q612 325 612 297 V76 Q612 48 584 48 H372', 'higher')
];

export const usualMap: FlowMap = {
  title: 'The usual journey after birth',
  scope: 'Both sides of the heart work together. The steps follow one part of the circulation at a time.',
  viewBox: [0, 0, 640, 520],
  nodes: chamberNodes(),
  edges: usualEdges(),
  features: [
    { id: 'chamber-region', rect: [85, 118, 440, 270], kind: 'region', fill: '#f4f8fa' },
    { id: 'septum', path: 'M305 126 L305 374', kind: 'wall', label: 'Septum', labelAt: [305, 404] }
  ],
  frames: [
    ['body-ra', 'ra-rv'],
    ['rv-lungs'],
    ['lungs-la', 'la-lv'],
    ['lv-body']
  ]
};

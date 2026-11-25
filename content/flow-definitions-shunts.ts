import {node, edge, step, withSteps, comparison, source, type FlowDefinition, chamberNodes, usualEdges, type FlowFeature, type FlowMap} from './flow-schema';

const shuntScopeText = 'Simplified isolated defect after birth, showing the common left-to-right pattern after lung resistance falls. Flow amount and direction vary with opening size, pressures, lung resistance and other anatomy; newborn transition and reversed shunts are not shown. Colours show relative oxygen content, not measured saturation.';

const septumFeatures = (openingType?: 'atrial' | 'ventricular'): FlowFeature[] => {
  const baseRegion: FlowFeature = { id: 'chamber-region', rect: [85, 118, 440, 270], kind: 'region', fill: '#f4f8fa' };
  if (!openingType) {
    return [
      baseRegion,
      { id: 'septum', path: 'M305 126 L305 374', kind: 'wall', label: 'Septum', labelAt: [305, 404] }
    ];
  }
  const isAtrial = openingType === 'atrial';
  const gapTop = isAtrial ? 158 : 303;
  const gapBottom = isAtrial ? 202 : 347;
  return [
    baseRegion,
    {
      id: 'septum',
      path: isAtrial
        ? 'M305 126 L305 158 M305 252 L305 374'
        : 'M305 126 L305 248 M305 347 L305 374',
      kind: 'wall'
    },
    {
      id: 'opening',
      path: `M289 ${gapTop} L321 ${gapTop} M289 ${gapBottom} L321 ${gapBottom}`,
      kind: 'opening',
      label: isAtrial ? 'ASD opening' : 'VSD opening',
      labelAt: [305, isAtrial ? 232 : 278]
    }
  ];
};

const usualSeparatedChambersMap = (): FlowMap => ({
  title: 'Usual separated chambers',
  scope: 'Usual circulation after birth in the same layout. This is a comparison, not an after-treatment picture.',
  viewBox: [0, 0, 640, 520],
  nodes: chamberNodes(),
  edges: usualEdges(),
  features: septumFeatures(),
  frames: [[], ['la-lv', 'lv-body'], ['body-ra', 'ra-rv', 'rv-lungs']],
  focusNodes: [['ra', 'rv', 'la', 'lv'], ['la', 'lv'], ['ra', 'rv', 'lungs']],
  focusFeatures: [['septum'], [], []]
});

// 1. VSD
const vsdSteps = [
  step('An opening between the pumps', 'A VSD is an opening in the septum between the left and right ventricles. Locate the gap between LV and RV.', [], { focusNodes: ['lv', 'rv'], focusFeatures: ['opening'] }),
  step('Some blood crosses from LV to RV', 'In this common pattern after birth, higher pressure in the LV pushes some oxygen-rich blood through the opening into the RV. The usual LV-to-body route also remains open.', ['vsd'], { focusNodes: ['lv', 'rv'], focusFeatures: ['opening'] }),
  step('The RV sends extra blood to the lungs', 'The blood that crossed joins blood in the RV and travels to the lungs again. A larger shunt can increase lung blood flow; the arrow does not show its size.', ['vsd', 'rv-lungs'], { focusNodes: ['rv', 'lungs'] })
];

const vsdMap = withSteps({
  title: 'VSD · a connection between ventricles',
  scope: shuntScopeText,
  viewBox: [0, 0, 640, 520],
  nodes: chamberNodes(),
  edges: [
    ...usualEdges().map(e => e.id === 'rv-lungs' ? { ...e, oxygen: 'mixed' as const } : e),
    edge('vsd', 'lv', 'rv', 'M387 325 L223 325', 'higher')
  ],
  features: septumFeatures('ventricular')
}, vsdSteps);

// 2. ASD
const asdSteps = [
  step('An opening between the collecting chambers', 'An ASD is an opening in the septum between the left and right atria. Locate the gap between LA and RA.', [], { focusNodes: ['la', 'ra'], focusFeatures: ['opening'] }),
  step('Some blood crosses from LA to RA', 'In this common pattern after birth, some oxygen-rich blood moves through the opening from LA to RA, joining blood returning from the body.', ['asd'], { focusNodes: ['la', 'ra'], focusFeatures: ['opening'] }),
  step('Through the right pump to the lungs', 'The extra blood travels from RA to RV and then to the lungs again. The amount depends on the opening and how the heart and lung circulation fill and resist flow.', ['asd', 'ra-rv', 'rv-lungs'], { focusNodes: ['ra', 'rv', 'lungs'] })
];

const asdMap = withSteps({
  title: 'ASD · a connection between atria',
  scope: shuntScopeText,
  viewBox: [0, 0, 640, 520],
  nodes: chamberNodes(),
  edges: [
    ...usualEdges().map(e => ['ra-rv', 'rv-lungs'].includes(e.id) ? { ...e, oxygen: 'mixed' as const } : e),
    edge('asd', 'la', 'ra', 'M387 180 L223 180', 'higher')
  ],
  features: septumFeatures('atrial')
}, asdSteps);

// 3. PDA (Unified canonical orientation: Body top, RA over RV on left, LA over LV on right, Aorta & PA in center with Open Duct between them, Lungs at bottom!)
const pdaNodes = () => [
  node('body', 320, 44, 'Body', 'Body', { width: 124, height: 54 }),
  node('ra', 120, 175, 'RA', 'Right atrium', { childLabel: 'Top right', width: 116, height: 62 }),
  node('rv', 120, 325, 'RV', 'Right ventricle', { childLabel: 'Right pump', width: 116, height: 62 }),
  node('aorta', 320, 175, 'Aorta', 'Aorta', { childLabel: 'Body artery', width: 120, height: 62 }),
  node('pa', 320, 325, 'PA', 'Pulmonary artery', { childLabel: 'Lung artery', width: 120, height: 62 }),
  node('la', 520, 175, 'LA', 'Left atrium', { childLabel: 'Top left', width: 116, height: 62 }),
  node('lv', 520, 325, 'LV', 'Left ventricle', { childLabel: 'Left pump', width: 116, height: 62 }),
  node('lungs', 320, 476, 'Lungs', 'Lungs', { width: 124, height: 54 })
];

const pdaUsualEdges = () => [
  edge('body-ra', 'body', 'ra', 'M258 44 C120 44 120 95 120 144', 'lower'),
  edge('ra-rv', 'ra', 'rv', 'M120 206 L120 294', 'lower'),
  edge('rv-pa', 'rv', 'pa', 'M178 325 L260 325', 'lower'),
  edge('pa-lungs', 'pa', 'lungs', 'M320 356 L320 449', 'lower'),
  edge('lungs-la', 'lungs', 'la', 'M382 476 H584 Q612 476 612 448 V203 Q612 175 588 175 H578', 'higher'),
  edge('la-lv', 'la', 'lv', 'M520 206 L520 294', 'higher'),
  edge('lv-aorta', 'lv', 'aorta', 'M462 325 C418 325 418 175 380 175', 'higher'),
  edge('aorta-body', 'aorta', 'body', 'M320 144 L320 71', 'higher')
];

const pdaSteps = [
  step('A vessel stays open between two arteries', 'The ductus arteriosus is a vessel joining the aorta and pulmonary artery (PA). It is normally open before birth and usually closes after birth. Here it remains open.', [], { focusNodes: ['aorta', 'pa'], focusFeatures: ['duct'] }),
  step('Some aortic blood enters the PA', 'In this common postnatal pattern, some oxygen-rich blood flows from the aorta through the open duct into the pulmonary artery. Blood can still continue from the aorta to the body.', ['pda'], { focusNodes: ['aorta', 'pa'], focusFeatures: ['duct'] }),
  step('The extra blood makes another lung circuit', "Blood entering the PA goes to the lungs, returns to the left atrium (LA), passes through the left ventricle (LV) and reaches the aorta again. The size of this extra circuit varies.", ['pa-lungs', 'lungs-la', 'la-lv', 'lv-aorta'], { focusNodes: ['lungs', 'la', 'lv', 'aorta'] })
];

const pdaMap = withSteps({
  title: 'PDA · a vessel between the arteries',
  scope: shuntScopeText,
  viewBox: [0, 0, 640, 525],
  nodes: pdaNodes(),
  edges: [
    ...pdaUsualEdges().map(e => e.id === 'pa-lungs' ? { ...e, oxygen: 'mixed' as const } : e),
    edge('pda', 'aorta', 'pa', 'M320 206 L320 294', 'higher')
  ],
  features: [
    { id: 'duct', path: 'M306 212 L306 288 M334 212 L334 288', kind: 'opening', label: 'Open duct', labelAt: [248, 252] }
  ]
}, pdaSteps);

const shuntConditions: FlowDefinition[] = [
  {
    id: 'vsd',
    title: 'Ventricular septal defect (VSD)',
    map: vsdMap,
    usual: usualSeparatedChambersMap(),
    steps: vsdSteps,
    childSteps: [
      step('Find the opening', 'There is a gap between the two lower pumping rooms.', [], { focusNodes: ['lv', 'rv'], focusFeatures: ['opening'], more: "The opening can be tiny or bigger. This picture only shows where the gap is, not how big it is." }),
      step('Blood takes an extra path', 'Some blood crosses from the left pump to the right pump.', ['vsd'], { focusNodes: ['lv', 'rv'], more: "Blood can still travel the usual way to the body as well." }),
      step('Back to the lungs', 'The right pump sends this extra blood to the lungs again.', ['vsd', 'rv-lungs'], { focusNodes: ['rv', 'lungs'], more: "The arrows show the path blood can take, not how much blood crosses." })
    ],
    exploration: {
      usual: ['A wall separates LV and RV.', 'LV sends oxygen-rich blood toward the body.', 'RV sends blood toward the lungs.'],
      prompt: "Which route shall we follow near the opening between the pumps?",
      choices: [
        { label: 'Cross the opening, then reach the lungs', routes: ['vsd', 'rv-lungs'], explanation: 'Blood crosses from the left pump to the right pump, then travels to the lungs.' },
        { label: 'Follow the usual body route', routes: ['lv-body', 'body-ra', 'ra-rv', 'rv-lungs'], explanation: 'Blood still goes from the left pump to the body, then comes back to Top right and the right pump on its way to the lungs.' }
      ],
      takeaway: 'The opening between the pumps can send extra blood towards the lungs.',
      teachBack: 'Point to the opening, name the chamber on each side, and trace the next destination.'
    },
    sources: [
      source('Ventricular septal defect (VSD)', 'https://www.chop.edu/conditions-diseases/ventricular-septal-defect-vsd'),
      source('Congenital heart disease in children', 'https://www.chop.edu/conditions-diseases/congenital-heart-disease')
    ]
  },
  {
    id: 'asd',
    title: 'Atrial septal defect (ASD)',
    map: asdMap,
    usual: usualSeparatedChambersMap(),
    steps: asdSteps,
    childSteps: [
      step('Find the opening', 'There is a gap between the two upper collecting rooms.', [], { focusNodes: ['la', 'ra'], focusFeatures: ['opening'], more: "Openings between the top rooms can be in slightly different places." }),
      step('Blood crosses the gap', 'Some blood moves from the left top room to the right top room.', ['asd'], { focusNodes: ['la', 'ra'], more: "Blood from the lungs still goes down to the left pump and body as usual too." }),
      step('Down, then to the lungs', 'That extra blood goes to the right pump, then to the lungs again.', ['asd', 'ra-rv', 'rv-lungs'], { focusNodes: ['ra', 'rv', 'lungs'], more: "How much extra blood goes to the lungs depends on the size of the opening." })
    ],
    exploration: {
      usual: ['A wall separates LA and RA.', 'Blood returning from the lungs goes from LA to LV.', 'Blood returning from the body goes through RA and RV to the lungs.'],
      prompt: "Which route shall we follow near the opening between the top rooms?",
      choices: [
        { label: 'Top right → Right pump → Lungs', routes: ['asd', 'ra-rv', 'rv-lungs'], explanation: 'The extra blood crosses into Top right, goes into the right pump and travels to the lungs.' },
        { label: 'Follow the usual left-heart route', routes: ['lungs-la', 'la-lv', 'lv-body'], explanation: 'Blood from the lungs can still go through Top left and the left pump towards the body.' }
      ],
      takeaway: 'The opening between the top rooms can send extra blood through the right pump to the lungs.',
      teachBack: 'Show where the blood crosses and name the pump it enters before reaching the lungs.'
    },
    sources: [source('Atrial septal defect', 'https://www.chop.edu/conditions-diseases/atrial-septal-defect')]
  },
  {
    id: 'pda',
    title: 'Patent ductus arteriosus (PDA)',
    map: pdaMap,
    usual: comparison(pdaMap, {
      nodes: pdaNodes(),
      edges: pdaUsualEdges(),
      features: [],
      frames: [[], ['lv-aorta', 'aorta-body'], ['pa-lungs', 'lungs-la', 'la-lv', 'lv-aorta']],
      focusNodes: [['aorta', 'pa'], ['lv', 'aorta', 'body'], ['pa', 'lungs', 'la', 'lv', 'aorta']],
      focusFeatures: [[], [], []]
    }),
    steps: pdaSteps,
    childSteps: [
      step('Find the extra vessel', 'A small vessel stays open between the body artery and lung artery.', [], { focusNodes: ['aorta', 'pa'], focusFeatures: ['duct'], more: "Every baby has this vessel before birth. Usually it closes soon after birth." }),
      step('Blood takes the shortcut', 'Some blood goes from the body artery into the lung artery.', ['pda'], { focusNodes: ['aorta', 'pa'], more: "Most blood in the body artery still goes onward to the body." }),
      step('Round the lungs again', 'It visits the lungs, then comes back through the left heart to the body artery.', ['pa-lungs', 'lungs-la', 'la-lv', 'lv-aorta'], { focusNodes: ['lungs', 'la', 'lv', 'aorta'], more: "The extra loop can be small or larger, depending on how wide the vessel is." })
    ],
    exploration: {
      usual: ['After birth, the duct normally closes.', 'The aorta carries blood toward the body.', 'The PA carries blood to the lungs; it returns through LA and LV to the aorta.'],
      prompt: "Which route from the body artery shall we follow?",
      choices: [
        { label: 'Follow the extra lung circuit', routes: ['pda', 'pa-lungs', 'lungs-la', 'la-lv', 'lv-aorta'], explanation: 'Blood goes from the body artery through the open duct to the lung artery. It comes back from the lungs through Top left and the left pump.' },
        { label: 'Follow the body circuit', routes: ['aorta-body', 'body-ra', 'ra-rv', 'rv-pa', 'pa-lungs'], explanation: 'Blood also goes from the body artery to the body. It comes back through Top right and the right pump, then goes to the lungs.' }
      ],
      takeaway: 'The open duct joins the two arteries. Some extra blood can travel round the lung route again.',
      teachBack: 'Name the two arteries joined by the duct, then trace the extra loop back to the body artery.'
    },
    sources: [
      source('Patent ductus arteriosus (PDA)', 'https://www.chop.edu/conditions-diseases/patent-ductus-arteriosus-pda'),
      source('Patent ductus arteriosus (PDA)', 'https://www.heart.org/en/health-topics/congenital-heart-defects/about-congenital-heart-defects/patent-ductus-arteriosus-pda', 'American Heart Association')
    ]
  }
];

export const shuntDefinitions = shuntConditions;

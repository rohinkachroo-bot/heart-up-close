import {node, edge, step, withSteps, comparison, source, type FlowDefinition, type FlowFeature, type FlowMap} from './flow-schema';

// ============================================================================
// TEMPLATE B: CONOTRUNCAL OUTLET MAP (Tetralogy of Fallot & Truncus Arteriosus)
// Body centered at top (320, 46) with SEPARATE left outflow port (256, 46)
// and bottom/right inflow port so arrows NEVER crash at one point!
// ============================================================================

const conotruncalNodes = () => [
  node('body', 320, 46, 'Body', 'Body', { width: 128, height: 56 }),
  node('ra', 155, 168, 'RA', 'Right atrium', { childLabel: 'Top right', width: 118, height: 62 }),
  node('rv', 155, 316, 'RV', 'Right ventricle', { childLabel: 'Right pump', width: 118, height: 62 }),
  node('la', 515, 168, 'LA', 'Left atrium', { childLabel: 'Top left', width: 118, height: 62 }),
  node('lv', 515, 316, 'LV', 'Left ventricle', { childLabel: 'Left pump', width: 118, height: 62 }),
  node('pa', 155, 452, 'PA', 'Pulmonary artery', { childLabel: 'Lung artery', width: 118, height: 60 }),
  node('lungs', 320, 518, 'Lungs', 'Lungs', { width: 128, height: 56 }),
  node('aorta', 320, 196, 'Aorta', 'Main artery carrying blood to the body', { childLabel:'Body artery', width: 118, height: 60 })
];

const conotruncalBaseEdges = () => [
  edge('body-ra', 'body', 'ra', 'M256 46 C155 46 155 92 155 137', 'lower'),
  edge('ra-rv', 'ra', 'rv', 'M155 199 L155 285', 'lower'),
  edge('lungs-la', 'lungs', 'la', 'M384 518 H592 Q612 518 612 498 V188 Q612 168 592 168 H574', 'higher'),
  edge('la-lv', 'la', 'lv', 'M515 199 L515 285', 'higher')
];

const conotruncalUsualMap = (frames: string[][]): FlowMap => ({
  title: 'Usual route · the same part',
  scope: 'Usual circulation after birth, in the same layout. This is not a treatment result.',
  viewBox: [0, 0, 640, 565],
  nodes: conotruncalNodes(),
  edges: [
    ...conotruncalBaseEdges(),
    edge('rv-pa', 'rv', 'pa', 'M155 347 L155 422', 'lower'),
    edge('pa-lungs', 'pa', 'lungs', 'M214 452 C242 452 232 518 256 518', 'lower'),
    edge('lv-aorta', 'lv', 'aorta', 'M456 296 C416 296 410 196 379 196', 'higher'),
    edge('aorta-body', 'aorta', 'body', 'M320 166 L320 74', 'higher')
  ],
  features: [
    { id: 'septum', path: 'M320 278 L320 382', kind: 'wall', label: 'Intact septum', labelAt: [320, 406] }
  ],
  frames
});

const conotruncalVsdFeature: FlowFeature = {
  id: 'vsd',
  path: 'M320 285 L320 302 M320 334 L320 364',
  label: 'VSD opening',
  labelAt: [390, 342],
  kind: 'opening'
};

// 7. TETRALOGY OF FALLOT
// Every label is anchored right next to its own feature!
const tofSteps = [
  step('A narrowed lung outlet', 'Narrowing in the right ventricular outflow makes it harder for blood to reach the lungs.', ['rv-pa', 'pa-lungs'], { focusFeatures: ['narrow', 'thick'] }),
  step('A VSD between the ventricles', 'An opening in the ventricular wall sits beneath the aortic outlet. Some blood from the right ventricle can pass through it towards the aorta. How much crosses, and in which direction, depends on how narrow the lung outlet is and the pressures on each side.', ['rv-aorta'], { focusFeatures: ['vsd'] }),
  step('An overriding aorta receives from both', 'The aorta sits above the opening and can receive blood from both ventricles.', ['rv-aorta', 'lv-aorta'], { focusFeatures: ['vsd', 'override'] }),
  step('Mixed blood to the body', 'The shared aortic outlet can carry blood with less oxygen than usual. The amount depends on the anatomy and narrowing.', ['aorta-body'])
];

const tofStory: FlowDefinition = {
  id: 'tetralogy-of-fallot',
  usualSteps: ["The right ventricle sends lower-oxygen blood through the pulmonary artery to the lungs.", "An intact wall (septum) keeps blood in the right and left ventricles separate.", "The aorta connects above the left ventricle and receives oxygen-rich blood from the left side.", "The left ventricle pumps that oxygen-rich blood cleanly out through the aorta to the body."],
  childUsualSteps: ["The right pump sends blood through the lung artery to pick up oxygen.", "A solid wall keeps the right pump and left pump separate.", "The left pump sends oxygen-rich blood up through the body artery to the body."],
  title: 'Tetralogy of Fallot',
  steps: tofSteps,
  childSteps: [
    step('A tight way to the lungs', 'The way from the right pump towards the lungs is narrow.', ['rv-pa', 'pa-lungs'], { focusFeatures: ['narrow'], more: "The muscle wall of the right pump can also grow thicker from pushing harder." }),
    step('An opening between the pumps', 'There is an opening between the two pumps. The arrow shows how some blood from the right pump can pass through it into the body artery.', ['rv-aorta'], { focusFeatures: ['vsd'], more: "How much blood crosses the opening depends on how tight the way to the lungs is." }),
    step('Both pumps can send blood to the body', 'The big body pipe sits above the opening. Blood from both pumps can go into it, so body blood may have less oxygen.', ['rv-aorta', 'lv-aorta', 'aorta-body'], { focusFeatures: ['override'], more: "These pictures show connections before any heart operation." })
  ],
  map: withSteps({
    title: 'Tetralogy of Fallot · connections before repair',
    scope: 'A simplified example with forward flow to the lungs; anatomy and severity vary.',
    viewBox: [0, 0, 640, 565],
    nodes: conotruncalNodes(),
    edges: [
      ...conotruncalBaseEdges(),
      edge('rv-pa', 'rv', 'pa', 'M155 347 L155 422', 'lower'),
      edge('pa-lungs', 'pa', 'lungs', 'M214 452 C242 452 232 518 256 518', 'lower'),
      edge('rv-aorta', 'rv', 'aorta', 'M214 310 C247 310 279 312 320 312 H393 Q420 312 420 282 V246 Q420 226 400 229 Q372 233 358 226', 'lower'),
      edge('lv-aorta', 'lv', 'aorta', 'M468 285 C468 210 412 196 379 196', 'higher'),
      edge('aorta-body', 'aorta', 'body', 'M320 166 L320 74', 'mixed')
    ],
    features: [
      { ...conotruncalVsdFeature, childLabelAt: [454, 380] },
      {
        id: 'narrow',
        path: 'M133 372 Q147 384 133 396 M177 372 Q163 384 177 396',
        label: 'Narrow outflow',
        labelAt: [256, 390],
        kind: 'valve'
      },
      {
        id: 'override',
        path: 'M286 236 L354 236',
        label: 'Aorta spans VSD',
        labelAt: [320, 260],
        kind: 'note'
      },
      {
        id: 'thick',
        path: 'M84 290 L84 342',
        label: 'Thick RV wall',
        labelAt: [64, 268],
        kind: 'wall'
      }
    ],
    notes: [
      'RV wall thickening is a structural feature, not another flow route.',
      'The routes show connections, not exact mixing proportions.'
    ]
  }, tofSteps),
  usual: {...conotruncalUsualMap([['rv-pa','pa-lungs'], [], ['lv-aorta'], ['lv-aorta','aorta-body']]), focusNodes:[[],['rv','lv'],[],[]], focusFeatures:[[],['septum'],[],[]]},
  exploration: {
    usual: [
      'The right pump sends blood to the lungs.',
      'The left pump sends blood into the aorta.',
      'The ventricular wall keeps these routes separate.'
    ],
    prompt: "Which part of the blood flow shall we trace?",
    choices: [
      { label: 'Follow both routes to the body artery', routes: ['rv-aorta', 'lv-aorta', 'aorta-body'], stops: [['rv-aorta', 'aorta-body'], ['lv-aorta', 'aorta-body']], explanation: 'Follow blood from the right pump across the opening between pumps to the body artery. The left pump also sends blood there.', together: true },
      { label: 'Follow the narrowed lung route', routes: ['rv-pa', 'pa-lungs'], explanation: 'Blood from the right pump passes through a narrow part on its way to the lungs.' }
    ],
    takeaway: 'Both pumps can send blood to the body artery. The narrow path to the lungs can affect how much oxygen reaches the body.',
    teachBack: 'How do the opening and narrowed lung outlet change the route to the body?'
  },
  sources: [source('Tetralogy of Fallot', 'https://www.chop.edu/conditions-diseases/tetralogy-fallot')]
};

// 8. TRUNCUS ARTERIOSUS
// Clean trunk-pa route on its own corridor; Common valve label directly beside the common valve!
const truncusSteps = [
  step('A VSD beneath the outlet', 'An opening between the ventricles lies beneath the common arterial outlet.', [], { focusFeatures: ['vsd'] }),
  step('One common valve and trunk', 'Both ventricles send blood through a common valve into one arterial trunk.', ['rv-trunk', 'lv-trunk'], { focusFeatures: ['common-valve'] }),
  step('The trunk branches to lungs and body', 'The trunk supplies both destinations. Flow is not necessarily equal; too much may reach the lungs.', ['trunk-pa', 'pa-lungs', 'trunk-body'])
];

const truncusStory: FlowDefinition = {
  id: 'truncus-arteriosus',
  title: 'Truncus arteriosus',
  steps: truncusSteps,
  childSteps: [
    step('An opening between the pumps', 'An opening joins the two bottom pumps below their way out.', [], { focusFeatures: ['vsd'], more: "The opening sits right underneath the shared way out." }),
    step('One shared way out', 'Blood from both pumps goes through one shared doorway into one big pipe.', ['rv-trunk', 'lv-trunk'], { focusFeatures: ['common-valve'], more: "Blood with more oxygen and blood with less oxygen mix inside this shared pipe." }),
    step('Two branches', 'One branch goes to the lungs. The other goes to the body.', ['trunk-pa', 'pa-lungs', 'trunk-body'], { more: "Sometimes too much blood goes down the branch to the lungs." })
  ],
  map: withSteps({
    title: 'Truncus arteriosus · one common outlet',
    scope: 'Simplified connections before repair. Common valve function and pulmonary artery anatomy vary.',
    viewBox: [0, 0, 640, 565],
    nodes: conotruncalNodes().map(n => n.id === 'aorta' ? { ...n, id: 'trunk', label: 'Trunk', childLabel:'Shared pipe', fullLabel: 'Common arterial trunk' } : n),
    edges: [
      ...conotruncalBaseEdges(),
      edge('rv-trunk', 'rv', 'trunk', 'M206 285 C218 205 232 186 261 186', 'lower'),
      edge('lv-trunk', 'lv', 'trunk', 'M468 285 C468 210 412 196 379 196', 'higher'),
      edge('trunk-pa', 'trunk', 'pa', 'M261 212 C232 212 238 452 214 452', 'mixed'),
      edge('pa-lungs', 'pa', 'lungs', 'M214 468 C242 518 232 518 256 518', 'mixed'),
      edge('trunk-body', 'trunk', 'body', 'M320 166 L320 74', 'mixed')
    ],
    features: [
      conotruncalVsdFeature,
      {
        id: 'common-valve',
        path: 'M292 234 L306 243 L320 234 L334 243 L348 234',
        label: 'Common valve',
        labelAt: [320, 262],
        kind: 'valve'
      }
    ]
  }, truncusSteps),
  usual: conotruncalUsualMap([[], ['rv-pa', 'lv-aorta'], ['pa-lungs', 'aorta-body']]),
  exploration: {
    usual: [
      'There are two main outlets.',
      'The PA carries right-pump blood to the lungs.',
      'The aorta carries left-pump blood to the body.'
    ],
    prompt: "Which way shall we follow blood through the shared pipe?",
    choices: [
      { label: 'Follow both branches', routes: ['trunk-pa', 'pa-lungs', 'trunk-body'], stops: [['trunk-pa', 'pa-lungs'], ['trunk-body']], together: true, explanation: 'The shared pipe splits into a path towards the lungs and a path towards the body.' },
      { label: 'Follow both inputs', routes: ['rv-trunk', 'lv-trunk'], stops: [['rv-trunk'], ['lv-trunk']], together: true, explanation: 'Both pumps send blood into the shared pipe, above the opening between pumps.' }
    ],
    takeaway: 'One shared pipe does the job of two separate pipes.',
    teachBack: 'Where does the shared pipe split, and what is underneath it?'
  },
  sources: [source('Truncus arteriosus', 'https://www.chop.edu/conditions-diseases/truncus-arteriosus')]
};

// 9. SINGLE VENTRICLE CIRCULATION (viewBox: [0, 0, 640, 490])
// Well-spaced outer return lanes and non-crossing Usual route comparison!
const singleVentricleNodes = () => [
  node('body', 155, 62, 'Body', 'Body', { width: 120, height: 58 }),
  node('lungs', 485, 62, 'Lungs', 'Lungs', { width: 120, height: 58 }),
  node('ra', 155, 196, 'RA', 'Right atrium', { childLabel: 'Top right', width: 120, height: 62 }),
  node('la', 485, 196, 'LA', 'Left atrium', { childLabel: 'Top left', width: 120, height: 62 }),
  node('pump', 320, 345, 'Main pump', 'Dominant pumping ventricle', { childLabel:'Main pump', width: 156, height: 64 }),
  node('rv', 155, 345, 'RV', 'Right ventricle', { childLabel: 'Right pump', width: 120, height: 62 }),
  node('lv', 485, 345, 'LV', 'Left ventricle', { childLabel: 'Left pump', width: 120, height: 62 })
];

const singleVentricleInflowEdges = () => [
  edge('body-ra', 'body', 'ra', 'M155 91 L155 165', 'lower'),
  edge('lungs-la', 'lungs', 'la', 'M485 91 L485 165', 'higher')
];

const singleVentricleSteps = [
  step('Body and lung blood return', 'Less-oxygenated blood returns from the body, and oxygenated blood returns from the lungs.', ['body-ra', 'lungs-la']),
  step('One dominant pumping ventricle', 'In this concept map, both returns reach one effective main pump. The exact chamber connections differ between diagnoses.', ['ra-pump', 'la-pump'], { focusNodes: ['pump'], focusFeatures: ['dominant'] }),
  step('The pump supports both destinations', 'The circulation needs blood to reach both lungs and body. The balance varies with the individual connections and resistance.', ['pump-lungs', 'pump-body'])
];

const singleVentricleStory: FlowDefinition = {
  id: 'single-ventricle',
  title: 'Single ventricle circulation',
  steps: singleVentricleSteps,
  childSteps: [
    step('Blood comes back', 'Blood comes back from the body and the lungs. Lung blood carries more oxygen.', ['body-ra', 'lungs-la'], { more: "This is a simple map of how one main pump works, not one exact child’s heart." }),
    step('One main pump', 'Both kinds of blood reach one main pump. Each child’s heart can have different connections.', ['ra-pump', 'la-pump'], { focusNodes: ['pump'], focusFeatures: ['dominant'], more: "Another small pump room may still be there, even if it cannot do the main job." }),
    step('Two places need blood', 'The main pump helps send blood towards both the lungs and body. The amounts can be different.', ['pump-lungs', 'pump-body'], { more: "Your heart team checks how much blood reaches the lungs and body at each stage." })
  ],
  map: withSteps({
    title: 'Single ventricle · a circulation concept',
    scope: 'A concept map, not a specific diagnosis or surgical stage. “Single ventricle” means one ventricle does the effective pumping work, not necessarily only one anatomical ventricle.',
    viewBox: [0, 0, 640, 480],
    nodes: singleVentricleNodes().map(n => (n.id === 'rv' || n.id === 'lv') ? { ...n, hidden: true } : n),
    edges: [
      ...singleVentricleInflowEdges(),
      edge('ra-pump', 'ra', 'pump', 'M155 227 C155 282 260 282 285 313', 'lower'),
      edge('la-pump', 'la', 'pump', 'M485 227 C485 282 380 282 355 313', 'higher'),
      edge('pump-body', 'pump', 'body', 'M242 345 C36 345 36 62 95 62', 'mixed'),
      edge('pump-lungs', 'pump', 'lungs', 'M398 345 C604 345 604 62 545 62', 'mixed')
    ],
    features: [
      { id: 'dominant', rect: [222, 298, 196, 94], label: 'One main pump', labelAt: [320, 424], kind: 'region' }
    ],
    notes: [
      'The other ventricle may be present but too small or otherwise unable to do its usual pumping job.',
      'Arrows represent destinations; outlet anatomy, obstruction and the amount of mixing vary. No equal flow split is implied.'
    ]
  }, singleVentricleSteps),
  usual: comparison({
    title: '',
    scope: '',
    viewBox: [0, 0, 640, 480],
    nodes: singleVentricleNodes().map(n => n.id === 'pump' ? { ...n, hidden: true } : n),
    edges: [
      ...singleVentricleInflowEdges(),
      edge('ra-rv', 'ra', 'rv', 'M155 227 L155 314', 'lower'),
      edge('la-lv', 'la', 'lv', 'M485 227 L485 314', 'higher'),
      edge('rv-lungs', 'rv', 'lungs', 'M215 345 C310 345 330 62 425 62', 'lower'),
      edge('lv-body', 'lv', 'body', 'M425 345 C330 345 310 62 215 62', 'higher')
    ],
    frames: [
      ['body-ra', 'lungs-la'],
      ['ra-rv', 'la-lv'],
      ['rv-lungs', 'lv-body']
    ]
  }),
  exploration: {
    usual: [
      'There are two effective pumping jobs.',
      'The right ventricle pumps to the lungs.',
      'The left ventricle pumps to the body.'
    ],
    prompt: "Where does blood go when one pump does both jobs?",
    choices: [
      { label: 'Trace both destinations', routes: ['pump-body', 'pump-lungs'], stops: [['pump-body'], ['pump-lungs']], together: true, explanation: 'The main pump sends blood towards both the lungs and the body.' },
      { label: 'Trace the two returns', routes: ['body-ra', 'ra-pump', 'lungs-la', 'la-pump'], stops: [['body-ra', 'ra-pump'], ['lungs-la', 'la-pump']], together: true, explanation: 'In this example, blood comes back through the top rooms and meets at the main pump. In some hearts it mixes sooner.' }
    ],
    takeaway: 'One main pump does the work that two pumps usually share.',
    teachBack: 'How does a heart with one main pump get blood to both the lungs and the body?'
  },
  sources: [source('Single ventricle heart defects', 'https://www.chop.edu/conditions-diseases/single-ventricle-heart-defects')]
};

// 10. TAPVC (Supracardiac example — Atrial opening label anchored right at the atrial opening, smooth non-crossing lv-body route!)
const tapvcNodes = () => [
  node('lungs', 485, 485, 'Lungs', 'Lungs', { width: 120, height: 58 }),
  node('vein', 485, 72, 'Lung veins', 'Pulmonary venous collector and vertical vein', { childLabel:'Lung veins', width: 132, height: 60 }),
  node('join', 210, 72, 'Vein join', 'Upper systemic venous confluence', { hidden: true }),
  node('body', 82, 72, 'Body', 'Body', { width: 100, height: 58 }),
  node('ra', 210, 204, 'RA', 'Right atrium', { childLabel: 'Top right', width: 118, height: 62 }),
  node('rv', 210, 338, 'RV', 'Right ventricle', { childLabel: 'Right pump', width: 118, height: 62 }),
  node('pa', 210, 472, 'PA', 'Pulmonary artery', { childLabel: 'Lung artery', width: 118, height: 60 }),
  node('la', 445, 204, 'LA', 'Left atrium', { childLabel: 'Top left', width: 118, height: 62 }),
  node('lv', 445, 338, 'LV', 'Left ventricle', { childLabel: 'Left pump', width: 118, height: 62 })
];

const tapvcEdges = () => [
  edge('lungs-vein', 'lungs', 'vein', 'M545 485 C608 485 608 72 551 72', 'higher'),
  edge('vein-join', 'vein', 'join', 'M419 72 L210 72', 'higher'),
  edge('body-join', 'body', 'join', 'M132 72 L210 72', 'lower'),
  edge('join-ra', 'join', 'ra', 'M210 72 L210 173', 'mixed'),
  edge('ra-rv', 'ra', 'rv', 'M210 235 L210 307', 'mixed'),
  edge('rv-pa', 'rv', 'pa', 'M210 369 L210 442', 'mixed'),
  edge('pa-lungs', 'pa', 'lungs', 'M269 472 C335 472 365 485 425 485', 'mixed'),
  edge('ra-la', 'ra', 'la', 'M269 204 L386 204', 'mixed'),
  edge('la-lv', 'la', 'lv', 'M445 235 L445 307', 'mixed'),
  edge('lv-body', 'lv', 'body', 'M386 338 Q374 338 374 320 V136 Q374 118 356 118 H100 Q82 118 82 105 L82 101', 'mixed')
];

const tapvcSteps = [
  step('Pulmonary venous return', 'Oxygenated blood returns from the lungs through pulmonary veins into a collecting vein.', ['lungs-vein'], { focusNodes: ['vein'] }),
  step('A route above the heart (supracardiac)', "In this example, the lung veins join a collecting vessel that leads up to an upper body vein instead of straight into the left atrium (LA).", ['vein-join'], { focusFeatures: ['join-feature'] }),
  step('Body and lung returns mix before the RA', "Oxygen-rich blood from the lungs meets blood returning from the body in that upper body vein. Mixed blood then enters the right atrium (RA).", ['body-join', 'join-ra'], { focusFeatures: ['join-feature'] }),
  step('Atrial crossing allows body supply', "Some mixed blood crosses the atrial opening into the LA, then passes through the left ventricle (LV) to the body. The right-side route to the lungs also remains open.", ['ra-la', 'la-lv', 'lv-body'], { focusFeatures: ['atrial-opening'] })
];

const tapvcStory: FlowDefinition = {
  id: 'tapvc',
  usualSteps: ["Oxygen-rich blood leaves the lungs through the pulmonary veins.", "In a usual heart, those lung veins connect directly to the left atrium (LA).", "Separately, lower-oxygen blood from the body returns to the right atrium (RA).", "From LA and LV, oxygen-rich blood travels out cleanly to the body without mixing."],
  childUsualSteps: ["Blood picks up oxygen in the lungs and enters the lung veins.", "In a usual heart, those lung veins go straight into the top left room.", "From there, the left pump sends oxygen-rich blood out to the body."],
  title: 'Total anomalous pulmonary venous connection',
  steps: tapvcSteps,
  childSteps: [
    step('Lung blood takes a detour', 'The lung veins join a vein above the heart.', ['lungs-vein', 'vein-join'], { focusFeatures: ['join-feature'], more: "In other children, the lung veins can connect inside or below the heart instead." }),
    step('Two returns meet', 'Body blood and lung blood meet before entering the top right room.', ['body-join', 'join-ra'], { focusFeatures: ['join-feature'], more: "Mixing happens before blood even reaches the heart." }),
    step('An opening lets blood reach the body side', "Some blood crosses to the top left room, then goes through the left pump to the body.", ['ra-la', 'la-lv', 'lv-body'], { focusFeatures: ['atrial-opening'], more: "This is how blood travels before an operation moves the lung veins to the left side." })
  ],
  map: withSteps({
    title: 'TAPVC · a supracardiac example',
    scope: 'Also called TAPVR. This map shows one supracardiac route. Other types connect elsewhere; narrowing or obstruction can occur and needs individual assessment.',
    viewBox: [0, 0, 640, 545],
    nodes: tapvcNodes(),
    edges: tapvcEdges(),
    features: [
      { id: 'join-feature', path: 'M198 60 L222 60 L222 84 L198 84 Z', label: 'Upper vein join', labelAt: [305, 46], kind: 'opening' },
      { id: 'atrial-opening', path: 'M296 172 L296 190 M296 218 L296 238', label: 'Atrial opening', labelAt: [296, 262], kind: 'opening' }
    ],
    notes: [
      'The RV–PA–lungs loop stays visible as context. Arrow width does not show the amount taking each route.',
      'The collector and vertical vein are grouped in one vein node; they are vessels, not a heart chamber.'
    ]
  }, tapvcSteps),
  usual: comparison({
    title: '',
    scope: '',
    viewBox: [0, 0, 640, 545],
    nodes: tapvcNodes().filter(n=>n.id!=='join').map(n=>n.id==='vein'?{...n,fullLabel:'Pulmonary veins'}:n),
    edges: [
      edge('lungs-vein', 'lungs', 'vein', 'M545 485 C608 485 608 72 551 72', 'higher'),
      edge('vein-la', 'vein', 'la', 'M485 102 C485 135 445 140 445 173', 'higher'),
      edge('body-ra', 'body', 'ra', 'M132 72 H190 Q210 72 210 92 V173', 'lower'),
      edge('ra-rv', 'ra', 'rv', 'M210 235 L210 307', 'lower'),
      edge('rv-pa', 'rv', 'pa', 'M210 369 L210 442', 'lower'),
      edge('pa-lungs', 'pa', 'lungs', 'M269 472 C335 472 365 485 425 485', 'lower'),
      edge('la-lv', 'la', 'lv', 'M445 235 L445 307', 'higher'),
      edge('lv-body', 'lv', 'body', 'M386 338 Q374 338 374 320 V136 Q374 118 356 118 H100 Q82 118 82 105 L82 101', 'higher')
    ],
    frames: [
      ['lungs-vein'],
      ['vein-la'],
      ['body-ra'],
      ['la-lv', 'lv-body']
    ]
  }),
  exploration: {
    usual: [
      'Lung veins connect to the LA.',
      'Body veins return blood to the RA.',
      'The left side sends oxygenated blood to the body.'
    ],
    prompt: "Where can the blood go after the two routes join?",
    choices: [
      { label: 'Trace lung return to body', routes: ['lungs-vein', 'vein-join', 'join-ra', 'ra-la', 'la-lv', 'lv-body'], explanation: 'Blood from the lung veins joins blood from the body and reaches Top right. Some crosses through the door between the top rooms.' },
      { label: 'Trace the lung recirculation', routes: ['join-ra', 'ra-rv', 'rv-pa', 'pa-lungs'], explanation: 'Some of the blood goes through the right pump and lung artery back to the lungs.' }
    ],
    takeaway: 'The lung veins join a different route. A door between the top rooms lets some blood reach the left side and body.',
    teachBack: 'Where do the two returns first meet, and why does the door between the top rooms matter?'
  },
  sources: [source('Total anomalous pulmonary venous return', 'https://www.chop.edu/conditions-diseases/total-anomalous-pulmonary-venous-return-tapvr')]
};

export const branchingDefinitions: FlowDefinition[] = [tofStory, truncusStory, singleVentricleStory, tapvcStory];

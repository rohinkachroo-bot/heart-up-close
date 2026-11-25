import {node, edge, step, withSteps, comparison, source, type FlowDefinition, chamberNodes, usualEdges, type FlowFeature} from './flow-schema';

// 11. TRANSPOSITION OF THE GREAT ARTERIES (TGA)
// Separate inflow and outflow ports on Body and Lungs so arrows NEVER collide!
const tgaSteps = [
  step('One loop returns to the body', 'The aorta leaves the right ventricle. Blood returning from the body goes through RA and RV, then back to the body without visiting the lungs.', ['body-ra', 'ra-rv', 'rv-body']),
  step('The other loop returns to the lungs', 'The pulmonary artery leaves the left ventricle. Blood picks up oxygen in the lungs, returns through LA and LV, then goes back to the lungs.', ['lungs-la', 'la-lv', 'lv-lungs']),
  step('A connection allows mixing', "An opening between the atria lets the two loops mix in both directions. This step follows oxygen-rich blood crossing from LA to RA, while blood also crosses back towards the lungs (through the same opening or an open duct) to pick up oxygen.", ['mix-right'], { focusFeatures: ['atrial-link'] }),
  step('Some oxygen-rich blood joins body supply', 'Follow blood from the lungs across the atrial connection, through the right ventricle and into the aorta. Mixing helps oxygen reach the body before repair.', ['lungs-la', 'mix-right', 'ra-rv', 'rv-body'], { focusFeatures: ['atrial-link'] })
];

const tgaMap = withSteps({
  title: 'TGA · two loops need a connection',
  scope: "A simplified d-TGA example before repair with an atrial mixing connection. Real mixing moves blood both ways between the loops (or via another opening such as a VSD or open duct) so lower-oxygen blood also reaches the lungs and volumes stay balanced; only the oxygen-delivery crossing from LA to RA is animated here. This is not congenitally corrected TGA.",
  viewBox: [0, 0, 640, 520],
  nodes: chamberNodes(),
  edges: [
    edge('body-ra', 'body', 'ra', 'M248 48 C165 48 165 95 165 149', 'lower'),
    edge('ra-rv', 'ra', 'rv', 'M165 211 L165 294', 'mixed'),
    edge('rv-body', 'rv', 'body', 'M223 325 C246 325 246 105 275 76', 'mixed', { label: 'Aorta', labelAt: [288, 285] }),
    edge('lungs-la', 'lungs', 'la', 'M372 472 H576 Q596 472 596 452 V200 Q596 180 576 180 H503', 'higher'),
    edge('la-lv', 'la', 'lv', 'M445 211 L445 294', 'higher'),
    edge('lv-lungs', 'lv', 'lungs', 'M445 356 C445 423 395 414 352 444', 'higher', { label: 'PA', labelAt: [468, 422] }),
    edge('mix-right', 'la', 'ra', 'M387 180 L223 180', 'higher')
  ],
  features: [
    { id: 'chamber-region', rect: [85, 118, 440, 270], kind: 'region', fill: '#f4f8fa' },
    { id: 'atrial-link', path: 'M318 158 L354 158 M318 202 L354 202', kind: 'opening', label: 'Atrial connection', labelAt: [357, 136] }
  ]
  ,notes: ["To keep the diagram readable, only the LA-to-RA crossing is animated. In practice, exchange occurs in both directions so blood volumes stay balanced and lower-oxygen blood reaches the lungs."]
}, tgaSteps);

const tgaStory: FlowDefinition = {
  id: 'transposition',
  usualSteps: ["The right ventricle sends lower-oxygen body blood through the pulmonary artery to the lungs.", "Blood from the lungs enters the left atrium (LA), passes into the left ventricle, then travels through the aorta to the body.", "A solid wall keeps the right and left sides separated inside the heart.", "Instead of two disconnected circles, both sides form one connected journey."],
  childUsualSteps: ["The right pump sends body blood to the lungs to pick up oxygen.", "The left pump sends oxygen-rich lung blood out around the body.", "Both sides link together into one big connected journey."],
  title: 'Transposition of the great arteries (TGA)',
  map: tgaMap,
  usual: comparison(tgaMap, {
    edges: usualEdges(),
    features: [
      { id: 'chamber-region', rect: [85, 118, 440, 270], kind: 'region', fill: '#f4f8fa' },
      { id: 'septum', path: 'M305 126 L305 380', kind: 'wall', label: 'Septum', labelAt: [305, 410] }
    ],
    focusNodes: [[], [], ['ra','rv','la','lv'], []],
    focusFeatures: [[], [], ['septum'], []],
    frames: [
      ['body-ra', 'ra-rv', 'rv-lungs'],
      ['lungs-la', 'la-lv', 'lv-body'],
      ['ra-rv', 'la-lv'],
      ['body-ra','ra-rv','rv-lungs','lungs-la','la-lv','lv-body']
    ]
  }),
  steps: tgaSteps,
  childSteps: [
    step('Back to the body', 'The right pump sends blood back towards the body instead of to the lungs.', ['body-ra', 'ra-rv', 'rv-body'], { more: "The body artery leaves the right pump in this picture. The body loop and lung loop run separately." }),
    step('Back to the lungs', 'The left pump sends blood back to the lungs, where it can pick up oxygen.', ['lungs-la', 'la-lv', 'lv-lungs'], { more: "The lung artery leaves the left pump. The lungs still add oxygen, but this main loop takes that blood back to the lungs." }),
    step('A connection helps oxygen reach the body', 'Some blood from the lungs can cross between the top rooms and join the route to the body.', ['lungs-la', 'mix-right', 'ra-rv', 'rv-body'], { focusFeatures: ['atrial-link'], more: 'This is one example before treatment. Other connections can help too. The arrows do not show how much blood crosses.' })
  ],
  exploration: {
    usual: [
      'The right pump sends blood to the lungs.',
      'The left pump sends blood to the body.',
      'The routes form one connected journey through the lungs and body.'
    ],
    prompt: 'Which part of the journey shall we follow?',
    choices: [
      { label: 'The body loop', routes: ['body-ra', 'ra-rv', 'rv-body'], explanation: 'The body artery takes blood from the right pump back towards the body.' },
      { label: 'The lung loop', routes: ['lungs-la', 'la-lv', 'lv-lungs'], explanation: 'The lung artery takes blood from the left pump back to the lungs.' },
      { label: 'Across the connection', routes: ['lungs-la', 'mix-right', 'ra-rv', 'rv-body'], explanation: 'Some oxygen-rich blood can cross to the right side and join body supply.' }
    ],
    takeaway: 'The arteries connect to opposite pumps. Connections between the loops allow mixing.',
    teachBack: 'Show both loops, then trace a route that lets oxygen from the lungs reach the body.'
  },
  sources: [source('Transposition of the great arteries', 'https://www.chop.edu/conditions-diseases/transposition-great-arteries')]
};

// 12. COMPLETE AVSD
const avsdFeatures: FlowFeature[] = [
  { id: 'chamber-region', rect: [85, 118, 440, 270], kind: 'region', fill: '#f4f8fa' },
  { id: 'septum', path: 'M305 124 L305 148 M305 298 L305 382', kind: 'wall' },
  { id: 'central-gap', path: 'M289 148 L321 148 M289 298 L321 298', kind: 'opening', label: 'Open centre', labelAt: [305, 174] },
  { id: 'common-valve', path: 'M107 236 L503 236 M107 266 L503 266', kind: 'valve', label: 'Shared AV valve', labelAt: [305, 257] }
];

const avsdSteps = [
  step('The centre is not fully divided', 'In complete AVSD, the dividing walls do not fully meet where the four chambers come together. The open centre is part of these chambers, not an extra room.', [], { focusFeatures: ['central-gap', 'septum'], focusNodes: ['ra', 'la', 'rv', 'lv'] }),
  step('The valve is shared', 'A common atrioventricular (AV) valve spans both sides instead of two separate valves between upper and lower chambers. It may also leak.', [], { focusFeatures: ['common-valve'] }),
  step('Blood can cross towards the right', 'After birth, blood usually crosses from left to right through the atrial and ventricular parts of the opening. Pressures and other heart differences can change this.', ['upper-opening', 'lower-opening'], { focusFeatures: ['central-gap'] }),
  step('Extra blood travels through the lungs', 'The right ventricle sends the extra blood to the lungs. It returns to the left side, adding to the circulation the heart and lungs handle.', ['ra-rv', 'rv-lungs', 'lungs-la', 'la-lv'])
];

const avsdMap = withSteps({
  title: 'Complete AVSD · walls and valve differ',
  scope: 'A simplified complete AVSD before repair. The common AV valve is represented by one shared region; its leaflets and any regurgitation are not drawn in detail. This is not partial or unbalanced AVSD. Flow is a common postnatal example, not fixed oxygen levels.',
  viewBox: [0, 0, 640, 520],
  nodes: chamberNodes(),
  edges: [
    ...usualEdges().map(e => ['ra-rv', 'rv-lungs'].includes(e.id) ? { ...e, oxygen: 'mixed' as const } : e),
    edge('upper-opening', 'la', 'ra', 'M387 180 C350 180 350 216 305 216 C260 216 260 180 223 180', 'higher'),
    edge('lower-opening', 'lv', 'rv', 'M387 325 C350 325 350 284 305 284 C260 284 260 325 223 325', 'higher')
  ],
  features: avsdFeatures
}, avsdSteps);

const avsdStory: FlowDefinition = {
  id: 'avsd',
  usualSteps: ["Continuous walls separate the right and left sides where all four chambers meet.", "Two separate valves sit between the upper rooms and the lower pumps.", "Right-sided and left-sided blood travel down into their own separate pumping chambers.", "Blood from the right side goes to the lungs, and oxygen-rich blood returns only to the left side."],
  childUsualSteps: ["Walls keep the right rooms and left rooms completely separate in the middle.", "Two separate middle gates open and close—one on the right and one on the left.", "Oxygen-rich blood from the lungs comes back cleanly to the left side."],
  title: 'Atrioventricular septal defect (AVSD)',
  map: avsdMap,
  usual: comparison(avsdMap, {
    edges: usualEdges(),
    features: [
      avsdFeatures[0],
      { id: 'septum', path: 'M305 124 L305 382', kind: 'wall' },
      { id: 'common-valve', path: 'M108 242 L222 242 M112 258 L222 258 M388 242 L502 242 M388 258 L498 258', kind: 'valve', label: 'Separate AV valves', labelAt: [305, 419] }
    ],
    frames: [[], [], ['ra-rv', 'la-lv'], ['rv-lungs', 'lungs-la', 'la-lv']],
    focusFeatures: [['septum'], ['common-valve'], [], []],
    focusNodes: [['ra', 'la', 'rv', 'lv'], [], [], []]
  }),
  steps: avsdSteps,
  childSteps: [
    step('The walls meet differently', 'There is an open area where the four heart rooms meet.', [], { focusFeatures: ['central-gap'], more: 'This picture shows one type of this heart difference. The opening belongs to the four rooms. It is not a fifth room.' }),
    step('The middle gate is shared', 'A shared valve sits between the top rooms and the pumps.', [], { focusFeatures: ['common-valve'], more: 'Valves help guide blood. Here, the middle valve formed differently and may leak.' }),
    step('Extra blood can visit the lungs', 'Blood can cross from left to right, then go towards the lungs again.', ['upper-opening', 'ra-rv', 'rv-lungs'], { more: 'Your team checks the openings and the shared valve. Other children can have slightly different openings in the middle of the heart.' })
  ],
  exploration: {
    usual: [
      'A wall separates the right and left sides.',
      'Two separate AV valves guide blood into the pumps.',
      'Each side keeps its own route through the heart.'
    ],
    prompt: 'Which part of the open centre shall we trace?',
    choices: [
      { label: 'Across the upper opening', routes: ['upper-opening', 'ra-rv', 'rv-lungs'], explanation: 'Some blood can cross between the top rooms, then go towards the lungs.' },
      { label: 'Across the lower opening', routes: ['lower-opening', 'rv-lungs'], explanation: 'Some blood can cross between the pumps and go towards the lungs.' }
    ],
    takeaway: 'The walls and valve in the middle formed differently. Extra blood can cross towards the lungs.',
    teachBack: 'Point to the open centre and the shared valve. Show where some extra blood can go.'
  },
  sources: [source('Atrioventricular canal defects', 'https://www.chop.edu/conditions-diseases/atrioventricular-canal-defects')]
};

// 13. HLHS (Label for Small / closed valves placed cleanly at [475, 260] with zero overlap on LV or lungs-la!)
const hlhsNodes = [
  node('body', 120, 48, 'Body', 'Body', { width: 120, height: 56 }),
  node('ra', 120, 168, 'RA', 'Right atrium', { childLabel: 'Top right', width: 120, height: 62 }),
  node('rv', 120, 298, 'RV', 'Right ventricle', { childLabel: 'Right pump', width: 120, height: 62 }),
  node('pa', 120, 428, 'PA', 'Pulmonary artery', { childLabel: 'Lung artery', width: 120, height: 62 }),
  node('lungs', 475, 428, 'Lungs', 'Lungs', { width: 120, height: 58 }),
  node('la', 475, 168, 'LA', 'Left atrium', { childLabel: 'Top left', width: 120, height: 62 }),
  node('lv', 475, 322, 'LV', 'Left ventricle', { small: true, childLabel: 'Small pump', width: 120, height: 62 }),
  node('duct', 300, 428, 'Duct', 'Arterial duct', { childLabel:'Open duct', width: 108, height: 60 }),
  node('aorta', 300, 48, 'Aorta', 'Aorta', { childLabel:'Body artery', width: 120, height: 56 })
];

const hlhsSteps = [
  step('The left side is underdeveloped', 'The left ventricle is too small for the usual pumping job. Left-sided valves and the aorta may also be very small or closed.', [], { focusNodes: ['lv'], focusFeatures: ['left-valves'] }),
  step('Lung return crosses to the right', "Oxygen-rich blood returns to the left atrium (LA), then crosses an atrial opening into the right atrium (RA). Here it joins blood returning from the body.", ['lungs-la', 'upper-opening', 'body-ra'], { focusNodes: ['ra'] }),
  step('The right pump supplies the lung artery', 'The right ventricle pumps the mixed blood into the pulmonary artery. One route continues towards the lungs.', ['ra-rv', 'rv-pa', 'pa-lungs']),
  step('An open duct also supplies the body', 'Some blood passes from the pulmonary artery through the open duct to the aorta and body. These temporary connections are essential before treatment.', ['rv-pa', 'pa-duct', 'duct-aorta', 'aorta-body'])
];

const hlhsMap = withSteps({
  title: 'HLHS · the right pump supports both routes',
  scope: 'An example before treatment, with an open atrial connection and arterial duct. No usual forward route through the left ventricle is shown. Left-sided valve arrangements vary. This is not a Norwood, Glenn or Fontan circulation. Vessel sizes and route widths are symbolic.',
  viewBox: [0, 0, 640, 525],
  nodes: hlhsNodes,
  edges: [
    edge('body-ra', 'body', 'ra', 'M120 76 L120 137', 'lower'),
    edge('ra-rv', 'ra', 'rv', 'M120 199 L120 267', 'mixed'),
    edge('rv-pa', 'rv', 'pa', 'M120 329 L120 397', 'mixed'),
    edge('pa-lungs', 'pa', 'lungs', 'M172 459 C225 512 385 512 425 457', 'mixed'),
    edge('lungs-la', 'lungs', 'la', 'M535 428 H580 Q600 428 600 408 V188 Q600 168 580 168 H535', 'higher'),
    edge('upper-opening', 'la', 'ra', 'M415 168 L180 168', 'higher'),
    edge('pa-duct', 'pa', 'duct', 'M180 428 L246 428', 'mixed'),
    edge('duct-aorta', 'duct', 'aorta', 'M300 398 L300 76', 'mixed'),
    edge('aorta-body', 'aorta', 'body', 'M240 48 L180 48', 'mixed')
  ],
  features: [
    {
      id: 'left-valves',
      path: 'M450 220 L500 220 M456 232 L494 232',
      kind: 'valve',
      label: 'Small / closed valves',
      labelAt: [475, 260]
    }
  ]
}, hlhsSteps);

const hlhsStory: FlowDefinition = {
  id: 'hlhs',
  usualSteps: ["A full-sized left ventricle receives oxygen-rich blood and pumps strongly into the aorta.", "Blood from the lungs enters the left atrium and stays on the left side instead of crossing to RA.", "The right ventricle has its own separate job, pumping body blood only towards the lungs.", "The left ventricle supplies the aorta and body directly, so no arterial duct is needed after birth."],
  childUsualSteps: ["A strong left pump pushes blood forward into the body artery.", "Blood from the lungs stays on the left side instead of crossing to the right.", "The left pump and body artery send oxygen-rich blood directly around the body."],
  title: 'Hypoplastic left heart syndrome (HLHS)',
  map: hlhsMap,
  usual: comparison(hlhsMap, {
    nodes: hlhsNodes.filter(n => n.id !== 'duct').map(n => ({ ...n, small: false, childLabel: n.id === 'lv' ? 'Left pump' : n.childLabel })),
    edges: [
      edge('body-ra', 'body', 'ra', 'M120 76 L120 137', 'lower'),
      edge('ra-rv', 'ra', 'rv', 'M120 199 L120 267', 'lower'),
      edge('rv-pa', 'rv', 'pa', 'M120 329 L120 397', 'lower'),
      edge('pa-lungs', 'pa', 'lungs', 'M172 459 C225 512 385 512 425 457', 'lower'),
      edge('lungs-la', 'lungs', 'la', 'M535 428 H580 Q600 428 600 408 V188 Q600 168 580 168 H535', 'higher'),
      edge('la-lv', 'la', 'lv', 'M475 199 L475 291', 'higher'),
      edge('lv-aorta', 'lv', 'aorta', 'M415 312 C355 312 330 140 300 76', 'higher'),
      edge('aorta-body', 'aorta', 'body', 'M240 48 L180 48', 'higher')
    ],
    features: [],
    frames: [
      ['la-lv', 'lv-aorta'],
      ['lungs-la', 'la-lv'],
      ['ra-rv', 'rv-pa', 'pa-lungs'],
      ['lv-aorta', 'aorta-body']
    ],
    focusNodes: [['lv'], ['la'], ['rv'], ['aorta']],
    focusFeatures: [[], [], [], []]
  }),
  steps: hlhsSteps,
  childSteps: [
    step('The left pump is smaller', 'The left side is too small to do its usual pumping job.', [], { focusNodes: ['lv'], focusFeatures: ['left-valves'], more: 'Left-side valves may be small or closed too. This drawing does not show a forward route through the left pump.' }),
    step('Blood crosses to the right side', 'Blood from the lungs reaches the top left room, then crosses to the right.', ['lungs-la', 'upper-opening', 'ra-rv'], { more: 'It joins blood returning from the body. The right pump takes on most of the work.' }),
    step('The right pump has two routes', 'Blood can go towards the lungs, or through the open duct and aorta to the body.', ['rv-pa', 'pa-lungs', 'pa-duct', 'duct-aorta', 'aorta-body'], { more: 'This example is before treatment with the duct open. Your routes after an operation can be different.' })
  ],
  exploration: {
    usual: [
      'The left pump supplies the body.',
      'Blood from the lungs stays on the left side.',
      'The right pump supplies lungs, while the left pump supplies the body.'
    ],
    prompt: "Which way shall we follow blood in this one-pump heart?",
    choices: [
      { label: 'Towards the lungs', routes: ['ra-rv', 'rv-pa', 'pa-lungs'], explanation: 'Blood goes through the lung artery towards the lungs.' },
      { label: 'Through the duct to the body', routes: ['ra-rv', 'rv-pa', 'pa-duct', 'duct-aorta', 'aorta-body'], explanation: 'Follow the lung artery, open duct and body artery to the body.' },
      { label: 'From lungs to the right side', routes: ['lungs-la', 'upper-opening', 'ra-rv'], explanation: 'Blood from the lungs goes into Top left and crosses through a door between the top rooms before reaching the right pump.' }
    ],
    takeaway: 'The right pump supports both routes. The door between the top rooms and the open duct help blood reach the body.',
    teachBack: 'Show the smaller left side, then trace the route through the duct to the body.'
  },
  sources: [source('Hypoplastic left heart syndrome', 'https://www.cdc.gov/heart-defects/about/hypoplastic-left-heart-syndrome.html', 'CDC')]
};

// 14. EBSTEIN'S ANOMALY (Clean right-heart anatomy with aligned callout labels)
const ebsteinNodes = [
  node('ra', 150, 92, 'RA', 'Right atrium', { childLabel: 'Top right', width: 120, height: 62 }),
  node('rv', 150, 355, 'RV', 'Functional right ventricle', { childLabel: 'Right pump', width: 120, height: 62 }),
  node('pa', 465, 355, 'PA', 'Pulmonary artery', { childLabel: 'Lung artery', width: 120, height: 62 }),
  node('lungs', 465, 92, 'Lungs', 'Lungs', { width: 120, height: 62 })
];

const ebsteinFeatures: FlowFeature[] = [
  { id: 'right-heart', rect: [55, 42, 190, 362], kind: 'region', fill: '#f3f7fa' },
  { id: 'atrialised', rect: [63, 156, 174, 114], kind: 'region', fill: '#e6edf1', label: 'Acts with RA', labelAt: [318, 216] },
  { id: 'usual-level', path: 'M66 156 L234 156', kind: 'wall', dashed: true, label: 'Usual valve level', labelAt: [318, 160] },
  { id: 'tricuspid', path: 'M66 270 L124 270 L138 286 M162 286 L176 270 L234 270', kind: 'valve', label: 'Lower valve', labelAt: [318, 276] },
  { id: 'working-rv', path: 'M66 298 L66 394 L234 394 L234 298', kind: 'wall' }
];

const ebsteinSteps = [
  step('The tricuspid valve sits lower', 'Part of the tricuspid valve is attached further down into the right ventricle. Compare its position with the dashed usual level.', [], { focusFeatures: ['tricuspid', 'usual-level'] }),
  step('Less of the right ventricle acts as a pump', 'The region above the displaced valve acts with the right atrium. The remaining functional RV pumps blood onwards towards the lungs.', ['rv-pa', 'pa-lungs'], { focusFeatures: ['atrialised', 'working-rv'], focusNodes: ['rv'] }),
  step('The valve may let blood leak back', 'If the valve does not close well, some blood can return from the RV towards RA. This step shows possible leakage separately from forward flow.', ['leak'], { focusFeatures: ['tricuspid'] })
];

const ebsteinMap = withSteps({
  title: 'Ebstein’s anomaly · position and valve function',
  scope: 'A right-heart schematic before treatment. The dashed line marks a usual valve level for comparison; sizes and displacement are symbolic. Regurgitation is possible, not equally severe in every child. An atrial opening may also matter but is not drawn here. Pulmonary valve detail is omitted.',
  viewBox: [0, 15, 600, 425],
  nodes: ebsteinNodes,
  edges: [
    edge('forward', 'ra', 'rv', 'M150 123 L150 324', 'lower'),
    edge('rv-pa', 'rv', 'pa', 'M210 355 L405 355', 'lower'),
    edge('pa-lungs', 'pa', 'lungs', 'M465 324 L465 123', 'lower'),
    edge('leak', 'rv', 'ra', 'M176 324 C204 260 204 195 176 123', 'lower', { conditional: true })
  ],
  features: ebsteinFeatures
  ,notes: ["This schematic focuses on the right side of the heart. If there is also an opening between the upper chambers, lower-oxygen blood may cross to the left side and body."]
}, ebsteinSteps);

const ebsteinStory: FlowDefinition = {
  id: 'ebsteins-anomaly',
  title: 'Ebstein’s anomaly',
  map: ebsteinMap,
  usual: comparison(ebsteinMap, {
    nodes: ebsteinNodes.map(n => n.id === 'rv' ? { ...n, fullLabel: 'Right ventricle' } : n),
    edges: ebsteinMap.edges.filter(e => e.id !== 'leak'),
    features: [
      ebsteinFeatures[0],
      { id: 'tricuspid', path: 'M66 156 L124 156 L138 172 M162 172 L176 156 L234 156', kind: 'valve', label: 'Usual valve', labelAt: [318, 160] },
      { id: 'working-rv', path: 'M66 190 L66 394 L234 394 L234 190', kind: 'wall' }
    ],
    frames: [[], ['forward', 'rv-pa', 'pa-lungs'], ['forward', 'rv-pa', 'pa-lungs']],
    focusFeatures: [['tricuspid'], ['working-rv'], ['tricuspid']],
    focusNodes: [[], ['rv'], []]
  }),
  steps: ebsteinSteps,
  childSteps: [
    step('The valve sits further down', 'The gate between the top right room and right pump formed differently.', [], { focusFeatures: ['tricuspid', 'usual-level'], more: 'The solid valve mark is lower than the dashed usual level. This is a schematic, not a measurement of your heart.' }),
    step('The working pump region can be smaller', 'Part of the lower room acts with the top room. The working part still sends blood to the lungs.', ['rv-pa', 'pa-lungs'], { focusFeatures: ['atrialised', 'working-rv'], more: 'The shaded region above the valve is not a new chamber. Hearts with Ebstein’s anomaly can work very differently from one another.' }),
    step('Some blood may leak backwards', 'If the valve does not close well, blood can go back towards the top right room.', ['leak'], { focusFeatures: ['tricuspid'], more: 'The arrow shows the direction of a possible leak, not how much blood leaks.' })
  ],
  exploration: {
    usual: [
      'The tricuspid valve sits at the usual boundary.',
      'The right ventricle pumps blood forwards.',
      'The valve closes to help prevent backward flow.'
    ],
    prompt: 'Which direction shall we trace?',
    choices: [
      { label: 'Forward towards the lungs', routes: ['forward', 'rv-pa', 'pa-lungs'], explanation: 'Blood passes through the valve and right pump towards the lungs.' },
      { label: 'Possible backward leakage', routes: ['leak'], explanation: 'If the valve leaks, some blood flows back towards Top right.' }
    ],
    takeaway: 'The valve is positioned differently. The working pump region can be smaller, and the valve may leak.',
    teachBack: 'Point to the lower valve, show the working pump region, then trace forward flow and a possible leak.'
  },
  sources: [source('Ebstein’s anomaly of the tricuspid valve', 'https://www.chop.edu/conditions-diseases/ebstein-s-anomaly-tricuspid-valve')]
};

export const complexDefinitions: FlowDefinition[] = [avsdStory, tgaStory, hlhsStory, ebsteinStory];

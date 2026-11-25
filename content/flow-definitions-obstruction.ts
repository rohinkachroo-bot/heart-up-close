import {node, edge, step, withSteps, comparison, source, type FlowDefinition, type FlowFeature} from './flow-schema';

// 4 & 5. PULMONARY STENOSIS & AORTIC STENOSIS
// Uniform outflow close-up with generous spacing (viewBox: [0, 0, 640, 280])
function buildValveStenosis(isPulmonary: boolean): FlowDefinition {
  const pumpAbbr = isPulmonary ? 'RV' : 'LV';
  const pumpFull = isPulmonary ? 'Right ventricle' : 'Left ventricle';
  const arteryAbbr = isPulmonary ? 'PA' : 'Aorta';
  const destLabel = isPulmonary ? 'Lungs' : 'Body';
  const oxy = isPulmonary ? 'lower' : 'higher';
  const valveFull = isPulmonary ? 'Pulmonary valve' : 'Aortic valve';
  const routeIds = ['pump-valve', 'valve-artery', 'artery-destination'];

  const nodes = [
    node('pump', 78, 145, pumpAbbr, pumpFull, { childLabel: isPulmonary ? 'Right pump' : 'Left pump', width: 116, height: 64 }),
    node('valve', 240, 145, 'Valve', valveFull, { valve: true, valveState: 'narrow', width: 128, height: 136, childLabel: 'Valve' }),
    node('artery', 404, 145, arteryAbbr, isPulmonary ? 'Pulmonary artery' : 'Aorta', { childLabel: isPulmonary ? 'Lung artery' : 'Body artery', width: 116, height: 64 }),
    node('destination', 564, 145, destLabel, destLabel, { width: 116, height: 64 })
  ];

  const edges = [
    edge(routeIds[0], 'pump', 'valve', 'M136 145 L176 145', oxy),
    edge(routeIds[1], 'valve', 'artery', 'M304 145 L346 145', oxy),
    edge(routeIds[2], 'artery', 'destination', 'M462 145 L506 145', oxy)
  ];

  const steps = [
    step('Follow the usual direction', `Blood leaves the ${pumpFull.toLowerCase()}, crosses the ${valveFull.toLowerCase()}, and travels through the ${isPulmonary ? 'pulmonary artery to the lungs' : 'aorta to the body'}.`, routeIds),
    step('Find the restricted opening', `Here the ${valveFull.toLowerCase()} does not open as widely as usual. The obstruction is at the valve.`, [], { focusNodes: ['valve'] }),
    step('Understand the pump’s work', `The ${pumpFull.toLowerCase()} must generate more pressure to push blood through the restricted opening. The effect depends on how tight the narrowing is.`, [], { focusNodes: ['pump', 'valve'] })
  ];

  const map = withSteps({
    title: `${valveFull} stenosis`,
    scope: `A close-up of valve-level ${isPulmonary ? 'pulmonary' : 'aortic'} stenosis after birth. Narrowing above or below the valve is different and is not drawn. Severity, associated defects and effects on blood flow vary; this schematic does not measure pressure, flow speed or oxygen levels.`,
    viewBox: [0, 15, 640, 260],
    nodes,
    edges,
    notes: ['The blood route stays connected. A narrower valve means greater resistance; animation does not show severity.']
  }, steps);

  const usual = comparison(map, {
    nodes: nodes.map(n => n.id === 'valve' ? { ...n, valveState: 'usual' } : n),
    notes: ["The blood route stays connected. A usual valve opens widely so blood passes through with low resistance."],
    frames: [routeIds, [], []],
    focusNodes: [[], ['valve'], ['pump', 'valve']]
  });

  return {
    id: isPulmonary ? 'pulmonary-stenosis' : 'aortic-stenosis',
    title: `${isPulmonary ? 'Pulmonary' : 'Aortic'} stenosis`,
    map,
    usual,
    steps,
    childSteps: [
      step('Follow the blood', `The ${isPulmonary ? 'right' : 'left'} pump sends blood through a valve toward the ${destLabel.toLowerCase()}.`, routeIds,{more:isPulmonary?'This close-up zooms in on the right pump and the valve leading to the lungs.':'This close-up zooms in on the left pump and the valve leading to the body.'}),
      step('A small opening', 'This valve has a smaller opening.', [], { focusNodes: ['valve'], more: 'The valve can be a little narrow or very narrow.' }),
      step('More pushing', `The ${isPulmonary ? 'right' : 'left'} pump has to push harder.`, [], { focusNodes: ['pump', 'valve'], more: 'The extra work depends on how narrow the valve is.' })
    ],
    exploration: {
      usual: [
        `Blood leaves the ${pumpFull.toLowerCase()}.`,
        `The ${valveFull.toLowerCase()} opens to let it pass.`,
        `Blood continues through the ${isPulmonary ? 'pulmonary artery to the lungs' : 'aorta to the body'}.`
      ],
      prompt: 'Which route passes through this narrow valve?',
      choices: [{
        label: `${isPulmonary?'Right pump':'Left pump'} → Valve → ${isPulmonary?'Lung artery':'Body artery'} → ${destLabel}`,
        routes: routeIds,
        explanation: 'Blood follows the same route, but it is harder to push through the narrow valve.',
        stops: [[routeIds[0]], [routeIds[1]], [routeIds[2]]]
      }],
      takeaway: `The ${isPulmonary?'right':'left'} pump has to push harder to move blood through the narrow valve.`,
      teachBack: 'Point to the narrow valve. Which pump has to push harder?'
    },
    sources: [source(isPulmonary ? 'Pulmonary stenosis' : 'Aortic stenosis', `https://www.chop.edu/conditions-diseases/${isPulmonary ? 'pulmonary-stenosis' : 'aortic-stenosis'}`)]
  };
}

// 6. COARCTATION OF THE AORTA (Uniform narrowing motif + clear label!)
const coarctationRoutes = ['lv-aorta', 'aorta-lower'];
const coarctationFeatures: FlowFeature[] = [
  {
    id: 'aortic-wall',
    kind: 'wall',
    path: 'M311 162 L338 162 Q358 162 368 183 Q378 162 398 162 L426 162 L426 218 L398 218 Q378 218 368 197 Q358 218 338 218 L311 218 Z',
    fill: '#e6e1d8',
    label: 'Narrowed aorta',
    labelAt: [364, 248]
  }
];
const coarctationNodes = [
  node('lv', 80, 190, 'LV', 'Left ventricle', { childLabel: 'Left pump', width: 116, height: 64 }),
  node('aorta', 242, 190, 'Aorta', 'Aorta before the narrowing', { childLabel: 'Body artery', width: 120, height: 64 }),
  node('upper', 485, 68, 'Upper body', 'Head and arms', { childLabel: 'Head and arms', width: 152, height: 64 }),
  node('lower', 525, 280, 'Lower body', 'Lower body and legs', { childLabel: 'Lower body and legs', width: 152, height: 64 })
];
const coarctationEdges = [
  edge('lv-aorta', 'lv', 'aorta', 'M138 190 L182 190', 'higher'),
  edge('aorta-upper', 'aorta', 'upper', 'M242 158 L242 68 L409 68', 'higher'),
  edge('aorta-lower', 'aorta', 'lower', 'M302 190 L495 190 Q525 190 525 220 L525 248', 'higher')
];
const coarctationSteps = [
  step('A branch before the narrowing', 'The left ventricle pumps into the aorta. The head and arm arteries branch off before the narrowed section shown here.', ['lv-aorta', 'aorta-upper']),
  step('Find the narrowed artery', 'Coarctation is a narrowed section of the aorta itself. It is beyond the upper-body branch in this common pattern.', [], { focusFeatures: ['aortic-wall'] }),
  step('Blood continues toward the lower body', 'Blood must pass through the narrowing to reach the lower body. The left ventricle works against extra resistance; a significant narrowing can reduce lower-body blood flow.', coarctationRoutes, { focusNodes: ['lv', 'lower'], focusFeatures: ['aortic-wall'] })
];
const coarctationMap = withSteps({
  title: 'Coarctation of the aorta',
  scope: 'A close-up of a common pattern after birth, with upper-body branches before the narrowing. The location, severity and effects vary. Severe newborn coarctation can depend on an open ductus arteriosus; that additional connection is outside this view. The narrowing is in an artery, not a valve. Animation does not measure flow or pressure.',
  viewBox: [0, 10, 640, 330],
  nodes: coarctationNodes,
  edges: coarctationEdges,
  features: coarctationFeatures,
  notes: ['The neutral outline shows the vessel wall. Higher-oxygen blood follows the arrow through its opening.']
}, coarctationSteps);

const coarctationStory: FlowDefinition = {
  id: 'coarctation',
  title: 'Coarctation of the aorta',
  map: coarctationMap,
  usual: comparison(coarctationMap, {
    nodes: coarctationNodes.map(n=>n.id==='aorta'?{...n,fullLabel:'Main artery carrying blood to the body'}:n),
    features: [{
      id: 'aortic-wall',
      kind: 'wall',
      path: 'M311 162 L426 162 L426 218 L311 218 Z',
      fill: '#e6e1d8',
      label: 'Open aorta',
      labelAt: [364, 248]
    }]
  }),
  steps: coarctationSteps,
  childSteps: [
    step('Two ways onward', 'Some blood goes to the head and arms before the narrow part.', ['lv-aorta', 'aorta-upper'], { more: "Head and arm blood leaves the body artery before the narrow part shown here." }),
    step('A narrow artery', 'The body artery has a narrow section.', [], { focusFeatures: ['aortic-wall'], more: 'This narrowing is in the artery wall, not a valve.' }),
    step('A harder push', 'Blood passes the narrow part to reach the legs. The left pump has to push harder.', coarctationRoutes, { focusNodes: ['lv', 'lower'], focusFeatures: ['aortic-wall'], more: "Doctors check how narrow the artery is, because a tight spot needs more care." })
  ],
  exploration: {
    usual: [
      'The left pump sends blood into the aorta.',
      'A branch carries blood toward the head and arms.',
      'The open aorta also carries blood onward to the lower body.'
    ],
    prompt: 'Trace blood from the left pump to each body region.',
    choices: [
      { label: 'Left pump → Body artery → Head and arms', routes: ['lv-aorta', 'aorta-upper'], explanation: 'This branch leaves before the narrowing shown here.', stops: [['lv-aorta'], ['aorta-upper']] },
      { label: 'Left pump → Body artery → Lower body and legs', routes: coarctationRoutes, explanation: 'This route goes through the narrow part of the body artery. The left pump has to push harder.', stops: [['lv-aorta'], ['aorta-lower']] }
    ],
    takeaway: 'The upper-body branch is before the narrowing; blood to the lower body must pass through it.',
    teachBack: 'Which route passes through the narrowing, and which pump works harder?'
  },
  sources: [
    source('Coarctation of the aorta', 'https://www.chop.edu/conditions-diseases/coarctation-aorta'),
    source('Coarctation of the aorta', 'https://www.bhf.org.uk/informationsupport/conditions/coarctation-of-the-aorta', 'British Heart Foundation'),
    source('Coarctation of the aorta', 'https://www.cdc.gov/heart-defects/about/coarctation-of-the-aorta.html', 'Centers for Disease Control and Prevention')
  ]
};

export const obstructionDefinitions: FlowDefinition[] = [buildValveStenosis(true), buildValveStenosis(false), coarctationStory];

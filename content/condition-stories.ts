import type {Source} from './schema';

export type StoryStep = {title: string; text: string; route: string};
export type ConditionVisualStory = {
  id: string; title: string; focus: string; description: string;
  steps: StoryStep[]; sourceIds: string[];
  accessed: string; review: 'Independent clinical review pending';
};
const accessed = '2026-10-10';
const review = 'Independent clinical review pending' as const;
export const visualStorySources: Source[] = [
  {id: 'nhlbi-story-flow', title: 'How Blood Flows through the Heart', publisher: 'NHLBI, NIH', url: 'https://www.nhlbi.nih.gov/health/heart/blood-flow', accessed, topics: ['usual postnatal circulation']},
  {id: 'cdc-story-vsd', title: 'Ventricular Septal Defect', publisher: 'CDC', url: 'https://www.cdc.gov/heart-defects/about/ventricular-septal-defect.html', accessed, topics: ['vsd']},
];
export const usualSteps: StoryStep[] = [
  {title: 'Back from the body', text: 'Blood that has supplied the body returns to the right atrium, then the right ventricle. It has less oxygen.', route: 'right-in'},
  {title: 'On to the lungs', text: 'The right ventricle sends blood through the pulmonary artery to the lungs, where it picks up oxygen.', route: 'lungs-out'},
  {title: 'Back from the lungs', text: 'Blood carrying more oxygen returns through the pulmonary veins to the left atrium, then the left ventricle.', route: 'left-in'},
  {title: 'On to the body', text: 'The left ventricle sends blood through the aorta to the body. The journey repeats.', route: 'body-out'},
];
export const coarctationUsualSteps: StoryStep[] = [
  {title: 'Leaving the left ventricle', text: 'The left ventricle sends oxygen-rich blood into the aorta, the main artery to the body.', route: 'aorta'},
  {title: 'Branches to the head and arms', text: 'Branches from the aorta carry blood to the upper body. This map groups several branches together.', route: 'upper'},
  {title: 'Continuing to the lower body', text: 'The aorta continues downwards to supply the lower body. The return journey and the lung circulation are outside this focused map.', route: 'lower'},
];
export const conditionVisualStories: Record<string, ConditionVisualStory> = {
  vsd: {id: 'vsd', title: 'A VSD: an extra route', focus: 'An opening between the lower chambers',
    description: 'Usual routes remain: body to right atrium to right ventricle to lungs, and lungs to left atrium to left ventricle to body. An added arrow goes from the left to the right ventricle through the VSD, sending extra blood towards the lungs. This is a common pattern after birth, not every VSD.',
    steps: [
      {title: 'The usual routes are still there', text: 'The right ventricle sends blood to the lungs. The left ventricle sends blood to the body. A VSD adds an opening between these two lower chambers.', route: 'lungs-out'},
      {title: 'An extra route through the opening', text: 'In a common pattern after birth, some blood moves from the left ventricle across the VSD to the right ventricle. The purple arrow shows this added route.', route: 'opening'},
      {title: 'Some blood returns to the lungs', text: 'This can send extra blood towards the lungs. The effect depends on the opening and the rest of the circulation; arrow size does not measure flow.', route: 'lungs-out'},
    ], sourceIds: ['cdc-story-vsd', 'bhf-vsd'], accessed, review},
  coarctation: {id: 'coarctation', title: 'Coarctation: a narrowed route', focus: 'The main artery to the body',
    description: 'The left ventricle supplies the aorta. Branches lead to the head and arms. A narrowed segment of the aorta is shown after these branches, before blood continues to the lower body. This is a common location, not the only possible arrangement. Lung flow and return veins are omitted.',
    steps: [
      {title: 'Blood enters the aorta', text: 'The left ventricle sends oxygen-rich blood into the main artery to the body.', route: 'aorta'},
      {title: 'A part of the artery is narrower', text: 'The narrowing is commonly after the branches to the head and arms. The small gap marks a narrowed passage, not a complete blockage.', route: 'lower'},
      {title: 'The pump works against the narrowing', text: 'Blood may have difficulty reaching the lower body, while pressure before the narrowing may rise. This focused map leaves out the duct used before birth, which can be important in newborn care.', route: 'lower'},
    ], sourceIds: ['leeds-story-coa', 'bhf-coa'], accessed, review},
  'tetralogy-of-fallot': {id: 'tetralogy-of-fallot', title: 'Fallot: the routes work together', focus: 'A narrowed lung route and a shared entrance to the aorta',
    description: 'Blood returns from the body to the right atrium and ventricle. The route from the right ventricle to the lungs is narrowed. There is an opening between the ventricles; the aorta sits over that opening and can receive blood from both ventricles. Some blood with less oxygen can reach the body. A thicker right ventricular muscle is represented by a double outline. Flow varies.',
    steps: [
      {title: 'Less room on the way to the lungs', text: 'A narrowed route out of the right ventricle can reduce blood reaching the lungs to pick up oxygen. How narrow it is matters.', route: 'lungs-out'},
      {title: 'An opening and an aorta over it', text: 'There is an opening between the pumps. The aorta sits over it and can receive blood from both sides. This shared entrance is drawn below the pumps only to make the routes easier to follow.', route: 'shared'},
      {title: 'Blood with less oxygen can reach the body', text: 'Some blood from the right ventricle can enter the aorta instead of going to the lungs first. The purple body route represents blood with mixed oxygen levels.', route: 'body-out'},
      {title: 'Four differences, one circulation', text: 'The right ventricle’s muscle is also thicker, shown by a double outline. These four differences act together. This map cannot show how much oxygen an individual child has.', route: 'shared'},
    ], sourceIds: ['cdc-story-tof', 'bhf-tof'], accessed, review},
  transposition: {id: 'transposition', title: 'TGA: two loops need a connection', focus: 'The main arteries leave the opposite pumps',
    description: 'This shows d-TGA before repair. Body to right atrium to right ventricle to aorta to body is one loop. Lungs to left atrium to left ventricle to pulmonary artery to lungs is the other loop. A dashed two-way link between the atria illustrates a mixing connection. Such connections allow oxygen-rich blood to reach the body. Actual connections and oxygen levels vary.',
    steps: [
      {title: 'A loop back to the body', text: 'The aorta leaves the right ventricle. Blood returning from the body is sent back to the body without first going through the lungs.', route: 'body-out'},
      {title: 'A loop back to the lungs', text: 'The pulmonary artery leaves the left ventricle. Blood returning from the lungs is sent back to the lungs. These are parallel loops, rather than the usual single journey.', route: 'lungs-out'},
      {title: 'Connections allow mixing', text: 'An opening between the upper chambers is shown as one example. Connections between chambers or through the duct between arteries can allow mixing, helping oxygen-rich blood reach the body.', route: 'mixing'},
      {title: 'A newborn needs specialist care', text: 'The heart team supports mixing and plans treatment. This is d-TGA before repair; it does not describe every condition called transposition or a child’s circulation after an operation.', route: 'mixing'},
    ], sourceIds: ['cincinnati-story-tga', 'bhf-tga'], accessed, review},
};

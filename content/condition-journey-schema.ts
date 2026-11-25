/** Focus coordinates and paths are in the artwork's viewBox coordinate system. */
export type ConditionJourneyStep = {
  title: string;
  text: string;
  focus: [centreX: number, centreY: number, radiusX: number, radiusY: number];
  point?: [number, number];
  path?: string;
  note?: string;
};
export type ConditionJourney = {
  id: string;
  title: string;
  intro: string;
  image: string;
  viewBox: [number, number, number, number];
  imageAlt: string;
  credit: string;
  artworkUrl: string;
  licence: string;
  licenceUrl: string;
  adaptation: string;
  steps: ConditionJourneyStep[];
  caveat: string;
  sources: {title: string; publisher: string; url: string}[];
  checked: string;
  review: 'Independent clinical review pending';
};

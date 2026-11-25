import {journeysA} from './condition-journeys-a.ts';
import {journeysB} from './condition-journeys-b.ts';
import type {ConditionJourney} from './condition-journey-schema.ts';

export const allConditionJourneys: ConditionJourney[] = [...journeysA, ...journeysB];
export const conditionJourneys: Record<string, ConditionJourney> = Object.fromEntries(allConditionJourneys.map(journey => [journey.id, journey]));

export function journeyStep(journey: ConditionJourney, index: number) {
  const safe = Number.isFinite(index) ? Math.trunc(index) : 0;
  return journey.steps[Math.max(0, Math.min(journey.steps.length - 1, safe))];
}

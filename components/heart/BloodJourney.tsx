'use client';
import ConditionJourneyView from './ConditionJourneyView';
/** The introductory journey and TGA use the same story/connection contract. */
export default function BloodJourney({initialMode='usual'}:{initialMode?:'usual'|'tga'}){return <ConditionJourneyView articleId={initialMode==='tga'?'transposition':'usual'}/>;}

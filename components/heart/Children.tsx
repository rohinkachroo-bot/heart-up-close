'use client';
import EditorialCopy from './EditorialCopy';

import { useState, type ReactNode } from 'react';
import PageHeader from './PageHeader';
import {ChildHeartPulseGlyph, ChildKitPictogram} from './EditorialMotifs';
import {childSources} from '../../content/extra-sources';

const checks = [
  { question: 'An echo helps the team…', choices: ['See pictures of my heart', 'Read my thoughts'], explanation: 'An echo uses sound waves to make pictures of your heart. It cannot read your thoughts.' },
  { question: 'When a word feels confusing, I can…', choices: ['Ask someone to explain it', 'Keep every question to myself'], explanation: 'You can ask your grown-up or someone on your hospital team. Asking again is OK, too.' },
];
const equipment = [
  { id: 'echo' as const, name: 'Echo scanner', text: 'An echo is a heart scan. A person moves a small scanner over your chest with some gel. Sound waves make a picture of your heart on a screen. Ask the team to show you what will happen at your appointment. The gel can feel a bit cold and tickly, and the scan does not hurt.' },
  { id: 'ecg' as const, name: 'ECG stickers', text: 'An ECG records the tiny electrical signals that make your heart beat. Sticky patches connect to a machine. Taking the stickers off may feel like taking off a plaster. You can tell the team how it feels. It does not give you an electric shock and does not hurt while it records.' },
  { id: 'oximeter' as const, name: 'Oxygen sensor', text: 'A small sensor helps the team measure how much oxygen is in your blood. This test is called pulse oximetry. You can ask where the sensor will go and what the numbers mean. It goes gently on a finger, toe or foot with a soft red light and does not poke or pinch.' },
];
const feelings = ['Curious', 'Worried', 'Calm', 'Cross', 'A bit of everything', 'Not sure'];
const feelingPrompts: Record<string, string> = {
  'A bit of everything': '“Today I have mixed feelings. Can we talk about it?”',
  'Not sure': '“I’m not sure how I feel today. Can we talk about it?”',
};
const feelingSentence = (word: string) =>
  feelingPrompts[word] ?? `“Today I feel ${word.toLowerCase()}. Can we talk about it?”`;

export default function Children({heartStory,header}:{heartStory?:ReactNode;header?:ReactNode}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [feeling, setFeeling] = useState('');
  return <section className="children-area" aria-label="For children">
    {header??<PageHeader title="Hello, heart explorer." lead="Learn a little, ask a lot, and go at your own pace with your grown-up." section={<span>For children</span>}/>}
    {heartStory}
    <section className="panel child-heart" aria-labelledby="heart-start"><div className="child-heart-header"><ChildHeartPulseGlyph/><div><p className="eyebrow">Meet your heart</p><h2 id="heart-start">A busy little pump</h2></div></div><p>Your heart pumps blood around your body. Blood carries oxygen, which your body needs.</p><p>Some children are born with a heart that has a different shape or works differently. This is called a <strong><EditorialCopy text="congenital heart condition" limit={1}/></strong>. “Congenital” means you were born with it.</p><p>Your heart condition is only one part of who you are. You have your own favourite things, ideas and questions.</p></section>
    <section aria-labelledby="equipment-title" className="equipment-section"><p className="eyebrow">Get to know the kit</p><h2 id="equipment-title">What is that for?</h2><div className="equipment-grid">{equipment.map(item => <article className="equipment-card" key={item.name}><header><ChildKitPictogram kit={item.id}/><h3>{item.name}</h3></header><p><EditorialCopy text={item.text} limit={1}/></p></article>)}</div></section>
    <section className="panel learning-checks" aria-labelledby="checks-title"><p className="eyebrow">Have a little think</p><h2 id="checks-title">What do you think?</h2><p>Pick an idea. You can change your mind and try the other one.</p>{checks.map((check, index) => <fieldset key={check.question}><legend>{check.question}</legend><div className="check-options">{check.choices.map((choice, option) => <label className={answers[index] === option ? 'selected' : ''} key={choice}><input type="radio" name={`child-check-${index}`} checked={answers[index] === option} onChange={() => setAnswers({ ...answers, [index]: option })}/>{choice}</label>)}</div><div className="check-explanation" aria-live="polite">{answers[index] !== undefined && <p>{check.explanation}</p>}</div></fieldset>)}</section>
    <section className="panel feelings-panel" aria-labelledby="feelings-title"><p className="eyebrow">How are you feeling?</p><h2 id="feelings-title">There is room for every feeling.</h2><p>You might have more than one feeling, and it might change. Choose a word if you want to.</p><div className="feelings-options" role="group" aria-label="Choose a feeling">{feelings.map(word => <button key={word} type="button" className={feeling === word ? 'selected' : ''} aria-pressed={feeling === word} onClick={() => setFeeling(feeling === word ? '' : word)}>{word}</button>)}</div><div className="feeling-prompt" aria-live="polite">{feeling ? <p>You chose <strong>{feeling.toLowerCase()}</strong>. If you would like, tell a grown-up: {feelingSentence(feeling)} You do not have to find the perfect words.</p> : <p>There is no right feeling to choose. You can leave this blank.</p>}</div></section>
    <section className="child-questions" aria-labelledby="child-question-title"><h2 id="child-question-title">Your questions belong here.</h2><p>You could ask a grown-up to help you write one down:</p><ul><li>Can you show me what will happen?</li><li>Who can stay with me?</li><li>What might it feel like?</li><li>Can you explain that word again?</li></ul><p>If something feels uncomfortable or you are worried, tell a grown-up or someone on your team.</p></section>
    <aside className="child-parents-note" aria-labelledby="child-parents-title">
     <h2 id="child-parents-title">For parents and carers</h2>
     <p>Explore this page together with a child aged 6–10, taking one activity at a time and pausing whenever they want. Start with what they are curious about — their heart, the hospital kit, or their condition’s story — and write down any questions together to ask their heart team at their next appointment.</p>
    </aside>
    <details className="child-sources"><summary>For grown-ups: sources and review</summary><p>Original introductory learning text, based on the NHS pages below. Sources accessed 9 October 2026. Independent clinical review pending.</p><ul>{childSources.map(source=><li key={source.id}><a href={source.url} target="_blank" rel="noreferrer">{source.publisher}: {source.title}<span className="external" aria-hidden="true"> ↗</span><span className="sr-only"> (opens in a new tab)</span></a> — {source.topics.join('; ')}</li>)}</ul><p className="muted">This page is for learning together; your child’s team can explain their own tests and care.</p></details>
  </section>;
}

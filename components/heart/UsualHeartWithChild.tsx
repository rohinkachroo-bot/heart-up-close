'use client';
import EditorialCopy from './EditorialCopy';
import {useState} from 'react';
import {meetHeartSteps} from '../../content/child-heart-stories';
import FlowMap from './FlowMap';

export default function UsualHeartWithChild(){
 const [step,setStep]=useState(0);
 return <section className="guide-part" id="guide-understand">
  <h2>Follow the blood</h2>
  <p>Pick a step and follow the arrows around the heart, lungs and body.</p>
  <div className="usual-child-steps" role="group" aria-label="Choose a step">{meetHeartSteps.map((item,i)=><button type="button" aria-pressed={step===i} key={item.title} onClick={()=>setStep(i)}>{i+1}. {item.title}</button>)}</div>
  <p role="status"><EditorialCopy text={meetHeartSteps[step].text} limit={1}/></p>
  <FlowMap articleId="usual" step={step} childFriendly startPaused/>
 </section>;
}

'use client';
import EditorialCopy from './EditorialCopy';
import {useState} from 'react';
import {meetHeartSteps} from '../../content/child-heart-stories';
import FlowMap from './FlowMap';
import './child-heart-story.css';

export default function UsualHeartWithChild(){
 const [step,setStep]=useState(0);
 return <section className="guide-part" id="guide-understand">
  <h2>Follow the blood</h2>
  <p>Pick a step and follow the arrows around the heart, lungs and body.</p>
  <div className="usual-child-steps" role="group" aria-label="Choose a step">{meetHeartSteps.map((item,i)=><button type="button" aria-pressed={step===i} key={item.title} onClick={()=>setStep(i)}>{i+1}. {item.title}</button>)}</div>
  <p role="status"><EditorialCopy text={meetHeartSteps[step].text} limit={1}/></p>
  <FlowMap articleId="usual" step={step} childFriendly startPaused/>
  <div className="child-picture-key">
   <ul aria-label="Picture colour key">
    <li><span className="oxygen-lower" aria-hidden="true"/>Less oxygen</li>
    <li><span className="oxygen-higher" aria-hidden="true"/>More oxygen</li>
   </ul>
   <p>The bold arrows show the route. Blood is always red in real life.</p>
  </div>
 </section>;
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {usualSteps,tgaSteps,storyStep} from '../content/blood-story.ts';
test('usual blood story follows the postnatal route from lower body through both pumps',()=>{assert.deepEqual(usualSteps.map(s=>s.id),['ivc','ra','rv','pa','lungs','la','lv','aorta']);});
test('TGA explains both loops and the oxygen-rich left-heart route',()=>{assert.deepEqual(tgaSteps.slice(0,3).map(s=>s.id),usualSteps.slice(0,3).map(s=>s.id));assert.deepEqual(tgaSteps.map(s=>s.id),['ivc','ra','rv','aorta','body','la','lv','pa','loops']);assert.ok(tgaSteps.slice(0,5).every(s=>s.oxygen==='lower'));assert.ok(tgaSteps.slice(5,8).every(s=>s.oxygen==='higher'));assert.match(tgaSteps[7].text,/does not deliver it to the body/);});
test('usual story only marks higher oxygen from the lung visit onwards',()=>{assert.ok(usualSteps.slice(0,4).every(s=>s.oxygen==='lower'));assert.ok(usualSteps.slice(4).every(s=>s.oxygen==='higher'));});
test('each story has a readable caption and valid on-canvas marker; step bounds are safe',()=>{for(const s of [...usualSteps,...tgaSteps]){assert.ok(s.title.length&&s.text.length>35);assert.ok(s.point.every(n=>Number.isFinite(n)&&n>=0&&n<=782));}assert.equal(storyStep('usual',-1).id,'ivc');assert.equal(storyStep('tga',100).id,'loops');});

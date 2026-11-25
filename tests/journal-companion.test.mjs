import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import Module,{createRequire} from 'node:module';
import ts from 'typescript';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {initialFamilyState} from '../content/learning-state.ts';
const filename=resolve('components/heart/JournalCompanion.tsx'),req=createRequire(filename);
const compile=(file)=>ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
for(const extension of ['.ts','.tsx'])req.extensions[extension]=(child,file)=>child._compile(compile(file),file);
const compiledModule=new Module(filename);compiledModule.filename=filename;compiledModule.require=req;compiledModule._compile(compile(filename),filename);
const render=(props={})=>renderToStaticMarkup(createElement(compiledModule.exports.default,{state:structuredClone(initialFamilyState),saving:true,loaded:true,bookmarked:false,saveError:'',onSaveGuide:()=>{},onQuestion:()=>true,journalLink:createElement('a',{href:'/?view=prepare'},'Open Journal'),...props}));
test('disabled Journal exposes no saved personal context or question form',()=>{
 const state={...initialFamilyState,questions:[{id:'q',text:'Private question',note:'Private answer'}],bookmarks:['vsd'],appointments:[{id:'visit',label:'Private visit',date:'2099-01-01'}]};
 const html=render({state,saving:false});assert.ok(!html.includes('Private'));assert.ok(!html.includes('<textarea'));assert.ok(html.includes('Turn on device saving'));assert.ok(html.includes('Nothing you write is shared with us'));assert.match(render({saving:false,loaded:false}), /<button[^>]*disabled=""/);
});
test('next appointment excludes completed visits and question counts match their destinations',()=>{
 const state={...initialFamilyState,appointments:[{id:'old',label:'Completed visit',date:'2098-01-01',completed:true},{id:'later',label:'Later visit',date:'2099-03-01'},{id:'next',label:'Next visit',date:'2099-02-01'}],questions:[{id:'q1',text:'A',note:'',appointmentId:'next'},{id:'q2',text:'B',note:'',appointmentId:''}],bookmarks:['vsd']};
 const html=render({state});assert.ok(html.includes('Next visit'));assert.ok(!html.includes('Completed visit'));assert.ok(!html.includes('Later visit'));assert.ok(html.includes('1 question prepared'));assert.ok(html.includes('1 question waiting'));assert.ok(html.includes('Adds to <strong>Next visit</strong>'));
});
test('empty Journal and saved-guide states remain clear, including storage errors',()=>{
 const html=render({bookmarked:true,saveError:'Storage full'});assert.ok(html.includes('No upcoming appointment yet'));assert.ok(html.includes('Saved for you to assign to an appointment'));assert.match(html,/<button[^>]*disabled=""[^>]*>Guide saved/);assert.ok(html.includes('role="alert"'));assert.ok(html.includes('Storage full'));
});
test('visit-only questions appear in the companion without claiming they were saved to the device',()=>{
 const state={...initialFamilyState,questions:[{id:'draft',text:'What should we bring?',note:'Private answer',context:{articleId:'vsd'}}]};
 const html=render({state,saving:false,visitOnly:true,articleId:'vsd'});
 assert.match(html,/Questions from this guide[\s\S]*What should we bring\?/);
 assert.match(html,/Kept for this visit only/);
 assert.doesNotMatch(html,/Private answer|Only in this browser/);
});

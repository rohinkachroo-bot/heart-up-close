import test from 'node:test';
import assert from 'node:assert/strict';
import {googleCalendarUrl,appleCalendarFile} from '../content/appointment-calendar.ts';
const appointment={id:'visit-1',label:'Clinic & scan, next steps',date:'2026-12-31',summary:'Private answer',nextSteps:'Private plan',clarify:'Private question'};
test('Google Calendar gets an encoded title and a one-day event, with no Journal notes',()=>{
 const url=new URL(googleCalendarUrl(appointment));assert.equal(url.origin,'https://calendar.google.com');assert.equal(url.searchParams.get('text'),appointment.label);assert.equal(url.searchParams.get('dates'),'20261231/20270101');assert.equal(url.searchParams.get('action'),'TEMPLATE');assert.ok(!url.href.includes('Private'));assert.equal(url.searchParams.has('details'),false);
});
test('Apple Calendar file uses exclusive next-day end dates and standard CRLF lines',()=>{
 const file=appleCalendarFile(appointment,new Date('2026-10-12T19:00:00Z'));assert.ok(file.includes('DTSTART;VALUE=DATE:20261231\r\nDTEND;VALUE=DATE:20270101'));assert.ok(file.includes('DTSTAMP:20261012T190000Z'));assert.ok(file.endsWith('END:VCALENDAR\r\n'));assert.ok(!file.includes('Private'));assert.ok(!file.includes('BEGIN:VALARM'));
 const leap=appleCalendarFile({...appointment,date:'2028-02-29'});assert.ok(leap.includes('DTEND;VALUE=DATE:20280301'));
});
test('calendar export escapes injected lines and folds long Unicode titles safely',()=>{
 const title='🫀'.repeat(40)+'\nBEGIN:VALARM;A,B';const file=appleCalendarFile({...appointment,label:title});assert.equal(file.split('\r\n').filter(line=>line==='BEGIN:VALARM').length,0);for(const line of file.split('\r\n'))assert.ok(new TextEncoder().encode(line).length<=75);const unfolded=file.replaceAll('\r\n ','');assert.ok(unfolded.includes('🫀'.repeat(40)));assert.ok(unfolded.includes('\\nBEGIN:VALARM\\;A\\,B'));
});
test('invalid and missing calendar dates fail instead of exporting a wrong day',()=>{
 for(const date of ['', '2026-02-30','garbage']){assert.throws(()=>googleCalendarUrl({...appointment,date}));assert.throws(()=>appleCalendarFile({...appointment,date}));}
});

test('timed UK appointments export the correct summer/winter UTC hour and location, never notes',()=>{
 for(const [date,expected] of [['2026-07-10','20260710T080000Z/20260710T090000Z'],['2026-12-10','20261210T090000Z/20261210T100000Z']]){
  const a={...appointment,date,time:'09:00',location:'Clinic, London'};const url=new URL(googleCalendarUrl(a));assert.equal(url.searchParams.get('dates'),expected);assert.equal(url.searchParams.get('location'),a.location);const file=appleCalendarFile(a);assert.ok(file.includes('DTSTART:'+expected.split('/')[0]));assert.ok(file.includes('LOCATION:Clinic\\, London'));assert.ok(!file.includes('Private'));
 }
});
test('timed events roll over midnight and reject impossible UK clock-change times',()=>{
 const url=new URL(googleCalendarUrl({...appointment,time:'23:30'}));assert.equal(url.searchParams.get('dates'),'20261231T233000Z/20270101T003000Z');assert.throws(()=>appleCalendarFile({...appointment,date:'2026-03-29',time:'01:30'}));
});

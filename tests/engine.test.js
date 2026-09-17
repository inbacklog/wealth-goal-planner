'use strict';
const assert = require('node:assert/strict');
const E = require('../engine.js');
let count = 0;
function test(name, fn) {fn(); count++; console.log('PASS', name);}
function close(a, b, rel=1e-9) {assert.ok(Math.abs(a-b) <= rel*Math.max(1,Math.abs(b)), `${a} != ${b}`);}
const plan = changes => ({...E.DEFAULTS, ...changes});
function project(changes, months=120) {return E.simulate(plan(changes), {months, stopAtGoal:false});}

test('Already at target: zero months, no imaginary extra payments', () => {
 const r=E.simulate(plan({target:100, start:200})); assert.equal(r.months,0); assert.equal(r.balance,200); assert.equal(r.contributed,200);
});
test('Zero initial capital, no contributions: not reached', () => {
 const r=E.simulate(plan({start:0,contribution:0})); assert.equal(r.hitMonth,null); assert.equal(r.months,720); assert.equal(r.balance,0);
});
test('Zero return, monthly contributions', () => {const r=E.simulate(plan({target:16000,start:10000,contribution:500,returnRate:0})); assert.equal(r.hitMonth,12); assert.equal(r.growth,0);});
test('Effective annual return, not annual rate divided by 12', () => {close(project({start:10000,contribution:0,returnRate:10},12).balance,11000);});
test('Compound growth over ten years', () => {close(project({start:10000,contribution:0,returnRate:7}).balance,10000*1.07**10);});
test('Monthly annuity agrees with independent closed form', () => {const r=.07, q=(1+r)**(1/12)-1, n=180; close(project({start:50000,contribution:500,returnRate:7},n).balance,50000*(1+q)**n+500*((1+q)**n-1)/q);});
test('Annual payments at year end agree with annual annuity', () => {close(project({start:50000,contribution:5000,frequency:'yearly',returnRate:10},180).balance,50000*1.1**15+5000*(1.1**15-1)/.1);});
test('Annual payment is absent before month twelve', () => {assert.equal(project({start:0,contribution:6000,frequency:'yearly',returnRate:0},11).balance,0);});
test('Monthly/yearly toggle has a genuine timing difference', () => {assert.ok(project({contribution:500}).balance>project({contribution:6000,frequency:'yearly'}).balance);});
test('Monthly payment step-up begins in year two', () => {close(project({start:0,contribution:100,returnRate:0,increase:10},24).balance,2520);});
test('Annual payment step-up begins in year two', () => {close(project({start:0,contribution:1200,frequency:'yearly',returnRate:0,increase:10},24).balance,2520);});
test('Negative growth remains negative in output', () => {const r=project({start:10000,contribution:0,returnRate:-10},12); close(r.balance,9000); close(r.growth,-1000);});
test('Fees use multiplicative proportional drag', () => {close(project({start:10000,contribution:0,returnRate:10,fee:1},12).balance,10890);});
test('Inflation-adjusted target rises, not contributions', () => {const r=project({target:100000,realTarget:true,inflation:2},120);close(r.target,100000*1.02**10);close(r.realBalance,r.balance/1.02**10);});
test('Nominal goal is unaffected by inflation field', () => {assert.equal(project({target:100000,realTarget:false,inflation:15}).target,100000);});
test('Inverse with zero return', () => {const s=E.solveContribution(plan({target:16000,start:10000,returnRate:0,years:1}));close(s.amount,500);assert.ok(s.result.reached);});
test('Inverse respects annual payment frequency', () => {const s=E.solveContribution(plan({target:16000,start:10000,returnRate:0,years:1,frequency:'yearly'}));close(s.amount,6000);});
test('Inverse goal may be funded by initial capital alone', () => {const s=E.solveContribution(plan({target:11000,start:10000,returnRate:10,years:2}));assert.equal(s.amount,0);assert.equal(s.result.months,24);});
test('Inverse with losses tests deadline, not just first crossing', () => {const s=E.solveContribution(plan({target:10000,start:10000,returnRate:-10,years:5}));assert.ok(s.amount>0);assert.ok(s.result.reached);});
test('Inverse supports inflation and growing contributions', () => {const s=E.solveContribution(plan({realTarget:true,inflation:3,increase:2,fee:.4,years:18}));assert.ok(s.result.reached);assert.ok(s.result.balance-s.result.target<20);});
test('Negative contribution rejected', () => assert.throws(()=>E.simulate(plan({contribution:-1})),RangeError));
test('NaN / Infinity rejected', () => {assert.throws(()=>E.simulate(plan({returnRate:NaN})));assert.throws(()=>E.simulate(plan({target:Infinity})));});
test('Invalid frequency or coercible string rejected', () => {assert.throws(()=>E.simulate(plan({frequency:'weekly'})));assert.throws(()=>E.simulate(plan({start:'50000'})));});
test('Final partial year appears in annual export', () => {const r=E.simulate(plan({target:6500,start:0,contribution:500,returnRate:0}));assert.equal(E.annualRows(r).at(-1).month,13);});
test('Increasing contributions cannot delay a nominal goal with positive return', () => {const a=E.simulate(plan({contribution:200})),b=E.simulate(plan({contribution:700}));assert.ok(b.hitMonth<a.hitMonth);});
test('Increasing initial capital cannot delay a nominal goal', () => {const a=E.simulate(plan({start:10000})),b=E.simulate(plan({start:100000}));assert.ok(b.hitMonth<a.hitMonth);});
test('Scenario horizon cutoff is not called infinity', () => {const r=E.simulate(plan({target:1e9,start:1,contribution:0,returnRate:1,maxYears:1}));assert.equal(r.hitMonth,null);assert.equal(r.months,12);});
test('All extreme allowed inputs stay finite', () => {for(const ret of [-50,0,50])for(const freq of ['monthly','yearly']){const r=project({start:1e9,contribution:1e9,returnRate:ret,frequency:freq,fee:10,increase:20,inflation:15,realTarget:true},1200);assert.ok(Number.isFinite(r.balance));}});
// Seeded randomized independent closed-form & inverse checks.
let seed=424242; function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
test('200 randomized monthly/annual inverse checks', () => {
 for(let i=0;i<200;i++){
  const p=plan({target:50000+random()*950000,start:random()*50000,years:1+Math.floor(random()*40),returnRate:-10+random()*25,fee:random()*1.5,increase:random()*5,inflation:random()*5,realTarget:random()>.5,frequency:random()>.5?'monthly':'yearly'});
  const s=E.solveContribution(p); assert.ok(s.amount!==null); assert.ok(s.result.reached); if(s.amount>.01){const lower=E.simulate({...p,contribution:s.amount-.01},{stopAtGoal:false,months:p.years*12});assert.ok(lower.balance<s.goal*(1+1e-10));}
 }
});
console.log(`\n${count} tests passed (including 200 randomized cases).`);

import test from 'node:test';
import assert from 'node:assert/strict';
import { DATA, generateData, PERIODS, CHANNELS } from '../src/data.js';
import { aggregate, selectRows, group, divide, change, revenueLTV, simulate, brand, cohorts, boardBrief, toCSV, baselineChannels } from '../src/analytics.js';
const f={period:'q4',region:'all',channel:'all'};
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
const baseline=[{name:'A',spend:10000,acquired:100,ltv:1000,contributionLTV:400},{name:'B',spend:5000,acquired:100,ltv:800,contributionLTV:400}];
test('data is deterministic, complete and unique at its stated grain',()=>{
 assert.deepEqual(generateData(),DATA);assert.equal(DATA.length,1080);
 assert.equal(new Set(DATA.map(r=>[r.month,r.region,r.channel,r.segment].join('|'))).size,1080);
 assert.notDeepEqual(generateData(1),DATA);
 for(const r of DATA){assert.ok(r.sessions>=r.leads&&r.leads>=r.acquired);assert.ok(r.revenue>=r.grossContribution);assert.equal(r.revenue,r.orders*r.aov);}
});
test('known fixture aggregates ratios from totals and calculates contribution',()=>{
 const fixture=[{budget:120,spend:100,acquired:2,orders:3,revenue:300,grossContribution:120,leads:10,sessions:100,aov:100,retention:.5,margin:.4},{budget:100,spend:50,acquired:1,orders:2,revenue:200,grossContribution:80,leads:5,sessions:50,aov:100,retention:.5,margin:.4}];
 const a=aggregate(fixture);assert.equal(a.cac,50);assert.equal(a.contribution,50);close(a.mer,500/150);close(a.roi,1/3);assert.equal(a.conversion,.02);assert.equal(a.retention,.125);close(a.utilisation,150/220);
});
test('zero-denominator and empty aggregates remain undefined rather than Infinity or NaN',()=>{
 assert.equal(divide(1,0),null);assert.equal(divide(null,5),null);assert.equal(change(5,0),null);
 const a=aggregate([]);assert.equal(a.cac,null);assert.equal(a.ltvCac,null);assert.equal(a.contribution,0);
 for(const v of Object.values(a))assert.ok(v===null||Number.isFinite(v));
});
test('all period comparisons cover equal nonoverlapping months',()=>{
 for(const p of Object.values(PERIODS)){assert.equal(p.months.length,p.previous.length);assert.ok(!p.months.some(x=>p.previous.includes(x)));}
 assert.equal(selectRows({period:'year'}).length,540);
 assert.equal(selectRows(f).length,135);
 assert.equal(selectRows({...f,region:'Accra',channel:'Paid search'}).length,9);
 assert.ok(selectRows(f,true).every(r=>PERIODS.q3.months.includes(r.month)));
});
test('segment and channel totals reconcile to the executive overview',()=>{
 const a=aggregate(selectRows(f));for(const key of ['channel','region','segment']){
 const g=group(selectRows(f),key);for(const k of ['revenue','spend','acquired','grossContribution','contribution'])assert.equal(g.reduce((s,c)=>s+c[k],0),a[k]);}
});
test('12-month LTV is a finite retention sum including the first order',()=>{
 assert.equal(revenueLTV({aov:100,retention:0}),100);assert.equal(revenueLTV({aov:100,retention:1}),1200);close(revenueLTV({aov:100,retention:.5}),100*(1-.5**12)/(1-.5));
});
test('baseline simulation reproduces baseline customers and value exactly',()=>{
 const s=simulate(baseline,{budget:15000,weights:[2,1]});assert.equal(s.valid,true);close(s.acquired,200);close(s.revenue,180000);close(s.grossContribution,80000);close(s.contribution,65000);close(s.cac,75);
});
test('budget allocation conserves money for arbitrary nonnegative weights',()=>{
 for(let i=1;i<50;i++){const budget=i*137.37;const s=simulate(baseline,{budget,weights:[i,50-i]});close(s.channels.reduce((a,c)=>a+c.spend,0),budget);close(s.channels.reduce((a,c)=>a+c.allocation,0),1);}
});
test('diminishing returns reduce incremental acquisition versus a linear model',()=>{
 const low=simulate(baseline,{budget:30000,weights:[2,1],elasticity:.5});const linear=simulate(baseline,{budget:30000,weights:[2,1],elasticity:1});close(linear.acquired,400);close(low.acquired,200*Math.sqrt(2));assert.ok(low.acquired<linear.acquired);
});
test('zero budget and zero channel weight have financially meaningful outcomes',()=>{
 const zero=simulate(baseline,{budget:0,weights:[2,1]});assert.equal(zero.acquired,0);assert.equal(zero.contribution,0);assert.equal(zero.cac,null);assert.equal(zero.roi,null);
 const one=simulate(baseline,{budget:10000,weights:[1,0]});assert.equal(one.channels[1].spend,0);assert.equal(one.channels[1].acquired,0);assert.equal(one.channels[1].cac,null);
 assert.equal(simulate(baseline,{budget:10000,weights:[0,0]}).valid,false);
});
test('invalid simulation inputs are rejected',()=>{
 for(const options of [{budget:-1,weights:[1,1]},{budget:NaN,weights:[1,1]},{budget:10,weights:[-1,1]},{budget:10,weights:[1]},{budget:10,weights:[1,1],elasticity:0},{budget:10,weights:[1,1],valueFactor:-1}])assert.throws(()=>simulate(baseline,options),RangeError);
});
test('value assumption affects value, not acquisition count; efficiency affects acquisition',()=>{
 const a=simulate(baseline,{budget:15000,weights:[2,1]});const b=simulate(baseline,{budget:15000,weights:[2,1],valueFactor:.85});close(a.acquired,b.acquired);close(b.revenue,a.revenue*.85);
 const c=simulate(baseline,{budget:15000,weights:[2,1],efficiency:.85});close(c.acquired,a.acquired*.85);close(c.spend,a.spend);
});
test('real synthetic baselines reproduce the acquisition totals under every scope',()=>{
 for(const period of Object.keys(PERIODS))for(const region of ['all','Accra','Kumasi','Takoradi'])for(const channel of ['all',...CHANNELS.map(c=>c.name)]){
 const scope={period,region,channel},base=baselineChannels(scope),a=aggregate(selectRows(scope));const s=simulate(base,{budget:a.spend,weights:base.map(c=>c.spend)});close(s.acquired,a.acquired);close(s.spend,a.spend);assert.ok(Number.isFinite(s.contribution));}
});
test('brand ignores channel but respects period and market; counts use shared denominators',()=>{
 assert.deepEqual(brand(f),brand({...f,channel:'Creators'}));assert.equal(brand(f).n,5400);assert.equal(brand({...f,region:'Accra'}).n,1800);const b=brand(f);assert.ok(b.awareness>b.consideration&&b.consideration>b.preference);
});
test('cohort grid masks future observations and starts each cohort at 100%',()=>{
 const c=cohorts(f);assert.equal(c.length,6);assert.equal(c.at(-1).month,'2026-12');assert.equal(c.at(-1).values[0],1);assert.ok(c.at(-1).values.slice(1).every(v=>v===null));assert.ok(c[0].values.every(v=>v!==null));
});
test('board brief retains filters, disclosure and calculated totals',()=>{
 const scope={period:'dec',region:'Kumasi',channel:'Paid search'},brief=boardBrief(scope);assert.ok(brief.includes('SYNTHETIC'));assert.ok(brief.includes('December 2026 | Kumasi | Paid search'));assert.ok(brief.includes(aggregate(selectRows(scope)).revenue.toFixed(0)));assert.ok(brief.includes('not incremental ROAS'));
});
test('CSV escapes quotes and retains a stable header and row count',()=>{
 assert.equal(toCSV([{a:'hello,"world"',b:5}]),'"a","b"\n"hello,""world""","5"');assert.equal(toCSV(selectRows(f)).split('\n').length,136);assert.equal(toCSV([]),'');
});

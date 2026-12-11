import { CHANNELS, DATA, MONTHS, PERIODS, SURVEYS } from './data.js';
export const divide = (a,b) => !Number.isFinite(a)||!Number.isFinite(b)||b===0 ? null : a/b;
export const sum = (rows,key) => rows.reduce((a,r)=>a+r[key],0);
export function selectRows(filters={}, previous=false) {
  const {period='q4',region='all',channel='all'}=filters;
  const months=PERIODS[period][previous?'previous':'months'];
  return DATA.filter(r=>months.includes(r.month)&&(region==='all'||r.region===region)&&(channel==='all'||r.channel===channel));
}
export function revenueLTV(row) {
  // One expected order per retained month, over a finite 12-month horizon.
  return row.aov * Array.from({length:12},(_,i)=>row.retention**i).reduce((a,b)=>a+b,0);
}
export function aggregate(rows) {
  const totals=Object.fromEntries(['budget','spend','acquired','orders','revenue','grossContribution','leads','sessions'].map(k=>[k,sum(rows,k)]));
  const ltv=divide(rows.reduce((a,r)=>a+revenueLTV(r)*r.acquired,0),totals.acquired);
  const contributionLTV=divide(rows.reduce((a,r)=>a+revenueLTV(r)*r.margin*r.acquired,0),totals.acquired);
  return {...totals,cac:divide(totals.spend,totals.acquired),mer:divide(totals.revenue,totals.spend),contribution:totals.grossContribution-totals.spend,roi:divide(totals.grossContribution-totals.spend,totals.spend),utilisation:divide(totals.spend,totals.budget),conversion:divide(totals.acquired,totals.sessions),ltv,contributionLTV,ltvCac:divide(contributionLTV,divide(totals.spend,totals.acquired)),retention:divide(rows.reduce((a,r)=>a+r.retention**3*r.acquired,0),totals.acquired)};
}
export function group(rows,key) { return [...new Set(rows.map(r=>r[key]))].map(name=>({name,...aggregate(rows.filter(r=>r[key]===name))})); }
export function change(now,before) { return before===0||before===null||now===null?null:(now-before)/Math.abs(before); }
export function brand(filters,previous=false) {
  const months=PERIODS[filters.period][previous?'previous':'months'];
  const rows=SURVEYS.filter(r=>months.includes(r.month)&&(filters.region==='all'||r.region===filters.region));
  const n=sum(rows,'n');
  return {n,awareness:divide(sum(rows,'aware'),n),consideration:divide(sum(rows,'consider'),n),preference:divide(sum(rows,'prefer'),n)};
}
export function cohorts(filters) {
  const end=PERIODS[filters.period].months.at(-1), endIndex=MONTHS.indexOf(end);
  return MONTHS.slice(Math.max(0,endIndex-5),endIndex+1).map(month=>{
    const rows=DATA.filter(r=>r.month===month&&(filters.region==='all'||r.region===filters.region)&&(filters.channel==='all'||r.channel===filters.channel));
    const n=sum(rows,'acquired'), elapsed=endIndex-MONTHS.indexOf(month);
    return {month,n,values:Array.from({length:6},(_,age)=>age>elapsed?null:divide(rows.reduce((a,r)=>a+r.acquired*r.retention**age,0),n))};
  });
}
export function simulate(baselines, {budget,weights,elasticity=.72,valueFactor=1,efficiency=1}) {
  if (!Number.isFinite(budget)||budget<0||!Number.isFinite(elasticity)||elasticity<=0||elasticity>1||!Number.isFinite(valueFactor)||valueFactor<0||!Number.isFinite(efficiency)||efficiency<0) throw new RangeError('Invalid scenario assumptions');
  if (weights.length!==baselines.length||weights.some(w=>!Number.isFinite(w)||w<0)) throw new RangeError('Invalid channel weights');
  const weightTotal=weights.reduce((a,b)=>a+b,0);
  if (!weightTotal) return {valid:false,reason:'Set at least one allocation weight above zero.'};
  const channels=baselines.map((c,i)=>{
    const allocation=weights[i]/weightTotal, spend=budget*allocation;
    if (c.spend<=0||c.acquired<=0) throw new RangeError('A positive baseline is required');
    const acquired=c.acquired*(spend/c.spend)**elasticity*efficiency;
    const revenue=acquired*c.ltv*valueFactor, grossContribution=acquired*c.contributionLTV*valueFactor;
    return {name:c.name,allocation,spend,acquired,revenue,grossContribution,contribution:grossContribution-spend,cac:divide(spend,acquired)};
  });
  const totals=Object.fromEntries(['spend','acquired','revenue','grossContribution','contribution'].map(k=>[k,sum(channels,k)]));
  return {valid:true,channels,...totals,cac:divide(totals.spend,totals.acquired),roi:divide(totals.contribution,totals.spend)};
}
export function insights(rows,previousRows) {
  const a=aggregate(rows), p=aggregate(previousRows), by=group(rows,'channel').sort((a,b)=>b.ltvCac-a.ltvCac);
  const strongest=by[0],weakest=by.at(-1);
  return [
    {tag:'COMMERCIAL PERFORMANCE',title:`Revenue ${a.revenue>=p.revenue?'grew':'declined'} ${Math.abs(change(a.revenue,p.revenue)*100).toFixed(1)}%`,body:`Net contribution after marketing is GHS ${Math.round(a.contribution).toLocaleString('en-GB')}. Check the movement in margin alongside topline growth.`,tone:a.revenue>=p.revenue?'positive':'warning'},
    {tag:'INVESTMENT HYPOTHESIS',title:`Test incremental spend in ${strongest.name}`,body:`Its modelled contribution LTV:CAC is ${strongest.ltvCac.toFixed(1)}×. Test a small reallocation with a holdout; average efficiency does not prove marginal return.`,tone:'neutral'},
    {tag:'MEASUREMENT PRIORITY',title:by.length>1?`Investigate ${weakest.name}`:'Validate channel incrementality',body:`${weakest.name} has a blended CAC of GHS ${weakest.cac.toFixed(0)}. Review cohort quality and run an incrementality test before scaling.`,tone:'warning'}
  ];
}
export function boardBrief(filters) {
  const rows=selectRows(filters),a=aggregate(rows),p=aggregate(selectRows(filters,true));
  return `MARKETING COMMAND CENTRE\nSYNTHETIC PORTFOLIO DEMONSTRATION — NOT BUSINESS RESULTS\nPrepared by Nana Kwaku Normah Awuah, MCIM\n\nScope: ${PERIODS[filters.period].label} | ${filters.region} | ${filters.channel}\nComparison: ${PERIODS[filters.period].comparison}\nCurrency: GHS\n\nRevenue: ${a.revenue.toFixed(0)} (${(change(a.revenue,p.revenue)*100).toFixed(1)}% change)\nMarketing spend: ${a.spend.toFixed(0)}\nNet contribution after marketing: ${a.contribution.toFixed(0)}\nBlended CAC: ${a.cac.toFixed(2)}\nRevenue / marketing spend: ${a.mer.toFixed(2)}x\nBudget utilisation: ${(a.utilisation*100).toFixed(1)}%\n12-month contribution LTV:CAC (modelled): ${a.ltvCac.toFixed(2)}x\n\nDECISIONS TO CONSIDER\n${insights(rows,selectRows(filters,true)).map(i=>`${i.title}\n${i.body}`).join('\n\n')}\n\nLIMITATIONS\nAll inputs are invented and reproducible, including the brand survey. Revenue/spend is descriptive, not incremental ROAS. Contribution excludes fixed overheads and tax. LTV is a finite 12-month retention model, not realised lifetime value. No causal inference or validated forecasts are presented. Simulator scenarios must be exported separately.\n`;
}
export function toCSV(rows) {
  if(!rows.length) return '';
  const keys=Object.keys(rows[0]);
  const cell=v=>`"${String(v??'').replaceAll('"','""')}"`;
  return [keys.map(cell).join(','),...rows.map(row=>keys.map(k=>cell(row[k])).join(','))].join('\n');
}
export function baselineChannels(filters) { return group(selectRows(filters),'channel').sort((a,b)=>CHANNELS.findIndex(c=>c.name===a.name)-CHANNELS.findIndex(c=>c.name===b.name)); }

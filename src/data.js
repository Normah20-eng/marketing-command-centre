// All parameters below are invented for this portfolio. There are no imported records.
export const CHANNELS = [
  { name: 'Paid search', spend: 34000, cac: 105, aov: 230, retention: .86, color: '#183e36' },
  { name: 'Paid social', spend: 44000, cac: 140, aov: 210, retention: .80, color: '#53776a' },
  { name: 'Creators', spend: 22000, cac: 120, aov: 245, retention: .83, color: '#99b5a0' },
  { name: 'CRM & referrals', spend: 12000, cac: 65, aov: 250, retention: .92, color: '#bedc73' },
  { name: 'Partnerships', spend: 18000, cac: 110, aov: 270, retention: .88, color: '#e0c59a' }
];
export const REGIONS = [ {name:'Accra', share:.52, efficiency:1}, {name:'Kumasi', share:.31, efficiency:.91}, {name:'Takoradi', share:.17, efficiency:.95} ];
export const SEGMENTS = [ {name:'Everyday value', share:.45, value:.75, margin:.34}, {name:'Core households', share:.38, value:1, margin:.43}, {name:'Premium explorers', share:.17, value:1.65, margin:.51} ];
export const MONTHS = Array.from({length:24}, (_,i) => `${2025 + Math.floor(i/12)}-${String(i%12+1).padStart(2,'0')}`);
export const PERIODS = {
  q4: {label:'Q4 2026', months:MONTHS.slice(21,24), previous:MONTHS.slice(18,21), comparison:'Q3 2026'},
  q3: {label:'Q3 2026', months:MONTHS.slice(18,21), previous:MONTHS.slice(15,18), comparison:'Q2 2026'},
  year: {label:'Full year 2026', months:MONTHS.slice(12,24), previous:MONTHS.slice(0,12), comparison:'Full year 2025'},
  dec: {label:'December 2026', months:MONTHS.slice(23), previous:MONTHS.slice(22,23), comparison:'November 2026'}
};
function random(seed) { let x=seed>>>0; return () => {x=(Math.imul(1664525,x)+1013904223)>>>0; return x/4294967296;}; }
export function generateData(seed=20261211) {
  const rand=random(seed), rows=[];
  MONTHS.forEach((month,m) => REGIONS.forEach(r => CHANNELS.forEach((c,ci) => SEGMENTS.forEach(s => {
    const seasonal=1+Math.sin((m%12-2)*Math.PI/6)*.065+(m%12>=10?.16:0);
    const growth=1+m*.017;
    const budget=Math.round(c.spend*r.share*s.share*growth*seasonal);
    const spend=Math.round(budget*(.91+rand()*.17));
    // Paid social gets less efficient late in the synthetic timeline.
    const fatigue=ci===1?1+Math.max(0,m-17)*.045:1;
    const cac=c.cac*fatigue/(r.efficiency*(1+m*.004));
    const acquired=Math.max(1,Math.round(spend/cac*(.94+rand()*.12)));
    const aov=Math.round(c.aov*s.value*(.97+rand()*.06));
    const orders=Math.round(acquired*(2.15+(c.retention-.8)*8)*(1+m*.006));
    const revenue=orders*aov;
    const leads=acquired*(5+ci), sessions=leads*(8+ci);
    rows.push({month,region:r.name,channel:c.name,segment:s.name,budget,spend,acquired,aov,orders,revenue,grossContribution:Math.round(revenue*s.margin),leads,sessions,retention:c.retention,margin:s.margin});
  }))));
  return rows;
}
export const DATA = generateData();
export const SURVEYS = MONTHS.flatMap((month,m) => REGIONS.map((r,i) => {
  const n=600, awareness=.40+m*.008-i*.025, consideration=.24+m*.005-i*.018, preference=.12+m*.003-i*.008;
  return {month,region:r.name,n,aware:Math.round(n*awareness),consider:Math.round(n*consideration),prefer:Math.round(n*preference)};
}));

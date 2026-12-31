// Run: node check.mjs   Proves that everything the sample points at exists.
import fs from 'node:fs';
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const {areas,tour,brain,themes,state,screens}=new Function(read('data.js')+read('center.js')+read('brain.js')+read('screens.js')+';return {areas:CC_AREAS,tour:CC_TOUR,brain:BRAIN,themes:CC_THEMES,state:ccState,screens:SCREENS}')();
let bad=0;const ok=(t,name)=>{console.log(t?'ok  ':'FAIL',name);if(!t)bad++};
const tabs=areas.flatMap(a=>a.tabs.map(t=>t[0]));
ok(new Set(tabs).size===tabs.length,`${tabs.length} pages in ${areas.length} areas, no page listed twice`);
ok(tabs.every(t=>screens[t]),'every page has a screen');
ok(tour.every(([id])=>tabs.includes(id)),'every stop of the walk is a real page');
const css=read('center.css');ok(themes.every(([id])=>id==='rust'||css.includes(`data-theme=${id}]`)||css.includes(`data-theme="${id}"]`)),'every theme has its colors');
const ids=new Set(brain.all.map(n=>n.id??n[0]));ok(brain.L.every(l=>(Array.isArray(l)?l.slice(0,2):[l.a,l.b]).every(x=>ids.has(x)||ids.has(x?.id))),`${brain.L.length} links between ${ids.size} notes, none broken`);
const a=state(),b=state();ok(JSON.stringify(a)===JSON.stringify(b)&&a!==b,'every visitor starts from the same fresh copy');
process.exitCode=bad?1:0;

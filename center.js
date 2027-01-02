// The shell of the Command Center sample: the menu, the search box, the themes, the walk and the undo.
// Every screen lives in SCREENS (screens.js and brain.js). A screen gets the panel to draw in and the app, and may return a clean-up function.
const SCREENS={};
const ccAll=CC_AREAS.flatMap(a=>a.tabs.map(([id,name])=>({id,name,area:a})));

function commandCenter(root,{start='today'}={}){
 const s=ccState(),q=x=>root.querySelector(x);root.classList.add('ccw');let stop=null,here=null,lastInArea={},toastT;
 root.innerHTML=`<div class="cc" data-theme="rust"><div class="cc-h"><svg class="cc-r" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="6"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3.2"/><path d="M12 12L18.4 7"/></svg><b>Command Center</b><span>Made-up data: a student, a lemonade stand and a fern</span><button type="button" class="cc-b cc-st" data-cc="light"><i></i><span></span></button><button type="button" class="cc-b" data-cc="tour">Show me around</button><button type="button" class="cc-b" data-cc="jump"><span>Jump<span class="w1"> to anything</span></span><kbd>/</kbd></button><button type="button" class="cc-b cc-th" data-cc="theme"><i></i><span></span></button></div>
 <div class="cc-a" role="tablist" aria-label="Areas"></div><div class="cc-t" role="tablist" aria-label="Pages in this area"></div><div class="cc-p" role="tabpanel"></div><div class="cc-toast" role="status" hidden></div><button type="button" class="cc-b cc-more" data-cc="more" hidden></button>
 <div class="cc-w" hidden></div>
 <div class="cc-j" hidden><div role="dialog" aria-label="Jump to anything"><input type="search" role="combobox" aria-expanded="true" aria-controls="cc-jl" placeholder="Type a page, a note, a task or a company" aria-label="Jump to anything" autocomplete="off"><div class="cc-jl" id="cc-jl" role="listbox" aria-label="Matches"></div></div></div></div>`;
 const C=q('.cc'),P=q('.cc-p'),W=q('.cc-w'),J=q('.cc-j');
 const app={s,calm:()=>matchMedia('(prefers-reduced-motion:reduce)').matches,goto:null,
  // The button that was pressed goes away with the old page, so the focus moves to the new one.
  go(id,extra){const had=P.contains(document.activeElement);app.goto=extra||null;show(id);if(extra)app.unfold();if(had)ccFocus(P);up();if(extra)app.see?.()},
  // Every change goes through here: it is shown for a moment, on top of the screen so nothing moves, and written in the log, where it can be undone, newest first.
  did(text,back,area=here.area.name){s.mine.unshift([text,area,'Just now',back||null]);
   const t=q('.cc-toast');t.innerHTML=`<span>${text}</span>${back?'<button type="button" data-cc="undo">Undo</button>':''}`;t.hidden=true;const h=C.offsetHeight;t.style.marginTop=0;t.hidden=false;t.style.marginTop=h-C.offsetHeight+'px';hideLater();menu()},
  undo(){const row=s.mine.find(r=>r[3]);if(!row)return;row[3]();s.mine.splice(s.mine.indexOf(row),1);q('.cc-toast').hidden=true;if(here.id.startsWith('back-')&&!s.back.includes(here.name))show('archive');else app.redraw();ccFocus(P)},
  // Drawn again from the same data. What you had picked on the page stays picked.
  redraw(){const a=P.contains(document.activeElement)?document.activeElement.dataset:{};if(!P.again)return show(here.id,true);menu();P.again();if(a.do)[...P.querySelectorAll(`[data-do="${a.do}"]`)].find(x=>x.dataset.v===a.v)?.focus({preventScroll:true})},narrow:()=>C.clientWidth<=660,here:()=>here.id};
 // The message waits while somebody is pointing at it or has it in focus.
 const hideLater=()=>{const t=q('.cc-toast');clearTimeout(toastT);toastT=setTimeout(()=>t.matches(':hover,:focus-within')?hideLater():t.hidden=true,5200)};
 const waiting=()=>s.desk.length;
 // On a phone a screen shows its first part and a button for the rest, so the page around it stays short. Every screen starts folded again.
 // Pressing something in a screen, or moving into its hidden part with the keyboard, opens it, because the answer may be further down.
 const more=q('.cc-more');let open=false,folding=0;
 app.unfold=()=>{if(!open&&app.narrow()){open=true;fold()}};
 // Always measured unfolded. A folded screen measures a little shorter, and the two answers would take turns forever.
 const fold=()=>{folding=0;P.classList.remove('cut');const tall=app.narrow()&&P.scrollHeight>Math.max(290,Math.min(400,innerHeight*.47))+130;P.classList.toggle('cut',tall&&!open);if(tall&&!open)P.scrollTop=0;more.hidden=!tall;more.textContent=open?'Show less':'Show the rest'},later=()=>{folding||=requestAnimationFrame(fold)};
 new MutationObserver(later).observe(P,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open']});new ResizeObserver(later).observe(root);
 P.addEventListener('click',e=>{if(e.target.closest('button,a,input,select,summary,[role=button]'))app.unfold()},true);
 P.addEventListener('focusin',e=>{if(!P.classList.contains('cut')||e.target===P||!e.target.matches(':focus-visible'))return;const b=e.target.getBoundingClientRect();if(b.bottom-P.getBoundingClientRect().top+P.scrollTop>P.clientHeight-50){open=true;fold()}else P.scrollTop=0});
 // The light along the top edge, with its words in the header. Red: something broke. Amber: a person is needed, and Today lists it all. Green: neither.
 const light=()=>{const quiet=s.timers.some(t=>t[0]==='Read the plant sensor'&&t[3]!=='ok'),n=waiting()+s.crew.filter(c=>c.s==='blocked').length+(s.jars[0][4]?1:0)+ccAsked(s).length+ccLateTasks(s).length;
  const [k,say,to]=s.broke?['bad','The budget file is broken','money']:quiet?['bad','The plant sensor is quiet','health']:n?['warn',n===1?'1 thing needs you':n+' things need you','today']:['good','All clear',''];C.dataset.st=k;const b=q('.cc-st');b.dataset.to=to;b.disabled=!to;b.querySelector('span').textContent=say};
 const menu=()=>{const areas=[...CC_AREAS.slice(0,-1),...s.back.map(n=>({id:'back-'+n,name:n,tabs:[['back-'+n,n]]})),CC_AREAS.at(-1)];
  q('.cc-a').innerHTML=areas.map(a=>`<button type="button" role="tab" data-area="${a.id}" aria-selected="${a.id===here.area.id}" ${a.end?'class="cc-end"':''}>${a.name}${a.id==='desk'&&waiting()?`<i>${waiting()}</i>`:''}</button>`).join('');
  q('.cc-t').innerHTML=here.area.tabs.length>1?here.area.tabs.map(([id,n])=>`<button type="button" role="tab" data-tab="${id}" aria-selected="${id===(here.tab||here.id)}">${n}</button>`).join(''):'';q('.cc-t').hidden=here.area.tabs.length<2;
  // Keep the chosen area and page in view when the rows are wider than the screen.
  light();[q('.cc-a'),q('.cc-t')].forEach(r=>{const b=r.querySelector('[aria-selected=true]');if(b)r.scrollLeft=Math.max(0,b.offsetLeft-r.clientWidth/2+b.offsetWidth/2)})};
 function show(id,same){stop?.();stop=null;
  if(id.startsWith('back-')){const n=id.slice(5);here={id,name:n,area:{id,name:n,tabs:[[id,n]]}}}else if(id.startsWith('course-'))here={id,tab:'term',name:id.slice(7),area:CC_AREAS.find(a=>a.id==='academics')};else here=ccAll.find(t=>t.id===id);
  lastInArea[here.area.id]=here.tab||id;P.onclick=P.oninput=P.onchange=P.onkeydown=P.onsubmit=P.again=null;P.dataset.s=id;if(!same){P.innerHTML='';open=false}P.setAttribute('aria-label',here.name);menu();stop=(SCREENS[id]||(here.tab?SCREENS.course:SCREENS.parked))(P,app)||null;fold()}
 // ---- the walk ----
 let step=-1;// Each step brings the sample back into view. On a phone that means the page itself, because the menu would take half the screen.
 const top=(el=C)=>{const y=el.getBoundingClientRect().top;if(y<0||y>140)el.scrollIntoView({block:'start',behavior:app.calm()?'auto':'smooth'})};
 // A link at the end of a long page opens the new page at its beginning.
 const up=()=>{if(P.getBoundingClientRect().top<0)top(P)};
 const walk=n=>{step=n;if(n<0||n>=CC_TOUR.length){W.hidden=true;step=-1;q('[data-cc=tour]').focus({preventScroll:true});return}const [id,say]=CC_TOUR[n],t=ccAll.find(x=>x.id===id);show(id);app.unfold();W.hidden=false;
  W.innerHTML=`<p id="cc-say"><b>${n+1} of ${CC_TOUR.length}. ${t.area.name}${t.name===t.area.name?'':', '+t.name}.</b> ${say}</p><div>${n?'<button type="button" data-cc="back">Back</button>':''}<button type="button" class="on" data-cc="next" aria-describedby="cc-say">${n===CC_TOUR.length-1?'Done':'Next'}</button><button type="button" data-cc="end" aria-label="Stop the walk">✕</button></div>`;W.querySelector('.on').focus({preventScroll:true});top(app.narrow()?P:C)};
 // ---- jump to anything ----
 const spots=()=>[...ccAll.map(t=>[t.name===t.area.name?t.name:t.area.name+', '+t.name,'Page',()=>show(t.id)]),...BRAIN.all.map(n=>[n.t,'Note',()=>app.go('brain',n.id)]),...s.tasks.map(t=>[t.t,'Task',()=>show('tasks')]),...s.courses.map(c=>[c[0],'Class',()=>show('course-'+c[0])]),...s.jobs.map(j=>[j.n,'Company',()=>app.go('companies',j.n)]),...s.people.map(p=>[p[0],'Person',()=>app.go('network',p[0])]),...s.crew.map(c=>[c.n+', '+c.d.toLowerCase(),'Helper',()=>show('floor')]),...s.back.map(n=>[n,'Area',()=>show('back-'+n)]),...CC_THEMES.map(([i,n])=>[n+' theme','Theme',()=>theme(i)])];
 let hits=[],at=0;const paintJ=()=>{const v=J.querySelector('input').value.trim().toLowerCase(),w=v.split(/\s+/);hits=spots().filter(x=>w.every(k=>(x[0]+' '+x[1]).toLowerCase().includes(k))).slice(0,8);at=Math.min(at,Math.max(0,hits.length-1));J.querySelector('.cc-jl').innerHTML=hits.length?hits.map((h,i)=>`<button type="button" role="option" id="cc-hit${i}" aria-selected="${i===at}" tabindex="-1" data-hit="${i}" class="${i===at?'on':''}">${ccEsc(h[0])}<span>${h[1]}</span></button>`).join(''):'<p>Nothing by that name.</p>';const I=J.querySelector('input');hits.length?I.setAttribute('aria-activedescendant','cc-hit'+at):I.removeAttribute('aria-activedescendant')};
 const jump=o=>{J.hidden=!o;if(o){at=0;J.querySelector('input').placeholder=app.narrow()?'A page, note or task':'Type a page, a note, a task or a company';J.querySelector('input').value='';paintJ();J.querySelector('input').focus({preventScroll:true})}else q('[data-cc=jump]').focus({preventScroll:true})};
 const take=i=>{const h=hits[i];if(!h)return;J.hidden=true;h[2]();ccFocus(P);
  // A task or a helper is one line in a longer list: open the list there and mark it.
  const el=/Task|Helper/.test(h[1])&&[...P.querySelectorAll('.tk,.flr>div')].find(x=>x.textContent.includes(h[1]==='Task'?h[0]:h[0].split(',')[0]));
  if(el){app.unfold();el.classList.add('hit');el.scrollIntoView({block:app.narrow()?'center':'nearest',behavior:app.calm()?'auto':'smooth'})}else up();if(h[1]==='Note')app.see?.()};
 const theme=id=>{const n=CC_THEMES.find(t=>t[0]===id)[1];C.dataset.theme=id;q('.cc-th span').textContent=n;q('.cc-th').setAttribute('aria-label','Colors: '+n)};theme('rust');
 root.addEventListener('click',e=>{const a=e.target.closest('[data-area]'),t=e.target.closest('[data-tab]'),h=e.target.closest('[data-hit]'),c=e.target.closest('[data-cc]');
  if(a){const ar=CC_AREAS.find(x=>x.id===a.dataset.area);show(ar?lastInArea[ar.id]||ar.tabs[0][0]:a.dataset.area);q(`[data-area="${CSS.escape(a.dataset.area)}"]`)?.focus({preventScroll:true})}
  else if(t){show(t.dataset.tab);q(`[data-tab="${t.dataset.tab}"]`)?.focus({preventScroll:true})}
  else if(h)take(+h.dataset.hit);else if(e.target===J)jump(false);
  else if(c){const d=c.dataset.cc;if(d==='tour')walk(step<0?0:-1);if(d==='next')walk(step+1);if(d==='back')walk(step-1);if(d==='end')walk(-1);if(d==='jump')jump(true);if(d==='more'){open=!open;fold();if(open)ccFocus(P);else top()}if(d==='theme'){const i=CC_THEMES.findIndex(x=>x[0]===C.dataset.theme);theme(CC_THEMES[(i+1)%CC_THEMES.length][0])}if(d==='undo')app.undo();if(d==='light'&&c.dataset.to){show(c.dataset.to);const n=c.dataset.to==='today'&&P.querySelector('aside .card');if(n){app.unfold();n.focus({preventScroll:true});n.scrollIntoView({block:'center',behavior:app.calm()?'auto':'smooth'})}}}});
 // Arrow keys move along either row of tabs, as in any tab list.
 [q('.cc-a'),q('.cc-t')].forEach(r=>r.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const b=[...r.children],n=b[(b.indexOf(document.activeElement)+d+b.length)%b.length];n.click()}));
 J.addEventListener('input',()=>{at=0;paintJ()});J.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();at=(at+d+hits.length)%Math.max(1,hits.length);paintJ()}else if(e.key==='Enter'){e.preventDefault();take(at)}else if(e.key==='Escape'||e.key==='Tab'){e.preventDefault();e.stopPropagation();jump(false)}});
 // "/" opens the search box. On its own page it works right away, and inside another page only while the sample is in use.
 (root.classList.contains('full')?document:root).addEventListener('keydown',e=>{if(e.key==='/'&&!e.target.closest?.('textarea,select,input:not([type=checkbox]):not([type=range])')&&(d=>!d||d.contains(root))(document.querySelector('dialog[open]'))){e.preventDefault();top();jump(true)}});
 show(start);return app;
}

// Hand the keyboard to the page itself, without moving the screen.
const ccFocus=P=>{P.tabIndex=-1;P.focus({preventScroll:true})};

// Draw, then answer to anything marked data-do. After a change the panel is drawn again and the focus goes back where it was.
function ccWire(P,draw,acts){
 const run=(b,ev)=>{const {do:d,v}=b.dataset;if(acts[d]?.(v,b,ev)===false)return;draw();const n=[...P.querySelectorAll(`[data-do="${d}"]`)].find(x=>v==null||x.dataset.v===v);if(n)(n.matches('form')?n.querySelector('input'):n).focus({preventScroll:true});else ccFocus(P)};
 P.onclick=e=>{const b=e.target.closest('[data-do]');if(b&&!b.matches('input,select,textarea,form'))run(b,e)};
 P.onchange=e=>{const b=e.target.closest('input[type=checkbox][data-do],select[data-do]');if(b)run(b,e)};
 P.onsubmit=e=>{e.preventDefault();const f=e.target.closest('[data-do]');if(f)run(f,e)};P.again=draw;draw();
}

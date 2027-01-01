// Everything the sample shows. All of it is invented: a student who runs a lemonade stand and keeps a fern alive.
// The real one has the same nine areas and more pages. None of its data, names of people or files are in here.

// The menu. "end" pushes an area to the far right, the way System sits apart in the real one.
const CC_AREAS=[
 {id:'today',name:'Today',tabs:[['today','Today'],['week','Week'],['tasks','All tasks']]},
 {id:'academics',name:'Academics',tabs:[['term','This term'],['plan','Four-year plan'],['methods','Course skills'],['past','Past coursework'],['help','Resources']]},
 {id:'career',name:'Career',tabs:[['hub','Career hub'],['tracker','Tracker'],['companies','Companies'],['network','Network'],['prep','Interview prep'],['folio','Portfolio'],['learning','Learning']]},
 {id:'money',name:'Money',tabs:[['money','Overview'],['spending','Spending'],['shopping','Shopping'],['groceries','Groceries'],['forecast','Forecast']]},
 {id:'goals',name:'Goals',tabs:[['goals','Goals']]},
 {id:'desk',name:'Desk',tabs:[['review','Review'],['ideas','Ideas'],['emails','Email drafts']]},
 {id:'library',name:'Library',tabs:[['brain','Brain'],['map','System map'],['drive','Master drive'],['log','Build log'],['skills','Skills'],['archive','Archive']]},
 {id:'health',name:'Health',tabs:[['health','Overview'],['links','Relationships']]},
 {id:'system',name:'System',end:true,tabs:[['floor','System'],['brief','Morning brief'],['sources','Sources']]}];

const CC_THEMES=[['rust','Rust'],['daylight','Daylight'],['mocha','Mocha'],['rose','Rose Pine']];

// The guided walk: where to go, and one sentence on why it is worth a look.
const CC_TOUR=[
 ['today','One screen joins the calendar, the tasks, the deadlines and the health of the system. Tick something off.'],
 ['tracker','Every application and its stage. Press a stage to see only the moves that make sense next.'],
 ['floor','The helpers at work. Send the scout out. What it finds waits on the Desk until you say yes.'],
 ['review','The helpers leave their questions here. Answer one, then open the page it was about.'],
 ['brain','Everything written down, linked. Follow an example question through the notes.'],
 ['sources','Unplug something, like the sensor in the fern, then open the page that depends on it.'],
 ['log','Whatever you change shows up at the top of this list, and you can undo it from here.']];

// A fresh copy for every visitor, so whatever you change is gone when you reload.
const ccState=()=>({
 now:13.1,day:'Tuesday',synced:'4 minutes ago',
 events:[ // day 0 is Monday; hours are 24-hour numbers
  {d:0,a:10,b:11.25,t:'Economics',k:'class',x:'Room 118'},{d:0,a:13,b:14,t:'Case team',k:'work',x:'Survey questions'},{d:0,a:16,b:17,t:'Map making',k:'class',x:'Bring tracing paper'},
  {d:1,a:9.17,b:10.42,t:'Statistics',k:'class',x:'Room moved to 204'},{d:1,a:10.75,b:12,t:'Problem set 7',k:'work',x:'Two questions left'},{d:1,a:12.33,b:13.58,t:'Databases',k:'class',x:'Lab check-in'},{d:1,a:14,b:14.75,t:'Budget draft',k:'work',x:'Uses a 19-day-old count',old:1},{d:1,a:16,b:17,t:'Case team',k:'work',x:'Readout is Thursday'},{d:1,a:18.5,b:19.5,t:'Dinner',k:'life',x:'Something with rice'},
  {d:2,a:10,b:11.25,t:'Economics',k:'class',x:'Room 118'},{d:2,a:14,b:16,t:'Study room',k:'work',x:'Seats four'},{d:2,a:17,b:18.5,t:'Lemonade stand',k:'life',x:'Bring the change tin'},
  {d:3,a:9.17,b:10.42,t:'Statistics',k:'class',x:'Problem set 7 due',due:'ps7'},{d:3,a:12.33,b:13.58,t:'Databases',k:'class',x:'Joins'},{d:3,a:15,b:16,t:'Case readout',k:'due',x:'Five slides'},
  {d:4,a:9,b:10.5,t:'Kite design',k:'class',x:'Bring the frame'},{d:4,a:11,b:12,t:'Stand vote',k:'due',x:'The big umbrella'},{d:4,a:14,b:15,t:'Interview',k:'due',x:'Long Table Consulting'}],
 tasks:[
  {id:'draft',t:'Send the stand’s budget draft',b:'Today',w:'2:00 today',k:'Mine'},{id:'late',t:'Return the library book on kites',b:'Overdue',w:'Was due Sunday',k:'Mine'},
  {id:'two',t:'Find a second source for two survey figures',b:'This week',w:'Wednesday',k:'Mine'},{id:'ps7',t:'Finish problem set 7',b:'This week',w:'Thursday',k:'Course'},{id:'two2',t:'Rehearse the case readout',b:'This week',w:'Thursday',k:'Course'},
  {id:'brief',t:'Draw the harbor map',b:'Later',w:'Next Monday',k:'Course'},{id:'lead',t:'Reply to the case team lead',b:'Inbox',w:'No date yet',k:'Follow-up'},{id:'fern',t:'Move the fern away from the heater',b:'Inbox',w:'No date yet',k:'Mine'}].map(t=>({...t,x:false})),
 courses:[ // name, what is due, when, meeting time, color, the deadline's id
   ['Statistics','Problem set 7','Thursday','Tue and Thu, 9:10','#7fd0ff','ps7'],['Databases','Lab 5','next Tuesday','Tue and Thu, 12:20','#8fe3b0','lab'],['Economics','Quiz 3','next Wednesday','Mon and Wed, 10:00','#ffe27a','quiz'],['Map making','Harbor map','next Monday','Mon, 4:00','#ff9ec4','brief'],['Kite design','Prototype 2','in three weeks','Fri, 9:00','#c9b6ff','kite']],
 about:{ // the page of each class: room, what counts, what comes later, its note in the Brain
   Statistics:{r:'Room 204',w:[['Problem sets',30],['Midterm',30],['Final',40]],next:[['Problem set 8','in two weeks'],['Final','in five weeks']],note:'stats'},Databases:{r:'Lab 3',w:[['Labs',45],['Project',25],['Final',30]],next:[['Project plan','in two weeks'],['Final','in five weeks']],note:'db'},Economics:{r:'Room 118',w:[['Quizzes',35],['Midterm',30],['Final',35]],next:[['Quiz 4','in three weeks'],['Final','in six weeks']],note:'econ'},'Map making':{r:'Room 12',w:[['Maps',45],['Field notes',15],['Final map',40]],next:[['Second map','in three weeks'],['Final map','in five weeks']],note:'maps'},'Kite design':{r:'The roof',w:[['Prototypes',60],['Logbook',15],['Final flight',25]],next:[['Final flight','in six weeks, wind allowing']]}},
 audit:[{id:'a1',t:'Quiz 3 moved to next Wednesday',w:'The portal changed it at 7:15. Only one deadline matched, so it was applied.',done:true},{id:'a2',t:'Harbor map: Monday or Tuesday?',w:'The portal says Monday. The notes from class say Tuesday. Nothing changes until you pick.',ask:['Use Monday','Use Tuesday'],said:['Harbor map is due Monday','Harbor map is due Tuesday'],day:['next Monday','next Tuesday']}],
 plan:[ // term, courses; "need" is what has to come before
  ['Fall 1',['Accounting','Writing']],['Spring 1',['Calculus','Biology']],['Fall 2',['Microeconomics','Philosophy']],['Spring 2',['Statistics','Databases','Economics','Map making','Kite design']],['Fall 3',['Data models','Forecasting','Marketing']],['Spring 3',['Ethics']],['Fall 4',['Negotiation','Data systems']],['Spring 4',['Final project']]],
 need:{Statistics:['Calculus'],'Data models':['Databases'],Forecasting:['Statistics'],'Data systems':['Data models'],'Final project':['Forecasting','Data systems']},
 methods:[['Compare two averages','Statistics','Ask whether the gap is bigger than the noise. Look at the spread before the test.'],['Nearest neighbors','Databases','Find the five most similar rows and let them vote. Scale the columns first.'],['Sensitivity table','Economics','Change two inputs at once and read how far the answer moves.'],['Find the duplicate','Databases','Say what one row means, then count rows that break the promise.'],['Choose a scale','Map making','Decide what the reader has to find, then leave the rest off the map.'],['Test on later days','Statistics','Train on the past and score on the future. Never shuffle dates.']],
 past:[['Calculus','Spring 1','12 problem sets, 2 exams','Rates of change, in the forecast'],['Writing','Fall 1','4 essays','The shape of a one-page brief'],['Accounting','Fall 1','A full set of books','The stand’s budget'],['Biology','Spring 1','8 lab reports','Why the fern droops'],['Microeconomics','Fall 2','5 problem sets','What a price change does to a line of customers'],['Philosophy','Fall 2','3 papers','Naming the claim before arguing for it']],
 help:[['Writing center','Reads a draft in 45 minutes.','Before the kite logbook'],['Statistics help room','Open every evening until nine.','Problem set nights'],['Library research desk','Finds a second source.','When a figure has only one'],['Study rooms','Booked two days ahead.','Case team meetings'],['Career office','Runs practice interviews.','The week of an interview'],['Plant hospital','Repots for free.','The fern, twice a year']],
 prep:[{q:'A client asks where a number came from.',a:'Say which source, how old it is, and whether a second one agrees.',s:''},{q:'Your forecast lost to a plain average.',a:'Say so first. Then say what you kept, and what would have to be true for it to win.',s:''},{q:'Ferry crowds doubled in one week.',a:'Ask what changed in how they are counted before asking what changed in the crowd.',s:''},{q:'Two teammates want different answers on one slide.',a:'Write the one sentence both would sign, and put the rest in the notes.',s:''}],
 folio:[{t:'Umbrella comparison',k:'Spreadsheet',s:'Ready to show',w:'The sheet and one page on the choice are attached.'},{t:'Forecast test',k:'Code',s:'Ready to show',w:'It includes the part where the forecast loses.'},{t:'Late-night survey',k:'Team project',s:'Needs a yes',w:'Nora and Theo worked on it too, so it waits for them.'},{t:'Stand budget',k:'Spreadsheet',s:'Stays private',w:'It names customers who owe for lemonade.'}],
 jobs:[['Paper Boat Analytics','Data intern','Applied','Applied 9 days ago','Data',88],['Two Doors Realty','Acquisitions intern','Drafting','Closes in 3 days','Real estate',81,1],['Acorn & Oak Bank','Technology analyst','Found','Closes in 12 days','Technology',74],['Long Table Consulting','Summer analyst','Interview','Friday, 2:00','Consulting',90],['Ninth Row Sports','Research intern','Found','No closing date listed','Sports',79],['Marshmallow Cloud','Solutions intern','Applied','Applied 21 days ago','Technology',69,1]].map(j=>({n:j[0],r:j[1],s:j[2],w:j[3],k:j[4],fit:j[5],hot:j[6]||0})),
 found:[{n:'Left Sock Logistics',r:'Operations analyst',s:'Found',w:'Posted this morning',k:'Data',fit:83,hot:0,fresh:1},{n:'Slow Elevator Software',r:'Product intern',s:'Found',w:'Posted yesterday',k:'Technology',fit:77,hot:0,fresh:1}],
 firms:{'Paper Boat Analytics':'Small team that forecasts ferry crowds. Asks for one written example.','Two Doors Realty':'Buys corner buildings. The posting wants Excel and patience.','Acorn & Oak Bank':'Old bank, new data team. Posts early, answers late.','Long Table Consulting':'Eight people, one very long table.','Ninth Row Sports':'Counts things nobody else counts at games.','Marshmallow Cloud':'Storage company. No answer in three weeks, so follow up.','Left Sock Logistics':'Finds lost parcels. The data problem is real.','Slow Elevator Software':'Makes waiting feel shorter.'},
 people:[ // name, group, how far along, note
  ['Nora','Case team','Working together','Leads the case. Wants the answer first.'],['Theo','Case team','Working together','Built the survey.'],['Priya','Mentors','Talks monthly','Reads drafts on Sundays.'],['Marcus','Mentors','Met once','Works in research. Offered a second call.'],['Ines','Alumni','Wrote back','Hired two interns last year.'],['Caleb','Alumni','Not contacted','Same club, five years ago.'],['Yuki','Professors','Office hours','Likes a drawn picture first.'],['Omar','Professors','Not contacted','Teaches forecasting next fall.'],['Lena','Stand crew','Working together','Treasurer. Counts the jar.']],
 learn:[ // name, kind, how far, whether the proof is there
  ['Guided lab: a pipeline for lemons','Certificate','Done',1],['Spreadsheet models','Course','Done',1],['Query a big table','Course','Halfway'],['Presenting numbers','Workshop','Planned'],['Kite license, level 1','Certificate','Planned']],
 jars:[['The jar','Cash from the stand',26,'19 days ago',1],['The change tin','Coins for change',12,'2 days ago',0],['IOUs','Lena, twice',9,'Uncertain',0,1]],
 spend:[['Lemons',17,'Every week'],['Sugar',7,'Every other week'],['Cups',6,'One box'],['Sign paint',4,'Once'],['Unsorted',2,'Needs a name']],
 wants:[{n:'Big umbrella',p:24,s:'Considering',f:'Shade for three. Sales drop at noon.',a:'Takes most of what the stand has.',g:'umbrella'},{n:'Medium umbrella',p:15,s:'Considering',f:'Shade for two, easy to carry.',a:'Does the same job as the big one.',g:'umbrella'},{n:'Glass dispenser',p:18,s:'Wanted',f:'Looks good, pours fast.',a:'Heavy, and glass near children.'},{n:'Chalk sign',p:8,s:'Set aside',f:'Prices change daily.',a:'Rain.'}],
 grocery:[['Lemons','2 kg',1,'Counted last week'],['Sugar','1 kg',1,'Checked on the shelf'],['Mint','A bunch',0,'A guess'],['Cups','40',1,'Box is half full'],['Honey','1 jar',0,'A guess']],
 goals:[['Win the case readout',['Survey finished','Two sources for every figure','Slides rehearsed']],['Open a second stand',['Find a corner','Count the jar on time','Buy one umbrella, not two']],['Keep the fern alive',['Move it from the heater','Water on a schedule']]].map(([t,m],i)=>({t,m:m.map((x,j)=>({t:x,x:(i===0&&j===0)||(i===1&&j===0)}))})),
 scouted:{id:'scout',t:'Add two new postings to the Tracker?',w:'The scout just read 41 postings and kept two.',yes:'Add them',no:'Skip',min:1,to:'tracker',said:['Two postings added to the Tracker','Two postings skipped, and remembered']},
 desk:[{id:'date',t:'Problem set 7 moved to Friday?',w:'The course page now says Friday. Your list says Thursday.',yes:'Move it',no:'Keep Thursday',min:1,to:'course-Statistics',said:['Problem set 7 moved to Friday','Problem set 7 stays on Thursday']},{id:'count',t:'Use a 19-day-old count in the budget draft?',w:'The draft is due at 2:00 and the jar has not been counted.',yes:'Use it, with its age',no:'Ask Lena to count',min:2,to:'money',said:['The draft uses the old count, with its age','Lena was asked to count the jar']},{id:'mail',t:'The reply to the case lead is ready to read',w:'Three sentences. Saving it never sends it.',yes:'Looks good',no:'Rewrite it',min:2,to:'emails',said:['The reply was read and is ready','The reply goes back for a rewrite']}],
 answered:[],
 ideas:[{t:'Forecast tomorrow’s lemonade sales from the weather',s:'New',a:2},{t:'Text me when a source goes quiet',s:'New',a:4},{t:'Rank study rooms by noise',s:'New',a:26},{t:'Print the weekly review on one page',s:'Building',a:9},{t:'Let the fern send its own emails',s:'Dropped',a:30}],
 mails:[{to:'Nora, case team',sub:'Survey status before Thursday',body:'Hi Nora,\n\nFour of the six figures have two sources. The other two will be done by Wednesday night.\n\nThe deck is ready except for slide two.',st:'Draft'},{to:'Ines, alumni',sub:'Thank you, and one question',body:'Hi Ines,\n\nThank you for the call. You mentioned a reading list for new analysts. Could you send it when you have a minute?',st:'Draft'}],
 files:[['Case team',['Survey answers','Readout deck','Notes from Monday']],['Lemonade stand',['Stand budget','Price list','Umbrella comparison']],['Classes',['Statistics notes','Problem set 7','Harbor map sketch']],['Fern',['Watering log']]],star:new Set(['Readout deck']),
 log:[['Weekly review now closes finished tasks','Today','2 days ago'],['Old counts turn red after 14 days','Money','4 days ago'],['Tracker sorts by fit, stage or name','Career','5 days ago'],['A second copy of a file is skipped','System','6 days ago'],['Fern readings keep their gaps','Health','9 days ago']],mine:[],
 heat:[['Today','213002131200312200313'],['Career','102200012100022310012'],['Money','010100100000101020021'],['Library','331001220013310021302'],['Health','001000010001000100000'],['System','120300411020222010423']],
 skills:[['Weekly review','Closes what is done and moves what is not.','Editor'],['Check a slide against its source','Follows every number back to the sheet it came from.','Editor'],['Find roles','Reads postings, keeps the ones that fit, explains why.','Scout'],['Prepare for an exam','One question at a time, from the course files.','Tutor'],['File new documents','Puts each file where it belongs and says where.','Clerk'],['Water the fern','Adds a reminder when the soil runs dry.','Gardener']],
 parked:[['Kite club','Quiet until summer. Its notes are kept.'],['Chess ladder','The season is over. The final table is kept.']],back:[],
 fern:(()=>{let s=9;const r=()=>(s=s*16807%2147483647)/2147483647;return Array.from({length:30},(_,i)=>{const water=i%6,soil=Math.round(72-water*8+r()*6),light=+(2.4+5.2*r()).toFixed(1);return i===11||i===12||i===22?null:{soil,light,leaf:Math.max(0,Math.round(light/3-1+r()*1.4))}})})(),
 crew:[{id:'scout',n:'Scout',d:'Reads job postings',s:'idle',c:'#7fd0ff'},{id:'clerk',n:'Clerk',d:'Files documents',s:'working',c:'#8fe3b0',t:'Filing three notes from Monday'},{id:'tutor',n:'Tutor',d:'Writes practice questions',s:'blocked',c:'#ffe27a',t:'Needs an answer',q:'Chapter 6 or chapter 7 first?',o:['Chapter 6','Chapter 7']},{id:'gardener',n:'Gardener',d:'Watches the fern',s:'idle',c:'#ff9ec4'},{id:'editor',n:'Editor',d:'Checks slides against sources',s:'idle',c:'#c9b6ff'}],
 timers:[['Morning brief','7:00 every day','7:04 today','ok'],['Read the calendar','Every 15 minutes','4 minutes ago','ok'],['Read the plant sensor','7:00 every day','7:02 today','ok'],['Copy everything','Every two hours','1 hour ago','ok'],['Count the jar','Once a week, by hand','19 days ago','late']]
});

// The Brain: notes, the links between them, and three example questions with the path each answer takes.
const BRAIN=(()=>{
 const N=[
 // id, title, kind, text
 ['case','Case team','Project','Four people, one client question: should a grocery chain open late? First readout is Thursday.'],
 ['survey','Market survey','Project','Six figures on late-night shopping. Four have two sources. Two still have one.'],
 ['two','Two sources per figure','Rule','A number that goes on a slide needs two places that agree. One source is a lead.'],
 ['census','Census tables','Source','Population by age and tract. Checked every ten years, estimated in between.'],
 ['foot','Foot traffic counts','Source','Hourly counts from one door. Good for shape, weak for size.'],
 ['lead','Case team lead','Person','Wants the answer first and the method second.'],
 ['deck','Readout deck','Project','Five slides. The second one still waits for the survey.'],
 ['one','One claim per slide','Rule','If a slide needs the word “also”, it is two slides.'],
 ['stats','Statistics','Class','Sampling, tests and regression. Problem set 7 is due Thursday.'],
 ['ps7','Problem set 7','Class','Confidence intervals. Question 4 uses the same trick as the forecast test.'],
 ['base','Beat the simple average first','Rule','Try the plain average first. The model goes on the page once it does better.'],
 ['model','Forecast model','Project','Missed by more than the plain average on 20 test days.'],
 ['hide','Keep the model off the home page','Decision','Decided in week 6. It goes back when it beats the average on new days.'],
 ['test','Test on later days only','Rule','Train on the past, score on the future. Never shuffle dates.'],
 ['watch','Plant sensor','Source','Reports every morning. When it does not, the page says “No reading”.'],
 ['zero','Empty is not zero','Rule','If the sensor is quiet, the day stays blank. Somebody once watered the fern twice.'],
 ['fresh','Show the age of every figure','Rule','The date goes next to the number. An old count is how we bought twice the lemons we needed.'],
 ['home','Home page','Project','Shows today, what is late and what changed.'],
 ['bank','Jar count','Source','Counted by hand, so it goes stale. The last count is 19 days old.'],
 ['budget','Stand budget','Project','Lemons, sugar and cups for one summer of lemonade.'],
 ['draft','Budget draft','Project','Due to the treasurer today. Uses the old jar count.'],
 ['treas','Stand treasurer','Person','Needs the draft before the Friday vote.'],
 ['vote','Friday vote','Project','The crew decides on the big umbrella.'],
 ['flag','Flag anything over 14 days','Decision','Old counts turn red, with their age beside them.'],
 ['db','Databases','Class','Joins, keys and why duplicates happen. Lab check-in today.'],
 ['key','One row, one thing','Rule','Say what a row means before you count rows.'],
 ['dup','Same file, twice','Decision','A second copy is recognized by its fingerprint and skipped.'],
 ['jobs','Job tracker','Project','Every application, its stage and the next step.'],
 ['desc','Posting links','Source','The link to each job post, checked often because posts disappear.'],
 ['cv','Résumé versions','Project','Four versions of the same facts, ordered for four kinds of role.'],
 ['int','Interview notes','Project','Questions that came up, and the project that answers each.'],
 ['ment','Mentor','Person','Reads drafts on Sundays. Prefers one page.'],
 ['cal','Calendar','Source','The only place a time is allowed to live.'],
 ['week','Weekly review','Decision','Sunday evening: close what is done, move what is not.'],
 ['maps','Map making','Class','Harbor map due Monday.'],
 ['brief','Harbor map','Class','Docks, depth and the ferry line. One page.'],
 ['econ','Economics','Class','Elasticity shows up again in the market survey.'],
 ['price','Price sensitivity','Class','Late shoppers care less about price. One study, so it is a lead.'],
 ['col','Two edits collide','Decision','The second save is stopped. Nothing gets overwritten, and you reload before trying again.'],
 ['back','Copy before every save','Rule','There is always a version to go back to.'],
 ['prof','Statistics professor','Person','Office hours Tuesday. Likes a drawn picture first.'],
 ['room','Study room','Project','Booked for Wednesday, seats four.'],
 ['photo','Photo walk list','Project','Corners of the city worth going back to at sunset.'],
 ['menu','Dinner list','Project','Five dishes that work on a weeknight.']];
 const L='case-survey case-deck case-lead case-room survey-two survey-census survey-foot survey-price survey-econ deck-one deck-survey deck-lead stats-ps7 stats-prof stats-test ps7-prof ps7-model model-base model-test model-watch model-hide hide-base hide-home watch-zero watch-home zero-fresh zero-budget fresh-home fresh-flag bank-budget bank-flag bank-fresh budget-draft budget-treas draft-treas draft-vote draft-bank vote-treas flag-home db-key db-dup key-dup key-survey dup-bank dup-jobs jobs-desc jobs-cv jobs-int jobs-home cv-ment int-ment int-case cv-int cal-home cal-week cal-room week-home week-jobs week-menu maps-brief brief-one econ-price price-two col-back col-home col-jobs back-db foot-census photo-week lead-room ps7-room'.split(' ').map(s=>s.split('-'));
 const by=Object.fromEntries(N.map(n=>[n[0],{id:n[0],t:n[1],k:n[2],x:n[3],to:[]}]));L.forEach(([a,b])=>{by[a].to.push(b);by[b].to.push(a)});
 const ASK=[
 {q:'What do I need for Thursday?',path:['case','deck','survey','two','ps7'],a:'Two things are due. The case readout still waits on the market survey, where two of the six figures have only one source. Your own rule asks for two, so fix those first. Problem set 7 is due the same day.',use:['case','survey','two','ps7']},
 {q:'Why is the forecast hidden?',path:['model','test','base','hide','home'],a:'Because it lost. On 20 later days it missed by more than the plain average, and you decided in week 6 that a model has to beat the average before it goes on the home page.',use:['model','base','hide']},
 {q:'What breaks if nobody counts the jar?',path:['bank','fresh','flag','budget','draft','treas'],a:'The stand budget. The last count is 19 days old, so it is flagged. The draft due to the treasurer today uses that count, and the vote is Friday.',use:['bank','flag','draft','vote']}];
 return {by,L,ASK,all:N.map(n=>by[n[0]])}
})();
const NOTE_COLORS={Project:'var(--n1)',Class:'var(--n2)',Source:'var(--n3)',Rule:'var(--n4)',Decision:'var(--n5)',Person:'var(--n6)'};

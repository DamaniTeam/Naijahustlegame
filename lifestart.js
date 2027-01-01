/* Naija Hustle — life start: your own age, where you are in life, and your life goals.
   Creation flow: Who you are (name, AGE, looks) → city → home → WHERE ARE YOU IN LIFE? → (school/job/business
   details) → WHAT MATTERS TO YOU? (1 main goal + up to 2 others) → play.
   Starting partway sets the same fields the game itself sets when you earn them (G.crs/G.lvl/G.deg/G.nysc,
   G.job/G.rank, G.trade/G.shop…), so every existing system carries on from there. */
const LS=(()=>{
const MIN=16,MAX=70;
const esc2=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const nm=n=>"₦"+Math.round(n).toLocaleString("en-NG");
const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
/* money your parents sent to furnish your place (G.furG, unspent, for a week) does not count toward money goals */
const wealth=()=>(G.cash||0)+((G.bank&&G.bank.bal)||0)-(G.furG||0);
const S=h=>{selEl.innerHTML=h;selEl.scrollTop=0};
const btn=(id,title,sub,on,dis)=>'<button class="a pth" id="'+id+'" '+(dis?"disabled":'onclick="'+on+'"')+'><b>'+title+"</b>"+(sub?"<small>"+sub+"</small>":"")+"</button>";
const back=on=>'<button class="a" onclick="'+on+'">← Back</button>';
const ageNow=()=>typeof age==="function"?age():17;

/* ---------- starting money that fits the life you've lived ---------- */
function savings(kind,a){const y=Math.max(0,a-(kind==="work"?18:kind==="biz"?20:22));
 return Math.min(kind==="biz"?900000:600000,Math.round(y*(kind==="work"?14000:kind==="biz"?22000:6000)/1000)*1000)}
function bankIt(v){if(v<=0)return;G.bank=G.bank||{acct:0,bal:0,loan:null,cs:0};G.bank.acct=1;G.bank.bal=(G.bank.bal||0)+v}
const silent=k=>{G.ms=G.ms||{};G.ms[k]=1};

/* ---------- WHERE ARE YOU IN LIFE? ---------- */
function stageUI(){const a=ageNow(),f=(G.nm||"").split(" ")[0];
 S("<h3>🧭 Where are you in life, "+esc2(f)+"?</h3><p>You're <b>"+a+"</b>, living in "+rg().a+". Start your story from wherever you are right now.</p>"+
  btn("st_jamb","📝 Getting ready for JAMB","Fresh from secondary school (or going back). Write JAMB, then university, polytechnic or another road.","pickJamb()",a>45)+
  btn("st_stu","🎓 Already in university or polytechnic","Choose your school, course and level. Your fees for this session are still due.","LS.stuUI()",a<17)+
  btn("st_grad","📜 I've graduated","Degree or HND in hand. NYSC done, or still ahead of you.","LS.gradUI()",a<20)+
  btn("st_work","💼 I'm working","Already employed, with "+(a>=22?"some experience and savings":"a little experience")+".","LS.workUI()",a<18)+
  btn("st_biz","🚀 I run my own business","A startup, a fashion label, a film studio, acting, or a trade.","LS.bizUI()",a<20)+
  btn("st_pol","🏛️ I'm in politics","Grassroots, or already elected. Climb from Councillor to Governor.","LS.polUI()",a<18)+
  btn("path_other","🧭 Something else","Learn a trade, code, create content, make music, start a brand or start working now.","CAREERS.otherUI()")+
  (a<17?"<p style='font-size:12px'>At "+a+" you can start with JAMB or another road. University starts from 17.</p>":"")+
  '<button class="a" onclick="homeUI()">← Change where you live</button>')}

/* already a student */
let pk={};
function stuUI(){const L=CAREERS.UNIS[G.rg]||CAREERS.UNIS.lagos;
 S("<h3>🎓 Which school?</h3><p>Schools in "+rg().n+".</p>"+L.map((u,i)=>btn("su_"+i,u.n,u.t+" · "+u.w,"LS.stuUni("+i+")")).join("")+
  btn("su_poly","🏫 Polytechnic: "+COURSES.poly.n,"HND · "+COURSES.poly.y+" levels","LS.stuCourse('poly')")+back("pick()"))}
function stuUni(i){pk={u:(CAREERS.UNIS[G.rg]||CAREERS.UNIS.lagos)[i]};const u=pk.u;
 S("<h3>📚 Your course at "+esc2(u.s)+"</h3>"+u.courses.filter(k=>COURSES[k]).map(k=>btn("sc_"+k,COURSES[k].n,COURSES[k].d+" · "+COURSES[k].y+" levels · "+nm(CAREERS.fee(u,k))+" per session","LS.stuCourse('"+k+"')")).join("")+back("LS.stuUI()"))}
function stuCourse(k){pk.k=k;if(k==="poly")pk.u=null;const C=COURSES[k],a=ageNow(),mx=Math.max(1,Math.min(C.y,a-16));
 S("<h3>📈 Which level are you in?</h3><p>"+C.n+(pk.u?" at "+esc2(pk.u.s):"")+". At "+a+" you can be up to "+mx+"00 level.</p>"+
  Array.from({length:C.y},(_,i)=>i+1).map(l=>btn("sl_"+l,l+"00 level",l===1?"Just admitted":l===C.y?"Final year":"",l<=mx?"LS.stuGo("+l+")":"",l>mx)).join("")+back(pk.u?"LS.stuUni("+(CAREERS.UNIS[G.rg]||CAREERS.UNIS.lagos).indexOf(pk.u)+")":"LS.stuUI()"))}
function stuGo(l){const k=pk.k,C=COURSES[k],u=pk.u;G.crs=k;G.want=k;G.lvl=l;G.lp=0;G.paid=0;
 if(u){G.uni=u.s;G.fee=CAREERS.fee(u,k);G.jamb=Math.min(400,CAREERS.cut(u,k)+rint(5,45))}else G.jamb=Math.min(400,C.j+rint(5,40));
 silent("jamb");G.smStart=1;G.sm=Math.min(100,(G.sm||40)+(l-1)*4);
 G.startTip="You're a "+l+"00 level "+C.n+" student"+(u?" at "+u.s:"")+". Pay this session's fees at the Campus Admissions desk, then attend lectures and write your exams.";
 goals(()=>choosePath(k==="poly"?"poly":"uni"))}

/* already graduated */
function gradUI(){const a=ageNow();
 S("<h3>📜 What did you study?</h3>"+Object.keys(COURSES).map(k=>btn("gc_"+k,COURSES[k].n,COURSES[k].d,"LS.gradCourse('"+k+"')")).join("")+back("pick()"))}
function gradCourse(k){pk={k};const a=ageNow();
 S("<h3>🇳🇬 NYSC</h3><p>"+COURSES[k].d+" in "+COURSES[k].n+".</p>"+
  btn("gn_0","Not yet","Register for camp at the Campus Admissions desk, then serve at your PPA.","LS.gradGo(0)")+
  btn("gn_2","Done: certificate in hand","Ready for jobs that need NYSC.","LS.gradGo(2)",a<21)+back("LS.gradUI()"))}
function gradGo(n){const k=pk.k,C=COURSES[k],a=ageNow();G.crs=k;G.want=k;G.lvl=C.y+1;G.lp=0;G.paid=0;G.deg=C.d;G.nysc=n;G.jamb=Math.min(400,C.j+rint(5,40));
 ["jamb","grad"].concat(n===2?["nysc"]:[]).forEach(silent);G.sm=Math.min(100,(G.sm||40)+15);bankIt(savings("grad",a));
 G.startTip="You graduated with your "+C.d+" in "+C.n+". "+(n===2?"With NYSC done, apply for jobs at the Office, Bank and other buildings.":"Next: register for NYSC camp at the Campus Admissions desk.");
 goals(()=>choosePath("uni"))}

/* already working */
function workUI(){const a=ageNow();
 S("<h3>💼 Your education</h3><p>It decides which jobs you can hold.</p>"+
  btn("we_none","No degree","Secondary school certificate, maybe some courses.","LS.workEdu('')")+
  (a>=21?Object.keys(COURSES).map(k=>btn("we_"+k,COURSES[k].d+" in "+COURSES[k].n,"With NYSC done","LS.workEdu('"+k+"')")).join(""):"<p style='font-size:12px'>Graduate jobs open from age 21.</p>")+back("pick()"))}
function workEdu(k){pk={k};const a=ageNow(),save={crs:G.crs,deg:G.deg,nysc:G.nysc,lvl:G.lvl};
 if(k){G.crs=k;G.deg=COURSES[k].d;G.nysc=2;G.lvl=COURSES[k].y+1}else{G.crs=null;G.deg=null;G.nysc=0}
 const ks=Object.keys(JOBS).filter(j=>{const J=JOBS[j];if(J.rg&&J.rg!==G.rg)return false;if(j==="remote"||j==="dev"||j==="labasst"||j==="intern"||j==="dj")return false;try{return !!J.ok()}catch(e){return false}});
 Object.assign(G,save);
 S("<h3>🧑🏾‍💼 Your job</h3><p>"+(k?COURSES[k].d+" in "+COURSES[k].n:"No degree")+". Jobs you can hold in "+rg().n+":</p>"+ks.map(j=>btn("wj_"+j,JOBS[j].n,nm(JOBS[j].p)+" per shift"+(JOBS[j].at?" · at the "+CAREERS.where(j):""),"LS.workGo('"+j+"')")).join("")+back("LS.workUI()"))}
function workGo(j){const k=pk.k,a=ageNow(),yrs=Math.max(0,a-(k?23:18));
 if(k){G.crs=k;G.want=k;G.deg=COURSES[k].d;G.nysc=2;G.lvl=COURSES[k].y+1;G.jamb=Math.min(400,COURSES[k].j+rint(5,40));["jamb","grad","nysc"].forEach(silent)}
 if(j==="guard"||j==="trainer"||j==="bouncer"||j==="loader")G.fit=Math.max(G.fit||0,j==="trainer"?60:j==="bouncer"?50:30);
 G.job=j;G.rank=Math.min(2,Math.floor(yrs/4));G.perf=0;silent("job");bankIt(savings("work",a));
 G.startTip="You work as a "+JOBS[j].n+(G.rank?" with "+yrs+" years' experience":"")+". "+(JOBS[j].at?"Your shifts are at the "+CAREERS.where(j)+".":"Work your shifts at the Office.")+(G.bank&&G.bank.bal?" Your savings ("+nm(G.bank.bal)+") are in your bank account.":"");
 goals(()=>choosePath("work"))}

/* already in business */
function bizUI(){const T=typeof SU!=="undefined"?SU.T:{};const sb=k=>btn("bz_su_"+k,T[k].i+" "+T[k].n+(k==="fashion"||k==="film"?"":" startup"),T[k].d+". Already launched, with "+T[k].users+" and one staff.","LS.suGo('"+k+"')");
 S("<h3>🚀 What do you run?</h3><p>Pick what you've built so far.</p>"+
  "<div class='fl'>Startups</div>"+["fintech","crypto","market"].filter(k=>T[k]).map(sb).join("")+
  "<div class='fl'>Creative</div>"+["fashion","film"].filter(k=>T[k]).map(sb).join("")+
  btn("bz_act","🎭 Actor (Nollywood)","You've played a few roles and have some fans. Keep auditioning for bigger ones.","LS.actGo()")+
  "<div class='fl'>Trades and petty trading</div><p style='font-size:12px;margin:0 0 6px'>Steady cash when you need money now.</p>"+
  TRADES.map((t,i)=>btn("bz_"+i,t[0][0].toUpperCase()+t[0].slice(1),"Trained under "+t[1]+", now with your own shop","LS.bizGo("+i+")")).join("")+
  btn("bz_prov","Buying and selling (provisions)","Your own provision shop","LS.bizGo(-1)")+back("pick()"))}
/* a startup that is already running: launched product, some users, one staff, company money from your savings */
function suGo(k){const a=ageNow(),v=savings("biz",a),T=SU.T[k];G.cash+=50000;SU.start(k);const x=G.su;
 SU.seed(x,2,rint(45,60),rint(300,700)+Math.max(0,a-22)*40,1,Math.max(150000,Math.round(v*.6/1000)*1000),1);bankIt(Math.round(v*.4/1000)*1000);
 x.off={t:0,since:day()};/* already launched = you already have a small office (owner, Dec 25) */
 G.startTip="You run your "+T.n.toLowerCase()+" with "+x.users.toLocaleString("en-NG")+" "+T.users+". "+SU.where()+" Company money: "+nm(x.bank)+". You will name the company in a moment.";
 goals(()=>choosePath("startup"))}
function actGo(){const a=ageNow(),r=rint(2,4);G.act={roles:r,role:null,ad:0};G.fans=Math.max(G.fans||0,600+r*300);G.rep=Math.max(G.rep||0,25);bankIt(Math.round(savings("biz",a)*.5/1000)*1000);
 G.startTip="You're an actor with "+r+" Nollywood roles behind you. Audition for new ones at the Tech Hub 🎬 Content corner.";
 goals(()=>choosePath("acting"))}
/* in politics: grassroots, or already elected (uses the Town Hall election ladder) */
function polUI(){const a=ageNow();
 S("<h3>🏛️ Where are you in politics?</h3><p>Elections are at the Town Hall every 8 days. Rep wins votes.</p>"+
  btn("pol_0","📣 Grassroots member","You speak at meetings and the youths know you. Next: contest for Councillor.","LS.polGo(0)")+
  btn("pol_1","🏅 Councillor","You won your ward. Next: LG Chairman.","LS.polGo(1)",a<21)+
  btn("pol_2","🏛️ LG Chairman","You run the local government. Next: Governor.","LS.polGo(2)",a<25)+
  (a<25?"<p style='font-size:12px'>Councillor needs age 21, LG Chairman 25, Governor 35.</p>":"")+back("pick()"))}
function polGo(n){const a=ageNow();G.pol=n;G.rep=Math.max(G.rep||0,[32,48,68][n]);if(n)silent("pol");bankIt(savings("biz",a));
 G.startTip=(n?"You are Honourable "+TIERS[n-1].n+". Your allowance comes every morning. ":"You're a grassroots member. ")+"Build Rep at the Town Hall (speeches, sanitation, protests), then contest the next election.";
 goals(()=>choosePath("politics"))}
function bizGo(i){const a=ageNow(),t=i<0?["provision","yourself"]:TRADES[i];G.trade=t[0];G.oga=t[1];G.ap=APN();G.shop=1;silent("biz");bankIt(savings("biz",a));
 G.startTip="You own a "+G.trade+" business. Run your shop at the Market"+(G.bank&&G.bank.bal?", and your savings ("+nm(G.bank.bal)+") are in your bank account":"")+".";
 goals(()=>choosePath("trade"))}

/* ---------- WHAT MATTERS TO YOU? life goals ---------- */
const GO=[
 ["money","💰","Make money","Build your savings into millions.",[["Earn your first income",()=>!!(G.job||G.shop||G.ms.dev)],["Have ₦100,000 (cash + bank)",()=>wealth()>=1e5],["Become a millionaire","mil"],["Buy a car","car"],["Build a house","house"]]],
 ["career","📈","Build a career","Get hired, get promoted, become the boss.",[["Get a job","job"],["Get promoted",()=>G.rank>=1],["Become a manager","boss"]]],
 ["edu","🎓","Education","JAMB, degree and NYSC. (Master's comes in a later update.)",[["Pass JAMB","jamb"],["Graduate","grad"],["Finish NYSC","nysc"]]],
 ["boss","🏪","Be my own boss","Own a business and grow it.",[["Start a business or startup",()=>!!(G.trade||G.su)],["Open your own business","biz"],["Rent an office for your company",()=>!!(G.su&&G.su.off)],["Grow your shop to level 3",()=>(G.shop||0)>=3],["Become a millionaire","mil"]]],
 ["japa","✈️","Japa","Go abroad to work or study.",[["Get a degree or Code 70",()=>!!G.deg||(G.code||0)>=70],["Get a visa",()=>!!G.visa],["Japa abroad","japa"]]],
 ["fame","📱","Fame","Grow your fans and become a star.",[["1,000 fans",()=>(G.fans||0)>=1000],["10,000 followers","fans"],["Rep 70",()=>(G.rep||0)>=70]]],
 ["family","❤️","Love and family","Find love, marry and raise a family.",[["Find love","love"],["Get married","wed"],["Become a parent","baby"],["Build a house","house"]]],
 ["people","🤝","Help my people","Earn respect and lead your community.",[["Rep 50",()=>(G.rep||0)>=50],["Win an election","pol"],["Become Governor","gov"]]]];
const HINT={job:"Walk into the Bank, Supermarket, Balkan Grill, Gym or Club and tap 💼 Jobs here",jamb:"Read at Home, then write JAMB at your desk",grad:"Pay your fees, attend lectures and pass your exams at the Campus",nysc:"Register for NYSC at the Campus Admissions desk",
 boss:"Work hard and pass your promotion exams",biz:"Learn a trade at the Market, or start selling",mil:"Grow your income and invest",car:"Save up for a car ("+nm(2500000)+")",house:"Save up to build a house ("+nm(10000000)+")",
 love:"Hang out at the Club, Campus or a party",wed:"Grow your relationship, then plan the wedding at Home",baby:"Start a family with your spouse",pol:"Build Rep, then contest at the Town Hall",gov:"Keep winning elections",fans:"Shoot skits at the Tech Hub",japa:"Get a visa, then travel"};
const gdef=k=>GO.find(g=>g[0]===k);
const done=st=>{try{return typeof st[1]==="string"?!!(G.ms&&G.ms[st[1]]):!!st[1]()}catch(e){return false}};
function chosen(){const g=G.goals;return g&&g.main?[g.main].concat(g.other||[]):[]}
let sel0={main:null,other:[]},after=null;
function goals(cb){after=cb;sel0={main:null,other:[]};goalsUI()}
function tapGoal(k){const s=sel0;if(s.main===k){s.main=s.other.shift()||null}else if(s.other.includes(k)){s.other=s.other.filter(x=>x!==k)}else if(!s.main)s.main=k;else if(s.other.length<2)s.other.push(k);else{s.other.shift();s.other.push(k)}goalsUI()}
function goalsUI(){const s=sel0;
 S("<h3>🌟 What matters to you?</h3><p>Pick your <b>main goal</b> first, then up to <b>two more</b> things you care about. The game will guide you towards them, and reaching them lifts your Mood. You can change them later from your profile.</p><div class='lg'>"+
  GO.map(g=>{const m=s.main===g[0],o=s.other.includes(g[0]);return '<button class="lgc'+(m?" m":o?" o":"")+'" id="lg_'+g[0]+'" onclick="LS.tapGoal(\''+g[0]+'\')"><span class="i">'+g[1]+'</span><b>'+g[2]+'</b><small>'+g[3]+'</small>'+(m?'<em>⭐ Main goal</em>':o?'<em>Also important</em>':"")+"</button>"}).join("")+"</div>"+
  '<button class="a pth" id="lgGo" '+(s.main?'onclick="LS.goalsGo()"':"disabled")+'><b>'+(s.main?"Start my life →":"Pick a main goal")+"</b></button>"+back("pick()"));
 css()}
function goalsGo(){if(!sel0.main)return;G.goals={main:sel0.main,other:sel0.other.slice()};G.gs={};chosen().forEach(k=>gdef(k)[4].forEach((st,i)=>{if(done(st))G.gs[k+i]=1}));const cb=after;after=null;if(cb)cb()}

/* in-game: change goals from the profile */
function changeView(){const g=G.goals||{main:null,other:[]};sel0={main:g.main,other:(g.other||[]).slice()};
 return{t:"🌟 Your life goals",raw:1,d:"Tap a goal to make it your main goal ⭐ or an extra one (up to two), and tap again to remove it.",
  o:GO.map(x=>{const m=sel0.main===x[0],o=sel0.other.includes(x[0]);return[(m?"⭐ ":o?"✅ ":"")+x[1]+" "+x[2],m?"Main goal":o?"Also important":x[3],()=>{tapGoal2(x[0]);return null}]}).concat([["✔️ Save my goals",sel0.main?"":"Pick a main goal first",()=>{if(!sel0.main)return "Pick a main goal first.";G.goals={main:sel0.main,other:sel0.other.slice()};G.gs=G.gs||{};chosen().forEach(k=>gdef(k)[4].forEach((st,i)=>{if(done(st))G.gs[k+i]=1}));cur={k:"life"};return "Goals saved. Your objectives now follow them."}]])}}
function tapGoal2(k){const s=sel0;if(s.main===k){s.main=s.other.shift()||null}else if(s.other.includes(k)){s.other=s.other.filter(x=>x!==k)}else if(!s.main)s.main=k;else if(s.other.length<2)s.other.push(k);else{s.other.shift();s.other.push(k)}cur={fn:changeView}}

/* next step for the HUD objectives */
function next(){const out=[];chosen().forEach((k,ix)=>{const g=gdef(k);if(!g)return;const i=g[4].findIndex(st=>!done(st));
 const st=i<0?null:g[4][i],hint=st&&typeof st[1]==="string"?HINT[st[1]]:st&&st[0].includes("₦100,000")?"Now: "+nm(wealth()):"";
 out.push({main:ix===0,icon:g[1],name:g[2],step:st?st[0]:"Achieved! 🎉",hint,n:g[4].filter(done).length,of:g[4].length})});return out}
function summary(){const g=G.goals;if(!g||!g.main)return "Not set";return chosen().map((k,i)=>(i?"":"⭐ ")+gdef(k)[1]+" "+gdef(k)[2]).join(" · ")}

/* reaching a step of a goal you care about lifts your Mood (main goal more) — checked every 2 s */
let tLast=0;function tick(dt){if(!G||G.sel||!G.goals)return;const now=performance.now();if(now-tLast<1500)return;tLast=now;G.gs=G.gs||{};
 chosen().forEach((k,ix)=>{const g=gdef(k);g[4].forEach((st,i)=>{const id=k+i;if(!G.gs[id]&&done(st)){G.gs[id]=1;const b=ix===0?12:6;G.mo=Math.min(100,(G.mo||50)+b);
  toast("🌟 "+g[2]+": "+st[0]+" done! It matters to you, so Mood +"+b+".");try{bubClear();const bb=bubble(pl,(typeof SOC!=="undefined"?SOC.t(["Omo, I don do am! 🙌","Yes! One step closer! 🙌"]):"Yes! One step closer! 🙌"));bb.until=performance.now()+3000}catch(e){}}})})}

let cssOn=false;function css(){if(cssOn)return;cssOn=true;const s=document.createElement("style");s.textContent=
 "#sel .lg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}"+
 "#sel .lgc{position:relative;text-align:left;padding:10px 10px 9px;border-radius:14px;border:1.5px solid var(--line,#4a3a63);background:rgba(255,255,255,.04);color:inherit;font:inherit;display:flex;flex-direction:column;gap:2px;min-width:0}"+
 "#sel .lgc .i{font-size:22px}#sel .lgc b{font-size:14px}#sel .lgc small{font-size:11.5px;opacity:.75;line-height:1.3}"+
 "#sel .lgc em{font-style:normal;font-size:11px;font-weight:700;margin-top:3px;color:#e8c547}"+
 "#sel .lgc.m{border-color:#e8c547;background:rgba(232,197,71,.16);box-shadow:0 0 0 2px rgba(232,197,71,.35)}#sel .lgc.o{border-color:#b48cff;background:rgba(180,140,255,.12)}#sel .lgc.o em{color:#cdb4ff}"+
 "#sel .agr{display:flex;align-items:center;gap:8px}#sel .agr input{width:84px;text-align:center;font-size:18px;font-weight:700}#sel .agr .ch{min-width:44px;font-size:18px}";document.head.appendChild(s)}

if(document.head)css();else addEventListener("DOMContentLoaded",css);
return{MIN,MAX,stageUI,stuUI,stuUni,stuCourse,stuGo,gradUI,gradCourse,gradGo,workUI,workEdu,workGo,bizUI,bizGo,suGo,actGo,polUI,polGo,goals,tapGoal,goalsGo,goalsUI,changeView,next,summary,tick,css,GO,chosen}})();

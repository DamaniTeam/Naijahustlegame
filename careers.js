/* Naija Hustle · choosing a university and course, other life paths, jobs in every building, and the player's own guiding thoughts.
   Loaded before the main script; uses its globals lazily. */
const CAREERS=(()=>{
const TT=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
const nm=v=>"₦"+Math.round(v).toLocaleString("en-NG");
/* ---------- universities: annual tuition is an estimate for the game (real fees change every year) ---------- */
const ALL=["med","law","eng","mech","cheme","ceng","cs","acc","bf","econ","mc","nurs","pharm","edu"];
const CM={med:1.8,pharm:1.5,nurs:1.4,eng:1.25,mech:1.25,cheme:1.25,ceng:1.2,law:1.2,cs:1.1,acc:1,bf:1,econ:1,mc:1,edu:.9};
const U=(n,s,t,w,base,courses,note)=>({n,s,t,w,base,courses,note});
const UNIS={
 lagos:[U("University of Lagos","UNILAG","Federal","Akoka, Yaba",150000,ALL),U("Lagos State University","LASU","State","Ojo",250000,ALL),
  U("Lagos State University of Science and Technology","LASUSTECH","State","Ikorodu",180000,["eng","mech","cheme","ceng","cs","acc","bf"]),
  U("Pan-Atlantic University","PAU","Private","Lekki",4500000,["eng","mech","ceng","cs","acc","bf","econ","mc"]),U("Caleb University","Caleb","Private","Imota",2000000,["law","cs","acc","bf","econ","mc","nurs","edu"])],
 ph:[U("University of Port Harcourt","UNIPORT","Federal","Choba",150000,ALL),U("Rivers State University","RSU","State","Nkpolu-Oroworukwo",200000,ALL),
  U("Ignatius Ajuru University of Education","IAUE","State","Rumuolumeni",120000,["edu","acc","bf","econ","cs","mc"]),
  U("PAMO University of Medical Sciences","PUMS","Private","Elelenwo",3500000,["med","nurs","pharm"]),U("Madonna University","Madonna","Private","Elele",1500000,["med","pharm","law","acc","bf","econ","mc","cs","nurs"])],
 abuja:[U("University of Abuja","UniAbuja","Federal","Gwagwalada",170000,ALL),U("Nasarawa State University","NSUK","State","Keffi (about 1 hour from Abuja)",150000,["med","law","acc","bf","econ","mc","cs","edu"],"The FCT has no state university, so the nearest one is in Nasarawa."),
  U("Baze University","Baze","Private","Jabi",3500000,["law","cs","ceng","acc","bf","econ","mc","eng","nurs","pharm"]),U("Nile University of Nigeria","Nile","Private","Jabi",4000000,ALL)],
 kano:[U("Bayero University Kano","BUK","Federal","Gwarzo Road",120000,ALL),U("Aliko Dangote University of Science and Technology","ADUSTECH","State","Wudil",100000,["eng","mech","cheme","ceng","cs","acc","bf","pharm"]),
  U("Yusuf Maitama Sule University","YUMSUK","State","Kofar Nasarawa",100000,["law","acc","bf","econ","mc","cs","edu"]),
  U("Skyline University Nigeria","SUN","Private","Kano city",1500000,["cs","acc","bf","econ","mc"]),U("Maryam Abacha American University of Nigeria","MAAUN","Private","Hotoro",1800000,["cs","ceng","acc","bf","econ","mc","law","nurs","edu"])],
 enugu:[U("University of Nigeria, Enugu Campus","UNEC","Federal","Enugu city",150000,["med","law","acc","bf","nurs"],"Mass Communication, Engineering, Computer Science and Education are at the main campus in Nsukka."),
  U("Enugu State University of Science and Technology","ESUT","State","Agbani",200000,ALL),U("Enugu State University of Medical and Applied Sciences","ESUMAS","State","Igbo-Eno",250000,["med","nurs","pharm"]),
  U("Godfrey Okoye University","GOU","Private","Thinkers Corner",1200000,["law","cs","acc","bf","econ","mc","edu"]),U("Coal City University","CCU","Private","Emene",1000000,["law","cs","acc","bf","econ","mc"])],
 ibadan:[U("University of Ibadan","UI","Federal","Ibadan",150000,["med","pharm","law","eng","mech","cheme","ceng","cs","econ","nurs","edu"]),U("First Technical University","Tech-U","State","Ibadan",400000,["eng","mech","cheme","ceng","cs"]),
  U("Ladoke Akintola University of Technology","LAUTECH","State","Ogbomoso (Oyo State)",200000,["med","pharm","eng","mech","cheme","ceng","cs","acc","bf","nurs"]),
  U("Lead City University","LCU","Private","Ibadan",1500000,["law","med","cs","acc","bf","econ","mc","nurs","edu"]),U("Dominican University","DUI","Private","Samonda, Ibadan",1500000,["cs","acc","bf","econ","mc"])]};
const unis=()=>UNIS[G.rg]||UNIS.lagos;
function fee(u,k){return Math.round(u.base*(CM[k]||1)/1000)*1000}   /* per session (2 semesters) */
function cut(u,k){const c=COURSES[k];return Math.max(140,c.j+(u.t==="Federal"?15:u.t==="Private"?-40:0))}
function uniOf(){if(!G.uni)return null;return unis().find(u=>u.s===G.uni)||null}
/* ---------- character creation: university → course → tuition summary ---------- */
let pickU=null,pickC=null;
function sel(h){selEl.innerHTML=h;selEl.scrollTop=0}
function uniUI(){const L=unis();sel("<h3>🎓 Which university?</h3><p>Universities in "+rg().n+". Fees are per semester (2 semesters a year) and are game estimates.</p>"+
 L.map((u,i)=>{const fs=u.courses.map(k=>fee(u,k)/2),lo=Math.min(...fs),hi=Math.max(...fs);return '<button class="a" id="uni_'+u.s.replace(/\W/g,"")+'" onclick="CAREERS.pickUni('+i+')"><b>'+u.n+"</b> <span style=\"color:var(--mute);font-size:12px\">"+u.t+" · "+u.w+"</span><small>"+nm(lo)+(hi>lo?" – "+nm(hi):"")+" per semester · "+u.courses.length+" of our courses</small></button>"}).join("")+
 (L.some(u=>u.note)?'<p style="font-size:12px">'+L.filter(u=>u.note).map(u=>u.s+": "+u.note).join("<br>")+"</p>":"")+'<button class="a" onclick="pick()">← Back</button>')}
function pickUni(i){pickU=unis()[i];courseUI()}
function courseUI(msg){const u=pickU;sel("<h3>📚 Choose your course</h3><p><b>"+u.n+"</b> ("+u.s+", "+u.t+")</p>"+(msg?'<p class="er">'+msg+"</p>":"")+
 Object.keys(COURSES).filter(k=>k!=="poly").map(k=>{const c=COURSES[k],on=u.courses.includes(k);return '<button class="a" id="crs_'+k+'" onclick="CAREERS.pickCourse(\''+k+'\')"'+(on?"":' style="opacity:.6"')+"><b>"+c.n+"</b> <span style=\"color:var(--mute);font-size:12px\">"+c.d+" · "+c.y+" years</span><small>"+(on?nm(fee(u,k)/2)+" per semester · JAMB cut-off "+cut(u,k):"❌ Not offered at "+u.s)+"</small></button>"}).join("")+
 '<button class="a" onclick="CAREERS.uniUI()">← Choose another university</button>')}
function pickCourse(k){const u=pickU,c=COURSES[k];if(!u.courses.includes(k)){const alt=unis().filter(x=>x.courses.includes(k)).map(x=>x.s);courseUI("Sorry, "+u.s+" does not offer "+c.n+"."+(alt.length?" You can study it at "+alt.join(", ")+".":""));return}
 pickC=k;const f=fee(u,k);sel("<h3>🧾 Your choice</h3><p><b>"+c.n+"</b> ("+c.d+") at <b>"+u.n+"</b>, "+u.w+".</p>"+
 '<div class="ds" style="line-height:1.7">Tuition: <b>'+nm(f/2)+" per semester</b><br>2 semesters a year = "+nm(f)+" per session<br>"+c.y+" years · about "+nm(f*c.y)+" in total<br>JAMB cut-off for this course: <b>"+cut(u,k)+"</b>/400<br>Your 4 JAMB papers: <b>"+(typeof JAMB!=="undefined"?JAMB.names(k).join(", "):"")+"</b></div>"+
 "<p>Next: read at home, write JAMB at the Campus desk, then accept your admission at the Admissions desk. Papa and Mama can help with fees if your Family meter is good.</p>"+
 '<button class="a go" id="uniGo" onclick="CAREERS.confirmUni()"><b>Start my life →</b></button><button class="a" onclick="CAREERS.courseUI()">← Change course</button>')}
function confirmUni(){G.uni=pickU.s;G.want=pickC;choosePath("uni")}
/* other life paths: freedom without a hundred choices */
const OTHER=[["trade","🔧 Learn a trade","Tailoring, hairdressing, phone repair or carpentry: serve an Oga at the Market, then open your own shop."],
 ["tech","💻 Learn to code","Code at the Tech Hub, freelance, then chase a remote job paid in dollars."],
 ["content","📱 Content creator","Shoot skits at the Tech Hub, grow your fans and land brand deals."],
 ["music","🎤 Become a music artist","Record songs at the Tech Hub studio, build fans, then perform at the Club."],
 ["startup","🚀 Start a startup","Fintech, crypto, an online marketplace, a fashion label or a film studio. Build it at the Tech Hub and pitch investors."],
 ["acting","🎭 Become an actor","Audition for Nollywood roles at the Tech Hub content corner. Every role pays and brings fans."],
 ["brand","👗 Start a brand","Start a fashion or food brand online (₦25,000 at the Career hub) and grow it."],
 ["work","💼 Start working now","Get a job today: cashier, waiter, security, cleaner. Earn, save, then decide."]];
function otherUI(){sel("<h3>🧭 What will you do instead?</h3><p>No wahala. University is not the only road.</p>"+OTHER.map(o=>'<button class="a pth" id="path_'+o[0]+'" onclick="choosePath(\''+o[0]+'\')"><b>'+o[1]+"</b><small>"+o[2]+"</small></button>").join("")+'<button class="a" onclick="pick()">← Back</button>')}
/* ---------- admissions with your chosen university ---------- */
function admit(){const u=uniOf(),k=G.want;if(!u||!k)return null;const c=COURSES[k],need=cut(u,k),l=[];
 if(G.jamb>=need)l.push(["✅ Accept admission: "+c.n+" at "+u.s,"Your JAMB "+G.jamb+" ≥ cut-off "+need+" · "+nm(fee(u,k)/2)+" per semester",()=>{G.crs=k;G.fee=fee(u,k);G.lvl=1;G.lp=0;G.paid=0;return "🎉 Admission letter don land! You're now a "+c.n+" student at "+u.s+". Pay your first session's fees here."}]);
 else l.push(["❌ "+c.n+" at "+u.s+" needs JAMB "+need,"Your score: "+G.jamb+". Rewrite JAMB at the Campus desk, or change course or university",null,true]);
 l.push(["🔁 Change university or course","See what your score can get",()=>{cur={fn:changeView};return ""}]);return l}
function changeView(){const l=[];unis().forEach(u=>u.courses.forEach(k=>{const need=cut(u,k);if(G.jamb&&G.jamb>=need)l.push([COURSES[k].n+" · "+u.s,u.t+" · "+nm(fee(u,k)/2)+" per semester · cut-off "+need,()=>{G.uni=u.s;G.want=k;cur={fn:campAdmin};return "Your choice is now "+COURSES[k].n+" at "+u.s+"."}])}));
 if(!l.length)l.push(["Your score is not enough for any course yet","Read more and rewrite JAMB",null,true]);
 l.push(["← Back","",()=>{cur={fn:campAdmin};return ""}]);return{t:"🔁 Change university or course",d:"Choices your JAMB score ("+(G.jamb||0)+") qualifies for in "+rg().n+".",o:l}}
/* ---------- jobs in every building ---------- */
const BJ={bank:["cleaner","guard","intern"],super:["cashier","stocker"],resto:["waiter","cook"],gym:["gymclean","trainer"],club:["bouncer","dj"],univ:["labasst"],market:["loader"]};
const BN={bank:"Bank",super:"Supermarket",resto:"Restaurant",gym:"Gym",club:"Club",campus:"Campus",market:"Market",office:"Office",tech:"Tech Hub"};
function where(k){const J=JOBS[k];return J&&J.at?BN[J.at]:k==="remote"?"Tech Hub":"Office"}
function shift(){const J=JOBS[G.job],h=hr(),pay=Math.round(J.p*(1+.3*G.rank)*wm());
 return["Work a shift (6h)","Earn "+money(pay)+" · "+J.n+(J.night?" · evenings 6pm–10pm":" · start between 8am and noon"),()=>{const ok=J.night?(h>=18&&h<22):(h>=8&&h<12);if(!ok)return J.night?"Your shift starts in the evening (6pm–10pm).":"Supervisor: “You dey late! Resume between 8am and 12 noon.”";
  return go({t:6,e:-30,f:-20,mo:-5,me:30},"",()=>{const v=Math.round(pay*mf());G.cash+=v;G.perf=Math.min(5,G.perf+1);G.rep=cl(G.rep+1);G.wd=day();if(typeof BATH!=="undefined"&&BATH.hy()<BATH.SMELL.bad){G.rep=cl(G.rep-2);return "Supervisor: “Abeg, go and baff before you come tomorrow. Customers were complaining about the smell.” Rep −2. Alert: "+money(v)+" don land."}return rnd(["Supervisor: “Well done today.”","Long day, but you finished strong.","Customers were plenty today. You no rest at all."])+" Alert: "+money(v)+" don land."})}]}
function jobsHere(b){const l=[],mine=G.job&&JOBS[G.job].at===b;
 if(mine){l.push(shift());l.push(["Resign","Leave "+JOBS[G.job].n,()=>{G.job=null;G.rank=0;G.perf=0;return "You resigned. The manager said, “Our door is always open.”"}])}
 else{if(G.job)l.push(["You already work as "+JOBS[G.job].n,"At the "+where(G.job)+". Resign there first to take a job here",null,true]);
  (BJ[b]||[]).forEach(k=>{const J=JOBS[k];l.push(["Apply: "+J.n,money(J.p)+" per shift · "+J.rq,()=>apply(k),!!G.job||!J.ok()])})}
 return{t:"💼 Jobs at the "+BN[b],d:mine?"You work here as "+JOBS[G.job].n+".":"Ask the manager about work. If you're hired, you do your shifts here.",o:l}}
function online(){const l=[];if(G.job)l.push(["You work as "+JOBS[G.job].n,"Shifts at the "+where(G.job),null,true]);
 else Object.keys(JOBS).filter(k=>!JOBS[k].rg||JOBS[k].rg===G.rg).forEach(k=>{const J=JOBS[k];l.push(["Apply: "+J.n+" · "+where(k),money(J.p)+" per shift · "+J.rq,()=>apply(k),!J.ok()])});
 l.push(["⬅ Back to the desk","",()=>{cur={fn:homeDesk};return ""}]);
 return{t:"💼 Apply for jobs online",d:"Send your CV by email. Jobs you don't qualify for yet are greyed out.",o:l}}
const jobsB=document.createElement("button");jobsB.id="jobB";jobsB.textContent="💼 Jobs here";jobsB.style.display="none";jobsB.onclick=()=>{if(typeof closeOpts==="function")closeOpts();cur={fn:()=>jobsHere(MODE)};draw()};
addEventListener("DOMContentLoaded",()=>{const v=document.querySelector(".vw");if(v)v.insertBefore(jobsB,v.firstChild)});
function uiTick(){const show=typeof MODE!=="undefined"&&!!BJ[MODE]&&!G.sel;if((jobsB.style.display!=="none")!==show)jobsB.style.display=show?"":"none"}
/* ---------- the player's own thoughts: what to do next ---------- */
const CD={};let lastT=0,boot=0;
/* jobs you have to earn (study, skills, fitness): the thought fires when you newly qualify for one */
const EARN=["teach","bank","media","acct","dev","law","doc","civil","oil","remote","intern","trainer","dj","guard"];
const better=()=>EARN.filter(k=>JOBS[k]&&(!JOBS[k].rg||JOBS[k].rg===G.rg)&&JOBS[k].ok());
function think(){const now=performance.now();if(typeof cur!=="undefined"&&cur&&cur.pop)return;if(!G||G.sel||G.end||(typeof ACTV!=="undefined"&&ACTV)||(typeof SOC!=="undefined"&&SOC.CV))return;
 if(!boot){boot=now;if(!G.qual)G.qual=better();return}
 if(G.starterSay&&now-boot>1500){const t0=G.starterSay;G.starterSay=null;lastT=now;bubClear();const b=bubble(pl,t0);b.until=now+7000;return} /* bubble only: the same line as a toast showed it twice */if((now-boot<4000||now-lastT<22000)&&!G.starterSay)return;
 const say=(key,p,note,every)=>{const d=day();if(CD[key]&&now-CD[key]<(every||90000))return false;CD[key]=now;lastT=now;bubClear();const b=bubble(pl,TT(p));b.until=now+5200;if(note)toast(TT(note));return true};
 const p=G.path,h=hr();
 /* urgent body needs first */
 if((h>=22.5||h<2)&&MODE!=="home"&&say("late",["Night don reach. Make I go house sleep before I collapse for road. (🗺️ Map → Home)","It's late. I should go home and sleep before I collapse outside. (🗺️ Map → Home)"],null,60000))return;
 if(G.en<20&&say("en",["Body don tire. Make I go house sleep. (🗺️ Map → Home)","I'm exhausted. I should go home and sleep. (🗺️ Map → Home)"]))return;
 if(G.fd<25&&say("fd",["My belle dey sound. Make I find food: Mama Put or my kitchen.","I'm starving. Let me find food: Mama Put or my kitchen."]))return;
 if(G.hp<35&&say("hp",["I no dey feel too well. Make I chop well and rest.","I don't feel well. I should eat properly and rest."]))return;
 if(G.st>75&&say("st",["Too much stress. Make I rest or go gist with friends.","Too much stress. I should rest or hang out with friends."]))return;
 if(G.owe>0&&say("rent",["I still owe rent. Make I pay am for my desk before landlord vex.","I still owe rent. I should pay it at my desk before the landlord gets angry."]))return;
 /* readiness: a better job you now qualify for */
 /* business owners run their business: they are sent to their office, studio or shop, not to job adverts (owner, Dec 25) */
 if(G.su&&typeof SU!=="undefined"){const x=G.su;if(x.vd!==day()&&h>=8&&h<17&&MODE!=="hq"&&say("biz",x.k==="film"?["Make I go Naija Lights Film Studios go shoot. Money dey for set.","I should go to Naija Lights Film Studios and shoot. The money is on set."]:x.off?["Make I go my office, "+x.n+" HQ. Business no dey run itself.","I should go to my office, "+x.n+" HQ. The business won't run itself."]:["Make I go Tech Hub Founders' desk work on "+x.n+".","I should work on "+x.n+" at the Tech Hub Founders' desk."],["🏢 "+SU.where(),"🏢 "+SU.where()],240000))return}
 if(G.trade&&!G.su&&h>=8&&h<17&&MODE!=="market"&&say("biz",["Make I go open my shop for the Market. Customers dey wait.","I should open my shop at the Market. Customers are waiting."],null,240000))return;
 if(!G.job&&!G.su&&!G.trade){const q=better().filter(k=>!(G.qual||[]).includes(k));if(q.length){G.qual=(G.qual||[]).concat(q);const J=JOBS[q[0]];
   say("ready",["I think say I don ready to apply for work!","I think I'm ready to apply for a job!"],["💼 You qualify for "+J.n+". Apply on your laptop at home, or at the "+where(q[0])+".","💼 You qualify for "+J.n+". Apply on your laptop at home, or at the "+where(q[0])+"."],1);return}}
 /* the job: time to go to work */
 if(G.job&&G.wd!==day()){const J=JOBS[G.job];if(!J.night&&h>=7&&h<11.5&&say("work",["Work time don reach. Make I go the "+where(G.job)+".","It's almost work time. I should head to the "+where(G.job)+"."]))return;
  if(J.night&&h>=17&&h<21.5&&say("work",["Evening shift dey wait me for the "+where(G.job)+".","My evening shift at the "+where(G.job)+" is starting."]))return}
 /* school */
 if(G.crs&&!G.deg){if(!G.paid&&say("fees",["I need pay my school fees for the Admissions desk.","I need to pay my school fees at the Admissions desk."]))return;
  if(G.lp<3&&h>=8&&h<15&&say("lect",["Lecture dey go on. Make I go Campus.","There are lectures today. I should go to Campus."]))return}
 if((p==="uni"||p==="poly")&&!G.crs&&!G.deg){
  if(!G.jamb&&say("jamb",["I suppose go house read, so I fit pass JAMB and get admission.","I should probably go home and study so I can pass JAMB and get into university."]))return;
  const u=uniOf();if(G.jamb&&u&&G.want){const need=cut(u,G.want);if(G.jamb>=need&&say("adm",["My JAMB score reach! Make I go Admissions desk collect my admission.","My JAMB score is enough! Let me accept my admission at the Admissions desk."]))return;
   if(G.jamb<need&&say("low",["My JAMB no reach "+need+". Make I read more and write am again.","My JAMB score is below "+need+". I should study more and rewrite it."]))return}}
 if(!G.job&&!G.shop&&!G.trade){
  if(p==="work"&&!G.su&&!G.trade&&say("p",["Make I go find work: Bank, Supermarket, Balkan Grill or Club dey hire.","Let me find work: the Bank, Supermarket, Balkan Grill and Club are hiring."]))return;
  if(p==="music"&&say("p",["Make I go Tech Hub studio record song. Fans no go come by themself.","I should record a song at the Tech Hub studio. Fans won't come by themselves."]))return;
  if(p==="brand"&&say("p",["Make I open my brand for the Career hub (My life). ₦25,000 go start am.","I should launch my brand at the Career hub (My life). ₦25,000 to start."]))return;
  if(p==="tech"&&G.code<35&&say("p",["Make I go Tech Hub learn code. Dollar no dey wait.","I should learn to code at the Tech Hub. Those dollars won't wait."]))return;
  if(p==="content"&&say("p",["Make I go Tech Hub shoot skit. Make my fans increase.","I should shoot a skit at the Tech Hub and grow my fans."]))return;
  if(p==="trade"&&say("p",["Make I go Market find Oga wey go teach me work.","I should go to the Market and find an Oga to learn a trade from."]))return;
  if(G.deg&&G.nysc>1&&say("grad",["I don finish school. Make I apply for work for my laptop or the Office.","I've graduated. Time to apply for jobs on my laptop or at the Office."]))return;
  if(G.cash<3000&&say("broke",G.su?["My pocket don dry. Make I pay myself small from the company.","I'm nearly broke. I should pay myself a little from the company."]:["My money dey finish. I need work or hustle sharp sharp.","My money is running out. I need a job or a hustle fast."]))return}}
function tick(){uiTick();think()}
/* goal-line text for the new paths */
function goal(){const p=G.path;if(G.job||G.shop)return null;
 if(p==="music")return (G.fans||0)<1000?"Tech Hub: record songs ("+Math.round(G.fans||0)+"/1,000 fans), then perform at the Club":"Club: perform your songs at night";
 if(p==="brand"&&!G.trade)return "My life → Career hub: start your brand (₦25,000)";
 if(p==="work")return "💼 Ask for a job at the Bank, Supermarket, Balkan Grill, Gym or Club";
 if((p==="uni")&&!G.crs&&!G.deg&&G.jamb&&G.want){const u=uniOf();if(u)return G.jamb>=cut(u,G.want)?"Campus Admissions desk: accept your admission to "+u.s:"JAMB "+G.jamb+" is below "+u.s+"'s cut-off ("+cut(u,G.want)+"). Read and rewrite JAMB";}
 return null}
return{uniUI,pickUni,courseUI,pickCourse,confirmUni,otherUI,admit,changeView,jobsHere,online,tick,goal,uniOf,fee,cut,UNIS,BJ,where}})();

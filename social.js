/* =====================================================================
   Naija Hustle — social.js
   People you meet, their profiles, relationships and on-screen chats.

   Load this file BEFORE the game script (index.html already does):
     <script src="social.js"></script>
   It only touches the game when the game calls into it (SOC.tick,
   SOC.pickOut, SOC.onClose ...), so load order is safe.

   Relationship levels (points 0-100):
     Stranger 0-14 · Acquaintance 15-44 · Friend 45-74 · Close friend 75+
   Rules:
     - Anyone can be invited on a Restaurant date (strangers often say no).
     - Only friends can be invited home to eat, and only when they're hungry
       (hunger 50+).
   ===================================================================== */
const SOC=(()=>{
"use strict";
/* ---------- data ---------- */
const NAMES={f:["Ngozi","Funke","Aisha","Chioma","Bisi","Zainab","Kemi","Ifeoma","Hauwa","Tolu","Adaeze","Blessing"],
             m:["Emeka","Tunde","Musa","Chidi","Segun","Ibrahim","Femi","Obinna","Yusuf","Dayo","Kelechi","Bayo"]};
const PROFS=["Okada rider","Tailor","Nurse","Bank officer","University student","Secondary school teacher","POS agent","Software developer",
             "Market trader","Mechanic","Hairdresser","Civil servant","Content creator","Pharmacist","Danfo driver","Chef"];
const TOPICS={football:["⚽","Football"],music:["🎶","Afrobeats"],movies:["🎬","Nollywood"],politics:["🗳️","Politics"],food:["🍲","Food"],
              fashion:["👗","Fashion"],gaming:["🎮","Gaming"],church:["🙏🏾","Church or mosque"],gym:["💪","The gym"],business:["📈","Business ideas"]};
const FAMS=["Married with two kids","Single, lives with parents","First child of five","Engaged, wedding next year","Single parent of one",
            "Lives alone, family in the village","Newly married","Has a twin","Takes care of an aging mother","Youngest of three"];
/* ---------- language: every line is [Pidgin, English]; Mix picks either ---------- */
const lcf=s=>/^[A-Z]{2}/.test(s)?s:s[0].toLowerCase()+s.slice(1);
const aN=w=>(/^[aeiou]/i.test(w)?"an ":"a ")+w;
const LG=()=>(typeof G!=="undefined"&&G.lang)||"mix";
function t(x){if(typeof x==="string")return x;const l=LG();return l==="pg"?x[0]:l==="en"?x[1]:x[Math.random()<.5?0:1]}
const LIKE={football:["Ah! You sabi ball? This season na our own!","Oh! You follow football? This season is ours!"],music:["Burna, Wizkid, Tems… Afrobeats na life!","Burna, Wizkid, Tems… Afrobeats is life!"],
  movies:["I dey watch Nollywood every weekend. The new ones sweet!","I watch Nollywood every weekend. The new ones are great!"],politics:["Politics na my thing. Make I tell you about the last election…","Politics is my thing. Let me tell you about the last election…"],
  food:["Food? My jollof fit settle any quarrel.","Food? My jollof could settle any argument."],fashion:["You notice my shoe? Aba made, top quality!","Did you notice my shoes? Made in Aba, top quality!"],
  gaming:["Damani Football tournament this Saturday. You go come?","There's a Damani Football tournament this Saturday. Will you come?"],church:["Choir practice na my joy. You for hear our Christmas carol!","Choir practice is my joy. You should hear our Christmas carol!"],
  gym:["I no dey miss leg day. Body na temple.","I never miss leg day. The body is a temple."],business:["I get one idea: food delivery for students. Wetin you think?","I have an idea: food delivery for students. What do you think?"]};
const LIKEQ={gaming:1,business:1};
const HATE={football:["Abeg, no talk football for me. I no understand am at all.","Please, no football talk. I don't understand it at all."],music:["That loud music everywhere dey give me headache.","All that loud music everywhere gives me a headache."],
  movies:["Nollywood? Same story every time. Abeg.","Nollywood? Same story every time."],politics:["Politics? Leave that matter. E dey raise my BP.","Politics? Let's not. It raises my blood pressure."],
  food:["I no be food person. I just chop to survive.","I'm not a food person. I just eat to survive."],fashion:["Fashion na waste of money for this economy.","Fashion is a waste of money in this economy."],
  gaming:["Games na for small pikin. No vex.","Games are for kids. No offence."],church:["Make we no talk religion, abeg.","Let's not talk about religion, please."],
  gym:["Gym? Make I no wound myself.","The gym? I'd rather not hurt myself."],business:["Every day business idea. Na job I want, abeg.","Another business idea? I just want a job."]};
const JOKES=[["Why NEPA dey like hide and seek? Dem dey always take light! 😄","Why does NEPA love hide and seek? They're always taking the light! 😄"],
  ["My landlord increase rent again. I think na him dey pay my salary! 😂","My landlord raised the rent again. You'd think he pays my salary! 😂"],
  ["I set three alarms this morning. Na traffic still wake me. 🙃","I set three alarms this morning. Traffic still woke me up. 🙃"],
  ["Danfo conductor say “One more!” Na the fifth one more be that. 😂","The danfo conductor said “One more!” That was the fifth “one more”. 😂"]];
const AMBL=[[["Excuse me, abeg where the bus stop dey?","Excuse me, where's the bus stop?"],["Just go straight. E dey after the junction.","Go straight. It's just after the junction."]],
  [["Good morning!","Good morning!"],["Morning o! How work?","Morning! How's work?"],["We move!","We keep going!"]],
  [["Guy! How far?","Hey man! How are you?"],["I dey o! You don chop?","I'm good! Have you eaten?"],["Not yet. Make we find Mama Put.","Not yet. Let's find a Mama Put."]],
  [["Sister, your hair fine o!","Sister, your hair looks lovely!"],["Thank you jare! Na my cousin make am.","Thank you! My cousin did it."]],
  [["Light don come?","Is the power back?"],["Since morning! Make we enjoy am before dem take am.","Since this morning! Let's enjoy it before they take it again."]],
  [["You see the match yesterday?","Did you see the match yesterday?"],["Don't remind me. My team disgrace me.","Don't remind me. My team embarrassed me."]]];
const OK3=[["E no easy, but we move.","It isn't easy, but we keep going."],["Na where my daily bread dey come from.","It's where my daily bread comes from."],["I like am small sha.","I like it, a bit."]];
const LVN=["Stranger","Acquaintance","Friend","Close friend"];
/* ---------- people ---------- */
function hsh(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let x=seed||7;return()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296}}
function person(sid,fem,preset){G.ppl=G.ppl||{};if(!G.pseed)G.pseed=1+Math.floor(Math.random()*1e9);let p=G.ppl[sid];
 if(!p){const r=rng(hsh(sid)^G.pseed),pick=a=>a[Math.floor(r()*a.length)],tk=Object.keys(TOPICS),hob=pick(tk);let dis=pick(tk);while(dis===hob)dis=pick(tk);
  p={n:pick(fem?NAMES.f:NAMES.m),fem:fem?1:0,prof:pick(PROFS),hob,dis,fam:pick(FAMS),hp:Math.round(40+r()*60),hu:Math.round(10+r()*50),pts:0,met:0,k:{},t:G.t};
  if(preset)Object.assign(p,JSON.parse(JSON.stringify(preset)));G.ppl[sid]=p}
 upd(p);return p}
function upd(p){const h=Math.max(0,(G.t-(p.t||G.t))/60);p.t=G.t;p.hu=Math.min(100,p.hu+h*2.2);if(p.hu>85)p.hp=Math.max(5,p.hp-h*.4);else if(p.hu<40)p.hp=Math.min(100,p.hp+h*.15)}
const lv=p=>p.pts>=75?3:p.pts>=45?2:p.pts>=15?1:0;
const dn=p=>p.k.n?p.n:"Stranger";
const me=()=>((G.nm||"").split(" ")[0])||"my friend";
function addPts(p,d){const a=lv(p);p.pts=Math.max(0,Math.min(100,p.pts+d));p.met=1;const b=lv(p);
 if(b>a){p.k.n=1;toast("🤝 "+p.n+" is now your "+LVN[b].toLowerCase()+"!")}else if(b<a)toast("😕 "+p.n+(b?" is now just an acquaintance.":" sees you as a stranger again."))}
function meter(v,bad){const g=bad?100-v:v,c=g<30?"#e26f79":g<55?"#e7bc65":"#79ba92";return'<span class="mt"><i style="width:'+Math.round(v)+'%;background:'+c+'"></i></span>'}
function profHTML(p,brief){const q=(on,v)=>on?v:'<span class="unk">? ask them</span>';
 return'<div class="pf"><div>'+(brief?"🤝 ":"<b>"+(p.k.n?p.n:'Name <span class="unk">? greet them</span>')+"</b> · ")+LVN[lv(p)]+meter(p.pts)+"</div><div>💼 "+q(p.k.prof,p.prof)+"</div><div>🎯 Likes: "+q(p.k.hob,TOPICS[p.hob][1])+
  "</div><div>🙅🏾 Dislikes: "+q(p.k.dis,TOPICS[p.dis][1])+"</div><div>👪 "+q(p.k.fam,p.fam)+"</div><div>❤️ Health"+meter(p.hp)+Math.round(p.hp)+
  " · 🍽️ Hunger"+meter(p.hu,1)+Math.round(p.hu)+"</div></div>"}
/* ---------- who: a person in the world ---------- */
const PRESET={amaka:{n:"Amaka",fem:1,prof:"Accounting student",hob:"music",dis:"politics",fam:"Lives with her aunty in Surulere",pts:20,met:1,k:{n:1,prof:1}}};
function whoOut(i){const n=N[i];return{sid:"w"+i,kind:"out",model:NP[i],n,look:n.l,p:person("w"+i,n.l.fem),pos:()=>({x:X(n.x),z:Z(n.y)}),y:.1}}
function whoIn(n){return{sid:n.sid,kind:"in",model:n.r,n,look:n.look,p:person(n.sid,n.look&&n.look.fem,n.preset),pos:()=>({x:n.r.g.position.x,z:n.r.g.position.z}),y:0}}
function myPos(){return MODE==="out"?{x:X(P.x),z:Z(P.y)}:{x:PI.x,z:PI.z}}
function freeze(w,on,chat){if(w.kind==="fam"&&typeof FAMILY!=="undefined"){FAMILY.freeze(w,on,chat);return}
 if(w.kind==="rm"){w.rm.talk=on?1:0;w.model.ovf=on&&chat?(t=>talkPose(t+1.3,!!w.talking)):null;return}
 if(w.kind==="out"){w.n.talk=on?1:0;w.model.ovf=on&&chat?(t=>w.wave?wavePose(t):talkPose(t+1.3,!!w.talking)):null;if(on){const a=myPos(),b=w.pos();w.model.tang=Math.atan2(a.x-b.x,a.z-b.z)}return}
 const n=w.n;if(on){if(w.ry0==null)w.ry0=n.r.g.rotation.y;n.ov=(nn,t)=>{const a=myPos(),b=w.pos();nn.r.g.rotation.y=angTo(nn.r.g.rotation.y,Math.atan2(a.x-b.x,a.z-b.z),.12);humanPose(nn.r,chat?(w.wave?wavePose(t):talkPose(t+1.3,!!w.talking)):{aL:.03,aR:-.03,hd:.05})}}
 else{const ry0=w.ry0;n.ov=(x,t)=>{x.r.g.rotation.y=angTo(x.r.g.rotation.y,ry0,.08);npcAnim(x.r,x.kind,t,x.ph);if(Math.abs(angTo(x.r.g.rotation.y,ry0,1)-x.r.g.rotation.y)<.01)x.ov=null}}}
/* ---------- compact strip (works during a chat too) ---------- */
function strip(title,html,items,tg,inConv){
 amenu.innerHTML="<b>"+title+"</b>"+(html||"")+items.map((it,i)=>'<button data-a="'+i+'"'+(it[2]?" disabled":"")+">"+it[0]+"</button>").join("")+(inConv?"":'<button data-a="x" class="ax" aria-label="Close">✕</button>');
 amenu.classList.toggle("cv",!!inConv);amenu.style.display="flex";amenu.style.top="";
 if(tg)hlSet(tg);ovPos();let used=false;
 amenu.querySelectorAll("button").forEach(b=>b.onclick=e=>{e.stopPropagation();if(used)return;used=true;if(b.dataset.a==="x"){closeOpts();return}
  const it=items[+b.dataset.a];if(inConv)amenu.style.display="none";else closeOpts();const r=it&&it[1]&&it[1]();if(r)toast(r)})}
let SELW=null;
function personStrip(w){if(ACTV)return;closeOpts();if(AMB&&w.kind==="out"){const i=+w.sid.slice(1);if(AMB.a===i||AMB.b===i)endAmb()}cur=null;draw();const p=w.p;SELW=w;freeze(w,true,false);const L=lv(p);
 const items=[["💬 "+(L?"Talk to "+dn(p):"Talk to them"),()=>startConv(w)]];
 if(w.sid==="amaka"&&G.crs)items.push(["📚 Ask about exams",()=>startConv(w,"exam")]);
 const b=w.pos();strip(p.k.n?"🧑🏾 "+p.n:"🧍🏾 Stranger",profHTML(p,1),items,{x:b.x,z:b.z,y:w.y,r:.42})}
function onClose(){amenu.classList.remove("cv");amenu.style.top="";if(SELW&&!CV){freeze(SELW,false)}SELW=null}
/* ---------- conversation ---------- */
let CV=null;
const RC2=new THREE.Raycaster();
/* side-on camera angle; outdoors pick the side with a clear view (no kiosk or wall in the way) */
function perp(w){let cache=null;return()=>{const a=myPos(),b=w.pos(),dx=b.x-a.x,dz=b.z-a.z,a1=Math.atan2(-dz,dx),a2=Math.atan2(dz,-dx);
 if(MODE!=="out"||typeof OCC==="undefined")return Math.abs(angTo(yaw,a1,1)-yaw)<Math.abs(angTo(yaw,a2,1)-yaw)?a1:a2;
 if(cache!==null)return cache;
 const mx=(a.x+b.x)/2,mz=(a.z+b.z)/2,o=new THREE.Vector3(mx,1.2,mz);let best=a1,bs=-1;
 const mine=ob=>{for(let q=ob;q;q=q.parent)if(q===pl.g||q===w.model.g)return true;return false};RC2.camera=cam;
 const seen=(cp,tgt)=>{const dv=tgt.clone().sub(cp),L=dv.length();RC2.set(cp,dv.normalize());RC2.far=L;const hs=RC2.intersectObjects(S3.children,true);for(const h of hs){if(h.object.isSprite||!h.object.visible)continue;if(mine(h.object))return true;if(h.distance<L-.35)return false}return true};
 const ha=new THREE.Vector3(a.x,1.5,a.z),hb=new THREE.Vector3(b.x,1.5,b.z);
 [a1,a2,a1+.45,a1-.45,a2+.45,a2-.45,a1+.9,a2+.9,a1-.9,a2-.9].forEach((y,i)=>{const d=new THREE.Vector3(Math.sin(y)*.9,.42,Math.cos(y)*.9).normalize();RC2.set(o,d);RC2.far=6;RC2.camera=cam;const h=RC2.intersectObjects(OCC,false)[0],free=h?h.distance:6,cd=Math.max(1.1,Math.min(free,4.8)-.35),cp=o.clone().addScaledVector(d,cd);
  const sc=Math.min(free,5.2)+(seen(cp,ha)?4:0)+(seen(cp,hb)?4:0)-i*.02;if(sc>bs){bs=sc;best=y}});
 cache=best;return best}}
function approachIn(w){const I=INT[MODE],c=w.pos();let best=null,bd=1e9;for(let a=0;a<16;a++){const an=a/16*Math.PI*2,x=c.x+Math.sin(an)*.95,z=c.z+Math.cos(an)*.95;
 if(blockI(I,x,z))continue;const d=Math.hypot(x-PI.x,z-PI.z);if(d<bd){bd=d;best={x,z}}}return best}
function walkOut(w){let tg=null,tries=0;
 const set=()=>{const n=w.n,base=Math.atan2(P.y-n.y,P.x-n.x);for(let a=0;a<9;a++){const an=base+(a%2?1:-1)*Math.ceil(a/2)*.55,tx=n.x+Math.cos(an)*8,ty=n.y+Math.sin(an)*8;if(!hit(tx,ty)){tg={x:tx,y:ty};T={x:tx,y:ty};return true}}return false};
 return{lbl:"Walking over",start(A){A.step="walk";if(Math.hypot(P.x-w.n.x,P.y-w.n.y)<11){tg={x:P.x,y:P.y};return}if(!set())abortSeq(A,"🚧 Can't get to them from here.")},
  tick(A){A.step="walk";if(Math.hypot(P.x-tg.x,P.y-tg.y)<4.5){T=null;P.mv=0;return true}if(!T){if(++tries>2){abortSeq(A,"🚧 Can't get to them from here.");return false}T={x:tg.x,y:tg.y}}return false}}}
function startConv(w,topic){if(ACTV||CV)return null;const p=w.p,c={w,p,turn:0,state:"pre",said:{},topics:{},q:[],over:false,pat:3+lv(p)*2,first:topic};
 const seq=[];if(w.kind==="out")seq.push(walkOut(w));else{const ap=approachIn(w);if(!ap)return"🚧 Can't get to them from here.";seq.push(PH.walk(ap,"Walking over to "+dn(p)))}
 CV=c;freeze(w,true,true);
 seq.push(PH.face(()=>{const a=myPos(),b=w.pos();return Math.atan2(b.x-a.x,b.z-a.z)},"Turning to "+dn(p)));
 seq.push(talkPhase(c));
 seq.push(PH.anim(1,"Saying bye",(q,A)=>{bubClear();w.talking=0;w.wave=1;A.ov=t=>wavePose(t)}));
 return startSeq({icon:"💬",label:"Talking",seq,cam:{vd:w.kind==="out"?4.8:4.3,vp:.4,vt:1.15,yaw:perp(w)},
  tick:A=>{A.focus=w.pos();if(w.kind==="out"){const a=myPos(),b=w.pos();w.model.tang=Math.atan2(a.x-b.x,a.z-b.z)}},
  onCancel:A=>{bubClear();c.over=true;amenu.style.display="none";return[PH.anim(.8,"Saying bye",(q,B)=>{w.talking=0;w.wave=1;B.ov=t=>wavePose(t)})]},
  onEnd:A=>{bubClear();document.getElementById("st").classList.remove("talking");amenu.style.display="none";amenu.classList.remove("cv");amenu.style.top="";w.wave=0;w.talking=0;freeze(w,false);CV=null;SELW=null;save()}})}
function talkPhase(c){return{lbl:"Talking",start(A){A.step="talk";document.getElementById("st").classList.add("talking");if(c.first==="exam")say(c,examEx(c));else choices(c)},
 tick(A,dt){A.step="talk";A.lbl=c.w.fam?c.p.n+" · Family":c.p.k.n?c.p.n+" · "+LVN[lv(c.p)]:"Talking with a stranger";c.w.talking=c.state==="reply";A.ov=t=>talkPose(t,c.state==="say");
  if((c.state==="say"||c.state==="reply")&&performance.now()>=c.until)next(c);return c.over}}}
function line(who,txt){bubClear();bubble(who,txt);return performance.now()+(1300+txt.length*45)}
function say(c,ex){c.ex=ex;c.state="say";amenu.style.display="none";c.until=line(pl,fill(c,ex.pl))}
function fill(c,s){return s.replace(/\{n\}/g,c.p.n).replace(/\{me\}/g,me())}
function next(c){const ex=c.ex;
 if(c.state==="say"){c.state="reply";c.until=line(c.w.model,fill(c,ex.np));
  /* the exchange takes effect when they answer */
  if(ex.rev)ex.rev.forEach(k=>c.p.k[k]=1);if(ex.d)addPts(c.p,ex.d);else c.p.met=1;if(ex.fx)ex.fx(c);if(ex.d>0)use({mo:1,st:-1});c.turn++;
  if(ex.askIf&&/\?$/.test(ex.np.trim()))ex.ask=ex.askIf;return}
 if(c.state==="reply"){if(ex.end){c.over=true;return}if(ex.ask){const k=ex.ask;ex.ask=null;typeBox(c,k);return}
  if(c.turn>=4+lv(c.p)*2&&!c.tired){c.tired=1;c.ex={np:t(["Abeg I need to dey go. We go talk later!","Sorry, I need to go. Let us talk later!"]),end:1};c.state="reply";c.until=line(c.w.model,c.ex.np);return}
  c.state="choose";bubClear();choices(c)}}
function choices(c){if(typeof BATH!=="undefined")BATH.convHook(c);if(c.w.fam&&typeof FAMILY!=="undefined"){FAMILY.choices(c);return}c.state="choose";const p=c.p,L=lv(p),o=[];
 if(c.sub==="topic"){Object.keys(TOPICS).forEach(k=>o.push([TOPICS[k][0]+" "+TOPICS[k][1],()=>{c.sub=null;say(c,topicEx(c,k))},!!c.topics[k]]));o.push(["← Back",()=>{c.sub=null;choices(c)}])}
 else{
  if(!c.said.greet)o.push([L?"👋 Say hi":"👋 Greet",()=>say(c,greetEx(c))]);
  if(!p.k.prof)o.push(["💼 Ask what they do",()=>say(c,jobEx(c))]);
  o.push(["🗣️ Talk about…",()=>{c.sub="topic";choices(c)}]);
  if(!p.k.fam&&!c.said.fam)o.push(["👪 Ask about family",()=>say(c,famEx(c))]);
  if(!c.said.joke)o.push(["😂 Crack a joke",()=>say(c,jokeEx(c))]);
  if(L>=1&&!c.said.feel)o.push(["🩺 Ask how they feel",()=>say(c,feelEx(c))]);
  if(c.sick&&!c.said.drug)o.push(["💊 Give "+money(2000)+" for drugs",()=>say(c,drugEx(c)),G.cash<2000]);
  if(L>=2&&!c.said.deep)o.push(["💬 Deep talk",()=>say(c,deepEx(c))]);
  if(c.w.sid==="amaka"&&G.crs&&!c.said.exam)o.push(["📚 Ask about exams",()=>say(c,examEx(c))]);
  const dated=G.date&&G.date.sid===c.w.sid;if(!c.said.date&&!dated)o.push(["🍽️ Invite to Balkan Grill",()=>say(c,dateEx(c))]);
  const hungry=p.hu>=50;o.push([L>=2?(hungry?"🏠 Invite home to eat":"🏠 Invite home · not hungry now"):"🏠 Invite home · friends only",()=>say(c,homeEx(c)),L<2||!hungry||!!c.said.home||!!G.guest]);
  o.push(["✍️ Say something…",()=>{typeBox(c,"free")}]);
  o.push(["📇 "+(c.prof?"Hide profile":"Profile"),()=>{c.prof=!c.prof;choices(c)}]);
  o.push(["👋 Say bye",()=>say(c,byeEx(c))])}
 strip("💬 "+(p.k.n?p.n+" · "+LVN[L]:"Stranger"),c.prof?profHTML(p,1):"",o,null,true)}
/* ---------- exchanges: {pl, np, d (points), rev (profile facts), fx, end} ---------- */
/* ---------- exchanges: {pl, np, d (points), rev (profile facts), fx, end, ask} ---------- */
const tod=()=>hr()<12?["Good morning","Good morning"]:hr()<17?["Good afternoon","Good afternoon"]:["Good evening","Good evening"];
function greetEx(c){const ex=greetEx0(c);return typeof CL!=="undefined"?CL.greet(ex):ex}
function greetEx0(c){c.said.greet=1;const p=c.p,L=lv(p),g=t(tod());
 if(L===0)return p.k.n?{pl:g+", {n}!",np:t(["Ah, "+g.toLowerCase()+" o! How you dey?","Oh, "+g.toLowerCase()+"! How are you?"]),d:3,ask:"how"}
  :{pl:g+"! "+t(["How you dey?","How are you?"]),np:t(["I dey fine o. My name na {n}. And you, how you dey?","I'm fine, thanks. My name is {n}. And you, how are you?"]),d:4,rev:["n"],ask:Math.random()<.6?"how":null};
 if(L===1)return{pl:t(["Ah, {n}! How body?","Hey {n}! How are you?"]),np:t(rnd([["Body dey inside cloth!","I'm doing well!"],["I dey o, just dey manage.","I'm managing."]])),d:2};
 return{pl:t(["My person {n}! How far?","{n}, my friend! How's it going?"]),np:t(["{me}! I dey kampe. Long time!","{me}! I'm great. It's been a while!"]),d:2}}
function jobEx(c){const p=c.p,pl=t(["So wetin you dey do for work?","So what do you do for work?"]);
 if(lv(p)===0&&p.pts<6&&Math.random()<.45)return{pl,np:t(["Why you wan know wetin I dey do? 🤨","Why do you want to know what I do? 🤨"]),d:-1,ask:"why"};
 return{pl,np:t(["I be ","I'm a "])+lcf(p.prof)+". "+t(rnd(OK3))+(Math.random()<.5?t([" And you, wetin you dey do?"," And you, what do you do?"]):""),d:3,rev:["prof"],askIf:"yourjob"}}
function topicEx(c,k){c.topics[k]=1;const p=c.p,pl=t(["Wetin you think about ","What do you think about "])+TOPICS[k][1].toLowerCase()+"?";
 if(k===p.hob)return{pl,np:t(LIKE[k]),d:10,rev:["hob"],ask:LIKEQ[k]?"opinion":null};if(k===p.dis)return{pl,np:t(HATE[k]),d:-8,rev:["dis"]};
 return{pl,np:t(rnd([["E dey okay. I no too follow am.","It's okay. I don't really follow it."],["Hmm, e no bad.","Hmm, not bad."],["I no get strong opinion on that one.","I don't have a strong opinion on that."]])),d:1}}
function famEx(c){c.said.fam=1;const p=c.p,pl=t(["How your family dey?","How's your family?"]);if(lv(p)===0)return{pl,np:t(["Ah, na private matter o. We just meet.","That's a bit private. We only just met."]),d:-2};
 return{pl,np:p.fam+". "+t(rnd([["Dem dey fine, thank God.","They're fine, thank God."],["Wahala plenty, but love dey.","Lots of drama, but lots of love."],["Na them make me dey hustle.","They're why I work so hard."]])),d:4,rev:["fam"]}}
function jokeEx(c){c.said.joke=1;const ok=Math.random()<.5+lv(c.p)*.12;return{pl:t(rnd(JOKES)),np:ok?t(["😂 You no well at all!","😂 You're too funny!"]):"…"+t(["Okay. 😐","Okay. 😐"]),d:ok?5:-2}}
function feelEx(c){c.said.feel=1;const p=c.p;if(p.hp<50){c.sick=1;return{pl:t(["How you dey feel? You look tired.","How are you feeling? You look tired."]),np:t(["I no too dey well. Malaria don dey worry me. Wetin you think make I do?","I'm not well. I think it's malaria. What do you think I should do?"]),d:2,ask:"advice"}}
 return{pl:t(["How you dey feel?","How are you feeling?"]),np:t(["I dey kampe, thank God!","I'm feeling great, thank God!"]),d:2}}
function drugEx(c){c.said.drug=1;return{pl:t(["Take this ","Take this "])+money(2000)+t([". Buy drugs and rest.",". Buy some medicine and rest."]),np:t(["God bless you, {me}! I no go forget.","God bless you, {me}! I won't forget this."]),d:8,fx:c=>{G.cash=Math.max(0,G.cash-2000);c.p.hp=Math.min(100,c.p.hp+15);use({mo:3})}}}
function deepEx(c){c.said.deep=1;return{pl:t(rnd([["Sometimes this hustle dey tire me.","Sometimes this hustle wears me out."],["You ever think about japa?","Have you ever thought about moving abroad?"]])),np:t(["Me too. Wetin dey worry you pass?","Same here. What's worrying you most?"]),d:4,ask:"worry"}}
function examEx(c){c.said.exam=1;return{pl:t(["{n}, how you dey prepare for exams?","{n}, how do you prepare for exams?"]),np:t(["Past questions! Lecturers dey repeat questions.","Past questions! Lecturers repeat questions."]),d:3,fx:()=>{if(G.exd!==day()){G.exd=day();use({sm:2})}}}}
function dateEx(c){c.said.date=1;const p=c.p,L=lv(p),ch=[p.pts>=8?.55:.15,.75,.92,1][L],ok=Math.random()<ch;
 const pl=t(["Make we go chop for Balkan Grill. My treat!","Let's eat at Balkan Grill. My treat!"]);
 if(!ok)return{pl,np:L?t(["I no fit today. Another time!","I can't today. Another time!"]):t(["Ah, I no sabi you like that yet. Maybe later.","I don't know you well enough yet. Maybe later."]),d:L?0:-1};
 return{pl,np:t(["Okay o! I go meet you for Balkan Grill. Na you go pay, abi? 😄","Okay! I'll meet you at Balkan Grill. You're paying, right? 😄"]),d:3,ask:"pay",fx:c=>{G.date={sid:c.w.sid,day:day(),look:c.w.look};toast("🍽️ "+c.p.n+" will meet you at Balkan Grill until tomorrow night.")}}}
function homeEx(c){c.said.home=1;return{pl:t(["You look hungry. Come my house make we chop!","You look hungry. Come to my place and eat!"]),np:t(["Food? I dey hungry well well! Make we go.","Food? I'm really hungry! Let's go."]),d:2,
 fx:c=>{G.guest={sid:c.w.sid,day:day(),look:c.w.look};toast("🏠 "+c.p.n+" is coming to your house. Go home and serve food from your fridge.")}}}
function byeEx(c){const ex=byeEx0(c);return typeof CL!=="undefined"?CL.bye(ex):ex}
function byeEx0(c){return{pl:t(rnd([["I dey go. Take care!","I'm off. Take care!"],["Make I dey go, later!","I should go. See you later!"]])),np:lv(c.p)?t(["Later, {me}! Safe journey.","See you, {me}! Safe journey."]):t(["Okay, bye o.","Okay, bye."]),d:c.turn?1:0,end:1}}
/* ---------- typed replies: understand what the player typed, answer THAT, and keep the thread going ---------- */
const IN={rude:/\b(mind your|your business|stupid|fool|mumu|idiot|shut up|ode|useless|olodo|nonsense|get lost|foolish|dumb|ugly|bastard|werey|oloshi)\b/,
 look:/\b(find|finding|look|looking|search|searching|no work|jobless|unemployed|no job|job hunting|hunting)\b/,
 work:/\b(work|working|job|hustle|employ|employed|cv|interview|vacancy|apply|office|career|business|shop|sell|selling|trade|trader)\b/,
 school:/\b(school|student|study|studying|uni|university|poly|polytechnic|jamb|exam|exams|class|read|reading|book|books|lecture|course|waec|degree)\b/,
 friend:/\b(friend|friends|curious|know you|gist|chat|interested|no vex|sorry|small talk|friendly|connect|network|just asking|nothing much)\b/,
 nice:/\b(beautiful|handsome|fine girl|fine boy|nice|kind|respect|good person|fresh|sweet|cool|pretty|smart)\b/,
 yes:/\b(yes|yeah|yea|yep|sure|ok|okay|of course|i go come|i dey come|na so|true|correct|why not|i agree|good idea|great idea|i go pay|i will pay|i'll pay|my treat|no wahala|no problem|i no mind|abeg yes|definitely|absolutely|sharp sharp)\b/,
 no:/\b(no|nope|nah|i no fit|never|no way|split|half|shared|share|you go pay|you pay|i no get|not really|i can't|i cannot|i don't)\b/,
 good:/\b(fine|good|great|well|kampe|okay|ok|alright|happy|blessed|thank god|cool|i dey|better|strong|perfect|excellent|wonderful)\b/,
 bad:/\b(tired|tire|sick|ill|hungry|broke|stress|stressed|bad|sad|wahala|problem|weak|down|bored|angry|vex|frustrated|depressed|worried|malaria|headache|fever)\b/,
 doctor:/\b(hospital|doctor|clinic|drug|drugs|medicine|rest|water|sleep|pharmacy|chemist|test|treatment|paracetamol|nurse|eat|food)\b/,
 money:/\b(money|cash|pay|bill|bills|rent|salary|broke|naira|economy|price|prices|debt|loan|landlord|fuel)\b/,
 love:/\b(love|girlfriend|boyfriend|wife|husband|babe|relationship|heart|crush|partner|breakup|broke up|marriage|wedding)\b/,
 family:/\b(family|mama|papa|mum|mom|dad|mother|father|brother|sister|pikin|children|kids|parents|uncle|aunty|aunt)\b/,
 thanks:/\b(thank|thanks|thank you|tanks|e se|ese|dalu|na gode|bless you)\b/,
 bye:/\b(bye|goodbye|see you|see you later|later o|i dey go now|i'm going now|i have to go|make i dey go|take care|good night)\b/,
 hello:/^ (hi|hello|hey|how far|good morning|good afternoon|good evening|sup|wassup|whatsup)\b/};
const has=(s,k)=>IN[k].test(s);
/* Pidgin to English: the NPC "hears" both, so typed Pidgin, English or a mix all get understood */
const PID=[[/\bwetin\b/,"what"],[/\babeg\b/,"please"],[/\bchop\b/,"eat food"],[/\buna\b/,"you"],[/\bhow far\b/,"hello how are you"],[/\bhow body\b/,"how are you"],[/\bwahala\b/,"problem"],[/\bsabi\b/,"know"],[/\bpikin\b/,"child"],[/\boga\b/,"boss"],[/\bkpele\b/,"sorry"],[/\bmake we\b/,"let us"],[/\bcomot\b/,"leave"],
 [/\bi no\b/,"i do not"],[/\bi don\b/,"i have"],[/\bfit\b/,"can"],[/\bwaka\b/,"walk go"],[/\bvex\b/,"angry"],[/\bbelle\b/,"hungry stomach"],[/\behen\b/,"yes"],[/\bna so\b/,"yes true"],[/\bjapa\b/,"travel abroad"],[/\bowambe\b/,"party"],[/\bshayo\b/,"drink"],[/\bdanfo\b/,"bus traffic"],[/\bnepa\b/,"power light"],[/\bokada\b/,"bike"],
 [/\b(ego|owo|kudi|kobo)\b/,"money"],[/\boya\b/,"come on let us"],[/\babi\b/,"right"],[/\bshey\b/,"is it"],[/\b(padi|paddy|my guy)\b/,"friend"],[/\bomo\b/,"wow"],[/\bkampe\b/,"fine"],[/\bi no well\b/,"sick"],[/\bdey go\b/,"going"],[/\bdey come\b/,"coming"],[/\bgist\b/,"talk chat"],[/\bdash me\b/,"give me money"],[/\bborrow me\b/,"lend me money"],[/\bwey\b/,"that"],[/\bsef\b/,"even"],[/\bno be\b/,"is not"]];
function toEn(s){let o="";PID.forEach(([r,e])=>{if(r.test(s))o+=" "+e});return o?o+" ":""}
const STOP2=/^(that|this|with|what|have|your|from|they|them|then|than|just|like|want|know|will|would|could|about|there|their|where|which|when|been|were|very|really|some|also|make|dey|una|abeg|please|okay|thanks|because|today|tomorrow|yesterday)$/;
function smart(c,s,raw,kind){const p=c.p,R=(pg,en,d,o)=>Object.assign({np:t([pg,en]),d},o||{}),pts=p.pts||0;
 if(/\b(borrow|lend me|loan|give me money)\b/.test(s))return pts>=50?R("How much you need? Make I see wetin I fit do.","How much do you need? Let me see what I can do.",1):R("Omo, money no dey o. Na wetin everybody dey find.","Sorry, I don't have money. Everybody's looking for it.",0);
 if(/\b(sorry|my bad|forgive|apologi)\b/.test(s))return R("No wahala, e don pass.","No problem, it's forgotten.",3);
 if(/\b(joke|funny|make me laugh)\b/.test(s))return R("Why the man carry ladder go church? Because dem say make we go higher! 😂","Why did the man bring a ladder to church? They said go higher! 😂",3);
 if(/\b(haha|lol|lmao|😂|🤣)\b/.test(raw.toLowerCase())||/😂|🤣/.test(raw))return R("😂😂 You no well!","😂😂 You're crazy!",2);
 if(/\b(what is happening|what's happening|what is up|what's up|wassup|what is going on|wetin dey happen|wetin dey sup|what dey happen)\b/.test(s))return R("Nothing much o, just dey hustle. Your side nko?","Not much, just hustling. What about you?",2,{ask:"how"});
 if(/\b(what time|time now|wetin be the time)\b/.test(s))return R("Na "+clock()+" now.","It's "+clock()+".",1);
 if(/\bwhere\b/.test(s)){const pl=(s.match(/\b(supermarket|market|bank|office|campus|university|club|gym|salon|hospital|clinic|church|mosque|tech hub|restaurant|mama put)\b/)||[])[1];if(pl)return R("The "+pl+"? E no far. Check your map, e dey there.","The "+pl+"? It's not far. Check your map.",2)}
 if(/\b(let us|lets|let's|hang out|go out|join me|come with me|visit)\b/.test(s))return pts>=30?R("Oya now! Tell me when, I dey.","Sure! Just tell me when.",4):R("Hmm, maybe another time. We never too know each other.","Maybe another time. We don't know each other well yet.",0);
 if(/\b(hot|heat|rain|sun|weather|cold|harmattan)\b/.test(s))return R("This weather no be here o! Lagos heat dey do anyhow.","This weather is something else! The heat is crazy.",2);
 if(/\b(power|light|electricity|generator|gen|fuel)\b/.test(s))return R("Light? NEPA don take am since morning. Na gen we dey use.","Power? It's been out since morning. We're on the generator.",2);
 if(/\b(traffic|bus|go slow|bike|keke|bridge|transport)\b/.test(s))return R("Traffic for this city na another level. I spend two hours for road today!","Traffic here is another level. I spent two hours on the road today!",2);
 if(/\b(jollof|rice|suya|amala|eba|egusi|pepper soup|bole|beans|noodles|indomie|bread|plantain|dodo|food|eat)\b/.test(s))return R("You don dey make me hungry now 😂. Jollof na life!","Now you're making me hungry 😂. Jollof is life!",3);
 if(/\b(party|club|dance|wedding|birthday)\b/.test(s))return R("Party? Count me in! I go wear my best cloth.","A party? Count me in! I'll wear my best outfit.",3);
 if(/\b(god|church|mosque|pray|prayer|allah|jesus|amen)\b/.test(s))return R("Amen o! God dey for us.","Amen! God is with us.",3);
 if(/\b(phone|data|airtime|network|wifi|internet)\b/.test(s))return R("Data don cost well well. My subscription finish since yesterday.","Data is so expensive. Mine ran out yesterday.",2);
 if(/\b(help|assist|favour|favor)\b/.test(s))return R("Wetin you need help with? Talk am.","What do you need help with? Tell me.",2,{ask:"free"});
 if(/\b(travel abroad|abroad|canada|uk|america|visa)\b/.test(s))return R("Japa? Everybody dey plan am. Me I go stay hustle here first.","Moving abroad? Everyone's planning it. I'll keep hustling here for now.",2);
 if(/\b(do you like|you like|what do you think|wetin you think|your opinion)\b/.test(s)){const m=raw.toLowerCase().match(/(?:like|think (?:about|of)|opinion (?:on|about))\s+([a-z ]{3,24})/);const th=m?m[1].trim():"that";return R(th+"? E dey okay. Wetin you think?",th[0].toUpperCase()+th.slice(1)+"? It's alright. What do you think?",2,{ask:"opinion"})}
 if(has(s,"yes"))return R("Okay o, no wahala.","Okay, sounds good.",1);
 if(has(s,"no"))return R("Okay, I hear you.","Okay, I hear you.",0);
 /* last resort: pick up the main word they used and ask about it */
 const words=raw.toLowerCase().replace(/[^a-z' ]/g," ").split(/\s+/).filter(w=>w.length>=4&&!STOP2.test(w));if(words.length){const w=words.sort((a,b)=>b.length-a.length)[0];return R(w[0].toUpperCase()+w.slice(1)+"? Hmm, tell me more about that one.",w[0].toUpperCase()+w.slice(1)+"? Hmm, tell me more about that.",1,{ask:"free"})}
 return null}
const norm=raw=>" "+raw.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9'?₦ ]+/g," ").replace(/\s+/g," ").trim()+" ";
/* "I'm not fine", "I no dey well", "no be good" all mean bad */
const NEGB=/\b(not|no|never|don't|dont|isn't|isnt|aint|ain't|no dey|no too|no be|nor)\s+(so\s+|too\s+|really\s+|dey\s+|feeling\s+|very\s+)?(fine|good|great|well|okay|ok|happy|cool|alright|better|strong)\b/;
function feel(s){if(NEGB.test(s)||has(s,"bad"))return "bad";if(has(s,"good"))return "good";return null}
/* what the player said they do: "I'm a teacher", "I be trader", "I work as a driver", "I sell shoes", "I study law" */
const STOPW=/^(fine|good|ok|okay|alright|tired|here|happy|sorry|not|no|just|curious|looking|going|coming|from|well|great|very|so|also|still|doing|feeling|trying|interested|hungry|sick|broke|bored|cool|new|the|a|an|in|at|on|with|your|you|fit|dey|bit|little)$/i;
function grab(raw,res){for(const r of res){const m=raw.match(r);if(m&&m[1]){const w=m[1].replace(/[.!?,].*$/,"").replace(/\s+(by the way|o|sha|abeg|too|also|now|oo|ooo|na im be that)\s*$/i,"").replace(/\b(and|but|so|because|abi|sha|o)\b.*$/i,"").trim().split(/\s+/).slice(0,4);if(!w[0]||STOPW.test(w[0]))continue;return w.join(" ")}}return null}
const JOBX=[/\bi(?:'m| am| be) (?:a |an |one )?([a-z][a-z ]{2,30})/i,/\bi work (?:as|for|in|at) (?:a |an |the )?([a-z][a-z ]{2,30})/i,/\bi (?:sell|dey sell) ([a-z][a-z ]{2,30})/i,/\bi (?:do|dey do) ([a-z][a-z ]{2,30})/i];
const STUDYX=[/\bi (?:study|dey study|read|dey read|am studying|'m studying) ([a-z][a-z ]{2,30})/i,/\b(?:studying|course is|my course na|reading) ([a-z][a-z ]{2,30})/i];
const isQ=(raw,s)=>/\?\s*$/.test(raw)||/^ (and you|what about you|how about you|you nko|your own nko|wetin|what|where|who|why|how|when|which|do you|are you|did you|can you|will you|have you|na wetin|abi|you dey|you get|is it|you be)\b/.test(s);
const AREAS2=["Yaba","Surulere","Ikeja","Ajah","Mushin","Ikorodu","Festac","Lekki","Oshodi","Ojota"];
function about(c,s){/* answer a question the player asked back */const p=c.p,h=hsh(c.w.sid||p.n),R=(pg,en,d,o)=>Object.assign({np:t([pg,en]),d},o||{});
 if(/\b(your name|wetin be your name|who are you|call you)\b/.test(s))return R("My name na "+p.n+".","My name is "+p.n+".",2,{rev:["n"]});
 if(/\b(what do you do|wetin you dey do|your work|your job|you dey work|do you work|what work)\b/.test(s))return R("I be "+lcf(p.prof)+". "+t(["E no easy but we move.","It's not easy, but we keep going."]),"I'm "+aN(lcf(p.prof))+". It's not easy, but we keep going.",3,{rev:["prof"]});
 if(/\b(where|which area|which side)\b.*\b(live|stay|dey stay|from|come from)\b|\bwhere you dey\b/.test(s))return R("I dey stay for "+AREAS2[h%AREAS2.length]+".","I live in "+AREAS2[h%AREAS2.length]+".",2);
 if(/\b(how old|your age|wetin be your age)\b/.test(s))return R("I don reach "+(19+h%15)+". Why you dey ask? 😄","I'm "+(19+h%15)+". Why do you ask? 😄",1);
 if(/\b(family|married|wife|husband|children|pikin|kids|parents)\b/.test(s))return lv(p)?R(p.fam+". Dem dey fine, thank God.",p.fam+". They're fine, thank God.",3,{rev:["fam"]}):R("Ah, family matter na private o. We just meet.","That's a bit private. We only just met.",-1);
 if(/\b(hobby|for fun|free time|interests|what do you like|wetin you like|what do you enjoy)\b/.test(s))return R("Me? I like "+TOPICS[p.hob][1].toLowerCase()+" well well.","Me? I really like "+TOPICS[p.hob][1].toLowerCase()+".",3,{rev:["hob"]});
 if(/\b(how are you|how you dey|how body|how far|how's it going|how is it going|you dey alright|are you ok|are you okay)\b/.test(s))return p.hp<50?R("I no too dey well sha. Body dey weak.","Honestly, I'm not feeling great. I feel weak.",2):R("I dey kampe, thank God!","I'm doing great, thank God!",2);
 if(/\b(and you|what about you|how about you|you nko|your own nko)\b/.test(s)){
  if(c.ask==="how")return p.hp<50?R("Me? I no too dey well, but I go survive.","Me? I'm not feeling great, but I'll survive.",2):R("Me too, I dey fine. Thanks for asking!","I'm fine too. Thanks for asking!",3);
  if(c.ask==="yourjob"||c.ask==="why")return R("Me? I be "+lcf(p.prof)+".","Me? I'm "+aN(lcf(p.prof))+".",3,{rev:["prof"]});
  return R("Me? I dey manage o.","Me? I'm managing.",1)}
 if(/\b(hungry|eat|chop|food)\b/.test(s))return p.hu>=50?R("Honestly, belle dey sound. I never chop since morning.","Honestly, I'm hungry. I haven't eaten since morning.",2):R("No, I don chop. Thank you.","No, I've eaten. Thank you.",1);
 return null}
function reply(c,kind,raw){if(c.w&&c.w.fam&&typeof FAMILY!=="undefined"){const fr=FAMILY.reply(c,kind,raw);if(fr)return fr}const s=norm(raw)+toEn(norm(raw)),p=c.p,R=(pg,en,d,o)=>Object.assign({np:t([pg,en]),d},o||{});c.ask=kind;
 if(has(s,"rude"))return R("See this one! Abeg comot for my front.","Wow. Please leave me alone.",-7,{end:1});
 /* first pass (chat.js): news, where they are from, questions about this person, plans, opinions */
 const early=typeof CHAT!=="undefined"&&!/^(course|worktype|pay|advice)$/.test(kind)?CHAT.pre(c,s,raw,kind):null;if(early)return early;
 const f=feel(s),sell=grab(raw,[/\bi (?:sell|dey sell|am selling|'m selling) ([a-z][a-z ]{2,30})/i]),job=sell?null:grab(raw,JOBX),crs0=grab(raw,STUDYX),crs=crs0&&crs0[0].toUpperCase()+crs0.slice(1);let skipQ=false;
 /* the player answered and asked something back: answer both */
 const q=isQ(raw,s)?about(c,s):null;
 const mix=(a,b)=>{if(!b||(b.rev&&a.rev&&b.rev.some(k=>a.rev.includes(k))))return a;return Object.assign({},a,{np:a.np+" "+b.np,d:(a.d||0)+(b.d||0),rev:(a.rev||[]).concat(b.rev||[]),ask:b.ask||null})};
 let r=null;
 if(kind==="why"){
  if(has(s,"look"))r=R("Ah, you dey find work? Wetin you sabi do?","Oh, you're looking for work? What kind of work do you do?",5,{ask:"worktype"});
  else if(has(s,"school")&&!job)r=R("Student? Respect. Wetin you dey study?","A student? Respect. What are you studying?",4,{ask:"course"});
  else if(job&&/student/.test(job))r=R("Student? Respect. Wetin you dey study?","A student? Respect. What are you studying?",4,{ask:"course"});
  else if(job&&!has(s,"friend"))r=R("Ah, you be "+job+"? Nice one. Me I be "+lcf(p.prof)+".","Oh, you're "+aN(job)+"? Nice. I'm "+aN(lcf(p.prof))+".",5,{rev:["prof"]});
  else if(has(s,"school"))r=R("Student? Respect. Wetin you dey study?","A student? Respect. What are you studying?",4,{ask:"course"});
  else if(has(s,"work"))r=R("Okay, you dey hustle too. Me I be "+lcf(p.prof)+".","Okay, you're hustling too. I'm "+aN(lcf(p.prof))+".",4,{rev:["prof"]});
  else if(has(s,"friend")||has(s,"nice"))r=R("Okay o, no wahala. Since you wan be my friend, I be "+lcf(p.prof)+".","Okay, fair enough. Since you want to be friends, I'm "+aN(lcf(p.prof))+".",4,{rev:["prof"]});
  else if(has(s,"thanks"))r=R("Okay. I be "+lcf(p.prof)+", if you must know.","Okay. I'm "+aN(lcf(p.prof))+", if you must know.",2,{rev:["prof"]})}
 else if(kind==="how"){
  if(f==="bad")r=R("Ah, sorry o. Wetin happen?","Oh, sorry to hear that. What happened?",3,{ask:"whatwrong"});
  else if(f==="good")r=R("Na God o! Good to hear.","Glad to hear that!",2)}
 else if(kind==="whatwrong"){const fx=()=>use({mo:3,st:-4});
  if(has(s,"money"))r=R("Money matter no easy for this economy. E go better, hold on.","Money is tight in this economy. It will get better, hang in there.",5,{fx});
  else if(has(s,"love"))r=R("Heartbreak? Ah, sorry. Time go heal am.","Heartbreak? I'm sorry. Time will heal it.",5,{fx});
  else if(has(s,"family"))r=R("Family wahala dey pain. Make you talk to them calm calm.","Family trouble hurts. Try talking to them calmly.",5,{fx});
  else if(has(s,"school"))r=R("School stress? Read small small, you go pass.","School stress? Study a little every day, you'll pass.",5,{fx});
  else if(/\b(sick|ill|malaria|fever|headache|weak)\b/.test(s))r=R("Abeg go clinic make dem check you. No self-medicate.","Please go to a clinic and get checked. Don't self-medicate.",5,{fx});
  else if(/\b(hungry|food|chop)\b/.test(s))r=R("Hunger no good. Mama Put dey for road side, go chop something.","Being hungry is no fun. The Mama Put by the road is close, go eat something.",4,{fx});
  else if(/\b(tired|tire|work|sleep)\b/.test(s))r=R("You need rest. Go house sleep small.","You need rest. Go home and sleep a little.",4,{fx});
  else if(has(s,"look"))r=R("Job hunting dey tire person. Check the Office, dem dey hire.","Job hunting is exhausting. Check the Office, they're hiring.",4,{fx})}
 else if((kind==="worktype"||kind==="yourjob"||kind==="why"||kind==="free")&&sell){r=R("You dey sell "+sell+"? Business na the way! How market dey?","You sell "+sell+"? Business is the way! How are sales?",5,{ask:"how"})}
 else if(kind==="worktype"||kind==="yourjob"){
  if(job&&!has(s,"look")&&!has(s,"school"))r=R("A "+job+"? Nice one! "+(kind==="worktype"?"Check the Office or Career hub for "+job+" work.":"Work no easy, but we move."),"A"+aN(job).slice(1)+"? Nice! "+(kind==="worktype"?"Check the Office or the Career hub for "+job+" jobs.":"Work isn't easy, but we keep going."),4);
  else if(has(s,"school"))r=R("Book don catch you! Wetin you dey study?","Studying? What are you studying?",3,{ask:"course"});
  else if(has(s,"look"))r=R("No worry, something go show. Try the Office.","Don't worry, something will come up. Try the Office.",4);
  else if(/\b(code|coding|tech|developer|programmer|computer|design)\b/.test(s))r=R("Tech? Go Tech Hub, dem dey find people like you.","Tech? Go to the Tech Hub, they need people like you.",5);
  else if(/\b(anything|any work|everything|any)\b/.test(s))r=R("Any work? Try Sales rep for the Office. Dem no dey ask plenty.","Anything? Try Sales rep at the Office. They don't ask for much.",3);
  else if(has(s,"work"))r=R("Okay o. Everybody get their hustle.","Okay. Everyone has their hustle.",2)}
 else if(kind==="course"){const cs=crs||(s.trim().split(" ").length<=3?raw.trim().replace(/[.!?]+$/,""):null);
  if(/\b(medicine|mbbs|nursing|pharmacy)\b/.test(s))r=R(cs+"? Doctor in the making! Your parents go proud.",cs+"? A doctor in the making! Your parents must be proud.",5);
  else if(/\b(law|llb)\b/.test(s))r=R("Law? Barrister! Abeg defend me if wahala come 😂","Law? A lawyer! Please defend me if I get in trouble 😂",5);
  else if(/\b(computer|cs|engineering|tech|software)\b/.test(s))r=R(cs+"? Tech money dey o. Japa loading 😄",cs+"? Tech pays well. Japa loading 😄",5);
  else if(cs)r=R(cs[0].toUpperCase()+cs.slice(1)+"? Correct course. You go make am.",cs+"? Good course. You'll make it.",4)}
 else if(kind==="yourjob"){}
 else if(kind==="opinion"){if(has(s,"no")&&!has(s,"yes"))r=R("Ehn? Okay o, everybody get their own.","Hmm, okay. Everyone has their own taste.",-1);else if(has(s,"yes")||has(s,"nice")||f==="good")r=R("Correct! You be my person.","Exactly! You're my kind of person.",5)}
 else if(kind==="pay"){if(has(s,"no")||has(s,"money"))r=R("Ehen? Then we go split am o 😂","Oh? Then we'll split it 😂",0);else if(has(s,"yes"))r=R("Correct person! 😄","That's what I like to hear! 😄",2)}
 else if(kind==="advice"){if(has(s,"doctor"))r=R("You talk true. I go go clinic. Thank you!","You're right. I'll go to the clinic. Thank you!",4,{fx:c=>{c.p.hp=Math.min(100,c.p.hp+5)}});else if(f||s.trim())r=R("Okay o, I go try am. Thank you.","Okay, I'll try that. Thank you.",2)}
 else if(kind==="worry"){const fx=()=>use({mo:4,st:-6});
  if(has(s,"money")||has(s,"look")||has(s,"work"))r=R("This economy no easy. We go make am together.","This economy is hard. We'll make it together.",5,{fx});
  else if(has(s,"family"))r=R("Family matter dey heavy. Make you call them, talk am out.","Family can weigh on you. Call them and talk it through.",5,{fx});
  else if(has(s,"love"))r=R("Love matter? Take am easy, one day at a time.","Relationships? Take it easy, one day at a time.",5,{fx});
  else if(has(s,"school"))r=R("Exams? You go pass. Read small small every day.","Exams? You'll pass. Study a little every day.",5,{fx});
  else if(f==="bad")r=R("Rest well, my friend. You no be machine.","Rest well. You're not a machine.",5,{fx})}
 else if(kind==="free"){/* the player just said something */
  if(has(s,"bye"))r=R("Okay o, safe journey!","Okay, safe journey!",1,{end:1});
  else if(has(s,"thanks"))r=R("You welcome!","You're welcome!",2);
  else if(IN.hello.test(s))r=q?R("How far!","Hey!",2):R("How far! I dey o.","Hey! I'm good.",2);
  else if(/\b(hungry|belle)\b/.test(s))r=p.hu<50?R("Hungry? Mama Put dey for road side. Make we go chop!","Hungry? The Mama Put is just by the road. Let's go eat!",3):R("Ehen, me too! Belle dey sound since morning.","Me too! I've been hungry since morning.",3);
  else if(f==="bad")r=R("Ah, sorry. Wetin happen?","Oh no. What happened?",3,{ask:"whatwrong"});
  else if(f==="good"&&!isQ(raw,s))r=R("Good to hear! Na God o.","Good to hear!",2);
  else if(job&&!q)r=R("You be "+job+"? I no know say you dey do that one. Respect!","You're "+aN(job)+"? I didn't know that. Respect!",3);
  else if(has(s,"nice"))r=R("Ehen! Thank you o 😊","Aww, thank you 😊",4);
  else if(has(s,"love"))r=R("Love matter? Tell me more o 👀","Love life? Tell me more 👀",3);
  else if(/\b(borrow|lend me|dash me|give me money)\b/.test(s))r=smart(c,s,raw,kind);
   else if(/\b(i have eaten|i don chop|i ate|i've eaten|i don eat)\b/.test(s))r=R("Ehen, your belle don full. Me I never chop since morning o.","Lucky you, you've eaten. I haven't eaten since morning.",2);
   else if(/\b(friend|padi|my person)\b/.test(s)&&/\b(you|una)\b/.test(s))r=R("Ah, na my person you be! 🤝","Aww, you're my person too! 🤝",5);
   else if(/\b(what is happening|what's happening|what is up|what's up|wassup|what is going on|wetin dey happen|wetin dey sup|what dey happen|anything new|any news)\b/.test(s))r=R("Nothing much o, just dey hustle. Your side nko?","Not much, just hustling. What about you?",2,{ask:"how"});
   else if(/\b(let us|let's|lets|hang out|go out|join me|come with me)\b/.test(s))r=smart(c,s,raw,kind);
   else if(has(s,"money"))r=R("Money matter na everybody problem for this Lagos.","Money is everybody's problem in this city.",2);
  else if(has(s,"school"))r=R("School? Abeg how e dey go?","School? How's it going?",2,{ask:"how"});
  else if(has(s,"look")||has(s,"work"))r=R("Hustle no dey finish. Wetin you dey do now?","The hustle never ends. What are you doing these days?",2,{ask:"yourjob"});
  else if(/\b(football|ball|music|afrobeats|movie|nollywood|politics|food|gaming|business|fashion|church|mosque)\b/.test(s)){const k=Object.keys(TOPICS).find(k=>s.includes(" "+TOPICS[k][1].toLowerCase().split(" ")[0])||s.includes(" "+k));
   skipQ=true;if(k===p.hob)r=R("Ah! You talk my favourite thing! "+t(LIKE[k]),"Oh! That's my favourite thing! "+t(LIKE[k]),8,{rev:["hob"]});else if(k===p.dis)r=R("Abeg, no be that one I wan talk about.","Please, I'd rather not talk about that.",-3,{rev:["dis"]});else r=R("Hmm, e dey okay. I no too follow am.","Hmm, it's okay. I don't really follow it.",1)}}
 if(q&&r&&!skipQ)return mix(r,q);if(skipQ&&r)return r;if(q)return q;if(r)return r;
 {const late=typeof CHAT!=="undefined"&&/^(course|worktype|pay|advice)$/.test(kind)?CHAT.pre(c,s,raw,kind):null;if(late)return late;const sm=smart(c,s,raw,kind);if(sm)return sm;if(isQ(raw,s))return R("Hmm, na good question o. Make I think am first.","Hmm, good question. Let me think about it.",1)}
 /* didn't understand: say so and let them try again, once */
 if(!c.retry){c.retry=1;return R("Ehn? I no understand wetin you mean. Talk am again?","Sorry? I didn't get that. Can you say it another way?",0,{ask:kind})}
 c.retry=0;return R("Okay o.","Okay.",0)}
const QUICK={why:[["I dey find work","I'm looking for work"],["Just curious","Just curious"],["I wan make friends","I want to make friends"]],
 how:[["I dey fine, and you?","I'm fine, and you?"],["Body dey tire me","I'm tired"]],yourjob:[["I be student","I'm a student"],["I dey find work","I'm looking for work"]],
 opinion:[["Yes o!","Yes!"],["No be my thing","Not my thing"]],pay:[["Sure, I go pay","Sure, I'll pay"],["Make we split am","Let's split it"]],
 advice:[["Go see doctor","See a doctor"],["Drink water, rest","Drink water and rest"]],worry:[["Money matter","Money"],["Family wahala","Family"],["Exams","Exams"]],
 whatwrong:[["Money matter","Money problems"],["I no dey well","I'm not well"],["Work dey stress me","Work stress"]],worktype:[["Anything wey dey","Anything really"],["I be programmer","I'm a programmer"]],
 course:[["Computer Science","Computer Science"],["Medicine","Medicine"],["Law","Law"]],free:[["Where you dey stay?","Where do you live?"],["You like football?","Do you like football?"],["Thank you o","Thank you"]]};
function quick(k){const l=LG();return (QUICK[k]||[]).map(q=>l==="pg"?q[0]:l==="en"?q[1]:q[0])}
function typeBox(c,kind){c.state="type";c.ask=kind;const qs=quick(kind);
 amenu.innerHTML="<b>✍️ "+(kind==="free"?t(["Talk to ","Say something to "]):t(["Answer ","Answer "]))+(c.p.k.n?c.p.n:t(["the person","them"]))+"</b>"+
  '<div class="ty"><input id="tyI" maxlength="80" autocomplete="off" enterkeyhint="send" placeholder="'+t(["Type wetin you wan talk…","Type your answer…"])+'"><button id="tyS">Send</button></div>'+
  qs.map((q,i)=>'<button data-q="'+i+'">'+q+"</button>").join("")+'<button data-q="skip">'+t(["Skip","Skip"])+"</button>";
 amenu.classList.add("cv");amenu.style.display="flex";amenu.style.top="";ovPos();
 const inp=document.getElementById("tyI");let used=false;
 const send=txt=>{if(used)return;txt=(txt||"").trim().slice(0,80);if(!txt)return;used=true;amenu.style.display="none";
  c.ex=Object.assign(reply(c,kind,txt),{pl:txt,typed:1});c.state="say";c.until=line(pl,txt)};
 document.getElementById("tyS").onclick=e=>{e.stopPropagation();send(inp.value)};
 inp.onkeydown=e=>{e.stopPropagation();if(e.key==="Enter"){e.preventDefault();send(inp.value)}};
 amenu.querySelectorAll("[data-q]").forEach(b=>b.onclick=e=>{e.stopPropagation();if(b.dataset.q==="skip"){if(used)return;used=true;c.state="choose";bubClear();choices(c);return}send(qs[+b.dataset.q])});
 try{inp.focus({preventScroll:true})}catch(_){}}
/* ---------- visitors: restaurant date and guest at home ---------- */
let VIS={resto:null,home:null};
function valid(v){return v&&v.day>=day()-1}
function spawnVis(k,rec,place){const I=INT[k],r=mkP(rec.look||LOOKS[0],I.sc),w={sid:rec.sid,kind:"vis",model:r,look:rec.look,p:person(rec.sid,rec.look&&rec.look.fem),x:place.x,z:place.z,ph:0,mv:0,sw:place.sit?1:0,sit:place.sit||null,tg:null,y:0};
 w.pos=()=>({x:r.g.position.x,z:r.g.position.z});const prox=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,1.6,8),new THREE.MeshBasicMaterial());prox.position.y=.8;prox.visible=false;r.g.add(prox);
 w.pick={meshes:[prox],on:()=>visStrip(k,w)};I.picks=I.picks||[];I.picks.push(w.pick);return w}
function despawn(k){const w=VIS[k];if(!w)return;const I=INT[k];w.model.g.parent&&w.model.g.parent.remove(w.model.g);if(I&&I.picks)I.picks=I.picks.filter(q=>q!==w.pick);VIS[k]=null}
function syncVis(){
 if(MODE==="resto"){if(valid(G.date)&&!VIS.resto)VIS.resto=spawnVis("resto",G.date,{x:-2.45,z:-2.6,sit:{x:-2.45,z:-2.6,ry:Math.PI/2}});if(!valid(G.date)&&VIS.resto&&!ACTV)despawn("resto")}
 if(MODE==="home"){if(valid(G.guest)&&!VIS.home)VIS.home=spawnVis("home",G.guest,{x:.9,z:.3});if(!valid(G.guest)&&VIS.home&&!ACTV)despawn("home")}
 if(G.date&&!valid(G.date))G.date=null;if(G.guest&&!valid(G.guest))G.guest=null}
function driveVis(dt){const w=VIS[MODE];if(!w)return;
 if(w.tg){const dx=w.tg.x-w.x,dz=w.tg.z-w.z,d=Math.hypot(dx,dz);if(d<.06){w.x=w.tg.x;w.z=w.tg.z;w.tg=null;w.mv=0;if(w.then)w.then()}else{const s=Math.min(d,dt*1.15);w.x+=dx/d*s;w.z+=dz/d*s;w.ph+=dt*8;w.mv=1}}
 if(w.sit)w.sw=Math.min(1,w.sw+dt/.7);else w.sw=Math.max(0,w.sw-dt/.7);
 if(!w.tg&&!w.sit){const a=myPos();w.model.tang=Math.atan2(a.x-w.x,a.z-w.z)}
 w.model.ovf=w.ov||null;animW(w.model,w.x,w.z,w.ph,w.mv,w.sw,w.sit||w.lastSit,0);if(w.sit)w.lastSit=w.sit}
function visStrip(k,w){if(ACTV)return;closeOpts();cur=null;draw();const p=w.p,b=w.pos(),items=[];
 if(k==="resto"){const price=pz({p:12000}).p;items.push(["🍽️ Have dinner with "+p.n+" ("+money(price)+")",()=>startDate(w,price),G.cash<price])}
 else{const ks=Object.keys(FOODS).filter(f=>FOODS[f].kind!=="bottle"&&(G.inv[f]||0)>0);
  items.push([ks.length?"🍲 Serve "+p.n+" "+FOODS[ks[0]].n.toLowerCase():"🍲 Serve food · fridge is empty",()=>startServe(w,ks[0]),!ks.length]);
  items.push(["👋 Say goodbye to "+p.n,()=>{G.guest=null;despawn("home");return p.n+" said: “Thank you for having me o!”"}])}
 strip("🧑🏾 "+p.n,profHTML(p,1),items,{x:b.x,z:b.z,y:0,r:.42})}
function plateProp(col,x,y,z){const sc=INT[MODE].sc,g=new THREE.Group(),m=c=>new THREE.MeshStandardMaterial({color:lin(c),roughness:.6});
 const pl2=new THREE.Mesh(new THREE.CylinderGeometry(.13,.1,.015,22),m(0xffffff));pl2.position.y=.008;g.add(pl2);const food=new THREE.Mesh(new THREE.SphereGeometry(.085,14,8),m(col));food.scale.set(1,.4,1);food.position.y=.03;g.add(food);
 const ck=new THREE.Mesh(new THREE.SphereGeometry(.035,10,8),m(0xb5651d));ck.position.set(.05,.05,.03);g.add(ck);g.position.set(x,y,z);g.traverse(o=>{if(o.isMesh)o.castShadow=true});sc.add(g);
 return{g,set(f){const s=Math.max(.12,1-f*.88);food.scale.set(s,.4*s,s);ck.visible=f<.6},rm(){g.parent&&g.parent.remove(g)}}}
function eatPose(t,seated){const c=(t%2.6)/2.6;let aR=-.85,eR=-.85,oR=0,hd=.32;
 if(c>=.3&&c<.55){const q=ease((c-.3)/.25);aR=-.85+.3*q;eR=-.85-1.25*q;oR=-.28*q;hd=.32-.27*q}else if(c>=.55&&c<.75){aR=-.55;eR=-2.1;oR=-.28;hd=.05}
 else if(c>=.75){const q=ease((c-.75)/.25);aR=-.55-.3*q;eR=-2.1+1.25*q;oR=-.28+.28*q;hd=.05+.27*q}return{aR,eR,oR,aL:-.75,eL:-1,oL:.05,hd,hy:0,sp:.12}}
function startDate(w,price){if(ACTV)return null;if(G.cash<price)return"Dinner for two costs "+money(price)+".";const p=w.p,S={x:-.75,z:-2.6,ry:-Math.PI/2},L=lv(p),props=[];
 const talk=[[1,L?t(["You come! I been dey wait.","You came! I've been waiting."]):t(["Thanks for inviting me o.","Thanks for inviting me."])],[0,L?t(["Of course! You fine well well today.","Of course! You look nice today."]):t(["Thank you for coming, {n}.","Thank you for coming, {n}."])],[1,t(["This place fine. Wetin you go order?","This place is nice. What will you order?"])],[0,t(["Jollof and chicken. You nko?","Jollof and chicken. You?"])],[1,t(["Same thing! Great minds. 😄","Same here! Great minds. 😄"])]];
 const seq=[PH.walk({x:-.3,z:-2.6},"Walking to your table"),PH.face(-Math.PI/2,"Lining up with the stool"),PH.sit(S,"Sitting down")];
 talk.forEach(([who,tx])=>{const t2=tx.replace(/\{n\}/g,p.n);seq.push(PH.anim(1.4+t2.length*.045,"Gisting with "+p.n,(q,A)=>{if(A.lastL!==t2){A.lastL=t2;bubClear();const b=bubble(who?w.model:pl,t2);b.yo=1.4}A.ov=t=>talkPose(t,!who);w.ov=t=>talkPose(t+1.3,!!who)}))});
 seq.push(PH.anim(1.2,"The waiter brings the food",(q,A)=>{bubClear();A.ov=null;w.ov=null;if(q>.5&&!props.length){props.push(plateProp(0xc8461e,-1.6+.32,.79,-2.6),plateProp(0xc8461e,-1.6-.32,.79,-2.6))}}));
 seq.push(PH.act(40,"Dinner with "+p.n,(f,A,t)=>{props.forEach(pp=>pp.set(f));A.ov=tt=>eatPose(tt,1);w.ov=tt=>eatPose(tt+1.1,1)}));
 seq.push(PH.commit(A=>{G.cash-=price;use({mo:12,f:45,st:-8});addPts(p,12);p.hu=0;p.hp=Math.min(100,p.hp+4);G.date=null;toast("✅ Lovely dinner with "+p.n+". Mood +12.")}));
 seq.push(PH.anim(1.1,"Saying goodnight",(q,A)=>{props.forEach(pp=>pp.rm());props.length=0;A.ov=t=>wavePose(t);w.ov=t=>wavePose(t)}));
 seq.push(PH.stand());
 return startSeq({icon:"🍽️",label:"Dinner",seq,cam:{vd:3.8,vp:.5,vt:1,yaw:()=>Math.PI*.95},tick:A=>{A.focus={x:-1.6,z:-2.6}},
  onCancel:A=>{bubClear();toast("Cancelled. Nothing was paid.");return[]},onEnd:A=>{bubClear();props.forEach(pp=>pp.rm());w.ov=null;if(A.committed)despawn("resto")}})}
function startServe(w,k){if(ACTV)return null;const F=FOODS[k],fr=INT.home.fr,p=w.p;if(!F||!((G.inv[k]||0)>0))return"Your fridge is empty. Buy food first.";
 const nm=fr.kind==="cooler"?"cooler":"fridge";let prop=null;
 w.sit=null;w.tg={x:SEAT.x,z:-.3};w.then=()=>{w.sit=SEAT};
 const seq=[PH.walk(fr.stand,"Walking to the "+nm),PH.face(Math.PI/2,"Facing the "+nm),
  PH.anim(.8,"Opening the "+nm,(q,A)=>{fr.set(ease(q));A.data.open=1;A.ov=t=>reachOv(fr.kind,"open",q)}),
  PH.anim(.9,"Taking out the "+F.n.toLowerCase(),(q,A)=>{A.ov=t=>reachOv(fr.kind,"take",q);if(q>.5&&!A.prop){A.prop=foodProp(F)}}),
  PH.anim(.7,"Closing the "+nm,(q,A)=>{fr.set(1-ease(q));A.ov=t=>reachOv(fr.kind,"shut",q);if(q>=1)A.data.open=0}),
  PH.walk({x:.05,z:-1.4},"Carrying it to "+p.n),PH.face(-Math.PI/2,"Facing the table"),
  {lbl:p.n+" is sitting down",tick(A){A.step="anim";return w.sw>=.99}},
  PH.anim(.9,"Serving "+p.n,(q,A)=>{A.place=q;A.ov=t=>({aR:-.9+.2*q,eR:-1.2+.5*q,aL:-.2,hd:.3})}),
  PH.act(F.min,p.n+" is eating",(f,A,tm)=>{A.place=1;A.eat=f;A.noLift=1;A.ov=tt=>talkPose(tt,Math.floor(tt/3)%2===0);w.ov=tt=>eatPose(tt,1);
   const lines=A.gl||(A.gl=[t(["This food sweet o! 😋","This food is delicious! 😋"]),t(["Thank you, {me}. You try!","Thank you, {me}. You did well!"]),t(["Abeg next time call me again.","Please invite me again next time."])]);const i=Math.min(2,Math.floor(f*3));if(A.li!==i){A.li=i;bubClear();const b=bubble(w.model,lines[i].replace("{me}",me()));b.yo=1.4}}),
  PH.commit(A=>{G.inv[k]--;p.hu=0;p.hp=Math.min(100,p.hp+8);addPts(p,12);use({mo:6,st:-5});G.guest=null;toast("✅ "+p.n+" ate well at your place. Friendship +12.")}),
  PH.anim(1.2,p.n+" is leaving",(q,A)=>{bubClear();if(A.prop){A.prop.rm();A.prop=null}w.ov=t=>wavePose(t);A.ov=t=>wavePose(t);if(q>.5&&w.sit){w.sit=null;w.tg={x:1.4,z:1.2}}})];
 return startSeq({icon:"🍲",label:"Hosting",data:{},seq,cam:{vd:4.6,vp:.6,vt:1},tick:A=>{A.focus={x:-.4,z:-1.2};foodTick(A,F)},
  onCancel:A=>{const c=[];if(A.data.open)c.push(PH.anim(.5,"Closing the "+nm,q=>fr.set(1-q)));bubClear();toast("Cancelled. Nothing was used.");w.sit=null;w.tg={x:.9,z:.3};return c},
  onEnd:A=>{bubClear();if(A.prop){A.prop.rm();A.prop=null}fr.set(0);w.ov=null;if(A.committed)despawn("home")}})}
/* ---------- outdoor picking, ambient chats, friend waves, action lines ---------- */
let PROX=null;
function ensureProx(){if(PROX||typeof NP==="undefined")return;PROX=NP.map((r,i)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,1.8,8),new THREE.MeshBasicMaterial());m.position.y=.9;m.visible=false;m.userData.i=i;r.g.add(m);return m})}
function pickOut(rc){if(ACTV||typeof N==="undefined")return false;let bi=-1,bd=.36;const v=new THREE.Vector3();
 N.forEach((n,i)=>{for(const y of [.5,1,1.5]){v.set(X(n.x),y,Z(n.y));const d=rc.ray.distanceSqToPoint(v);if(d<bd){bd=d;bi=i}}});
 if(bi<0)return false;if(N[bi].tray&&typeof STREET!=="undefined"&&STREET.hawk(bi))return true;personStrip(whoOut(bi));return true}
function setupRoom(k){const I=INT[k];if(!I||I.socOK)return;I.socOK=1;I.picks=I.picks||[];
 (I.npcs||[]).forEach((n,i)=>{if(!(n.kind==="talk"||n.kind==="idle")||n.solid===0)return;n.sid=n.sid||k+":"+i;
  const x=n.r.g.position.x,z=n.r.g.position.z;if(k==="campus"&&Math.abs(x-1.9)<.1&&Math.abs(z+4.2)<.1)n.preset={prof:"Lecturer (Statistics)",k:{prof:1}};
  if(k==="club"&&Math.abs(x-1.6)<.1&&Math.abs(z-4.2)<.1)n.preset={prof:"Bouncer",k:{prof:1}};
  if(n.sid==="amaka")n.preset=PRESET.amaka;
  const prox=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,1.8,8),new THREE.MeshBasicMaterial());prox.position.y=.9;prox.visible=false;n.r.g.add(prox);
  I.picks.push({meshes:[prox],on:()=>personStrip(whoIn(n))})})}
let AMB=null,ambT=0,lastMode=null;
function endAmb(){if(!AMB)return;if(AMB.b0){AMB.b0.el.remove();const B=BUBS.indexOf(AMB.b0);if(B>=0)BUBS.splice(B,1)}[AMB.a,AMB.b].forEach(j=>{N[j].talk=0;NP[j].ovf=null});AMB=null}
function sayB(model,txt,sec,yo){const b=bubble(model,txt);b.until=performance.now()+(sec||2.4)*1000;if(yo!=null)b.yo=yo;return b}
function ambient(dt){if(MODE!=="out"||CV)return;
 if(AMB){AMB.t-=dt;if(AMB.t<=0){AMB.i++;if(AMB.b0)AMB.b0.el.remove();const B=BUBS.indexOf(AMB.b0);if(B>=0)BUBS.splice(B,1);
   if(AMB.i>=AMB.lines.length){[AMB.a,AMB.b].forEach(j=>{N[j].talk=0;NP[j].ovf=null});AMB=null;return}
   const sp=AMB.i%2?AMB.b:AMB.a;AMB.b0=sayB(NP[sp],AMB.lines[AMB.i],9);AMB.t=1.6+AMB.lines[AMB.i].length*.04;AMB.sp=sp}return}
 ambT+=dt;if(ambT<2.5)return;ambT=0;if(Math.random()<.5)return;
 for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=N[i],b=N[j];if(a.talk||b.talk||a.st||b.st)continue;if(Math.hypot(a.x-b.x,a.y-b.y)>9)continue;
  a.talk=b.talk=2;NP[i].tang=Math.atan2(X(b.x)-X(a.x),Z(b.y)-Z(a.y));NP[j].tang=Math.atan2(X(a.x)-X(b.x),Z(a.y)-Z(b.y));
  AMB={a:i,b:j,lines:rnd(AMBL).map(x=>t(x)),i:-1,t:0};NP[i].ovf=t=>talkPose(t,AMB&&AMB.sp===i);NP[j].ovf=t=>talkPose(t+1,AMB&&AMB.sp===j);return}}
function friendWave(){if(MODE!=="out"||ACTV||!G.ppl)return;N.forEach((n,i)=>{const p=G.ppl["w"+i];if(!p||lv(p)<2||n.talk||p.wd===day())return;
 if(Math.hypot(P.x-n.x,P.y-n.y)<14){p.wd=day();sayB(NP[i],t(["How far, "+me()+"! 👋","Hey "+me()+"! 👋"]),2.4);const r=NP[i],t0=performance.now();r.ovf=t=>performance.now()-t0<1600?wavePose(t):null;setTimeout(()=>{if(r.ovf&&!n.talk)r.ovf=null},1800)}})}
function actionLines(){const A=ACTV;if(!A||A.said)return;
 if(!A.seq&&A.step==="act"){A.said=1;sayB(pl,A.d&&A.d.pose==="cook"?t(rnd([["Small salt, small pepper…","A little salt, a little pepper…"],["This one go sweet well well!","This is going to taste great!"]])):t(rnd([["Make I read this chapter well…","Let me read this chapter properly…"],["Hmm, this topic dey hard o.","Hmm, this topic is hard."]])),2.6,PI.sit?1.4:null)}
 else if(A.seq&&/^(Eating|Drinking)/.test(A.lbl||"")){A.said=1;sayB(pl,t(rnd([["Mmm, e sweet! 😋","Mmm, delicious! 😋"],["Food na medicine. 😌","Food is medicine. 😌"]])),2.4,1.4)}}
function tick(dt){if(typeof G==="undefined"||G.sel)return;
 if(MODE!==lastMode){lastMode=MODE;if(AMB)endAmb();if(MODE!=="out"){setupRoom(MODE)}}
 if(MODE!=="out"){syncVis();driveVis(dt)}
 ambient(dt);friendWave();actionLines();
 const now=performance.now();for(let i=BUBS.length-1;i>=0;i--){const b=BUBS[i];if(b.until&&now>b.until){b.el.remove();BUBS.splice(i,1)}else bubPos(b)}}
/* ---------- People panel (My life → People you've met) ---------- */
function peopleView(){const L=Object.entries(G.ppl||{}).filter(([k,p])=>p.met).sort((a,b)=>b[1].pts-a[1].pts);L.forEach(([k,p])=>upd(p));
 return{t:"👥 People you've met",d:L.length?L.map(([k,p])=>profHTML(p)).join(""):"You haven't met anyone yet. Tap a person in town or inside a building to talk.",
  o:[["← Back to My life","",()=>{cur={k:"life"};return null}]]}}
/* styles for profiles and the chat strip */
(()=>{const s=document.createElement("style");s.textContent=".pf{flex:1 1 100%;font-size:12.5px;line-height:1.5;background:rgba(0,0,0,.2);border-radius:8px;padding:6px 8px;margin:2px 0 4px}.pf b{color:var(--yel)}#pn .pf{margin:6px 0}"+
 ".mt{display:inline-block;width:54px;height:6px;background:rgba(255,255,255,.15);border-radius:3px;overflow:hidden;vertical-align:middle;margin:0 5px}.mt i{display:block;height:100%}.unk{color:var(--mute);font-style:italic}"+
 ".ty{display:flex;gap:6px;flex:1 1 100%}.ty input{flex:1;min-width:0;font:16px system-ui;padding:8px 10px;border-radius:10px;border:1px solid var(--btnb);background:#1b1524;color:var(--ink);-webkit-user-select:text;user-select:text}.ty button{background:var(--yel)!important;color:#211a2d!important;font-weight:700;border-color:var(--yel)!important}#amenu.cv{top:auto!important;bottom:8px}#amenu.cv button{font-size:12px;padding:5px 9px;min-height:32px}#st.talking #joy,#st.talking #act{display:none!important}";document.head.appendChild(s)})();
return{_say:say,_typeBox:typeBox,strip,_reply:reply,t,tick,pickOut,onClose,peopleView,person,lv,LVN,startConv,whoOut,whoIn,personStrip,get CV(){return CV},get VIS(){return VIS}};
})();

/* Naija Hustle · sleeping in bed (lying down for real), the Bladder need, and the phone:
   games (puzzle, quiz, word trivia), social media, videos, messages from friends and lovers, and calls. */
const LIFE=(()=>{
const TT=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
const nm=v=>"₦"+Math.round(v).toLocaleString("en-NG");
/* ---------- sleeping: walk to the bed, lie down, sleep, wake up ---------- */
let LIE=0,lieAt=null,zT=0;
function bed(){const bi=typeof INT!=="undefined"&&INT.home&&INT.home.bedInfo;if(bi)return{x:bi.x,z:bi.z,y:bi.y,foot:bi.foot-.05,ex:bi.ex!=null?bi.ex:bi.x+.75};const lv=typeof JUMIA!=="undefined"?JUMIA.lvl("bed"):0;return lv===0?{x:-3.85,z:-2.75,y:.24,foot:-1.85,ex:-3.2}:{x:-3.85,z:-2.7,y:.58,foot:-1.75,ex:-3.12}}
/* where you sit on the side of the bed before lying down: facing the room, back to the bed */
function edgeSeat(){const b=bed();return{x:b.ex-.2,z:-2.45,ry:Math.PI/2,h:Math.max(.2,b.y-.03),bk:.04}}
const SITP={sw:1,hL:-1.5,hR:-1.5,kL:1.5,kR:1.5,aL:-.25,aR:-.25,oL:.02,oR:.02,eL:-.9,eR:-.9,sp:0,twist:0,hd:0,hy:0};
const LIEP={sw:0,hL:-.12,hR:-.32,kL:.18,kR:.5,aL:.02,aR:-.22,oL:.04,oR:.04,eL:-.3,eR:-.75,sp:0,twist:.12,hd:.12,hy:-.35};
const QA=new THREE.Quaternion(),QL=new THREE.Quaternion(),QX=new THREE.Quaternion(),QZr=new THREE.Quaternion(),VA=new THREE.Vector3(),AX=new THREE.Vector3(1,0,0),AZ=new THREE.Vector3(0,0,1);
const HO=new THREE.Vector3(),H1=new THREE.Vector3();
function post(){if(pl.cs)pl.cs.visible=!LIE;if(!LIE||MODE!=="home")return;const b=bed(),k=LIE,t=performance.now()/1000;
 /* 0 = sitting on the edge of the bed (animW has already placed her there), 1 = lying on her back, turned a little towards the room, one knee bent.
    Between the two she leans back and swings her legs up onto the mattress. */
 const e=k*k*(3-2*k),lean=Math.min(1,k/.55),legs=Math.max(0,(k-.25)/.75),el=lean*lean*(3-2*lean),eg=legs*legs*(3-2*legs);
 QA.copy(pl.g.quaternion);VA.copy(pl.g.position);
 QX.setFromAxisAngle(AX,-Math.PI/2);QZr.setFromAxisAngle(AZ,-.42);QL.copy(QZr).multiply(QX);
 pl.g.quaternion.copy(QA).slerp(QL,e);
 /* turn about the HIPS, not the feet (Dec 23 fix: turning about the feet, which sit below the floor while seated,
    swung the body through the mattress half-way down, then it popped up). The hips travel from the edge of the bed
    to the lying spot and never go below the mattress top. */
 const lx=b.x+.08,ly=b.y+.13,lz=b.foot,HY=Math.max(.4,edgeSeat().h-VA.y);
 HO.set(0,HY,0).applyQuaternion(QL);H1.set(lx+HO.x,ly+HO.y,lz+HO.z);
 const hx=VA.x+(H1.x-VA.x)*eg,hz=VA.z+(H1.z-VA.z)*e,h0=VA.y+HY,hy=Math.max(h0+Math.max(0,b.y+.1-h0)*Math.min(1,e*3),h0+(H1.y-h0)*e+Math.sin(Math.PI*e)*.06);
 HO.set(0,HY,0).applyQuaternion(pl.g.quaternion);pl.g.position.set(hx-HO.x,hy-HO.y,hz-HO.z);
 const br=Math.sin(t*1.5)*.025*e,pp={};for(const n in SITP){const a=SITP[n],z=LIEP[n];const w=(n==="hL"||n==="hR"||n==="kL"||n==="kR")?eg:el;pp[n]=a+(z-a)*w}
 pp.sp+=br;pp.aR+=br*.6;pp.smile=.2;humanPose(pl,pp);
 if(k>=1){if(t-zT>2.4){zT=t;const bb=bubble({g:{position:new THREE.Vector3(b.x,b.y,b.z-.6)}},"💤 Zzz…");bb.until=performance.now()+1800;bb.yo=.6}}}
function unlie(){LIE=0;pl.g.rotation.set(0,pl.ang||0,0)}
/* opt: true = 2h nap (old), false = until 6am (old), {mins:N} = nap of N minutes, {wake:H} = sleep with the alarm at H am */
function sleepSeq(opt){if(typeof ACTV!=="undefined"&&ACTV)return null;const nap=opt===true||!!(opt&&opt.mins),napM=opt===true?120:opt&&opt.mins||120,wake=opt&&opt.wake||6;
 if(MODE!=="home"){if(nap){use({t:napM/60});return null}return sleep(0)}
 const h=hr(),toMorning=(h<6?(6-h):(30-h))*60-2,mins=nap?napM:Math.max(30,toMorning),tEnd=nap?0:(Math.floor(G.t/1440)+(h<6?0:1))*1440+358,S=edgeSeat();
 return startSeq({icon:"🛏️",label:nap?"Napping":"Sleeping",cam:{vd:4.4,vp:.7,vt:.6},
  seq:[PH.walk({x:S.x+.42,z:S.z},"Walking to your bed"),PH.face(Math.PI/2,"Turning round"),PH.sit(S,"Sitting on the bed"),
   PH.anim(.5,"Sitting on the bed",()=>{}),
   PH.anim(2.0,"Lying down",q=>{LIE=Math.max(.001,q);PI.mv=0}),
   PH.anim(.5,"Getting comfortable",()=>{LIE=1}),
   PH.act(mins,nap?"Napping":"Sleeping",(f,A)=>{LIE=1;A.spd=Math.max(A.spd,nap?8:40);G.sleeping=1}),
   PH.commit(A=>{G.sleeping=0;/* a slow frame can overshoot the sleep (past 6am = a skipped day): stop exactly at the end */G.t=Math.min(G.t,nap?A.t0+A.mins:tEnd);if(nap){use({mo:2});toast("😴 You slept "+(napM<60?napM+" minutes":napM/60+" hour"+(napM>60?"s":""))+". Sleep is now "+Math.round(G.en)+".")}else{const m0=sleep(0);let m=m0;if(wake>6){const t1=G.t;G.t+=(wake-6)*60;if(typeof NEEDS!=="undefined")NEEDS.sleptTo(t1);m=m0+" ⏰ You slept in till "+wake+"am."}Q.unshift({t:"🌅 Good morning!",d:m,o:[["Oya, let's go!",""]],pop:1});A.morning=1}}),
   PH.anim(1.8,"Waking up and sitting up",q=>{LIE=Math.max(.001,1-q)}),PH.commit(()=>unlie()),PH.anim(.4,"Sitting on the bed",()=>{}),PH.stand("Getting up"),PH.commit(()=>{})],
  onCancel:A=>{G.sleeping=0;const k0=LIE;toast("You got up early.");return k0>0?[PH.anim(1.4,"Sitting up",q=>{LIE=Math.max(.001,k0*(1-q))}),PH.commit(()=>unlie()),PH.stand("Getting up")]:[PH.stand("Getting up")]},
  onEnd:A=>{G.sleeping=0;unlie();if(A.morning&&typeof nextQ==="function"){cur=null;nextQ()}},tick:A=>{A.focus={x:-3.4,z:-2.4}}})}
/* ---------- bladder ---------- */
function bl(){if(G.bl==null)G.bl=80;return G.bl}
let warnT=0;
function tick(dt){if(!G||G.sel)return;bl();/* bladder over time is charged by needs.js (by game time) */
 const now=performance.now();if(G.bl<22&&now-warnT>45000&&!(ACTV)){warnT=now;bubClear();const b=bubble(pl,TT(["Ehn! I need pee sharp sharp. 🚽","I really need the toilet! 🚽"]));b.until=now+4000}
 if(G.bl<=0){G.bl=100;G.hy=Math.max(0,(G.hy==null?70:G.hy)-40);G.mo=cl(G.mo-15);bubClear();const b=bubble(pl,TT(["Ah! Wahala… I no reach toilet. 😳","Oh no… I didn't make it to the toilet. 😳"]));b.until=now+4500;toast("😳 Accident! Hygiene −40, Mood −15. Go home and shower.")}
 msgTick(dt);badge()}
function drank(o){if(!o)return;const f=o.f||0,th=o.th||0;if(th>0)G.bl=Math.max(0,bl()-Math.min(24,4+th*.45));else if(f>0)G.bl=Math.max(0,bl()-Math.min(18,4+f*.15))}
function toilet(){G.bl=100}
/* ---------- the phone ---------- */
let ph=null,scr="home";
function el(){if(ph)return ph;ph=document.createElement("div");ph.id="phone";ph.innerHTML='<div class="ps"><div class="pt"><span id="phT"></span><b>📶 🔋</b></div><div id="phB"></div><button id="phX">⬤</button></div>';
 const st=document.createElement("style");st.textContent=`#phone{position:fixed;inset:0;z-index:20;display:none;align-items:center;justify-content:center;background:rgba(10,6,16,.55)}
 #phone .ps{width:min(340px,92vw);height:min(640px,86vh);background:#0f0d14;border:6px solid #2a2433;border-radius:34px;box-shadow:0 10px 40px rgba(0,0,0,.6);display:flex;flex-direction:column;overflow:hidden;color:#f4efe8;font:14px system-ui}
 #phone .pt{display:flex;justify-content:space-between;padding:8px 18px 4px;font-size:12px;color:#cfc6d8}#phB{flex:1;overflow:auto;padding:10px 12px}
 #phX{margin:6px auto 8px;width:44px;height:44px;border-radius:50%;border:2px solid #4a4256;background:#1b1722;color:#8a8096;font-size:10px}
 #phone .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:10px}#phone .app{display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:0;color:#f4efe8;font:12px system-ui;position:relative}
 #phone .app i{font-style:normal;font-size:26px;width:58px;height:58px;border-radius:16px;display:grid;place-items:center;background:linear-gradient(145deg,#3d3346,#241e2b)}
 #phone .app em{position:absolute;top:-4px;right:8px;background:#e26f79;color:#fff;border-radius:10px;font:700 11px system-ui;padding:1px 6px;font-style:normal}
 #phone h4{margin:4px 0 10px;font:700 17px system-ui;color:#e8c68b}#phone .row{display:block;width:100%;text-align:left;background:#221d29;border:1px solid #3d3346;border-radius:12px;color:#f4efe8;padding:10px;margin:6px 0;font:14px system-ui}
 #phone .row small{display:block;color:#a89cb4;font-size:12px;margin-top:2px}#phone .row:disabled{opacity:.45}#phone .back{background:none;border:0;color:#e8c68b;font:600 14px system-ui;padding:4px 0}
 #phone .post{background:#1b1722;border-radius:12px;padding:10px;margin:8px 0}#phone .post b{color:#e8c68b}#phone .bub2{max-width:80%;padding:7px 10px;border-radius:14px;margin:4px 0;line-height:1.3}
 #phone .them{background:#2b2533}#phone .me{background:#e8c68b;color:#1d1626;margin-left:auto}#phone .tz{display:flex;gap:6px;margin-top:8px}#phone .tz input{flex:1;border-radius:18px;border:1px solid #4a4256;background:#1b1722;color:#fff;padding:9px 12px;font:14px system-ui}
 #phone .tz button{border-radius:18px;border:0;background:#e8c68b;color:#1d1626;font:700 14px system-ui;padding:0 14px}#phone .tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px auto;width:240px}
 #phone .tiles button{height:72px;border-radius:12px;border:0;background:#e8c68b;color:#1d1626;font:800 26px system-ui}#phone .tiles button.e{background:#221d29}#phone .opt{display:block;width:100%;margin:6px 0;padding:10px;border-radius:12px;border:1px solid #3d3346;background:#221d29;color:#f4efe8;font:14px system-ui;text-align:left}
 #phone .opt.ok{background:#2e7d55}#phone .opt.no{background:#a33b48}`;
 document.head.appendChild(st);document.body.appendChild(ph);ph.querySelector("#phX").onclick=()=>{if(scr==="home")close();else show("home")};ph.onclick=e=>{if(e.target===ph)close()};return ph}
function open(){if(typeof ACTV!=="undefined"&&ACTV&&!G.sleeping){toast("Finish what you're doing first.");return}if(G.sleeping)return;el().style.display="flex";show("home")}
function close(){if(ph)ph.style.display="none";if(typeof hud==="function")hud()}
function body(h,bind){const b=el().querySelector("#phB");b.innerHTML=h;el().querySelector("#phT").textContent=clock();bind&&bind(b);b.scrollTop=0}
const back=t=>'<button class="back" data-b="'+(t||"home")+'">‹ Back</button>';
function wire(b){b.querySelectorAll("[data-b]").forEach(x=>x.onclick=()=>show(x.dataset.b));b.querySelectorAll("[data-s]").forEach(x=>x.onclick=()=>show(x.dataset.s,x.dataset.a))}
function unread(){return Object.values(G.msgs||{}).reduce((s,t)=>s+(t.un||0),0)}
function show(s,arg){scr=s;const W=f=>(b)=>{wire(b);f&&f(b)};
 if(s==="home")return body('<h4>'+TT(["Wetin you wan do?","What do you want to do?"])+'</h4><div class="grid">'+[["games","🎮","Games"],["social","📱","Social"],["videos","▶️","Videos"],["msgs","💬","Messages"],["calls","📞","Calls"],["bank","🏦","Bank"]].map(a=>'<button class="app" data-s="'+a[0]+'"><i>'+a[1]+"</i>"+a[2]+(a[0]==="msgs"&&unread()?"<em>"+unread()+"</em>":"")+"</button>").join("")+'</div><p style="color:#a89cb4;font-size:12px;margin-top:18px">Phone time passes game time.</p>',W());
 if(s==="bank"){close();if(typeof BANK!=="undefined"){cur={fn:()=>{const v=BANK.online();v.o=v.o.filter(x=>!/Back to the desk/.test(x[0]));return v}};draw()}return}
 if(s==="games")return body(back()+'<h4>🎮 Games</h4>'+[["puzzle","🧩 Sliding puzzle","Put 1–8 in order · Smarts +1, Mood +4"],["quizE","🟢 Quiz · Easy","5 questions · Smarts +1"],["quizM","🟡 Quiz · Moderate","5 questions · Smarts +2"],["quizH","🔴 Quiz · Hard","5 questions · Smarts +3"],["word","🔤 Word trivia","Unscramble Naija words · Mood +3"]].map(g=>'<button class="row" data-s="'+g[0]+'">'+g[1]+"<small>"+g[2]+"</small></button>").join(""),W());
 if(s==="puzzle")return puzzle();if(s.startsWith("quiz"))return quiz(s[4]);if(s==="word")return word();
 if(s==="social")return social();if(s==="videos")return videos();if(s==="msgs")return inbox();if(s==="thread")return thread(arg);if(s==="calls")return calls();if(s==="call")return callMenu(arg)}
/* sliding puzzle */
let PZ=null;
function puzzle(){if(!PZ||PZ.done){let a=[1,2,3,4,5,6,7,8,0];for(let i=0;i<120;i++){const z=a.indexOf(0),nb=[z-3,z+3,z%3?z-1:-1,z%3<2?z+1:-1].filter(j=>j>=0&&j<9);const j=nb[Math.floor(Math.random()*nb.length)];[a[z],a[j]]=[a[j],a[z]]}PZ={a,moves:0,t0:G.t}}
 body(back("games")+'<h4>🧩 Sliding puzzle</h4><p style="color:#a89cb4">Tap a tile next to the gap. Moves: '+PZ.moves+'</p><div class="tiles">'+PZ.a.map((v,i)=>'<button data-t="'+i+'" class="'+(v?"":"e")+'">'+(v||"")+"</button>").join("")+"</div>",b=>{wire(b);b.querySelectorAll("[data-t]").forEach(x=>x.onclick=()=>{const i=+x.dataset.t,z=PZ.a.indexOf(0);
  if((Math.abs(i-z)===3)||(Math.abs(i-z)===1&&Math.floor(i/3)===Math.floor(z/3))){[PZ.a[i],PZ.a[z]]=[PZ.a[z],PZ.a[i]];PZ.moves++;if(PZ.a.join("")==="123456780"){PZ.done=1;use({t:.3,sm:1,mo:4});body(back("games")+'<h4>🧩 Solved! 🎉</h4><p>'+PZ.moves+" moves. Smarts +1, Mood +4.</p>"+'<button class="row" data-s="puzzle">Play again</button>',wire);return}puzzle()}})})}
/* quiz from the game's own question bank */
let QZ=null;
function quiz(lv){const want=lv==="E"?[1]:lv==="M"?[2]:[3,4];if(!QZ||QZ.lv!==lv||QZ.i>=5){const pool=QB.filter(q=>want.includes(q[2])&&q[4]!=="w");QZ={lv,i:0,ok:0,qs:pool.sort(()=>Math.random()-.5).slice(0,5)}}
 const q=QZ.qs[QZ.i];if(!q)return body(back("games")+"<p>No questions here yet.</p>",wire);
 const opts=q[1].map((t,k)=>[t,k===0]).sort(()=>Math.random()-.5);
 body(back("games")+'<h4>'+(lv==="E"?"🟢 Easy":lv==="M"?"🟡 Moderate":"🔴 Hard")+" · "+(QZ.i+1)+"/5</h4><p>"+q[0]+"</p>"+opts.map((o,k)=>'<button class="opt" data-k="'+k+'">'+o[0]+"</button>").join(""),b=>{wire(b);b.querySelectorAll("[data-k]").forEach(x=>x.onclick=()=>{const k=+x.dataset.k,ok=opts[k][1];
  b.querySelectorAll("[data-k]").forEach(y=>{y.disabled=true;if(opts[+y.dataset.k][1])y.classList.add("ok")});if(!ok)x.classList.add("no");if(ok)QZ.ok++;
  const p=document.createElement("p");p.style.color="#a89cb4";p.textContent=(ok?"✅ ":"❌ ")+q[3];b.appendChild(p);const n=document.createElement("button");n.className="row";n.textContent=QZ.i<4?"Next ›":"See score";b.appendChild(n);
  n.onclick=()=>{QZ.i++;if(QZ.i>=5){const g=lv==="E"?1:lv==="M"?2:3,s2=QZ.ok>=3?g:0;use({t:.4,sm:s2,mo:QZ.ok>=3?4:1});body(back("games")+"<h4>Score: "+QZ.ok+"/5</h4><p>"+(QZ.ok>=3?"Brain dey work! Smarts +"+s2+".":"Read more, you go get am next time.")+'</p><button class="row" data-s="quiz'+lv+'">Play again</button>',wire);QZ.i=5;return}quiz(lv)}})})}
/* word trivia */
const WORDS=[["JOLLOF","Party rice everybody dey fight over"],["DANFO","Yellow bus for Lagos"],["OKADA","Motorcycle taxi"],["AGEGE","Famous Lagos bread"],["SUYA","Spicy grilled meat"],["WAHALA","Trouble"],["NAIJA","Our country, short"],["PUFFPUFF","Sweet fried dough balls"],["EGUSI","Melon-seed soup"],["KEKE","Tricycle taxi"],["OWAMBE","Big Yoruba party"],["JAPA","Leave the country"],["GELE","Head tie"],["AMALA","Yam flour swallow"],["NEPA","Who took the light?"]];
let WD=null;
function word(){if(!WD||WD.done){const w=WORDS[Math.floor(Math.random()*WORDS.length)];let s=w[0].split("");do{s.sort(()=>Math.random()-.5)}while(s.join("")===w[0]);WD={w,s:s.join(""),tries:0}}
 body(back("games")+'<h4>🔤 Word trivia</h4><p style="font:800 28px system-ui;letter-spacing:6px;text-align:center;color:#e8c68b">'+WD.s+'</p><p style="color:#a89cb4">Hint: '+WD.w[1]+'</p><div class="tz"><input id="wdI" autocomplete="off" placeholder="Your answer"><button id="wdS">Check</button></div><p id="wdR"></p>',b=>{wire(b);const go=()=>{const v=b.querySelector("#wdI").value.trim().toUpperCase().replace(/[^A-Z]/g,"");WD.tries++;
  if(v===WD.w[0]){WD.done=1;use({t:.2,mo:3});b.querySelector("#wdR").innerHTML="✅ Correct! Mood +3. "+'<button class="row" data-s="word">Next word</button>';wire(b)}else b.querySelector("#wdR").textContent=WD.tries>=3?"❌ It was "+WD.w[0]+".":"❌ Try again ("+(3-WD.tries)+" left)";if(WD.tries>=3&&v!==WD.w[0]){WD.done=1;const n=document.createElement("button");n.className="row";n.textContent="Next word";n.onclick=()=>word();b.appendChild(n)}};
  b.querySelector("#wdS").onclick=go;b.querySelector("#wdI").onkeydown=e=>{e.stopPropagation();if(e.key==="Enter")go()}})}
/* social media and videos */
const POSTS=[["@lagosgist","Traffic for Third Mainland Bridge don reach Ibadan 😭"],["@naijafoodie","Who else think say party jollof sweet pass house jollof? 🍛"],["@techbro_ng","Just got my first dollar payment. Keep pushing, una go make am! 💻"],["@mama_put_queen","Today's special: amala, ewedu and gbegiri. Come early!"],["@campus_gossip","JAMB results are out. Drop your score (if you dare) 👀"],["@skitmaker","When your mum says 'we have food at home' 😂🎬"],["@nepa_watch","Light don come! Quick, charge everything ⚡"],["@fashion_naija","Ankara Friday! Show us your fit 👗"],["@football_ng","Super Eagles squad list just dropped ⚽"],["@hustle_daily","Small small, the hustle go pay. Never give up."]];
function social(){const ps=POSTS.slice().sort(()=>Math.random()-.5).slice(0,5);use({t:.5,mo:4});
 body(back()+'<h4>📱 Feed</h4><p style="color:#a89cb4;font-size:12px">You scrolled for 30 minutes. Mood +4.</p>'+ps.map(p=>'<div class="post"><b>'+p[0]+"</b><br>"+p[1]+'<br><small style="color:#a89cb4">❤️ '+(100+Math.floor(Math.random()*9000))+"</small></div>").join("")+'<button class="row" data-s="social">Keep scrolling (30 min)</button>',wire)}
const VIDS=[["😂 Skit: When NEPA takes light during the match","Mood +6"],["🎶 Afrobeats live session","Mood +5"],["🍳 How to cook party jollof","Smarts +1"],["📚 JAMB maths in 10 minutes","Smarts +2"],["⚽ Super Eagles highlights","Mood +5"]];
function videos(){body(back()+'<h4>▶️ Videos</h4>'+VIDS.map((v,i)=>'<button class="row" data-v="'+i+'">'+v[0]+"<small>"+v[1]+" · 30 min</small></button>").join(""),b=>{wire(b);b.querySelectorAll("[data-v]").forEach(x=>x.onclick=()=>{const v=VIDS[+x.dataset.v],sm=/Smarts \+(\d)/.exec(v[1]),mo=/Mood \+(\d)/.exec(v[1]);use({t:.5,sm:sm?+sm[1]:0,mo:mo?+mo[1]:0});
  body(back("videos")+'<div style="aspect-ratio:16/9;background:#000;border-radius:12px;display:grid;place-items:center;font-size:34px">▶️</div><p>'+v[0]+"</p><p style='color:#a89cb4'>Watched. "+v[1]+".</p>",wire)})})}
/* ---------- contacts: friends you've made, your partner, and family (not when you're home with them) ---------- */
function contacts(){const L=[],ppl=G.ppl||{};Object.keys(ppl).forEach(sid=>{const p=ppl[sid];if(sid.startsWith("fam:")||!p.k||!p.k.n)return;const l=SOC.lv(p);if(l>=1)L.push({sid,n:p.n,lv:l,p})});
 if(G.pt)L.unshift({sid:"pt",n:G.pt,lover:1,lv:3});return L}
const famHome=()=>typeof FAMILY!=="undefined"&&FAMILY.on()&&MODE==="home";
function calls(){const C=contacts(),X=typeof FAMILY!=="undefined"?FAMILY.fam():{mama:1,papa:1,sibs:[]};
 const fam=[X.mama&&"Mama",X.papa&&"Papa"].filter(Boolean).concat(X.sibs.map(s=>s.n));
 body(back()+'<h4>📞 Calls</h4>'+(C.length?C.map(c=>'<button class="row" data-s="call" data-a="'+c.sid+'">'+(c.lover?"💕 ":"👤 ")+c.n+"<small>"+(c.lover?"Your partner":SOC.LVN[c.lv])+"</small></button>").join(""):'<p style="color:#a89cb4">No friends yet. Talk to people in town to make friends, then they show up here.</p>')+
  '<div style="color:#a89cb4;font-size:12px;margin-top:10px">Family</div>'+fam.map(f=>'<button class="row" data-s="call" data-a="fam:'+f+'"'+(famHome()?" disabled":"")+">👪 "+f+"<small>"+(famHome()?"They're at home with you. Go and talk to them.":"Call them")+"</small></button>").join(""),wire)}
function cinfo(sid){if(sid==="pt")return{n:G.pt,lover:1,lv:3};if(sid.startsWith("fam:"))return{n:sid.slice(4),fam:1,lv:3};const p=(G.ppl||{})[sid];return p?{n:p.n,lv:SOC.lv(p),p}:null}
function callMenu(sid){const c=cinfo(sid);if(!c)return show("calls");const h=hr(),late=h>=23||h<6,me=G.nm.split(" ")[0];
 const act=(lbl,sub,fn,dis)=>'<button class="row" data-c="'+lbl+'"'+(dis?" disabled":"")+">"+lbl+"<small>"+sub+"</small></button>",A={};
 const say=(t,res)=>{if(typeof PHONE!=="undefined"&&!famHome()&&PHONE.talk(c.n,[t],8)){close();if(res)toast(res);return}return say0(t,res)};
 const say0=(t,res)=>body(back("calls")+'<h4>📞 '+c.n+'</h4><div class="bub2 me">'+t[0]+'</div><div class="bub2 them">'+t[1]+"</div>"+(res?'<p style="color:#a89cb4">'+res+"</p>":""),wire);
 const opts=[];
 if(c.fam){opts.push(["💬 Gist (20 min)","Family +4",()=>{use({t:.35,fam:4,mo:3});say([TT(["Hello "+c.n+"! How una dey?","Hi "+c.n+"! How is everyone?"]),TT(["We dey fine o! You dey eat well? Make you no forget to pray.","We're fine! Are you eating well? Don't forget to pray."])],"Family +4")}]);
  opts.push(["💸 Ask for money","",()=>{const k="callask_"+c.n;if(G[k]===day())return say([TT(["Abeg, small money…","Please, a little money…"]),TT(["Again? I don send you today!","Again? I already sent you some today!"])]);G[k]=day();const ok=Math.random()<.35+G.fam/220,a=[2000,3000,5000][Math.floor(Math.random()*3)];if(ok){G.cash+=a;use({fam:-1})}say([TT(["Abeg, help me with small money.","Could you help me with some money?"]),ok?TT(["I don send "+nm(a)+". Spend am well.","I've sent "+nm(a)+". Spend it wisely."]):TT(["Things hard for here too o. Next week.","Things are tight here too. Next week."])],ok?"💸 +"+nm(a):"")}])}
 else{
  opts.push(["💬 Gist (20 min)","Friendship up",()=>{use({t:.35,mo:4});if(c.p)c.p.pts=Math.min(100,c.p.pts+3);if(c.lover)G.rel=Math.min(100,(G.rel||0)+3);say([TT(["How far "+c.n+"!","Hey "+c.n+"!"]),TT(c.lover?["Baby! I dey think of you now now 😍","Babe! I was just thinking about you 😍"]:["Guy! I dey o. Wetin dey happen?","Hey! I'm good. What's up?"])],"Mood +4")}]);
  opts.push(["💸 Borrow money","They may lend you some",()=>{const k="brw_"+sid;if(G[k]===day())return say([TT(["Abeg borrow me…","Could you lend me…"]),TT(["You don ask today o!","You already asked today!"])]);G[k]=day();const ok=Math.random()<.2+c.lv*.18,a=[2000,5000,10000][Math.min(2,c.lv-1)];
   if(ok){G.cash+=a;G.debts=G.debts||{};G.debts[sid]=(G.debts[sid]||0)+a}say([TT(["Abeg borrow me "+nm(a)+", I go pay back.","Could you lend me "+nm(a)+"? I'll pay you back."]),ok?TT(["Oya, I don send am. No forget o!","Okay, sent. Don't forget!"]):TT(["Omo, I no get o. Sorry.","Sorry, I'm broke too."])],ok?"💸 +"+nm(a)+" (you owe "+c.n+")":"")}]);
  if(G.debts&&G.debts[sid])opts.push(["🤝 Pay back "+nm(G.debts[sid]),"",()=>{const a=G.debts[sid];if(G.cash<a)return say([TT(["I wan pay you…","I want to pay you back…"]),TT(["Na when you get am.","Whenever you have it."])],"You need "+nm(a)+".");G.cash-=a;delete G.debts[sid];if(c.p)c.p.pts=Math.min(100,c.p.pts+5);say([TT(["I don send your money. Thank you!","I've sent your money. Thank you!"]),TT(["You be correct person! 🙌","You're a real one! 🙌"])],"Debt cleared. Friendship up.")}]);
  opts.push(["🍻 Hang out (2h, ₦2,000)","Mood +10, friendship up",()=>{if(G.cash<2000)return say([TT(["Make we hang out?","Want to hang out?"]),TT(["Your pocket no ready 😂","You can't afford it right now 😂"])]);if(late)return say([TT(["Make we hang out?","Want to hang out?"]),TT(["For this night? Abeg I dey sleep.","At this hour? I'm sleeping."])]);use({t:2,c:-2000,mo:10,e:-8});if(c.p)c.p.pts=Math.min(100,c.p.pts+6);if(c.lover)G.rel=Math.min(100,(G.rel||0)+6);say([TT(["Make we go chill for Yaba?","Let's chill in Yaba?"]),TT(["Oya! I dey come.","Let's go!"])],"You hung out for 2 hours. Mood +10.")}]);
  opts.push(["🎶 Go clubbing together (4h, ₦10,000)",h>=18||h<2?"Mood +15":"Only at night (after 6pm)",()=>{if(G.cash<10000)return say([TT(["Club tonight?","Club tonight?"]),TT(["With which money? 😂","With what money? 😂"])]);use({t:4,c:-10000,mo:15,e:-25});if(c.p)c.p.pts=Math.min(100,c.p.pts+8);if(c.lover)G.rel=Math.min(100,(G.rel||0)+8);say([TT(["Club tonight? Na me dey pay.","Club tonight? My treat."]),TT(["Na so! Make I wear my fine cloth.","Yes! Let me put on my best outfit."])],"You danced till your legs were tired. Mood +15.")},!(h>=18||h<2)]);
  opts.push(["🏠 Invite them home","They come to your house"+(typeof FAMILY!=="undefined"&&FAMILY.on()?" · they must greet your family well":""),()=>{if(typeof HOUSE!=="undefined"&&HOUSE.meter()<40&&!(typeof FAMILY!=="undefined"&&FAMILY.on()))return say([TT(["Come my house make we gist.","Come over to my place."]),TT(["Your house? Last time e dirty well well 😅. Clean am first, then I go come.","Your place? It was really dirty last time 😅. Clean it first, then I'll come."])],"🧹 Your House meter is "+HOUSE.meter()+"%. Clean up before inviting friends.");if(G.guest)return say([TT(["Come my house?","Come over?"]),TT(["You get visitor already.","You already have a visitor."])]);const ok=Math.random()<.4+c.lv*.15&&!late;if(ok&&!c.lover)G.guest={sid,day:day(),look:(c.p&&c.p.look)||undefined};say([TT(["Come my house make we gist.","Come over to my place."]),ok?TT(["I dey come now now!","On my way!"]):TT(["No be today, I dey busy.","Not today, I'm busy."])],ok?"🏠 "+c.n+" is coming. Go home to welcome them.":"")}])}
 body(back("calls")+'<h4>📞 '+c.n+'</h4><p style="color:#a89cb4">'+(c.lover?"💕 Your partner":c.fam?"Family":SOC.LVN[c.lv])+(late?" · it's late, they may be asleep":"")+"</p>"+opts.map((o,i)=>'<button class="row" data-o="'+i+'"'+(o[3]?" disabled":"")+">"+o[0]+"<small>"+o[1]+"</small></button>").join(""),b=>{wire(b);b.querySelectorAll("[data-o]").forEach(x=>x.onclick=()=>opts[+x.dataset.o][2]())})}
function lookOf(sid){const i=+String(sid).replace(/\D/g,"");const n=typeof N!=="undefined"&&N[i];return n&&n.l?n.l:{fem:0,skin:2,hair:0,out:7,col:2}}
/* ---------- messages: friends and lovers text you; you can reply (or text first) ---------- */
const TXT_IN={lover:[["I miss you ❤️","I miss you ❤️"],["You don chop?","Have you eaten?"],["Wetin you dey do now?","What are you up to?"],["Goodnight my love 😘","Goodnight my love 😘"]],
 friend:[["How far? 👋","Hey, what's up? 👋"],["You go dey the party Saturday?","Are you coming to the party on Saturday?"],["Abeg you get ₦2k? I go pay back Friday 🙏🏾","Do you have ₦2k? I'll pay you back on Friday 🙏🏾"],["You see that skit? 😂😂","Did you see that skit? 😂😂"],["Light don come for una side?","Is there power on your side?"]]};
function thr(sid){G.msgs=G.msgs||{};return G.msgs[sid]||(G.msgs[sid]={m:[],un:0})}
let mT=0;
function msgTick(dt){mT-=dt;if(mT>0)return;mT=50+Math.random()*60;if(G.sleeping)return;const C=contacts();if(!C.length||Math.random()<.45)return;
 const c=C[Math.floor(Math.random()*C.length)],pool=c.lover?TXT_IN.lover:TXT_IN.friend,line=TT(pool[Math.floor(Math.random()*pool.length)]),t=thr(c.sid);t.m.push([0,line,clock()]);t.un=(t.un||0)+1;
 toast("💬 "+c.n+": "+line);if(ph&&ph.style.display==="flex"&&scr==="msgs")inbox()}
function badge(){const b=document.getElementById("phB0");if(!b)return;const u=unread(),t="📱 Phone"+(u?" ("+u+")":"");if(b.textContent!==t)b.textContent=t}
function inbox(){const C=contacts();body(back()+'<h4>💬 Messages</h4>'+(C.length?C.map(c=>{const t=thr(c.sid),last=t.m[t.m.length-1];return '<button class="row" data-s="thread" data-a="'+c.sid+'">'+(c.lover?"💕 ":"👤 ")+c.n+(t.un?' <b style="color:#e26f79">●'+t.un+"</b>":"")+"<small>"+(last?(last[0]?"You: ":"")+last[1]:"Say hi")+"</small></button>"}).join(""):'<p style="color:#a89cb4">No contacts yet. Make friends in town first.</p>'),wire)}
function thread(sid){const c=cinfo(sid);if(!c)return inbox();const t=thr(sid);t.un=0;
 body(back("msgs")+'<h4>'+(c.lover?"💕 ":"")+c.n+"</h4>"+t.m.slice(-14).map(m=>'<div class="bub2 '+(m[0]?"me":"them")+'">'+esc2(m[1])+"</div>").join("")+(t.typing?'<div class="bub2 them">…</div>':"")+'<div class="tz"><input id="mI" maxlength="120" autocomplete="off" placeholder="Type a message"><button id="mS">Send</button></div>',b=>{wire(b);
  const send=()=>{const v=b.querySelector("#mI").value.trim();if(!v)return;t.m.push([1,v,clock()]);reply(sid,c,v);thread(sid)};b.querySelector("#mS").onclick=send;b.querySelector("#mI").onkeydown=e=>{e.stopPropagation();if(e.key==="Enter")send()};const inp=b.querySelector("#mI");try{inp.focus({preventScroll:true})}catch(_){}b.scrollTop=1e6})}
const esc2=s=>String(s).replace(/[&<>]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[m]));
function reply(sid,c,txt){const t=thr(sid),h=hr(),asleep=(h>=0&&h<6)&&Math.random()<.8,busy=Math.random()<(c.lover?.1:.35-.08*c.lv);if(asleep||busy)return;/* they may not answer */
 t.typing=1;setTimeout(()=>{t.typing=0;let ans;
  if(c.p){const cc={p:c.p,w:{sid},said:{},topics:{}};const r=SOC._reply(cc,"free",txt);ans=r&&r.np}
  if(c.lover||!ans||/didn't get that|no understand/i.test(ans)){const s=txt.toLowerCase();ans=c.lover?TT(/love|miss/.test(s)?["I love you too 😘","Love you too 😘"]:/money|send|borrow/.test(s)?["Baby, which kind money again? 😅 Okay, make I see.","Babe, money again? 😅 Let me see."]:["Hmm okay baby 😊 Call me later.","Okay babe 😊 Call me later."]):TT(/money|borrow|send/.test(s)?["Omo, I no get o. Maybe next week.","Sorry, I'm broke till next week."]:["😂 Okay o!","😂 Okay!"])}
  t.m.push([0,ans,clock()]);if(ph&&ph.style.display==="flex"&&scr==="thread")thread(sid);else{t.un=(t.un||0)+1;toast("💬 "+c.n+": "+ans)}},2500+Math.random()*3500)}
/* phone button */
const btn=document.createElement("button");btn.id="phB0";btn.textContent="📱 Phone";btn.onclick=open;
addEventListener("DOMContentLoaded",()=>{const v=document.querySelector(".vw");if(v)v.insertBefore(btn,v.children[1]||null)});
return{post,sleepSeq,tick,drank,toilet,open,close,show,bl,unlie,get lying(){return LIE}}})();

/* Naija Hustle · your family: parents (both, or just Mama or Papa) and 0–3 siblings.
   In the family house they move around, comment Naija-style, and you can talk to them: greet, ask for money,
   share news (job, admission, JAMB), ask for food or school fees, help with chores, or type anything. */
const FAMILY=(()=>{
const TT=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
const on=()=>{try{return !G.house&&typeof JUMIA!=="undefined"&&JUMIA.area().k==="family"}catch(e){return false}};
const NAMES={m:["Tobi","Chidi","Musa","Kunle","Emeka","Sani"],f:["Ada","Bisi","Zainab","Kemi","Ngozi","Halima"]};
/* ---------- who is in the family (from character creation: L.par 0 both / 1 only Mama / 2 only Papa, L.nsib 0–3) ---------- */
function fam(){if(G.famx)return G.famx;const l=G.look||{},par=l.par||0,n=l.nsib==null?1:l.nsib,sibs=[],used={[(G.nm||"").split(" ")[0]]:1};
 for(let i=0;i<n;i++){const fem=Math.random()<.5;let nm;do{nm=NAMES[fem?"f":"m"][Math.floor(Math.random()*6)]}while(used[nm]);used[nm]=1;const older=Math.random()<.4;sibs.push({n:nm,fem:fem?1:0,older:older?1:0})}
 if(G.sib&&sibs.length&&!G.famx){sibs[0].n=G.sib.n;sibs[0].fem=G.sib.fem}
 return G.famx={papa:par!==1,mama:par!==2,sibs}}
const sibRole=s=>s.older?(s.fem?"Big sister":"Big brother"):(s.fem?"Kid sister":"Kid brother");
/* ---------- the house ---------- */
let F=null;
function build(I,wall,lv){const b=I.b,cy=I.c,E0=5,E1=E0+10,d=I.d,X=fam();I.fam=1;I.w=30;
 I.sol.push([-15.2,-8.62,-6,6]);
 b(10.3,.2,d+.3,new THREE.MeshLambertMaterial({map:FLOOR[Math.min(2,lv+1)]}),E0+5,-.1,0);
 const KOK=typeof KIT!=="undefined"&&KIT.ok&&typeof HOMEKIT!=="undefined";
 wall(E0+5,-d/2-.08,10.16,0,0,-1);wall(E1+.08,0,d,Math.PI/2,1,0,KOK?[[-d/2,-2.85,0,2.7],[-1.35,d/2,0,2.7],[-2.85,-1.35,0,.95],[-2.85,-1.35,2.15,2.7]]:undefined);wall(E0+5,d/2+.08,10.16,0,0,1,KOK?[[-5.08,1.75,0,2.7],[3.05,5.08,0,2.7],[1.75,3.05,0,.95],[1.75,3.05,2.15,2.7]]:undefined);
 wall(E0+5,0,10,0,0,1,[[-5,-3.2,0,2.7],[-1.8,1.8,0,2.7],[3.2,5,0,2.7],[-3.2,-1.8,2.15,2.7],[1.8,3.2,2.15,2.7]]);
 wall(E0+5,-d/4,d/2,Math.PI/2,1,0);
 I.sol.push([E0-.02,E0+.18,-d/2,.2],[E0-.02,E0+.18,1.5,d/2],[E0,E0+1.8,-.08,.08],[E0+3.2,E0+6.8,-.08,.08],[E0+8.2,E1,-.08,.08],[E0+4.92,E0+5.08,-d/2,0]);
 const lab=(t,x,z)=>I.labels.push(slab(t,x,2.2,z,I.sc,1.6)),px=E0+5,qx=E0+2.5,sx2=E0+7.5;
 /* parlour */
 let WP=null;
 if(KOK){try{const P=HOMEKIT.parlour(I);F={tv:P.tv,tvTex:P.tvTex,steam:P.steam,anim:P.anim};Object.assign(SEAT,P.diningSeat);I.sofaSeat=P.sofaSpot&&P.sofaSpot.seat;Object.assign(TABLE,P.diningTable);I.spot("Mama's pot","🍲",P.potSpot.x,P.potSpot.z,potView,.9);I.spot("Parlour sofa","🛋️",P.sofaSpot.x,P.sofaSpot.z,homeSofa,.9,P.sofaSpot.seat);lab("🛋️ Parlour",px+3.6,.9);WP=P.way}catch(e){console.error(e);WP=null}}
 if(!WP){
 b(2.2,.45,.8,0x6b3a2a,px+2.2,.25,3.2,1);b(2.2,.5,.18,0x6b3a2a,px+2.2,.65,3.55);b(.9,.45,.8,0x6b3a2a,px+4.2,.25,2.1,1);b(.18,.5,.8,0x6b3a2a,px+4.6,.65,2.1);
 b(1.2,.04,.6,0x3a2a1a,px+2.2,.42,2.1,1);[[-.5,-.25],[.5,-.25],[-.5,.25],[.5,.25]].forEach(([a,c])=>b(.04,.4,.04,0x3a2a1a,px+2.2+a,.2,2.1+c));
 b(1.5,.5,.4,0x3a2a1a,px+2.2,.25,.4,1);b(1.3,.75,.05,0x111111,px+2.2,.95,.4);F={tv:b(1.2,.65,.01,0x2a5a8a,px+2.2,.95,.43)};
 b(1.6,.05,.9,0x8b5a2b,px-2.6,.75,2.4,1);[[-.7,-.35],[.7,-.35],[-.7,.35],[.7,.35]].forEach(([a,c])=>b(.05,.73,.05,0x5a3b22,px-2.6+a,.37,2.4+c));
 [[-3.2,1.8],[-2,1.8],[-3.2,3],[-2,3]].forEach(([a,c])=>{b(.42,.05,.42,0x9b6b43,px+a,.45,c);b(.42,.45,.05,0x9b6b43,px+a,.68,c+(c<2.4?-.2:.2))});
 cy(.2,.18,.24,0x9a9a9a,px-2.6,.9,2.4);cy(.21,.21,.03,0x777777,px-2.6,1.03,2.4);F.steam=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35}));F.steam.position.set(px-2.6,1.2,2.4);I.sc.add(F.steam);
 I.spot("Mama's pot","🍲",px-2.6,1.45,potView,.9);
 b(.7,.5,.03,new THREE.MeshLambertMaterial({map:printTex("#c4683f","#f6b800","#1c2a4a")}),px,1.75,3.98);b(.3,.3,.03,0xf2f2f2,px+4,2.1,3.98);
 I.spot("Parlour sofa","🛋️",px+2.2,2.55,homeSofa,.9,{x:px+2.2,z:3.1,ry:Math.PI});lab("🛋️ Parlour",px+3.6,.9);
 }
 /* parents' room */
 b(2,.4,2.2,0x5a3b22,qx,.2,-2.6,1);b(1.9,.2,2.1,0xefe8dc,qx,.48,-2.6);b(1.92,.05,1.5,new THREE.MeshLambertMaterial({map:printTex("#8e2c48","#f6b800","#f2ead8")}),qx,.6,-2.3);b(2,1.1,.12,0x5a3b22,qx,.6,-3.75);
 b(1.4,2,.6,0x6b4423,qx-1.8,1,-3.6,1);b(.8,.9,.4,0x6b4423,qx+1.8,.45,-3.7,1);b(.6,.8,.03,0xbfe6f5,qx+1.8,1.4,-3.88);
 lab(X.papa&&X.mama?"Papa & Mama's room":X.mama?"Mama's room":"Papa's room",qx,-.7);
 /* siblings' room: one bed per sibling (or a guest room) */
 const S=X.sibs;S.forEach((s,i)=>{const bx=sx2+1.6-i*1.25;b(1.05,.35,1.9,0x2f6f73,bx,.18,-2.85,1);b(1,.15,1.8,0xf2ead8,bx,.43,-2.85);b(.85,.05,.45,s.fem?0xe0559a:0x1c2a4a,bx,.53,-3.45)});
 if(S.length<3){b(1,.05,.6,0x9b6b43,sx2-1.5,.72,-3.5,1);b(.3,.12,.2,0x8e2c48,sx2-1.7,.8,-3.5)}
 b(.6,.8,.03,new THREE.MeshLambertMaterial({map:printTex(S[0]&&S[0].fem?"#e0559a":"#0b6b3a","#f2f2f2","#f6b800")}),sx2,1.7,-3.98);
 lab(S.length?(S.length===1?S[0].n+"'s room":"Siblings' room"):"Guest room",sx2,-.7);
 /* the people */
 const sk=(G.look||{}).skin||2;F.ppl=[];
 if(X.papa)F.ppl.push(mk("papa","Papa",{fem:0,skin:sk,hair:7,out:3,col:1,beard:1,build:1},[[qx-.6,-1.3],WP?WP.papa:[px+2.2,2.6],[px-2,1.4],[qx+.8,-1.2]],I));
 if(X.mama)F.ppl.push(mk("mama","Mama",{fem:1,skin:Math.max(0,sk-1),hair:5,out:10,col:3,build:1},[[px-2.6,1.6],[qx,-1.2],WP?WP.mamaA:[px+3.5,1.4],WP?WP.mamaB:[px-1.3,3.2],[2.6,.9]],I));
 S.forEach((s,i)=>F.ppl.push(mk("sib"+i,s.n,{fem:s.fem,skin:sk,hair:s.fem?[3,4,9][i%3]:[0,1,13][i%3],out:s.fem?[7,1,12][i%3]:[6,7,9][i%3],col:[0,4,6][i%3]},[[sx2-.6+i*.7,-1.6],WP?WP.sib(i):[px+1+i*.6,1.4],[sx2-1.2,-2.4+i*.3],[E0+1,.85]],I,s)));
 /* tap a family member to talk */
 F.ppl.forEach(p=>{const prox=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,1.8,8),new THREE.MeshBasicMaterial());prox.position.y=.9;prox.visible=false;p.r.g.add(prox);
  I.picks=I.picks||[];I.picks.push({meshes:[prox],title:"👪 "+p.n+(p.sib?" · "+sibRole(p.sib):""),items:()=>[["💬 Talk to "+p.n,()=>{const r=SOC.startConv(who(p));return typeof r==="string"?r:null}]],tg:{get x(){return p.x},get z(){return p.z},r:.42}})});
 F.I=I;F.talkT=performance.now()+4000}
function mk(id,n,look,way,I,sib){const r=mkP(look,I.sc);const p=way[0];return{id,n,r,way,sib,look,x:p[0],z:p[1],ph:Math.random()*6,path:null,wait:2+Math.random()*6,idx:0,talk:0}}
/* a conversation partner for the shared chat system */
function who(p){const preset={n:p.n,prof:p.id==="papa"?"Civil servant":p.id==="mama"?"Trader":p.sib.older?"University student":"Secondary school student",fam:"Your family",pts:85,k:{n:1,prof:1,fam:1}};
 return{sid:"fam:"+p.id,kind:"fam",fam:p,model:p.r,look:p.look,p:SOC.person("fam:"+p.id,p.look.fem,preset),pos:()=>({x:p.x,z:p.z}),y:0}}
function freeze(w,on,chat){const p=w.fam;p.talk=on?1:0;p.r.ovf=on&&chat?(t=>w.talking?{aR:-.55+Math.sin(t*2.5)*.2,eR:-1+Math.sin(t*2.5)*.3,hd:Math.sin(t*2.5)*.05}:{aL:.03,aR:-.03,hd:.05}):null;if(on)p.r.tang=Math.atan2(PI.x-p.x,PI.z-p.z)}
/* ---------- moving around and talking ---------- */
function stepPeople(dt){if(!F||!F.I||F.I!==INT.home)return;const I=F.I;
 F.ppl.forEach(p=>{if(p.dine&&!p.talk&&typeof HOUSE!=="undefined"){HOUSE.dineStep(p,dt);return}if(p.talk){p.mv=0;p.r.tang=Math.atan2(PI.x-p.x,PI.z-p.z)}
  else if(p.path&&p.path.length){const q=p.path[0],dx=q.x-p.x,dz=q.z-p.z,m=Math.hypot(dx,dz),sp=.95;if(m<.08){p.path.shift();if(!p.path.length){p.path=null;p.wait=5+Math.random()*10}}else{p.x+=dx/m*Math.min(m,sp*dt);p.z+=dz/m*Math.min(m,sp*dt);p.ph+=dt*sp*4.6;p.mv=1}}
  else{p.mv=0;p.wait-=dt;if(p.wait<=0){p.idx=(p.idx+1+Math.floor(Math.random()*(p.way.length-1)))%p.way.length;const w=p.way[p.idx];p.path=findPath(I,p.x,p.z,w[0],w[1]);if(!p.path)p.wait=3}}
  if(!p.mv&&!p.talk&&Math.hypot(PI.x-p.x,PI.z-p.z)<3)p.r.tang=Math.atan2(PI.x-p.x,PI.z-p.z);
  animW(p.r,p.x,p.z,p.ph,p.mv)})}
function say(p,line,sec){if(!p)return;const b=bubble(p.r,typeof CL!=="undefined"?CL.fam(line,p):TT(line));b.until=performance.now()+(sec||4.2)*1000;b.yo=1.95}
const studied=()=>G.stD===day(),student=()=>(G.path==="uni"||G.path==="poly")&&!G.deg;
const get=id=>F&&F.ppl.find(p=>p.id===id),par1=()=>get("mama")||get("papa"),par2=()=>get("papa")||get("mama"),sibR=()=>{const s=F.ppl.filter(p=>p.sib);return s[Math.floor(Math.random()*s.length)]||null};
function lines(){const me=(G.nm||"").split(" ")[0]||"you",L=[],M=par1(),P=par2(),S=sibR();
 if(student()&&!studied()){L.push([M,["You dey press phone up and down. When you go read your book?","You've been on that phone all day. When will you read your books?"]],[P,["If you fail this JAMB, you go learn trade under Oga Chukwudi o!","If you fail JAMB, you'll learn a trade under Oga Chukwudi!"]]);if(S)L.push([S,[(get("mama")?"Mummy":"Daddy")+"! "+me+" never read book today 😂",(get("mama")?"Mummy":"Daddy")+"! "+me+" hasn't studied today 😂"]])}
 if(studied())L.push([P,["Ehen! I see say you read today. Keep am up.","Good, I saw you studying today. Keep it up."]],[M,["My pikin wey dey read! God go bless you.","My child is studying! God bless you."]]);
 if(!G.job&&!student()&&age()>=19)L.push([P,["When you go get work? You go siddon for my house forever?","When will you get a job? Will you sit in my house forever?"]],[M,["Your mate don dey work for bank o. Wetin you dey do?","Your age mates are working in banks. What are you doing?"]]);
 if(G.job)L.push([M,["Our worker! Remember to bring small money for house o.","Our worker! Remember to contribute some money to the house."]],[P,["Work hard. Na so I take build this house.","Work hard. That's how I built this house."]]);
 if(hr()>=9&&hr()<12&&!G.job)L.push([P,["Na now you wake? Sun don reach head!","You're just waking up? The sun is already high!"]]);
 if(G.blk)L.push([P,["NEPA don take light. Who on that TV? Off am make gen fuel no finish!","Power is out. Who left the TV on? Turn it off so the generator fuel lasts!"]]);
 L.push([M,["Close that door! Mosquito go enter.","Close that door! Mosquitoes will come in."]],[P,["When I was your age, I trek go school every morning.","When I was your age, I walked to school every morning."]],[M,["Who finish the bread wey I buy yesterday?","Who finished the bread I bought yesterday?"]],[M,["You don eat? Food dey for the pot.","Have you eaten? There's food in the pot."]]);
 if(S)L.push([S,["Abeg borrow me your phone small.","Please lend me your phone for a bit."]],[S,["Na my turn for the TV o!","It's my turn on the TV!"]]);
 if(typeof CL!=="undefined")L.push(...CL.extra(M,P,S),...CL.extra(M,P,S));
 return L.filter(l=>l[0])}
let fd0=null,sm0=null,inside=false;
function tick(dt){if(MODE!=="home"||!F||!INT.home||!INT.home.fam){inside=false;return}stepPeople(dt);
 const now=performance.now(),busy=typeof SOC!=="undefined"&&SOC.CV;
 if(!inside){inside=true;F.talkT=now+2500;const P=Math.random()<.5?par1():par2();setTimeout(()=>{if(MODE==="home"&&!(SOC&&SOC.CV))say(P,Math.random()<.5?["You don come back? Welcome.","You're back? Welcome home."]:["Where you dey since?","Where have you been all this while?"])},900)}
 if(!busy&&fd0!=null&&G.fd>fd0+15&&student()&&!studied()&&(!F.ateT||now-F.ateT>40000)){F.ateT=now;F.talkT=now+9000;setTimeout(()=>say(par1(),["Ehen, you don chop finish? Na chop you sabi. Go read your book!","Done eating? Eating is all you know. Go and read your books!"]),1200)}
 if(sm0!=null&&G.sm>sm0){G.stD=day();if(!busy&&(!F.readT||now-F.readT>40000)){F.readT=now;setTimeout(()=>say(par2(),["Good! Na so. Read well well.","Good! That's it. Read well."]),800)}}
 fd0=G.fd;sm0=G.sm;
 /* a friend visiting: they must greet the family properly */
 const V=typeof SOC!=="undefined"&&SOC.VIS&&SOC.VIS.home;if(V&&F.gs!==V){F.gs=V;const pp=F.ppl.find(q=>q.id==="papa")||F.ppl.find(q=>q.id==="mama"),polite=Math.random()<.75,gn=V.p?V.p.n:"Your friend";
  setTimeout(()=>{if(!V.model)return;const b1=bubble(V.model,TT(polite?["Good evening sir! Good evening ma! 🙇🏾","Good evening sir! Good evening ma! 🙇🏾"]:["How far, how una dey?","Hey, what's up?"]));b1.until=performance.now()+3500;
   setTimeout(()=>{if(!pp)return;if(polite){say(pp,["Welcome, my child. Feel at home.","Welcome, my child. Make yourself at home."]);use({fam:2})}
    else{say(pp,["“How far”? To who? Na your mate I be? Comot for my house!","“What's up”? Is that how you greet an elder? Get out of my house!"],5);setTimeout(()=>{G.guest=null;use({mo:-5,fam:-3});toast("🚪 "+gn+" was sent out for not greeting properly. Mood −5.")},2600)}},2600)},1500)}
 if(!busy&&now>F.talkT&&!(typeof ACTV!=="undefined"&&ACTV)){F.talkT=now+14000+Math.random()*14000;const L=lines(),l=L[Math.floor(Math.random()*L.length)];if(l)say(l[0],l[1])}}
/* ---------- talking with your family ---------- */
const R=(pg,en,d,o)=>Object.assign({np:TT([pg,en]),d:d||0},o||{});
function isPar(c){return c.w.fam.id==="papa"||c.w.fam.id==="mama"}
const told=()=>G.told||(G.told={});
function moneyEx(c,typed){const p=c.w.fam,par=isPar(c),key="ask_"+p.id,pl=typed||TT(par?["Abeg, help me with small money.","Please, could you help me with some money?"]:["Abeg, borrow me small money.","Can you lend me a little money?"]);
 if(G[key]===day())return Object.assign(R(par?"Again? Na today you collect from me! Money no dey grow for tree.":"Again? You never pay the last one!",par?"Again? I gave you money today! Money doesn't grow on trees.":"Again? You haven't paid back the last one!",-2,{fx:()=>use({fam:-3})}),{pl});
 if(G.job&&par)return Object.assign(R("You dey work now, abi you don forget? Na you go dey give me money o!","You have a job now, have you forgotten? You should be giving me money!",0),{pl});
 const ok=Math.random()<(par?.35+G.fam/200+(studied()?.2:0):.4);G[key]=day();
 if(!ok)return Object.assign(par?R("Hmm. Things hard o. Go and read your book, we go see.","Hmm. Things are tight. Go and read your books, we'll see.",0):R("I no get o. Na only my transport money remain.","I don't have any. Only my transport money is left.",0),{pl});
 const amt=par?(p.id==="papa"?[3000,5000,10000]:[2000,3000,5000])[Math.floor(Math.random()*3)]:1000;
 return Object.assign(R("Oya take "+money(amt)+". Use am well o, no waste am!","Here's "+money(amt)+". Use it well, don't waste it!",3,{fx:()=>{G.cash+=amt;use({fam:-1});toast("💸 "+p.n+" gave you "+money(amt)+".")}}),{pl})}
function newsList(){const l=[],T=told();
 if(G.job&&T.job!==G.job)l.push(["job",["I don get work! I be "+JOBS[G.job].n+" now.","I got a job! I'm a "+JOBS[G.job].n+" now."]]);
 if(G.crs&&!G.deg&&T.adm!==G.crs)l.push(["adm",["I don get admission to study "+COURSES[G.crs].n+(G.uni?" for "+G.uni:"")+"!","I got admission to study "+COURSES[G.crs].n+(G.uni?" at "+G.uni:"")+"!"]]);
 if(G.jamb&&T.jamb!==G.jamb&&!G.crs)l.push(["jamb",["My JAMB result don come out: "+G.jamb+".","My JAMB result is out: "+G.jamb+"."]]);
 if(G.deg&&!T.deg)l.push(["deg",["I don graduate!","I graduated!"]]);
 return l}
function newsEx(c,k){const T=told(),p=c.w.fam,par=isPar(c),me=(G.nm||"").split(" ")[0];
 if(k==="job"){T.job=G.job;return R(par?"God don do am! My pikin don get work! Come make I hug you!":"Correct! Na you go dey buy me things now 😄",par?"Thank God! My child has a job! Come here, let me hug you!":"Yes! You'll be buying me things now 😄",8,{fx:()=>use({fam:10,mo:8})})}
 if(k==="adm"){T.adm=G.crs;return R(par?"Na God do am! "+me+" go be graduate. Make you read well, no carryover!":"Ehen! University person! Bring me souvenir from campus.",par?"God did it! "+me+" will be a graduate. Study hard, no carryovers!":"A university student! Bring me something from campus.",8,{fx:()=>use({fam:10,mo:6})})}
 if(k==="jamb"){T.jamb=G.jamb;const good=G.jamb>=200;return R(good?(par?"Ah! "+G.jamb+"? My brain pikin! I go tell the whole street!":"Big brain! I go copy your notes."):(par?"Only "+G.jamb+"? Hmm. You go write am again, and this time no phone!":"Ehya. You go do am next time."),good?(par?G.jamb+"? My brilliant child! I will tell the whole street!":"Big brain! I'll copy your notes."):(par?"Only "+G.jamb+"? Hmm. You'll write it again, and this time no phone!":"Aww. You'll do it next time."),good?6:1,{fx:()=>use({fam:good?6:-2})})}
 if(k==="deg"){T.deg=1;return R("Graduate for this family! Na party we go do this weekend!","A graduate in this family! We're throwing a party this weekend!",10,{fx:()=>use({fam:12,mo:10})})}
 return R("Okay o.","Okay.",0)}
function choices(c){const p=c.w.fam,par=isPar(c),o=[],T=told();c.state="choose";
 if(!c.said.greet)o.push([par?"🙏 Greet "+(p.id==="papa"?"Papa":"Mama")+" properly":"👋 Greet "+p.n,()=>{c.said.greet=1;SOC._say(c,{pl:par?TT(["Good "+(hr()<12?"morning":hr()<17?"afternoon":"evening")+" "+(p.id==="papa"?"sir":"ma")+"! 🙇🏾","Good "+(hr()<12?"morning":hr()<17?"afternoon":"evening")+" "+(p.id==="papa"?"sir":"ma")+"! 🙇🏾"]):TT(["How far!","Hey!"]),...(par?R("Ehen, good "+(hr()<12?"morning":"day")+". You sleep well?","Good "+(hr()<12?"morning":"day")+". Did you sleep well?",2,{fx:()=>use({fam:1}),ask:"how"}):R("I dey o. Wetin you carry for me?","I'm good. What did you bring me?",2))})}]);
 newsList().forEach(([k,line])=>o.push(["📣 "+TT(line).slice(0,40)+(TT(line).length>40?"…":""),()=>SOC._say(c,Object.assign(newsEx(c,k),{pl:TT(line)}))]));
 o.push(["💸 Ask for money",()=>SOC._say(c,moneyEx(c)),!!c.said.money]);
 if(par&&p.id==="mama")o.push(["🍲 Ask for food",()=>{c.said.food=1;const had=G.potD===day()+meal();SOC._say(c,Object.assign(had?R("You don chop this one finish! Wait till evening.","You've already eaten this meal! Wait till later.",0):R("Food dey for pot. Go dish am, and wash the plate o!","There's food in the pot. Go and dish it, and wash the plate after!",2),{pl:TT(["Mama, I dey hungry o.","Mama, I'm hungry."])}))},!!c.said.food]);
 if(par&&student()&&!G.paid&&G.crs&&!c.said.fees)o.push(["🎓 Ask them to pay school fees",()=>{c.said.fees=1;const ok=G.fam>=45&&Math.random()<.4+G.fam/250;SOC._say(c,Object.assign(ok?R("Oya, I go pay am. But if I see carryover for your result…","Alright, I'll pay it. But if I see a carryover in your results…",4,{fx:()=>{G.paid=1;use({fam:-6});toast("🎓 "+p.n+" paid your school fees!")}}):R("School fees? With this economy? Go find holiday job first, then I go add to am.","School fees? In this economy? Get a holiday job first, then I'll add to it.",0),{pl:TT(["Abeg help me pay my school fees.","Please help me pay my school fees."])}))}]);
 if(!c.said.chore)o.push([par?"🧹 Help with chores (1h)":"📚 Help "+p.n+" with homework (1h)",()=>{c.said.chore=1;SOC._say(c,Object.assign(par?R("Ehen! Na so good pikin dey behave. God go bless you.","That's how a good child behaves. God bless you.",5,{fx:()=>{use({t:1,fam:6,e:-8,mo:2})}}):R("Thank you! Now I understand am 😊","Thank you! Now I get it 😊",5,{fx:()=>{use({t:1,fam:4,sm:1,e:-5})}}),{pl:TT(par?["Make I help you sweep and wash plate.","Let me help you sweep and wash the dishes."]:["Bring your book, make I show you.","Bring your book, let me show you."])}))}]);
 if(!par&&!c.said.gist)o.push(["😂 Gist and play",()=>{c.said.gist=1;SOC._say(c,Object.assign(R("😂 You no well! Make we play Damani Football after.","😂 You're crazy! Let's play Damani Football later.",3,{fx:()=>use({mo:5,fam:2})}),{pl:TT(["You hear wetin happen for street today?","Did you hear what happened on the street today?"])}))}]);
 o.push(["✍️ Say something…",()=>SOC._typeBox(c,"free")]);
 o.push(["👋 Bye",()=>SOC._say(c,{pl:TT(["Make I dey go.","I'll be going now."]),...R(par?"Okay. Make you no come back late o!":"Later!",par?"Okay. Don't come back late!":"See you later!",0,{end:1})})]);
 SOC.strip("👪 "+p.n+(p.sib?" · "+sibRole(p.sib):""),'<div class="pf"><span>❤️ Family '+Math.round(G.fam)+"</span></div>",o,null,true)}
function meal(){const h=hr();return h<11?"b":h<16?"l":"d"}
/* what you type to your family: understood first here, then by the general chat */
function reply(c,kind,raw){const s=" "+raw.toLowerCase().replace(/[^a-z0-9' ]+/g," ")+" ",par=isPar(c),p=c.w.fam,has=re=>re.test(s);
 if(has(/\b(stupid|fool|idiot|mumu|shut up|nonsense|useless|werey|craze)\b/))return R(par?"You dey craze?! Na me you dey talk to like that? Go to your room!":"I go report you to "+(get("mama")?"Mummy":"Daddy")+"!",par?"Have you lost your mind?! Is that how you talk to me? Go to your room!":"I'm telling "+(get("mama")?"Mummy":"Daddy")+"!",-8,{fx:()=>use({fam:-10,mo:-4}),end:par?1:0});
 if(has(/\b(money|cash|borrow|give me|send me|transport|abeg help|help me with|i need|lend|naira|₦)\b/)&&!has(/\b(work|job)\b/))return moneyEx(c,raw);
 if(has(/\b(i got|i don get|i have|i've got)\b.*\b(job|work)\b/)||has(/\b(hired|employed)\b/)){if(G.job){const ex=newsEx(c,"job");return told().job===G.job&&!ex?R("We don hear o! We proud of you.","We know! We're proud of you.",2):ex}return R(par?"Which work? No lie for me o. Bring the letter make I see.":"For where? You dey lie 😂",par?"What job? Don't lie to me. Show me the letter.":"Where? You're lying 😂",-1)}
 if(has(/\b(admission|admitted|got into)\b/)){return G.crs?newsEx(c,"adm"):R("Admission? Wait till you see the letter first.","Admission? Wait till you actually have the letter.",0)}
 if(has(/\b(jamb|score|result)\b/))return G.jamb?newsEx(c,"jamb"):R("You never even write JAMB! Go and read.","You haven't even written JAMB! Go and study.",-1);
 if(has(/\b(hungry|food|chop|eat)\b/))return R(par?"Food dey for pot. Go dish am.":"Mummy cook. Check the pot.",par?"There's food in the pot. Go and dish it.":"Mummy cooked. Check the pot.",1);
 if(has(/\b(sorry|forgive|i apologi[sz]e|my bad)\b/))return R(par?"Okay, I don hear. No do am again.":"No wahala, I don forget.",par?"Okay, I've heard you. Don't do it again.":"No problem, I've forgotten it.",4,{fx:()=>use({fam:4})});
 if(has(/\b(thank|thanks|love you|i appreciate)\b/))return R(par?"Na God we go thank. You be good pikin.":"Awww 🥹 Love you too.",par?"Thank God. You're a good child.":"Aww 🥹 Love you too.",4,{fx:()=>use({fam:3,mo:2})});
 if(has(/\b(move out|my own house|rent|leave the house|self contain|own place)\b/))return R(par?"Move out with which money? Make you get correct work first.":"If you move, I go collect your room 😄",par?"Move out with what money? Get a proper job first.":"If you move out, I'm taking your room 😄",0);
 if(has(/\b(read|study|studying|book)\b/))return studied()?R("Ehen! That's my pikin.","That's my child!",3,{fx:()=>use({fam:2})}):R(par?"Talk na cheap. Make I see you with book.":"Make I see am first 😂",par?"Talk is cheap. Let me see you with a book.":"I'll believe it when I see it 😂",0);
 if(has(/\b(how are you|how you dey|how far|how was your day|how was work|how body)\b/))return R(par?"I dey, by God's grace. Work no easy sha.":"I dey o. School stress no be small.",par?"I'm fine, by God's grace. Work isn't easy though.":"I'm good. School stress is no joke.",2,{fx:()=>use({fam:1})});
 if(has(/\b(boyfriend|girlfriend|wife|husband|marry|married|relationship)\b/))return R(par?"Na school/work first! Marriage go come. But bring am make I see am o.":"Ooooh! Who be am? 👀",par?"School and work first! Marriage will come. But bring them so I can meet them.":"Ooooh! Who is it? 👀",1);
 return null}
/* ---------- food is always in the house ---------- */
function potView(){const key=day()+meal(),had=G.potD===key;
 return{t:"🍲 Mama's pot",d:!had?"Mama cooked "+(meal()==="b"?"yam and egg sauce for breakfast":meal()==="l"?"jollof rice and plantain for lunch":"egusi soup and eba for dinner")+". Free for family.":"You've already eaten this "+(meal()==="b"?"breakfast":meal()==="l"?"lunch":"dinner")+". Next meal later.",
  o:[["🍽️ Dish food and eat (30 min)","Free · Energy +45, Sleep +8",()=>{G.potD=key;if(typeof HOUSE!=="undefined"&&MODE==="home"){cur=null;draw();return HOUSE.dishAndEat({f:45,e:8,mo:3,n:meal()==="b"?"yam and egg sauce":meal()==="l"?"jollof rice and plantain":"egusi soup and eba"})}return go({t:.5,f:45,e:8,mo:3},"Home food sweet pass restaurant own! Energy +45.")},had]]}}
function morning(){if(!on())return "";const inv=G.inv;let m=" 🏠 The cooler was restocked at home.";inv.bread=Math.max(inv.bread||0,1);inv.water=Math.max(inv.water||0,3);inv.malt=Math.max(inv.malt||0,1);
 if(student()&&G.stD!==day()-1&&day()>2){G.mo=cl(G.mo-3);m+=" At breakfast: “You no read yesterday. I dey watch you o!” Mood −3."}return m}
function starter(){const inv=G.inv;fam();Object.assign(inv,{tk:(inv.tk||0)+2,bread:1,malt:2,water:4,banana:2,noodle:2,egg:4,plantain:1,oil:1,yam:1,tomato:1});
 const X=G.famx,who=X.mama?"Mama":"Papa";
 const m=money(G.cash),few=G.cash<=60000; /* say the real amount in hand, not a fixed ₦20k */
 return TT(on()?[(few?"Na only "+m+" I get for hand. But":"I get "+m+" for hand, and")+" for family house, food dey always: "+who+"'s pot and the cooler.",(few?"I only have "+m+". But":"I have "+m+", and")+" at the family house there's always food: "+who+"'s pot and the cooler."]
  :[(few?"Na only "+m+" I get for hand. ":"I get "+m+" for hand. ")+who+" drop small foodstuff and drinks for my cooler make I no hungry.",(few?"I only have "+m+". ":"I have "+m+". ")+who+" dropped off some groceries and drinks so I won't go hungry."])}
let tvT=0;function tv(t){const dtt=Math.min(.1,Math.max(0,t-(tvT||t)));tvT=t;if(F&&F.anim&&F.I===INT.home)F.anim(t,dtt);if(F&&F.tv&&!F.tvTex&&F.I===INT.home)F.tv.material.color.setHex(G.blk&&!JUMIA.power()?0x111111:Math.floor(t*1.3)%2?0x2a5a8a:0x6a3a5a).convertSRGBToLinear();if(F&&F.steam)F.steam.position.y=1.2+Math.sin(t*2)*.04}
return{on,build,tick,potView,morning,starter,tv,fam,choices,reply,freeze,get F(){return F}}})();

/* Naija Hustle — the walk-in Tech Hub (stage 1 of "interactive places").
   The street's Tech Hub is now a room you walk into. Every choice that the old Tech Hub menu had still comes from
   the same code (ACT.tech in the main script); this file only builds the room and sends each choice to the corner
   where it happens: coding desks, the recording booth, the content corner, the study-abroad (japa) desk and the
   front desk (anything else). The café counter is new: drinks and small chops that work like other food. */
const TECH=(function(){
const Z=[
 {k:"desk",t:"💻 Coding desks",re:/remote shift|promotion|laptop|learn to code|freelance|remote job/i},
 {k:"booth",t:"🎤 Recording booth",re:/record a song/i},
 {k:"content",t:"🎬 Content corner",re:/skit|brand deal/i},
 {k:"japa",t:"🌍 Study abroad & japa desk",re:/ielts|visa|airport|japa/i}];
function opts(){try{return ACT.tech()}catch(e){console.warn("tech",e);return{t:"",d:"",o:[]}}}
function zone(k){return()=>{const a=opts(),z=Z.find(x=>x.k===k);let o=a.o.filter(b=>z.re.test(b[0]));
  if(k==="content"&&typeof SU!=="undefined")o=o.concat(SU.actOpts());
  if(k==="desk")o=o.concat([mentor()]);
  if(!o.length)o=[["Nothing to do here right now","",null,true]];return{t:z.t,d:a.d,o}}}
/* ---------- new: mentor, events board, game corner ---------- */
const nm=n=>"₦"+Math.round(n).toLocaleString("en-NG");
const wk=()=>Math.floor((day()-1)/7),dow=()=>(day()-1)%7; /* 0 = Monday */
function mentor(){const done=G.mtD===day(),free=(G.rep||0)>=30;return["🧑🏾‍🏫 Ask a senior developer for help (1h)",done?"Once a day · come back tomorrow":"Code +2 · "+(free?"free (they know you)":nm(5000)+" for their time"),()=>{if(!free&&G.cash<5000)return "You need "+nm(5000)+".";G.mtD=day();return go({t:1,c:free?0:-5000,e:-4},"",()=>{G.code=Math.min(100,(G.code||0)+2);return rnd(["She showed you how to debug properly. Code "+G.code+"/100.","He reviewed your code and found 7 mistakes. Painful, but you learned. Code "+G.code+"/100.","You paired on a real project for an hour. Code "+G.code+"/100."])})},done]}
function events(){const l=[],d=dow(),h=hr();
 const hk=G.hk===wk();l.push(["🏆 Weekend hackathon (6h)",d!==5?"Only on Saturdays · today is "+["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][d]:hk?"You already joined this week's":(G.code||0)<20?"Needs Code 20":"Win "+nm(500000)+" · chance grows with your Code",()=>go({t:6,e:-30,f:-15,me:30},"",()=>{G.hk=wk();const ch=.1+(G.code||0)/150;if(Math.random()<ch){G.cash+=500000;G.rep=cl(G.rep+8);if(typeof ms==="function"&&G.cash>=1e6)ms("mil");return "🏆 Your team WON the hackathon! "+nm(500000)+" prize and everybody wants your number."}G.code=Math.min(100,(G.code||0)+3);G.rep=cl(G.rep+2);return "No prize this time, but you learned a lot. Code +3, Rep +2."}),d!==5||hk||(G.code||0)<20]);
 const ev=h>=17&&h<21;l.push(["🤝 Tech meetup (2h)",ev?"Talks and networking · Rep +3":"Evenings, 5pm–9pm",()=>go({t:2,rep:3,mo:4,e:-6},"",()=>rnd(["A founder talked about raising money in Naija.","A talk on AI for African languages. You were inspired.","Free small chops and great people."])+(typeof meet==="function"?meet():"")),!ev]);
 const dd=G.dd===wk(),su=G.su;l.push(["🚀 Demo day (2h)",!su?"For founders: start a startup first":d!==4?"Only on Fridays":dd?"You pitched this week already":"Pitch to angel investors · maybe "+nm(2000000)+" for 5%",()=>go({t:2,e:-10,me:10},"",()=>{G.dd=wk();const ch=.3+su.prod/200+(G.rep||0)/400;if(Math.random()<ch){su.bank+=2000000;su.own=Math.round(su.own*.95*1000)/1000;G.rep=cl(G.rep+5);return "🎉 An angel investor put "+nm(2000000)+" into "+su.n+" for 5%."}G.rep=cl(G.rep+1);return "“Interesting. Keep building.” No money yet, but they followed you on LinkedIn."}),!su||d!==4||dd]);
 return{t:"📅 Events board",d:"This week at Hustle Hub: hackathon Saturday, demo day Friday, meetups every evening.",o:l}}
function games(){return{t:"🎮 Game corner",d:"Game console, a table tennis table and loud trash talk.",o:[
 ["🎮 Damani Football on the Game console (1h) · "+nm(1000),"Mood +8",()=>go({t:1,c:-1000,mo:8,st:-4},rnd(["You won 3–1. You're still talking about it.","You lost on penalties. Rematch tomorrow!","Your opponent rage-quit. 😂"]))],
 ["🏓 Table tennis (30 min)","Free · Mood +4, Fitness +1",()=>go({t:.5,mo:4,fit:1},rnd(["Fast rally! You won the last point.","You lost 11–7 to the intern."]))]]}}
function front(){const a=opts(),o=a.o.filter(b=>!Z.some(z=>z.re.test(b[0])));
 return{t:"🛎️ Front desk",d:"“Welcome to Hustle Hub! Wifi is free, light is "+(G.blk?"from the gen today":"from NEPA for now")+". Desks are at the back, the studio is on the right.”",o:o.length?o:[["Where is everything?","Coding desks · founders' desk · studio · content corner · japa desk · café",()=>"Coding desks in the middle (the 🚀 founders' desk is on the right of them), the recording booth on the right, the ring-light corner on the left, and the study-abroad desk at the back. Drinks at the café by the door."]]}}
function cafe(){return{t:"☕ Hub café",d:"Coffee, cold drinks and small chops for long coding nights.",o:[
 ["Coffee · "+money(1500),"Sleep +6, Thirst +5",()=>go({c:-1500,e:6,th:5,t:.1},"Strong coffee. Your eyes are wide open now. ☕")],
 ["Chapman · "+money(2000),"Thirst +25, Mood +3",()=>go({c:-2000,th:25,mo:3,t:.1},"Cold Chapman with plenty ice. Correct.")],
 ["Small chops · "+money(3000),"Energy +22",()=>go({c:-3000,f:22,t:.2},"Puff-puff, samosa and spring roll. You licked your fingers.")],
 ["Bottle of water · "+money(400),"Thirst +30",()=>go({c:-400,th:30},"Cold water. Ahh.")]]}}
function tex(draw,w,h){const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function plane(sc,map,w,h,x,y,z,ry){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map,transparent:true}));m.position.set(x,y,z);if(ry)m.rotation.y=ry;sc.add(m);return m}
const sign=(txt,bg,fg,sz)=>tex((q,w,h)=>{q.fillStyle=bg;q.fillRect(0,0,w,h);q.fillStyle=fg||"#fff";q.font="bold "+(sz||44)+"px system-ui,sans-serif";q.textAlign="center";q.textBaseline="middle";q.fillText(txt,w/2,h/2+2)},512,96);
function build(){const W=16,D=11,I=room("tech",W,D,0x3b404a,0xe8edf2),b=I.b,sc=I.sc;I.follow=1;I.tagR=3;
 const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c},o||{})),scr=M(0x1b6ff5,{emissive:0x1b4fb0,emissiveIntensity:.9});
 /* floor: polished concrete with a green walkway; back wall in hub colours */
 b(1.6,.012,D-.6,0x2f7d5a,0,.007,0);b(W,2.6,.12,0x22303f,0,1.3,-5.45);
 plane(sc,tex((q,w,h)=>{q.fillStyle="#22303f";q.fillRect(0,0,w,h);q.fillStyle="#7bd88f";q.font="bold 70px system-ui";q.fillText("HUSTLE HUB",30,92);q.fillStyle="#cfe3ff";q.font="34px system-ui";q.fillText("code · create · japa",34,146)},512,180),3.4,1.2,-2.6,2.0,-5.38);
 /* coding desks: two rows of three, monitors glowing */
 const desks=[];[-1.8,.4].forEach((z,r)=>[-4.6,-2.4,2.4].forEach((x,i)=>{b(1.7,.06,.8,0xd9c3a0,x,.74,z,1);b(.06,.72,.7,0x555,x-.8,.37,z);b(.06,.72,.7,0x555,x+.8,.37,z);
  b(.7,.42,.04,0x111,x,1.08,z-.25);b(.64,.36,.02,scr,x,1.08,z-.22);b(.06,.2,.06,0x222,x,.86,z-.26);b(.5,.02,.18,0x2a2a2a,x,.78,z);
  b(.48,.08,.48,0x1f2a37,x,.46,z+.75);b(.48,.5,.06,0x1f2a37,x,.75,z+.98);I.c(.03,.4,0x777,x,.22,z+.75);desks.push([x,z])}));
 [[ -4.6,-1.8,{fem:0,skin:1,hair:2,out:0,col:1}],[2.4,.4,{fem:1,skin:4,hair:3,out:1,col:5}],[-2.4,.4,{fem:0,skin:3,hair:0,out:6,col:2}]].forEach(([x,z,lk])=>I.npc(lk,x+.55,z+.8,Math.PI*.85,"talk",0));
 I.spot("Coding desks","💻",-2.4,-1.05,zone("desk"),1,{x:-2.4,z:-1.05,ry:Math.PI});
 I.spot("Founders' desk","🚀",2.4,-1.05,()=>typeof SU!=="undefined"?SU.view():{t:"",d:"",o:[]},1,{x:2.4,z:-1.05,ry:Math.PI});
 /* recording booth: glass box, mic, foam panels, producer at the desk */
 const gl=M(0x9fd6ee,{transparent:true,opacity:.25,roughness:.05});b(3.6,2,.06,gl,5.8,1,-1.9);b(.06,2,3.4,gl,4,1,-3.6);
 I.sol.push([4,7.8,-1.95,-1.85],[3.95,4.05,-5.4,-2.6]);
 for(let k=0;k<4;k++)b(.7,.7,.06,[0x2b2d42,0x8d0801][k%2],4.6+k*.85,1.5,-5.36);
 I.c(.02,1.4,0x333,6.6,.7,-4.2);const mic=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),M(0x888,{metalness:.7}));mic.position.set(6.6,1.45,-4.2);sc.add(mic);
 b(1.4,.08,.6,0x333,5.4,.8,-3.6,1);b(1.2,.05,.4,0x111,5.4,.86,-3.6);I.npc({fem:0,skin:5,hair:1,out:3,col:0},5.4,-4.2,0,"idle",0);
 plane(sc,sign("● ON AIR","#8d0801","#fff",46),1.4,.26,5.8,2.15,-1.86);
 I.spot("Recording booth","🎤",5.4,-1.2,zone("booth"),1.1);
 /* content corner: colour backdrop, ring light, tripod */
 b(2.6,2,.05,0xff9f1c,-6.4,1,-5.3);b(2.6,.04,1.4,0xff9f1c,-6.4,.02,-4.6);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.3,.04,8,24),M(0xffffff,{emissive:0xffffff,emissiveIntensity:1}));ring.position.set(-5.6,1.55,-3.2);sc.add(ring);I.c(.02,1.5,0x333,-5.6,.75,-3.2);
 b(.12,.2,.02,0x111,-5.6,1.55,-3.22);I.npc({fem:1,skin:2,hair:4,out:5,col:3},-6.6,-4.6,.3,"dance",0);
 I.spot("Content corner","🎬",-5.2,-2.4,zone("content"),1.1);
 /* study-abroad desk with a world map */
 plane(sc,tex((q,w,h)=>{q.fillStyle="#1d3557";q.fillRect(0,0,w,h);q.fillStyle="#7fb7be";[[60,50,120,70],[150,130,60,90],[250,40,90,60],[270,110,70,110],[370,60,110,80],[420,150,50,40]].forEach(r=>{q.beginPath();q.ellipse(r[0]+r[2]/2,r[1]+r[3]/2,r[2]/2,r[3]/2,0,0,7);q.fill()});q.fillStyle="#ffd166";q.font="bold 26px system-ui";q.fillText("STUDY ABROAD · IELTS · VISA",40,240)},512,256),2.2,1.1,1.2,1.7,-5.38);
 b(1.8,.8,.6,0x6d4c41,1.2,.4,-4.6,1);I.npc({fem:1,skin:3,hair:1,out:4,col:6},1.2,-5.1,0,"idle",0);
 I.spot("Japa desk","🌍",1.2,-3.7,zone("japa"),1.1);
 /* front desk and café by the door */
 b(2.2,1,.6,0x2f7d5a,5.2,.5,3.2,1);b(2.3,.06,.7,0xf1f1f1,5.2,1.03,3.2);plane(sc,sign("HUSTLE HUB","#2f7d5a"),1.6,.3,5.2,1.55,3.52,Math.PI);
 I.npc({fem:0,skin:2,hair:0,out:3,col:4},5.2,3.75,Math.PI,"idle",0);I.spot("Front desk","🛎️",5.2,2.3,front,1.1);
 b(2.4,1,.6,0x6b4f3a,-5.6,.5,3.4,1);b(2.5,.06,.7,0x2a2a2a,-5.6,1.03,3.4);b(.35,.45,.3,0x999,-6.2,1.28,3.45);
 [0,1,2].forEach(k=>I.c(.05,.18,[0xd94f70,0xf6b800,0x2e86de][k],-5.3+k*.3,1.15,3.4));I.npc({fem:1,skin:0,hair:3,out:5,col:2},-5.6,3.95,Math.PI,"talk",0);
 I.spot("Hub café","☕",-5.6,2.5,cafe,1.1);
 /* events board (left wall) and game corner (right) */
 plane(sc,tex((q,w,h)=>{q.fillStyle="#3e2723";q.fillRect(0,0,w,h);q.fillStyle="#ffd166";q.font="bold 40px system-ui";q.fillText("THIS WEEK",24,52);q.fillStyle="#fff";q.font="28px system-ui";["Fri · Demo day","Sat · Hackathon ₦500k","Daily 5–9pm · Meetup"].forEach((s2,i)=>q.fillText(s2,24,110+i*44))},512,256),1.8,.9,-7.9,1.5,.4,Math.PI/2);
 I.spot("Events board","📅",-6.8,.4,events,1);
 b(.08,.7,1.3,0x111111,7.9,1.3,.2);b(.04,.62,1.2,M(0x1565c0,{emissive:0x0d47a1,emissiveIntensity:.7}),7.85,1.3,.2);b(1.6,.4,.7,0x5d4037,6.6,.2,.2,1);b(1.6,.45,.12,0x5d4037,6.6,.5,-.13);
 b(1.2,.06,.7,0x1565c0,5.6,.75,-1.15,1);b(.02,.12,.7,0xffffff,5.6,.84,-1.15);I.npc({fem:0,skin:1,hair:2,out:6,col:4},6.4,.9,Math.PI,"talk",0);
 I.spot("Game corner","🎮",6,1.3,games,1);
 /* generator outside the window when NEPA takes light */
 const gen=new THREE.Group();gen.position.set(7.4,0,4.7);sc.add(gen);const gb=new THREE.Mesh(new THREE.BoxGeometry(.9,.6,.5),M(0xd62828));gb.position.y=.3;gen.add(gb);
 plants(I,M);const t0=I.tick;I.tick=(t,dt)=>{t0&&t0(t,dt);gen.visible=!!G.blk;if(G.blk)gb.position.y=.3+Math.sin(t*40)*.01;ring.material.emissiveIntensity=.8+Math.sin(t*2)*.2;scr.emissiveIntensity=.8+Math.sin(t*.7)*.1};
 return I}
function plants(I,M){[[-7.4,-0.5],[7.4,1],[-1.2,4.6]].forEach(([x,z])=>{I.c(.25,.45,0xe0e0e0,x,.22,z,1);const p=new THREE.Mesh(new THREE.SphereGeometry(.42,10,8),M(0x2e7d32));p.position.set(x,.85,z);I.sc.add(p)})}
return{build,zone,front,cafe,events,games}})();

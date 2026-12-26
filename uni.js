/* Naija Hustle — visit the universities on the city map.
   Tap a university pin → Visit → Trek/Keke/Bus/Cab → you walk onto its campus (one scene, renamed for each school).
   Anyone can visit: sit in on a public lecture, read in the library, jog on the sports field, eat at the cafeteria,
   ask at admissions, and — when you have money — donate at the Alumni & Donations office. Donations are saved per
   school (G.don[name]); big donors appear on the donors' wall and a ₦50M gift names a lecture hall after you.
   Your own classes are still at the Campus on your street. */
const UNI=(function(){
const nm=n=>"₦"+Math.round(n).toLocaleString("en-NG");
let at={n:"",x:0,z:0};
function homeXY(){const P=MKTS.PLACES[G.rg],ra=(rg().a||"").toLowerCase(),ha=(P.areas||[]).find(x=>ra.includes(x[0].toLowerCase().split(" ")[0]))||(P.areas||[])[0]||["",0,0];return[ha[1]+2.5,ha[2]+2]}
function trip(n,x,z){if(typeof ACTV!=="undefined"&&ACTV){toast("Finish what you're doing first.");return}if(MODE==="univ"&&G.atUni===n){toast("📍 You're already here.");return}
 if(MODE==="island"&&typeof TRANS!=="undefined"){cur={fn:TRANS.stopView};G.pm="";draw();toast("🚌 Take the bus back from the market first.");return}
 const h=homeXY(),d=Math.max(1,Math.min(40,Math.round(Math.hypot(x-h[0],z-h[1])*.8*10)/10));
 cur={fn:()=>({t:"🎓 Visit "+n,d:"About <b>"+d+" km</b> away. Visitors are welcome on campus during the day.",o:(mine(n)?[shuttleRow(r=>go2(n,r))]:[]).concat(AIR.rides(d).map(r=>AIR.rideRow(r,rr=>go2(n,rr),1))).concat([["⬅ Not now","",()=>{cur=null;draw();return null}]])})};G.pm="";draw()}
function go2(n,r){const after=()=>{cur=null;draw();if(MODE!=="out")exitInt();G.cash-=r.p;use(Object.assign({t:r.m/60},r.o||{}));G.atUni=n;if(INT.univ&&INT.univ.uni!==n+"|"+((G.don||{})[n]||0))delete INT.univ;enterInt("univ");G.pm="";toast(r.i+" Welcome to "+n+"!");hud();save()};
 if(MODE==="home"&&typeof NEEDS!=="undefined"&&NEEDS.door(()=>after()))return null;after();return null}
function leave(){{cur={fn:leaveView};G.pm="";draw();return}const d=6;cur={fn:()=>({t:"🚪 Leave "+(G.atUni||"campus"),d:"Ride back to your street.",o:AIR.rides(d).map(r=>AIR.rideRow(r,rr=>{cur=null;draw();G.cash-=rr.p;use(Object.assign({t:rr.m/60},rr.o||{}));exitInt();toast(rr.i+" Back on your street.");hud();save();return null},1)).concat([["⬅ Stay","",()=>{cur=null;draw();return null}]])})};G.pm="";draw();return true}
const day9=()=>{const h=hr();return h>=8&&h<18};
const sname=()=>{const p=(G.nm||"").trim().split(" ");return p[p.length-1]||"Your"};
function don(){const n=G.atUni,g=(G.don||{})[n]||0,l=[];
 const give=(v,rep,msg)=>()=>{if(G.cash<v)return "You need "+nm(v)+" cash.";G.cash-=v;G.don=G.don||{};G.don[n]=(G.don[n]||0)+v;G.rep=cl(G.rep+rep);G.mo=cl(G.mo+8);G.fam=cl(G.fam+3);save();return msg};
 l.push(["🎓 Fund 5 scholarships · "+nm(500000),"Rep +4 · five poor students pay no fees this year",give(500000,4,"The Vice-Chancellor shook your hand. Five students wrote you thank-you letters. 🙏🏾"),G.cash<500000]);
 l.push(["💻 Equip a computer lab · "+nm(5000000),"Rep +10 · your name goes on the donors' wall",give(5000000,10,"Forty new computers, with your name on the door. The students cheered! 🎉"),G.cash<5000000]);
 l.push(["🏛️ Build a lecture hall · "+nm(50000000),"Rep +25 · it will carry your name",give(50000000,25,"Ground-breaking ceremony! The \""+sname()+" Lecture Hall\" is going up. Your next visit, you'll see it. 🏗️"),G.cash<50000000]);
 return{t:"🤝 Alumni & Donations office",d:"“Every gift changes lives.”"+(g?" You have given "+nm(g)+" to "+n+".":"")+" You have "+nm(G.cash)+" cash.",o:l}}
function lecture(){return{t:"🎤 Lecture theatre",d:day9()?"A public lecture is on. Visitors can sit at the back.":"No lectures now (8am–6pm).",o:[["Sit in on a lecture (2h)","Smarts +4, Stress −2",()=>go({t:2,sm:4,st:-2,e:-6},rnd(["The professor talked about the Nigerian economy. You took notes like a serious student.","A guest lecture on starting a business. You got ideas.","Today's topic: climate and farming in Nigeria. Very interesting."])),!day9()]]}}
function library(){return{t:"📚 Library",d:"Quiet, cool, and full of old books.",o:[["Read in the visitors' room (2h) · "+nm(500),"Smarts +3",()=>go({t:2,c:-500,sm:3,e:-5},"You read in silence. Even the fan was quiet."),!day9()||G.cash<500]]}}
function field(){return{t:"🏃🏾 Sports field",d:"Students are jogging and playing football.",o:[["Jog around the track (1h)","Fitness +3, Mood +2",()=>go({t:1,fit:3,mo:2,e:-10,f:-6},"Four laps! The students cheered you on. 🏃🏾")],["Join a football match (1h)","Mood +5, Fitness +2",()=>go({t:1,fit:2,mo:5,e:-12,f:-6},rnd(["You scored! ⚽","You missed an open goal. Everybody laughed, even you. 😂"]))]]}}
function caf(){return{t:"🍛 Cafeteria",d:"Student prices.",o:[["Rice and stew · "+nm(1200),"Energy +40",()=>go({c:-1200,f:40,t:.4},"Student rice, cheap and filling.")],["Pure water · "+nm(50),"Thirst +20",()=>go({c:-50,th:20},"Pure water, cold.")]]}}
function admit(){const mine=G.uni&&G.atUni&&G.atUni.toLowerCase().includes(String(G.uni).toLowerCase().split(" ")[0]);
 return{t:"📝 Admissions office",d:mine?"This is your school. Your lectures, exams and fees are at the Campus on your street.":G.crs&&!G.deg?"You're already a student elsewhere. Transfers come in a later update.":"Want to study here? Write JAMB at your Campus desk, then choose your university and course at Admissions.",o:[["Ask about courses","",()=>"“Medicine, Law, Engineering, Computer Science, Accounting… Check the cut-off marks at your Campus admissions desk.”"]]}}
function wall(){const l=Object.keys(G.don||{}).filter(k=>k===G.atUni).map(k=>"⭐ "+(G.nm||"You")+" · "+nm(G.don[k]));return{t:"🏅 Donors' wall",d:"Names of people who gave to "+G.atUni+":<br>"+["Chief Adebayo Foundation · ₦120,000,000","Mrs. Ngozi Eze · ₦15,000,000","Alhaji Musa Bello · ₦8,000,000"].concat((G.don||{})[G.atUni]>=5000000?l:[]).join("<br>")+((G.don||{})[G.atUni]&&(G.don||{})[G.atUni]<5000000?"<br><small>Give ₦5M or more to see your name here.</small>":""),raw:1,o:[]}}
function tex(txt,bg,fg,sz){const c=document.createElement("canvas");c.width=1024;c.height=128;const q=c.getContext("2d");q.fillStyle=bg;q.fillRect(0,0,1024,128);q.fillStyle=fg;q.font="bold "+(sz||56)+"px Georgia,serif";q.textAlign="center";q.textBaseline="middle";q.fillText(txt,512,66);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function buildRoom(){const n=G.atUni||"University",g=(G.don||{})[n]||0,I=room("univ",22,15,0x7cb342,0xe8e2d0),b=I.b,sc=I.sc;I.follow=1;I.tagR=3.4;I.uni=n+"|"+g;
 const M=c=>new THREE.MeshStandardMaterial({color:c});
 /* paths and the quad */
 b(2,.012,14.6,0xd7ccc8,0,.008,0);b(21.6,.012,1.8,0xd7ccc8,0,.008,-1);
 /* gate arch with the name */
 [-2.4,2.4].forEach(x=>b(.6,3.2,.6,0xbcaaa4,x,1.6,4.2,1));b(5.4,.7,.6,0x5d4037,0,3.3,4.2);const nmP=new THREE.Mesh(new THREE.PlaneGeometry(5.2,.6),new THREE.MeshBasicMaterial({map:tex(n.toUpperCase(),"#5d4037","#ffe082",n.length>26?40:52)}));nmP.position.set(0,3.3,4.52);nmP.rotation.y=Math.PI;sc.add(nmP);
 const nmP2=nmP.clone();nmP2.position.z=3.88;nmP2.rotation.y=0;sc.add(nmP2);
 /* faculty building at the back with columns */
 b(12,3,2,0xefebe9,0,1.5,-6.4,1);b(12.4,.4,2.4,0x8d6e63,0,3.2,-6.4);for(let i=0;i<7;i++)b(.3,3,.3,0xffffff,-4.5+i*1.5,1.5,-5.25);
 const fac=new THREE.Mesh(new THREE.PlaneGeometry(6,.5),new THREE.MeshBasicMaterial({map:tex("FACULTY OF ARTS & SCIENCES","#8d6e63","#fff",44)}));fac.position.set(0,3.2,-5.18);sc.add(fac);
 I.spot("Lecture theatre","🎤",-2.6,-4.4,lecture,1.3);I.spot("Library","📚",2.6,-4.4,library,1.3);
 /* donations office and donors' wall (left) */
 b(3.2,2.4,2.4,0xd7ccc8,-8.4,1.2,1.6,1);b(3.4,.3,2.6,0x1f6f5c,-8.4,2.4,1.6);const dP=new THREE.Mesh(new THREE.PlaneGeometry(3,.4),new THREE.MeshBasicMaterial({map:tex("ALUMNI & DONATIONS","#1f6f5c","#fff",50)}));dP.position.set(-8.4,2.1,2.82);sc.add(dP);
 I.npc({fem:1,skin:4,hair:3,out:4,col:6},-6.6,2.4,Math.PI/2,"idle",0);I.spot("Alumni & Donations","🤝",-6.3,3.3,don,1.3);
 b(.2,1.8,2.6,0x4e342e,-10.8,.9,-2.6);const wP=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.4),new THREE.MeshBasicMaterial({map:tex("DONORS' WALL","#4e342e","#ffd54f",60)}));wP.position.set(-10.68,1.2,-2.6);wP.rotation.y=Math.PI/2;sc.add(wP);I.spot("Donors' wall","🏅",-9.4,-2.6,wall,1.1);
 /* admissions (right front) and cafeteria (right) */
 b(2.6,2.2,2,0xd7ccc8,8.4,1.1,3.6,1);I.npc({fem:0,skin:1,hair:0,out:3,col:0},8.4,2.4,Math.PI,"idle",0);I.spot("Admissions office","📝",6.9,3.6,admit,1.2);
 b(3,2.2,2.4,0xffe0b2,8.4,1.1,-1.4,1);b(3.2,.3,2.6,0xe65100,8.4,2.2,-1.4);I.npc({fem:1,skin:2,hair:4,out:5,col:3},6.9,-.8,-Math.PI/2,"talk",0);I.spot("Cafeteria","🍛",6.6,-1.4,caf,1.2);
 /* sports field (left front) */
 const fld=new THREE.Mesh(new THREE.PlaneGeometry(6,3.4),M(0x558b2f));fld.rotation.x=-Math.PI/2;fld.position.set(-7.4,.015,-.2);sc.add(fld);[-10.2,-4.6].forEach(x=>{b(.08,1,.08,0xffffff,x,.5,-.9);b(.08,1,.08,0xffffff,x,.5,.5);b(.08,.08,1.4,0xffffff,x,1,-.2)});
 I.spot("Sports field","🏃🏾",-4.2,-1.8,field,1.2);
 /* a named hall if you gave ₦50M+ */
 if(g>=50000000){b(4,2.6,2.4,0xfff8e1,5.4,1.3,-3.6,1);const hP=new THREE.Mesh(new THREE.PlaneGeometry(3.8,.45),new THREE.MeshBasicMaterial({map:tex(sname().toUpperCase()+" LECTURE HALL","#6d4c41","#ffe082",48)}));hP.position.set(5.4,2.3,-2.38);sc.add(hP)}
 /* students */
 [[-1.6,1.6,{fem:1,skin:3,hair:4,out:1,col:2}],[1.8,2.4,{fem:0,skin:2,hair:2,out:0,col:5}],[-3.6,4.2,{fem:1,skin:5,hair:1,out:5,col:4}],[3.8,-2.4,{fem:0,skin:4,hair:0,out:6,col:1}]].forEach(([x,z,lk],i)=>I.npc(lk,x,z,i*1.3,i%2?"talk":"idle"));
 [[-10.4,6.4],[10.4,6.4],[-10.4,-6.6],[10.4,-6.6],[4.6,5.6],[-4.6,5.6]].forEach(([x,z])=>{I.c(.18,1.6,0x6d4c41,x,.8,z,1);const t=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),M(0x2e7d32));t.position.set(x,2.2,z);sc.add(t)});
 return I}

/* ===================== Campus grounds (Dec 23, Lagos first) =====================
   A walkable campus: main gate + shuttle stop, roads, the quad, eight faculty buildings (only your own opens: it takes
   you into your classroom, the street Campus room, and its door brings you back here), library, public lecture
   theatre, cafeteria, admissions, alumni & donations + donors' wall, sports field, and small-chops sellers by the gate.
   Students of this school ride the campus shuttle: ₦200 covers the whole day, both ways (G.shD = day paid). */
const FAC=[["sci","Faculty of Science",["cs"]],["eng","Faculty of Engineering",["eng","mech","cheme","ceng"]],["law","Faculty of Law",["law"]],
 ["med","College of Medicine",["med","nurs","pharm"]],["mgt","Faculty of Management Sciences",["acc","bf","poly"]],["soc","Faculty of Social Sciences",["mc","econ"]],
 ["edu","Faculty of Education",["edu"]],["arts","Faculty of Arts",[]]];
function myU(){try{return (CAREERS.UNIS[G.rg]||[]).find(u=>u.s===G.uni)}catch(e){return null}}
function mine(n){const u=myU();n=n||G.atUni||"";return !!(u&&G.crs&&!G.deg&&(n===u.n||u.n.startsWith(n)||n.includes(u.s)))}
function myFac(){const f=FAC.find(f=>f[2].includes(G.crs));return f?f[1]:""}
const SHUT=200;
function shuttleRow(go){const paid=G.shD===day();return["🚐 Campus shuttle · "+(paid?"paid today":nm(SHUT)+" for the day"),"Students only · about 45 min · "+nm(SHUT)+" covers every ride today, both ways",()=>{const p=paid?0:SHUT;if(G.cash<p)return "You need "+nm(p)+" for the shuttle.";G.shD=day();return go({i:"🚐",p,m:45})},!paid&&G.cash<SHUT]}
/* snacks by city: Lagos and Abuja get a mix (written from general knowledge — to be checked) */
/* names: optional seller labels per city. All lists written from general knowledge — to be checked locally. */
const SNACK={
 kano:{n:{chops:"Kosai & masa",grill:"Tsire & roast",drink:"Fura & drinks"},chops:[["Kosai (4)",300,14,0],["Masa (4)",400,18,0],["Dan wake",500,20,0],["Kuli-kuli",200,10,0],["Alkaki",300,10,0]],
  grill:[["Tsire (stick)",1200,25,0],["Balangu",2000,35,0],["Roasted groundnuts",200,8,0]],
  drink:[["Fura da nono",500,12,15],["Kunun aya",400,4,22],["Zobo",300,2,25],["Pure water",50,0,20]]},
 ibadan:{n:{chops:"Small chops",grill:"Suya & roast",drink:"Cold drinks"},chops:[["Dodo Ikire",400,15,0],["Ojojo (4)",300,14,0],["Akara & bread",600,24,0],["Puff-puff (5)",300,12,0],["Kokoro",200,8,0]],
  grill:[["Suya (stick)",1500,25,0],["Roasted corn & coconut",500,15,0],["Gurundi",300,8,0]],
  drink:[["Zobo",300,2,25],["Kunu",300,6,20],["Pure water",50,0,20],["Chapman",1000,4,22]]},
 enugu:{n:{chops:"Okpa & abacha",grill:"Corn & ube",drink:"Cold drinks"},chops:[["Okpa",700,28,0],["Abacha (plate)",1000,30,0],["Akara (4)",300,14,0],["Puff-puff (5)",300,12,0],["Chin chin (pack)",500,15,0]],
  grill:[["Roasted corn & ube",600,16,0],["Suya (stick)",1500,25,0],["Roasted groundnuts",200,8,0]],
  drink:[["Zobo",300,2,25],["Kunu",300,6,20],["Pure water",50,0,20],["Tiger nut drink",500,6,20]]},
 ph:{n:{chops:"Small chops",grill:"Boli & fish",drink:"Cold drinks"},chops:[["Puff-puff (5)",300,12,0],["Meat pie",800,22,0],["Chin chin (pack)",500,15,0],["Kpekere",400,10,0],["Akara (4)",300,14,0]],
  grill:[["Boli and fish",2500,35,0],["Boli (roasted plantain)",500,18,0],["Suya (stick)",1500,25,0]],
  drink:[["Coconut water",500,2,25],["Zobo",300,2,25],["Pure water",50,0,20],["Chapman",1000,4,22]]},
 mix:{chops:[["Puff-puff (5)",600,12,0],["Chin chin (pack)",500,15,0],["Meat pie",800,22,0],["Sausage roll",600,18,0],["Akara (4)",500,14,0]],
  grill:[["Suya (stick)",1500,25,0],["Shawarma",3000,35,0],["Plantain chips",400,10,0],["Roasted corn",500,14,0]],
  drink:[["Zobo",300,2,25],["Kunu",300,6,20],["Pure water",50,0,20],["Bottled water",300,0,22],["Chapman",1000,4,22]]}};
function snacks(kind){const S=SNACK[G.rg]||SNACK.mix,L=S[kind],T0={chops:"🍩 ",grill:"🍢 ",drink:"🥤 "}[kind]+((S.n||{})[kind]||{chops:"Small chops",grill:"Suya & roast",drink:"Cold drinks"}[kind]);
 return{t:T0,d:"Student prices. "+["Fresh and hot!","Buy one, your friends go beg you.","Oya, campus life!"][day()%3],o:L.map(([n0,p,f,th])=>[n0+" · "+nm(p),(f?"Energy +"+f:"")+(f&&th?", ":"")+(th?"Thirst +"+th:""),()=>{if(G.cash<p)return "You need "+nm(p)+".";return go(Object.assign({c:-p,t:.2},f?{f}:{},th?{th}:{}),"You enjoyed your "+n0.toLowerCase()+". 😋")},G.cash<p])}}
let GR=null,fromGr=0; /* where to put you back after class; fromGr = you came into the classroom from the grounds */
setInterval(()=>{try{if(typeof MODE!=='undefined'&&MODE!=='campus'&&MODE!=='univ')fromGr=0}catch(e){}},1000);
function facView(name){const me=myFac()===name&&mine();
 if(!me)return{t:"🔒 "+name,d:"“Students of this faculty only.” The porter checks ID cards at the door."+(G.crs&&!G.deg&&mine()?" Your classes are at the "+myFac()+".":""),o:[]};
 return{t:"🎓 "+name,d:"Your faculty. Your classroom, lecturer and exams are inside.",o:[["🚪 Go to your classroom","Classes, study, exams",()=>{const at={x:PI.x,z:PI.z};cur=null;draw();fromGr=1;GR=at;exitInt();enterInt("campus");toast("🎓 "+name);return null}]]}}
function backToGrounds(){fromGr=0;exitInt();enterInt("univ");if(GR){PI.x=GR.x;PI.z=GR.z+.6}toast("🌳 Back on the campus grounds.")}
function grounds(){const n=G.atUni||"University",g=(G.don||{})[n]||0,W=44,D=34,I=room("univ",W,D,0x7cb342,0xbcaaa4),b=I.b,sc=I.sc;I.follow=1;I.tagR=4;I.uni=n+"|"+g;
 I.spawn={x:0,z:D/2-2.2};
 const M=c=>new THREE.MeshStandardMaterial({color:c}),sign=(txt,x,y,z,ry,w,bg,fg)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.13),new THREE.MeshBasicMaterial({map:tex(txt,bg||"#5d4037",fg||"#ffe082",txt.length>28?38:48)}));p.position.set(x,y,z);p.rotation.y=ry||0;sc.add(p);return p};
 /* roads */
 b(3.2,.02,D-1,0x6d6d6d,0,.01,0);b(W-6,.02,2.6,0x6d6d6d,0,.012,0);b(W-6,.02,2.2,0x6d6d6d,0,.012,-11);
 /* main gate */
 [-2.6,2.6].forEach(x=>b(.7,3.4,.7,0xbcaaa4,x,1.7,D/2-.6,1));b(6,.8,.7,0x5d4037,0,3.6,D/2-.6);sign(n.toUpperCase(),0,3.6,D/2-.98,Math.PI,5.8);sign(n.toUpperCase(),0,3.6,D/2-.22,0,5.8);
 /* shuttle stop (left of the gate) */
 b(3.4,.1,1.4,0x1565c0,-6,2.4,D/2-2.2);[-7.5,-4.5].forEach(x=>b(.1,2.4,.1,0x90a4ae,x,1.2,D/2-2.2));b(3,.4,.5,0x8d6e63,-6,.45,D/2-1.8,1);sign("CAMPUS SHUTTLE",-6,2.75,D/2-2.9,Math.PI,3.2,"#1565c0","#fff");
 b(4.2,1.7,2.1,0xffffff,-11,.95,D/2-2.4,1);b(4.2,.5,2.1,0x1565c0,-11,.6,D/2-2.4);[[-12.4,-3.4],[-9.6,-3.4]].forEach(([x])=>{});
 I.spot("Campus shuttle","🚐",-6,D/2-3.4,()=>leaveView(),1.3);
 /* small-chops sellers (right of the gate) */
 [[6.5,"chops",0xe53935,{fem:1,skin:3,hair:4,out:5,col:2}],[10,"grill",0xfb8c00,{fem:0,skin:1,hair:0,out:3,col:0}],[13.5,"drink",0x43a047,{fem:1,skin:5,hair:1,out:4,col:6}]].forEach(([x,k,col,lk])=>{
  b(1.8,.9,1,0x8d6e63,x,.45,D/2-3,1);I.c(.04,2.4,0x9e9e9e,x,1.2,D/2-2.7);const u=new THREE.Mesh(new THREE.ConeGeometry(1.05,.5,10),M(col));u.position.set(x,2.5,D/2-2.7);sc.add(u);
  I.npc(lk,x,D/2-2.2,Math.PI,"talk",0);I.spot(((SNACK[G.rg]||{}).n||{})[k]||{chops:"Small chops",grill:"Suya & roast",drink:"Cold drinks"}[k],{chops:"🍩",grill:"🍢",drink:"🥤"}[k],x,D/2-4.6,()=>snacks(k),1.2)});
 /* faculties along both sides */
 const slots=[[-15,8,1],[-15,1,1],[-15,-6,1],[15,8,-1],[15,1,-1],[15,-6,-1],[-13,-14.2,0],[13,-14.2,0]],cols=[0xefebe9,0xfff3e0,0xe8f5e9,0xe3f2fd,0xfce4ec,0xf3e5f5,0xfffde7,0xede7f6];
 FAC.forEach((f,i)=>{const [x,z,s]=slots[i],me=myFac()===f[1]&&mine();
  if(s){b(7,3.4,5,cols[i],x,1.7,z,1);b(7.4,.4,5.4,0x8d6e63,x,3.6,z);for(let k=0;k<4;k++)b(.25,3.2,.25,0xffffff,x+s*3.65,1.6,z-1.8+k*1.2);
   b(.1,2,1.3,me?0x2e7d32:0x5d4037,x+s*3.52,1,z);sign(f[1].toUpperCase(),x+s*3.56,3.0,z,s>0?Math.PI/2:-Math.PI/2,5);I.spot(f[1].replace("Faculty of ","")+(me?" · yours":" 🔒"),me?"🎓":"🏫",x+s*4.6,z,()=>facView(f[1]),1.3)}
  else{b(8,3.4,3.6,cols[i],x,1.7,z,1);b(8.4,.4,4,0x8d6e63,x,3.6,z);b(1.3,2,.1,me?0x2e7d32:0x5d4037,x,1,z+1.82);sign(f[1].toUpperCase(),x,3.0,z+1.86,0,5.4);I.spot(f[1].replace("Faculty of ","")+(me?" · yours":" 🔒"),me?"🎓":"🏫",x,z+3,()=>facView(f[1]),1.3)}});
 /* library (back, centre) */
 b(9,4,4,0xd7ccc8,0,2,-14.6,1);b(9.4,.4,4.4,0x4e342e,0,4.2,-14.6);for(let k=0;k<6;k++)b(.3,3.8,.3,0xffffff,-3.75+k*1.5,1.9,-12.45);sign("UNIVERSITY LIBRARY",0,3.6,-12.38,0,5.6);I.spot("Library","📚",0,-11.4,library,1.3);
 /* west middle: admissions, cafeteria, alumni office + donors' wall */
 b(3.4,2.6,2.6,0xd7ccc8,-7,1.3,7.5,1);sign("ADMISSIONS",-7,2.3,8.82,0,3);I.npc({fem:0,skin:1,hair:0,out:3,col:0},-7,8.9,Math.PI,"idle",0);I.spot("Admissions office","📝",-7,10,admit,1.2);
 b(4,2.6,3,0xffe0b2,-7,1.3,-3.4,1);b(4.2,.3,3.2,0xe65100,-7,2.6,-3.4);sign("CAFETERIA",-7,2.3,-1.88,0,3);I.npc({fem:1,skin:2,hair:4,out:5,col:3},-7,-1.4,Math.PI,"talk",0);I.spot("Cafeteria","🍛",-7,-.9+1.9,caf,1.2);
 b(3.4,2.6,2.6,0xd7ccc8,-7,1.3,-7.8,1);b(3.6,.3,2.8,0x1f6f5c,-7,2.6,-7.8);sign("ALUMNI & DONATIONS",-7,2.3,-6.48,0,3.2,"#1f6f5c","#fff");I.spot("Alumni & Donations","🤝",-4.6,-7.8,don,1.2);
 b(2.6,1.8,.2,0x4e342e,-3.2,.9,4.4);sign("DONORS' WALL",-3.2,1.3,4.52,0,2.4,"#4e342e","#ffd54f");I.spot("Donors' wall","🏅",-3.2,5.6,wall,1.1);
 /* east middle: public lecture theatre and sports field */
 b(5,3,3.2,0xfff8e1,7,1.5,7.5,1);b(5.2,.3,3.4,0x6d4c41,7,3,7.5);sign("LECTURE THEATRE",7,2.6,9.12,0,3.6);I.spot("Lecture theatre","🎤",7,10.1,lecture,1.2);
 const fld=new THREE.Mesh(new THREE.PlaneGeometry(8,5.4),M(0x558b2f));fld.rotation.x=-Math.PI/2;fld.position.set(7,.02,-5.2);sc.add(fld);
 [3.2,10.8].forEach(x=>{b(.08,1,.08,0xffffff,x,.5,-5.9);b(.08,1,.08,0xffffff,x,.5,-4.5);b(.08,.08,1.4,0xffffff,x,1,-5.2)});I.spot("Sports field","🏃🏾",7,-1.9,field,1.3);
 if(g>=50000000){b(4,2.6,2.4,0xfff8e1,16.5,1.3,13.4,1);sign(sname().toUpperCase()+" LECTURE HALL",16.5,2.3,14.62,0,3.8,"#6d4c41","#ffe082")}
 /* students around the quad */
 [[-1.8,4,{fem:1,skin:3,hair:4,out:1,col:2}],[-1.2,4.6,{fem:0,skin:2,hair:2,out:0,col:5}],[2.4,-2.4,{fem:1,skin:5,hair:1,out:5,col:4}],[3,-2,{fem:0,skin:4,hair:0,out:6,col:1}],
  [-10,3,{fem:1,skin:2,hair:3,out:1,col:3}],[10.4,-9.5,{fem:0,skin:0,hair:1,out:0,col:6}],[-2,-9,{fem:1,skin:4,hair:4,out:5,col:0}],[1.8,12,{fem:0,skin:3,hair:2,out:3,col:2}]].forEach(([x,z,lk],i)=>I.npc(lk,x,z,i*1.7,i%2?"talk":"idle"));
 /* trees along the roads */
 [[-3,14],[3,14.4],[-3,6],[3,5],[-3,-6],[3,-8],[-19,14],[19,14],[-19,-4],[19,-10],[-10,12],[10.5,12.5],[-11,-10],[19.5,4.5]].forEach(([x,z])=>{I.c(.18,1.6,0x6d4c41,x,.8,z,1);const t=new THREE.Mesh(new THREE.SphereGeometry(1.1,10,8),M(0x2e7d32));t.position.set(x,2.3,z);sc.add(t)});
 return I}
function leaveView(){return{t:"🚌 Leave "+(G.atUni||"campus"),d:"Ride back to your street."+(mine()?" Students ride the campus shuttle: "+nm(SHUT)+" for the whole day.":""),o:(mine()?[shuttleRow(r=>{cur=null;draw();G.cash-=r.p;use({t:r.m/60});exitInt();toast("🚐 Back on your street.");hud();save();return null})]:[]).concat(AIR.rides(6).map(r=>AIR.rideRow(r,rr=>{cur=null;draw();G.cash-=rr.p;use(Object.assign({t:rr.m/60},rr.o||{}));exitInt();toast(rr.i+" Back on your street.");hud();save();return null},1))).concat([["⬅ Stay","",()=>{cur=null;draw();return null}]])}}
function build(){return grounds()} /* every city since Dec 25; buildRoom() kept as a fallback */
return{trip,leave,build,backToGrounds,fromGr:()=>fromGr,mine,FAC,shuttleRow}})();

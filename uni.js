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
 cur={fn:()=>({t:"🎓 Visit "+n,d:"About <b>"+d+" km</b> away. Visitors are welcome on campus during the day.",o:AIR.rides(d).map(r=>AIR.rideRow(r,rr=>go2(n,rr),1)).concat([["⬅ Not now","",()=>{cur=null;draw();return null}]])})};G.pm="";draw()}
function go2(n,r){const after=()=>{cur=null;draw();if(MODE!=="out")exitInt();G.cash-=r.p;use(Object.assign({t:r.m/60},r.o||{}));G.atUni=n;if(INT.univ&&INT.univ.uni!==n+"|"+((G.don||{})[n]||0))delete INT.univ;enterInt("univ");G.pm="";toast(r.i+" Welcome to "+n+"!");hud();save()};
 if(MODE==="home"&&typeof NEEDS!=="undefined"&&NEEDS.door(()=>after()))return null;after();return null}
function leave(){const d=6;cur={fn:()=>({t:"🚪 Leave "+(G.atUni||"campus"),d:"Ride back to your street.",o:AIR.rides(d).map(r=>AIR.rideRow(r,rr=>{cur=null;draw();G.cash-=rr.p;use(Object.assign({t:rr.m/60},rr.o||{}));exitInt();toast(rr.i+" Back on your street.");hud();save();return null},1)).concat([["⬅ Stay","",()=>{cur=null;draw();return null}]])})};G.pm="";draw();return true}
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
function build(){const n=G.atUni||"University",g=(G.don||{})[n]||0,I=room("univ",22,15,0x7cb342,0xe8e2d0),b=I.b,sc=I.sc;I.follow=1;I.tagR=3.4;I.uni=n+"|"+g;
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
return{trip,leave,build}})();

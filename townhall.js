/* Naija Hustle — the walk-in Town Hall (Local Government Secretariat).
   Every old Town Hall choice still comes from ACT.hall() in the main script — the speech, the community clean-up,
   the protests (light, road, borehole) and contesting the election (Councillor → LG Chairman → Governor, every
   8 days, chance from Rep) — so the politics rules are unchanged. This file builds the hall and sends each choice
   to its corner: the speaker's podium, the community notice desk, the protest corner and the electoral desk
   (election results now show a vote count). New, all using real game numbers:
   - Campaign office: rallies and posters (Rep for money and time), visiting the market women.
   - Council chamber (once elected): a council sitting each day (Rep +2) and motions.
   - Your office (once elected): fund community projects with your own money — a borehole, road repairs or
     street lights. These switch on the same town upgrades as a successful protest (G.A).
   - Notice board: next election, what you need for the next seat.
   Party and opponent names are made up. */
const HALL=(function(){
const nm=n=>"₦"+Math.round(n).toLocaleString("en-NG");
const OPP=["Chief Bisi Adeyemi","Hon. Emeka Obi","Alhaji Sani Musa","Barr. Ngozi Okeke","Dr. Tunde Bello","Mrs. Halima Yusuf"];
function opts(){try{return ACT.hall()}catch(e){console.warn("hall",e);return{t:"",d:"",o:[]}}}
const by=re=>opts().o.filter(b=>re.test(b[0]));
/* contesting: same choice, plus a vote count on the results */
function withResults(b){if(!b[2])return b;const f=b[2];return[b[0],b[1],()=>{const before=G.pol||0,r=f();if(typeof r!=="string")return r;
 if((G.pol||0)>before||/declared you winner/.test(r)){const you=8000+Math.round(Math.random()*9000),op=Math.round(you*(.55+Math.random()*.35));return r+" 🗳️ Results: You "+you.toLocaleString("en-NG")+" · "+OPP[day()%OPP.length]+" "+op.toLocaleString("en-NG")+"."}
 if(/You lost/.test(r)){const op=9000+Math.round(Math.random()*9000),you=Math.round(op*(.5+Math.random()*.4));return r+" 🗳️ Results: "+OPP[day()%OPP.length]+" "+op.toLocaleString("en-NG")+" · You "+you.toLocaleString("en-NG")+"."}return r},b[3]]}
function podium(){const o=by(/speech/i);return{t:"🎤 Speaker's podium",d:"A small crowd is waiting under the canopy. Somebody has a megaphone.",o}}
function desk(){const o=by(/gutter|clean/i);return{t:"🧹 Community desk",d:"Sanitation sign-up sheet, a broom and a wheelbarrow.",o}}
function protest(){const o=by(/protest/i);return{t:"✊ Protest corner",d:o.length?"Placards, whistles and a lot of energy. The more Rep you have, the more people follow you.":"Light, roads and the borehole are already fixed. Nothing to protest here today. 🎉",o:o.length?o:[["Everything is fixed","",null,true]]}}
function inec(){const o=by(/contest|election|governor/i).map(withResults);const R=G.pol<3&&typeof TIERS!=="undefined"?TIERS[G.pol]:null;
 return{t:"🗳️ Electoral desk",d:R?"Next seat: <b>"+R.n+"</b> · needs Rep "+R.r+" and age "+R.a+" · form "+nm(R.c)+". You have Rep "+Math.round(G.rep)+".":"Your Excellency, there's no higher seat to contest. 🫡",raw:1,o}}
function campaign(){const l=[];
 l.push(["📣 Hold a campaign rally (3h) · "+nm(50000),"Rep +10 · canopies, jingles and a hype man",()=>{if(G.cash<50000)return "You need "+nm(50000)+" for the rally.";return go({t:3,c:-50000,rep:10,e:-20,me:20},rnd(["The crowd sang your jingle all the way home.","Okada riders followed your convoy, horning. Big energy!","A woman stood up and said, “This one get sense!” Everybody clapped."]))},G.cash<50000]);
 l.push(["🖨️ Print posters and banners · "+nm(100000),"Rep +6 · your face on every wall",()=>{if(G.cash<100000)return "You need "+nm(100000)+".";return go({t:.5,c:-100000,rep:6},"Your posters are everywhere. Somebody drew a moustache on one. 😂")},G.cash<100000]);
 const v=G.mkw===day();l.push(["🧺 Visit the market women (2h)",v?"You visited them today":"Rep +4 · listen to their wahala",()=>{G.mkw=day();return go({t:2,rep:4,e:-10,me:10},"They told you about levies, light and roads. You listened and promised to help.")},v]);
 return{t:"📢 Campaign office",d:G.pol>=3?"You're the Governor. Keep the people happy.":"Volunteers folding flyers. Rep wins elections.",o:l}}
function chamber(){sign();if(!G.pol)return{t:"🪑 Council chamber",d:"Only elected members sit here. Win the Councillor seat first.",o:[["Watch from the gallery (1h)","Smarts +2",()=>go({t:1,sm:2},"They argued about market levies for one whole hour.")]]};
 const s=G.sit===day();return{t:"🪑 Council chamber",d:"Honourable "+TIERS[G.pol-1].n+", your seat is ready.",o:[
 ["🏛️ Attend today's sitting (2h)",s?"You sat today already":"Rep +2",()=>{G.sit=day();return go({t:2,rep:2,e:-8,me:8},rnd(["You raised a point of order. The Speaker agreed.","The sitting was rowdy, but your motion passed.","Long session about the budget. You stayed awake."]))},s],
 ["📜 Move a motion for free health checks","Rep +3 · once a day with the sitting",()=>{if(G.sit!==day())return "Attend today's sitting first.";if(G.mot===day())return "One motion a day.";G.mot=day();G.rep=cl(G.rep+3);return "Motion carried! Free health checks at the hospital this month. People are happy."},G.sit!==day()||G.mot===day()]]}}
function sign(){const I=typeof INT!=="undefined"&&INT.hall;if(I&&I.opSign&&I.pol!==(G.pol||0)){I.pol=G.pol||0;I.opSign.material.map=tex(G.pol?"HON. "+(G.nm||"").split(" ").slice(-1)[0].toUpperCase():"VACANT","#3e2723","#fff",44)}}
function office(){sign();if(!G.pol)return{t:"🚪 Honourable's office",d:"This office belongs to whoever wins the election.",o:[]};
 const P=[["water","🚰 Sink a community borehole",2000000,"Clean water is flowing from the new borehole."],["road","🛣️ Repair the roads",5000000,"The potholes are gone and the roads are smooth."],["light","💡 Install solar street lights",3000000,"The street lights are shining at night."]],l=[];
 P.forEach(([k,n,c,done])=>{if(G.A&&G.A[k])l.push([n,"Done ✅ · the people remember",null,true]);else l.push([n+" · "+nm(c),"From your own pocket · Rep +12 · fixes it for the whole town",()=>{if(G.cash<c)return "You need "+nm(c)+" cash.";G.cash-=c;G.A=G.A||{};G.A[k]=1;G.rep=cl(G.rep+12);if(typeof save==="function")save();return "Commissioned! Ribbon cutting, photos, a big crowd. "+done},G.cash<c])});
 return{t:"🚪 Your office",d:"Honourable "+TIERS[G.pol-1].n+". Your allowance comes every morning. Use it well.",o:l}}
function notice(){const left=8-(day()%8),R=G.pol<3&&typeof TIERS!=="undefined"?TIERS[G.pol]:null;
 return{t:"📌 Notice board",raw:1,d:"🗳️ <b>Next election:</b> "+(left===8?"TODAY":"in "+left+" day"+(left>1?"s":""))+"<br>"+(R?"<b>Seat:</b> "+R.n+" · Rep "+R.r+" · age "+R.a+" · form "+nm(R.c)+"<br>":"")+"🧹 Monthly sanitation: every Saturday morning<br>📢 Town hall meeting: Thursdays 4pm",o:[]}}
function tex(txt,bg,fg,sz,w,h){const c=document.createElement("canvas");c.width=w||512;c.height=h||96;const q=c.getContext("2d");q.fillStyle=bg;q.fillRect(0,0,c.width,c.height);q.fillStyle=fg;q.font="bold "+(sz||42)+"px system-ui,sans-serif";q.textAlign="center";q.textBaseline="middle";q.fillText(txt,c.width/2,c.height/2+2);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function flagTex(){const c=document.createElement("canvas");c.width=96;c.height=64;const q=c.getContext("2d");q.fillStyle="#008751";q.fillRect(0,0,32,64);q.fillRect(64,0,32,64);q.fillStyle="#fff";q.fillRect(32,0,32,64);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function build(){const W=20,D=13,I=room("hall",W,D,0xd7ccc8,0xf1ede4),b=I.b,sc=I.sc;I.follow=1;I.tagR=3.2;
 const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c},o||{}));
 b(W,2.6,.1,0x1b5e20,0,1.3,-D/2+.05);const nmP=new THREE.Mesh(new THREE.PlaneGeometry(6.4,.6),new THREE.MeshBasicMaterial({map:tex("LOCAL GOVERNMENT SECRETARIAT","#1b5e20","#fff",40)}));nmP.position.set(0,2.2,-D/2+.12);sc.add(nmP);
 /* flag pole */
 I.c(.05,3.2,0xbdbdbd,-1.8,1.6,-D/2+.8,1);const fl=new THREE.Mesh(new THREE.PlaneGeometry(1,.66),new THREE.MeshBasicMaterial({map:flagTex(),side:THREE.DoubleSide}));fl.position.set(-1.3,2.8,-D/2+.8);sc.add(fl);
 /* council chamber: horseshoe of seats facing the Speaker */
 b(2.2,1,.8,0x4e342e,2.4,.5,-D/2+1.2,1);b(.7,1.4,.6,0x6d4c41,2.4,.7,-D/2+.6);
 for(let i=0;i<9;i++){const a=Math.PI*(.15+.7*i/8),x=2.4+Math.cos(a)*3,z=-D/2+1.4+Math.sin(a)*2.6;b(.6,.5,.5,0x8d1c1c,x,.25,z);b(.6,.6,.1,0x8d1c1c,x,.6,z+.25)}
 if(G.pol)I.npc({fem:0,skin:2,hair:0,out:3,col:0},2.4,-D/2+.4,0,"talk",0);I.npc({fem:1,skin:4,hair:3,out:4,col:5},4.6,-D/2+3.2,Math.PI,"idle",0);
 I.spot("Council chamber","🪑",2.4,-D/2+4.2,chamber,1.2);
 /* speaker's podium with a canopy (front left) */
 b(2.4,.3,1.6,0x795548,-6.4,.15,1.4,1);b(.6,1.1,.5,0x4e342e,-6.4,.85,1.1);const can=new THREE.Mesh(new THREE.ConeGeometry(1.8,.6,4),M(0x2e7d32));can.position.set(-6.4,2.6,1.4);can.rotation.y=Math.PI/4;sc.add(can);
 [[-7.8,.2],[-5,.2],[-7.8,2.6],[-5,2.6]].forEach(([x,z])=>I.c(.04,2.4,0x757575,x,1.2,z));
 [[-5,3.6,Math.PI],[-6,3.8,Math.PI],[-7.2,3.7,Math.PI]].forEach(([x,z,r],i)=>I.npc({fem:i%2,skin:i+1,hair:i,out:i+2,col:i},x,z,r,"talk"));
 I.spot("Speaker's podium","🎤",-6.4,3,podium,1.2);
 /* protest corner (left back) with placards */
 [["NEPA, BRING LIGHT!","#c62828"],["FIX OUR ROADS","#1565c0"],["WE WANT WATER","#2e7d32"]].forEach(([t,c],i)=>{const x=-8.4+i*1.1,z=-3.2;I.c(.03,1.6,0x8d6e63,x,.8,z);const pl=new THREE.Mesh(new THREE.PlaneGeometry(1,.5),new THREE.MeshBasicMaterial({map:tex(t,c,"#fff",30,384,192)}));pl.position.set(x,1.7,z+.02);sc.add(pl)});
 I.spot("Protest corner","✊",-7.3,-2,protest,1.2);
 /* community desk (left middle) */
 b(2,.9,.6,0x6d4c41,-3.2,.45,-3.6,1);I.c(.03,1.2,0xc8a165,-2.2,.6,-3.2);b(.6,.35,.9,0x455a64,-4.6,.25,-3.2);I.npc({fem:1,skin:3,hair:4,out:5,col:2},-3.2,-4.2,0,"idle",0);
 I.spot("Community desk","🧹",-3.2,-2.5,desk,1.1);
 /* electoral desk (right) */
 b(3,1,.7,0x37474f,7.2,.5,-1.6,1);const ib=new THREE.Mesh(new THREE.PlaneGeometry(2.8,.4),new THREE.MeshBasicMaterial({map:tex("ELECTORAL OFFICE","#37474f","#ffeb3b",44)}));ib.position.set(7.2,1.75,-2.05);sc.add(ib);
 b(.5,.6,.5,M(0xe3f2fd,{transparent:true,opacity:.7}),6.4,1.3,-1.6);I.npc({fem:0,skin:1,hair:2,out:4,col:6},7.6,-2.3,0,"idle",0);
 I.spot("Electoral desk","🗳️",7.2,-.4,inec,1.2);
 /* campaign office (right front) with posters */
 b(2.4,.9,.8,0xf9a825,7,.45,3.2,1);for(let k=0;k<3;k++)b(.5,.7,.02,[0xffffff,0xe8f5e9,0xfff9c4][k],8.9,1.4,1.8+k*.7);
 I.npc({fem:1,skin:5,hair:1,out:1,col:4},7,3.9,Math.PI,"talk",0);I.spot("Campaign office","📢",7,2.1,campaign,1.1);
 /* your office (back right) — glass, opens once elected */
 const gl=M(0x9fd6ee,{transparent:true,opacity:.25});b(3.4,2,.06,gl,W/2-1.7,1,-3);b(.06,2,3,gl,W/2-3.4,1,-4.5);I.sol.push([W/2-3.45,W/2,-3.05,-2.95],[W/2-3.45,W/2-3.35,-D/2,-3.4]);
 b(1.6,.08,.8,0x3e2723,W/2-1.7,.78,-5,1);const op=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.3),new THREE.MeshBasicMaterial({map:tex(G.pol?"HON. "+(G.nm||"").split(" ").slice(-1)[0].toUpperCase():"VACANT","#3e2723","#fff",44)}));op.position.set(W/2-1.7,1.8,-2.96);sc.add(op);I.opSign=op;I.pol=G.pol||0;
 I.spot("Your office","🚪",W/2-4.2,-3.8,office,1.1);
 /* notice board by the door */
 b(1.8,1.1,.05,0x8d6e63,-3,1.4,D/2-.2);I.spot("Notice board","📌",-3,D/2-1.4,notice,1);
 [[-9.3,5.8],[9.3,5.8]].forEach(([x,z])=>{I.c(.25,.45,0xe0e0e0,x,.22,z,1);const p=new THREE.Mesh(new THREE.SphereGeometry(.42,10,8),M(0x2e7d32));p.position.set(x,.85,z);sc.add(p)});
 return I}
return{build,podium,desk,protest,inec,campaign,chamber,office,notice}})();

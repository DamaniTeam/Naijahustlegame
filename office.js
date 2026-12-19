/* Naija Hustle — the walk-in Office (step 1 of the owner's list, Dec 16).
   The street's Office is now a building you walk into. Every job choice still comes from the same code
   (ACT.office in the main script) — applying, shifts, the promotion exam, resigning, the connection — so pay,
   hours, performance and promotions are unchanged. This file only builds the floor and sends each choice to
   where it happens: the HR desk (applications, connection, resigning), your desk (work a shift), Oga's office
   (promotion exam, how you're doing), plus new places to pass time at work: the staff canteen, the tea point,
   the notice board and colleagues to gist with. Company name is made up. */
const OFFICE=(function(){
const NAME="Damani Towers";
const nm=n=>"₦"+Math.round(n).toLocaleString("en-NG");
function opts(){try{return ACT.office()}catch(e){console.warn("office",e);return{t:"",d:"",o:[]}}}
const isShift=b=>/work a shift/i.test(b[0]),isPromo=b=>/promotion/i.test(b[0]);
function hr_(){const a=opts(),o=a.o.filter(b=>!isShift(b)&&!isPromo(b));
 return{t:"🧑🏾‍💼 HR desk",d:G.job?"“Good morning. How can HR help you today?”":"“Are you here for a job? Pick one and we'll look at your CV.”",o:o.length?o:[["Nothing for you here today","",null,true]]}}
function desk(){const a=opts(),o=a.o.filter(isShift),J=G.job&&JOBS[G.job];
 if(!o.length)return{t:"🖥️ Your desk",d:J&&J.at?"Your job is at the "+CAREERS.where(G.job)+", not here.":G.job==="remote"?"You work remotely from the Tech Hub.":"No desk for you yet. Apply at the HR desk first.",o:[["Where is HR?","By the lifts",()=>"HR is by the lifts, on your right as you come in."]]};
 return{t:"🖥️ Your desk",d:(J?J.n+" · "+(RANKS[G.rank]||"")+" · ":"")+"Shifts start between 8am and 12 noon. Performance "+G.perf+"/5.",o:o}}
function oga(){const a=opts(),o=a.o.filter(isPromo),J=G.job&&JOBS[G.job]&&!JOBS[G.job].at&&G.job!=="remote"?JOBS[G.job]:null;
 const fb=["🗣️ Ask Oga how you're doing","Feedback on your work",()=>!J?"Oga looks at you: “Who are you? Go to HR.”":G.perf>=5?"“You've been excellent. Take the promotion exam.”":G.perf>=3?"“Good work. Keep coming every day.”":"“I need to see you at your desk more. Shifts, shifts, shifts.”"];
 return{t:"👔 Oga's office",d:J?"Your manager is on the phone, but she waves you in.":"The manager's office. You don't work here yet.",o:[fb].concat(o)}}
function canteen(){return{t:"🍛 Staff canteen",d:"Lunch time is busy. Everybody is talking about the weekend.",o:[
 ["Rice, beans and plantain · "+nm(2500),"Energy +45",()=>go({c:-2500,f:45,t:.5},"The canteen woman gave you extra plantain. You smiled.")],
 ["Moi moi and pap · "+nm(1500),"Energy +30",()=>go({c:-1500,f:30,t:.4},"Hot moi moi with egg. Correct.")],
 ["Bottle of water · "+nm(300),"Thirst +30",()=>go({c:-300,th:30},"Cold water.")]]}}
function tea(){const c=(G.ofT||0)>G.t;return{t:"☕ Tea point",d:"Free tea, coffee and sugar for staff.",o:[
 ["Make tea or coffee",c?"You just had one":"Free · Sleep +5, Thirst +4",()=>{G.ofT=G.t+120;return go({e:5,th:4,t:.1},rnd(["Damani tea with plenty sugar.","Damani coffee, strong.","Somebody finished the milk again."]))},c||!G.job]]}}
function board(){const J=G.job&&JOBS[G.job];const v=Object.keys(JOBS).filter(k=>k!=="remote"&&!JOBS[k].at&&(!JOBS[k].rg||JOBS[k].rg===G.rg)).map(k=>"• "+JOBS[k].n+" · "+money(JOBS[k].p)+" a shift");
 return{t:"📌 Notice board",raw:1,d:(J&&!J.at&&G.job!=="remote"?"<b>Your pay:</b> about "+money(Math.round(J.p*(1+.3*G.rank)*wm()))+" a shift · rank "+(RANKS[G.rank]||"")+"<br><br>":"")+"<b>Vacancies:</b><br>"+v.join("<br>")+"<br><br>📢 Staff party Friday 6pm · 🔌 Gen goes off at 7pm",o:[]}}
function gist(){const c=(G.ofG||0)>G.t;return{t:"🗣️ Colleagues",d:"Two colleagues are gisting by the window.",o:[
 ["Gist with them (30 min)",c?"You just did. Go and work!":"Mood +5, Stress −3",()=>{G.ofG=G.t+180;return go({t:.5,mo:5,st:-3},"",()=>rnd(["They gisted about the MD's new car.","Somebody's wedding is next month and the aso-ebi is ₦45,000.","You laughed about the generator going off in the middle of the meeting.","They told you who will be promoted next. Gossip!"])+(typeof meet==="function"?meet():""))},c]]}}
function tex(txt,bg,fg,sz){const c=document.createElement("canvas");c.width=512;c.height=96;const q=c.getContext("2d");q.fillStyle=bg;q.fillRect(0,0,512,96);q.fillStyle=fg;q.font="bold "+(sz||44)+"px system-ui,sans-serif";q.textAlign="center";q.textBaseline="middle";q.fillText(txt,256,50);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function build(){const W=18,D=12,I=room("office",W,D,0xb0bec5,0xf2f4f5),b=I.b,sc=I.sc;I.follow=1;I.tagR=3;
 const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c},o||{}));
 b(W,.012,1.6,0x37474f,0,.007,D/2-1.2);b(W,2.6,.1,0x37474f,0,1.3,-D/2+.05);
 const lg=new THREE.Mesh(new THREE.PlaneGeometry(4.6,.6),new THREE.MeshBasicMaterial({map:tex(NAME.toUpperCase(),"#37474f","#e0f2f1",48)}));lg.position.set(0,2.1,-D/2+.12);sc.add(lg);
 /* lifts and HR desk by the door */
 [-1.4,0].forEach(x=>{b(1.1,2.2,.12,0x9e9e9e,W/2-2.6+x,1.1,D/2-.4);b(.04,2,.13,0x616161,W/2-2.6+x,1,D/2-.39)});
 b(2.4,1,.7,0x00695c,W/2-2.8,.5,D/2-2.6,1);b(2.5,.06,.8,0xffffff,W/2-2.8,1.03,D/2-2.6);I.npc({fem:1,skin:4,hair:1,out:4,col:6},W/2-2.8,D/2-3.2,0,"idle",0);
 I.spot("HR desk","🧑🏾‍💼",W/2-2.8,D/2-1.6,hr_,1.1);
 /* open-plan desks: colleagues + your desk */
 const scr=M(0x1b6ff5,{emissive:0x1b4fb0,emissiveIntensity:.8});
 for(let r=0;r<2;r++)for(let c=0;c<4;c++){const x=-6.6+c*2.2,z=-2+r*2.2;b(1.7,.06,.8,0xeceff1,x,.74,z,1);b(.6,.38,.04,0x111,x,1.02,z-.25);b(.56,.33,.02,scr,x,1.02,z-.22);b(.48,.5,.48,0x263238,x,.3,z+.7);
  if(!(r===1&&c===1)&&(r+c)%2===0)I.npc({fem:(r+c)%2,skin:(r*3+c)%6,hair:c%4,out:(c+r)%7,col:(c*2+r)%7},x+.5,z+.75,Math.PI*.9,"talk",0)}
 const mine=new THREE.Mesh(new THREE.BoxGeometry(.25,.25,.02),M(0xffd54f));mine.position.set(-4.4+.6,1.02,.2+.1);sc.add(mine);
 I.spot("Your desk","🖥️",-4.4,1.2,desk,1,{x:-4.4,z:.9,ry:Math.PI});
 /* Oga's glass office */
 const gl=M(0x9fd6ee,{transparent:true,opacity:.25});b(4,2,.06,gl,W/2-2.4,1,-1.6);b(.06,2,3.6,gl,W/2-4.4,1,-3.4);I.sol.push([W/2-4.45,W/2,-1.65,-1.55],[W/2-4.45,W/2-4.35,-D/2,-2.6]);
 b(2,.08,1,0x4e342e,W/2-2.2,.78,-4,1);b(.7,.42,.04,0x111,W/2-2.2,1.08,-4.3);I.npc({fem:1,skin:2,hair:3,out:4,col:0},W/2-2.2,-4.8,0,"talk",0);
 const ds=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.3),new THREE.MeshBasicMaterial({map:tex("MANAGER","#4e342e","#fff",48)}));ds.position.set(W/2-2.4,1.8,-1.56);sc.add(ds);
 I.spot("Oga's office","👔",W/2-5.2,-2.8,oga,1.1);
 /* canteen, tea point, notice board, colleagues by the window */
 b(2.6,1,.7,0xff8f00,-W/2+1.6,.5,D/2-2.6,1);[0,1,2].forEach(k=>I.c(.2,.08,[0xd84315,0xfdd835,0x6d4c41][k],-W/2+.9+k*.6,1.06,D/2-2.6));I.npc({fem:1,skin:5,hair:4,out:5,col:3},-W/2+1.6,D/2-3.2,0,"idle",0);
 I.spot("Staff canteen","🍛",-W/2+1.6,D/2-1.6,canteen,1.1);
 b(1.4,.9,.5,0x795548,-W/2+.8,.45,-D/2+1.2,1);b(.3,.4,.3,0xbdbdbd,-W/2+.6,1.1,-D/2+1.2);I.spot("Tea point","☕",-W/2+1.8,-D/2+1.4,tea,1);
 b(1.8,1.1,.05,0x8d6e63,0,1.5,-D/2+.15);for(let k=0;k<5;k++)b(.3,.38,.01,[0xfff59d,0xffffff,0xb3e5fc,0xffccbc,0xc8e6c9][k],-.7+k*.35,1.5+(k%2?.15:-.15),-D/2+.18);I.spot("Notice board","📌",0,-D/2+1.4,board,1);
 I.npc({fem:0,skin:1,hair:2,out:3,col:5},2.6,3.2,2.2,"talk",0);I.npc({fem:1,skin:3,hair:1,out:1,col:4},3.4,3.6,-1.2,"talk",0);I.spot("Colleagues","🗣️",3,2.4,gist,1);
 /* water dispenser and plants */
 I.c(.2,1,0x90caf9,2.4,.5,-D/2+.6,1);[[-W/2+.5,-.5],[W/2-.5,1.4]].forEach(([x,z])=>{I.c(.25,.45,0xe0e0e0,x,.22,z,1);const p=new THREE.Mesh(new THREE.SphereGeometry(.42,10,8),M(0x2e7d32));p.position.set(x,.85,z);sc.add(p)});
 return I}
return{build,hr:hr_,desk,oga,canteen,tea,board,gist,NAME}})();

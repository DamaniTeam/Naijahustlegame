/* =====================================================================
   Naija Hustle — bank.js
   A walk-in bank: open an account, deposit, withdraw, take a loan and repay it.
   Repay at the bank teller or from the laptop on your home desk.

   Rules
   - Opening an account needs a ₦2,000 first deposit.
   - One loan at a time. Loan money lands in your account (withdraw at the
     teller or ATM). Flat 10% interest. Due 7 days after you take it.
   - Every morning a loan is overdue: 5% penalty (min ₦1,000) is added, and
     the bank debits whatever it can from your account toward the debt.
     Rep and Stress suffer; after 3 late days a recovery officer calls Mama.
   - Paying in full on time raises your credit score; being late lowers it.
     Bigger loans need a job or a business and a good credit score.
   Load after social.js (uses SOC.t for Pidgin/English lines).
   ===================================================================== */
const BANK=(()=>{
"use strict";
const T=x=>typeof SOC!=="undefined"&&SOC.t?SOC.t(x):(typeof x==="string"?x:x[1]);
const OFFERS=[{a:50000,need:()=>true,why:"Any account holder"},{a:100000,need:()=>!!(G.job||G.shop),why:"Needs a job or a business"},
 {a:250000,need:()=>(G.job&&(G.rank>=1||G.job==="remote"))||(G.shop>=2),why:"Needs a promotion, a remote job or a level 2 shop"}];
const RATE=.10,TERM=7,PEN=.05;
function B(){if(!G.bank)G.bank={acct:0,bal:0,loan:null,cs:0};return G.bank}
const fmt=n=>money(Math.round(n));
function summary(){const b=B();if(!b.acct)return "No account yet";let s="Balance "+fmt(b.bal)+(typeof INVEST!=="undefined"?INVEST.summary():"");if(b.loan){const l=b.loan,late=day()>l.due;s+=" · Loan "+fmt(l.owed)+(late?" · ⚠️ LATE":" · due Day "+l.due)}return s}
function goal(){const b=G.bank;if(!b||!b.loan)return null;const l=b.loan;if(day()>l.due)return "⚠️ Loan overdue: repay "+fmt(l.owed)+" at the Bank or on your home desk";if(day()>=l.due-1)return "Repay your loan ("+fmt(l.owed)+") by Day "+l.due;return null}
/* pay toward the loan: cash first, then account balance */
function payLoan(amt){const b=B(),l=b.loan;if(!l)return 0;amt=Math.min(amt,l.owed);const fromCash=Math.min(G.cash,amt),fromBal=Math.min(b.bal,amt-fromCash);
 if(fromCash+fromBal<amt-.5)return 0;G.cash-=fromCash;b.bal-=fromBal;l.owed-=amt;l.paid=(l.paid||0)+amt;
 if(l.owed<=.5){const onTime=day()<=l.due;b.cs+=onTime?1:0;b.loan=null;return{amt,done:1,onTime}}return{amt}}
function canPay(a){const b=B();return G.cash+b.bal>=a}
function morning(){const b=G.bank;if(!b||!b.acct)return "";let m="";
 if(b.bal>0){const i=Math.round(b.bal*.002);if(i>0){b.bal+=i}}
 const l=b.loan;if(!l)return m;const d=day();
 if(d>l.due){l.late=(l.late||0)+1;const pen=Math.max(1000,Math.round(l.owed*PEN));l.owed+=pen;const deb=Math.min(b.bal,l.owed);b.bal-=deb;l.owed-=deb;b.cs-=1;
  G.rep=cl(G.rep-2);G.st=cl((G.st||0)+8);m+=" 🏦 Loan overdue! Penalty "+fmt(pen)+" added"+(deb>0?", and the bank debited "+fmt(deb)+" from your account":"")+". You now owe "+fmt(l.owed)+".";
  if(l.late>=3){G.fam=cl(G.fam-5);m+=" A recovery officer called your Mama. 😬"}
  if(l.owed<=.5){b.loan=null;m+=" The debit cleared your loan."}}
 else if(d===l.due)m+=" 🏦 Your loan of "+fmt(l.owed)+" is due TODAY.";
 else if(d===l.due-1)m+=" 🏦 Reminder: loan of "+fmt(l.owed)+" due tomorrow.";
 return m}
/* ---------- the bank interior ---------- */
let ROOM=null;
function build(){const I=room("bank",14,10,0xd9d4c7,0xeef0ea),b=I.b,sc=I.sc;ROOM=I;I.picks=[];
 /* teller counter with glass */
 b(9,1.1,.7,0xcdbfa6,0,.55,-3.2,1);b(9.04,.06,.74,0x8a7a62,0,1.12,-3.2);
 const glass=new THREE.MeshStandardMaterial({color:0xcfe8f5,transparent:true,opacity:.28,roughness:.1});[-3.5,0,3.5].forEach(x=>b(.06,.9,.6,0x9aa4aa,x,1.6,-3.2));b(9,.9,.03,glass,0,1.6,-3.45);
 b(9,.12,.7,0x1f6f5c,0,2.1,-3.2);slab("🏦 NaijaTrust Bank",0,2.95,-4.7,sc,3.6);
 const tellers=[[-2,"1"],[2,"2"]].map(([x,n])=>{const r=I.npc([{fem:1,skin:2,hair:4,out:4,col:1},{fem:0,skin:4,hair:0,out:4,col:6}][n-1],x,-3.95,0,"idle",0);
  b(.5,.03,.35,0xffffff,x+.4,1.15,-3.05);slab("Teller "+n,x,2.4,-3.0,sc,1.1);return{r,x}});
 /* loan officer desk + customer chair */
 b(1.5,.06,.85,0x6b4a2b,4.2,.75,1.2,1);[[3.55,.85],[4.85,.85],[3.55,1.55],[4.85,1.55]].forEach(([x,z])=>b(.06,.72,.06,0x4a3020,x,.36,z));b(.32,.22,.03,0x222222,4.2,.88,.95);
 const off=I.npc({fem:0,skin:1,hair:6,out:4,col:6},4.2,.35,0,"idle",0);slab("Loans",4.2,2.4,1.2,sc,1);
 b(.46,.05,.44,0x2b2b2b,4.2,.45,2.05);b(.46,.45,.05,0x2b2b2b,4.2,.7,2.27);[[-.2,-.18],[.2,-.18],[-.2,.18],[.2,.18]].forEach(([x,z])=>b(.04,.45,.04,0x2b2b2b,4.2+x,.22,2.05+z));I.sol.push([3.95,4.45,1.8,2.3]);
 /* ATM */
 const atm=b(.7,1.7,.6,0x2e4a62,-6.55,.85,0,1);b(.03,.32,.42,new THREE.MeshBasicMaterial({color:lin(0x8fd3ff)}),-6.18,1.3,0);b(.03,.18,.3,0x1a1a1a,-6.18,.95,0);slab("ATM",-6.4,2.2,0,sc,.8);
 /* waiting benches and plants */
 b(2.6,.45,.5,0x3d5a80,-2.4,.22,2.8,1);b(2.6,.45,.12,0x3d5a80,-2.4,.6,3.05);I.c(.22,.5,0x8a5a3a,6.3,.25,-4.4,1);I.c(.22,.5,0x8a5a3a,-6.3,.25,-4.4,1);
 [6.3,-6.3].forEach(x=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.45,10,8),new THREE.MeshLambertMaterial({color:lin(0x3f7d4a)}));m.position.set(x,.85,-4.4);sc.add(m)});
 /* spots for the action button, and taps on people/objects */
 const tel=(t)=>({title:"🏦 Teller "+(t.x<0?1:2),items:()=>tellerItems(t),tg:{x:t.x,z:-3.95,r:.42}});
 tellers.forEach(t=>{const prox=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,1.8,8),new THREE.MeshBasicMaterial());prox.position.y=.9;prox.visible=false;t.r.g.add(prox);const o=tel(t);I.picks.push({meshes:[prox],title:o.title,items:o.items,tg:o.tg})});
 I.spot("Teller","🏦",-2,-2.3,null,.9);I.spots[I.spots.length-1].opt=tel(tellers[0]);
 I.spot("Teller","🏦",2,-2.3,null,.9);I.spots[I.spots.length-1].opt=tel(tellers[1]);
 const prox=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,1.8,8),new THREE.MeshBasicMaterial());prox.position.y=.9;prox.visible=false;off.g.add(prox);
 const lo={title:"📝 Loans & investments",items:()=>loanItems().concat(typeof INVEST!=="undefined"?[investItem()]:[]),tg:{x:4.2,z:.35,r:.42}};I.picks.push({meshes:[prox],title:lo.title,items:lo.items,tg:lo.tg});
 I.spot("Loans","📝",4.2,2.8,null,.9);I.spots[I.spots.length-1].opt=lo;
 const am={title:"🏧 ATM",items:()=>atmItems(),tg:{x:-6.55,z:0,r:.5,meshes:[atm]}};I.picks.push({meshes:[atm],title:am.title,items:am.items,tg:am.tg});
 I.spot("ATM","🏧",-5.6,0,null,.9);I.spots[I.spots.length-1].opt=am;
 I.tellers=tellers;I.officer=off;return I}
/* ---------- on-screen counter visits ---------- */
function npcEntry(r){return ROOM&&ROOM.npcs.find(n=>n.r===r)}
function visit(o){/* o:{to,face,seat,npc,lines:[[who,[pg,en]]],label,icon,commit,typing} */
 if(ACTV)return null;const n=o.npc?npcEntry(o.npc):null;let speaking=-1;
 if(n)n.ov=(nn,t)=>humanPose(nn.r,speaking===1?talkPose(t+1.2,true):(o.typingNpc?{aR:-1,eR:-1.1,aL:-1,eL:-1.1,hd:.3}:talkPose(t+1.2,false)));
 const seq=[PH.walk(o.to,o.walkLbl||"Walking over"),PH.face(o.face,o.faceLbl||"Facing the counter")];if(o.seat)seq.push(PH.sit(o.seat,"Sitting down"));
 o.lines.forEach(([who,pair])=>{let shown=false;const txt=T(pair);seq.push(PH.anim(1.4+txt.length*.045,o.label,(q,A)=>{speaking=who;if(!shown){shown=true;bubClear();const b=bubble(who?o.npc:pl,txt);if(o.seat&&!who)b.yo=1.4}
  A.ov=t=>o.typing&&!who?(o.seat?{aR:-.95+.05*Math.sin(t*9),eR:-1.1,aL:-.95,eL:-1.1,hd:.4,sp:.2}:{aR:-1.05+.05*Math.sin(t*9),eR:-.95,aL:-1.05,eL:-.95,hd:.35,sp:.08}):talkPose(t,who===0)}))});
 seq.push(PH.commit(A=>{const r=o.commit();if(r)toast(r)}));
 seq.push(PH.anim(.6,"Done",(q,A)=>{bubClear();speaking=-1;A.ov=null}));if(o.seat)seq.push(PH.stand());
 return startSeq({icon:o.icon||"🏦",label:o.label,seq,cam:o.cam,tick:A=>{if(o.focus)A.focus=o.focus},
  onCancel:A=>{bubClear();toast("Cancelled. No money moved.");return[]},onEnd:A=>{bubClear();if(n)n.ov=null;save()}})}
function tellerVisit(t,lines,label,commit){return visit({to:{x:t.x,z:-2.3},face:Math.PI,npc:t.r,lines,label,commit,focus:{x:t.x,z:-3.2}})}
/* ---------- menus ---------- */
function amounts(base,cap){const a=[5000,20000,50000].filter(x=>x<=cap);if(cap>0&&!a.includes(Math.round(cap)))a.push(Math.round(cap));return a}
function tellerItems(t){const b=B(),l=[];
 if(!b.acct){l.push(["🆕 Open an account ("+fmt(2000)+" first deposit)",()=>tellerVisit(t,[[0,["I wan open account, abeg.","I'd like to open an account, please."]],[1,["No wahala. Your BVN and ₦2,000 first deposit, abeg.","Sure. Your BVN and a ₦2,000 first deposit, please."]],[1,["Done! Welcome to NaijaTrust Bank. 🎉","Done! Welcome to NaijaTrust Bank. 🎉"]]],"Opening an account",()=>{if(G.cash<2000)return "You need "+fmt(2000)+" cash for the first deposit.";G.cash-=2000;b.acct=1;b.bal+=2000;return "🏦 Account opened. Balance "+fmt(b.bal)+"."}),G.cash<2000]);return l}
 l.push(["💵 Deposit cash",()=>{showOpts("💵 Deposit · cash "+fmt(G.cash),amounts(0,G.cash).map(a=>[fmt(a)+(a===Math.round(G.cash)?" (all)":""),()=>tellerVisit(t,[[0,["I wan deposit "+fmt(a)+".","I'd like to deposit "+fmt(a)+"."]],[1,["Counted. E don enter your account.","Counted. It's in your account."]]],"Depositing",()=>{if(G.cash<a)return "Not enough cash.";G.cash-=a;b.bal+=a;return "🏦 Deposited "+fmt(a)+". Balance "+fmt(b.bal)+"."})]),{x:t.x,z:-3.95,r:.42});return null},G.cash<1]);
 l.push(["💸 Withdraw",()=>{showOpts("💸 Withdraw · balance "+fmt(b.bal),amounts(0,b.bal).map(a=>[fmt(a)+(a===Math.round(b.bal)?" (all)":""),()=>tellerVisit(t,[[0,["Make I collect "+fmt(a)+".","I'd like to withdraw "+fmt(a)+"."]],[1,["Here's your money. Count am well.","Here's your cash. Please count it."]]],"Withdrawing",()=>{if(b.bal<a)return "Not enough in your account.";b.bal-=a;G.cash+=a;return "💵 Withdrew "+fmt(a)+". Balance "+fmt(b.bal)+"."})]),{x:t.x,z:-3.95,r:.42});return null},b.bal<1]);
 if(b.loan)l.push(["🧾 Repay loan ("+fmt(b.loan.owed)+")",()=>{repayMenu((a,fin)=>tellerVisit(t,[[0,["I wan pay "+fmt(a)+" for my loan.","I'd like to pay "+fmt(a)+" toward my loan."]],[1,fin?["Loan cleared! Well done. 👏🏾","Loan fully repaid! Well done. 👏🏾"]:["Payment received. Thank you.","Payment received. Thank you."]]],"Repaying the loan",()=>repayCommit(a)),{x:t.x,z:-3.95,r:.42});return null}]);
 l.push(["📄 Check balance",()=>toast("🏦 "+summary()+" · Credit score "+b.cs)]);
 return l}
function repayMenu(go,tg){const b=B(),l=b.loan;if(!l)return;const full=Math.ceil(l.owed),opts=[5000,20000].filter(a=>a<full).concat([full]);
 showOpts("🧾 Repay · owed "+fmt(l.owed)+" · you have "+fmt(G.cash)+" cash + "+fmt(b.bal)+" in the bank",opts.map(a=>[(a===full?"Pay all ":"Pay ")+fmt(a),()=>go(a,a===full),!canPay(a)]),tg)}
function repayCommit(a){const r=payLoan(a);if(!r)return "Not enough money. Work, then come back.";if(r.done)return "✅ Loan fully repaid"+(r.onTime?" on time. Credit score up!":". Late, but it's cleared.");return "🧾 Paid "+fmt(r.amt)+". You still owe "+fmt(G.bank.loan.owed)+"."}
function loanItems(){const b=B(),l=[];
 if(!b.acct)return[["Open an account at the teller first",null,true]];
 if(b.loan)return[["You already have a loan: "+fmt(b.loan.owed)+(day()>b.loan.due?" (OVERDUE)":" due Day "+b.loan.due),null,true],["🧾 Repay at the teller or on your home desk",null,true]];
 if(b.cs<-2)return[["Loan refused: your credit score is too low ("+b.cs+"). Repay on time to rebuild it.",null,true]];
 OFFERS.forEach(o=>{const ok=o.need(),tot=Math.round(o.a*(1+RATE));l.push(["💰 Borrow "+fmt(o.a)+" · repay "+fmt(tot)+" by Day "+(day()+TERM)+(ok?"":" · "+o.why),()=>takeLoan(o.a),!ok])});
 return l}
function investItem(){return["📈 Talk about investments",()=>visit({to:{x:4.2,z:2.75},face:Math.PI,seat:{x:4.2,z:2.05,ry:Math.PI},npc:ROOM.officer,label:"Investment advice",icon:"📈",focus:{x:4.2,z:1.2},
  lines:[[0,["I wan invest my money. Wetin una get?","I'd like to invest some money. What do you offer?"]],[1,["We get Treasury bills, fixed deposit, stocks, oil and gas, real estate and more. Make I show you.","We have Treasury bills, fixed deposits, stocks, oil and gas, real estate and more. Let me show you."]]],
  commit:()=>{setTimeout(()=>INVEST.open(null),60);return ""}}),!B().acct]}
function takeLoan(a){const b=B(),tot=Math.round(a*(1+RATE)),due=day()+TERM;
 return visit({to:{x:4.2,z:2.75},face:Math.PI,seat:{x:4.2,z:2.05,ry:Math.PI},npc:ROOM.officer,label:"Loan application",icon:"📝",focus:{x:4.2,z:1.2},
  lines:[[1,["You wan borrow "+fmt(a)+"? Fill this form, abeg.","You'd like to borrow "+fmt(a)+"? Please fill this form."]],[0,["Okay sir. I don fill am.","Okay. I've filled it in."]],
   [1,["Na 10% interest. You go pay "+fmt(tot)+" before Day "+due+". If you late, penalty go dey enter every day o.","It's 10% interest. You'll repay "+fmt(tot)+" by Day "+due+". If you're late, a penalty is added every day."]],
   [0,["I understand. I go pay on time.","I understand. I'll pay on time."]],[1,["Approved! The money don enter your account. ✅","Approved! The money is in your account. ✅"]]],
  commit:()=>{if(b.loan)return "You already have a loan.";b.loan={amt:a,owed:tot,due,taken:day(),late:0};b.bal+=a;return "💰 Loan approved: "+fmt(a)+" is in your account. Repay "+fmt(tot)+" by Day "+due+". Withdraw at the teller or ATM."}})}
function atmItems(){const b=B();if(!b.acct)return[["Open an account at the teller first",null,true]];
 return amounts(0,b.bal).map(a=>["💸 Withdraw "+fmt(a),()=>visit({to:{x:-5.6,z:0},face:-Math.PI/2,lines:[[0,["Make I type my PIN…","Entering my PIN…"]]],typing:1,label:"Using the ATM",icon:"🏧",focus:{x:-6.2,z:0},
  commit:()=>{if(b.bal<a)return "Insufficient funds.";b.bal-=a;G.cash+=a;return "🏧 Withdrew "+fmt(a)+". Balance "+fmt(b.bal)+"."}})]).concat([["📄 Balance: "+fmt(b.bal),null,true]])}
/* ---------- repay from the laptop on the home desk ---------- */
function homeRepay(){const b=B();if(!b.loan)return "You don't have a loan.";if(MODE!=="home")return null;
 repayMenu((a,fin)=>visit({to:{x:3.1,z:1.95},face:Math.PI/2,seat:{x:3.95,z:1.95,ry:Math.PI/2},label:"Repaying on the bank app",faceLbl:"Turning to the desk",walkLbl:"Walking to your desk",icon:"💻",typing:1,focus:{x:4.4,z:2.2},
  lines:[[0,["Make I open the bank app…","Opening the bank app…"]],[0,["Transfer "+fmt(a)+" to NaijaTrust loan account. Confirm. ✅","Transfer "+fmt(a)+" to my NaijaTrust loan. Confirm. ✅"]]],commit:()=>repayCommit(a)}),{x:4.6,z:2.2,r:.6});return null}
function homeItem(){const b=G.bank;if(!b||!b.loan)return null;return["🏦 Repay loan on the bank app","Owe "+fmt(b.loan.owed)+(day()>b.loan.due?" · OVERDUE":" · due Day "+b.loan.due)+" · uses cash, then your balance",()=>{cur=null;draw();return homeRepay()}]}
/* ---------- the bank app on your home laptop: open an account, take a loan, move money through a POS agent ---------- */
function online(){const b=B(),l=[];const back=["⬅ Back to the desk","",()=>{cur={fn:homeDesk};return ""}];
 if(!b.acct){l.push(["🆕 Open an account online","₦2,000 first deposit from your cash · BVN and selfie",()=>{if(G.cash<2000)return "You need "+fmt(2000)+" cash for the first deposit.";G.cash-=2000;b.acct=1;b.bal+=2000;if(typeof save==="function")save();return "🏦 Account opened on the app! Welcome to NaijaTrust Bank. Balance "+fmt(b.bal)+"."},G.cash<2000]);l.push(back);
  return{t:"🏦 NaijaTrust bank app",d:"No queue, no stress. Open an account from your laptop.",o:l}}
 l.push(["📄 Balance "+fmt(b.bal)+" · credit score "+b.cs,"",null,true]);
 amounts(0,Math.max(0,G.cash-100)).forEach(a=>l.push(["💵 Fund account with "+fmt(a)+" (POS agent, ₦100 fee)","From your cash",()=>{if(G.cash<a+100)return "Not enough cash.";G.cash-=a+100;b.bal+=a;return "💵 Funded "+fmt(a)+". Balance "+fmt(b.bal)+"."},G.cash<a+100]));
 amounts(0,b.bal).forEach(a=>l.push(["💸 Withdraw "+fmt(a)+" (POS agent, ₦100 fee)","To your cash",()=>{if(b.bal<a)return "Insufficient funds.";b.bal-=a;G.cash+=Math.max(0,a-100);return "💸 Withdrew "+fmt(a)+" (₦100 POS fee). Balance "+fmt(b.bal)+"."}]));
 if(b.loan)l.push(["🧾 Repay loan ("+fmt(b.loan.owed)+(day()>b.loan.due?" · OVERDUE":" · due Day "+b.loan.due)+")","Uses cash, then your balance",()=>{cur=null;draw();return homeRepay()}]);
 else if(b.cs<-2)l.push(["Loans: refused (credit score "+b.cs+")","Repay on time to rebuild it",null,true]);
 else OFFERS.forEach(o=>{const ok=o.need(),tot=Math.round(o.a*(1+RATE)),due=day()+TERM;l.push(["💰 Quick loan "+fmt(o.a),"Repay "+fmt(tot)+" by Day "+due+" · 10% interest, late penalty every day"+(ok?"":" · "+o.why),()=>{if(b.loan)return "You already have a loan.";b.loan={amt:o.a,owed:tot,due,taken:day(),late:0};b.bal+=o.a;if(typeof save==="function")save();return "💰 Loan approved in the app: "+fmt(o.a)+" is in your account. Repay "+fmt(tot)+" by Day "+due+"."},!ok])});
 if(typeof INVEST!=="undefined")l.push(["📈 Investments","Stocks, oil & gas, Treasury bills, real estate, crypto and more"+INVEST.summary(),()=>INVEST.open(cur&&cur.fn)]);
 l.push(back);return{t:"🏦 NaijaTrust bank app",d:"Balance <b>"+fmt(b.bal)+"</b>"+(b.loan?" · Loan "+fmt(b.loan.owed):""),o:l}}
return{build,morning,goal,summary,homeRepay,homeItem,B,online};
})();

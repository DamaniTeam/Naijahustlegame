/* Naija Hustle — life events (stage 1).
   Short Nigerian moments with 2–3 choices and real consequences, picked to fit YOUR life (age, school, job,
   business, family, money, goals). About 2–3 a game day between 7am and 10pm, never during menus, activities,
   conversations, rides or sleep, at least 3 game hours apart, each with its own cooldown. Some choices schedule a
   follow-up days later (a loan paid back or not, a client paying, an agent turning out to be a scam).
   The old wake-up events (EV in index.html) are kept in the morning pool.
   State lives in G.ev (saved with the game). Text pairs are [Pidgin, English] and follow the language setting. */
const EVENTS=(()=>{
const CFG={perDay:3,gapMin:180,firstAfter:120,from:7,to:22,nextMin:150,nextMax:330,morningChance:.45,cdDefault:6};
const T=p=>Array.isArray(p)?(typeof SOC!=="undefined"?SOC.t(p):p[1]):p;
const N=v=>"₦"+Math.round(Math.abs(v)).toLocaleString("en-NG");
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const day=()=>Math.floor(G.t/1440);const hr=()=>(G.t%1440)/60;
const c100=v=>Math.max(0,Math.min(100,v));
const has=v=>(G.cash||0)>=v;
const job=()=>G.job&&typeof JOBS!=="undefined"&&JOBS[G.job];
const student=()=>!!(G.crs&&!G.deg&&G.lvl>=1);
const famHome=()=>typeof FAMILY!=="undefined"&&FAMILY.on&&FAMILY.on();
const paysRent=()=>{try{return !G.house&&!famHome()&&JUMIA.rentOf()>0}catch(e){return false}};
const goal=k=>!!(G.goals&&(G.goals.main===k||(G.goals.other||[]).includes(k)));
const adult=()=>typeof age!=="function"||age()>=18;

/* apply effects and describe them: c cash, b bank, mo mood, st stress, rep, fam, rel love, hp health, sm smarts,
   en Sleep, fd Energy, hy hygiene, fit, perf (0–5), h hours that pass */
function fx(o){const out=[],lab={mo:"Mood",st:"Stress",rep:"Rep",fam:"Family",rel:"Love",hp:"Health",sm:"Smarts",en:"Sleep",fd:"Energy",hy:"Hygiene",fit:"Fitness"};
 if(o.c){G.cash=Math.max(0,(G.cash||0)+o.c);out.push((o.c>0?"+":"−")+N(o.c))}
 if(o.b){G.bank=G.bank||{acct:1,bal:0};G.bank.acct=1;G.bank.bal=Math.max(0,(G.bank.bal||0)+o.b);out.push((o.b>0?"+":"−")+N(o.b)+" bank")}
 for(const k in lab){if(!o[k])continue;if(k==="rel"&&!G.pt)continue;G[k]=c100((G[k]==null?50:G[k])+o[k]);out.push(lab[k]+" "+(o[k]>0?"+":"")+o[k])}
 if(o.perf&&G.job){G.perf=Math.max(0,Math.min(5,(G.perf||0)+o.perf));out.push("Work rating "+(o.perf>0?"+":"")+o.perf)}
 if(o.h){G.t+=o.h*60;out.push(o.h+"h passed")}
 return out.length?"<br><small>"+out.join(" · ")+"</small>":""}
const say=(p,o)=>T(p)+fx(o||{});
function later(id,days,data){G.ev.q.push({id,at:G.t+Math.round(days*1440)+R(-120,120),data:data||{}})}

/* ---------- the events ---------- */
const E={
/* MONEY */
cousin:{kind:"money",when:()=>has(15000),t:"📞 Cousin Emeka needs money",
 d:()=>{const a=Math.min(50000,Math.round(G.cash*.25/1000)*1000);G.ev.tmp={a};return T(["Emeka call: \"Abeg, I need "+N(a)+" urgent. Na for my shop rent. I go pay back next week, God's honour.\"","Your cousin Emeka calls: \"Please, I urgently need "+N(a)+" for my shop rent. I'll pay you back next week, I promise.\""])},
 o:()=>{const a=G.ev.tmp.a;return[["💸 Lend him "+N(a),"He swears he'll pay back",()=>{later("cousinBack",R(5,9),{a});return say(["You send am. Emeka: \"God bless you! Next week, sharp sharp.\"","You send it. Emeka: \"God bless you! Next week, without fail.\""],{c:-a,fam:4})}],
  ["🤝 Send half ("+N(a/2)+")","Help small, risk less",()=>{later("cousinBack",R(5,9),{a:a/2});return say(["\"Half better pass nothing. Thank you!\"","\"Half is better than nothing. Thank you!\""],{c:-a/2,fam:2})}],
  ["🙅🏾 \"I no get am now\"","",()=>say(["Emeka: \"Ehn, no wahala.\" But you hear the cold for him voice.","Emeka: \"Okay, no problem.\" His voice goes a bit cold."],{fam:-4})]]}},
cousinBack:{follow:1,t:"📞 About Emeka's loan…",d:e=>Math.random()<.55?(e.ok=1,T(["Emeka don pay back "+N(e.a*1.1)+", with small thank-you on top!","Emeka paid you back "+N(e.a*1.1)+", with a little thank-you on top!"])):(e.ok=0,T(["You call Emeka: \"The number you are calling is switched off.\" Na so e be.","You call Emeka: \"The number you are calling is switched off.\" So that's that."])),
 o:e=>[[e.ok?"🙏 God bless am":"😤 Na wa o","",()=>e.ok?fx({c:Math.round(e.a*1.1),mo:6,fam:4}).replace("<br>",""):fx({mo:-8,st:5,fam:-3}).replace("<br>","")]]},
pos:{kind:"money",when:()=>has(3000),t:"🏧 POS wahala",d:()=>T(["The POS man charge you two times. "+N(2000)+" don waka.","The POS agent charged you twice. "+N(2000)+" is gone."]),
 o:()=>[["🗣️ Argue am","Show him your bank alert",()=>Math.random()<.6?say(["He check am: \"Ah, sorry o.\" He return your money.","He checks: \"Ah, sorry.\" He refunds you."],{mo:2}):say(["Network dey bad, una argue for one hour. Money no return.","Bad network: you argued for an hour and got nothing back."],{c:-2000,st:6,h:1})],
  ["😮‍💨 Let it go","",()=>say(["You leave am for God.","You leave it to God."],{c:-2000,mo:-3})]]},
scam:{kind:"money",when:()=>adult(),cd:10,t:"📩 \"Your BVN has been blocked\"",d:()=>T(["Text message: \"Dear customer, your BVN don block. Call 0803… to unblock am now now.\"","A text: \"Dear customer, your BVN has been blocked. Call 0803… to unblock it immediately.\""]),
 o:()=>[["📞 Call the number","They sound official…",()=>{const bk=(G.bank&&G.bank.bal)||0,l=Math.min(150000,Math.round(bk*.3+(G.cash||0)*.1)),fb=Math.min(bk,l),fc=Math.min(G.cash||0,l-fb);return say(["You give them OTP… Kai! Na scam. Them don clear "+N(fb+fc)+".","You gave them the OTP… It was a scam. They took "+N(fb+fc)+"."],{b:-fb,c:-fc,mo:-15,st:12})}],,
  ["🗑️ Delete it","Banks never ask like this",()=>say(["Shine your eye! You no fall mugu.","Good instincts. You didn't fall for it."],{sm:1,mo:2})],
  ["📢 Warn the family DamaniChat","",()=>say(["Aunty Bisi: \"Thank you my dear, I almost click am!\"","Aunty Bisi: \"Thank you dear, I nearly clicked it!\""],{fam:4,rep:1})]]},
fare:{kind:"money",when:()=>!G.car,t:"⛽ Fuel price has gone up",d:()=>T(["Petrol don go up again. Danfo fare for your route don double today.","Fuel went up again. The danfo fare on your route has doubled today."]),
 o:()=>[["💳 Pay the new fare","",()=>say(["Wetin man go do.","What can you do."],{c:-1500,mo:-2})],["🚶🏾 Trek am","Save money, get tired",()=>say(["You trek reach. Your leg don become taxi.","You walked all the way. Your legs are aching."],{en:-8,fit:2,hy:-8})]]},
asoebi:{kind:"money",when:()=>has(20000)&&adult(),cd:9,t:"🎁 Aso-ebi for Bisi's wedding",d:()=>T(["Your friend Bisi dey marry! Aso-ebi na "+N(15000)+". \"You go buy, abi?\"","Your friend Bisi is getting married! The aso-ebi costs "+N(15000)+". \"You're buying, right?\""]),
 o:()=>[["👗 Buy the aso-ebi","You'll look the part",()=>{later("wedding",R(2,4),{a:1});return say(["You don buy am. Tailor say e go ready Friday.","Bought. The tailor says it'll be ready by Friday."],{c:-15000,mo:4})}],
  ["👕 Go in your own clothes","",()=>{later("wedding",R(2,4),{a:0});return say(["Okay o. You go still show face.","Okay. You'll still show your face."],{})}],
  ["🙅🏾 Skip the wedding","",()=>say(["Bisi: \"I see.\" Hmm.","Bisi: \"I see.\" Hmm."],{rep:-3,mo:-2})]]},
wedding:{follow:1,t:"💃🏾 Bisi's wedding day!",d:e=>e.a?T(["Your aso-ebi dey shine! Everybody dey hail you.","Your aso-ebi looks great! Everyone compliments you."]):T(["You come in your own clothes. Some aunties dey look you sideways.","You came in your own clothes. A few aunties are giving you side-eye."]),
 o:e=>[["🕺🏾 Dance and spray","Small chops and jollof",()=>fx({mo:e.a?14:8,rep:e.a?5:1,fd:25,c:-3000,h:3}).replace("<br>","")],["🍛 Just eat and go","",()=>fx({mo:5,fd:30,h:2}).replace("<br>","")]]},
bonus:{kind:"money",when:()=>!!job(),cd:12,t:"💼 Surprise bonus!",d:()=>{const a=Math.round(job().p*3/500)*500;G.ev.tmp={a};return T(["Oga don give everybody bonus. Your own na "+N(a)+"!","The boss gave everyone a bonus. Yours is "+N(a)+"!"])},
 o:()=>{const a=G.ev.tmp.a;return[["🏦 Save it in the bank","",()=>say(["Wise. Future you go thank you.","Wise. Future you will thank you."],{b:a,mo:4})],["🛍️ Treat yourself","",()=>say(["You enjoy am well well.","You enjoyed it properly."],{c:Math.round(a*.4),mo:12})],["👪 Send some home","",()=>say(["Mama don pray for you tire.","Mama prayed for you at length."],{c:Math.round(a*.5),fam:10,mo:6})]]}},
/* HOME & FAMILY */
landlord:{kind:"home",when:()=>paysRent()&&!G.rentX,cd:20,t:"🏠 Landlord wahala",d:()=>T(["Landlord: \"From next week, rent don go up 30%. If you no like am, pack comot.\"","Your landlord: \"From next week, rent goes up 30%. If you don't like it, pack out.\""]),
 o:()=>[["✅ Accept the new rent","",()=>{G.rentX=1.3;G.rentArea=G.area;return say(["Rent don go up. Wetin man go do.","Rent is up 30%. What can you do."],{st:4})}],
  ["🙏🏾 Beg and negotiate","50/50",()=>{if(Math.random()<.5){G.rentX=1.15;G.rentArea=G.area;return say(["After you beg reach ground, he agree 15% only.","After a lot of pleading, he agreed to 15% only."],{mo:3})}G.rentX=1.3;G.rentArea=G.area;return say(["\"Na 30% or you comot!\" He no gree.","\"30% or you leave!\" He won't budge."],{mo:-4,st:4})}],
  ["🔎 Start looking for a new place","Phone → Life → Where you live",()=>{G.rentX=1.3;G.rentArea=G.area;return say(["Rent go rise until you move. Check \"Where you live\" for your phone.","Rent goes up until you move. Check \"Where you live\" on your phone."],{})}]]},
nepa:{kind:"home",when:()=>student()&&G.blk&&hr()>=17,cd:5,t:"💡 NEPA took light before your exam",d:()=>T(["Light don go, and you get test tomorrow.","The power is out, and you have a test tomorrow."]),
 o:()=>[["🔦 Read with your rechargeable lamp","",()=>say(["You read till the lamp die.","You read until the lamp died."],{sm:2,en:-10})],["🏃🏾 Go to a friend's place with gen","",()=>say(["Una read together. E help well.","You studied together. It really helped."],{c:-1000,sm:3,mo:3,h:2})],["😴 Sleep early","",()=>say(["You sleep sweet. Tomorrow go better.","You slept well. Tomorrow will be better."],{en:10,mo:2})]]},
famfees:{kind:"home",when:()=>famHome()&&has(20000),cd:12,t:"👪 Family meeting",d:()=>T(["Papa call meeting: \"Your brother school fees na "+N(30000)+". Everybody go contribute.\"","Papa calls a meeting: \"Your brother's school fees are "+N(30000)+". Everyone must contribute.\""]),
 o:()=>[["💵 Pay "+N(15000),"Your share and more",()=>say(["Papa: \"This one na my pikin!\"","Papa: \"That's my child!\""],{c:-15000,fam:12,mo:4})],["💵 Pay "+N(5000),"",()=>say(["\"Better than nothing.\"","\"Better than nothing.\""],{c:-5000,fam:4})],["😓 \"I no get now\"","",()=>say(["Mama look you, she no talk. E pain you.","Mama looked at you and said nothing. That hurt."],{fam:-8,mo:-3})]]},
mama:{kind:"home",when:()=>!famHome()&&adult(),cd:8,t:"📞 Mama is calling",d:()=>T(["Mama: \"You don forget us? Since when you come house?\"","Mama: \"Have you forgotten us? When did you last come home?\""]),
 o:()=>[["🏡 Visit this weekend","",()=>{later("visit",R(1,3));return say(["Mama: \"I go cook your favourite!\"","Mama: \"I'll cook your favourite!\""],{fam:3,mo:3})}],["💸 Send "+N(5000),"",()=>say(["Mama: \"God bless you, my pikin.\"","Mama: \"God bless you, my child.\""],{c:-5000,fam:6})],["⏳ \"I dey busy, Mama\"","",()=>say(["\"Busy busy. Okay o.\"","\"Always busy. Okay then.\""],{fam:-6})]]},
visit:{follow:1,t:"🏡 Visiting Mama",d:()=>T(["Mama don cook pepper soup and jollof. Everybody happy to see you.","Mama cooked pepper soup and jollof. Everyone is happy to see you."]),
 o:()=>[["🥘 Eat, gist and rest","",()=>fx({c:-3000,fam:12,mo:10,fd:40,en:6,st:-8,h:4}).replace("<br>","")]]},
gen:{kind:"home",when:()=>hr()>=19,cd:6,t:"🔊 Neighbour's gen all night",d:()=>T(["Your neighbour gen dey make noise like aeroplane. How you go sleep?","Your neighbour's generator sounds like an aeroplane. How will you sleep?"]),
 o:()=>[["🗣️ Go and complain","",()=>Math.random()<.5?say(["He move the gen go back. Peace!","He moved the generator round the back. Peace!"],{mo:3,rep:1}):say(["\"Na my gen, na my house!\" Una quarrel.","\"My generator, my house!\" You argued."],{st:6,mo:-4})],["🎧 Earplugs and endure","",()=>say(["You manage sleep small.","You managed to sleep a little."],{c:-500,en:-4})]]},
/* SCHOOL */
handout:{kind:"school",when:()=>student()&&G.uni,cd:10,t:"📚 Lecturer's handout",d:()=>T(["Lecturer: \"Handout na "+N(4000)+". Wetin dey exam dey inside.\"","The lecturer: \"The handout is "+N(4000)+". What's in the exam is inside.\""]),
 o:()=>[["💵 Buy it","",()=>say(["You don buy am. E get everything.","Bought it. It covers everything."],{c:-4000,sm:3})],["📄 Photocopy a friend's","Cheaper, risky",()=>Math.random()<.6?say(["Nobody see you. ₦500 well spent.","No one noticed. ₦500 well spent."],{c:-500,sm:2}):say(["Lecturer catch you: \"Who give you this?\"","The lecturer caught you: \"Who gave you this?\""],{c:-500,rep:-4,st:6})],["🙅🏾 Skip it","",()=>say(["You go read your own note.","You'll study your own notes."],{st:3})]]},
group:{kind:"school",when:()=>student(),cd:8,t:"👥 Group project wahala",d:()=>T(["Your group members no dey pick call. Submission na tomorrow.","Your group members aren't picking up. Submission is tomorrow."]),
 o:()=>[["💪🏾 Do it all yourself","",()=>say(["You finish am by 3am. Big brain!","Finished at 3am. Big brain!"],{sm:4,en:-15,st:8})],["📝 Report them to the lecturer","",()=>say(["Lecturer remove their names. Justice!","The lecturer removed their names. Justice!"],{sm:2,rep:-2,mo:3})],["📞 Call them one by one","",()=>say(["Una share am. E no easy but e work.","You split it up. Not easy, but it worked."],{sm:2,rep:2,en:-6})]]},
results:{kind:"school",when:()=>student()&&G.lvl>=2,cd:14,t:"😰 Results are out",d:()=>T(["Results don post for notice board. Your heart dey beat.","Results are up on the notice board. Your heart is racing."]),
 o:()=>[["👀 Check now","",()=>Math.random()<(.5+(G.sm||40)/200)?say(["You pass everything! 🎉","You passed everything! 🎉"],{mo:10,st:-5}):say(["One carryover. E pain, but you go clear am.","One carryover. It hurts, but you'll clear it."],{mo:-10,st:8})],["🙈 Check later","",()=>say(["You no fit look am now.","You can't face it yet."],{st:3})]]},
/* WORK */
saturday:{kind:"work",when:()=>!!job()&&G.job!=="remote",cd:7,t:"📞 Oga wants you on Saturday",d:()=>T(["Oga: \"I need you for office this Saturday. Urgent.\"","Your boss: \"I need you in the office this Saturday. It's urgent.\""]),
 o:()=>[["✅ Go to work","",()=>say(["You show. Oga notice am.","You showed up. The boss noticed."],{c:job().p,perf:1,en:-15,mo:-4,h:6})],["💬 Ask for overtime pay","50/50",()=>Math.random()<.5?say(["\"Okay, 1.5 times.\" Nice!","\"Fine, time and a half.\" Nice!"],{c:Math.round(job().p*1.5),perf:1,en:-15,h:6}):say(["\"Ehn? Okay, stay house.\" E vex small.","\"Really? Fine, stay home.\" He's a bit annoyed."],{perf:-1})],["🙅🏾 Make an excuse","",()=>Math.random()<.6?say(["\"No wahala.\" You rest.","\"No problem.\" You rest."],{mo:5,en:8}):say(["Oga no happy.","The boss isn't happy."],{perf:-1,st:4})]]},
credit:{kind:"work",when:()=>!!job(),cd:12,t:"😤 Colleague took credit for your work",d:()=>T(["Chidi present your report for meeting like say na him do am.","Chidi presented your report at the meeting as if it were his."]),
 o:()=>[["🗣️ Confront him","",()=>Math.random()<.5?say(["He apologise for everybody front.","He apologised in front of everyone."],{perf:1,mo:5}):say(["Office drama don start.","Office drama has started."],{st:10,mo:-4})],["📧 Show the boss your emails","",()=>(G.sm||0)>=50?say(["Boss see the proof. Respect!","The boss saw the proof. Respect!"],{perf:1,rep:3}):say(["Boss say \"una settle am\".","The boss says \"sort it out between you\"."],{st:4})],["😶 Let it go","",()=>say(["E dey pain you.","It stings."],{mo:-6})]]},
project:{kind:"work",when:()=>!!job()&&(G.perf||0)<5,cd:12,t:"📈 A chance to impress",d:()=>T(["Manager: \"Who wan lead the new project?\"","Your manager: \"Who wants to lead the new project?\""]),
 o:()=>[["🙋🏾 Volunteer","Extra work, bigger chance",()=>{later("projectEnd",R(3,5));return say(["Na you go lead am!","You're leading it!"],{st:8,en:-8})}],["🙂 Stay quiet","",()=>say(["Another person collect am.","Someone else took it."],{})]]},
projectEnd:{follow:1,t:"📊 The project result",d:e=>Math.random()<.7?(e.ok=1,T(["The project work well! Manager happy well well.","The project went great! The manager is delighted."])):(e.ok=0,T(["Client no like the result. Hmm.","The client didn't like the result. Hmm."])),
 o:e=>[[e.ok?"🎉 Yes!":"😓 Next time","",()=>(e.ok?fx({c:job()?job().p*3:20000,perf:2,rep:4,mo:10}):fx({mo:-6,st:4})).replace("<br>","")]]},
/* STREET */
police:{kind:"street",when:()=>adult(),cd:8,t:"🚓 Checkpoint",d:()=>T(["Police stop you: \"Wetin you carry? Show your phone.\"","Police stop you: \"What are you carrying? Show us your phone.\""]),
 o:()=>[["🪪 Show your ID calmly","",()=>Math.random()<.6?say(["\"Oya go.\" You waka.","\"Go on.\" You walk on."],{st:3}):say(["Them hold you one hour before you go.","They held you for an hour before letting you go."],{st:8,h:1})],["💵 \"Settle\" "+N(2000),"",()=>say(["You pay, you go. Your mind no rest.","You paid and left. It doesn't sit well."],{c:-2000,mo:-5})],["📱 Ask for their names","Needs Rep 50+",()=>(G.rep||0)>=50?say(["\"Ah, na you? Oga sorry.\" Them free you.","\"Oh, it's you? Sorry, sir.\" They let you go."],{rep:2,mo:3}):say(["\"You dey form?\" Them hold you two hours.","\"Are you trying to be smart?\" They held you two hours."],{st:10,h:2})]]},
flood:{kind:"street",when:()=>true,cd:8,t:"🌧️ Flood after the rain",d:()=>T(["Rain fall finish, road don turn river.","After the rain, the road has turned into a river."]),
 o:()=>[["🚶🏾 Wade through","",()=>say(["Your trouser and shoe don spoil.","Your trousers and shoes are ruined."],{hy:-25,hp:-2})],["🛺 Pay a keke "+N(1500),"",()=>say(["Keke man carry you pass am.","The keke got you through."],{c:-1500})],["⏳ Wait it out (2h)","",()=>say(["Water go down small.","The water went down a bit."],{h:2,mo:-2})]]},
samaritan:{kind:"street",when:()=>true,cd:10,t:"🤕 Someone collapsed by the road",d:()=>T(["One woman fall for road side. People dey gather, nobody dey do anything.","A woman collapsed by the road. People are gathering, but nobody is helping."]),
 o:()=>[["🏥 Take her to the hospital","",()=>say(["Doctor say you save her life. Her family no fit thank you reach.","The doctor says you saved her life. Her family can't thank you enough."],{c:-5000,rep:8,mo:10,en:-8,h:2})],["📞 Call for help","",()=>say(["Ambulance come. You do your part.","An ambulance came. You did your part."],{rep:3,mo:3})],["🚶🏾 Walk past","",()=>say(["E dey disturb your mind.","It weighs on you."],{mo:-5})]]},
change:{kind:"street",when:()=>true,cd:6,t:"🚌 \"Conductor, my change!\"",d:()=>T(["Conductor: \"I no get change, wait.\" Your stop don reach.","The conductor: \"I don't have change, wait.\" Your stop is here."]),
 o:()=>[["🗣️ Insist","",()=>Math.random()<.5?say(["He find am for one corner.","He found it somewhere."],{mo:2}):say(["Una shout tire. Ehn.","You shouted yourselves hoarse."],{st:5,c:-200})],["😮‍💨 Forget the ₦200","",()=>say(["Na Lagos be this.","That's Lagos."],{c:-200,mo:-1})]]},
/* LOVE & FRIENDS */
crush:{kind:"love",when:()=>!G.pt&&adult(),cd:10,t:"😍 Someone noticed you",d:()=>T(["One fine person smile at you: \"I don dey see you around.\"","Someone attractive smiles at you: \"I've seen you around.\""]),
 o:()=>[["😊 Say hi and swap numbers","",()=>{later("crushText",R(1,2));return say(["Una laugh, swap number. Your heart dey dance.","You laughed and swapped numbers. Your heart is dancing."],{mo:8})}],["😳 Smile and walk on","",()=>say(["Shy no dey pay o.","Shyness doesn't pay."],{mo:2})]]},
crushText:{follow:1,t:"💬 A text from your crush",d:()=>T(["\"Hey, I enjoy our gist. Make we see again?\"","\"Hey, I enjoyed talking. Shall we meet again?\""]),
 o:()=>[["❤️ \"Yes!\"","",()=>T(["Una gist till late. To make am official, find am for the Club, Campus or People list.","You chatted until late. To make it official, find them at the Club, Campus or in your People list."])+fx({mo:10,st:-4})],["🙂 \"Maybe later\"","",()=>fx({mo:1}).replace("<br>","")]]},
friend:{kind:"love",when:()=>has(3000),cd:8,t:"🆘 Friend stranded at Ikeja",d:()=>T(["Tunde: \"Guy, dem don steal my wallet. Abeg send me transport money.\"","Tunde: \"They stole my wallet. Please send me transport money.\""]),
 o:()=>[["💸 Send "+N(3000),"",()=>{later("friendBack",R(4,7));return say(["\"You be real G!\"","\"You're a real one!\""],{c:-3000,rep:3})}],["😓 \"I no get\"","",()=>say(["\"Okay, I go manage.\"","\"Okay, I'll manage.\""],{mo:-3})]]},
friendBack:{follow:1,t:"🎁 Tunde remembers",d:()=>T(["Tunde: \"You help me that day. Take this!\"","Tunde: \"You helped me that day. Take this!\""]),o:()=>[["🙏🏾 Thank you","",()=>fx({c:6000,mo:8,rep:2}).replace("<br>","")]]},
bae:{kind:"love",when:()=>!!G.pt&&!G.wed,cd:10,t:"💔 \"Who was that you were with?\"",d:()=>T([G.pt+" friend see you with somebody for Damani Mart. Now "+G.pt+" dey vex.",G.pt+"'s friend saw you with someone at Damani Mart. Now "+G.pt+" is upset."]),
 o:()=>[["🗣️ Explain calmly","Na your cousin",()=>Math.random()<.7?say(["E believe you.","They believe you."],{rel:2}):say(["E no believe.","They don't believe you."],{rel:-6,st:5})],["🌹 Plan a surprise date","",()=>say(["Small chops, music, peace don return.","Small chops, music: peace is restored."],{c:-8000,rel:12,mo:6,h:3})],["🙄 Ignore it","",()=>say(["Silence for two days.","Two days of silence."],{rel:-15,mo:-6})]]},
/* GOALS */
agent:{kind:"goal",when:()=>(goal("japa")||!!G.deg)&&!G.visa&&adult(),cd:25,t:"✈️ \"Canada visa in 2 weeks\"",d:()=>T(["Agent: \"Pay "+N(500000)+", I go arrange Canada visa in two weeks. 100% guaranteed.\"","An agent: \"Pay "+N(500000)+" and I'll arrange a Canada visa in two weeks. 100% guaranteed.\""]),
 o:()=>[["💸 Pay the agent","Needs "+N(500000),()=>{if(!has(500000))return T(["You no get am.","You don't have it."]);later("agentEnd",R(8,12));return say(["Agent: \"Relax, e don do!\"","The agent: \"Relax, it's done!\""],{c:-500000})}],["🔎 Check the embassy website first","",()=>say(["Real visa no dey work like that. Na scam! You save "+N(500000)+".","Real visas don't work like that. It's a scam! You saved "+N(500000)+"."],{sm:2,mo:4})],["🙅🏾 Ignore","",()=>say(["You face your own.","You mind your business."],{})]]},
agentEnd:{follow:1,t:"✈️ The agent…",d:()=>T(["Agent number don stop to dey go. Office empty. Na 419.","The agent's number no longer connects. The office is empty. It was a scam."]),o:()=>[["😭 Ah!","",()=>fx({mo:-20,st:15}).replace("<br>","")]]},
order:{kind:"goal",when:()=>(G.shop||0)>=1&&has(20000),cd:9,t:"📦 Big order for your business",d:()=>T(["Customer want big order for wedding. You go need "+N(20000)+" for materials first.","A customer wants a big order for a wedding. You'll need "+N(20000)+" for materials first."]),
 o:()=>[["✅ Take the order","",()=>{later("orderEnd",R(2,4));return say(["You don start work.","You've started work."],{c:-20000,en:-8})}],["🙅🏾 Too big for now","",()=>say(["Another person collect am.","Someone else took it."],{})]]},
orderEnd:{follow:1,t:"📦 Delivery day",d:e=>Math.random()<.8?(e.ok=1,T(["Customer happy well well. E pay complete!","The customer is delighted and paid in full!"])):(e.ok=0,T(["Customer say \"next week\" for the balance… again.","The customer says \"next week\" for the balance… again."])),
 o:e=>[[e.ok?"💰 Collect "+N(48000):"😤 Collect "+N(24000),"",()=>fx(e.ok?{c:48000,rep:5,mo:10}:{c:24000,st:8,mo:-3}).replace("<br>","")]]},
double:{kind:"goal",when:()=>has(20000)&&adult(),cd:15,t:"💹 \"Double your money in 30 days\"",d:()=>T(["Your friend: \"Join this scheme. Put "+N(20000)+", collect "+N(40000)+" next month.\"","A friend: \"Join this scheme. Put in "+N(20000)+", get "+N(40000)+" next month.\""]),
 o:()=>[["💸 Put in "+N(20000),"",()=>{later("doubleEnd",R(7,10));return say(["Dem add you to DamaniChat group. Plenty testimonies.","They added you to a DamaniChat group full of testimonies."],{c:-20000})}],["🧠 \"If e too good…\"","",()=>say(["You no gree. Wise.","You said no. Wise."],{sm:1})]]},
doubleEnd:{follow:1,t:"💹 The scheme…",d:e=>Math.random()<.2?(e.ok=1,T(["Dem pay you! (This time.)","They paid you! (This time.)"])):(e.ok=0,T(["The DamaniChat group don disappear. Ponzi don crash.","The DamaniChat group has vanished. The Ponzi crashed."])),
 o:e=>[[e.ok?"😮 Wow":"😭 My money!","",()=>fx(e.ok?{c:40000,mo:8}:{mo:-12,st:10}).replace("<br>","")]]}
};
/* the old wake-up events, kept in the morning pool */
function legacy(){return (typeof EV!=="undefined"?EV:[]).map((e,i)=>({id:"old"+i,kind:"morning",t:e.t,d:()=>e.d,o:()=>e.o,when:e.w||(()=>true),cd:5}))}

/* ---------- engine ---------- */
function st(){if(!G.ev)G.ev={q:[],last:{},n:{},nx:G.t+CFG.firstAfter};const s=G.ev;s.q=s.q||[];s.last=s.last||{};s.n=s.n||{};if(s.nx==null)s.nx=G.t+CFG.firstAfter;return s}
function free(){if(!G||G.sel||G.end||G.sleeping||G.trip)return false;if(typeof cur!=="undefined"&&cur)return false;if(typeof Q!=="undefined"&&Q.length)return false;
 if(typeof ACTV!=="undefined"&&ACTV)return false;if(typeof QZ!=="undefined"&&QZ)return false;if(typeof MG!=="undefined"&&MG)return false;if(typeof RS!=="undefined"&&RS.st)return false;
 if(typeof WARD!=="undefined"&&WARD.on)return false;if(typeof SOC!=="undefined"&&SOC.CV)return false;if(typeof TRANS!=="undefined"&&TRANS.trip)return false;if(typeof NEEDS!=="undefined"&&NEEDS.snacking)return false;return true}
const pool=morning=>{const s=st(),d=day();return Object.keys(E).map(id=>Object.assign({id},E[id])).concat(morning?legacy():[]).filter(e=>!e.follow&&(morning||e.kind!=="morning")&&(s.last[e.id]==null||d-s.last[e.id]>=(e.cd||CFG.cdDefault))&&(()=>{try{return e.when()}catch(x){return false}})())};
/* show one event as a pop-up; its choices return the result text shown after */
function show(id,data){const e=E[id]||legacy().find(x=>x.id===id);if(!e)return false;const s=st();s.last[id]=day();
 data=data||{};let d;try{d=typeof e.d==="function"?e.d(data):T(e.d)}catch(x){return false}const o=(typeof e.o==="function"?e.o(data):e.o).map(a=>a.length>=3&&a[2]?[a[0],a[1]||"",()=>{const r=a[2]();return r}]:a);
 Q.push({t:e.t,d,o,pop:1,raw:1});if(!cur&&typeof nextQ==="function")nextQ();try{if(typeof bubClear==="function"&&typeof pl!=="undefined"){bubClear();const b=bubble(pl,T(["Ehn? Wetin be this…","Hmm, what's this…"]));b.until=performance.now()+2500}}catch(x){}return true}
let lastCheck=0;
function tick(){const now=performance.now();if(now-lastCheck<1000)return;lastCheck=now;if(!G||G.sel||G.end)return;const s=st(),h=hr(),d=day();
 if(!free())return;
 /* follow-ups first, whenever they're due (7am–11pm) */
 if(h>=CFG.from&&h<23){const i=s.q.findIndex(f=>f.at<=G.t);if(i>=0){const f=s.q.splice(i,1)[0];show(f.id,f.data);s.nx=Math.max(s.nx,G.t+CFG.gapMin);return}}
 if(G.t<s.nx||h<CFG.from||h>=CFG.to)return;
 if((s.n[d]||0)>=CFG.perDay){s.nx=(d+1)*1440+CFG.from*60+R(30,180);return}
 const c=pool(false);s.nx=G.t+R(CFG.nextMin,CFG.nextMax);if(!c.length)return;
 const e=c[Math.floor(Math.random()*c.length)];if(show(e.id)){s.n[d]=(s.n[d]||0)+1;for(const k in s.n)if(+k<d-3)delete s.n[k]}}
/* on waking (replaces the old maybeEvent) */
function morning(){const s=st();if(Math.random()>CFG.morningChance)return;const c=pool(true).filter(e=>e.kind==="morning"||Math.random()<.3);if(!c.length)return;const e=c[Math.floor(Math.random()*c.length)];
 const ev=E[e.id]||e;s.last[e.id]=day();let d;try{d=typeof ev.d==="function"?ev.d({}):T(ev.d)}catch(x){return}Q.push({t:ev.t,d,o:typeof ev.o==="function"?ev.o({}):ev.o,pop:1,raw:1})}
return{CFG,E,tick,morning,show,fire:id=>show(id),list:()=>Object.keys(E),pending:()=>st().q.slice(),pool:m=>pool(!!m).map(e=>e.id)}})();

/* Naija Hustle — central needs engine (Phase 2, Stage A)
   One place owns every time-based change to the personal needs. It watches the game clock (G.t, in game
   minutes) and charges exactly the game time that has passed since it last ran, whatever moved the clock:
   walking, a fast-forwarded activity, a menu option that skips hours, a bus ride or a night's sleep.
   Nothing here uses real-world time, so pausing, menus and closing the game cost nothing.

   Stored fields (kept from older saves so nothing is reset):
     G.fd  → shown as "Energy"  (nourishment from food; was "Food")
     G.en  → shown as "Sleep"   (how rested you are; was "Energy")
     G.th  → "Thirst"           (new: 100 = fully hydrated)
     G.hy  → "Hygiene",  G.mo → "Mood",  G.sm → "Smarts"
     G.nt  → the game minute the engine last charged up to
*/
const NEEDS=(()=>{
const CFG={
 rate:{fd:1.4,hy:.9,th:1.9,en:2.2,bl:1.3}, /* Dec 23: owner spent 20 of 25 minutes refilling needs, so ~45% slower (was fd 2.5, hy 1.5, th 3.5, en 3, bl 2.1) */   /* points lost per in-game hour while awake. Slowed after play-testing:
                                               a full night's Sleep now lasts the whole day (100 at 6am → about 50 at 10pm),
                                               two or three meals a day keep Energy up, a sachet of water covers ~7 hours */
 asleep:{fd:.4,hy:.3,th:.4},                /* share of that rate while asleep */
 sleepGain:12.5,                            /* Sleep regained per hour asleep (8 hours ≈ full) */
 late:1.5,                                  /* staying up 11pm–5am tires you faster */
 heat:{th:1.3,hy:1.4,from:11,to:17},        /* outdoors in the midday heat (there is no weather system yet) */
 work:{th:.1,max:6},                       /* demanding activities: extra thirst per point of Sleep they cost */
 act:.45,                                   /* activities' own Energy/Sleep costs are softened to 60% */
 snack:{drink:2.6,eat:3.4},                 /* seconds the drink or snack takes, eaten from the bag */
 rest:{gain:3,cap:75},                      /* sitting down or riding a bus: Sleep stops falling and slowly comes back, up to 75 */
 mood:{low:25,perNeed:1,cap:3,settle:.3},   /* mood only sinks when needs are poor; drifts down slowly above 60 */
 stress:{low:15,need:3.3,broke:.8,happy:.7},
 health:{empty:4.7,stress:1.1},
 maxSkip:3*1440,                            /* ignore anything bigger than 3 game days (corrupt clock) */
 mulCap:2                                   /* bounded: several bad conditions never more than double a rate */
};
const KEYS=[["fd","Energy","⚡"],["hy","Hygiene","🧼"],["th","Thirst","💧"],["en","Sleep","🛌"],["mo","Mood","🙂"],["sm","Smarts","🧠"]];
/* hydration per item; only drinks that already exist in the game */
const HYD={water:25,tap:20,bottle:25,malt:25,zobo:30,juice:25,kunu:30,wmelon:12,orange:6,cucumber:6,pine:6,tea:20,coconut:35,zb:30};
const cl=v=>Math.max(0,Math.min(100,v));
function migrate(){if(G.th==null||isNaN(G.th))G.th=80;if(G.hy==null)G.hy=70;if(G.nt==null||isNaN(G.nt)||G.nt>G.t)G.nt=G.t;G.nv=1;
 if(typeof BATH!=="undefined"&&BATH.CFG)BATH.CFG.sleepLoss=0} /* the night's hygiene loss now comes from the engine */
const hot=()=>{const h=(G.t%1440)/60;return MODE==="out"&&h>=CFG.heat.from&&h<CFG.heat.to};
/* resting: seated indoors (not studying or working), or riding inside a bus, keke or taxi */
const resting=()=>{try{if(typeof TRANS!=="undefined"&&TRANS.trip&&["in","depart","journey"].includes(TRANS.trip.ph))return "ride";
 if(MODE!=="out"&&typeof PI!=="undefined"&&PI.sit&&PI.sd){const l=typeof ACTV!=="undefined"&&ACTV&&ACTV.d&&ACTV.d.label||"";if(!/Stud|Work|Cook|Lecture|Exam|Typing|Shift/i.test(l))return "sit"}}catch(e){}return ""};
const bathing=()=>typeof ACTV!=="undefined"&&ACTV&&/Shower|Brush|Wash|bath/i.test(ACTV.d&&ACTV.d.label||"");
/* charge `mins` game minutes. asleep: sleeping rates */
function charge(mins,asleep){if(!(mins>0))return;mins=Math.min(mins,CFG.maxSkip);const h=mins/60,R=CFG.rate,hr0=(G.t%1440)/60,late=hr0>=23||hr0<5;
 const s=k=>asleep?CFG.asleep[k]:1,heat=!asleep&&mins<=30&&hot(); /* big clock jumps happen off-screen, so no midday-heat guess for them */
 G.fd=cl(G.fd-R.fd*h*s("fd"));
 G.th=cl(G.th-R.th*h*s("th")*(heat?CFG.heat.th:1)*(G.A&&G.A.water?.9:1));
 if(!bathing())G.hy=cl(G.hy-R.hy*h*s("hy")*(heat?CFG.heat.hy:1)*(G.freshT>G.t?.6:1)); /* soap or deodorant: fresh longer */
 if(!asleep&&G.bl!=null)G.bl=cl(G.bl-R.bl*h);
 if(asleep)G.en=cl(G.en+CFG.sleepGain*h);
 else if(resting()){if(G.en<CFG.rest.cap)G.en=Math.min(CFG.rest.cap,G.en+CFG.rest.gain*h)}
 else{let m=(late?CFG.late:1)*(G.fd<=0?1.5:1)*(G.hp<30?1.3:1);m=Math.min(CFG.mulCap,m)*(1-(G.fit||0)/250);G.en=cl(G.en-R.en*h*m);
  if(late&&G.en<20&&!G.lowWarn){G.lowWarn=1;if(typeof toast==="function")toast("😴 Your Sleep is running out. Go home and sleep before you collapse.")}if(G.en>30)G.lowWarn=0}
 /* mood: only poor needs pull it down; a gentle settle above 60 so it is not stuck at 100 */
 const M=CFG.mood,lows=[G.fd,G.th,G.en,G.hy].filter(v=>v<M.low).length;
 G.mo=cl(G.mo-h*(Math.min(M.cap,lows*M.perNeed)*(G.st>75?1.5:1)+(G.mo>60?M.settle:0))*(G.wed?.7:1));
 const S=CFG.stress,poor=G.fd<S.low||G.en<S.low||G.th<S.low;
 G.st=cl((G.st||0)+h*((poor?S.need:0)+(G.cash<3000?S.broke:0)-(G.mo>70?S.happy:0)));
 if(!asleep)G.hp=cl((G.hp==null?100:G.hp)-h*((G.fd<=0||G.en<=0||G.th<=0?CFG.health.empty:0)+(G.st>85?CFG.health.stress:0)))}
/* every frame: charge whatever game time has passed since last time, exactly once */
function tick(){if(!G||G.sel||G.end)return;migrate();const d=G.t-G.nt;if(d<=0){G.nt=G.t;return}charge(d,!!G.sleeping);G.nt=G.t}
/* bring the engine up to date now (call before something jumps the clock with its own rules) */
function sync(){tick()}
/* a clock jump spent asleep (sleep() moves G.t straight to morning) */
function sleptTo(t0){migrate();if(G.t>t0){charge(G.t-t0,true)}G.nt=G.t}
/* an activity that skips hours and also lists its own Food/Energy cost: its cost is the total for that time,
   so only the part above the ordinary hourly drain is added (no double charge). Adds hydration and the
   extra thirst of demanding work. Returns a copy for use(). */
function adjust(o){if(!o)return o;const r=Object.assign({},o),t=(o.t||0)+(o.el||0); /* el: hours that already passed on screen (a physical activity) */
 if((o.f||0)<0)r.f=Math.min(0,o.f*CFG.act+CFG.rate.fd*t);if((o.e||0)<0)r.e=Math.min(0,o.e*CFG.act+CFG.rate.en*t);
 let th=o.th||0;if(t>0&&((o.e||0)<0||(o.fit||0)>0))th-=Math.min(CFG.work.max,Math.max(0,-(o.e||0))*CFG.work.th+(o.fit||0)*2);r.th=th;return r}
function drink(o){if(o&&o.th>0){G.th=cl((G.th==null?80:G.th)+o.th)}}
function applyTh(r){if(r&&r.th)G.th=cl((G.th==null?80:G.th)+r.th)}
const band=v=>v>=70?"ok":v>=40?"md":v>=20?"or":"lo";
/* ---------- the bag: water and snacks you carry when you go out ---------- */
const TT=p=>typeof SOC!=="undefined"?SOC.t(p):p[1];
const isDrink=k=>FOODS[k]&&FOODS[k].kind==="bottle";
const isSnack=k=>FOODS[k]&&(FOODS[k].kind==="fruit"||FOODS[k].kind==="bread");
function bag(){if(!G.bag)G.bag={};return G.bag}
function bagCount(f){const b=bag();return Object.keys(b).filter(k=>b[k]>0&&f(k)).reduce((a,k)=>a+b[k],0)}
function bagText(){const b=bag(),ks=Object.keys(b).filter(k=>b[k]>0&&FOODS[k]);return ks.length?ks.map(k=>FOODS[k].e+" "+FOODS[k].n+" ×"+b[k]).join(", "):"Empty"}
function pick(f,pref){const inv=G.inv||{};return pref.find(k=>(inv[k]||0)>0&&f(k))||Object.keys(inv).find(k=>(inv[k]||0)>0&&f(k)&&!FOODS[k].free)}
/* pack: 2 drinks and 1 snack (from your kitchen; a free bottle of water from the tap when you have none) */
function pack(){const b=bag(),inv=G.inv||{},got=[];
 let need=Math.max(0,2-bagCount(isDrink));while(need>0){const k=pick(isDrink,["water","zobo","juice","malt"]);if(k){inv[k]--;b[k]=(b[k]||0)+1;got.push(FOODS[k].n)}else{b.bottle=(b.bottle||0)+1;got.push("bottle of tap water (free)")}need--}
 if(bagCount(isSnack)<1){const k=pick(isSnack,["bread","banana","gnut","orange","mango","cucumber","agbalumo","pawpaw","avocado","pine","wmelon"]);if(k){inv[k]--;b[k]=(b[k]||0)+1;got.push(FOODS[k].n)}}
 return got}
/* walking out of the front door with nothing in the bag: a reminder first */
/* after: what to do once the player has decided (default: step out of the front door) */
function door(after){if(!G||MODE!=="home"||G.trip)return false;const out=after||(()=>exitInt());const d=bagCount(isDrink)>0,s=bagCount(isSnack)>0||!pick(isSnack,["bread"]);if(d&&s)return false; /* no reminder just for a snack you have none of at home */if(G.bagSkip===Math.floor(G.t/1440))return false;
 const famOn=typeof FAMILY!=="undefined"&&FAMILY.on(),par=((G.look||{}).par===2)?"Papa":"Mama";
 const line=famOn?par+": “"+TT(["Where you dey go like that? Carry water and something to chop o! Lagos sun no dey smile.","Where are you off to? Take some water and a snack, the sun is hot out there."])+"”"
  :TT(["Omo, make I carry water and small snack before I comot.","Let me take some water and a snack before I head out."]);
 const snackHome=pick(isSnack,["bread","banana","gnut","orange"]);
 try{bubClear();(window.bubFor?window.bubFor(pl,TT(["My bag… wetin I carry?","Have I got everything?"]),(3500)/1000):bubble(pl,TT(["My bag… wetin I carry?","Have I got everything?"])))}catch(e){}
 const V={t:"🎒 Before you go out",raw:1,d:line+"<br><small>In your bag: "+bagText()+(snackHome?"":"<br>No snacks at home. Hawkers and the supermarket sell bread, fruit and groundnuts.")+"</small>",
  o:[["🎒 Pack water"+(snackHome?" and a snack":"")+", then go","2 drinks"+(snackHome?" and 1 snack":"")+" from your kitchen · tap water is free",()=>{const g=pack();cur=null;draw();out();toast("🎒 Packed: "+(g.length?g.join(", "):"nothing new")+". Open Inventory to eat or drink.");return null}],
   ["🚶 Go out without them","",()=>{cur=null;draw();out();return null}],
   ["🔕 Don't remind me today","",()=>{G.bagSkip=Math.floor(G.t/1440);cur=null;draw();out();return null}],
   ["🏠 Stay inside","",()=>{cur=null;draw();return null}]]};cur={fn:()=>V};G.pm="";draw();return true}
/* eat or drink from the bag, anywhere: stop, lift it to the mouth, then the meter goes up */
let SN=null;
function consume(k){const b=bag(),F=FOODS[k];if(!F||!(b[k]>0))return "That's not in your bag.";if(SN)return "You're already eating.";if(typeof ACTV!=="undefined"&&ACTV)return "Finish what you're doing first.";
 const drink=isDrink(k),dur=drink?CFG.snack.drink:CFG.snack.eat;SN={k,t0:performance.now()/1000,dur,drink};SN.prop=holdProp(drink,k);hookPose();
 try{bubClear();(window.bubFor?window.bubFor(pl,drink?TT(["Make I drink small water…","Just a quick drink…"]):TT(["Make I chop small…","A quick snack…"]),(dur*1000)/1000):bubble(pl,drink?TT(["Make I drink small water…","Just a quick drink…"]):TT(["Make I chop small…","A quick snack…"])))}catch(e){}
 setTimeout(()=>{if(!SN||SN.k!==k)return;b[k]--;if(b[k]<=0)delete b[k];const th=HYD[k]||0;use({f:F.f||0,mo:F.mo||0,hp:F.hp||0,th,t:drink?.05:.1});
  dropProp();toast("✅ "+(drink?"You drank the ":"You ate the ")+F.n.toLowerCase()+" from your bag."+(F.f?" Energy +"+F.f+".":"")+(th?" Thirst +"+th+".":""));SN=null;if(typeof draw==="function")draw()},dur*1000);return null}
/* hand-to-mouth pose, blended in over the walk/stand animation */
let hooked=false;function hookPose(){if(hooked||typeof studyOverlay!=="function")return;hooked=true;const base=studyOverlay;
 window.studyOverlay=t=>{if(SN){if(SN.prop){try{if(!SN.prop.g.parent||SN.prop.g.parent!==INT[MODE].sc){dropProp()}else{const h=handPos("hR"),ry=pl.ang||0;SN.prop.g.position.set(h.x+Math.sin(ry)*.03,h.y-.1,h.z+Math.cos(ry)*.03);SN.prop.g.rotation.set(0,ry,0)}}catch(e){}}const q=Math.min(1,(t-SN.t0)/SN.dur),up=q<.2?q/.2:q>.85?(1-q)/.15:1,sip=Math.sin(t*6)*.06*up;return{aR:-.15-.4*up,eR:-.3-1.8*up+sip,oR:-.28*up,hd:(SN.drink?-.22:.05)*up}}return base(t)}}
function bagOpts(){const b=bag(),ks=Object.keys(b).filter(k=>b[k]>0&&FOODS[k]);return ks.map(k=>{const F=FOODS[k],dr=isDrink(k),th=HYD[k]||0;
 return[F.e+(dr?" Drink ":" Eat ")+F.n.toLowerCase()+" ×"+b[k],(F.f?"Energy +"+F.f:"")+(F.f&&th?" · ":"")+(th?"Thirst +"+th:""),()=>{cur=null;draw();const e=consume(k);if(e)toast(e);return null}]})}
/* a cup/bottle or a snack in your right hand while you eat or drink (indoors, where props can be placed) */
function holdProp(drink,k){try{if(typeof foodProp!=="function"||!INT[MODE]||!INT[MODE].sc)return null;const F=k&&FOODS[k]||{kind:drink?"bottle":"bread",col:drink?0x7a1030:0xd99a50};const P=foodProp(F);if(P.lift)P.lift.visible=false;return P}catch(e){return null}}
function dropProp(){if(SN&&SN.prop){SN.prop.rm();SN.prop=null}}
/* show eating or drinking (hand to mouth) for food bought and eaten on the spot: same pose as the bag snack */
function mimic(drink){if(SN)return;const dur=drink?CFG.snack.drink:CFG.snack.eat;SN={k:"_",t0:performance.now()/1000,dur,drink};SN.prop=holdProp(drink);hookPose();try{bubClear();(window.bubFor?window.bubFor(pl,drink?"🥤":"😋",(dur*1000)/1000):bubble(pl,drink?"🥤":"😋"))}catch(e){}setTimeout(()=>{if(SN&&SN.k==="_"){dropProp();SN=null}},dur*1000)}
return{mimic,CFG,KEYS,HYD,tick,sync,sleptTo,adjust,applyTh,drink,band,migrate,charge,resting,door,pack,bag,bagText,bagOpts,consume,get snacking(){return !!SN}}})();

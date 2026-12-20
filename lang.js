/* =====================================================================
   Naija Hustle — lang.js
   The player picks Pidgin, English or a mix at character creation.
   - Conversations (social.js) are written in both and follow G.lang.
   - The game's own messages are mostly mixed already; this file rewrites
     the Pidgin bits into English for "English", and common English
     messages into Pidgin for "Pidgin". "Mix" shows them as written.
   Buttons and menu names stay in English in every mode.
   ===================================================================== */
const LANG=(()=>{
const PG2EN={
 "Body don rest.":"Your body is rested.","Soft mattress and the standing fan dey blow.":"Soft mattress, and the standing fan is blowing.",
 "Everybody dey congratulate am.":"Everybody is congratulating them.","Neighbours dey look you.":"The neighbours are staring.",
 "Your house don finish!":"Your house is finished!","Owambe don burst!":"The party is in full swing!","“You sabi!”":"“You know me so well!”",
 "Mama asked when you go bring wife/husband home.":"Mama asked when you'll bring a wife or husband home.",
 "“You don lean o! Sit down chop.”":"“You've lost weight! Sit down and eat.”","“You will not lack, my pikin.”":"“You will not lack, my child.”",
 "“This one na correct pikin!”":"“This is a good child!”","“My pikin, how you dey? You don chop?”":"“My child, how are you? Have you eaten?”",
 "“Use of English na compulsory o!”":"“Use of English is compulsory!”","You fit read Medicine!":"You can study Medicine!",
 "E no reach. Read more and try next year.":"Not enough. Study more and try next year.","Your hand dey pain you.":"Your hand hurts.",
 "“Read it well. Everything wey I go set dey inside.”":"“Read it well. Everything I'll set is in there.”",
 "“Make sure you read o. Money no dey grow for tree.”":"“Make sure you study. Money doesn't grow on trees.”",
 "Plenty billionaires dropped out too sha.":"Plenty of billionaires dropped out too, though.","“Abeg, pay at reception first.”":"“Please pay at reception first.”",
 "“Chest don swell!”":"“Your chest is getting bigger!”","All the wahala don comot.":"All the stress is gone.",
 "“You dey inside already. Enjoy yourself!”":"“You're already inside. Enjoy yourself!”","“Entry na ":"“Entry is ","“Oya, enter!”":"“Go on in!”",
 "“Wetin you dey drink tonight?”":"“What are you drinking tonight?”","Somebody told a story wey nobody believe.":"Somebody told a story nobody believed.",
 "Wetin you go like?”":"What would you like?”","we no go charge you today.”":"we won't charge you today.”",
 "“Your basket empty o. Go pick something first.”":"“Your basket is empty. Pick something first.”",
 "“Network no go through. Abeg try again or pay cash.”":"“The network isn't going through. Please try again or pay cash.”",
 "E still dey hot.":"It still works well.","(when light dey)":"(when there's power)"," don land.":" has landed.",
 "“Know somebody wey know somebody.”":"“Know somebody who knows somebody.”","“I go call the MD. Na my classmate.”":"“I'll call the MD. He was my classmate.”",
 "Market don close.":"The market is closed.","Oga nodded small.":"Oga nodded a little.","Your shop dey here.":"Your shop is here.",
 "“We dey hear you!”":"“We hear you!”","Respect don increase.":"Your respect has grown.","“Okay, okay, we go fix am.”":"“Okay, okay, we'll fix it.”",
 "Uncle dey call":"Uncle is calling","Na emergency!”":"It's an emergency!”","I go pay back.”":"I'll pay you back.”","Uncle, e no dey o":"Sorry Uncle, I don't have it",
 "E go double in one week, guaranteed!”":"It will double in one week, guaranteed!”",
 "The app don disappear. Na scam. Your friend no dey pick call again.":"The app has disappeared. It was a scam. Your friend no longer picks up.",
 "Abeg, I no dey do MMM":"No thanks, I don't do Ponzi schemes","Danfo fares don double.":"Bus fares have doubled.","Your legs don become taxi.":"Your legs are your taxi now.",
 "“My pikin don grow!”":"“My child has grown!”","Na wa o":"Wow","People dey hail you.":"People are cheering you.","Dollar don rise!":"The dollar has risen!",
 "Cock don crow: new day, new hustle.":"The cock has crowed: new day, new hustle.","NEPA don take light again.":"The power is out again.","NEPA don take light":"The power is out",
 "You don japa!":"You've moved abroad!","“So wetin you wan do with your life?”":"“So what do you want to do with your life?”",
 "Neighbours dey knock door to taste.":"The neighbours are knocking to taste it.","E sweet pass Mama Put own!":"It's better than Mama Put's!",
 "Small small, the knowledge dey enter.":"Little by little, it's sinking in.","Simple but e do am.":"Simple, but it works.","Sorry o":"Sorry","Welcome o!":"Welcome!",
 "Abeg go hustle first.":"Go and earn some first.","Oga says, “You don try.":"Oga says, “Well done.",".” Salary don increase!":".” Your salary has gone up!",
 "You slept small.":"You had a short sleep.","NEPA took light, so the gen is running.":"The power is out, so the generator is running.",
 "“You dey late! Resume between 8am and 12 noon.”":"“You're late! Resume between 8am and 12 noon.”","“Customer, abeg reduce small.”":"“Customer, please reduce the price a little.”",
 "Customers dey come!":"Customers are coming!","“Serve me small more. Market no good this year.”":"“Serve me a little longer. The market isn't good this year.”",
 "“You go serve me well. No dulling!”":"“You'll serve me well. No slacking!”","“This one don dey big o!”":"“This one is getting big!”",
 "Zobo with ginger. E sweet!":"Zobo with ginger. Delicious!","Fruit juice. Healthy small.":"Fruit juice. A little healthy.",
 "Una gist sweet well well.":"You really hit it off.","Una talked politics":"You talked politics","Your friends dragged you about your shoes.":"Your friends teased you about your shoes."};
const EN2PG={
 "You're too tired. Eat or sleep first.":"Body don tire. Go chop or sleep first.","You don't have enough cash.":"Money no reach.",
 "You slept well.":"You sleep well well.","Cancelled. Nothing was eaten or used.":"You cancel am. Nothing waste.",
 "Cancelled. Nothing was used.":"You cancel am. Nothing waste.","Cancelled. Nothing was paid.":"You cancel am. You no pay anything.",
 "You ate the takeaway at the table. Still sweet!":"You chop the takeaway for table. E still sweet!","and ate well.":"and chop well well.",
 "Lovely dinner with":"Sweet dinner with","Stress is high. Sleep, rest, eat well or gist with friends.":"Stress don high. Sleep, rest, chop well or gist with your people.",
 "Your health is low. Eat proper food, sleep and avoid overworking.":"Your body no strong. Chop correct food, sleep, no overwork yourself.",
 "Can't get there. Something is in the way.":"You no fit pass there. Something block road.","Can't get to them from here.":"You no fit reach them from here.",
 "You closed your books.":"You close your book.","You cooked ":"You cook ","ate well at your place.":"chop well for your house.",
 "is coming to your house. Go home and serve food from your fridge.":"dey come your house. Go house, serve am food from fridge.",
 "will meet you at the Restaurant until tomorrow night.":"go meet you for Restaurant till tomorrow night.",
 "is now your":"don become your","You fell sick and spent the morning at the clinic.":"Sickness catch you, you spend the morning for clinic.",
 "Rest and eat well.":"Rest and chop well.","Good gist with":"Sweet gist with","You collapsed from tiredness.":"Tiredness knock you down.",
 "Neighbours carried you home.":"Neighbours carry you go house.","You changed your mind. Nothing was cooked.":"You change mind. You no cook anything."};
function rx(map){const ks=Object.keys(map).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));return ks.length?new RegExp(ks.join("|"),"g"):null}
const R1=rx(PG2EN),R2=rx(EN2PG);
function cur(){return(typeof G!=="undefined"&&G.lang)||"mix"}
/* "danfo" is a Lagos (and Ibadan) word: other cities get their own word for the minibus
   (owner, Dec 20; to be checked locally): Kano "Sharon" (VW Sharon minivans), Enugu "shuttle", Abuja and PH "bus". */
const BUSW={kano:"Sharon",enugu:"shuttle",abuja:"bus",ph:"bus"};
function busWord(s){const g=typeof G!=="undefined"&&G?G.rg:null,w=BUSW[g];if(!w||s.indexOf("anfo")<0)return s;
 return s.replace(/\b([Dd])anfo(s?)\b(?! Dey Go)/g,(m,d,pl)=>(w==="Sharon"||d==="D"?w[0].toUpperCase()+w.slice(1):w)+(pl?"s":""))}
function tr0(s){if(!s||typeof s!=="string")return s;const l=cur();if(l==="en")return s.replace(R1,m=>PG2EN[m]);if(l==="pg")return s.replace(R2,m=>EN2PG[m]);return s}
function tr(s){const r=tr0(s);return typeof r==="string"?busWord(r):r}
const NAMES={pg:"Pidgin",en:"English",mix:"Mix of both"};
return{tr,NAMES,cur};
})();

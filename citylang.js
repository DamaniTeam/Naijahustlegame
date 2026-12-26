/* =====================================================================
   Naija Hustle — citylang.js (CL)
   Each city sounds like itself:
   - Kano: family and street people speak Hausa (with the English meaning after it)
   - Enugu: Igbo · Ibadan: Yoruba
   - Port Harcourt: Pidgin + English with some PH street slang · Abuja: Pidgin + English
   - Lagos: unchanged (the player's English / Pidgin / Mix choice)
   Family lines follow your HOME city (even while visiting elsewhere); street people,
   hawkers and new friends follow the city you are IN.
   Lines are matched on their English text, so the game's logic is untouched.
   The Hausa, Igbo and Yoruba lines were written from general knowledge, not checked by a
   native speaker yet. G.loc===0 turns the local language off (English/Pidgin only).
   ===================================================================== */
const CL=(()=>{
const LOC={kano:"ha",enugu:"ig",ibadan:"yo"};
const homeRg=()=>G.away&&G.away.rg||G.rg,on=()=>typeof G!=="undefined"&&G&&G.loc!==0;
function L(where){if(!on())return null;return LOC[where==="here"?G.rg:homeRg()]||null}
const fem=()=>!!(G.look&&G.look.fem);
/* a value is "text" or [maleText, femaleText] (Hausa changes with who you talk to) */
const pick=v=>Array.isArray(v)?v[fem()?1:0]:v;
const G1=(loc,en)=>loc+" ("+en+")";
/* ---- family (home city) ---- */
const FAM={
"You're back? Welcome home.":{ha:["Sannu da zuwa! Ka dawo?","Sannu da zuwa! Kin dawo?"],ig:"Nnọọ! Ị lọtala?",yo:"Kú àbọ̀! O ti dé?"},
"Where have you been all this while?":{ha:["Ina ka je tun ɗazu?","Ina kika je tun ɗazu?"],ig:"Ebee ka ị nọ kemgbe?",yo:"Níbo lo wà látàárọ̀?"},
"Done eating? Eating is all you know. Go and read your books!":{ha:["Ka gama ci? Cin abinci kawai ka iya! Je ka karanta littafinka!","Kin gama ci? Cin abinci kawai kika iya! Je ki karanta littafinki!"],ig:"I richaala nri? Ọ bụ naanị iri nri ka ị ma! Gaa gụọ akwụkwọ gị!",yo:"O ti jẹun tán? Jíjẹ nìkan lo mọ̀! Lọ ka ìwé rẹ!"},
"Good! That's it. Read well.":{ha:["Yauwa! Haka ake so. Ka karanta sosai.","Yauwa! Haka ake so. Ki karanta sosai."],ig:"Ọ dị mma! Otú a ka ọ dị. Gụọ nke ọma.",yo:"Ó dáa! Bẹ́ẹ̀ ni. Kà á dáadáa."},
"Welcome, my child. Make yourself at home.":{ha:"Maraba da zuwa. Ku huta.",ig:"Nnọọ, nwa m. Mee ka ọ dị gị ka ụlọ gị.",yo:"Ẹ kú àbọ̀, ọmọ mi. Ẹ fọkàn balẹ̀."},
"“What's up”? Is that how you greet an elder? Get out of my house!":{ha:"Haka ake gaida babba? Fita daga gidana!",ig:"Otú a ka a na-ekele okenye? Pụọ n'ụlọ m!",yo:"Ṣé bẹ́ẹ̀ ni wọ́n ń kí àgbà? Jáde kúrò nínú ilé mi!"},
"You've been on that phone all day. When will you read your books?":{ha:["Wayar kawai kake taɓawa yau duka. Yaushe za ka karanta littafinka?","Wayar kawai kike taɓawa yau duka. Yaushe za ki karanta littafinki?"],ig:"Ọ bụ naanị ekwentị ka ị na-eji ụbọchị niile. Olee mgbe ị ga-agụ akwụkwọ gị?",yo:"Fóònù nìkan lo ń tẹ̀ láti àárọ̀. Ìgbà wo lo máa ka ìwé rẹ?"},
"If you fail JAMB, you'll learn a trade under Oga Chukwudi!":{ha:["Idan ka faɗi JAMB, za ka koyi sana'a wurin Alhaji Musa!","Idan kin faɗi JAMB, za ki koyi sana'a wurin Hajiya Binta!"],ig:"Ọ bụrụ na ị daa JAMB, ị ga-amụ ọrụ aka n'aka Oga Chukwudi!",yo:"Tí o bá fìdí rẹmi nínú JAMB, wàá kọ́ṣẹ́ lọ́dọ̀ Bàbá Àdìó!"},
"Good, I saw you studying today. Keep it up.":{ha:["Madalla, na ga ka karanta yau. Ci gaba haka.","Madalla, na ga kin karanta yau. Ci gaba haka."],ig:"Ọ dị mma, ahụrụ m ka ị na-agụ akwụkwọ taa. Gaa n'ihu.",yo:"Ó dáa, mo rí i pé o kàwé lónìí. Máa bá a lọ."},
"My child is studying! God bless you.":{ha:["Ɗana yana karatu! Allah ya yi maka albarka.","'Yata tana karatu! Allah ya yi miki albarka."],ig:"Nwa m na-agụ akwụkwọ! Chukwu gọzie gị.",yo:"Ọmọ mi ń kàwé! Ọlọ́run á bùkún ẹ."},
"When will you get a job? Will you sit in my house forever?":{ha:["Yaushe za ka samu aiki? Za ka zauna a gidana har abada?","Yaushe za ki samu aiki? Za ki zauna a gidana har abada?"],ig:"Olee mgbe ị ga-enweta ọrụ? Ị ga-anọ n'ụlọ m ruo mgbe ebighi ebi?",yo:"Ìgbà wo lo máa ríṣẹ́? Ṣé wàá jókòó sílé mi títí láé?"},
"Your age mates are working in banks. What are you doing?":{ha:["Tsararrakinka suna aiki a banki. Kai kuma me kake yi?","Tsararrakinki suna aiki a banki. Ke kuma me kike yi?"],ig:"Ndị ọgbọ gị na-arụ ọrụ n'ụlọ akụ. Gịnị ka ị na-eme?",yo:"Àwọn ẹgbẹ́ rẹ ti ń ṣiṣẹ́ ní báǹkì. Kí lò ń ṣe?"},
"Our worker! Remember to contribute some money to the house.":{ha:["Ma'aikacinmu! Ka tuna ka kawo kuɗi gida.","Ma'aikaciyarmu! Ki tuna ki kawo kuɗi gida."],ig:"Onye ọrụ anyị! Cheta iweta ego n'ụlọ.",yo:"Òṣìṣẹ́ wa! Rántí láti mú owó wálé."},
"Work hard. That's how I built this house.":{ha:["Ka yi aiki tuƙuru. Haka na gina wannan gidan.","Ki yi aiki tuƙuru. Haka na gina wannan gidan."],ig:"Rụsie ọrụ ike. Otú a ka m si wuo ụlọ a.",yo:"Ṣiṣẹ́ kára. Bẹ́ẹ̀ ni mo ṣe kọ́ ilé yìí."},
"You're just waking up? The sun is already high!":{ha:["Yanzu ka tashi? Rana ta yi sama!","Yanzu kika tashi? Rana ta yi sama!"],ig:"Ọ bụ ugbu a ka i tetara? Anyanwụ akwụọla n'isi!",yo:"Ìsinsìnyí lo jí? Oòrùn ti gòkè!"},
"Power is out. Who left the TV on? Turn it off so the generator fuel lasts!":{ha:"Babu wuta. Wa ya bar talabijin a kunne? Kashe shi, kar man janareta ya ƙare!",ig:"Ọkụ agaala. Onye hapụrụ TV ka ọ na-agba? Gbanyụọ ya ka mmanụ jenereto ghara ịgwụ!",yo:"Iná ti lọ. Ta ló fi TV sílẹ̀? Pa á kí epo jẹnẹrétọ̀ má tán!"},
"Close that door! Mosquitoes will come in.":{ha:"Rufe ƙofar nan! Sauro zai shigo.",ig:"Mechie ọnụ ụzọ ahụ! Anwụnta ga-abata.",yo:"Ti ìlẹ̀kùn yẹn! Ẹ̀fọn máa wọlé."},
"When I was your age, I walked to school every morning.":{ha:"Lokacin ina sa'arka, ƙafa nake zuwa makaranta kowace safiya.",ig:"Mgbe m dị ka gị, m na-eji ụkwụ aga ụlọ akwụkwọ kwa ụtụtụ.",yo:"Nígbà tí mo wà ní ọjọ́ orí rẹ, ẹsẹ̀ ni mo fi ń lọ sí iléèwé láràárọ̀."},
"Who finished the bread I bought yesterday?":{ha:"Wa ya cinye burodin da na saya jiya?",ig:"Onye riri achịcha m zụtara ụnyaahụ?",yo:"Ta ló jẹ búrẹ́dì tí mo rà lánàá tán?"},
"Have you eaten? There's food in the pot.":{ha:["Ka ci abinci? Akwai abinci a tukunya.","Kin ci abinci? Akwai abinci a tukunya."],ig:"Ị riela nri? Nri dị n'ite.",yo:"Ṣé o ti jẹun? Oúnjẹ wà nínú ìkòkò."},
"Please lend me your phone for a bit.":{ha:["Don Allah ara min wayarka kaɗan.","Don Allah ara min wayarki kaɗan."],ig:"Biko nye m ekwentị gị obere oge.",yo:"Jọ̀ọ́, yá mi ní fóònù rẹ díẹ̀."},
"It's my turn on the TV!":{ha:"Lokacina ne na kallon talabijin!",ig:"Ọ bụ oge m ikiri TV!",yo:"Àsìkò tèmi ni láti wo TV!"},
"Again? I gave you money today! Money doesn't grow on trees.":{ha:["Kuma? Na ba ka kuɗi yau! Kuɗi ba ya fitowa a bishiya.","Kuma? Na ba ki kuɗi yau! Kuɗi ba ya fitowa a bishiya."],ig:"Ọzọ? Enyere m gị ego taa! Ego anaghị amị n'osisi.",yo:"Lẹ́ẹ̀kan sí i? Mo fún ẹ lówó lónìí! Owó kì í so lórí igi."},
"Again? You haven't paid back the last one!":{ha:["Kuma? Ba ka biya na farko ba!","Kuma? Ba ki biya na farko ba!"],ig:"Ọzọ? Ị kwụghachibeghị nke mbụ!",yo:"Lẹ́ẹ̀kan sí i? O ò tíì san tàkọ́kọ́ padà!"},
"Hmm. Things are tight. Go and read your books, we'll see.":{ha:["Hmm. Abubuwa sun yi tsanani. Je ka karanta littafinka, za mu gani.","Hmm. Abubuwa sun yi tsanani. Je ki karanta littafinki, za mu gani."],ig:"Hmm. Ihe siri ike. Gaa gụọ akwụkwọ gị, anyị ga-ahụ.",yo:"Hmm. Nǹkan le. Lọ ka ìwé rẹ, a máa rí i."},
"I don't have any. Only my transport money is left.":{ha:"Ba ni da shi. Kuɗin mota kawai ya rage min.",ig:"Enweghị m. Ọ bụ naanị ego ụgbọ m fọdụrụ.",yo:"Kò sí lọ́wọ́ mi. Owó ọkọ̀ mi nìkan ló kù."},
"You have a job now, have you forgotten? You should be giving me money!":{ha:["Kana da aiki yanzu, ka manta? Kai ya kamata ka ba ni kuɗi!","Kina da aiki yanzu, kin manta? Ke ya kamata ki ba ni kuɗi!"],ig:"Ị nwere ọrụ ugbu a, ị chefuola? Ọ bụ gị kwesịrị inye m ego!",yo:"O ti níṣẹ́ báyìí, ṣé o ti gbàgbé? Ìwọ ló yẹ kó máa fún mi lówó!"},
"Okay.":{ha:"To.",ig:"Ngwa.",yo:"Ó dáa."},
"There's food in the pot. Go and dish it, and wash the plate after!":{ha:["Akwai abinci a tukunya. Je ka zuba, ka wanke kwanon bayan haka!","Akwai abinci a tukunya. Je ki zuba, ki wanke kwanon bayan haka!"],ig:"Nri dị n'ite. Gaa kpụta ya, saa efere mgbe i richara!",yo:"Oúnjẹ wà nínú ìkòkò. Lọ bù ú, kí o fọ àwo lẹ́yìn náà!"},
"You've already eaten this meal! Wait till later.":{ha:["Ka riga ka ci wannan! Ka jira sai anjima.","Kin riga kin ci wannan! Ki jira sai anjima."],ig:"I riela nri a! Chere ruo mgbe ọzọ.",yo:"O ti jẹ oúnjẹ yìí tán! Dúró di ìgbà míì."},
"That's how a good child behaves. God bless you.":{ha:["Haka ɗa nagari yake yi. Allah ya yi maka albarka.","Haka 'ya ta gari take yi. Allah ya yi miki albarka."],ig:"Otú a ka ezigbo nwa na-akpa àgwà. Chukwu gọzie gị.",yo:"Bẹ́ẹ̀ ni ọmọ rere ń ṣe. Ọlọ́run á bùkún ẹ."},
"😂 You're crazy! Let's play Damani Football later.":{ha:"😂 Kai, ba ka da hankali! Mu buga Damani Football anjima.",ig:"😂 Isi na-ama gị! Ka anyị gbaa Damani Football emechaa.",yo:"😂 O ò dáa rárá! Ká gbá Damani Football tó bá yá."},
"Okay. Don't come back late!":{ha:["To. Kar ka dawo da dare!","To. Kar ki dawo da dare!"],ig:"Ngwa. Ka ọ dị! Lọta ngwa ngwa.",yo:"Ó dáa. Má pẹ́ dé o!"},
"Thank God! My child has a job! Come here, let me hug you!":{ha:["Alhamdulillah! Ɗana ya samu aiki! Zo in rungume ka!","Alhamdulillah! 'Yata ta samu aiki! Zo in rungume ki!"],ig:"Daalụ Chukwu! Nwa m enwetala ọrụ! Bịa ka m makụọ gị!",yo:"Ọpẹ́ ni fún Ọlọ́run! Ọmọ mi ti ríṣẹ́! Wá kí n gbá ẹ mọ́ra!"},
"A graduate in this family! We're throwing a party this weekend!":{ha:"Mai digiri a gidan nan! Za mu yi biki ƙarshen mako!",ig:"Onye gụsịrị akwụkwọ n'ezinụlọ a! Anyị ga-eme oriri ngwụsị izu a!",yo:"Ọmọ tó kẹ́kọ̀ọ́ jáde nínú ìdílé yìí! A máa ṣe ayẹyẹ lópin ọ̀sẹ̀ yìí!"},
"That's my child!":{ha:["Ɗana kenan!","'Yata kenan!"],ig:"Nwa m nke a!",yo:"Ọmọ mi nìyẹn!"}};
const FAMRX=[
 [/^Here's (₦[\d,]+)\. Use it well, don't waste it!$/,{ha:m=>"Karɓi "+m[1]+". Yi amfani da shi da kyau, kar a ɓata!",ig:m=>"Were "+m[1]+". Jiri ya mee ihe ọma, emefusịla ya!",yo:m=>"Gba "+m[1]+". Lò ó dáadáa, má fi ṣòfò!"}],
 [/^(Mummy|Daddy)! (.+) hasn't studied today 😂$/,{ha:m=>(m[1]==="Mummy"?"Mama":"Baba")+"! "+m[2]+(fem()?" ba ta":" bai")+" yi karatu yau ba 😂",ig:m=>(m[1]==="Mummy"?"Mama":"Papa")+"! "+m[2]+" agụghị akwụkwọ taa 😂",yo:m=>(m[1]==="Mummy"?"Màámi":"Bàbá")+"! "+m[2]+" ò kàwé lónìí 😂"}]];
/* ---- street people, hawkers, new friends (the city you are in) ---- */
const ST={
"Thank you! God bless you. Come again!":{ha:"Na gode! Allah ya saka da alheri. Sai ka dawo!",ig:"Daalụ! Chukwu gọzie gị. Bịa ọzọ!",yo:"Ẹ ṣé o! Ọlọ́run á bùkún yín. Ẹ tún padà wá!"},
"No money? Come back when you have cash 😒":{ha:"Babu kuɗi? Ka dawo idan ka samu 😒",ig:"Ego adịghị? Lọta mgbe i nwere ego 😒",yo:"Kò sówó? Padà wá tí o bá rówó 😒"},
"Okay, what else?":{ha:"To, me kuma?",ig:"Ngwa, gịnị ọzọ?",yo:"Ó dáa, kí ló kù?"},
"Sorry? Tell me your price in naira.":{ha:"Me ka ce? Faɗi farashinka da naira.",ig:"Gịnị ka i kwuru? Gwa m ọnụ ahịa gị na naira.",yo:"Kí lo sọ? Sọ iye tí o fẹ́ san ní naira."}};
const STRX=[
 [/^Customer! Fresh (.+) here! What would you like\?$/,{ha:m=>"Kwastoma! Ga "+m[1]+" sabo! Me kake so?",ig:m=>"Onye ahịa! "+m[1]+" ọhụrụ dị ebe a! Gịnị ka ị chọrọ?",yo:m=>"Oníbàárà! "+m[1]+" tuntun wà níbí! Kí lẹ fẹ́ rà?"}],
 [/^It's (₦[\d,]+)\. Very fresh!$/,{ha:m=>m[1]+" ne. Sabo ne sosai!",ig:m=>"Ọ bụ "+m[1]+". Ọ dị ọhụrụ!",yo:m=>m[1]+" ni. Ó tutù gan-an!"}],
 [/^My last price is (₦[\d,]+)\. Take it or leave it\.$/,{ha:m=>m[1]+" ne farashin ƙarshe. Saya ko ka bari.",ig:m=>m[1]+" bụ ọnụ ahịa ikpeazụ. Zụta ma ọ bụ hapụ ya.",yo:m=>m[1]+" lowó tó kẹ́yìn. Rà á tàbí fi sílẹ̀."}],
 [/^Okay, just for you: (₦[\d,]+)\.$/,{ha:m=>"To, saboda kai: "+m[1]+".",ig:m=>"Ngwa, n'ihi gị: "+m[1]+".",yo:m=>"Ó dáa, nítorí tìẹ: "+m[1]+"."}]];
function look(map,rx,en,l){const e=map[en];if(e&&e[l])return pick(e[l]);for(const[r,v]of rx){const m=en.match(r);if(m&&v[l])return v[l](m)}return null}
/* pairs [pidgin, english] go through SOC.t; swap in the local line when we know one */
function wrap(){if(typeof SOC==="undefined"||!SOC.t||SOC.t.cl)return;const base=SOC.t;
 const f=x=>{if(Array.isArray(x)&&typeof x[1]==="string"){const en=x[1];
   let l=L("home"),loc=l&&look(FAM,FAMRX,en,l);if(loc)return G1(loc,en);
   l=L("here");loc=l&&look(ST,STRX,en,l);if(loc)return G1(loc,en);
   const ph=phLine(en);if(ph)return ph}
  return base(x)};f.cl=1;SOC.t=f}
/* ---- Port Harcourt: pidgin with some PH flavour (from general knowledge; to be checked) ---- */
const PH={"Thank you! God bless you. Come again!":"Tank you my padi! Opor! Come again o!","Okay, what else?":"Oya, wetin else my guy?"};
function phLine(en){if(!(on()&&G.rg==="ph"&&typeof G!=="undefined"&&G.lang!=="en"))return null;return PH[en]||null}
/* ---- family: words for parents' unmatched lines + extra local chatter ---- */
const ADDR={ha:()=>fem()?"'Yata, ":"Ɗana, ",ig:()=>"Nwa m, ",yo:()=>"Ọmọ mi, "};
function fam(line,p){const txt=SOC.t(line),l=L("home");if(!l||!p||txt.indexOf(" (")>0)return txt;
 const par=p.id==="papa"||p.id==="mama";return par&&Math.random()<.6?ADDR[l]()+txt.charAt(0).toLowerCase()+txt.slice(1):txt}
const EXTRA={
 ha:[["par",["Ka gaida maƙwabta?","Did you greet the neighbours?"],["Kin gaida maƙwabta?","Did you greet the neighbours?"]],["mama",["Ka sha ruwa? Rana tana da zafi.","Have you drunk water? The sun is hot."],["Kin sha ruwa? Rana tana da zafi.","Have you drunk water? The sun is hot."]],["sib",["Mu je mu buga ƙwallo!","Let's go and play football!"]],["papa",["Haba! Kada ka ɓata lokaci.","Come on! Don't waste time."],["Haba! Kada ki ɓata lokaci.","Come on! Don't waste time."]],["mama",["Ya yini? Lafiya?","How was your day? All well?"]]],
 ig:[["par",["Ị kelere ndị agbata obi?","Did you greet the neighbours?"]],["mama",["Ị ṅụọla mmiri? Anwụ na-acha ike.","Have you drunk water? The sun is strong."]],["sib",["Bịa ka anyị gbaa bọọlụ!","Come, let's play football!"]],["papa",["Chineke! Ị naghị anụ ihe m na-ekwu?","Good God! Don't you hear what I'm saying?"]],["mama",["Kedu ka ị mere taa?","How did you do today?"]]],
 yo:[["par",["Ṣé o ti kí àwọn aládùúgbò?","Have you greeted the neighbours?"]],["mama",["Ṣé o ti mu omi? Oòrùn mú gan-an.","Have you drunk water? The sun is very hot."]],["sib",["Wá ká lọ gbá bọ́ọ̀lù!","Come, let's go and play football!"]],["papa",["Ẹ̀n-ẹ́n! Ṣé o ò gbọ́ ohun tí mo ń sọ?","Hey! Don't you hear what I'm saying?"]],["mama",["Báwo ni ọjọ́ rẹ ṣe rí?","How was your day?"]]],
 ph:[["par",["You don chop? Bole and fish dey outside if you wan buy.","Have you eaten? There's bole and fish outside if you want some."]],["sib",["Opor! Na you be the boss for this house today 😎","Nice! You're the boss of this house today 😎"]],["papa",["This Pitakwa heat no be here o. Drink water.","This Port Harcourt heat is serious. Drink some water."]]]};
/* returns [who, [local(gloss) , same]] items for family.js lines() */
function extra(M,P,S){const rg=homeRg(),l=L("home")||(on()&&rg==="ph"?"ph":null);if(!l)return[];
 return EXTRA[l].map(e=>{const who=e[0]==="mama"?(M&&M.id==="mama"?M:P):e[0]==="papa"?(P&&P.id==="papa"?P:M):e[0]==="sib"?S:(Math.random()<.5?M:P);
  const v=(e[2]&&fem())?e[2]:e[1];const txt=l==="ph"?v:[G1(v[0],v[1]),G1(v[0],v[1])];return[who,l==="ph"?txt:txt]}).filter(x=>x[0])}
/* ---- new friends: local greeting and goodbye ---- */
const HI={ha:"Sannu! ",ig:"Ndewo! ",yo:"Ẹ n lẹ́ o! "},BYE={ha:"Sai anjima! ",ig:"Ka ọ dị! ",yo:"Ó dàbọ̀! "};
const FINE={ha:n=>"Lafiya lau. Sunana "+n+". "+(fem()?"Ke fa, ya kike?":"Kai fa, ya kake?"),ig:n=>"Ọ dị mma. Aha m bụ "+n+". Gị onwe gị kwanụ, kedu?",yo:n=>"Àlàáfíà ni. Orúkọ mi ni "+n+". Ìwọ ńkọ́, ṣé dáadáa ni?"};
function greet(ex){const l=L("here");if(!ex)return ex;
 if(!l){if(on()&&G.rg==="ph"&&G.lang!=="en"&&ex.np&&Math.random()<.5)ex.np="How far, my padi! "+ex.np;
  /* Lagos street greetings (Lagos city pass, stage 2) */
  if(on()&&G.rg==="lagos"&&G.lang!=="en"){if(ex.np&&Math.random()<.5)ex.np=["How far! ","Wetin dey! ","Omo, see who come! "][Math.floor(Math.random()*3)]+ex.np;if(ex.pl&&Math.random()<.4)ex.pl="How far? "+ex.pl}
  return ex}
 if(ex.pl)ex.pl=HI[l]+ex.pl;
 if(ex.np&&/My name (is|na) \{n\}/.test(ex.np))ex.np=G1(FINE[l]("{n}"),"I'm fine. My name is {n}. And you, how are you?");
 else if(ex.np)ex.np=HI[l]+ex.np;return ex}
function bye(ex){const l=L("here");if(!l||!ex)return ex;if(ex.np)ex.np=BYE[l]+ex.np;return ex}
const NAMES={ha:"Hausa",ig:"Igbo",yo:"Yoruba"};
function name(){const l=L("home")||L("here");return l?NAMES[l]:null}
wrap();
return{wrap,fam,extra,greet,bye,name,L};
})();

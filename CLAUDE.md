# Naija Hustle — project notes

A mobile-first 3D Nigerian life sim. One page (`index.html`, three.js r128) plus plain JS modules that it loads.
Open `index.html` in a browser, or run any static file server in this folder.

## Owner's standing rules (follow every session)
- Do not purchase assets, subscribe to paid services, or consume paid generation credits (e.g. Tripo) without approval.
- Do not publicly deploy without approval. Do not rebuild the game or change the engine (three.js) without approval.
- Preserve controls, clock, Naira balances, job logic and existing saves. Never reset saved progress; migrate old saves safely.
- Do not imitate The Sims (reference screenshots are layout guidance only; use our own visual style).
- If "Go to Work" is missing or broken, report it separately; don't disguise it with a new button or animation.
- Do not add a fake or nonfunctional stat; report missing systems honestly.
- Do not claim an animation is complete unless it is visible in gameplay.
- Work in the stages the owner sets, demonstrate each, and wait for approval before the next.
- Every update is published to the preview artifact (the owner approved "Always publish the updates").
  The main game artifact must not be updated without approval.

## Where things stand (Dec 2026)
- Life start (lifestart.js): players type their own age (16–70), choose where they are in life (JAMB, already a
  student at a chosen level, graduate with/without NYSC, working with experience and savings, own business,
  something else), then pick 1 main life goal + up to 2 others. Goals drive the objectives panel and give Mood
  when a step is reached. Master's degree is a later, separate step (not built yet).
- Life events stage 1 (events.js): 27 events + 9 follow-ups (money, home/family, school, work, street, love,
  goals), chosen by conditions, 2–3 per game day 7am–10pm, 3 h apart, cooldowns, never during menus/activities/
  rides/conversations; follow-ups stored in G.ev.q (saved). The old wake-up EV list is the morning pool.
  Landlord rise sets G.rentX/G.rentArea (JUMIA.rentOf applies it; cleared on moving). Stage 2 (50+ events,
  city-specific, rarer big events) and stage 3 (balancing) await approval.
- City markets (markets.js + balogun.js themes): each city's big market is the bus-trip "island" scene, themed per
  city — Balogun (Lagos), Mile 1 (PH), Wuse (Abuja), Sabon Gari (Kano), Ogbete (Enugu), Dugbe (Ibadan). Trip wording
  comes from MKTS.cur() (CT() in transport.js). INT.island is rebuilt when the city changes (INT.island.city).
- Street traffic runs in all six cities (street.js CITY, ready:1): Kano is mostly kekes and okadas.
- Market scenes merge static look-alike meshes after building (balogun.js mergeStatic; per building so the
  see-through fade still works): ~480 → ~236 draw calls on Low. window.NO_MERGE=1 turns it off for testing.
- The bag reminder (NEEDS.door(after)) also shows when leaving home by the map list; the trip then continues.
- Airport (airport.js, AIR; stage 2 of "interactive places"): walk-in terminal `INT.airport` in every city (BUILD.airport):
  3 made-up airlines at check-in (deskView), departures board, International/Japa desk (needs G.visa; ticket ₦1.35M →
  ending("japa"); the Tech Hub's old "Board the plane" now sends you to the airport), helicopter charter + city tour
  (chopView), Naija Jet Centre (hire, or buy G.jet={at,owe}; hangar ₦150k/day, sold after 5 unpaid days), food kiosk,
  waiting seats. Getting there: AIR.trip() (Trek ≤6 km / Keke / Bus / Cab / own car; km from the map layout) from the
  city-map airport pin or the Tech Hub; the door asks how to ride back. Every flight asks "visiting or relocating":
  visit keeps G.away={rg,d} (home, rent and G.area stay in the home city — JUMIA.AREAS uses G.away.rg; guest house
  ₦15k a night), relocating picks a new area (not for students, house owners, or with rent owed; a city-only job ends).
  Changing city sets G.land, saves and reloads; AIR.boot() continues the save and lands you in the arrival hall.
  Ibadan got an airport pin (Alakia). Hospital, hotel, showroom, car wash, café, Tech Hub walk-in, banks everywhere:
  later stages, awaiting approval.
- Interactive places stage 1 (techhub.js TECH, travel.js TRAVEL): the street's Tech Hub is walk-in (B tech in:1,
  BUILD.tech): coding desks, recording booth, content corner, study-abroad/japa desk, front desk, café. Every old
  Tech Hub choice still comes from ACT.tech(); TECH.zone(k) only sorts them by label into corners (anything that
  matches no corner shows at the front desk). Getting around: city-map "Your street" card lists every street place,
  and street pins show when zoomed in; TRAVEL.go(k) offers Trek/Keke/Bus/Cab (AIR.rides, cheaper for short hops),
  checks bank (8am–4pm) and club (6pm) hours before you pay, then puts you at the door (walk-in places open).
  Banks: the street Trust Bank exists in all six cities (tested Lagos and Kano). Town Hall is walk-in too.
- Owner fixes (Dec 15): home choice is now "Live with family" or "Rent your own place" (roommates + places only
  under Rent; window.HRENT). Startups (startup.js, SU): G.su={k,n,stage,prod,users,team,bank,own,pd,neg,lic};
  fintech/crypto/marketplace/fashion label/film studio; Founders' desk in the Tech Hub + Career hub; SU.morning
  revenue − salaries, shuts after 3 broke mornings; pitch, hire, marketing, pay yourself, sell (value ≥ ₦20M).
  Acting (G.act) in the Tech Hub content corner: audition once a day, then shoot (8h) for pay and fans.
  Life start "I run my own business" lists startups, creative (fashion, film, actor), then trades/petty trading;
  new "I'm in politics" stage (grassroots / Councillor 21+ / LG Chairman 25+) on the Town Hall ladder.
  Investing (invest.js) uses bank + cash (cash tops up the bank) and has a typed amount box.
  Chat (chat.js, CHAT.pre) runs before social.js matching: good/bad news echo, hometown, fixed per-person
  tastes (food, artist, club, faith, language, plans), plans/opinions. Still pattern matching, not AI; a Claude-
  powered reply option (artifact "sample" capability) was offered to the owner, not built.
- Interactive places stage 3 (places.js, PLC): Cedarcrest Hospital, Royal Palm Hotel, AutoKing Motors, Sparkle Car
  Wash, Kola Café — one of each per city, as map pins (MKTS.PLACES go "pl:<key>", placed near the city's districts).
  PLC.trip(k) → AIR.rides → enterInt(k); the main door → PLC.leave() ride back. Hospital: reception + HMO (G.hmo,
  half price for 6 days), doctor (treats by Health), pharmacy, lab check-up report, blood donation (G.bd, every 3
  days), ward admission (Health < 50). Hotel: room/suite from 6pm (sleep till 7am via NEEDS.sleptTo; replaces the
  guest house fee, G.hotel), pool, bar/buffet, dinner for two, networking, host a party, reception shift. Showroom:
  the 3 car tiers (JUMIA.CARS, 50% trade-in), test drive, sell, service. Car wash: G.dirt (+12 per drive, +10 a
  morning, Rep −1 a morning at 80+), wash/detail, a shift job. Café: drinks/cake, laptop coding (needs G.lap),
  reading, chat (meet()), coffee date, barista shift. Hours: showroom 9–6, car wash 7–7, café 7–10pm.
- Owner list (Dec 16): Supermarket toiletries wall works (toil.js, TOIL: shower gel, soap, shampoo, toothpaste,
  deodorant, perfume, pads, cleanser, moisturiser, lotion; G.tu uses left, G.tc cooldowns, G.freshT slows Hygiene
  drain 40%; bath.js shower/brush/face use them; Inventory → 🧴 Toiletries). Traditional foodstuff left the
  supermarket (PROD .mk, foodstuff.js MKF): sold at the street market and at each main market's foodstuff stalls
  with regional specialties + 6 new recipes (from general knowledge, to be checked). Damani Cafe (all cities),
  Balkan Grill (street restaurant). Map: bigger models, hospital red pin + big red cross, places/banks visible
  when zoomed out, 2 Trust Bank branch pins per city (→ TRAVEL.go("bank")). Universities (uni.js, UNI): every uni
  pin → visit (MODE "univ", rebuilt per school): lecture, library, field, cafeteria, admissions, donations
  (G.don[name]; ₦50M names a lecture hall), donors' wall. Company office (startup.js SU.HQ, MODE "hq"): rent
  suite ₦80k/day or full floor ₦250k/day (G.su.off, rent each morning), map pin, reception/team lunch, CEO desk,
  board room (investors, every 3 days), client meetings (1/day, by business type), customer service, big screen
  value chart + IPO (Series A, ₦500M) and share sales, coffee bar. Goal step "Rent an office for your company".
- Walk-in Office (office.js, OFFICE, "Zenith Towers"; B office in:1): every job choice still comes from ACT.office()
  (apply, shift, promotion exam, resign, connection) sorted into HR desk / Your desk / Oga's office; new: Oga
  feedback, staff canteen, tea point (G.ofT), notice board (your pay + vacancies), colleagues gist (G.ofG, meet()).
  Tech Hub extras: mentor at the coding desks (Code +2 once a day, G.mtD), events board — Saturday hackathon
  (Code 20+, ₦500k prize, G.hk week), evening meetups, Friday demo day for founders (G.dd), game corner (FIFA,
  table tennis). The profile "Lv." badge is hidden until Phase 3. First-play guide done Dec 26 (guide.js).
- Public toilets (wc.js, WC): every walk-in public venue gets a 🚻 booth (auto-placed along a wall; Tech Hub has a
  door in the back wall). Free: airport, Tech Hub, hospital, university, your HQ; staff (office/job place), hotel
  guests, students (campus); everyone else must be a customer today (spent cash inside: G.cust[place]=day). Not
  allowed → the toilet inspector patrols the room (route out-and-back between free points, pauses to look
  around; walk pose via npcs[].ov) with a red floor "eyes" cone in front of them; reach the door unseen to use
  it, then get 2.6 m away; caught near the door while in the cone = ₦5,000 fine (or all cash), Mood −6, thrown out.
  Main markets: pay toilet ₦100. BUILD[k] is wrapped by WC.init (boot). Map: Home pin is "🏠 Home" (bigger,
  purple beacon) and a 🏠 button centres the map on home.
- Entering street buildings (Dec 19): walking past a building no longer pulls you in. Near a door, the action button
  shows "Go into the …" / "Go home" / "Open …" (doorBtn/useDoor in index.html); you tap it to enter. Map and ride trips
  still take you straight inside. City map Home card: "🏠 Go home" (TRAVEL.go("home") → ride sheet → inside your
  house); the street places list is folded under "🛣️ Places on your street ▾"; "You are here" only when inside home.
- Release check (Dec 19): all six cities boot, every street building opens, no JS errors; saves continue and old saves
  load. FIXED: the "💼 Jobs here" button (careers.js #jobB, the only way to work venue jobs: bank, supermarket, Balkan
  Grill, gym, club, campus) sat in a bar the fullscreen HUD hides (0×0) — hudx.js now moves it onto the screen (green
  pill above the action button). FIXED: bank door vs bus stop — the nearer one gets the action button.
  OPEN before release (owner to decide): players 16–17 can date/engage, drink beer (hotel bar) and go to the club
  (only events check age()); real brand names (Jumia shop, Cedarcrest Hospital, Zenith Towers, Milo, Indomie,
  Shoprite, FIFA, Netflix/Instagram/TikTok/WhatsApp mentions) contradict ASSET_REGISTER's "every brand invented";
  [Dec 26: three.js bundled, README rewritten, credits screen added]; unverified languages/landmarks/recipes/uni fees; no real-phone test yet.
- Dec 19 owner decisions: (1) Club is 18+ (enterInt, TRAVEL closed, bouncer/DJ ok() need age()>=18; a club job held
  under 18 ends at the door). Beer is only sold at the club bar, so it is 18+ too. Romance was already 18+/19+
  (Alex story age()>=18, meet() age()<19 returns nothing). (2) Real brands renamed to the owner's brand "Damani"
  (visible text only; code names like JUMIA/jumia.js kept): Damani Online (was Jumia), Damani Hospital, Damani Palms
  Hotel, Damani Towers, Damani Choco, Damani Noodles, Damani Mart, Damani Orange, Damani tea/coffee, Damani Football,
  DamaniFlix/Damanigram/DamaniTok/DamaniChat/DamaniTalk/DamaniTube, Game console, taxi; phones are Damani Pro/Star/
  Lite/Go/Vibe/Max (jumia.js OLDPH migrates owned phones and pending orders). Real artist names in chat (Burna Boy,
  Wizkid…) and real universities/landmarks were left as they are.
  Owner's next list, in order: Needs Stage C → D → E, then AI chat (needs a paid API + small server: owner approval).
- City map opens spread out (fitAll: whole city on one screen, portrait turns long side up, fog follows zoom);
  labels are pushed apart each frame (warm-started relaxation) with leader lines to a dot on the real spot;
  ⤢ re-fits the whole city, 🏠 jumps home. Street pins still appear when zoomed in.
- Walk-in Town Hall (townhall.js, HALL; B hall in:1): ACT.hall() choices sorted into speaker's podium, community
  desk, protest corner, electoral desk (contest results now show a made-up vote count). New: campaign office
  (rally ₦50k Rep +10, posters ₦100k Rep +6, market women Rep +4 once a day, G.mkw), council chamber once
  elected (sitting Rep +2 a day G.sit, a motion Rep +3 G.mot), your office (fund borehole ₦2M / roads ₦5M /
  street lights ₦3M → same G.A town upgrades as protests, Rep +12), notice board. Toilet free here.
- Landmarks open (landmarks.js, LMK; MODE "lmk", one scene rebuilt per place, at/G.lmAt): every landmark pin has
  📍 Visit → AIR.rides. Scene types by kind (LMK.KIND): stadium (matches 4–9pm, bigger Fri/Sat, 5-a-side), beach
  (relax, swim, horse, beach party after 6pm), park (jog, picnic, read, partner walk), theatre (film, play,
  premiere for actors with 3+ roles), church (Sunday service), mosque (Jumat on Friday), palace (homage, tour,
  horsemen), heritage (museum/dye pits/walls: tour, photos), sight (squares, bridges, towers, govt: photos,
  walk, sunset), rock (hike), shop (Computer Village: used laptop ₦280k, phone fix; other markets → MKF.view),
  mall (food court, cinema). Opening hours per type; daily limits in G.lmD. New "Naija Lights Film Studios" pin
  in every city (made-up): audition/shoot (SU.actOpts), rehearse (G.act.reh → +10% audition chance that day),
  work as an extra (₦7k, Fans +20), film-startup founders shoot episodes (₦300k company money, Product +10,
  viewers +5%) and hold casting calls, makeup tour, catering. Toilets free at landmarks.
- Bird's-eye city map (citymap.js, CMAP): Map button opens a 3D miniature of your city (own renderer, game paused):
  districts, water, roads, instanced buildings/trees, landmarks from MKTS.PLACES (written without web search —
  to be checked), tap → card with Go (home street / market bus trip) or "not open to visit yet". 📋 opens the old list.
- Character creation look (create.js, CRE): green #008751 and white; Nigerian flag bar; first screen split into
  tabs Me / Look / Closet / Family (white cards, green headers, big green button); every creation screen recoloured
  by redefining the CSS variables on body.fsc #sel. The wardrobe (#wd) uses the same green and white. A white studio (layer 2; camera renders only layer 2 while
  G.sel) hides the street during creation and is removed when play starts.
- Fullscreen mobile HUD (hudx.js): profile, date/time + pause, cash, collapsible six-meter needs strip,
  objectives, Map/Phone/Inventory/Camera nav. Character creation is fullscreen too.
- Phase 2 — Personal needs: **Stage A done** (needs.js). **Stage B done (Dec 16)**: bed offers alarm 6am / 7am / sleep in
  till 9am, power nap 30 min, nap 1h, nap 2h (LIFE.sleepSeq(opt): true/false old forms, {mins}, {wake}); sleep end is clamped
  to 5:58am so a slow frame can no longer skip a whole day (old bug). Public toilet use is a sequence (wc.js useIt: walk to
  the door, player hidden inside ~2.6 s, comes out; W.busy = inspector can't catch you inside). Food/drinks bought outside
  home via go() with f/th and ≤1h play the hand-to-mouth pose (NEEDS.mimic) with a cup/snack prop in the hand (indoors only;
  outdoors no prop), and the menu steps aside so you see it. Bag snacks also hold a prop indoors. Shower/home toilet/fridge
  eating were already animated. Drinks from the fridge/cooler (FOODS kind "bottle", incl. tap water) are drunk standing at
  the fridge (startDrink in index.html), food still goes to the table.
- Shopping bag (shopbag.js, SB; Dec 16): food bought outside (supermarket checkout, street market, main-market stalls)
  goes with you: FOODS snacks/drinks → backpack G.bag, everything else → shopping bag G.sb; G.sbT[id]={t,n} tracks
  what's outside. Walking in at home shows "Put your shopping away" (walk to the fridge, open, put in, close → G.inv;
  option to keep snacks in the bag; also in Inventory at home). Fresh food left out spoils: cold 4 h, short 8 h,
  fresh/fruit 12 h (toast). Jumia deliveries still arrive at home.
- City languages (citylang.js, CL; Dec 16): Kano Hausa, Enugu Igbo, Ibadan Yoruba for family lines (home city, G.away.rg
  when visiting) and hawkers/new friends (city you're in), shown as "local (English)". Works by wrapping SOC.t and
  matching the English text; family.js say() adds "Ɗana/Nwa m/Ọmọ mi," to other parent lines and lines() gets extra
  local chatter; social.js greetEx/byeEx add local greeting/goodbye. PH: pidgin with a few PH words (Opor, Pitakwa,
  bole and fish, my padi). Abuja and Lagos unchanged. G.loc===0 switches it off (no menu toggle yet). All Hausa/Igbo/
  Yoruba/PH lines written from general knowledge — to be checked by native speakers.
  Stage C part 1 DONE (Dec 19, reactions.js RX, looks only): Sleep<25 yawn, <12 slumped head; Energy<25 holds stomach
  bent forward; Thirst<25 wipes forehead; Bladder<20 pee dance; one gesture every ~10–17 s (same need ≥18 s apart),
  only when free (no activity/seat/chat/map/ride); pose via a studyOverlay wrapper (game overlays win). Hygiene<25:
  flies + green smell lines on the player, nearby people (NP outdoors, INT[MODE].npcs indoors) say a smell line every
  14–24 s, daily tip toast. window.bubFor(who,text,sec) = self-removing bubble (needs.js now uses it; the old
  b.until was never read).
  Stage C part 2 DONE (Dec 19, reactions.js): use() saves NSNAP (needs at the start of any timed action). Work income
  (mf(), used by every shift/trade) × Sleep<40 .85, Energy<20 .85, Thirst<20 .9 (min .6) + 35% mistake (perf −1 net),
  explained in the result (RX.note appended by go()). Uni exam pass −8/−6/−3% (RX.examMinus); JAMB −6/−5/−3 marks a
  paper + warning toast (jamb.js J.tired). Walk slower (RX.walk, down to 70%) at Sleep<12 / Energy<10, not driving.
  Health<10 awake → faint: 4 h at Damani Hospital, ₦15,000 (₦7,500 with HMO, capped at cash), wake on your street.
  Already existed and unchanged: bladder accident at 0 (life.js), Sleep collapse, morning clinic at Health<20,
  health drain at 0 needs, and the old "too tired" block (Sleep<30 can't start a shift).
  Stage D DONE (Dec 19, mood.js MOOD): feelings G.ml (timed: 😴 Well rested 6h, 💸 Just got paid 8h on a ₦5k+ jump,
  🏠 Family love 12h at Family 70+; state: 🚿 Fresh Hy85+, 😋 Belly full Energy85+, 🪫 Broke cash<₦3k) move Mood by
  their value per game hour (low needs not double-counted; needs.js handles those); toast when one starts; listed in
  Inventory ("😊 Feelings"). Smarts −1 each morning after 3 days without study (use() with sm>0 sets G.smT), floor 10.
  Inventory display line not yet seen in a screenshot. NEXT (owner's order): Stage E balancing → first-play guide →
  bundle three.js + licence, README, credits, language switch. Owner's session budget was low on Dec 19. Phase 3 (levels, XP,
  achievements) is NOT to be started; the "Lv." chip on the profile is only a placeholder.
- Money nudges (nudge.js, NUDGE; Stage E, Dec 19): when cash+bank < 3 days of living costs (rent + transport from
  JUMIA.area().tr + ~₦4,000 food) or rent is owed, a small green chat box appears once a game day (7am–9pm, only when
  free): a better job you qualify for (highest-paying JOBS ok()), a Trust Bank loan "if you can risk it", grow fans at
  the Tech Hub content corner (brand deals at 5,000 fans), move back to the family house. Each tip has Go → TRAVEL.go.
  G.ntD day shown, G.ntOff turns it off. Stage E findings: need drain fine; Lagos family house has ₦2,000/day
  transport (tr); student with no income is broke in ~5 days. Other cities, business and politics weeks not tested yet.
  FIXED (Dec 20): blood donation and brand deals shared G.bd (sleep reset it); blood donation now uses G.bld
  (places.js mig() moves an old day number across), brand deals keep G.bd.
- Market traders + bargaining (Dec 20, owner asked): the old Lagos island's MK traders (transport.js) were never
  wired into the newer six-city market scene (balogun.js), so lane stalls were scenery. Now every lane stall's
  trader is a spot (SHOP → MK.cityStall(kind,ci,trader)): ankara, rice/beans/garri, pepper, fruit, crayfish/oil,
  gifts, ready-made, okrika; grain and dried stalls also carry the city's MKF.REG specialties. Trader names per
  city (MK NAMES, made-up, to be checked). The foodstuff stall opens MK.foodStall (all local specials + common
  items, bargaining; "Local food to eat here" → MKF.view fixed prices). Bargaining: ask → offer 55/70/85% → counter
  (3 rounds, last price) → new "Walk away" (60% called back at the trader's lowest price). Food bought → SB.add
  (bag or shopping bag). window.MK exported; MK bubbles now use bubFor. Tested Kano, Lagos, Enugu.
- City bus words (Dec 20, owner): "danfo" is Lagos/Ibadan only. lang.js tr() → busWord(): Kano "Sharon" (VW Sharon
  minivans), Enugu "shuttle", Abuja and PH "bus"; keeps case and plurals; the radio song "Danfo Dey Go" is left alone.
  Covers everything shown through LANG.tr (menus, bubbles, toasts). From the owner's search screenshots; to be checked.
- Stage E balancing applied (Dec 22, owner approved): startups have a market size (startup.js CAP: fintech 60k,
  crypto 40k, marketplace 80k, fashion 15k, film 120k); daily growth × (1 − users/CAP); marketing cost per customer
  cacNow = cac × (1 + 2·users/CAP); film cac 300 → 1,200; stage capped at 5 "Market leader" (old saves above 5 drop
  to 5 next morning). Students (G.crs, no degree) at the family house get ₦1,500 pocket money each morning
  (index.html sleep). 🪫 Broke Mood −3 → −1 an hour. Cities: other five share the OTHER rent list with no
  transport; Lagos pays +25% but charges transport — balanced. Politics allowances fine. STILL TOO EASY: investor
  pitches (≥₦2M each, every 2 days, repeatable) drive startups to hundreds of millions in ~20 game days; without
  pitches growth is ~₦0.2–1.4M by day 40. APPLIED Dec 23: one funding round per stage (startup.js round(x)): Seed (Product 40, 300 users) → Series A
  (Product 70, 25% of CAP) → Growth (Product 90, 60% of CAP) → no more pitches at Market leader. Sim: by day 20 every
  type has ≤ ~₦1M; by day 40 ₦0.7–2M, crypto/marketplace reach Series A/Growth (₦110–310M).
- FIXED (Dec 23, owner screenshot): lying down / waking up sank the body into the mattress then popped up. life.js
  post() turned the body about the feet (root sits below the floor while seated); it now turns about the hips
  (HY = seat height − root), the hips glide from the bed edge to the lying spot and never go below the mattress top.
- Campus grounds, stage 1 Lagos (Dec 23, owner): uni.js grounds() (Lagos only; other cities keep the old room scene,
  buildRoom) — 44×34 walkable campus: gate + shuttle stop, roads, 8 faculties (FAC: Science, Engineering, Law, College
  of Medicine, Management Sciences, Social Sciences, Education, Arts; courses mapped by G.crs), only your own opens
  ("Go to your classroom" → enterInt("campus"), the street Campus room; its door returns to the grounds via
  UNI.fromGr()/backToGrounds), others "🔒 Students of this faculty only". Library, public lecture theatre, cafeteria,
  admissions, alumni & donations + donors' wall, sports field, named hall at ₦50M. Small chops by the gate (Lagos/Abuja
  mix, SNACK.mix: puff-puff, chin chin, meat pie, sausage roll, akara; suya, plantain chips, roasted corn; zobo, kunu,
  pure water, Chapman — to be checked). Campus shuttle ₦200 a day, both ways, students of that school only (G.shD).
  Lagos map got pins for LASU (Ojo), LASUSTECH (Ikorodu), Pan-Atlantic (Lekki), Caleb (Imota) — stylised positions.
  The street "🎓 Campus" building is KEPT until the owner approves removing it. Next: Kano/Ibadan/Enugu/PH/Abuja snacks.
- Campus grounds, all six cities (Dec 25): UNI.build() = grounds() everywhere (buildRoom kept as fallback); shuttle
  everywhere. Regional snacks (SNACK, seller names per city; to be checked): Kano kosai, masa, dan wake, kuli-kuli,
  alkaki, tsire, balangu, groundnuts, fura da nono, kunun aya; Ibadan dodo Ikire, ojojo, akara & bread, puff-puff,
  kokoro, suya, corn & coconut, gurundi; Enugu okpa, abacha, akara, puff-puff, chin chin, corn & ube, suya, tiger nut
  drink; PH puff-puff, meat pie, chin chin, kpekere, akara, boli and fish, boli, suya, coconut water; Lagos/Abuja
  mix. Map pins for every school in CAREERS.UNIS (29; stylised positions, names = u.n). mine() also matches a pin
  name that starts u.n (e.g. "Bayero University").
- City map spread out (Dec 25, owner showed another game's map as layout guidance only): citymap.js draws places
  K=2.2× further apart (map only; travel km still use MKTS.PLACES data), bounds BX0..BZ1 from the places; road
  grid every 16 units (bridges on every other line over water, roundabouts at every third crossing), short roads
  from each place/district to the grid, buildings on plots in city blocks (denser near districts, a few towers
  downtown, Kano low), trees in gaps, greener land, landmarks ×.9. Up to 16 billboard frames "NAIJA HUSTLE · AD
  SPACE · coming soon" at crossings — placeholders only: selling ads needs payments/a server (owner approval).
  Opens tilted over your neighbourhood; ⤢ fits the whole city; zoom out to 520.
- Owner play-test fixes (Dec 25):
  (1) Street "🎓 Campus" became "🖥️ CBT Centre" (B campus n, sign 'CBT CENTRE', TRAVEL label): JAMB lessons/exam and
  NYSC PPA teaching stay there; students who walk in get toUni() ("Your lectures are on campus" → 🚐 Go to campus);
  classes, exams and fees only via the university grounds (atCBT() = MODE campus and not UNI.fromGr()). Lab assistant
  job moved to the grounds (JOBS.labasst.at "univ", careers BJ.univ → "💼 Jobs here" on campus).
  (2) Business owners: SU.nameView asks for a company name once (x.named; also old saves; "🏷️ Rename" at the
  Founders' desk). Life-start "already launched" startups get a Small office (OFF[0] ₦15k/day, cap 3; offView lists
  0–2). SU.where() says where the office is (first district, Map → HQ; film → Naija Lights Film Studios). careers.js
  sends owners to their office/studio/shop (say "biz", 8am–5pm, x.vd = visited today, set in HQ or the studio) and no
  longer shows job readiness/"find work" lines to owners (G.su/G.trade); broke line says pay yourself. nudge.js:
  owners get "Run <company>" (→ HQ / studio / Tech Hub) and shop owners "Open your shop", never a job tip.
  (3) Beach (landmarks.js SC.beach): 4 deck chairs you sit in (chair ₦1,000/day G.chD: relax, nap, zobo, coconut),
  Beach food stall (fish & plantain, jollof, suya, corn, puff-puff; PH boli and fish), Drinks bar (zobo, coconut
  water, Chapman, malt, pure water), DJ + speakers "Dance to the music" (startSeq with a dance pose ov set inside
  PH.act — visible), horse ride/photo, the water (paddle, swim). Prices to be checked.
  (4) Film set (landmarks.js): Director's chair + Contracts board at Naija Lights Film Studios. Film founders shoot a
  scene (₦50k, 2h), a contract (₦60k crew, 4h, pays the client fee: advert/music video/wedding/church drama/skit
  series, 3 offers a day, one at a time, su.ct) or an episode (₦300k, 6h): walk to the chair, "Places, everyone!",
  "ACTION!", the two set actors face each other and act (n.ov humanPose gestures) with spoken lines, "CUT! That's a
  wrap!". Camera looks over the director's shoulder at the set (cam + focus). Tested: contract ₦290k paid.
- Lagos city pass (Dec 26; city sheet doc https://claude.ai/artifact/5fSaAEfSCv4ZTxqeuhUSpt, sourced). Stage 1 DONE
  (words and prices): Lagos rents Ikorodu 2500→1200, Yaba 2500 (was 4500), Surulere 8000→5000 (Ikeja/Lekki/Ikoyi
  kept: they match 2026 asking rents); Lagos move-in = 20 days' rent "agent, legal & caution fee" (jumia.js and
  airport.js moveFee; other cities still 3 days). AIR.rides in Lagos: "Danfo" and "Ride app car" names, rush hour
  (7–10am, 4–8pm) ×1.3 on keke/danfo/car (r.rush → "rush-hour fare"), new BRT row (k≥3 km, ₦45/km clamped
  ₦430–1,710, fixed fare, own lane, terminal wait). Food: campus mix puff-puff ₦600/5, akara ₦500/4, + shawarma
  ₦3,000 and bottled water ₦300; PH campus boli and fish ₦2,500; beach + shawarma ₦3,500, bottled water ₦400.
  Stage 2 DONE (Dec 26, all six markets since MK is shared): cheeky 35% offer (vexed lines "You wan cut my neck?",
  "send me back to my village"), "I be your regular customer" (G.mkReg[trader] purchases; works if bought before,
  else 30% bluff), students "Abeg, I be student" (50%: −8% ask, −5% floor), jara 30% on food buys (+1 free),
  first market visit tip "Shine your eye" (G.siy), Lagos greetings How far / Wetin dey / Omo (citylang greet),
  nudge "Sapa don land!" in Lagos. Next stages (need owner approval):
  Stage 3 DONE (Dec 26, landmarks.js EXTRA + markets.js): Lagos "Bar Beach" pin → "Elegushi Beach" (Lekki/Ikate, 13,10.6;
  old saves' G.lmAt migrated by fixOld()), gate fee ₦1,500 added to the ride price ("incl. gate fee"), ⛱️ cabana ₦5,000.
  New "Tarkwa Bay" pin (-3,12.4): ride to the CMS jetty (Marina, map 0,4) + boat ₦2,000 each way (+20 min, rows "+ boat"),
  beach ticket ₦2,000; calm-bay swim, 🏄🏾 surf lesson ₦5,000 (once a day), lighthouse walk; no horses or beach party.
  Sources: Elegushi gate ₦1,000–2,000 (Nairametrics May 2026), Tarkwa ticket ₦2,000 (Wikipedia); boat fares only
  from 2020 (₦300–750) — ₦2,000 and the surf/cabana prices are to be checked.
  Stage 4 DONE (Dec 26, lagoslife.js LAGOS, Lagos only; boxes look like the money tips, id #llbox):
  go-slow hawkers once a day after a rush-hour keke/danfo/ride-app trip (60%; AIR.rideRow wrapped; BRT has its own lane,
  no hawkers): pure water ₦100, sausage roll ₦500, plantain chips ₦500, groundnuts ₦300, cold malt ₦700; 6% KAI
  officers → item dropped + warning (law: buyers and sellers, fine up to ₦90,000). Sanitation Saturday: last Saturday of
  each 4-week game month 6:30–8:30am (resumed Apr 2026, no movement restriction, no fine): join = 1.5h Rep +4 Mood +4
  Hygiene −10 (G.sanD). Owambe: some Fridays 5–9pm (45%, G.owW week) invite for Saturday 12–5pm; aso-ebi ₦25,000 (Rep
  bonus), ride ₦1,200; owView menu (eat, dance, transfer gift ₦5,000 legal, spray ₦5,000 marked illegal under CBN Act
  s.21 with 8% viral-video Rep −6, network/meet(), souvenir + go home). MENU EVENT, no walk-in event hall yet. Ajo (Lagos
  name; akawo is the Okrika/PH word): Mama Alajo offers once (8–11am, job/trade/business or ₦20k+): ₦500/1k/2k/5k a day,
  collected 8–11am while in Lagos (missed if short), payout after 31 days minus one day's contribution; 2% she vanishes.
  G.ajo {a,s,n,miss,last}; Inventory shows "🪙 Ajo". Prices (hawker items, aso-ebi, gifts) to be checked.
- FIXED (Dec 26, owner): rides are judged by ARRIVAL time. AIR.late(row,r,[open,close]) greys out a ride that arrives
  after closing or before opening ("You'd get there at 8:20pm · closed then"); close may pass midnight (club [18,26]).
  Used by LMK.trip (OPEN per kind), PLC.trip (D[k].open) and TRAVEL.go (HRS bank [8,16], club [18,26]; club under 18
  still blocked). Leaving early to arrive at opening time is now allowed. Checked: the long-trek row on the way back
  was already disabled ("Too far to trek") — not a bug.
- Dec 26 owner decision: NO multiplayer. Naija Hustle stays a single-player game (async multiplayer and live presence
  are dropped from the plan). Competitor Lagos Life/Vatar was reviewed: its complaints are money too easy, money
  exploits via player transfers, lag/outages, empty world at quiet hours, shallow/repetitive, materialism/begging,
  stranger-chat safety. Our edge: NPC-filled cities, deeper simulation, tight economy — keep money hard-earned.
- Ride menu look (Dec 26, owner: keep us distinct from Lagos Life/Vatar's white sheet with prices on the right):
  AIR.rideRow draws a green-and-white "motor park ticket" (.tk/.tki/.tkn/.tkp, CSS #tkcss in airport.js; styled via
  #pn button.a:has(.tk)): emoji badge, ride name + "Arrive about 5:00pm", tilted dashed fare stamp (free = gold),
  side notches, dashed tear line above the time/notes. Note: class .rt was already taken (receipt total).
- First-play guide DONE (Dec 26, guide.js GUIDE): 12-step skippable tour shown once to a new game after the welcome
  popup (G.gd=1 when finished/skipped; saves past day 1 are marked done). Game paused (pauseGame, pause screen hidden;
  clock frozen, tested). Green ring (#gdR, big box-shadow) on the real control + green/white card (#gdC): walking
  (#joy), action button (hidden at start: ring drawn at hudx's spot right 14/bottom 92 + an "example" pill), needs
  (#hxB), goals (#hxO), time (#hxD), money (#hxM), My life (#hxP), map/phone/inventory (#hxMap/#hxPh/#hxInv), finish.
  Removes #hx.dim so the bottom bar shows. Replay: Pause → "📖 How to play" (#gdP); closing it returns to the pause
  screen.
- Release basics DONE (Dec 26, owner approved): three.js r128 BUNDLED in lib/ (three.min.js, GLTFLoader.js,
  SkeletonUtils.js from npm three@0.128.0, identical to the old CDN version; lib/three.js-LICENSE.txt + licenses/);
  index.html loads lib/ first and only document.write()s the cdnjs/jsDelivr copy if THREE / THREE.GLTFLoader /
  THREE.SkeletonUtils is missing (tested with the CDNs blocked: no outside requests). bld.py now writes /tmp/t/real.html
  and copies lib/ (local.html also uses lib/). release.js REL: Pause screen rows "Talk: Pidgin/English/Mixed" (G.lang)
  and "Local languages: On/Off" (G.loc) + note, and "📜 Credits" (#relC: "A Damani game · made by Damani Group" (owner, Dec 27), made-in-code list, MakeHuman CC0,
  Kenney CC0, three.js MIT with full licence text). README.md rewritten (all files, how to run, settings, credits,
  still-to-check). ASSET_REGISTER: three.js row → bundled, music/sounds row added.
- MAIN GAME ARTIFACT UPDATED (Dec 27, owner said yes): slug 2d094855-23b5-48ea-8895-4102db732805 now version
  1798380707-c6f1 = exactly the preview's 59 files (sha256 checked, same as preview 1798380601-8cda). Was a single
  3.1 MB index.html from Dec 12. Save key unchanged ("naija-hustle-v2"), so saves on that page continue.
  From now on the main artifact again needs the owner's approval for each update.
  Dec 29 (owner said yes): main updated to 1798502782-bf63 = preview 1798502173-d234 + airport.js NaN guard (gym, walk fix).
  Dec 30 (owner said "fix these things first then update the main game"): main updated to 1798609518-034d = preview
  1798609505-4836 (all 62 files, sha256 checked): body moves stages 1–4.
  Jan 1 2027 (owner said "Yeah"): main updated to 1798764642-7f43 = preview 1798763180-cab6 (all 64 files, sha256
  checked): wardrobe stages 1–2 + reshaped agbada.
  Jan 1 2027 (owner said "Yes update it"): main updated to 1798802965-2e46 = preview 1798802398-f9bb (all 65 files, sha256
  checked): empty flats + furnish.js, start money by age, Damani Home store, short walls, rooms, wider doorways.
- Play-test (Dec 28, headless phone-size run as a UNILAG 100L student in Lagos, real taps): creation, guide, joystick,
  inventory/phone/My life/map, supermarket (basket → drinks fridge → rice → queue → pay → bag home), campus shuttle +
  small chops + faculty, Balogun danfo from Mushin bus stop, home, bed menu all work; no JS errors. Hardening: AIR.rides
  treats a missing distance as 1 km (a bad call had turned cash into NaN). Seen, not fixed yet (owner to decide): money
  tips box on day 1 for a student with ₦15k (₦6k/day costs) incl. a bank-loan tip at age 17; long action-button labels
  truncate ("Go into the Tech H…"); NPC speech bubbles near the screen edge get clipped.
- FIXED (Dec 29, owner: "the character hangs ~3 s then snaps and does the activity"): PH.walk (index.html) started
  while seated never moved (seated players can't walk) — found by testing "drink water" from the parlour sofa: stuck
  20 s+. Now PH.walk stands up first (PI.sd=0, waits for !PI.sit), and if the player stops getting closer for 0.8 s
  within 1.6 m of the spot it glides the last bit (0.35 s) instead of freezing. Normal walks unchanged (tested).
- Gym workouts you can see (Dec 29, owner; gym.js GYM): BUILD.gym wrapped (patch(): spot fns replaced, new
  "Dumbbells" spot at the rack 5.6,1.7, I.tick chained). Each machine is a startSeq; the room tick draws the body
  after animW (state S): Treadmill (free one at -3.6; step up onto the belt y .26, face the console, run pose by pace,
  belt stripes scroll; Easy jog 30m Fit +3 / Steady run 1h Fit +6 / Sprint intervals 30m Fit +5), Bench press (sit,
  lie back about the hips — head to the rack, legs bent off the end — lift the rack bar, reps with the bar following
  the hands, re-rack, sit up; Light 30m Fit +3 / Heavy 1h Fit +6), Punching bag (guard, jab-cross, bag swings on a
  spring; 3 rounds 30m Fit +2 Mood +10 Stress −10 / 6 rounds 1h Fit +4 Mood +15 Stress −15), Dumbbells (pick up a pair
  — two rack dumbbells hide, hand-held ones follow the hands — curls; 30m Fit +3). Same pass rule (hasPass) and
  "too tired" check (chk me:20). The old tap game (equip/tapGame) is no longer used by the gym. Cancel steps off /
  re-racks / sits up properly. Screenshots checked from above and from the side.
- Body moves stage 1 (Dec 29, owner approved free Quaternius packs; both UAL1 and UAL2 Standard zips uploaded, CC0):
  anims.js ANIM + animdata.js (ANIMDATA). Clips retargeted offline in the headless page (tools/anim/bake.py): limbs by
  bone direction (clavicle/upper arm/forearm/thigh/shin follow the source bone's world direction), pelvis/spine/neck/
  head/feet by world-rotation delta; stored per bone as rotation from each rig's rest pose (humanPose(o,{}) → o.R0),
  int8, 15–30 fps (export.py). MakeHuman spine order: spine05 is lowest (spine_01→sp5, spine_03→sp1). Used: walk =
  Walk_Formal_Loop (stride 1.33 m per cycle, matches the game's 4.6 rad/m phase), idle = Idle_Loop softened 50% on
  arms/legs, sit = Sitting_Idle_Loop; jog baked, not used yet. animW: ANIM.pre(o) before humanPose, ANIM.post(o,mw,sws,
  ph,t,o.ovw) after (blend idle→walk by mw, →sit by sws; activity poses ovw win). humanPose starts with ANIM.reset(r)
  when r.aD (a clip touched it) so later poses (bed, gym, film) don't keep clip shoulder/neck turns (the main script's
  humanPose can't be wrapped from outside). Pause → "Moves: New / Classic" (localStorage nh_moves). NOT changed:
  street crowd npcAnim (talk/dance/run kinds), activity overlays, vehicles. Credits + ASSET_REGISTER + licenses updated.
  Next (owner to decide): more clips (UAL2 Consume for eating/drinking, Idle_TalkingPhone, Sitting_Talking, Dance,
  Push, PickUp, Farm_*), street crowd, sit-down/stand-up transitions.
- Body moves stage 2 (Dec 29, owner "Yes" to eating, drinking, phone calls): NO eating or drinking clip exists in
  either free pack (UAL2 "Consume" is a reach-out-and-grab move, checked on the mannequin), so eating/drinking keep
  the old hand-to-mouth poses (NEEDS.mimic, drinkOv, eatOv). Phone calls are now visible (anims.js PHONE):
  Idle_TalkingPhone_Loop baked as an UPPER-BODY layer (ANIM layer(): pl.lay={c,w,tw}, MASK sp3 .5/sp1 .8/neck/head .7/
  clavicles/arms; legs keep idle/walk/sit, works in Classic too), dark phone prop placed each frame between the right
  wrist and the head, screen to the cheek. PHONE.talk(who,[[me,them]],sec) shows both lines as bubbles (me, then
  "📞 Who: …", 3.7 s apart). Triggers: Phone app callMenu say() (life.js; closes the phone so you see the call, result
  as a toast; not when family is at home), and any #pn menu click on an option starting 📞 / "Call …" or a 📞 popup
  answered (not Ignore/Decline/Later/No…). Looks only: the call's own go()/use() charges time and stats, once.
  Refused while an activity runs or asleep; stops if one starts. Tested outdoors, at home, popup ignore = no call.
- Body moves stage 3 (Dec 29, owner "Yes"): talking + dancing (anims.js; clips talk = Idle_Talking_Loop, sitTalk =
  Sitting_Talking_Loop, dance = Dance_Loop; animdata.js ~32 KB). Conversations (social.js SOC.CV, Moves = New): ANIM.conv
  — the player gestures while CV.state==="say", the partner while CV.w.talking (outdoor NP via animW/post, indoor via
  npcAnim), the listener stands/sits easy (idle/sit clip); weight eases 0↔1. Indoor people: npcAnim (index.html) is now
  npcAnim0 + ANIM.npc(r,kind): "dance" → Dance_Loop, "talk" → Idle_Talking, "idle" → idle clip (club dancers, beach DJ
  crowd, room NPCs, wardrobe preview); "serve"/"run" and npcs with their own n.ov unchanged. Player dancing: full-body
  layer (pl.lay full:1). Beach "Dance to the music" holds it for the activity (ANIM.hold("dance",on), landmarks.js
  danceNow); any #pn option starting 💃/🕺 or "Dance" (club tap game, owambe, events) plays ANIM.moment("dance",8) and
  keeps going while a 💃/🕺 panel is open (max 25 s); stops if you walk away. Tested: conversation exchange (player
  cvw .87 while saying, partner .98 while replying), club 7pm tap game, beach DJ; phone, gym unchanged.
- Body moves stage 4 (Dec 30, owner "fix these things first then update the main game"): animdata.js ~42 KB adds
  sitIn = Sitting_Enter, sitOut = Sitting_Exit, pick = PickUp_Table. (1) Sitting down / standing up: ANIM.post picks
  Sitting_Enter or Sitting_Exit by the direction sws moves (o.swP/o.swD) and samples it by progress (once(): no wrap);
  the player's sit move takes .8 s with Moves New (was .45; index.html PI.sw). (2) Arm-only activity poses no longer
  freeze the legs: if the overlay (studyOverlay / ovf → o.lastOv) has no hL/hR/kL/kR/sw keys, the clip drives the body
  and only the bones those keys use (ARMK: aL/eL/oL → clavicle/upper arm/forearm/wrist, sp → root+spine, hd/hy → neck/
  head) are put back from the old pose — basket/trolley carry, eating standing, need gestures, talk pose. (3) Hand-
  animated walkers use clips: supermarket shoppers (walkPose → ANIM.pose walk/idle), salon staff (map.js), "run" kind
  NPCs → Jog_Fwd_Loop (gym treadmills, park joggers). Street crowds and market walkers already went through animW.
  (4) Supermarket: trolley → walking legs with both hands on the handle; picking an item with a trolley plays
  PickUp_Table on the right arm/chest (ANIM.oneShot, UPM mask); with a basket the old left-arm reach stays (basket is
  in the right hand). UAL Push_Loop was not used: it is a heavy shove, not a trolley push. Tested sit in/out frames,
  trolley walk + pick, gym, phone, conversation, club, beach, walk timings — no errors.
- Wardrobe stage 1 (Jan 1 2027, owner: "the clothes are just so ugly and boring"): new fabrics.js (FAB, loads before
  wardrobe.js): every cloth painted in code on a 512 px seamless tile (256 on Low phones) with a palette from the chosen
  colour — ankara (wax-print medallions, petals, crackle), ankara2 (seed-pod swirls), adire (indigo resist squares,
  mottled dye), asooke (woven strips, gold threads, eyelets), lace (corded flowers), NEW george (madras check + gold
  thread) and kente (strip blocks; pat_george/pat_kente unlock like aso-oke), stripes/check/dots/denim, plain weave and
  knit grain. FAB.tri(): cloth is printed tri-planar from the garment's rest-pose position (TILE metres per tile) instead
  of the garments' UVs, so motifs keep one size and backs/sleeves are no longer smeared. WARD.fit(m,n) (called from mkP
  for every body): tops lifted 9 mm and wrappers/skirts 5 mm along normals once per geometry (no jagged hem where tops
  meet bottoms); plain clothes get the weave/knit grain. template ankara()/fabTex() use FAB. WARD.gele(): new head-tie —
  snug cap + 11 pleats fanning round the back of the head (hat gele and the "gele" hairstyle). Wardrobe preview fits the
  whole body. Not changed yet (stage 2 ideas): garment shapes (agbada, senator collar/embroidery, blazer lapels, sleeves),
  new garments (dresses, shorts, jerseys), accessories, wardrobe layout. Fabric designs are original, made in code.
- Wardrobe stage 2 (Jan 1 2027, owner "Yes"): new garments.js (GARM; loads after fabrics.js), called from WARD.extras →
  GARM.apply(r,o) at the end of mkP. All in code. (1) The fabric shader (FAB.tri, program key nhTri2) gained per-material
  uniforms gCut/gSkin/gTrim/gJ/gE (FAB.gU): cuts by rest-pose position — sleeveless / short / ¾ sleeves (|x| > a joint
  distance discards), knee / midi skirts & wrappers (y below discards), shorts & capris (trousers drawn in skin colour
  below the hem: the body has NO leg mesh, the trousers mesh stands in for the legs; short skirts make the trousers
  visible as legs, m.userData.asLegs). Cropped tops were tried and dropped: there is no belly skin under the clothes.
  (2) Trims painted by position (gTrim.w bits): 1 collar band, 2 embroidered placket + diamonds, 4 cuffs, 8 blazer
  lapels (darker) + 2 buttons, 16 hoodie pocket + strings, 32 jersey sleeve stripes + back number (7-segment digits,
  o.jn), 64 agbada U-neck embroidery. Defaults: senator/buba gold, hoodie/jersey white, blazer tone; o.trim picks
  Matching/Gold/White/Black/No trim. (3) New agbada: generated robe (56×20 grid, elliptical, shoulders → wide sides →
  shins) skinned to spine01/spine05 (arms move inside) with the front below the hips partly on the thighs (sitting/
  walking push the cloth); replaces the low_robe blob (hidden) for the player, outfits and NPCs. Jan 1 (owner: "looks like a box"): reshaped — 72×26 grid, wide over the arms (W0 = shoulder+.31) easing in to the hem (W1 = shoulder+.17), sides much shorter than the front (hem rises with |x|^3.2), vertical folds that deepen toward the hem (weaker on the side edges) and diagonal drape lines falling from the shoulders. (4) Jewellery (o.bead
  1 coral / 3 two strands / 2 gold chain as an InstancedMesh on spine01; o.ear gold hoops on the head; o.watch on the
  left forearm). (5) Hems: the top 14 cm of trousers/wrappers/skirts is pulled in 13 mm (WARD.fit, nhWaist) so waistbands
  never poke through tops at the back. Wardrobe: new top "Football jersey" (shirt mesh, number picker 7/9/10/11/23),
  Style row (cuts per top), Trim row, Length row (trousers/skirt/wrap), Jewellery row. New look fields are optional
  (cut, len, trim, jn, bead, ear, watch); old saves unchanged. Not done: bags, dresses as one piece, real cloth motion.
- Furnishing your own place, stage 1 (Jan 1 2027, owner; furnish.js FURN + jumia.js): renting (alone or with roommates)
  now starts EMPTY for new games and for anyone moving out of the family house (G.furN): no mattress, fan, cooler/fridge,
  gas cooker, TV or chair (landlord's table + chair, clothes rail, your laptop stay). JUMIA.has(k) = owned (G.fur[k]!=null)
  for EMPTYK [bed,fan,fridge,cooker,tv,sofa]; old saves, family house and own house are furnished exactly as before. Mummy or
  Papa (FAMILY.fam) send ₦100,000 ONCE (G.fmD; popup when free after the guide; bank if you have an account, else cash);
  the unspent part (G.furG, 7 days) does not count for the "Have ₦100,000" goal (lifestart wealth()). Cheapest versions now
  cost money when you own none (ITEMS p0): foam mattress ₦45k, 16" fan ₦15k, cooler box ₦15k, 2-burner cooker ₦12k, plastic
  chair ₦8k, 24" TV ₦45k (starter set bed+fan+cooler+cooker ≈ ₦87k). Tiers re-priced from Dec 2026 Nigerian price pages:
  fan 18" ₦30k / rechargeable ₦75k / solar ₦118k; fridge table-top ₦90k / single-door ₦230k / double-door ₦400k; TV 32" ₦65k /
  55" ₦400k / NEW 65" QLED ₦860k; bed + orthopaedic ₦170k; king ₦350k (to be checked); sofa and cooker upgrades unchanged (to be
  checked). No bed: wrapper on the floor (I.bedInfo floor; Stress +6 Health −2 each morning). No fan: Stress +2. No cooler/
  fridge: "Food shelf" (I.fr kind shelf) and fresh food/fruit/meat spoil overnight; cooler box loses only raw meat/fish. No
  cooker: can't cook (FURN.noCooker). No TV: no watching (FURN.noTV). Goal line "Furnish your place" until bed/fan/cooler/
  cooker. Old "Furnish your room ₦150k / Upgrade the flat" desk buttons hidden for G.furN saves. New walk-in store "Damani
  Home & Electronics" (places.js furn, 9am–7pm, map pin in every city, toilet for customers): displays of every level with
  prices; small things carried home free (fan ≤18", cooler, table-top cooker, plastic chair, small TV), else same-day van
  ₦3,000 (2 h); Damani Online stays free next morning. Stage 2 ideas (not built): choose where furniture goes, colours.
  START MONEY (Jan 1, owner): the "Where will you live?" screen (index.html homeUI/startFund) now says, by the age typed at
  creation: 25 and under "📲 Mummy/Papa/Your parents just sent you ₦150,000" (L.par); 26+ "💰 You've saved ₦150,000"
  (FURN.START). Only if you RENT: cash = ₦20,000 + ₦150,000 − move-in; family-house players keep ₦20,000. Each area shows
  "₦X left for furniture" (this also fixes Lagos: Ikorodu/Yaba/Surulere are open at the start). No second gift in game
  (G.fmD=1, G.furW = who sent it / "me"); an info popup "Your place is empty" (G.furGift=2) shows after the guide. G.furG =
  unspent part, excluded from the ₦100,000 goal for 7 days. Moving out of the family house later: parents send ₦100,000
  only if age() ≤ 25, otherwise just the info popup. Still seen: "Just got paid" feeling on the in-game gift.
- Short walls + rooms (Jan 1 2027, owner: "I don't want walls in the way … not able to pass through"; owner: no street view
  from inside, so homes stay separate indoor scenes). index.html indoor wall loop: every I.walls wall gets its own clipping
  plane (R.localClippingEnabled); outer walls behind the room (w.outer, camera inside) stay full height, all others are cut
  to waist height (w.cutY, default 1.02 m; bathroom 1.2) and lower smoothly; wall decor above the cut hides. Rented flat
  outer walls: back + right full, front + left (bathroom side) cut. Pause → "Walls indoors: Low / Full" (anims.js row,
  localStorage nh_walls, window.CUTW; Full = the old fading walls). Places built with room() already had 1.2 m walls;
  the supermarket's fwalls are unchanged. Rented flat (not family house / own house) now has rooms: bedroom back-left (wood
  floor, 1.4 m doorway, first roommate's mattress inside), kitchen back-right (tiled, wide open side), parlour across the
  front; waist-high partitions with collision (wl.inner); floor labels BEDROOM/KITCHEN/PARLOUR. The dining table moved to
  the parlour (TABLE/SEAT at x .9, z −.38/0; spot "Dining table"). Wider doorways: bathroom 1.0 → 1.35 m (template +
  bath.js sol), family house side door 1.0 → 1.3 m and inner doors 1.0 → 1.4 m (family.js, same centres). Path tests:
  bed, kitchen, cooler, bathroom, dining, front door, family parlour sofa all reached, no sticking. Not done: seamless
  house-on-the-street view (owner said not needed while inside).
- Transport: stage 4 (ride-hailing) awaits approval. Balogun market: phase 1 (environment) done;
  vendor/bargaining now live in all six main markets (see Market traders above).
- Civic/political information (stage 8) needs verified sources; not started.

## Key mechanics
- Graphics tier per phone (crowd.js + NH_TIER() in index.html): picked once from the GPU, RAM and cores, stored
  in localStorage (nh_gfx = player's choice, nh_gfx_auto = guess). Low loads humans_lite.glb (same rigs, ~30%
  triangles, 4 MB; made with gltf-transform simplify + dense accessors for three r128) and draws only the
  nearest 14 NPCs within 24 m; Medium hides NPCs beyond 38 m or the nearest 30; High draws everything.
  Hiding uses render layers, never .visible. Low/high people-file switch applies on next launch.
- Game clock: `G.t` in game minutes. `CLK` (top of the main script) = game minutes per real second;
  currently 1 (1 game hour per real minute). Timed activities run at 4.5 × their ⏩ speed regardless.
- Needs (needs.js, one engine, game time only, charged exactly once per clock change):
  `G.fd` = Energy (nourishment, was "Food"), `G.en` = Sleep (was "Energy"), `G.th` = Thirst (new),
  `G.hy` Hygiene, `G.mo` Mood, `G.sm` Smarts. Secondary: `G.hp` Health, `G.bl` Bladder, `G.st` Stress,
  `G.rep`, `G.fam`. Rates and modifiers live in `NEEDS.CFG`
  (per game hour awake, Dec 23 slower: Energy 1.4, Hygiene .9, Thirst 1.9, Sleep 2.2, Bladder 1.3; activity costs ×.45,
  work thirst .1/max 6. Was 2.5/1.5/3.5/3/2.1, act .6: owner spent 20 of 25 minutes refilling needs).
  Sitting indoors or riding a vehicle rests Sleep (+3/h, cap 75). Activities that skip hours list their own
  costs; `NEEDS.adjust` makes those the total, so nothing is charged twice.
- Bag: `G.bag` — door reminder when leaving home without water; eat/drink from Inventory anywhere.
- Saves: localStorage; `loadGame` merges into `fresh()` so new fields get defaults.

## Files (main ones)
index.html (engine, world, interiors, UI, save) · nudge.js · reactions.js · mood.js · shopbag.js · citylang.js · airport.js · techhub.js · travel.js · startup.js · chat.js · places.js · toil.js · foodstuff.js · uni.js · office.js · wc.js · townhall.js · landmarks.js · needs.js · lifestart.js (age, life stage, life goals) · events.js (life events) · markets.js (city markets + map places) · citymap.js (bird's-eye map) · create.js (green-white creation, studio) · hudx.js (fullscreen HUD) · perf.js (Camera → Performance: FPS meter + 30 s phone test) · wardrobe.js ·
transport.js + balogun.js (bus/taxi trips, Lagos Island) · jamb.js · invest.js · bank.js · life.js
(sleep, bladder) · bath.js (hygiene) · family.js/house.js/homekit.js (home life) · map.js · street.js
(traffic, hawkers) · supermarket.js · jumia.js · careers.js · social.js · lang.js (English/Pidgin/Mixed) ·
move.js (pathing, stuck recovery) · music.js · kit.js / kenney-data.js (props) · humans.glb (MakeHuman rigs).
See ASSET_REGISTER.md and licenses/ for third-party assets.

/* Naija Hustle — the big market of each city, and the places shown on the bird's-eye city map.
   CITY[rg]   : the market you reach by bus (built by balogun.js with this city's theme) and the trip wording.
   PLACES[rg] : landmarks for the city map. Positions are a stylised layout (not survey-accurate), units ≈ map
                tiles; x east, z south. kind picks the little 3D model. go: where tapping "Go" takes you
                ("home" street, "market" bus trip, or an "around town" place); no go = shown on the map only, for now.
   Names are real public places and markets; shop signs inside markets are fictional. The landmark lists were written
   without web search: they are meant to be checked and corrected. */
const MKTS=(()=>{
const CITY={
 lagos:{mk:"Balogun Market",dist:"Lagos Island",stop:"CMS",short:"CMS",arch:["BALOGUN MARKET","LAGOS ISLAND"],km:9,
  via:["Ojuelegba","Costain","Third Mainland Bridge","Obalende"],jam:"Third Mainland Bridge",rain:"Ojuelegba",near:"Ojuelegba",
  call:[["CMS! CMS! Enter with your change o!","CMS! CMS! Get in, have your change ready!"],["Obalende, CMS! Wole wole!","Obalende, CMS! Get in, get in!"]],
  sky:0xa9d3ee},
 ph:{mk:"Mile 1 Market",dist:"Diobu",stop:"Mile 1",short:"Mile 1",arch:["MILE ONE MARKET","DIOBU · PORT HARCOURT"],km:7,
  via:["Rumuokoro","Rumuola","Garrison","Ikwerre Road"],jam:"Ikwerre Road",rain:"Rumuola",near:"Rumuola",
  call:[["Mile One! Mile One! Enter with change!","Mile One! Mile One! Get in, have your change ready!"],["Ikwerre Road, Mile One! Oya!","Ikwerre Road, Mile One! Let's go!"]],
  sky:0xb3cfe0,plaster:["#d9c7a6","#c9b28f","#e6dcc9","#b8a78d","#d1a98a","#c2c9b6","#e0c9a0","#bfa38a"],arch2:[0x1f6f50,0xf6d34a],
  signs:[["Ibinabo Fabrics & Wrappers","George · Lace · Ankara","#0f5132","#fde68a"],["Tamuno Fish Market Ventures","Dried fish · Crayfish · Periwinkle","#7c2d12","#ffedd5"],["Ogechi Shoes & Bags","Shoes · Bags · Belts","#1e3a8a","#e0f2fe"],["Boma Electronics","Phones · Chargers · Fans","#111827","#facc15"],["Sokari Provisions","Rice · Garri · Oil","#7a1f2b","#fff1d6"],["Diepreye Kitchen Wares","Pots · Coolers · Buckets","#065f46","#d1fae5"],["Ibim Fashion House","Tailoring · Ready-made","#5b2a86","#ede9fe"],["Kelechi Phone Hub","Repairs · Accessories","#0c4a6e","#e0f2fe"]]},
 abuja:{mk:"Wuse Market",dist:"Wuse",stop:"Wuse Market",short:"Wuse",arch:["WUSE MARKET","ZONE 5 · ABUJA"],km:8,
  via:["Berger","Wuse Zone 4","Herbert Macaulay Way","Wuse Zone 5"],jam:"Berger Junction",rain:"Wuse Zone 4",near:"Berger",
  call:[["Wuse! Wuse Market! Enter quick!","Wuse! Wuse Market! Get in quickly!"],["Berger, Wuse! Shiga!","Berger, Wuse! Get in!"]],
  sky:0xbcd6ea,plaster:["#e8e1d3","#d6d0c4","#cfd8dc","#e2d6bf","#c9c2b0","#d8cbb0","#bfc7cc","#e6dfcf"],arch2:[0x0f5132,0xffffff],
  signs:[["Hajiya Amina Textiles","Atamfa · Lace · Brocade","#14532d","#f0fdf4"],["Emeka Spare Parts & Electricals","Cables · Bulbs · Sockets","#1e3a8a","#e0f2fe"],["Zainab Fresh Foods","Yam · Tomatoes · Peppers","#7c2d12","#ffedd5"],["Capital Shoes Plaza","Shoes · Sandals · Bags","#111827","#fde68a"],["Ngozi Provisions","Rice · Beans · Oil","#7a1f2b","#fff1d6"],["Musa & Sons Kitchen","Pots · Flasks · Coolers","#065f46","#d1fae5"],["Gwari Crafts Corner","Pottery · Baskets","#78350f","#fef3c7"],["Zone 5 Phone Village","Phones · Repairs","#0c4a6e","#e0f2fe"]]},
 kano:{mk:"Sabon Gari Market",dist:"Sabon Gari",stop:"Sabon Gari",short:"Sabon Gari",arch:["SABON GARI MARKET","KANO"],km:6,
  via:["Kofar Nassarawa","Bompai Road","Ibrahim Taiwo Road","Sabon Gari"],jam:"Ibrahim Taiwo Road",rain:"Bompai Road",near:"Kofar Nassarawa",
  call:[["Sabon Gari! Sabon Gari! Shiga!","Sabon Gari! Sabon Gari! Get in!"],["Kofar Nassarawa, Sabon Gari! Mu je!","Kofar Nassarawa, Sabon Gari! Let's go!"]],
  sky:0xd9cfb8,fog:0xe2d6bd,plaster:["#d6a77a","#c98f63","#e0b98e","#b9805a","#d8b48c","#c4956b","#e2c39b","#ad7350"],arch2:[0x7c2d12,0xfef3c7],dust:1,
  signs:[["Alhaji Sani Grains & Cereals","Millet · Sorghum · Maize","#78350f","#fef3c7"],["Kano Kola & Spices","Kola nut · Daddawa · Pepper","#7c2d12","#ffedd5"],["Chinedu Electronics","Phones · TVs · Fans","#1e3a8a","#e0f2fe"],["Hauwa Fabrics","Atamfa · Lace · Brocade","#14532d","#f0fdf4"],["Ifeanyi Spare Parts","Motorcycle parts · Tyres","#111827","#facc15"],["Dawakin Leather Works","Bags · Sandals · Babban riga","#7a4a1f","#fde68a"],["Sabon Gari Provisions","Rice · Spaghetti · Oil","#7a1f2b","#fff1d6"],["Aminu Pots & Coolers","Kitchen wares","#065f46","#d1fae5"]],
  robes:1},
 enugu:{mk:"Ogbete Main Market",dist:"Ogbete",stop:"Ogbete",short:"Ogbete",arch:["OGBETE MAIN MARKET","ENUGU · COAL CITY"],km:6,
  via:["Abakpa","Ogui Road","Okpara Avenue","Ogbete"],jam:"Ogui Road",rain:"Okpara Avenue",near:"Abakpa",
  call:[["Ogbete! Main Market! Enter!","Ogbete! Main Market! Get in!"],["Ogui, Ogbete! Bia, bia!","Ogui, Ogbete! Come, come!"]],
  sky:0xaccbe2,plaster:["#d8c2a0","#c6a27e","#e3d3b9","#b7957a","#cfb08c","#c0b59a","#e2c7a4","#a98a6e"],arch2:[0x0f172a,0xfacc15],hills:1,
  signs:[["Chief Okafor & Sons","Building materials · Cement","#1f2937","#facc15"],["Adaeze Lace & Wrappers","Lace · George · Isiagu","#7a1f2b","#fff1d6"],["Coal City Shoes","Shoes · Bags · Belts","#0f172a","#e0f2fe"],["Nkechi Provisions","Rice · Garri · Ogbono","#14532d","#f0fdf4"],["Uche Electronics","Phones · Generators","#1e3a8a","#e0f2fe"],["Ngozi Kitchen World","Pots · Mortars · Coolers","#065f46","#d1fae5"],["Ebuka Auto Spare Parts","Car parts · Tyres","#111827","#fde68a"],["Ada Fashion Home","Tailoring · Ready-made","#5b2a86","#ede9fe"]]},
 ibadan:{mk:"Dugbe Market",dist:"Dugbe",stop:"Dugbe",short:"Dugbe",arch:["DUGBE MARKET","IBADAN"],km:7,
  via:["Mokola","Sabo","Adamasingba","Dugbe"],jam:"Mokola roundabout",rain:"Sabo",near:"Mokola",
  call:[["Dugbe! Dugbe! Wole pelu change!","Dugbe! Dugbe! Get in with your change!"],["Mokola, Dugbe! Wole wole!","Mokola, Dugbe! Get in, get in!"]],
  sky:0xb6cfe0,plaster:["#c9a27e","#d7b996","#b78c68","#e1c9a6","#c4a588","#a57e5e","#d9bf9a","#bf9874"],arch2:[0x7a1f2b,0xfde68a],rust:1,
  signs:[["Iya Basira Adire House","Adire · Kampala · Aso-oke","#1e3a8a","#e0f2fe"],["Baba Rasaki Foodstuff","Gari · Elubo · Beans","#78350f","#fef3c7"],["Oluyole Shoes & Bags","Shoes · Bags · Belts","#111827","#fde68a"],["Ibadan Electronics Hub","Phones · Fans · TVs","#0c4a6e","#e0f2fe"],["Mama Bisi Kitchen Wares","Pots · Coolers · Buckets","#065f46","#d1fae5"],["Alhaja Kudi Fabrics","Lace · Ankara · Aso-ebi","#5b2a86","#ede9fe"],["Dugbe Provisions Store","Rice · Damani Noodles · Oil","#7a1f2b","#fff1d6"],["Akin Spare Parts","Okada parts · Tyres","#1f2937","#facc15"]]}};

/* landmarks for the bird's-eye map: [name, kind, x, z, short note, go] */
const PLACES={
 lagos:{water:[["lagoon",-2,-4,26,8],["sea",0,17,64,10]],areas:[["Yaba",-9,-13],["Surulere",-14,-6],["Ikeja",-15,-22],["Lagos Island",-1,3],["Ikoyi",6,1],["Victoria Island",6,8],["Lekki",17,7]],
  p:[["Balogun Market","market",-2,4,"Lagos Island · the city's biggest textile and everything market","market"],["Third Mainland Bridge","bridge",-6,-4,"Long bridge across the lagoon"],["National Theatre","theatre",-12,-9.6,"Iganmu · the famous 'military cap' building"],
   ["Tafawa Balewa Square","square",1,5,"Lagos Island · parades and events"],["Freedom Park","park",-3,6,"Old colonial prison, now arts and culture"],["Lekki-Ikoyi Link Bridge","bridge",11,3,"Cable bridge from Ikoyi to Lekki"],
   ["Lekki Conservation Centre","park",22,9,"Forest canopy walkway"],["Elegushi Beach","beach",13,10.6,"Lekki (Ikate) · royal family beach, gate fee"],["Tarkwa Bay","beach",-3,12.4,"By the harbour · boat from the CMS jetty"],["Teslim Balogun Stadium","stadium",-12,-7,"Surulere · football and athletics"],
   ["University of Lagos","uni",-6,-10,"Akoka · UNILAG, by the lagoon"],["Lagos State University","uni",-26,-3,"Ojo · LASU"],["Lagos State University of Science and Technology","uni",4,-24,"Ikorodu · LASUSTECH"],["Pan-Atlantic University","uni",25,4,"Lekki · PAU (private)"],["Caleb University","uni",13,-29,"Imota · private"],["Computer Village","market",-14,-20,"Ikeja · phones and gadgets"],["Murtala Muhammed Airport","airport",-18,-26,"Ikeja · domestic and international flights"]]},
 ph:{water:[["river",8,6,40,9],["creek",-14,10,14,4]],areas:[["Diobu",-6,-2],["GRA",2,-6],["Trans-Amadi",10,-4],["Old Township",4,2],["Rumuokoro",-4,-16],["Choba",-18,-14]],
  p:[["Mile 1 Market","market",-6,-1,"Diobu · the busiest market in Port Harcourt","market"],["Pleasure Park","park",-2,-10,"Family park with rides and a lake"],["Isaac Boro Park","park",3,0,"Park named after the Ijaw hero"],
   ["Port Harcourt Tourist Beach","beach",9,0.6,"By the river, fish and drinks"],["Yakubu Gowon Stadium","stadium",4,-8,"Elekahia · football"],["Rivers State Government House","govt",1,-4,"Old GRA"],
   ["Trans-Amadi Industrial Area","industry",11,-5,"Oil and gas companies"],["University of Port Harcourt","uni",-18,-13,"Choba · UNIPORT"],["Rivers State University","uni",-2,-9,"Nkpolu-Oroworukwo · RSU"],["Ignatius Ajuru University of Education","uni",-12,-6,"Rumuolumeni · IAUE"],["PAMO University of Medical Sciences","uni",16,-10,"Elelenwo · PUMS (private)"],["Madonna University","uni",-26,-27,"Elele · private, about an hour away"],["Port Harcourt Airport","airport",-16,-24,"Omagwa · flights"]]},
 abuja:{water:[["lake",-12,-2,7,5]],areas:[["Wuse",-2,-2],["Garki",2,6],["Maitama",-4,-10],["Central Area",5,-2],["Asokoro",12,4],["Jabi",-12,-6]],
  p:[["Wuse Market","market",-3,-1,"Wuse Zone 5 · food, fabrics, everything","market"],["Aso Rock","rock",14,-6,"The great rock behind the Presidential Villa"],["National Mosque","mosque",3,-3,"Central Area · golden dome"],
   ["National Christian Centre","church",6,-1,"Central Area · tall spires"],["Eagle Square","square",8,1,"Independence parades"],["Millennium Park","park",-1,-9,"Maitama · Abuja's largest park"],
   ["Jabi Lake","park",-12,-4,"Lakeside walks and boats"],["Moshood Abiola National Stadium","stadium",-16,6,"Big stadium on the airport road"],["Nnamdi Azikiwe Airport","airport",-24,14,"Flights in and out of Abuja"],["University of Abuja","uni",-27,5,"Gwagwalada · UniAbuja"],["Nasarawa State University","uni",24,0,"Keffi · NSUK, about an hour away"],["Baze University","uni",-15,-8,"Jabi · private"],["Nile University of Nigeria","uni",-9,-9,"Jabi · private"],
   ["Zuma Rock","rock",-26,-14,"On the road north to Kaduna"]]},
 kano:{water:[["pond",2,4,4,3]],areas:[["Kano Old City",-6,2],["Sabon Gari",6,-4],["Nassarawa GRA",8,6],["Fagge",0,-8],["Gwale",-12,6]],
  p:[["Sabon Gari Market","market",6,-5,"Busy market of electronics, foodstuff and more","market"],["Kurmi Market","market",-7,4,"Old city · centuries-old market"],["Emir's Palace","palace",-4,6,"Gidan Rumfa · the Emir of Kano's palace"],
   ["Kofar Mata Dye Pits","dye",-9,0,"Indigo dyeing pits, hundreds of years old"],["Gidan Makama Museum","museum",-3,8,"History of Kano"],["Kano Central Mosque","mosque",-5,4,"Next to the Emir's Palace"],
   ["Dala Hill","rock",-10,-4,"Where Kano began"],["Ancient City Walls","wall",-14,3,"Old walls and gates (Kofar)"],["Sani Abacha Stadium","stadium",2,10,"Kofar Mata · football"],
   ["Bayero University","uni",-18,-10,"BUK · New Campus"],["Aliko Dangote University of Science and Technology","uni",22,10,"Wudil · ADUSTECH"],["Yusuf Maitama Sule University","uni",-1,5,"Kofar Nasarawa · YUMSUK"],["Skyline University Nigeria","uni",4,10,"Kano city · SUN (private)"],["Maryam Abacha American University of Nigeria","uni",14,2,"Hotoro · MAAUN (private)"],["Mallam Aminu Kano Airport","airport",14,-14,"Flights and the Hajj"]]},
 enugu:{water:[["stream",-12,6,10,3]],areas:[["Ogbete",-2,2],["Coal Camp",-6,6],["Independence Layout",8,-2],["GRA",4,-8],["Abakpa",0,-16],["Uwani",-6,-2]],
  p:[["Ogbete Main Market","market",-2,3,"The main market of Enugu","market"],["Okpara Square","square",3,-2,"Parades and rallies"],["Nnamdi Azikiwe Stadium","stadium",-4,-4,"Football · Rangers International"],
   ["Polo Park","mall",6,-8,"Shopping and cinema"],["Ngwo Pine Forest","park",-18,-6,"Pine trees, caves and a waterfall"],["Milliken Hill","rock",-14,-10,"Winding hill road with views"],
   ["Old Coal Mines","industry",-10,8,"Where Coal City got its name"],["UNEC","uni",-8,-1,"University of Nigeria, Enugu Campus"],["Enugu State University of Science and Technology","uni",12,22,"Agbani · ESUT, about 40 minutes away"],["Enugu State University of Medical and Applied Sciences","uni",-20,-24,"Igbo-Eno · ESUMAS"],["Godfrey Okoye University","uni",6,-12,"Thinkers Corner · GOU (private)"],["Coal City University","uni",16,-12,"Emene · CCU (private)"],["Akanu Ibiam Airport","airport",14,-18,"Emene · flights"]]},
 ibadan:{water:[["dam",-16,-8,6,4]],areas:[["Dugbe",-2,0],["Mokola",-4,-8],["Bodija",4,-10],["Challenge",2,10],["Iwo Road",12,-2],["Mapo",6,2]],
  p:[["Dugbe Market","market",-2,1,"Big market in the city centre","market"],["Cocoa House","tower",0,-2,"Once the tallest building in Nigeria"],["Mapo Hall","hall",6,3,"Colonial city hall on Mapo Hill"],
   ["Bower's Tower","tower",9,-4,"Oke Aare · views over the whole city"],["University of Ibadan","uni",-6,-14,"UI, Nigeria's first university"],["First Technical University","uni",18,-6,"Ibadan · Tech-U"],["Ladoke Akintola University of Technology","uni",-24,-26,"Ogbomoso · LAUTECH, about 1½ hours away"],["Lead City University","uni",10,10,"Ibadan · LCU (private)"],["Dominican University","uni",0,-12,"Samonda · DUI (private)"],["Agodi Gardens","park",4,-6,"Park and zoo"],
   ["Bodija Market","market",5,-11,"Foodstuff market"],["Obafemi Awolowo Stadium","stadium",-8,-2,"Liberty Stadium · Africa's first stadium"],["Iwo Road","junction",13,-2,"Busy interchange"],["Eleiyele Dam","park",-16,-11,"Reservoir and lake"]]}};
const cur=()=>CITY[(typeof G!=="undefined"&&G&&G.rg)||"lagos"]||CITY.lagos;
const places=()=>PLACES[(typeof G!=="undefined"&&G&&G.rg)||"lagos"]||PLACES.lagos;
return{CITY,PLACES,cur,places}})();

/* Naija Hustle · JAMB (UTME) and course-based questions.
   JAMB in the game: four papers. Use of English and Mathematics for everybody (the game's rule),
   plus two subjects that match the course you want to study. You choose Easy, Medium or Hard.
   University lectures and level exams also ask questions from your own course.
   Loaded before the main script; uses its globals (G, cur, QZ, quizView, draw, use, chk, ms, money, day, shuf) lazily. */
const JAMB=(()=>{
/* [question, [correct, wrong, wrong, wrong], level 1-3, why] */
const SUB={
 eng:{n:"Use of English",q:[
  ["Choose the word opposite in meaning to “generous”.",["stingy","kind","wealthy","honest"],1,"Generous means giving freely; stingy means unwilling to give."],
  ["Choose the correct spelling.",["accommodation","acommodation","accomodation","acomodation"],1,"Accommodation has a double c and a double m."],
  ["She ___ to school every day.",["walks","walk","walking","have walked"],1,"A singular subject in the simple present takes -s: she walks."],
  ["Choose the word nearest in meaning to “begin”.",["start","end","delay","finish"],1,"Begin and start mean the same thing."],
  ["The plural of “child” is…",["children","childs","childes","childrens"],1,"Child has an irregular plural: children."],
  ["Neither the teacher nor the students ___ in the class.",["were","was","is","has been"],2,"With neither…nor, the verb agrees with the nearer subject: students were."],
  ["He has been living in Lagos ___ 2015.",["since","for","from","at"],2,"Use since with a point in time and for with a length of time."],
  ["“The man is a philanthropist” means he…",["gives generously to help others","studies stamps","dislikes people","collects debts"],2,"A philanthropist donates money or time to help others."],
  ["Identify the figure of speech: “The wind whispered through the trees.”",["personification","simile","hyperbole","metaphor"],2,"The wind is given a human action (whispering)."],
  ["One of the boys ___ lost his bag.",["has","have","are","were"],2,"The subject is “one”, which is singular."],
  ["The idiom “to bury the hatchet” means to…",["make peace","hide a weapon","start a fight","dig a hole"],3,"To bury the hatchet is to end a quarrel."],
  ["Which word has the same vowel sound as “seat”?",["key","set","sit","sat"],3,"Seat and key share the long /iː/ sound."],
  ["Choose the correctly punctuated sentence.",["It's time the dog had its dinner.","Its time the dog had it's dinner.","It's time the dog had it's dinner.","Its time the dog had its dinner."],3,"It's = it is; its (no apostrophe) shows possession."],
  ["If I ___ you, I would apologise.",["were","was","am","had been"],3,"Unreal conditions take the subjunctive: if I were you."],
  ["Choose the word opposite in meaning to “ephemeral”.",["lasting","brief","fleeting","temporary"],3,"Ephemeral means short-lived; its opposite is lasting."]]},
 mat:{n:"Mathematics",q:[
  ["Simplify 3/4 + 1/8.",["7/8","4/12","1/2","5/8"],1,"3/4 = 6/8, and 6/8 + 1/8 = 7/8."],
  ["What is 15% of ₦2,000?",["₦300","₦150","₦200","₦30"],1,"0.15 × 2,000 = 300."],
  ["Solve 2x + 5 = 17.",["x = 6","x = 11","x = 7","x = 8.5"],1,"2x = 12, so x = 6."],
  ["The mean of 4, 6, 8 and 10 is…",["7","6","8","28"],1,"(4 + 6 + 8 + 10) ÷ 4 = 28 ÷ 4 = 7."],
  ["Write 0.25 as a fraction in its lowest terms.",["1/4","25/10","2/5","1/25"],1,"0.25 = 25/100 = 1/4."],
  ["Solve x² − 5x + 6 = 0.",["x = 2 or 3","x = −2 or −3","x = 1 or 6","x = −1 or 6"],2,"(x − 2)(x − 3) = 0."],
  ["Find the simple interest on ₦50,000 at 10% a year for 3 years.",["₦15,000","₦5,000","₦150,000","₦1,500"],2,"I = PRT/100 = 50,000 × 10 × 3 ÷ 100 = 15,000."],
  ["Evaluate log₁₀ 1000.",["3","10","100","30"],2,"10³ = 1000."],
  ["The interior angles of a pentagon add up to…",["540°","360°","720°","900°"],2,"(n − 2) × 180 = 3 × 180 = 540°."],
  ["y varies directly as x, and y = 12 when x = 4. Find y when x = 7.",["21","28","16","3"],2,"y = 3x, so y = 21."],
  ["Differentiate y = 3x² + 2x with respect to x.",["6x + 2","3x + 2","6x² + 2","x³ + x²"],3,"d/dx(3x²) = 6x and d/dx(2x) = 2."],
  ["Two fair dice are thrown. What is the probability that the total is 7?",["1/6","7/36","1/12","1/36"],3,"6 of the 36 outcomes add up to 7, and 6/36 = 1/6."],
  ["Solve 2<sup>x + 1</sup> = 32.",["x = 4","x = 5","x = 16","x = 3"],3,"32 = 2⁵, so x + 1 = 5."],
  ["Find the 10th term of the A.P. 3, 7, 11, …",["39","43","40","37"],3,"a + 9d = 3 + 9 × 4 = 39."],
  ["Evaluate the integral of 2x from x = 0 to x = 3.",["9","6","3","18"],3,"[x²] from 0 to 3 = 9 − 0 = 9."]]},
 bio:{n:"Biology",q:[
  ["The basic unit of life is the…",["cell","tissue","organ","atom"],1,"All living things are made of cells."],
  ["Which organ pumps blood round the body?",["heart","lungs","liver","kidney"],1,"The heart is the body's pump."],
  ["Green plants make their own food by…",["photosynthesis","respiration","digestion","transpiration"],1,"They use light, water and carbon dioxide to make glucose."],
  ["Malaria is caused by…",["Plasmodium, a parasite","a virus","bacteria","worms"],1,"Plasmodium is spread by the female Anopheles mosquito."],
  ["Which blood cells fight infection?",["white blood cells","red blood cells","platelets","plasma"],1,"White blood cells attack germs."],
  ["The powerhouse of the cell is the…",["mitochondrion","nucleus","ribosome","vacuole"],2,"Respiration that releases energy happens in mitochondria."],
  ["Which pigment carries oxygen in red blood cells?",["haemoglobin","chlorophyll","melanin","keratin"],2,"Haemoglobin binds oxygen in the lungs."],
  ["Insulin is produced by the…",["pancreas","liver","kidney","thyroid gland"],2,"Islets in the pancreas make insulin to lower blood sugar."],
  ["The vector of malaria is the female…",["Anopheles mosquito","Aedes mosquito","tsetse fly","housefly"],2,"Aedes spreads dengue and yellow fever; tsetse spreads sleeping sickness."],
  ["A lack of vitamin C causes…",["scurvy","rickets","night blindness","beriberi"],2,"Rickets is vitamin D, night blindness is vitamin A, beriberi is vitamin B1."],
  ["Two heterozygous tall plants (Tt × Tt) are crossed. The ratio of tall to short offspring is…",["3 : 1","1 : 1","1 : 2 : 1","all tall"],3,"TT, Tt, Tt are tall and tt is short."],
  ["The functional unit of the kidney is the…",["nephron","neuron","alveolus","villus"],3,"Nephrons filter the blood to make urine."],
  ["Which blood group is the universal red-cell donor?",["O negative","AB positive","A positive","B negative"],3,"O negative red cells carry no A, B or Rh antigens."],
  ["In which stage of cell division do chromatids move to opposite poles?",["anaphase","prophase","metaphase","telophase"],3,"Chromatids line up in metaphase and separate in anaphase."],
  ["A child with genotype SS got the S gene from…",["both parents","only the father","only the mother","a mosquito bite"],3,"Each parent passes one gene, so two AS parents have a 1 in 4 chance of an SS child."]]},
 che:{n:"Chemistry",q:[
  ["The chemical symbol for sodium is…",["Na","S","So","Sd"],1,"From its Latin name, natrium."],
  ["At sea level, pure water boils at…",["100 °C","0 °C","50 °C","212 °C"],1,"100 °C is the same as 212 °F."],
  ["A solution with pH 7 is…",["neutral","acidic","alkaline","salty"],1,"Below 7 is acidic and above 7 is alkaline."],
  ["The gas the body needs for respiration is…",["oxygen","carbon dioxide","nitrogen","hydrogen"],1,"Cells use oxygen to release energy from food."],
  ["Iron rusts when it is exposed to…",["water and oxygen","heat alone","sunlight alone","salt alone"],1,"Both water and oxygen are needed; salt only speeds it up."],
  ["How many moles are in 22 g of CO₂ (44 g/mol)?",["0.5","2","22","1"],2,"Moles = mass ÷ molar mass = 22 ÷ 44."],
  ["Which of these is a noble gas?",["argon","chlorine","oxygen","nitrogen"],2,"Argon is in Group 0 (18)."],
  ["An atom with atomic number 11 has how many outer-shell electrons?",["1","2","8","11"],2,"Its arrangement is 2, 8, 1."],
  ["Crude oil is separated into fractions by…",["fractional distillation","filtration","evaporation","crystallisation"],2,"The fractions boil at different temperatures."],
  ["Na⁺ and Cl⁻ in table salt are held by…",["ionic bonds","covalent bonds","metallic bonds","hydrogen bonds"],2,"Oppositely charged ions attract."],
  ["One mole of any gas at s.t.p. occupies…",["22.4 dm³","1 dm³","24 cm³","11.2 dm³"],3,"This is the molar volume at standard temperature and pressure."],
  ["The oxidation number of Mn in KMnO₄ is…",["+7","+2","+4","−1"],3,"+1 + Mn + 4(−2) = 0, so Mn = +7."],
  ["The general formula of the alkanes is…",["CₙH₂ₙ₊₂","CₙH₂ₙ","CₙH₂ₙ₋₂","CₙHₙ"],3,"Alkenes are CₙH₂ₙ and alkynes CₙH₂ₙ₋₂."],
  ["In 2H₂ + O₂ → 2H₂O, how much water forms from 4 g of hydrogen? (H = 1, O = 16)",["36 g","18 g","4 g","72 g"],3,"4 g of H₂ is 2 mol, which gives 2 mol of water = 36 g."],
  ["Raising the pressure on N₂ + 3H₂ ⇌ 2NH₃ shifts the equilibrium…",["to the right, making more ammonia","to the left","nowhere","so the reaction stops"],3,"The right-hand side has fewer gas molecules (2 against 4)."]]},
 phy:{n:"Physics",q:[
  ["The SI unit of force is the…",["newton","joule","watt","pascal"],1,"The joule is energy, the watt is power and the pascal is pressure."],
  ["Speed = distance ÷ …",["time","mass","force","area"],1,"Speed is how far you go per unit of time."],
  ["Which of these is a vector quantity?",["velocity","speed","mass","temperature"],1,"A vector has both size and direction."],
  ["The SI unit of electric current is the…",["ampere","volt","ohm","coulomb"],1,"Current is measured in amperes (A)."],
  ["Sound cannot travel through…",["a vacuum","water","air","steel"],1,"Sound needs a medium to travel through."],
  ["A car travels 120 km in 2 hours. Its average speed is…",["60 km/h","240 km/h","120 km/h","30 km/h"],2,"120 ÷ 2 = 60."],
  ["A 10 kg box accelerates at 2 m/s². The force on it is…",["20 N","5 N","12 N","0.2 N"],2,"F = ma = 10 × 2."],
  ["A 12 V battery is connected across a 4 Ω resistor. The current is…",["3 A","48 A","0.33 A","16 A"],2,"I = V/R = 12 ÷ 4."],
  ["Work done lifting 5 kg through 2 m (g = 10 m/s²) is…",["100 J","10 J","50 J","20 J"],2,"W = mgh = 5 × 10 × 2."],
  ["Which mirror gives a car driver a wide view behind?",["convex","concave","plane","parabolic"],2,"A convex mirror spreads light out and shows a wider area."],
  ["A ball is thrown straight up at 20 m/s (g = 10 m/s²). Its maximum height is…",["20 m","40 m","10 m","200 m"],3,"h = v²/2g = 400 ÷ 20."],
  ["A substance has a half-life of 5 days. What fraction remains after 15 days?",["1/8","1/3","1/4","1/16"],3,"Three half-lives: ½ × ½ × ½."],
  ["Three 6 Ω resistors in parallel give a total resistance of…",["2 Ω","18 Ω","6 Ω","3 Ω"],3,"1/R = 3/6, so R = 2 Ω."],
  ["The kinetic energy of a 2 kg mass moving at 3 m/s is…",["9 J","6 J","18 J","3 J"],3,"KE = ½mv² = ½ × 2 × 9."],
  ["A wave has frequency 50 Hz and wavelength 4 m. Its speed is…",["200 m/s","12.5 m/s","54 m/s","0.08 m/s"],3,"v = fλ = 50 × 4."]]},
 eco:{n:"Economics",q:[
  ["The basic economic problem is…",["scarcity","inflation","taxation","unemployment"],1,"Wants are unlimited but resources are limited."],
  ["When the price of a good rises, quantity demanded usually…",["falls","rises","stays the same","doubles"],1,"This is the law of demand."],
  ["Opportunity cost is…",["the next best alternative given up","the price of a good","the cost of production","money saved"],1,"It is what you sacrifice when you choose."],
  ["Which of these is a factor of production?",["labour","profit","inflation","tax"],1,"Land, labour, capital and entrepreneurship are the factors."],
  ["Monetary policy in Nigeria is handled by the…",["Central Bank of Nigeria","National Assembly","FIRS","Nigerian Exchange"],1,"The CBN controls money supply and interest rates."],
  ["A general and persistent rise in prices is…",["inflation","deflation","devaluation","recession"],2,"Deflation is a general fall in prices."],
  ["GDP measures…",["the total value of goods and services produced in a country in a year","the government's budget","money in banks","exports only"],2,"Gross Domestic Product is total output."],
  ["If demand is price elastic, a price cut will…",["increase total revenue","reduce total revenue","leave revenue unchanged","stop demand"],2,"Quantity rises by a bigger percentage than the price falls."],
  ["Nigeria's main source of export earnings is…",["crude oil","cocoa","groundnuts","textiles"],2,"Oil and gas earn most of Nigeria's foreign exchange."],
  ["A market with only one seller is a…",["monopoly","oligopoly","perfect competition","duopoly"],2,"Mono means one."],
  ["A 10% price rise causes a 20% fall in quantity demanded. The price elasticity of demand is…",["2","0.5","10","20"],3,"20% ÷ 10% = 2 (elastic)."],
  ["The law of diminishing returns applies when…",["more of a variable factor is added to a fixed factor","all factors increase together","prices fall","demand rises"],3,"Each extra unit of the variable factor adds less output."],
  ["Devaluing the naira is meant to…",["make Nigerian exports cheaper abroad","make imports cheaper","raise the naira's value","reduce exports"],3,"A cheaper naira makes our goods cheaper for foreign buyers."],
  ["Marginal cost is…",["the extra cost of producing one more unit","total cost divided by output","fixed cost","the selling price"],3,"Total cost divided by output is average cost."],
  ["To fight inflation, a central bank would usually…",["raise interest rates","print more money","cut taxes","lower reserve requirements"],3,"Dearer borrowing reduces spending and slows price rises."]]},
 gov:{n:"Government",q:[
  ["Nigeria became independent in…",["1960","1963","1914","1999"],1,"1 October 1960."],
  ["The head of Nigeria's executive arm is the…",["President","Senate President","Chief Justice","Speaker"],1,"The President heads the executive."],
  ["Laws are made by the…",["legislature","judiciary","executive","police"],1,"The judiciary interprets laws and the executive carries them out."],
  ["How many states does Nigeria have?",["36","30","19","12"],1,"36 states plus the FCT."],
  ["Democracy is government by…",["the people","the military","a king","one party"],1,"Government of the people, by the people, for the people."],
  ["Nigeria became a republic in…",["1963","1960","1966","1979"],2,"1 October 1963."],
  ["The National Assembly has the Senate and the…",["House of Representatives","House of Lords","Council of State","Federal Executive Council"],2,"Nigeria's legislature has two chambers."],
  ["Separation of powers is linked with…",["Montesquieu","Karl Marx","Plato","Adam Smith"],2,"He set it out in The Spirit of the Laws (1748)."],
  ["The idea of the rule of law was popularised by…",["A. V. Dicey","Montesquieu","Thomas Hobbes","Lord Lugard"],2,"Dicey wrote about it in 1885."],
  ["Northern and Southern Nigeria were amalgamated in…",["1914","1900","1960","1922"],2,"Lord Lugard carried out the amalgamation."],
  ["How many senators sit in the Nigerian Senate?",["109","360","36","774"],3,"Three per state (108) plus one for the FCT."],
  ["How many local government areas does Nigeria have?",["774","36","109","360"],3,"The Constitution lists 774."],
  ["A constitution that is hard to amend is…",["rigid","flexible","unwritten","unitary"],3,"Nigeria's constitution is rigid."],
  ["Delegated legislation means…",["laws made by other bodies under the legislature's authority","laws made by courts","laws made by soldiers","customary laws"],3,"Examples are by-laws and regulations."],
  ["Nigeria's first executive president was…",["Shehu Shagari","Nnamdi Azikiwe","Olusegun Obasanjo","Yakubu Gowon"],3,"Azikiwe was a ceremonial president; Shagari became the first executive president in 1979."]]},
 lit:{n:"Literature in English",q:[
  ["A long story written in prose is a…",["novel","poem","play","ballad"],1,"Novels are book-length prose fiction."],
  ["Who wrote “Things Fall Apart”?",["Chinua Achebe","Wole Soyinka","Chimamanda Ngozi Adichie","Ngũgĩ wa Thiong'o"],1,"Published in 1958."],
  ["A poem of 14 lines is a…",["sonnet","ode","elegy","limerick"],1,"Sonnets have 14 lines."],
  ["The main character in a story is the…",["protagonist","antagonist","narrator","author"],1,"The antagonist opposes the protagonist."],
  ["A play is written mainly to be…",["performed on stage","sung in church","read silently","painted"],1,"Drama is meant for performance."],
  ["Who wrote “The Lion and the Jewel”?",["Wole Soyinka","Chinua Achebe","Ola Rotimi","J. P. Clark"],2,"Soyinka won the Nobel Prize in 1986."],
  ["A poem that mourns the dead is an…",["elegy","ode","epic","ballad"],2,"An ode praises; an epic tells a heroic story."],
  ["“Her smile was as bright as the sun” is a…",["simile","metaphor","personification","onomatopoeia"],2,"It compares using “as”."],
  ["Okonkwo is the hero of…",["Things Fall Apart","Arrow of God","The Gods Are Not to Blame","Purple Hibiscus"],2,"Achebe's novel set in Umuofia."],
  ["Repeating consonant sounds at the start of nearby words is…",["alliteration","assonance","rhyme","irony"],2,"Assonance repeats vowel sounds."],
  ["Ola Rotimi's “The Gods Are Not to Blame” retells…",["Oedipus Rex","Hamlet","Macbeth","Antigone"],3,"It sets Sophocles' tragedy in a Yoruba kingdom."],
  ["Dramatic irony happens when…",["the audience knows something a character does not","a character tells a joke","the play ends sadly","the hero dies"],3,"The audience sees what the character cannot."],
  ["A speech in which a character alone on stage speaks their thoughts is a…",["soliloquy","aside","prologue","epilogue"],3,"Hamlet's “To be or not to be” is a soliloquy."],
  ["Who wrote “Purple Hibiscus”?",["Chimamanda Ngozi Adichie","Buchi Emecheta","Flora Nwapa","Zaynab Alkali"],3,"Adichie's first novel (2003)."],
  ["A line of iambic pentameter has how many syllables?",["ten","five","eight","twelve"],3,"Five iambs of two syllables each."]]},
 poa:{n:"Principles of Accounts",q:[
  ["Assets minus liabilities equals…",["capital","profit","sales","expenses"],1,"This comes from the accounting equation."],
  ["Money owed to a business by its customers is…",["debtors (receivables)","creditors","capital","drawings"],1,"Creditors are people the business owes."],
  ["A list of debit and credit balances drawn up to check the books is a…",["trial balance","balance sheet","cash book","invoice"],1,"If the two sides agree, the arithmetic is likely correct."],
  ["Goods or cash the owner takes for personal use are…",["drawings","sales","purchases","assets"],1,"Drawings reduce capital."],
  ["Cash received is entered on the ___ side of the cash book.",["debit","credit","both","neither"],1,"Money in is debited; money out is credited."],
  ["Sales are ₦500,000 and cost of sales is ₦300,000. Gross profit is…",["₦200,000","₦800,000","₦300,000","₦500,000"],2,"500,000 − 300,000."],
  ["Depreciation is…",["the fall in a non-current asset's value over time","money lost to theft","a tax","profit kept in the business"],2,"Wear and tear, age and obsolescence."],
  ["Rent paid in advance at the year end is shown as a…",["current asset","current liability","expense","capital"],2,"It is a benefit still to come."],
  ["Double entry means every transaction has…",["a debit and an equal credit","two debits","only a credit","no entry"],2,"That is why the trial balance agrees."],
  ["The document a seller sends to ask for payment is an…",["invoice","receipt","credit note","advice slip"],2,"A receipt is given after payment."],
  ["A machine costs ₦100,000, lasts 5 years and has no scrap value. Straight-line depreciation per year is…",["₦20,000","₦25,000","₦5,000","₦50,000"],3,"100,000 ÷ 5."],
  ["The current ratio is current assets divided by…",["current liabilities","total assets","capital","sales"],3,"It measures short-term liquidity."],
  ["Opening stock ₦20,000, purchases ₦80,000, closing stock ₦30,000. Cost of sales is…",["₦70,000","₦130,000","₦90,000","₦50,000"],3,"20,000 + 80,000 − 30,000."],
  ["A bank reconciliation statement explains the difference between…",["the cash book and the bank statement","sales and purchases","debtors and creditors","profit and capital"],3,"Unpresented cheques and bank charges cause differences."],
  ["Expenses owing at the year end are…",["current liabilities","current assets","capital","income"],3,"They have been used but not yet paid."]]},
 com:{n:"Commerce",q:[
  ["Buying and selling goods is called…",["trade","production","saving","banking"],1,"Trade is the core of commerce."],
  ["A person who buys goods for their own use is a…",["consumer","wholesaler","producer","retailer"],1,"Consumers are the final users."],
  ["Which of these is an aid to trade?",["transport","farming","mining","fishing"],1,"Transport, banking, insurance and advertising aid trade."],
  ["A retailer sells goods to…",["final consumers","manufacturers","wholesalers","the government only"],1,"Retailers are the last link in the chain."],
  ["Insurance protects people against…",["the risk of loss","profit","sales","taxes"],1,"Many people pay premiums into a pool."],
  ["A sole proprietor has…",["unlimited liability","limited liability","no liability","liability shared with shareholders"],2,"Their personal property can be used to pay business debts."],
  ["The Nigerian Exchange mainly trades in…",["shares and bonds","foodstuffs","cars","land"],2,"It is the stock exchange."],
  ["A document listing goods delivered, without prices, is a…",["delivery note","invoice","receipt","debit note"],2,"The buyer signs it on delivery."],
  ["Warehousing helps trade by…",["storing goods until they are needed","making goods","advertising goods","insuring goods"],2,"It creates time utility."],
  ["Trade between two countries is…",["foreign trade","home trade","retail trade","barter only"],2,"It is also called international trade."],
  ["In insurance, “uberrimae fidei” means…",["utmost good faith","indemnity","proximate cause","subrogation"],3,"You must disclose all material facts."],
  ["A bill of lading is used when goods are moved by…",["sea","road toll","bank loan","pipeline"],3,"It is the shipping receipt and document of title."],
  ["A company's internal rules are set out in its…",["articles of association","memorandum of understanding","invoice","prospectus"],3,"The memorandum of association covers its dealings with outsiders."],
  ["In a price quotation, CIF means…",["cost, insurance and freight","cash in full","cost including fees","carriage in front"],3,"The seller pays the shipping and the insurance."],
  ["Which of these is NOT a job of a wholesaler?",["making the goods","breaking bulk","storing goods","giving retailers credit"],3,"Manufacturers make the goods."]]}};

/* JAMB subjects for each course: English and Mathematics for everyone, plus these two */
const COMBO={med:["bio","che"],nurs:["bio","che"],pharm:["bio","che"],law:["lit","gov"],mc:["lit","gov"],cs:["phy","che"],ceng:["phy","che"],eng:["phy","che"],mech:["phy","che"],cheme:["phy","che"],
 acc:["poa","eco"],bf:["eco","poa"],econ:["eco","gov"],edu:["gov","eco"],poly:["eco","com"]};

/* questions from the course itself, used at university lectures and level exams */
const CQ={
 med:[["The longest bone in the human body is the…",["femur","tibia","humerus","spine"],1,"The femur is the thigh bone."],
  ["How many chambers does the human heart have?",["4","2","3","6"],1,"Two atria and two ventricles."],
  ["A normal adult resting pulse is about…",["60–100 beats per minute","20–40 beats per minute","120–160 beats per minute","200 beats per minute"],2,"Outside this range needs checking."],
  ["Which organ produces bile?",["liver","gall bladder","pancreas","stomach"],2,"The liver makes bile; the gall bladder stores it."],
  ["The first-line treatment for uncomplicated malaria in Nigeria is…",["artemisinin-based combination therapy (ACT)","chloroquine alone","penicillin","paracetamol alone"],3,"Chloroquine resistance is widespread."],
  ["A normal adult fasting blood glucose is roughly…",["3.9–5.5 mmol/L","10–15 mmol/L","0.5–1 mmol/L","20–25 mmol/L"],3,"7.0 mmol/L or more when fasting suggests diabetes."]],
 nurs:[["Normal body temperature is about…",["37 °C","32 °C","40 °C","35 °C"],1,"Above about 38 °C is a fever."],
  ["Washing hands between patients mainly prevents…",["the spread of infection","pain","bleeding","fever"],1,"Hand hygiene is the most important infection-control step."],
  ["Oral rehydration solution treats…",["dehydration from diarrhoea","malaria","fractures","headache"],2,"It replaces water and salts."],
  ["A normal adult blood pressure is about…",["120/80 mmHg","180/110 mmHg","80/40 mmHg","200/120 mmHg"],2,"140/90 or more is high."],
  ["Turning a bedridden patient every 2 hours prevents…",["pressure sores","malaria","diabetes","anaemia"],3,"Constant pressure cuts off blood flow to the skin."],
  ["“Right patient, right drug, right dose, right route, right time” is about…",["giving medicines safely","dressing wounds","keeping records","infection control"],3,"These are the five rights of medication."]],
 pharm:[["Paracetamol is mainly used to relieve…",["pain and fever","bacterial infection","allergies","high blood pressure"],1,"It is an analgesic and antipyretic."],
  ["Antibiotics work against…",["bacteria","viruses","colds and flu","headaches"],1,"They do not kill viruses."],
  ["Why must a patient finish a full course of antibiotics?",["to stop resistant bacteria developing","to save money","to cure viruses","to sleep better"],2,"Surviving bacteria can become resistant."],
  ["In Nigeria, food and drugs are regulated by…",["NAFDAC","FRSC","INEC","NCC"],2,"The National Agency for Food and Drug Administration and Control."],
  ["A drug's half-life is…",["the time for its blood level to fall by half","the time it takes to start working","half the dose","the time until it expires"],3,"It helps decide how often a dose is given."],
  ["A drug taken by mouth that is partly broken down by the liver before reaching the blood undergoes…",["first-pass metabolism","excretion","absorption failure","an allergy"],3,"This is why some drugs are injected instead."]],
 law:[["The highest court in Nigeria is the…",["Supreme Court","Court of Appeal","Federal High Court","Magistrate Court"],1,"Its decisions are final."],
  ["A person accused of a crime is presumed…",["innocent until proven guilty","guilty","rich","absent"],1,"Section 36 of the Constitution."],
  ["The supreme law of Nigeria is the…",["Constitution","Criminal Code","Penal Code","customary law"],2,"Any law that conflicts with it is void."],
  ["In contract law, “consideration” means…",["something of value given in exchange","a kind thought","the written document","a lawyer's fee"],2,"A simple contract needs offer, acceptance and consideration."],
  ["“Ultra vires” means an act is…",["beyond legal power","within the law","done in good faith","unwritten"],3,"Literally “beyond the powers”."],
  ["After the Nigerian Law School, a graduate is called to the…",["Bar","Senate","Bench","Assembly"],3,"They become a Barrister and Solicitor of the Supreme Court."]],
 cs:[["CPU stands for…",["Central Processing Unit","Computer Personal Unit","Central Program Utility","Core Power Unit"],1,"It runs program instructions."],
  ["Which of these is an input device?",["keyboard","monitor","printer","speaker"],1,"The others are output devices."],
  ["The binary number 1010 is ___ in decimal.",["10","12","8","5"],2,"8 + 2 = 10."],
  ["Which data structure is first in, first out?",["queue","stack","tree","graph"],2,"A stack is last in, first out."],
  ["Binary search on a sorted list takes…",["O(log n) time","O(n) time","O(n²) time","O(1) time"],3,"It halves the list at every step."],
  ["Which SQL command reads data from a table?",["SELECT","INSERT","DELETE","UPDATE"],3,"SELECT … FROM …"]],
 ceng:[["A logic gate that outputs 1 only when both inputs are 1 is…",["AND","OR","NOT","XOR"],1,"OR outputs 1 if either input is 1."],
  ["RAM is…",["temporary memory that is lost when power goes off","permanent storage","a type of CPU","an input device"],1,"Storage such as an SSD keeps data without power."],
  ["How many bits are in a byte?",["8","4","16","2"],2,"A byte can store 256 values."],
  ["Which gate gives the opposite of its input?",["NOT","AND","OR","NAND"],2,"It is also called an inverter."],
  ["An XOR gate with inputs 1 and 1 outputs…",["0","1","2","nothing"],3,"XOR outputs 1 only when the inputs differ."],
  ["An analogue signal is turned into digital by an…",["ADC (analogue-to-digital converter)","DAC","amplifier","oscillator"],3,"A DAC does the reverse."]],
 eng:[["Concrete is made from cement, water, sand and…",["gravel (coarse aggregate)","plastic","glass","clay only"],1,"The aggregate gives it bulk and strength."],
  ["Steel bars placed in concrete to strengthen it are…",["reinforcement (rebar)","pillars","joists","tiles"],1,"This is reinforced concrete."],
  ["Concrete is strong in…",["compression","tension","twisting","nothing"],2,"Steel is added to carry tension."],
  ["A survey instrument for measuring angles is a…",["theodolite","thermometer","voltmeter","barometer"],2,"Surveyors use it to set out roads and buildings."],
  ["A beam supported at both ends with a load in the centre bends most at…",["the middle","the supports","one end","nowhere"],3,"The bending moment is greatest at mid-span."],
  ["A soil test before building checks the soil's…",["bearing capacity","colour","smell","temperature"],3,"Weak soil needs deeper or wider foundations."]],
 mech:[["A machine that changes heat into mechanical work is an…",["engine","electric generator","transformer","switch"],1,"Car engines burn fuel to turn the wheels."],
  ["Which tool measures small lengths accurately?",["vernier caliper","hammer","spanner","chisel"],1,"It reads to fractions of a millimetre."],
  ["Gears are mainly used to…",["change speed and torque","store heat","carry electricity","cool engines"],2,"A small gear turning a big one gives more torque at lower speed."],
  ["The efficiency of a machine is…",["work output ÷ work input × 100%","input ÷ output","load × effort","speed × time"],2,"No real machine is 100% efficient."],
  ["The four strokes of a petrol engine, in order, are…",["intake, compression, power, exhaust","compression, intake, exhaust, power","power, intake, compression, exhaust","intake, power, compression, exhaust"],3,"Suck, squeeze, bang, blow."],
  ["A metal's ability to be drawn into wire is its…",["ductility","brittleness","hardness","elasticity"],3,"Copper is very ductile."]],
 cheme:[["A substance that speeds up a reaction without being used up is a…",["catalyst","reactant","product","solvent"],1,"Catalysts lower the activation energy."],
  ["A refinery turns crude oil into products such as…",["petrol, diesel and kerosene","cement and steel","cocoa and coffee","glass and paper"],1,"These are fractions of crude oil."],
  ["Distillation separates liquids by their different…",["boiling points","colours","shapes","smells"],2,"The liquid with the lower boiling point evaporates first."],
  ["The Haber process makes…",["ammonia","sulphuric acid","petrol","soap"],2,"It uses nitrogen and hydrogen over an iron catalyst."],
  ["A heat exchanger is used to…",["transfer heat between two fluids","mix chemicals","measure pressure","filter solids"],3,"It is found in almost every chemical plant."],
  ["Soap is made by reacting fats or oils with…",["an alkali such as sodium hydroxide","sulphuric acid","chlorine gas","sugar"],3,"The reaction is called saponification."]],
 acc:[["The accounting equation is…",["Assets = Liabilities + Capital","Assets = Capital − Liabilities","Profit = Assets + Capital","Sales = Cost + Tax"],1,"Both sides of the balance sheet must agree."],
  ["A company's accounts are checked by…",["an independent auditor","the sales manager","its customers","the cashier"],1,"Auditors give an opinion on whether the accounts are true and fair."],
  ["Chartered accountants in Nigeria qualify through…",["ICAN or ANAN exams","JAMB","NYSC","WAEC alone"],2,"ICAN is the Institute of Chartered Accountants of Nigeria."],
  ["Under the going concern concept, a business is expected to…",["keep operating for the foreseeable future","close next year","double its profit","be sold"],2,"Assets are valued on that basis."],
  ["IFRS stands for…",["International Financial Reporting Standards","Internal Funds Reporting System","Inland Federal Revenue Service","International Finance Registration Scheme"],3,"Nigerian listed companies report under IFRS."],
  ["Recording income when it is earned, not when cash arrives, is the…",["accruals concept","prudence concept","consistency concept","money measurement concept"],3,"Expenses are matched to the same period."]],
 bf:[["A savings account mainly pays the customer…",["interest","dividends","rent","wages"],1,"The bank pays you for keeping your money there."],
  ["A cheque is an order to pay drawn on a…",["bank","shop","school","church"],1,"The account holder signs it."],
  ["Nigeria's Monetary Policy Rate is set by the…",["CBN's Monetary Policy Committee","Senate","NDIC","Nigerian Exchange"],2,"It guides other interest rates."],
  ["The NDIC protects…",["bank depositors if a bank fails","borrowers from interest","exporters","shareholders"],2,"The Nigeria Deposit Insurance Corporation."],
  ["₦10,000 is invested at 10% compound interest for 2 years. The total becomes…",["₦12,100","₦12,000","₦11,000","₦20,000"],3,"10,000 × 1.1 × 1.1."],
  ["BVN stands for…",["Bank Verification Number","Bank Value Note","Basic Voter Number","Branch Verification Name"],3,"It links your accounts to your fingerprints and photo."]],
 mc:[["The 5 Ws and H of news are who, what, when, where, why and…",["how","here","hope","hire"],1,"A good story answers all six."],
  ["Broadcasting in Nigeria is regulated by the…",["National Broadcasting Commission (NBC)","NCC","NAFDAC","NTA"],1,"The NCC regulates telecoms; NTA is a broadcaster."],
  ["A news story with the most important facts first follows the…",["inverted pyramid","hourglass","flashback","cliffhanger"],2,"Readers get the key facts even if they stop early."],
  ["The opening paragraph of a news story is the…",["lead (intro)","byline","caption","dateline"],2,"The byline names the writer."],
  ["“Gatekeeping” in mass communication means…",["deciding what information gets published","guarding the newsroom door","paying journalists","printing newspapers"],3,"Editors are gatekeepers."],
  ["Agenda-setting theory says the media mainly influence…",["which topics people think about","election results directly","only sports news","nothing at all"],3,"The media shape what seems important."]],
 econ:[["Microeconomics studies…",["individual consumers and firms","the whole economy","only government","only banks"],1,"Macroeconomics studies the whole economy."],
  ["Money as a medium of exchange replaced…",["barter","banking","taxation","credit cards"],1,"Barter needs a double coincidence of wants."],
  ["Fiscal policy uses…",["government spending and taxes","interest rates only","exchange rates only","printing money"],2,"Monetary policy uses money supply and interest rates."],
  ["Unemployment caused by changes in technology or in an industry is…",["structural","seasonal","frictional","cyclical"],2,"Workers' skills no longer match the jobs available."],
  ["The multiplier effect means extra spending…",["raises national income by more than the first amount","reduces income","has no effect","only raises prices"],3,"One person's spending becomes another person's income."],
  ["A budget deficit happens when…",["government spending is more than revenue","revenue is more than spending","exports are more than imports","prices fall"],3,"It is usually financed by borrowing."]],
 edu:[["Universal Basic Education (UBE) in Nigeria provides…",["free and compulsory basic education","free university places","free cars","free housing"],1,"It covers primary and junior secondary school."],
  ["A lesson plan is…",["a teacher's guide for one lesson","the school timetable","an exam paper","a report card"],1,"It sets objectives, content and activities."],
  ["Nigeria's current education system is the…",["9-3-4 system","6-5-4 system","8-4-4 system","7-5-2 system"],2,"9 years of basic education, 3 of senior secondary and 4 of tertiary."],
  ["Continuous assessment means…",["assessing pupils throughout the term","one final exam only","no testing","testing teachers"],2,"Tests, assignments and projects all count."],
  ["Bloom's taxonomy classifies…",["levels of learning objectives","school buildings","types of pupils","teachers' salaries"],3,"From remembering up to creating."],
  ["Jean Piaget is best known for his theory of…",["cognitive development in children","gravity","supply and demand","evolution"],3,"Sensorimotor, preoperational, concrete and formal operational stages."]],
 poly:[["The four Ps of marketing are product, price, place and…",["promotion","profit","people","planning"],1,"Promotion includes advertising."],
  ["A business plan helps an entrepreneur to…",["set goals and raise funding","avoid tax","skip registration","hire relatives"],1,"Banks and investors ask for one."],
  ["Business names in Nigeria are registered with the…",["Corporate Affairs Commission (CAC)","NAFDAC","INEC","FRSC"],2,"The CAC registers businesses and companies."],
  ["SWOT stands for strengths, weaknesses, opportunities and…",["threats","targets","taxes","trends"],2,"It is used for strategic planning."],
  ["Span of control is…",["the number of people a manager directly supervises","a company's market share","the length of a contract","the cost of control systems"],3,"Wide spans mean flatter organisations."],
  ["At the top of Maslow's hierarchy of needs is…",["self-actualisation","safety","physiological needs","belonging"],3,"Basic needs come first, at the bottom."]]};

const LVN=["","Easy","Medium","Hard"],STAR=["","★","★★","★★★"];
const courseKey=()=>G.crs||G.want||"cs";
const subjects=k=>["eng","mat"].concat(COMBO[k]||["eco","gov"]);
function mk(raw,id){const ops=shuf(raw[1].slice());return{q:raw[0],ops,a:ops.indexOf(raw[1][0]),why:raw[3],lv:raw[2],id}}
/* pick n questions, preferring the chosen level and ones you haven't seen lately */
function pick(list,n,lv){const seen=G.jseen||[];const sc=x=>Math.abs(x.r[2]-lv)*3+(seen.includes(x.id)?4:0)+Math.random()*1.2;
 const out=list.slice().sort((a,b)=>sc(a)-sc(b)).slice(0,n);G.jseen=seen.concat(out.map(x=>x.id)).slice(-90);return out.map(x=>mk(x.r,x.id))}
const subPool=s=>SUB[s].q.map((r,i)=>({r,id:s+i}));
const crsPool=k=>(CQ[k]||[]).map((r,i)=>({r,id:"c"+k+i}));
/* done(ok) may return {go:viewFn} to choose the screen shown after the quiz */
function run(title,qs,done){const Q={title,ok:0,i:0,ans:-1,back:cur&&cur.fn,d:2,qs};Q.done=ok=>{const r=done(ok);if(r&&r.go){Q.back=r.go;return r.msg||""}return r};QZ=Q;cur={fn:quizView};draw()}

/* ---------- JAMB ---------- */
let J=null;
const FEE=7000,LESSON=3000;
function intro(mode){const k=courseKey(),c=COURSES[k],ss=subjects(k);
 const d=(mode==="exam"?"JAMB (UTME): four papers, 5 questions each, scored out of 400.":"Lesson: 3 practice questions from your JAMB subjects.")+
  "<br><br>Your course: <b>"+(c?c.n:"not chosen")+"</b>"+(c?" (cut-off about "+c.j+")":"")+"<br>Your subjects: <b>"+ss.map(s=>SUB[s].n).join(", ")+"</b><br><small>Use of English and Mathematics are compulsory. The other two depend on your course.</small>"+
  (mode==="exam"?"<br><br><small>Harder questions are worth more marks. Your Smarts help on every paper.</small>":"");
 const go=lv=>()=>mode==="exam"?begin(lv):lesson(lv);
 return{t:mode==="exam"?"📝 Write JAMB ("+money(FEE)+")":"📝 JAMB lesson ("+money(LESSON)+")",d,raw:1,
  o:[["★ Easy","Simpler questions · fewer marks for each correct answer",go(1)],["★★ Medium","Standard JAMB level",go(2)],["★★★ Hard","Tough questions · most marks for each correct answer",go(3)],["← Back","",()=>{cur={fn:J0};return null}]]}}
let J0=null;
function choose(mode){J0=cur&&cur.fn;cur={fn:()=>intro(mode)};draw();return null}
function begin(lv){const e=chk({c:-FEE,me:15});if(e){toast(e);return null}/* sitting JAMB tired or hungry costs marks on every paper */const tired=(G.en<20?6:0)+(G.fd<20?5:0)+(G.th<20?3:0);if(tired)toast("😩 You came to the exam "+[G.en<20?"exhausted":"",G.fd<20?"hungry":"",G.th<20?"thirsty":""].filter(Boolean).join(" and ")+": you lose about "+tired+" marks on every paper.");use({c:-FEE,t:3,e:-15});J={lv,i:0,sc:[],ok:[],subs:subjects(courseKey()),back:J0,tired};paper();return null}
function paperScore(ok,n,lv){const K=[0,40,50,62][lv];return Math.max(0,Math.min(100,Math.round(12+G.sm*.35+ok/n*K+Math.random()*6-(J&&J.tired||0))))}
function paper(){const s=J.subs[J.i];
 run("📝 JAMB paper "+(J.i+1)+" of 4: "+SUB[s].n+" ("+LVN[J.lv]+")",pick(subPool(s),5,J.lv),ok=>{J.ok.push(ok);J.sc.push(paperScore(ok,5,J.lv));return{go:J.i<3?between:result}})}
function between(){const s=J.subs[J.i],nx=J.subs[J.i+1];
 return{t:"✅ "+SUB[s].n+" done",raw:1,noLeave:1,d:"You got "+J.ok[J.i]+"/5 · paper score <b>"+J.sc[J.i]+"/100</b>.<br><br>Next paper: <b>"+SUB[nx].n+"</b>. Take a breath.",
  o:[["Start paper "+(J.i+2)+" ▶",SUB[nx].n,()=>{J.i++;paper();return null}]]}}
function result(){const tot=J.sc.reduce((a,b)=>a+b,0);
 if(!J.saved){J.saved=1;G.jd=day();G.jamb=Math.min(400,tot);G.jlv=J.lv;if(G.jamb>=160)ms("jamb")}
 const c=COURSES[courseKey()],msg=G.jamb>=(c?c.j:200)?"That's enough for "+(c?c.n:"your course")+" at most universities! 🔥":G.jamb>=200?"Good score!":G.jamb>=160?"Enough for polytechnic and some courses.":"E no reach. Read more and try again.";
 return{t:"🎓 Your JAMB result",raw:1,noLeave:1,d:J.subs.map((s,i)=>SUB[s].n+": <b>"+J.sc[i]+"</b> <small>("+J.ok[i]+"/5)</small>").join("<br>")+"<br><br>Total: <b>"+G.jamb+"/400</b> · "+LVN[J.lv]+" level<br>"+msg+(G.jamb>=160?"<br><small>Take your score to the Admissions desk.</small>":""),
  o:[["OK","",()=>{const b=J.back;J=null;cur=b?{fn:b}:null;draw();if(typeof hud==="function")hud();return null}]]}}
function lesson(lv){const h=hr();if(h<8||h>=18){toast("Lessons hold from 8am to 6pm.");return null}const e=chk({c:-LESSON,me:10});if(e){toast(e);return null}use({c:-LESSON,t:2,e:-10,mo:-2});
 const ss=subjects(courseKey()),pool=[].concat(...ss.map(subPool)),qs=pick(pool,3,lv),back=J0;
 run("📝 JAMB lesson ("+LVN[lv]+")",qs,ok=>{const g=2+ok+(lv-1);G.sm=cl(G.sm+g);return{go:back,msg:"Lesson teacher: “Use of English na compulsory o!” You got "+ok+"/3. Smarts +"+g+"."}});return null}

/* ---------- university: questions from your own course ---------- */
function courseQuiz(title,n,done,d){const k=courseKey(),lv=Math.max(1,Math.min(3,d||2));
 const own=pick(crsPool(k),Math.max(1,Math.round(n*.67)),lv),rest=pick([].concat(...(COMBO[k]||["eco","gov"]).map(subPool)),n-own.length,lv);
 run(title,shuf(own.concat(rest)),done)}

return{choose,courseQuiz,subjects,SUB,COMBO,CQ,names:k=>subjects(k).map(s=>SUB[s].n)}})();

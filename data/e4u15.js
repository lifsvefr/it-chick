/* International Studies · Unit 16 · International political economy: trade, money and finance */
ICA.addUnit({
  id:"e4u15", track:"e4", n:16, title:"International political economy: trade, money and finance", icon:"💱",
  blurb:"This unit covers international political economy at seminar level. It shows how scholars study power in the world economy, from Susan Strange’s structural power to hegemonic stability and the Open Economy Politics debate. It covers the trade regime from GATT to a WTO without an appeals court, mega-regional agreements and the tariff shifts of 2025–2026. It covers the dollar, exchange rates, the IMF and financial crises. It covers global value chains and geoeconomics. It ends with sovereign debt, development banks, China’s lending and the 2025 Seville conference. All of it is told neutrally and dated.",
  goals:[
    "Explain how IPE studies power in the world economy. Use Strange’s structural power, the three traditions and the hegemonic stability debate",
    "Explain comparative advantage and its winners and losers with a worked example. Describe the trade regime from GATT to the WTO’s present crisis. Cover regional agreements and the tariff shifts of 2025–2026",
    "Describe how the international monetary system has worked since Bretton Woods. Cover the dollar’s role, the de-dollarization debate, the IMF’s lending and the lessons of major financial crises",
    "Analyze global value chains and the turn to economic security, export controls, sanctions and critical minerals. Give each side’s argument and evidence",
    "Explain how sovereign debt crises are handled today and how development banks are being reformed. Cover what the evidence says about China’s lending and what the 2025 Seville conference agreed",
    "Use the unit’s vocabulary and key works to argue an IPE question in a seminar, with evidence and a counter-argument"
  ],
  read:[
    {book:"eir", where:"Chapter 8 “Global Political Economy” (Günter Walzenbach)", note:"A short, free overview chapter. Read it first as background; the lessons go further."},
    {book:"osecon", where:"Chapters 29 “Exchange Rates and International Capital Flows”, 33 “International Trade” and 34 “Globalization and Protectionism”", note:"The economics behind the politics, in plain words and without heavy math. Its examples are mostly from the United States."},
    {book:"ospol", where:"Chapter 16 “International Political Economy”, sections 16.1–16.6", note:"A gentle political-science companion: origins of IPE, the liberal economy, Bretton Woods, current issues."},
    {book:"wdr2020", where:"Overview", note:"For Lesson 4: the World Bank’s account of global value chains. Read it as one institution’s view."}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e4u15-l1", title:"IPE as a field: traditions, power and hegemony", minutes:60,
   hook:{q:"In 1970 the British scholar Susan Strange published an article in *International Affairs* about a “case of mutual neglect”. Which two fields were neglecting each other?", options:["Economics and sociology","International economics and international relations","History and political theory","International law and diplomacy"], answer:1, reveal:"**International economics and international relations.** Strange argued that economists ignored power and politics, while IR scholars treated money and trade as “low politics” beneath their notice. In the turbulent 1970s, with the end of fixed exchange rates and the oil shocks, many scholars agreed. International political economy (IPE) grew into a field of its own. This lesson looks at how that field thinks."},
   goals:[
     "Explain why IPE emerged as a field in the 1970s and what questions it asks",
     "Compare the three traditions of IPE and the idea of embedded liberalism",
     "Distinguish relational from structural power and apply Strange’s four structures",
     "Explain hegemonic stability theory and the main criticisms of it",
     "Compare Open Economy Politics with the “British school” and say what each sees and misses"
   ],
   learn:[
    {h:"From mutual neglect to a field", body:[
      {lead:"A government bans the export of a raw mineral. An economist asks what it does to prices. An IR scholar asks what it does to relations with neighbors. IPE asks both at once, and who gains power from it."},
      "The IR primer introduced [[international-political-economy|international political economy]] (IPE) and its three classic lenses (see {{international-political-economy}}). This unit takes the field to seminar level. It covers the field’s debates, its key works and the cases that seminars return to.",
      "IPE became a recognized field in the 1970s. The United States ended the dollar’s link to gold in 1971, and oil producers quadrupled prices in 1973–74. Newly independent states demanded a [[new-international-economic-order|New International Economic Order]] (see {{third-world-project}}). Robert Keohane and Joseph Nye’s *Power and Interdependence* (1977) argued that [[complex-interdependence|complex interdependence]] made economic ties a source of power, not a sideshow.",
      "Older IR textbooks called war and diplomacy “high politics” and trade and money “low politics”. IPE rejects that ranking: a currency crisis can topple a government as surely as a coup.",
      "Its questions are simple to state and hard to answer: **who gets what** from the world economy, **who makes the rules**, and **how wealth and power turn into each other**. This lesson gives you the field’s tools. The next four apply them to trade, money, value chains and debt.",
      {tip:"In a seminar, “IPE” and “global political economy” (GPE) are often used for the same field. Some scholars prefer GPE to signal that firms, markets and social groups matter as much as states."}
    ]},
    {h:"Three traditions, and a middle way", body:[
      "Robert Gilpin’s *The Political Economy of International Relations* (1987) organized the field around three “ideologies”. They remain the standard starting point:",
      {table:[
        ["Tradition","Core claim","Echo today"],
        ["[[economic-nationalism|Economic nationalism]] ([[mercantilism]])","Economic activity should serve state power; build national industry (Hamilton 1791, List 1841)","Industrial policy, “economic security” laws, export bans"],
        ["[[economic-liberalism|Liberalism]]","Markets, specialization and open trade raise everyone’s income; rules help states cooperate","The WTO, free trade agreements, Open Economy Politics"],
        ["Marxist and critical","The world economy is structured by class and by a core–periphery hierarchy","Critiques of value chains, debt and corporate power"]
      ]},
      "The critical tradition links to what you met in Unit 2: [[world-systems-theory|world-systems]] analysis and {{robert-cox|Robert Cox}}’s claim that theory is always “for someone”. Latin American [[structuralism]], from {{raul-prebisch|Raúl Prebisch}} onward, is its development-economics cousin.",
      {h:"Embedded liberalism"},
      "Many scholars add a middle position. Karl Polanyi’s *The Great Transformation* (1944) argued that when markets are pushed too far, societies push back to protect themselves: a [[double-movement|double movement]]. John Ruggie’s article on [[embedded-liberalism|embedded liberalism]] (*International Organization*, 1982) used this to explain the post-1945 order. In his account, open trade abroad was **embedded** in welfare states, capital controls and full-employment policies at home. Unit 1 met a similar idea as Dani Rodrik’s “Bretton Woods compromise” (see {{post-cold-war-order}}).",
      "Newer approaches cut across all three. **Feminist IPE** asks how the world economy depends on unpaid care work and on women’s low-paid work in export factories. It also asks why austerity and trade shocks fall differently on women and men. **Ecological political economy** asks what growth does to the planet (see {{green-theory-ir}}). **Constructivist IPE** studies how economic ideas, such as the belief that capital should flow freely, spread through institutions. Unit 9 met this in Jeffrey Chwieroth’s study of the IMF (see {{ios-as-bureaucracies}}).",
      {key:"The three traditions are lenses, not teams. Most governments mix them: open in some sectors, protective in others."}
    ]},
    {h:"Power in the world economy: Susan Strange", body:[
      "{{susan-strange|Susan Strange}} gave IPE its most cited idea of power. In *States and Markets* (1988) she distinguished two kinds:",
      {list:[
        "**[[relational-power|Relational power]]**: A gets B to do something B would not otherwise do (a threat of tariffs, an offer of a loan).",
        "**[[structural-power|Structural power]]**: the power to shape the frameworks within which others, states, firms and people, have to operate. Whoever sets the structure decides which choices are even available."
      ]},
      "She identified four primary structures:",
      {fig:'<svg viewBox="0 0 340 372"><rect class="d-panel" x="10" y="8" width="320" height="56" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Structural power</text><text class="s" x="170" y="52" text-anchor="middle">shaping the frameworks others must work in</text><rect class="d-rose" x="10" y="76" width="156" height="110" rx="8" stroke-width="2"/><text x="88" y="102" text-anchor="middle">Security</text><text class="s" x="88" y="126" text-anchor="middle">Who protects whom,</text><text class="s" x="88" y="144" text-anchor="middle">on what terms</text><text class="s" x="88" y="168" text-anchor="middle">e.g. alliances, bases</text><rect class="d-gold" x="174" y="76" width="156" height="110" rx="8" stroke-width="2"/><text x="252" y="102" text-anchor="middle">Production</text><text class="s" x="252" y="126" text-anchor="middle">What is made, where,</text><text class="s" x="252" y="144" text-anchor="middle">by whom, and how</text><text class="s" x="252" y="168" text-anchor="middle">e.g. value chains</text><rect class="d-lup" x="10" y="196" width="156" height="110" rx="8" stroke-width="2"/><text x="88" y="222" text-anchor="middle">Finance</text><text class="s" x="88" y="246" text-anchor="middle">Who creates and</text><text class="s" x="88" y="264" text-anchor="middle">controls credit</text><text class="s" x="88" y="288" text-anchor="middle">e.g. the dollar, banks</text><rect class="d-sage" x="174" y="196" width="156" height="110" rx="8" stroke-width="2"/><text x="252" y="222" text-anchor="middle">Knowledge</text><text class="s" x="252" y="246" text-anchor="middle">What is known and</text><text class="s" x="252" y="264" text-anchor="middle">who owns it</text><text class="s" x="252" y="288" text-anchor="middle">e.g. patents, chip designs</text><rect class="d-soft" x="10" y="316" width="320" height="50" rx="8" stroke-width="2"/><text x="170" y="337" text-anchor="middle">Relational power</text><text class="s" x="170" y="356" text-anchor="middle">A gets B to do what B would not otherwise do</text></svg>', alt:"A panel labeled structural power, meaning shaping the frameworks others must work in, is above four boxes: security (who protects whom, on what terms, for example alliances and bases), production (what is made, where, by whom and how, for example value chains), finance (who creates and controls credit, for example the dollar and banks) and knowledge (what is known and who owns it, for example patents and chip designs). Below them a separate box defines relational power: A gets B to do what B would not otherwise do.", cap:"Strange’s four structures (1988). The structures interact: power in one can be used in another."},
      "The idea travels well. A country whose currency other states hold has power in the finance structure. A firm that owns key chip designs has power in the knowledge structure. In “The Persistent Myth of Lost Hegemony” (*International Organization*, 1987), Strange used it to reject the 1980s fashion for predicting US decline. Japan was rich, she argued, but the United States still shaped the structures.",
      "Her later book, *The Retreat of the State* (1996), argued that markets and firms were taking over authority once held by states. Unit 13 discussed this as [[private-authority|private authority]] (see {{private-authority}})."
    ]},
    {h:"Hegemonic stability and its critics", body:[
      "Units 1 and 2 met [[hegemonic-stability-theory|hegemonic stability theory]]. Charles Kindleberger wrote *The World in Depression, 1929–1939* (1973). He argued that the world economy needs a **stabilizer**. In his account, this is one country that keeps its market open in bad times, lends when others stop, and acts as lender of last resort in a panic. In the 1930s Britain could not and the United States would not.",
      "Political scientists generalized the idea (see {{hegemonic-stability-debate}}). Stephen Krasner wrote “State Power and the Structure of International Trade” (*World Politics*, 1976). He argued that a dominant, highly productive state prefers an open trading system and has the power to build one. {{robert-gilpin|Gilpin}} linked the rise and decline of hegemons to the opening and closing of the world economy.",
      "The critics were many:",
      {list:[
        "**Keohane** (*After Hegemony*, 1984): institutions can keep cooperation going after a hegemon declines (see {{neoliberal-institutionalism}}).",
        "**Duncan Snidal** (“The Limits of Hegemonic Stability Theory”, *International Organization*, 1985): a small group of states can provide [[global-public-good|public goods]] together. He added that a “hegemon” may be coercive rather than benevolent, and make others pay.",
        "**Strange** (1987): the decline was a myth in the first place.",
        "**Historians** questioned whether Britain in the 19th century really imposed open trade on others."
      ]},
      "The debate is alive again. As of November 2026, some scholars read US tariffs and sanctions since 2025 as a hegemon stepping back from the system it built. Others read them as a hegemon using its structural power more openly. Others again ask whether China, the EU or a group of states could share the stabilizer’s role. Seminars expect you to set out these readings, not to pick a prophecy."
    ]},
    {h:"Two ways of doing IPE", body:[
      "Benjamin Cohen’s *International Political Economy: An Intellectual History* (2008) described a transatlantic divide. Most seminars still use his labels, with caution.",
      {table:[
        ["","[[open-economy-politics|Open Economy Politics]] (“American school”)","[[british-school-ipe|“British school”]]"],
        ["Question","What explains a policy or outcome?","Who benefits from the system, and how could it change?"],
        ["Method","Economic theory, hypotheses, data, often statistics","History, interdisciplinary reading, normative argument"],
        ["Key names","Lake (2009), Frieden, Rogowski","Strange, Cox; journals *RIPE* (1994) and *New Political Economy* (1996)"],
        ["Strength","Clear, testable claims","Sees power, structures and change"],
        ["Critique","Takes the system as given","Claims can be hard to test"]
      ]},
      "David Lake set out OEP’s three-step logic in “Open Economy Politics: A Critical Review” (*Review of International Organizations*, 2009):",
      {fig:'<svg viewBox="0 0 340 296"><defs><marker id="u15a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 Z"/></marker></defs><rect class="d-lup" x="20" y="8" width="300" height="70" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">1 Interests</text><text class="s" x="170" y="52" text-anchor="middle">Who gains or loses from a policy,</text><text class="s" x="170" y="68" text-anchor="middle">derived from economic theory</text><path class="d-ink" d="M170,80 V102" stroke-width="2" marker-end="url(#u15a1)"/><rect class="d-gold" x="20" y="108" width="300" height="70" rx="8" stroke-width="2"/><text x="170" y="132" text-anchor="middle">2 Domestic institutions</text><text class="s" x="170" y="152" text-anchor="middle">How elections, parties and lobbies</text><text class="s" x="170" y="168" text-anchor="middle">add those interests up</text><path class="d-ink" d="M170,180 V202" stroke-width="2" marker-end="url(#u15a1)"/><rect class="d-sage" x="20" y="208" width="300" height="70" rx="8" stroke-width="2"/><text x="170" y="232" text-anchor="middle">3 International bargaining</text><text class="s" x="170" y="252" text-anchor="middle">How states with these preferences</text><text class="s" x="170" y="268" text-anchor="middle">negotiate the final outcome</text></svg>', alt:"Three boxes connected by downward arrows. Box 1, interests: who gains or loses from a policy, derived from economic theory. Box 2, domestic institutions: how elections, parties and lobbies add those interests up. Box 3, international bargaining: how states with these preferences negotiate the final outcome.", cap:"The Open Economy Politics chain, after Lake (2009). Critics say it starts too late: it takes the world economy’s structure as given."},
      "Critics of Cohen’s map add a third point: both “schools” are Anglophone. They point out that Latin American structuralists, Japanese and Korean debates on the [[developmental-state|developmental state]] (see {{japan-economic-miracle}}), and Chinese, Indian and African scholarship asked IPE questions long before. A growing “global IPE” literature, like the Global IR you met in Unit 2 (see {{global-ir}}), tries to bring them in.",
      {ex:"**Task:** the fictional state of Norland keeps a 40% tariff on imported rice although most economists say it raises food prices. Explain the tariff with the three steps of {{ipe-schools|Open Economy Politics}}.\n1. First I derive **interests** from economic position, because OEP starts there. Rice farmers gain from the tariff: it raises the price they receive. Urban consumers lose, but each loses a little. Norland’s car exporters fear that partners will retaliate against their cars.\n2. Next I ask which interests are **organized**. Farmers are concentrated in a few regions and have a strong cooperative association. Consumers are many and scattered, so each has little reason to lobby. This is the classic logic of collective action.\n3. Then I look at **domestic institutions**, because OEP’s second step asks how interests are turned into policy. Suppose Norland’s electoral districts give rural areas more seats per voter than cities. Then farmers’ votes weigh more than their numbers.\n4. Then I add **international bargaining**, the third step. Norland’s trade partners want the tariff cut. In a trade negotiation, Norland’s government can trade small cuts on rice for gains for its car exporters, so the tariff falls slowly rather than disappearing.\n5. Finally I note what OEP **leaves out**, as its critics say: it takes the world rice market and the WTO’s rules as given, and does not ask how ideas about food security shape what farmers and voters want.\n**Result:** “Norland’s rice tariff persists because concentrated, well-organized farmers benefit, rural over-representation magnifies their voice, and the government uses gradual cuts as a bargaining chip abroad. A ‘British school’ scholar would add questions about food security ideas and the structure of the world market.”\n**Common mistake:** stopping at interests. Many countries have rice farmers; OEP’s explanatory work is done by institutions and bargaining.", label:"Worked example: Open Economy Politics step by step"}
    ]},
    {h:"Worked example: one export ban, several lenses", body:[
      {ex:"In January 2020 Indonesia banned exports of nickel ore, so that the ore would be processed at home. Investment in smelters followed, much of it by Chinese firms, and Indonesia is now by far the world’s largest nickel producer. The EU challenged the ban at the WTO; a panel ruled against Indonesia in 2022, and Indonesia appealed to an Appellate Body that could not hear the case (Lesson 2).\n\n• **Economic nationalism:** a legitimate way to move up the value chain, as today’s rich countries once did.\n• **Liberalism:** an export restriction that breaks WTO rules and raises costs for others.\n• **OEP:** which groups gained (smelter investors, the government) or lost (ore exporters), and how they lobbied.\n• **Strange:** who gains structural power in the production structure of batteries.\n• **Critical:** what happens to workers, forests and communities around the smelters.", label:"Worked example"},
      "Each lens notices something real. A good seminar answer names the lens it is using and the evidence each one would need.",
      {terms:["economic-nationalism","embedded-liberalism","double-movement","relational-power","structural-power","open-economy-politics","british-school-ipe"]}
    ]}
   ],
   try:[
    {id:"e4u15-l1-x1", type:"match", q:"Match each scholar to the idea.", pairs:[
      ["Susan Strange","Structural power across security, production, finance and knowledge","*States and Markets* (1988)."],
      ["Charles Kindleberger","The world economy needs a stabilizer; in the 1930s there was none","*The World in Depression, 1929–1939* (1973)."],
      ["Robert Gilpin","IPE’s three ideologies: liberalism, nationalism and Marxism","*The Political Economy of International Relations* (1987)."],
      ["John Ruggie","Embedded liberalism: open trade abroad, social protection at home","*International Organization* (1982)."],
      ["Karl Polanyi","The double movement: societies push back against unregulated markets","*The Great Transformation* (1944)."],
      ["Benjamin Cohen","A transatlantic divide between American and British schools of IPE","*International Political Economy: An Intellectual History* (2008)."]
    ]},
    {id:"e4u15-l1-x2", type:"sort", q:"Is each example mainly **relational** or **structural** power?", buckets:["Relational power","Structural power"], items:[
      {t:"A government threatens a 25% tariff unless a neighbor changes its policy", b:0, why:"A specific demand backed by a threat: A trying to get B to do something."},
      {t:"Much of the trade between other countries is invoiced in one country’s currency", b:1, why:"It shapes the framework in which everyone else trades: power in the finance structure."},
      {t:"A lender offers a loan if the borrower cuts its budget deficit", b:0, why:"A bargain between two actors over one decision."},
      {t:"A handful of firms own the designs that most of the world’s advanced chips depend on", b:1, why:"Control of the knowledge structure, which limits everyone’s options."},
      {t:"An alliance leader’s security guarantee shapes which economic partners its allies choose", b:1, why:"Power in the security structure spilling into production and trade."}
    ]},
    {id:"e4u15-l1-x3", type:"sort", q:"Which of Strange’s four structures does each example mainly concern?", buckets:["Security","Production","Finance","Knowledge"], items:[
      {t:"Who hosts foreign military bases and on what terms", b:0, why:"Protection and its price: the security structure."},
      {t:"Where cars are assembled and where their batteries are made", b:1, why:"What is made, where and by whom: production."},
      {t:"Which central banks can borrow dollars from the US Federal Reserve in a panic", b:2, why:"Access to credit and liquidity: finance."},
      {t:"Who holds the patents for a new vaccine", b:3, why:"Ownership of knowledge and technology."},
      {t:"Which banks are allowed to use an international payments network", b:2, why:"Control of the channels of credit and payment."}
    ]},
    {id:"e4u15-l1-x4", type:"mcq", q:"Which criticism of hegemonic stability theory did Duncan Snidal make in 1985?", options:[
      {t:"A small group of states can supply public goods together, and a hegemon may be coercive rather than benevolent", ok:true, why:"Right. “The Limits of Hegemonic Stability Theory” questioned both the need for one leader and the assumption that the leader is generous."},
      {t:"The United States never declined, so the theory’s puzzle is false", why:"That was Strange’s argument in 1987, about structural power."},
      {t:"Institutions persist after hegemony because they keep providing information", why:"That was Keohane’s argument in *After Hegemony* (1984)."},
      {t:"The 1930s Depression was caused by too much openness", why:"No critic cited here argued this; Kindleberger blamed the absence of a stabilizer."}
    ]},
    {id:"e4u15-l1-x5", type:"sort", q:"Which approach does each research question fit best?", buckets:["Open Economy Politics","“British school”"], items:[
      {t:"Do import-competing industries lobby harder for tariffs in countries with single-member electoral districts?", b:0, why:"A testable hypothesis linking interests and institutions to a policy."},
      {t:"How did the spread of dollar finance change who holds power in the world economy since the 1970s?", b:1, why:"A historical, structural question about power, in Strange’s style."},
      {t:"Which sectors’ firms supported a free trade agreement, and why?", b:0, why:"Preferences derived from economic interests: step 1 of the OEP chain."},
      {t:"Whose interests does the idea of “market discipline” serve?", b:1, why:"A critical, normative question in the spirit of Cox."}
    ]},
    {id:"e4u15-l1-x6", type:"spot", q:"A student summary of the field. Tap each sentence that **gets it wrong**.", ask:"gets it wrong", parts:[
      {t:"In 1970 Strange complained that international economics and international relations neglected each other.", flag:false, why:"Correct."},
      " ",
      {t:"Kindleberger argued that the 1930s slump was deepened because no country acted as a stabilizer.", flag:false, why:"Correct: Britain could not, and the United States would not."},
      " ",
      {t:"Ruggie’s embedded liberalism means that states should open capital markets fully and leave employment to the market.", flag:true, why:"Wrong. Embedded liberalism combined open trade with domestic intervention. This included capital controls and welfare policies."},
      " ",
      {t:"Open Economy Politics starts from interests, then moves to domestic institutions, then to international bargaining.", flag:false, why:"Correct: Lake’s (2009) three steps."},
      " ",
      {t:"Strange’s structural power is the power of one state to force another to sign a treaty.", flag:true, why:"Wrong. That is relational power. Structural power shapes the frameworks within which others choose."}
    ]},
    {id:"e4u15-l1-x7", type:"mcq", q:"Fatima studies Indonesia’s nickel ore export ban and asks: “Which domestic groups gained, which lost, and how did their lobbying shape the ban?” Which approach is she using?", options:[
      {t:"Open Economy Politics", ok:true, why:"Yes. She derives groups’ interests and traces how institutions turned them into policy."},
      {t:"Strange’s structural power", why:"That lens would ask who gains power over the framework of battery production, not which lobbies won."},
      {t:"Hegemonic stability theory", why:"That theory is about a dominant state and the openness of the whole system."},
      {t:"Polanyi’s double movement", why:"That would ask how society pushed back against market expansion."}
    ]},
    {id:"e4u15-l1-x8", type:"explain", q:"A large economy threatens tariffs unless a neighbor changes a policy. Another country issues the currency that most governments hold as savings. Use Susan Strange’s ideas to explain which is relational power and which is structural power, and why the difference matters.", size:"3–5 sentences", hint:"One kind of power wins a single contest; the other shapes the board on which all contests are played.", model:"The tariff threat is relational power: A gets B to do something B would not otherwise do. The currency is structural power: the power to shape the frameworks within which other states, firms and people have to operate, so it decides which choices are even available. In Strange’s terms it belongs to the finance structure, one of her four structures with security, production and knowledge. The difference matters because a country can lose some contests yet still set the rules. Strange used this point in 1987 to reject predictions of US decline: Japan was rich, she argued, but the United States still shaped the structures.", points:["Identifies the tariff threat as relational power and defines it", "Identifies the currency as structural power and defines it", "Places the currency in Strange’s finance structure, or names her four structures", "Explains why structural power matters: it sets which choices are available", "Uses Strange’s argument about US decline, or a similar example"]}
   ],
   apply:{
    intro:"Use the lesson’s tools on things around you. You need only a browser and a notebook.",
    tasks:[
     {t:"Structural power in one product", how:[
       "Pick one product you use: a phone, a bag of rice, a medicine, a pair of sneakers.",
       "Use public sources. Note one fact for each of Strange’s four structures. Security: whose protection keeps its trade routes open. Production: where it is made. Finance: which currency it is priced in. Knowledge: who owns its key technology or brand.",
       "Decide which structure gives someone the most power over the product, and why."
     ], write:"Product… Security… Production… Finance… Knowledge… Where the most power lies, and why…"},
     {t:"Spot the school", how:[
       "Find the abstracts of two IPE articles. You can look in *Review of International Political Economy* or *International Organization* (abstracts are free).",
       "For each, note the question, the method and whether it fits Open Economy Politics, the “British school” or neither.",
       "Write one sentence on what each approach would add to the other article."
     ], write:"Article 1: question, method, school… Article 2… What each would add…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Is hegemonic stability theory still useful for understanding the world economy in 2026?",
       "2. Is structural power more useful than relational power for understanding today’s world economy? Use one example.",
       "3. Does the divide between Open Economy Politics and the British school help or hinder IPE?"
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"Notes mapping one product onto Strange’s four structures, a classification of two IPE articles, and a seminar paragraph with a counter-argument."
   },
   read:[
    {book:"eir", where:"Chapter 8 “Global Political Economy” (Günter Walzenbach)", note:"Read after this lesson for a short second account of the field."},
    {book:"ospol", where:"Chapter 16, section 16.1 “The Origins of International Political Economy”", note:"A gentle account of the traditions."},
    {book:"eirt", where:"Chapter 5 “Marxism” and Chapter 6 “Critical Theory”", note:"Background on the critical tradition in IPE."}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"e4u15-l2", title:"Trade: comparative advantage, the WTO and the new tariff politics", minutes:65,
   hook:{q:"The WTO’s Appellate Body, its “supreme court” for trade disputes, is meant to have seven members. How many did it have in 2026?", options:["Seven","Five","Three","None"], answer:3, reveal:"**None.** Since December 2019 the United States has blocked new appointments, so the Body cannot hear appeals, and its last member’s term ended in 2020. A losing party can appeal a panel ruling “into the void” and the case stops there. About sixty members use a stand-in arrangement instead. This lesson explains how the trade regime was built, why it is in trouble, and what has grown up around it."},
   goals:[
     "Show with a worked example why both countries can gain from trade, and who inside each country can lose",
     "Trace the trade regime from GATT (1947) to the WTO (1995) and explain the Doha impasse",
     "Explain the Appellate Body crisis, the arguments on each side and the MPIA",
     "Compare the EU single market, the CPTPP, RCEP and the AfCFTA",
     "Give a dated, neutral account of the tariff changes of 2025–2026 and the arguments for and against them"
   ],
   learn:[
    {h:"Comparative advantage, with winners and losers", body:[
      {lead:"The primer showed why trade can pay even when one country is better at everything (see {{global-trade}}). Here are the numbers that show the gains, and the politics they hide."},
      "Two invented countries each have 100 worker-days. In **Altavia** one day makes 6 solar lamps or 3 sacks of coffee; in **Bremo**, 1 lamp or 2 sacks. Altavia is better at both: an [[absolute-advantage|absolute advantage]]. But a lamp costs Altavia only half a sack of coffee in lost output (its [[opportunity-cost|opportunity cost]]), while it costs Bremo 2 sacks. So Altavia has the [[comparative-advantage|comparative advantage]] in lamps and Bremo in coffee.",
      {table:[
        ["","Altavia (lamps, coffee)","Bremo (lamps, coffee)"],
        ["No trade: half their days on each","300, 150","50, 100"],
        ["Specialize: Altavia 80 days on lamps; Bremo all coffee","480, 60","0, 200"],
        ["Trade 95 sacks for 95 lamps","385, 155","95, 105"]
      ]},
      "World output rises from 350 lamps and 250 sacks to 480 and 260, and after trade **both** countries have more of **both** goods. Any price between half a sack and 2 sacks per lamp leaves both better off; where it settles is a matter of bargaining power. Unit 14 sets out the same reasoning with supply and demand ({{gains-from-trade}}) and shows what a tariff or quota does to prices, winners and losers ({{tariffs-and-quotas}}).",
      {ex:"**Task:** using the Altavia–Bremo table, show how the **price** of trade decides how the gains are shared.\n1. First I set the limits. Without trade, Altavia has 300 lamps and 150 sacks; Bremo has 50 lamps and 100 sacks. After specializing, Altavia makes 480 lamps and 60 sacks; Bremo makes 200 sacks. A deal must leave each with at least its no-trade amounts.\n2. Next I try a price **close to Altavia’s cost**: 0.6 sacks per lamp. Altavia sends 150 lamps and receives 90 sacks.\n• Altavia: 330 lamps, 150 sacks: **+30 lamps, +0 sacks**.\n• Bremo: 150 lamps, 110 sacks: **+100 lamps, +10 sacks**.\nAlmost all the gain goes to Bremo.\n3. Then I try a price **close to Bremo’s cost**: 1.8 sacks per lamp. Bremo sends 99 sacks and receives 55 lamps.\n• Altavia: 425 lamps, 159 sacks: **+125 lamps, +9 sacks**.\n• Bremo: 55 lamps, 101 sacks: **+5 lamps, +1 sack**.\nNow almost all the gain goes to Altavia.\n4. Then I connect this to IPE. The price of exports relative to imports is the [[terms-of-trade|terms of trade]]. Both countries gain at any price between 0.5 and 2, but **how much** each gains depends on bargaining power, market structure and, Prebisch and Singer argued, long-run trends against commodity exporters.\n**Result:** “Trade between Altavia and Bremo benefits both at any price between half a sack and two sacks per lamp, but the split of the gains swings from Bremo to Altavia as the price moves. ‘Mutual gains’ says nothing about fair gains.”\n**Common mistake:** concluding from comparative advantage that trade benefits both sides **equally**. The theory shows that both can gain, not how much.", label:"Worked example: who gets the gains? (invented figures)"},
      {h:"Inside each country"},
      "Now look inside Bremo. Its lamp workshops close. The **[[stolper-samuelson|Stolper–Samuelson]]** theorem (1941) generalizes the point. Opening trade raises the returns of the factor a country has in abundance and lowers the returns of the scarce one. National gains can coexist with concentrated local losses.",
      "David Autor, David Dorn and Gordon Hanson’s “The China Syndrome” (*American Economic Review*, 2013) found that US regions more exposed to Chinese imports after 2000 suffered lasting job losses and lower wages. This became known as the [[china-shock|“China shock”]]. Others reply that the same trade cut prices for consumers, supported jobs elsewhere and lifted hundreds of millions out of poverty in China. Both findings can be true. Which one you stress is a political choice.",
      {tip:"Much modern trade is between similar countries in similar goods (cars for cars). Paul Krugman’s “new trade theory” (Nobel 2008) explained it by economies of scale and consumers’ taste for variety."}
    ]},
    {h:"From GATT to the WTO", body:[
      "The [[gatt|General Agreement on Tariffs and Trade (GATT)]] was signed by 23 countries in October 1947, a provisional deal that lasted almost half a century. Members cut tariffs in eight [[trade-round|negotiating rounds]], applying the [[most-favoured-nation|most-favored-nation]] rule. It was Ruggie’s embedded liberalism in practice: agriculture and textiles stayed largely protected, and members kept broad freedom at home.",
      {fig:'<svg viewBox="0 0 340 372"><path class="d-ink" d="M66,18 V352" stroke-width="2"/><g><circle class="d-inkf" cx="66" cy="24" r="5"/><text x="10" y="29">1947</text><text class="s" x="80" y="29">GATT signed by 23 countries</text><circle class="d-inkf" cx="66" cy="56" r="5"/><text x="10" y="61">1964</text><text class="s" x="80" y="61">Kennedy Round (to 1967)</text><circle class="d-inkf" cx="66" cy="88" r="5"/><text x="10" y="93">1973</text><text class="s" x="80" y="93">Tokyo Round (to 1979)</text><circle class="d-inkf" cx="66" cy="120" r="5"/><text x="10" y="125">1986</text><text class="s" x="80" y="125">Uruguay Round (to 1994)</text><circle class="d-inkf" cx="66" cy="152" r="5"/><text x="10" y="157">1995</text><text class="s" x="80" y="157">WTO opens on January 1</text><circle class="d-inkf" cx="66" cy="184" r="5"/><text x="10" y="189">2001</text><text class="s" x="80" y="189">Doha Round launched</text><circle class="d-inkf" cx="66" cy="216" r="5"/><text x="10" y="221">2013</text><text class="s" x="80" y="221">Bali: Trade Facilitation deal</text><circle class="d-inkf" cx="66" cy="248" r="5"/><text x="10" y="253">2019</text><text class="s" x="80" y="253">Appellate Body stops (December)</text><circle class="d-inkf" cx="66" cy="280" r="5"/><text x="10" y="285">2020</text><text class="s" x="80" y="285">MPIA stand-in for appeals</text><circle class="d-inkf" cx="66" cy="312" r="5"/><text x="10" y="317">2025</text><text class="s" x="80" y="317">Fisheries subsidies deal in force</text><circle class="d-inkf" cx="66" cy="344" r="5"/><text x="10" y="349">2026</text><text class="s" x="80" y="349">MC14, Yaoundé: no declaration</text></g></svg>', alt:"A vertical timeline: 1947 GATT signed by 23 countries; 1964 Kennedy Round, to 1967; 1973 Tokyo Round, to 1979; 1986 Uruguay Round, to 1994; 1995 the WTO opens on January 1; 2001 Doha Round launched; 2013 Bali, Trade Facilitation deal; 2019 the Appellate Body stops, in December; 2020 MPIA stand-in for appeals; 2025 fisheries subsidies agreement in force; 2026 MC14 in Yaoundé ends with no declaration.", cap:"Milestones of the trade regime. Most rounds are named after the place where they were launched; the Kennedy Round is named after the US president."},
      "The Uruguay Round created the [[world-trade-organization|WTO]] (January 1, 1995) as a [[single-undertaking|single undertaking]]. Members accepted almost all agreements as one package, including new rules on services and intellectual property (TRIPS). This was in exchange for gains in farm and textile trade. Many developing countries later felt they had paid a high price for those gains.",
      "The [[doha-round|Doha Round]] (2001) was meant to be a “development round”. It stalled, mainly over farm subsidies and market access, and over how much special treatment emerging economies such as China and India should keep. India and other members of the G-33 group pressed to protect public food stockholding and poor farmers. The United States and others argued that rules written in 2001 no longer fitted economies that had grown fast since. Members salvaged smaller deals, above all the Trade Facilitation Agreement (Bali, 2013). Increasingly they turned to [[plurilateral-agreement|plurilateral agreements]] among willing members, such as the Information Technology Agreement (1996) and newer texts on investment facilitation and e-commerce.",
      "The 14th Ministerial Conference (MC14) in Yaoundé, Cameroon (March 26–30, 2026) showed the strain. It ended without a ministerial declaration, and the moratorium on customs duties on electronic transmissions, renewed since 1998, lapsed. Six months earlier, in September 2025, the [[fisheries-subsidies-agreement|Agreement on Fisheries Subsidies]] had entered into force. In the WTO’s words, it is “the first WTO agreement to focus on the environment”."
    ]},
    {h:"A WTO without an appeals court", body:[
      "Dispute settlement was the WTO’s pride: panels rule, the [[appellate-body|Appellate Body]] hears appeals, and the loser must comply or face retaliation. Since December 2019 the Body has been unable to hear appeals, because successive US administrations have blocked appointments.",
      {table:[
        ["","US criticism","Reply of most other members"],
        ["Overreach","The Body made new obligations by “gap-filling”","It interpreted texts that members agreed"],
        ["Precedent","It treated past rulings as binding","Consistency makes rules predictable"],
        ["Deadlines","It ignored the 90-day limit for appeals","Complex cases need time"],
        ["Fix","Reform first, then appointments","Appoint members now, reform in parallel"]
      ]},
      "Without the Body, a losing party can appeal **into the void**, and the ruling never becomes binding. Indonesia did this after losing the nickel case in 2022 (Lesson 1). In 2020 a group of members set up the [[mpia|Multi-Party Interim Appeal Arbitration Arrangement (MPIA)]], which uses arbitration under the WTO’s own rules. By MC14 it covered 61 WTO members (counting the EU’s 27 member states one by one), including the EU, China, Japan, Brazil and Australia. The United States is not part of it. Reform talks continue.",
      "A second fault line is national security. GATT’s [[security-exception-gatt|security exception]] (Article XXI) lets members take measures they consider necessary for their “essential security interests”. In *Russia – Traffic in Transit* (2019) a panel ruled that it could review whether such a claim was made in good faith. The United States argues that each member alone decides what its security requires. As more trade measures are justified by security, this dispute matters more.",
      {ex:"**Task:** the fictional state of Norland bans imports of telecoms equipment from Ostavia, citing “essential security interests”. Ostavia challenges the ban at the WTO. Apply the approach of the panel in *Russia – Traffic in Transit* (2019).\n1. First I find the **breach**, because Article XXI is a defense: the ban restricts imports, which would normally break GATT rules. The question is whether the exception covers it.\n2. Next I check the **objective condition**. Article XXI(b)(iii) covers measures “taken in time of war or other emergency in international relations”. The 2019 panel held that it could check this itself, not simply accept the member’s word. Is there an emergency between Norland and Ostavia, such as armed conflict or a severe breakdown in relations? Suppose they are in a tense but peaceful trade dispute: this condition is doubtful.\n3. Then I check **good faith**. The member must state its security interests clearly enough, and the measure must be at least plausibly connected to protecting them. A ban on telecoms equipment from one supplier could plausibly relate to network security.\n4. Then I note the **opposing view**. The United States argues that Article XXI is “self-judging”: only the member itself can decide what its security requires, and panels should not review it.\n5. Finally I state what follows. On the panel’s approach, Norland’s defense probably fails at step 2; on the US view, Norland’s word would be enough.\n**Result:** “Under the 2019 panel’s reasoning, Norland’s ban would probably not be covered, because a trade dispute is not obviously an ‘emergency in international relations’. The self-judging question decides whether security can become an all-purpose escape from trade rules.”\n**Common mistake:** assuming that saying “security” ends the analysis. Whether it does is exactly what members disagree about.", label:"Worked example: testing a security exception step by step"}
    ]},
    {h:"Regional and mega-regional agreements", body:[
      "WTO rules allow [[regional-trade-agreement|regional trade agreements]] that go further among their members. They have multiplied, creating what Jagdish Bhagwati (1995) called a “spaghetti bowl” of overlapping [[rules-of-origin|rules of origin]]. Economists still debate whether they are building blocks toward global free trade or stumbling blocks. Four, including the largest [[mega-regional-agreement|mega-regional agreements]], dominate seminar discussion:",
      {list:[
        "**[[eu-single-market|EU single market]]** (1993): the deepest agreement. It has free movement of goods, services, capital and people, common rules and a court (see {{comparative-regionalism}}).",
        "**[[cptpp|CPTPP]]**: signed in 2018 by 11 Pacific Rim economies after the United States left the original TPP. The United Kingdom joined in December 2024. As of mid-2026 Costa Rica’s accession talks were substantially concluded and Uruguay had an accession working group. China and Taiwan both applied in 2021.",
        "**[[rcep|RCEP]]** (signed 2020, in force 2022): the ten ASEAN members plus China, Japan, Korea, Australia and New Zealand. It has shallower rules but a huge market, and it is the first free trade agreement linking China, Japan and Korea. India left the talks in 2019.",
        "**[[afcfta|AfCFTA]]** (signed 2018, in force 2019, trading from 2021): signed by 54 of the African Union’s 55 members; its secretariat in Accra listed 50 ratifications as of 2026. Many tariff schedules are still being put into practice."
      ]},
      {fig:'<svg viewBox="0 0 340 400"><text x="170" y="20" text-anchor="middle">CPTPP: 12 parties</text><rect class="d-gold" x="20" y="30" width="300" height="210" rx="14" stroke-width="2"/><rect class="d-lup" x="20" y="150" width="300" height="226" rx="14" stroke-width="2"/><rect class="d-sage" x="21" y="151" width="298" height="88" stroke-width="0"/><rect class="d-ink" x="20" y="30" width="300" height="210" rx="14" fill="none" stroke-width="2"/><rect class="d-ink" x="20" y="150" width="300" height="226" rx="14" fill="none" stroke-width="2"/><text x="170" y="56" text-anchor="middle">CPTPP only (5)</text><text class="s" x="170" y="80" text-anchor="middle">Canada, Chile, Mexico,</text><text class="s" x="170" y="98" text-anchor="middle">Peru, United Kingdom</text><text x="170" y="174" text-anchor="middle">In both (7)</text><text class="s" x="170" y="196" text-anchor="middle">Australia, Brunei, Japan, Malaysia,</text><text class="s" x="170" y="214" text-anchor="middle">New Zealand, Singapore, Viet Nam</text><text x="170" y="270" text-anchor="middle">RCEP only (8)</text><text class="s" x="170" y="294" text-anchor="middle">Cambodia, China, Indonesia,</text><text class="s" x="170" y="312" text-anchor="middle">Korea, Laos, Myanmar,</text><text class="s" x="170" y="330" text-anchor="middle">Philippines, Thailand</text><text x="170" y="394" text-anchor="middle">RCEP: 15 parties</text></svg>', alt:"Two overlapping rounded rectangles, with the overlap shaded in a third color. The upper one is CPTPP, with 12 parties; the lower one is RCEP, with 15. CPTPP only: Canada, Chile, Mexico, Peru and the United Kingdom. In both: Australia, Brunei, Japan, Malaysia, New Zealand, Singapore and Viet Nam. RCEP only: Cambodia, China, Indonesia, Korea, Laos, Myanmar, the Philippines and Thailand.", cap:"Membership as of November 2026. Seven economies belong to both mega-regionals."}
    ]},
    {h:"Tariffs 2025–2026: a dated account", body:[
      "From 2025 the United States raised [[tariff|tariffs]] to levels not seen since the 1930s, by most estimates. The main steps, as of December 14, 2026:",
      {ol:[
        "**2025**: the United States imposed tariffs on Canada, Mexico and China under the International Emergency Economic Powers Act (IEEPA). On **April 2** it announced [[reciprocal-tariff|“reciprocal” tariffs]] on almost all partners (a 10% baseline, higher country rates from August). It also set sector tariffs on steel, aluminum and cars under Section 232 of a 1962 law. US and Chinese tariffs on each other rose above 100% in April. They then fell after talks in Geneva (May) and a one-year truce agreed in **Busan** (October).",
        "Partners chose different paths. China and Canada retaliated. The UK, Japan, the EU, Korea and several Southeast Asian states negotiated framework deals. Many also deepened ties with others.",
        "**February 20, 2026**: the US Supreme Court ruled 6–3 that IEEPA does not authorize tariffs. The administration imposed a temporary 10% tariff under Section 122 (from February 24, limited to 150 days). Then, from **July 24, 2026**, it imposed tariffs of mostly 10–12.5% on 60 partners under Section 301. These are being challenged in court. Section 232 tariffs remain.",
        "**November 2026**: the US and China extended their truce, including China’s pause on some export controls on rare earths and other critical minerals, to January 10, 2027. (They announced the plan in September and made it official on November 9.) On December 10 President Trump said the truce would be extended again, without giving a new date."
      ]},
      {table:[
        ["Supporters argue","Critics argue"],
        ["Persistent deficits reflect unfair practices abroad (Lighthizer, *No Trade Is Free*, 2023)","Overall deficits reflect national saving and investment, not trade rules"],
        ["Tariffs rebuild manufacturing and secure supply chains","Studies of the 2018–19 tariffs found the cost passed almost fully to US buyers (Amiti, Redding & Weinstein 2019; Fajgelbaum and others 2020)"],
        ["Tariffs raise revenue and win concessions","Retaliation, uncertainty and broken WTO commitments hurt exporters and the system"]
      ]},
      "For IPE the episode is a case study, not a verdict. A court and domestic law (Lesson 1’s OEP step 2) shaped trade policy as much as diplomacy did.",
      {terms:["opportunity-cost","stolper-samuelson","china-shock","gatt","trade-round","doha-round","single-undertaking","plurilateral-agreement","appellate-body","mpia","security-exception-gatt","regional-trade-agreement","mega-regional-agreement","rules-of-origin","cptpp","rcep","afcfta","eu-single-market","reciprocal-tariff"]}
    ]}
   ],
   try:[
    {id:"e4u15-l2-x1", type:"number", q:"Invented figures: one worker-day makes 10 shirts or 5 phones in Country C, and 4 shirts or 1 phone in Country D. Country D will import phones only if they cost it less than making them at home. What is the **highest** price, in shirts per phone, that D would pay?", answer:4, tol:0, unit:"shirts per phone", why:"At home D gives up 4 shirts to make 1 phone (one day makes 4 shirts or 1 phone). It will pay up to 4 shirts per phone and no more. C’s cost of a phone is 10 ÷ 5 = 2 shirts, so any price between 2 and 4 leaves both better off.", wrongs:[
      {v:2, tol:0, why:"2 shirts is C’s opportunity cost of a phone: the lowest price C would accept, not the highest D would pay."},
      {v:0.25, tol:0.01, why:"That is phones per shirt in D (1 ÷ 4). The question asks for shirts per phone."},
      {v:5, tol:0, why:"5 is how many phones C makes in a day, not a price."}
    ]},
    {id:"e4u15-l2-x2", type:"mcq", q:"A labor-abundant country opens to trade with capital-abundant partners. According to the Stolper–Samuelson theorem, what should happen to returns inside the labor-abundant country?", options:[
      {t:"Wages rise relative to returns on capital", ok:true, why:"Right. Trade raises the return to the abundant factor (here labor) and lowers it for the scarce one."},
      {t:"Returns on capital rise relative to wages", why:"That is what the theorem predicts for the capital-abundant partner, not this country."},
      {t:"Everyone gains equally", why:"The theorem’s point is that gains are not shared equally: some groups lose."},
      {t:"Nothing changes inside the country; only the trade balance moves", why:"The theorem is precisely about changes in factor returns inside countries."}
    ]},
    {id:"e4u15-l2-x3", type:"order", q:"Put these milestones of the trade regime in order.", items:[
      {t:"GATT signed by 23 countries", why:"October 1947."},
      {t:"Uruguay Round begins", why:"1986."},
      {t:"WTO opens", why:"January 1, 1995."},
      {t:"Doha Round launched", why:"November 2001."},
      {t:"Appellate Body can no longer hear appeals", why:"December 2019."},
      {t:"MC14 in Yaoundé ends without a declaration", why:"March 2026."}
    ]},
    {id:"e4u15-l2-x4", type:"mcq", q:"A WTO panel rules against Country K, which is not part of the MPIA. K files an appeal. What happens?", options:[
      {t:"It goes “into the void”, and the ruling never becomes binding", ok:true, why:"Right. No Appellate Body can hear it, so the panel ruling never becomes binding. This is the main effect of the Appellate Body’s paralysis since December 2019."},
      {t:"The MPIA hears the appeal automatically", why:"The MPIA covers only members that have joined it, and both parties must be participants."},
      {t:"The panel ruling becomes binding after 90 days anyway", why:"Under the WTO’s rules an appealed report cannot be adopted until the appeal is decided."},
      {t:"The International Court of Justice takes over the case on appeal", why:"The ICJ has no role in WTO disputes."}
    ]},
    {id:"e4u15-l2-x5", type:"match", q:"Match each arrangement with its feature.", pairs:[
      ["EU single market","Free movement of goods, services, capital and people, with a common court","In place since 1993."],
      ["CPTPP","Pacific Rim agreement that the United Kingdom joined in 2024","Signed in 2018 after the US left the TPP."],
      ["RCEP","The first free trade agreement linking China, Japan and Korea","In force since 2022 with 15 members."],
      ["AfCFTA","Signed by 54 of the African Union’s 55 members","Trading began in 2021."],
      ["MPIA","An arbitration stand-in for WTO appeals","Created in 2020 by a group of WTO members."]
    ]},
    {id:"e4u15-l2-x6", type:"sort", q:"Which mega-regional agreement does each economy belong to, as of November 2026?", buckets:["CPTPP only","Both","RCEP only"], items:[
      {t:"Japan", b:1, why:"A party to both."},
      {t:"China", b:2, why:"An RCEP member; it applied to the CPTPP in 2021 but is not a party."},
      {t:"Mexico", b:0, why:"A CPTPP party; RCEP is limited to ASEAN and five partners."},
      {t:"Viet Nam", b:1, why:"A party to both."},
      {t:"Indonesia", b:2, why:"An RCEP member; it was in preparatory discussions with the CPTPP in 2026."},
      {t:"United Kingdom", b:0, why:"Joined the CPTPP in December 2024."},
      {t:"Korea", b:2, why:"An RCEP member, not a CPTPP party."}
    ]},
    {id:"e4u15-l2-x7", type:"spot", q:"A news explainer from November 2026. Tap each claim that **is wrong**.", ask:"is wrong", parts:[
      {t:"In February 2026 the US Supreme Court upheld the tariffs imposed under the emergency powers law IEEPA.", flag:true, why:"Wrong. On February 20, 2026, it ruled 6–3 that IEEPA does not authorize tariffs."},
      " ",
      {t:"The administration then used other laws, first Section 122 and later Section 301.", flag:false, why:"Correct."},
      " ",
      {t:"Tariffs are paid by the foreign governments whose goods are taxed.", flag:true, why:"Wrong. Importers pay tariffs to their own customs service; who bears the cost in the end depends on the market."},
      " ",
      {t:"Section 232 tariffs on goods such as steel and cars were not affected by the ruling.", flag:false, why:"Correct: they rest on a different law."},
      " ",
      {t:"The US and China extended their truce in November 2026.", flag:false, why:"Correct: to January 2027."}
    ]},
    {id:"e4u15-l2-x8", type:"sort", q:"Is each argument about the 2025–2026 tariffs more typical of **supporters** or **critics**?", buckets:["Supporters","Critics"], items:[
      {t:"Tariffs give leverage to win concessions and investment pledges", b:0, why:"Supporters point to framework deals with partners."},
      {t:"Most of the cost of past tariffs was passed on to domestic buyers", b:1, why:"Critics cite studies of the 2018–19 tariffs."},
      {t:"Domestic production of strategic goods is a matter of national security", b:0, why:"A security argument for protection."},
      {t:"Overall trade deficits reflect saving and investment, not unfair rules", b:1, why:"A standard macroeconomic reply to deficit-based arguments."},
      {t:"Breaking most-favored-nation commitments weakens the rules that protect smaller exporters", b:1, why:"A systemic critique, common among smaller trading nations."}
    ]},
    {id:"e4u15-l2-x9", type:"explain", q:"Explain to a friend why two countries can both gain from trade even when one of them is better at making everything. Then explain why trade can still be politically hard inside each country.", size:"3–5 sentences", hint:"Compare what each country gives up to make one more unit. Then look inside one country.", model:"What matters is comparative advantage, not absolute advantage: each country specializes in the good it gives up least to make, its lowest opportunity cost. In the lesson’s example, a lamp costs Altavia half a sack of coffee but costs Bremo two, so Altavia makes lamps, Bremo makes coffee, and world output rises. At any price between those two costs both can gain, though bargaining power decides how much each gets. But national gains hide local losses: Bremo’s lamp workshops close, and the “China shock” research found lasting job losses in exposed US regions. Concentrated losers can make trade politically hard.", points:["Distinguishes comparative from absolute advantage", "Explains opportunity cost, with numbers or an example", "Says both can gain, but how much each gains depends on price or bargaining power", "Explains that some groups inside a country lose (Stolper–Samuelson or the China shock)", "Links concentrated losses to political difficulty"]}
   ],
   apply:{
    intro:"Work with real trade data and texts. Everything here is free and needs no account.",
    tasks:[
     {t:"Your country’s trade web", how:[
       "Open the WTO’s Regional Trade Agreements database (rtais.wto.org) or your government’s trade ministry website.",
       "List the regional or bilateral agreements your country (or one you choose) belongs to, and note whether it is in the CPTPP, RCEP, AfCFTA or the EU.",
       "Pick one agreement and note one thing it covers beyond tariffs (services, investment, labor, environment, digital trade)."
     ], write:"Country… Agreements… Which mega-regionals… One agreement and what it covers beyond tariffs…"},
     {t:"Read a dispute", how:[
       "On the WTO website, open the page of one dispute (for example DS592, the EU’s complaint about Indonesia’s nickel export ban).",
       "Note the parties, the measure, what the panel found, and whether the case was appealed and what happened next."
     ], write:"Dispute… Parties… Measure… Panel finding… Appeal and outcome…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Can the WTO survive as a rule-making and rule-enforcing body without the Appellate Body?",
       "2. Are mega-regional agreements building blocks or stumbling blocks for global trade rules?",
       "3. Who bears the costs of the trade shifts of 2025–2026, inside and outside the United States? Use evidence, not assertion."
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"A list of one country’s trade agreements, notes on one WTO dispute, and a seminar paragraph with a counter-argument."
   },
   read:[
    {book:"osecon", where:"Chapter 33 “International Trade”, sections 33.1 “Absolute and Comparative Advantage” and 33.2 “What Happens When a Country Has an Absolute Advantage in All Goods”", note:"The economics of the worked example, step by step."},
    {book:"osecon", where:"Chapter 34 “Globalization and Protectionism”, sections 34.3 “Arguments in Support of Restricting Imports” and 34.4 “How Governments Enact Trade Policy: Globally, Regionally, and Nationally”", note:"The arguments about protection and the levels at which trade policy is made."},
    {book:"ospol", where:"Chapter 16, section 16.2 “The Advent of the Liberal Economy”", note:"Background on the postwar liberal trading order."}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"e4u15-l3", title:"Money and finance: the dollar, the IMF and financial crises", minutes:65,
   hook:{q:"In April 2025, on one side of what share of all foreign-exchange trades in the world was the US dollar?", options:["About 25%","About 50%","About 70%","About 90%"], answer:3, reveal:"**About 89%**, according to the Bank for International Settlements’ survey of April 2025, when foreign-exchange trading reached 9.6 trillion dollars a day. A trader swapping Thai baht for Brazilian reais usually goes through dollars. That is one reason why debates about “de-dollarization” are harder to settle than headlines suggest. This lesson explains how the money system works, who manages its crises and what the evidence on the dollar shows."},
   goals:[
     "Explain how the Bretton Woods monetary system worked, why it broke down and what replaced it",
     "Use the impossible trinity to explain countries’ exchange-rate choices",
     "Describe the dollar’s international roles and weigh the evidence on de-dollarization",
     "Explain how the IMF lends and why its conditions are debated",
     "Compare four major financial crises and the lessons drawn from them"
   ],
   learn:[
    {h:"From Bretton Woods to floating", body:[
      {lead:"Money is the part of the world economy most people never see, until it breaks. Then savings lose value, imports cost twice as much, and a government runs out of dollars."},
      "The primer described the [[bretton-woods|Bretton Woods]] institutions (see {{bretton-woods-institutions}}), and Unit 9 their governance (see {{bretton-woods-governance}}). Here we look at the money system itself. Under the [[par-value-system|par value system]] agreed in 1944, currencies were pegged to the dollar within narrow bands. The dollar was convertible into gold at 35 dollars an ounce for foreign central banks. Governments could control capital flows: embedded liberalism (Lesson 1) in monetary form.",
      "In *Gold and the Dollar Crisis* (1960) Robert Triffin spotted a flaw, the [[triffin-dilemma|Triffin dilemma]]. The world needed more dollars as trade grew, so the United States had to run deficits. But the more dollars piled up abroad, the less credible their link to gold. On **August 15, 1971**, President Nixon suspended convertibility, the [[nixon-shock|“Nixon shock”]]. A patched-up deal (the Smithsonian Agreement, December 1971) failed, and by 1973 the major currencies were [[floating-exchange-rate|floating]]. Since an amendment to the IMF’s Articles (agreed in Jamaica in 1976, in force 1978) countries choose their own regimes.",
      "Today there is a spectrum. Hong Kong has pegged its dollar to the US dollar since 1983. In the EU, 21 countries share the euro (Bulgaria joined in January 2026). China manages its currency against a basket. Japan, the United States and many others float."
    ]},
    {h:"The impossible trinity", body:[
      "Why do countries choose so differently? Economists since Robert Mundell and Marcus Fleming in the early 1960s have described the [[impossible-trinity|impossible trinity]] (or monetary trilemma). It says that a country can have only two of three things at once.",
      {fig:'<svg viewBox="0 0 340 416"><polygon class="d-panel" points="170,42 40,230 300,230" stroke-width="2"/><text x="170" y="28" text-anchor="middle">Fixed exchange rate</text><text x="64" y="252" text-anchor="middle">Free capital</text><text x="64" y="268" text-anchor="middle">movement</text><text x="276" y="252" text-anchor="middle">Independent</text><text x="276" y="268" text-anchor="middle">monetary policy</text><text x="94" y="142" text-anchor="middle">A</text><text x="246" y="142" text-anchor="middle">B</text><text x="170" y="222" text-anchor="middle">C</text><text class="s" x="170" y="150" text-anchor="middle">Choose two</text><text class="s" x="170" y="166" text-anchor="middle">corners</text><rect class="d-rose" x="8" y="284" width="324" height="40" rx="6" stroke-width="1.5"/><text x="20" y="309">A</text><text class="s" x="40" y="300">Fixed rate + free capital: no own</text><text class="s" x="40" y="316">monetary policy (Hong Kong’s peg)</text><rect class="d-gold" x="8" y="330" width="324" height="40" rx="6" stroke-width="1.5"/><text x="20" y="355">B</text><text class="s" x="40" y="346">Fixed rate + own policy: controls on</text><text class="s" x="40" y="362">capital (the Bretton Woods era)</text><rect class="d-lup" x="8" y="376" width="324" height="34" rx="6" stroke-width="1.5"/><text x="20" y="398">C</text><text class="s" x="40" y="390">Free capital + own policy: a floating</text><text class="s" x="40" y="405">currency (Japan, United States)</text></svg>', alt:"A triangle with three corners: fixed exchange rate at the top, free capital movement at bottom left, independent monetary policy at bottom right. A note in the middle says choose two corners. Side A joins fixed rate and free capital: no monetary policy of your own, as with Hong Kong’s peg. Side B joins fixed rate and independent policy: controls on capital, as in the Bretton Woods era. Side C joins free capital and independent policy: a floating currency, as in Japan and the United States.", cap:"The monetary trilemma. Unit 1’s Rodrik trilemma is a different, political one. It is about globalization, democracy and sovereignty."},
      "Hong Kong and euro area members chose side A: they cannot set interest rates to suit themselves. Bretton Woods chose B. Most large economies today choose C, though many are somewhere in between ({{exchange-rate-regimes}}). The capital flows at stake show up in the {{balance-of-payments}} (both in Unit 14). China has long stayed between B and C, managing its currency while limiting capital flows. In the Asian crisis Malaysia, which did not take an IMF program, imposed [[capital-controls|capital controls]] in September 1998 to defend a fixed rate. It did so against much expert advice at the time. In 2012 the IMF itself accepted that such controls can be appropriate in some circumstances.",
      {ex:"**Task:** the fictional state of Varnia pegs its currency to the US dollar and allows money to move freely in and out. US interest rates rise sharply, and investors start moving money out of Varnia. What are its options?\n1. First I name Varnia’s current corner of the [[impossible-trinity|impossible trinity]]: a **fixed rate** plus **free capital flows**. So it has already given up an independent monetary policy.\n2. Next I set out the three options and their costs.\n• **Keep the peg and open capital** (Hong Kong’s choice): raise interest rates to match the US and keep money at home. Cost: higher borrowing costs at home, perhaps a recession.\n• **Keep the peg and set its own rates**: limit outflows with [[capital-controls|capital controls]], as Malaysia did in September 1998. Cost: damaged investor confidence and possible evasion; the IMF has accepted such controls only in some circumstances (since 2012).\n• **Let the currency float**: rates can stay low, and the currency falls instead. Cost: imports become more expensive, and if Varnia’s government or firms have borrowed in dollars, their debts swell ([[original-sin-debt|original sin]]).\n3. Then I find the **deciding facts**. How much dollar debt does Varnia have? How large are its reserves? How exposed is it to imported food and fuel? Suppose its debts are mostly in its own currency: floating is less dangerous.\n4. Then I add **Rey’s** point: even after floating, the US-led global financial cycle will still push on Varnia’s conditions.\n**Result:** “Varnia cannot keep a fixed rate, open capital flows and its own interest rates all at once. With little dollar debt, letting the currency float is likely to be the least costly option; with heavy dollar debt, raising rates or temporary controls may be safer.”\n**Common mistake:** treating one corner as always best. The right choice depends on a country’s debts, reserves and trade, which is why countries choose so differently.", label:"Worked example: a trilemma decision step by step"},
      "Hélène Rey added a twist (“Dilemma not Trilemma”, 2013). In her account, a global financial cycle driven by US monetary policy moves money everywhere. So, she argued, even floating countries struggle to control their own conditions unless they also manage capital flows."
    ]},
    {h:"The dollar’s international roles", body:[
      "A [[reserve-currency|reserve currency]] is one that other governments hold as savings and use to settle trade and debts. The dollar dominates every role:",
      {table:[
        ["Role","Evidence (year of figure)"],
        ["Official reserves","56.7% of identified foreign-exchange reserves (IMF COFER, second quarter of 2026). The euro has 20.6%, the yen 5.0% and the renminbi 2.1%"],
        ["Foreign-exchange trading","On one side of 89% of trades (BIS, April 2025)"],
        ["Trade invoicing","Much trade between other countries is priced in dollars (Gopinath and others’ “dominant currency paradigm”, 2020)"]
      ]},
      "French finance minister Valéry Giscard d’Estaing called this an [[exorbitant-privilege|“exorbitant privilege”]] in the 1960s. Barry Eichengreen used the phrase as the title of his 2011 book. The privilege is that the issuer borrows cheaply in its own currency, and its central bank is the world’s lender of last resort. In 2007–08 the US Federal Reserve opened [[swap-line|swap lines]] to 14 central banks, including Korea’s, Singapore’s, Brazil’s and Mexico’s. It lent them dollars to stop a panic. Since 2013 it has had standing lines with five. In October 2025 the US Treasury agreed a 20-billion-dollar swap with Argentina. In Strange’s terms (Lesson 1), deciding who gets dollars in a crisis is structural power in the finance structure.",
      "The IMF’s own reserve asset, the [[special-drawing-rights|Special Drawing Right]] (SDR), is a basket of five currencies. It plays a modest role, although its 2021 allocation of about 650 billion dollars helped many countries through the pandemic."
    ]},
    {h:"De-dollarization: what the evidence shows", body:[
      "[[de-dollarisation|De-dollarization]] means reducing reliance on the dollar for reserves, trade or payments. The debate grew after 2022, when Western governments froze about half of the Russian central bank’s foreign reserves (see {{dollar-dominance-debate}}).",
      {table:[
        ["Evidence of change","Evidence of continuity"],
        ["The dollar’s reserve share fell from about 71% in 1999 to 56.7% in 2026","Most of that shift went to “non-traditional” currencies such as the Australian and Canadian dollars. It did not go to one rival (Arslanalp, Eichengreen and Simpson-Bell, 2022)"],
        ["Central banks bought more than 1,000 tonnes of gold in 2024 and 863 tonnes in 2025, historically high levels (World Gold Council)","The renminbi’s reserve share was 2.1% in 2026; China’s capital controls limit its use"],
        ["China’s payment system CIPS (2015), local-currency deals and BRICS discussions on payments (see {{brics}})","The dollar is still on one side of 89% of foreign-exchange trades; deep markets and legal protections are hard to copy"]
      ]},
      "Eswar Prasad’s *The Dollar Trap* (2014) argued that crises tend to strengthen the dollar because investors run to it. Others argue that the use of financial sanctions, US debt and political risk give governments reasons to diversify slowly. As of November 2026, scholars disagree on the pace and the end point. The evidence supports gradual diversification more than a sudden switch, but seminars expect you to show both."
    ]},
    {h:"The IMF as crisis lender", body:[
      "When a country cannot pay for its imports or debts, the [[imf|IMF]] lends, with [[conditionality|conditions]]. Its largest program was for Argentina in 2018 (about 57 billion dollars); in April 2025 it approved a new 20-billion-dollar arrangement for Argentina. Pakistan, Egypt, Sri Lanka, Ghana and Zambia have all had recent programs.",
      "Critics, from Joseph Stiglitz to Alexander Kentikelenis, Thomas Stubbs and Lawrence King (*Review of International Political Economy*, 2016), argue that conditions impose austerity and limit policy choice. They also argue that structural conditions returned after 2008 despite promises of restraint. The Fund replies that countries arrive already in crisis, and that its loans make adjustment gentler than it would otherwise be. It adds that programs now include floors on social spending. Unit 9 covered who decides at the Fund.",
      "The IMF is not the only lender. After 1997–98 East Asian governments built the Chiang Mai Initiative (2000), a network of currency swaps among ASEAN, China, Japan and Korea. It was made multilateral in 2010 and is backed by a surveillance office, AMRO. Europe created the European Stability Mechanism (2012), and the BRICS a Contingent Reserve Arrangement (2014). Together with national reserves and swap lines, these form a layered **global financial safety net**. Critics note that access is uneven: many low-income countries have only the IMF to turn to.",
      {tip:"A falling currency is not simply “bad”. It makes exports cheaper and imports more expensive. Who gains and who loses depends on what a country sells, what it buys and what currency its debts are in."}
    ]},
    {h:"Four crises and their lessons", body:[
      {table:[
        ["Crisis","What happened","Lessons drawn"],
        ["Latin American debt, 1982","US interest rates soared; Mexico announced in August 1982 that it could not pay; a “lost decade” followed until the Brady Plan (1989)","Borrowing in dollars at floating rates is dangerous"],
        ["Asian, 1997–98","Thailand floated the baht on July 2, 1997. Money fled Indonesia, Korea and others (see {{asian-financial-crisis}})","[[sudden-stop|Sudden stops]] and [[financial-contagion|contagion]]; Asia built reserves and the Chiang Mai Initiative (2000)"],
        ["Global, 2008","US housing losses froze world credit after Lehman Brothers collapsed (see [[global-financial-crisis]])","Fed swap lines, the G20 at leaders’ level, tighter bank rules"],
        ["Euro area, 2010–12","Greece, Ireland, Portugal and others lost market access; no national currency to devalue","A monetary union needs crisis tools; ECB’s “whatever it takes” (July 2012)"]
      ]},
      "Two ideas recur. [[original-sin-debt|“Original sin”]] (Barry Eichengreen and Ricardo Hausmann, 1999) is the inability of many countries to borrow abroad in their own currency. As a result, a fall in the currency swells their debt. [[moral-hazard|Moral hazard]] is the worry that rescues encourage reckless lending next time. Critics of bailouts invoke it. Defenders reply that letting panics run costs far more. Kindleberger’s *Manias, Panics, and Crashes* (1978) remains the classic history.",
      {ex:"A government owes 2 billion dollars. Before a crisis 1 dollar = 25 units of its currency, so the debt is worth 50 billion units. The currency falls to 40 per dollar. The same debt is now worth 2 × 40 = **80 billion units**: 60% more, although the government borrowed nothing new. Tax revenue, collected in local currency, has not grown.", label:"Worked example: original sin (invented figures)"},
      {terms:["par-value-system","triffin-dilemma","nixon-shock","floating-exchange-rate","impossible-trinity","capital-controls","reserve-currency","exorbitant-privilege","swap-line","special-drawing-rights","de-dollarisation","sudden-stop","financial-contagion","original-sin-debt","moral-hazard"]}
    ]}
   ],
   try:[
    {id:"e4u15-l3-x1", type:"number", q:"Invented figures: a government owes 3 billion dollars. Its currency falls from 20 to 30 per dollar. By what **percentage** does the debt rise when measured in its own currency?", answer:50, tol:0.5, unit:"%", why:"Before: 3 × 20 = 60 billion units. After: 3 × 30 = 90 billion units. Rise: 30 ÷ 60 = 0.5 = 50%. The dollar amount did not change; the currency did.", wrongs:[
      {v:0, tol:0.5, why:"In dollars nothing changed, but the question asks about the debt in the government’s own currency, which is what its tax revenue is collected in."},
      {v:33.3, tol:0.5, why:"That is 30 ÷ 90, measuring the rise against the new value instead of the old one."},
      {v:30, tol:0.5, why:"30 billion units is the increase, not the percentage."}
    ]},
    {id:"e4u15-l3-x2", type:"sort", q:"Which side of the impossible trinity does each case choose?", buckets:["A: fixed rate + free capital","B: fixed rate + own monetary policy","C: free capital + own monetary policy"], items:[
      {t:"Hong Kong’s peg to the US dollar", b:0, why:"Capital moves freely and the rate is fixed, so Hong Kong follows US interest rates."},
      {t:"A euro area member such as Portugal", b:0, why:"It shares a currency with its partners and cannot set its own interest rates."},
      {t:"Western Europe and Japan in the 1950s", b:1, why:"Rates were pegged under Bretton Woods, and capital controls allowed some policy independence."},
      {t:"Malaysia after September 1998", b:1, why:"It fixed the ringgit and imposed capital controls."},
      {t:"Japan today", b:2, why:"The yen floats; capital moves freely; the Bank of Japan sets its own policy."}
    ]},
    {id:"e4u15-l3-x3", type:"order", q:"Put these monetary events in order.", items:[
      {t:"The Bretton Woods conference", why:"July 1944."},
      {t:"Triffin publishes *Gold and the Dollar Crisis*", why:"1960."},
      {t:"The Nixon shock ends dollar–gold convertibility", why:"August 15, 1971."},
      {t:"Major currencies float", why:"By 1973."},
      {t:"Mexico announces it cannot pay its debts", why:"August 1982."},
      {t:"Thailand floats the baht", why:"July 2, 1997."}
    ]},
    {id:"e4u15-l3-x4", type:"mcq", q:"The dollar’s share of world reserves fell from about 71% in 1999 to under 57% in 2026. Which conclusion is best supported by the evidence in the lesson?", options:[
      {t:"Reserves are diversifying gradually, mostly into a range of smaller currencies. The dollar remains dominant", ok:true, why:"Right. Research by Arslanalp, Eichengreen and Simpson-Bell found most of the shift went to non-traditional currencies, and the dollar still leads every role."},
      {t:"The renminbi has replaced the dollar as the main reserve currency", why:"Its share was about 2.1% in 2026."},
      {t:"The dollar’s role in foreign-exchange trading has collapsed", why:"It was on one side of 89% of trades in April 2025."},
      {t:"Nothing has changed since 1999", why:"The reserve share did fall by about 14 percentage points; the question is how to read it."}
    ]},
    {id:"e4u15-l3-x5", type:"match", q:"Match each crisis with a feature.", pairs:[
      ["Latin American debt crisis","Began when Mexico said in 1982 that it could not pay; ended with the Brady Plan","A “lost decade” of slow growth followed."],
      ["Asian financial crisis","Sudden stops and contagion after the baht floated in 1997","Led to reserve building and the Chiang Mai Initiative."],
      ["Global financial crisis","Lehman Brothers collapsed in 2008; the Fed lent dollars through swap lines","The G20 began meeting at leaders’ level."],
      ["Euro area crisis","Members could not devalue a currency they shared","Ended in part by the ECB’s “whatever it takes” pledge in 2012."]
    ]},
    {id:"e4u15-l3-x6", type:"spot", q:"An opinion column. Tap each claim that **is not supported** by the evidence in the lesson.", ask:"is not supported", parts:[
      {t:"Central banks have been buying gold at historically high levels.", flag:false, why:"Supported: World Gold Council figures for 2024 and 2025."},
      " ",
      {t:"The BRICS countries have launched a common currency that now rivals the dollar.", flag:true, why:"Not supported. There is no BRICS currency; members have discussed payment systems in local currencies."},
      " ",
      {t:"The dollar’s share of reserves has fallen since 1999.", flag:false, why:"Supported by IMF COFER data."},
      " ",
      {t:"Most trades in the foreign-exchange market no longer involve the dollar.", flag:true, why:"Not supported. The dollar was on one side of 89% of trades in April 2025."},
      " ",
      {t:"The freezing of Russia’s reserves in 2022 gave some governments a reason to diversify.", flag:false, why:"Supported as a motive that governments and scholars cite."}
    ]},
    {id:"e4u15-l3-x7", type:"mcq", q:"In a 2008-style panic, the US Federal Reserve decides which foreign central banks can borrow dollars through swap lines. In Strange’s terms, this is best described as:", options:[
      {t:"Structural power in the finance structure", ok:true, why:"Right. It shapes who can survive a dollar shortage: the framework others must work in."},
      {t:"Relational power in the security structure", why:"Swap lines concern credit, not protection, and they work by setting the framework, not by a specific demand."},
      {t:"Moral hazard", why:"Moral hazard is about incentives created by rescues, not about who holds power."},
      {t:"Original sin", why:"Original sin is the inability to borrow abroad in one’s own currency."}
    ]},
    {id:"e4u15-l3-x8", type:"explain", q:"Use the impossible trinity to explain why Hong Kong cannot set its own interest rates, while Japan can but must let its currency rise and fall.", size:"3–4 sentences", hint:"Name the three things, then say which two each economy chose.", model:"The impossible trinity says a country can have only two of three things at once: a fixed exchange rate, free movement of capital and an independent monetary policy. Hong Kong has pegged its dollar to the US dollar since 1983 and lets money move freely, so it gives up the third: its interest rates must follow US rates, or money would flow out and break the peg. Japan chose free capital and its own monetary policy, so it cannot also fix its exchange rate, and its currency floats. Neither choice is always best; it depends on a country’s debts, reserves and trade.", points:["Names the three goals of the impossible trinity", "Says a country can have only two at once", "Explains Hong Kong’s choice: a peg and free capital, so no independent interest rates", "Explains Japan’s choice: free capital and its own policy, so a floating currency"]}
   ],
   apply:{
    intro:"Look at the real numbers and documents behind the debates.",
    tasks:[
     {t:"Check the dollar yourself", how:[
       "Open the IMF’s data portal. Find the Currency Composition of Official Foreign Exchange Reserves (COFER) for the latest quarter.",
       "Note the shares of the dollar, euro, yen and renminbi, and the quarter. Compare them with the lesson’s figures for the second quarter of 2026.",
       "Write two sentences on what changed and two on what you would need to know before calling it a trend."
     ], write:"Latest quarter… Dollar… Euro… Yen… Renminbi… What changed… What I would need to know…"},
     {t:"Read an IMF program", how:[
       "Find a recent IMF press release approving or reviewing a program for one country (imf.org, “Press releases”).",
       "List its size, its main conditions or targets, and anything it says about social spending.",
       "Note how a critic and a defender of IMF conditionality would each describe it."
     ], write:"Country and date… Size… Main conditions… Social spending… Critic’s reading… Defender’s reading…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Is de-dollarization happening, and how would you know?",
       "2. Does IMF conditionality help or hinder recovery? Use one case.",
       "3. What did Asia learn from 1997–98, and were they the right lessons?"
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"Current COFER figures with your own reading of them, notes on one IMF program from two perspectives, and a seminar paragraph with a counter-argument."
   },
   read:[
    {book:"osecon", where:"Chapter 29 “Exchange Rates and International Capital Flows”, sections 29.1 “How the Foreign Exchange Market Works” and 29.4 “Exchange Rate Policies”", note:"How exchange rates work, and the choice between floating and fixed rates."},
    {book:"ospol", where:"Chapter 16, section 16.3 “The Bretton Woods Institutions”", note:"Background on the IMF and World Bank."},
    {book:"osecon", where:"Chapter 23 “The International Trade and Capital Flows”, section 23.3 “Trade Balances and Flows of Financial Capital”", note:"Why trade balances and capital flows are two sides of one coin."}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"e4u15-l4", title:"Global value chains and geoeconomics", minutes:65,
   hook:{q:"In 2009 an iPhone 3G assembled in China cost about 179 dollars to make. Researchers traced where that value was added. How much was added by assembly in China?", options:["Almost all of it, about 179 dollars","About half, roughly 90 dollars","About 25 dollars","About 6.50 dollars"], answer:3, reveal:"**About 6.50 dollars**, under 4% of the cost, according to Yuqing Xing and Neal Detert (2010). Most of the value came from parts made in Japan, Germany, Korea and elsewhere, and the design and brand were American. Yet trade statistics counted the whole 179 dollars as a Chinese export to the United States. This lesson is about how such chains work, who captures the value, and how governments now treat them as matters of security."},
   goals:[
     "Explain what global value chains are and why gross trade figures can mislead",
     "Use GVC governance types and the smile curve to analyze who captures value, and what upgrading means",
     "Explain offshoring, reshoring, friend-shoring and de-risking, with the evidence on what has changed",
     "Explain economic security and weaponized interdependence (using trade ties as a weapon), from Hirschman to Farrell and Newman",
     "Describe export controls, sanctions, economic coercion and critical minerals neutrally. Give each side’s argument"
   ],
   learn:[
    {h:"What a global value chain is", body:[
      {lead:"A T-shirt can be designed in Stockholm, grown as cotton in Uzbekistan, spun in Pakistan, sewn in Bangladesh and sold in Lagos. No single country “makes” it."},
      "A [[global-value-chain|global value chain]] (GVC) is the full range of activities that bring a product from idea to customer, split across countries and firms. The idea grew out of the “commodity chains” of world-systems scholars (see [[world-systems-theory]]). Gary Gereffi’s 1994 study distinguished two kinds of chain. **Producer-driven** chains are run by manufacturers such as carmakers. **Buyer-driven** chains are run by retailers and brands that own no factories (see {{global-value-chains}}).",
      "Richard Baldwin’s *The Great Convergence* (2016) explains the timing. Cheap transport had allowed goods to be made far from where they were sold. From about 1990, cheap communication let firms split production itself across borders, [[offshoring|offshoring]] stages to wherever they cost least, and send their know-how with them. The World Bank’s *World Development Report 2020* found that GVCs account for almost half of world trade. It also found that their expansion had stalled since the 2008 crisis.",
      "Gross trade statistics count the full value of goods each time they cross a border. Value-added data, such as the OECD’s Trade in Value Added (TiVA) database, ask where the value was actually created (see {{political-economic-datasets}}). On those measures, bilateral trade balances can look very different.",
      {ex:"Xing and Detert (2010) estimated that each iPhone 3G cost about 178.96 dollars to make. Gross statistics recorded the whole amount as a Chinese export to the United States. In value-added terms, assembly in China added about 6.50 dollars (6.50 ÷ 178.96 ≈ 3.6%); parts from Japan, Germany, Korea, the United States and others made up the rest. They estimated that iPhones added about 1.9 billion dollars to the 2009 US trade deficit with China, although most of the value was not Chinese. The same logic applies to many goods assembled in one country from parts made in many.", label:"Worked example: one phone in the trade data"}
    ]},
    {h:"Who captures the value?", body:[
      "Gereffi, John Humphrey and Timothy Sturgeon (“The Governance of Global Value Chains”, *Review of International Political Economy*, 2005) identified five types of [[gvc-governance|chain governance]], from loose to tight. **Market** chains trade simple goods bought on price. **Modular** chains have suppliers make parts to a code, as in electronics. **Relational** chains rest on trust and complex know-how. **Captive** chains tie small suppliers to a powerful buyer, as in much garment work. In a **hierarchy**, one firm owns the stages.",
      "Acer’s founder Stan Shih drew the [[smile-curve|smile curve]] in the early 1990s to show where value lies:",
      {fig:'<svg viewBox="0 0 340 310"><path class="d-ink" d="M30,250 V24" stroke-width="2"/><path class="d-ink" d="M30,250 H330" stroke-width="2"/><text class="s" x="36" y="18">Value added</text><path class="d-ink" d="M50,80 Q180,350 310,80" fill="none" stroke-width="3"/><text x="40" y="46">R&amp;D, design,</text><text class="s" x="40" y="64">parts, patents</text><text x="324" y="46" text-anchor="end">Brand, marketing,</text><text class="s" x="324" y="64" text-anchor="end">sales, services</text><text x="180" y="240" text-anchor="middle">Assembly</text><text class="s" x="78" y="270" text-anchor="middle">Before</text><text class="s" x="78" y="286" text-anchor="middle">production</text><text class="s" x="180" y="270" text-anchor="middle">Production</text><text class="s" x="282" y="270" text-anchor="middle">After</text><text class="s" x="282" y="286" text-anchor="middle">production</text><text class="s" x="180" y="304" text-anchor="middle">Stages of the chain</text></svg>', alt:"A U-shaped curve on axes. The vertical axis is value added; the horizontal axis shows stages of the chain: before production, production, after production. The curve is high on the left, at research and development, design, parts and patents; lowest in the middle, at assembly; and high again on the right, at brand, marketing, sales and services.", cap:"The smile curve. The shape is a rule of thumb, not a law: some assembly, like advanced chip fabrication, captures high value."},
      "[[economic-upgrading|Upgrading]] means moving to higher-value positions: better processes, better products, new functions such as design, or new chains. East Asia is the classic story. Akamatsu Kaname’s **flying geese** model (published in English in 1962) pictured industries moving from leader to followers across Asia. Korea’s Samsung moved from assembling for others to its own brands and chips. Taiwan’s TSMC (founded 1987), a contract manufacturer that began with licensed technology, became the world leader in making advanced chips.",
      "Upgrading is not guaranteed. In captive garment chains, workers, most of them women, may gain jobs but little power. The Rana Plaza factory building near Dhaka collapsed on April 24, 2013, killing more than 1,100 people. The disaster led to a binding Accord on Fire and Building Safety between brands and unions. Critics such as Benjamin Selwyn speak of “global poverty chains”. Defenders point to the jobs and rising wages that export work brought to Bangladesh, Viet Nam and others."
    ]},
    {h:"From efficiency to resilience", body:[
      "For decades firms optimized chains for cost. Then shocks exposed their fragility. The Tōhoku earthquake and the Thai floods (2011) stopped car and electronics plants worldwide. COVID-19 brought shortages of masks and chips, and a ship blocked the Suez Canal in 2021. Governments and firms adopted new words:",
      {list:[
        "**[[reshoring|Reshoring]]**: bringing production home; **nearshoring**: moving it closer, as US firms have done to Mexico.",
        "**[[friend-shoring|Friend-shoring]]**: moving chains to trusted partners, a term US Treasury Secretary Janet Yellen used in April 2022.",
        "**[[de-risking|De-risking]]**: reducing specific dependencies without cutting ties. The term is associated with European Commission President Ursula von der Leyen (March 2023). The G7 adopted it at Hiroshima (May 2023) as “de-risking, not decoupling”."
      ]},
      "What has changed? Studies such as Caroline Freund and co-authors (2024) find that after the US–China tariffs of 2018–19, US imports shifted from China to countries such as Viet Nam and Mexico. But, they find, those countries’ own imports of Chinese inputs rose. Chains got longer and more indirect, rather than less dependent on China. IMF economists (Gopinath and others, 2024) found trade and investment growing faster within geopolitical blocs than between them after 2022. They also found that “connector” countries in between were gaining."
    ]},
    {h:"Geoeconomics: when interdependence becomes a weapon", body:[
      "[[economic-security|Economic security]] treats supply chains, technology and finance as matters of national security. The idea is old. In *National Power and the Structure of Foreign Trade* (1945) {{albert-hirschman|Albert Hirschman}} showed how 1930s Germany concentrated its trade on small Southeast European partners. Those partners came to depend on Germany far more than it depended on them. Asymmetric dependence is power.",
      "Henry Farrell and Abraham Newman’s [[weaponised-interdependence|“weaponized interdependence”]] (*International Security*, 2019) updated the point for networks (see {{geoeconomics}}). In their account, states that control **hubs**, such as dollar clearing, the SWIFT messaging system or chip-design software, can watch what flows through them (a **panopticon** effect). They can also cut others off (a **chokepoint** effect).",
      "Governments have built economic security into law. Examples are Japan’s Economic Security Promotion Act (May 2022), the US CHIPS and Science Act (August 2022), the EU’s Economic Security Strategy (June 2023) and China’s Export Control Law (in force December 2020). Officials have their own phrases. US National Security Adviser Jake Sullivan spoke of a “small yard, high fence” (tight controls on a few technologies). China’s leaders since 2020 have stressed “dual circulation”. It means relying more on the domestic market and on self-reliance in key technologies. Many developing countries, from Indonesia to Brazil, combine such language with [[industrial-policy|industrial policy]] aimed at moving up value chains."
    ]},
    {h:"The tools: export controls, sanctions and coercion", body:[
      {table:[
        ["Tool","Examples (dated)"],
        ["[[export-controls|Export controls]]","US rules on advanced chips and chipmaking tools (October 2022), followed by Japanese and Dutch rules (2023). China’s controls on gallium and germanium (2023) and rare earths (April and October 2025, partly paused under the US–China truce)"],
        ["[[sanctions|Sanctions]]","Sweeping measures against Russia from 2022. They include [[secondary-sanctions|secondary sanctions]] on third-country firms that deal with sanctioned targets"],
        ["Alleged [[economic-coercion|economic coercion]]","Japan’s tighter export controls on three chemicals to Korea (2019). Chinese tariffs and restrictions on Australian barley, wine and other goods (2020–2024). Chinese measures affecting Lithuania (2021–22)"]
      ]},
      "Coercion is a contested label. Japan’s government said its 2019 measures concerned export-control management; Korea’s called them retaliation for court rulings on wartime labor. China cited dumping and other trade reasons for its measures on Australia; Australia’s government called them coercion. Both disputes later eased: Japan restored Korea’s preferential status in 2023, and China lifted the duties on barley and wine in 2023–24. Neutral analysis reports each side’s stated reasons and the evidence for each.",
      {ex:"**Task:** analyze Japan’s 2019 export-control measures toward South Korea with the vocabulary of this lesson, neutrally.\n1. First I set out the **measures with dates**. In July 2019 Japan ended simplified licensing for exports to Korea of three chemicals used in chipmaking: fluorinated polyimide, resist and hydrogen fluoride. Later that year it also removed Korea from its list of preferred export destinations, the “white list”.\n2. Next I record **each side’s stated reasons**. Japan’s government said the measures concerned the management of export controls. Korea’s government called them retaliation for Korean court rulings on wartime labor and took the case to the WTO.\n3. Then I apply **[[weaponised-interdependence|weaponized interdependence]]**. Japanese firms supplied a large share of these chemicals, so Korean chipmakers depended on them: a possible chokepoint. The analytical question is not who was right but whether dependence created leverage.\n4. Then I look at **effects**. Korean firms and government invested in other suppliers and local production. That suggests a common pattern: using a chokepoint can reduce its value over time, as the target diversifies.\n5. Then I record **how it ended**. In March 2023 Japan restored its earlier licensing for the three items, and Korea said it would withdraw its WTO complaint; Japan returned Korea to its preferred list later in 2023.\n**Result:** “Japan described its 2019 measures as export-control management; Korea described them as coercion linked to wartime labor rulings. Either way, the episode shows how dependence on a few suppliers can become leverage, and how targets respond by diversifying. The measures were reversed in 2023 as relations improved.”\n**Common mistake:** writing “Japan’s coercion” or “Korea’s overreaction” as fact. The label is part of the dispute, so attribute it.", label:"Worked example: is it coercion? A step-by-step analysis"},
      "Responses include the EU’s [[anti-coercion-instrument|Anti-Coercion Instrument]] (in force December 2023) and the G7’s Coordination Platform on Economic Coercion (2023)."
    ]},
    {h:"Critical minerals and the arguments", body:[
      "[[critical-minerals|Critical minerals]] are those essential to key technologies and at risk of supply disruption. They include lithium, cobalt, nickel, graphite and rare earths. The International Energy Agency’s *Global Critical Minerals Outlook 2025* found China the leading refiner of 19 of 20 key energy minerals, with an average share of about 70%. It also found that the top three refining countries held 86% of supply on average in 2024. Producer countries are acting too. Indonesia has a nickel ore ban (Lesson 1). The Democratic Republic of the Congo temporarily suspended cobalt exports (2025). Unit 17 looks at minerals and the energy transition (see {{energy-transition-politics}}).",
      {table:[
        ["Security case","Efficiency and openness case"],
        ["Dependence on one supplier is a vulnerability that can be used against you","Diversification is costly. Duplicating chains raises prices and slows the energy transition"],
        ["Markets underprice the risk of disruption","Governments overestimate risks and protect favored firms under a security label"],
        ["Hirschman and Farrell–Newman show dependence is power","Interdependence also restrains: the capitalist peace (see [[capitalist-peace]])"]
      ]},
      "Many governments in Southeast Asia, Africa, Latin America and the Gulf take a third position. They welcome investment from all sides, avoid choosing camps, and bargain for processing at home. Unit 2 called this kind of strategy [[strategic-hedging|hedging]].",
      {terms:["global-value-chain","offshoring","gvc-governance","smile-curve","economic-upgrading","reshoring","friend-shoring","de-risking","economic-security","weaponised-interdependence","export-controls","secondary-sanctions","economic-coercion","anti-coercion-instrument","critical-minerals"]}
    ]}
   ],
   try:[
    {id:"e4u15-l4-x1", type:"number", q:"Invented figures: Country M exports a laptop for 500 dollars. It imported parts worth 410 dollars to make it. What **percentage** of the export’s value was added in M?", answer:18, tol:0.5, unit:"%", why:"Value added in M = 500 − 410 = 90 dollars. 90 ÷ 500 = 0.18 = 18%. Gross trade statistics would count all 500 dollars as M’s export.", wrongs:[
      {v:82, tol:0.5, why:"That is the imported share (410 ÷ 500), not the share added in M."},
      {v:90, tol:0.5, why:"90 dollars is the value added; the question asks for the percentage."},
      {v:22, tol:0.5, why:"That is 90 ÷ 410, measuring value added against imported parts instead of the export’s value."}
    ]},
    {id:"e4u15-l4-x2", type:"match", q:"Match each GVC governance type to an example.", pairs:[
      ["Market","A trader buys standard steel bars from whichever mill is cheapest","Simple products, price-based."],
      ["Modular","A contract manufacturer builds phones to a brand’s detailed specification","Suppliers follow codified standards."],
      ["Relational","A carmaker and a specialized supplier co-develop a new part over years","Trust and tacit know-how."],
      ["Captive","A small garment workshop sells all its output to one global brand on that brand’s terms","Dependence on a powerful buyer."],
      ["Hierarchy","A firm owns the mine, the smelter and the factory","Vertical integration inside one firm."]
    ]},
    {id:"e4u15-l4-x3", type:"mcq", q:"Using the smile curve, which move would most clearly count as **functional upgrading** for a firm that assembles bicycles for foreign brands?", options:[
      {t:"Launching its own design team and brand", ok:true, why:"Right. Functional upgrading means taking on new, higher-value functions such as design and marketing."},
      {t:"Assembling the same bicycles faster", why:"That is process upgrading: doing the same thing more efficiently."},
      {t:"Moving its assembly line to a cheaper country", why:"That is relocation, not a move up the curve."},
      {t:"Cutting wages to win more contracts", why:"That keeps the firm at the bottom of the curve."}
    ]},
    {id:"e4u15-l4-x4", type:"sort", q:"Which strategy does each move describe?", buckets:["Reshoring or nearshoring","Friend-shoring","De-risking"], items:[
      {t:"A US firm moves a plant from Asia to Mexico", b:0, why:"Closer to home: nearshoring."},
      {t:"A government subsidizes chip factories so chips are made at home", b:0, why:"Bringing production back: reshoring."},
      {t:"A firm moves battery supply to countries in an allied trade agreement", b:1, why:"Choosing trusted partners: friend-shoring."},
      {t:"An economy keeps trading with a rival but caps reliance on it for a few critical inputs", b:2, why:"Targeted reduction of risk without cutting ties: de-risking."},
      {t:"A country screens foreign investment in a handful of sensitive technologies while welcoming it elsewhere", b:2, why:"Narrow, targeted measures: de-risking rather than decoupling."}
    ]},
    {id:"e4u15-l4-x5", type:"mcq", q:"Farrell and Newman describe a state using its control of a financial messaging hub to monitor transactions. Which effect is this?", options:[
      {t:"The panopticon effect", ok:true, why:"Right. Control of a hub lets a state see what flows through it."},
      {t:"The chokepoint effect", why:"That is cutting others off from the hub, not watching them."},
      {t:"The flying geese effect", why:"Akamatsu’s model is about industries moving across countries, not network power."},
      {t:"The smile curve", why:"That describes where value is added in a chain."}
    ]},
    {id:"e4u15-l4-x6", type:"spot", q:"A student’s paragraph on economic coercion. Tap each sentence that **is not neutral or not accurate**.", ask:"is not neutral or accurate", parts:[
      {t:"In 2019 Japan tightened export controls on three chemicals to Korea.", flag:false, why:"Accurate and neutral."},
      " ",
      {t:"Japan’s government said the measures concerned export-control management. Korea’s government called them retaliation.", flag:false, why:"Attributes both positions: good practice."},
      " ",
      {t:"China’s measures against Australia were obviously pure punishment, and China’s stated reasons were lies.", flag:true, why:"Not neutral. Report China’s stated reasons and Australia’s view, and the evidence for each, without declaring motives as fact."},
      " ",
      {t:"China lifted its duties on Australian barley and wine in 2023–24.", flag:false, why:"Accurate."},
      " ",
      {t:"Hirschman first described asymmetric trade dependence in 2019.", flag:true, why:"Inaccurate. Hirschman wrote in 1945; Farrell and Newman’s article was 2019."}
    ]},
    {id:"e4u15-l4-x7", type:"mcq", q:"Studies of trade after the 2018–19 US–China tariffs found US imports shifting to Viet Nam and Mexico, while those countries imported more Chinese inputs. What does this suggest?", options:[
      {t:"Supply chains became longer and more indirect rather than less dependent on China", ok:true, why:"Right. Direct trade fell, but Chinese inputs often reached the US through third countries."},
      {t:"The US fully decoupled from China", why:"The evidence shows indirect links persisted."},
      {t:"Tariffs had no effect on trade patterns", why:"Direct US imports from China did shift."},
      {t:"Viet Nam and Mexico stopped trading with China", why:"Their imports from China rose."}
    ]},
    {id:"e4u15-l4-x8", type:"explain", q:"Explain Farrell and Newman’s idea of “weaponized interdependence” and how it builds on Hirschman. Then apply it to the refining of critical minerals, and say what targets of a chokepoint often do over time.", size:"3–5 sentences", hint:"Hirschman: who depends on whom? Farrell and Newman: who controls the hubs of a network?", model:"Hirschman showed in 1945 that asymmetric dependence is power: 1930s Germany’s small trade partners needed it far more than it needed them. Farrell and Newman (2019) updated this for networks. States that control hubs, such as dollar clearing, SWIFT or chip-design software, can watch what flows through them (a panopticon effect) and cut others off (a chokepoint effect). Refining critical minerals is a possible chokepoint: the IEA found China the leading refiner of 19 of 20 key energy minerals, and China restricted rare-earth exports in 2025. But using a chokepoint can reduce its value, because targets look for other suppliers.", points:["Explains Hirschman’s point that asymmetric dependence is power", "Explains that control of network hubs gives power (Farrell and Newman)", "Names the panopticon and chokepoint effects", "Applies the idea to critical minerals refining with a fact from the lesson", "Notes that targets diversify, so a chokepoint can lose value"]}
   ],
   apply:{
    intro:"Trace the chains and the security debates around you.",
    tasks:[
     {t:"Trace one value chain", how:[
       "Pick a product with a clear label, such as clothing, a small appliance or coffee.",
       "Using the label, the brand’s supplier list (many publish one) and news sources, list at least four stages and the countries involved.",
       "Mark which stage you think captures the most value, using the smile curve, and which GVC governance type fits."
     ], write:"Product… Stages and countries… Highest-value stage… Governance type… What I could not find…"},
     {t:"Read an economic security strategy", how:[
       "Find one government’s economic security strategy or law summary. Examples are Japan’s, the EU’s, Australia’s, India’s or Brazil’s industrial policy plan.",
       "Note what it calls a risk, which tools it proposes and which countries or sectors it names.",
       "Write how a supporter and a critic would each assess it."
     ], write:"Document and date… Risks named… Tools… Countries or sectors named… Supporter’s view… Critic’s view…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Is “economic security” a new idea or Hirschman’s old one in new clothes?",
       "2. Does de-risking reduce vulnerability, or only move it?",
       "3. Can countries that host the low-value stages of value chains upgrade in a world of export controls and friend-shoring?"
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"A traced value chain with its highest-value stage marked, notes on one economic security document from two perspectives, and a seminar paragraph with a counter-argument."
   },
   read:[
    {book:"wdr2020", where:"Overview", note:"The World Bank’s account of how value chains affect growth, jobs and poverty. Read it as one institution’s view."},
    {book:"osecon", where:"Chapter 34 “Globalization and Protectionism”, section 34.2 “International Trade and Its Effects on Jobs, Wages, and Working Conditions”", note:"The economics of trade’s effects on workers, including in low-income countries."},
    {book:"ospol", where:"Chapter 16, section 16.5 “From the 1990s to the 2020s: Current Issues in IPE”", note:"A short survey of current issues."}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"e4u15-l5", title:"Debt and development finance", minutes:65,
   hook:{q:"AidData’s 2025 study tracked Chinese official-sector loans and grants worth about 2.2 trillion dollars from 2000 to 2023. Which country accepted the most official-sector credit (loans) from China?", options:["Pakistan","Angola","The United States","Sri Lanka"], answer:2, reveal:"**The United States.** AidData found that no country accepted more official-sector credit from China: more than 200 billion dollars for nearly 2,500 projects and activities. Much of it was credit from Chinese state-owned lenders to US companies and projects. Examples include large firms, gas export plants in Texas and Louisiana, data centers and company takeovers. The finding surprises people who picture Chinese lending only as roads and ports in poor countries. It shows why seminars ask for evidence before slogans, which is the spirit of this lesson on debt, development banks and new lenders."},
   goals:[
     "Explain why sovereign debt is hard to restructure and who the creditors are today",
     "Trace debt relief from HIPC and MDRI to the G20 Common Framework, and assess the Framework’s cases",
     "Explain what multilateral development banks do and the main reform proposals",
     "Weigh the evidence on China’s overseas lending and the “debt-trap” debate",
     "Describe what the 2025 Financing for Development conference in Seville agreed, and the reactions"
   ],
   learn:[
    {h:"Why sovereign debt is different", body:[
      {lead:"When a company cannot pay, a court divides what is left among its creditors. When a country cannot pay, there is no such court."},
      "[[sovereign-debt|Sovereign debt]] is money owed by governments. Creditors cannot seize a country, so repayment rests on reputation, legal contracts and negotiation. In 2001–03 the IMF’s Anne Krueger proposed an international bankruptcy procedure (the Sovereign Debt Restructuring Mechanism). It was shelved after opposition from the United States, financial markets and some borrowers. Instead, contract terms do much of the work. [[collective-action-clause|Collective action clauses]] let a large majority of bondholders bind the rest. This limits [[holdout-creditor|holdout creditors]], such as the funds that sued Argentina for over a decade until a 2016 settlement.",
      "Who the creditors are has changed:",
      {list:[
        "**Multilateral lenders** (the IMF, the World Bank, regional banks), which by convention are repaid first: **preferred creditor status**.",
        "**Official bilateral lenders**: the [[paris-club|Paris Club]] is a group of mostly Western creditor governments (since 1956). Now China and other lenders outside it also lend.",
        "**Private creditors**: bondholders and banks. Many African and Asian governments issued international bonds in the 2010s, when interest rates were low."
      ]},
      "UNCTAD’s *A World of Debt 2026* reported global public debt of 111 trillion dollars in 2025. Developing countries paid 995 billion dollars in net interest on public debt. It also found that 3.7 billion people lived in the 51 developing countries that spend more on interest than on either health or education."
    ]},
    {h:"From HIPC to the Common Framework", body:[
      "After the Latin American debt crisis (Lesson 3) and campaigns such as Jubilee 2000, the IMF and World Bank launched the [[hipc-initiative|Heavily Indebted Poor Countries (HIPC) initiative]] (1996, enhanced 1999). It was followed by the Multilateral Debt Relief Initiative (2005), which canceled debts owed to them. By the end of 2023, 37 of the 39 eligible countries had completed the process (see [[debt-relief]]).",
      "When COVID-19 struck, the G20 offered a [[dssi|Debt Service Suspension Initiative]] (May 2020 to December 2021). Then, in November 2020, it created the [[common-framework|Common Framework]]. This was the first scheme bringing the Paris Club and newer lenders such as China to one table (see {{sovereign-debt-restructuring}}).",
      {fig:'<svg viewBox="0 0 340 392"><defs><marker id="u15a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 Z"/></marker></defs><g stroke-width="2"><rect class="d-panel" x="10" y="8" width="320" height="42" rx="7"/><rect class="d-lup" x="10" y="62" width="320" height="42" rx="7"/><rect class="d-gold" x="10" y="116" width="320" height="42" rx="7"/><rect class="d-lup" x="10" y="170" width="320" height="42" rx="7"/><rect class="d-gold" x="10" y="224" width="320" height="42" rx="7"/><rect class="d-rose" x="10" y="278" width="320" height="42" rx="7"/><rect class="d-sage" x="10" y="332" width="320" height="42" rx="7"/></g><g class="d-ink" stroke-width="2"><path d="M170,50 V60" marker-end="url(#u15a5)"/><path d="M170,104 V114" marker-end="url(#u15a5)"/><path d="M170,158 V168" marker-end="url(#u15a5)"/><path d="M170,212 V222" marker-end="url(#u15a5)"/><path d="M170,266 V276" marker-end="url(#u15a5)"/><path d="M170,320 V330" marker-end="url(#u15a5)"/></g><text x="22" y="26">1 Debtor requests treatment</text><text class="s" x="22" y="42">under the Common Framework</text><text x="22" y="80">2 Debt sustainability analysis</text><text class="s" x="22" y="96">IMF and World Bank size the gap</text><text x="22" y="134">3 Official creditor committee</text><text class="s" x="22" y="150">Paris Club members, China and others</text><text x="22" y="188">4 Financing assurances</text><text class="s" x="22" y="204">then an IMF program is approved</text><text x="22" y="242">5 Memorandum of understanding</text><text class="s" x="22" y="258">terms agreed with official creditors</text><text x="22" y="296">6 Comparable treatment</text><text class="s" x="22" y="312">sought from bondholders and banks</text><text x="22" y="350">7 Bilateral agreements</text><text class="s" x="22" y="366">each creditor signs and implements</text></svg>', alt:"Seven boxes linked by downward arrows. 1, the debtor requests treatment under the Common Framework. 2, a debt sustainability analysis by the IMF and World Bank sizes the gap. 3, an official creditor committee forms, with Paris Club members, China and others. 4, creditors give financing assurances, then an IMF program is approved. 5, a memorandum of understanding sets terms with official creditors. 6, comparable treatment is sought from bondholders and banks. 7, bilateral agreements are signed and implemented by each creditor.", cap:"The Common Framework’s main steps, simplified. Each step has taken months, and in some cases years."},
      {table:[
        ["Case","Key dates"],
        ["Chad","Requested 2021. In November 2022 official creditors agreed a treatment with no debt cut, because higher oil prices had closed the financing gap. Relief was to follow only if oil prices fell"],
        ["Zambia","Defaulted 2020; official creditors agreed terms in June 2023; “close to full completion” in April 2026"],
        ["Ghana","Terms agreed with official creditors in 2024; bilateral agreements still being signed in April 2026"],
        ["Ethiopia","Requested February 2021. Memorandum finalized July 2025. Talks with bondholders still pending in April 2026"]
      ]},
      "Critics, including many borrowers and campaigners, say the Framework is too slow and leaves too much to creditors. They also note that it is open only to the poorer countries that were eligible for the DSSI. (So Sri Lanka, which defaulted in 2022, restructured outside it.) Defenders note that later cases moved faster than Zambia’s. They also note that China, as a co-chair of creditor committees, has taken part. A [[global-sovereign-debt-roundtable|Global Sovereign Debt Roundtable]] of creditors and debtors was set up in 2023. It publishes a playbook to speed things up. Newer tools include [[climate-resilient-debt-clause|climate-resilient debt clauses]], which pause payments after a disaster, and [[debt-swap|debt-for-nature swaps]].",
      {ex:"A government collects 4,000 million in revenue and must pay 1,000 million a year in debt service: 25% of revenue. A restructuring lowers interest and stretches maturities, cutting annual debt service to 600 million. The share falls to 600 ÷ 4,000 = **15%**, freeing 400 million a year, more than many such governments spend on health.", label:"Worked example: why restructuring matters (invented figures)"},
      "The three traditions of Lesson 1 read debt differently. **Liberals** stress contracts, market discipline and the cost of default to future borrowing. **Nationalists** stress sovereignty and the leverage that creditors gain over policy. **Critical** scholars see debt as a channel of structural power in Strange’s finance structure. Through it, in their view, creditors and lenders’ conditions discipline borrowers. They ask who pays for adjustment."
    ]},
    {h:"Development banks and their reform", body:[
      "A [[multilateral-development-bank|multilateral development bank]] (MDB) borrows cheaply on markets, backed by its shareholder governments. It then lends for development. The World Bank (1944; its concessional arm IDA from 1960) was followed by regional banks for Latin America (1959), Africa (1964) and Asia (1966). More recently came the Asian Infrastructure Investment Bank (2016) and the BRICS New Development Bank (2015) (see {{multilateral-development-banks}}). China proposed the AIIB, and most European and Asian economies became members. Japan and the United States stayed out.",
      "Since 2022 reform has centered on lending more from the same capital. A G20 review of the banks’ [[capital-adequacy-framework|capital adequacy frameworks]] (2022) argued that they were too cautious. The World Bank adopted an “Evolution Roadmap” (2023) and a new mission, “to end extreme poverty and boost shared prosperity on a livable planet”. An expert group led by Lawrence Summers and N. K. Singh (*The Triple Agenda*, 2023) called for much larger lending, and the G20 endorsed a roadmap for “better, bigger and more effective” MDBs in 2024. In December 2024 IDA’s 21st replenishment produced a package of about 100 billion dollars, much of it raised on markets on the strength of donors’ contributions.",
      "The debate is over priorities. Many borrowers want more lending, cheaper money and more votes (see {{bretton-woods-governance}}). Some shareholders, including the US administration since 2025, have urged the banks to focus on core missions rather than climate. Critics on the left still question conditions attached to loans."
    ]},
    {h:"China’s lending and the “debt-trap” debate", body:[
      "China became the world’s largest official bilateral lender in the 2010s, largely through state banks such as China Development Bank and the Export-Import Bank of China (see {{china-overseas-lending}}). AidData’s *Chasing China* (November 2025) tracked about 2.2 trillion dollars of official-sector loans and grants in 2000–2023 to some 200 countries and territories. It found that more than three-quarters of current lending supports upper-middle- and high-income countries. Earlier work found contracts with confidentiality clauses and collateral accounts (Gelpern and others, *How China Lends*, 2021). Other work found large rescue loans to borrowers in distress (Horn, Parks, Reinhart and Trebesch, 2023).",
      {table:[
        ["The debt-trap argument","Its critics"],
        ["Brahma Chellaney (2017) coined [[debt-trap-diplomacy|“debt-trap diplomacy”]]: lending designed to win strategic assets","Deborah Brautigam (2020) called it a “meme”: research found little evidence of lending designed to seize assets"],
        ["Hambantota port: in 2017 Sri Lanka leased it to a Chinese firm for 99 years","Sri Lanka’s government had proposed the port; the lease raised money that helped pay other debts (Brautigam and Rithmire, 2021)"],
        ["Opaque contracts and collateral give leverage","Lee Jones and Shahar Hameiri (Chatham House, 2020): recipient governments drive many projects"]
      ]},
      "A careful position separates questions. Was lending opaque and sometimes costly? Much evidence says yes. Was it designed to seize strategic assets? The evidence for that is weak. China’s government rejects the label and points to its part in the G20 debt initiatives. Unit 15 discusses China among [[non-dac-donors|non-DAC donors]]."
    ]},
    {h:"Financing for development: from Monterrey to Seville", body:[
      "The UN’s [[financing-for-development|Financing for Development]] process brings all the money questions together. They are aid, tax, trade, debt and the international financial system. Its conferences produced the Monterrey Consensus (2002), the Doha Declaration (2008) and the Addis Ababa Action Agenda (2015).",
      "The fourth conference met in **Seville, Spain, from June 30 to July 3, 2025**. Its outcome, the [[compromiso-de-sevilla|Compromiso de Sevilla]] (Sevilla Commitment), was adopted by consensus at the opening, after the United States withdrew from the process. It addresses the debt crisis, supports UN negotiations on international tax cooperation and calls for MDB reform. A Sevilla Platform for Action gathered about 130 voluntary initiatives, including a borrowers’ forum, an alliance promoting debt-pause clauses and a hub for debt swaps.",
      "Reactions divided along familiar lines. Supporters saw proof that multilateral cooperation on finance could still deliver text without the largest shareholder. Many civil society groups said the debt language was too weak. Others noted that the commitments are voluntary. As of November 2026, the test is implementation.",
      {tip:"Arguing a debt question in a seminar: name the creditors involved, the instrument (bond, bilateral loan, multilateral loan), the dates, and the source of every figure. Debt debates turn on details."},
      {ex:"**Task:** write a short, accurate case summary of Zambia’s debt restructuring, following the tip above.\n1. First I name the **creditors**, because restructurings are negotiated creditor group by creditor group. Zambia owed money to official bilateral creditors (China the largest, plus Paris Club members), to private bondholders and to other commercial lenders. Multilateral lenders, by convention, were not asked to take losses.\n2. Next I name the **instruments**: bilateral loans, Eurobonds (international bonds in dollars) and commercial loans.\n3. Then I set out the **dates**. Zambia defaulted on its Eurobonds in November 2020 and in early 2021 requested treatment under the G20 [[common-framework|Common Framework]]. Official creditors agreed terms in June 2023. Bondholders reached an agreement in March 2024, which the official creditor committee accepted as comparable; the bond exchange was completed in mid-2024.\n4. Then I add the **source** for each fact: World Bank and IMF statements, and the lesson’s table for later progress (“close to full completion” in April 2026).\n5. Then I note the **debate** the case is used in. Critics say that taking more than three years to reach the bondholder deal shows the Framework is too slow; defenders say Zambia was the first test, and that later cases moved faster.\n**Result:** “Zambia defaulted on its Eurobonds in 2020 and sought relief under the G20 Common Framework. Official creditors, including China, agreed terms in June 2023, and bondholders in March 2024 (World Bank statement, March 26, 2024). As a first test case, Zambia is cited both as proof that the Framework can work and as evidence that it is too slow.”\n**Common mistake:** writing “Zambia’s debt was canceled”. Most restructurings lower interest and stretch payments; say which creditors agreed to what, and when.", label:"Worked example: writing up a debt case (Zambia)"},
      {terms:["sovereign-debt","collective-action-clause","holdout-creditor","paris-club","hipc-initiative","dssi","common-framework","global-sovereign-debt-roundtable","climate-resilient-debt-clause","debt-swap","multilateral-development-bank","capital-adequacy-framework","debt-trap-diplomacy","financing-for-development","compromiso-de-sevilla"]}
    ]}
   ],
   try:[
    {id:"e4u15-l5-x1", type:"number", q:"Invented figures: a government collects 5,000 million in revenue a year and pays 1,500 million in debt service. After restructuring, debt service falls to 1,000 million. What is debt service as a **percentage of revenue** after the restructuring?", answer:20, tol:0.5, unit:"%", why:"1,000 ÷ 5,000 = 0.2 = 20%. Before, it was 1,500 ÷ 5,000 = 30%, so the share fell by 10 percentage points.", wrongs:[
      {v:30, tol:0.5, why:"30% is the share before the restructuring."},
      {v:10, tol:0.5, why:"10 is the fall in percentage points, not the new share."},
      {v:33.3, tol:0.5, why:"That is the percentage cut in debt service (500 ÷ 1,500), not its share of revenue."}
    ]},
    {id:"e4u15-l5-x2", type:"order", q:"Put the main steps of a Common Framework case in order.", items:[
      {t:"The debtor requests treatment", why:"The process starts with the debtor’s request."},
      {t:"The IMF and World Bank analyze debt sustainability", why:"The analysis sizes the relief needed."},
      {t:"An official creditor committee gives financing assurances", why:"Assurances let the IMF approve a program."},
      {t:"The IMF approves a program", why:"Lending follows the assurances."},
      {t:"Official creditors sign a memorandum of understanding", why:"It sets the terms of the treatment."},
      {t:"Comparable treatment is sought from private creditors", why:"Bondholders and banks should give similar relief."}
    ]},
    {id:"e4u15-l5-x3", type:"match", q:"Match each creditor or tool with its feature.", pairs:[
      ["IMF and World Bank","Repaid first by convention: preferred creditor status","They are usually outside restructurings."],
      ["Paris Club","Group of mostly Western creditor governments, meeting since 1956","The traditional forum for official bilateral debt."],
      ["Bondholders","Private investors bound by collective action clauses","A large majority can bind the rest."],
      ["Holdout creditor","Refuses a restructuring deal and sues for full payment","The Argentina litigation ran until 2016."],
      ["Climate-resilient debt clause","Pauses payments after a natural disaster","Promoted at Seville in 2025."]
    ]},
    {id:"e4u15-l5-x4", type:"mcq", q:"Which statement best reflects Brautigam and Rithmire’s (2021) account of the Hambantota port?", options:[
      {t:"Sri Lanka’s government proposed the port, and the lease raised needed money", ok:true, why:"Right. The 2017 lease raised money that helped it pay other debts. Their account challenges the claim that China designed the loan to seize the port."},
      {t:"China seized the port after Sri Lanka defaulted on its debts to China in 2022", why:"The lease was in 2017, five years before Sri Lanka’s default, and it was a lease, not a seizure."},
      {t:"The port was built with a World Bank loan", why:"It was financed by Chinese loans."},
      {t:"China forgave all of Sri Lanka’s debt in exchange for the port", why:"No such cancellation took place."}
    ]},
    {id:"e4u15-l5-x5", type:"sort", q:"Which area of development finance does each item mainly address?", buckets:["Debt","Tax and revenue","Development banks"], items:[
      {t:"A forum where borrowing countries share expertise before negotiating with creditors", b:0, why:"The Sevilla borrowers’ forum is about debt."},
      {t:"Clauses that pause repayments after a disaster", b:0, why:"Debt-pause clauses."},
      {t:"UN negotiations on international tax cooperation", b:1, why:"About raising revenue and taxing across borders."},
      {t:"A review of how much capital the banks hold against their loans", b:2, why:"The G20 capital adequacy review."},
      {t:"A replenishment of the World Bank’s fund for the poorest countries", b:2, why:"IDA is the World Bank’s concessional arm."}
    ]},
    {id:"e4u15-l5-x6", type:"spot", q:"A blog post on Chinese lending. Tap each claim that **is not supported** by the evidence in the lesson.", ask:"is not supported", parts:[
      {t:"AidData found that the United States received more Chinese official-sector credit than any other country in 2000–2023.", flag:false, why:"Supported by *Chasing China* (2025): more than 200 billion dollars, much of it to US companies and projects."},
      " ",
      {t:"Most of China’s current overseas lending goes to low-income African countries.", flag:true, why:"Not supported. AidData found more than three-quarters of current lending supports upper-middle- and high-income countries."},
      " ",
      {t:"Some Chinese loan contracts contain confidentiality clauses.", flag:false, why:"Supported by *How China Lends* (2021)."},
      " ",
      {t:"Research has proven that every Chinese loan is designed to seize strategic assets.", flag:true, why:"Not supported. Researchers such as Brautigam found little evidence of lending designed to seize assets."},
      " ",
      {t:"China has taken part in creditor committees under the G20 Common Framework.", flag:false, why:"Supported: it co-chaired committees for cases such as Zambia."}
    ]},
    {id:"e4u15-l5-x7", type:"mcq", q:"Sri Lanka defaulted in 2022 but did not restructure under the G20 Common Framework. Why?", options:[
      {t:"Only poorer countries eligible for the DSSI can use it", ok:true, why:"Right. The Framework is open only to countries that were eligible for the earlier debt service suspension (DSSI), mostly low-income; middle-income Sri Lanka was outside it. This gap is one of the main criticisms of the Framework."},
      {t:"China refused to let it join", why:"Eligibility is set by the Framework’s rules, not by one creditor."},
      {t:"Sri Lanka owed no money to official creditors, only to bondholders", why:"It owed large sums to China, Japan, India and others."},
      {t:"The Framework closed in 2021", why:"The suspension initiative ended in 2021; the Framework continued."}
    ]},
    {id:"e4u15-l5-x8", type:"explain", q:"A news article says: “China lends to poor countries in order to seize their ports.” Explain how a careful seminar answer would handle this claim, using the Hambantota case and attributing each view.", size:"3–5 sentences", hint:"Split the claim into two questions: what was the lending like, and what was it designed to do?", model:"A careful answer separates two questions. Was China’s lending sometimes opaque and costly? Much evidence says yes: researchers found confidentiality clauses and collateral accounts in its contracts. Was it designed to seize strategic assets? Here the evidence is weak. Brahma Chellaney coined “debt-trap diplomacy” in 2017, and Hambantota port, leased to a Chinese firm for 99 years that year, is the usual example. But Brautigam and Rithmire found that Sri Lanka’s government had proposed the port, and that the lease raised money to pay other debts. China’s government rejects the label.", points:["Separates “opaque or costly lending” from “designed to seize assets”", "Gives evidence on opacity, such as confidentiality clauses or collateral", "Attributes the “debt-trap diplomacy” claim to Chellaney and gives Hambantota as its example", "Gives the critics’ reading of Hambantota (Brautigam and Rithmire)", "Concludes that evidence for deliberate asset seizure is weak, or notes China’s rejection of the label"]}
   ],
   apply:{
    intro:"Work with the real data and documents of debt and development finance.",
    tasks:[
     {t:"One country’s debt picture", how:[
       "Choose a low- or middle-income country. Open the World Bank’s International Debt Statistics or the country’s latest IMF debt sustainability analysis (both free).",
       "Note its total external debt, the main creditor groups (multilateral, bilateral, private) and its debt service compared with revenue or exports. Give the year of each figure.",
       "Write two sentences on its main risk and two on what a restructuring would need."
     ], write:"Country… Total external debt and year… Creditor groups… Debt service… Main risk… What a restructuring would need…"},
     {t:"Check a claim about Chinese lending", how:[
       "Find a news article or post that makes a claim about Chinese lending to a specific country.",
       "Check it against AidData’s Global Chinese Development Finance dataset or reports (free).",
       "Write whether the evidence supports, complicates or contradicts the claim."
     ], write:"Claim and source… What AidData shows… Supports, complicates or contradicts… Why…"},
     {t:"Seminar questions", how:[
       "Choose one and write 150–250 words with a position and a counter-argument.",
       "1. Has the Common Framework failed, or is it learning?",
       "2. Is “debt-trap diplomacy” a useful concept or a misleading one?",
       "3. Did the Seville conference matter? Judge it by outcomes, not declarations."
     ], write:"My question… My position… Evidence… Counter-argument…"}
    ],
    proof:"A dated debt profile of one country, a fact-check of one claim about Chinese lending, and a seminar paragraph with a counter-argument."
   },
   read:[
    {book:"ospol", where:"Chapter 16, sections 16.5 “From the 1990s to the 2020s: Current Issues in IPE” and 16.6 “Considering Poverty, Inequality, and the Environmental Crisis”", note:"Current issues, including debt and development."},
    {book:"osecon", where:"Chapter 32 “Macroeconomic Policy Around the World”, section 32.5 “Balance of Trade Concerns”", note:"Why large inflows of foreign capital can turn into crises, in plain economics."},
    {book:"eir", where:"Chapter 8 “Global Political Economy” (Günter Walzenbach)", note:"Background on the field’s view of development and finance."}
   ]
  }
  ],
  checkpoint:["e4u15-q02","e4u15-q06","e4u15-q08","e4u15-q12","e4u15-q15","e4u15-q19","e4u15-q23","e4u15-q27","e4u15-q31","e4u15-q35","e4u15-q39","e4u15-q43"],
  cpBank:[
   {id:"e4u15-cp01", lesson:"e4u15-l1", level:1, q:"Nadia asks how a trade shock that closed export factories changed unpaid care work at home, and whether women or men absorbed the extra work. Which approach is she using?", options:[
     {t:"Open Economy Politics", why:"OEP derives interests from economic theory and traces them through institutions and bargaining. Unpaid care work is not its focus."},
     {t:"Ecological political economy", why:"That approach asks what growth does to the planet, not how care work is shared."},
     {t:"Feminist IPE", ok:true, why:"Yes. Feminist IPE asks how the world economy depends on unpaid care work and why shocks fall differently on women and men."},
     {t:"Constructivist IPE", why:"Constructivist IPE studies how economic ideas spread through institutions, not the division of care work."}]},
   {id:"e4u15-cp02", lesson:"e4u15-l1", level:2, q:"A dominant economy declines in relative terms. No other state takes over its role, yet members keep following a trade body’s rules because it gives them information and lowers costs. Which critique of hegemonic stability theory does this support?", options:[
     {t:"Krasner’s: a dominant, productive state builds an open system", why:"Krasner’s argument is a version of hegemonic stability theory, not a critique of it."},
     {t:"Keohane’s *After Hegemony*: institutions can sustain cooperation after decline", ok:true, why:"Right. The institution itself sustains cooperation, without a new hegemon. This is the neoliberal institutionalist reply."},
     {t:"Snidal’s: a small group of states can jointly provide the public goods a hegemon did", why:"Snidal’s point needs a group of states taking on the stabilizer’s role. Here no state or group takes over."},
     {t:"Kindleberger’s: the world economy needs a single stabilizer", why:"Kindleberger argued the opposite: without a stabilizer the system breaks down, as in the 1930s."}]},
   {id:"e4u15-cp03", lesson:"e4u15-l2", level:1, q:"Inside the WTO, seventy members agree new rules on digital trade that bind only themselves. The other members stay out. What kind of agreement is this?", options:[
     {t:"A single undertaking", why:"A single undertaking means all members accept almost all agreements as one package, as in the Uruguay Round. Here most members stay out."},
     {t:"A regional trade agreement", why:"Regional agreements are separate free trade deals among particular partners, such as RCEP. This deal is a set of rules agreed by willing members within the WTO itself."},
     {t:"A most-favored-nation commitment", why:"MFN means treating all members alike, which is the opposite of a deal that binds only some."},
     {t:"A plurilateral agreement", ok:true, why:"Yes. Plurilateral agreements bind only willing members, like the Information Technology Agreement and newer texts on e-commerce."}]},
   {id:"e4u15-cp04", lesson:"e4u15-l2", level:3, q:"Country Z bans imports of a rival’s telecom equipment, citing “essential security interests”. The rival takes the case to the WTO. Drawing on Lessons 2 and 4, what is the central legal dispute?", options:[
     {t:"Whether a panel may review the claim, or each member alone judges its own security", ok:true, why:"Right. In *Russia – Traffic in Transit* a panel said it could review good faith; the United States argues the exception is self-judging. Economic security laws make this more pressing."},
     {t:"Whether the ban breaks the rules of origin in a regional trade agreement both have signed", why:"Rules of origin decide whether goods qualify for a regional deal’s tariffs. The dispute here is about a security exception."},
     {t:"Whether the rival has a comparative advantage in telecom equipment", why:"Comparative advantage explains gains from trade; it does not decide whether a security measure is lawful."},
     {t:"Whether the MPIA covers security disputes automatically", why:"The MPIA is an appeal arrangement for members that join it. It does not settle whether security claims can be reviewed."}]},
   {id:"e4u15-cp05", lesson:"e4u15-l3", level:2, q:"Country S floats its currency and allows free capital flows, so in theory it controls its own interest rates. Yet when US rates rise, money flows out and local credit tightens anyway. Whose argument explains this best?", options:[
     {t:"Triffin’s dilemma", why:"Triffin explained why the dollar–gold link under Bretton Woods could not last. He was not describing floating countries today."},
     {t:"Rey’s “Dilemma not Trilemma”", ok:true, why:"Yes. Rey argued that a global financial cycle driven by US monetary policy limits even floating countries unless they also manage capital flows."},
     {t:"Eichengreen and Hausmann’s “original sin”", why:"Original sin is about borrowing abroad in foreign currency. Nothing in the scenario mentions the currency of S’s debts."},
     {t:"Polanyi’s double movement", why:"Polanyi described society pushing back against markets. It does not explain capital flowing out when US rates rise."}]},
   {id:"e4u15-cp06", lesson:"e4u15-l3", level:2, q:"Governments A and B owe the same amount abroad. A borrowed in its own currency; B borrowed in dollars. Both currencies fall sharply against the dollar. Whose debt burden rises in local-currency terms, and why?", options:[
     {t:"A’s, because any currency fall raises all debts", why:"A owes in its own currency, so the amount it must repay in local terms does not change when the currency falls."},
     {t:"Neither, because exchange rates do not affect the size of any debt", why:"They do. When debt is in dollars, a weaker local currency means more local currency is needed to repay it."},
     {t:"Both equally, because they owe the same amount", why:"The currency of the debt matters. Only the dollar debt grows in local terms."},
     {t:"B’s, because its debt is in dollars (“original sin”)", ok:true, why:"Right. Countries that cannot borrow abroad in their own currency see a currency fall swell their debt, while tax revenue stays in local currency."}]},
   {id:"e4u15-cp07", lesson:"e4u15-l3", level:3, q:"Under Bretton Woods, governments kept fixed exchange rates and also ran their own full-employment policies. Drawing on Lessons 1 and 3, what made that combination possible?", options:[
     {t:"Free capital flows, which let money move to wherever it was needed", why:"Free capital plus a fixed rate would have removed their own monetary policy. That is side A of the trinity, not Bretton Woods."},
     {t:"Floating exchange rates, which absorbed shocks", why:"Rates were fixed to the dollar until the early 1970s. Floating came after the system broke down."},
     {t:"Capital controls, part of the embedded liberalism of the post-1945 order", ok:true, why:"Yes. With capital controls they chose side B of the impossible trinity. Ruggie called this domestic room inside an open order embedded liberalism."},
     {t:"A single world currency issued by the IMF", why:"The SDR came later and plays a modest role. Currencies were pegged to the dollar, which was linked to gold."}]},
   {id:"e4u15-cp08", lesson:"e4u15-l4", level:1, q:"A small country sends 60% of its exports to a large neighbor. For the neighbor, that trade is about 1% of its total. What would Hirschman say about this relationship?", options:[
     {t:"Asymmetric dependence gives the large neighbor power over the small one", ok:true, why:"Right. Hirschman showed how 1930s Germany used such lopsided trade with small partners: asymmetric dependence is power."},
     {t:"Trade is mutually beneficial, so neither side gains power", why:"Trade can benefit both and still create power. Hirschman’s point is that the side that depends less gains leverage."},
     {t:"The small country has the power, because the large neighbor needs its goods", why:"The small country depends far more on the neighbor than the reverse, so it is the more vulnerable side."},
     {t:"Power depends only on military strength, not trade", why:"That is the “high politics” view that IPE rejects. Economic ties can be a source of power."}]},
   {id:"e4u15-cp09", lesson:"e4u15-l4", level:2, q:"A government plans to subsidize a domestic refinery for a critical mineral, at three times the cost of importing it. Which argument belongs to the **efficiency and openness** side of the debate?", options:[
     {t:"Markets underprice the risk that a supplier will cut us off", why:"This is part of the security case for subsidizing domestic supply."},
     {t:"Dependence on one supplier is a vulnerability that can be used against us", why:"This is the core security argument, drawing on Hirschman and Farrell–Newman."},
     {t:"Duplicating supply chains raises prices and slows the energy transition", ok:true, why:"Yes. The efficiency case also warns that governments may overstate risks and protect favored firms under a security label."},
     {t:"Welcome investment from all sides and bargain for processing at home", why:"This is the third, hedging position many developing countries take, not the efficiency case."}]},
   {id:"e4u15-cp10", lesson:"e4u15-l4", level:3, q:"A politician says: “Our big trade deficit with Country A in assembled laptops proves A trades unfairly.” Drawing on Lessons 2 and 4, which reply is strongest?", options:[
     {t:"The politician is right: a bilateral deficit is direct proof of unfair practices", why:"Critics of this view argue overall deficits reflect saving and investment, and gross figures can misplace where value was created."},
     {t:"Deficits only matter for trade in services, so a deficit in laptops tells us nothing", why:"Nothing in the unit supports this. The issue is how goods trade is measured and what drives deficits."},
     {t:"Laptops come from buyer-driven chains, so they are left out of official trade statistics", why:"Gereffi’s chain types describe who runs a chain. All goods count in trade statistics."},
     {t:"Value-added data may place most value elsewhere, and critics link deficits to saving", ok:true, why:"Right. The iPhone example shows gross figures can overstate one country’s share, and Lesson 2 attributes the saving-and-investment view to critics of tariffs."}]},
   {id:"e4u15-cp11", lesson:"e4u15-l5", level:2, q:"An analyst says a government in debt trouble should keep paying its bondholders, because honoring contracts keeps future borrowing cheap and default is costly. Which tradition from Lesson 1 is this?", options:[
     {t:"Economic nationalism", why:"Nationalists stress sovereignty and the leverage creditors gain over policy. They do not stress honoring contracts to keep markets open."},
     {t:"Liberalism", ok:true, why:"Yes. Liberals stress contracts, market discipline and the cost of default to future borrowing."},
     {t:"The critical tradition", why:"Critical scholars see debt as structural power in the finance structure and ask who pays for adjustment."},
     {t:"Open Economy Politics", why:"OEP is a method for explaining policy through interests and institutions, not one of Gilpin’s three traditions."}]},
   {id:"e4u15-cp12", lesson:"e4u15-l5", level:3, q:"A study of an invented state lender finds confidential contracts and collateral accounts, but no evidence that loans were planned to seize borrowers’ assets. Which conclusion follows the lesson’s method?", options:[
     {t:"The lender practices debt-trap diplomacy, because confidential contracts prove a plan to seize assets", why:"This merges two questions. Opaque contracts are evidence of opacity, not of a design to seize assets."},
     {t:"The lending is opaque and may give leverage, but the evidence does not show a design to seize assets", ok:true, why:"Right. The careful position separates the questions: was lending opaque? was it designed to seize assets? Each needs its own evidence."},
     {t:"Nothing can be concluded, because all lending data are unreliable", why:"Researchers such as AidData and Gelpern’s team draw conclusions from project records and contracts. The study gives evidence on one question."},
     {t:"The lender is blameless, because no asset seizure was planned", why:"This ignores the finding about confidential contracts and collateral, which raises real concerns about leverage."}]}
  ],
  codex:[
   {id:"ipe-schools", title:"IPE as a field: traditions and schools", aka:["international political economy","global political economy","Open Economy Politics","British school of IPE","three traditions of IPE"], tags:["international political economy","theory"],
    summary:"How IPE emerged in the 1970s, its three classic traditions, and the debate between Open Economy Politics and the “British school”.",
    levels:{
     starter:[
      "International political economy (IPE) studies how power and wealth shape each other across borders: trade, money, finance, production and debt. The primer introduced its three classic lenses (see {{international-political-economy}}).",
      "Think of a soccer league. Economists study how the teams play; IPE also asks who wrote the rules, who owns the stadiums and who gets the television money.",
      "The field grew in the 1970s, when the end of fixed exchange rates, the oil shocks and demands from newly independent states made economics impossible to ignore in world politics. In 1970 Susan Strange complained of “mutual neglect” between international economics and international relations.",
      "Scholars still sort the field into three traditions (economic nationalism, liberalism and Marxist or critical approaches) and two broad styles of research: Open Economy Politics and the “British school”.",
      {key:"IPE asks who gets what from the world economy, who makes its rules, and how wealth and power turn into each other."}
     ],
     builder:[
      {table:[
        ["Tradition","Core claim","Key names"],
        ["Economic nationalism","The economy should serve the state’s power","Hamilton (1791), List (1841), Gilpin’s account (1987)"],
        ["Liberalism","Markets and open trade raise welfare; institutions help cooperation","Smith, Ricardo, Keohane"],
        ["Marxist and critical","The system is structured by class and by core–periphery hierarchy","Cox (1981), Wallerstein, Prebisch"]
      ]},
      "**Embedded liberalism** (Ruggie, 1982) describes the postwar compromise: open trade abroad combined with welfare states and capital controls at home. It draws on Karl Polanyi’s *The Great Transformation* (1944) and his **double movement**, in which societies push back against unregulated markets.",
      "**Open Economy Politics** (OEP), set out by David Lake (2009), explains policies in three steps: interests derived from economic theory, domestic institutions that aggregate them, and international bargaining. The **British school**, associated with Strange and Cox, is historical, interdisciplinary and openly concerned with power and justice. Benjamin Cohen’s *International Political Economy: An Intellectual History* (2008) popularized the contrast."
     ],
     pro:[
      "**The divide debated.** Cohen’s labels are shorthand: there are British quantitative scholars and American critical ones. A 2009 special issue of *Review of International Political Economy* debated his account; critics said OEP takes the system as given and narrows what counts as knowledge, while OEP scholars replied that clear, testable claims are what make a field cumulative.",
      "**Beyond the Anglosphere.** Latin American structuralism and dependency theory, Japanese and Korean debates on the developmental state, and scholarship in China, India and Africa asked IPE questions on their own terms. A “global IPE” literature, parallel to Global IR, tries to bring them in.",
      "**Newer strands.** Feminist IPE (care work, gendered labor in value chains, austerity), ecological political economy, and constructivist IPE (how economic ideas spread through institutions) cut across the three traditions.",
      "**Using it in a seminar.** Name your tradition and style explicitly. A good paper on, say, an export ban can combine an OEP account of who lobbied with a structural account of who gains power in the value chain."
     ]
    },
    related:["international-political-economy","susan-strange","robert-gilpin","hegemonic-stability-debate","marxism-ir","robert-cox"],
    read:[{book:"eir", where:"Chapter 8 “Global Political Economy”"},{book:"ospol", where:"Chapter 16, section 16.1 “The Origins of International Political Economy”"}],
    sources:[{t:"Lake, “Open economy politics: A critical review”, Review of International Organizations 4(3), 2009 (DOI)", url:"https://doi.org/10.1007/s11558-009-9060-y"},{t:"Strange, “International Economics and International Relations: A Case of Mutual Neglect”, International Affairs 46(2), 1970 (DOI)", url:"https://doi.org/10.2307/2613829"}],
    checked:"2026-11"},

   {id:"susan-strange", title:"Susan Strange", aka:["Strange, Susan","structural power","States and Markets","casino capitalism"], tags:["thinker","international political economy"],
    summary:"British scholar (1923–1998) who helped found IPE and defined structural power in the world economy.",
    levels:{
     starter:[
      "Susan Strange was a British journalist turned scholar who did more than almost anyone to make international political economy a field. In 1970 she argued that economists ignored power and IR scholars ignored money, a “case of mutual neglect”.",
      "Her best-known idea is **structural power**: not just getting others to do what you want, but shaping the frameworks within which everyone else must act. She found it in four structures: security, production, finance and knowledge.",
      "Picture a board game. Winning a move is relational power; writing the rules of the game is structural power.",
      {key:"Strange taught IPE to ask who shapes the structures of the world economy, not only who wins each bargain."}
     ],
     builder:[
      "**Key works.** “International Economics and International Relations: A Case of Mutual Neglect” (*International Affairs*, 1970); *Casino Capitalism* (1986), on the risks of deregulated finance; “The Persistent Myth of Lost Hegemony” (*International Organization*, 1987); *States and Markets* (1988); *The Retreat of the State* (1996); *Mad Money* (1998).",
      "**Structural power.** In *States and Markets* she defined it as the power to shape and determine the structures of the global political economy within which others have to operate. Power in one structure can be used in another: a security guarantor can shape its allies’ trade and finance.",
      "**Against the decline argument.** In 1987 she rejected the fashionable claim that the United States had lost its hegemony: whatever its trade deficits, it still shaped the security, finance and knowledge structures.",
      "**The retreat of the state.** In 1996 she argued that markets, firms and other non-state actors were taking over authority, a theme Unit 13 met as private authority."
     ],
     pro:[
      "**Context.** Strange worked for years as a journalist before her academic career in London, and she helped found the British International Studies Association. She wrote against narrow disciplines and in a deliberately accessible style.",
      "**Legacy.** She is the founding figure of what Cohen called the British school. Her questions, “who gets what?” and “cui bono?”, are standard in critical IPE, and scholars of finance, chip supply chains and digital platforms still use her four structures.",
      "**Critiques.** Critics say structural power is hard to measure and can explain everything after the fact; others note that her account of the 1980s underplayed Japan’s and Europe’s financial weight. Defenders reply that her prediction of continued US structural power proved more accurate than the decline literature.",
      "**Today.** Debates on weaponized interdependence, dollar dominance and export controls are often framed as Strange’s structures in action."
     ]
    },
    related:["ipe-schools","hegemonic-stability-debate","dollar-dominance-debate","geoeconomics","private-authority"],
    sources:[{t:"Strange, “The Persistent Myth of Lost Hegemony”, International Organization 41(4), 1987 (DOI)", url:"https://doi.org/10.1017/S0020818300027600"},{t:"Strange, “International Economics and International Relations: A Case of Mutual Neglect”, International Affairs 46(2), 1970 (DOI)", url:"https://doi.org/10.2307/2613829"}],
    checked:"2026-11"},

   {id:"robert-gilpin", title:"Robert Gilpin", aka:["Gilpin, Robert","three ideologies of political economy","War and Change"], tags:["thinker","international political economy","realism"],
    summary:"US scholar (1930–2018) who organized IPE around three ideologies and linked hegemonic power to the openness of the world economy.",
    levels:{
     starter:[
      "Robert Gilpin was an American political scientist who brought realist thinking into international political economy. He asked how the rise and fall of great powers shapes the world economy.",
      "He is the source of the standard classroom map of IPE: three “ideologies” of political economy, **liberalism**, **nationalism** and **Marxism**, each with its own view of how states and markets relate.",
      "Think of a ship’s captain. When a strong captain keeps order, trade flows; when the captain weakens, the crew may fight. Gilpin thought the world economy worked rather like that.",
      {key:"Gilpin linked power and markets: an open world economy, he argued, rests on the power of a leading state."}
     ],
     builder:[
      "**Key works.** *US Power and the Multinational Corporation* (1975); *War and Change in World Politics* (1981), on how rising and declining powers clash; *The Political Economy of International Relations* (1987); *Global Political Economy* (2001).",
      "**Three ideologies.** In 1987 he set out liberalism (markets serve individuals and raise welfare), economic nationalism (the economy should serve state power) and Marxism (the economy is shaped by class and capitalism’s contradictions). He is usually read as a realist who nonetheless accepted much of liberal economics.",
      "**Hegemony.** With Kindleberger and Krasner he is associated with hegemonic stability theory: a liberal world economy needs a leader, and the spread of growth to others slowly erodes that leader’s position."
     ],
     pro:[
      "**Use today.** *War and Change* underlies power-transition debates, including Allison’s “Thucydides’s Trap” (Unit 2). His three ideologies remain the opening frame of many IPE syllabuses, though critics say the map is too state-centered and leaves out feminist, ecological and postcolonial perspectives.",
      "**Critiques.** Liberals argue that institutions can outlast hegemony (Keohane, 1984); critics of hegemonic stability argue that “leadership” can mean coercion. Others note that Gilpin’s concern about multinational corporations anticipated later debates on global value chains and corporate power.",
      "**In a seminar.** Use Gilpin to frame a question (“does openness depend on a leader?”), then test it against cases such as the 1930s, the 1970s and the trade shifts of 2025–2026, with attention to evidence on each side."
     ]
    },
    related:["ipe-schools","hegemonic-stability-debate","susan-strange","realism"],
    sources:[{t:"Gilpin, The Political Economy of International Relations (1987), publisher record (DOI)", url:"https://doi.org/10.1515/9781400882779"}],
    checked:"2026-11"},

   {id:"albert-hirschman", title:"Albert O. Hirschman", aka:["Hirschman, Albert","National Power and the Structure of Foreign Trade","asymmetric dependence","exit, voice and loyalty"], tags:["thinker","international political economy","development"],
    summary:"Economist (1915–2012) who showed in 1945 how trade dependence can be turned into political power.",
    levels:{
     starter:[
      "Albert Hirschman was an economist born in Berlin who fled Nazi Germany, helped refugees escape from France in 1940, and later worked on development in Latin America. His ideas cross economics, politics and history.",
      "His first book, *National Power and the Structure of Foreign Trade* (1945), asked how a big country can use trade as a weapon. His answer: if a small country depends on you for most of its exports, and you depend on it for very little, you hold power over it.",
      "Picture a corner store that sells nearly all its bread to one hotel. If the hotel threatens to buy elsewhere, the store has little choice but to listen.",
      {key:"Asymmetric dependence is power: the side that would lose less from cutting a tie can use the tie to influence the other."}
     ],
     builder:[
      "**The argument of 1945.** Hirschman studied 1930s Germany, which concentrated its trade on small Southeast European states. Those states came to depend on the German market far more than Germany depended on them. He distinguished the **supply effect** of trade (gaining goods) from the **influence effect** (gaining leverage over partners).",
      "**Other works.** *The Strategy of Economic Development* (1958), on backward and forward linkages and unbalanced growth; *Exit, Voice, and Loyalty* (1970), on how people respond to decline in firms and states; *The Passions and the Interests* (1977), on early arguments that commerce tames politics.",
      "**Why IPE returns to him.** Economic security policy, export controls and coercion debates (Lesson 4) all rest on his insight. Farrell and Newman’s “weaponized interdependence” (2019) extends it from bilateral trade to global networks."
     ],
     pro:[
      "**Influence and its limits.** Later research asks when dependence actually yields compliance. Coercion often fails when the target sees its sovereignty or identity at stake, or when it can find alternative partners, which is why diversification and “de-risking” matter.",
      "**Development.** His linkage ideas influenced debates on industrial policy and on whether resource exporters can build processing at home, a live issue in critical minerals.",
      "**Style.** He favored “possibilism” over grand theory: looking for unexpected paths rather than iron laws. Seminars cite him both as a realist of trade power and as a skeptic of deterministic models."
     ]
    },
    related:["geoeconomics","global-value-chains","ipe-schools"],
    sources:[{t:"Hirschman, National Power and the Structure of Foreign Trade (1945), publisher record (DOI)", url:"https://doi.org/10.1525/9780520378179"},{t:"Farrell & Newman, “Weaponized Interdependence”, International Security 44(1), 2019 (DOI)", url:"https://doi.org/10.1162/isec_a_00351"}],
    checked:"2026-11"},

   {id:"hegemonic-stability-debate", title:"Hegemonic stability and its critics", aka:["hegemonic stability theory","HST","stabilizer","Kindleberger"], tags:["international political economy","theory","hegemony"],
    summary:"The claim that an open world economy needs a dominant stabilizer, and the arguments of its critics from Keohane to Strange.",
    levels:{
     starter:[
      "Hegemonic stability theory says that an open, stable world economy needs one leading country, a **hegemon**, willing and able to keep it running. Units 1 and 2 introduced it (see [[hegemonic-stability-theory]]).",
      "Picture a shared garden. If one neighbor waters it, mends the fence and settles quarrels, it thrives; if nobody does, it decays, even though everyone would benefit.",
      "The idea starts with Charles Kindleberger’s *The World in Depression, 1929–1939* (1973): the slump was so deep because Britain could not and the United States would not act as stabilizer.",
      {key:"The theory links openness to leadership; its critics argue that cooperation can survive without one leader, and that leaders can be coercive."}
     ],
     builder:[
      "**Kindleberger’s stabilizer** keeps its market open for others’ goods in a slump, keeps lending when others stop, and acts as lender of last resort in a panic.",
      "**Political versions.** Stephen Krasner (“State Power and the Structure of International Trade”, *World Politics*, 1976) argued that a dominant, productive state prefers openness and can impose it. Robert Gilpin tied the rise and decline of hegemons to the opening and closing of the world economy. Robert Keohane named and criticized the theory.",
      {table:[
        ["Critic","Argument"],
        ["Keohane (1984)","Institutions sustain cooperation after hegemony"],
        ["Snidal (1985)","A small group can supply public goods; hegemons may be coercive"],
        ["Strange (1987)","US structural power had not declined"],
        ["Historians","Nineteenth-century Britain did not impose openness as the theory claims"]
      ]}
     ],
     pro:[
      "**Benevolent or coercive?** Snidal distinguished a benevolent hegemon that pays for public goods from a coercive one that makes others pay. The distinction matters for reading US policy since 2025: some see a hegemon abandoning its role, others a hegemon using its power more openly.",
      "**Evidence.** Quantitative tests have found mixed links between hegemony and openness. The 1930s and the period after 1945 fit; the 1970s and 1980s, when US dominance fell but openness grew, fit less well.",
      "**Today’s versions.** Debates on “who stabilizes” now include the Fed’s swap lines (Lesson 3), China’s rescue lending (Lesson 5) and groups such as the G20. As of November 2026 scholars disagree on whether the system is moving to shared leadership, rival blocs or no leadership; present these as positions with evidence, not as predictions."
     ]
    },
    related:["neoliberal-institutionalism","susan-strange","robert-gilpin","ipe-schools","dollar-dominance-debate"],
    sources:[{t:"Krasner, “State Power and the Structure of International Trade”, World Politics 28(3), 1976 (DOI)", url:"https://doi.org/10.2307/2009974"},{t:"Snidal, “The limits of hegemonic stability theory”, International Organization 39(4), 1985 (DOI)", url:"https://doi.org/10.1017/S002081830002703X"}],
    checked:"2026-11"},

   {id:"wto-in-crisis", title:"The WTO and its crisis", aka:["WTO crisis","Appellate Body crisis","MPIA","Doha Round","MC14"], tags:["trade","international organizations"],
    summary:"How the WTO negotiates and settles disputes, why its Appellate Body stopped working in 2019, and the state of play after MC14 (2026).",
    levels:{
     starter:[
      "The World Trade Organization (WTO), founded in 1995, does three jobs: it negotiates trade rules, monitors them and settles disputes (see {{global-trade}}).",
      "Two of those jobs are in trouble. Negotiations among 166 members, by consensus, rarely produce big deals: the Doha Round, launched in 2001, stalled. And since December 2019 the Appellate Body, which hears appeals in disputes, has had too few members to work, because the United States has blocked appointments.",
      "Think of a soccer league whose referees still make calls, but whose appeals panel has no members. A team that loses can appeal, and the result is never confirmed.",
      {key:"The WTO still matters for its rules and data, but its ability to negotiate and to enforce rulings is weaker than at any time since 1995."}
     ],
     builder:[
      "**Negotiation.** The Uruguay Round (1986–94) was a single undertaking. Doha (2001) stalled over agriculture and special treatment for emerging economies. Members have since made narrower deals: Trade Facilitation (Bali, 2013), Fisheries Subsidies (in force September 2025) and plurilateral texts on investment facilitation and e-commerce.",
      "**Disputes.** US administrations argue that the Appellate Body overreached, treated rulings as precedent and ignored deadlines. Most other members want appointments restored and reforms discussed in parallel. Appeals now go “into the void” unless both parties are in the **MPIA** (2020), which had 61 members by MC14.",
      "**MC14** (Yaoundé, March 26–30, 2026) ended without a ministerial declaration; the moratorium on duties on electronic transmissions lapsed; members agreed to keep working on fisheries and dispute settlement reform."
     ],
     pro:[
      "**Security exceptions.** GATT Article XXI lets members act for “essential security interests”. *Russia – Traffic in Transit* (2019) held that panels can review such claims for good faith; the United States regards them as self-judging. As tariffs and export controls are increasingly justified by security, this is a central fault line.",
      "**Development.** Many developing members defend special and differential treatment and food-security stockholding; some developed members argue that self-designation as “developing” lets large economies avoid obligations.",
      "**Readings of the crisis.** Liberal institutionalists see a regime in decline but still providing information and focal rules; realists see rules bending to power; others see a shift to plurilateral and regional rule-making. Keep MC14’s facts separate from forecasts about MC15."
     ]
    },
    related:["global-trade","trade-agreements-regional","tariff-politics-2025-2026","contested-multilateralism"],
    read:[{book:"osecon", where:"Chapter 34, section 34.4 “How Governments Enact Trade Policy: Globally, Regionally, and Nationally”"}],
    sources:[{t:"WTO: Fourteenth Ministerial Conference (MC14), Yaoundé", url:"https://www.wto.org/english/thewto_e/minist_e/mc14_e/mc14_e.htm"},{t:"WTO: Fisheries subsidies", url:"https://www.wto.org/english/tratop_e/rulesneg_e/fish_e/fish_e.htm"},{t:"World Economic Forum: “MC14 in Yaoundé: What the WTO delivered, what it did not” (April 2026)", url:"https://www.weforum.org/stories/2026/04/mc14-yaounde-wto-trade/"}],
    checked:"2026-11"},

   {id:"trade-agreements-regional", title:"Regional and mega-regional trade agreements", aka:["RTAs","mega-regionals","CPTPP","RCEP","AfCFTA","EU single market","spaghetti bowl"], tags:["trade","regionalism"],
    summary:"Why regional trade agreements multiplied, and how the EU single market, CPTPP, RCEP and AfCFTA compare (as of November 2026).",
    levels:{
     starter:[
      "Besides the WTO’s global rules, countries sign agreements with smaller groups of partners. These **regional trade agreements** cut tariffs further and often add rules on services, investment and standards.",
      "The largest are called **mega-regionals**: the CPTPP around the Pacific, RCEP in East Asia and the Pacific, and the African Continental Free Trade Area (AfCFTA). The EU single market is the deepest of all.",
      "Picture a city with a general speed limit (the WTO) and several gated neighborhoods with their own extra rules (regional agreements). Some households belong to more than one.",
      {key:"Regional agreements can deepen trade among members, but overlapping rules can also complicate trade for everyone."}
     ],
     builder:[
      {table:[
        ["Agreement","Members (as of Nov 2026)","Notes"],
        ["EU single market","27 EU states (plus EEA partners)","Since 1993; free movement of goods, services, capital, people"],
        ["CPTPP","12 parties","Signed 2018; UK joined Dec 2024; Costa Rica’s talks substantially concluded May 2026"],
        ["RCEP","15 members","Signed 2020, in force 2022; links China, Japan and Korea"],
        ["AfCFTA","54 signatories, 50 ratifications","In force 2019; trading from 2021"]
      ]},
      "**Rules of origin** decide whether a product counts as “from” a member and so qualifies for lower tariffs. Jagdish Bhagwati called overlapping agreements a “spaghetti bowl”. Economists debate whether regional deals are **building blocks** (testing rules that later go global) or **stumbling blocks** (diverting trade and attention from the WTO)."
     ],
     pro:[
      "**Depth versus breadth.** CPTPP has deep rules on state-owned enterprises, labor, environment and digital trade; RCEP is shallower but covers a larger market. Analysts often describe them as complementary routes for Asia-Pacific integration.",
      "**Accession politics.** China and Taiwan both applied to the CPTPP in September 2021; as of mid-2026 neither had an accession working group, while Uruguay did and Costa Rica’s talks had been substantially concluded; Indonesia, the Philippines and the UAE were in preparatory discussions. CPTPP ministers have also launched dialogues with the EU and ASEAN.",
      "**Implementation.** AfCFTA’s challenge is putting tariff schedules and rules of origin into practice; the secretariat’s figures show fewer states trading under it than have ratified it. Seminar papers should distinguish signature, ratification, entry into force and actual use."
     ]
    },
    related:["wto-in-crisis","global-trade","comparative-regionalism","regional-organizations"],
    sources:[{t:"Australian DFAT: CPTPP Joint Ministerial Statement, 26 June 2026", url:"https://www.dfat.gov.au/trade/agreements/in-force/cptpp/commission-meetings/comprehensive-and-progressive-agreement-trans-pacific-partnership-cptpp-joint-ministerial-statement-expansion-implementation-and-cooperation-26-june-2026"},{t:"AfCFTA Secretariat", url:"https://au-afcfta.org/"}],
    checked:"2026-11"},

   {id:"tariff-politics-2025-2026", title:"Tariff politics, 2025–2026", aka:["US tariffs 2025","reciprocal tariffs","IEEPA tariffs","Learning Resources v. Trump","Section 301","US–China truce"], tags:["trade","current affairs"],
    summary:"A dated, neutral account of the US tariff changes of 2025–2026, the court ruling, partners’ responses and the arguments on each side, as of November 12, 2026.",
    levels:{
     starter:[
      "From early 2025 the United States raised tariffs on imports from almost every country, to levels not seen since the 1930s by most estimates. Partners responded in different ways: some retaliated, some negotiated, many looked for other markets.",
      "In February 2026 the US Supreme Court ruled that the emergency law used for many of these tariffs did not allow them. The government then used other trade laws to impose new tariffs.",
      "For students of IPE this is a live case of how domestic institutions (courts, laws, elections) and international bargaining shape trade policy.",
      {key:"Describe the tariffs with dates and legal bases, and report who argues what with evidence; do not predict how the story ends."}
     ],
     builder:[
      {ol:[
        "**2025**: tariffs under the International Emergency Economic Powers Act (IEEPA) on Canada, Mexico and China; on April 2 “reciprocal” tariffs on most partners (10% baseline, higher rates from August); Section 232 tariffs on steel, aluminum, cars and other sectors.",
        "**US–China**: mutual tariffs above 100% in April 2025; a Geneva deal in May; a one-year truce in Busan in October 2025, extended in November 2026 to January 2027.",
        "**February 20, 2026**: *Learning Resources v. Trump*: the Supreme Court held 6–3 that IEEPA does not authorize tariffs.",
        "**February 24, 2026**: a temporary 10% tariff under Section 122 (limited to 150 days).",
        "**July 24, 2026**: tariffs of mostly 10–12.5% on 60 partners under Section 301, challenged in court; Section 232 tariffs remain."
      ]},
      "Partners’ responses included retaliation (China, Canada), framework deals (the UK, Japan, the EU, Korea, several Southeast Asian states) and diversification (CPTPP expansion, new bilateral deals)."
     ],
     pro:[
      "**Supporters’ case.** Robert Lighthizer’s *No Trade Is Free* (2023) argues that persistent deficits reflect partners’ policies and that tariffs can rebuild industry and bargaining power. Supporters also cite revenue and security of supply.",
      "**Critics’ case.** Studies of the 2018–19 tariffs (Amiti, Redding and Weinstein, 2019; Fajgelbaum and others, 2020) found nearly complete pass-through to US buyers. Macroeconomists argue that the overall trade balance reflects saving and investment. Many WTO members argue that the measures break most-favored-nation commitments.",
      "**Open questions as of December 2026**: refunds of IEEPA duties, court challenges to the Section 301 measures, and the US–China truce, which President Trump said on December 10 would be extended beyond January 10, 2027. Keep these dated, and use the latest official sources."
     ]
    },
    related:["wto-in-crisis","global-trade","geoeconomics","trade-agreements-regional"],
    sources:[{t:"Pillsbury: “Supreme Court Invalidates IEEPA Tariffs: Implications and Next Steps” (February 2026)", url:"https://pillsburylaw.com/en/news-and-insights/supreme-court-invalidates-ieepa-tariffs-implications-next-steps.html"},{t:"Morgan Lewis: “US Administration Rebuilds Global Tariff Program Under Section 301” (July 2026)", url:"https://www.morganlewis.com/pubs/2026/07/us-administration-rebuilds-global-tariff-program-under-section-301"},{t:"The National: China extends pause on rare earth export curbs for two months (9 November 2026)", url:"https://www.thenationalnews.com/news/us/2026/11/09/china-extends-pause-on-rare-earth-export-curbs-for-two-months/"}],
    checked:"2026-11"},

   {id:"international-monetary-system", title:"The international monetary system", aka:["Bretton Woods system","par value system","Nixon shock","impossible trinity","monetary trilemma","exchange-rate regimes"], tags:["money and finance","international political economy"],
    summary:"How exchange rates and international money have been organized since 1944, and the trade-offs captured by the impossible trinity.",
    levels:{
     starter:[
      "Every international purchase needs an exchange of money. The international monetary system is the set of rules and habits that decide how currencies are valued against each other and which money the world uses for savings and trade.",
      "From 1944 to 1971 the Bretton Woods system pegged currencies to the dollar, and the dollar to gold. Since 1973 the main currencies have floated, while many countries peg or manage their rates.",
      "A useful rule of thumb is the **impossible trinity**: a country cannot have a fixed exchange rate, free movement of capital and its own monetary policy all at once. It must pick two.",
      {key:"Exchange-rate choices are political: each option gives up something, and different groups gain or lose."}
     ],
     builder:[
      "**Bretton Woods.** Par values within narrow bands; gold convertibility for foreign central banks at 35 dollars an ounce; capital controls allowed. Ruggie called the whole compromise embedded liberalism.",
      "**Breakdown.** Robert Triffin (1960) predicted the dilemma: a growing world needed dollars, but more dollars abroad undermined their gold backing. Nixon suspended convertibility on August 15, 1971; by 1973 major currencies floated; an amendment to the IMF’s Articles (in force 1978) let members choose regimes.",
      {table:[
        ["Choice","Gives up","Examples"],
        ["Fixed rate + free capital","Own monetary policy","Hong Kong (peg since 1983), euro members"],
        ["Fixed rate + own policy","Free capital movement","Bretton Woods era; China, partly"],
        ["Free capital + own policy","Fixed rate (it floats)","Japan, United States"]
      ]}
     ],
     pro:[
      "**Dilemma, not trilemma?** Hélène Rey (2013) argued that a global financial cycle driven by US monetary policy limits even floating countries’ independence unless they manage capital flows; others find that floating still gives meaningful insulation.",
      "**Capital controls.** Once seen as heresy, they were rehabilitated in part after Malaysia’s 1998 controls and the IMF’s 2012 institutional view. Debate continues over when they work and whom they protect.",
      "**Political economy of regimes.** OEP research (for example Jeffry Frieden’s work) links exchange-rate preferences to sectors: exporters often favor a weaker currency, importers and those with foreign-currency debts a stronger or stable one.",
      "**Distinguish** the monetary trilemma from Rodrik’s political trilemma (Unit 1), which concerns hyperglobalization, democracy and national sovereignty."
     ]
    },
    related:["bretton-woods-institutions","dollar-dominance-debate","financial-crises-ipe","bretton-woods-governance"],
    read:[{book:"osecon", where:"Chapter 29, section 29.4 “Exchange Rate Policies”"}],
    sources:[{t:"Ruggie, “International regimes, transactions, and change: embedded liberalism in the postwar economic order”, International Organization 36(2), 1982 (DOI)", url:"https://doi.org/10.1017/S0020818300018993"},{t:"OpenStax, Principles of Economics 3e (Chapter 29)", url:"https://openstax.org/details/books/principles-economics-3e"}],
    checked:"2026-11"},

   {id:"dollar-dominance-debate", title:"The dollar and the de-dollarization debate", aka:["dollar dominance","reserve currency","exorbitant privilege","de-dollarization","de-dollarisation"], tags:["money and finance","current affairs"],
    summary:"The US dollar’s international roles, why they matter for power, and what the evidence says about de-dollarization as of November 2026.",
    levels:{
     starter:[
      "The US dollar is the world’s main international currency. Governments hold it as savings, firms price trade in it, and traders use it as the bridge between other currencies.",
      "This gives the United States advantages that economists call an “exorbitant privilege”: it can borrow cheaply in its own currency, and control of dollar payments gives it leverage, for example through sanctions.",
      "**De-dollarization** means reducing reliance on the dollar. Since 2022, when Western governments froze much of Russia’s central bank reserves, the debate has grown louder.",
      {key:"The evidence shows gradual diversification of reserves, not a sudden replacement of the dollar."}
     ],
     builder:[
      {table:[
        ["Indicator","Figure (date)"],
        ["Dollar share of FX reserves","56.7% (IMF COFER, Q2 2026); about 71% in 1999"],
        ["Euro, yen, renminbi","20.6%, 5.0%, 2.1% (Q2 2026)"],
        ["Dollar in FX trading","One side of 89% of trades (BIS, April 2025)"],
        ["Central bank gold buying","1,092 tonnes in 2024; 863 tonnes in 2025 (World Gold Council)"]
      ]},
      "**Arguments for continued dominance:** network effects, the depth and liquidity of US Treasury markets, legal protections, and the lack of an open, convertible rival (Prasad, *The Dollar Trap*, 2014; Eichengreen, *Exorbitant Privilege*, 2011).",
      "**Arguments for gradual change:** sanctions risk, US debt and political risk; growth of non-traditional reserve currencies (Arslanalp, Eichengreen and Simpson-Bell, 2022); gold buying; alternative payment systems such as China’s CIPS (2015); local-currency trade deals."
     ],
     pro:[
      "**Power.** In Strange’s terms the dollar is structural power in the finance structure; Farrell and Newman show how dollar clearing and messaging hubs enable surveillance and exclusion. Swap lines (2008; standing lines with five central banks since 2013) decide who gets dollars in a panic.",
      "**Reading COFER carefully.** Shares move with exchange rates: when the dollar rises, its share rises mechanically. The IMF now publishes notes on valuation effects; check them before calling a change a trend.",
      "**Positions.** Some governments (including in the BRICS) promote local-currency settlement; others, such as India’s, have said they do not seek to replace the dollar. As of November 2026 scholars disagree about pace and end point; present the indicators and the arguments rather than forecasts."
     ]
    },
    related:["international-monetary-system","brics","geoeconomics","susan-strange"],
    sources:[{t:"IMF Data Brief: COFER, second quarter 2026 (30 September 2026)", url:"https://data.imf.org/en/news/imf%20data%20brief%20september%2030"},{t:"BIS: Triennial Survey 2025 press release", url:"https://www.bis.org/press/p250930.htm"},{t:"World Gold Council: Gold Demand Trends, full year 2025", url:"https://www.gold.org/goldhub/research/gold-demand-trends/gold-demand-trends-full-year-2025"}],
    checked:"2026-11"},

   {id:"financial-crises-ipe", title:"Financial crises in IPE", aka:["debt crisis 1982","Asian financial crisis","global financial crisis","euro crisis","sudden stop","original sin","moral hazard","contagion"], tags:["money and finance","history"],
    summary:"Four major financial crises since 1980, the concepts scholars use to explain them, and the political debates about rescues and conditions.",
    levels:{
     starter:[
      "Financial crises happen when lenders suddenly lose confidence: money stops flowing in, or rushes out, and banks, firms or governments cannot pay. The effects reach jobs, prices and politics.",
      "Four crises shape seminar debates: the Latin American debt crisis (1982), the Asian financial crisis (1997–98), the global financial crisis (2008) and the euro area crisis (2010–12).",
      "Think of a crowded hall where someone shouts “fire”. Even if there is no fire, the rush to the door can do real damage. Finance can behave like that.",
      {key:"Crises reveal who has access to emergency money, and on what terms: a core IPE question."}
     ],
     builder:[
      "**Concepts.** A **sudden stop** (Guillermo Calvo, 1998) is an abrupt halt in capital inflows. **Original sin** (Eichengreen and Hausmann, 1999) is the inability to borrow abroad in one’s own currency, so devaluation swells debts. **Contagion** is the spread of panic across countries. **Moral hazard** is the risk that rescues encourage reckless lending.",
      {table:[
        ["Crisis","Key features","Responses"],
        ["Latin America 1982","Petrodollar loans; US interest rate rise; Mexico’s August 1982 announcement","Structural adjustment; Brady Plan 1989"],
        ["Asia 1997–98","Baht floated July 2, 1997; currency mismatches","IMF programs; Malaysia’s controls; Chiang Mai Initiative 2000"],
        ["Global 2008","US housing; Lehman Brothers","Fed swap lines; G20 summits; bank regulation"],
        ["Euro area 2010–12","No national currency; bank–sovereign loop","Bailouts; ESM; ECB pledge July 2012"]
      ]}
     ],
     pro:[
      "**Rescues and conditions.** Critics (Stiglitz, 2002; Kentikelenis, Stubbs and King, 2016) argue that IMF conditions deepened downturns and narrowed policy space; the IMF’s own evaluators criticized parts of its Asian programs; defenders stress that countries arrive in crisis and that programs now protect social spending.",
      "**Regional self-insurance.** Asia’s response was to hold large reserves and build the Chiang Mai Initiative and AMRO; critics call large reserves costly, supporters call them insurance against humiliation.",
      "**Classic reading.** Kindleberger’s *Manias, Panics, and Crashes* (1978) and Hyman Minsky’s financial instability hypothesis argue that stability itself breeds risk-taking. Use them to frame, then test with evidence from a specific crisis."
     ]
    },
    related:["international-monetary-system","bretton-woods-governance","post-cold-war-order","sovereign-debt-restructuring"],
    sources:[{t:"Kentikelenis, Stubbs & King, “IMF conditionality and development policy space, 1985–2014”, Review of International Political Economy 23(4), 2016 (DOI)", url:"https://doi.org/10.1080/09692290.2016.1174953"},{t:"OpenStax, Principles of Economics 3e (Chapters 29 and 32)", url:"https://openstax.org/details/books/principles-economics-3e"}],
    checked:"2026-11"},

   {id:"global-value-chains", title:"Global value chains", aka:["GVCs","global commodity chains","smile curve","upgrading","GVC governance"], tags:["production","trade","development"],
    summary:"How production is split across countries and firms, who captures the value, and how countries try to upgrade.",
    levels:{
     starter:[
      "A global value chain (GVC) is all the steps that turn an idea into a product in a customer’s hands, spread across several countries: design, parts, assembly, shipping, marketing and service.",
      "The World Bank estimates that GVCs account for almost half of world trade (*World Development Report 2020*).",
      "The value is not shared evenly. Design, key parts and brands often earn much more than assembly. An iPhone 3G assembled in China in 2009 added only about 6.50 dollars of value there, out of about 179 dollars of production cost.",
      {key:"In a value chain, your position matters more than what your export statistics say."}
     ],
     builder:[
      "**Origins.** Gereffi (1994) contrasted producer-driven chains (carmakers) with buyer-driven chains (retailers and brands). Gereffi, Humphrey and Sturgeon (2005) proposed five governance types: market, modular, relational, captive and hierarchy.",
      "**Why now?** Baldwin’s *The Great Convergence* (2016) argues that the communication revolution from about 1990 let firms offshore stages of production with their know-how.",
      "**Upgrading** can be in process, product, function (taking on design or branding) or chain. East Asia’s “flying geese” (Akamatsu, 1962) and the rise of firms in Korea and Taiwan are the classic success stories; many garment exporters remain in captive chains.",
      "**Data.** Value-added databases such as the OECD’s TiVA show how much of an export’s value was added where."
     ],
     pro:[
      "**Debates.** The World Bank (2020) argues that GVC participation boosts income and poverty reduction; critics such as Benjamin Selwyn argue that chains can lock workers into low wages (“global poverty chains”); feminist scholars stress the gendered labor of export work.",
      "**Social upgrading.** After the Rana Plaza collapse (2013) the Accord on Fire and Building Safety bound brands to inspections; research asks whether such private regulation works.",
      "**Reconfiguration.** Since 2018, tariffs, the pandemic and security policies have encouraged nearshoring and friend-shoring. Evidence (Freund and others, 2024; Gopinath and others, 2024) suggests chains have lengthened through connector countries more than they have broken."
     ]
    },
    related:["geoeconomics","global-trade","albert-hirschman","political-economic-datasets"],
    read:[{book:"wdr2020", where:"Overview"}],
    sources:[{t:"World Bank: World Development Report 2020, Trading for Development in the Age of Global Value Chains", url:"https://www.worldbank.org/en/publication/wdr2020"},{t:"Gereffi, Humphrey & Sturgeon, “The governance of global value chains”, Review of International Political Economy 12(1), 2005 (DOI)", url:"https://doi.org/10.1080/09692290500049805"},{t:"ADBI Working Paper 257: How the iPhone Widens the United States Trade Deficit with the People’s Republic of China (2010)", url:"https://www.adb.org/publications/how-iphone-widens-united-states-trade-deficit-peoples-republic-china"}],
    checked:"2026-11"},

   {id:"geoeconomics", title:"Geoeconomics and economic security", aka:["economic security","weaponized interdependence","weaponized interdependence","export controls","economic coercion","de-risking","friend-shoring","critical minerals"], tags:["geoeconomics","security","production"],
    summary:"How states use trade, finance and technology as instruments of power, and the debates over export controls, sanctions, coercion and critical minerals.",
    levels:{
     starter:[
      "Geoeconomics is the use of economic tools for strategic ends: tariffs, sanctions, export controls, investment screening, subsidies and control of key supplies.",
      "Since the late 2010s many governments have adopted **economic security** policies, treating chips, critical minerals and supply chains as matters of national security.",
      "Think of neighbors who share a water pipe. Sharing is efficient, but whoever controls the valve has leverage. Governments now ask who controls the valves of the world economy.",
      {key:"Interdependence brings gains and vulnerabilities at once; the debate is about how to balance them."}
     ],
     builder:[
      "**Ideas.** Hirschman (1945): asymmetric trade dependence is power. Farrell and Newman (2019): states that control network hubs gain **panopticon** (surveillance) and **chokepoint** (exclusion) effects.",
      "**Policies (dated).** Japan’s Economic Security Promotion Act (2022); the US CHIPS and Science Act (2022) and chip export controls (October 2022); the EU Economic Security Strategy (2023) and Anti-Coercion Instrument (in force December 2023); China’s Export Control Law (2020) and controls on gallium and germanium (2023) and rare earths (2025, partly paused under the US–China truce to January 2027).",
      "**Critical minerals.** The IEA’s *Global Critical Minerals Outlook 2025* found China the leading refiner of 19 of 20 key energy minerals, with an average share of about 70%."
     ],
     pro:[
      "**Coercion as a contested label.** Cases such as Japan–Korea (2019), China–Australia (2020–24) and China–Lithuania (2021–22) involve competing official explanations. Report each government’s stated reasons and the evidence.",
      "**Does it work?** Research on sanctions finds frequent failure to change major policies, but effects on capabilities and costs; export controls can slow rivals while spurring their substitution efforts.",
      "**Positions.** Security advocates stress resilience and denial of sensitive technology; trade economists stress costs and fragmentation; many Global South governments hedge, courting investment from all sides and seeking processing at home. As of November 2026, seminars expect each position to be stated with its evidence."
     ]
    },
    related:["albert-hirschman","global-value-chains","tariff-politics-2025-2026","dollar-dominance-debate"],
    sources:[{t:"Farrell & Newman, “Weaponized Interdependence: How Global Economic Networks Shape State Coercion”, International Security 44(1), 2019 (DOI)", url:"https://doi.org/10.1162/isec_a_00351"},{t:"IEA: Global Critical Minerals Outlook 2025, executive summary", url:"https://www.iea.org/reports/global-critical-minerals-outlook-2025/executive-summary"},{t:"METI (Japan), “Revision of export control operation for three items to the Republic of Korea” (16 March 2023)", url:"https://www.meti.go.jp/english/press/2023/0316_001.html"}],
    checked:"2026-11"},

   {id:"sovereign-debt-restructuring", title:"Sovereign debt and its restructuring", aka:["sovereign debt","HIPC","MDRI","Common Framework","Paris Club","debt restructuring","GSDR"], tags:["debt","development finance"],
    summary:"Why government debts are hard to restructure, how relief evolved from HIPC to the G20 Common Framework, and the state of the Framework’s cases in 2026.",
    levels:{
     starter:[
      "Governments borrow to build schools, roads and power plants, and to get through crises. When they cannot pay, there is no world bankruptcy court. Instead, debtors and creditors negotiate.",
      "Creditors today include multilateral lenders (the IMF and development banks), other governments (the Paris Club and newer lenders such as China) and private investors (bondholders and banks). Getting all of them to agree is slow.",
      "UNCTAD’s *A World of Debt 2026* reported that 3.7 billion people live in countries that spend more on interest than on either health or education.",
      {key:"A debt crisis is a bargaining problem among many creditors, with the debtor’s public services at stake."}
     ],
     builder:[
      "**Relief history.** The Brady Plan (1989); HIPC (1996, enhanced 1999) and the Multilateral Debt Relief Initiative (2005); by the end of 2023, 37 of 39 eligible countries had completed HIPC.",
      "**Pandemic response.** The G20’s Debt Service Suspension Initiative (2020–21) and the Common Framework (November 2020).",
      {table:[
        ["Case","Status (2026)"],
        ["Chad","Contingent treatment agreed November 2022; no debt cut"],
        ["Zambia","Close to full completion (April 2026)"],
        ["Ghana","MoU 2024; bilateral agreements still being signed (April 2026)"],
        ["Ethiopia","MoU July 2025; bondholder talks pending (April 2026)"]
      ]}
     ],
     pro:[
      "**Comparability of treatment.** Official creditors require private creditors to give similar relief; measuring “similar” (net present value, cash-flow relief, maturity) caused long delays in Zambia. The Global Sovereign Debt Roundtable (2023) now publishes a playbook and supports publishing these parameters.",
      "**Gaps.** The Framework is limited to the countries that were eligible for the DSSI, mostly low-income; middle-income Sri Lanka restructured outside it after its 2022 default. Proposals range from a UN-based debt mechanism (backed by many developing countries) to improving existing tools (preferred by many creditors).",
      "**Contract tools.** Collective action clauses, climate-resilient debt clauses and debt-for-nature swaps are growing; critics say swaps are small relative to needs."
     ]
    },
    related:["development-ir","china-overseas-lending","multilateral-development-banks","financing-for-development","financial-crises-ipe"],
    sources:[{t:"IMF: Global Sovereign Debt Roundtable, 6th co-chairs’ progress report (April 2026)", url:"https://www.imf.org/-/media/files/about/faq/gsdr/041526-6th-gsdr-cochairs-progress-report.pdf"},{t:"Paris Club: G20 note on lessons learned from the Common Framework", url:"https://clubdeparis.org/sites/default/files/node/field_news_files/g20_note_lessons_learned_1.pdf"},{t:"UNCTAD: A World of Debt 2026", url:"https://unctad.org/publication/world-of-debt"},{t:"World Bank Group statement on the debt restructuring agreement for Zambia with bondholders (26 March 2024)", url:"https://www.worldbank.org/en/news/statement/2024/03/26/world-bank-group-statement-on-debt-restructuring-agreement-for-afe-zambia"}],
    checked:"2026-11"},

   {id:"multilateral-development-banks", title:"Multilateral development banks and their reform", aka:["MDBs","MDB reform","World Bank","AIIB","New Development Bank","IDA","capital adequacy"], tags:["development finance","international organizations"],
    summary:"What MDBs do, how they are financed, and the reform agenda since 2022 to make them lend more.",
    levels:{
     starter:[
      "A multilateral development bank (MDB) is a bank owned by many governments that lends for development: roads, power, health, education, climate adaptation.",
      "Because rich shareholders stand behind them, MDBs borrow cheaply on markets and lend on better terms than most poor countries could get alone. Their concessional windows, such as the World Bank’s IDA, give grants and very cheap loans to the poorest.",
      "The family includes the World Bank, regional banks for Latin America (1959), Africa (1964) and Asia (1966), and newer banks such as the Asian Infrastructure Investment Bank (2016) and the New Development Bank (2015).",
      {key:"MDB reform is about lending more from the same capital, and about who decides what the lending is for."}
     ],
     builder:[
      "**Capital and risk.** A G20 review of capital adequacy frameworks (2022) argued that the banks could lend more without endangering their ratings, for example by counting callable capital and using hybrid capital.",
      "**World Bank Evolution Roadmap** (2023): a new mission, “to end extreme poverty and boost shared prosperity on a livable planet”, and financial changes.",
      "**The Triple Agenda** (2023): an expert group led by Lawrence Summers and N. K. Singh called for much larger MDB lending by 2030; the G20 endorsed a roadmap for “better, bigger and more effective” MDBs in 2024.",
      "**IDA21** (December 2024): a package of about 100 billion dollars, with 23.7 billion dollars pledged by donors."
     ],
     pro:[
      "**Debates.** Borrowers ask for more and cheaper lending and greater voice (see {{bretton-woods-governance}}); some shareholders, including the US administration since 2025, have urged a focus on core missions over climate; critics question conditions and project impacts on communities.",
      "**Competition or complement?** The AIIB and NDB are often read as competitive regime creation after slow voice reform; their founders call them complements. Co-financing between old and new banks is common.",
      "**Seminar tip.** Distinguish commitments, disbursements and net flows, and check each bank’s own annual report for figures."
     ]
    },
    related:["bretton-woods-governance","bretton-woods-institutions","sovereign-debt-restructuring","financing-for-development","contested-multilateralism"],
    sources:[{t:"World Bank press release: Donors and World Bank Group boost IDA (5 December 2024)", url:"https://www.worldbank.org/en/news/press-release/2024/12/05/donors-and-world-bank-group-boost-ida-development"}],
    checked:"2026-11"},

   {id:"china-overseas-lending", title:"China’s overseas lending and the debt-trap debate", aka:["Chinese lending","debt-trap diplomacy","AidData","Belt and Road lending","Hambantota"], tags:["development finance","China","debt"],
    summary:"What the evidence shows about China’s official lending abroad, and the arguments for and against the “debt-trap” argument.",
    levels:{
     starter:[
      "Since the 2000s China has become one of the world’s largest official lenders, through state banks such as China Development Bank and the Export-Import Bank of China.",
      "The research lab AidData tracks this lending. Its 2025 report counted about 2.2 trillion dollars of loans and grants from 2000 to 2023 to some 200 countries and territories. No country accepted more official-sector credit (loans) from China than the United States, much of it lending to US companies and projects.",
      "Some writers call Chinese lending “debt-trap diplomacy”: lending meant to trap borrowers and seize strategic assets. Others argue that the evidence does not support that claim, while agreeing that the lending is often opaque.",
      {key:"Separate two questions: was lending opaque and costly, and was it designed to seize assets? The evidence answers them differently."}
     ],
     builder:[
      "**Evidence.** *How China Lends* (Gelpern, Horn, Morris, Parks and Trebesch, 2021) studied 100 contracts and found confidentiality clauses, collateral accounts and cross-default terms. Horn, Parks, Reinhart and Trebesch (2023) documented large rescue loans to distressed borrowers. AidData (2025) found that over three-quarters of current lending supports upper-middle- and high-income countries.",
      {table:[
        ["Argument","Critique"],
        ["Chellaney (2017): lending as a strategic trap","Brautigam (2020): a “meme” with little evidence of asset seizure design"],
        ["Hambantota leased for 99 years (2017)","Proposed by Sri Lanka; lease money helped pay other debts (Brautigam and Rithmire, 2021)"],
        ["Leverage via secrecy and collateral","Jones and Hameiri (2020): recipients drive many projects"]
      ]}
     ],
     pro:[
      "**China’s position.** The government rejects the debt-trap label and points to its part in the G20 debt initiatives; China co-chaired creditor committees in Common Framework cases.",
      "**Research cautions.** Data are compiled from many sources and revised; distinguish commitments from disbursements, and official from commercial lending. Compare with other creditors’ terms before drawing conclusions.",
      "**Wider frame.** The debate is part of the politics of non-DAC donors and South–South cooperation (see [[south-south-cooperation]]); seminar papers should give borrowers’ own agency and choices their due."
     ]
    },
    related:["sovereign-debt-restructuring","multilateral-development-banks","brics"],
    sources:[{t:"AidData: China’s massive overseas lending portfolio shifts course (18 November 2025)", url:"https://www.aiddata.org/blog/chinas-massive-overseas-lending-portfolio-shifts-course"},{t:"Brautigam, “A critical look at Chinese ‘debt-trap diplomacy’: the rise of a meme”, Area Development and Policy 5(1), 2020 (DOI)", url:"https://doi.org/10.1080/23792949.2019.1689828"},{t:"Chatham House: Debunking the Myth of ‘Debt-trap Diplomacy’ (Jones and Hameiri, 2020)", url:"https://www.chathamhouse.org/2020/08/debunking-myth-debt-trap-diplomacy"}],
    checked:"2026-11"},

   {id:"financing-for-development", title:"Financing for development: Monterrey to Seville", aka:["FfD","FfD4","Compromiso de Sevilla","Sevilla Commitment","Addis Ababa Action Agenda","Monterrey Consensus"], tags:["development finance","United Nations"],
    summary:"The UN process that brings aid, tax, trade, debt and financial reform together, and what the 2025 Seville conference agreed.",
    levels:{
     starter:[
      "Development needs money: from taxes, aid, investment, trade and loans. The UN’s Financing for Development (FfD) process brings all these sources together in one negotiation.",
      "There have been four conferences: Monterrey (2002), Doha (2008), Addis Ababa (2015) and Seville (2025).",
      "The Seville conference, held from June 30 to July 3, 2025, adopted the **Compromiso de Sevilla** (Sevilla Commitment) by consensus, after the United States withdrew from the process.",
      {key:"FfD outcomes are political commitments; their value depends on what governments and institutions do afterwards."}
     ],
     builder:[
      "**What Seville addressed.** The debt crisis (including a borrowers’ forum and support for debt-pause clauses), international tax cooperation (support for UN tax negotiations), reform of development banks and of the financial architecture, and private finance.",
      "**The Sevilla Platform for Action** gathered about 130 voluntary initiatives, including a global hub for debt swaps launched by Spain and the World Bank, a Debt Pause Clause Alliance, and a coalition on solidarity levies on premium flights and private jets.",
      "**Reactions.** Many civil society groups said debt and tax language was diluted; supporters saw proof that multilateral agreement on finance was still possible without the largest shareholder; skeptics noted that the commitments are voluntary."
     ],
     pro:[
      "**Continuity.** Monterrey (2002) framed shared responsibility between developing and developed countries; Addis (2015) linked finance to the SDGs; Seville addressed a world of high debt and falling aid.",
      "**Analytical lenses.** Liberal institutionalists read Seville as regime maintenance under strain; realists note the absence of the largest shareholder; critical scholars ask whether the architecture of debt and tax was changed or only described.",
      "**Using it.** Compare the outcome text with what follows: implementation of the platform’s initiatives, MDB reform, and the UN tax negotiations. Date every claim."
     ]
    },
    related:["sovereign-debt-restructuring","multilateral-development-banks","development-ir","pact-for-the-future"],
    sources:[{t:"UN DESA: Fourth International Conference on Financing for Development (FfD4)", url:"https://financing.desa.un.org/ffd4"},{t:"Down To Earth: FFD4 Seville key outcomes (July 2025)", url:"https://www.downtoearth.org.in/economy/ffd4-seville-key-outcomes-show-some-hope-but-wider-systems-remain-paralysed"}],
    checked:"2026-11"}
  ],
  terms:[
   {id:"open-economy-politics", term:"Open Economy Politics (OEP)", def:"The dominant US approach to IPE, which explains policies by deriving actors’ interests from economic theory, then tracing how domestic institutions and international bargaining turn them into outcomes (Lake, 2009).", codex:"ipe-schools"},
   {id:"british-school-ipe", term:"British school of IPE", def:"Cohen’s (2008) label for a historical, interdisciplinary and openly normative style of IPE associated with Susan Strange and Robert Cox.", codex:"ipe-schools"},
   {id:"structural-power", term:"Structural power", def:"Strange’s term for the power to shape the frameworks (security, production, finance, knowledge) within which others must operate.", codex:"susan-strange"},
   {id:"relational-power", term:"Relational power", def:"The power of A to get B to do something B would not otherwise do, for example through a threat or an offer.", codex:"susan-strange"},
   {id:"economic-nationalism", term:"Economic nationalism", def:"The IPE tradition that holds that economic activity should serve the power and independence of the state; related to mercantilism.", codex:"ipe-schools"},
   {id:"embedded-liberalism", term:"Embedded liberalism", def:"Ruggie’s (1982) term for the postwar compromise of open trade abroad combined with welfare states, capital controls and full-employment policies at home.", codex:"ipe-schools"},
   {id:"double-movement", term:"Double movement", def:"Polanyi’s idea (1944) that the spread of unregulated markets provokes a counter-movement in which society seeks protection from them.", codex:"ipe-schools"},
   {id:"opportunity-cost", term:"Opportunity cost", def:"What you give up to do or make something: the value of the best alternative forgone.", codex:"global-trade"},
   {id:"stolper-samuelson", term:"Stolper–Samuelson theorem", def:"The result (1941) that opening trade raises the returns to a country’s abundant factor of production and lowers the returns to its scarce factor. It creates winners and losers inside each country.", codex:"global-trade"},
   {id:"china-shock", term:"China shock", def:"The concentrated job and wage losses in regions exposed to rising imports from China after 2000, documented by Autor, Dorn and Hanson (2013).", codex:"global-trade"},
   {id:"gatt", term:"GATT (General Agreement on Tariffs and Trade)", def:"The trade agreement signed by 23 countries in 1947 that cut tariffs through eight rounds and was absorbed into the WTO in 1995.", codex:"wto-in-crisis"},
   {id:"trade-round", term:"Trade round", def:"A set of multilateral negotiations under GATT or the WTO, usually named after the place where it was launched (Tokyo, Uruguay, Doha). The Kennedy Round is named after the US president.", codex:"wto-in-crisis"},
   {id:"doha-round", term:"Doha Round", def:"The WTO negotiations launched in 2001 as a “development round”, which stalled over agriculture and special treatment for developing and emerging economies.", codex:"wto-in-crisis"},
   {id:"single-undertaking", term:"Single undertaking", def:"The principle of the Uruguay Round that members accept nearly all agreements as one package: “nothing is agreed until everything is agreed”.", codex:"wto-in-crisis"},
   {id:"appellate-body", term:"WTO Appellate Body", def:"The standing body of seven members that heard appeals in WTO disputes; since December 2019 it has been unable to hear appeals because appointments are blocked.", codex:"wto-in-crisis"},
   {id:"mpia", term:"MPIA (Multi-Party Interim Appeal Arbitration Arrangement)", def:"An arrangement set up in 2020 by a group of WTO members to hear appeals among themselves through arbitration while the Appellate Body is paralyzed.", codex:"wto-in-crisis"},
   {id:"plurilateral-agreement", term:"Plurilateral agreement", def:"A WTO agreement among a subset of willing members rather than all of them, such as the Information Technology Agreement (1996).", codex:"wto-in-crisis"},
   {id:"security-exception-gatt", term:"Security exception (GATT Article XXI)", def:"The clause allowing WTO members to take measures they consider necessary for their essential security interests; whether panels can review its use is disputed.", codex:"wto-in-crisis"},
   {id:"regional-trade-agreement", term:"Regional trade agreement (RTA)", def:"A trade agreement among two or more countries that goes beyond WTO commitments, such as a free trade area or customs union.", codex:"trade-agreements-regional"},
   {id:"mega-regional-agreement", term:"Mega-regional agreement", def:"A very large regional trade agreement covering a big share of world trade, such as the CPTPP, RCEP or AfCFTA.", codex:"trade-agreements-regional"},
   {id:"cptpp", term:"CPTPP", def:"The Comprehensive and Progressive Agreement for Trans-Pacific Partnership, signed in 2018; 12 parties as of 2026, including the United Kingdom since December 2024.", codex:"trade-agreements-regional"},
   {id:"rcep", term:"RCEP", def:"The Regional Comprehensive Economic Partnership of the ten ASEAN members plus China, Japan, Korea, Australia and New Zealand; signed 2020, in force 2022.", codex:"trade-agreements-regional"},
   {id:"afcfta", term:"AfCFTA", def:"The African Continental Free Trade Area, signed in 2018 and in force since 2019, with trading under it from 2021; signed by 54 of the African Union’s 55 members.", codex:"trade-agreements-regional"},
   {id:"eu-single-market", term:"EU single market", def:"The EU’s internal market, completed in 1993, with free movement of goods, services, capital and people under common rules and a common court.", codex:"trade-agreements-regional"},
   {id:"rules-of-origin", term:"Rules of origin", def:"Rules that decide which country a product “comes from”, and so whether it qualifies for lower tariffs under a trade agreement.", codex:"trade-agreements-regional"},
   {id:"reciprocal-tariff", term:"Reciprocal tariff", def:"A tariff set to match or respond to a partner’s barriers; the label the US government gave to the country-by-country tariffs announced on April 2, 2025.", codex:"tariff-politics-2025-2026"},
   {id:"par-value-system", term:"Par value system", def:"The Bretton Woods arrangement (1944–1971) in which currencies were pegged to the US dollar within narrow bands, and the dollar to gold.", codex:"international-monetary-system"},
   {id:"nixon-shock", term:"Nixon shock", def:"President Nixon’s suspension of the dollar’s convertibility into gold on August 15, 1971, which ended the Bretton Woods par value system.", codex:"international-monetary-system"},
   {id:"floating-exchange-rate", term:"Floating exchange rate", def:"An exchange rate set mainly by supply and demand in currency markets rather than fixed by the government.", codex:"international-monetary-system"},
   {id:"impossible-trinity", term:"Impossible trinity (monetary trilemma)", def:"The principle that a country cannot have a fixed exchange rate, free capital movement and an independent monetary policy all at once.", codex:"international-monetary-system"},
   {id:"triffin-dilemma", term:"Triffin dilemma", def:"Robert Triffin’s 1960 argument that a national currency used as the world’s reserve must be supplied through deficits that eventually undermine confidence in it.", codex:"international-monetary-system"},
   {id:"reserve-currency", term:"Reserve currency", def:"A currency that other governments and central banks hold as savings and use to settle international payments; above all the US dollar.", codex:"dollar-dominance-debate"},
   {id:"exorbitant-privilege", term:"Exorbitant privilege", def:"The advantages the United States gains from issuing the main reserve currency, such as cheap borrowing in its own money; a phrase attributed to Valéry Giscard d’Estaing.", codex:"dollar-dominance-debate"},
   {id:"de-dollarisation", term:"De-dollarization", def:"Reducing reliance on the US dollar for reserves, trade invoicing or payments.", codex:"dollar-dominance-debate"},
   {id:"special-drawing-rights", term:"Special Drawing Rights (SDRs)", def:"The IMF’s reserve asset, valued on a basket of five currencies and allocated to members in proportion to their quotas.", codex:"dollar-dominance-debate"},
   {id:"swap-line", term:"Swap line", def:"An agreement between two central banks to exchange currencies, used to supply foreign currency (often dollars) in a crisis.", codex:"dollar-dominance-debate"},
   {id:"capital-controls", term:"Capital controls", def:"Government limits on money flowing into or out of a country, such as taxes on short-term inflows or limits on taking money abroad.", codex:"international-monetary-system"},
   {id:"sudden-stop", term:"Sudden stop", def:"An abrupt halt or reversal in capital inflows to a country, which can force painful cuts in spending (Calvo, 1998).", codex:"financial-crises-ipe"},
   {id:"original-sin-debt", term:"Original sin (in finance)", def:"The inability of many countries to borrow abroad in their own currency, so that a fall in the currency increases the burden of their debt (Eichengreen and Hausmann, 1999).", codex:"financial-crises-ipe"},
   {id:"moral-hazard", term:"Moral hazard", def:"The risk that protection against losses, such as an expected rescue, encourages lenders or borrowers to take more risk.", codex:"financial-crises-ipe"},
   {id:"financial-contagion", term:"Financial contagion", def:"The spread of a financial crisis from one country or market to others, often through panic rather than shared weaknesses.", codex:"financial-crises-ipe"},
   {id:"global-value-chain", term:"Global value chain (GVC)", def:"The full range of activities, from design to sale, through which a product is made, split across firms and countries.", codex:"global-value-chains"},
   {id:"gvc-governance", term:"GVC governance", def:"How lead firms coordinate a value chain; Gereffi, Humphrey and Sturgeon (2005) distinguish market, modular, relational, captive and hierarchy types.", codex:"global-value-chains"},
   {id:"smile-curve", term:"Smile curve", def:"Stan Shih’s picture of a value chain in which design and parts at one end, and brands and services at the other, capture more value than assembly in the middle.", codex:"global-value-chains"},
   {id:"economic-upgrading", term:"Economic upgrading", def:"Moving to higher-value activities in a value chain, through better processes, better products, new functions such as design, or new chains.", codex:"global-value-chains"},
   {id:"offshoring", term:"Offshoring", def:"Moving a stage of production or a service to another country, either inside the same firm or to a foreign supplier.", codex:"global-value-chains"},
   {id:"reshoring", term:"Reshoring", def:"Bringing production back to the home country; “nearshoring” moves it to a nearby country instead.", codex:"geoeconomics"},
   {id:"friend-shoring", term:"Friend-shoring", def:"Moving supply chains to countries seen as trusted partners; a term used by US Treasury Secretary Janet Yellen in April 2022.", codex:"geoeconomics"},
   {id:"de-risking", term:"De-risking", def:"Reducing specific economic dependencies on a rival without cutting economic ties as a whole, as opposed to “decoupling”; adopted by the G7 in 2023.", codex:"geoeconomics"},
   {id:"economic-security", term:"Economic security", def:"Treating supply chains, technology, finance and critical inputs as matters of national security, protected by law and policy.", codex:"geoeconomics"},
   {id:"weaponised-interdependence", term:"Weaponized interdependence", def:"Farrell and Newman’s (2019) argument that states controlling hubs of global networks can monitor others (panopticon effect) and cut them off (chokepoint effect).", codex:"geoeconomics"},
   {id:"export-controls", term:"Export controls", def:"Government rules restricting the export of specific goods, technologies or materials, often for security reasons.", codex:"geoeconomics"},
   {id:"secondary-sanctions", term:"Secondary sanctions", def:"Penalties on third-country firms or banks that deal with a sanctioned target, extending sanctions beyond the sanctioning state’s own jurisdiction.", codex:"geoeconomics"},
   {id:"critical-minerals", term:"Critical minerals", def:"Minerals essential to key technologies, such as batteries and electronics, whose supply is at risk of disruption; for example lithium, cobalt, nickel, graphite and rare earths.", codex:"geoeconomics"},
   {id:"economic-coercion", term:"Economic coercion", def:"Using or threatening economic measures to pressure another government to change its policy; whether a given measure counts is often disputed.", codex:"geoeconomics"},
   {id:"anti-coercion-instrument", term:"Anti-Coercion Instrument", def:"The EU regulation, in force since December 2023, that lets the EU respond to economic coercion by third countries with counter-measures.", codex:"geoeconomics"},
   {id:"sovereign-debt", term:"Sovereign debt", def:"Debt owed by a national government, to other governments, multilateral lenders or private creditors.", codex:"sovereign-debt-restructuring"},
   {id:"hipc-initiative", term:"HIPC initiative", def:"The Heavily Indebted Poor Countries initiative of the IMF and World Bank (1996, enhanced 1999), which reduced the debts of the poorest countries that met policy conditions.", codex:"sovereign-debt-restructuring"},
   {id:"common-framework", term:"Common Framework", def:"The G20 framework of November 2020 for treating the debts of the poorer countries that were eligible for the DSSI, bringing Paris Club and other official creditors, including China, together.", codex:"sovereign-debt-restructuring"},
   {id:"paris-club", term:"Paris Club", def:"An informal group of mostly Western creditor governments, meeting since 1956, that coordinates the restructuring of debts owed to them.", codex:"sovereign-debt-restructuring"},
   {id:"dssi", term:"DSSI (Debt Service Suspension Initiative)", def:"The G20’s temporary suspension of official bilateral debt payments for eligible low-income countries during COVID-19, from May 2020 to December 2021.", codex:"sovereign-debt-restructuring"},
   {id:"collective-action-clause", term:"Collective action clause", def:"A bond clause that lets a qualified majority of bondholders agree a restructuring that binds all holders.", codex:"sovereign-debt-restructuring"},
   {id:"holdout-creditor", term:"Holdout creditor", def:"A creditor who refuses a restructuring agreed by others and seeks full payment, often through the courts.", codex:"sovereign-debt-restructuring"},
   {id:"global-sovereign-debt-roundtable", term:"Global Sovereign Debt Roundtable (GSDR)", def:"A forum set up in 2023 by the IMF, World Bank and G20 presidency bringing creditors and debtors together to speed up debt restructurings.", codex:"sovereign-debt-restructuring"},
   {id:"climate-resilient-debt-clause", term:"Climate-resilient debt clause", def:"A loan or bond clause that pauses debt payments for a period after a natural disaster or other severe shock.", codex:"sovereign-debt-restructuring"},
   {id:"debt-swap", term:"Debt swap (debt-for-nature, debt-for-development)", def:"A deal in which part of a country’s debt is canceled or refinanced more cheaply in exchange for spending on nature, climate, food or other development goals.", codex:"sovereign-debt-restructuring"},
   {id:"debt-trap-diplomacy", term:"Debt-trap diplomacy", def:"The contested claim, coined by Brahma Chellaney in 2017, that a lender (usually China) lends in order to gain strategic leverage or assets when borrowers cannot pay.", codex:"china-overseas-lending"},
   {id:"multilateral-development-bank", term:"Multilateral development bank (MDB)", def:"A bank owned by many governments that borrows on markets and lends or gives grants for development, such as the World Bank, the Asian Development Bank or the AIIB.", codex:"multilateral-development-banks"},
   {id:"capital-adequacy-framework", term:"Capital adequacy framework", def:"The rules a bank uses to decide how much it can lend relative to its capital; a G20 review in 2022 argued that MDBs’ frameworks were too cautious.", codex:"multilateral-development-banks"},
   {id:"financing-for-development", term:"Financing for Development (FfD)", def:"The UN process on mobilizing money for development (aid, tax, trade, debt, private finance and financial reform), with conferences in 2002, 2008, 2015 and 2025.", codex:"financing-for-development"},
   {id:"compromiso-de-sevilla", term:"Compromiso de Sevilla (Sevilla Commitment)", def:"The outcome document of the fourth Financing for Development conference, adopted by consensus in Seville on June 30, 2025.", codex:"financing-for-development"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"e4u15-q01", lesson:"e4u15-l1", level:1, q:"Which book defined structural power in four structures: security, production, finance and knowledge?", options:[
     {t:"Susan Strange, *States and Markets* (1988)", ok:true, why:"Right. Strange’s four structures are IPE’s best-known account of power."},
     {t:"Robert Gilpin, *The Political Economy of International Relations* (1987)", why:"Gilpin set out three ideologies of political economy, not the four structures."},
     {t:"Charles Kindleberger, *The World in Depression* (1973)", why:"Kindleberger argued that the world economy needs a stabilizer."},
     {t:"Robert Keohane, *After Hegemony* (1984)", why:"Keohane argued that institutions can sustain cooperation after hegemony."}]},
   {id:"e4u15-q02", lesson:"e4u15-l1", level:2, q:"A state controls the payments messaging network that most banks use. Without making any demand, its rules decide which foreign banks can take part in international finance. Which concept fits best?", options:[
     {t:"Structural power", ok:true, why:"Yes: structural power in the finance structure. It shapes the framework others must operate in, rather than bargaining over one decision."},
     {t:"Relational power", why:"Relational power is A getting B to do something specific; here no demand is made."},
     {t:"The double movement", why:"Polanyi’s concept concerns society’s reaction against market expansion."},
     {t:"Embedded liberalism", why:"That describes the postwar compromise between open trade and domestic welfare."}]},
   {id:"e4u15-q03", lesson:"e4u15-l1", level:1, q:"What did John Ruggie (1982) mean by “embedded liberalism”?", options:[
     {t:"Open trade abroad, with welfare and full employment at home", ok:true, why:"Right: open trade combined with welfare states, capital controls and full-employment policies at home. Liberalism was “embedded” in domestic social protection."},
     {t:"Full liberalization of trade and capital with no domestic intervention", why:"That is closer to what critics later called neoliberal globalization. It is the opposite of Ruggie’s compromise."},
     {t:"A world economy run by one hegemon", why:"That is hegemonic stability theory."},
     {t:"Free trade only within regional blocs", why:"Ruggie described the multilateral postwar order, not regional blocs."}]},
   {id:"e4u15-q04", lesson:"e4u15-l1", level:1, q:"In David Lake’s account of Open Economy Politics, what comes first in the analysis?", options:[
     {t:"Actors’ interests", ok:true, why:"Correct: interests derived from economic theory. OEP then turns to domestic institutions, and finally to international bargaining."},
     {t:"International bargaining between states", why:"That is the final step of the OEP chain."},
     {t:"The history of world capitalism", why:"That is closer to the British school’s historical approach."},
     {t:"Norms and identities", why:"OEP is rationalist; norms are a constructivist focus."}]},
   {id:"e4u15-q05", lesson:"e4u15-l1", level:3, q:"Tomás argues in a seminar: “US tariffs and sanctions since 2025 prove the hegemon has abandoned the system.” Which reply draws most directly on Duncan Snidal’s critique of hegemonic stability theory?", options:[
     {t:"A hegemon can be coercive, so the policies may show power used, not abandoned", ok:true, why:"Yes. Snidal distinguished benevolent from coercive hegemony: a coercive hegemon uses its power to make others pay, which allows a rival reading of the evidence."},
     {t:"Institutions always collapse when a hegemon declines, so the system is already over", why:"That is what hegemonic stability theory predicted; Snidal and Keohane questioned it."},
     {t:"The United States has never been a hegemon", why:"Snidal did not argue this."},
     {t:"Tariffs have no effect on the world economy", why:"That is an empirical claim unrelated to Snidal and not supported by evidence."}]},
   {id:"e4u15-q06", lesson:"e4u15-l1", level:2, q:"According to Kindleberger, which task belongs to a world economy’s stabilizer?", options:[
     {t:"Acting as lender of last resort in a financial panic", ok:true, why:"Right. With keeping markets open and lending counter-cyclically, this was a core stabilizer function."},
     {t:"Raising tariffs during a slump to protect its own industry", why:"That is the opposite: a stabilizer keeps its market open in bad times."},
     {t:"Cutting lending abroad when others do", why:"A stabilizer keeps lending when others stop."},
     {t:"Setting up a world government", why:"Kindleberger’s stabilizer is a leading state, not a world government."}]},
   {id:"e4u15-q07", lesson:"e4u15-l1", level:1, q:"Gilpin (1987) organized IPE around three ideologies. Which set is right?", options:[
     {t:"Liberalism, economic nationalism and Marxism", ok:true, why:"Correct: the standard three traditions."},
     {t:"Realism, constructivism and feminism", why:"These are IR theories, though they have IPE cousins."},
     {t:"Monetarism, Keynesianism and socialism", why:"These are schools of economics, not Gilpin’s three ideologies."},
     {t:"Open Economy Politics, the British school and Global IPE", why:"These are later styles of research, not Gilpin’s ideologies."}]},
   {id:"e4u15-q08", lesson:"e4u15-l1", level:3, q:"Mei is choosing a research question on the dollar’s role. Which question best fits the “British school”?", options:[
     {t:"How has the dollar’s central place in world finance shaped who holds power since the 1970s, and who benefits?", ok:true, why:"Yes: historical, structural and concerned with power and justice, in Strange’s style."},
     {t:"Do exporters in countries with proportional representation lobby more for a weak currency?", why:"A testable hypothesis about interests and institutions: Open Economy Politics."},
     {t:"What is the correlation between reserve shares and interest rates in 2010–2020?", why:"A statistical question typical of OEP or economics."},
     {t:"Which firms supported a currency peg, and why?", why:"Deriving preferences from interests: OEP step 1."}]},
   {id:"e4u15-q09", lesson:"e4u15-l1", level:2, q:"After a city privatizes its water supply and prices soar, residents organize to bring it back under public control. Which concept describes this best?", options:[
     {t:"Polanyi’s double movement", ok:true, why:"Right. Society pushes back to protect itself against the spread of the market."},
     {t:"Hegemonic stability", why:"That is about a dominant state stabilizing the world economy."},
     {t:"Comparative advantage", why:"That explains gains from specialization, not social protection."},
     {t:"Relational power", why:"The story is about a social counter-movement, not one actor making a specific demand of another."}]},
   /* ---- Lesson 2 ---- */
   {id:"e4u15-q10", lesson:"e4u15-l2", level:1, q:"Since when has the WTO Appellate Body been unable to hear appeals?", options:[
     {t:"December 2019", ok:true, why:"Correct. Blocked appointments left it without a quorum."},
     {t:"January 1995", why:"That is when the WTO, and its Appellate Body, began work."},
     {t:"November 2001", why:"That is when the Doha Round was launched."},
     {t:"March 2026", why:"That is when MC14 met in Yaoundé; the Body had been paralyzed for years by then."}]},
   {id:"e4u15-q11", lesson:"e4u15-l2", level:2, q:"Invented figures: one worker-day makes 8 baskets or 4 bicycles in Country X, and 2 baskets or 2 bicycles in Country Y. Who has the comparative advantage in bicycles?", options:[
     {t:"Country Y, because a bicycle costs it only 1 basket, against 2 baskets in X", ok:true, why:"Right. Comparative advantage depends on opportunity cost, not on who makes more."},
     {t:"Country X, because it makes more bicycles per day", why:"That is absolute advantage. X gives up 2 baskets per bicycle; Y gives up only 1."},
     {t:"Neither, because X is better at both goods", why:"Ricardo’s point is that trade can benefit both even when one country is better at everything."},
     {t:"Both equally", why:"Their opportunity costs differ (2 baskets versus 1), so one has the comparative advantage."}]},
   {id:"e4u15-q12", lesson:"e4u15-l2", level:3, q:"Research shows that a country gained overall from more trade with a large partner, while some manufacturing regions lost jobs for years. A minister says: “The national gain proves nobody lost.” What is the best reply?", options:[
     {t:"National gains can coexist with concentrated local losses", ok:true, why:"Yes, as the China shock research shows; whether winners compensate losers is a political choice. This is the Stolper–Samuelson logic and Autor, Dorn and Hanson’s evidence."},
     {t:"Trade never produces national gains", why:"Comparative advantage shows national gains are possible; the issue is distribution."},
     {t:"The job losses must have had nothing to do with trade at all", why:"Research linked them to import exposure; dismissing it is not evidence-based."},
     {t:"Only tariffs can ever help the losing regions", why:"Retraining, regional support and social insurance are among the options debated."}]},
   {id:"e4u15-q13", lesson:"e4u15-l2", level:1, q:"Which agreement was the first free trade agreement linking China, Japan and Korea?", options:[
     {t:"RCEP", ok:true, why:"Right. Signed in 2020 and in force from 2022, it brings ASEAN together with China, Japan, Korea, Australia and New Zealand."},
     {t:"CPTPP", why:"China and Korea are not CPTPP parties."},
     {t:"AfCFTA", why:"That is the African Continental Free Trade Area."},
     {t:"The EU single market", why:"It covers EU members only."}]},
   {id:"e4u15-q14", lesson:"e4u15-l2", level:2, q:"Which statement about the MPIA is accurate as of November 2026?", options:[
     {t:"It lets members that join hear appeals among themselves", ok:true, why:"Correct: participating WTO members hear appeals among themselves through arbitration. The United States is not part of it; it had grown to 61 members by MC14."},
     {t:"It replaced the WTO in 2020", why:"It is a stand-in arrangement within WTO rules, not a replacement for the organization."},
     {t:"It binds all WTO members", why:"Only participants are covered."},
     {t:"It restored the Appellate Body’s full set of seven members", why:"The Appellate Body remains without members."}]},
   {id:"e4u15-q15", lesson:"e4u15-l2", level:3, q:"A blog post from November 2026 says: “The Supreme Court allowed the emergency tariffs, so the April 2025 tariffs are still in force unchanged.” What is the most accurate correction?", options:[
     {t:"The Court ruled in 2026 that IEEPA does not authorize tariffs; other laws now carry many of them", ok:true, why:"Yes. The Court ruled 6–3 in February 2026; the administration then used Section 122 and, from July 2026, Section 301, while Section 232 tariffs remained. The legal basis and rates changed, though many tariffs continued under other laws."},
     {t:"The Court abolished all US tariffs in 2026, including those on steel and aluminum under Section 232", why:"Section 232 tariffs rest on another law and were not affected."},
     {t:"The Court has not yet ruled", why:"It ruled on February 20, 2026."},
     {t:"The WTO Appellate Body struck the tariffs down in 2026, so the United States removed them", why:"The Appellate Body cannot hear appeals, and the ruling came from the US Supreme Court."}]},
   {id:"e4u15-q16", lesson:"e4u15-l2", level:1, q:"Which country joined the CPTPP in December 2024, becoming its first new party?", options:[
     {t:"The United Kingdom", ok:true, why:"Right. Its accession entered into force on December 15, 2024."},
     {t:"China", why:"China applied in 2021 but is not a party."},
     {t:"Costa Rica", why:"Its accession talks were substantially concluded in May 2026; it was not yet a party."},
     {t:"The United States", why:"The US withdrew from the original TPP in 2017."}]},
   {id:"e4u15-q17", lesson:"e4u15-l2", level:2, q:"Bicycles assembled in Country A, a member of a free trade agreement, use frames and gears imported from outside the agreement. Whether they enter Country B tariff-free depends mainly on:", options:[
     {t:"The agreement’s rules of origin", ok:true, why:"Correct. They decide whether enough value or processing happened in A for the bicycles to count as A’s."},
     {t:"The most-favored-nation rule alone", why:"MFN sets the default tariff; the agreement’s preference depends on origin."},
     {t:"The impossible trinity", why:"That concerns exchange rates and monetary policy."},
     {t:"The MPIA", why:"The MPIA concerns appeals in WTO disputes."}]},
   {id:"e4u15-q18", lesson:"e4u15-l2", level:2, q:"Why did the Doha Round stall?", options:[
     {t:"Mainly over farming and emerging economies’ status", ok:true, why:"Right: over farm subsidies and market access, and over how much special treatment fast-growing emerging economies such as China and India should keep."},
     {t:"Because the WTO had no members from Asia", why:"China, India, Japan and many other Asian economies are members."},
     {t:"Because the Appellate Body ruled that the round was illegal", why:"The Appellate Body hears disputes, not negotiations."},
     {t:"Because it was completed in 2005", why:"It was never completed."}]},
   /* ---- Lesson 3 ---- */
   {id:"e4u15-q19", lesson:"e4u15-l3", level:3, q:"Country Q pegs its currency firmly to the dollar and lets capital move freely. A recession hits, and its government wants the central bank to cut interest rates well below US rates. What does the impossible trinity predict?", options:[
     {t:"It cannot do so for long, unless it drops the peg or controls capital", ok:true, why:"Yes. With a fixed rate and free capital, it has given up independent monetary policy."},
     {t:"It can cut rates as far as it likes, with no effect on the peg or capital", why:"Capital would flow out and pressure the peg."},
     {t:"Cutting rates will strengthen the peg", why:"Lower rates make the currency less attractive, adding pressure on it."},
     {t:"The IMF will set its interest rates", why:"The IMF does not set members’ interest rates."}]},
   {id:"e4u15-q20", lesson:"e4u15-l3", level:1, q:"What happened on August 15, 1971?", options:[
     {t:"The United States suspended the dollar’s convertibility into gold", ok:true, why:"Correct: the Nixon shock."},
     {t:"The Bretton Woods conference opened", why:"That was July 1944."},
     {t:"The euro was launched", why:"The euro was launched in 1999."},
     {t:"Thailand floated the baht", why:"That was July 2, 1997."}]},
   {id:"e4u15-q21", lesson:"e4u15-l3", level:1, q:"What is the Triffin dilemma?", options:[
     {t:"A reserve currency must be supplied through deficits that eventually undermine confidence in it", ok:true, why:"Right. Triffin (1960) saw this flaw in the dollar–gold system."},
     {t:"A country cannot have a fixed rate, free capital and its own monetary policy at once", why:"That is the impossible trinity."},
     {t:"Governments cannot borrow abroad in their own currency", why:"That is original sin."},
     {t:"Rescues encourage reckless lending", why:"That is moral hazard."}]},
   {id:"e4u15-q22", lesson:"e4u15-l3", level:2, q:"According to IMF COFER data, roughly what share of identified foreign-exchange reserves was held in US dollars in the second quarter of 2026?", options:[
     {t:"About 57%", ok:true, why:"Correct: 56.7%, down from about 71% in 1999."},
     {t:"About 89%", why:"That is the share of foreign-exchange trades with the dollar on one side (BIS, April 2025)."},
     {t:"About 21%", why:"That is close to the euro’s share."},
     {t:"About 2%", why:"That is close to the renminbi’s share."}]},
   {id:"e4u15-q23", lesson:"e4u15-l3", level:3, q:"An analyst writes: “The dollar’s reserve share fell from 71% to 57%, so the renminbi will replace the dollar soon.” What is the strongest evidence-based critique?", options:[
     {t:"Most of the shift went to smaller currencies; the renminbi has about 2%", ok:true, why:"Yes. Most of the shift went to a range of non-traditional currencies. The renminbi’s share is about 2%, and the dollar still dominates trading. This is gradual diversification, not replacement by one rival."},
     {t:"The dollar’s reserve share has not fallen at all", why:"It has fallen; the issue is how to interpret it."},
     {t:"Reserve shares never change", why:"They have changed over decades."},
     {t:"The renminbi already holds a larger share of world reserves than the dollar", why:"Its share was about 2.1% in 2026."}]},
   {id:"e4u15-q24", lesson:"e4u15-l3", level:2, q:"A government owes 5 billion dollars. Its currency falls from 10 to 20 per dollar. What happens to the debt measured in its own currency?", options:[
     {t:"It doubles, from 50 to 100 billion units", ok:true, why:"Right: 5 × 10 = 50 before and 5 × 20 = 100 after. This is the danger of original sin."},
     {t:"It halves", why:"A weaker currency makes foreign-currency debt more expensive, not less."},
     {t:"It stays the same because the dollar amount is unchanged", why:"The dollar amount is unchanged, but the government’s revenue is in its own currency."},
     {t:"It rises by 10 billion units", why:"The rise is 50 billion units (from 50 to 100)."}]},
   {id:"e4u15-q25", lesson:"e4u15-l3", level:1, q:"Which regional arrangement did East Asian governments build after the 1997–98 crisis?", options:[
     {t:"The Chiang Mai Initiative", ok:true, why:"Correct: a network of currency swaps, launched in 2000 and made multilateral in 2010."},
     {t:"The European Stability Mechanism", why:"That is the euro area’s crisis fund (2012)."},
     {t:"The Paris Club", why:"That is a group of creditor governments, founded in 1956."},
     {t:"The MPIA", why:"That concerns WTO appeals."}]},
   {id:"e4u15-q26", lesson:"e4u15-l3", level:2, q:"A critic says: “If lenders know the IMF will rescue a country, they will lend carelessly next time.” Which concept is this?", options:[
     {t:"Moral hazard", ok:true, why:"Right. Rescues may encourage risk-taking; defenders reply that letting panics run costs far more."},
     {t:"Contagion", why:"Contagion is the spread of a crisis between countries."},
     {t:"A sudden stop", why:"That is an abrupt halt in capital inflows."},
     {t:"The double movement", why:"That is Polanyi’s concept of society’s reaction against markets."}]},
   {id:"e4u15-q27", lesson:"e4u15-l3", level:3, q:"In a debate on IMF conditionality, which argument would the IMF itself most likely make?", options:[
     {t:"Countries arrive in crisis, and Fund loans make adjustment gentler", ok:true, why:"Yes. Fund loans make adjustment gentler than it would otherwise be, and programs now include social spending floors. This is the Fund’s standard defense."},
     {t:"Structural conditions returned after 2008 despite promises of restraint", why:"That is Kentikelenis, Stubbs and King’s critique."},
     {t:"Conditions impose austerity that deepens downturns", why:"That is the critics’ case, associated with Stiglitz and others."},
     {t:"Countries should never borrow from the IMF", why:"Neither side argues this as a general rule."}]},
   /* ---- Lesson 4 ---- */
   {id:"e4u15-q28", lesson:"e4u15-l4", level:1, q:"In Gereffi’s 1994 distinction, which is a buyer-driven chain?", options:[
     {t:"A clothing brand that owns no factories and sources from many suppliers", ok:true, why:"Right. Retailers and brands drive these chains through their buying power."},
     {t:"A carmaker that designs and coordinates production of its own vehicles", why:"That is a producer-driven chain."},
     {t:"A government-owned oil company", why:"That is not Gereffi’s category of buyer-driven chains."},
     {t:"A central bank swap line", why:"That is a financial arrangement, not a value chain."}]},
   {id:"e4u15-q29", lesson:"e4u15-l4", level:2, q:"Amara’s small workshop sews shirts only for one global brand, which sets the designs, prices and deadlines. Which GVC governance type is this?", options:[
     {t:"Captive", ok:true, why:"Yes. A small supplier dependent on a powerful buyer."},
     {t:"Market", why:"Market governance involves simple goods bought on price from many sellers."},
     {t:"Relational", why:"Relational chains rest on mutual dependence and complex know-how."},
     {t:"Hierarchy", why:"Hierarchy means one firm owns the stages."}]},
   {id:"e4u15-q30", lesson:"e4u15-l4", level:1, q:"On the smile curve, which stage usually captures the least value?", options:[
     {t:"Assembly", ok:true, why:"Correct. The bottom of the “smile”."},
     {t:"Research and design", why:"Design is high on the left of the curve."},
     {t:"Branding and marketing", why:"Brands are high on the right of the curve."},
     {t:"After-sales services", why:"Services are on the right, higher-value side."}]},
   {id:"e4u15-q31", lesson:"e4u15-l4", level:3, q:"Gross trade statistics recorded each iPhone 3G’s full production cost of about 179 dollars as a Chinese export to the United States in 2009. What does value-added accounting show?", options:[
     {t:"Only about 6.50 dollars was added by assembly in China", ok:true, why:"Yes. Most of the value came from parts made elsewhere and from US design. Bilateral balances in gross terms can mislead about who earns what."},
     {t:"China added almost all of the value", why:"Xing and Detert found assembly in China added under 4%."},
     {t:"The United States added nothing", why:"US firms supplied design, brand and some parts."},
     {t:"Value-added data and gross data always give the same balance", why:"The example shows they can differ greatly."}]},
   {id:"e4u15-q32", lesson:"e4u15-l4", level:1, q:"Who popularized the term “friend-shoring” in April 2022?", options:[
     {t:"US Treasury Secretary Janet Yellen", ok:true, why:"Right. She used it for moving supply chains to trusted partners."},
     {t:"European Commission President Ursula von der Leyen", why:"She popularized “de-risking” in March 2023."},
     {t:"Albert Hirschman", why:"Hirschman wrote about trade dependence in 1945."},
     {t:"Stan Shih", why:"He drew the smile curve."}]},
   {id:"e4u15-q33", lesson:"e4u15-l4", level:2, q:"A state controls software that nearly all advanced chip designers need, and bars a rival’s firms from using it. In Farrell and Newman’s terms, this is:", options:[
     {t:"A chokepoint effect", ok:true, why:"Correct. Control of a hub is used to cut others off."},
     {t:"A panopticon effect", why:"That is using a hub to monitor others."},
     {t:"Original sin", why:"That concerns borrowing in foreign currency."},
     {t:"Embedded liberalism", why:"That describes the postwar economic compromise."}]},
   {id:"e4u15-q34", lesson:"e4u15-l4", level:1, q:"What did Albert Hirschman argue in *National Power and the Structure of Foreign Trade* (1945)?", options:[
     {t:"A large state can gain power over small partners that depend on it far more than it depends on them", ok:true, why:"Right. Asymmetric dependence is power, as in 1930s Germany’s trade with Southeast Europe."},
     {t:"Trade always makes war impossible", why:"Hirschman showed how trade could be used for power, not that it ends war."},
     {t:"The world economy needs one stabilizer", why:"That is Kindleberger’s argument."},
     {t:"Value chains have five governance types", why:"That is Gereffi, Humphrey and Sturgeon (2005)."}]},
   {id:"e4u15-q35", lesson:"e4u15-l4", level:3, q:"Hana is writing about Japan’s 2019 export controls on chemicals to Korea. Which sentence meets the standard of neutral analysis?", options:[
     {t:"Japan’s government cited export-control management; Korea’s government called the measures retaliation", ok:true, why:"Yes. Korea’s government called the measures retaliation for court rulings on wartime labor. The sentence attributes each position and states no motive as fact."},
     {t:"Japan obviously punished Korea for the court rulings on wartime labor and lied about its reasons", why:"This states a motive as fact and is not neutral."},
     {t:"Korea’s complaints were obviously exaggerated", why:"This takes a side without evidence."},
     {t:"Nothing important happened between the two countries in 2019", why:"Inaccurate: the measures were significant and widely debated."}]},
   {id:"e4u15-q36", lesson:"e4u15-l4", level:2, q:"What did the IEA’s *Global Critical Minerals Outlook 2025* find about refining?", options:[
     {t:"China led refining of 19 of 20 key energy minerals", ok:true, why:"Correct, with an average share of about 70%. The top three refiners held 86% of supply on average in 2024."},
     {t:"Refining is evenly spread across dozens of countries", why:"The report found high and rising concentration."},
     {t:"The United States refines most rare earths", why:"The report identifies China as the dominant refiner."},
     {t:"Export controls on minerals have disappeared", why:"The report notes that more than half of a broader group of energy-related minerals face some form of export control."}]},
   /* ---- Lesson 5 ---- */
   {id:"e4u15-q37", lesson:"e4u15-l5", level:1, q:"When and by whom was the Common Framework for debt treatments created?", options:[
     {t:"By the G20, in November 2020", ok:true, why:"Right. It brought Paris Club and other official creditors, including China, together."},
     {t:"By the UN General Assembly, in 2015", why:"2015 saw the Addis Ababa Action Agenda and the SDGs, not the Common Framework."},
     {t:"By the Paris Club alone, in 1956", why:"The Paris Club dates from 1956; the Common Framework is a G20 initiative."},
     {t:"By the IMF and World Bank, in 1996", why:"That was the HIPC initiative."}]},
   {id:"e4u15-q38", lesson:"e4u15-l5", level:2, q:"In a bond restructuring, 85% of bondholders accept new terms, but one fund refuses and sues for full payment. Which contract tool is designed to deal with this?", options:[
     {t:"A collective action clause", ok:true, why:"Correct. It lets a qualified majority bind all holders, which limits holdout creditors."},
     {t:"A central bank swap line", why:"Swap lines are central-bank currency arrangements."},
     {t:"A rules-of-origin clause", why:"That concerns trade agreements."},
     {t:"A national security exception", why:"That is GATT Article XXI."}]},
   {id:"e4u15-q39", lesson:"e4u15-l5", level:3, q:"A student writes: “Hambantota proves that China designs loans to seize ports.” Which evidence would a critic of the debt-trap argument cite?", options:[
     {t:"Sri Lanka’s government proposed the port, and the lease raised needed money", ok:true, why:"Yes. The port was Sri Lanka’s proposal, and the 2017 lease raised money that helped it pay other debts. This is Brautigam and Rithmire’s (2021) account; it challenges the claim of design."},
     {t:"Sri Lanka defaulted in 2022, so China took the port then", why:"The lease came in 2017, before the default, and was a lease, not a seizure."},
     {t:"China has never lent to Sri Lanka", why:"China lent heavily to Sri Lanka."},
     {t:"AidData found that China lends nothing to high-income countries, only to poor ones", why:"AidData found the opposite: most current lending goes to upper-middle- and high-income countries."}]},
   {id:"e4u15-q40", lesson:"e4u15-l5", level:1, q:"What is the outcome document of the fourth Financing for Development conference (Seville, 2025) called?", options:[
     {t:"The Compromiso de Sevilla (Sevilla Commitment)", ok:true, why:"Correct. It was adopted by consensus on June 30, 2025."},
     {t:"The Addis Ababa Action Agenda", why:"That came from the third conference, in 2015."},
     {t:"The Monterrey Consensus", why:"That came from the first conference, in 2002."},
     {t:"The Pact for the Future", why:"That was adopted at the UN Summit of the Future in 2024."}]},
   {id:"e4u15-q41", lesson:"e4u15-l5", level:2, q:"What did AidData’s *Chasing China* (2025) find about where China’s current overseas lending goes?", options:[
     {t:"More than three-quarters supports upper-middle- and high-income countries", ok:true, why:"Right. Over 2000–2023 the United States accepted more official-sector credit from China than any other country, much of it lending to US companies and projects."},
     {t:"Almost all goes to low-income African countries", why:"The report found a shift toward richer countries."},
     {t:"China stopped lending abroad in 2013", why:"It lent about 140 billion dollars in 2023 alone."},
     {t:"All Chinese lending is in the form of grants", why:"Most is lending, not grants; ODA commitments fell in 2023."}]},
   {id:"e4u15-q42", lesson:"e4u15-l5", level:2, q:"What did the G20’s 2022 review of MDB capital adequacy frameworks argue?", options:[
     {t:"The banks could lend more from their existing capital", ok:true, why:"Correct, without endangering their financial strength. It recommended changes such as giving more weight to callable capital."},
     {t:"The banks should stop lending to middle-income countries", why:"That was not its recommendation."},
     {t:"The banks should be merged into the IMF", why:"No such proposal was made."},
     {t:"Capital rules should be tightened to lend less", why:"The review argued the opposite: rules were too cautious."}]},
   {id:"e4u15-q43", lesson:"e4u15-l5", level:3, q:"In a seminar, Kenji says: “The Common Framework has completely failed.” Which response is best grounded in the evidence of the lesson?", options:[
     {t:"Slow, but Zambia and Ghana reached deals, so “learning but slow” fits better", ok:true, why:"Yes. It has been slow and limited to the poorer countries, but Zambia and Ghana reached agreements and later cases moved faster. The answer weighs criticisms against outcomes with dated evidence."},
     {t:"It has solved the debt problem completely, since all of its cases closed in 2021", why:"Cases were still under way in 2026."},
     {t:"It never had any cases", why:"Chad, Zambia, Ghana and Ethiopia applied."},
     {t:"Only the IMF can judge whether it works, so seminars should not discuss it at all", why:"Scholars, debtors and creditors all assess it."}]},
   {id:"e4u15-q44", lesson:"e4u15-l5", level:1, q:"When was the Heavily Indebted Poor Countries (HIPC) initiative launched?", options:[
     {t:"1996", ok:true, why:"Correct. It was enhanced in 1999 and followed by the MDRI in 2005."},
     {t:"1971", why:"That was the year of the Nixon shock."},
     {t:"2005", why:"That was the Multilateral Debt Relief Initiative."},
     {t:"2020", why:"That was the Common Framework."}]},
   {id:"e4u15-q45", lesson:"e4u15-l5", level:2, q:"Why are the IMF and World Bank usually not asked to cut their claims in a sovereign debt restructuring?", options:[
     {t:"By convention they have preferred creditor status", ok:true, why:"Right, and they keep lending to the country during and after the crisis. Their preferred status is a long-standing convention, though some borrowers and campaigners question it."},
     {t:"They never lend to governments", why:"Lending to governments is their core business."},
     {t:"International law forbids any restructuring of debts owed to them", why:"It rests mainly on convention and practice, not an explicit treaty ban."},
     {t:"They are private bondholders", why:"They are multilateral institutions owned by governments."}]}
  ]
});

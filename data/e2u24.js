/* Social Science Primers · International Relations Unit 4 (Unit 24) · War, peace and global challenges (redone Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u24", track:"e2", n:24, title:"War, peace and global challenges", icon:"🕊️",
  blurb:"How researchers define and count wars, and the rules that limit them. Why wars start, and why a costly fight isn’t avoided by a deal. How states and people try to stay secure, from nuclear deterrence to human security. How peace is made, kept and built. Why shared problems such as climate change and pandemics are hard to solve together. The unit ends with a toolkit for reading world news and a bridge to Migration Studies (International Studies, Units 19–22). Practice calculations use the Formula Lab practice sheet. This unit builds on Units 21–23 (the levels of analysis, the four IR lenses, the UN and international law), so do those first if you can.",
  goals:[
    "Classify armed conflicts with UCDP’s definitions, and read conflict figures with their source, year and base",
    "Tell the rules for starting a war from the rules for fighting one, and apply them to a case",
    "Explain why wars start at three levels of analysis, and why talks fail, using the bargaining model",
    "Explain deterrence and the NPT, and use human security and securitization to analyze a case",
    "Tell peacemaking, peacekeeping and peacebuilding apart, and weigh peace against justice",
    "Explain collective action problems, use them on climate and health, and read world news like an IR student"
  ],
  read:[
    {book:"eir", where:"Chapter 11 “Protecting People”, Chapter 14 “Transnational Terrorism”, Chapter 15 “The Environment”, Chapter 17 “Managing Global Security Beyond ‘Pax Americana’” and Chapter 18 “Crossings and Candles”", note:"Chapter numbers follow the E-IR edition (and its LibreTexts copy). Read each one after the matching lesson: the lessons build the background these short chapters assume."},
    {book:"eirt", where:"Chapter 14 “Securitisation Theory” (Clara Eroukhmanoff) and Chapter 11 “Green Theory” (Hugh C. Dyer)"},
    {book:"ospol", where:"Chapter 14 “International Relations”, sections 14.1 “What Is Power, and How Do We Measure It?” and 14.4 “Using Levels of Analysis to Understand Conflict”; Chapter 15, section 15.1 “The Problem of Global Governance”; Chapter 16, section 16.6 “Considering Poverty, Inequality, and the Environmental Crisis”", note:"The gentlest of the three books. Its examples are mostly from the United States."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What counts as armed conflict ===================== */
  {id:"e2u24-l1", title:"What counts as armed conflict", minutes:80,
   hook:{q:"The Uppsala Conflict Data Program (UCDP) keeps one of the most widely used conflict datasets. Since 1946, which kind of armed conflict has been the most common in its records?", options:["Wars between two or more states","Fighting between a government and armed groups inside its own country","Colonial wars between empires and independence movements","Wars between alliances of great powers"], answer:1, reveal:"**Fighting inside countries**, between a government and one or more armed groups. Wars between states fill history books. But most armed conflicts since 1946 have been fought within a country’s borders, often with outside help. This lesson shows the rules researchers use to decide what counts as an armed conflict, and how they sort conflicts into kinds."},
   goals:[
     "Say what makes violence a war: it is organized, political and sustained",
     "Apply UCDP’s thresholds of 25 and 1,000 battle-related deaths to a case",
     "Sort conflicts into UCDP’s kinds: interstate, intrastate, internationalized and extrasystemic",
     "Tell state-based conflict apart from non-state conflict and one-sided violence"
   ],
   learn:[
    {h:"When does violence become a “war”?", body:[
      {lead:"A fight outside a bar, a feud between two families, a riot, a war: all involve violence, but they are not the same thing."},
      "Imagine trying to compare soccer across a hundred countries when every referee uses different rules. You would need one shared rulebook first. Researchers who study war have the same problem. To compare Colombia with Cambodia, or the 1960s with today, they need clear rules for what counts.",
      "In International Relations, [[war]] means **organized**, **political** and **sustained** armed violence. Organized means armies or armed groups with some command structure, not individuals acting alone. Political means the fighting is about who governs a country or who controls a territory. Sustained means it goes beyond a single clash.",
      "Two research projects supply most of the numbers you will meet. The **Uppsala Conflict Data Program** (UCDP) is based at Uppsala University in Sweden. It records armed conflicts that involve a state from 1946 onwards, and other kinds of organized violence from 1989. The **Correlates of War** project, started in 1963 by J. David Singer, uses its own, slightly different rules. Numbers built this way are called [[conflict-data|conflict data]].",
      "UCDP’s rulebook has two key thresholds:",
      {list:[
        "A **state-based armed conflict** is a dispute over government or territory between two armed sides. At least one side is a state’s government. The fighting must cause **at least 25 battle-related deaths in one calendar year**.",
        "A **war** is a state-based conflict that reaches **at least 1,000 battle-related deaths in one calendar year**."
      ]},
      "“Battle-related deaths” include soldiers, fighters and civilians killed in the fighting itself. One example is people caught in crossfire.",
      {ex:"Three disputes, one year each:\nA border clash kills 12 soldiers. Below 25: not recorded as an armed conflict that year.\nA government fights a rebel group; 600 people die in battles. An armed conflict, but not a war.\nThe same fight grows the next year to 1,400 battle deaths. Now it counts as a war for that year.", label:"Example"},
      {key:"In UCDP’s terms every war is an armed conflict, but most armed conflicts never reach the 1,000-death level of a war."},
      {h:"Your turn 1"},
      "In your notes, decide how UCDP would record each invented case for this year: **not recorded**, **armed conflict** or **war**. Write one reason for each. The answers are at the start of the next part.",
      {ol:[
        "A government’s army fights a separatist group over a region. 40 people die in battles this year.",
        "Two days of street riots, with no organized armed group behind them, leave 30 people dead.",
        "A government fights a rebel army. Last year 300 people died in battles; this year 1,250 did."
      ]}
    ]},
    {h:"Who is fighting whom?", body:[
      "**Answer to Your turn 1.** (1) **Armed conflict.** A government is one side, the dispute is over territory, and 40 deaths is above 25 but below 1,000. (2) **Not recorded** as an armed conflict. The violence is serious, but it is not fighting between a government and an organized armed group. Other datasets do record riots. (3) **War** this year, because 1,250 is above 1,000. Last year the same fight was an armed conflict but not a war.",
      "The thresholds tell you **how much** violence there is. The next question is **who** is fighting. UCDP sorts state-based conflicts into four kinds. It records two other kinds of organized violence separately. Since 1946, the most common kind by far has been **intrastate** conflict: fighting inside one country. Wars between states have become rare.",
      {table:[
        ["Kind","Who fights","Historical example"],
        ["Interstate","Two or more governments","Iran–Iraq War, 1980–1988"],
        ["Intrastate","A government against armed groups in its own country","Sri Lanka: government against the Tamil Tigers (LTTE), ended 2009"],
        ["Internationalized intrastate","As above, but other states send troops to help a side","Angola: Cuban troops fought beside the government from 1975"],
        ["Extrasystemic","A state against a group outside its own territory, mostly colonial wars","France in Algeria, 1954–1962"]
      ]},
      "UCDP records two other kinds separately, because neither is a fight between a government and another armed side:",
      {table:[
        ["Kind","Who fights","Historical example"],
        ["Non-state conflict","Two organized armed groups, neither of them a government","Fighting between rival drug cartels"],
        ["One-sided violence","A government or armed group deliberately killing unarmed civilians","The genocide against the Tutsi in Rwanda, 1994"]
      ]},
      {fig:'<svg viewBox="0 0 340 452"><text x="170" y="18" text-anchor="middle">Organized armed violence (UCDP)</text><rect class="d-panel" x="8" y="28" width="324" height="232" rx="10" stroke-width="2"/><text x="170" y="50" text-anchor="middle">State-based armed conflict</text><text class="s" x="170" y="67" text-anchor="middle">a government fights; 25+ battle deaths a year</text><rect class="d-lup" x="18" y="78" width="138" height="38" rx="6" stroke-width="1.5"/><text x="87" y="102" text-anchor="middle">Interstate</text><text x="244" y="102" text-anchor="middle">Gov A ⟷ Gov B</text><rect class="d-lup" x="18" y="122" width="138" height="38" rx="6" stroke-width="1.5"/><text x="87" y="146" text-anchor="middle">Intrastate</text><text x="244" y="139" text-anchor="middle">Gov ⟷ armed group</text><text class="s" x="244" y="154" text-anchor="middle">inside the country</text><rect class="d-lup" x="18" y="166" width="138" height="38" rx="6" stroke-width="1.5"/><text x="87" y="182" text-anchor="middle">Internationalized</text><text class="s" x="87" y="197" text-anchor="middle">intrastate</text><text x="244" y="183" text-anchor="middle">as above, plus</text><text class="s" x="244" y="198" text-anchor="middle">foreign troops on a side</text><rect class="d-lup" x="18" y="210" width="138" height="38" rx="6" stroke-width="1.5"/><text x="87" y="234" text-anchor="middle">Extrasystemic</text><text x="244" y="227" text-anchor="middle">Gov ⟷ group abroad</text><text class="s" x="244" y="242" text-anchor="middle">mostly colonial wars</text><rect class="d-gold" x="8" y="272" width="324" height="68" rx="10" stroke-width="2"/><text x="170" y="298" text-anchor="middle">Non-state conflict</text><text class="s" x="170" y="320" text-anchor="middle">armed group ⟷ armed group, no government</text><rect class="d-rose" x="8" y="352" width="324" height="68" rx="10" stroke-width="2"/><text x="170" y="378" text-anchor="middle">One-sided violence</text><text class="s" x="170" y="400" text-anchor="middle">government or group → unarmed civilians</text><text class="s" x="170" y="442" text-anchor="middle">A war means 1,000+ battle deaths in one calendar year</text></svg>', alt:"Diagram of UCDP’s categories. A large panel shows state-based armed conflict. A government fights, and at least 25 people die in battle in a year. It has four kinds: interstate, intrastate, internationalized intrastate and extrasystemic. Two separate panels show non-state conflict and one-sided violence. A note says a war means 1,000 or more battle deaths in one calendar year.", cap:"UCDP records three families of organized violence. Only the first, where a government is one side, is called “armed conflict” in its strict sense."}
    ]},
    {h:"When outside states join in", body:[
      "People usually call intrastate conflicts [[civil-war|civil wars]], and an [[interstate-war|interstate war]] is the classic war between countries. When outside states send troops, the conflict becomes an [[internationalized-conflict|internationalized intrastate conflict]]. Under UCDP’s rules, sending weapons or money alone doesn’t change the category. Sending troops who take part in the fighting does.",
      {ex:"An invented government fights rebels in its east.\n2019: only the two sides fight. Intrastate.\n2021: a neighbor sends 2,000 soldiers who fight beside the government. Internationalized intrastate.\n2023: the soldiers go home, but the neighbor keeps sending weapons and money. Intrastate again.", label:"Example: one conflict, three years"},
      {h:"Your turn 2"},
      "In your notes, write the UCDP kind for each invented case. Assume each one causes at least 25 deaths in a year. The answers are at the start of the next part.",
      {ol:[
        "The navies of two countries clash over fishing waters.",
        "In the 1950s, a European state fights an independence movement in one of its colonies overseas.",
        "Government soldiers kill 80 unarmed villagers whom they accuse of helping rebels.",
        "A government fights an armed group. Another state sends weapons and advisers, but no combat troops."
      ]}
    ]},
    {h:"Why shared definitions matter", body:[
      "**Answer to Your turn 2.** (1) **Interstate**: two governments fight each other. (2) **Extrasystemic**: a state fights a group outside its own territory, in a colony. (3) **One-sided violence**: armed people deliberately kill unarmed civilians. (4) **Intrastate**: weapons and advisers don’t make it internationalized. Only foreign troops who take part in the fighting do.",
      "Clear categories let researchers compare like with like. They also let each kind of violence answer its own question. Interstate conflicts tell you about rivalry between states. Non-state conflicts show fighting where governments are weak or absent. One-sided violence shows when armed people turn against civilians.",
      "Datasets don’t all draw the lines in the same place. Correlates of War also calls a conflict a war at 1,000 battle deaths, but it counts in a different way and has its own categories. So two respected datasets can give different counts for the same year. Neither is “wrong”: they answer slightly different questions.",
      "News reports add a second problem. Journalists use words such as *war*, *civil war*, *insurgency* (an armed rebellion), *clashes* and *unrest* freely. Governments often choose words for political reasons. One may call a war a “special operation”. Another may call every armed opponent a “terrorist”.",
      {ex:"One invented event, three headlines:\n“Army crushes terrorists in the north” (the government’s words)\n“Rebels fight on as civil war enters third year” (a foreign newspaper)\n“Clashes kill dozens in northern province” (a news agency)\nIn UCDP’s terms, all three could describe the same intrastate armed conflict.", label:"Example: words in the news"},
      {h:"Your turn 3"},
      "Read this invented news paragraph. In your notes, answer the three questions under it. The answers are at the start of the next part.",
      {ex:"Clashes in the north. The army says it killed 35 “insurgents” this year. A monitoring group puts the total at 60, including 15 civilians caught in crossfire. A neighboring country denies sending troops to help the rebels.", label:"Your turn 3: the news paragraph"},
      {ol:[
        "Would UCDP record an armed conflict this year? Why?",
        "Which kind of conflict is it, and what new fact would change the kind?",
        "Which words does the paragraph use for the fighting and the fighters, and whose words are they?"
      ]}
    ]},
    {h:"Common mistakes", body:[
      "**Answer to Your turn 3.** (1) **Yes.** Both figures are above 25, and civilians caught in crossfire count as battle-related deaths. (2) **Intrastate.** If the neighbor’s troops were shown to be fighting for the rebels, it would become internationalized. (3) “Clashes” is the reporter’s word. “Insurgents” is the army’s word, which is why it is in quotation marks. A careful writer always shows whose label is used.",
      {list:[
        "**“Any deadly violence is a war.”** Researchers need organized sides and a political dispute. A riot or a crime wave is serious, but it isn’t an armed conflict in UCDP’s sense.",
        "**“A conflict needs 1,000 deaths to be counted.”** The threshold for an armed conflict is 25 battle-related deaths in a year. The 1,000 threshold is for a war.",
        "**“Sending weapons makes a conflict international.”** Only troops who take part in the fighting make an intrastate conflict internationalized.",
        "**“Killing by a government isn’t counted.”** It is. When a government deliberately kills unarmed civilians, UCDP records it as one-sided violence."
      ]},
      {key:"Before you use a number about wars, ask: which dataset, which definition, and which year?"},
      {tip:"The next lesson uses these definitions to read the newest conflict figures, and to check headlines about them."}
    ]}
   ],
   try:[
    {id:"e2u24-l1-x1", after:0, type:"mcq", q:"In one calendar year, fighting between the government of a country and a rebel group causes about 400 battle-related deaths. Using UCDP’s definitions, how is it recorded for that year?", options:[
      {t:"As a state-based armed conflict, but not a war", ok:true, why:"Right. It passes the 25-death threshold for an armed conflict, with a government on one side, but stays below the 1,000 deaths needed for a war."},
      {t:"As a war, because a government is fighting", why:"A government being involved makes it state-based. But a war needs at least 1,000 battle-related deaths in one calendar year. 400 is below that."},
      {t:"Not at all, because only wars between countries are counted", why:"UCDP counts fighting inside countries too. In fact, most conflicts in its data are intrastate."},
      {t:"As a non-state conflict, because rebels are not a state", why:"Non-state conflict means neither side is a government. Here the government is one side, so it is state-based."}
    ]},
    {id:"e2u24-l1-x9", after:0, type:"number", q:"An invented conflict between a government and a rebel group caused 18 battle-related deaths in its first year, 640 in its second year and 1,150 in its third. In how many of the three years does UCDP count it as a **war**?", answer:1, tol:0, unit:"years", why:"Only the third year reaches 1,000 battle-related deaths. Year 2 (640) is an armed conflict but not a war. Year 1 (18) is below 25, so it isn’t recorded as an armed conflict at all.", wrongs:[
      {v:2, why:"You probably counted year 2. 640 deaths make it an armed conflict, but a war needs at least 1,000 in one calendar year."},
      {v:3, why:"UCDP looks at each calendar year on its own. Only one of the three years reaches 1,000."},
      {v:0, why:"Year 3 had 1,150 battle-related deaths. That is over the 1,000 threshold, so that year counts as a war."}
    ], hint2:"Check each year against 1,000 on its own."},
    {id:"e2u24-l1-x2", after:2, type:"sort", q:"Sort these invented cases into UCDP’s categories. Assume each one causes at least 25 deaths in a year.", buckets:["Interstate","Intrastate","Internationalized intrastate","Non-state conflict"], items:[
      {t:"The armies of two neighboring countries fight over a border valley.", b:0, why:"Two governments fighting each other is an interstate conflict."},
      {t:"A government’s army fights separatists in the north; no other country takes part.", b:1, why:"A government against an armed group inside its own country, with no foreign troops, is intrastate."},
      {t:"A government fights rebels, and a neighbor’s troops fight on the government’s side.", b:2, why:"Foreign troops actively taking part make an intrastate conflict internationalized."},
      {t:"Two militias fight over a gold-mining area; the army stays out.", b:3, why:"Neither side is a government, so it is a non-state conflict."},
      {t:"Rebels fight the government, and foreign troops fight alongside the rebels.", b:2, why:"It doesn’t matter which side the foreign troops support. Their active part in the fighting makes the conflict internationalized."},
      {t:"Two rival armed gangs fight over smuggling routes in a border region.", b:3, why:"Two organized armed groups, neither a government, fighting each other is non-state conflict."}
    ]},
    {id:"e2u24-l1-x8", after:2, type:"mcq", q:"A government fights an armed group at home. A neighboring state sends weapons, money and military advisers, but none of its soldiers take part in the fighting. How does UCDP record the conflict?", options:[
      {t:"Intrastate", ok:true, why:"Right. Help with weapons, money or advice doesn’t change the category. Only foreign troops who take part in the fighting make it internationalized."},
      {t:"Internationalized intrastate", why:"That needs another state’s troops to take an active part in the fighting. Weapons and advisers alone are not enough."},
      {t:"Interstate", why:"Interstate means two governments fight each other. Here the neighbor helps from outside and doesn’t fight."},
      {t:"Non-state conflict", why:"Non-state conflict has no government on either side. Here a government is one of the two sides."}
    ]},
    {id:"e2u24-l1-x10", after:3, type:"sort", q:"How does UCDP record each invented event? Each one happens within one calendar year.", buckets:["State-based armed conflict","Non-state conflict","One-sided violence","Not recorded"], items:[
      {t:"A government’s army fights a rebel group; 300 people die in battles.", b:0, why:"A government is one side, and 300 battle deaths is over 25. It is a state-based armed conflict (but not a war)."},
      {t:"Two armed groups fight over a smuggling route; 90 fighters die; the army stays out.", b:1, why:"Two organized armed groups fight, and neither is a government: non-state conflict."},
      {t:"An armed group attacks unarmed villagers it accuses of supporting the government, killing 60.", b:2, why:"Deliberately killing unarmed civilians is one-sided violence, whoever does it."},
      {t:"A border clash between two armies kills 12 soldiers, and then both sides stop.", b:3, why:"Two governments fought, but 12 deaths is below the 25-death threshold, so no armed conflict is recorded that year."},
      {t:"A government’s army fights the army of a neighboring state; 2,000 die in battles.", b:0, why:"Two governments fight, with more than 1,000 battle deaths: a state-based conflict, and a war."},
      {t:"Fights between rival soccer fans after a match leave 3 people dead.", b:3, why:"This is tragic, but the fans are not organized armed groups fighting over government or territory."}
    ]}
   ],
   apply:{intro:"Look at conflict data and conflict reporting for yourself. Everything here is free and needs no account. Some of this material is upsetting; take breaks, and skip any task you would rather not do.", tasks:[
     {t:"Look up one conflict in the UCDP Conflict Encyclopedia", how:["Open ucdp.uu.se in any browser.","Search for a country you are curious about, ideally one whose conflict ended years ago. Examples: Sri Lanka, Mozambique or Guatemala.","Note the kind of conflict UCDP records, the sides and the years.","Check whether any year reached the 1,000-death level of a war."], write:"Country… Kind of conflict… Sides… Years… War years, if any…"},
     {t:"Check the words in one news story about a conflict", how:["Find one recent news article about any armed conflict.","Note the words it uses for the fighting: war, conflict, civil war, insurgency, clashes, operation.","Note the words for the fighters, and whose words they are (the reporter’s, a government’s, an armed group’s).","Decide which UCDP kind the conflict probably is, and what you would need to know to be sure."], write:"Article… Words for the fighting… Words for the fighters, and whose… UCDP kind… What I would need to check…"}
   ], proof:"Notes on one conflict from the UCDP encyclopedia, with its kind and any war years. A check of the words in one news story and whose labels they are."},
   read:[
     {book:"eir", where:"Chapter 11 “Protecting People”", note:"Read it after this lesson: it explains why protecting people inside states became a central concern; the chapter notes that in the twentieth century even more people were killed by their own governments than in wars between states."}
   ]
  },
  /* ===================== LESSON 2 · Reading conflict numbers ===================== */
  {id:"e2u24-l6", title:"Reading conflict numbers", minutes:85,
   hook:{q:"UCDP counted 65 state-based armed conflicts in 2025, the most since its records began in 1946. Was 2025 also the deadliest year in its records?", options:["Yes: more conflicts always means more deaths","No: UCDP called it the second-deadliest year since 1994","Nobody knows, because UCDP doesn’t count deaths","Yes, by every measure researchers use"], answer:1, reveal:"**No.** A record **number** of conflicts isn’t a record number of **deaths**. Many conflicts are small. UCDP called 2025 the second-deadliest year since 1994. This lesson shows what conflict data says about the long run and about 2025, and how to check a headline with three simple calculations."},
   goals:[
     "Describe the long-term patterns in UCDP’s conflict data since 1946",
     "Report recent conflict figures with their source and year",
     "Tell counts of conflicts from counts of deaths, and totals from rates",
     "Calculate a percentage change, a share and a rate per 100,000",
     "Describe both sides of the debate about whether war is declining"
   ],
   learn:[
    {h:"The long view since 1946", body:[
      {lead:"One year of data is a snapshot. To see a trend, you need many years measured with the same rules."},
      "Look at UCDP’s records from 1946 to today and a few patterns stand out. Researchers describe them in broadly similar ways:",
      {list:[
        "**Wars between states became rare after 1945.** In most years there have been only a handful, sometimes none.",
        "**Conflicts inside countries dominate.** Their number grew during the [[cold-war|Cold War]], as [[decolonization|decolonization]] created many new states. It reached a high point in the early 1990s, around the collapse of the Soviet Union and Yugoslavia.",
        "**A fall, then a rise.** The number of conflicts fell from the early 1990s to the late 2000s. Then it climbed again from the 2010s, passing the early-1990s high to reach new records in the 2020s.",
        "**More internationalization.** A growing share of conflicts inside countries involve troops from other states."
      ]},
      "A **percentage change** tells you how big a rise or fall is compared with where it started. You subtract the old value from the new one, divide by the old value, and multiply by 100.",
      {ex:"Invented example: a region had 20 conflicts in one year and 25 a few years later.\nChange: 25 − 20 = 5\nPercentage change: 5 ÷ 20 × 100 = 25%\nThe number of conflicts rose by a quarter.", label:"Example: a percentage change", mono:true},
      {h:"Your turn 1"},
      "UCDP’s releases give two real numbers to compare: **59** state-based conflicts in 2023 (the record at the time) and **65** in 2025. Work out the change and the percentage change. The answer is at the start of the next part.",
      "Use a calculator, or open the Formula Lab practice sheet. If it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `59` and tap **Enter**. In A2 type `65`. In A3 type `=A2-A1`. Expected: **6**. In A4 type `=(A2-A1)/A1*100`. Round the result to one decimal place. Use your browser’s Back button to return.",
      {lab:"practice", t:"Your turn 1: a percentage change (practice sheet)"}
    ]},
    {h:"2025 in numbers", body:[
      "**Answer to Your turn 1.** The change is 65 − 59 = **6** conflicts. The percentage change is 6 ÷ 59 × 100 = 10.169…, so about **10.2%**. In two years, the number of state-based conflicts rose by about a tenth.",
      "The latest release, published by UCDP in June 2026 and covering 2025, reported:",
      {list:[
        "**65** state-based armed conflicts, the highest number since records began in 1946.",
        "**8** of them interstate, also the highest since 1946 (up from 2 in 2023).",
        "**13** wars, the most since 1992.",
        "About **244,600** people killed in organized violence of all three kinds, the second-deadliest year since 1994.",
        "About **76,500** deaths from one-sided violence, the highest since 1994, mostly linked to the war in Sudan.",
        "About **14,500** deaths in non-state conflicts, the lowest since 2013."
      ]},
      "UCDP also reported at least 94,700 deaths in the war between Russia and Ukraine. That was about 62% of all battle-related deaths in the world that year.",
      {fig:'<svg viewBox="0 0 340 236"><text x="170" y="18" text-anchor="middle">Deaths in organized violence, 2025</text><text class="s" x="170" y="36" text-anchor="middle">UCDP, June 2026 (rounded)</text><text x="8" y="72">State-based</text><rect class="d-lup" x="100" y="56" width="180" height="24" rx="4" stroke-width="1.5"/><text class="s" x="286" y="72">≈153,600</text><text x="8" y="116">One-sided</text><rect class="d-rose" x="100" y="100" width="90" height="24" rx="4" stroke-width="1.5"/><text class="s" x="196" y="116">≈76,500</text><text x="8" y="160">Non-state</text><rect class="d-gold" x="100" y="144" width="17" height="24" rx="4" stroke-width="1.5"/><text class="s" x="123" y="160">≈14,500</text><path class="d-soft" d="M100 48 V176" stroke-width="1.5"/><text class="s" x="170" y="200" text-anchor="middle">Total ≈ 244,600. The state-based bar is the</text><text class="s" x="170" y="218" text-anchor="middle">total minus the two figures UCDP reported.</text></svg>', alt:"Bar chart of deaths in organized violence in 2025, from UCDP’s June 2026 release. State-based conflicts: about 153,600, the longest bar. One-sided violence: about 76,500, half as long. Non-state conflicts: about 14,500, a short bar. The total is about 244,600.", cap:"Bar lengths are to scale. UCDP reported the total and the one-sided and non-state figures; the state-based figure here is what remains."},
      {warn:"These figures change every year, and UCDP revises earlier years as better information arrives. Always give the source and the year (“UCDP, 2025 data, released June 2026”). Never write just “there are 65 wars in the world”."},
      {h:"Your turn 2"},
      "A **share** is a part divided by the whole, times 100. Use the 2025 figures to work out what percentage of all deaths in organized violence came from **non-state conflicts**. Round to one decimal place. The answer is at the start of the next part.",
      "Use a calculator or the practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. In A1 type `14500`. In A2 type `244600`. In A3 type `=A1/A2*100`.",
      {lab:"practice", t:"Your turn 2: a share (practice sheet)"}
    ]},
    {h:"Counts, deaths and rates", body:[
      "**Answer to Your turn 2.** 14,500 ÷ 244,600 × 100 = 5.928…, so about **5.9%**. Non-state conflicts caused a small part of the deaths in 2025, even though they are a whole family of violence in UCDP’s data.",
      "Conflict statistics are some of the hardest numbers in social science to collect. Fighting happens where journalists can’t go, governments hide losses, and armed groups exaggerate. For that reason UCDP publishes a **best estimate**, with a lower and a higher estimate. Five questions help you read any conflict figure:",
      {ol:[
        "**Which dataset and which definitions?** UCDP, Correlates of War and others draw the lines differently, so their counts differ.",
        "**Counting conflicts or counting deaths?** “A record number of conflicts” can mean many small ones. A year with fewer conflicts can still be deadlier.",
        "**Direct or indirect deaths?** UCDP counts people killed by violence. Wars also kill through hunger, disease and destroyed hospitals. Studies of some wars suggest these indirect deaths can be larger. But they are much harder to measure, and they are not in these counts.",
        "**Totals or rates?** The world’s population is more than three times larger than in 1950. So the same number of deaths is a smaller share of humanity today.",
        "**Which year, and has it been revised?** Check the release date."
      ]},
      "A **rate per 100,000** answers the fourth question. Divide the deaths by the population, then multiply by 100,000. It tells you how many people died out of every 100,000 people alive.",
      {ex:"Deaths in organized violence, 2025: about 244,600.\nWorld population, 2025: about 8.2 billion (8,200,000,000).\nRate: 244,600 ÷ 8,200,000,000 × 100,000 ≈ 3.0.\nAbout 3 people in every 100,000 died in organized violence.", label:"Example: a rate per 100,000", mono:true},
      {h:"Your turn 3"},
      "Now compare with an invented year in the past. Suppose 300,000 people died in organized violence in a year when the world had about 2.5 billion people. Work out the rate per 100,000 and compare it with 2025. The answer is at the start of the next part.",
      "On the practice sheet: tap **Clear the sheet** twice. In A1 type `300000`. In A2 type `2500000000`. In A3 type `=A1/A2*100000`.",
      {lab:"practice", t:"Your turn 3: a rate per 100,000 (practice sheet)"}
    ]},
    {h:"Headlines and the numbers behind them", body:[
      "**Answer to Your turn 3.** 300,000 ÷ 2,500,000,000 × 100,000 = **12** deaths per 100,000. The invented year had only a few more deaths than 2025 in total (300,000 against 244,600). But its rate is about four times higher (12 against about 3), because the world had far fewer people.",
      "Now you can check a headline step by step.",
      {ex:"Headline: “Conflicts hit record high: the world has never been more violent.”\nThe first half can be true: 2025 had a record **count** of state-based conflicts.\nThe second half doesn’t follow. UCDP called 2025 the second-deadliest year since 1994, so by deaths it was not a record. And rates per person were far higher in the world wars.", label:"Example: checking a headline"},
      "Two more habits help. First, look at the range. If a best estimate is 2,000 deaths, with a low estimate of 1,600 and a high one of 3,100, the true number is uncertain. Second, check revisions. A figure for 2024 in a 2026 release can differ from the figure for 2024 in a 2025 release, because UCDP updates earlier years.",
      {tip:"This is the same habit as {{correlation-causation|reading research claims}} and {{lateral-reading|lateral reading}}: check what was measured before deciding what it means."}
    ]},
    {h:"Is war declining? A live debate", body:[
      "No [[great-power|great powers]] have fought each other directly since 1945. The historian John Lewis Gaddis called this the **“long peace”**, in a 1986 article and a 1987 book of that name. Whether it reflects a deeper change is one of the field’s big debates.",
      {list:[
        "**The decline view.** Two scholars made this case: the psychologist Steven Pinker (*The Better Angels of Our Nature*, 2011) and the political scientist Joshua Goldstein (*Winning the War on War*, 2011). They argued that war deaths, relative to population, fell sharply over the long run. In their view, trade, democracy, international institutions and changing norms helped.",
        "**The skeptical view.** Bear Braumoeller (*Only the Dead*, 2019) found no clear decline in how often states start wars. Statisticians such as Pasquale Cirillo and Nassim Nicholas Taleb argued that rare, enormous wars dominate the totals. In their view, a few quiet decades are weak evidence that the risk has really fallen."
      ]},
      {key:"Both sides use real data. They disagree about what to measure (deaths, rates or how often wars start) and how to treat rare, huge wars. That is a disagreement about method, not only about facts."},
      "Each lens from {{ir-theory|Unit 22}} reads the long peace differently. A {{realism|realist}} credits nuclear deterrence and the balance of power. A {{liberalism-ir|liberal}} credits trade, democracy and institutions. A {{constructivism|constructivist}} points to a [[norm]] against conquest that has grown stronger. You will meet each of these explanations again in this unit."
    ]}
   ],
   try:[
    {id:"e2u24-l1-x3", after:1, type:"number", q:"UCDP reported about 244,600 deaths in organized violence in 2025, of which about 76,500 were from one-sided violence (deliberate killing of civilians). What percentage of all deaths in organized violence was one-sided? Round to a whole number.", answer:31, tol:1, unit:"%", why:"76,500 ÷ 244,600 = 0.313, and 0.313 × 100 ≈ 31%. Almost a third of the people killed in organized violence in 2025 were civilians deliberately targeted.", wrongs:[
      {v:69, tol:1, why:"That is the share that was **not** one-sided: 100 − 31. Divide the one-sided deaths by the total."},
      {v:320, tol:5, why:"That divides the wrong way round (244,600 ÷ 76,500 ≈ 3.2, then × 100). The part goes on top: 76,500 ÷ 244,600."},
      {v:0.31, tol:0.02, why:"You divided correctly (0.31) but stopped one step early. Multiply by 100 to get a percentage: 0.313 × 100 ≈ 31."}
    ], hint2:"Percentage = part ÷ whole × 100."},
    {id:"e2u24-l6-x1", after:2, type:"number", q:"An invented country of 20 million people had 3,000 deaths in organized violence in one year. What was the rate per 100,000 people?", answer:15, tol:0.1, unit:"per 100,000", why:"3,000 ÷ 20,000,000 = 0.00015, and 0.00015 × 100,000 = 15. Fifteen people in every 100,000 died in organized violence that year.", wrongs:[
      {v:0.00015, tol:0.00001, why:"You divided correctly but stopped early. Multiply by 100,000 to get the rate per 100,000."},
      {v:0.015, tol:0.001, why:"That multiplies by 100, which gives a percentage. A rate per 100,000 multiplies by 100,000."},
      {v:6667, tol:5, why:"That divides the population by the deaths. Put the deaths on top: 3,000 ÷ 20,000,000 × 100,000."}
    ], hint2:"Rate = deaths ÷ population × 100,000."},
    {id:"e2u24-l1-x4", after:3, type:"spot", q:"A blog post about conflict data. Tap the claims that misread or overstate the numbers.", ask:"misreads or overstates the data", parts:[
      "According to UCDP’s June 2026 release, ",
      {t:"there were 65 state-based armed conflicts in 2025, a record", flag:false, why:"This matches what UCDP reported, with the source and year. It is fine."},
      ". ",
      {t:"This proves the world has never been more violent", flag:true, why:"A record **count** of conflicts isn’t a record level of violence. UCDP itself called 2025 the second-deadliest year since 1994, and death rates per person were far higher in the world wars."},
      ". ",
      {t:"Eight were between states", flag:false, why:"This matches UCDP’s figure for interstate conflicts in 2025."},
      ", and ",
      {t:"all 65 are wars, each with 1,000 or more deaths", flag:true, why:"Wrong: UCDP classified 13 of the 65 as wars. The rest passed the 25-death threshold for armed conflict without reaching 1,000 battle deaths."},
      ". ",
      {t:"The figures include deaths from war-caused hunger and disease", flag:true, why:"UCDP counts deaths caused directly by violence. Indirect deaths from hunger, disease and destroyed services are not in these numbers."},
      ". ",
      {t:"UCDP gives best estimates, with low and high figures", flag:false, why:"True. Because counting deaths in war zones is hard, UCDP gives a range around its best estimate."},
      "."
    ]},
    {id:"e2u24-l6-x2", after:3, type:"mcq", q:"In UCDP’s 2025 release, a conflict’s deaths for 2024 were given as 2,100. In its 2026 release, the figure for the same conflict in 2024 is 2,400. What is the most likely reason?", options:[
      {t:"UCDP revised the earlier year as better information arrived", ok:true, why:"Right. UCDP updates earlier years when new sources appear. That is why you always cite the release as well as the year."},
      {t:"One of the two figures must be a typing mistake", why:"Changes like this are normal and expected. Conflict data are revised as information improves."},
      {t:"The 2026 release counts indirect deaths from hunger and disease", why:"UCDP counts direct deaths from violence in every release. The change comes from revision, not a new definition."},
      {t:"The conflict became a war between the two releases", why:"Both figures are above 1,000, so it was a war in 2024 either way. The difference is a revised estimate."}
    ]},
    {id:"e2u24-l1-x7", after:3, type:"explain", q:"A headline reads: ‘Conflicts hit record high: the world has never been more violent.’ Explain why the first half can be true while the second half doesn’t follow.", size:"3–5 sentences", model:"The first half can be true: UCDP counted 65 state-based armed conflicts in 2025, the highest number since its records began in 1946. But a count of conflicts is not a measure of violence. Many conflicts may be small, just over the 25-death threshold, and a year with fewer conflicts can still be deadlier. By deaths, UCDP called 2025 the second-deadliest year since 1994, not a record. Rates matter too: the world’s population is more than three times larger than in 1950, and rates per person were far higher in the world wars.", points:["Says the record count of conflicts can be true", "Explains that counting conflicts is not the same as counting deaths", "Uses the death figures to show 2025 was not the most violent", "Mentions rates per person or the larger population"]},
    {id:"e2u24-l1-x5", after:4, type:"mcq", q:"A classmate says: “Pinker showed war is declining, so the debate is over.” Which reply describes the debate most fairly?", options:[
      {t:"It is about method: critics found no clear fall in how often wars start.", ok:true, why:"Yes. Critics such as Braumoeller made this point, and rare huge wars make short trends hard to read. Both sides use real data. They disagree about what to measure. They also disagree about how much a few calm decades can tell us about the risk of rare, very large wars."},
      {t:"Pinker was simply wrong; war deaths have risen steadily every decade since 1945.", why:"That overstates the critics. Deaths relative to population were far lower after 1945 than in the world wars; the dispute is about what this means and whether it will last."},
      {t:"The debate is over because the UCDP 2025 figures settled it.", why:"One year of data can’t settle a long-run debate in either direction. A single high year doesn’t show a trend has reversed, and calm years don’t prove it has ended."},
      {t:"Nobody disputes that great-power war has become impossible.", why:"Many scholars dispute it. Gaddis’s “long peace” describes the absence of great-power war since 1945, not proof that it cannot happen."}
    ]}
   ],
   apply:{intro:"Practice reading conflict numbers on real sources. You can stop after any task and come back later.", tasks:[
     {t:"Follow one figure back to its source", how:["Find a recent news story that gives a number about wars or conflict deaths.","Note the number, and whether the story names a dataset and a year.","If it names one, open that source (for UCDP: ucdp.uu.se) and look for the same number.","Write whether the story reported it accurately, and which of the five questions it left unanswered."], write:"Story… Number… Source and year given?… What the source says… Questions left unanswered…"},
     {t:"Work out a rate for one past conflict", how:["In the UCDP Conflict Encyclopedia (ucdp.uu.se), choose a conflict that has ended and note the deaths UCDP gives for one year.","Find the country’s population for that year in an encyclopedia or a statistics site such as data.worldbank.org.","Open the Formula Lab practice sheet. Type the deaths in A1, the population in A2, and `=A1/A2*100000` in A3.","Write the rate per 100,000 and one sentence on what it shows that the total doesn’t."], write:"Conflict and year… Deaths… Population… Rate per 100,000… What the rate shows…"}
   ], proof:"One news figure traced back to its source, with the questions it left unanswered. One rate per 100,000 for a past conflict, with a sentence on what it shows."},
   read:[
     {book:"eir", where:"Chapter 17 “Managing Global Security Beyond ‘Pax Americana’” (Harvey M. Sapolsky)", note:"Background for the “long peace” debate: how the United States’ dominant role since 1945 has shaped global security."}
   ]
  },
  /* ===================== LESSON 3 · The rules of war ===================== */
  {id:"e2u24-l7", title:"The rules of war", minutes:80,
   hook:{q:"The four Geneva Conventions of 1949 protect wounded soldiers, prisoners and civilians in war. How many states have joined them?", options:["About 50","About 120","Every state in the world","Only the five permanent members of the Security Council"], answer:2, reveal:"**Every state.** The Geneva Conventions are among the very few treaties that all states have joined. War has rules, and every state has accepted them on paper. This lesson explains the two sets of rules, the three core rules for fighting, and the debates about “new wars” and new weapons."},
   goals:[
     "Tell the rules on starting a war (jus ad bellum) from the rules for fighting one (jus in bello)",
     "Apply distinction, proportionality and precaution to a short case",
     "Explain why the rules bind every side, whoever started the war",
     "Describe the “new wars” debate and the debate about autonomous weapons, giving both sides"
   ],
   learn:[
    {h:"Two sets of rules", body:[
      {lead:"Even in war, some acts are forbidden. Who decides what they are?"},
      "[[international-humanitarian-law|International humanitarian law]], also called the law of armed conflict, sets rules for war. It is built on the Hague Conventions of 1899 and 1907. It also rests on the four Geneva Conventions of 1949, which every state has joined, and their Additional Protocols of 1977. The International Committee of the Red Cross (ICRC) acts as its guardian.",
      "Lawyers split the rules of war into two families, with Latin names:",
      {table:[
        ["Rule family","Question it answers","Where it comes from"],
        ["Jus ad bellum","When may a state use force at all?","UN Charter: Article 2(4) bans force. Article 51 allows self-defense. The Security Council can authorize force"],
        ["Jus in bello","How must fighting be conducted?","Hague and Geneva Conventions and customary law"]
      ]},
      "The two families are kept apart on purpose. A state that starts a war unlawfully breaks jus ad bellum. But its soldiers, and the soldiers who resist them, must still follow jus in bello. This is called the **equal application** of the law. Without it, each side would claim its cause is just and then ignore the rules.",
      {ex:"Invented case: State A invades State B without any lawful reason.\nA has broken jus ad bellum (the ban on force).\nB’s army may defend the country (self-defense, Article 51).\nBoth armies must still respect jus in bello. B’s soldiers may not attack A’s civilians, even though A started the war.", label:"Example: one war, two sets of rules"},
      {h:"Your turn 1"},
      "In your notes, write **ad bellum** or **in bello** for each question. The answers are at the start of the next part.",
      {ol:[
        "Was the invasion lawful self-defense?",
        "May soldiers shoot an enemy fighter who has surrendered?",
        "Did the Security Council authorize the use of force?",
        "May an army bomb a power station that also supplies a hospital?"
      ]}
    ]},
    {h:"Three rules for fighting", body:[
      "**Answer to Your turn 1.** (1) **Ad bellum**: it asks whether force was allowed at all. (2) **In bello**: it is about conduct. (A fighter who surrenders is protected.) (3) **Ad bellum**: authorization is about the right to use force. (4) **In bello**: it is about how the fighting is done.",
      "Jus in bello rests on three core rules of conduct:",
      {list:[
        "**Distinction**: attack only combatants (fighters) and military targets, never civilians as such. A tank column may be attacked; a school full of children may not.",
        "**Proportionality**: the expected harm to civilians must not be excessive compared with the expected military advantage. Some civilian harm may be lawful if it is not excessive. This judgment is often disputed.",
        "**Precaution**: take the steps you practically can to spare civilians. Examples are giving warnings, choosing the time of an attack, or choosing a smaller weapon."
      ]},
      "The law also protects people who are no longer fighting: the wounded, the sick and prisoners of war. Serious breaches are [[war-crimes|war crimes]]. National courts and the [[international-criminal-court|International Criminal Court]] can try individuals for them. Unit 23 covers how {{international-courts|those courts}} work.",
      {ex:"Invented case: an army wants to destroy a bridge used to move enemy tanks.\nDistinction: the bridge is a military target, because of how it is used.\nProportionality: at rush hour, hundreds of civilians cross it. The army must weigh that expected harm against the gain.\nPrecaution: it could strike at night, warn people first, or hit only one end of the bridge.", label:"Example: the three rules on one target"},
      {h:"Your turn 2"},
      "Apply the three rules to a new invented case. An armed group has placed a rocket launcher in the yard of a working school. In your notes, write 3–4 sentences: what each rule asks of the army that wants to destroy the launcher. Check your answer against this list. (1) You name the military target. (2) You say what must be weighed. (3) You give at least one precaution. A model answer is at the start of the next part."
    ]},
    {h:"Old wars and “new wars”", body:[
      "**Answer to Your turn 2 (a model).** Distinction: the launcher is a military target, but the children and teachers are civilians and may not be attacked. Proportionality: the army must weigh the expected harm to the school against the military gain of destroying the launcher. Precaution: it could warn the school, wait until the school is empty, or use a smaller weapon. The armed group also breaks the rules, by placing a weapon among civilians. That doesn’t remove the army’s own duties.",
      "Does the nature of war change? In *New and Old Wars* (1999), the scholar Mary Kaldor argued that many conflicts after the Cold War were a new type. In her view, they were fought over identity rather than ideology, by loose networks of armed groups, mostly against civilians. They were funded, she said, through global criminal economies.",
      "Critics such as the political scientist Stathis Kalyvas (2001) replied that most of these features existed in earlier civil wars too. In their view, the “new” look partly came from better reporting after the Cold War, when journalists and researchers could reach more places.",
      {table:[
        ["Question","Kaldor’s “new wars” view","Kalyvas’s reply"],
        ["What are wars about?","Identity more than ideology","Earlier wars mixed both too"],
        ["Who is targeted?","Mostly civilians","Civilians suffered in older civil wars too"],
        ["Why does it look new?","War itself changed","Partly, we now see more of it"]
      ]},
      "Both points are worth keeping. Kaldor drew attention to civilians and to war economies. Kalyvas warned against calling something new without comparing it with the past.",
      {h:"Your turn 3"},
      "Compare the two views. In your notes, write two sentences: one that sums up Kaldor’s view and one that sums up Kalyvas’s reply. Then write one kind of evidence that would help decide between them. A model answer is at the start of the next part."
    ]},
    {h:"New weapons, old rules", body:[
      "**Answer to Your turn 3 (a model).** Kaldor argued that many wars after the Cold War were new: fought over identity, by networks of armed groups, mostly against civilians. Kalyvas replied that these features were also found in older civil wars, and that better reporting made them look new. Useful evidence would be data that measure the same things (such as civilian deaths) in the same way, for civil wars before and after 1990.",
      "New technology raises the same question in another form: do the old rules still work? The answer in law is that they apply to every weapon. Article 36 of Additional Protocol I asks states to check whether a new weapon could be used lawfully before they adopt it.",
      "Armed drones and weapons that use artificial intelligence (AI) to choose targets are at the center of today’s debate. **Lethal autonomous weapons systems** are weapons that can select and attack a target without a person deciding each attack. In 2023 the UN General Assembly adopted its first resolution on them.",
      "States disagree about what to do:",
      {list:[
        "**Many states, the ICRC and campaign groups** argue for a new treaty. In their view, a human must keep meaningful control over decisions to kill, and some systems should be banned.",
        "**Several major military powers** argue that existing law is enough. In their view, the three rules for fighting already apply to these weapons. New limits, they say, could block useful technology."
      ]},
      "The talks take place under the Convention on Certain Conventional Weapons (CCW), where decisions need the agreement of every member. In November 2026, member states agreed to work for two more years to “elaborate” an instrument on these weapons. At the time of writing, there is no binding treaty."
    ]},
    {h:"Common mistakes", body:[
      {list:[
        "**“The rules only bind the side that started the war.”** Jus in bello binds every side equally.",
        "**“Every civilian death is a war crime.”** The law forbids attacking civilians and causing excessive harm. Harm that is not excessive, to civilians near a lawful target, can be lawful. Whether it was excessive is often disputed, so courts and investigators look at the evidence.",
        "**“Against terrorists, anything goes.”** The rules apply whatever the enemy is called.",
        "**“Humanitarian law bans war.”** It limits how wars are fought. The ban on using force is in the UN Charter (jus ad bellum)."
      ]},
      {key:"Two questions, kept apart: was the war allowed (ad bellum), and is it being fought by the rules (in bello)?"}
    ]}
   ],
   try:[
    {id:"e2u24-l7-x1", after:0, type:"sort", q:"Does each question belong to jus ad bellum or jus in bello?", buckets:["Jus ad bellum","Jus in bello"], items:[
      {t:"Did the state act in self-defense under Article 51?", b:0, why:"Whether force was allowed at all is jus ad bellum."},
      {t:"Were prisoners of war given food and medical care?", b:1, why:"How enemy fighters who are captured are treated is a rule of conduct: jus in bello."},
      {t:"Did the Security Council authorize the operation?", b:0, why:"Authorization concerns the right to use force: jus ad bellum."},
      {t:"Did the army warn civilians before the attack?", b:1, why:"Warnings are a precaution in the conduct of fighting: jus in bello."},
      {t:"Was the invasion a breach of the UN Charter’s ban on force?", b:0, why:"The ban on force in Article 2(4) is the core of jus ad bellum."},
      {t:"Did the attack target a hospital?", b:1, why:"Who and what may be attacked is the rule of distinction: jus in bello."}
    ]},
    {id:"e2u24-l1-x6", after:1, type:"match", q:"Match each rule of the law of armed conflict to what it requires.", pairs:[
      ["Jus ad bellum","Rules on when a state may use force at all","Jus ad bellum (“right to war”) governs resort to force, mainly through the UN Charter."],
      ["Jus in bello","Rules on how fighting must be conducted, by every side","Jus in bello (“law in war”) applies to everyone in a conflict, whoever started it."],
      ["Distinction","Attack only combatants and military targets, never civilians as such","Distinction separates combatants from civilians."],
      ["Proportionality","Expected harm to civilians must not be excessive compared with the military advantage expected","Proportionality weighs expected civilian harm against the expected military gain."],
      ["Precaution","Take feasible steps to spare civilians, such as giving warnings","Precaution means doing what is practically possible to avoid or reduce civilian harm."]
    ]},
    {id:"e2u24-l7-x2", after:1, type:"mcq", q:"An army strikes an enemy ammunition depot at night, after warning nearby residents. Two civilians who stayed nearby are killed. Investigators find that the military gain was large and the expected civilian harm was small. What does humanitarian law say?", options:[
      {t:"It may be lawful: civilian harm is not banned if it is not excessive", ok:true, why:"Right. Civilian harm near a lawful target is not banned if it is not excessive. The depot is a military target, precautions were taken, and the harm was not excessive compared with the gain. The deaths are still a tragedy, but the law may not have been broken."},
      {t:"It is a war crime, because civilians died", why:"The law forbids attacking civilians and causing excessive harm. It doesn’t treat every civilian death as a crime."},
      {t:"The law doesn’t apply at night", why:"Humanitarian law applies at all times during an armed conflict."},
      {t:"Only the question of which side started the war matters, not how the attack was done", why:"Who started the war is a jus ad bellum question. The conduct of this attack is judged by jus in bello, whoever started it."}
    ]},
    {id:"e2u24-l7-x3", after:2, type:"mcq", q:"Which statement describes the “new wars” debate fairly?", options:[
      {t:"Kaldor saw new aims, methods and funding; Kalyvas said most features are old.", ok:true, why:"Yes. Kaldor argued that many wars after the Cold War were new in these ways. Kalyvas replied that better reporting made old features look new. It names both sides and the core of each argument."},
      {t:"Everyone now agrees that wars after 1990 are a completely new type, so the debate is over.", why:"Kalyvas and others disputed this. The debate is still open."},
      {t:"Kaldor argued that wars no longer harm civilians.", why:"The opposite: she argued that new wars are fought mostly against civilians."},
      {t:"Kalyvas argued that civil wars never target civilians.", why:"He argued that civilians suffered in older civil wars too, which is why he doubted that the pattern was new."}
    ]},
    {id:"e2u24-l7-x4", after:3, type:"mcq", q:"Which argument is made by states that oppose a new treaty on lethal autonomous weapons?", options:[
      {t:"Existing law already covers these weapons, and new limits could block useful technology", ok:true, why:"Right. That is the main argument of several major military powers in the talks."},
      {t:"Humanitarian law doesn’t apply to any weapon invented after 1977", why:"The law applies to all weapons, old and new. Article 36 of Additional Protocol I even asks states to review new ones."},
      {t:"A human must keep meaningful control over every decision to kill", why:"That is the argument of states and groups that **want** a new treaty."},
      {t:"The CCW adopted a binding ban in November 2026, so no more talks are needed", why:"In November 2026 states agreed only to keep working on an instrument for two more years. There was no binding treaty."}
    ]}
   ],
   apply:{intro:"Look at the rules of war in their own words, and at how they are applied to new weapons. Some of this material is upsetting; skip any task you would rather not do.", tasks:[
     {t:"Read one rule yourself", how:["Open the ICRC’s free database of humanitarian law treaties (search “ICRC IHL databases”).","Find Article 3 common to the four Geneva Conventions of 1949. It sets minimum rules for wars inside a country.","Read it slowly. List the acts it forbids.","Write each one in a plain sentence of your own."], write:"Common Article 3 forbids… (one plain sentence each)…"},
     {t:"Check a news report against the three rules", how:["Find a news report about an attack in any armed conflict.","Note what the report says about the target, the harm to civilians and any warnings.","For each rule (distinction, proportionality, precaution), write what you would need to know to judge it.","Note which facts are disputed, and by whom. Don’t reach a verdict that the evidence can’t support."], write:"Report… Target… Civilian harm… Warnings… What I would need to know… Disputed facts…"},
     {t:"Follow the talks on autonomous weapons", how:["Open the website of the UN Office for Disarmament Affairs (disarmament.unoda.org). Search for “lethal autonomous weapons systems”.","Find the newest news item or meeting report, and note its date.","Note what was agreed or proposed: a new treaty, rules that are not binding, or more talks.","Find one state or group that wants a new treaty, and one that says existing law is enough. Write each side’s main argument in one plain sentence."], write:"Date of the newest item… What was agreed or proposed… For a treaty, and why… Against, and why…"}
   ], proof:"Common Article 3 in your own plain sentences. One news report checked against the three rules, with the facts you would still need. A dated note on the autonomous weapons talks, with both sides’ arguments."},
   read:[
     {book:"eir", where:"Chapter 11 “Protecting People”", note:"Read it after this lesson: it explains how protecting civilians became a central concern in world politics."}
   ]
  },
  /* ===================== LESSON 4 · Why wars start: three levels ===================== */
  {id:"e2u24-l2", title:"Why wars start: three levels", minutes:85,
   hook:{q:"The ancient Greek historian Thucydides gave a famous explanation for the war between Athens and Sparta (431–404 BCE). What was it?", options:["A quarrel between two royal families over a marriage","The growth of Athenian power and the fear it caused in Sparta","A dispute over grain trade routes","A religious quarrel about which gods to honor"], answer:1, reveal:"**The growth of Athenian power and the fear it caused in Sparta.** Thucydides looked past the immediate quarrels to a shift in power between rivals. That is a system-level explanation, and it is why realists claim him as an ancestor (Unit 22). This lesson sorts the causes of war by level: individual, state and system. Then it applies all three to one war, the 1982 war over the Falkland Islands (Islas Malvinas)."},
   goals:[
     "Tell the immediate cause (the spark) of a war from its underlying causes (the fuel)",
     "Explain causes of war at the individual, state and system levels, with a critique of each",
     "Apply the three levels to the 1982 Falklands (Malvinas) War",
     "Write a short explanation of a war that combines levels"
   ],
   learn:[
    {h:"Sparks and fuel", body:[
      {lead:"A cigarette dropped in a wet forest does nothing. The same cigarette in a forest after months of drought can start a disaster."},
      "Historians tell the **immediate cause** of a war apart from its **underlying causes**. The immediate cause is the spark: an assassination, a border incident. The underlying causes are the fuel: rivalry, fear, ambitions, weak institutions. Sparks are easy to see; fuel builds up slowly. Most wars have several causes working together, so “the cause of the war” is almost always too simple.",
      "Unit 21 introduced the [[levels-of-analysis|levels of analysis]]: the individual, the state and the international system. Kenneth Waltz called them the “three images” in *Man, the State, and War* (1959). Waltz wrote that book to sort explanations of war, so war is the lens’s home ground. For each level, ask: **what would have to change for this war not to happen?**",
      {key:"A good explanation of a war usually combines levels. The system creates pressures, states turn them into policies, and individuals make the final choices."},
      {tip:"This lesson names many scholars. The ones to remember are **Waltz** (the three levels), **Jervis** (misperception), **Thucydides** and **Organski** (a rival’s rising power), and **Allison** (the “Thucydides trap”). The other names are there in case you want to read further."},
      {h:"Your turn 1"},
      "Here are four facts about an invented war. In your notes, label each one **spark** or **fuel**. The answers are at the start of the next part.",
      {ol:[
        "For twenty years, the two countries had argued over a border river.",
        "On May 3, a border guard was shot near the river.",
        "Both governments had built up their armies for a decade.",
        "Nationalist newspapers in both countries called the other side an enemy."
      ]}
    ]},
    {h:"Level 1: the individual", body:[
      "**Answer to Your turn 1.** Only (2), the shooting on May 3, is the **spark**. The long dispute (1), the build-up of armies (3) and the nationalist press (4) are **fuel**: they made a single shooting dangerous.",
      "Explanations at the first level look at people. They look at leaders’ personalities, beliefs, health and mistakes. More broadly, they look at human nature.",
      {list:[
        "**Human nature.** Classical realists such as {{hans-morgenthau|Hans Morgenthau}} traced conflict to a human drive for power. The problem: human nature is constant, but war comes and goes. So it can’t explain why war breaks out in one year and not another.",
        "**Misperception.** In *Perception and Misperception in International Politics* (1976), Robert Jervis showed how leaders read new information to fit what they already believe. He also showed how they exaggerate their rivals’ hostility and overrate their own chances. Many leaders who started wars expected them to be short.",
        "**Group decision-making.** Small, loyal advisory groups can slide into [[groupthink]], silencing doubts. One famous study argued this about the failed US-backed invasion of Cuba at the Bay of Pigs in 1961."
      ]},
      "**Critique:** leaders act inside institutions and under pressures they didn’t choose. The same leader may choose war in one crisis and compromise in another. So the individual level rarely explains a war on its own."
    ]},
    {h:"Level 2: the state", body:[
      "Second-level explanations look inside countries. They ask how countries are governed, who has influence and what their societies believe.",
      {list:[
        "**Regime type.** Established democracies have rarely, if ever, fought each other. This pattern is behind [[democratic-peace-theory|democratic peace theory]]. Democracies do fight non-democracies, though, and Unit 22 covers the critics.",
        "**Diversion.** The **diversionary war** idea says that leaders in trouble at home start foreign conflicts to rally the public. Studies across many cases find the evidence mixed.",
        "**Nationalism and identity.** [[nationalism|Nationalist]] movements can make a compromise over territory feel like betrayal.",
        "**Economic interests.** Marxist writers, from Lenin’s 1917 pamphlet on imperialism onwards, linked war to the search for markets and resources.",
        "**Military organizations.** Before 1914, several armies believed that attacking first was decisive. Political scientists later called this belief the “cult of the offensive”."
      ]},
      "**Critique:** very different kinds of states have gone to war, and similar states have made different choices. So domestic factors explain much, but not the whole picture."
    ]},
    {h:"Level 3: the international system", body:[
      "Third-level explanations look at the structure all states share. Because the system is an [[anarchy|anarchy]] (there is no world government), each state must look after its own security. One state’s defensive build-up can look like a threat to its neighbor, which builds up in turn. This is the [[security-dilemma|security dilemma]] you met in Unit 22.",
      {list:[
        "**Shifts in power.** The idea is old. Thucydides explained the war between Athens and Sparta by “the growth of Athenian power and the fear which this caused in Sparta”: a rival’s rising power creates fear. **Power transition theory**, set out by A. F. K. Organski in 1958, argues that war is most likely when a rising challenger nears the strength of the leading power. In *Destined for War* (2017), Graham Allison called this the “Thucydides trap”. In 12 of the 16 cases he studied over 500 years, the rivalry ended in war.",
        "**Balance of power.** Many realists argue that a rough [[balance-of-power|balance of power]] deters attack. In their view, wars come when the balance breaks down or is misjudged.",
        "**Polarity.** Waltz argued that a [[bipolarity|bipolar]] system, like the Cold War, is more stable than a [[multipolarity|multipolar]] one. His reason: two superpowers can watch each other clearly."
      ]},
      "**Critique:** the system changes slowly, so it struggles to explain the **timing** of a particular war. Most shifts in power, including the end of the Cold War, have not ended in war between the great powers. Allison’s critics also questioned how he chose his 16 cases.",
      {h:"Your turn 2"},
      "In your notes, label the level of each sentence from an invented history book. Then write one sentence of critique for any one of them. The answers are at the start of the next part.",
      {ol:[
        "“The general was sure, against all advice, that the enemy would collapse within days.”",
        "“With no world authority to turn to, each side read the other’s new missiles as a threat.”",
        "“Facing strikes and rising prices, the government needed a victory abroad.”"
      ]}
    ]},
    {h:"A reminder: 1914", body:[
      "**Answer to Your turn 2.** (1) **Individual**: one person’s misperception. (2) **System**: anarchy and the security dilemma. (3) **State**: trouble at home, the diversionary idea. A possible critique of (1): the general acted inside a system of rivalry and a government that let him decide, so his belief alone doesn’t explain the war.",
      "You met the outbreak of the First World War in Unit 21. Here is a short reminder, because it shows how fast a spark can reach the fuel.",
      {ex:"On June 28, 1914, Archduke Franz Ferdinand, heir to Austria-Hungary, is assassinated in Sarajevo.\nOn July 23, Austria-Hungary sends Serbia an ultimatum (a final list of demands).\nOn July 28, Austria-Hungary declares war on Serbia.\nOn July 30, Russia orders general mobilization of its army.\nOn August 1, Germany declares war on Russia. It declares war on France two days later.\nOn August 4, Britain declares war after Germany invades Belgium.", label:"Timeline: the July Crisis of 1914"},
      "Europe was divided into two blocs. The **Triple Alliance** was Germany, Austria-Hungary and Italy. The **Triple Entente** was France, Russia and Britain. Military plans were rigid and fast, nationalism ran high, and leaders misjudged each other. Historians still argue about blame. In the 1960s Fritz Fischer stressed German leaders’ aims. Christopher Clark’s *The Sleepwalkers* (2012) spread responsibility across several capitals. The levels don’t settle that argument; they help you see what each side is claiming."
    ]},
    {h:"Worked case: the Falklands (Malvinas) War, 1982", body:[
      "The Falkland Islands, which Argentina calls the Islas Malvinas, are in the South Atlantic. Britain has governed them since 1833. Argentina has protested British rule ever since, and still claims the islands.",
      "On April 2, 1982, Argentina’s military government landed troops and took the islands. The next day, UN Security Council resolution 502 demanded that Argentina withdraw. US mediation failed. Britain sent a naval task force, and the fighting ended when Argentina surrendered on June 14. In all, 649 Argentine and 255 British military personnel died, as did 3 islanders.",
      {fig:'<svg viewBox="0 0 340 380"><circle class="d-sage" cx="170" cy="180" r="164" stroke-width="2"/><circle class="d-lup" cx="170" cy="180" r="116" stroke-width="2"/><circle class="d-gold" cx="170" cy="180" r="64" stroke-width="2"/><text x="170" y="38" text-anchor="middle">System</text><text class="s" x="170" y="56" text-anchor="middle">signals read as weak commitment</text><text x="170" y="88" text-anchor="middle">State</text><text class="s" x="170" y="106" text-anchor="middle">crisis at home, a national claim</text><text x="170" y="172" text-anchor="middle">Individual</text><text class="s" x="170" y="192" text-anchor="middle">leaders’ beliefs</text><text class="s" x="170" y="208" text-anchor="middle">about the other</text><text class="s" x="170" y="370" text-anchor="middle">Each ring adds part of the explanation.</text></svg>', alt:"Three nested circles for the Falklands (Malvinas) War. The outer ring, System, notes signals read as weak commitment. The middle ring, State, notes a crisis at home and a national claim. The inner circle, Individual, notes leaders’ beliefs about the other side.", cap:"The three levels applied to the 1982 war."},
      {list:[
        "**Individual:** Argentina’s leaders, under General Leopoldo Galtieri, appear to have expected that Britain would not fight for islands so far away. That proved a serious misjudgment. In London, Prime Minister Margaret Thatcher chose to send a task force rather than accept the landing.",
        "**State:** Argentina’s military government faced an economic crisis and growing protests. Many historians see the invasion partly as a diversion to win public support. Others stress that the claim to the islands was a deep national cause, shared across Argentine politics. In Britain, the government also faced pressure at home to respond.",
        "**System:** Some British signals were read in Buenos Aires as a lack of commitment. One example was a 1981 plan to withdraw the only navy patrol ship from the area. Diplomacy at the UN and US mediation could not find a deal both sides would accept."
      ]},
      "The dispute is still not settled. In a 2013 referendum, almost all islanders who voted chose to remain a British Overseas Territory. Argentina rejects the vote and keeps its claim. Notice how this lesson uses both names: each name signals a position, so careful writers mention both.",
      {h:"Your turn 3"},
      "Which level explains the most about the 1982 war? In your notes, write 3–5 sentences. Check your answer against this list. (1) You name the level you think matters most. (2) You give one fact from the case as evidence. (3) You say what one other level adds. (4) You don’t claim one single cause. A model answer is at the start of the next part."
    ]},
    {h:"Combining levels", body:[
      "**Answer to Your turn 3 (a model).** I think the individual level explains the most, because the war began with a misjudgment. Argentina’s leaders appear to have expected that Britain would not fight. The state level explains why they took the risk then: the government faced a crisis at home, and the claim was a national cause. The system level explains why the misjudgment seemed reasonable: British signals looked weak, and no outside power could make a deal stick. So the war came from all three levels working together. (Other answers can be good too, if they give evidence and add a second level.)",
      "Notice the pattern in both cases. The system level explains why tension was high. The state level explains why one government took a risk. The individual level explains the particular choices made at that moment."
    ]},
    {h:"Three habits for explaining a war", body:[
      "Whatever war you study, these three habits keep an explanation honest:",
      {list:[
        "**Don’t confuse the spark with the fuel.** An assassination or a landing starts a war only where fuel has built up.",
        "**Don’t rely on one level.** Each level, used alone, leaves out something important.",
        "**Don’t turn one case into a law.** One war can’t show what “always” happens."
      ]},
      {key:"Ask of any explanation of a war: which level is it using, and what would the other two levels add?"},
      {tip:"The next lesson asks a sharper question: if war is so costly for both sides, why don’t they just make a deal?"}
    ]}
   ],
   try:[
    {id:"e2u24-l2-x1", after:3, type:"sort", q:"At which level of analysis does each explanation of a war work?", buckets:["Individual","State","International system"], items:[
      {t:"The prime minister’s deep personal distrust of the rival leader made her dismiss every peace offer.", b:0, why:"This focuses on one leader’s personal beliefs and feelings, the first level."},
      {t:"Under military rule, no parliament or free press could stop the generals from attacking.", b:1, why:"How a country is governed and who can check its decisions is a second-level, state explanation."},
      {t:"The challenger’s economy had nearly caught up with the leading power’s, and each feared the other.", b:2, why:"A shift in how power is spread between states is a system-level explanation."},
      {t:"Against all advice, the defense minister was sure the enemy would collapse in a week.", b:0, why:"One person’s misperception is a classic individual-level explanation (Jervis)."},
      {t:"With no world government, each side’s arms build-up looked like a threat to the other.", b:2, why:"Anarchy and the security dilemma are features of the whole system."},
      {t:"A powerful nationalist movement made any compromise over the border look like treason.", b:1, why:"Domestic politics and national identity inside the state shape what leaders can accept. This is the second level."}
    ]},
    {id:"e2u24-l2-x9", after:3, type:"mcq", q:"Why do critics say the system level struggles to explain why a particular war started?", options:[
      {t:"The system changes slowly, so it can’t easily explain the timing of one war", ok:true, why:"Right. A shift in power can take decades. It explains pressure, but not why war began in one month rather than another."},
      {t:"The system level only looks at one leader’s personality", why:"That describes the individual level. The system level looks at the structure all states share."},
      {t:"There is no anarchy in the international system", why:"Anarchy, meaning no world government, is the starting point of system-level explanations."},
      {t:"Every shift in power has ended in war, so there is nothing to explain", why:"Most shifts in power have not ended in war between great powers. That is part of the critique."}
    ]},
    {id:"e2u24-l2-x2", after:4, type:"order", q:"Put the July Crisis of 1914 in order, from the spark to the widening war.", items:[
      {t:"June 28: Archduke Franz Ferdinand is assassinated in Sarajevo", why:"The assassination was the spark that started the crisis."},
      {t:"July 23: Austria-Hungary sends Serbia an ultimatum", why:"After weeks of consultation, including German backing, Vienna made demands it expected Serbia to reject."},
      {t:"July 28: Austria-Hungary declares war on Serbia", why:"Austria-Hungary judged Serbia’s reply inadequate and declared war."},
      {t:"July 30: Russia orders general mobilization", why:"Russia, Serbia’s protector, mobilized its army, which triggered Germany’s war plans."},
      {t:"August 1: Germany declares war on Russia", why:"Germany responded to Russian mobilization. It declared war on France two days later."},
      {t:"August 4: Britain declares war after Germany invades Belgium", why:"Germany’s plan meant attacking France through neutral Belgium, which brought Britain in."}
    ]},
    {id:"e2u24-l2-x5", after:4, type:"spot", q:"An opinion column about the First World War. Tap the claims that oversimplify or go beyond the evidence.", ask:"oversimplifies or overreaches", parts:[
      "The First World War began after ",
      {t:"Archduke Franz Ferdinand was assassinated in Sarajevo on June 28, 1914", flag:false, why:"This is accurate: it was the immediate cause."},
      ". ",
      {t:"The assassination was the only real cause of the war", flag:true, why:"This confuses the spark with the fuel. Alliances, war plans, rivalry and misjudgments all mattered."},
      ". Europe was split into ",
      {t:"two alliance blocs", flag:false, why:"Accurate: the Triple Alliance and the Triple Entente."},
      ", and ",
      {t:"one man, the Kaiser, decided everything", flag:true, why:"An explanation based on one person ignores the other governments, the military plans and the system-level pressures. Historians still debate how much each capital was responsible."},
      ". ",
      {t:"Historians have long debated how to share out responsibility", flag:false, why:"True: from Fischer in the 1960s to Clark in 2012, the debate continues."},
      ". ",
      {t:"Because this is how wars always start, any rising power today will certainly go to war", flag:true, why:"One case can’t show what always happens, and most power shifts haven’t ended in great-power war. Even Allison found war in 12 of his 16 cases, not all."},
      "."
    ]},
    {id:"e2u24-l2-x8", after:5, type:"match", q:"Match each fact about the 1982 Falklands (Malvinas) War to its level of analysis.", pairs:[
      ["Argentina’s leaders expected that Britain would not fight","Individual","A leader’s belief about a rival, and a misjudgment, is a first-level explanation."],
      ["Argentina’s military government faced an economic crisis and protests","State","Trouble at home, and the diversion idea, belong to the second level."],
      ["British signals were read abroad as a lack of commitment, and no outside power could make a deal stick","International system","Signals between states and the lack of an authority above them are third-level factors."]
    ]}
   ],
   apply:{intro:"Use the three levels on a real war and on two accounts of it.", tasks:[
     {t:"Explain one war at three levels", how:["Choose a war that has ended. Examples: the Iran–Iraq War, the Second Congo War, or a war in your own region’s history.","Read an encyclopedia entry or a textbook chapter about how it began.","Write the immediate cause (the spark).","Write at least one underlying cause at each level: individual, state and system.","Decide which level you think explains the most, and why."], write:"War… Spark… Individual… State… System… The level I think matters most, and why…"},
     {t:"Compare two accounts of how a war began", how:["Find two short accounts of how the same war began. Ideally, they are written in or about different countries. Use two encyclopedias, two school textbooks or two museum websites.","Note which causes each account stresses and which level they belong to.","Note who each account treats as responsible, and which names it uses for places.","Write down one thing each account leaves out."], write:"War… Account 1: causes, level, who is blamed, names used… Account 2: the same… What each leaves out…"}
   ], proof:"Notes that explain one war at three levels, with the level you think matters most. A comparison of two accounts of how a war began."},
   read:[
     {book:"ospol", where:"Chapter 14 “International Relations”, section 14.4 “Using Levels of Analysis to Understand Conflict”", note:"Read it after this lesson: it walks through the levels again, using the Cuban Missile Crisis."}
   ]
  },
  /* ===================== LESSON 5 · Why talks fail: the bargaining puzzle and civil wars ===================== */
  {id:"e2u24-l8", title:"Why talks fail: the bargaining puzzle and civil wars", minutes:85,
   hook:{q:"War destroys lives and wealth on both sides. In a famous 1995 article, the political scientist James Fearon started from this fact and asked a simple question. Which one?", options:["Why do soldiers obey orders?","If war is so costly, why don’t the sides agree on a deal instead?","Which kind of army usually wins?","Do democracies win more wars than dictatorships?"], answer:1, reveal:"**If war is so costly, why don’t the sides agree on a deal instead?** Fearon showed that there is almost always a deal both sides should prefer to fighting. So when war happens, something has stopped them from finding or trusting that deal. This lesson works through his answer with numbers, then asks why civil wars start."},
   goals:[
     "Work out a bargaining range from each side’s expected result and the cost of war",
     "Explain Fearon’s three reasons why talks fail, with an example of each",
     "Explain why commitment problems make civil wars hard to end, and how outside guarantees help",
     "Compare three explanations of civil war: opportunity, state weakness and grievance"
   ],
   learn:[
    {h:"The bargaining puzzle", body:[
      {lead:"Two siblings are fighting over an inheritance. A court case would cost both of them large legal fees."},
      "Suppose both siblings can roughly guess what a judge would decide. Then there is a settlement they should both prefer to going to court: split it the way the judge would, and keep the fees. Going to court only makes sense if something stops them from agreeing.",
      "War works the same way, only with far higher costs. In “Rationalist Explanations for War” (1995), James Fearon argued that war’s costs create a **bargaining range**: a set of deals that both sides prefer to fighting. Here is how to find it with numbers.",
      {fig:'<svg viewBox="0 0 340 250"><text x="170" y="18" text-anchor="middle">Dividing a disputed territory</text><text class="s" x="170" y="36" text-anchor="middle">share that State A gets</text><path class="d-ink" d="M30 120 H310" stroke-width="2"/><path class="d-ink" d="M30 112 V128 M310 112 V128" stroke-width="2"/><text class="s" x="30" y="146" text-anchor="middle">0%</text><text class="s" x="310" y="146" text-anchor="middle">100%</text><rect class="d-sage" x="170" y="108" width="56" height="24" stroke-width="1.5"/><path class="d-rose" d="M198 64 V108" stroke-width="2" stroke-dasharray="4 3"/><text x="198" y="56" text-anchor="middle">War: A expects 60%</text><text class="s" x="170" y="146" text-anchor="middle">50%</text><text class="s" x="226" y="146" text-anchor="middle">70%</text><text class="s" x="170" y="174" text-anchor="middle">War costs each side the equivalent of 10%,</text><text class="s" x="170" y="192" text-anchor="middle">so A accepts any deal from 50% and</text><text class="s" x="170" y="210" text-anchor="middle">B accepts any deal up to 70% for A.</text><text x="170" y="238" text-anchor="middle">Green zone: deals both prefer to war</text></svg>', alt:"A line from 0 to 100 percent shows State A’s share of a disputed territory. A dashed marker at 60 percent shows what A expects to win by war. War costs each side the equivalent of 10 percent. A green zone from 50 to 70 percent shows the deals both sides prefer to fighting.", cap:"Because war is costly, there is a range of deals better for both sides than fighting."},
      {ex:"A expects to win 60% of the territory by war. B expects the other 40%.\nWar costs each side the equivalent of 10%.\nA’s value of war: 60 − 10 = 50. So A accepts any deal that gives it 50% or more.\nB’s value of war: 40 − 10 = 30. So B accepts any deal that leaves it 30% or more, which means A gets 70% or less.\nBargaining range for A’s share: 50% to 70%.", label:"Example: finding the bargaining range", mono:true},
      {h:"Your turn 1"},
      "Now an invented case with new numbers. A expects to win 70% of a disputed area by war, and B expects 30%. War costs each side the equivalent of 15%. In your notes, work out the lowest share A would accept, the highest share B would allow A, and the bargaining range. The answer is at the start of the next part."
    ]},
    {h:"Three reasons deals fail", body:[
      "**Answer to Your turn 1.** A’s value of war is 70 − 15 = **55**, so A accepts 55% or more. B’s value of war is 30 − 15 = 15, so B accepts any deal that leaves it 15% or more. That means A may get up to **85%**. The bargaining range is **55% to 85%**. Higher costs make the range wider.",
      "So why do wars happen? Fearon gave three main answers:",
      {ol:[
        "**Private information and bluffing.** Each side knows its own strength and resolve better than its rival does. And it has reasons to exaggerate both. If they misjudge each other, they can’t agree on where the deal lies.",
        "**Commitment problems.** A side may fear that any promise made today will be broken tomorrow. For example, a declining power may fight now rather than face a stronger rival later.",
        "**Issues that can’t be divided**, or that people treat as indivisible (impossible to split), such as a sacred site. Fearon thought this rarer than the first two."
      ]},
      {tip:"Notice the logic: this model doesn’t assume leaders are mad or evil. It shows how even careful, rational actors can end up at war. And it points to cures: share information, build guarantees, find creative ways to divide what seems indivisible."}
    ]},
    {h:"Commitment problems in civil wars", body:[
      "Commitment problems are especially hard in civil wars. A peace deal usually asks rebels to hand in their weapons. But once they are disarmed, what stops the government from breaking its promises?",
      "The political scientist Barbara Walter studied how civil wars end. She showed that outside guarantees help to solve this problem. A third party, such as a UN mission or a regional organization, can watch both sides and make cheating costly. Power-sharing, where former enemies get seats in government or the army, can also give rebels a reason to trust the deal.",
      {ex:"Invented case: rebels and a government agree on a peace deal.\nWithout guarantees: the rebels fear arrest once they disarm, so they keep their weapons. The war goes on.\nWith guarantees: a UN mission watches the handover of weapons, and the rebels get seats in parliament. Each side can check the other, so disarming is less risky.", label:"Example: why a guarantee helps"},
      {h:"Your turn 2"},
      "In your notes, name which of Fearon’s three reasons fits each invented case best. The answers are at the start of the next part.",
      {ol:[
        "Both sides claim a mountain shrine as the holiest place of their faith, and neither will share it.",
        "Each army tells the other it has secret new weapons. Neither believes the other, and talks collapse.",
        "A government offers rebels an amnesty if they disarm, but the rebels remember an amnesty that was broken ten years ago."
      ]}
    ]},
    {h:"Why civil wars start", body:[
      "**Answer to Your turn 2.** (1) An **indivisible issue**: both treat the shrine as impossible to share. (2) **Private information and bluffing**: neither side can check the other’s real strength. (3) A **commitment problem**: the rebels can’t trust a promise that the government could break once they have no weapons.",
      "Most wars today are fought inside countries, so researchers have asked what makes civil war likely. Three answers stand out, and they disagree in useful ways:",
      {table:[
        ["Explanation","Main idea","Who argued it"],
        ["Opportunity (“greed”)","Rebellion happens where it is possible and can pay for itself, for example through diamonds, drugs or minerals","Paul Collier and Anke Hoeffler (2004)"],
        ["State weakness","Insurgency (armed rebellion) grows where governments are poor, weak and far away, especially in rough terrain. Ethnic diversity alone predicts little","James Fearon and David Laitin (2003)"],
        ["Grievance and exclusion","Groups shut out of power or much poorer than others are more likely to fight","Lars-Erik Cederman, Kristian Skrede Gleditsch and Halvard Buhaug (2013). They built on Frances Stewart’s idea of inequality between groups"]
      ]}
    ]},
    {h:"Reasons and means", body:[
      "These views can be combined: grievances give people reasons to fight, while opportunity and weak states make fighting possible. Natural resources are a clear example. Diamonds helped fund rebels in Sierra Leone’s civil war (1991–2002). This led to the Kimberley Process, a certification scheme for rough diamonds launched in 2003.",
      {warn:"Be careful with “ancient hatreds” explanations. Research generally finds that ethnic or religious difference on its own predicts civil war poorly. Politics usually drives conflicts: exclusion, fear, competition for power and leaders who mobilize identity."},
      {h:"Your turn 3"},
      "Compare two views on one invented case. A rebel group fights in a remote region that has rich gold mines. People there have no ministers in the national government and earn far less than people in the capital. In your notes, write 3–4 sentences: what the opportunity view would stress, what the grievance view would stress, and how the two could fit together. A model answer is at the start of the next part."
    ]},
    {h:"Putting it together", body:[
      "**Answer to Your turn 3 (a model).** The opportunity view would stress the gold mines: they can pay for weapons and fighters, and the remote region is hard for the army to control. The grievance view would stress exclusion and inequality: the region has no voice in government and is much poorer than the capital. The two fit together. Exclusion gives people reasons to fight, and gold and weak state control make fighting possible.",
      "The bargaining model and the civil war research answer different questions. The bargaining model asks why a costly fight wasn’t avoided by a deal. Civil war research asks which places are most at risk in the first place. Both point to things that can be changed: information, guarantees, inclusion and state capacity.",
      {table:[
        ["Question","Where the answer comes from"],
        ["Why didn’t they make a deal?","Fearon: private information, commitment problems, indivisible issues"],
        ["Why does civil war start here and not there?","Opportunity, state weakness, grievance"],
        ["How can a war end and stay ended?","Guarantees, power-sharing, inclusion (Walter and others)"]
      ]},
      {key:"War is costly for both sides, so a war usually means that something blocked a deal: missing information, broken trust or an issue treated as impossible to share."}
    ]}
   ],
   try:[
    {id:"e2u24-l8-x1", after:0, type:"number", q:"In an invented dispute, State A expects to win 55% of a territory by war. War would cost each side the equivalent of 8%. What is the lowest share A should accept in a deal?", answer:47, tol:0, unit:"%", why:"A’s value of war is its expected share minus its cost: 55 − 8 = 47. Any deal that gives A 47% or more is at least as good for A as fighting.", wrongs:[
      {v:63, why:"You added the cost. War costs A something, so A’s value of fighting is lower than 55%: subtract the 8."},
      {v:55, why:"That is what A expects from war before costs. Because war is costly, A should accept a little less: 55 − 8."},
      {v:37, why:"That is B’s value of war (45 − 8). The question asks about A."}
    ], hint2:"A’s value of war = what A expects to win − what war costs A."},
    {id:"e2u24-l2-x3", after:1, type:"mcq", q:"According to the bargaining model, why might two rational governments fight even though war is costly for both? Choose all that apply.", options:[
      {t:"Each knows things about its own strength that the other doesn’t, and has reasons to bluff", ok:true, why:"Private information, plus incentives to misrepresent it, is the first of Fearon’s explanations."},
      {t:"One side fears the other will break any deal once it becomes stronger", ok:true, why:"That is a commitment problem, the second explanation."},
      {t:"The issue is treated as impossible to divide, like a sacred site", ok:true, why:"Indivisible issues are the third explanation, though Fearon thought them rarer."},
      {t:"War is usually cheaper than any negotiated deal", why:"The model starts from the opposite: war is costly, which is exactly why a deal both prefer should exist."},
      {t:"Leaders who start wars are always irrational", why:"The point of the model is that war can happen even between rational actors. It doesn’t rely on madness."}
    ]},
    {id:"e2u24-l2-x7", after:1, type:"explain", q:"Two states dispute an island. Both know that a war would be very costly and could roughly guess who would win. Explain, using Fearon’s bargaining model, why they might still go to war.", size:"4–5 sentences", model:"James Fearon started from the fact that war destroys lives and wealth, so in theory both sides should prefer a deal that reflects the likely result. He identified reasons why they fail to find one. Private information: each side knows its own strength and resolve better than its rival does, and has reasons to bluff, so they can misjudge each other. Commitment problems: a side may fear that a promise made today will be broken tomorrow, especially if power is shifting. And some issues, such as a sacred site, are treated as indivisible. The model doesn’t assume leaders are mad or evil.", points:["Explains that war’s costs mean a deal should exist in theory", "Explains private information and bluffing", "Explains commitment problems", "Notes that the model treats leaders as rational, or mentions indivisible issues"]},
    {id:"e2u24-l2-x4", after:2, type:"mcq", q:"After years of civil war, a peace deal asks rebels to hand in their weapons. Their leaders refuse, saying the government could simply arrest them once they are disarmed. Which idea best describes their worry?", options:[
      {t:"A commitment problem", ok:true, why:"Yes. The government can’t credibly promise to keep the deal once the rebels have lost their power to resist. Outside guarantees, such as peacekeepers, are one solution."},
      {t:"Groupthink", why:"Groupthink is about a decision-making group silencing doubts. The rebels’ fear here is about whether promises can be trusted."},
      {t:"The democratic peace", why:"The democratic peace is about democracies rarely fighting each other. It doesn’t describe this situation."},
      {t:"Diversionary war", why:"Diversionary war is when leaders start foreign conflicts to distract from trouble at home. Nothing here involves distraction."}
    ]},
    {id:"e2u24-l2-x6", after:4, type:"match", q:"Match each thinker to the explanation of war they are known for.", pairs:[
      ["Thucydides","Fear caused by a rival’s growing power","He explained the Peloponnesian War by Athens’ rise and the fear it caused in Sparta."],
      ["Robert Jervis","Leaders’ misperceptions of each other","His 1976 book showed how leaders misread rivals’ intentions."],
      ["James Fearon","Bargaining failures: private information, commitment problems, indivisible issues","His 1995 article asked why rational states fail to find a deal."],
      ["Paul Collier and Anke Hoeffler","Rebellion where it is feasible and can pay for itself","Their work stressed opportunity factors such as lootable resources."],
      ["A. F. K. Organski","Power transition: war when a challenger nears the leading power","He set out power transition theory in 1958."]
    ]}
   ],
   apply:{intro:"Try this lesson’s ideas on an everyday dispute and on a real civil war.", tasks:[
     {t:"Find the bargaining range in an everyday dispute", how:["Think of a negotiation you have seen or been part of: haggling over a price, sharing chores, a dispute between neighbors.","What would “fighting” have cost each side (time, money, friendship)?","Was there a deal both sides preferred? Did they find it?","If not, was it private information, a commitment problem or something treated as indivisible?"], write:"The dispute… Costs of fighting… The possible deal… What got in the way…"},
     {t:"Test the three explanations on one civil war", how:["Choose a civil war that has ended, and read its entry in the UCDP Conflict Encyclopedia (ucdp.uu.se) or an encyclopedia.","Look for signs of each view. Opportunity: resources, rough land. State weakness: a poor, distant government. Grievance: groups left out, or much poorer than others.","Note what helped the war end, if it ended: a guarantee, power-sharing, a mediator.","Write which explanation fits your case best, and what it leaves out."], write:"Civil war… Opportunity… State weakness… Grievance… What helped it end… Best fit, and what it leaves out…"}
   ], proof:"One everyday dispute analyzed with the bargaining model. One civil war checked against the three explanations."},
   read:[
     {book:"eir", where:"Chapter 17 “Managing Global Security Beyond ‘Pax Americana’” (Harvey M. Sapolsky)", note:"For going further: a system-level view of how the United States’ dominant role since 1945 has shaped global security."}
   ]
  },
  /* ===================== LESSON 6 · Deterrence and nuclear weapons ===================== */
  {id:"e2u24-l3", title:"Deterrence and nuclear weapons", minutes:90,
   hook:{q:"SIPRI is a peace research institute in Stockholm. How many states had nuclear weapons in January 2026, by its count?", options:["5","7","9","12"], answer:2, reveal:"**Nine.** The Non-Proliferation Treaty recognizes five: the United States, Russia, the United Kingdom, France and China. India, Pakistan, North Korea and Israel also have them; Israel neither confirms nor denies it. This lesson explains how threats can prevent attacks, how states have tried to limit nuclear weapons, how to read the numbers, and why attacks through computer networks are hard to deter."},
   goals:[
     "Explain deterrence and its three needs, and tell deterrence from compellence",
     "Explain second-strike capability and mutually assured destruction",
     "Describe arms races and the main arms control treaties, and their status in 2026",
     "Explain the NPT’s three-part bargain, and read nuclear figures with their base",
     "Explain why cyber attacks are hard to deter"
   ],
   learn:[
    {h:"Deterrence: preventing an attack with a threat", body:[
      {lead:"A “Beware of the dog” sign works if the burglar believes there is a dog, believes it bites, and can read the sign."},
      "[[security-studies|Security studies]] is the branch of IR that asks how states and people stay safe. For most of the 20th century, it focused on one question: how can a state protect itself from attack by other states? (In 1952 the scholar Arnold Wolfers called national security “an ambiguous symbol”, because it can mean very different things to different people. Lesson 7 returns to that idea.)",
      "One answer is [[deterrence]]: preventing an attack by threatening costs the attacker won’t accept. It needs three things. **Capability**: the means to carry out the threat and make it hurt. **Credibility**: the other side must believe you would. **Communication**: they must know about the threat.",
      "The economist Thomas Schelling, in *Arms and Influence* (1966), contrasted deterrence (“don’t do this”) with **compellence** (“stop doing this, or else”). Compellence is usually harder, because the other side must visibly back down.",
      {ex:"Invented threats:\n“If you cross this river, we will fight.” Deterrence: it tries to prevent an action.\n“Leave our island by Friday, or we will strike.” Compellence: it tries to make the other side stop.\nA government threatens to fight, but its own minister says on TV that it never would. The threat lacks credibility.", label:"Example: reading threats"},
      {h:"Your turn 1"},
      "In your notes, write **deterrence** or **compellence** for each invented threat. Then write which of the three needs (capability, credibility, communication) is weakest in it. The answers are at the start of the next part.",
      {ol:[
        "“If you attack our ally, we will respond.” But the rival has never heard this threat, because it was made only in a secret meeting.",
        "“Withdraw your ships from our waters, or we will sink them.” The country making the threat has no navy.",
        "“Don’t test that missile, or we will cut all trade.” The rival has heard the threat and believes it. But trade between the two is so tiny that cutting it would hardly hurt the rival."
      ]}
    ]},
    {h:"Nuclear deterrence", body:[
      "**Answer to Your turn 1.** (1) **Deterrence**, with weak **communication**: a threat the rival never hears can’t deter it. (2) **Compellence**, with weak **capability**: with no navy, the threat can’t be carried out. (3) **Deterrence**, with weak **capability**: the threat is heard and believed, but cutting tiny trade costs the rival little. The threatener lacks the means to make it hurt.",
      "With nuclear weapons, deterrence came to rest on **second-strike capability**: the ability to strike back even after being attacked. When both superpowers had it, any nuclear war would destroy both. This condition was nicknamed [[mutually-assured-destruction|mutually assured destruction]] (MAD).",
      "You studied the Cuban Missile Crisis of October 1962 in Unit 22. In short: Soviet nuclear missiles were found in Cuba, and the United States imposed a naval “quarantine”. The crisis ended when the Soviet Union agreed to remove the missiles. The United States promised not to invade Cuba and secretly agreed to remove its own missiles from Turkey. Cuba’s leaders were not part of the final deal. Afterwards the two powers set up a direct “hotline” (1963) so leaders could talk in a crisis.",
      {tip:"Realists often read the crisis as deterrence working. Others stress luck, misperception and near-accidents during those thirteen days. Both readings use the same facts."}
    ]},
    {h:"Arms races and arms control", body:[
      "An [[arms-race|arms race]] is a spiral in which rivals keep building up their forces in response to each other. It is the [[security-dilemma|security dilemma]] in motion. Before 1914, Britain and Germany raced to build battleships. During the Cold War, the United States and the Soviet Union built tens of thousands of nuclear warheads.",
      "**Arms control** tries to slow or limit such races by agreement. **Disarmament** aims to reduce weapons or remove them altogether. Some milestones:",
      {list:[
        "**1963:** the Partial Test Ban Treaty banned nuclear tests in the atmosphere, in space and under water.",
        "**1987:** the INF Treaty between the United States and the Soviet Union removed a whole class of ground-launched missiles. The United States withdrew in 2019 and accused Russia of breaking it. Russia denied this.",
        "**2010:** New START limited US and Russian deployed strategic warheads. It expired on February 5, 2026, without a replacement."
      ]},
      "After New START ended, Russia said it would keep to the treaty’s central limits for as long as the United States did. At the time of writing, no new agreement had been signed. For the first time in decades, no treaty limits the two largest nuclear arsenals.",
      {tip:"This lesson names many treaties and scholars. For the agreements, remember **what each one does**; you don’t need their exact dates. The scholars’ names are there in case you want to read further."}
    ]},
    {h:"Nuclear weapons and the NPT bargain", body:[
      "[[nuclear-proliferation|Nuclear proliferation]] means the spread of nuclear weapons to more states (or to armed groups). The main barrier is the [[non-proliferation-treaty|Treaty on the Non-Proliferation of Nuclear Weapons]] (NPT). It opened for signature in 1968, has been in force since 1970 and was extended indefinitely in 1995. With 191 states parties, it is one of the most widely joined arms treaties. It rests on a three-part bargain:",
      {fig:'<svg viewBox="0 0 340 292"><path class="d-gold" d="M20 70 L170 14 L320 70 Z" stroke-width="2"/><text x="170" y="52" text-anchor="middle">The NPT bargain</text><text class="s" x="170" y="66" text-anchor="middle">signed 1968, in force 1970</text><rect class="d-lup" x="24" y="82" width="92" height="130" rx="6" stroke-width="2"/><text x="70" y="104" text-anchor="middle">Non-</text><text x="70" y="120" text-anchor="middle">proliferation</text><text class="s" x="70" y="146" text-anchor="middle">States without</text><text class="s" x="70" y="162" text-anchor="middle">weapons don’t</text><text class="s" x="70" y="178" text-anchor="middle">get them;</text><text class="s" x="70" y="194" text-anchor="middle">IAEA checks</text><rect class="d-rose" x="124" y="82" width="92" height="130" rx="6" stroke-width="2"/><text x="170" y="104" text-anchor="middle">Disarma-</text><text x="170" y="120" text-anchor="middle">ment</text><text class="s" x="170" y="146" text-anchor="middle">All parties</text><text class="s" x="170" y="162" text-anchor="middle">negotiate in</text><text class="s" x="170" y="178" text-anchor="middle">good faith</text><text class="s" x="170" y="194" text-anchor="middle">(Article VI)</text><rect class="d-sage" x="224" y="82" width="92" height="130" rx="6" stroke-width="2"/><text x="270" y="104" text-anchor="middle">Peaceful</text><text x="270" y="120" text-anchor="middle">use</text><text class="s" x="270" y="146" text-anchor="middle">Nuclear energy</text><text class="s" x="270" y="162" text-anchor="middle">and science</text><text class="s" x="270" y="178" text-anchor="middle">for all</text><text class="s" x="270" y="194" text-anchor="middle">parties</text><rect class="d-panel" x="14" y="222" width="312" height="62" rx="6" stroke-width="2"/><text class="s" x="170" y="244" text-anchor="middle">191 parties. Never joined: India, Israel,</text><text class="s" x="170" y="262" text-anchor="middle">Pakistan. North Korea announced its</text><text class="s" x="170" y="278" text-anchor="middle">withdrawal in 2003.</text></svg>', alt:"A temple-like diagram of the NPT bargain, signed 1968 and in force 1970. There are three pillars. Non-proliferation: states without weapons don’t get them, and the IAEA checks. Disarmament: all parties negotiate in good faith (Article VI). Peaceful use: nuclear energy and science for all parties. The base notes 191 parties. India, Israel and Pakistan never joined. North Korea announced its withdrawal in 2003.", cap:"The NPT’s three pillars. Many non-nuclear states argue the disarmament pillar has been neglected."},
      "The treaty recognizes five **nuclear-weapon states**, those that had tested a weapon before January 1, 1967. They are the United States, the Soviet Union (now Russia), the United Kingdom, France and China. The International Atomic Energy Agency (IAEA) checks that other parties don’t turn nuclear material into weapons.",
      "Parties meet every five years to review the treaty. The 2026 Review Conference in New York ended on May 22 without an agreed final document, the third in a row to do so. Disputes, mainly between the United States and Iran, and over the war in Ukraine, blocked agreement.",
      "Proliferation is not a one-way street. South Africa built nuclear weapons and then dismantled them around 1990–91, before joining the NPT. Belarus, Kazakhstan and Ukraine handed over Soviet weapons left on their territory in the 1990s. Whole regions have declared themselves **nuclear-weapon-free zones**, from Latin America and the Caribbean (the Treaty of Tlatelolco, 1967) to Africa (1996) and Central Asia (2006). The Treaty on the Prohibition of Nuclear Weapons (adopted 2017, in force 2021) bans them outright. None of the nine nuclear-armed states has joined it."
    ]},
    {h:"Reading nuclear numbers", body:[
      "SIPRI publishes the most widely quoted estimates. For January 2026 it estimated:",
      {list:[
        "about **12,187** warheads in total in the world;",
        "about **9,745** of them in military **stockpiles**, ready for possible use (the rest were retired and waiting to be taken apart);",
        "about **4,012** **deployed**, which means placed on missiles or at bases with operational forces."
      ]},
      "SIPRI also said that Russia and the United States together held around **83% of all stockpiled warheads**. Every share has a **base**: the whole it is a share of. Here the base is the 9,745 stockpiled warheads, not the 12,187 total. A share of the total gives a higher number, because the retired warheads also mostly belong to Russia and the United States. So a report that gives a different percentage may simply use a different base. Always check which one.",
      {ex:"Share = part ÷ base × 100\nBase 1: stockpiled warheads (9,745). SIPRI: Russia and the US hold about 83%.\nBase 2: all warheads (12,187). SIPRI’s Yearbook chapter: almost 86%.\nSame warheads, different base, different percentage.", label:"Example: the base matters", mono:true},
      {h:"Your turn 2"},
      "What share of the stockpiled warheads were deployed in January 2026? Use a calculator or the practice sheet, and round to one decimal place. If the sheet isn’t empty, tap **Clear the sheet** twice. In A1 type `4012`. In A2 type `9745`. In A3 type `=A1/A2*100`. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: deployed share of the stockpile (practice sheet)"},
      {warn:"Warhead numbers are estimates built from public information. SIPRI notes that the end of New START also ended the official data the two states used to exchange. Always cite the source and the date (“SIPRI, January 2026”)."}
    ]},
    {h:"Cyber: hard to deter", body:[
      "**Answer to Your turn 2.** 4,012 ÷ 9,745 × 100 = 41.17…, so about **41.2%** of stockpiled warheads were deployed. The base is the stockpile. If you used the total of 12,187 instead, you would get about 32.9%: a different question with a different answer.",
      "States and other groups now also compete through computer networks: spying, stealing data, disrupting power grids and spreading [[disinformation]]. [[cyber-conflict|Cyber conflict]] is hard to deter, for three reasons:",
      {list:[
        "**Attribution:** it can take months to show convincingly who was behind an attack. Attackers also route through other countries’ machines.",
        "**Below the threshold:** most cyber operations cause disruption but no deaths. So it is unclear when, if ever, they count as an armed attack under the UN Charter.",
        "**Spillover:** malicious software built for one target can spread worldwide and hit hospitals and businesses. One example is [[ransomware|ransomware]], which locks a victim’s files until a payment is made."
      ]},
      "International responses include UN expert groups. Their 2015 report set out voluntary norms. One example: in peacetime, states should not deliberately damage critical infrastructure that serves the public. Another response is the *Tallinn Manual* (2013, second edition 2017). In it, legal experts set out how they believe existing international law applies to cyber operations. It is an expert study, not a treaty.",
      {h:"Your turn 3"},
      "In your notes, write 3–4 sentences: why is an attack on a hospital’s computers harder to deter than a missile attack? Check your answer against this list. (1) You use at least two of the three needs of deterrence. (2) You mention attribution. (3) You mention the threshold of armed attack. A model answer is at the start of the next part."
    ]},
    {h:"Two views on nuclear weapons", body:[
      "**Answer to Your turn 3 (a model).** Deterrence needs a credible threat, communicated to the right actor. After a cyber attack on a hospital, it may take months to show who did it, so the victim doesn’t know whom to punish. That weakens credibility. A missile attack is easy to trace and is clearly an armed attack. A cyber attack may cause no deaths, so it is unclear whether a strong response would even be lawful.",
      "Scholars disagree about what nuclear weapons do to the risk of war. Kenneth Waltz argued that their spread could make war less likely, because nobody dares attack a nuclear state. Scott Sagan replied that real organizations make mistakes. In his view, more nuclear states mean more chances of accidents and unauthorized use. Their debate was published as *The Spread of Nuclear Weapons* (1995).",
      "Others point to a **nuclear taboo**. The political scientist Nina Tannenwald argued that a strong norm against use helps explain why nuclear weapons have not been used in war since 1945. In her view, deterrence alone doesn’t explain it.",
      {key:"Deterrence rests on capability, credibility and communication. Arms control tries to make it safer and cheaper. Both depend on trust that can be checked."}
    ]}
   ],
   try:[
    {id:"e2u24-l3-x9", after:0, type:"sort", q:"Is each invented threat deterrence or compellence?", buckets:["Deterrence","Compellence"], items:[
      {t:"“If your army crosses the border, we will strike back.”", b:0, why:"It tries to prevent an action that hasn’t happened: deterrence."},
      {t:"“Release our sailors by Monday, or we will blockade your ports.”", b:1, why:"It tries to make the other side stop or undo something: compellence."},
      {t:"“Any attack on our ally will be treated as an attack on us.”", b:0, why:"An alliance promise tries to prevent an attack: deterrence."},
      {t:"“Withdraw your troops from the island, or face sanctions.”", b:1, why:"It demands that the other side reverse an action already taken: compellence."}
    ]},
    {id:"e2u24-l3-x2", after:0, type:"mcq", q:"Country A warns Country B: “If you attack our ally, we will respond with force.” Which change would most weaken this deterrent threat?", options:[
      {t:"Country A’s leaders say in public that they would never actually risk war for that ally", ok:true, why:"Right. Deterrence needs credibility. If B believes A won’t carry out the threat, the threat deters nothing, however strong A’s forces are."},
      {t:"Country A repeats the warning in a televised speech", why:"Repeating the threat publicly usually makes communication and credibility stronger. Backing down would then be embarrassing."},
      {t:"Country A stations some troops in the ally’s territory", why:"Troops on the ground are a classic way to make a threat more credible: an attack would hit A’s own forces too."},
      {t:"Country B learns exactly how strong Country A’s armed forces are", why:"If A is strong, B knowing this supports deterrence, because capability has been communicated."}
    ]},
    {id:"e2u24-l3-x3", after:3, type:"match", q:"Match each agreement to what it does.", pairs:[
      ["Non-Proliferation Treaty (1968)","A bargain: no new nuclear-armed states, disarmament talks, peaceful nuclear use for all","The NPT’s three pillars."],
      ["Partial Test Ban Treaty (1963)","Bans nuclear tests in the atmosphere, in space and under water","It was one of the first arms control steps after the Cuban Missile Crisis."],
      ["INF Treaty (1987)","Removed a class of US and Soviet ground-launched missiles","It ended in 2019 after the US withdrew."],
      ["Treaty of Tlatelolco (1967)","Makes Latin America and the Caribbean a nuclear-weapon-free zone","It created the first such zone in a populated region."],
      ["Treaty on the Prohibition of Nuclear Weapons (2017)","Bans nuclear weapons outright for its parties","None of the nine nuclear-armed states has joined it."]
    ]},
    {id:"e2u24-l3-x6", after:4, type:"number", q:"SIPRI estimated that in January 2026 there were about 12,187 nuclear warheads in the world. About 9,745 of them were in military stockpiles. The rest were retired and waiting to be taken apart. What percentage were in military stockpiles? Round to a whole number.", answer:80, tol:1, unit:"%", why:"9,745 ÷ 12,187 = 0.7996, and 0.7996 × 100 ≈ 80%. The other 20% or so were retired warheads awaiting dismantlement.", wrongs:[
      {v:20, tol:1, why:"That is the share of retired warheads (100 − 80). The question asks about those in military stockpiles."},
      {v:125, tol:2, why:"That divides the total by the stockpile (12,187 ÷ 9,745 ≈ 1.25). Put the part on top: 9,745 ÷ 12,187."},
      {v:0.8, tol:0.02, why:"You divided correctly but didn’t multiply by 100 to turn 0.80 into a percentage."}
    ]},
    {id:"e2u24-l3-x8", after:4, type:"mcq", q:"One article says Russia and the United States hold “around 83%” of nuclear warheads. Another gives a higher share. Both cite SIPRI’s 2026 figures. What is the most likely explanation?", options:[
      {t:"They use different bases: stockpiled warheads in one, all warheads in the other", ok:true, why:"Right. SIPRI’s 83% is a share of stockpiled warheads. The total includes retired warheads, which also mostly belong to the two states, so a share of the total comes out higher."},
      {t:"One of the articles must have made up its number", why:"Both can be correct. A share depends on its base, so check what each one divides by."},
      {t:"The two states built many new warheads in the short time between the two articles appearing", why:"Both use the same January 2026 figures. The difference comes from the base, not from new warheads."},
      {t:"Percentages can’t be compared at all", why:"They can, when they share a base. That is why you check the base first."}
    ]}
   ],
   apply:{intro:"Read nuclear agreements and numbers in their own words.", tasks:[
     {t:"Read the core of the NPT yourself", how:["Find the NPT text on the UN Office for Disarmament Affairs (UNODA) or IAEA website (search “NPT treaty text”). It is short.","Read Articles I, II, IV and VI.","Summarize each article in one plain sentence.","Note which article non-nuclear states mean when they say the treaty’s bargain is unbalanced."], write:"Article I says… Article II says… Article IV says… Article VI says… The article behind the complaint…"},
     {t:"Find SIPRI’s latest figures and their base", how:["Open sipri.org and search for “world nuclear forces” to find the latest Yearbook summary.","Note the total, the stockpile and the deployed figures, and the date they refer to.","Pick one country and work out its share of the stockpile on the practice sheet: its stockpile in A1, the world stockpile in A2, `=A1/A2*100` in A3.","Write one sentence that gives the share with its base, source and date."], write:"Date of the figures… Total… Stockpile… Deployed… Country and its share… My sentence with base, source and date…"}
   ], proof:"A plain-language summary of four NPT articles. One country’s share of the world stockpile, written with its base, source and date."},
   read:[
     {book:"ospol", where:"Chapter 14 “International Relations”, section 14.1 “What Is Power, and How Do We Measure It?”", note:"Gentle background on military power and deterrence."}
   ]
  },
  /* ===================== LESSON 7 · Security for whom? ===================== */
  {id:"e2u24-l9", title:"Security for whom? People, threats and labels", minutes:85,
   hook:{q:"In 1994 a UN report said security should be about people rather than territories. Which dangers did it count as security threats?", options:["Only invasion by another state","Hunger, disease and violence in daily life, as well as war","Only nuclear war","Only terrorism"], answer:1, reveal:"**Hunger, disease and violence in daily life, as well as war.** The UN Development Programme’s 1994 report argued that for most people, the daily threats are not foreign armies. This lesson looks at that wider idea of security. Then it asks who decides that something is a “security” issue at all, and why the word “terrorism” is so hard to define."},
   goals:[
     "Explain how the idea of security has widened from states and armies to people and new threats",
     "Use the seven areas of human security to analyze a case",
     "Analyze a securitizing move: actor, referent object, audience and measures",
     "Explain why there is no agreed definition of terrorism, and report the label with care"
   ],
   learn:[
    {h:"Security for whom, and from what?", body:[
      {lead:"What makes you feel secure? A lock on the door, perhaps. But also a steady income, clean water, a working hospital and the freedom to speak your mind."},
      "Lesson 6 looked at the traditional answer of security studies: the **state** must be safe from **military** threats posed by other states. Since the end of the Cold War, scholars have **widened** that agenda to new threats: disease, climate change, economic collapse, crime. They have also **deepened** it to new things to protect: people, communities, even the planet.",
      {table:[
        ["Question","Traditional view","Widened view"],
        ["Security of whom?","The state","People, groups, societies, the environment"],
        ["From what?","Military attack by other states","Also hunger, disease, violence at home, climate change"],
        ["By what means?","Armed forces, alliances, deterrence","Also development, health systems, rights, cooperation"]
      ]},
      {key:"Each answer to “security of whom, from what?” leads to different policies. That is why the definition matters."}
    ]},
    {h:"Human security: putting people first", body:[
      "In 1994 the UN Development Programme’s *Human Development Report* had the subtitle “New Dimensions of Human Security”. It said security should be about “people rather than territories”, and about “development rather than arms”.",
      "[[human-security|Human security]] is often summed up as **freedom from fear** (from violence) and **freedom from want** (from poverty and need). The report listed seven areas:",
      {table:[
        ["Area","What is protected"],
        ["Economic","A secure income"],
        ["Food","Enough to eat"],
        ["Health","Protection from disease and access to care"],
        ["Environmental","Clean air, water and land"],
        ["Personal","Freedom from violence, including at home"],
        ["Community","Safety of groups and their identities"],
        ["Political","Basic rights, freedom from repression"]
      ]}
    ]},
    {h:"Human security: support and critics", body:[
      "In 2012 the UN General Assembly agreed on a shared meaning (resolution 66/290). Human security, it said, deals with “widespread and cross-cutting challenges to the survival, livelihood and dignity” of people. The idea helped bring about the 1997 treaty that bans landmines aimed at people.",
      "**Critiques:** if everything from hunger to unemployment is “security”, the word may lose meaning and fail to set priorities. Some governments in the [[global-south|Global South]] worry that “protecting people” can justify outside interference. Supporters reply that for most people, the daily threats are hunger, disease and violence, not invasion.",
      {h:"Your turn 1"},
      "Read this invented case. In your notes, name at least three of the seven areas that are at stake, with one fact from the case for each. The answers are at the start of the next part.",
      {ex:"After a flood, a farming district has lost its harvest. Wells are dirty, and cases of cholera are rising. Families have no income until next season. Some young women report being attacked in the crowded shelters.", label:"Your turn 1: the case"}
    ]},
    {h:"Securitization: how issues become “security”", body:[
      "**Answer to Your turn 1.** **Food** (the lost harvest), **health** (cholera from dirty wells), **economic** (no income until next season), **environmental** (dirty water and damaged land) and **personal** (attacks in the shelters). Naming any three with evidence is a good answer.",
      "Why are some problems treated as emergencies and others as ordinary politics? The **Copenhagen School** gave an answer. It was set out especially by Barry Buzan, Ole Wæver and Jaap de Wilde in *Security: A New Framework for Analysis* (1998). In their view, security is partly something we **say**.",
      "[[securitization|Securitization]] happens when an actor presents an issue as an existential threat (a threat to survival). If an audience then accepts that extraordinary measures are justified, the issue is securitized.",
      {fig:'<svg viewBox="0 0 340 346"><defs><marker id="e2u24-l3-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="40" y="8" width="260" height="56" rx="8" stroke-width="2"/><text x="170" y="31" text-anchor="middle">1. Securitizing actor</text><text class="s" x="170" y="51" text-anchor="middle">a leader, agency or movement</text><path class="d-ink" d="M170 64 V86" stroke-width="2" marker-end="url(#e2u24-l3-ar)"/><rect class="d-gold" x="40" y="90" width="260" height="56" rx="8" stroke-width="2"/><text x="170" y="113" text-anchor="middle">2. Speech act</text><text class="s" x="170" y="133" text-anchor="middle">“X threatens our very survival”</text><path class="d-ink" d="M170 146 V168" stroke-width="2" marker-end="url(#e2u24-l3-ar)"/><rect class="d-sage" x="40" y="172" width="260" height="56" rx="8" stroke-width="2"/><text x="170" y="195" text-anchor="middle">3. Audience accepts?</text><text class="s" x="170" y="215" text-anchor="middle">public, parliament, allies</text><path class="d-ink" d="M170 228 V250" stroke-width="2" marker-end="url(#e2u24-l3-ar)"/><rect class="d-rose" x="40" y="254" width="260" height="56" rx="8" stroke-width="2"/><text x="170" y="277" text-anchor="middle">4. Extraordinary measures</text><text class="s" x="170" y="297" text-anchor="middle">emergency powers, secrecy, force</text><text class="s" x="170" y="334" text-anchor="middle">Desecuritization: back to normal politics</text></svg>', alt:"Four boxes joined by arrows, from top to bottom. First, a securitizing actor, such as a leader or an agency. Second, a speech act: X threatens our very survival. Third, the audience, such as the public or parliament, accepts or not. Fourth, extraordinary measures, such as emergency powers or force. A note says desecuritization means going back to normal politics.", cap:"Securitization in four steps. If the audience rejects the claim, the move fails."},
      "Each part has a name. The **referent object** is what is said to be threatened (the nation, the economy, public health). The audience matters: a claim nobody accepts is only a **securitizing move**. In 2000, for example, UN Security Council resolution 1308 treated HIV/AIDS as a possible risk to international stability and security. It was the first Security Council resolution on a health issue.",
      "Securitization can mobilize resources quickly, but it can also suspend normal debate and rights. Wæver argued that it is often better to **desecuritize**: to bring issues back into ordinary politics.",
      {h:"Your turn 2"},
      "Read this invented speech. In your notes, name the securitizing actor, the referent object, the audience and the extraordinary measures. Then say what would show whether the move succeeded. The answers are at the start of the next part.",
      {ex:"The interior minister tells parliament: “Fake news from abroad threatens the survival of our democracy. I ask you to give my ministry the power to shut down any website, without a court order, for one year.”", label:"Your turn 2: the speech"}
    ]},
    {h:"Terrorism: why the definition is contested", body:[
      "**Answer to Your turn 2.** The **actor** is the interior minister. The **referent object** is “our democracy”. The **audience** is parliament (and the public behind it). The **extraordinary measures** are powers to shut websites without a court order. The move succeeds if parliament accepts the claim and grants the powers. If it refuses, it was only a securitizing move.",
      "There is still **no agreed international definition** of [[terrorism]]. A UN committee set up in 1996 began work on a draft comprehensive convention in 2000. States have not yet finished it. Instead, 19 universal legal instruments (1963–2014) each ban specific acts. These include hijacking planes, taking hostages, bombings and financing terrorism.",
      "Why so hard? Two sticking points recur. Should armed struggles for [[self-determination]] or against foreign occupation be excluded? And can a state’s own armed forces commit terrorism? The saying “One person’s terrorist is another’s freedom fighter” captures the problem. Apartheid South Africa officially labeled Nelson Mandela’s ANC terrorist. Mandela himself stayed on a US terrorism watch list until 2008.",
      "Most scholarly definitions share five elements:",
      {list:[
        "**violence or the threat of it**;",
        "a **political, religious or ideological aim**;",
        "deliberate targeting of **civilians or non-combatants**;",
        "the goal of **spreading fear** among a wider audience beyond the immediate victims;",
        "usually, **non-state** perpetrators."
      ]},
      {warn:"Calling an act “terrorism” is itself a political choice with consequences. These include legal powers, sanctions and how a group is treated in peace talks. A careful writer says who uses the label. For example: “a group that the government designates as terrorist”."},
      {h:"Your turn 3"},
      "Rewrite these two invented headlines so that they say who applies the label. Keep the facts. The answers are at the start of the next part.",
      {ol:[
        "“Terrorists attack police post in the north”",
        "“Freedom fighters free 20 prisoners”"
      ]}
    ]},
    {h:"Using these ideas carefully", body:[
      "**Answer to Your turn 3 (models).** (1) “Armed group attacks police post in the north; the government calls it a terrorist attack.” (2) “Armed group frees 20 prisoners; its supporters call it a liberation.” Both versions report what happened and show whose label is used.",
      "Each of this lesson’s ideas has critics, and the critics help you use them well.",
      {list:[
        "**Human security** can be too wide to set priorities. Ask which threats matter most for which people.",
        "**Securitization** focuses on powerful speakers. The scholar Lene Hansen (2000) argued that it overlooks groups who can’t speak publicly about their insecurity, such as many women in conflict.",
        "**Terrorism** labels can be used to silence opponents. They can also be avoided when the attacker is a friend. Treat the label as a claim and ask who makes it."
      ]}
    ]},
    {h:"Terrorism changes with its setting", body:[
      "The historian David Rapoport described modern terrorism as coming in “waves”: anarchist, anti-colonial, New Left and religious. In his account, each wave lasted about a generation. This suggests that terrorism changes with its political setting.",
      {key:"Ask of any security claim: security for whom, from what, who is speaking, and who must accept it?"},
      {tip:"You will meet securitization again in Migration Studies (International Studies, Units 19–22), where it is used to analyze how migration is framed."}
    ]}
   ],
   try:[
    {id:"e2u24-l3-x1", after:2, type:"sort", q:"Is each concern part of the traditional security agenda? Or is it a human security concern, added by the widened view?", buckets:["Traditional security","Human security"], items:[
      {t:"A neighboring state moves tanks to the border.", b:0, why:"A military threat from another state to the state’s territory is the classic traditional concern."},
      {t:"Drought wipes out a region’s harvest and families go hungry.", b:1, why:"Food security is a threat to people’s survival and livelihood. It belongs to the widened, human security agenda."},
      {t:"A rival state tests a new long-range missile.", b:0, why:"A rival’s growing military capability is a traditional state security concern."},
      {t:"Women in a city are afraid to walk home at night because of violence.", b:1, why:"Personal security, freedom from fear in daily life, is one of the UNDP’s seven human security areas."},
      {t:"An epidemic overwhelms hospitals across a country.", b:1, why:"Health security, threats to people’s lives and wellbeing, is part of the human security agenda."},
      {t:"Two alliances compete over a strategic strait.", b:0, why:"Competition between states and alliances over strategic territory is traditional security."}
    ]},
    {id:"e2u24-l9-x1", after:2, type:"mcq", q:"A critic says: “If hunger, unemployment and crime are all ‘security’, the word means nothing.” Which reply do supporters of human security give?", options:[
      {t:"For most people, daily threats to life are hunger, disease and violence", ok:true, why:"Right. Invasion is a rarer threat. Supporters argue that security policy should follow what actually threatens people’s lives."},
      {t:"Human security only covers military threats, so the critic has misunderstood it", why:"Human security covers far more than military threats. That breadth is exactly what the critic objects to."},
      {t:"Human security has replaced state security everywhere", why:"It hasn’t. Human security exists alongside state security; it doesn’t replace it."},
      {t:"The UN has never accepted the idea", why:"The UN General Assembly agreed on a common understanding of it in 2012 (resolution 66/290)."}
    ]},
    {id:"e2u24-l3-x4", after:3, type:"order", q:"Put the steps of a successful securitization in order.", items:[
      {t:"A leader names something the nation values (the referent object)", why:"Securitization starts with something presented as worth protecting."},
      {t:"The leader declares that it faces an existential threat", why:"The speech act frames the issue as a matter of survival."},
      {t:"The leader argues that normal rules must be set aside to deal with it", why:"The claim is that ordinary politics is too slow or too weak for this threat."},
      {t:"The public and parliament accept the claim", why:"Without the audience’s acceptance, it remains only a securitizing move."},
      {t:"Emergency measures are adopted", why:"Extraordinary measures follow once the audience has accepted the threat."}
    ]},
    {id:"e2u24-l3-x7", after:3, type:"explain", q:"A government declares that water shortages are ‘a threat to the nation’s survival’. It asks parliament for emergency powers. Use the Copenhagen School’s idea of securitization to explain what is happening. Also name one risk the theory points to.", size:"4–5 sentences", model:"The Copenhagen School argued that security is partly something we say. Securitization happens when an actor presents an issue as an existential threat and an audience accepts that extraordinary measures are justified. Here the government is the securitizing actor. The nation is the referent object, the thing said to be threatened. If parliament and the public accept the emergency powers, water has been securitized. If they reject the claim, it was only a securitizing move. This can mobilize resources quickly. But it can also suspend normal debate and rights. This is why Wæver argued that it is often better to desecuritize.", points:["Defines securitization as presenting an issue as an existential threat", "Identifies the actor or the referent object in the case", "Explains that the audience must accept it", "Names a risk, such as suspending debate or rights"]},
    {id:"e2u24-l3-x5", after:4, type:"spot", q:"A student’s summary about terrorism. Tap the statements that are inaccurate.", ask:"is inaccurate", parts:[
      {t:"The United Nations adopted a single binding definition of terrorism in 1996.", flag:true, why:"No. A UN committee was set up in 1996, but the comprehensive convention with a general definition has never been finished."},
      " ",
      {t:"Many universal legal instruments instead ban specific acts, such as hijacking and taking hostages.", flag:false, why:"Correct: 19 universal instruments (1963–2014) target specific acts."},
      " ",
      {t:"Most scholarly definitions include deliberate attacks on civilians that are meant to spread fear among a wider audience.", flag:false, why:"Correct: targeting non-combatants and aiming at a wider audience are common elements."},
      " ",
      {t:"States agree that national armed forces can never be accused of terrorism.", flag:true, why:"This is one of the main disagreements, not a point of agreement. Whether state forces can commit terrorism is a key sticking point."},
      " ",
      {t:"The label has legal and political consequences. So careful writers say who applies it.", flag:false, why:"Correct: saying “designated as terrorist by…” is good practice."},
      " ",
      {t:"Nelson Mandela was never on any terrorism list.", flag:true, why:"Inaccurate: apartheid South Africa labeled his ANC as terrorist. He remained on a US watch list until 2008."}
    ]}
   ],
   apply:{intro:"Look at security in your own life and in the news around you. You can do the first task today and the second over a few days, then come back.", tasks:[
     {t:"Map your own security", how:["List five things that make you or your community feel secure, and five that make you feel insecure.","Put each one in one of the seven areas from this lesson.","Then look at one recent news story that your government calls a “security” issue.","Compare: how much do the two lists overlap?"], write:"Secure… Insecure… Areas… The official “security” story… How much they overlap…"},
     {t:"Trace one securitizing move", how:["Find a speech, statement or news report where a leader or organization calls something a threat to national security or survival. Any topic works: disease, drugs, climate, cyber attacks, migration, a rival state.","Name the securitizing actor, the referent object and the audience.","Note what extraordinary measures, if any, are proposed.","Over the next few days, look for signs of whether the audience accepted or resisted the claim."], write:"Who spoke… What is threatened… Who must agree… What they asked for… Did it work, and how I know…"}
   ], proof:"Notes that map your own security onto the seven human security areas. One securitizing move, analyzed step by step."},
   read:[
     {book:"eirt", where:"Chapter 14 “Securitisation Theory” (Clara Eroukhmanoff)", note:"Read it after this lesson: it works through securitization with an example."},
     {book:"eir", where:"Chapter 14 “Transnational Terrorism” (Katherine Brown)", note:"Read it after this lesson: it adds how terrorist groups organize, fund themselves and are countered."}
   ]
  },
  /* ===================== LESSON 8 · Making peace ===================== */
  {id:"e2u24-l4", title:"Making peace: from ceasefire to agreement", minutes:85,
   hook:{q:"In October 2016, voters in Colombia narrowly rejected a peace deal between their government and the FARC guerrillas. What happened next?", options:["The war restarted at full strength","Negotiators revised the deal, signed a new one weeks later, and Congress approved it","The UN imposed the original deal","The FARC took power"], answer:1, reveal:"**Negotiators revised the deal.** They signed a new agreement on November 24, 2016, and Congress approved it. Peace processes are rarely a single signature. This lesson explains two kinds of peace, the tools the UN uses, how mediators help the sides reach a deal, and how both pressure and attraction play a part."},
   goals:[
     "Tell negative peace from positive peace",
     "Name the UN’s tools for peace and the moment each fits",
     "Explain what mediators do, and when a conflict is “ripe” for a settlement",
     "Tell hard power from soft power, and give an example of each in peace talks"
   ],
   learn:[
    {h:"Two kinds of peace", body:[
      {lead:"Think of two neighbors who have stopped shouting at each other but still won’t speak. Now think of two who share tools and look after each other’s children. Both are “at peace”, but not in the same way."},
      "The Norwegian peace researcher Johan Galtung drew this line in 1969. [[negative-peace|Negative peace]] is the absence of direct violence: the guns are silent. [[positive-peace|Positive peace]] is the presence of fair institutions and relationships that remove the reasons for violence.",
      "Galtung also named **structural violence**: harm built into unequal systems, such as poverty or exclusion. No one fires a shot, but people are still harmed. Positive peace means reducing structural violence too.",
      "The difference matters because a ceasefire that leaves the original grievances untouched can collapse. Much of the work in this lesson and the next is about turning negative peace into positive peace.",
      {key:"Ending fighting is the first step toward peace, not the whole of it."},
      {h:"Your turn 1"},
      "In your notes, write **negative peace** or **positive peace** for each invented situation, with one reason. The answers are at the start of the next part.",
      {ol:[
        "A ceasefire has held for a year. Soldiers still face each other across a line, and no talks are planned.",
        "Twenty years after a war, former enemies sit in one parliament, and land disputes go to fair courts.",
        "The fighting stopped, but one region still has no schools, and its people can’t get government jobs."
      ]}
    ]},
    {h:"Three tools, one cycle", body:[
      "**Answer to Your turn 1.** (1) **Negative peace**: no fighting, but nothing has been done about its causes. (2) **Positive peace**: fair institutions handle disputes, so the reasons for violence are shrinking. (3) **Negative peace** only: direct violence has stopped, but structural violence (exclusion) remains.",
      "In *An Agenda for Peace* (1992), UN Secretary-General Boutros Boutros-Ghali set out a vocabulary the UN still uses. Each tool fits a different moment:",
      {fig:'<svg viewBox="0 0 340 368"><defs><marker id="e2u24-l4-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-sage" x="30" y="8" width="280" height="62" rx="8" stroke-width="2"/><text x="170" y="31" text-anchor="middle">Prevention</text><text class="s" x="170" y="51" text-anchor="middle">before violence: early warning, diplomacy</text><path class="d-ink" d="M170 70 V92" stroke-width="2" marker-end="url(#e2u24-l4-ar)"/><rect class="d-gold" x="30" y="96" width="280" height="62" rx="8" stroke-width="2"/><text x="170" y="119" text-anchor="middle">Peacemaking</text><text class="s" x="170" y="139" text-anchor="middle">during conflict: talks and mediation</text><path class="d-ink" d="M170 158 V180" stroke-width="2" marker-end="url(#e2u24-l4-ar)"/><rect class="d-lup" x="30" y="184" width="280" height="62" rx="8" stroke-width="2"/><text x="170" y="207" text-anchor="middle">Peacekeeping</text><text class="s" x="170" y="227" text-anchor="middle">after a ceasefire: monitor, protect</text><path class="d-ink" d="M170 246 V268" stroke-width="2" marker-end="url(#e2u24-l4-ar)"/><rect class="d-rose" x="30" y="272" width="280" height="62" rx="8" stroke-width="2"/><text x="170" y="295" text-anchor="middle">Peacebuilding</text><text class="s" x="170" y="315" text-anchor="middle">for years: institutions, trust, jobs</text><path class="d-ink" d="M310 303 H326 V39 H314" stroke-width="2" marker-end="url(#e2u24-l4-ar)"/><text class="s" x="170" y="358" text-anchor="middle">The loop: good peacebuilding prevents relapse.</text></svg>', alt:"Four boxes joined by arrows, from top to bottom. Prevention, before violence: early warning and diplomacy. Peacemaking, during conflict: talks and mediation. Peacekeeping, after a ceasefire: monitoring and protecting. Peacebuilding, for years afterwards: institutions, trust and jobs. An arrow loops from peacebuilding back up to prevention.", cap:"The stages overlap in practice. Peacekeepers often deploy while talks continue. Peacebuilding starts as early as possible."}
    ]},
    {h:"Who does what", body:[
      "Three of the four stages have their own tools and their own actors:",
      {table:[
        ["Tool","Aim","Typical actors"],
        ["[[peacemaking|Peacemaking]]","Get the sides to agree to stop fighting","Mediators: states, the UN, regional bodies, NGOs, religious groups"],
        ["[[peacekeeping|Peacekeeping]]","Help carry out a ceasefire or agreement and protect civilians","UN or regional missions with soldiers, police and civilians"],
        ["[[peacebuilding|Peacebuilding]]","Address the causes of conflict so peace lasts","Governments, communities, the UN, donors, local organizations"]
      ]},
      "This lesson focuses on peacemaking. The next lesson covers peacekeeping and peacebuilding."
    ]},
    {h:"Mediation: who helps, and how", body:[
      "[[mediation|Mediation]] is negotiation helped by a third party who has no power to impose a decision. Mediators do four main things: they **carry messages**, **suggest compromises**, **offer guarantees** and sometimes **add incentives** (rewards for agreeing). They come in many kinds:",
      {list:[
        "**States:** at Camp David in 1978, US President Jimmy Carter mediated between Egypt and Israel. This led to their 1979 peace treaty.",
        "**Religious groups:** the Community of Sant’Egidio is a Catholic lay group in Rome. It hosted the talks that ended Mozambique’s civil war in 1992.",
        "**Private organizations:** the former Finnish president Martti Ahtisaari and his Crisis Management Initiative helped reach the 2005 Helsinki agreement. It ended the war between Indonesia’s government and the Free Aceh Movement. The talks began after the 2004 tsunami hit Aceh.",
        "**Regional bodies:** the African Union and regional groups often send envoys to crises in their regions. One example is ECOWAS, the Economic Community of West African States."
      ]},
      {h:"Your turn 2"},
      "For each invented case, write two things in your notes. First, the kind of mediator: a state, a religious group, a private organization or a regional body. Second, the main thing it does: carry messages, suggest a compromise, offer a guarantee or add an incentive. The answers are at the start of the next part.",
      {ol:[
        "A regional organization of neighboring states promises to send monitors if both sides sign.",
        "A foreign government offers both sides a large aid package if they agree.",
        "A monastery’s leaders pass letters between two armed groups that refuse to meet."
      ]}
    ]},
    {h:"When is a conflict ready for talks?", body:[
      "**Answer to Your turn 2.** (1) A **regional body** that **offers a guarantee**. (2) A **state** that **adds an incentive**. (3) A **religious group** that **carries messages**.",
      "The scholar I. William Zartman argued that conflicts become **“ripe”** for settlement when both sides feel stuck in a **mutually hurting stalemate**. Neither side can win, and continuing hurts. While one side still believes it can win soon, talks rarely succeed.",
      "Who sits at the table matters too. In Liberia in 2003, the Women of Liberia Mass Action for Peace, led by figures such as Leymah Gbowee, staged sit-ins at the peace talks in Accra. They wanted to press negotiators to reach a deal. In 2000, UN Security Council resolution 1325 called for women’s full participation in peace processes.",
      {ex:"In 2012, Colombia’s government and the FARC guerrillas open formal talks, first in Oslo and then in Havana. Cuba and Norway act as guarantors.\nIn August 2016, a final deal is announced.\nOn October 2, 2016, voters narrowly reject it in a referendum.\nOn November 24, 2016, a revised agreement is signed, and Congress approves it.\nIn 2017, the FARC hands its weapons to a UN mission.\nSince then, implementation has been uneven, and other armed groups remain active.", label:"Case: Colombia"},
      {h:"Your turn 3"},
      "In your notes, write 3–5 sentences about the Colombia case. Check your answer against this list. (1) You say whether the conflict looks “ripe” and why. (2) You name at least one mediator or guarantor. (3) You say what the referendum result shows about peacemaking. (4) You say why signing is only the start. A model answer is at the start of the next part."
    ]},
    {h:"Hard power, soft power", body:[
      "**Answer to Your turn 3 (a model).** By 2012 the conflict had lasted about fifty years, and neither side could win, so it looked ripe: a mutually hurting stalemate. Cuba and Norway acted as guarantors and hosts. The referendum showed that leaders can agree on a deal that much of the public doesn’t yet accept, so negotiators had to revise it. And the uneven implementation since 2017 shows that signing is only the start: the next lesson’s work of peacebuilding takes years.",
      "How do mediators and states get others to do what they want, in peace talks or anywhere else? That is a question about [[power]]. The political scientist Joseph Nye drew a famous distinction in 1990:",
      {list:[
        "[[hard-power|Hard power]] works through **coercion and payment**: military force, threats, [[sanctions|sanctions]], and rewards such as aid or trade deals (“sticks and carrots”).",
        "[[soft-power|Soft power]] works through **attraction**: getting others to want what you want. Nye named three sources. One is a country’s **culture**. Another is its **political values**, when it lives up to them. The third is its **foreign policies**, when others see them as legitimate."
      ]},
      "Peacemaking often uses both. At Camp David, the United States backed the deal with large aid packages for Egypt and Israel, a hard-power inducement. Norway, a small state, has built a reputation as a trusted, impartial host for talks from the Middle East to Colombia. That is a kind of soft power. Soft power also travels through [[popular-culture|popular culture]] (Korean pop music and television, Indian and Nigerian films, Brazilian soccer), international broadcasters, universities and scholarships.",
      "**Critiques:** soft power is hard to measure. It depends on the audience: what attracts one public repels another. And governments can’t fully control it, because much of it comes from artists, companies and civil society. Nye later used **smart power** for combining both kinds well."
    ]}
   ],
   try:[
    {id:"e2u24-l4-x3", after:0, type:"mcq", q:"Ten years after a ceasefire, there is no fighting in a country. But one region still has no schools. Its people are shut out of government jobs, and resentment is growing. How would Galtung describe the situation?", options:[
      {t:"Negative peace without positive peace", ok:true, why:"Right. Direct violence has stopped (negative peace), but structural violence, exclusion and inequality, remains, so positive peace is missing."},
      {t:"Positive peace, because there is no fighting", why:"No fighting is negative peace. Positive peace requires fair institutions that remove the reasons for violence."},
      {t:"An ongoing war", why:"With no fighting for ten years, it is not a war; the problem is the absence of positive peace."},
      {t:"A successful securitization", why:"Securitization is about framing issues as threats. It doesn’t describe this situation."}
    ]},
    {id:"e2u24-l4-x1", after:2, type:"sort", q:"Is each activity peacemaking, peacekeeping or peacebuilding?", buckets:["Peacemaking","Peacekeeping","Peacebuilding"], items:[
      {t:"A former president shuttles between rebel leaders and the government to agree on a ceasefire text.", b:0, why:"Mediating an agreement to stop fighting is peacemaking."},
      {t:"Unarmed military observers patrol a ceasefire line and report violations.", b:1, why:"Monitoring a ceasefire after the fighting stops is classic peacekeeping."},
      {t:"Former fighters join a training scheme so they can earn a living as builders and farmers.", b:2, why:"Helping former fighters back into ordinary life makes a return to war less likely. That is peacebuilding."},
      {t:"A UN mission’s troops guard a camp where displaced families shelter.", b:1, why:"Protecting civilians is part of many modern peacekeeping mandates."},
      {t:"A new national police force is trained to serve all communities fairly.", b:2, why:"Reforming the police to rebuild trust is long-term peacebuilding."},
      {t:"A religious community hosts secret talks between the two sides’ negotiators.", b:0, why:"Hosting and helping negotiations to reach an agreement is peacemaking."}
    ]},
    {id:"e2u24-l4-x8", after:4, type:"mcq", q:"One side in a war believes it will win within a few months. A mediator invites both sides to talks. What would Zartman expect?", options:[
      {t:"Talks are unlikely to succeed yet, because the conflict isn’t ripe", ok:true, why:"Right. Ripeness needs a mutually hurting stalemate. A side that expects to win soon has little reason to compromise."},
      {t:"Talks will succeed, because any mediator can impose a deal", why:"A mediator has no power to impose a decision. That is what makes mediation different from a court."},
      {t:"Talks will succeed, because one side is winning", why:"Zartman argued the opposite: talks work best when neither side can win and continuing hurts."},
      {t:"The war will end through securitization", why:"Securitization is about presenting an issue as a threat to justify emergency measures. It isn’t a theory of when talks succeed."}
    ]},
    {id:"e2u24-l4-x6", after:4, type:"order", q:"Put the main steps of Colombia’s peace process with the FARC in order.", items:[
      {t:"2012: formal talks open in Oslo, then move to Havana", why:"Cuba and Norway acted as guarantors from the start."},
      {t:"August 2016: negotiators announce a final agreement", why:"After four years of talks, the full text was agreed."},
      {t:"October 2, 2016: voters narrowly reject the deal in a referendum", why:"The “No” vote forced negotiators back to the table."},
      {t:"November 24, 2016: a revised agreement is signed", why:"Changes responded to some critics’ concerns; Congress then approved it."},
      {t:"2017: the FARC hands its weapons to a UN mission", why:"Disarmament followed the signing, under UN verification."}
    ]},
    {id:"e2u24-l4-x5", after:5, type:"sort", q:"Hard power or soft power?", buckets:["Hard power","Soft power"], items:[
      {t:"A government threatens trade sanctions unless a neighbor changes its policy.", b:0, why:"Threatening economic punishment is coercion: hard power."},
      {t:"Students around the world apply for a country’s scholarships because its universities are well known.", b:1, why:"Attraction to a country’s institutions and opportunities is soft power."},
      {t:"A state offers a large aid package if another state signs a deal.", b:0, why:"Payment and inducement are also hard power in Nye’s terms: carrots as well as sticks."},
      {t:"A country’s films and music are popular abroad and make people curious about it.", b:1, why:"Cultural attraction is the most familiar source of soft power."},
      {t:"A navy deploys warships near a disputed coast.", b:0, why:"A show of military force is hard power."},
      {t:"A small country is trusted by both sides as an impartial host for peace talks.", b:1, why:"A reputation for fairness and legitimate foreign policy draws others to it: soft power."}
    ]}
   ],
   apply:{intro:"Look at how peace is made, in your own experience and in the culture around you. The second task runs over a week; come back to it when you have your notes.", tasks:[
     {t:"Think about a conflict you have seen resolved", how:["Think of a dispute in a family, workplace, club or community that was settled.","Who helped, if anyone, and how? Did they carry messages, suggest compromises, offer guarantees or add incentives?","Was the dispute “ripe”: did both sides feel stuck?","Did the settlement bring negative peace only (people stopped fighting), or something closer to positive peace?"], write:"The dispute… Who mediated and how… Was it ripe… Negative or positive peace… What would help it last…"},
     {t:"Do a soft power audit of your week", how:["For one week, note the films, music, food, apps, sport and news you meet that come from other countries.","Next to each, write the country and whether it changed your view of that country, even slightly.","At the end of the week, note one country whose government works hard at its image but whose culture you rarely meet."], write:"Item… Country… Effect on my view… What this says about soft power…"}
   ], proof:"One everyday conflict analyzed for mediation, ripeness and kinds of peace. A week-long soft power audit."},
   read:[
     {book:"ospol", where:"Chapter 14 “International Relations”, section 14.1 “What Is Power, and How Do We Measure It?”", note:"Read its part on soft power after this lesson. It uses the term more broadly than Nye, including diplomacy and cultural exchange."}
   ]
  },
  /* ===================== LESSON 9 · Keeping and building peace ===================== */
  {id:"e2u24-l10", title:"Keeping and building peace", minutes:85,
   hook:{q:"Researchers have compared ceasefires that had UN peacekeepers with ceasefires that didn’t. What did careful studies find?", options:["Peacekeepers make no difference","Peace tends to last longer where peacekeepers are deployed","Peace lasts longer only where there are no peacekeepers","Nobody has studied this question"], answer:1, reveal:"**Peace tends to last longer where peacekeepers are deployed**, even though they are often sent to the hardest cases. Peacekeeping also has grave failures, and this lesson covers both. Then it turns to the slow work of building peace and dealing with past abuses."},
   goals:[
     "Explain the three principles of UN peacekeeping and how missions have changed",
     "Describe peacekeeping’s failures and what the evidence says about whether it works",
     "Explain peacebuilding, including disarmament, demobilization and reintegration (DDR)",
     "Compare tools of transitional justice and present both sides of the peace versus justice dilemma"
   ],
   learn:[
    {h:"Peacekeeping: history and principles", body:[
      {lead:"Two neighbors have agreed to stop fighting, but they don’t trust each other. A respected third person stands between them, watching and reporting."},
      "That is the basic idea of [[peacekeeping]]. Peacekeeping isn’t mentioned in the UN Charter. Secretary-General Dag Hammarskjöld is often credited with calling it “Chapter Six and a Half”. It falls between peaceful settlement (Chapter VI) and enforcement (Chapter VII).",
      "The first mission, the UN Truce Supervision Organization, began in 1948 in the Middle East. In 1956 the first armed peacekeeping force went to Egypt after the Suez Crisis. Canada’s Lester Pearson, who proposed it, won the Nobel Peace Prize in 1957. UN peacekeepers as a whole won it in 1988.",
      "The UN’s three principles are:",
      {list:[
        "**Consent** of the main parties to the conflict;",
        "**Impartiality**: treating the parties even-handedly, without taking sides;",
        "**No use of force except in self-defense and defense of the mandate** (the tasks the Security Council has given the mission)."
      ]},
      {h:"Your turn 1"},
      "In your notes, name the principle most at stake in each invented situation. The answers are at the start of the next part.",
      {ol:[
        "A host government tells the UN mission to leave the country within 90 days.",
        "Peacekeepers guarding a camp are fired on, and they shoot back.",
        "A mission’s commander shares intelligence with one side to help it win a battle."
      ]}
    ]},
    {h:"How missions have changed, and where they failed", body:[
      "**Answer to Your turn 1.** (1) **Consent**: without the host’s permission, the mission loses its basis. (2) **Limited use of force**: firing back in self-defense is allowed. (3) **Impartiality**: helping one side win breaks it.",
      "Peacekeeping has changed a great deal since 1948:",
      {list:[
        "**Traditional** missions watch ceasefire lines and buffer zones, like the UN force in Cyprus since 1964.",
        "**Multidimensional** missions also help with elections, police, human rights and the return of refugees. Examples are Namibia (1989–1990) and Cambodia (1992–1993).",
        "Since Sierra Leone in 1999, many missions have had mandates to **protect civilians**, sometimes with force."
      ]},
      "Peacekeeping also has grave failures. In Rwanda in 1994, the [[security-council|Security Council]] cut the UN force as the genocide began. At Srebrenica in 1995, a UN-declared “safe area” fell and more than 8,000 Bosniak men and boys were killed. International courts later ruled that this was genocide. The 2000 **Brahimi Report** called for clearer, achievable mandates and enough troops to carry them out.",
      "Peacekeepers have also caused harm. Some personnel committed sexual exploitation and abuse. A cholera epidemic in Haiti from 2010 was linked to a UN base; the UN apologized in 2016. Regional organizations keep peace too: the African Union led a long mission in Somalia from 2007."
    ]},
    {h:"Does peacekeeping work? Reading the evidence", body:[
      "To test whether peacekeeping works, you can’t just compare places with and without peacekeepers. Missions are not sent at random. If they went only to easy cases, peace would last longer there anyway. This problem is called **selection**: the cases that get a treatment may differ from those that don’t.",
      "In *Does Peacekeeping Work?* (2008), Virginia Page Fortna dealt with this problem. She found that peacekeepers were usually sent to the **harder** cases, not the easy ones. Even so, peace tended to last longer where they were deployed. Later studies found that larger missions are associated with fewer civilian deaths.",
      {ex:"Claim: “Peace lasted longer where peacekeepers went.”\nPossible other explanation: peacekeepers went only to easy cases.\nTest: compare how hard the cases were before peacekeepers arrived.\nFortna’s finding: missions went mostly to harder cases, so selection doesn’t explain the result away.", label:"Example: a claim and its evidence"}
    ]},
    {h:"Spotting selection in other claims", body:[
      "The same worry about selection applies to many claims outside peacekeeping. Whenever a policy goes to some places and not others, ask how those places differed to begin with.",
      {h:"Your turn 2"},
      "Read this invented claim. In your notes, write the claim, one other explanation for the pattern, and what evidence would help to decide. The answers are at the start of the next part.",
      {ex:"“Towns with a new UN police station had less crime the next year. So UN police stations reduce crime.”", label:"Your turn 2: the claim"}
    ]},
    {h:"Peacebuilding: making peace last", body:[
      "**Answer to Your turn 2 (a model).** The claim is that UN police stations reduce crime. Another explanation: the UN may have built stations in towns that were already calming down, or crime may have fallen everywhere that year. Helpful evidence would compare crime in those towns before the stations opened, and compare similar towns without stations over the same years.",
      "[[peacebuilding|Peacebuilding]] covers the slow work of making peace last. Its best-known tool is **DDR**, in three steps:",
      {list:[
        "**Disarmament**: collecting the fighters’ weapons;",
        "**Demobilization**: formally ending the fighters’ membership of armed groups, often in camps for a short time;",
        "**Reintegration**: helping former fighters back into ordinary life, with training, jobs and support where they live."
      ]},
      "Peacebuilding also means reforming the army and police, rebuilding courts, holding elections, restarting the economy and rebuilding trust. In 2005 the UN decided to create a Peacebuilding Commission for this work. It also set up a fund and a support office.",
      "One influential critique is aimed at the **“liberal peace”**: the habit of quickly bringing elections and free markets to war-torn countries. In *At War’s End* (2004), Roland Paris argued that rushed elections can inflame divisions. He urged “institutionalization before liberalization”: build working institutions first. Others stress **local ownership**: peace imposed from outside rarely lasts."
    ]},
    {h:"Dealing with the past", body:[
      "[[transitional-justice|Transitional justice]] is how societies deal with mass abuses after war or dictatorship. Its main tools:",
      {table:[
        ["Tool","What it does","Example"],
        ["Trials","Hold individuals criminally responsible","UN tribunals for the former Yugoslavia (1993) and Rwanda (1994)"],
        ["Truth commissions","Establish and publish what happened","Argentina’s commission and its report *Nunca Más* (1984). South Africa’s Truth and Reconciliation Commission, chaired by Desmond Tutu"],
        ["Community justice","Local hearings for large numbers of cases","Rwanda’s gacaca courts (2002–2012)"],
        ["Reparations and memory","Compensate victims, remember the dead","Payments, apologies, memorials, museums"]
      ]},
      "These tools can clash. South Africa’s commission offered amnesty to people who fully disclosed politically motivated crimes, trading prosecution for truth. Some argue that amnesties help end wars, because fighters will sign a deal only if they won’t be jailed. Others argue that impunity (escaping punishment) invites future abuse. This **peace versus justice** dilemma has no single answer; societies choose different mixes.",
      {h:"Your turn 3"},
      "Rebel leaders say they will sign a peace deal only if they receive amnesty. In your notes, write 3–5 sentences that present **both** sides fairly. Check your answer against this list. (1) You give the argument for amnesty. (2) You give the argument against. (3) You mention a middle way, such as conditional amnesty. (4) You don’t claim one side is simply right. A model answer is at the start of the next part."
    ]},
    {h:"Summing up", body:[
      "**Answer to Your turn 3 (a model).** Supporters of amnesty argue that it can end a war sooner. Leaders who fear prison have a reason to keep fighting, so a promise of amnesty can save lives. Opponents argue that impunity tells future leaders that abuses go unpunished, and it denies victims justice. A middle way is conditional amnesty, as in South Africa, where amnesty required full disclosure. Practice has also moved toward excluding the gravest crimes, such as genocide, from any amnesty. Societies weigh these arguments differently.",
      {key:"Peacekeeping holds the line; peacebuilding and transitional justice try to make sure the line is never needed again."},
      {tip:"Galtung’s distinction from the last lesson gives a yardstick. Negative peace is measured by the absence of fighting. Positive peace needs evidence that exclusion and distrust are really shrinking."}
    ]}
   ],
   try:[
    {id:"e2u24-l4-x2", after:1, type:"mcq", q:"A UN mission is ordered to launch offensive operations to defeat one particular armed group. It must stay neutral toward the others. Which traditional peacekeeping principle does this most clearly strain?", options:[
      {t:"Impartiality", ok:true, why:"Yes. Fighting to defeat one party makes it hard to be seen as even-handed. The UN has given a few missions such offensive tasks, and the strain on impartiality is a central reason they are controversial."},
      {t:"Consent of the parties", why:"Consent may also be affected. But the defining problem is that the mission is now taking sides against one group. That is the impartiality principle."},
      {t:"Universal membership of the UN", why:"That isn’t a peacekeeping principle. The three are consent, impartiality and limited use of force."},
      {t:"The veto", why:"The veto is a Security Council voting rule. It is not a principle for how peacekeepers act on the ground."}
    ]},
    {id:"e2u24-l10-x2", after:2, type:"mcq", q:"A friend says: “Peace lasts longer where peacekeepers go, but that’s only because they are sent to easy cases.” What did Fortna’s research find?", options:[
      {t:"Missions were usually sent to harder cases, and peace still tended to last longer", ok:true, why:"Right. Because missions went to harder cases, the selection worry doesn’t explain the result away. If anything, it makes the finding stronger."},
      {t:"Missions went only to easy cases, so the friend is right", why:"Fortna found the opposite: peacekeepers were usually sent where peace was harder to keep."},
      {t:"Peacekeepers make peace end sooner", why:"Her findings suggest that peace lasts longer where peacekeepers are deployed."},
      {t:"No one can study this question with evidence", why:"Researchers can compare cases and check how hard they were before missions arrived. Fortna did this."}
    ]},
    {id:"e2u24-l10-x1", after:4, type:"order", q:"Put the three steps of DDR in their usual order.", items:[
      {t:"Disarmament: fighters hand in their weapons", why:"Collecting weapons comes first, so that fighting can’t easily restart."},
      {t:"Demobilization: fighters formally leave their armed groups", why:"Once disarmed, fighters are released from their units, often through short stays in camps."},
      {t:"Reintegration: former fighters get training and jobs in their communities", why:"The longest step helps people return to ordinary life, so they don’t go back to fighting."}
    ]},
    {id:"e2u24-l4-x7", after:4, type:"explain", q:"After a ceasefire, the guns in a country fall silent, but the land dispute that started the fighting is unresolved. Using Galtung’s distinction, explain why this peace may not last, and what peacebuilding would add.", size:"3–4 sentences", model:"Johan Galtung separated negative peace from positive peace. Negative peace is the absence of direct violence. Positive peace is the presence of fair institutions and relationships that remove the reasons for violence. The ceasefire brings negative peace: the guns are silent. But a ceasefire that leaves the original grievances untouched can collapse. So the land dispute could restart the fighting. Peacebuilding addresses the causes of conflict so that peace lasts. It means disarming and reintegrating fighters, reforming the army and police, and rebuilding courts and trust. Here, it also means finding a fair way to settle land claims.", points:["Defines negative peace", "Defines positive peace", "Explains that untouched grievances can make a ceasefire collapse", "Gives peacebuilding steps that address causes, including the land dispute"]},
    {id:"e2u24-l4-x4", after:5, type:"match", q:"Match each transitional justice tool to an example.", pairs:[
      ["International criminal trial","The UN tribunal for Rwanda tries organizers of the 1994 genocide","Trials hold individuals criminally responsible."],
      ["Truth commission","Argentina’s commission publishes a report on people who disappeared under military rule","Truth commissions establish and publish what happened. Argentina’s report was called *Nunca Más* (“Never Again”)."],
      ["Community justice","Rwanda’s gacaca courts hear local cases in villages","Gacaca handled very large numbers of cases close to communities."],
      ["Conditional amnesty","South Africa’s commission grants amnesty for full disclosure of political crimes","It traded prosecution for truth, one side of the peace versus justice dilemma."],
      ["Memorialization","A museum records the names and stories of victims","Memory work acknowledges victims and the past."]
    ]}
   ],
   apply:{intro:"Look at how peace is kept and built, using official sources.", tasks:[
     {t:"Read one UN peacekeeping mission’s page", how:["Open peacekeeping.un.org and choose any current or past mission.","Note where it is, when it started and what its mandate asks it to do.","Note which countries contribute troops or police, and whether the mission includes civilian staff.","Decide whether it looks traditional, multidimensional or focused on protecting civilians. Say why."], write:"Mission… Place… Start year… Mandate… Contributors… Which type, and why…"},
     {t:"Look at one truth commission", how:["Choose a truth commission, for example Argentina’s (1983–1984), South Africa’s (1996–1998), Peru’s (2001–2003) or Sierra Leone’s (2002–2004).","Read an encyclopedia entry about it.","Note what it investigated, what it published, and whether trials or amnesties went with it.","Write one sentence on how it handled the peace versus justice dilemma."], write:"Commission… What it investigated… What it published… Trials or amnesties… How it handled peace versus justice…"}
   ], proof:"Notes on one UN mission and its type. Notes on one truth commission and how it balanced peace and justice."},
   read:[
     {book:"eir", where:"Chapter 11 “Protecting People”", note:"Read it after this lesson: its section on emerging norms of human protection connects peacekeeping, civilian protection and the “responsibility to protect” (R2P): the 2005 UN commitment that states must protect people from genocide and other mass atrocities."}
   ]
  },
  /* ===================== LESSON 10 · Collective action problems ===================== */
  {id:"e2u24-l5", title:"Collective action problems", minutes:85,
   hook:{q:"Families around a lake all fish in it. Each family is better off catching a little more, but if every family does, the fish die out. What do social scientists call this kind of situation?", options:["A tragedy of the commons","A balance of power","Soft power","A commitment problem"], answer:0, reveal:"**A tragedy of the commons.** Each user gains from taking more, while the cost is shared by all. It is one kind of collective action problem: a situation where everyone would gain from cooperating, but each does better by holding back. This lesson explains these problems with a group project, a table of numbers and a lake. It ends with how communities, and states, can solve them."},
   goals:[
     "Explain collective action problems and free riders with everyday examples",
     "Read a prisoner’s dilemma table and explain why both sides can end up worse off",
     "Explain the tragedy of the commons and global public goods",
     "Use Elinor Ostrom’s features to judge how well a shared resource is managed"
   ],
   learn:[
    {h:"The group-project problem", body:[
      {lead:"In a group project, everyone gets the same grade. So each member is tempted to let the others do the work. If everyone thinks that way, the project fails."},
      "That is a [[collective-action-problem|collective action problem]]. Everyone would gain from cooperating, but each individual does better by holding back while others contribute. Someone who enjoys the benefit without paying is a [[free-rider|free rider]].",
      "The economist Mancur Olson’s *The Logic of Collective Action* (1965) showed that large groups find it especially hard to cooperate. Each member’s contribution seems tiny, and free riding is hard to spot. In a group of four, everyone notices who did nothing. In a group of four hundred, almost no one does.",
      {ex:"An apartment building pays for a shared cleaner. Each family pays a monthly fee.\nOne family stops paying but still uses the clean stairs.\nThat family is a free rider: it gets the benefit without paying its share.\nIf several families copy it, the fees no longer cover the cleaner, and everyone loses.", label:"Example: a free rider"},
      {h:"Your turn 1"},
      "In your notes, name the free rider in each invented case, and say what shared benefit they enjoy. The answers are at the start of the next part.",
      {ol:[
        "A town’s volunteer fire service is paid for by donations. One store owner never gives, but the fire service still protects the shop.",
        "Five countries agree to cut fishing in a shared sea. One country secretly keeps fishing as before.",
        "A club cleans a public beach every month. One member never comes, but swims there every weekend."
      ]}
    ]},
    {h:"Public goods and the prisoner’s dilemma", body:[
      "**Answer to Your turn 1.** (1) The **store owner**: protected by the fire service without paying. (2) The **country that keeps fishing**: it enjoys healthy fish stocks that the others’ restraint protects. (3) The **member who never comes**: enjoys a clean beach without helping.",
      "Many of the world’s biggest problems involve [[global-public-good|global public goods]]. These are benefits that everyone can enjoy and no one can be shut out of. Examples are a stable climate, the control of infectious disease and a financial system that doesn’t crash.",
      "Game theorists use a table to show why cooperation is hard. Here two countries decide whether to cut their emissions. The numbers are invented points: higher is better. Each pair of points gives A’s first, then B’s. There are four possible outcomes: both cut, A cuts alone, B cuts alone, or neither cuts.",
      {table:[
        ["","B cuts","B doesn’t cut"],
        ["A cuts","A 3, B 3","A 0, B 5"],
        ["A doesn’t cut","A 5, B 0","A 1, B 1"]
      ]},
      "Read it from A’s side. If B cuts, A gets 3 by cutting but 5 by not cutting. If B doesn’t cut, A gets 0 by cutting but 1 by not cutting. So whatever B does, A gets more by not cutting. B reasons the same way. So both end up with the outcome **neither cuts**, 1 point each, although **both cut** would give 3 each. Game theorists call this structure a **[[prisoners-dilemma|prisoner’s dilemma]]**. In their words, cutting is **cooperating**, and not cutting while hoping others cut is **defecting**.",
      {h:"Your turn 2"},
      "Use the same table. In your notes, answer: (1) What is the total for both countries together in each of the four outcomes (both cut, A cuts alone, B cuts alone, neither cuts)? (2) Which outcome gives the highest total? (3) Which outcome do they end up with if each only follows its own best choice? The answers are at the start of the next part."
    ]},
    {h:"The tragedy of the commons", body:[
      "**Answer to Your turn 2.** (1) Both cut: 3 + 3 = **6**. A cuts alone: 0 + 5 = **5**. B cuts alone: 5 + 0 = **5**. Neither cuts: 1 + 1 = **2**. (2) **Both cut** gives the highest total, 6. (3) Each side’s own best choice is not to cut, so they end up with **neither cutting**: the lowest total, 2. That gap between what is best for each and what is best for all is the dilemma.",
      "In a famous 1968 article in *Science*, the ecologist Garrett Hardin described a pasture open to all herders. Each herder gains the full profit from adding one more animal, but shares the cost of overgrazing with everyone. So all keep adding animals until the pasture is ruined. He called this the [[tragedy-of-the-commons|tragedy of the commons]].",
      "The global commons today include the atmosphere, the high seas and their fish. In January 2026 a treaty to protect biodiversity on the high seas (beyond any country’s waters) entered into force. It is an attempt to set rules for one of the largest commons.",
      "Hardin thought there were only two answers: control by the government, or dividing the commons into private property. Both have costs. Government control needs officials who know the resource and can enforce rules. Private property can shut out people who have always used it."
    ]},
    {h:"Ostrom’s third way", body:[
      "The political scientist **Elinor Ostrom** showed a third way. In *Governing the Commons* (1990), she studied communities that had managed shared resources for centuries. Examples were high pastures in Switzerland, and water systems for farms near Valencia in Spain and in the Philippines.",
      "They worked, she found, because of a few shared features:",
      {table:[
        ["Feature","What it means"],
        ["Clear boundaries","Everyone knows who may use the resource, and where it ends"],
        ["Local rules","Rules fit local conditions and are made by the users"],
        ["Monitoring","Users themselves check who takes what"],
        ["Gradual penalties","Small fines first, larger ones for repeat cheats"],
        ["Easy dispute settlement","Cheap, quick ways to settle quarrels"]
      ]},
      "In 2009 Ostrom became the first woman to win the Nobel Prize in economics. The prize was “for her analysis of economic governance, especially the commons”.",
      {h:"Your turn 3"},
      "Read this invented case. In your notes, write 3–5 sentences: which of Ostrom’s features are present, which are missing, and one change that would help. Check your answer against this list. (1) You name at least two features that are present. (2) You name at least one that is missing. (3) Your suggested change fixes a missing feature. A model answer is at the start of the next part.",
      {ex:"Six villages share one well. A village council made the rules: each family may take four buckets a day. Anyone from the six villages may use it, but no one from outside. Nobody checks how much people take. When families quarrel about it, they must travel to a court in the capital, two days away.", label:"Your turn 3: the shared well"}
    ]},
    {h:"How collective action problems are solved", body:[
      "**Answer to Your turn 3 (a model).** Two features are present: clear boundaries (only the six villages may use the well) and local rules (the council set four buckets a day). Monitoring is missing, because nobody checks how much people take. Easy dispute settlement is missing too, because the court is two days away. A good change would be to let families from each village take turns watching the well, with small fines for taking too much.",
      "Global problems are harder than a village pasture: there are more than 190 states, no clear boundaries and no one to enforce the rules. But the same tools help.",
      {list:[
        "**Rules and monitoring** make cheating visible.",
        "**Repeated meetings** build trust, because a state that cheats today will need help tomorrow.",
        "**Linking issues** lets states trade a concession on one issue for a gain on another.",
        "**Rewards** for those who contribute, such as funding or trade benefits, lower the cost of joining."
      ]},
      "International institutions provide many of these tools. That is what [[neoliberal-institutionalism|neoliberal institutionalists]] argued (Unit 22). Realists reply that states also worry about [[relative-gains|relative gains]]: a deal that helps everyone may still be rejected if a rival gains more.",
      {key:"Collective action problems are not caused by bad people. They come from the structure of the situation, so the solutions change the structure: rules, monitoring, rewards and trust."}
    ]}
   ],
   try:[
    {id:"e2u24-l5-x11", after:0, type:"mcq", q:"According to Mancur Olson, why do large groups find it harder to cooperate than small ones?", options:[
      {t:"Each member’s contribution seems tiny, and free riding is hard to spot", ok:true, why:"Right. In a small group, everyone notices who did nothing. In a large group, free riders are hard to see, and each person feels their effort doesn’t matter."},
      {t:"Large groups always have worse leaders", why:"Olson’s argument is about the structure of large groups, not the quality of their leaders."},
      {t:"Large groups never share any goals", why:"Large groups can share goals. The problem is that each member is tempted to let others pay for them."},
      {t:"Small groups have no free riders at all", why:"Small groups can have free riders too, but they are easier to notice and to pressure."}
    ]},
    {id:"e2u24-l5-x1", after:0, type:"mcq", q:"A regional fishing agreement caps each country’s catch. Country K secretly keeps fishing above its quota, knowing the others’ restraint will keep fish stocks healthy enough. What is Country K doing?", options:[
      {t:"Free riding", ok:true, why:"Yes. K enjoys the shared benefit (healthy stocks) without paying its share of the cost (restraint)."},
      {t:"Securitizing the fish stocks", why:"Securitization is presenting an issue as an existential threat to justify emergency measures. K is simply cheating on a shared rule."},
      {t:"Practicing soft power", why:"Soft power is influence through attraction. Secret overfishing attracts no one; it exploits others’ cooperation."},
      {t:"Exercising positive peace", why:"Positive peace is about fair institutions that remove causes of violence. This is about cheating on a shared resource."}
    ]},
    {id:"e2u24-l5-x9", after:1, type:"mcq", q:"In a prisoner’s dilemma table, cooperating gives each side 3 points if the other also cooperates. Defecting (holding back) gives 5 if the other cooperates, and 1 if both defect. Cooperating alone gives 0. Why do both sides tend to end up defecting?", options:[
      {t:"Whatever the other side does, each side scores more by defecting", ok:true, why:"Right. If the other cooperates, defecting gives 5 instead of 3. If the other defects, defecting gives 1 instead of 0. So each defects, and both get 1 instead of 3."},
      {t:"Defecting gives the highest total for both sides together", why:"The highest total is when both cooperate (3 + 3 = 6). Both defecting gives only 2."},
      {t:"Both sides want the other to score as little as possible", why:"The dilemma doesn’t need any ill will. Each side simply follows its own best choice."},
      {t:"Cooperating is against the rules of the game", why:"Cooperating is allowed. It just never gives a side more points than defecting, whatever the other does."}
    ]},
    {id:"e2u24-l5-x10", after:3, type:"match", q:"Match each of Ostrom’s features to an invented example from a shared forest.", pairs:[
      ["Clear boundaries","Only families from three named villages may collect wood, and markers show the forest’s edge","Everyone knows who may use the resource and where it ends."],
      ["Local rules","The villages agree that wood may be cut only in winter, when trees grow back best","Rules fit local conditions and are made by the users."],
      ["Monitoring","Each week, two villagers walk the forest and count fresh stumps","Users themselves check who takes what."],
      ["Gradual penalties","A first offense costs one day of work; a third offense bans the family for a season","Small penalties first, larger ones for repeat cheats."],
      ["Easy dispute settlement","Quarrels go to a monthly meeting of village elders","Cheap, quick ways to settle disputes."]
    ]},
    {id:"e2u24-l5-x8", after:3, type:"explain", q:"Farmers in several villages pump water from one underground aquifer, and the water level keeps falling. Explain why this is a tragedy of the commons, and what Elinor Ostrom showed about how such problems can be solved.", size:"4–5 sentences", model:"Garrett Hardin described a commons open to all. Each user gains the full benefit of taking a little more, but shares the cost with everyone. Here each farmer gains from pumping more, while the falling water level is shared. So all keep pumping until the aquifer runs low. Hardin thought only government control or private property could stop this. Elinor Ostrom showed a third way: communities have managed shared resources for centuries. They succeed with clear boundaries and rules suited to local conditions. They also use monitoring by the users themselves, penalties that rise gradually and cheap ways to settle disputes.", points:["Explains that each user gains fully but shares the cost", "Applies this to the farmers and the aquifer", "States Hardin’s two answers (government control or private property)", "Describes Ostrom’s third way and at least two of its features"]}
   ],
   apply:{intro:"Look for collective action problems around you. You can do the first task today; the second needs a little reading.", tasks:[
     {t:"Find a collective action problem near you", how:["Think of a shared resource where you live: a shared kitchen, a parking area, a community garden, a fishing ground, a local river.","Is there free riding? Who bears the cost?","Which of Ostrom’s features are present? They are: clear boundaries, local rules, monitoring, gradual penalties and easy dispute settlement.","Suggest one change that would help."], write:"The shared resource… The free-riding problem… Ostrom’s features present or missing… My suggestion…"},
     {t:"Check the high seas treaty", how:["Search for “BBNJ Agreement” on the UN website (un.org). It is the treaty on biodiversity beyond national jurisdiction.","Note when it entered into force and roughly how many states have joined.","Find one rule it sets, for example on protected areas at sea.","Write which of Ostrom’s features this rule tries to supply for the high seas."], write:"Date in force… Number of parties (and the date of that number)… One rule… Which feature it supplies…"}
   ], proof:"A local collective action problem analyzed with Ostrom’s features, with one suggestion. Notes on the high seas treaty and the feature one of its rules supplies."},
   read:[
     {book:"ospol", where:"Chapter 15 “International Law and International Organizations”, section 15.1 “The Problem of Global Governance”", note:"Read it after this lesson: a gentle account of the tragedy of the commons and why global governance is hard."}
   ]
  },
  /* ===================== LESSON 11 · Climate and health ===================== */
  {id:"e2u24-l11", title:"Climate and health: cooperation under strain", minutes:90,
   hook:{q:"The Montreal Protocol protects the ozone layer. In 2009 it and its parent treaty, the Vienna Convention, became the first treaties in UN history to achieve what?", options:["Ratification by every country in the world","A complete ban on air pollution","Their own enforcement army","Adoption without any negotiation"], answer:0, reveal:"**Universal ratification**: every country joined. The Montreal Protocol is often called the most successful environmental agreement, and the ozone layer is on its way to recovery. Climate change involves the same atmosphere, yet cooperation has been far harder. This lesson uses the last lesson’s ideas to explain why, and then applies them to global health."},
   goals:[
     "Explain why protecting the ozone layer was easier than tackling climate change",
     "Trace climate cooperation from the UNFCCC to the Kyoto Protocol and the Paris Agreement",
     "Calculate a country’s emissions target from a percentage cut",
     "Explain how global health is governed through the WHO and the International Health Regulations, and what COVID-19 showed",
     "Present both sides of the debate about putting one’s own country first in a crisis"
   ],
   learn:[
    {h:"Why climate is the hardest test", body:[
      {lead:"Ozone and climate share one atmosphere. Why did one problem get a treaty that worked, while the other still divides the world?"},
      "Climate change is a collective action problem with extra twists. The costs of cutting emissions come now, while the benefits come later and are shared by everyone. And the countries that emitted most in the past are often not the ones most at risk today.",
      "The ozone problem had a different structure. Chemicals that destroy ozone were made by relatively few companies, and substitutes existed. The danger (the “ozone hole”, reported in 1985) was vivid, and a thinner ozone layer raises skin cancer risks. The treaty that phases out these chemicals, the **Montreal Protocol** (1987), also offered funding for developing countries to switch. In 2009 it and its parent treaty became the first treaties in UN history ratified by **every country**.",
      "Fossil fuels, by contrast, power almost everything, everywhere. Rich countries have promised **climate finance** to help poorer ones cut emissions and adapt. But how much is enough, and whether the promises have been kept, has long been disputed.",
      {h:"Your turn 1"},
      "In your notes, make a small table with three rows: **number of producers**, **cost of switching**, **help for poorer countries**. Fill in one short entry for ozone and one for climate in each row. The answer is at the start of the next part."
    ]},
    {h:"Three decades of climate talks", body:[
      "**Answer to Your turn 1.** Number of producers: ozone, few companies; climate, every economy. Cost of switching: ozone, low, because substitutes existed; climate, high, because fossil fuels power almost everything. Help for poorer countries: ozone, a fund to help them switch; climate, finance is promised but long disputed.",
      {fig:'<svg viewBox="0 0 340 352"><path class="d-ink" d="M66 16 V334" stroke-width="2"/><g class="d-lup" stroke-width="2"><circle cx="66" cy="24" r="6"/><circle cx="66" cy="64" r="6"/><circle cx="66" cy="104" r="6"/><circle cx="66" cy="144" r="6"/><circle cx="66" cy="184" r="6"/></g><g class="d-sage" stroke-width="2"><circle cx="66" cy="224" r="6"/><circle cx="66" cy="264" r="6"/><circle cx="66" cy="304" r="6"/></g><text x="50" y="29" text-anchor="end">1988</text><text x="80" y="29">IPCC set up (WMO and UNEP)</text><text x="50" y="69" text-anchor="end">1992</text><text x="80" y="69">UNFCCC agreed; signed at Rio</text><text x="50" y="109" text-anchor="end">1994</text><text x="80" y="109">UNFCCC enters into force</text><text x="50" y="149" text-anchor="end">1997</text><text x="80" y="149">Kyoto Protocol adopted</text><text x="50" y="189" text-anchor="end">2005</text><text x="80" y="189">Kyoto Protocol in force</text><text x="50" y="229" text-anchor="end">2015</text><text x="80" y="229">Paris Agreement adopted</text><text x="50" y="269" text-anchor="end">2016</text><text x="80" y="269">Paris enters into force</text><text x="50" y="309" text-anchor="end">2023</text><text x="80" y="309">First global stocktake</text><text class="s" x="80" y="327">(COP28, Dubai)</text></svg>', alt:"A timeline of climate diplomacy. In 1988 the IPCC is set up. In 1992 the UNFCCC is agreed at Rio, and it enters into force in 1994. In 1997 the Kyoto Protocol is adopted, and it enters into force in 2005. In 2015 the Paris Agreement is adopted, and it enters into force in 2016. In 2023 the first global stocktake takes place, at COP28 in Dubai.", cap:"Three decades of climate diplomacy. Note the gaps between adopting a treaty and its entering into force."}
    ]},
    {h:"Three climate treaties", body:[
      "Here is what each of the three treaties on the timeline does:",
      {list:[
        "The [[unfccc|UN Framework Convention on Climate Change]] (UNFCCC, 1992) set the goal of preventing “dangerous” human interference with the climate. It also set the principle of **common but differentiated responsibilities and respective capabilities**. It means that all countries should act, but richer, higher-emitting ones should lead. Its parties meet yearly at a COP (Conference of the Parties). The scientific assessments come from the Intergovernmental Panel on Climate Change (IPCC).",
        "The [[kyoto-protocol|Kyoto Protocol]] (1997) gave **binding emission targets to developed countries only**. The United States signed but never ratified it, and Canada announced its withdrawal in 2011. Critics said a treaty that left out fast-growing emitters couldn’t solve the problem.",
        "The [[paris-agreement|Paris Agreement]] (2015) turned the design around. Its goal is to hold warming “well below 2°C” and pursue efforts to limit it to 1.5°C. **Every** party sets its own target, a [[nationally-determined-contribution|nationally determined contribution]] (NDC), and updates it every five years, ideally with more ambition. A transparency system and a **global stocktake** check collective progress. The targets themselves are not legally binding; the duties to submit and report are."
      ]}
    ]},
    {h:"Targets, and who is in", body:[
      "An NDC often states a cut as a percentage of a **base year**. To find the target, multiply the base-year emissions by (1 − the cut as a decimal).",
      {ex:"Invented country: emissions of 400 million tonnes (Mt) in the base year, 2015.\nPledge: a 30% cut by 2030.\nTarget: 400 × (1 − 0.30) = 400 × 0.70 = 280 Mt.\nIn 2025 it emits 340 Mt. Cut so far: (400 − 340) ÷ 400 × 100 = 15%.", label:"Example: an emissions target", mono:true},
      {h:"Your turn 2"},
      "Another invented country emitted **500 Mt** in 2015 and pledges a **40%** cut by 2030. In 2025 it emits **420 Mt**. Work out its 2030 target and the percentage cut so far. The answer is at the start of the next part.",
      "On the practice sheet: tap **Clear the sheet** twice if it isn’t empty. In A1 type `500`. In A2 type `40`. In A3 type `=A1*(1-A2/100)`. In A4 type `420`. In A5 type `=(A1-A4)/A1*100`. Use your browser’s Back button to return.",
      {lab:"practice", t:"Your turn 2: an emissions target (practice sheet)"},
      "Participation also shifts. The United States left the Paris Agreement in 2020, rejoined in 2021 and left again with effect from January 27, 2026. In February 2026 it gave notice that it would leave the UNFCCC itself; under the treaty, that takes effect one year later, on February 27, 2027. The US government argued that these agreements put unfair costs on the US economy. Critics argued that leaving weakens cooperation and US influence. Other governments said they would continue."
    ]},
    {h:"Global health: disease needs no passport", body:[
      "**Answer to Your turn 2.** Target: 500 × (1 − 0.40) = **300 Mt**. Cut so far: (500 − 420) ÷ 500 × 100 = **16%**. The country has made 16 points of its 40-point pledge.",
      "Smaller voices have shaped the climate regime too. The Alliance of Small Island States, formed in 1990, pressed for the 1.5°C goal. In 2022 states agreed to set up a fund for **loss and damage** in vulnerable countries. Pacific law students began a campaign in 2019, and Vanuatu took it up. It led the UN General Assembly to ask the [[international-court-of-justice|International Court of Justice]] for an [[advisory-opinion|advisory opinion]]. On July 23, 2025, the Court set out states’ obligations under international law in respect of climate change.",
      "Health is another shared problem. States have cooperated on disease since the first International Sanitary Conference in Paris in 1851, called because of cholera. The World Health Organization (WHO) was founded in 1948. Its greatest success was the eradication of smallpox (declared in 1980). That needed cooperation even between Cold War rivals.",
      "The legal backbone is the [[international-health-regulations|International Health Regulations]] (IHR). Under these binding rules, countries must detect and report health events that could spread internationally. The WHO’s Director-General can declare a **public health emergency of international concern**. Amendments adopted in 2024 entered into force on September 19, 2025, for most countries (a few rejected them). They added a higher alert level, a “pandemic emergency”."
    ]},
    {h:"What COVID-19 showed", body:[
      "COVID-19 showed both sides of the collective action problem. The WHO declared a public health emergency of international concern on January 30, 2020, and ended it on May 5, 2023. Scientists shared the virus’s genome data quickly. Vaccines were developed in record time, and the COVAX scheme tried to share them fairly. But many governments also banned exports of medical supplies and bought up vaccine doses. So poorer countries waited much longer, a pattern critics called **vaccine nationalism**.",
      "Two recent changes matter here. In May 2025 the World Health Assembly adopted a **Pandemic Agreement**. It can open for signature only once an annex on sharing pathogens (disease-causing germs) and their benefits is agreed. In May 2026 the Assembly extended those talks, with a new target of the World Health Assembly in May 2027. And the United States completed its withdrawal from the WHO in January 2026. Like many UN bodies, the WHO depends heavily on voluntary contributions, often tied by donors to particular projects. This limits how freely it can set priorities.",
      {h:"Your turn 3"},
      "Compare two views. Some argue that in a pandemic, a government’s first duty is to its own citizens, so buying vaccines for them first is right. Others argue that a virus spreading anywhere is a danger everywhere, so sharing early is wiser as well as fairer. In your notes, write 3–5 sentences that present **both** views fairly. Check your answer against this list. (1) You give the strongest reason for each view. (2) You use the idea of a global public good. (3) You don’t simply declare one side right. A model answer is at the start of the next part."
    ]},
    {h:"Lessons across cases", body:[
      "**Answer to Your turn 3 (a model).** Supporters of “own citizens first” argue that a government is elected to protect its own people, and that voters expect it to act fast. Supporters of early sharing argue that disease control is a global public good: while a virus spreads anywhere, new variants can return everywhere. In their view, sharing protects one’s own citizens too. Many governments tried to do some of both, by buying doses for their citizens while also giving to COVAX. Where the balance should lie is still debated.",
      "Looking across ozone, climate and health, some conditions make cooperation easier:",
      {list:[
        "**Few key actors** to agree, and **cheap alternatives**;",
        "**Help for poorer countries**, so that everyone can join;",
        "**Monitoring**, so that cheating is visible;",
        "**A vivid, shared danger** that people can see."
      ]},
      {key:"Shared problems are hard because of their structure. The treaties that work change the structure: they make cheating visible, help everyone join and reward those who contribute."}
    ]}
   ],
   try:[
    {id:"e2u24-l5-x2", after:0, type:"mcq", q:"Why was protecting the ozone layer easier than tackling climate change? Choose all that apply.", options:[
      {t:"Ozone-destroying chemicals were made by relatively few producers", ok:true, why:"Few producers meant fewer actors to coordinate and easier monitoring."},
      {t:"Substitute chemicals were available at a manageable cost", ok:true, why:"Cheap alternatives lowered the cost of cooperating."},
      {t:"The Montreal Protocol offered funding to help developing countries switch", ok:true, why:"Support for developing countries helped bring everyone in."},
      {t:"Ozone depletion had no effect on human health", why:"The opposite: a thinner ozone layer lets in more ultraviolet radiation, which raises skin cancer risks. That visible danger helped motivate action."},
      {t:"The atmosphere is not a commons, so there were no free riders", why:"The atmosphere is a classic global commons. The ozone treaty succeeded despite this, through rules, funding and trade measures."}
    ]},
    {id:"e2u24-l5-x3", after:1, type:"order", q:"Put these steps in climate diplomacy in order.", items:[
      {t:"The IPCC is set up to assess climate science", why:"1988: the science body came first."},
      {t:"The UNFCCC is agreed and signed at the Rio Earth Summit", why:"1992: the framework treaty set the goal and principles."},
      {t:"The Kyoto Protocol sets binding targets for developed countries", why:"1997: the first protocol under the Convention."},
      {t:"The Paris Agreement asks every party for its own target (NDC)", why:"2015: the bottom-up design replaced the Kyoto Protocol’s approach."},
      {t:"The first global stocktake reviews collective progress", why:"2023: concluded at COP28 in Dubai."}
    ]},
    {id:"e2u24-l11-x1", after:3, type:"number", q:"An invented country emitted 800 million tonnes (Mt) in its base year and pledges a 35% cut. What is its target, in Mt?", answer:520, tol:0.5, unit:"Mt", why:"800 × (1 − 0.35) = 800 × 0.65 = 520 Mt. The cut itself is 800 × 0.35 = 280 Mt, and 800 − 280 = 520.", wrongs:[
      {v:280, tol:0.5, why:"280 Mt is the size of the cut, not the target. Subtract it from 800: 800 − 280 = 520."},
      {v:765, tol:0.5, why:"That subtracts 35 from 800. A 35% cut means 35 out of every 100, so multiply 800 by 0.65."},
      {v:1080, tol:0.5, why:"That adds 35% instead of cutting it. A cut makes the number smaller: 800 × 0.65."}
    ], hint2:"Target = base-year emissions × (1 − cut ÷ 100)."},
    {id:"e2u24-l11-x2", after:3, type:"mcq", q:"Which statement about the United States and the climate treaties is accurate as of December 2026?", options:[
      {t:"It left the Paris Agreement in January 2026 and is leaving the UNFCCC", ok:true, why:"Right. The Paris exit took effect on January 27, 2026. The UNFCCC withdrawal, notified in February 2026, takes effect one year later, on February 27, 2027."},
      {t:"It never joined the Paris Agreement", why:"It joined in 2016, left in 2020, rejoined in 2021 and left again in 2026."},
      {t:"Its withdrawal ended the Paris Agreement for every other country as well", why:"The Agreement continues for its other parties. One party leaving doesn’t end a treaty."},
      {t:"It left the UNFCCC in 2020", why:"In 2020 it left the Paris Agreement, not the UNFCCC. The UNFCCC withdrawal was notified in 2026."}
    ]},
    {id:"e2u24-l5-x4", after:4, type:"match", q:"Match each agreement to its key feature.", pairs:[
      ["UNFCCC (1992)","Common but differentiated responsibilities and respective capabilities","The framework convention’s core principle."],
      ["Kyoto Protocol (1997)","Binding emission targets for developed countries only","Developing countries had no binding targets under the Kyoto Protocol."],
      ["Paris Agreement (2015)","Every party sets its own target and updates it every five years","Nationally determined contributions are the heart of Paris."],
      ["Montreal Protocol (1987)","Phases out ozone-destroying chemicals; ratified by every country","It reached universal ratification in 2009."],
      ["International Health Regulations","Countries must detect and report health events that could spread abroad","The IHR are binding rules administered through the WHO."]
    ]}
   ],
   apply:{intro:"Read real climate and health commitments. Official sites change their layout from time to time; if a step doesn’t match, search for the words in quotes.", tasks:[
     {t:"Read one country’s climate pledge", how:["Open the UNFCCC’s “NDC Registry” (search for it on unfccc.int).","Choose a country, and open its latest NDC.","Find its main target: the percentage cut, the base year and the target year.","If it gives base-year emissions, work out the target on the practice sheet: base emissions in A1, the cut in A2, and `=A1*(1-A2/100)` in A3."], write:"Country… Base year and emissions… Cut and target year… Target in numbers… Anything that surprised me…"},
     {t:"Follow the Pandemic Agreement", how:["Search the WHO website (who.int) for “Pandemic Agreement” news.","Note the latest step: has the annex on sharing pathogens been agreed, and has the Agreement opened for signature?","Note the date of the newest item you read.","Write one sentence that reports the status with its date."], write:"Latest step… Date of the newest item… My one-sentence status report with its date…"}
   ], proof:"One country’s climate target, written with its base year and target year. A dated, one-sentence status report on the Pandemic Agreement."},
   read:[
     {book:"eir", where:"Chapter 15 “The Environment”", note:"Read it after this lesson: it adds common pool resource theory and the debate about a global environmental organization."},
     {book:"eirt", where:"Chapter 11 “Green Theory” (Hugh C. Dyer)", note:"For going further: how green theory challenges the state-centered lenses."},
     {book:"ospol", where:"Chapter 16, section 16.6 “Considering Poverty, Inequality, and the Environmental Crisis”", note:"Background on why environmental problems are tied to inequality between countries."}
   ]
  },
  /* ===================== LESSON 12 · Reading world news ===================== */
  {id:"e2u24-l12", title:"Reading world news like an IR student", minutes:85,
   hook:{q:"A news report says a UN resolution “orders” every country to do something. Which UN body can make decisions that bind all member states?", options:["The General Assembly","The Security Council","The Human Rights Council","UNESCO"], answer:1, reveal:"**The Security Council.** Its decisions can bind every member. Most General Assembly resolutions are recommendations. So a report that says the General Assembly “ordered” something has probably got it wrong. This lesson gives you six questions for any story about world affairs, and shows you how to check the primary document yourself."},
   goals:[
     "Use six questions on any world news story: lens, level, voices, words, numbers and the primary document",
     "Notice how word choices frame a story, and rewrite a loaded sentence neutrally",
     "Find a UN resolution by its symbol, and tell a decision from a recommendation",
     "Check who an expert works for, and tell a claim from its evidence"
   ],
   learn:[
    {h:"Six questions for any story", body:[
      {lead:"You now have a toolkit that most news readers lack. This lesson puts it to work."},
      "Use these six questions on any story about world affairs:",
      {ol:[
        "**Which lens is the story using?** Talk of threats, strength and rivals is realist. Talk of institutions, trade and rules is liberal. Talk of identity, norms and reputation is constructivist. Talk of inequality and whose interests are served is critical.",
        "**Which level?** Is it about one leader, one country’s politics, or the system as a whole?",
        "**Whose voices?** Count who is quoted: officials, experts, affected people, women, people from the Global South. Who is talked about but never heard?",
        "**Which words?** Word choices carry [[framing]], as the next part shows.",
        "**Where are the numbers from?** Every figure needs a source and a year, as in Lesson 2.",
        "**What does the primary document say?**"
      ]},
      {h:"Your turn 1"},
      "Read this invented news paragraph. In your notes, answer questions 1 to 3: the lens, the level, and whose voices are heard or missing. The answers are at the start of the next part.",
      {ex:"“Island nation signs defense pact with regional giant. The deal shows that small states must line up behind the strongest power to survive, said a defense ministry spokesperson. Analysts in two foreign capitals agreed that the balance of power in the region has shifted.”", label:"Your turn 1: the paragraph"}
    ]},
    {h:"Words carry framing", body:[
      "**Answer to Your turn 1.** **Lens**: realist (survival, the strongest power, the balance of power). **Level**: the system, because it is about how power is spread in the region. **Voices**: a defense ministry and foreign analysts are quoted. The island’s citizens, its parliament and the neighboring states are talked about but not heard.",
      "**Framing** means choosing words and details that lead readers toward one way of seeing an event. The same facts can be framed in different ways:",
      {table:[
        ["Word","Alternative","What the choice suggests"],
        ["Regime","Government","“Regime” suggests an illegitimate rule"],
        ["Militants","Fighters, armed group","“Militants” suggests extremism"],
        ["Terrorist","Armed group","A legal and political label (Lesson 7)"],
        ["Incursion","Invasion","“Incursion” makes an attack sound smaller"]
      ]},
      "Neutral writing doesn’t mean having no view. It means attributing contested words: “the group, which the government calls terrorist”, “what officials called a security operation”.",
      {h:"Your turn 2"},
      "Rewrite this invented sentence so that it reports the facts and shows whose labels are used. The answer is at the start of the next part.",
      {ex:"“The brutal regime’s thugs crushed peaceful protesters in the capital.”", label:"Your turn 2: the sentence"}
    ]},
    {h:"Go to the primary document", body:[
      "**Answer to Your turn 2 (a model).** “Security forces broke up a protest in the capital. Opposition groups said the protest was peaceful and called the forces’ action brutal; the government said the protesters were violent.” This keeps the facts, shows who says what, and leaves the reader to weigh the claims.",
      "For the last question, go to the source. UN [[security-council|Security Council]] resolutions have symbols like `S/RES/1325 (2000)`. [[general-assembly|General Assembly]] resolutions look like `A/RES/66/290`. You can read them free in the UN Digital Library (digitallibrary.un.org) and on the UN’s own pages; treaties are at treaties.un.org.",
      "Look at the **operative paragraphs**. These are the numbered ones that begin with verbs such as “Decides”, “Calls upon” or “Urges”. In a Security Council resolution, “Decides” marks a decision that can bind every member. Most General Assembly resolutions only recommend.",
      "The UN’s meetings coverage at press.un.org gives a fast summary of debates. But the UN notes that these summaries are not official records. Read the resolution itself before you rely on a summary."
    ]},
    {h:"Experts and think tanks", body:[
      "Experts quoted in the news often work at a [[think-tank|think tank]]: an organization that researches policy and tries to influence it. Examples include Chatham House in London and the Lowy Institute in Sydney. Others are the Institute for Security Studies in Pretoria and the Observer Research Foundation in New Delhi.",
      "Think tanks are funded by governments, foundations, companies and individual donors in different mixes. Check the “about” or “funding” page. Read their work as you would any {{news-opinion-sponsored|opinion or sponsored content}}: useful, but from a point of view."
    ]},
    {h:"Claim and evidence", body:[
      "When an expert makes a claim, separate the **claim** from the **evidence**. A claim says what is true or what will happen. Evidence is what supports it: data, documents, named sources.",
      {ex:"Quote: “Sanctions are clearly working, says a senior fellow at a leading institute. Exports fell 20% last year, according to the country’s customs office.”\nClaim: sanctions are working.\nEvidence: a 20% fall in exports, with a named source.\nStill missing: whether exports fell for other reasons, and who funds the institute.", label:"Example: claim and evidence"},
      {h:"Your turn 3"},
      "Read this invented quote. In your notes, write the claim, the evidence (if any), and two things you would check. The answers are at the start of the next part.",
      {ex:"“The peace deal will collapse within a year,” said an analyst at a think tank. “Everyone in the region knows it.”", label:"Your turn 3: the quote"}
    ]},
    {h:"One story, four lenses", body:[
      "**Answer to Your turn 3.** **Claim**: the deal will collapse within a year. **Evidence**: none; “everyone knows it” is not evidence. Things to check: which think tank it is, and who funds it. Also check what happened to past deals in the region, whether other experts disagree, and what the deal says about guarantees.",
      "The lenses from Unit 22 can each read the same event. None of them is “the truth”: each shows something and hides something.",
      {ex:"Story: “Neighbors sign a deal to share a river’s water.”\nRealist reading: the stronger upstream state got the better terms.\nLiberal reading: a joint commission and data sharing make cheating visible.\nConstructivist reading: years of meetings built a shared identity as river partners.\nCritical reading: farmers and fishing communities downstream weren’t consulted.\nAll four can be partly true. Asking which one the article uses tells you what it may be leaving out.", label:"Example: one story, four lenses"},
      {tip:"Agenda-setting matters too: which conflicts get covered at all? Some wars with high death tolls receive little attention abroad. Comparing outlets from different countries is the quickest way to notice this."}
    ]},
    {h:"Next: Migration Studies, and a send-off", body:[
      "Nearly every topic in this primer leads to people moving. Wars and persecution force people to flee. The 1951 Refugee Convention and its 1967 Protocol set out who counts as a refugee; the UN refugee agency UNHCR oversees them. Climate change and disasters reshape where people can live. States claim [[sovereignty]] over their borders, while human rights law protects people who cross them. And [[migration]] is one of the issues most often securitized.",
      "These threads continue in **Migration Studies**, part of International Studies (Units 19–22). It builds on the [[push-pull|push and pull factors]] you met in sociology.",
      "Thank you for working through the International Relations primer. You started with what IR studies and why it reaches into your shopping bag and your passport. You learned to look through realist, liberal, constructivist and critical lenses. You saw how the UN, international law and the global economy work. And in this unit you learned to think about war, peace and shared problems with evidence rather than slogans.",
      "Keep the habit: when the news breaks, ask whose lens, whose voice, which level, which source. The last chapter of the E-IR book, “Crossings and Candles”, is a scholar’s reflection on a long life in IR. It is a good place to end, and to begin.",
      "This is also the last lesson of the whole Social Science Primers track. Look at how far you have come. In **Units 1–4 (Sociology)** you learned to see the social forces around individual lives: culture, inequality and institutions. In **Units 5–8 (Geography)** you studied maps and place, climate and natural hazards, population and cities, and resources and the environment. In **Units 9–12 (History)** you learned how historians use evidence, and you followed the human story from the first humans to the end of the 20th century. In **Units 13–16 (Economics)** you studied scarcity, markets, the whole economy and money. In **Units 17–20 (Political Science)** you studied power and legitimacy, constitutions and systems of government, elections and rights. And in **Units 21–24 (International Relations)** you studied states and power, the main theories, cooperation and law, and war and peace.",
      {fig:'<svg viewBox="0 0 340 404"><defs><marker id="e2u24-l12-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><text x="170" y="20" text-anchor="middle">Your path through the track</text><rect class="d-soft" x="20" y="32" width="300" height="34" rx="8" stroke-width="2"/><text x="170" y="54" text-anchor="middle">Units 1–4 · Sociology</text><rect class="d-soft" x="20" y="74" width="300" height="34" rx="8" stroke-width="2"/><text x="170" y="96" text-anchor="middle">Units 5–8 · Geography</text><rect class="d-soft" x="20" y="116" width="300" height="34" rx="8" stroke-width="2"/><text x="170" y="138" text-anchor="middle">Units 9–12 · History</text><rect class="d-soft" x="20" y="158" width="300" height="34" rx="8" stroke-width="2"/><text x="170" y="180" text-anchor="middle">Units 13–16 · Economics</text><rect class="d-soft" x="20" y="200" width="300" height="34" rx="8" stroke-width="2"/><text x="170" y="222" text-anchor="middle">Units 17–20 · Political Science</text><rect class="d-gold" x="20" y="242" width="300" height="34" rx="8" stroke-width="2"/><text x="170" y="264" text-anchor="middle">Units 21–24 · International Relations (you are here)</text><path class="d-ink" d="M170 280 L170 312" stroke-width="2" marker-end="url(#e2u24-l12-ar)"/><rect class="d-sage" x="20" y="316" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="340" text-anchor="middle">Next: International Studies</text><text class="s" x="170" y="360" text-anchor="middle">start with Unit 1, Global political history</text><text class="s" x="170" y="392" text-anchor="middle">Six primers, one way of thinking.</text></svg>', alt:"Six boxes, one above the other, for the six primers in order. Units 1 to 4: Sociology. Units 5 to 8: Geography. Units 9 to 12: History. Units 13 to 16: Economics. Units 17 to 20: Political Science. Units 21 to 24: International Relations, marked “you are here”. An arrow leads to a last box: next, International Studies, starting with Unit 1. A note says six primers, one way of thinking.", cap:"The six primers build one way of thinking about the social world."},
      "Across all six primers, you practiced a way of thinking. These habits will help you read any news story, book or argument:",
      {list:[
        "**Ask for the source.** Who says this, when, and how do they know?",
        "**Give numbers with their source and year, and give ranges when experts disagree.**",
        "**Name who decided.** Look for the people and institutions behind events, and don’t blame whole peoples.",
        "**Separate “what is” from “what should be”.** Describe first; judge separately.",
        "**Compare places and times.** What seems natural in one place often looks different next to another.",
        "**Listen to people who remember differently.** State their view the way they would, before you disagree."
      ]},,
      "**Where next?** The natural next step is **International Studies**. Its **Unit 1, Global political history since 1900**, goes deeper into the century you studied, with the debates between historians. Other International Studies units cover security and peace, human rights, development, migration, the environment and world regions. They will use every tool you built here.",
      {key:"IR isn’t only about presidents and armies. It is about how billions of people, through states, organizations and their own actions, share one planet."}
    ]}
   ],
   try:[
    {id:"e2u24-l12-x1", after:1, type:"mcq", q:"Two reports describe the same event. One says “the regime’s forces”, the other “government forces”. What is the best way to understand the difference?", options:[
      {t:"The word choice frames the event: “regime” suggests illegitimacy", ok:true, why:"Right. Both may describe the same facts, but the word choice leads readers toward a view. A careful reader notices it."},
      {t:"The two reports must describe different events", why:"Different words can describe the same event. That is what framing is about."},
      {t:"“Regime” and “government” mean exactly the same thing", why:"They overlap, but “regime” usually suggests disapproval. That is why the choice matters."},
      {t:"Only the report that says “regime” has a point of view; the other is fully neutral", why:"Every report makes choices. “Government” is more neutral, but the reader should still check what is left out."}
    ]},
    {id:"e2u24-l12-x2", after:2, type:"match", q:"Match each source to what you find there.", pairs:[
      ["S/RES/1325 (2000)","A Security Council resolution","S means Security Council; RES means resolution; 1325 is its number; 2000 is the year."],
      ["A/RES/66/290","A General Assembly resolution","A means the General Assembly; 66 is the session; 290 is the resolution number."],
      ["press.un.org","Fast summaries of UN meetings, which are not official records","Useful for a quick overview, but read the document itself."],
      ["treaties.un.org","Treaty texts and lists of which states have joined","The UN’s treaty collection shows signatures, ratifications and withdrawals."]
    ]},
    {id:"e2u24-l5-x7", after:2, type:"mcq", q:"You want to know exactly what the Security Council decided in a vote yesterday. Which is the best source to read first?", options:[
      {t:"The text of the resolution itself, from the UN Digital Library or UN website", ok:true, why:"Right. Look for its S/RES symbol. The resolution is the primary document: the actual words the Council adopted."},
      {t:"A think tank’s detailed commentary on the vote, published on the same evening", why:"Commentary can help you understand it, but it is an interpretation, written from a point of view. Read the text first."},
      {t:"A social media post by a politician", why:"A post is someone’s reaction, often selective. It isn’t the decision itself."},
      {t:"The UN’s meetings coverage summary", why:"Useful and quick, but the UN notes that these summaries are not official records. The resolution text is."}
    ]},
    {id:"e2u24-l5-x6", after:4, type:"spot", q:"A news report on a UN vote. Tap the places where an IR student should stop and check, ask for a source or notice missing voices.", ask:"needs checking or a source", parts:[
      "The UN Security Council ",
      {t:"adopted a resolution on Tuesday", flag:false, why:"A plain factual statement you can verify in the UN Digital Library; nothing to flag yet."},
      ". ",
      {t:"Experts agree it will end the conflict within months", flag:true, why:"Which experts? A sweeping prediction needs named sources, and “experts agree” hides disagreement."},
      ". The text ",
      {t:"calls for a ceasefire and humanitarian access", flag:false, why:"This is checkable against the resolution text itself, the primary document."},
      ". ",
      {t:"A senior analyst at a think tank said the vote was a triumph", flag:true, why:"Who funds that think tank, and what is its point of view? An unnamed analyst from an unnamed think tank can’t be checked."},
      ". ",
      {t:"Diplomats from the five permanent members were quoted at length", flag:true, why:"Notice whose voices are missing: no one from the affected country, its civilians or its neighbors is quoted."},
      ". ",
      {t:"Fighting has killed thousands", flag:true, why:"A casualty figure needs a source and a date, as Lesson 2 showed."},
      "."
    ]},
    {id:"e2u24-l5-x5", after:5, type:"sort", q:"An article about a dispute over a shared river uses several lenses. Sort each sentence by the lens it reflects.", buckets:["Realist","Liberal","Constructivist","Critical"], items:[
      {t:"The upstream country, with the larger army, decides how much water flows down.", b:0, why:"Explaining the outcome by military power and relative strength is realist."},
      {t:"A joint commission publishes water data monthly, so cheating is visible.", b:1, why:"Institutions that share information and make cooperation checkable are a liberal theme."},
      {t:"Both governments now call themselves “river partners”, unthinkable twenty years ago.", b:2, why:"Changing identities and shared meanings are constructivist."},
      {t:"Small farmers were never asked, but large agribusiness firms helped draft the deal.", b:3, why:"Asking whose interests are served and who is excluded is the critical lens."},
      {t:"Each government worries the other will gain more from the dam.", b:0, why:"Concern about relative gains is a realist theme."},
      {t:"Growing trade makes conflict costly for both countries.", b:1, why:"Interdependence raising the cost of conflict is a liberal argument."}
    ]}
   ],
   apply:{intro:"Practice on the real world: primary documents and the news you read. The second task takes a few days; come back when you have both articles.", tasks:[
     {t:"Read one UN document yourself", how:["Search the UN Digital Library (digitallibrary.un.org) or press.un.org for a recent Security Council or General Assembly resolution. Any topic will do.","Read the operative paragraphs: the numbered ones that begin with verbs such as “Decides”, “Calls upon” or “Urges”.","Note who adopted it, what it asks for, and whether its wording suggests a binding decision or a recommendation.","Compare it with one news report of the same vote."], write:"Document symbol… Body… What it decides or asks… Binding or not… What the news report added or left out…"},
     {t:"Compare two outlets from different countries on one event", how:["Choose one international event in the news this week.","Find a report on it from two outlets based in different countries or regions.","For each, note the lens, the level, who is quoted and two key word choices.","Write what each reader would come away believing."], write:"Event… Outlet 1: lens, level, voices, words… Outlet 2: the same… The main impression each leaves…"},
     {t:"Look ahead to Migration Studies", how:["Think of one way people have moved into or out of your area, or your family’s history, if you are comfortable doing so.","Name one IR force behind it: a war, a treaty, trade, climate, a border rule.","Write one question you hope Migration Studies (International Studies, Units 19–22) will answer."], write:"The movement… The IR force behind it… My question for Migration Studies…"}
   ], proof:"Notes on one UN document compared with its news coverage. A two-outlet comparison of one event. A question for Migration Studies."},
   read:[
     {book:"eir", where:"Chapter 18 “Crossings and Candles”", note:"The book’s reflective final chapter: a good way to end the primer."}
   ]
  }
  ],
  checkpoint:["e2u24-q02","e2u24-q05","e2u24-q50","e2u24-q11","e2u24-q14","e2u24-q20","e2u24-q23","e2u24-q30","e2u24-q33","e2u24-q38","e2u24-q41","e2u24-q45"],
  cpBank:[
   {id:"e2u24-cp01", lesson:"e2u24-l1", level:1, q:"Government soldiers deliberately kill 60 unarmed villagers. No armed group is present or fighting back. In UCDP’s categories, what kind of organized violence is this?", options:[
     {t:"An intrastate conflict", why:"An intrastate conflict is fighting between a government and an armed group. Here no armed group is fighting."},
     {t:"A non-state conflict", why:"Non-state conflict is fighting between two armed groups, neither of them a government. Here a government does the killing."},
     {t:"An interstate conflict", why:"An interstate conflict is between two or more governments."},
     {t:"One-sided violence", ok:true, why:"Correct. Deliberate killing of unarmed civilians by a government or an organized group is recorded as one-sided violence."}]},
   {id:"e2u24-cp02", lesson:"e2u24-l10", level:1, q:"After a civil war, a country sets up local hearings in villages so that tens of thousands of lower-level cases can be handled close to where they happened. Which transitional justice tool is this?", options:[
     {t:"An international criminal trial", why:"International trials, like the UN tribunals, hold a small number of individuals responsible. They can’t handle tens of thousands of local cases."},
     {t:"A truth commission", why:"A truth commission establishes and publishes what happened, like Argentina’s *Nunca Más*. It doesn’t hold local hearings on each case."},
     {t:"Reparations", why:"Reparations compensate victims and remember the dead. They don’t hear cases."},
     {t:"Community justice", ok:true, why:"Yes. Local hearings for large numbers of cases are community justice, as with Rwanda’s gacaca courts (2002–2012)."}]},
   {id:"e2u24-cp03", lesson:"e2u24-l3", level:1, q:"Country A tells Country B: “Stop building that dam on our shared river by the end of the month, or we will cut off the electricity we sell you.” What is A attempting?", options:[
     {t:"Deterrence", why:"Deterrence says “don’t do this” to prevent an action that hasn’t happened. A wants B to stop building, which B is already doing."},
     {t:"Compellence", ok:true, why:"Right. Compellence says “stop doing this, or else”. Schelling noted it is usually harder than deterrence."},
     {t:"Mutually assured destruction", why:"MAD describes two nuclear rivals that can each strike back after any attack. It isn’t a demand."},
     {t:"Second-strike capability", why:"Second-strike capability is the ability to strike back after being attacked. It is a capability, not a demand."}]},
   {id:"e2u24-cp04", lesson:"e2u24-l7", level:2, q:"An army plans to strike a small supply depot, a military target, next to a crowded market. It warns residents hours ahead, but still expects civilian deaths far greater than the small military gain. Which rule is most clearly breached?", options:[
     {t:"Distinction", why:"Distinction means attacking only military targets, never civilians as such. The depot is a military target, so this rule isn’t the main problem."},
     {t:"Jus ad bellum", why:"Jus ad bellum is about whether a state may use force at all. This question is about how the fighting is conducted."},
     {t:"Proportionality", ok:true, why:"Correct. Proportionality forbids attacks where the expected harm to civilians is too great for the military gain expected."},
     {t:"Taking precautions", why:"The army took a precaution by warning residents. The breach is that the expected harm is still excessive for the gain."}]},
   {id:"e2u24-cp05", lesson:"e2u24-l2", level:2, q:"A president facing mass protests over food prices orders a confrontation with a neighbor over a disputed island, hoping the public will rally behind the government. Which explanation of war does this fit?", options:[
     {t:"Diversionary war", ok:true, why:"Yes. The diversionary war idea says leaders in trouble at home start foreign conflicts to rally the public. It is a state-level explanation, and the evidence across cases is mixed."},
     {t:"The Thucydides trap", why:"The Thucydides trap is about a rising power nearing a leading one, a system-level idea. This case is about a leader’s problems at home."},
     {t:"Groupthink", why:"Groupthink is about a small group of advisers silencing doubts. The president’s motive here is support at home."},
     {t:"The cult of the offensive", why:"The cult of the offensive was armies’ belief that attacking first is decisive. The president’s motive here is domestic support."}]},
   {id:"e2u24-cp06", lesson:"e2u24-l9", level:2, q:"A minister declares that a foreign streaming service is “an existential threat to our national culture” and asks for emergency powers to ban it. Parliament and the public reject the claim. In Copenhagen School terms, what happened?", options:[
     {t:"A successful act of securitization", why:"Securitization succeeds only when the audience accepts that extraordinary measures are justified. Here the audience rejected it."},
     {t:"Desecuritization", why:"Desecuritization means bringing an issue that was treated as security back into ordinary politics. This issue was never accepted as security."},
     {t:"A securitizing move that failed", ok:true, why:"Right. The minister made the speech act, but without the audience’s acceptance it remains only a securitizing move."},
     {t:"Human security", why:"Human security is about people’s freedom from fear and want. The minister was trying to frame culture as a threat to the nation."}]},
   {id:"e2u24-cp07", lesson:"e2u24-l10", level:2, q:"A host government withdraws its permission for a UN peacekeeping mission and asks it to leave. Which basic principle of peacekeeping is most directly affected?", options:[
     {t:"Impartiality", why:"Impartiality is about treating the parties even-handedly. The problem here is that a main party no longer agrees to the mission’s presence."},
     {t:"No use of force except in self-defense", why:"This principle limits what peacekeepers may do with force. Nothing here involves fighting."},
     {t:"Peacebuilding", why:"Peacebuilding is the longer work of making peace last. It is not one of peacekeeping’s three basic principles."},
     {t:"Consent of the main parties", ok:true, why:"Correct. Peacekeeping rests on the consent of the main parties. When the host government withdraws consent, the mission’s basis is undermined."}]},
   {id:"e2u24-cp08", lesson:"e2u24-l5", level:2, q:"Villages around a lake agree catch rules that suit local fish, choose their own members to check catches, and fine repeat cheats more each time. Overfishing stops. Whose work does this support?", options:[
     {t:"Garrett Hardin’s: shared resources are always ruined", why:"Hardin thought commons would be ruined without state control or private property. These users managed the lake themselves."},
     {t:"Mancur Olson’s: groups can never cooperate", why:"Olson showed that large groups find cooperation hard, not impossible. And this case shows a community succeeding."},
     {t:"Elinor Ostrom’s: users can run a commons themselves", ok:true, why:"Yes. Local rules, monitoring by users and gradually rising penalties are among the features Ostrom found in commons that lasted for centuries."},
     {t:"Thomas Schelling’s: threats prevent attacks", why:"Schelling wrote about deterrence and compellence between states. He did not write about managing shared resources."}]},
   {id:"e2u24-cp09", lesson:"e2u24-l12", level:3, q:"A headline says: “Deadliest year ever for war, warns analyst at leading think tank.” The article gives no dataset or year. What should an IR student check first?", options:[
     {t:"Nothing more: an analyst at a leading think tank is a good enough source", why:"Experts are useful but speak from a point of view. A claim about numbers needs a source and a year."},
     {t:"Only whether this year’s total is bigger than last year’s total", why:"That skips the key questions: which dataset, which definitions, and whether it counts deaths, rates or conflicts."},
     {t:"Which dataset and year it uses, and whether it counts deaths or rates", ok:true, why:"Right. Conflict figures depend on the dataset’s definitions and on whether they count deaths or rates, and every number needs a source and a year. Checking who funds the think tank is a good next step."},
     {t:"Whether several other news sites have repeated the same headline", why:"Repetition doesn’t check accuracy. Many sites can copy the same unsourced claim."}]},
   {id:"e2u24-cp10", lesson:"e2u24-l3", level:3, q:"A rising power’s navy grows close to the size of the leading power’s. Each side’s new ships alarm the other, which builds more. Which pair of ideas describes this best?", options:[
     {t:"Power transition, and an arms race driven by the security dilemma", ok:true, why:"Correct. A challenger nearing the leader is power transition theory (a system-level idea). Each side building in response to the other is an arms race, the security dilemma in motion."},
     {t:"Diversionary war, and compellence", why:"Diversion is about leaders rallying the public at home, and compellence is a demand to stop something. Neither describes two navies racing."},
     {t:"The greed explanation of civil war, and a commitment problem", why:"Greed (opportunity) explains rebellions inside countries. This is a rivalry between two states building ships."},
     {t:"Groupthink at the individual level, and mutually assured destruction", why:"Nothing here describes a small group silencing doubts, and MAD refers to nuclear second-strike forces, not a naval race."}]},
   {id:"e2u24-cp11", lesson:"e2u24-l10", level:3, q:"In peace talks, rebel leaders say they will sign only if they are promised amnesty. Human rights groups warn that amnesty invites future abuse. Which dilemma is this, and why might the rebels insist?", options:[
     {t:"Positive versus negative peace; the rebel leaders are caught in groupthink", why:"Galtung’s terms describe kinds of peace, not this trade-off. And nothing suggests a small group silencing doubts."},
     {t:"Peace versus justice; disarmed rebels fear later punishment (a commitment problem)", ok:true, why:"Right. Trading prosecution for peace is the peace versus justice dilemma. Rebels asked to give up their weapons fear the government will break its promises later."},
     {t:"There is no dilemma: research proves that amnesty always ends civil wars", why:"The unit says this dilemma has no single answer. Some argue amnesties help end wars; others argue impunity invites future abuse."},
     {t:"Hard versus soft power; amnesty is an indivisible issue for both sides", why:"Amnesty can be offered or not, in many forms, so it isn’t indivisible. And the trade-off is about justice, not kinds of power."}]},
   {id:"e2u24-cp12", lesson:"e2u24-l11", level:3, q:"A government calls climate change “an existential threat to our nation” and passes emergency laws that cut its emissions fast. Its neighbors keep emitting, saving money while still enjoying any benefit to the climate. Which two concepts fit?", options:[
     {t:"Desecuritization, and a solved tragedy of the commons", why:"The government moved climate into emergency politics, the opposite of desecuritization. And with neighbors still emitting, the commons problem isn’t solved."},
     {t:"Deterrence, and Ostrom’s local rules for managing a commons", why:"Deterrence prevents attacks by threatening costs. Ostrom’s rules are about users jointly managing a commons, which is missing here."},
     {t:"Human security, and compellence aimed at the neighbors", why:"Nothing threatens the neighbors to make them stop. And the government framed the issue as a threat to the nation, not to people’s daily lives."},
     {t:"Securitization, and neighbors free riding on a global public good", ok:true, why:"Yes. Calling climate an existential threat to justify emergency measures is securitization. The neighbors enjoy a shared benefit without paying for it: free riding."}]}
  ],
  codex:[
   {id:"war-and-conflict", title:"War and armed conflict", aka:["armed conflict","civil war","interstate war","conflict data"], tags:["international relations","war","data"],
    summary:"How researchers define and count wars and armed conflicts, the main kinds, and what the data shows about trends.",
    levels:{
     starter:[
      "To compare wars across countries and decades, researchers need a shared rulebook, the way soccer needs the same rules in every stadium. In International Relations, [[war]] means organized, political and sustained armed violence.",
      "The best-known rulebook comes from the Uppsala Conflict Data Program (UCDP) in Sweden. It counts a **state-based armed conflict** when fighting over government or territory, with a state’s government on at least one side, kills at least **25 people in battle in one calendar year**. It calls it a **war** at **1,000 battle-related deaths** in a year.",
      "Most conflicts since 1946 have been fought **inside** countries ([[civil-war|civil wars]]) rather than between them ([[interstate-war|interstate wars]]), often with outside states sending troops.",
      {key:"Always ask which dataset, which definition and which year before trusting a number about wars."},
      "Researchers also record violence in which no government fights, such as battles between rival armed groups, and deliberate attacks on unarmed civilians."
     ],
     builder:[
      "UCDP records three families of organized violence:",
      {list:[
        "**State-based armed conflict**, in four kinds: interstate (government against government), intrastate (government against armed groups at home), [[internationalized-conflict|internationalized intrastate]] (the same, with foreign troops fighting on a side) and extrasystemic (a state against a group outside its territory, mostly colonial wars).",
        "**Non-state conflict**: two organized armed groups, neither a government, fighting each other (for example rival cartels).",
        "**One-sided violence**: a government or organized group deliberately killing unarmed civilians."
      ]},
      "[[conflict-data|Conflict data]] show long-term patterns. Interstate wars became rare after 1945. Conflicts inside countries rose during decolonization and the Cold War, reached a high point in the early 1990s, fell, then rose again from the 2010s to new records in the 2020s. Internationalization has also grown.",
      "UCDP’s release of June 2026 recorded **65** state-based conflicts in 2025 (the most since 1946), **8** of them interstate (also a record), **13** wars (the most since 1992) and about **244,600** deaths in organized violence, the second-deadliest year since 1994. One-sided violence killed about 76,500 people, mostly linked to the war in Sudan.",
      {tip:"A record number of conflicts is not the same as a record number of deaths, and neither is the same as a record rate per person."},
      "Two cautions when using these figures. Numbers are revised as better information arrives, so cite the release (“UCDP, 2025 data, June 2026”). And the world’s population is more than three times what it was in 1950, so comparisons across decades are clearer as deaths per 100,000 people than as raw totals."
     ],
     pro:[
      "**Definitions drive counts.** The Correlates of War project (from 1963) uses a 1,000-death threshold per year for war and its own categories; UCDP uses 25 deaths for armed conflict and counts by calendar year. Coding a conflict also requires a stated “incompatibility” over government or territory, which is why some violence (for example much criminal violence) falls outside state-based conflict.",
      "**Measurement problems.** Deaths are reported as best estimates with low and high bounds; data for earlier years are revised as sources improve. UCDP counts direct deaths from violence. Indirect deaths from disease, hunger and collapsed services can be larger in some wars but are contested and not included.",
      "**Trend debates.** The decline argument (Pinker, 2011; Goldstein, 2011) emphasizes falling battle deaths relative to population since 1945. Critics (Braumoeller, *Only the Dead*, 2019) find no clear decline in the rate at which wars start; statisticians such as Cirillo and Taleb stress that conflict deaths have fat-tailed distributions, so rare huge wars dominate and short calm periods are weak evidence. Gaddis’s “long peace” (1986–87) describes the absence of great-power war since 1945 without settling why.",
      "**“New wars.”** Kaldor (1999) argued post-Cold War conflicts differ in goals (identity), methods (targeting civilians) and finance (globalized war economies); Kalyvas (2001) argued many of these features are old and partly reflect changed reporting.",
      "**Law.** [[international-humanitarian-law|International humanitarian law]] (the Hague Conventions of 1899 and 1907, the Geneva Conventions of 1949 and the 1977 Protocols) governs conduct in war (jus in bello) regardless of who started it; the UN Charter governs resort to force (jus ad bellum).",
      "**Other datasets.** ACLED (the Armed Conflict Location & Event Data project) records individual events such as battles, protests and attacks, which suits tracking violence week by week. Event data and annual conflict data answer different questions, so their counts are not directly comparable."
     ]
    },
    related:["causes-of-war","peacekeeping","levels-of-analysis","international-law","reading-world-news"],
    read:[{book:"eir", where:"Chapter 11 “Protecting People”"}],
    sources:[
      {t:"UCDP definitions (Uppsala University)", url:"https://www.uu.se/en/department/peace-and-conflict-research/research/ucdp/ucdp-definitions"},
      {t:"UCDP: record number of conflicts between states (Uppsala University press release, 9 June 2026)", url:"https://www.uu.se/en/press/press-releases/2026/2026-06-09-ucdp-record-number-of-conflicts-between-states"}
    ], checked:"2026-12"},

   {id:"causes-of-war", title:"Causes of war", aka:["why wars happen","bargaining model of war"], tags:["international relations","war","theory"],
    summary:"Explanations of why wars start, sorted by level of analysis, plus the bargaining puzzle and theories of civil war.",
    levels:{
     starter:[
      "A dropped cigarette starts a fire only if the forest is dry. Wars are similar: they have an **immediate cause** (the spark, such as an assassination) and **underlying causes** (the fuel: rivalry, fear, ambitions, weak institutions).",
      "IR sorts underlying causes by [[levels-of-analysis|level]]: the **individual** (leaders’ beliefs and mistakes), the **state** (how a country is governed, nationalism, economic interests) and the **international system** (no world government, shifting power, alliances). Kenneth Waltz organized his 1959 book *Man, the State, and War* around these three “images”.",
      "The 1914 crisis that began the First World War is the classic case: an assassination in Sarajevo sparked a war fueled by two alliance blocs, rigid war plans, nationalism and leaders’ misjudgments.",
      {key:"Good explanations combine levels; “the one cause of the war” is almost always too simple."},
      "A useful habit is to ask, for each explanation, what would have had to be different for the war not to happen, and at which level that difference is found."
     ],
     builder:[
      {table:[
        ["Level","Typical explanations","Main critique"],
        ["Individual","Human nature; misperception (Jervis, 1976); groupthink","Leaders act under constraints; can’t explain timing alone"],
        ["State","Regime type; diversionary war; nationalism; economic interests; military doctrines","Very different states have fought wars"],
        ["System","Anarchy; security dilemma; balance of power; power transition (Organski, 1958)","The system changes slowly; most power shifts don’t end in war"]
      ]},
      "**The bargaining puzzle.** Because war is costly, there is almost always a deal both sides prefer to fighting. James Fearon’s 1995 article “Rationalist Explanations for War” gave three reasons wars still happen: **private information** with incentives to bluff, **commitment problems** (promises today may be broken tomorrow, for example by a rising power or a government after rebels disarm) and **indivisible issues**.",
      "**Civil wars.** Collier and Hoeffler (2004) stressed opportunity (rebellion that can fund itself); Fearon and Laitin (2003) stressed weak states, poverty and rough terrain, finding ethnic diversity alone a poor predictor; Cederman, Gleditsch and Buhaug (2013) found political exclusion and inequality between groups matter.",
      "**Example, 1914.** At the system level, there were two alliance blocs and Germany’s rise. At the state level, there were rigid mobilization plans and nationalism. At the individual level, leaders made risky choices and misjudgments. Each level answers a different question: the system explains why tension was high, the state level why the crisis escalated so fast, and the individual level why particular choices were made in July 1914."
     ],
     pro:[
      "**Power transition and the “Thucydides trap.”** Allison (*Destined for War*, 2017) found war in 12 of 16 cases over five centuries in which a rising power challenged a ruling one. Critics question case selection and note that preventive logic can also lead to accommodation. The original line comes from Thucydides (I.23): the growth of Athenian power and the fear it caused in Sparta.",
      "**Bargaining extensions.** Commitment problems explain preventive wars, wars over rapidly shifting power and the difficulty of ending civil wars; Barbara Walter showed that third-party guarantees help rebels accept disarmament. Information problems explain why wars often end once fighting reveals true strength.",
      "**1914 historiography.** Fritz Fischer (1961) placed primary responsibility on German war aims; later scholars stressed the “cult of the offensive” (Van Evera, Snyder, 1984) and alliance dynamics; Christopher Clark’s *The Sleepwalkers* (2012) distributed responsibility across capitals. The levels of analysis help map these arguments but don’t adjudicate them.",
      "**Cautions.** Explanations from single dramatic cases generalize poorly; quantitative studies trade depth for breadth. “Ancient hatreds” accounts are generally rejected by researchers in favor of political mechanisms: exclusion, fear, elite mobilization and opportunity.",
      {tip:"When reading a claim about why a war began, ask what would have to change for it not to happen, and at which level that change would happen."},
      "**Peace as well as war.** The same levels explain why wars don’t happen: deterrence and the balance of power (system), democratic institutions and trade interests (state), cautious leaders (individual). Explanations of the absence of great-power war since 1945 draw on all three, which is why they remain contested."
     ]
    },
    related:["war-and-conflict","levels-of-analysis","realism","democratic-peace","kenneth-waltz"],
    read:[{book:"ospol", where:"Chapter 14, section 14.4 “Using Levels of Analysis to Understand Conflict”"}],
    sources:[
      {t:"OpenStax Introduction to Political Science (source repository)", url:"https://github.com/openstax/osbooks-introduction-political-science"}
    ], checked:"2026-11"},

   {id:"security-studies", title:"Security studies", aka:["security","traditional security","deterrence","arms control"], tags:["international relations","security"],
    summary:"The branch of IR that asks security for whom, from what and by what means, from deterrence and arms races to widened agendas.",
    levels:{
     starter:[
      "Feeling secure can mean a lock on the door, a steady income or a hospital nearby. [[security-studies|Security studies]] asks the same questions about the world: security **for whom**, **from what**, and **by what means**?",
      "For most of the 20th century the answer was narrow: the **state** must be safe from **military** attack by other states, using armies, alliances and [[deterrence]], the threat of punishment that stops an attack before it starts.",
      "Since the Cold War ended, scholars have widened the agenda to disease, climate, crime and economic shocks, and deepened it to the security of people and communities as well as states.",
      {key:"How you define security decides what you spend money on."},
      "Security studies now ranges from nuclear strategy to food, health and cyber security, but its core questions stay the same."
     ],
     builder:[
      "**Deterrence** needs capability, credibility and communication. Thomas Schelling (*Arms and Influence*, 1966) contrasted deterrence (“don’t do this”) with compellence (“stop, or else”). Nuclear deterrence rests on **second-strike capability**; when both sides have it, the result is [[mutually-assured-destruction|mutually assured destruction]].",
      "An [[arms-race|arms race]] is the [[security-dilemma|security dilemma]] in motion: each side’s build-up looks threatening to the other. **Arms control** limits weapons by agreement (the Partial Test Ban Treaty of 1963; the INF Treaty of 1987, which ended in 2019; and New START of 2010, which expired in February 2026), while **disarmament** reduces or removes them.",
      "The **Cuban Missile Crisis** (October 1962) is the classic case of deterrence under strain: Soviet missiles in Cuba, a US naval quarantine, and a deal in which the missiles were removed, the US pledged not to invade Cuba and secretly agreed to remove missiles from Turkey.",
      "**Widening** brought [[human-security|human security]], environmental security and cyber security. The Copenhagen School’s [[securitization|securitization]] theory asks how issues get labeled as security at all.",
      "Arms control can lower costs and risks even between rivals who distrust each other, because each side gains from predictability. Verification (inspections, satellites, data exchanges) is what makes such deals credible."
     ],
     pro:[
      "Arnold Wolfers (1952) called national security “an ambiguous symbol”. Barry Buzan’s *People, States and Fear* (1983, second edition 1991) proposed sectors of security (military, political, economic, societal, environmental); with Ole Wæver and Jaap de Wilde (*Security: A New Framework for Analysis*, 1998) this became the Copenhagen School.",
      "**Securitization** has five components: a securitizing actor, a referent object, a speech act, an audience and extraordinary measures. A move succeeds only when the audience accepts it. Wæver favored **desecuritization**. Critics point to the “silent security dilemma” of those who cannot speak (Lene Hansen, 2000), a Western-centric model of politics, and the difficulty of identifying the audience.",
      "There are other schools too. The **Welsh (Aberystwyth) School** of critical security studies (Ken Booth) ties security to human emancipation; the **Paris School** studies the routine practices of security professionals (border agencies, data systems) rather than dramatic speeches.",
      "**Cyber** strains deterrence through attribution delays, effects below the threshold of armed attack, and spillover. Responses include the UN expert group norms (2015) and the expert *Tallinn Manual* (2013, second edition 2017), which is not a treaty.",
      {tip:"Ask of any security claim: who is the referent object, who is speaking, who is the audience, and what is being justified?"},
      "**Lenses on arms control.** Defensive realists see it as a way to soften the security dilemma; offensive realists doubt states will accept limits when they could gain an advantage. Liberal institutionalists stress verification and transparency, which make cheating visible. Constructivists point to norms, such as the taboo on using nuclear weapons and the stigma attached to chemical weapons, that shape what states see as acceptable."
     ]
    },
    related:["human-security","nuclear-weapons","terrorism-ir","realism","causes-of-war"],
    read:[{book:"eirt", where:"Chapter 14 “Securitisation Theory”"}],
    sources:[
      {t:"UN: Human security", url:"https://www.un.org/humansecurity/"}
    ], checked:"2026-11"},

   {id:"human-security", title:"Human security", aka:["freedom from fear","freedom from want"], tags:["international relations","security","development"],
    summary:"An approach that puts people, not territory, at the center of security: freedom from fear and freedom from want.",
    levels:{
     starter:[
      "For most people, the daily dangers are not foreign tanks but hunger, illness, violence on the street or losing a job. [[human-security|Human security]] puts these at the center: it asks whether **people** are safe, not only whether borders are.",
      "The idea was launched by the UN Development Programme’s *Human Development Report 1994*, subtitled “New Dimensions of Human Security”, which equated security “with people rather than territories, with development rather than arms”.",
      "It is often summed up as **freedom from fear** (from violence) and **freedom from want** (from poverty and deprivation).",
      {key:"Human security doesn’t replace state security; it asks what states are for."},
      "It asks a simple question about any crisis: are the people affected safe from violence, and do they have what they need to live with dignity?"
     ],
     builder:[
      "The 1994 report listed seven areas of human security:",
      {list:[
        "**Economic** (secure income) and **food** (enough to eat)",
        "**Health** (protection from disease) and **environmental** (clean air, water, land)",
        "**Personal** (freedom from violence, including at home) and **community** (safety of groups and identities)",
        "**Political** (basic rights, freedom from repression)"
      ]},
      "In 2012 the UN General Assembly (resolution 66/290) agreed that human security addresses “widespread and cross-cutting challenges to the survival, livelihood and dignity” of people. States such as Canada, Japan and Norway championed the idea in the 1990s and 2000s; it helped drive the 1997 treaty banning anti-personnel landmines and informed the [[responsibility-to-protect|responsibility to protect]].",
      {tip:"Use the seven areas as a checklist when you read about any crisis: which kinds of security are at stake, and for whom?"},
      "**Example:** the 1997 Mine Ban Treaty (often called the Ottawa Treaty) came out of a campaign by NGOs, the International Campaign to Ban Landmines, working with like-minded governments. The campaign and its coordinator Jody Williams received the Nobel Peace Prize in 1997. It showed how a human security framing can change which weapons states treat as acceptable.",
      "Human security links naturally to the [[sustainable-development-goals|Sustainable Development Goals]] (Unit 23), which set targets for poverty, hunger, health and peaceful societies."
     ],
     pro:[
      "**Broad versus narrow.** A “broad” school (following the 1994 report and the 2003 Commission on Human Security co-chaired by Sadako Ogata and Amartya Sen) includes want; a “narrow” school focuses on protecting people from violence. The narrow version is easier to operationalize; the broad version reflects what people actually fear.",
      "**Critiques.** Roland Paris (2001) called human security “hot air” as an analytical concept: so wide it can’t guide research or priorities. Some Global South governments see it as a cover for intervention, at odds with [[non-interference]]; critical scholars argue it can depoliticize problems by turning them into technical tasks for donors. Supporters reply that it reorients policy toward where most deaths occur.",
      "**Relation to securitization.** Calling poverty or disease “security” can mobilize resources, but also invites emergency logic and military actors into areas that might be better handled through ordinary politics. This tension connects the human security and securitization literatures.",
      "**In practice**: the UN Trust Fund for Human Security (established 1999) funds integrated, people-centered projects that combine protection with empowerment.",
      "**Measurement.** Because human security covers so much, researchers usually measure its parts (food insecurity, homicide rates, access to health care) rather than one index. Debate continues about whether it is best treated as an analytical concept, a policy agenda or a moral claim."
     ]
    },
    related:["security-studies","responsibility-to-protect","development-ir","global-health-governance"],
    read:[{book:"eir", where:"Chapter 11 “Protecting People”"}],
    sources:[
      {t:"UNDP: Human Development Report 1994", url:"https://hdr.undp.org/content/human-development-report-1994"},
      {t:"UN: Human security", url:"https://www.un.org/humansecurity/"}
    ], checked:"2026-11"},

   {id:"nuclear-weapons", title:"Nuclear weapons and the NPT", aka:["NPT","nuclear proliferation","nuclear deterrence"], tags:["international relations","security","arms control"],
    summary:"Who has nuclear weapons, how deterrence works, and the bargain at the heart of the Non-Proliferation Treaty.",
    levels:{
     starter:[
      "A single nuclear weapon can destroy a city. Since 1945 they have been used in war only twice, at Hiroshima and Nagasaki, but they shape world politics every day.",
      "SIPRI estimated that in January 2026 nine states had nuclear weapons: the United States, Russia, the United Kingdom, France, China, India, Pakistan, North Korea and Israel (which neither confirms nor denies it), with about 12,187 warheads between them.",
      "The [[non-proliferation-treaty|Non-Proliferation Treaty]] (NPT) tries to stop [[nuclear-proliferation|proliferation]], the spread of these weapons. Opened for signature in 1968 and in force since 1970, it has 191 states parties.",
      {key:"The NPT is a bargain: no new nuclear-armed states, disarmament talks by all, and peaceful nuclear energy for everyone."},
      "Nuclear weapons also shaped the Cold War’s logic of [[deterrence]]: each superpower was kept from attacking by the certainty of being destroyed in return."
     ],
     builder:[
      {list:[
        "**Non-proliferation:** states without weapons promise not to acquire them and accept inspections by the International Atomic Energy Agency (IAEA).",
        "**Disarmament:** Article VI commits all parties to negotiate in good faith on ending the arms race and on nuclear disarmament.",
        "**Peaceful use:** all parties may develop nuclear energy for peaceful purposes."
      ]},
      "The treaty recognizes five nuclear-weapon states, those that had exploded a nuclear device before January 1, 1967: the United States, the Soviet Union (now Russia), the United Kingdom, France and China. India, Israel and Pakistan never joined; North Korea announced its withdrawal in 2003. The treaty was extended indefinitely in 1995.",
      "SIPRI estimated that in January 2026 there were about 12,187 warheads in total, about 9,745 in military stockpiles and about 4,012 deployed with missiles and aircraft; Russia and the United States held around 83% of the stockpiled (usable) warheads. New START, the last treaty limiting their strategic forces, expired on February 5, 2026, without a replacement. Russia said it would keep to the central limits as long as the United States did; at the time of writing, no new treaty had been agreed.",
      "**Rollback is possible:** South Africa dismantled its weapons around 1990–91; Belarus, Kazakhstan and Ukraine gave up Soviet weapons in the 1990s. Nuclear-weapon-free zones cover Latin America and the Caribbean (1967), the South Pacific (1985), Southeast Asia (1995), Africa (1996) and Central Asia (2006).",
      "**Inspections:** the International Atomic Energy Agency (IAEA) checks, through safeguards agreements, that nuclear material in non-nuclear-weapon states is not diverted to weapons."
     ],
     pro:[
      "**Deterrence debates.** Kenneth Waltz argued that the spread of nuclear weapons could stabilize relations by raising the cost of war; Scott Sagan argued that organizational routines, accidents and civil–military problems make proliferation dangerous (*The Spread of Nuclear Weapons: A Debate*, 1995). The “nuclear taboo” literature (Nina Tannenwald) argues that a norm, not only deterrence, explains non-use since 1945.",
      "**The disarmament pillar.** Many non-nuclear states argue that the nuclear-weapon states have not met Article VI. This frustration helped produce the Treaty on the Prohibition of Nuclear Weapons (adopted 2017, in force January 22, 2021), which none of the nine nuclear-armed states has joined; supporters see it as building a norm, opponents as undermining the NPT.",
      "**Review conferences** are held every five years. Those of 2015, 2022 and 2026 all ended without an agreed final document, reflecting disputes over disarmament, the Middle East, Iran, the war in Ukraine and compliance.",
      "**Data caution.** Warhead numbers are estimates based on public information; SIPRI notes that the end of New START removed treaty-based official data on US and Russian strategic forces. Always cite the source and the reference date (“SIPRI, January 2026”).",
      "**Testing’s legacy.** Nuclear testing left lasting harm far from the capitals that ordered it: in the Marshall Islands, at Semipalatinsk in Kazakhstan, in the Algerian Sahara and in French Polynesia, communities still live with its health and environmental effects."
     ]
    },
    related:["security-studies","causes-of-war","international-law","kenneth-waltz"],
    sources:[
      {t:"SIPRI Yearbook 2026, chapter 8: World nuclear forces (PDF)", url:"https://www.sipri.org/sites/default/files/YB26%2008%20World%20Nuclear%20Forces.pdf"},
      {t:"UNODA: Treaty on the Non-Proliferation of Nuclear Weapons", url:"https://disarmament.unoda.org/wmd/nuclear/npt/"},
      {t:"United Nations: 2026 NPT Review Conference", url:"https://www.un.org/en/conferences/npt2026"}
    ], checked:"2026-12"},

   {id:"terrorism-ir", title:"Terrorism", aka:["terrorism","counter-terrorism","transnational terrorism"], tags:["international relations","security","law"],
    summary:"Why terrorism has no agreed international definition, what most definitions share, and how states respond.",
    levels:{
     starter:[
      "Everyone seems to know terrorism when they see it, yet governments have argued for decades about how to define it. “One person’s terrorist is another’s freedom fighter” sums up the problem.",
      "Most scholars agree on a core: [[terrorism]] is **violence or the threat of violence**, for a **political, religious or ideological aim**, deliberately aimed at **civilians or non-combatants**, intended to **spread fear** among a wider audience than the immediate victims. It is usually carried out by **non-state** groups.",
      "The label matters: it can bring special legal powers, sanctions and bans on talking to a group. Careful writers say who uses it.",
      {key:"There is still no single agreed definition of terrorism in international law."},
      "Terrorism is a tactic as well as a label for groups: an armed group may use it alongside other methods, which is one reason labels are argued over."
     ],
     builder:[
      "A UN committee was created in 1996 (General Assembly resolution 51/210) and began negotiating a **draft comprehensive convention** in 2000; it has not been concluded. In December 2024 the General Assembly recommended a working group to try to finalize it.",
      "Meanwhile, **19 universal legal instruments** (1963–2014) criminalize specific acts: hijacking, attacks on diplomats, hostage-taking, bombings, financing terrorism, nuclear terrorism and more.",
      "Two disputes keep the general definition stuck: whether armed struggles for **self-determination** or against **foreign occupation** are excluded, and whether acts by **state armed forces** are covered. Nelson Mandela’s ANC was labeled terrorist by apartheid South Africa; Mandela stayed on a US watch list until 2008.",
      "David Rapoport described modern terrorism in four “waves”: anarchist, anti-colonial, New Left and religious. [[globalization|Globalization]] has made many groups transnational in funding, recruitment and reach.",
      "**Responses** range from policing, intelligence sharing and cutting off finance to military action and programs that try to prevent radicalization. Each raises questions about rights and effectiveness. Labeling a group or issue as terrorist is also a powerful [[securitization|securitizing]] move."
     ],
     pro:[
      "**Definitional scholarship.** Alex Schmid’s work, including a revised academic consensus definition (2011), catalogs hundreds of definitions; debates include whether “state terrorism” is a useful category, whether attacks on soldiers off duty count, and how to separate terrorism from insurgency (which may use terrorism as one tactic).",
      "**Counter-terrorism trade-offs.** Measures such as surveillance, detention, listing and financial controls can conflict with human rights and humanitarian action; UN Security Council resolutions after 2001 (for example 1373) required states to criminalize terrorist financing. Critical terrorism studies question who gets labeled and why, and how “terrorism” is securitized.",
      "**Evidence on effectiveness.** Research suggests most terrorist groups end through policing or joining politics rather than military defeat (a 2008 RAND study of 648 groups, *How Terrorist Groups End* by Seth Jones and Martin Libicki, is the best-known example), though findings depend on how “ending” is coded.",
      "**Reporting practice.** Attribute labels (“designated as terrorist by…”), separate the act from the group’s cause, and avoid amplifying perpetrators’ propaganda.",
      "**Data.** Event databases such as the Global Terrorism Database (University of Maryland) record attacks using their own inclusion rules, so counts vary between sources, and trends depend on whether attacks inside ongoing wars are included.",
      "**Who gets labeled.** Studies of media coverage have found that similar attacks can receive very different coverage and labels depending on who the perpetrators and victims are, another reason to attribute labels carefully."
     ]
    },
    related:["security-studies","non-state-actors","international-law","reading-world-news"],
    read:[{book:"eir", where:"Chapter 14 “Transnational Terrorism”"}],
    sources:[
      {t:"UN Office of Counter-Terrorism: International legal instruments", url:"https://www.un.org/counterterrorism/international-legal-instruments"},
      {t:"UN Office of Legal Affairs: Ad Hoc Committee established by General Assembly resolution 51/210", url:"https://legal.un.org/committees/terrorism/"}
    ], checked:"2026-11"},
   {id:"peacekeeping", title:"Peacekeeping", aka:["UN peacekeeping","blue helmets"], tags:["international relations","peace","united nations"],
    summary:"Missions of soldiers, police and civilians that help parties keep a ceasefire or peace deal and protect civilians, under three principles.",
    levels:{
     starter:[
      "Imagine two neighbors who have agreed to stop fighting but don’t trust each other. A respected third person standing between them, watching and reporting, can help the truce hold. That is the basic idea of [[peacekeeping]].",
      "UN peacekeepers (often called “blue helmets”) are soldiers, police and civilians lent by member states. They work under three principles: **consent** of the main parties, **impartiality**, and **no use of force except in self-defense and defense of the mandate**.",
      "The first UN mission began in 1948 in the Middle East. UN peacekeepers won the Nobel Peace Prize in 1988.",
      {key:"Peacekeepers are not there to win a war; they help the parties keep the peace they have agreed."},
      "Their blue helmets and berets make them recognizable to all sides. Regional organizations such as the African Union run peace operations too."
     ],
     builder:[
      "Peacekeeping isn’t named in the UN Charter; it grew in practice, between peaceful settlement (Chapter VI) and enforcement (Chapter VII). The Security Council creates each mission and sets its **mandate**.",
      {table:[
        ["Type","Main tasks","Example"],
        ["Traditional","Monitor ceasefires, patrol buffer zones","UN force in Cyprus, since 1964"],
        ["Multidimensional","Also elections, police, human rights, returns","Namibia 1989–1990; Cambodia 1992–1993"],
        ["Protection-focused","Protect civilians, sometimes robustly","Sierra Leone from 1999 and many later missions"]
      ]},
      "**Failures** shaped reform: the UN force in Rwanda was cut as the 1994 genocide began; the Srebrenica “safe area” fell in 1995. The **Brahimi Report** (2000) called for clear, achievable mandates and adequate resources. Serious harms by personnel, including sexual exploitation and abuse and the cholera outbreak in Haiti linked to a UN base (the UN apologized in 2016), damaged trust.",
      "**Regional peacekeeping** is common too: ECOWAS forces in Liberia from 1990 and African Union missions in Somalia from 2007, for example.",
      "**How a mission is born:** the Security Council adopts a resolution setting the mandate; member states volunteer troops and police; the General Assembly approves a separate peacekeeping budget; and the mission reports back regularly so the Council can renew, change or end it. Because the Council decides, the permanent members’ [[veto]] matters."
     ],
     pro:[
      "**Evidence.** Virginia Page Fortna (*Does Peacekeeping Work?*, 2008) found that peacekeeping substantially lowers the risk of war resuming after ceasefires. Studies by Lisa Hultman, Jacob Kathman and Megan Shannon found larger UN troop and police deployments associated with fewer civilian and battlefield deaths. Effects depend on mandate, size, quality and the parties’ consent.",
      "**Tensions.** Robust mandates and offensive tasks strain impartiality and expose peacekeepers to attack; host governments can withdraw consent; troop contributors (mostly from the Global South) bear the risks while richer states pay much of the budget. Budgets are assessed separately from the regular UN budget.",
      "**Current figures change.** The number of missions and personnel shifts as missions open, shrink and close; check peacekeeping.un.org for the latest data rather than relying on remembered numbers.",
      "Hammarskjöld’s phrase “Chapter Six and a Half” is widely attributed to him, but it captures practice rather than law: missions now often operate under Chapter VII mandates for specific tasks.",
      "**Women in peacekeeping.** Following resolution 1325 (2000), the UN has set targets for more women among peacekeepers. Supporters argue mixed teams can reach more of the local population; researchers caution against assuming women are naturally more peaceful.",
      "**Exit.** Missions are hard to end well: leaving too early risks relapse, while staying too long can breed dependence and resentment."
     ]
    },
    related:["peacebuilding","united-nations","un-security-council","war-and-conflict","responsibility-to-protect"],
    read:[{book:"eir", where:"Chapter 11 “Protecting People”"}],
    sources:[
      {t:"UN Peacekeeping: Principles of peacekeeping", url:"https://peacekeeping.un.org/en/principles-of-peacekeeping"}
    ], checked:"2026-11"},

   {id:"peacebuilding", title:"Peacemaking, peacebuilding and transitional justice", aka:["peacemaking","mediation","transitional justice","positive peace"], tags:["international relations","peace"],
    summary:"How wars are ended through negotiation, how peace is made to last, and how societies deal with past abuses.",
    levels:{
     starter:[
      "Stopping a fight is one thing; making sure it never restarts is another. The Norwegian scholar Johan Galtung (1969) called the first [[negative-peace|negative peace]] (no direct violence) and the second [[positive-peace|positive peace]] (fair institutions and relationships that remove the reasons for violence).",
      "[[peacemaking|Peacemaking]] gets the sides to an agreement, often with [[mediation|mediators]]. [[peacebuilding|Peacebuilding]] is the long work that follows: disarming fighters, rebuilding courts and police, restarting the economy, restoring trust.",
      "[[transitional-justice|Transitional justice]] is how societies deal with mass abuses: trials, truth commissions, community justice, reparations and memorials.",
      {key:"Most peace agreements are the beginning of peace, not the end of the work."},
      "Peace processes in Colombia, Mozambique and Aceh show both the hope and the difficulty of this work."
     ],
     builder:[
      "UN Secretary-General Boutros Boutros-Ghali’s *An Agenda for Peace* (1992) set out preventive diplomacy, peacemaking, peacekeeping and post-conflict peacebuilding.",
      "**Mediators** include states (Camp David, 1978), religious groups (Sant’Egidio and Mozambique, 1992), private organizations (Martti Ahtisaari’s Crisis Management Initiative and Aceh, 2005) and regional bodies (the African Union, ECOWAS). I. William Zartman’s idea of a **mutually hurting stalemate** explains when conflicts are “ripe” for talks. UN Security Council resolution 1325 (2000) calls for women’s participation in peace processes.",
      "**Peacebuilding tools** include disarmament, demobilization and reintegration (DDR), security sector reform, elections, justice reform and economic recovery. In 2005 the UN decided to establish a Peacebuilding Commission, a Peacebuilding Fund and a support office.",
      {table:[
        ["Transitional justice tool","Example"],
        ["Trials","UN tribunals for the former Yugoslavia (1993) and Rwanda (1994); the ICC"],
        ["Truth commissions","Argentina (*Nunca Más*, 1984); South Africa’s TRC"],
        ["Community justice","Rwanda’s gacaca courts (2002–2012)"],
        ["Reparations, memory, reform","Compensation, apologies, memorials, vetting officials"]
      ]},
      "**Inclusion.** Agreements made only between armed leaders can leave out the people who must live with them. Women’s groups, as in Liberia in 2003, and wider civil society often push for broader participation."
     ],
     pro:[
      "**The liberal peace debate.** Post-Cold War peacebuilding often promoted rapid elections and market reform. Roland Paris (*At War’s End*, 2004) argued for “institutionalization before liberalization”; others (for example Oliver Richmond) stress hybrid and local forms of peace and the risks of externally designed templates.",
      "**Peace versus justice.** Amnesties may persuade armed actors to sign; prosecutions may deter future abuse but prolong war. Practice has moved toward excluding amnesty for [[genocide]], [[war-crimes|war crimes]] and [[crimes-against-humanity|crimes against humanity]], while allowing conditional arrangements such as South Africa’s amnesty for full disclosure or Colombia’s special jurisdiction for peace created under its 2016 agreement.",
      "**What makes peace last?** Research points to credible guarantees (often third parties), power-sharing that gives former enemies a stake, inclusion of wider society, and attention to the grievances that caused the war. Implementation matters as much as text: many agreements falter in their first years.",
      "**Case: Colombia.** Talks with the FARC opened in 2012 (Oslo, then Havana); a deal rejected in the October 2, 2016, referendum was revised and signed on November 24, 2016; the FARC handed weapons to a UN mission in 2017. Implementation has been uneven, and other armed groups remain active.",
      "Galtung’s distinction gives peacebuilding a yardstick: negative peace can be measured by the absence of fighting, but positive peace needs evidence that exclusion, inequality and distrust are actually declining."
     ]
    },
    related:["peacekeeping","war-and-conflict","international-courts","human-rights-regime"],
    read:[{book:"eir", where:"Chapter 11 “Protecting People”"}],
    sources:[
      {t:"UN Peacebuilding", url:"https://www.un.org/peacebuilding/"}
    ], checked:"2026-11"},

   {id:"collective-action-problems", title:"Collective action problems", aka:["free rider problem","tragedy of the commons","global public goods"], tags:["international relations","cooperation","economics"],
    summary:"Why groups, including states, fail to cooperate even when all would gain, and how institutions help.",
    levels:{
     starter:[
      "In a group project where everyone gets the same grade, each member is tempted to let others do the work. If everyone thinks that way, the project fails. That is a [[collective-action-problem|collective action problem]]: everyone would gain from cooperating, but each does better by holding back.",
      "Someone who enjoys a shared benefit without paying for it is a [[free-rider|free rider]]. Benefits that everyone can enjoy and no one can be shut out of, like a stable climate or the control of infectious disease, are [[global-public-good|global public goods]].",
      "The ecologist Garrett Hardin’s 1968 “[[tragedy-of-the-commons|tragedy of the commons]]” tells the story of an open pasture overgrazed because each herder gains from one more animal.",
      {key:"These problems come from the structure of a situation, not from bad people, so the fixes change the structure."}
     ],
     builder:[
      "Mancur Olson’s *The Logic of Collective Action* (1965) showed that large groups cooperate less easily than small ones, because each member’s contribution seems insignificant and free riding is hard to detect. **Selective incentives** (benefits only for contributors) help.",
      "Game theorists model many such situations as a **prisoner’s dilemma**: whatever the other side does, each side is better off defecting, so both end up worse off than if both had cooperated. When the game is **repeated**, cooperation can emerge through reciprocity.",
      "Elinor Ostrom (*Governing the Commons*, 1990; Nobel Prize in economics, 2009) showed communities managing commons successfully for centuries, with clear boundaries, locally suited rules, monitoring by users, graduated sanctions, cheap conflict resolution and recognition by outside authorities.",
      "International institutions help states in similar ways: they share information, make cheating visible, lower the cost of negotiating and link issues, as [[neoliberal-institutionalism|neoliberal institutionalists]] argue. Realists reply that concern with [[relative-gains|relative gains]] limits cooperation.",
      "**Example:** fishing nations that agree catch limits but secretly exceed them are free riding on others’ restraint. Regional fisheries bodies try to prevent this with quotas, observers on boats and catch reporting."
     ],
     pro:[
      "**Global public goods** (Kaul, Grunberg and Stern, UNDP, 1999) differ in their “aggregation technology”: some depend on the sum of efforts (emission cuts), some on the weakest link (disease surveillance: one gap lets a pathogen spread), some on the best shot (one successful vaccine). The technology shapes which institutions work.",
      "**Climate versus ozone.** The Montreal Protocol (1987; universal ratification 2009) succeeded with few producers, available substitutes, a fund for developing countries and trade restrictions on non-parties. Climate change involves every economy, long time lags, unequal historical responsibility and high costs of switching.",
      "**New commons.** The Agreement on Marine Biodiversity of Areas beyond National Jurisdiction (the High Seas Treaty) entered into force in January 2026. Space debris, antimicrobial resistance and the governance of artificial intelligence are often analyzed as collective action problems too.",
      "**Critiques of Hardin.** Ostrom and others showed that many historical commons were not open-access free-for-alls but regulated by communities; Hardin’s story fits open-access resources best. Some critics also note the article’s controversial population-control arguments.",
      "**Realist doubts.** Realists add that states care about relative gains: even a deal that benefits everyone can be rejected if a rival gains more. This is one reason cooperation on security is often harder than on trade or health."
     ]
    },
    related:["climate-politics","global-health-governance","liberalism-ir","international-political-economy"],
    read:[{book:"ospol", where:"Chapter 15, section 15.1 “The Problem of Global Governance”"}],
    sources:[
      {t:"The Nobel Prize: Elinor Ostrom, facts", url:"https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/facts/"},
      {t:"UNEP Ozone Secretariat: The Montreal Protocol", url:"https://ozone.unep.org/treaties/montreal-protocol"}
    ], checked:"2026-11"},

   {id:"climate-politics", title:"Climate politics", aka:["UNFCCC","Kyoto Protocol","Paris Agreement","climate diplomacy"], tags:["international relations","environment","cooperation"],
    summary:"How states negotiate on climate change, from the 1992 UNFCCC to the Kyoto Protocol and the Paris Agreement.",
    levels:{
     starter:[
      "Every country shares one atmosphere. Cutting greenhouse gas emissions costs each country now, while the benefits are shared by all and arrive later. That makes climate change one of the hardest collective action problems in world politics.",
      "The key treaties are the [[unfccc|UN Framework Convention on Climate Change]] (1992), the [[kyoto-protocol|Kyoto Protocol]] (1997) and the [[paris-agreement|Paris Agreement]] (2015). Countries meet every year at a COP (Conference of the Parties). Scientific assessments come from the Intergovernmental Panel on Climate Change (IPCC), set up in 1988.",
      "Paris aims to keep warming “well below 2°C” and to pursue efforts to limit it to 1.5°C, with every country setting its own plan.",
      {key:"Climate diplomacy keeps searching for a design that gets everyone in and keeps them ambitious."},
      "The yearly meetings are known by number: COP21, held in Paris in 2015, adopted the Paris Agreement."
     ],
     builder:[
      {table:[
        ["Treaty","Design","In force"],
        ["UNFCCC (1992)","Framework: avoid dangerous interference with the climate; common but differentiated responsibilities","1994"],
        ["Kyoto Protocol (1997)","Binding targets for developed countries only","2005"],
        ["Paris Agreement (2015)","Every party sets a nationally determined contribution (NDC), updated every five years; transparency; global stocktake","2016"]
      ]},
      "The Kyoto Protocol struggled because major emitters were outside binding targets: the United States signed but never [[ratification|ratified]], and Canada announced its withdrawal in 2011. Paris traded binding targets for universal participation, relying on transparency and peer pressure to ratchet ambition. The first global stocktake concluded at COP28 in Dubai in 2023.",
      "**Equity is central.** Small island states (the Alliance of Small Island States, formed 1990) pushed for 1.5°C; developing countries stress historical responsibility and finance. States agreed at COP27 (2022) to set up a fund for loss and damage, and at COP29 (2024) a new goal of at least 300 billion US dollars a year in climate finance for developing countries by 2035.",
      "**Participation changes.** The United States left Paris in 2020, rejoined in 2021, and left again with effect from January 27, 2026. It also notified its withdrawal from the UNFCCC in February 2026; under the Convention, this takes effect one year later, on February 27, 2027.",
      "**The ambition gap.** Bottom-up pledges bring in every country, including big emerging economies, but so far the sum of pledges has fallen short of what the 1.5°C and 2°C goals require, which is why each new round of NDCs is meant to be more ambitious."
     ],
     pro:[
      "**Law.** On July 23, 2025, the International Court of Justice delivered its advisory opinion on the *Obligations of States in respect of Climate Change*, requested by the UN General Assembly in 2023 after a campaign launched by Pacific law students and led by Vanuatu. [[advisory-opinion|Advisory opinions]] are not binding judgments, but they state the Court’s view of existing law and are widely cited.",
      "**Lenses.** Realists stress relative costs and the absence of enforcement; liberals stress institutions, transparency and linkage; constructivists track norms such as the 1.5°C target; critical and postcolonial scholars frame climate justice and unequal responsibility. Green theory (see the E-IR theory book) questions whether a state-centered system can protect the planet at all.",
      "**Beyond states.** Cities, companies, investors and NGOs make pledges and pressure governments; litigation in national courts has grown. Critics warn of “greenwashing” when pledges lack credible plans.",
      "**Status checks.** Membership, NDC updates and finance figures change often. Verify on unfccc.int and give the date.",
      "**Regimes can help each other.** The ozone treaty’s Kigali Amendment (2016) phases down HFCs, chemicals that don’t harm the ozone layer but are powerful greenhouse gases, so the Montreal Protocol now also contributes to climate goals."
     ]
    },
    related:["collective-action-problems","global-health-governance","international-law","development-ir"],
    read:[{book:"eir", where:"Chapter 15 “The Environment”"},{book:"eirt", where:"Chapter 11 “Green Theory”"}],
    sources:[
      {t:"UNFCCC: The Paris Agreement", url:"https://unfccc.int/process-and-meetings/the-paris-agreement"},
      {t:"ICJ: Obligations of States in respect of Climate Change", url:"https://www.icj-cij.org/case/187"},
      {t:"Harvard Environmental and Energy Law Program: Paris Climate Agreement tracker", url:"https://eelp.law.harvard.edu/tracker/paris-climate-agreement"},
      {t:"UN depositary notification C.N.102.2026: United States withdrawal from the UNFCCC (PDF)", url:"https://treaties.un.org/doc/Publication/CN/2026/CN.102.2026-Eng.pdf"}
    ], checked:"2026-12"},

   {id:"global-health-governance", title:"Global health governance", aka:["WHO","International Health Regulations","pandemic preparedness"], tags:["international relations","health","cooperation"],
    summary:"How states cooperate against cross-border disease through the WHO and the International Health Regulations, and what COVID-19 revealed.",
    levels:{
     starter:[
      "Germs don’t need passports. A virus in one city can reach every continent within weeks, so countries have strong reasons to cooperate on health, and strong temptations not to.",
      "The World Health Organization (WHO), founded in 1948, coordinates international health work. Its greatest success, the eradication of smallpox, was declared in 1980.",
      "The [[international-health-regulations|International Health Regulations]] (IHR) are binding rules: countries must detect and report health events that could spread abroad. The WHO can declare a **public health emergency of international concern**, as it did for COVID-19 on January 30, 2020.",
      {key:"Disease control is a weakest-link problem: one gap in surveillance can let a pathogen spread everywhere."},
      "The WHO is a UN specialized agency; its member states meet each year at the World Health Assembly in Geneva."
     ],
     builder:[
      "International health cooperation began with the International Sanitary Conference of 1851 in Paris, prompted by cholera. The IHR were revised in 2005 after the SARS outbreak; amendments adopted in 2024 entered into force on September 19, 2025, adding a higher “pandemic emergency” alert level.",
      "**COVID-19** showed cooperation and its limits. Genome data were shared quickly and vaccines developed in record time; COVAX tried to share vaccines fairly. But export bans and advance purchases by richer countries (“vaccine nationalism”) left poorer countries waiting. The WHO ended the emergency on May 5, 2023.",
      "In May 2025 the World Health Assembly adopted a **Pandemic Agreement**. It can open for signature only after an annex on pathogen access and benefit sharing is agreed. In May 2026 the World Health Assembly extended those negotiations, aiming for adoption at the World Health Assembly in May 2027. Check the WHO’s website for the current status.",
      "The United States completed its withdrawal from the WHO in January 2026.",
      "**Lenses:** realists expect states to put their own populations first in a crisis; liberals stress the value of shared rules and data; critical scholars ask why diseases that mainly affect poorer countries attract less research funding."
     ],
     pro:[
      "**Funding.** Most of the WHO’s money comes from voluntary contributions, much of it earmarked by donors, rather than from assessed membership dues. This limits the organization’s ability to set its own priorities and is a long-standing reform issue.",
      "**Security framing.** Health has been securitized: UN Security Council resolution 1308 (2000) on HIV/AIDS was the Council’s first on a health issue. Securitization can raise funds and attention but can also favor border controls and surveillance over long-term health systems.",
      "**Many actors.** Global health also involves Gavi, the Vaccine Alliance; the Global Fund; foundations; pharmaceutical companies; and regional bodies such as Africa CDC. Critics debate the influence of private donors and the gap between research capacity in rich countries and disease burdens elsewhere.",
      "**Compliance.** The IHR rely on states reporting honestly and quickly; the WHO has no power to enter a country or enforce compliance, which is a classic limit of international institutions.",
      "**One Health.** Many new diseases jump from animals to people, so agencies increasingly link human, animal and environmental health, an approach called One Health. Smallpox remains the only human disease to have been eradicated."
     ]
    },
    related:["collective-action-problems","human-security","united-nations","climate-politics"],
    sources:[
      {t:"WHO: International Health Regulations", url:"https://www.who.int/health-topics/international-health-regulations"},
      {t:"WHO: Member States agree to extend negotiations on Pathogen Access and Benefit Sharing annex (1 May 2026)", url:"https://www.who.int/news/item/01-05-2026-who-member-states-agree-to-extend-negotiations-on-pathogen-access-and-benefit-sharing-annex"},
      {t:"WHO: Seventy-ninth World Health Assembly, daily update, 19 May 2026", url:"https://www.who.int/news/item/19-05-2026-seventy-ninth-world-health-assembly---daily-update--19-may-2026"}
    ], checked:"2026-12"},

   {id:"reading-world-news", title:"Reading world news like an IR student", aka:["news literacy","primary documents","think tanks"], tags:["international relations","media","research skills"],
    summary:"Six questions for any story about world affairs: lens, level, voices, words, numbers and the primary document.",
    levels:{
     starter:[
      "Every news story about the world is told from somewhere. Asking a few questions turns you from a passive reader into an analyst.",
      {ol:[
        "**Which lens?** Power and threats (realist), institutions and trade (liberal), identity and norms (constructivist), inequality and interests (critical).",
        "**Which level?** One leader, one country’s politics, or the system?",
        "**Whose voices?** Who is quoted, and who is talked about but never heard?",
        "**Which words?** “Regime” or “government”, “militants” or “fighters”.",
        "**Where are the numbers from?** Source and year.",
        "**What does the primary document say?**"
      ]},
      {key:"You don’t need to know everything about a country to notice what a story is assuming."},
      "You can practice on any story quickly: read it once for the content, then again with the six questions."
     ],
     builder:[
      "**[[primary-source|Primary documents]].** UN Security Council resolutions have symbols such as `S/RES/1325 (2000)`; General Assembly resolutions look like `A/RES/66/290`. Read them free in the UN Digital Library (digitallibrary.un.org); treaties are at treaties.un.org. The UN’s meetings coverage (press.un.org) summarizes debates quickly, but the UN notes that these summaries are not official records. Look at the **operative paragraphs**, which begin with verbs like “Decides”, “Calls upon” or “Urges”: “decides” in a Security Council resolution signals a decision, while General Assembly resolutions are mostly recommendations.",
      "**Think tanks.** A [[think-tank|think tank]] researches policy and tries to influence it. Funding comes from governments, foundations, companies and individuals; some publish donor lists. Read think tank work like any source with a point of view: who wrote it, who paid, what the argument is and what evidence it gives.",
      "**Compare outlets.** Read the same event in outlets from different countries and notice differences in lens, voices and words. Use [[lateral-reading|lateral reading]] to check unfamiliar sources and {{fact-checkers|fact-checkers}} for viral claims.",
      {tip:"Agenda-setting matters too: which conflicts get covered at all? Some wars with high death tolls receive little attention abroad."},
      "**Who is speaking for whom?** Governments, armed groups, NGOs and UN agencies all have interests. Report what they say as claims (“the ministry said…”) rather than as facts."
     ],
     pro:[
      "**Framing and agenda-setting.** Media scholars distinguish [[agenda-setting|agenda-setting]] (what we think about) from [[framing]] (how we think about it). Research on the “CNN effect” asked whether television images drive foreign policy; findings suggest effects are real but limited and depend on policy uncertainty.",
      "**Data literacy.** For conflict figures, check the dataset and its definitions. Check whether a figure counts conflicts or deaths, direct or indirect deaths, and rates or totals, and check the release date. For treaties, separate signature from ratification and entry into force, and check withdrawals.",
      "**Language and labels.** Words for territories, groups and acts can signal a political position. Neutral practice attributes contested labels (“which the government calls…”), gives dates (“as of November 2026”) and names sources.",
      "**Global perspectives.** Wire services and large outlets set much of the international agenda. Regional and national outlets, journalists based in the country, and the statements of affected communities widen the view; translation tools make many accessible, with care over accuracy.",
      "**Your own lens.** Everyone reads from somewhere, shaped by country, language and politics. [[confirmation-bias|Confirmation bias]] makes stories that fit our views feel more convincing; regularly reading one well-sourced outlet you usually disagree with is a simple corrective."
     ]
    },
    related:["evaluating-sources","news-opinion-sponsored","lateral-reading","war-and-conflict","ir-theory"],
    sources:[
      {t:"United Nations Digital Library", url:"https://digitallibrary.un.org/"},
      {t:"UN Meetings Coverage and Press Releases", url:"https://press.un.org/en"}
    ], checked:"2026-11"},

   {id:"joseph-nye", title:"Joseph S. Nye Jr.", aka:["Joseph Nye","Nye"], tags:["international relations","thinker","power"],
    summary:"The US political scientist (1937–2025) who coined “soft power” and, with Robert Keohane, developed complex interdependence.",
    levels:{
     starter:[
      "Joseph S. Nye Jr. (1937–2025) was a political scientist at Harvard University who also served in US governments. He is best known for the idea of [[soft-power|soft power]]: the ability to get what you want through **attraction** rather than through force or payment.",
      "Nye contrasted it with [[hard-power|hard power]], which works through coercion (military threats, sanctions) and inducement (aid, trade deals). A country’s culture, its political values and foreign policies that others see as legitimate can all attract.",
      "He first set out the term in print in 1990. Later he argued that the best strategies combine both kinds, which he called **smart power**.",
      {key:"Nye’s question: can you make others want what you want?"}
     ],
     builder:[
      "**Key works.** With Robert Keohane he wrote *Power and Interdependence* (1977), which developed [[complex-interdependence|complex interdependence]] and laid groundwork for liberal institutionalism (see {{liberalism-ir|liberalism in IR}}). His own books include *Bound to Lead* (1990), which argued against claims of US decline and introduced soft power, *Soft Power: The Means to Success in World Politics* (2004) and *The Future of Power* (2011).",
      "**Government service.** He held national security posts in the Carter and Clinton administrations, including chairing the National Intelligence Council and serving as an Assistant Secretary of Defense, and was dean of Harvard’s Kennedy School of Government.",
      "**How scholars use soft power.** Researchers and governments use the term for cultural diplomacy, international broadcasting, scholarships and educational exchanges, development aid and the reputation of a country’s institutions. Many governments now have strategies to build it.",
      "**Complex interdependence**, developed with Keohane, described a world of many channels between societies, no fixed hierarchy of issues and a smaller role for military force among interdependent states, a picture that challenged realism’s focus on war. Nye also wrote a widely used introductory textbook on international conflict."
     ],
     pro:[
      "**Critiques.** Soft power is hard to measure and to separate from hard power (aid can be both inducement and attraction); it depends on the audience; and much of it is generated by societies, not governments, which limits state control. Some realists see it as secondary to material power; some critical scholars see it as a polished form of cultural [[hegemony]] (compare [[cultural-imperialism|cultural imperialism]]).",
      "**Related ideas.** “Sharp power” was coined by researchers in 2017 for information operations that manipulate rather than attract; Nye distinguished it from soft power. Constructivists link soft power to identity and legitimacy.",
      "**Legacy.** Nye bridged scholarship and policy. Complex interdependence reshaped liberal IR in the 1970s, and soft power became one of the few academic concepts widely used by governments worldwide.",
      {tip:"When a news story praises a country’s “soft power”, ask: attractive to whom, and how would we know?"},
      "**Soft power and peacemaking.** Soft power helps explain why some small states, such as Norway, Switzerland or Qatar, can host or mediate negotiations: a reputation for impartiality or usefulness attracts parties that would resist a stronger state’s pressure."
     ]
    },
    related:["liberalism-ir","security-studies","peacebuilding"],
    sources:[
      {t:"Harvard Weatherhead Center: In Memoriam, Joseph S. Nye (1937–2025)", url:"https://www.wcfia.harvard.edu/news/2025/05/memoriam-joseph-s-nye-1937-2025"}
    ], checked:"2026-11"}
  ],
  terms:[
   {id:"war", term:"War", def:"Organized, political and sustained armed violence between groups, at least one usually a state. UCDP counts a war when a conflict causes at least 1,000 battle-related deaths in one calendar year.", codex:"war-and-conflict"},
   {id:"interstate-war", term:"Interstate war", def:"A war fought between the governments of two or more states, such as the Iran–Iraq War of 1980–1988.", codex:"war-and-conflict"},
   {id:"civil-war", term:"Civil war", def:"Armed conflict inside a country between its government and one or more organized armed groups; UCDP calls it intrastate conflict. Most conflicts since 1946 have been of this kind.", codex:"war-and-conflict"},
   {id:"internationalized-conflict", term:"Internationalized intrastate conflict", def:"A conflict inside a country in which other states send troops that actively take part in the fighting on one side.", codex:"war-and-conflict"},
   {id:"conflict-data", term:"Conflict data", def:"Systematic records of armed conflicts and deaths, built with stated definitions and thresholds. Examples are the Uppsala Conflict Data Program (UCDP) and Correlates of War.", codex:"war-and-conflict"},
   {id:"international-humanitarian-law", term:"International humanitarian law", def:"The law of armed conflict (jus in bello). Its rules, mainly in the Hague and Geneva Conventions, limit how wars are fought and protect civilians and others not fighting. It binds every side.", codex:"war-and-conflict"},
   {id:"deterrence", term:"Deterrence", def:"Preventing an action, such as an attack, by threatening costs the other side won’t accept. It needs capability, credibility and communication.", codex:"security-studies"},
   {id:"mutually-assured-destruction", term:"Mutually assured destruction (MAD)", def:"A situation in which two nuclear-armed rivals can each strike back after any attack, so a nuclear war would destroy both. This is meant to deter either from starting one.", codex:"security-studies"},
   {id:"arms-race", term:"Arms race", def:"A spiral in which rival states keep building up their weapons in response to each other, often driven by the security dilemma.", codex:"security-studies"},
   {id:"security-studies", term:"Security studies", def:"The branch of IR that asks security for whom, from what and by what means, from military threats to states to wider threats to people.", codex:"security-studies"},
   {id:"cyber-conflict", term:"Cyber conflict", def:"Competition and attacks between states or other groups through computer networks, such as spying, sabotage and disruption. It is hard to deter because attacks are hard to attribute and often fall below the threshold of war.", codex:"security-studies"},
   {id:"nuclear-proliferation", term:"Nuclear proliferation", def:"The spread of nuclear weapons, or the ability to make them, to more states or to armed groups.", codex:"nuclear-weapons"},
   {id:"non-proliferation-treaty", term:"Non-Proliferation Treaty (NPT)", def:"The 1968 treaty, in force since 1970, in which states without nuclear weapons agree not to acquire them. All parties commit to disarmament talks, and all may use nuclear energy peacefully. It has 191 states parties.", codex:"nuclear-weapons"},
   {id:"terrorism", term:"Terrorism", def:"Usually defined as violence or its threat, for a political, religious or ideological aim, deliberately aimed at civilians to spread fear among a wider audience. There is no single agreed definition in international law.", codex:"terrorism-ir"},
   {id:"human-security", term:"Human security", def:"An approach that puts people’s safety at the center of security: freedom from fear and freedom from want. It was launched by the UNDP’s 1994 Human Development Report.", codex:"human-security"},
   {id:"securitization", term:"Securitization", def:"The process, described by the Copenhagen School, by which an actor presents an issue as an existential threat. It succeeds when an audience accepts that extraordinary measures are justified.", codex:"security-studies"},
   {id:"negative-peace", term:"Negative peace", def:"Johan Galtung’s term for the absence of direct violence: the fighting has stopped, whether or not its causes have been addressed.", codex:"peacebuilding"},
   {id:"positive-peace", term:"Positive peace", def:"Johan Galtung’s term for a peace built on fair institutions and relationships that remove the causes of violence. These include structural violence such as exclusion and poverty.", codex:"peacebuilding"},
   {id:"peacemaking", term:"Peacemaking", def:"Efforts to bring the sides in a conflict to an agreement to stop fighting, mainly through negotiation and mediation.", codex:"peacebuilding"},
   {id:"mediation", term:"Mediation", def:"Negotiation helped by a third party (a state, organization, religious group or individual) who has no power to impose a decision.", codex:"peacebuilding"},
   {id:"peacekeeping", term:"Peacekeeping", def:"Missions of soldiers, police and civilians, usually authorized by the UN Security Council, that help parties keep a ceasefire or peace deal and protect civilians. They rest on consent, impartiality and limited use of force.", codex:"peacekeeping"},
   {id:"peacebuilding", term:"Peacebuilding", def:"Long-term work to make peace last by addressing the causes of conflict: disarming fighters, reforming police and courts, restarting the economy and rebuilding trust.", codex:"peacebuilding"},
   {id:"transitional-justice", term:"Transitional justice", def:"The ways societies deal with mass abuses after war or dictatorship, such as trials, truth commissions, community justice, reparations and memorials.", codex:"peacebuilding"},
   {id:"hard-power", term:"Hard power", def:"Getting others to do what you want through coercion or payment: military force, threats, sanctions, aid or trade deals (“sticks and carrots”).", codex:"joseph-nye"},
   {id:"soft-power", term:"Soft power", def:"Joseph Nye’s term for getting what you want through attraction rather than coercion or payment. It draws on a country’s culture, political values and foreign policies.", codex:"joseph-nye"},
   {id:"collective-action-problem", term:"Collective action problem", def:"A situation in which everyone would gain from cooperating, but each individual or state does better by holding back while others contribute.", codex:"collective-action-problems"},
   {id:"free-rider", term:"Free rider", def:"Someone who enjoys a shared benefit without paying their share of the cost.", codex:"collective-action-problems"},
   {id:"tragedy-of-the-commons", term:"Tragedy of the commons", def:"Garrett Hardin’s 1968 idea that a resource open to all, like a shared pasture, tends to be overused. Each user gains from taking more, while the costs are shared.", codex:"collective-action-problems"},
   {id:"global-public-good", term:"Global public good", def:"A benefit that everyone in the world can enjoy and no one can be shut out of, such as a stable climate, disease control or peace.", codex:"collective-action-problems"},
   {id:"unfccc", term:"UNFCCC", def:"The United Nations Framework Convention on Climate Change (1992, in force 1994): the framework treaty for climate negotiations, whose parties meet yearly at a COP.", codex:"climate-politics"},
   {id:"kyoto-protocol", term:"Kyoto Protocol", def:"The 1997 climate treaty under the UNFCCC, in force from 2005, that set binding emission targets for developed countries only.", codex:"climate-politics"},
   {id:"paris-agreement", term:"Paris Agreement", def:"The 2015 climate treaty, in force since 2016, that aims to hold warming well below 2°C and pursue 1.5°C. Every party sets its own target (NDC) and updates it every five years.", codex:"climate-politics"},
   {id:"nationally-determined-contribution", term:"Nationally determined contribution (NDC)", def:"A country’s own climate plan and emissions target under the Paris Agreement, submitted every five years and meant to become more ambitious each time.", codex:"climate-politics"},
   {id:"international-health-regulations", term:"International Health Regulations (IHR)", def:"Binding international rules, administered through the WHO, that require countries to detect and report health events that could spread internationally.", codex:"global-health-governance"},
   {id:"think-tank", term:"Think tank", def:"An organization that researches public policy and tries to influence it. Funding comes from governments, foundations, companies or individuals, so check who pays.", codex:"reading-world-news"}
  ],
  bank:[
   /* ---- Lesson 1 · What counts as armed conflict ---- */
   {id:"e2u24-q01", lesson:"e2u24-l1", level:1, q:"In UCDP’s definitions, what is the minimum for a state-based armed conflict to be recorded in a given year?", options:[
     {t:"At least 25 battle-related deaths in one calendar year", ok:true, why:"That is UCDP’s threshold for a state-based armed conflict, which must have a government on at least one side."},
     {t:"At least 1,000 battle-related deaths in one calendar year", why:"1,000 is the threshold for a war, not for an armed conflict."},
     {t:"A formal declaration of war by a government", why:"Formal declarations are rare today; UCDP counts deaths and parties, not declarations."},
     {t:"Fighting between two armed groups, neither of them a government", why:"That is non-state conflict, which is recorded separately. State-based conflict needs a government on one side."}
   ]},
   {id:"e2u24-q02", lesson:"e2u24-l1", level:2, q:"A government fights rebels at home. In 2022 a neighboring state’s troops fight beside the government. In 2024 those troops go home, and the neighbor sends only weapons. How does UCDP classify the conflict in 2024?", options:[
     {t:"Intrastate", ok:true, why:"Right. UCDP classifies each year. Once foreign troops stop fighting, weapons alone don’t make it internationalized, so in 2024 it is intrastate again."},
     {t:"Internationalized intrastate, because it was in 2022", why:"The category can change from year to year. In 2024 no foreign troops take part in the fighting."},
     {t:"Interstate", why:"Interstate means two governments fight each other. Here a government fights rebels."},
     {t:"Non-state conflict", why:"Non-state means neither side is a government. Here the government is a main party."}
   ]},
   {id:"e2u24-q03", lesson:"e2u24-l1", level:1, q:"Which kind of armed conflict has been the most common in UCDP’s records since 1946?", options:[
     {t:"Conflicts inside countries between a government and armed groups", ok:true, why:"Intrastate conflicts, many internationalized, make up most conflicts since 1946."},
     {t:"Wars between states", why:"Interstate wars became rare after 1945, even though 2025 had an unusually high number of interstate conflicts (8)."},
     {t:"Colonial (extrasystemic) wars", why:"These were important until decolonization but have been rare for decades."},
     {t:"Wars between great powers", why:"No great powers have fought each other directly since 1945."}
   ]},
   {id:"e2u24-q46", lesson:"e2u24-l1", level:2, q:"An invented conflict between a government and rebels caused 700 battle deaths in 2023 and 1,100 in 2024. How does UCDP record it?", options:[
     {t:"An armed conflict in 2023, and a war in 2024", ok:true, why:"Right. UCDP checks each calendar year. 700 passes the 25-death threshold but not 1,000; 1,100 passes 1,000."},
     {t:"A war in both years, because 1,800 people died in total", why:"UCDP doesn’t add years together. Each calendar year is checked on its own."},
     {t:"Not recorded in 2023, because only wars are recorded", why:"Armed conflicts from 25 battle deaths a year are recorded. Wars are the subset with 1,000 or more."},
     {t:"A war in neither year, because no one declared war", why:"UCDP counts deaths and sides, not declarations of war."}
   ]},
   {id:"e2u24-q47", lesson:"e2u24-l1", level:2, q:"A wave of street riots, with no organized armed group behind them, leaves 40 people dead in a year. Does UCDP record a state-based armed conflict?", options:[
     {t:"No: there is no organized armed side fighting over government or territory", ok:true, why:"Right. The deaths are serious, but an armed conflict needs organized sides and a dispute over government or territory."},
     {t:"Yes, because 40 is more than 25", why:"The number passes 25, but the other conditions are missing: organized armed sides and a political dispute."},
     {t:"Yes, as a war", why:"A war needs 1,000 battle-related deaths in a year, as well as organized sides."},
     {t:"Yes, as an interstate conflict", why:"Interstate means two governments fight each other. Nothing like that happens here."}
   ]},
   {id:"e2u24-q48", lesson:"e2u24-l1", level:1, q:"What does UCDP call a conflict between a state and a group outside its own territory, such as most colonial wars?", options:[
     {t:"Extrasystemic", ok:true, why:"Right. Extrasystemic conflicts, mostly colonial wars, were common until decolonization."},
     {t:"Interstate", why:"Interstate conflicts are between two or more governments."},
     {t:"Non-state", why:"Non-state conflicts have no government on either side."},
     {t:"Internationalized intrastate", why:"That is fighting inside a country with foreign troops taking part, not a state fighting a group abroad."}
   ]},
   /* ---- Lesson 2 · Reading conflict numbers ---- */
   {id:"e2u24-q04", lesson:"e2u24-l6", level:2, q:"Which statement about UCDP’s figures for 2025 (released June 2026) is accurate?", options:[
     {t:"It recorded 65 conflicts, 13 of them wars", ok:true, why:"Those are UCDP’s reported figures for 2025: 65 state-based conflicts, the most since 1946."},
     {t:"It recorded 65 wars, each with at least 1,000 deaths", why:"Only 13 of the 65 conflicts reached the 1,000-death level of a war."},
     {t:"It found 2025 was the deadliest year in human history", why:"UCDP called it the second-deadliest year since 1994; the world wars were far deadlier."},
     {t:"It found there were no wars between states", why:"UCDP recorded 8 interstate conflicts in 2025, the highest since 1946."}
   ]},
   {id:"e2u24-q05", lesson:"e2u24-l6", level:3, q:"Amara reads: “Conflict deaths in 2025 were lower than in some years of the 1980s, so the world is safer now.” What is the most important question to ask first?", options:[
     {t:"Are they totals or rates, and from which dataset?", ok:true, why:"Check whether figures are absolute numbers or rates per person, and which definitions are used. Population has grown a lot and datasets differ, so comparing years needs the same definitions and, ideally, rates."},
     {t:"Which side was right in the 1980s wars?", why:"Judging sides doesn’t help check a statistical comparison."},
     {t:"Whether the writer likes the United Nations or not", why:"The writer’s opinions don’t tell you whether the numbers are comparable."},
     {t:"Whether any wars at all have happened since 2000", why:"Obviously they have; that doesn’t test the claim about comparing death levels."}
   ]},
   {id:"e2u24-q06", lesson:"e2u24-l6", level:1, q:"What does UCDP’s count of battle-related deaths leave out?", options:[
     {t:"Deaths caused indirectly by war, such as from hunger or disease", ok:true, why:"UCDP counts deaths from violence itself; indirect deaths are much harder to measure and are not included."},
     {t:"Civilians killed in crossfire during battles", why:"Civilians caught in the fighting are included in battle-related deaths."},
     {t:"Soldiers killed in fighting", why:"Soldiers killed in battle are the core of the count."},
     {t:"Deaths in internationalized conflicts", why:"Internationalized conflicts are state-based and their battle deaths are counted."}
   ]},
   {id:"e2u24-q07", lesson:"e2u24-l6", level:2, q:"Which pair of works represents the two sides of the debate about whether war is declining?", options:[
     {t:"Pinker’s *The Better Angels of Our Nature* and Braumoeller’s *Only the Dead*", ok:true, why:"Pinker (2011) argued for a long-run decline; Braumoeller (2019) found no clear decline in how often wars start."},
     {t:"Pinker’s *The Better Angels of Our Nature* and Goldstein’s *Winning the War on War*", why:"Both books argued that war has declined. They are on the same side of the debate."},
     {t:"Braumoeller’s *Only the Dead* and the work of Cirillo and Taleb", why:"Both are on the skeptical side. Neither argues that war has declined."},
     {t:"The UN Charter and the UCDP definitions", why:"One is a treaty and the other a set of coding rules. Neither is research on trends in war."}
   ]},
   {id:"e2u24-q09", lesson:"e2u24-l6", level:3, q:"Kenji reads that a conflict’s best estimate is 2,000 deaths in one year, with a low estimate of 1,600 and a high estimate of 3,100. How should he report it?", options:[
     {t:"About 2,000 (the best estimate), with a range of 1,600 to 3,100, and the source", ok:true, why:"Right. The best estimate is the most likely figure, and the range shows how uncertain it is. The source and its release show where the figure comes from."},
     {t:"Exactly 3,100 deaths, because the highest figure is always the safest one to report", why:"The high estimate is the upper end of a range, not the most likely figure. Reporting it alone overstates what is known."},
     {t:"Exactly 1,600 deaths, because only confirmed deaths count", why:"The low estimate is the lower end of the range. UCDP’s best estimate is 2,000."},
     {t:"No number at all, because estimates are useless", why:"Estimates with a range are useful. They tell you both the likely figure and how sure researchers are."}
   ]},
   {id:"e2u24-q49", lesson:"e2u24-l6", level:2, q:"Why do researchers often compare conflict deaths per 100,000 people, rather than total deaths, across decades?", options:[
     {t:"The world’s population has more than tripled since 1950, so totals mislead", ok:true, why:"Right. The same total is a smaller share of people today. A rate per 100,000 adjusts for population, so years with very different populations can be compared fairly."},
     {t:"Total deaths are never reported", why:"UCDP reports totals, with best, low and high estimates. Rates add a second view."},
     {t:"Rates include the indirect deaths from hunger and disease that totals leave out", why:"A rate uses the same deaths as the total. It only divides them by the population."},
     {t:"Rates always make the present look worse", why:"A rate can make a period look better or worse. It shows the share of people affected."}
   ]},
   /* ---- Lesson 3 · The rules of war ---- */
   {id:"e2u24-q08", lesson:"e2u24-l7", level:2, q:"In international humanitarian law, what does the principle of distinction require?", options:[
     {t:"Attacking only combatants and military targets", ok:true, why:"Civilians as such must never be attacked. Distinction separates those who may be targeted from those who are protected."},
     {t:"Declaring war before fighting", why:"Declarations aren’t what distinction is about; it concerns who and what may be attacked."},
     {t:"Only the side that was attacked first must follow the rules", why:"The law of armed conflict binds every side, whoever started the war."},
     {t:"Using the same weapons as the enemy", why:"Distinction doesn’t require matching weapons; it requires telling combatants from civilians."}
   ]},
   {id:"e2u24-q50", lesson:"e2u24-l7", level:2, q:"State A invades State B without any lawful reason. B’s soldiers then shell a town in A full of civilians, saying A started the war. What does humanitarian law say?", options:[
     {t:"B’s soldiers break jus in bello: the rules for fighting bind every side, whoever started the war", ok:true, why:"Right. A broke jus ad bellum, but that doesn’t free B from jus in bello. Attacking civilians is forbidden for every side."},
     {t:"B is allowed to do anything, because it is defending itself", why:"Self-defense makes B’s use of force lawful. But every attack must still follow the three rules for fighting."},
     {t:"Only A can break humanitarian law, because A started the war", why:"The rules apply equally to every side. That is the equal application of the law."},
     {t:"Humanitarian law doesn’t apply to wars between states", why:"It applies to all armed conflicts, between states and inside them."}
   ]},
   {id:"e2u24-q51", lesson:"e2u24-l7", level:1, q:"Which treaties has every state in the world joined?", options:[
     {t:"The four Geneva Conventions of 1949", ok:true, why:"Right. They are among the very few treaties with universal membership."},
     {t:"The Additional Protocols of 1977", why:"They are widely joined, but not by every state."},
     {t:"The Rome Statute of the International Criminal Court", why:"Many states, including several large ones, have not joined the ICC."},
     {t:"The UCDP definitions", why:"These are a research project’s coding rules, not a treaty."}
   ]},
   {id:"e2u24-q52", lesson:"e2u24-l7", level:2, q:"Before striking an enemy radar station, an army warns nearby residents by radio and attacks at night, when the nearby market is closed. Which rule is it mainly following?", options:[
     {t:"Precaution", ok:true, why:"Right. Warnings and choosing the time of an attack are steps to spare civilians: precaution."},
     {t:"Jus ad bellum", why:"Jus ad bellum is about whether force may be used at all. This is about how an attack is carried out."},
     {t:"The “new wars” argument", why:"Kaldor’s “new wars” argument is a claim about how wars changed after the Cold War. It isn’t a rule of conduct."},
     {t:"Equal application", why:"Equal application means both sides must follow jus in bello, whoever started the war. It doesn’t name the steps this army took to spare civilians."}
   ]},
   {id:"e2u24-q53", lesson:"e2u24-l7", level:2, q:"Which statement fits Mary Kaldor’s “new wars” argument?", options:[
     {t:"Wars over identity, fought by networks of armed groups, mostly against civilians", ok:true, why:"Right. Kaldor also argued that these wars were funded through global criminal economies."},
     {t:"Wars between great powers became more common after the Cold War ended", why:"Kaldor wrote about conflicts inside countries, not wars between great powers."},
     {t:"Wars after 1990 were mainly about ideology, just as in the Cold War", why:"She argued the opposite: identity more than ideology."},
     {t:"Civilians suffer less in new wars than in the old wars between states", why:"She argued that new wars are fought mostly against civilians."}
   ]},
   {id:"e2u24-q54", lesson:"e2u24-l7", level:1, q:"What is a lethal autonomous weapons system?", options:[
     {t:"A weapon that can select and attack a target without a person deciding", ok:true, why:"Right. No person decides each attack. That is why the debate centers on human control over decisions to kill."},
     {t:"A drone flown by a pilot who sits at a screen thousands of kilometers away", why:"A remotely piloted drone still has a person deciding each attack."},
     {t:"Any weapon that uses a computer", why:"Many weapons use computers. What makes a system autonomous is that it chooses and attacks targets by itself."},
     {t:"A nuclear missile", why:"Nuclear missiles are a different category. Autonomy is about who decides each attack."}
   ]},
   /* ---- Lesson 4 · Why wars start ---- */
   {id:"e2u24-q10", lesson:"e2u24-l2", level:1, q:"What is the difference between the immediate and the underlying causes of a war?", options:[
     {t:"The immediate cause is the spark; underlying causes are the fuel", ok:true, why:"The immediate cause sets the war off; underlying causes are the conditions that made the spark dangerous, like a cigarette in a dry forest."},
     {t:"Immediate causes are economic; underlying causes are political", why:"Either kind of cause can be economic, political or something else; the difference is about timing and depth."},
     {t:"Immediate causes really matter; underlying causes are just background", why:"Without the underlying causes, the spark would usually not have started a war."},
     {t:"They are two names for the same thing", why:"Historians distinguish them carefully, as in 1914."}
   ]},
   {id:"e2u24-q11", lesson:"e2u24-l2", level:2, q:"“The war happened because a rising power’s growth frightened the established power.” At which level of analysis is this explanation?", options:[
     {t:"The international system", ok:true, why:"A shift in how power is spread between states is a system-level (third image) explanation."},
     {t:"The individual", why:"It isn’t about any one leader’s personality or beliefs."},
     {t:"The state", why:"It isn’t about how either country is governed inside."},
     {t:"No level: it is an immediate cause", why:"A long-term power shift is an underlying cause, at the system level."}
   ]},
   {id:"e2u24-q15", lesson:"e2u24-l2", level:1, q:"Which alliance bloc did France, Russia and Britain form before 1914?", options:[
     {t:"The Triple Entente", ok:true, why:"France, Russia and Britain made up the Triple Entente."},
     {t:"The Triple Alliance", why:"The Triple Alliance was Germany, Austria-Hungary and Italy."},
     {t:"NATO", why:"NATO was founded in 1949, long after the First World War."},
     {t:"The Concert of Europe", why:"The Concert of Europe was the 19th-century system of great-power consultation after 1815."}
   ]},
   {id:"e2u24-q17", lesson:"e2u24-l2", level:2, q:"At which level does Robert Jervis’s *Perception and Misperception in International Politics* (1976) mainly explain war?", options:[
     {t:"The individual level", ok:true, why:"It focuses on how leaders perceive and misjudge rivals."},
     {t:"The state level", why:"Jervis’s focus is on decision-makers’ minds, not the type of government."},
     {t:"The system level", why:"Misperception is about individuals, not the distribution of power."},
     {t:"It isn’t about the causes of war", why:"Misperception is one of the best-known individual-level explanations of war."}
   ]},
   {id:"e2u24-q55", lesson:"e2u24-l2", level:2, q:"Many historians see Argentina’s 1982 landing on the Falkland Islands (Islas Malvinas) partly as a move by a government in crisis. In their view, the military government wanted to win public support. Which level and idea does this use?", options:[
     {t:"The state level: diversionary war", ok:true, why:"Right. Trouble at home and a foreign conflict to rally the public is the diversionary idea, a second-level explanation."},
     {t:"The system level: power transition", why:"Power transition is about a rising challenger nearing the leading power. That doesn’t fit this case."},
     {t:"The individual level: human nature", why:"Human nature is constant, and the explanation here is about the government’s situation at home."},
     {t:"The system level: the security dilemma", why:"The security dilemma is about defensive build-ups that look threatening. This explanation is about domestic politics."}
   ]},
   {id:"e2u24-q56", lesson:"e2u24-l2", level:2, q:"Why can’t human nature alone explain why a war broke out in a particular year?", options:[
     {t:"Human nature stays the same, but wars come and go", ok:true, why:"Right. Something constant can’t explain why war happens at one time and not another."},
     {t:"Human nature has nothing to do with conflict", why:"Classical realists argued that it does. The problem is only that it can’t explain timing."},
     {t:"Only the system level can ever explain wars", why:"Each level adds something. Good explanations usually combine levels."},
     {t:"Leaders never make mistakes", why:"Leaders often misjudge, which is an individual-level explanation in its own right."}
   ]},
   /* ---- Lesson 5 · Why talks fail ---- */
   {id:"e2u24-q12", lesson:"e2u24-l8", level:1, q:"In a 1995 article, one political scientist argued that because war is costly, there is almost always a deal both sides prefer. So why do wars happen? Who asked this question?", options:[
     {t:"James Fearon", ok:true, why:"His “Rationalist Explanations for War” set out the bargaining puzzle."},
     {t:"Thucydides", why:"Thucydides explained one ancient war by power and fear; he didn’t write the bargaining model."},
     {t:"Robert Jervis", why:"Jervis wrote about how leaders misperceive each other, an individual-level explanation."},
     {t:"Kenneth Waltz", why:"Waltz sorted explanations of war into three levels in 1959. The bargaining puzzle came later, from Fearon."}
   ]},
   {id:"e2u24-q13", lesson:"e2u24-l8", level:3, q:"A declining power knows its rival will be much stronger in ten years and fears it will then make harsh demands. It attacks now, although a deal is on the table. Which bargaining problem does this illustrate?", options:[
     {t:"A commitment problem: the rival can’t credibly promise to stay moderate", ok:true, why:"Today’s deal can’t bind tomorrow’s stronger rival, so fighting now can look better. This is the logic of preventive war."},
     {t:"An indivisible issue: the dispute can’t be split into shares", why:"Nothing here is said to be impossible to divide; the problem is trusting future behavior."},
     {t:"Groupthink: a small circle of advisers silenced all doubts", why:"Groupthink is about a small group silencing doubts. The scenario is about the logic of shifting power."},
     {t:"Diversionary war: the leaders need a victory to rally the public", why:"There is no crisis at home being distracted from."}
   ]},
   {id:"e2u24-q14", lesson:"e2u24-l8", level:2, q:"What did Fearon and Laitin (2003) find about civil war?", options:[
     {t:"Conditions for insurgency predict civil war better than diversity", ok:true, why:"Conditions such as poor, weak states and rough terrain predicted civil war better than ethnic diversity alone. Their study stressed state weakness and opportunity for insurgency."},
     {t:"Ethnic diversity on its own is the strongest predictor of civil war", why:"That is the view their findings challenged."},
     {t:"Civil wars only happen in democracies", why:"Their work doesn’t say this, and civil wars occur under many kinds of government."},
     {t:"Natural resources have no link to civil war", why:"Research, including Collier and Hoeffler’s, links some resources to conflict financing."}
   ]},
   {id:"e2u24-q16", lesson:"e2u24-l8", level:3, q:"Lucía writes: “Ancient ethnic hatreds explain why this civil war started.” Based on research, what is the best response?", options:[
     {t:"Ethnicity alone predicts civil war poorly; look for political causes", ok:true, why:"Political causes include exclusion, fear and leaders who stir up identity. Most researchers reject “ancient hatreds” as an explanation."},
     {t:"She is right; ethnic diversity is the main cause of civil wars everywhere", why:"Studies such as Fearon and Laitin’s found ethnic diversity alone a weak predictor."},
     {t:"Ethnicity never has anything to do with civil wars", why:"That goes too far the other way. Political exclusion of ethnic groups does raise the risk (Cederman, Gleditsch and Buhaug)."},
     {t:"Only economic greed matters, never identity", why:"Grievance, identity and opportunity can combine; no single factor explains everything."}
   ]},
   {id:"e2u24-q18", lesson:"e2u24-l8", level:3, q:"Two governments know war would cost both heavily, but each secretly believes the other is bluffing about its strength, and talks break down. Which explanation from the bargaining model fits best?", options:[
     {t:"Private information combined with incentives to bluff", ok:true, why:"Each knows its own strength better and has reasons to exaggerate, so they can’t agree on where the deal lies."},
     {t:"An indivisible issue", why:"Nothing here is said to be impossible to share. The problem is that each side doubts the other’s claims."},
     {t:"Groupthink", why:"Groupthink is about a small group silencing doubts. This case is about two sides misjudging each other."},
     {t:"Diversionary war", why:"Diversion is about leaders using war to win support at home. Nothing here mentions trouble at home."}
   ]},
   {id:"e2u24-q57", lesson:"e2u24-l8", level:3, q:"State A expects to win 40% of a disputed area by war, and State B expects 60%. War costs each side the equivalent of 5%. Which deal should both prefer to fighting?", options:[
     {t:"A gets 42%", ok:true, why:"Right. A accepts anything from 40 − 5 = 35%. B accepts anything that leaves it 60 − 5 = 55%, so A may get up to 45%. 42% is inside the range of 35% to 45%."},
     {t:"A gets 30%", why:"A’s value of war is 35%, so A would rather fight than accept only 30%."},
     {t:"A gets 50%", why:"That leaves B only 50%, less than its value of war (55%). B would rather fight."},
     {t:"No deal, because both expect to gain from war", why:"Because war is costly, a range of deals (35% to 45% for A) is better for both than fighting."}
   ]},
   /* ---- Lesson 6 · Deterrence and nuclear weapons ---- */
   {id:"e2u24-q19", lesson:"e2u24-l3", level:1, q:"Which three elements does deterrence need?", options:[
     {t:"Capability, credibility and communication", ok:true, why:"The means to carry out the threat, the other side believing you would, and their knowing about it."},
     {t:"Distinction, proportionality and precaution", why:"Those are the three core rules for fighting under humanitarian law."},
     {t:"Individual, state and system", why:"Those are the three levels of analysis."},
     {t:"Signature, ratification and entry into force", why:"Those are stages of a treaty’s life."}
   ]},
   {id:"e2u24-q20", lesson:"e2u24-l3", level:2, q:"Under the NPT, which states are recognized as nuclear-weapon states?", options:[
     {t:"The five that tested a nuclear device before 1967", ok:true, why:"They had exploded a nuclear device before January 1, 1967: the US, Russia (as the Soviet Union), the UK, France and China. That cut-off date defines the five nuclear-weapon states in the treaty."},
     {t:"All nine states that have nuclear weapons today", why:"India, Pakistan, Israel and North Korea are not recognized as nuclear-weapon states under the NPT."},
     {t:"The permanent members plus India", why:"India never joined the NPT and is not recognized as a nuclear-weapon state under it."},
     {t:"Any state that publicly announces it has nuclear weapons", why:"Recognition depends on the treaty’s 1967 cut-off, not on announcements."}
   ]},
   {id:"e2u24-q24", lesson:"e2u24-l3", level:2, q:"What ended the Cuban Missile Crisis of October 1962?", options:[
     {t:"The Soviets removed their missiles in return for US pledges", ok:true, why:"The US pledged not to invade Cuba and secretly agreed to remove its missiles from Turkey. That deal ended the thirteen days of crisis."},
     {t:"A US invasion of Cuba", why:"The United States did not invade; it imposed a naval quarantine."},
     {t:"A UN Security Council resolution ordering both sides to disarm", why:"The crisis ended through a deal between the two superpowers, not a Council order."},
     {t:"Cuba’s leaders negotiated the settlement directly with both powers", why:"Cuba’s leaders were not part of the final deal."}
   ]},
   {id:"e2u24-q25", lesson:"e2u24-l3", level:3, q:"After a cyber attack shuts down a city’s hospitals, it takes months to show which group was behind it. Why does this make cyber conflict hard to deter?", options:[
     {t:"A threat of punishment is weak if the attacker can’t be identified", ok:true, why:"Deterrence needs a credible threat of punishment. The attribution problem undercuts credibility: if you can’t say who did it, you can’t credibly threaten them."},
     {t:"Because cyber attacks always count as armed attacks under the UN Charter", why:"Most cyber operations fall below the threshold of armed attack, which is part of the difficulty."},
     {t:"Because there are no international norms on cyber at all", why:"There are voluntary UN norms (2015) and expert studies such as the Tallinn Manual."},
     {t:"Because hospitals are not part of critical infrastructure", why:"Hospitals are widely treated as critical infrastructure."}
   ]},
   {id:"e2u24-q26", lesson:"e2u24-l3", level:2, q:"According to SIPRI’s estimates for January 2026, which statement is accurate?", options:[
     {t:"Nine states had nuclear weapons, with about 12,187 warheads in total", ok:true, why:"Those are SIPRI’s January 2026 figures."},
     {t:"Only the five NPT nuclear-weapon states had nuclear weapons", why:"India, Pakistan, North Korea and Israel also have them, making nine."},
     {t:"All nuclear weapons had been eliminated under New START", why:"New START limited US and Russian strategic forces and expired in February 2026. It did not eliminate weapons."},
     {t:"China held most of the world’s warheads", why:"Russia and the United States together held around 83% of the stockpiled (usable) warheads."}
   ]},
   {id:"e2u24-q27", lesson:"e2u24-l3", level:1, q:"What is an arms race?", options:[
     {t:"A spiral in which rivals keep building up weapons in response to each other", ok:true, why:"It is the security dilemma in motion."},
     {t:"A treaty to reduce weapons", why:"That is arms control or disarmament, the opposite."},
     {t:"A competition to sell weapons to other countries", why:"Arms trade is a different topic; an arms race is about rivals building up against each other."},
     {t:"A surprise attack to strike first", why:"A first strike is a use of force. An arms race is a build-up over time."}
   ]},
   /* ---- Lesson 7 · Security for whom? ---- */
   {id:"e2u24-q21", lesson:"e2u24-l9", level:1, q:"Which report launched the idea of human security in 1994?", options:[
     {t:"The UNDP’s *Human Development Report 1994*", ok:true, why:"Its subtitle was “New Dimensions of Human Security”."},
     {t:"The SIPRI Yearbook", why:"SIPRI’s yearbook covers armaments and disarmament data."},
     {t:"The Non-Proliferation Treaty", why:"The NPT is a 1968 treaty on nuclear weapons, not a report on human security."},
     {t:"The Geneva Conventions", why:"The Geneva Conventions (1949) are the core treaties of humanitarian law."}
   ]},
   {id:"e2u24-q22", lesson:"e2u24-l9", level:3, q:"A minister declares that a new strain of disease “threatens our nation’s survival” and asks parliament for emergency powers to close borders without debate. Parliament agrees. In Copenhagen School terms, what has happened?", options:[
     {t:"Successful securitization: the audience accepted emergency powers", ok:true, why:"An actor framed a threat to survival, and the audience accepted emergency measures. All the parts are present: actor, referent object, speech act, audience and measures."},
     {t:"Desecuritization, because health is not a military issue", why:"Desecuritization means moving an issue back to normal politics. This moved it out of normal politics."},
     {t:"Only a securitizing move, because health can never be a security issue", why:"Any issue can be securitized; the audience accepted, so the move succeeded."},
     {t:"Deterrence, because the minister threatened the disease", why:"Deterrence is about threatening an actor’s choices; a disease can’t be deterred."}
   ]},
   {id:"e2u24-q23", lesson:"e2u24-l9", level:2, q:"Why is there still no agreed international definition of terrorism?", options:[
     {t:"States disagree over occupation struggles and state terrorism", ok:true, why:"States disagree on whether struggles against foreign occupation are excluded and whether state forces can commit terrorism. These two sticking points have blocked the comprehensive convention."},
     {t:"Because no country has ever experienced terrorism", why:"Many countries have; the problem is political disagreement about the definition."},
     {t:"Because the UN has never tried", why:"A UN committee has worked on a draft comprehensive convention since 2000."},
     {t:"Because terrorism is already fully defined in the UN Charter itself", why:"The UN Charter does not define terrorism."}
   ]},
   {id:"e2u24-q58", lesson:"e2u24-l9", level:2, q:"After a cyclone, a coastal town has no clean water, and many people lose the boats they fish from. Which two human security areas are most clearly at stake?", options:[
     {t:"Health and economic", ok:true, why:"Right. Dirty water threatens health, and losing fishing boats takes away people’s income."},
     {t:"Political and community", why:"Nothing in the case is about rights, repression or threats to a group’s identity."},
     {t:"Military and territorial", why:"These are traditional state concerns, not among the seven areas of human security."},
     {t:"Only personal security", why:"Personal security is about freedom from violence. The main threats here are to health and income."}
   ]},
   {id:"e2u24-q59", lesson:"e2u24-l9", level:1, q:"In the Copenhagen School’s terms, what does desecuritization mean?", options:[
     {t:"Bringing an issue back from emergency measures into ordinary politics", ok:true, why:"Right. Wæver argued that this is often better than keeping an issue in emergency mode."},
     {t:"Presenting an issue as an existential threat", why:"That is securitization, the opposite move."},
     {t:"Removing all police and soldiers from a country", why:"Desecuritization is about how an issue is handled in politics. It has nothing to do with removing police or soldiers."},
     {t:"A treaty that bans a weapon", why:"A weapons ban is arms control. Desecuritization is about framing."}
   ]},
   {id:"e2u24-q60", lesson:"e2u24-l9", level:3, q:"A reporter’s draft says: “Terrorists attacked the convoy.” Which revision follows good practice?", options:[
     {t:"“An armed group, which the government designates as terrorist, attacked the convoy.”", ok:true, why:"Right. It keeps the facts and shows who applies the contested label."},
     {t:"“Freedom fighters attacked the convoy.”", why:"That swaps one side’s label for the other side’s. It still doesn’t show whose word it is."},
     {t:"“Evil terrorists attacked the convoy.”", why:"That adds a judgment and still doesn’t say who uses the label."},
     {t:"Leave the draft as it is, because the word is always neutral", why:"“Terrorist” is a contested legal and political label, so careful writers attribute it."}
   ]},
   /* ---- Lesson 8 · Making peace ---- */
   {id:"e2u24-q28", lesson:"e2u24-l4", level:1, q:"What did Johan Galtung mean by positive peace?", options:[
     {t:"Fair institutions and relationships that remove the causes of violence", ok:true, why:"Positive peace goes beyond the absence of fighting to address structural violence."},
     {t:"Simply the absence of fighting", why:"That is negative peace."},
     {t:"A peace imposed by the winning side after it defeats the other completely", why:"An imposed peace may be only negative peace if grievances remain."},
     {t:"A peace treaty signed by the UN", why:"Positive peace is a condition of a society, not a type of document."}
   ]},
   {id:"e2u24-q30", lesson:"e2u24-l4", level:2, q:"Which example shows a religious group acting as a mediator?", options:[
     {t:"The Community of Sant’Egidio hosting Mozambique’s peace talks", ok:true, why:"Sant’Egidio, a Catholic lay community in Rome, helped run the talks that ended Mozambique’s civil war in 1992."},
     {t:"Jimmy Carter at Camp David in 1978", why:"That was a state, the United States, acting as mediator."},
     {t:"Martti Ahtisaari’s Crisis Management Initiative in Aceh, Indonesia", why:"That was a private organization, not a religious group."},
     {t:"An African Union envoy", why:"That is a regional intergovernmental body."}
   ]},
   {id:"e2u24-q31", lesson:"e2u24-l4", level:3, q:"Peace talks have dragged on for years. Then both sides suffer heavy losses with no prospect of winning, and suddenly both show interest in a deal. Which idea explains this?", options:[
     {t:"A mutually hurting stalemate making the conflict “ripe” for settlement", ok:true, why:"Zartman argued that when neither side can win and continuing hurts, conflicts become ripe for talks."},
     {t:"Diversionary war", why:"Diversion is about starting a conflict to win support at home, not about why talks start to work."},
     {t:"Soft power", why:"Soft power is attraction; the change here comes from the costs of fighting."},
     {t:"Mutually assured destruction", why:"MAD is about nuclear deterrence, not ripeness for peace talks."}
   ]},
   {id:"e2u24-q34", lesson:"e2u24-l4", level:2, q:"Which is an example of soft power in Joseph Nye’s sense?", options:[
     {t:"Young people abroad follow a country’s soccer league and learn its language", ok:true, why:"Right. Interest and admiration that draw people toward a country, through its culture, are soft power."},
     {t:"A state threatens sanctions if its demands aren’t met", why:"Threats of economic punishment are hard power."},
     {t:"A state offers aid in return for a vote at the UN", why:"Payment or inducement is hard power in Nye’s terms."},
     {t:"A navy blockades a port for weeks to force a foreign government to give in to its demands", why:"Military pressure is hard power."}
   ]},
   {id:"e2u24-q61", lesson:"e2u24-l4", level:1, q:"In the UN’s vocabulary from *An Agenda for Peace* (1992), which tool aims to get the sides in a conflict to agree to stop fighting?", options:[
     {t:"Peacemaking", ok:true, why:"Right. Peacemaking uses negotiation and mediation to reach an agreement."},
     {t:"Peacekeeping", why:"Peacekeeping helps carry out a ceasefire or agreement once it exists."},
     {t:"Peacebuilding", why:"Peacebuilding is the long work after an agreement, addressing the causes of conflict."},
     {t:"Deterrence", why:"Deterrence prevents an attack by threatening costs. It isn’t one of the UN’s peace tools."}
   ]},
   {id:"e2u24-q62", lesson:"e2u24-l4", level:2, q:"Peace talks include only government and rebel commanders. A women’s peace movement stages a sit-in outside, as Liberian women did in 2003, and asks for seats at the table. Which idea from the lesson supports their demand?", options:[
     {t:"Who takes part in talks matters; the UN calls for women to take part fully", ok:true, why:"Right. The lesson’s Liberia case shows women pressing negotiators, and Security Council resolution 1325 (2000) called for women’s full participation."},
     {t:"Talks succeed only when one side still believes it can win soon", why:"Zartman argued the opposite: talks tend to succeed when both sides feel stuck in a mutually hurting stalemate."},
     {t:"Mediators should always be states, never religious or civil groups", why:"The lesson shows many kinds of mediators. One is Sant’Egidio, a religious group. Another is a private group that helped end the war in Aceh."},
     {t:"Soft power works only through military force and payments", why:"That describes hard power. Soft power works through attraction, and it doesn’t decide who takes part in talks."}
   ]},
   /* ---- Lesson 9 · Keeping and building peace ---- */
   {id:"e2u24-q29", lesson:"e2u24-l10", level:2, q:"UN peacekeepers guarding a camp for displaced families are fired on, and they fire back. Which peacekeeping principle allows this?", options:[
     {t:"No use of force except in self-defense and defense of the mandate", ok:true, why:"Right. Peacekeepers may use force to defend themselves and to carry out their mandate, such as protecting civilians in the camp."},
     {t:"Consent of the main parties", why:"Consent is about the parties accepting the mission. It doesn’t say when force may be used."},
     {t:"Impartiality", why:"Impartiality is about treating the parties even-handedly. It doesn’t cover self-defense."},
     {t:"Defeating the side that started the war", why:"That isn’t a peacekeeping principle. Peacekeepers are not sent to win a war."}
   ]},
   {id:"e2u24-q32", lesson:"e2u24-l10", level:2, q:"What was the Brahimi Report (2000) about?", options:[
     {t:"Reforming UN peacekeeping", ok:true, why:"It called for clear, achievable mandates and adequate resources. It responded to failures such as Rwanda and Srebrenica."},
     {t:"Defining terrorism", why:"Terrorism definitions are handled in other UN processes."},
     {t:"Limiting nuclear weapons", why:"Nuclear limits come from treaties such as the NPT and New START."},
     {t:"Launching the idea of human security", why:"That was the UNDP’s 1994 report."}
   ]},
   {id:"e2u24-q33", lesson:"e2u24-l10", level:3, q:"After a dictatorship ends, a country’s new government wants an official, public account of disappearances, but courts are weak and many officials are still in post. Which transitional justice tool fits this aim best as a first step?", options:[
     {t:"A truth commission", ok:true, why:"Truth commissions establish and publish what happened, as Argentina’s did with *Nunca Más* (1984)."},
     {t:"Peacekeeping", why:"Peacekeeping helps keep a ceasefire; it doesn’t establish an account of past abuses."},
     {t:"Securitization", why:"Securitization means presenting an issue as an existential threat. It doesn’t document past abuses."},
     {t:"Deterrence", why:"Deterrence prevents future attacks by threatening costs; it doesn’t document past abuses."}
   ]},
   {id:"e2u24-q35", lesson:"e2u24-l10", level:2, q:"What did Roland Paris argue in *At War’s End* (2004)?", options:[
     {t:"Build institutions before liberalizing", ok:true, why:"In his view, rushed elections and market reforms can destabilize post-war societies. His phrase was “institutionalization before liberalization”."},
     {t:"Peacekeeping never works", why:"Paris criticized how peacebuilding was done, not peacekeeping as such."},
     {t:"Wars are caused by ancient hatreds between groups", why:"That isn’t his argument; he wrote about the design of peacebuilding."},
     {t:"Truth commissions should replace all trials", why:"His book is about the order of reforms after war, not about choosing between transitional justice tools."}
   ]},
   {id:"e2u24-q36", lesson:"e2u24-l10", level:3, q:"Oluwaseun is testing whether peacekeeping works. Before comparing how long peace lasted, she checks how hard each case was before the peacekeepers arrived. Why is this step important?", options:[
     {t:"Missions might go only to easy cases, making them look better than they are", ok:true, why:"Right. This is the selection problem. Fortna checked it and found that missions usually went to harder cases, which makes the finding stronger."},
     {t:"The UN Charter requires every study of peacekeeping to do this step before anything else", why:"Peacekeeping isn’t even mentioned in the Charter. The step is a research habit, not a legal rule."},
     {t:"It shows which side in each war was to blame for the fighting", why:"How hard a case was says nothing about blame. It shows whether missions were sent to easy or hard situations."},
     {t:"It tells her how many peacekeepers each of the missions had", why:"Mission size is a different question. This step checks whether the cases differed before the missions arrived."}
   ]},
   {id:"e2u24-q63", lesson:"e2u24-l10", level:1, q:"In DDR, what does the R stand for, and what does it involve?", options:[
     {t:"Reintegration: helping former fighters back into ordinary life", ok:true, why:"Right. It includes training and jobs. It is the longest step, and it helps stop former fighters from going back to war."},
     {t:"Retaliation: punishing whichever side broke the ceasefire first", why:"DDR has no such step. It is about former fighters returning to civilian life."},
     {t:"Rearmament: giving the new army better weapons", why:"DDR is about taking weapons out of a conflict, not adding them."},
     {t:"Reporting: sending news of the ceasefire to the UN", why:"The R is reintegration, the step that follows disarmament and demobilization."}
   ]},
   /* ---- Lesson 10 · Collective action problems ---- */
   {id:"e2u24-q37", lesson:"e2u24-l5", level:1, q:"What is a free rider?", options:[
     {t:"Someone who benefits without paying their share", ok:true, why:"A free rider enjoys a shared benefit without paying their share of the cost. Free riding is the core temptation in collective action problems."},
     {t:"A mediator who works without pay for both sides", why:"Unpaid mediation isn’t free riding. Free riding means taking benefits without contributing."},
     {t:"A country that leaves a treaty when it gets hard", why:"Leaving may enable free riding, but the term means benefiting without contributing."},
     {t:"A peacekeeper from a neutral country", why:"That has nothing to do with free riding."}
   ]},
   {id:"e2u24-q38", lesson:"e2u24-l5", level:2, q:"What did Elinor Ostrom show about the tragedy of the commons?", options:[
     {t:"Communities often manage commons well themselves", ok:true, why:"Many communities manage shared resources well for centuries with their own rules, monitoring and sanctions. Her 1990 book *Governing the Commons* challenged Hardin’s view that only the state or private property could help."},
     {t:"Shared resources are always destroyed in the end", why:"That is Hardin’s pessimistic story, which Ostrom’s evidence qualified."},
     {t:"Only governments can protect commons from overuse", why:"Ostrom showed a third way: self-governing communities."},
     {t:"Private property is the only solution", why:"Ostrom showed that community governance often works without privatization."}
   ]},
   {id:"e2u24-q64", lesson:"e2u24-l5", level:2, q:"In an invented game, both sides cooperating gives 4 points each. Both defecting gives 2 each. Defecting alone gives 6, and cooperating alone gives 1. Which outcome gives the highest total for both sides together?", options:[
     {t:"Both cooperate (4 + 4 = 8)", ok:true, why:"Right. 8 is more than one defecting alone (6 + 1 = 7) and both defecting (2 + 2 = 4)."},
     {t:"One defects and the other cooperates (6 + 1 = 7)", why:"7 is less than 8. The defector gains, but the pair as a whole loses."},
     {t:"Both defect (2 + 2 = 4)", why:"This is the lowest total, though it is where both may end up."},
     {t:"All outcomes give the same total", why:"The totals are 8, 7 and 4, so they differ."}
   ]},
   {id:"e2u24-q65", lesson:"e2u24-l5", level:1, q:"Which is an example of a global public good?", options:[
     {t:"The control of an infectious disease", ok:true, why:"Right. Everyone benefits, and no one can be shut out of the benefit."},
     {t:"A private car", why:"A car benefits its owner, and others can be kept out of it."},
     {t:"A ticket to a concert", why:"Only people with tickets get in, so others can be shut out."},
     {t:"A pension paid only to one country’s citizens", why:"Others can be shut out of it, so it isn’t a global public good."}
   ]},
   {id:"e2u24-q66", lesson:"e2u24-l5", level:1, q:"Garrett Hardin saw two ways to stop a tragedy of the commons. What were they?", options:[
     {t:"Government control or private property", ok:true, why:"Right. Ostrom later showed a third way: users managing the resource themselves."},
     {t:"Users’ own rules and monitoring", why:"That was Elinor Ostrom’s answer, which challenged Hardin."},
     {t:"Deterrence or compellence", why:"These are kinds of threats between states, from security studies."},
     {t:"Doing nothing, because commons look after themselves", why:"Hardin argued the opposite: an open commons tends to be overused."}
   ]},
   {id:"e2u24-q67", lesson:"e2u24-l5", level:3, q:"A fishing community has clear boundaries and good local rules, but nobody checks catches, and cheating is growing. Which of Ostrom’s features should it add first?", options:[
     {t:"Monitoring by the users themselves", ok:true, why:"Right. Without anyone checking, cheating can’t be seen, so the rules lose force."},
     {t:"Clear boundaries", why:"The community already has them."},
     {t:"More rules from a distant government", why:"Ostrom found that rules made by the users and fitted to local conditions work well. The missing piece here is checking."},
     {t:"Dividing the fishing ground into private plots", why:"That is one of Hardin’s answers. Ostrom showed a community can fix this by adding monitoring."}
   ]},
   /* ---- Lesson 11 · Climate and health ---- */
   {id:"e2u24-q39", lesson:"e2u24-l11", level:2, q:"How does the Paris Agreement differ from the Kyoto Protocol?", options:[
     {t:"Every party sets its own target; the Kyoto Protocol bound only developed countries", ok:true, why:"Under Paris each party sets its own target, called an NDC. Paris gave up binding targets set from above in return for pledges from every party."},
     {t:"Paris sets binding emission targets for every country, enforced by fines", why:"Paris’s targets aren’t legally binding and there are no fines; the duties to submit and report are binding."},
     {t:"Paris covers only developed countries", why:"Paris covers all parties; it was the Kyoto Protocol that set targets only for developed countries."},
     {t:"Paris replaced the UNFCCC", why:"Paris operates under the UNFCCC, which still exists."}
   ]},
   {id:"e2u24-q40", lesson:"e2u24-l11", level:1, q:"What is the temperature goal of the Paris Agreement?", options:[
     {t:"Well below 2°C, aiming for 1.5°C", ok:true, why:"The Agreement’s wording is to hold warming well below 2°C above pre-industrial levels and pursue efforts to limit it to 1.5°C."},
     {t:"Stop all warming by 2020", why:"No such goal exists in the Agreement."},
     {t:"Keep warming below 4°C", why:"Paris aims much lower: well below 2°C."},
     {t:"Return to pre-industrial temperatures by 2030", why:"That isn’t a Paris goal."}
   ]},
   {id:"e2u24-q41", lesson:"e2u24-l11", level:3, q:"During a pandemic, several rich countries ban exports of vaccines and buy far more doses than they need, while poorer countries wait. Which concept best describes the problem?", options:[
     {t:"A collective action problem: each country protects itself first", ok:true, why:"Disease control is a global public good, and “vaccine nationalism” is a form of defecting from cooperation."},
     {t:"Positive peace, because poorer countries lack fair institutions", why:"Positive peace concerns fair institutions after conflict, not vaccine distribution."},
     {t:"Deterrence, because rich countries threatened the poorer ones", why:"No one is threatening costs to prevent an action."},
     {t:"Mediation, because a third party had to divide the doses", why:"Mediation is third-party help in negotiation; it doesn’t describe the problem."}
   ]},
   {id:"e2u24-q42", lesson:"e2u24-l11", level:2, q:"What do the International Health Regulations require countries to do?", options:[
     {t:"Detect and report health events that could spread internationally", ok:true, why:"The IHR are binding rules on surveillance and reporting, administered through the WHO."},
     {t:"Accept WHO inspectors entering their territory at any time without permission", why:"The WHO has no power to enter a country or enforce compliance."},
     {t:"Close borders whenever any disease appears", why:"The IHR aim to avoid unnecessary interference with travel and trade."},
     {t:"Give all their health budgets to the WHO", why:"Nothing like this is in the IHR."}
   ]},
   {id:"e2u24-q68", lesson:"e2u24-l11", level:2, q:"What does the UNFCCC’s principle of “common but differentiated responsibilities and respective capabilities” mean?", options:[
     {t:"All countries should act, but richer, higher-emitting countries should lead", ok:true, why:"Right. The responsibility is shared (common), but the duties differ with past emissions and ability to pay."},
     {t:"Only developed countries need to act at all", why:"The responsibility is common to all. The Kyoto Protocol set targets only for developed countries, but that was one treaty’s design."},
     {t:"Every country must cut emissions by the same percentage", why:"“Differentiated” means duties differ between countries."},
     {t:"Countries may choose whether climate change is a problem", why:"The principle assumes a shared problem and divides the work of solving it."}
   ]},
   {id:"e2u24-q69", lesson:"e2u24-l11", level:2, q:"An invented country emitted 600 million tonnes (Mt) in its base year and pledges a 25% cut. What is its target?", options:[
     {t:"450 Mt", ok:true, why:"Right. 600 × (1 − 0.25) = 600 × 0.75 = 450 Mt."},
     {t:"150 Mt", why:"150 Mt is the size of the cut (600 × 0.25), not the target. Subtract it: 600 − 150 = 450."},
     {t:"575 Mt", why:"That subtracts 25 from 600. A 25% cut is 25 out of every 100, so multiply by 0.75."},
     {t:"750 Mt", why:"That adds 25% instead of cutting it."}
   ]},
   /* ---- Lesson 12 · Reading world news ---- */
   {id:"e2u24-q43", lesson:"e2u24-l12", level:3, q:"Priya reads an article that explains a fishing dispute through each country’s idea of itself as a “maritime nation” and a new shared norm of protecting the sea. Which lens is the article mainly using?", options:[
     {t:"Constructivist", ok:true, why:"Identities (“maritime nation”) and norms are the constructivist lens."},
     {t:"Realist", why:"A realist article would stress power, threats and relative strength."},
     {t:"Liberal", why:"A liberal article would stress institutions, trade or information sharing."},
     {t:"Critical", why:"A critical article would ask whose interests are served and who is left out."}
   ]},
   {id:"e2u24-q44", lesson:"e2u24-l12", level:2, q:"A news story quotes “a senior analyst at a leading think tank”. What is the most useful thing to check?", options:[
     {t:"Which think tank, who funds it and its usual viewpoint", ok:true, why:"Think tanks are useful but have funders and perspectives; knowing them helps you weigh the quote."},
     {t:"Whether the think tank has a modern, well-designed website", why:"Design says nothing about the reliability or perspective of the analysis."},
     {t:"Nothing: think tanks are always neutral", why:"Think tanks often have clear points of view and varied funding."},
     {t:"Whether the analyst agrees with you", why:"Agreeing with your own view is not a test of reliability. It can make a weak claim feel stronger than it is."}
   ]},
   {id:"e2u24-q45", lesson:"e2u24-l12", level:3, q:"Tomás reads that “the General Assembly ordered all states to cut trade with a country”. What should he check first?", options:[
     {t:"The resolution text, since most General Assembly resolutions only recommend", ok:true, why:"Right. Its symbol starts with A/RES. The text shows what was actually adopted. “Ordered” is probably wrong for the General Assembly, which mostly recommends."},
     {t:"Nothing: the General Assembly’s resolutions always bind every state that is a UN member", why:"Most General Assembly resolutions are recommendations. It is Security Council decisions that can bind every member."},
     {t:"A think tank blog post about the vote", why:"Commentary is useful after reading the source, not instead of it."},
     {t:"How many news sites repeated the word “ordered”", why:"Repetition doesn’t check accuracy. Many sites can copy the same mistake."}
   ]},
   {id:"e2u24-q70", lesson:"e2u24-l12", level:2, q:"A news story about a new dam quotes three ministers and one engineer. People who live along the river are mentioned but never quoted. Which of the six questions does this raise most clearly?", options:[
     {t:"Whose voices are heard, and whose are missing?", ok:true, why:"Right. The people most affected are talked about but not heard."},
     {t:"Where are the numbers from?", why:"No numbers are mentioned in this description. The problem is who gets to speak."},
     {t:"What does the primary document say?", why:"That is always worth asking, but the clearest gap here is the missing voices."},
     {t:"Which level is the story using?", why:"The level matters, but the description points mainly to who is and isn’t quoted."}
   ]},
   {id:"e2u24-q71", lesson:"e2u24-l12", level:2, q:"Which of these is evidence rather than a claim?", options:[
     {t:"“Exports fell 20% last year, according to the customs office.”", ok:true, why:"Right. It is a figure with a named source, which can be checked."},
     {t:"“Sanctions are clearly working.”", why:"That is a claim. It needs evidence to support it."},
     {t:"“The deal will collapse within a year.”", why:"That is a prediction, a kind of claim, with no support given."},
     {t:"“Everyone in the region already knows that the peace talks are going to fail.”", why:"“Everyone knows” is not evidence. It doesn’t say who, or how they know."}
   ]},
   {id:"e2u24-q72", lesson:"e2u24-l12", level:1, q:"In a UN resolution, what are the operative paragraphs?", options:[
     {t:"The numbered paragraphs that say what the body decides or asks", ok:true, why:"Right. They begin with verbs such as “Decides” or “Urges”. They are the part to read first if you want to know what was actually adopted."},
     {t:"The list of countries that voted for it", why:"Voting records are separate from the text of the resolution."},
     {t:"The UN’s press summary of the meeting", why:"Meetings summaries are not official records and are not part of the resolution."},
     {t:"The title and the symbol at the top, such as S/RES/1325 (2000), with the date", why:"The symbol identifies the document. The operative paragraphs contain its decisions and requests."}
   ]}
  ]
});

/* Social Science Primers · Economics Unit 1 (display Unit 9) · Scarcity, choice and trade-offs (written Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u13", track:"e2", n:9, title:"Scarcity, choice and trade-offs", icon:"⚖️",
  blurb:"Twelve lessons that open the Economics primer. Learn what economics studies. Then build the economist’s toolkit: scarcity, the real cost of a choice, thinking at the margin, incentives and choices over time. Work out who should make what with small sums, and read a society’s menu of choices. See how economists build models, tell facts from values and test causes with data. Then compare economic systems and meet eight thinkers, from Adam Smith to Elinor Ostrom.",
  goals:[
    "Define economics, scarcity and opportunity cost, and tell microeconomics from macroeconomics",
    "Think at the margin, spot sunk costs, and predict how people respond to incentives, including when incentives backfire",
    "Compare costs and benefits that come at different times, using a simple idea of interest and discounting",
    "Work out who has an absolute or a comparative advantage from numbers. Read and explain a production possibilities frontier",
    "Tell facts from values in economic statements. Explain what models do, and tell a link between two things from a cause",
    "Compare the main kinds of economic system. Describe the main ideas of eight economists fairly"
  ],
  read:[
    {book:"osecon", where:"Chapter 1 “Welcome to Economics!” (sections 1.1–1.4), Chapter 2 “Choice in a World of Scarcity” (sections 2.1–2.3) and Chapter 33 “International Trade”, sections 33.1 “Absolute and Comparative Advantage” and 33.2 “What Happens When a Country Has an Absolute Advantage in All Goods”", note:"The free OpenStax textbook that goes with the Economics primer. Read each section after the matching lesson. Its examples are mostly from the United States."},
    {book:"soc", where:"Chapter 18 “Work and the Economy”, section 18.1 “Economic Systems”", note:"A sociology view of capitalism, socialism and mixed economies, for Lesson 11."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What economics is ===================== */
  {id:"e2u13-l1", title:"What economics is, and what this primer covers", minutes:75,
   hook:{q:"The word “economics” comes from an ancient Greek word, *oikonomia*. What did that word first mean?", options:["Counting coins","Managing a household","Trading at a market","Ruling a city"], answer:1, reveal:"**Managing a household.** *Oikos* meant “house” or “household”, and *nomos* meant “rule” or “custom”. The first “economics” was about how a family used its land, food, tools and time well. The questions are still the same today, only bigger: how people, firms and whole countries use what they have."},
   goals:[
     "Define economics as the study of how people make choices when resources are scarce",
     "Tell microeconomics from macroeconomics, and sort real questions into each",
     "Explain why economies are made by people and rules, not by nature",
     "Describe what Units 9 to 12 of this primer cover"
   ],
   learn:[
    {h:"A world full of choices", body:[
      {lead:"Every day, people everywhere decide how to use things they don’t have enough of."},
      "Amara runs a small tailoring shop in Lagos. This month she has 300,000 naira to spend. Should she buy a second sewing machine, or more cloth? Kenji, a nurse in Osaka, has one free evening. Should he study for an exam or see his friends? Lucía’s town council in Mexico has money for one project. Should it repair the school roof or the clinic?",
      "These look like very different problems. A shop owner, a nurse and a council face them. Money is involved in two of them, but not in Kenji’s. Yet they share one shape. Each person or group wants more than they can have. So each one must **choose**, and every choice means giving something up.",
      "That shared shape is what economics studies. The OpenStax textbook that goes with this primer defines [[economics]] as “the study of how humans make decisions in the face of scarcity”. [[scarcity|Scarcity]] means that people want more than there is. Lesson 2 looks at scarcity closely.",
      {key:"Economics is the study of choice when resources are limited. It is about people deciding, not only about money."}
    ]},
    {h:"Where the word comes from, and what economists study", body:[
      "The ancient Greek word *oikonomia* meant running a household well. A household has land, food, tools and the work of its members. It must decide what to grow, who does which job, and how to share the results. Today’s economics asks the same questions about whole countries and the world.",
      "In 1932 the British economist Lionel Robbins wrote a definition that many textbooks still quote. Economics, he said, “is the science which studies human behaviour as a relationship between ends and scarce means which have alternative uses.” In plain words, *ends* are the goals people have. *Means* are the things they use to reach them, such as time, money, land and skills. The means are scarce, and each one could be used in more than one way.",
      "So economics covers much more than money. Economists study how families share housework, how hospitals decide who gets surgery first, why some farmers plant trees, and why fish stocks run out. They also study the familiar topics: prices, jobs, wages, banks, taxes and trade.",
      {table:[["Economists ask…","Example"],["What gets made?","Should a factory make buses or cars?"],["How is it made?","With many workers, or with more machines?"],["Who gets it?","Who can afford the new housing in a city?"],["What happens over time?","Will saving more now mean more income later?"]]},
      {h:"Your turn 1"},
      "Think of one choice you made yesterday. It can be small, like taking the bus or walking. In your notes, write the choice, the goal (the end), and what you used to reach it (the means). Then write one other way you could have used those means."
    ]},
    {h:"Microeconomics and macroeconomics", body:[
      "**A note on Your turn 1.** Most people find that their means were time, money or energy. They also find there was always another way to use them. That second use is what the choice cost them, as you will see in Lesson 3.",
      "Economics has two main branches. Think of a forest. You can study one tree: how it grows, and what it needs. Or you can study the whole forest: its size, its health, and how it changes over the years. Both are useful, and they answer different questions.",
      "[[microeconomics|Microeconomics]] is the study of the trees. It looks at single households, firms and markets. Why did the price of onions rise this week? How does a shop decide how many workers to hire? What happens to a city’s rents when a new university opens?",
      "[[macroeconomics|Macroeconomics]] is the study of the forest. It looks at the economy as a whole. How fast is the whole country’s output growing? Why are prices in general rising? How many people are looking for work and can’t find it? What should the central bank do about interest rates?",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-lup" x="6" y="6" width="328" height="288" rx="14" stroke-width="2"/><text x="20" y="32">Macroeconomics: the whole economy</text><text class="s" x="20" y="52">total output, prices in general,</text><text class="s" x="20" y="68">jobs, growth, money, government budgets</text><rect class="d-sage" x="22" y="88" width="140" height="84" rx="10" stroke-width="2"/><text x="92" y="116" text-anchor="middle">Households</text><text class="s" x="92" y="136" text-anchor="middle">what to buy,</text><text class="s" x="92" y="152" text-anchor="middle">where to work</text><rect class="d-sage" x="178" y="88" width="140" height="84" rx="10" stroke-width="2"/><text x="248" y="116" text-anchor="middle">Firms</text><text class="s" x="248" y="136" text-anchor="middle">what to make,</text><text class="s" x="248" y="152" text-anchor="middle">whom to hire</text><rect class="d-gold" x="22" y="188" width="296" height="86" rx="10" stroke-width="2"/><text x="170" y="214" text-anchor="middle">Markets</text><text class="s" x="170" y="234" text-anchor="middle">for onions, phones, housing, labor…</text><text class="s" x="170" y="256" text-anchor="middle">where buyers and sellers meet</text></svg>', alt:"A large box labeled Macroeconomics: the whole economy, covering total output, prices in general, jobs, growth, money and government budgets. Inside it are three smaller boxes, the parts that microeconomics studies. Households decide what to buy and where to work. Firms decide what to make and whom to hire. Markets, for onions, phones, housing or labor, are where buyers and sellers meet.", cap:"Microeconomics studies the parts of an economy. Macroeconomics studies the whole, which is made of those parts."},
      "The two branches are connected. The whole economy is made of millions of small choices. And big changes, like a rise in interest rates, change the small choices of every household and firm.",
      {ex:"**Question:** “Why did the price of coffee in one city’s cafés rise this year?”\n**Branch:** micro. It is about one product in one market.\n\n**Question:** “Why did prices in general rise 6% in one country this year?”\n**Branch:** macro. It is about the average of all prices, which is called [[inflation]].\n\n**Question:** “Will a rise in interest rates make families buy fewer cars?”\n**Branch:** both. The interest rate is a macro topic. A family’s decision to buy a car is a micro one.", label:"Worked example: micro or macro?"}
    ]},
    {h:"Economies are made by people and rules", body:[
      "It is easy to talk about “the economy” as if it were the weather: something that happens to us. But an economy is not a force of nature. People build it, and rules shape it.",
      "Think of a weekly village market. It works because of many rules, written and unwritten. Sellers may use only fair scales. Stalls go to the same families each week. Payment is in the local currency, or by phone. Someone keeps the peace when two people argue. Change the rules and the market changes too.",
      "The same is true at the scale of a country. Laws decide who can own land, how contracts are enforced, what money is, how many hours people may work, and which goods can cross the border. Customs and trust matter as much as laws. A loan between neighbors works only if people expect to be paid back.",
      {ex:"**Situation:** A city lets ride-hailing apps operate. A year later, it caps the number of drivers.\n\n**Step 1. What changed?** A rule, not the weather.\n**Step 2. Who is affected?** Drivers, taxi owners, riders and the app companies.\n**Step 3. What might change in the market?** Waiting times, fares and drivers’ earnings.\n\nThe result: the market for rides is different because people changed its rules. Economists study what such rules do. Whether the cap is a good idea is a different question, about values.", label:"Worked example: a rule shapes a market"},
      "This is why economics is close to sociology, politics and law. In Units 1 to 4 of these primers you met {{economic-systems|economic systems}}: the different ways societies organize work, property and exchange. Lesson 11 of this unit returns to them.",
      {tip:"When you read “the economy did X”, ask: which people made which choices, and which rules shaped them?"}
    ]},
    {h:"Why study economics?", body:[
      "You don’t need to become an economist to use economics. Its ideas help with everyday decisions, such as whether a course is worth its cost or whether to repair an old phone or buy a new one.",
      "They also help you read the news. Headlines report inflation, interest rates, trade deals, minimum wages and government debt. Economics gives you the words and the questions to judge those stories for yourself.",
      "And economics helps citizens. Many political debates are partly about economics: taxes, prices, housing, jobs. Economists often disagree with each other. Sometimes they disagree about the facts, and sometimes about values. Lesson 9 shows how to tell those two kinds of disagreement apart. This primer won’t tell you which side to take. It will help you understand what each side is saying.",
      {warn:"Economics is not the same as business studies or personal finance. It explains how choices, markets and whole economies work. It does not tell you what to buy, borrow or invest in."}
    ]},
    {h:"A map of the Economics primer", body:[
      "The Social Science Primers started with Sociology (Units 1 to 4) and International Relations (Units 5 to 8). The Economics primer is Units 9 to 12. Each unit has twelve short lessons, one idea each.",
      {table:[["Unit","Title","Main questions"],["9 (this unit)","Scarcity, choice and trade-offs","How do people choose? How do economists think and test ideas?"],["10","Markets: supply, demand and prices","How do prices form? When do markets work badly?"],["11","The whole economy: GDP, inflation and jobs","How do we measure a whole economy, and why does it grow or shrink?"],["12","Money, banks and government budgets","What is money? What do banks, central banks and governments do?"]]},
      "This unit is the toolkit. You will learn about scarcity, opportunity cost, thinking “at the margin”, incentives, and choices over time. Then come specialization and trade, and the production possibilities frontier. After those, you will see how economists build models and test them with data, and how societies organize their economies. The unit ends with a short history of economic ideas.",
      {h:"Your turn 2"},
      "Write down one economic question you would like answered by the end of the primer. For example: “Why do rents in my city keep rising?” or “Why are some countries much richer than others?” Next to it, write whether you think it is a micro or a macro question. Keep it, and check it again after Unit 12."
    ]},
    {h:"Common misconceptions", body:[
      "**A note on Your turn 2.** Many good questions are both micro and macro. Rents in one city are a micro topic, but interest rates and population growth, which affect rents, are macro ones. It is fine to write “both”.",
      {table:[["Misconception","Closer to the truth"],["Economics is about money.","It is about choices under scarcity. Time, attention and land are scarce too, and none of them is money."],["Economics is the same as business.","Business studies how to run firms. Economics studies how whole systems of households, firms and governments work."],["The economy is like the weather.","Economies are made by people and shaped by laws, customs and trust."],["Micro is about small things, so it matters less.","Micro questions, like rents and wages, shape daily life. And the whole economy is made of micro choices."],["Economists all agree, so economics gives one right answer.","Economists often disagree about evidence and about values. Good economics shows the trade-offs clearly."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["economics","scarcity","microeconomics","macroeconomics"]}
    ]}
   ],
   try:[
    {id:"e2u13-l1-x1", after:1, type:"mcq", q:"Which of these is an economic question, in the sense this lesson uses?", options:[
      {t:"How should a family share three hours of free time between homework help and rest?", ok:true, why:"Right. Time is scarce and has other uses, so this is a choice under scarcity. No money is needed for a question to be economic."},
      {t:"How many bones are in the human hand, and what is the name of each of them in medical books?", why:"This is a fact of biology. Nobody has to choose how to use anything scarce."},
      {t:"Why is the sky blue?", why:"This is a question for physics. It involves no choices about scarce means."},
      {t:"What is the capital city of Kenya?", why:"This is a fact of geography. There is no choice about using limited resources."}
    ]},
    {id:"e2u13-l1-x2", after:2, type:"sort", q:"Is each question mainly about **microeconomics** or **macroeconomics**?", buckets:["Microeconomics","Macroeconomics"], items:[
      {t:"Why did one bakery raise the price of its bread?", b:0, why:"One firm and one product: a micro question."},
      {t:"Why did the whole country’s output fall last year?", b:1, why:"Total output of a country is a macro topic."},
      {t:"How many workers should a rice mill hire?", b:0, why:"A single firm’s decision is micro."},
      {t:"Why are prices in general rising faster this year?", b:1, why:"Prices in general, or inflation, are a macro topic."},
      {t:"What happens to rents in one town when a big factory opens?", b:0, why:"One market, housing in one town: micro."},
      {t:"What share of all adults who want a job cannot find one?", b:1, why:"Unemployment across the whole economy is macro."}
    ]},
    {id:"e2u13-l1-x3", after:3, type:"mcq", q:"A newspaper says: “The economy punished small shops this year.” What does this lesson suggest you ask first?", options:[
      {t:"Which people’s choices and which rules led to the change?", ok:true, why:"Right. An economy is made of people’s choices shaped by rules, so ask who did what, under which rules."},
      {t:"Nothing: the economy is a natural force, like the weather.", why:"Economies are not natural forces. People make them, and rules shape them, so their results can be explained and sometimes changed."},
      {t:"Which economist is to blame?", why:"Economists study economies; they don’t run them. The question is which choices and rules produced the result."},
      {t:"Whether small shops are good or bad.", why:"That is a question about values. First, find out what happened and why."}
    ]},
    {id:"e2u13-l1-x4", after:5, type:"match", q:"Match each question to the unit of this primer that answers it.", pairs:[
      ["Why does a frost make tomatoes more expensive?","Unit 10: Markets","Prices in one market, set by supply and demand, are the topic of Unit 10."],
      ["How is a country’s total output measured?","Unit 11: The whole economy","GDP and the measurement of the whole economy are in Unit 11."],
      ["What does a central bank do?","Unit 12: Money, banks and budgets","Central banks, money and banks are in Unit 12."],
      ["What is the real cost of a choice?","Unit 9: Scarcity and choice","Opportunity cost is a tool from this unit, Unit 9."]
    ]},
    {id:"e2u13-l1-x5", after:6, type:"spot", q:"Priya wrote this summary after the lesson. Tap each claim that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"Economics studies how people choose when resources are scarce.", flag:false, why:"Accurate. This is the textbook definition used in the lesson."},
      " ",
      {t:"It only matters when money is involved.", flag:true, why:"Inaccurate. Time, land and attention are scarce too. A choice about time is still an economic choice."},
      " ",
      {t:"Microeconomics looks at single households, firms and markets.", flag:false, why:"Accurate. That is the micro branch."},
      " ",
      {t:"Macroeconomics looks at the economy as a whole.", flag:false, why:"Accurate. Growth, inflation and unemployment are macro topics."},
      " ",
      {t:"The economy follows natural laws that no rule can change.", flag:true, why:"Inaccurate. Economies are made by people. Laws, customs and trust shape them, and they can change."}
    ]},
    {id:"e2u13-l1-x6", after:6, type:"explain", q:"A friend says: “Economics is just about money, so it doesn’t matter to me. I’m not rich.” Explain to your friend what economics studies, using one example from their own life that has nothing to do with money.", size:"3–4 sentences", prompt:"Economics is about…", model:"Economics studies how people make choices when resources are scarce, and money is only one of those resources. Time is scarce for everyone, rich or poor. For example, if you have two free hours, you must choose between resting, studying or helping a relative, and choosing one means giving up the others. That is an economic choice, even though no money changes hands.", points:["Defines economics as choice under scarcity", "Says that money is only one scarce resource", "Gives an example without money, such as time", "Shows that choosing one option means giving up another"]}
   ],
   apply:{
    intro:"These tasks help you notice economics in your own day. They are private: keep your notes to yourself unless you choose to share them.",
    tasks:[
     {t:"Keep a one-day choice diary", how:[
       "For one day, write down five choices you make. Small ones are best: what to eat, how to travel, what to do in a free hour.",
       "For each one, note what you used (time, money, energy, attention) and one other way you could have used it.",
       "In the evening, circle the choice that was hardest, and write why."
     ], write:"Choice… what I used… what else I could have done… The hardest choice was… because…"},
     {t:"Sort three headlines", how:[
       "Find three economic headlines from any news source you trust, in any language.",
       "For each one, decide whether it is mainly a micro question, a macro question, or both.",
       "Write one sentence for each that explains your choice."
     ], write:"Headline 1… micro, macro or both… because…"},
     {t:"Find the rules behind a market", how:[
       "Choose a market you know: a street market, an online shop, a school canteen, a phone-payment app.",
       "List at least four rules that make it work. Include written rules (laws, terms of use) and unwritten ones (customs, trust).",
       "Pick one rule and write what would change if it disappeared."
     ], write:"The market… rules… If this rule disappeared…"}
    ],
    proof:"A list of five everyday choices with what each one used. Three headlines sorted into micro or macro. Four rules behind one market you know."
   },
   read:[
    {book:"osecon", where:"Chapter 1 “Welcome to Economics!”, sections 1.1 “What Is Economics, and Why Is It Important?” and 1.2 “Microeconomics and Macroeconomics”", note:"Read it after this lesson. The book’s examples are mostly from the United States; the ideas apply everywhere."}
   ]
  },
  /* ===================== LESSON 2 · Scarcity ===================== */
  {id:"e2u13-l2", title:"Scarcity: why we can’t have everything", minutes:75,
   hook:{q:"A very rich person has far more money than they could ever spend. In the economist’s sense, do they still face scarcity?", options:["No, scarcity is another word for being poor","Yes, because their time and attention are still limited","Only if they lose their money","Only during a recession"], answer:1, reveal:"**Yes.** Scarcity doesn’t mean poverty. It means wanting more than you can have. Even the richest person has only 24 hours in a day and one body, so they must still choose. This lesson explains what scarcity is, what resources are, and how a budget turns scarcity into a clear set of choices."},
   goals:[
     "Define scarcity and tell it apart from poverty, rarity and a shortage",
     "Name the four kinds of resources, or factors of production, with examples",
     "Draw and read a simple budget constraint, and work out the combinations it allows",
     "Explain how scarcity forces societies to answer three basic questions"
   ],
   learn:[
    {h:"Wants and means", body:[
      {lead:"People’s wants have no clear end. The things that meet them do."},
      "Think about everything you would like to have or do. Better food, more free time, a safer home, travel, a good education for your children, clean air. The list keeps growing. When one want is met, another one appears.",
      "Now think about what you have to meet those wants: some money, 24 hours a day, your skills and your energy. These are limited. A country is in the same position. Its people want hospitals, schools, roads, pensions and clean rivers. But it has only so many workers, so much land and so many machines.",
      "This gap between wants and means is called [[scarcity]]. OpenStax puts it this way: scarcity means that “human wants for goods, services and resources exceed what is available.” Because of scarcity, people must choose. Choosing more of one thing means having less of another. That giving up is called a [[trade-off]].",
      {key:"Scarcity is the gap between unlimited wants and limited means. It is the reason every choice involves a trade-off."}
    ]},
    {h:"Scarce is not the same as poor, rare or short", body:[
      "The everyday word “scarce” can mislead. In economics it has a precise meaning. Three mix-ups are common.",
      {list:[
        "**Scarce is not the same as poor.** A rich family faces scarcity too, because its time is limited and it wants more than it can have. Poverty means having very few resources. Scarcity affects everyone.",
        "**Scarce is not the same as rare.** Sand is common, but it is still scarce in the economic sense. Builders want it, it takes work to dig and move, and it has a price. Most things people use are scarce.",
        "**Scarce is not the same as a shortage.** A [[shortage]] happens when people want to buy more of something than is for sale at the current price, so shelves are empty and lines form. Shortages come and go. Scarcity is permanent."
      ]},
      "Are some things not scarce? Economists call a good “free” when there is enough of it for everyone to have as much as they want, at no cost. Air to breathe is the classic example. But even air can become scarce. Clean air in a polluted city is scarce, because cleaning it uses resources.",
      {h:"Your turn 1"},
      "In your notes, label each of these five things **scarce** or **not scarce here**. Add a reason for each.",
      {ol:["Seats on a morning train","Sunlight on a sunny beach","A doctor’s time","Water in a desert town","Water in a fast river far from any town"]}
    ]},
    {h:"Resources: what things are made with", body:[
      "**Answers to Your turn 1.** (1) Scarce: more people want seats than there are. (2) Usually not scarce: one person’s sunlight doesn’t take any from another. (3) Scarce: every hour spent on one patient can’t be spent on another. (4) Scarce: water there has to be found, moved and shared. (5) Probably not scarce in that situation, because no one wants more than is there. The same thing can be scarce in one place and not in another.",
      "Economists call the inputs used to make goods and services [[factors-of-production|factors of production]], or resources. The usual list has four kinds.",
      {table:[["Factor","What it is","Examples"],["Land","Natural resources","Farmland, forests, fish, oil, water"],["Labor","Human work and effort","A farmer’s day, a teacher’s lesson, a coder’s hour"],["Capital","Things made to make other things","Tools, machines, buildings, roads, computers"],["Entrepreneurship","Organizing the other factors and taking risks","Starting a bakery, inventing a new phone app"]]},
      "Two notes help here. First, “capital” in this list means physical tools and machines. In everyday speech, people use “capital” to mean money. Economists call money that is used to buy tools **financial capital**. Second, the skills and knowledge that make labor more productive are called [[human-capital|human capital]]. Education and training build it.",
      "Some textbooks list only three factors (land, labor and capital) and treat entrepreneurship as a kind of labor. The idea is the same: every good needs inputs, and the inputs are scarce."
    ]},
    {h:"A budget turns scarcity into a menu", body:[
      "Scarcity becomes easy to see when you draw it. Take a person with a fixed amount to spend and two things to buy. The set of all the combinations they can afford is limited by a line called a [[budget-constraint|budget constraint]].",
      {ex:"Priya has **600 rupees a week** for two things. Cups of tea cost **20 rupees** each. Bus rides cost **40 rupees** each.\n\nIf she spends it all on tea: 600 ÷ 20 = **30 cups**, and no bus rides.\nIf she spends it all on the bus: 600 ÷ 40 = **15 rides**, and no tea.\nIn between, every bus ride she adds costs 40 rupees, which is the price of 2 cups of tea.\n\nNo bus rides: all 600 rupees go on tea, so 30 cups.\nFive bus rides: 200 rupees on the bus and 400 left, so 20 cups.\nTen bus rides: 400 rupees on the bus and 200 left, so 10 cups.\nFifteen bus rides: all 600 rupees on the bus, so no tea.\n\nEach row uses the whole 600 rupees. To get one more bus ride, Priya gives up 2 cups of tea.", label:"Worked example: a weekly budget"},
      {fig:'<svg viewBox="0 0 340 290"><defs><marker id="e2u13-l2-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M60 240L60 24" fill="none" stroke-width="2" marker-end="url(#e2u13-l2-a)"/><path class="d-ink" d="M60 240L320 240" fill="none" stroke-width="2" marker-end="url(#e2u13-l2-a)"/><text class="s" x="14" y="20">Cups of tea</text><text class="s" x="232" y="268">Bus rides</text><path class="d-sage" d="M60 40L60 240L300 240Z" stroke-width="0" opacity="0.6"/><path class="d-ink" d="M60 40L300 240" fill="none" stroke-width="2.5"/><circle class="d-inkf" cx="60" cy="40" r="5"/><circle class="d-inkf" cx="140" cy="107" r="5"/><circle class="d-inkf" cx="220" cy="173" r="5"/><circle class="d-inkf" cx="300" cy="240" r="5"/><text class="s" x="52" y="44" text-anchor="end">30</text><text class="s" x="52" y="111" text-anchor="end">20</text><text class="s" x="52" y="177" text-anchor="end">10</text><text class="s" x="140" y="258" text-anchor="middle">5</text><text class="s" x="220" y="258" text-anchor="middle">10</text><text class="s" x="300" y="258" text-anchor="middle">15</text><text x="150" y="68">Spends all</text><text x="150" y="84">600 rupees</text><text x="100" y="208">Affordable,</text><text x="100" y="224">some left over</text><circle class="d-rose" cx="220" cy="107" r="6" stroke-width="2"/><text class="s" x="234" y="104">10 rides +</text><text class="s" x="234" y="118">20 cups:</text><text class="s" x="234" y="132">too costly</text></svg>', alt:"A graph with cups of tea on the vertical axis and bus rides on the horizontal axis. A straight line runs from 30 cups and 0 rides down to 0 cups and 15 rides, passing through 20 cups with 5 rides and 10 cups with 10 rides. Points on the line spend all 600 rupees. The shaded area below the line is affordable with money left over. A point above the line, 10 rides and 20 cups, is marked as too costly.", cap:"Priya’s budget constraint. Every point on the line spends exactly 600 rupees. Points below it are affordable; points above it are not."},
      "In words: the line shows every combination that uses the whole budget. Any point below the line is affordable, with money left over. Any point above it is out of reach. The line slopes down, because more of one thing means less of the other. This is scarcity in a picture.",
      {tip:"To find where a budget line meets each axis, divide the budget by each price. Then join the two points with a straight line."}
    ]},
    {h:"Time is scarce too", body:[
      "Money is not the only budget. In the same 1932 essay you met in Lesson 1, Lionel Robbins wrote: “The time at our disposal is limited. There are only twenty-four hours in the day. We have to choose between the different uses to which they may be put.”",
      "A time budget works like a money budget. Hana has 10 free hours a week. A language class takes 2 hours, and each shift at a café takes 5 hours. She can take 5 classes, or work 2 shifts. Or she can work 1 shift and take 2 classes, with 1 hour left over. Each café shift costs her 2.5 classes.",
      "Time budgets matter for everyone. A farmer has to choose between weeding and selling at the market. A parent has to choose between paid work and caring for a child. Much of the work done in homes is unpaid. Economists who study time use show that this work takes many hours, often more for women than for men. Unit 11 returns to it when it looks at what GDP misses."
    ]},
    {h:"Scarcity for a whole society", body:[
      "A society faces scarcity too. It cannot have every hospital, school and road its people want. So every society has to answer three basic questions:",
      {ol:[
        "**What** goods and services will be produced, and how much of each?",
        "**How** will they be produced? With which mix of workers, machines, land and know-how?",
        "**For whom** will they be produced? Who gets what?"
      ]},
      "Different societies answer these questions in different ways. Some rely mainly on custom, some on government plans, and most on a mix of markets and government. Lesson 11 compares these economic systems.",
      {ex:"**Situation:** A small island has 1,000 workers. A storm has damaged houses and the fishing boats.\n\n**What?** More repaired houses, or more repaired boats first?\n**How?** Rebuild with local timber and many workers, or import machines?\n**For whom?** Repair the homes of the oldest people first, or those of the families who can pay?\n\nEach answer uses up workers and materials that the other answers need. Every choice involves a trade-off.", label:"Worked example: three questions after a storm"},
      {h:"Your turn 2"},
      "Choose a place you know: a school, a workplace, a family, a town. Write one example of how it answers each of the three questions: what, how and for whom."
    ]},
    {h:"Common misconceptions", body:[
      "**A note on Your turn 2.** In a school, the “what” might be which subjects are taught. The “how” might be class sizes and the use of computers. The “for whom” might be how places are given out. You will often find that rules and customs answer the questions, as well as prices.",
      {table:[["Misconception","Closer to the truth"],["Scarcity means poverty.","Everyone faces scarcity, because wants are larger than means. Poverty means having very few resources."],["If something is common, it isn’t scarce.","Common things like sand and water are scarce when people want more than is freely there."],["Scarcity and shortage are the same.","A shortage is a temporary gap at a given price. Scarcity is permanent."],["Capital means money.","In the list of factors, capital means tools, machines and buildings used to make other things."],["A bigger budget ends scarcity.","A bigger budget moves the line out, but it is still a line. Choices remain."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["scarcity","trade-off","factors-of-production","budget-constraint","shortage","human-capital"]}
    ]}
   ],
   try:[
    {id:"e2u13-l2-x1", after:1, type:"sort", q:"In each situation, is the thing described **scarce** in the economic sense, or **not scarce**?", buckets:["Scarce","Not scarce here"], items:[
      {t:"Hours of a skilled heart surgeon", b:0, why:"Each hour spent with one patient can’t be spent with another. People want more of it than there is."},
      {t:"Sand at a building site in a growing city", b:0, why:"Sand is common, but builders want it, it costs work to dig and move, and it has a price."},
      {t:"Seawater in the middle of the ocean, for a sailor washing the deck", b:1, why:"There is far more than anyone wants to use here, and it costs nothing to take."},
      {t:"Seats in a popular university course", b:0, why:"More students want places than there are seats, so the places must be shared out somehow."},
      {t:"Free time for a rich business owner", b:0, why:"Money doesn’t add hours to the day. Their time is scarce too."}
    ]},
    {id:"e2u13-l2-x2", after:2, type:"match", q:"Match each resource to its factor of production.", pairs:[
      ["A fishing boat","Capital","A boat is a tool made to produce other things (fish), so it is capital."],
      ["The fish in a lake","Land","Natural resources, including fish and water, count as land."],
      ["A nurse’s working day","Labor","Human work and effort are labor."],
      ["Starting a new delivery service","Entrepreneurship","Organizing land, labor and capital and taking the risk is entrepreneurship."]
    ]},
    {id:"e2u13-l2-x3", after:3, type:"number", q:"Tomás has **1,200 pesos** a week for lunches at **60 pesos** each and movie tickets at **150 pesos** each. If he buys **no movie tickets**, how many lunches can he buy?", answer:20, tol:0, unit:"lunches", why:"Divide the budget by the price of a lunch: 1,200 ÷ 60 = **20 lunches**. This is where his budget line meets the lunch axis.", wrongs:[
      {v:8, tol:0, why:"1,200 ÷ 150 = 8 is the number of movie tickets he could buy with no lunches, not the number of lunches."},
      {v:72000, tol:0, why:"Multiplying 1,200 × 60 gives a cost, not a quantity. Divide the budget by the price."}
    ], hint2:"Divide the whole budget by the price of one lunch."},
    {id:"e2u13-l2-x4", after:3, type:"number", q:"Same budget: **1,200 pesos**, lunches at **60 pesos**, tickets at **150 pesos**. How many lunches does Tomás give up for **each** movie ticket?", answer:2.5, tol:0.01, unit:"lunches", why:"One ticket costs 150 pesos. 150 ÷ 60 = **2.5 lunches**. That is the trade-off between the two goods on his budget line.", wrongs:[
      {v:0.4, tol:0.01, why:"60 ÷ 150 = 0.4 is how many tickets one lunch costs. The question asks the other way round."},
      {v:90, tol:0, why:"150 − 60 = 90 is a difference in pesos, not a number of lunches. Divide the prices."}
    ]},
    {id:"e2u13-l2-x5", after:5, type:"mcq", q:"After a flood, a town must decide whether to repair the bridge or the market hall first. Which basic economic question is it mainly answering?", options:[
      {t:"What to produce", ok:true, why:"Right. Choosing which project gets the scarce workers and materials first is a “what” question."},
      {t:"How to produce", why:"“How” is about methods, such as using local workers or hiring machines. The question here is which project."},
      {t:"For whom to produce", why:"“For whom” is about who gets the results. This choice is about which project is built."},
      {t:"Whether scarcity exists", why:"The town has to choose, which shows that scarcity exists. The question is what to make first."}
    ]},
    {id:"e2u13-l2-x6", after:6, type:"explain", q:"Your cousin says: “Rich countries don’t face scarcity; only poor countries do.” Explain why an economist would disagree. Use an example.", size:"3–4 sentences", prompt:"Scarcity means…", model:"Scarcity means that wants are larger than the means to meet them, not that a country is poor. A rich country also has a limited number of workers, hours, land and machines. Its people still want more hospitals, schools, roads and leisure than it can provide at once. For example, if a rich country trains more doctors, it has fewer people for other jobs, so it still faces trade-offs.", points:["Defines scarcity as wants larger than means", "Says scarcity is different from poverty", "Gives an example of a limited resource in a rich country", "Shows a trade-off that results"]}
   ],
   apply:{
    intro:"These tasks turn scarcity into numbers you can see. They are private, and you don’t need to share any real money amounts.",
    tasks:[
     {t:"Draw a budget line (with invented numbers)", how:[
       "Choose two things you often spend on, such as snacks and phone data, or bus rides and coffee. Look up or estimate a typical price for each.",
       "Choose a round, made-up weekly budget. You don’t need to use your real budget.",
       "Work out how many of each you could buy if you spent everything on one. Draw the two points and join them with a straight line.",
       "Write how much of one good you give up to get one more of the other."
     ], write:"Good A… price… Good B… price… Budget… Ends of the line… One more A costs…"},
     {t:"Draw a time budget", how:[
       "Pick one ordinary day. Write how many hours went to sleep, paid work or study, unpaid work at home, travel and free time.",
       "Check the hours add up to 24.",
       "Choose one extra hour you wish you had. Write what you would take it from, and why."
     ], write:"Sleep… work or study… unpaid work… travel… free time… The extra hour would come from…"}
    ],
    proof:"A budget line with two end points and the trade-off between the goods. A 24-hour time budget, and a note about where one extra hour would come from."
   },
   read:[
    {book:"osecon", where:"Chapter 2 “Choice in a World of Scarcity”, section 2.1 “How Individuals Make Choices Based on Their Budget Constraint”", note:"Read it after this lesson. It works through a budget constraint with bus tickets and burgers, and adds a little algebra that this primer doesn’t need."}
   ]
  },
  /* ===================== LESSON 3 · Opportunity cost ===================== */
  {id:"e2u13-l3", title:"Opportunity cost: the real cost of a choice", minutes:80,
   hook:{q:"Ana is given a free concert ticket. To go, she would miss a 3-hour shift at a café that pays 15 euros an hour, which is the best other use of her evening. What does going to the concert cost her?", options:["Nothing, because the ticket is free","The 45 euros she would have earned","The price printed on the ticket","It can’t be known"], answer:1, reveal:"**The 45 euros she would have earned** (3 hours × 15 euros). The ticket is free, but the evening is not: going means giving up her best other option. Economists call this the opportunity cost. This lesson shows how to find it, which costs to count, and which costs to ignore."},
   goals:[
     "Define opportunity cost as the value of the next best alternative given up",
     "Count both money costs and time costs when you work out the cost of a choice",
     "Recognize sunk costs and explain why they should not change a decision about the future",
     "Apply opportunity cost to choices made by governments and communities"
   ],
   learn:[
    {h:"Cost means what you give up", body:[
      {lead:"In everyday speech, the cost of something is its price. In economics, the cost is what you give up to get it."},
      "Because of scarcity, every choice closes a door. If you spend an evening studying, you can’t spend the same evening with friends. If a farmer plants maize on a field, the same field can’t grow beans this season. The thing you give up is the real cost of your choice.",
      "Economists call it the [[opportunity-cost|opportunity cost]]: the value of the **next best alternative** that you give up. OpenStax puts it simply: “the cost of one item is the lost opportunity to do or consume something else.”",
      "In Lesson 2, every extra bus ride cost Priya 2 cups of tea. Those 2 cups were the opportunity cost of the ride. The idea is the same for a person, a firm or a country.",
      {key:"The opportunity cost of a choice is the value of the best alternative you give up to make it."}
    ]},
    {h:"Only the next best alternative counts", body:[
      "A common mistake is to add up **all** the things you could have done. Suppose Kenji has a free Saturday. He could work a shift, visit his grandmother, or play football. He chooses to visit his grandmother.",
      "Is the cost the shift **plus** the football? No. Kenji could only have done one of them with that Saturday. So the opportunity cost is the one he would have chosen next. If his second choice was the shift, the cost of the visit is the shift’s pay. The football doesn’t count, because he would not have played it anyway.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u13-l3-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="110" y="10" width="120" height="44" rx="10" stroke-width="2"/><text x="170" y="30" text-anchor="middle">Kenji’s free</text><text x="170" y="46" text-anchor="middle">Saturday</text><path class="d-ink" d="M150 56L66 118" fill="none" stroke-width="2.5" marker-end="url(#e2u13-l3-a)"/><path class="d-ink" d="M170 56L170 118" fill="none" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#e2u13-l3-a)"/><path class="d-ink" d="M190 56L274 118" fill="none" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#e2u13-l3-a)"/><rect class="d-sage" x="8" y="122" width="104" height="70" rx="10" stroke-width="2"/><text x="60" y="148" text-anchor="middle">Visit</text><text x="60" y="166" text-anchor="middle">grandmother</text><text class="s" x="60" y="184" text-anchor="middle">chosen</text><rect class="d-gold" x="118" y="122" width="104" height="70" rx="10" stroke-width="2"/><text x="170" y="148" text-anchor="middle">Work a</text><text x="170" y="166" text-anchor="middle">shift</text><text class="s" x="170" y="184" text-anchor="middle">2nd choice</text><rect class="d-soft" x="228" y="122" width="104" height="70" rx="10" stroke-width="1.5"/><text x="280" y="148" text-anchor="middle">Play</text><text x="280" y="166" text-anchor="middle">football</text><text class="s" x="280" y="184" text-anchor="middle">3rd choice</text><path class="d-ink" d="M170 196L170 228" fill="none" stroke-width="2" marker-end="url(#e2u13-l3-a)"/><rect class="d-rose" x="40" y="232" width="260" height="56" rx="10" stroke-width="2"/><text x="170" y="256" text-anchor="middle">Opportunity cost of the visit</text><text class="s" x="170" y="276" text-anchor="middle">= the shift only, not the football too</text></svg>', alt:"A choice tree. Kenji’s free Saturday leads to three options: visit grandmother (chosen, solid arrow), work a shift (second choice, dashed arrow) and play football (third choice, dashed arrow). An arrow from the shift leads to a box: the opportunity cost of the visit equals the shift only, not the football too.", cap:"The opportunity cost is the next best option only. The other options were never going to happen together."},
      "Sometimes the next best alternative is hard to name. Then ask: “If I didn’t do this, what would I most likely do instead?” The answer is the opportunity cost.",
      {h:"Your turn 1"},
      "Write down one thing you did yesterday that took at least an hour. Then write the next best thing you could have done in that hour. That second thing was the opportunity cost of the first."
    ]},
    {h:"Money costs and time costs", body:[
      "**A note on Your turn 1.** Most people find the opportunity cost was another use of time, such as rest, work or time with family. Time costs are easy to forget because no money changes hands.",
      "Many choices have two kinds of cost. One is the **money you pay**. The other is the **value of what else you could have done** with your time or resources. A full opportunity cost counts both.",
      {ex:"Lena is thinking about a one-year, full-time course. Here are her numbers in euros:\n\n- Course fees: 4,000. She pays these only if she studies.\n- Books and materials: 500. Only if she studies.\n- Pay from the job she would leave: 18,000. She gives it up to study.\n- Rent and food: 9,000. She pays these **either way**.\n\n**Step 1.** Add the money she spends only because of the course: 4,000 + 500 = 4,500 euros.\n**Step 2.** Add the income she gives up: 4,500 + 18,000 = **22,500 euros**.\n**Step 3.** Leave out rent and food, because she would pay them whether or not she studies.\n\nThe price of the course is 4,500 euros. Its opportunity cost is 22,500 euros. Lena may still decide the course is worth it. Now she knows what she is really giving up.", label:"Worked example: the full cost of a year of study"},
      "Notice step 3. A cost counts only if the choice changes it. If you would pay something either way, it is not part of the cost of this choice."
    ]},
    {h:"Sunk costs: let the past go", body:[
      "Some costs have already been paid and can’t be recovered, whatever you decide now. Economists call these [[sunk-cost|sunk costs]]. Because no choice today can get them back, they shouldn’t change a decision about the future.",
      {ex:"Kenji paid **8,000 yen** for a concert ticket that can’t be refunded or resold. On the day, he feels tired. A friend invites him to a free dinner he would enjoy more.\n\n**Wrong reasoning:** “I paid 8,000 yen, so I must go, or I waste the money.”\n**Better reasoning:** “The 8,000 yen is gone whichever I choose. Which evening will I enjoy more from now on?”\n\nIf the dinner is better from now on, the dinner is the better choice. Going to the concert doesn’t bring the 8,000 yen back.", label:"Worked example: a ticket you can’t refund"},
      "Firms and governments face the same trap. A project that has already cost a great deal can be hard to stop, even when the rest of it will cost more than it brings. People say, “We’ve spent too much to quit now.” The money already spent is sunk. The sensible question looks forward: will the **remaining** benefits be larger than the **remaining** costs?",
      {warn:"Sunk costs are not always irrelevant to *feelings*. People feel regret, and that is human. Economics only says that the money already spent can’t be a reason to keep spending."}
    ]},
    {h:"Opportunity cost for governments and communities", body:[
      "Opportunity cost applies to groups too. A government budget, a village fund and a school’s timetable are all limited.",
      {ex:"A city council has **50 million pesos** for new building this year. Its options:\n\n- one new road (50 million pesos), or\n- two health clinics (25 million pesos each).\n\nIf it builds the road, the opportunity cost is **the two clinics**. If it builds the clinics, the opportunity cost is **the road**.\n\nThe council must judge which one the town values more. Economics can make the trade-off clear. It can’t decide the values for them.", label:"Worked example: a council’s budget"},
      "Opportunity cost can also be measured in lives, time or nature, as well as in money. A health service that spends its budget on one treatment can’t spend it on another. A forest cleared for farmland can’t also store carbon and shelter wildlife.",
      {h:"Your turn 2"},
      "Think of one public project near you: a road, a park, a stadium, a school. In your notes, write what else the same money or land could have been used for. Is it obvious which use is better? Why or why not?"
    ]},
    {h:"Hidden and “free” costs", body:[
      "**A note on Your turn 2.** There is rarely an obvious answer. People value roads, parks and schools differently. Opportunity cost doesn’t settle the question. It makes sure the cost of each choice is seen.",
      "Many things that look free have an opportunity cost. A “free” app may cost you time and personal data. A “free” public event costs the city the money it could have spent on something else. A “free” afternoon off costs a self-employed worker the money they could have earned.",
      "Opportunity costs also change with circumstances. An hour has a higher opportunity cost for someone with many paid jobs offered to them than for someone who can’t find work. That is one reason people with different lives make different choices, even when they face the same prices."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The cost of something is its price.","The price is part of it. The opportunity cost also includes time and other things given up."],["Free things have no cost.","They may cost time, attention or data, or someone else pays for them."],["Opportunity cost is the sum of all the options you didn’t choose.","It is only the next best option, because you could have chosen just one of them."],["Money already spent is a reason to continue.","Sunk costs can’t be recovered, so they shouldn’t decide what you do next."],["Every cost counts.","Only costs that change because of the choice count. Rent you pay anyway doesn’t."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["opportunity-cost","sunk-cost","trade-off"]}
    ]}
   ],
   try:[
    {id:"e2u13-l3-x1", after:1, type:"mcq", q:"Sione has a free afternoon. He can (a) help at his uncle’s shop for 600 pesos, (b) go fishing, or (c) sleep. He ranks them: fishing first, the shop second, sleep third. He goes fishing. What is the opportunity cost?", options:[
      {t:"The 600 pesos from the shop", ok:true, why:"Right. The shop was his next best option, so the 600 pesos he gives up is the opportunity cost."},
      {t:"The shop money plus the sleep", why:"He could only have done one other thing. The cost is the next best option, not all the options."},
      {t:"Nothing, because fishing is free", why:"Fishing costs no money, but it costs him the shop pay he gives up."},
      {t:"The sleep", why:"Sleep was his third choice. The next best option was the shop."}
    ]},
    {id:"e2u13-l3-x2", after:2, type:"number", q:"Wanjiru is deciding whether to take a 6-month course. Fees are **50,000 shillings**, books **8,000 shillings**, and she would give up a part-time job paying **12,000 shillings a month**. Her rent, **20,000 shillings a month**, stays the same either way. What is the full opportunity cost of the course, in shillings?", answer:130000, tol:0, unit:"shillings", why:"Count only the costs the choice changes. Fees and books: 50,000 + 8,000 = 58,000. Lost pay: 12,000 × 6 = 72,000. Total: 58,000 + 72,000 = **130,000 shillings**. Rent is left out, because she pays it either way.", wrongs:[
      {v:58000, tol:0, why:"This counts only the money she pays. It leaves out the 72,000 shillings of pay she gives up."},
      {v:250000, tol:0, why:"This adds the rent (20,000 × 6 = 120,000). She pays rent whether she studies or not, so it isn’t a cost of the course."},
      {v:70000, tol:0, why:"This adds only one month of lost pay. The course lasts 6 months: 12,000 × 6 = 72,000."}
    ]},
    {id:"e2u13-l3-x3", after:3, type:"sort", q:"For each decision about the **future**, is the cost described a **sunk cost** or a **cost that still matters**?", buckets:["Sunk cost","Still matters"], items:[
      {t:"The 3,000 rupees already paid for a gym year that can’t be refunded", b:0, why:"It is spent whatever you do now, so it is sunk."},
      {t:"The 1,000 rupees a month a new phone plan would cost from now on", b:1, why:"You pay it only if you choose the plan, so it matters."},
      {t:"Two years of work already put into a failing project", b:0, why:"That work can’t be recovered. Only the future costs and benefits of the project matter now."},
      {t:"The wages you would give up by quitting your job to study next year", b:1, why:"This is a future cost that depends on your choice, so it matters."},
      {t:"A deposit that the landlord will return if you leave", b:1, why:"It can be recovered, so it isn’t sunk. Whether you get it back can depend on what you choose."}
    ]},
    {id:"e2u13-l3-x4", after:4, type:"mcq", q:"A government spends its whole road budget on one large highway. Which is the opportunity cost?", options:[
      {t:"The best other use of that money, for example many smaller rural roads", ok:true, why:"Right. The opportunity cost is the next best project the same money could have paid for."},
      {t:"The price of the highway only", why:"The price is the money spent. The opportunity cost is what that money could otherwise have done."},
      {t:"Nothing, because governments can always borrow more", why:"Borrowing has costs too, and the budget for this year is still limited."},
      {t:"Every possible project in the country added together, such as schools and hospitals", why:"The money could only have paid for one alternative. Only the next best counts."}
    ]},
    {id:"e2u13-l3-x5", after:5, type:"spot", q:"Tap each sentence in this blog post that gets opportunity cost **wrong**.", ask:"wrong", parts:[
      {t:"The festival is free, so going costs nothing.", flag:true, why:"Wrong. It costs the time and the best other use of that time, and someone pays for the festival."},
      " ",
      {t:"If you skip a paid shift to go, the lost pay is part of the cost.", flag:false, why:"Correct. Pay you give up is an opportunity cost."},
      " ",
      {t:"You already bought the bus pass, so that money shouldn’t decide whether you go.", flag:false, why:"Correct. The bus pass is a sunk cost."},
      " ",
      {t:"The cost of going is the shift plus everything else you might have done that day.", flag:true, why:"Wrong. Only the next best alternative counts, not all of them added together."},
      " ",
      {t:"An hour costs more for someone with many offers of paid work.", flag:false, why:"Correct. Their best other use of the hour is worth more."}
    ]},
    {id:"e2u13-l3-x6", after:6, type:"explain", q:"Oluwaseun has paid 20,000 naira for a non-refundable training course. Halfway through, he gets a job offer that starts next week and clashes with the course. A friend says: “You can’t take the job, or you’ll waste the 20,000 naira.” Explain how an economist would think about this choice.", size:"3–5 sentences", prompt:"The 20,000 naira is…", model:"The 20,000 naira is a sunk cost: it is already paid and can’t be recovered, whatever he decides. So it shouldn’t be a reason to stay on the course. He should compare the future: the benefit of finishing the course against the benefit of the job, including its pay. The opportunity cost of staying on the course is the job he gives up. If the job is worth more to him from now on, taking it is the better choice.", points:["Names the 20,000 naira as a sunk cost", "Says that sunk costs shouldn’t decide the choice", "Compares the future benefits of each option", "Identifies the job as the opportunity cost of staying"]}
   ],
   apply:{
    intro:"These tasks help you see the hidden costs in everyday choices. Keep your notes private; invented numbers are fine.",
    tasks:[
     {t:"Find the full cost of a choice", how:[
       "Choose a choice you or someone you know might face: a course, a trip, a new hobby, moving house.",
       "List its money costs and its time costs. Put a rough value on the time, such as pay given up, or describe what else you would do.",
       "Cross out any cost that would be paid either way.",
       "Write the full opportunity cost in one sentence."
     ], write:"The choice… money costs… time costs… costs paid either way… Full opportunity cost…"},
     {t:"Spot a sunk cost", how:[
       "Think of a time when you, or a group you know, kept doing something because of what had already been spent.",
       "Write what was already spent, and whether it could have been recovered.",
       "Write what the decision would have been if you had looked only at the future."
     ], write:"What was spent… could it be recovered? … Looking only forward, the choice would be…"},
     {t:"Weigh a public choice", how:[
       "Find a news story about a public project: a stadium, a hospital, a road, a festival.",
       "Write its stated cost and one other thing the same money or land could have been used for.",
       "Write one sentence on what values someone would need to hold to prefer each option."
     ], write:"Project… cost… other use… Someone who prefers the project values… Someone who prefers the other use values…"}
    ],
    proof:"The full opportunity cost of one choice, with costs that don’t count crossed out. One sunk cost and the forward-looking decision. One public project with its alternative."
   },
   read:[
    {book:"osecon", where:"Chapter 2 “Choice in a World of Scarcity”, section 2.1 “How Individuals Make Choices Based on Their Budget Constraint” (the parts “The Concept of Opportunity Cost” and “Sunk Costs”)", note:"Read it after this lesson. It adds a discussion of the opportunity cost of going to college, and a movie ticket that is a sunk cost."}
   ]
  },
  /* ===================== LESSON 4 · Thinking at the margin ===================== */
  {id:"e2u13-l4", title:"Thinking at the margin: one more, or one less?", minutes:80,
   hook:{q:"Water keeps us alive. Diamonds don’t. Yet a diamond usually costs far more than a glass of water. Why?", options:["Diamonds are more useful than water","Price depends on the value of one more unit, and water is usually plentiful","Water is never bought or sold","Governments set the price of diamonds"], answer:1, reveal:"**Price depends on the value of one more unit.** All water together is priceless. But where water is plentiful, one more glass adds little, so its price is low. Diamonds are rare, so one more diamond is worth a lot to buyers. Economists call this “thinking at the margin”, and this lesson shows how it helps with everyday decisions."},
   goals:[
     "Explain what “marginal” means, and why most choices are about a little more or a little less",
     "Compare marginal benefit with marginal cost to decide how much of something to do",
     "Explain diminishing marginal utility and diminishing returns with examples",
     "Use thinking at the margin to explain why water is cheap and diamonds are dear, and tell marginal figures from averages"
   ],
   learn:[
    {h:"Most choices are about a little more or a little less", body:[
      {lead:"Few decisions are all or nothing. Most are about one more, or one less."},
      "Should you eat? That’s not usually the question. The question is whether to have one more serving. Should a shop open at all? Usually it is already open; the question is whether to stay open one more hour. Should a country have hospitals? It already does; the question is whether to build one more.",
      "Economists call this kind of choice a decision **at the margin**. “Margin” here means the edge: the next small step from where you are now. The extra benefit from one more unit is called the [[marginal-benefit|marginal benefit]]. The extra cost of one more unit is called the [[marginal-cost|marginal cost]].",
      "[[marginal-thinking|Thinking at the margin]] means comparing these two for the next step. If one more unit adds more benefit than cost, take it. If it adds more cost than benefit, stop.",
      {key:"Do a little more of something as long as the marginal benefit is at least as large as the marginal cost."}
    ]},
    {h:"Marginal benefit against marginal cost", body:[
      "Here is how a business owner uses this idea.",
      {ex:"Mateo runs a café in Bogotá. It closes at 6 p.m. Should he stay open later? Each extra hour costs him **40,000 pesos** for staff and electricity. His records show what each extra hour would bring in, after the cost of the food and drinks sold:\n\n- 6 to 7 p.m.: 90,000 in, 40,000 cost. Worth it (+50,000).\n- 7 to 8 p.m.: 60,000 in, 40,000 cost. Worth it (+20,000).\n- 8 to 9 p.m.: 35,000 in, 40,000 cost. Not worth it (−5,000).\n- 9 to 10 p.m.: 20,000 in, 40,000 cost. Not worth it (−20,000).\n\n**Step 1.** Compare each hour on its own, starting with the first.\n**Step 2.** Keep going while the extra money is at least the extra cost.\n**Step 3.** Stop at the first hour where the cost is bigger.\n\nMateo should stay open until **8 p.m.** The two extra hours add 50,000 + 20,000 = **70,000 pesos**. A third hour would lose 5,000 pesos.", label:"Worked example: how late should a café stay open?"},
      {fig:'<svg viewBox="0 0 340 290"><path class="d-ink" d="M50 236L330 236" fill="none" stroke-width="2"/><path class="d-ink" d="M50 236L50 20" fill="none" stroke-width="2"/><text class="s" x="8" y="16">Thousand pesos</text><text class="s" x="44" y="240" text-anchor="end">0</text><text class="s" x="44" y="160" text-anchor="end">40</text><text class="s" x="44" y="56" text-anchor="end">90</text><rect class="d-sage" x="64" y="52" width="50" height="184" stroke-width="1.5"/><rect class="d-sage" x="130" y="113" width="50" height="123" stroke-width="1.5"/><rect class="d-soft" x="196" y="164" width="50" height="72" stroke-width="1.5"/><rect class="d-soft" x="262" y="195" width="50" height="41" stroke-width="1.5"/><path class="d-rose" d="M50 154L330 154" fill="none" stroke-width="3"/><text x="324" y="146" text-anchor="end">Extra cost: 40</text><text class="s" x="89" y="44" text-anchor="middle">90</text><text class="s" x="155" y="105" text-anchor="middle">60</text><text class="s" x="221" y="180" text-anchor="middle">35</text><text class="s" x="287" y="188" text-anchor="middle">20</text><text class="s" x="89" y="254" text-anchor="middle">1st</text><text class="s" x="155" y="254" text-anchor="middle">2nd</text><text class="s" x="221" y="254" text-anchor="middle">3rd</text><text class="s" x="287" y="254" text-anchor="middle">4th</text><text class="s" x="190" y="276" text-anchor="middle">Extra hour after 6 p.m.</text></svg>', alt:"A bar chart of the extra money each extra hour brings in: 90, 60, 35 and 20 thousand pesos for the first to fourth extra hour. A horizontal line at 40 thousand pesos shows the extra cost of each hour. The first two bars are above the line and shaded green; the last two are below it.", cap:"Each bar is the marginal benefit of one more hour. The line is the marginal cost. Stay open while the bar is above the line: two extra hours."},
      "In words: each bar is the extra money from one more hour. The red line is the extra cost of that hour. The first two bars are taller than the line, so those hours are worth it. The third and fourth are shorter, so they aren’t.",
      {h:"Your turn 1"},
      "Suppose Mateo’s staff costs rise, so each extra hour now costs **65,000 pesos**. In your notes, work out how many extra hours he should stay open now."
    ]},
    {h:"Why the next unit is often worth less", body:[
      "**Answer to Your turn 1.** Only the first extra hour (90,000 pesos) is worth more than 65,000 pesos. The second brings 60,000, which is less. So Mateo should stay open **one** extra hour, until 7 p.m. When the marginal cost rises, he does less.",
      "Why did each extra hour bring Mateo less money? Most of his evening customers come early. The same pattern appears in many places.",
      "Imagine coming home after a long walk on a hot day. The first glass of water is wonderful. The second is good. By the fourth, you hardly want it. Each glass gives less extra satisfaction than the one before. Economists call satisfaction **utility**, and this pattern [[diminishing-marginal-utility|diminishing marginal utility]]. It explains why people spread their money over many different goods instead of buying a lot of one thing.",
      "Firms see a similar pattern in production. Add more and more of one input, like fertilizer, to a fixed field. At first the harvest grows fast. Then each extra bag adds less. This is the [[law-of-diminishing-returns|law of diminishing returns]].",
      {ex:"Grace grows maize on one field. Here is her harvest with different numbers of fertilizer bags:\n\n- No bags: 1,000 kg.\n- 1 bag: 1,400 kg. The 1st bag adds 400 kg.\n- 2 bags: 1,700 kg. The 2nd bag adds 300 kg.\n- 3 bags: 1,850 kg. The 3rd bag adds 150 kg.\n- 4 bags: 1,900 kg. The 4th bag adds 50 kg.\n\nEach bag costs the same as **100 kg of maize**. The 1st, 2nd and 3rd bags each add more than 100 kg, so they are worth it. The 4th adds only 50 kg, so it isn’t. Grace should use **3 bags**.", label:"Worked example: diminishing returns on a farm"}
    ]},
    {h:"Marginal is not the same as average", body:[
      "Averages can hide what the next unit does. Look at Grace’s 4 bags again. Together they raised the harvest from 1,000 to 1,900 kg, a gain of 900 kg. That is an **average** of 900 ÷ 4 = 225 kg per bag. 225 kg is more than the 100 kg a bag costs, so the average makes the 4th bag look worth buying.",
      "But the 4th bag on its own adds only 50 kg. The average is pulled up by the early bags, which did most of the work. For the decision “one more bag or not?”, the marginal figure is the one that matters.",
      {warn:"When someone says “on average, each extra worker (or hour, or dollar) adds X”, ask what the **last** one added. The average can be high even when the next unit adds very little."},
      "The same applies to public choices. A government might find that its first health clinics saved many lives per clinic. That doesn’t mean the next clinic in the same city will save as many. The right question is what the **next** one adds, compared with what it costs."
    ]},
    {h:"Solving the water–diamond puzzle", body:[
      "Adam Smith noticed the puzzle from the start of this lesson in *The Wealth of Nations* (1776). He wrote: “Nothing is more useful than water: but it will purchase scarce anything.” A diamond, he added, has hardly any use, yet a great deal can be had in exchange for it.",
      "Economists solved the puzzle about a century later. In the early 1870s, three economists each built a theory of value based on the **marginal** unit. They were William Stanley Jevons in England, Carl Menger in Austria and Léon Walras, a French economist working in Switzerland. Historians call this the “marginal revolution”.",
      "Their answer: what matters for price is not the value of **all** the water in the world, but the value of **one more** glass. Where water is plentiful, one more glass adds little utility, so its price is low. Diamonds are rare, so one more diamond is valued highly by the people who buy them. In a desert with no water, the puzzle turns around. There, one more glass of water could be worth more than any diamond.",
      {h:"Your turn 2"},
      "Write one example from your own life of something very useful that is cheap, and something less useful that is expensive. Explain the difference using “one more”."
    ]},
    {h:"Using the margin in everyday life", body:[
      "**A note on Your turn 2.** Common answers: salt and saffron, a bus seat and a concert seat, tap water and bottled water at a stadium. In each case, ask how plentiful the next unit is and how much people want one more.",
      "You can use marginal thinking without any numbers. Ask three questions:",
      {ol:[
        "What is the next step? (One more hour of study, one more worker, one more trip.)",
        "What does that step add? (The marginal benefit.)",
        "What does that step cost, including time? (The marginal cost.)"
      ]},
      "Marginal thinking fits well with Lesson 3. Sunk costs don’t affect the margin, because they don’t change when you take the next step. Only future, extra costs and benefits do.",
      "People don’t always reason like this. They may keep eating because food is on the plate, or study the subject they like instead of the one they need. Unit 10 meets **behavioral economics**, which studies these patterns. Marginal thinking is a tool for clearer choices, not a claim that everyone always uses it."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Economists think people calculate every choice.","Marginal thinking is a tool and a model. People often decide by habit or feeling."],["If something is very useful, it must be expensive.","Price depends on the value of one more unit, which is low when the good is plentiful."],["If the average return is high, one more unit is worth it.","The next unit can add much less than the average. Look at the marginal figure."],["Stop as soon as the benefit starts to fall.","Keep going while the marginal benefit is still at least the marginal cost, even if it is falling."],["Diminishing returns means output falls.","Output still rises, but each extra unit of input adds less than the one before."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["marginal-thinking","marginal-benefit","marginal-cost","diminishing-marginal-utility","law-of-diminishing-returns"]}
    ]}
   ],
   try:[
    {id:"e2u13-l4-x1", after:0, type:"sort", q:"Is each choice an **all-or-nothing** choice, or a choice **at the margin**?", buckets:["At the margin","All or nothing"], items:[
      {t:"Whether to study one more hour tonight", b:0, why:"It is about one more unit of something you are already doing."},
      {t:"Whether a factory adds one more night shift", b:0, why:"The factory already runs; this is one more step."},
      {t:"Whether to move to another country or stay", b:1, why:"This is a big either-or choice. It isn’t about one more small unit."},
      {t:"Whether a town adds one more bus to a route", b:0, why:"The route already exists; one more bus is a marginal change."},
      {t:"Whether to have surgery or not", b:1, why:"This is a yes-or-no choice, not a small step up or down."}
    ]},
    {id:"e2u13-l4-x2", after:1, type:"number", q:"A small bakery can bake extra batches of bread in the evening. Each batch costs **1,500 rupees** in flour, power and pay. The extra money from batches 1, 2, 3 and 4 would be **2,600**, **2,000**, **1,400** and **900 rupees**. How many extra batches should it bake?", answer:2, tol:0, unit:"batches", why:"Compare each batch with its cost of 1,500 rupees. Batch 1: 2,600 > 1,500, yes. Batch 2: 2,000 > 1,500, yes. Batch 3: 1,400 < 1,500, no. So bake **2 batches**.", wrongs:[
      {v:3, tol:0, why:"The third batch brings 1,400 rupees but costs 1,500, so it loses money. Stop before it."},
      {v:4, tol:0, why:"Batches 3 and 4 both cost more than they bring in. Compare each batch on its own."},
      {v:1, tol:0, why:"The second batch brings 2,000 rupees, which is more than its 1,500 cost, so it is still worth baking."}
    ]},
    {id:"e2u13-l4-x3", after:2, type:"mcq", q:"Hana eats one bowl of rice and is still hungry. After her third bowl, a fourth gives her almost no pleasure. Which idea does this show?", options:[
      {t:"Diminishing marginal utility", ok:true, why:"Right. Each extra bowl adds less satisfaction than the one before."},
      {t:"Sunk cost", why:"A sunk cost is money already spent that can’t be recovered. Nothing here is about past spending."},
      {t:"Scarcity has ended", why:"Rice is still scarce. Her extra satisfaction from one more bowl is what has fallen."},
      {t:"The law of demand", why:"That law links price and quantity bought (Unit 10). This example is about her satisfaction from each extra bowl."}
    ]},
    {id:"e2u13-l4-x4", after:3, type:"number", q:"A delivery firm hires workers one at a time. Deliveries per day: **1 worker: 40**, **2 workers: 70**, **3 workers: 90**, **4 workers: 100**. How many **extra** deliveries does the **4th** worker add?", answer:10, tol:0, unit:"deliveries", why:"Marginal product of the 4th worker = deliveries with 4 workers − deliveries with 3 = 100 − 90 = **10**. The average is 100 ÷ 4 = 25, much higher than what the 4th worker adds.", wrongs:[
      {v:25, tol:0, why:"25 is the average per worker (100 ÷ 4). The question asks what the 4th worker adds: 100 − 90."},
      {v:100, tol:0, why:"100 is the total with all 4 workers. Subtract the total with 3 workers."}
    ]},
    {id:"e2u13-l4-x5", after:4, type:"mcq", q:"In a dry region, a family pays more for a tank of drinking water than for a small piece of gold jewelry. What does this show about the water–diamond puzzle?", options:[
      {t:"The price of one more unit depends on how scarce it is where you are", ok:true, why:"Right. Where water is very scarce, one more unit has high marginal value, so its price can be high."},
      {t:"Water is always more expensive than gold", why:"In most places water is far cheaper. The difference here comes from local scarcity."},
      {t:"Prices have nothing to do with how useful a good is to the people who buy it", why:"Usefulness matters, but through the value of one more unit, which depends on how much is already there."},
      {t:"The family made an irrational choice", why:"When water is scarce, one more tank is worth a lot to them. The choice makes sense at the margin."}
    ]},
    {id:"e2u13-l4-x6", after:6, type:"explain", q:"A school director says: “Our first extra teacher raised test scores a lot, so let’s hire ten more.” Explain, using marginal thinking, what the director should ask before hiring.", size:"3–4 sentences", prompt:"The director should compare…", model:"The director should compare the marginal benefit and marginal cost of each extra teacher, one at a time. The first teacher may have helped a lot because classes were very large, but each extra teacher is likely to add less, because of diminishing returns. So the question is what the next teacher would add to learning, compared with the cost of hiring them. The school should keep hiring only while that extra benefit is at least as large as the extra cost.", points:["Compares marginal benefit with marginal cost", "Says that each extra teacher may add less (diminishing returns)", "Says that the first teacher’s large effect doesn’t predict the next one’s", "Says to stop when the extra cost is bigger than the extra benefit"]}
   ],
   apply:{
    intro:"These tasks help you notice decisions at the margin. Keep your notes private.",
    tasks:[
     {t:"Find three marginal choices", how:[
       "Over one day, notice three choices that were about “one more” or “one less”: one more cup of coffee, one more episode, one more page.",
       "For each, write what the next unit added and what it cost you, in time, money or energy.",
       "Note any choice where you went past the point where the extra cost was bigger than the extra benefit."
     ], write:"Choice… what one more added… what it cost… Did I go past the best point? …"},
     {t:"Look for marginal thinking in a business", how:[
       "Choose a business you see often: a shop, a market stall, a café, a bus company.",
       "Note one thing it adds or cuts at the margin: opening hours, an extra bus, an extra staff member at busy times.",
       "Write what you think the marginal benefit and marginal cost of that step are."
     ], write:"Business… the marginal step… likely benefit… likely cost…"}
    ],
    proof:"Three everyday marginal choices with their extra benefits and costs. One example of a business deciding at the margin."
   },
   read:[
    {book:"osecon", where:"Chapter 2 “Choice in a World of Scarcity”, section 2.1 “How Individuals Make Choices Based on Their Budget Constraint” (the part “Marginal Decision-Making and Diminishing Marginal Utility”)", note:"Read it after this lesson. Chapter 6 “Consumer Choices”, section 6.1 “Consumption Choices”, goes further into utility if you want more."}
   ]
  },
  /* ===================== LESSON 5 · Incentives ===================== */
  {id:"e2u13-l5", title:"Incentives, and how they can backfire", minutes:80,
   hook:{q:"In a study published in 2000, some day-care centers in Israel started fining parents who picked up their children late. What happened to the number of late pickups?", options:["It fell sharply","It went up","It stayed the same","The centers had to close"], answer:1, reveal:"**It went up.** Parents seemed to treat the small fine as a price for extra child care, not as a punishment. When the fine was later removed, late pickups stayed high. People respond to incentives, but not always in the way the people who design them expect. This lesson explains how incentives work and why they sometimes backfire."},
   goals:[
     "Define an incentive and give examples of money, social and moral incentives",
     "Predict how people are likely to respond to a new rule, price or reward",
     "Explain three well-documented cases where incentives backfired, and why",
     "Use a short checklist to spot weak points in a new incentive"
   ],
   learn:[
    {h:"What an incentive is", body:[
      {lead:"An incentive is anything that makes one choice more or less attractive than another."},
      "If a shop gives a discount on Tuesdays, more people shop on Tuesdays. If a city raises parking fees in the center, some drivers take the bus instead. If a school praises students for helping others, more students help. In each case, something changed the costs or benefits of a choice, and people’s behavior changed too.",
      "Economists call these things [[incentive|incentives]]. A positive incentive is a reward that pulls people toward a choice. A negative incentive is a penalty that pushes them away. Many economists see “people respond to incentives” as one of the most useful ideas in the subject.",
      "This idea follows from Lessons 3 and 4. People compare benefits and costs at the margin. An incentive changes one of those benefits or costs, so it changes what people choose.",
      {key:"People respond to incentives. Change the costs or benefits of a choice, and you change how many people make it."}
    ]},
    {h:"Money, social and moral incentives", body:[
      "Incentives aren’t only about money. Researchers often describe three kinds.",
      {table:[["Kind","How it works","Example"],["Money","Changes a price, a wage, a fine or a reward","A deposit of a few coins on each bottle, paid back when it is returned"],["Social","Changes how others see you","A public list of the cleanest streets in a town"],["Moral","Changes how you see yourself","A sign asking people to do the right thing and not waste water"]]},
      "The three kinds can work together. A bottle deposit gives a small money reward. It also makes returning bottles a normal thing that neighbors see you do.",
      "They can also work against each other, as you will see later in this lesson. When a money incentive is added, it can push out a social or moral one that was already working.",
      {h:"Your turn 1"},
      "Think of one rule at your workplace, school or home. In your notes, write the rule, the behavior it is meant to encourage, and which kind of incentive it uses: money, social or moral. Some rules use more than one."
    ]},
    {h:"Predicting how people respond", body:[
      "**A note on Your turn 1.** Many rules mix kinds. A late fee for library books is a money incentive. A teacher who thanks a class in public uses a social one. Notice also whether the rule rewards the **behavior** that is wanted, or only a **number** that is easy to count.",
      "When a rule changes, ask: “What is now cheaper or more rewarding, and what is now more costly?” Then ask which people are most able to change what they do.",
      {ex:"**New rule:** A city adds a fee for plastic bags at shop counters.\n\n**Step 1. What became more costly?** Taking a new plastic bag.\n**Step 2. What became more attractive?** Bringing your own bag, or carrying things in your hands.\n**Step 3. Who can change most easily?** Shoppers who plan ahead. People who shop on the way home from work may still pay the fee.\n**Step 4. What else might change?** Shops may sell more reusable bags. Some people may buy plastic bags in packs to use as bin liners.\n\nA good prediction includes the intended effect and the side effects.", label:"Worked example: predicting a response"},
      "Side effects that nobody planned are called [[unintended-consequences|unintended consequences]]. Some are helpful, some are harmful, and some cancel the rule’s purpose."
    ]},
    {h:"When incentives backfire: three cases", body:[
      "When an incentive rewards the wrong thing, or can be met in a way nobody intended, it is often called a [[perverse-incentive|perverse incentive]]. Three documented cases show how this happens.",
      "**1. Rat tails in Hanoi (1902).** The French colonial government in Hanoi, in what is now Vietnam, wanted to stop rats spreading disease. It paid a small reward for each rat killed. To avoid piles of dead rats at city offices, officials asked people to bring only the tails. The historian Michael Vann describes what followed. Within a few months, rats without tails were seen around the city, and investigators later found people breeding rats in villages outside Hanoi to collect the reward. The incentive paid for tails, not for fewer rats.",
      "**2. A fine for late parents (Israel, published 2000).** The economists Uri Gneezy and Aldo Rustichini studied day-care centers whose parents sometimes arrived late. Some centers added a small fine. Late pickups **rose**, and they stayed high even after the fine was removed. Their title sums up their explanation: “A Fine Is a Price”. They suggest that, before the fine, parents felt bad about making teachers wait. The fine turned that moral duty into a service they could pay for.",
      "**3. Driving bans in Mexico City (from 1989).** To cut air pollution, the city started a program called *Hoy No Circula* (“Today it doesn’t drive”). It banned most cars from driving on one weekday, based on the last digit of their license plate. The economist Lucas Davis studied air-quality data and found no evidence that the ban improved air quality (*Journal of Political Economy*, 2008). His evidence suggested that some households bought an extra car, often an older one that polluted more, so they could drive every day.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u13-l5-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="70" y="8" width="200" height="56" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Reward for each</text><text x="170" y="50" text-anchor="middle">rat tail</text><path class="d-ink" d="M130 66L76 112" fill="none" stroke-width="2" marker-end="url(#e2u13-l5-a)"/><path class="d-ink" d="M210 66L264 112" fill="none" stroke-width="2" marker-end="url(#e2u13-l5-a)"/><rect class="d-sage" x="8" y="116" width="150" height="74" rx="10" stroke-width="2"/><text x="83" y="140" text-anchor="middle">Intended</text><text class="s" x="83" y="160" text-anchor="middle">people kill rats,</text><text class="s" x="83" y="176" text-anchor="middle">fewer rats</text><rect class="d-rose" x="182" y="116" width="150" height="74" rx="10" stroke-width="2"/><text x="257" y="140" text-anchor="middle">Unintended</text><text class="s" x="257" y="160" text-anchor="middle">cut tails, free rats,</text><text class="s" x="257" y="176" text-anchor="middle">breed rats for tails</text><path class="d-ink" d="M257 192L257 226" fill="none" stroke-width="2" marker-end="url(#e2u13-l5-a)"/><rect class="d-gold" x="40" y="230" width="260" height="62" rx="10" stroke-width="2"/><text x="170" y="254" text-anchor="middle">The reward paid for tails,</text><text x="170" y="274" text-anchor="middle">not for fewer rats</text></svg>', alt:"A diagram of the Hanoi rat reward. A box, reward for each rat tail, leads to two outcomes. Intended: people kill rats, so there are fewer rats. Unintended: people cut off tails and free the rats, and breed rats for their tails. An arrow from the unintended outcome leads to the lesson: the reward paid for tails, not for fewer rats.", cap:"A perverse incentive. The reward was tied to something easy to count (tails), not to the real goal (fewer rats)."}
    ]},
    {h:"Why incentives backfire", body:[
      "The three cases share a few patterns. Spotting them helps you judge any new rule.",
      {list:[
        "**The reward is tied to a number, not the goal.** Hanoi paid for tails, not for fewer rats. When a measure becomes a target, people change their behavior to hit the number. This is often called [[goodharts-law|Goodhart’s law]].",
        "**People find another way around.** In Mexico City, some households bought a second car. People respond to a rule with every option they have, including ones the rule-maker never thought of.",
        "**Money pushes out duty.** In the day-care centers, a small fine replaced guilt with a price. Paying felt acceptable.",
        "**The incentive is too small or too large.** A tiny fine may be cheaper than changing behavior. A huge reward may attract cheating."
      ]},
      {ex:"**Situation:** A hospital pays a bonus to departments that cut average waiting times in the emergency room.\n\n**Step 1. What is measured?** The average wait, from arrival to first treatment.\n**Step 2. How could someone hit the number without reaching the goal?** Staff could see patients quickly for a short first check, then leave them waiting longer for real treatment.\n**Step 3. Who might be harmed?** Patients whose care is delayed after the first check.\n**Step 4. How could the design improve?** Measure several things, such as time to full treatment and patient outcomes, and check a sample of cases by hand.", label:"Worked example: checking a new incentive"},
      {h:"Your turn 2"},
      "A school pays teachers a bonus when their students’ average test score rises. Write two ways the score could rise without students learning more. Then write one change to the design that would make this harder."
    ]},
    {h:"Designing better incentives", body:[
      "**A note on Your turn 2.** The score could rise if weaker students are kept away from the test, if teaching covers only the test questions, or if the test becomes easier. Better designs measure more than one thing, check results independently, and reward learning over time.",
      "Incentives are not doomed to fail. Many work as planned. Bottle deposits in many countries lead people to return most of their bottles. Lower fares at quiet hours spread passengers more evenly. The lesson is to think through how people will **really** respond before a rule starts.",
      "A short checklist helps:",
      {ol:[
        "What exactly is rewarded or punished? Is it the real goal, or only a sign of it?",
        "What is the cheapest way for someone to get the reward or avoid the penalty?",
        "Could money push out a good habit, a duty or trust that already exists?",
        "Who can respond easily, and who can’t? Is the rule fair to both?",
        "Can it be tested on a small scale first, and checked afterwards?"
      ]},
      "Economists disagree about the best mix of money, rules, information and social pressure. Unit 10 returns to this question when it looks at taxes, nudges and behavioral economics."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Incentives are only about money.","Social and moral incentives, like praise or a sense of duty, change behavior too."],["A penalty always reduces the behavior it targets.","A small fine can become a price, and people may do the behavior more, as in the day-care study."],["If a rule fails, people were being irrational.","People often respond sensibly to the incentive they actually face. The design was the problem."],["Paying for results always improves them.","Paying for a measure can make the measure better and the real goal worse."],["Incentives never work as planned.","Many do. The point is to think through all the likely responses first."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["incentive","unintended-consequences","perverse-incentive","goodharts-law"]}
    ]}
   ],
   try:[
    {id:"e2u13-l5-x1", after:1, type:"sort", q:"What **kind** of incentive does each example use most?", buckets:["Money","Social","Moral"], items:[
      {t:"A discount for customers who bring their own cup", b:0, why:"It changes the price, so it is a money incentive."},
      {t:"A sign in a hotel room: “Most guests in this room reuse their towels”", b:1, why:"It tells you what others do, which works through social pressure."},
      {t:"A neighborhood board that names the households that recycle most", b:1, why:"Public praise works through how others see you."},
      {t:"A poster asking, “Would you want your child to breathe this smoke?”", b:2, why:"It appeals to your conscience and how you see yourself."},
      {t:"A fine for parking on the pavement", b:0, why:"A fine changes the money cost of the choice."}
    ]},
    {id:"e2u13-l5-x2", after:2, type:"mcq", q:"A city makes the center’s parking fees much higher. Which response is an **unintended consequence**?", options:[
      {t:"Shops just outside the center see their parking spaces fill up", ok:true, why:"Right. Drivers moved to the nearest free spaces. The city didn’t plan this side effect."},
      {t:"Fewer people drive into the center", why:"That is the intended effect of higher fees."},
      {t:"More people take the bus or the train to the center instead of driving", why:"That is part of what the city intended."},
      {t:"The city collects parking fees", why:"Collecting fees is part of the plan, not a side effect."}
    ]},
    {id:"e2u13-l5-x3", after:3, type:"match", q:"Match each case to what went wrong.", pairs:[
      ["Hanoi, 1902: reward for rat tails","Rewarded a sign of success, not the goal","Tails were easy to count, but they didn’t mean fewer rats."],
      ["Israeli day-care centers: a small fine for lateness","Money pushed out a sense of duty","The fine felt like a price, so parents felt less guilty about being late."],
      ["Mexico City: a one-day-a-week driving ban","People found another way around","Some households bought an extra, often older and dirtier, car."]
    ]},
    {id:"e2u13-l5-x4", after:4, type:"mcq", q:"A government pays farmers for every tree they plant. A year later, many trees have been planted, but few are still alive. What is the best explanation?", options:[
      {t:"The reward was for planting, not for trees that survive, so the incentive rewarded the wrong thing", ok:true, why:"Right. The measure (trees planted) was easy to count, but the goal was living trees. A better design would pay for trees that survive."},
      {t:"Farmers don’t respond to incentives", why:"They did respond: many trees were planted. The incentive pointed them at the wrong target."},
      {t:"Trees are not scarce", why:"This doesn’t explain why few survived. The reward design does."},
      {t:"The program proves that incentives never work, because farmers will always find a way around the rules", why:"It shows a weak design. Paying for surviving trees might work better."}
    ]},
    {id:"e2u13-l5-x5", after:5, type:"order", q:"Put the steps for checking a new incentive in a sensible order.", items:[
      {t:"Say exactly what is rewarded or punished", why:"First be clear about what the rule pays for or penalizes."},
      {t:"Ask whether that is the real goal or only a sign of it", why:"Next, check that the reward is tied to the goal itself."},
      {t:"Find the cheapest way someone could get the reward", why:"Then look for ways to hit the target without reaching the goal."},
      {t:"Test it on a small scale and check the results", why:"Finally, try it small and check before using it everywhere."}
    ]},
    {id:"e2u13-l5-x6", after:6, type:"explain", q:"A company pays its call-center staff a bonus for every call that ends in under three minutes. Explain how this incentive could backfire, and suggest one better design.", size:"3–5 sentences", prompt:"The bonus rewards…", model:"The bonus rewards short calls, not solving customers’ problems. Staff may rush customers or end calls early, so many customers have to call again and are less satisfied. This is a perverse incentive: the measure (call length) becomes the target and stops showing good service, as Goodhart’s law says. A better design would also reward problems solved on the first call, or customer ratings, and check a sample of calls.", points:["Says the bonus rewards short calls, not solved problems", "Gives a likely harmful response, such as rushing customers", "Links this to a measure becoming a target", "Suggests a design that measures the real goal"]}
   ],
   apply:{
    intro:"These tasks help you see incentives in rules around you. They are observation only. Don’t test rules by breaking them.",
    tasks:[
     {t:"Map the incentives in one rule", how:[
       "Choose one rule at work, school, home or in your town. Examples: a late fee, a bonus, a reward card, a parking rule.",
       "Write the behavior it is meant to encourage or discourage.",
       "Write what kind of incentive it uses: money, social, moral, or a mix.",
       "Write the cheapest way someone could meet the rule without reaching its goal."
     ], write:"The rule… intended behavior… kind of incentive… cheapest way around it…"},
     {t:"Redesign a weak incentive", how:[
       "Use the rule from the first task, or think of another rule that you think works badly.",
       "Go through the five questions of the checklist in the lesson, one by one.",
       "Write a better version in two or three sentences."
     ], write:"The weak point… my redesign… how I would test it…"}
    ],
    proof:"One rule with its intended behavior, the kind of incentive and a way around it. A redesigned version that ties the reward more closely to the goal."
   },
   read:[
    {book:"osecon", where:"Chapter 2 “Choice in a World of Scarcity”, section 2.3 “Confronting Objections to the Economic Approach”", note:"Read it after this lesson. It discusses whether people really respond to costs and benefits the way economists say, and whether they should."}
   ]
  },
  /* ===================== LESSON 6 · Trade-offs over time ===================== */
  {id:"e2u13-l6", title:"Now or later: trade-offs over time", minutes:80,
   hook:{q:"A bank pays 5% interest a year on savings. Mei puts 1,000 rupees in today and takes nothing out. Before any fees or taxes, how much will she have after one year?", options:["1,005 rupees","1,050 rupees","1,500 rupees","1,100 rupees"], answer:1, reveal:"**1,050 rupees.** 5% of 1,000 is 50, so she gets her 1,000 back plus 50. Interest is the price of waiting: someone pays Mei for letting them use her money now. This lesson uses that simple idea to compare costs and benefits that come at different times."},
   goals:[
     "Give examples of choices where the costs come now and the benefits later, or the other way round",
     "Explain three reasons why money today is usually worth more than the same money later",
     "Use a simple interest rate to work forward from today to the future, and backward from the future to today",
     "Explain why the choice of a discount rate matters for long-term decisions such as climate policy"
   ],
   learn:[
    {h:"Costs now, benefits later", body:[
      {lead:"Many important choices put the cost and the benefit at different times."},
      "Kwame studies at night for two years. The cost comes now: tired evenings and less time with friends. The benefit comes later: a better job, he hopes. Lucía plants mango trees that will give fruit only after several years. A town borrows money to build a bridge that will last fifty years. A country cuts pollution now to avoid damage decades from now.",
      "Other choices work the other way round. Borrowing to buy a phone gives you the benefit now and the cost later. Skipping a check-up at the doctor saves time today but may cost your health later.",
      "These are [[trade-off|trade-offs]] over time. To compare them, you need a way to compare money, or benefits, that arrive in different years. That is what this lesson builds, using only percentages.",
      {key:"A benefit later is not directly comparable with a cost now. Economists first bring them to the same point in time."}
    ]},
    {h:"Why money now is usually worth more than money later", body:[
      "Imagine someone offers you 10,000 pesos today or 10,000 pesos in one year. Almost everyone takes the money today. There are three good reasons.",
      {list:[
        "**You can use it now.** Money today can pay for things you need today. Or you could put it in a bank and have more than 10,000 pesos in a year. Waiting means giving up that chance. That is an [[opportunity-cost|opportunity cost]].",
        "**Prices may rise.** If prices in general go up, which is called [[inflation]], 10,000 pesos will buy less next year than today.",
        "**The future is uncertain.** The person might not pay. You might move, fall ill or need the money for an emergency. A promise is less certain than cash."
      ]},
      "There is also a fourth, more personal reason. Most people simply prefer good things sooner. Economists call this [[time-preference|time preference]]. People differ a great deal in how strong it is, and so do their circumstances. A family with no savings may have to value money today very highly, because rent is due now.",
      {h:"Your turn 1"},
      "Write the smallest amount you would accept **in one year** instead of 1,000 (in your own currency) **today**. Then write which of the reasons above mattered most to your answer."
    ]},
    {h:"Interest: the price of time", body:[
      "**A note on Your turn 1.** Most people ask for more than 1,000, often 1,050 to 1,200 or more. People who face more uncertainty, or who need money urgently, usually ask for more. There is no single right answer: it depends on your situation.",
      "Because waiting has a cost, people who lend money usually ask to be paid for it. That payment is **interest**. It is usually stated as a percentage of the amount lent, per year: the [[interest-rate|interest rate]].",
      "Interest works like a price. A borrower pays it to use money **now** instead of later. A saver earns it for letting someone else use their money now. Unit 12 explains how banks set interest rates, and how central banks influence them.",
      {ex:"Mei saves **1,000 rupees** at **5% a year**.\n\n**After 1 year:** 5% of 1,000 is 1,000 × 5 ÷ 100 = 50. She has 1,000 + 50 = **1,050 rupees**.\n**After 2 years:** 5% of 1,050 is 52.50. She has 1,050 + 52.50 = **1,102.50 rupees**.\n\nIn the second year she earns interest on the first year’s interest too. That is why the second year’s interest (52.50) is a little larger than the first (50). This is called [[compound-interest|compound interest]]. Unit 12 works through it in more detail.", label:"Worked example: money growing forward in time"},
      {tip:"To add 5% to an amount, multiply it by 1.05. To add 8%, multiply by 1.08. This is quicker than working out the interest and adding it."}
    ]},
    {h:"Discounting: working backward from the future", body:[
      "Interest takes money **forward** in time. [[discounting|Discounting]] does the same thing in reverse. It asks: what is an amount in the future worth **today**?",
      "The answer is called the [[present-value|present value]]. The method is the same idea as interest, backward. If 1,000 today grows to 1,050 in a year at 5%, then 1,050 in a year is worth 1,000 today. The interest rate used for this is called the **discount rate**.",
      {ex:"Your town will receive **1,000 euros** from a grant **one year** from now. The discount rate is **5%**. What is that worth today?\n\n**Step 1.** Ask: what amount today would grow to 1,000 in a year at 5%?\n**Step 2.** Divide by 1.05 instead of multiplying: 1,000 ÷ 1.05 = **952.38 euros**.\n**Step 3. Check:** 952.38 × 1.05 = 1,000.00. It works.\n\nSo 1,000 euros in one year has a present value of about 952 euros at a 5% discount rate.", label:"Worked example: the present value of a future payment"},
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="e2u13-l6-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M20 130L320 130" fill="none" stroke-width="2"/><circle class="d-inkf" cx="50" cy="130" r="6"/><circle class="d-inkf" cx="170" cy="130" r="6"/><circle class="d-inkf" cx="290" cy="130" r="6"/><text x="50" y="158" text-anchor="middle">Today</text><text x="170" y="158" text-anchor="middle">1 year</text><text x="290" y="158" text-anchor="middle">2 years</text><text class="s" x="170" y="24" text-anchor="middle">Interest: multiply by 1.05 each year</text><path class="d-ink" d="M58 104C90 64 140 64 164 100" fill="none" stroke-width="2" marker-end="url(#e2u13-l6-a)"/><path class="d-ink" d="M178 104C210 64 260 64 284 100" fill="none" stroke-width="2" marker-end="url(#e2u13-l6-a)"/><text x="50" y="114" text-anchor="middle">1,000</text><text x="170" y="114" text-anchor="middle">1,050</text><text x="290" y="114" text-anchor="middle">1,102.50</text><path class="d-ink" d="M284 172C260 212 210 212 178 176" fill="none" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#e2u13-l6-a)"/><path class="d-ink" d="M164 172C140 212 90 212 58 176" fill="none" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#e2u13-l6-a)"/><text class="s" x="170" y="236" text-anchor="middle">Discounting: divide by 1.05 each year</text></svg>', alt:"A timeline with three points: today, 1 year and 2 years. Solid arrows above the line go forward: 1,000 today becomes 1,050 in one year and 1,102.50 in two years, by multiplying by 1.05 each year. Dashed arrows below the line go backward, by dividing by 1.05 each year.", cap:"Interest moves money forward in time. Discounting moves it backward. At 5%, 1,000 today and 1,102.50 in two years have the same value."},
      "In words: going forward, you multiply by 1.05 for each year. Going backward, you divide by 1.05 for each year. The further away an amount is, the smaller its present value.",
      {table:[["1,000 received in…","Present value at 5%"],["1 year","952"],["5 years","784"],["10 years","614"],["30 years","231"],["50 years","87"]]}
    ]},
    {h:"Why the discount rate matters so much", body:[
      "The table shows something important. At 5%, 1,000 received in 50 years is worth only about 87 today. So a cost or benefit far in the future counts for very little in today’s decisions.",
      "Now try a lower rate. At 1%, the same 1,000 in 50 years is worth about 608 today. The choice of discount rate can change whether a long-term project looks worth doing.",
      {ex:"A government is weighing a sea wall. It costs **500 million** now and would prevent damage worth **1,000 million** in **50 years**. (These numbers are invented.)\n\n**At a 5% discount rate:** 1,000 million in 50 years is worth about 1,000 × 0.087 = **87 million** today. That is far less than the 500 million cost, so the wall looks poor value.\n**At a 1% discount rate:** its value today is about 1,000 × 0.608 = **608 million**. That is more than 500 million, so the wall looks worth building.\n\nSame wall, same damage. The only change is the discount rate.", label:"Worked example: one project, two discount rates"},
      "This is why economists argue about discount rates for climate policy. In 2006, the *Stern Review*, written for the UK government by the economist Nicholas Stern, used a very low discount rate. It argued for strong action soon. Other economists, such as William Nordhaus, argued for a higher rate, which supported slower, gradual action. Part of the disagreement is about facts, such as future growth. Part is about values: how much should people today count the well-being of people not yet born?",
      {warn:"A discount rate is more than a technical number. Choosing one involves a judgment about how much the future matters. Good reports say which rate they used and show what happens with others."}
    ]},
    {h:"Patience, pressure and choices over time", body:[
      "People don’t always behave as a fixed discount rate predicts. Many people plan to save or exercise “from next month”, then put it off again when next month comes. Researchers call this **present bias**: giving extra weight to the present compared with any later time. Unit 10 meets it again in behavioral economics.",
      "Circumstances matter too. When money is very short, the present has to come first. Paying rent this week matters more than a bargain next year. So a choice that looks impatient from outside may be the only sensible choice for the person making it.",
      "Societies also build rules to help with choices over time. Pension systems save for old age. Schools are paid for now for benefits that come years later. Laws on loans limit some costly ways of borrowing. Unit 12 looks at money, banks and government budgets in more detail.",
      {h:"Your turn 2"},
      "Think of one choice in your life or your community where the cost comes now and the benefit later. Write the cost, the benefit, how far apart in time they are, and whether a high or low discount rate would make it look more worth doing."
    ]},
    {h:"Common misconceptions", body:[
      "**A note on Your turn 2.** A low discount rate makes long-term benefits look more valuable, so long-term projects such as tree planting, education or flood defenses look more worth doing.",
      {table:[["Misconception","Closer to the truth"],["Money is money, whenever you get it.","An amount today is usually worth more than the same amount later, because of interest, inflation and risk."],["Interest is just a fee banks invent.","Interest is the price of using money now instead of later. It exists wherever people lend and borrow."],["Discounting means the future doesn’t matter.","It gives future amounts less weight. How much less depends on the discount rate, which is a choice."],["The discount rate is a purely technical number.","It involves judgments about growth, risk and how much future people count."],["Impatient choices are always mistakes.","When money is very short, putting the present first can be the sensible choice."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["discounting","present-value","time-preference","interest-rate","compound-interest"]}
    ]}
   ],
   try:[
    {id:"e2u13-l6-x1", after:0, type:"sort", q:"In each choice, when do most of the **costs** come, and when do most of the **benefits** come?", buckets:["Costs now, benefits later","Benefits now, costs later"], items:[
      {t:"Planting fruit trees", b:0, why:"Work and money now; fruit only after some years."},
      {t:"Buying a phone on a loan", b:1, why:"You get the phone now and pay later, with interest."},
      {t:"Studying for a qualification", b:0, why:"Time and fees now; better work, you hope, later."},
      {t:"Skipping a car’s regular service to save money", b:1, why:"You save money now, but repairs may cost more later."},
      {t:"A town building flood defenses", b:0, why:"The cost is paid now; the damage avoided comes in future floods."}
    ]},
    {id:"e2u13-l6-x2", after:1, type:"mcq", q:"Which is **not** a reason why 10,000 pesos today is usually worth more than 10,000 pesos in a year?", options:[
      {t:"Money today can earn interest", why:"This is a real reason: waiting gives up interest you could earn."},
      {t:"Prices may rise during the year", why:"This is a real reason: inflation means the same pesos buy less later."},
      {t:"Banknotes printed today are made of better paper", ok:true, why:"Right. The material of the notes has nothing to do with it. The value comes from what the money can do."},
      {t:"A promise to pay later might not be kept by the person who owes it", why:"This is a real reason: future payments carry risk."}
    ]},
    {id:"e2u13-l6-x3", after:2, type:"number", q:"Amara saves **50,000 naira** at **6% a year** and takes nothing out. How much will she have after **two years**, before any fees or taxes?", answer:56180, tol:1, unit:"naira", why:"Year 1: 50,000 × 1.06 = 53,000. Year 2: 53,000 × 1.06 = **56,180 naira**. In the second year she also earns interest on the first year’s 3,000.", wrongs:[
      {v:53000, tol:1, why:"53,000 is the amount after one year. Multiply by 1.06 once more for the second year."},
      {v:56000, tol:1, why:"56,000 adds 3,000 twice. In year 2 she earns 6% of 53,000, which is 3,180, not 3,000."},
      {v:6000, tol:1, why:"6,000 is the interest from two years of simple interest, not the total. Add it to the savings, and remember interest on interest."}
    ], hint2:"Multiply by 1.06 for each year."},
    {id:"e2u13-l6-x4", after:3, type:"number", q:"A company promises to pay you **10,000 yen** in **one year**. Using a **4%** discount rate, what is that payment worth **today**? Round to the nearest yen.", answer:9615, tol:1, unit:"yen", why:"Discounting reverses interest: divide by 1.04. 10,000 ÷ 1.04 = 9,615.38, so about **9,615 yen**. Check: 9,615.38 × 1.04 = 10,000.", wrongs:[
      {v:10400, tol:1, why:"10,400 is 10,000 moved forward a year (× 1.04). Discounting moves backward, so divide."},
      {v:9600, tol:1, why:"9,600 subtracts 4% of 10,000. To reverse 4% growth, divide by 1.04; the result is a little higher, 9,615."}
    ]},
    {id:"e2u13-l6-x5", after:4, type:"mcq", q:"Two reports study the same tree-planting program. One finds it worth doing; the other does not. The only difference is that one uses a 2% discount rate and the other 7%. Which report probably found it worth doing?", options:[
      {t:"The one using 2%, because a low rate gives the future benefits more weight", ok:true, why:"Right. Trees give most benefits many years later, and a low discount rate shrinks those benefits less."},
      {t:"The one using 7%, because a high rate makes the future benefits of every project look bigger", why:"A high rate makes future benefits look smaller, which hurts long-term projects."},
      {t:"Both would find the same, because the discount rate doesn’t matter", why:"The rate can change the result a great deal for long-term projects."},
      {t:"Neither, because tree planting has no money benefits", why:"The benefits can be valued, and their present value depends on the discount rate."}
    ]},
    {id:"e2u13-l6-x6", after:6, type:"explain", q:"Explain to a friend why two honest economists can disagree about whether a climate policy that costs money now is worth it.", size:"3–5 sentences", prompt:"The costs come now, but…", model:"The costs of the policy come now, but most of its benefits, such as less damage from floods and heat, come decades later. To compare them, economists discount future benefits to a present value, and the result depends a lot on the discount rate. A low rate gives future benefits a lot of weight, so the policy looks worth it; a high rate makes them look small. Choosing the rate involves facts, such as future growth, and values, such as how much future generations should count, so honest economists can disagree.", points:["Says the costs come now and the benefits later", "Explains discounting to a present value", "Says a lower rate favors long-term benefits", "Says the choice of rate involves values as well as facts"]}
   ],
   apply:{
    intro:"These tasks use invented or public numbers. Never share your own financial details.",
    tasks:[
     {t:"Move an amount forward and back", how:[
       "Choose a round amount in your currency, such as 1,000 or 10,000.",
       "Choose an interest rate, such as 3% or 6%. Work out what the amount grows to after 1, 2 and 3 years by multiplying by 1.03 (or 1.06) each year.",
       "Now take the same amount as a payment due in 3 years, and work out its present value by dividing by the same number three times.",
       "Write one sentence on what you notice."
     ], write:"Amount… rate… after 1, 2, 3 years… present value of the same amount in 3 years… I notice…"},
     {t:"Find a now-or-later choice in the news", how:[
       "Find a news story about a long-term project: a dam, a railway, a school program, a climate plan.",
       "Write when most of its costs come and when most of its benefits come.",
       "If the story gives a discount rate or a time horizon, write it down. If not, write what you would want to know."
     ], write:"Project… costs come… benefits come… discount rate or time horizon given? … What I would want to know…"}
    ],
    proof:"A small table of one amount moved forward three years and back three years. One long-term project with the timing of its costs and benefits."
   },
   read:[
    {book:"osecon", where:"Chapter 17 “Financial Markets”, section 17.2 “How Households Supply Financial Capital”", note:"Read it after this lesson. Its part on bonds shows how to put a “present discounted value” on future payments, with a formula that this primer doesn’t need."}
   ]
  },
  /* ===================== LESSON 7 · Specialization and the gains from trade ===================== */
  {id:"e2u13-l7", title:"Specialization and the gains from trade", minutes:90,
   hook:{q:"In 1776, Adam Smith described a small pin workshop where 10 workers each did only a few steps of the job. About how many pins did he say they could make together in one day?", options:["About 200","About 4,800","About 48,000","About 480,000"], answer:2, reveal:"**About 48,000: “upwards of forty-eight thousand pins in a day”.** That is about 4,800 per worker. Smith thought that one worker doing every step alone could not make twenty, “perhaps not one”. Dividing up work can raise output enormously. This lesson explains why, and shows with numbers why two people, or two countries, can both gain from trading, even when one is better at everything."},
   goals:[
     "Explain how dividing up work raises output, using Adam Smith’s pin factory",
     "Tell absolute advantage from comparative advantage",
     "Work out who has a comparative advantage from a small table, using opportunity costs",
     "Show with numbers how specialization and trade can give both sides more, and say who may lose"
   ],
   learn:[
    {h:"Doing everything yourself", body:[
      {lead:"Imagine you had to make everything you use: your food, clothes, phone and home."},
      "You would be very busy, and very poor. Even simple things take many skills. A cotton shirt needs a farmer, a spinner, a weaver, a dye maker, a tailor and a trader. No one person is good at all of them. Doing them all alone would take years.",
      "So people divide up the work. A farmer grows food and sells it. A nurse cares for patients. A programmer writes software. Each uses the money they earn to buy what others make. This is [[specialization]]: each person, firm or region focusing on a narrower range of tasks, and trading for the rest.",
      "Specialization and trade go together. You can only specialize if you can trade for what you don’t make. And trade is only useful if people make different things.",
      {key:"Specialization means doing fewer tasks and trading for the rest. It is one of the main reasons modern economies produce so much."}
    ]},
    {h:"Adam Smith’s pin factory", body:[
      "The Scottish thinker Adam Smith opened *The Wealth of Nations* (1776) with a small example. He described a pin workshop where, he wrote, the business of making a pin was “divided into about eighteen distinct operations”. One worker drew out the wire, another straightened it, another cut it, another sharpened the point, and so on.",
      "Smith reported that ten workers organized this way “could make among them upwards of forty-eight thousand pins in a day”. That is about 4,800 pins each. If each had worked alone, doing every step, “they certainly could not each of them have made twenty, perhaps not one pin in a day.”",
      "Smith called this the [[division-of-labor|division of labor]]: splitting a job into steps done by different people. He gave three reasons why it raises output:",
      {ol:[
        "**Skill grows with practice.** A worker who does one step all day becomes very fast at it.",
        "**No time is lost switching.** Moving from one task to another, with different tools, wastes time.",
        "**Machines become easier to invent.** When a task is simple and repeated, people find ways to make a machine do it."
      ]},
      {warn:"Smith also saw a cost. Later in the same book, he warned that a life spent on a few simple, repeated operations could dull workers’ minds, and he argued for public education. Specialization raises output, but it can make work narrow and dull."}
    ]},
    {h:"Absolute advantage", body:[
      "Now compare two producers. Who should make what? The first idea is simple. A producer has an [[absolute-advantage|absolute advantage]] in a good if it can make more of it than another producer. Both must use the same resources, such as the same number of hours.",
      "If Kofi can pick 20 kg of coffee an hour and Ana can pick 15 kg, Kofi has an absolute advantage in picking coffee. If Ana can sew 4 shirts an hour and Kofi 2, Ana has an absolute advantage in sewing. It seems obvious that Kofi should pick and Ana should sew, and both can gain by trading.",
      "But what if one person is better at **everything**? Should the other person just give up? That is where a deeper idea comes in."
    ]},
    {h:"Comparative advantage, worked with numbers", body:[
      "A producer has a [[comparative-advantage|comparative advantage]] in a good if it can make that good at a **lower opportunity cost** than another producer. The idea comes from the English economist David Ricardo, in 1817.",
      {ex:"Zanele and Tomás make bread and baskets. In one hour:\n\n- Zanele can make **6 loaves** or **3 baskets**.\n- Tomás can make **2 loaves** or **2 baskets**.\n\nZanele is better at both, so she has the **absolute advantage** in both.\n\n**Step 1. Find each person’s opportunity cost of one basket.**\nZanele: in the hour it takes to make 3 baskets, she gives up 6 loaves. So 1 basket costs her 6 ÷ 3 = **2 loaves**.\nTomás: in the hour it takes to make 2 baskets, he gives up 2 loaves. So 1 basket costs him 2 ÷ 2 = **1 loaf**.\n\n**Step 2. Find each person’s opportunity cost of one loaf.**\nZanele: 1 loaf costs her 3 ÷ 6 = **0.5 basket**.\nTomás: 1 loaf costs him 2 ÷ 2 = **1 basket**.\n\n**Step 3. Compare.** Tomás gives up less to make a basket (1 loaf, not 2), so he has the comparative advantage in **baskets**. Zanele gives up less to make a loaf (0.5 basket, not 1), so she has the comparative advantage in **bread**.", label:"Worked example: finding comparative advantage"},
      {fig:'<svg viewBox="0 0 340 300"><text x="8" y="22">Output in one hour</text><text x="8" y="56">Zanele</text><rect class="d-gold" x="80" y="42" width="216" height="22" rx="3" stroke-width="1.5"/><text class="s" x="304" y="58">6</text><text class="s" x="84" y="82">loaves</text><rect class="d-sage" x="80" y="90" width="108" height="22" rx="3" stroke-width="1.5"/><text class="s" x="196" y="106">3</text><text class="s" x="84" y="130">baskets</text><text x="8" y="174">Tomás</text><rect class="d-gold" x="80" y="160" width="72" height="22" rx="3" stroke-width="1.5"/><text class="s" x="160" y="176">2</text><text class="s" x="84" y="200">loaves</text><rect class="d-sage" x="80" y="208" width="72" height="22" rx="3" stroke-width="1.5"/><text class="s" x="160" y="224">2</text><text class="s" x="84" y="248">baskets</text><text class="s" x="8" y="274">1 basket costs Zanele 2 loaves,</text><text class="s" x="8" y="292">but costs Tomás only 1 loaf</text></svg>', alt:"Bar chart of output in one hour. Zanele: 6 loaves or 3 baskets. Tomás: 2 loaves or 2 baskets. Zanele’s bars are longer for both goods. A note says one basket costs Zanele 2 loaves but costs Tomás only 1 loaf.", cap:"Zanele makes more of both goods (absolute advantage). But a basket costs Tomás less bread than it costs Zanele, so Tomás has the comparative advantage in baskets."},
      "Now see what happens when they specialize. Each works 8 hours a day.",
      {table:[["","Loaves","Baskets"],["Each splits time 4 and 4","Zanele 24 + Tomás 8 = 32","Zanele 12 + Tomás 8 = 20"],["Tomás only baskets; Zanele 6 hours bread, 2 hours baskets","Zanele 36","Tomás 16 + Zanele 6 = 22"]]},
      "With specialization they make 36 loaves instead of 32, and 22 baskets instead of 20. There is **more of both** to share. If they trade at a price between 1 and 2 loaves per basket, for example 1.5 loaves, both can end up with more than before.",
      {h:"Your turn 1"},
      "In one day, Priya can grow 10 kg of rice or 5 kg of beans. Ravi can grow 4 kg of rice or 4 kg of beans. Work out each person’s opportunity cost of 1 kg of beans. Who has the comparative advantage in beans?"
    ]},
    {h:"Ricardo’s wine and cloth", body:[
      "**Answer to Your turn 1.** Priya gives up 10 ÷ 5 = 2 kg of rice for each kg of beans. Ravi gives up 4 ÷ 4 = 1 kg of rice. Ravi’s cost is lower, so **Ravi** has the comparative advantage in beans, even though Priya grows more of both. Priya has the comparative advantage in rice.",
      "David Ricardo made the same point about countries in *On the Principles of Political Economy and Taxation* (1817). In his example, a fixed amount of cloth and of wine takes this much work for one year:",
      {table:[["","Cloth","Wine"],["England","100 workers","120 workers"],["Portugal","90 workers","80 workers"]]},
      "Portugal needs fewer workers for **both** goods, so it has the absolute advantage in both. But compare opportunity costs. In Portugal, the wine costs 80 workers, while the cloth costs 90. So wine is relatively cheap to make there. In England, the cloth costs 100 workers and the wine 120, so cloth is relatively cheap.",
      "Ricardo concluded that England should export cloth and import wine, and Portugal should do the opposite. Both countries could then have more of both goods than if each made everything for itself.",
      {tip:"To find a comparative advantage, never compare who is faster. Compare what each producer **gives up** to make one more unit."}
    ]},
    {h:"Trade between countries, and who loses", body:[
      "Comparative advantage is one of the main reasons economists see gains from trade between countries. In Unit 7 of these primers you met [[free-trade|free trade]] and the World Trade Organization, and International Studies, Unit 14 explains {{gains-from-trade|the gains from trade}} further.",
      "But “both countries gain overall” is not the same as “everyone gains”. When a country imports more of a good, some workers and firms that made it at home lose their jobs or profits. They may find new work, but it can take years, and some never recover their old income. The gains are often spread thinly across many buyers. The losses are concentrated on particular towns and workers.",
      {ex:"**Claim:** “Free trade helps everyone.”\n\n**Step 1. What does the theory say?** Countries as a whole can gain, because total output rises.\n**Step 2. Who gains?** Buyers who pay lower prices, and workers in industries that export.\n**Step 3. Who may lose?** Workers and owners in industries that now face cheaper imports.\n**Step 4. A more accurate claim:** “Trade can raise a country’s total income, but some groups lose, at least for a time.”\n\nWhether and how to help the people who lose is a question about values and policy. Economists disagree about it.", label:"Worked example: checking a claim about trade"},
      "Comparative advantage also changes over time. Countries build skills, roads and know-how. Some economists argue that governments should protect young industries until they can compete. Others argue that this usually costs more than it brings. International Studies, Units 14 to 16 look at these debates and the evidence on each side."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["If one side is better at everything, trade can’t help the other.","Gains come from comparative advantage. Both can gain even if one is better at everything."],["Comparative advantage means being the best at something.","It means having the lowest opportunity cost, not the highest output."],["Specialization only helps big factories.","It works for people, households, towns and countries."],["Trade gains mean nobody loses.","Totals can rise while some workers and firms lose. Who loses matters."],["Smith praised specialization without limits.","He also warned that very narrow, repeated work could harm workers and argued for education."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["specialization","division-of-labor","absolute-advantage","comparative-advantage","free-trade"]}
    ]}
   ],
   try:[
    {id:"e2u13-l7-x1", after:1, type:"mcq", q:"Which is **not** one of the reasons Adam Smith gave for why the division of labor raises output?", options:[
      {t:"Workers become more skilled at one task", why:"This is one of Smith’s three reasons: skill grows with practice."},
      {t:"No time is lost switching between tasks", why:"This is one of Smith’s three reasons."},
      {t:"Simple, repeated tasks are easier to give to machines", why:"This is one of Smith’s three reasons: specialized tasks invite new machines."},
      {t:"Workers are paid more when they specialize", ok:true, why:"Right. Smith’s three reasons were about skill, time and machines. Pay is a separate question."}
    ]},
    {id:"e2u13-l7-x2", after:3, type:"number", q:"In one hour, Mei can make **8 cups of tea** or **4 cakes**. What is Mei’s opportunity cost of **one cake**, in cups of tea?", answer:2, tol:0, unit:"cups of tea", why:"In the hour it takes to make 4 cakes she gives up 8 cups. 8 ÷ 4 = **2 cups of tea** per cake.", wrongs:[
      {v:0.5, tol:0, why:"0.5 is the cost of one cup of tea in cakes (4 ÷ 8). The question asks the cost of one cake in cups."},
      {v:4, tol:0, why:"4 is the number of cakes she makes in an hour, not what one cake costs her."}
    ]},
    {id:"e2u13-l7-x3", after:3, type:"mcq", q:"In one day, Country A can make **100 phones** or **50 bicycles**. Country B can make **30 phones** or **30 bicycles**. Who has the **comparative advantage in bicycles**?", options:[
      {t:"Country B, because a bicycle costs it 1 phone, while it costs Country A 2 phones", ok:true, why:"Right. Country B gives up less to make a bicycle: 30 ÷ 30 = 1 phone, against 100 ÷ 50 = 2 phones for A."},
      {t:"Country A, because it makes more bicycles", why:"That is absolute advantage. Comparative advantage compares opportunity costs."},
      {t:"Neither, because Country A is better at making both phones and bicycles than Country B", why:"Even when one country is better at both, each has a comparative advantage in something."},
      {t:"Both equally", why:"Their opportunity costs differ (1 phone against 2 phones), so one has the advantage."}
    ]},
    {id:"e2u13-l7-x4", after:4, type:"sort", q:"Using Ricardo’s numbers (England: cloth 100 workers, wine 120; Portugal: cloth 90, wine 80), sort each statement.", buckets:["True","False"], items:[
      {t:"Portugal has an absolute advantage in both goods.", b:0, why:"True. Portugal needs fewer workers for cloth (90 < 100) and for wine (80 < 120)."},
      {t:"England has a comparative advantage in cloth.", b:0, why:"True. In England, cloth needs fewer workers than wine, while in Portugal wine is the cheaper one, so cloth is England’s lower-cost good."},
      {t:"England cannot gain from trade, because Portugal is better at everything.", b:1, why:"False. Comparative advantage means both can gain by specializing."},
      {t:"Portugal should export wine.", b:0, why:"True. Wine is Portugal’s comparative advantage."},
      {t:"Comparative advantage depends on which country makes more of a good.", b:1, why:"False. It depends on the opportunity cost, not on total output."}
    ]},
    {id:"e2u13-l7-x5", after:5, type:"mcq", q:"A country starts importing cheaper shoes. Which statement is most accurate?", options:[
      {t:"Shoe buyers gain, but some local shoe workers and factory owners may lose, at least for a time", ok:true, why:"Right. Total gains can rise while some groups lose. Both sides of the change are real."},
      {t:"Everyone in the country gains equally", why:"Gains and losses fall on different people. Local shoe workers may lose their jobs."},
      {t:"Nobody gains, because jobs are lost", why:"Buyers pay less, and the country can use its resources for other goods. There are gains as well as losses."},
      {t:"The theory of comparative advantage says that no worker will ever lose a job because of new imports or trade", why:"The theory is about total output. It doesn’t promise that every person gains."}
    ]},
    {id:"e2u13-l7-x6", after:6, type:"explain", q:"A friend says: “Rich countries are better at making almost everything, so poorer countries can’t gain anything from trading with them.” Explain why an economist would disagree, using the idea of comparative advantage.", size:"3–5 sentences", prompt:"Being better at everything is…", model:"Being better at everything is absolute advantage, but gains from trade come from comparative advantage. Comparative advantage compares opportunity costs: what each country gives up to make one more unit of a good. Even if a rich country is more productive at everything, its opportunity cost will be lower for some goods and higher for others. So both countries can gain by specializing in the goods where their opportunity cost is lower and trading. Some groups in each country may still lose, so the gains are not shared equally.", points:["Distinguishes absolute from comparative advantage", "Explains comparative advantage as lower opportunity cost", "Says both sides can gain by specializing and trading", "Notes that some groups may still lose"]}
   ],
   apply:{
    intro:"These tasks help you see specialization and trade around you. They are observation and simple sums.",
    tasks:[
     {t:"Count the hands behind one product", how:[
       "Choose one product you used today, such as a cup of coffee, a shirt or a bus ride.",
       "List as many different jobs as you can that were needed to make it and bring it to you. Read the label for the country of origin.",
       "Circle the jobs you could do yourself, and estimate how long it would take you to do them all alone."
     ], write:"Product… jobs involved… countries on the label… How long it would take me alone…"},
     {t:"Find a comparative advantage at home or work", how:[
       "Choose two tasks that two people share, such as cooking and cleaning, or writing reports and answering calls.",
       "Estimate how much of each task each person can do in an hour.",
       "Work out each person’s opportunity cost for each task, and who has the comparative advantage in which task.",
       "Write whether the tasks are already divided that way, and why or why not."
     ], write:"Tasks… person 1 per hour… person 2 per hour… what each gives up… who should do which task… how tasks are divided now…"}
    ],
    proof:"A list of jobs behind one product. A small table of two people’s output, their opportunity costs and their comparative advantages."
   },
   read:[
    {book:"osecon", where:"Chapter 1 “Welcome to Economics!”, section 1.1 “What Is Economics, and Why Is It Important?” (the parts on the division of labor), and Chapter 33 “International Trade”, sections 33.1 “Absolute and Comparative Advantage” and 33.2 “What Happens When a Country Has an Absolute Advantage in All Goods”", note:"Read them after this lesson. Section 33.1 works through a two-country example with numbers, like the one here."}
   ]
  },
  /* ===================== LESSON 8 · The production possibilities frontier ===================== */
  {id:"e2u13-l8", title:"The production possibilities frontier: a society’s menu", minutes:85,
   hook:{q:"A country’s farms and factories are all working at full capacity. It decides to make more machines. What must happen, at least in the short run?", options:["It must make less of something else","Nothing else needs to change","Prices must fall","It must stop trading"], answer:0, reveal:"**It must make less of something else.** When all workers, land and machines are already in use, the only way to make more of one thing is to move some of them away from another. A simple graph called the production possibilities frontier shows this trade-off for a whole society. This lesson shows how to read it."},
   goals:[
     "Explain what a production possibilities frontier (PPF) shows, and read one from a table or graph",
     "Work out the opportunity cost of moving along a PPF, and explain why it usually rises",
     "Tell points on, inside and outside the frontier apart, and link them to productive efficiency",
     "Explain allocative efficiency and the causes of shifts in the frontier"
   ],
   learn:[
    {h:"From one person’s budget to a whole society", body:[
      {lead:"In Lesson 2, a budget line showed what one person could afford. A society has a similar line for what it can make."},
      "A country has a certain number of workers, a certain amount of land and a certain stock of machines and know-how. With these, it could make many different combinations of goods. More food and fewer machines, or more machines and less food, or something in between.",
      "The [[production-possibilities-frontier|production possibilities frontier]] (PPF) shows the largest combinations of two goods that an economy can make when it uses all its resources and its current technology. It is a model, so it keeps only two goods to make the idea clear. The same logic applies to thousands of goods.",
      {key:"The PPF shows a society’s menu: every combination it can make with what it has. Moving along it shows the opportunity cost of one good in terms of the other."}
    ]},
    {h:"Reading the frontier", body:[
      "Here is an invented country that makes two goods: food (in thousand tonnes) and machines (in units). Each row uses all its resources.",
      {table:[["Point","Machines","Food (thousand tonnes)"],["A","0","100"],["B","10","95"],["C","20","85"],["D","30","65"],["E","40","35"],["F","50","0"]]},
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u13-l8-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M50 240L50 20" fill="none" stroke-width="2" marker-end="url(#e2u13-l8-a)"/><path class="d-ink" d="M50 240L330 240" fill="none" stroke-width="2" marker-end="url(#e2u13-l8-a)"/><text class="s" x="8" y="16">Food</text><text class="s" x="262" y="270">Machines</text><path class="d-sage" d="M50 40L100 50L150 70L200 110L250 170L300 240L50 240Z" stroke-width="0" opacity="0.5"/><path class="d-ink" d="M50 40L100 50L150 70L200 110L250 170L300 240" fill="none" stroke-width="3"/><circle class="d-inkf" cx="50" cy="40" r="5"/><circle class="d-inkf" cx="100" cy="50" r="5"/><circle class="d-inkf" cx="150" cy="70" r="5"/><circle class="d-inkf" cx="200" cy="110" r="5"/><circle class="d-inkf" cx="250" cy="170" r="5"/><circle class="d-inkf" cx="300" cy="240" r="5"/><text x="62" y="34">A</text><text x="104" y="42">B</text><text x="156" y="62">C</text><text x="208" y="104">D</text><text x="258" y="162">E</text><text x="306" y="232">F</text><circle class="d-gold" cx="150" cy="160" r="7" stroke-width="2"/><text x="164" y="164">G</text><text class="s" x="96" y="200">G: inside, some</text><text class="s" x="96" y="216">resources unused</text><circle class="d-rose" cx="250" cy="80" r="7" stroke-width="2"/><text x="264" y="84">H</text><text class="s" x="232" y="54">H: outside,</text><text class="s" x="232" y="68">not possible now</text><text class="s" x="50" y="258" text-anchor="middle">0</text><text class="s" x="300" y="258" text-anchor="middle">50</text><text class="s" x="42" y="44" text-anchor="end">100</text></svg>', alt:"A graph with machines on the horizontal axis (0 to 50) and food on the vertical axis (0 to 100). A curve bowed outward joins points A (0 machines, 100 food), B (10, 95), C (20, 85), D (30, 65), E (40, 35) and F (50, 0). The area under the curve is shaded. Point G, inside the curve, is labeled: inside, some resources unused. Point H, outside the curve, is labeled: outside, not possible now.", cap:"The country’s PPF. Points on the curve use all resources. G, inside, wastes some. H, outside, can’t be reached with today’s resources and technology."},
      "In words: the curve starts high on the food axis (all food, no machines) and ends on the machines axis (all machines, no food). Every point on it uses all the country’s resources. The curve slopes down: more machines always means less food. That is the trade-off.",
      {ex:"**Question:** The country is at point C (20 machines, 85 food) and wants to move to D (30 machines, 65 food). What is the opportunity cost of the 10 extra machines?\n\n**Step 1.** Find the change in machines: 30 − 20 = **10 more machines**.\n**Step 2.** Find the change in food: 85 − 65 = **20 thousand tonnes less food**.\n**Step 3.** Opportunity cost: the 10 machines cost 20 thousand tonnes of food, or **2 thousand tonnes per machine**.", label:"Worked example: an opportunity cost on the frontier"}
    ]},
    {h:"Why the frontier bends outward", body:[
      "Look at the cost of each group of 10 machines, moving from A to F:",
      {table:[["Move","Extra machines","Food given up"],["A to B","10","5"],["B to C","10","10"],["C to D","10","20"],["D to E","10","30"],["E to F","10","35"]]},
      "The first 10 machines cost only 5 thousand tonnes of food. The last 10 cost 35. Each extra batch of machines costs more food than the one before. OpenStax calls this the **law of increasing opportunity cost**.",
      "Why does it happen? Resources are not all equally good at everything. When the country first makes machines, it moves the workers and land that are **worst** at farming, such as city workers with technical skills. Little food is lost. As it makes more and more machines, it has to take the **best** farmers and the best farmland. Then each machine costs much more food. This links to the [[law-of-diminishing-returns|law of diminishing returns]] you met in Lesson 4.",
      {tip:"A straight-line frontier would mean the opportunity cost stays the same. That happens only when resources are equally good at making both goods, as in Priya’s budget line in Lesson 2."},
      {h:"Your turn 1"},
      "Using the table, work out the opportunity cost of moving from D (30 machines) to E (40 machines), per machine. Then explain in one sentence why it is higher than the cost from A to B."
    ]},
    {h:"Inside, on and outside the frontier", body:[
      "**Answer to Your turn 1.** From D to E, 10 machines cost 65 − 35 = 30 thousand tonnes of food, or **3 thousand tonnes per machine**. From A to B, each machine cost only 0.5. The cost is higher because the country is now moving its best farm resources into making machines.",
      "Where a point lies tells you something about the economy.",
      {list:[
        "**On the frontier** (A to F): all resources are used, and none is wasted. Economists call this [[productive-efficiency|productive efficiency]]: you can’t make more of one good without making less of the other.",
        "**Inside the frontier** (point G): the economy could make more of both goods. Some workers are unemployed, machines stand idle, or resources are used badly. In a recession, a country can find itself inside its frontier. Unit 11 looks at recessions and unemployment.",
        "**Outside the frontier** (point H): the economy can’t reach this with its current resources and technology. It may be possible later, if the frontier shifts out."
      ]},
      {ex:"**Situation:** A country produces 20 machines and 50 thousand tonnes of food, while many factories stand idle.\n\n**Step 1. Compare with the frontier.** At 20 machines, the frontier (point C) shows 85 thousand tonnes of food.\n**Step 2. Where is the country?** 50 is less than 85, so it is **inside** the frontier.\n**Step 3. What does it mean?** It could make more food without giving up any machines, by putting idle resources to work.", label:"Worked example: finding the economy’s position"}
    ]},
    {h:"Which point should a society choose?", body:[
      "Every point on the frontier is productively efficient. So which one is best? The PPF can’t tell you. It depends on what people want.",
      "Economists use the term [[allocative-efficiency|allocative efficiency]] for the point where the mix of goods matches what people value most. Markets, votes, plans and customs are different ways societies try to find this point. Lesson 11 looks at these economic systems.",
      "Choosing a point involves values. Should a society make more medicine or more weapons? More consumer goods today, or more machines that will raise output tomorrow? Economists can show the trade-off clearly. The choice itself is political and moral, as well as economic. Lesson 9 calls this the difference between **positive** and **normative** questions.",
      {h:"Your turn 2"},
      "Imagine your country faces a PPF between health care and education. In your notes, write one reason someone might want a point with more health care, and one reason someone might want more education. Which of your reasons are about facts, and which about values?"
    ]},
    {h:"Shifting the frontier", body:[
      "**A note on Your turn 2.** Reasons like “an aging population needs more care” mix a fact (people are getting older) with a value (we should care for them). Many real arguments mix the two.",
      "The frontier is not fixed. It can move.",
      {list:[
        "**Outward shifts** (growth): more workers, more machines, better skills ([[human-capital|human capital]]) or better technology let the economy make more of both goods. Point H may become possible.",
        "**Inward shifts:** a war, a disaster or a pandemic can destroy resources or keep people from working. Then the economy can make less of both goods.",
        "**Uneven shifts:** a new farming technique might raise food output but not machines. Then the frontier moves out more on the food axis."
      ]},
      "Choices today can shift tomorrow’s frontier. A country that makes more machines and fewer consumer goods now may have a larger frontier in the future. That is the now-or-later trade-off from Lesson 6, for a whole society.",
      "Trade adds one more twist. With specialization and trade, as in Lesson 7, a country can **consume** a combination outside its own frontier, even though it can’t **make** it alone. International Studies, Unit 14 explains this with diagrams."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The PPF shows what a country should make.","It shows what it can make. Which point is best depends on what people value."],["Any point on the frontier is as good as any other for everyone.","All points on it are productively efficient. People can still prefer some points to others."],["A point inside the frontier is impossible.","It is possible but wasteful: some resources are unused or badly used."],["The frontier never changes.","Growth, new technology or disasters shift it out or in."],["The opportunity cost along the frontier is always the same.","It usually rises, because resources are not equally suited to every task."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["production-possibilities-frontier","productive-efficiency","allocative-efficiency","law-of-diminishing-returns"]}
    ]}
   ],
   try:[
    {id:"e2u13-l8-x1", after:1, type:"number", q:"Use the country’s table. The country moves from **B** (10 machines, 95 food) to **C** (20 machines, 85 food). What is the opportunity cost **per machine**, in thousand tonnes of food?", answer:1, tol:0, unit:"thousand tonnes per machine", why:"Food falls by 95 − 85 = 10 thousand tonnes. Machines rise by 20 − 10 = 10. Cost per machine = 10 ÷ 10 = **1 thousand tonnes of food**.", wrongs:[
      {v:10, tol:0, why:"10 thousand tonnes is the food given up for all 10 machines. Divide by 10 for the cost per machine."},
      {v:85, tol:0, why:"85 is the food produced at point C, not the food given up."}
    ]},
    {id:"e2u13-l8-x2", after:2, type:"mcq", q:"Why does a typical PPF bow outward, with the opportunity cost rising as a country makes more of one good?", options:[
      {t:"Because resources are not equally suited to both goods, so the best resources for the other good get moved last", ok:true, why:"Right. Moving the least suited resources first and the best suited last makes each extra unit cost more."},
      {t:"Because prices always rise when a country grows, so each extra unit of the good costs more and more money to make", why:"The PPF is about what can be made, not about prices."},
      {t:"Because governments tax the second good more", why:"Taxes are not part of the PPF model."},
      {t:"Because workers get lazy when they change jobs", why:"The model explains the shape by differences in resources, not effort."}
    ]},
    {id:"e2u13-l8-x3", after:3, type:"sort", q:"Where would each economy be relative to its PPF?", buckets:["On the frontier","Inside the frontier","Outside (not possible now)"], items:[
      {t:"All workers employed and all machines in use", b:0, why:"Using all resources fully puts the economy on the frontier."},
      {t:"A recession has left many factories idle", b:1, why:"Unused resources mean the economy is inside its frontier."},
      {t:"More of both goods than the economy can make with today’s resources and technology", b:2, why:"That is outside the frontier: not reachable now."},
      {t:"Many trained nurses can’t find any job", b:1, why:"Unused labor means some output is lost, so the economy is inside the frontier."},
      {t:"An economy at full employment uses its resources as well as it can", b:0, why:"That is productive efficiency: on the frontier."}
    ]},
    {id:"e2u13-l8-x4", after:4, type:"mcq", q:"Two countries are both on their PPFs. One makes more hospitals; the other makes more schools. Which statement is correct?", options:[
      {t:"Both are productively efficient; which mix is better depends on what each society values", ok:true, why:"Right. Every point on the frontier is productively efficient. Choosing between them is about values (allocative efficiency)."},
      {t:"The one making hospitals is more efficient, because hospitals cost more to build than schools", why:"Both are on their frontiers, so both are productively efficient."},
      {t:"Both are inside their frontiers", why:"The question says both are on their PPFs."},
      {t:"The PPF tells you that schools are always better", why:"The PPF shows what is possible, not which point is best."}
    ]},
    {id:"e2u13-l8-x5", after:5, type:"match", q:"Match each event to its likely effect on a country’s PPF.", pairs:[
      ["A new seed variety doubles rice harvests","Shifts out, mainly on the rice axis","Better technology for one good moves the frontier out most for that good."],
      ["A major earthquake destroys many factories","Shifts in","Losing capital means the economy can make less of both goods."],
      ["Unemployment rises in a recession","A move to a point inside the frontier","The frontier hasn’t changed; resources are unused."],
      ["More young people finish school and training","Shifts out","More human capital raises what the economy can make."]
    ]},
    {id:"e2u13-l8-x6", after:6, type:"explain", q:"A government wants more hospitals and more schools at the same time. Use the PPF to explain why it may not be able to have both at once. Then say what could change that.", size:"3–5 sentences", prompt:"If the economy is on its frontier…", model:"If the economy is already on its frontier, all its resources are in use. To build more hospitals, it must move workers, land and machines away from other uses, such as schools, so it faces a trade-off. If the economy is inside its frontier, for example in a recession, it could have more of both by putting unused resources to work. Over time, the frontier can shift out through more workers, more capital, better skills or better technology, and then more of both becomes possible.", points:["Says that on the frontier more of one means less of another", "Mentions moving resources between uses", "Explains that a point inside the frontier allows more of both", "Names a cause of an outward shift, such as technology or more resources"]}
   ],
   apply:{
    intro:"These tasks help you see society-wide trade-offs. Use public information and invented numbers.",
    tasks:[
     {t:"Draw a PPF for your own week", how:[
       "Choose two things you produce in a week, such as pages studied and meals cooked, or hours of paid work and hours of exercise.",
       "Estimate four or five combinations you could manage in a week if you used all your free time.",
       "Draw them as a curve. Is it straight or bowed? Write why."
     ], write:"Two goods… combinations… shape of my curve… why…"},
     {t:"Find a frontier shift in the news", how:[
       "Find a news story about something that could change what a country can produce. Examples: a new technology, a disaster, a big training program or a new port.",
       "Write whether it would shift the frontier out or in, and for which kinds of goods.",
       "Write one sentence on who decides which point on the new frontier the country chooses."
     ], write:"Story… shift out or in… which goods… who decides the point…"}
    ],
    proof:"A small PPF for your own time, with a note on its shape. One news story linked to a shift of a country’s frontier."
   },
   read:[
    {book:"osecon", where:"Chapter 2 “Choice in a World of Scarcity”, section 2.2 “The Production Possibilities Frontier and Social Choices”", note:"Read it after this lesson. It uses health care and education as the two goods and adds a link to comparative advantage."}
   ]
  },
  /* ===================== LESSON 9 · Models, assumptions, positive and normative ===================== */
  {id:"e2u13-l9", title:"How economists think: models, assumptions, facts and values", minutes:80,
   hook:{q:"A city’s subway map leaves out almost every street, building and tree, and it doesn’t even show distances correctly. Is it a bad map?", options:["Yes, a good map shows everything","No, leaving things out makes it useful for its purpose","Yes, because the distances are wrong","Only if you get lost"], answer:1, reveal:"**No.** A subway map is useful because it leaves things out. It keeps only what travelers need: lines, stations and where to change. Economic models work the same way. They simplify on purpose, so that one question can be seen clearly. This lesson explains how models work, what assumptions do, and how to tell statements of fact from statements of value."},
   goals:[
     "Explain what an economic model is and why it simplifies on purpose",
     "Explain what assumptions do in a model, such as *ceteris paribus* and rational choice",
     "Describe how models are tested against data and revised",
     "Tell positive statements from normative ones, and explain why economists disagree"
   ],
   learn:[
    {h:"Why economists use models", body:[
      {lead:"The real economy is too large and complicated to see all at once. So economists simplify."},
      "An [[economic-model|economic model]] is a simplified picture of part of the economy. It keeps a few features that matter for one question and leaves out the rest. It can be a story, a table, a graph or a set of equations. You have already used three models in this unit: the budget constraint, the marginal benefit and cost table, and the production possibilities frontier.",
      "OpenStax compares an economic model to an architect’s small tabletop model of a new building: rough and unfinished, but enough to show how the real thing will work. A map is another good comparison. A map that showed every pebble would be as big as the country, and useless. A good map leaves out most things and keeps what its user needs. A walking map shows paths. A subway map shows lines and stations. Each is “wrong” in many details and right for its purpose.",
      "The statistician George Box is often quoted as saying: “All models are wrong, but some are useful.” The question is never whether a model is complete. It is whether it helps answer the question being asked.",
      {key:"A model simplifies on purpose. Judge it by whether it helps explain or predict what you care about, not by whether it includes everything."}
    ]},
    {h:"Assumptions: what a model takes as given", body:[
      "Every model rests on [[economic-assumption|assumptions]]: statements that the model takes as true, to keep things simple. Priya’s budget line assumed that prices stay the same and that she spends on only two goods. The PPF assumed only two goods and fixed resources.",
      "One assumption is so common that it has a Latin name: [[ceteris-paribus]], meaning “other things being equal”. It lets you look at the effect of one change while holding everything else constant. “If the price of bread rises, people will buy less bread, *ceteris paribus*.” In real life, incomes, tastes and other prices may change at the same time. The model asks what this one change does on its own.",
      "Many economic models also assume [[rational-choice|rational choice]]: people have goals and choose the option that best serves them, given what they know. This doesn’t mean people are selfish or calculate everything. A parent who gives up a job to care for a child can be choosing rationally, given their goals.",
      {warn:"Rational choice is a model, not a description of every person. Behavioral economics (Unit 10) studies the many ways real choices differ from it, such as habits, present bias and the sunk-cost trap you met in Lesson 3."},
      {h:"Your turn 1"},
      "Take this prediction: “If bus fares go down, more people will take the bus.” Write two things that would have to stay the same (*ceteris paribus*) for the prediction to be a fair test."
    ]},
    {h:"Testing and revising models", body:[
      "**A note on Your turn 1.** Possible answers: the buses are as good and as frequent as before. Fuel and parking for cars cost the same. Incomes and the number of jobs in the city stay the same. The weather is similar. If any of these change at the same time, it is harder to see what the fare change did.",
      "A model is useful only if its predictions can be checked. Economists build a model, use it to make predictions, then compare those predictions with data. If the predictions fail, the model is changed or replaced.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e2u13-l9-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="90" y="8" width="160" height="46" rx="10" stroke-width="2"/><text x="170" y="28" text-anchor="middle">1. A question</text><text class="s" x="170" y="46" text-anchor="middle">about the real world</text><rect class="d-lup" x="196" y="96" width="138" height="50" rx="10" stroke-width="2"/><text x="265" y="116" text-anchor="middle">2. Simplify</text><text class="s" x="265" y="134" text-anchor="middle">choose assumptions</text><rect class="d-gold" x="196" y="188" width="138" height="50" rx="10" stroke-width="2"/><text x="265" y="208" text-anchor="middle">3. Model</text><text class="s" x="265" y="226" text-anchor="middle">makes a prediction</text><rect class="d-sage" x="90" y="276" width="160" height="46" rx="10" stroke-width="2"/><text x="170" y="296" text-anchor="middle">4. Test with data</text><text class="s" x="170" y="314" text-anchor="middle">does it hold?</text><rect class="d-rose" x="6" y="142" width="138" height="50" rx="10" stroke-width="2"/><text x="75" y="162" text-anchor="middle">5. Revise</text><text class="s" x="75" y="180" text-anchor="middle">or keep the model</text><path class="d-ink" d="M250 40C290 48 280 70 270 92" fill="none" stroke-width="2" marker-end="url(#e2u13-l9-a)"/><path class="d-ink" d="M265 148L265 184" fill="none" stroke-width="2" marker-end="url(#e2u13-l9-a)"/><path class="d-ink" d="M265 240C265 270 262 290 254 296" fill="none" stroke-width="2" marker-end="url(#e2u13-l9-a)"/><path class="d-ink" d="M90 296C60 290 70 230 72 196" fill="none" stroke-width="2" marker-end="url(#e2u13-l9-a)"/><path class="d-ink" d="M75 140C75 90 80 50 86 34" fill="none" stroke-width="2" marker-end="url(#e2u13-l9-a)"/></svg>', alt:"A cycle of five boxes joined by arrows. Box 1: a question about the real world. Box 2: simplify by choosing assumptions. Box 3: a model that makes a prediction. Box 4: test with data. Does it hold? Box 5: revise or keep the model. An arrow leads back to the question.", cap:"How economists use models. Testing against data, then revising, is what keeps a model honest."},
      {ex:"**Question:** Will a new 10% tax on sugary drinks reduce how many people buy them?\n\n**Step 1. Simplify.** Assume people’s incomes and tastes stay the same (*ceteris paribus*), and that shops pass the tax on in prices.\n**Step 2. Predict.** Higher prices, fewer sugary drinks bought.\n**Step 3. Test.** Compare sales before and after the tax, and with similar places that had no tax.\n**Step 4. Revise.** If shops didn’t raise prices, or people switched to other sweet foods, change the model to include that.", label:"Worked example: building and testing a simple model"},
      "The economist Milton Friedman argued in a famous 1953 essay that a model should be judged mainly by how well it predicts, even if its assumptions look unrealistic. Many other economists disagree. They argue that assumptions matter too, because a model with false assumptions can predict well for a while and then fail badly when conditions change. Both views are still held today."
    ]},
    {h:"Positive and normative statements", body:[
      "Economists make two kinds of statements, and it helps to keep them apart.",
      {list:[
        "A [[positive-statement|positive statement]] is about **what is, was or will be**. It can be tested with evidence, at least in principle. It may be true or false. “Raising the bus fare will reduce the number of riders.”",
        "A [[normative-statement|normative statement]] is about **what ought to be**. It rests on values, such as fairness, freedom or security. Evidence can inform it but can’t settle it alone. “The bus fare should be free for students.”"
      ]},
      {table:[["Statement","Type","Why"],["Unemployment rose last year.","Positive","It can be checked against data."],["Unemployment is a bigger problem than inflation.","Normative","“Bigger problem” depends on what you value."],["A higher minimum wage will reduce jobs for young workers.","Positive","It may be true or false, but evidence can test it."],["The government should cut taxes on food.","Normative","“Should” signals a judgment about values."]]},
      "Words like *should*, *ought*, *fair*, *better*, *too much* and *too little* usually signal a normative statement. But a positive statement is not always true. “The moon is made of cheese” is a positive statement: it is about what is, and it is false.",
      {h:"Your turn 2"},
      "Write one positive and one normative statement about a topic in the news, such as rents, fuel prices or school fees. For the positive one, write what evidence would test it."
    ]},
    {h:"Why economists disagree", body:[
      "**A note on Your turn 2.** Example: “Rents in the capital rose 8% last year” (positive: check official rent data). “Landlords should not be allowed to raise rents by more than 3% a year” (normative: it depends on how you weigh tenants’ and landlords’ interests).",
      "News reports often say that “economists disagree”. The positive–normative distinction shows two different kinds of disagreement.",
      {list:[
        "**About facts (positive):** what a policy will do. For example, how much a tax on sugary drinks reduces sales. Better data and methods can narrow these disagreements over time. Lesson 10 shows how.",
        "**About values (normative):** which outcomes matter most. Two economists can agree that a policy will raise prices for some people and lower them for others, and still disagree about whether it is good. More data won’t settle this. It is a matter for public debate."
      ]},
      {ex:"**Debate:** “Should the city cap rents?”\n\n**Step 1. Find the positive claims.** “A cap will lower rents for current tenants.” “A cap will reduce the number of new apartments built.” Evidence can test both.\n**Step 2. Find the normative claims.** “Protecting current tenants matters more than encouraging new building.” This is about values.\n**Step 3. Locate the disagreement.** Two people may agree on all the facts and still disagree, because they weigh tenants and future renters differently.\n\nUnit 10 looks at the evidence on rent control from both sides.", label:"Worked example: taking a debate apart"},
      {tip:"When you hear an economic argument, ask: “Is this about what will happen, or about what ought to happen?” Then ask what evidence would change the speaker’s mind."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A model that leaves things out is wrong.","Every model leaves things out. It is useful if it helps answer its question."],["Economists think people are selfish calculating machines.","Rational choice means acting on your goals, whatever they are. It is a model, and economists study where it fails."],["Positive statements are true statements.","Positive statements can be tested. They may turn out true or false."],["Normative statements are just opinions, so they don’t matter.","They express values that people care about. Debate about values is a normal and important part of public life."],["If economists disagree, economics is useless.","Some disagreements are about values, which evidence can’t settle. Others narrow as evidence improves."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["economic-model","economic-assumption","ceteris-paribus","rational-choice","positive-statement","normative-statement"]}
    ]}
   ],
   try:[
    {id:"e2u13-l9-x1", after:0, type:"mcq", q:"Why does an economic model leave out most details of the real economy?", options:[
      {t:"To make one question clear enough to study", ok:true, why:"Right. Like a map, a model keeps what matters for its purpose and drops the rest."},
      {t:"Because economists don’t know the details", why:"Economists often know many details. They leave them out on purpose."},
      {t:"To make the model look more scientific to readers", why:"Simplicity is about clarity, not appearance."},
      {t:"Because details never matter", why:"Details can matter a lot. A good model keeps the ones that matter for its question."}
    ]},
    {id:"e2u13-l9-x2", after:1, type:"mcq", q:"A model says: “If the price of rice rises, families will buy less rice, *ceteris paribus*.” What does *ceteris paribus* mean here?", options:[
      {t:"If other things, such as incomes and other prices, stay the same", ok:true, why:"Right. It means “other things being equal”, so only the price of rice changes."},
      {t:"In every country", why:"It is not about places. It holds other factors constant."},
      {t:"Only for poor families", why:"It applies to the model as a whole, not to one group."},
      {t:"After the government approves", why:"It is a modeling assumption, not a legal condition."}
    ]},
    {id:"e2u13-l9-x3", after:3, type:"sort", q:"Is each statement **positive** or **normative**?", buckets:["Positive","Normative"], items:[
      {t:"The price of fuel rose 12% this year.", b:0, why:"It can be checked against data."},
      {t:"Fuel should be cheaper for farmers.", b:1, why:"“Should” signals a value judgment."},
      {t:"A tax on plastic bags reduces the number of bags used.", b:0, why:"It is a claim about effects that evidence can test."},
      {t:"It is unfair that rich people pay the same bus fare as poor people.", b:1, why:"“Unfair” depends on values."},
      {t:"Free school meals will raise attendance.", b:0, why:"It may be true or false, but it can be tested."},
      {t:"Governments spend too much on the military.", b:1, why:"“Too much” is a judgment about values."}
    ]},
    {id:"e2u13-l9-x4", after:3, type:"spot", q:"Tap each sentence in this short article that is a **normative** statement.", ask:"normative", parts:[
      {t:"Last year the city raised parking fees by 20%.", flag:false, why:"Positive: a fact that can be checked."},
      " ",
      {t:"Traffic in the center fell by about a tenth.", flag:false, why:"Positive: it can be measured."},
      " ",
      {t:"The council was right to put drivers’ convenience second.", flag:true, why:"Normative: “right” is a judgment about values."},
      " ",
      {t:"Shops near the center report fewer customers.", flag:false, why:"Positive: a claim that can be checked with sales data."},
      " ",
      {t:"The city should now lower the fees for small businesses.", flag:true, why:"Normative: “should” signals what ought to happen."}
    ]},
    {id:"e2u13-l9-x5", after:4, type:"mcq", q:"Two economists agree that a higher fuel tax will cut pollution and raise costs for rural drivers. One supports the tax; the other opposes it. What kind of disagreement is this?", options:[
      {t:"Normative: they agree on the effects but weigh them differently", ok:true, why:"Right. They share the positive claims; their disagreement is about values."},
      {t:"Positive: one of them has the facts wrong", why:"They agree on the facts in the question."},
      {t:"It isn’t a real disagreement", why:"It is real; it is about values, which evidence can’t settle."},
      {t:"It shows one model is wrong", why:"They are using the same facts. The difference is in their values."}
    ]},
    {id:"e2u13-l9-x6", after:5, type:"explain", q:"A news headline says: “Economists can’t agree on minimum wages, so economics is useless.” Explain why this conclusion is too quick, using the idea of positive and normative statements.", size:"3–5 sentences", prompt:"There are two kinds of disagreement…", model:"There are two kinds of disagreement. Some are positive: about what a policy will do, such as how a minimum wage affects jobs. Evidence can test these, and better data can narrow them. Others are normative: about what matters more, such as higher pay for some workers against possible job losses for others. Economics can show the trade-offs clearly, even when people weigh them differently, so disagreement doesn’t make it useless.", points:["Names positive and normative disagreement", "Gives an example of a positive question that evidence can test", "Gives an example of a value judgment", "Says that economics still clarifies the trade-offs"]}
   ],
   apply:{
    intro:"These tasks train you to separate facts from values in what you read and hear.",
    tasks:[
     {t:"Sort an opinion article", how:[
       "Find a short opinion piece about money, prices or jobs, in any language.",
       "Copy five sentences from it into your notes.",
       "Label each one positive or normative. For each positive one, write what evidence could test it."
     ], write:"Sentence 1… positive or normative… evidence that could test it…"},
     {t:"Find the assumptions in a prediction", how:[
       "Find a prediction in the news, such as “Petrol prices will fall next month” or “The new rule will create 5,000 jobs”.",
       "Write down two things the prediction assumes will stay the same.",
       "Write one thing that could change and make the prediction wrong."
     ], write:"Prediction… assumption 1… assumption 2… what could make it wrong…"}
    ],
    proof:"Five sentences from one article labeled positive or normative, with evidence for the positive ones. One prediction with two assumptions behind it."
   },
   read:[
    {book:"osecon", where:"Chapter 1 “Welcome to Economics!”, section 1.3 “How Economists Use Theories and Models to Understand Economic Issues”, and Chapter 2, section 2.3 “Confronting Objections to the Economic Approach”", note:"Read them after this lesson. Section 1.3 explains theories and models and introduces the circular flow diagram, which Unit 11 uses. Section 2.3 explains positive and normative statements."}
   ]
  },
  /* ===================== LESSON 10 · Evidence: causes and natural experiments ===================== */
  {id:"e2u13-l10", title:"Testing ideas with evidence: causes, experiments and natural experiments", minutes:85,
   hook:{q:"In a group of seaside towns, months with high ice-cream sales also have more drownings. What is the most likely explanation?", options:["Eating ice cream causes drowning","Drownings make people buy ice cream","Hot weather leads to both more ice cream and more swimming","It must be a coincidence, so it means nothing"], answer:2, reveal:"**Hot weather leads to both.** In hot months people buy more ice cream and also swim more, so more people drown. The two numbers move together, but neither causes the other. A third factor causes both. This lesson shows how economists tell a link between two things from a cause, and how they test causes with experiments and “natural experiments”."},
   goals:[
     "Explain why a correlation between two things does not prove that one causes the other",
     "Name three reasons for a misleading correlation: a third factor, reverse causation and chance",
     "Explain how a randomized experiment tests a cause, and its limits",
     "Explain what a natural experiment is, using a real example and the debate around it"
   ],
   learn:[
    {h:"Economists test ideas with data", body:[
      {lead:"A model makes predictions. Data shows whether they hold."},
      "In Lesson 9 you saw that economists check their models against data. The data comes from many places: household surveys, company records, tax and customs records, prices collected in shops, and records of who uses a public service. Statistics offices in most countries publish much of it for free.",
      "Many economic questions are about **causes**. Does a training program raise people’s earnings? Does a lower bus fare increase riders? Does a new road raise farm incomes? These are positive questions, in Lesson 9’s sense. But they are hard to answer, because many things change at the same time in real life.",
      "In Units 1 to 4 of these primers you met the idea that {{correlation-causation|correlation is not causation}}. This lesson applies it to economics and shows the tools economists use to find causes.",
      {key:"Seeing two things move together is the start of a question, not the answer. Economists look for evidence that one actually causes the other."}
    ]},
    {h:"Three reasons a link can mislead", body:[
      "A [[correlation]] means two things tend to change together. People who earn more tend to live longer. Countries with more internet users tend to be richer. But a correlation can appear for three reasons other than “A causes B”.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e2u13-l10-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="8" y="22">1. A third factor causes both</text><rect class="d-gold" x="120" y="32" width="100" height="34" rx="8" stroke-width="2"/><text x="170" y="54" text-anchor="middle">Hot weather</text><rect class="d-sage" x="14" y="92" width="120" height="34" rx="8" stroke-width="2"/><text x="74" y="114" text-anchor="middle">Ice cream</text><rect class="d-sage" x="206" y="92" width="120" height="34" rx="8" stroke-width="2"/><text x="266" y="114" text-anchor="middle">Drownings</text><path class="d-ink" d="M140 68L100 90" fill="none" stroke-width="2" marker-end="url(#e2u13-l10-a)"/><path class="d-ink" d="M200 68L240 90" fill="none" stroke-width="2" marker-end="url(#e2u13-l10-a)"/><path class="d-ink" d="M136 109L204 109" fill="none" stroke-width="1.5" stroke-dasharray="4 4"/><text class="s" x="170" y="142" text-anchor="middle">move together, no cause</text><text x="8" y="178">2. The cause runs the other way</text><rect class="d-lup" x="14" y="190" width="120" height="34" rx="8" stroke-width="2"/><text x="74" y="212" text-anchor="middle">More police</text><rect class="d-lup" x="206" y="190" width="120" height="34" rx="8" stroke-width="2"/><text x="266" y="212" text-anchor="middle">More crime</text><path class="d-ink" d="M204 207L138 207" fill="none" stroke-width="2" marker-end="url(#e2u13-l10-a)"/><text class="s" x="170" y="242" text-anchor="middle">crime brings police</text><text x="8" y="278">3. Chance</text><text class="s" x="8" y="298">With enough data, some unrelated</text><text class="s" x="8" y="316">numbers move together by luck</text></svg>', alt:"Three panels. Panel 1, a third factor causes both. Hot weather leads to ice cream sales and to drownings. These move together, but neither causes the other. Panel 2, the cause runs the other way. An arrow goes from more crime to more police, because crime brings police. Panel 3, chance. With enough data, some unrelated numbers move together by luck.", cap:"Three ways two things can move together without one causing the other."},
      {list:[
        "**A third factor causes both.** Hot weather drives both ice-cream sales and swimming. Such a correlation is called a [[spurious-correlation|spurious correlation]].",
        "**The cause runs the other way.** Areas with more police often have more crime. That doesn’t mean police cause crime: cities send police where crime is high. This is [[reverse-causality|reverse causality]].",
        "**Chance.** If you compare thousands of series of numbers, some will move together by luck, such as one country’s cheese sales and another country’s rainfall."
      ]},
      {h:"Your turn 1"},
      "A report finds that students who own more books get higher test scores. In your notes, write one possible third factor, and say whether reverse causality is also possible."
    ]},
    {h:"The cleanest test: a randomized experiment", body:[
      "**A note on Your turn 1.** A likely third factor is family income or parents’ education: richer or more educated families may buy more books **and** help with schoolwork in other ways. Reverse causality is possible too: students who do well may ask for more books.",
      "How can we know whether one thing causes another? The cleanest way is an experiment with a lottery. Researchers pick a group of people, then use chance, like a coin toss, to decide who gets a program and who doesn’t. This is a [[randomised-controlled-trial|randomized controlled trial]] (RCT).",
      "Because a lottery decides, the two groups are alike on average in every way: age, income, motivation, luck. So if the group with the program does better, the program is the most likely reason.",
      {ex:"Researchers offer a farming course to 500 farmers chosen by lottery from 1,000 who applied. The other 500 don’t get it, for now.\n\nA year later:\n- farmers who got the course harvest **2.6 tonnes** per hectare on average;\n- farmers who didn’t harvest **2.3 tonnes** on average.\n\n**Step 1. Find the difference.** 2.6 − 2.3 = **0.3 tonnes** per hectare.\n**Step 2. Express it as a percentage of the comparison group.** 0.3 ÷ 2.3 × 100 ≈ **13%**.\n**Step 3. Why can we read this as an effect?** The lottery made the two groups alike, so the course is the most likely cause.\n\n(The numbers are invented.)", label:"Worked example: reading a simple experiment"},
      "In 2019, three economists shared the Nobel prize in economics: Abhijit Banerjee, Esther Duflo and Michael Kremer. The prize was “for their experimental approach to alleviating global poverty”. They ran many such trials, in India, Kenya and other countries.",
      {warn:"Experiments have limits. They can be costly or slow. Some can’t be done for ethical reasons: you can’t randomly put people out of work. Some questions, like the effect of a central bank’s interest rate, can’t be randomized at all. And a result in one place may not hold in another. Some economists, including the Nobel laureate Angus Deaton, have warned against treating trials as the only reliable evidence."}
    ]},
    {h:"Natural experiments", body:[
      "When a planned experiment is impossible, economists look for a **natural** one. In a [[natural-experiment|natural experiment]], an event, rule or accident creates groups that are alike except for one thing. The researcher didn’t create the groups.",
      "Examples include a lottery for school places, or a rule for people born after a certain date. Another is a sudden event that affects one city but not a similar city nearby. The researcher didn’t design the event, but can use it like an experiment.",
      "The 2021 Nobel prize in economics was shared. Half went to David Card, for his studies of labor markets. The other half went to Joshua Angrist and Guido Imbens, for methods to study causes. The Royal Swedish Academy of Sciences, which awards the prize, said that natural experiments help answer important questions for society.",
      {ex:"**The event.** In 1980, about 125,000 Cubans left from the port of Mariel for the United States in a few months. Many settled in Miami. Card found that the arrivals raised Miami’s labor force by about 7%.\n\n**The comparison.** Card compared Miami with other similar US cities that had no such arrival. He asked: did wages and unemployment for workers already in Miami change differently from those cities?\n\n**The finding (1990).** Card found “virtually no effect” on the wages or unemployment of less-skilled workers already in Miami.\n\n**The debate.** In 2017, George Borjas looked again, focusing on workers who had not finished high school. He found their wages fell by roughly 10 to 30%. Other researchers, such as Giovanni Peri and Vasil Yasenov (2019), using different methods, found no significant effect. Much of the disagreement is about which workers to compare, and the small samples in the data.", label:"Worked example: the Mariel boatlift"},
      "The Mariel debate shows both the power and the difficulty of natural experiments. The event gives a real test. But researchers still have to choose comparison groups and measures, and those choices can change the answer."
    ]},
    {h:"Reading a causal claim step by step", body:[
      "You can use these ideas on any claim you read.",
      {ex:"**Headline:** “Cities with bike lanes have happier residents. Build bike lanes to make people happy!”\n\n**Step 1. Is it a correlation or a tested cause?** It compares cities that already differ. It is a correlation.\n**Step 2. Could a third factor explain it?** Yes. Richer cities may afford both bike lanes and other things that make people happy.\n**Step 3. Could the cause run the other way?** Possibly. Happier, more active residents may push for bike lanes.\n**Step 4. What would a better test look like?** Compare happiness in neighborhoods before and after new lanes open, against similar neighborhoods that didn’t get them.\n**Step 5. A fair summary:** “Bike lanes and happiness go together. We don’t yet know how much the lanes cause.”", label:"Worked example: checking a headline"},
      {h:"Your turn 2"},
      "Find or invent one headline that claims “X causes Y” about money, jobs or prices. In your notes, go through steps 1 to 5."
    ]},
    {h:"Data has limits too", body:[
      "**A note on Your turn 2.** Good answers say whether the evidence is a correlation or a test, name one possible third factor, and suggest a comparison group.",
      "Even good data has limits. Surveys miss some people, such as those without a fixed address. People may misremember or hide their incomes. Much work, such as unpaid care or informal trade, isn’t recorded at all. Official figures are often revised as more information arrives. Unit 11 looks closely at how economic statistics are made and revised.",
      "So economists usually look for several kinds of evidence that point the same way: experiments, natural experiments, careful comparisons and theory. When they agree, confidence grows. When they disagree, as in the Mariel case, the debate continues, and that is normal in research."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["If two things move together, one causes the other.","A third factor, reverse causality or chance can produce the same pattern."],["Correlations are useless.","They are useful clues. They start questions that better tests can answer."],["Experiments answer every question.","Many questions can’t be randomized, and results may not hold everywhere."],["A natural experiment gives one undisputed answer.","Researchers still choose comparison groups and measures, and these choices can change results."],["Official data is perfect.","Data can miss people and activities, and it is often revised."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["correlation","spurious-correlation","reverse-causality","randomised-controlled-trial","natural-experiment"]}
    ]}
   ],
   try:[
    {id:"e2u13-l10-x1", after:1, type:"match", q:"Match each finding to the most likely reason it could mislead.", pairs:[
      ["Neighborhoods with more fire trucks have more fires.","Reverse causality: fires bring fire trucks","Trucks are sent where fires happen, so the cause runs from fires to trucks."],
      ["People who carry umbrellas are more often late for work.","A third factor: rainy days","Rain makes people carry umbrellas and also slows traffic."],
      ["One country’s honey sales rise and fall with another country’s rainfall.","Chance: unrelated numbers moving together","There is no plausible link; with many series, some match by luck."]
    ]},
    {id:"e2u13-l10-x2", after:2, type:"mcq", q:"Why does a randomized controlled trial use a lottery to decide who gets a program?", options:[
      {t:"So that the two groups are alike on average, and any difference in results can be put down to the program", ok:true, why:"Right. Random assignment balances everything else, so the program is the most likely cause of a difference."},
      {t:"Because lotteries are cheaper than other methods", why:"Cost isn’t the reason. Randomness makes the groups comparable."},
      {t:"So that only the most motivated people get the program", why:"That would make the groups different. Randomness avoids exactly this."},
      {t:"Because the law requires it", why:"No law requires it. It is a research method."}
    ]},
    {id:"e2u13-l10-x3", after:2, type:"number", q:"In an invented trial, households chosen by lottery for a savings program saved **460 rupees** a month on average. The comparison group saved **400 rupees**. By what **percentage** did the program raise saving, compared with the comparison group?", answer:15, tol:0.1, unit:"%", why:"Difference: 460 − 400 = 60 rupees. Percentage of the comparison group: 60 ÷ 400 × 100 = **15%**.", wrongs:[
      {v:60, tol:0.1, why:"60 is the difference in rupees, not in percent. Divide by 400 and multiply by 100."},
      {v:13, tol:0.1, why:"60 ÷ 460 × 100 ≈ 13% divides by the program group. Compare with the comparison group: divide by 400."}
    ]},
    {id:"e2u13-l10-x4", after:3, type:"mcq", q:"Which situation is a **natural experiment**?", options:[
      {t:"A city gives out school places by lottery, and researchers later compare winners and losers", ok:true, why:"Right. A rule the researchers didn’t design created comparable groups by chance."},
      {t:"Researchers survey people about how much they earn", why:"A survey can show correlations, but nothing created comparable groups."},
      {t:"Researchers randomly choose which villages get a new well", why:"The researchers chose who got wells by lottery themselves. That is a planned trial, not a natural experiment."},
      {t:"A journalist interviews five shop owners about prices", why:"Interviews can give ideas, but they don’t create comparison groups."}
    ]},
    {id:"e2u13-l10-x5", after:4, type:"order", q:"Put the steps for checking a causal claim in a sensible order.", items:[
      {t:"Ask whether the evidence is a correlation or a tested cause", why:"First find out what kind of evidence it is."},
      {t:"Look for a possible third factor", why:"Then check whether something else could cause both."},
      {t:"Ask whether the cause could run the other way", why:"Next check for reverse causality."},
      {t:"Describe a better test with a comparison group", why:"Then think about what evidence would settle it."},
      {t:"Write a fair summary of what is known", why:"Finally, state the claim at the strength the evidence supports."}
    ]},
    {id:"e2u13-l10-x6", after:5, type:"explain", q:"A minister says: “Regions where we built new roads became richer, so roads cause growth.” Explain why this evidence is not enough, and describe a better way to test the claim.", size:"3–5 sentences", prompt:"The evidence shows only…", model:"The evidence shows only a correlation between new roads and growth. A third factor may explain it: the government may have built roads in regions that were already growing. The cause may also run the other way, because richer regions can push for roads. A better test would compare regions that got roads with similar regions that didn’t, before and after. Ideally, a rule or an accident, not the government’s choice, would decide which regions got roads first.", points:["Says the evidence is a correlation", "Names a possible third factor or reverse causality", "Suggests a comparison with similar regions without roads", "Mentions a natural experiment or random assignment"]}
   ],
   apply:{
    intro:"These tasks train your eye for causal claims in the news. They are reading and thinking tasks only.",
    tasks:[
     {t:"Check one causal headline", how:[
       "Find a news story that says one thing causes another in the economy: wages, prices, jobs, growth, health.",
       "Write whether the evidence is a correlation, an experiment or a natural experiment. Check the article for a link to the original study.",
       "Write one possible third factor, and whether reverse causality is possible.",
       "Write a fairer version of the headline."
     ], write:"Headline… type of evidence… third factor… reverse causality? … fairer headline…"},
     {t:"Find a natural experiment near you", how:[
       "Think of a rule or event that affected one group or place but not a similar one. Examples: a new rule that began on a certain date, a lottery for places, or a new bus line in one district.",
       "Write what a researcher could compare, and what outcome they could measure.",
       "Write one reason why the two groups might still be different."
     ], write:"The rule or event… groups to compare… outcome… why the groups might still differ…"}
    ],
    proof:"One causal headline checked step by step, with a fairer version. One possible natural experiment with its comparison groups and a weakness."
   },
   read:[
    {book:"osecon", where:"Chapter 1 “Welcome to Economics!”, section 1.3 “How Economists Use Theories and Models to Understand Economic Issues”", note:"Background reading: it explains how theories are tested. The textbook says little about experiments; the Codex entry for this lesson has more."},
    {book:"soc", where:"Chapter 2 “Sociological Research”, section 2.2 “Research Methods”", note:"Read it for the basics of experiments, surveys and correlation, which economists share with sociologists."}
   ]
  },
  /* ===================== LESSON 11 · Economic systems ===================== */
  {id:"e2u13-l11", title:"Economic systems: who decides what, how and for whom?", minutes:80,
   hook:{q:"Which of these countries has a pure free-market economy, with no government role in the economy at all?", options:["The United States","Singapore","Switzerland","None of them: every real economy mixes markets and government"], answer:3, reveal:"**None of them.** Every real economy today is mixed. Even the most market-based countries have governments that print money, enforce contracts, collect taxes, run schools and set rules for safety. And countries with strong governments still use markets and prices. This lesson compares the main ways societies organize their economies, and why almost all of them end up as a mix."},
   goals:[
     "Describe traditional, command and market economies, with the strengths and weaknesses each one is said to have",
     "Explain how prices coordinate choices in a market economy, and the knowledge problem that central planners face",
     "Explain why all real economies are mixed economies, and describe the mix in several regions",
     "Discuss fairly why people disagree about the best mix of markets and government"
   ],
   learn:[
    {h:"Three questions, different answers", body:[
      {lead:"Every society must decide what to produce, how to produce it, and for whom."},
      "You met these three questions in Lesson 2. Scarcity forces every society to answer them, whether it is a fishing village, a city-state or a large country. What differs is **who** answers them, and **how**.",
      "Economists often describe three basic ways: by custom, by command and by markets. OpenStax calls them the **traditional**, **command** and **market** economy. In Units 1 to 4 of these primers you met {{economic-systems|economic systems}} from a sociologist’s point of view. Here the focus is on how each system coordinates millions of choices.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u13-l11-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker><marker id="e2u13-l11-b" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M10 0L0 5L10 10z"/></marker></defs><text x="170" y="24" text-anchor="middle">Who mainly decides?</text><path class="d-ink" d="M24 70L316 70" fill="none" stroke-width="2.5" marker-start="url(#e2u13-l11-b)" marker-end="url(#e2u13-l11-a)"/><text x="24" y="54">Government</text><text x="316" y="54" text-anchor="end">Markets</text><text class="s" x="24" y="94">plans, orders</text><text class="s" x="316" y="94" text-anchor="end">prices, private firms</text><rect class="d-gold" x="70" y="110" width="200" height="64" rx="12" stroke-width="2"/><text x="170" y="136" text-anchor="middle">Mixed economies</text><text class="s" x="170" y="156" text-anchor="middle">almost every country today</text><rect class="d-sage" x="8" y="196" width="324" height="94" rx="12" stroke-width="2"/><text x="170" y="220" text-anchor="middle">Custom and tradition</text><text class="s" x="170" y="240" text-anchor="middle">shape choices in every system:</text><text class="s" x="170" y="258" text-anchor="middle">family duties, shared land,</text><text class="s" x="170" y="276" text-anchor="middle">who does which work</text></svg>', alt:"A horizontal line with arrows at both ends. The left end is labeled government (plans, orders); the right end markets (prices, private firms). Between them, a box labeled mixed economies: almost every country today. Below, a wide box: custom and tradition shape choices in every system, such as family duties, shared land and who does which work.", cap:"A spectrum, not three boxes. Real economies sit somewhere between planning and markets, and custom shapes all of them."}
    ]},
    {h:"Traditional economies: custom decides", body:[
      "In a [[traditional-economy|traditional economy]], the three questions are answered mainly by custom. People do the work their families have done. Land is used and shared according to long-standing rules. Goods are often shared or exchanged as gifts, as well as sold.",
      "Traditional systems can be very good at keeping people safe through bad years. Sharing a catch of fish or a harvest spreads risk across a community. Their rules often protect forests, grazing land and water over many generations, as Elinor Ostrom’s research showed (Lesson 12).",
      "Their main limit is that change can be slow. New methods or new kinds of work may not fit the old rules. Today, few whole countries run on tradition alone. But traditional elements remain in many places: customary land rules, family farms that feed the family first, and sharing networks. They exist in villages and cities on every continent.",
      {tip:"Be careful with the word “traditional”. It describes how decisions are made, not how “modern” people are. Many communities combine customary rules, markets and smartphones."}
    ]},
    {h:"Command economies: a plan decides", body:[
      "In a [[command-economy|command economy]], the government answers the three questions. A central plan says what factories and farms should produce, how much, at what prices, and where the goods go. The government owns most land, factories and banks.",
      "The best-known example is the Soviet Union, which ran a series of five-year plans from 1928 until it ended in 1991. Central planning built heavy industry fast and gave people guaranteed jobs, cheap housing and free schools and health care. It also produced long lines, shortages of consumer goods, poor quality and slow innovation. Many planned economies, from Eastern Europe to China and Vietnam, moved toward markets from the late 1970s on, at different speeds and in different ways.",
      "The economist Friedrich Hayek gave an influential explanation of the problems, in 1945. The knowledge needed to run an economy, he argued, is spread among millions of people. A farmer knows her soil. A shop owner knows his customers. No planning office can collect all of it in time. Prices, he said, pass that knowledge along without anyone needing to know it all. This is often called the **knowledge problem**.",
      "Defenders of planning reply that markets also fail: they can leave people unemployed, ignore pollution and create large inequalities. Some argue that modern data and computers could make planning work better. The debate continues, in a milder form, in arguments about how much governments should plan today."
    ]},
    {h:"Market economies: prices decide", body:[
      "In a [[market-economy|market economy]], the three questions are answered mostly by the choices of households and private firms, buying and selling in markets. Prices rise when people want more of something than is available, and fall when there is too much. Firms make what they can sell at a profit.",
      "Adam Smith described how this can work without anyone being in charge. In *The Wealth of Nations* (1776), he wrote a famous sentence: “It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest.” *Benevolence* means kindness. Each trader serves others in order to earn a living. Smith used the image of an [[invisible-hand|“invisible hand”]] only once in that book, but it has become a common name for this idea.",
      {ex:"**Event:** A disease destroys much of the banana harvest in one region.\n\n**Step 1. Prices signal.** Banana prices rise in that region’s shops.\n**Step 2. Buyers respond.** Some people buy fewer bananas and more apples or mangoes.\n**Step 3. Sellers respond.** Traders bring bananas from other regions, where they now sell for more.\n**Step 4. Farmers respond.** Some farmers plant more bananas, or resistant varieties.\n\nNo planner ordered any of this. The price change spread the information and the incentive. Unit 10 looks at how prices form, step by step.", label:"Worked example: how a price coordinates choices"},
      "Markets have well-known weaknesses too. They can leave out people with little money. They can ignore harm to others, such as pollution. Some goods, like street lighting, are hard to sell in markets at all. Economists call these problems [[market-failure|market failures]]. Unit 10 studies them."
    ]},
    {h:"Mixed economies: the real world", body:[
      "Every real economy today is a [[mixed-economy|mixed economy]]. It combines markets with government plans, rules, services and some public ownership. In Units 1 to 4 you met [[capitalism]] and [[socialism]] as ideas. Real countries mix elements of both, in very different amounts.",
      {table:[["Example","Some market features","Some government features"],["Nordic countries","Private firms, open trade","High taxes, broad public services and welfare"],["United States","Mostly private firms and health insurance","Public schools, pensions, health programs for older and poorer people"],["China","Private firms, markets for most goods","Large state-owned firms and banks, state planning"],["Many African and Latin American countries","Markets, many small businesses","Public services, state firms in energy or mining"]]},
      "China’s official name for its system shows how mixed real economies can be. Since an amendment to its constitution in 1993, the constitution has said that the state practices a “socialist market economy”.",
      {h:"Your turn 1"},
      "For your own country, or one you know well, write three things decided mainly by markets and three decided mainly by government. Add one thing decided mainly by custom or family."
    ]},
    {h:"Why people disagree about the mix", body:[
      "**A note on Your turn 1.** Most people find that prices of food and clothes are set mainly in markets, while schools, roads, courts and money are mainly government matters. Care for children and older relatives is often decided by family custom.",
      "Debates about economic systems are mostly about the **mix**. How much should government tax and spend? Which services should be public? How tightly should markets be regulated? These debates involve positive questions, such as what a policy will do, and normative ones, such as how to weigh freedom, fairness and security (Lesson 9).",
      {ex:"**Claim:** “Country X is richer because it has freer markets.”\n\n**Step 1. Positive or normative?** Positive: it is about a cause.\n**Step 2. Check the evidence type.** Is it a comparison of countries? Other factors may differ: history, geography, education, institutions.\n**Step 3. Check how “freer” is measured.** Indexes of “economic freedom” exist, published by research groups. They differ in what they count, and critics say some reflect their authors’ values.\n**Step 4. Fair summary:** “Country X has freer markets by one index and is richer. Whether one causes the other needs more careful evidence.”", label:"Worked example: a claim about systems"},
      {warn:"No economic system is the “right” one in this primer. Each one answers the three questions differently, with different strengths and costs. Which mix is best is a question about values as well as evidence."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Some countries have pure free markets.","Every real economy is mixed. In every country, the government makes rules, runs some services and issues money."],["Command economies had no markets.","Many had informal or limited markets. Most moved toward markets from the late 1970s on."],["Traditional means backward.","It describes how decisions are made. Traditional rules can manage risk and shared land well."],["Markets need no rules.","Markets depend on rules: property, contracts, money, honest weights."],["Economists agree on the best system.","They disagree, partly about evidence and partly about values."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["traditional-economy","command-economy","market-economy","mixed-economy","invisible-hand","market-failure","capitalism","socialism"]}
    ]}
   ],
   try:[
    {id:"e2u13-l11-x1", after:1, type:"sort", q:"In each situation, who or what mainly decides?", buckets:["Custom","Government plan","Market prices"], items:[
      {t:"A village shares its fishing grounds by family turns set long ago", b:0, why:"Long-standing rules decide who fishes where: custom."},
      {t:"A ministry tells each steel factory how much to produce next year", b:1, why:"A central plan sets output: command."},
      {t:"A café raises the price of coffee because many customers want it", b:2, why:"A price change in response to demand: market."},
      {t:"The eldest son inherits the family farm because that is the custom", b:0, why:"Inheritance by custom: tradition."},
      {t:"A state office sets the price and amount of bread for every shop", b:1, why:"Prices and quantities set by the government: command."},
      {t:"Farmers plant more mangoes after mango prices rise", b:2, why:"Producers respond to prices: market."}
    ]},
    {id:"e2u13-l11-x2", after:3, type:"mcq", q:"What is the **knowledge problem** that Friedrich Hayek described in 1945?", options:[
      {t:"The knowledge needed to run an economy is spread among millions of people, so no planner can gather it all in time", ok:true, why:"Right. Hayek argued that prices pass this scattered knowledge along."},
      {t:"Most workers don’t have enough education", why:"Hayek’s point was about scattered, local knowledge, not schooling."},
      {t:"Governments keep economic data secret", why:"The problem exists even with open data, because much knowledge is local and changes fast."},
      {t:"Economists don’t understand markets", why:"Hayek’s argument was about planners’ information, not economists’ understanding."}
    ]},
    {id:"e2u13-l11-x3", after:4, type:"order", q:"A frost destroys much of one region’s coffee harvest. Put the market’s response in a likely order.", items:[
      {t:"Less coffee reaches shops in the region", why:"The frost first reduces the amount available."},
      {t:"Coffee prices rise", why:"With less coffee and the same buyers, prices go up."},
      {t:"Some buyers drink less coffee or switch to tea", why:"Higher prices lead buyers to cut back or switch."},
      {t:"Traders bring coffee from other regions where it now sells for less", why:"The higher price draws supplies from elsewhere."}
    ]},
    {id:"e2u13-l11-x4", after:5, type:"mcq", q:"Which description fits almost every economy in the world today?", options:[
      {t:"A mixed economy, with markets and also government rules and services", ok:true, why:"Right. Countries differ in the mix, but all combine both."},
      {t:"A pure market economy", why:"No country has zero government role: all have courts, money and public services."},
      {t:"A pure command economy", why:"Even countries with strong planning use markets for many goods."},
      {t:"A traditional economy", why:"Custom matters everywhere, but few whole countries run on tradition alone."}
    ]},
    {id:"e2u13-l11-x5", after:6, type:"spot", q:"Tap each sentence in this student summary that is **not fair or not accurate**.", ask:"not fair or not accurate", parts:[
      {t:"Every real economy mixes markets and government.", flag:false, why:"Accurate. This is the lesson’s main point."},
      " ",
      {t:"Planned economies built big factories fast, but shops often ran short of goods.", flag:false, why:"Accurate and balanced: it names a strength and a weakness."},
      " ",
      {t:"Traditional economies are backward and only exist in poor countries.", flag:true, why:"Not fair. “Traditional” describes how decisions are made. Customary rules exist in many places and can manage shared resources well."},
      " ",
      {t:"Markets can coordinate choices through prices, but they can also fail, for example with pollution.", flag:false, why:"Accurate and balanced."},
      " ",
      {t:"Economists have proved which system is best.", flag:true, why:"Not accurate. Economists disagree, and the best mix also depends on values."}
    ]},
    {id:"e2u13-l11-x6", after:6, type:"explain", q:"Explain how prices in a market economy help answer the question “what to produce?” without a central plan. Then give one reason why every country still adds government to its markets.", size:"3–5 sentences", prompt:"When people want more of something…", model:"When people want more of something than is available, its price rises. The higher price tells producers that the good is valued and gives them a reason to make more, while buyers cut back or switch. In this way, prices pass along information and incentives without anyone needing to know everything, which is Hayek’s point. But markets can fail, for example by ignoring pollution or leaving out people with little money, so every country adds rules, taxes and public services.", points:["Says that prices rise when demand exceeds supply", "Explains that prices signal producers and buyers", "Notes that no one needs all the information (knowledge problem)", "Gives a reason for government, such as pollution or fairness"]}
   ],
   apply:{
    intro:"These tasks help you see the mix of custom, government and markets around you.",
    tasks:[
     {t:"Map one day’s economy", how:[
       "List ten things you used or did today: food, travel, water, school or work, phone, health care.",
       "For each one, write who mainly decided how it was provided: markets, government, custom or family, or a mix.",
       "Count how many fell into each group."
     ], write:"Item… decided by… Totals: markets… government… custom… mix…"},
     {t:"Compare two countries fairly", how:[
       "Choose two countries you know something about, in different regions.",
       "For each, write two features that lean toward markets and two that lean toward government.",
       "Write one strength and one weakness that supporters and critics name for each country’s mix. Present both sides."
     ], write:"Country 1… market features… government features… strength… weakness… Country 2…"}
    ],
    proof:"Ten everyday things sorted by who mainly decides. A fair comparison of two countries’ mixes, with one strength and one weakness for each."
   },
   read:[
    {book:"osecon", where:"Chapter 1 “Welcome to Economics!”, section 1.4 “How To Organize Economies: An Overview of Economic Systems”", note:"Read it after this lesson. It describes traditional, command and market economies and the rules that markets need."},
    {book:"soc", where:"Chapter 18 “Work and the Economy”, section 18.1 “Economic Systems”", note:"A sociology view of capitalism, socialism and mixed economies."}
   ]
  },
  /* ===================== LESSON 12 · A short history of economic ideas ===================== */
  {id:"e2u13-l12", title:"A short history of economic ideas, and what comes next", minutes:90,
   hook:{q:"Which economist wrote that we get our dinner thanks to the butcher’s and the baker’s “regard to their own interest”, not their kindness?", options:["Adam Smith","Karl Marx","John Maynard Keynes","Elinor Ostrom"], answer:0, reveal:"**Adam Smith**, in *The Wealth of Nations* (1776). It is one of the most quoted lines in economics. But Smith also wrote a whole book about sympathy and moral feeling, and he argued for public education. Thinkers are often remembered by one idea. This lesson introduces eight economists fairly, with what they argued, the problems of their time, and what their critics say."},
   goals:[
     "Describe the main ideas of eight thinkers, from Adam Smith in 1776 to Elinor Ostrom in 1990",
     "Link each thinker’s ideas to the problems of their time",
     "Present each thinker fairly, with a main criticism, without treating any school as simply right",
     "Explain how this unit’s toolkit prepares you for Unit 10 on markets"
   ],
   learn:[
    {h:"Why the history of ideas matters", body:[
      {lead:"Economic ideas were written by people trying to solve the problems of their own time."},
      "Smith wrote as trade and factories were growing in 18th-century Britain. Marx wrote amid the poverty of early industrial cities. Keynes wrote during the mass unemployment of the 1930s. Sen and Ostrom asked questions about famine, poverty and shared resources that earlier economists had often left aside.",
      "Their ideas still shape debates today. When a politician calls for “free markets”, or for “the state to step in”, they are often using arguments these thinkers made first. Knowing where the ideas come from helps you hear them clearly and judge them fairly.",
      "Economic thinking is also much older than Smith, and it comes from many places. In the 14th century, the North African scholar Ibn Khaldun (1332–1406), born in Tunis, wrote the *Muqaddimah*, an introduction to his history of the world. He argued that a new dynasty collects large revenue from low tax rates, while an old dynasty raises its rates and collects less, because high taxes discourage work and trade. Some later economists, including Arthur Laffer, have pointed to this as an early form of the idea that very high tax rates can bring in less revenue. How high that point is remains debated. This lesson focuses on eight thinkers from the last 250 years.",
      {key:"Each school of economic thought answers some questions well and others less well. This lesson presents them fairly. It does not pick a winner."}
    ]},
    {h:"Adam Smith and David Ricardo: the classical economists", body:[
      "**Adam Smith** (1723–1790) was a Scottish philosopher. In *The Theory of Moral Sentiments* (1759) he wrote about sympathy and how people judge right and wrong. His second book, *An Inquiry into the Nature and Causes of the Wealth of Nations* (1776), is usually called *The Wealth of Nations*. In it, he argued that a nation’s wealth comes from what its people produce, not from the gold it holds. You have met two of his ideas: the division of labor (Lesson 7) and the way self-interested trade can serve others, the “invisible hand” (Lesson 11).",
      "Smith is often remembered as a simple supporter of free markets. That is only part of the picture. He warned that business owners often try to limit competition, and he saw important duties for government: defense, justice, and public works and education.",
      "**David Ricardo** (1772–1823) made a fortune as a London stockbroker, then turned to economics. His book *On the Principles of Political Economy and Taxation* (1817) set out comparative advantage (Lesson 7). He opposed the Corn Laws, which taxed imported grain in Britain.",
      "Smith, Ricardo and the thinkers around them are called the [[classical-economics|classical economists]]. They studied how markets, trade and growth work over the long run. Critics point out that the classical economists said little about long slumps with mass unemployment, and that their theories took the existing distribution of property for granted."
    ]},
    {h:"Karl Marx: a critique of capitalism", body:[
      "{{karl-marx|Karl Marx}} (1818–1883) was a German philosopher and economist whom you met in Units 1 to 4. With Friedrich Engels he wrote *The Communist Manifesto* (1848). His main economic work, *Capital*, appeared in its first volume in 1867.",
      "Marx argued that capitalism divides society into those who own the means of production, such as factories and land, and those who must sell their labor to live. In his view, owners make profit by paying workers less than the value their work creates. He also argued that capitalism moves through repeated crises, and that it would one day be replaced by a society without classes.",
      "Marx’s ideas inspired labor movements. In the 20th century, they also inspired governments that called themselves communist and ran command economies (Lesson 11). Critics point out that the revolutions he expected in rich industrial countries did not happen. They add that the planned economies that used his name had serious economic and political failures. Supporters reply that those states departed from his ideas. They argue that his analysis of inequality, power and crises still helps explain capitalism today."
    ]},
    {h:"Keynes and Hayek: the Great Depression and after", body:[
      "**John Maynard Keynes** (1883–1946) was a British economist. During the Great Depression of the 1930s, unemployment in many countries stayed very high for years. In *The General Theory of Employment, Interest and Money* (1936), Keynes argued that an economy can stay stuck with high unemployment when total spending is too low. In such times, he said, governments should spend more and borrow, to support demand. His ideas, known as [[keynesian-economics|Keynesian economics]], shaped policy in many countries after 1945. He also helped design the international money system agreed at Bretton Woods in 1944. A famous line of his, from 1923, makes a point about policy: “In the long run we are all dead.”",
      "**Friedrich Hayek** (1899–1992) was an Austrian-born economist who worked in London, then in the United States and later in Germany. He argued with Keynes in the 1930s about the causes of slumps. In *The Road to Serfdom* (1944) he warned that central planning could endanger political freedom. In “The Use of Knowledge in Society” (1945) he set out the knowledge problem you met in Lesson 11. He saw markets as a [[spontaneous-order|spontaneous order]]: a pattern that no one designed, which emerges from many people’s choices. He shared the Nobel prize in economics in 1974.",
      "Critics of Keynes argue that government borrowing can pile up debt, and that spending in slumps is hard to stop in good times. Critics of Hayek argue that he underrated market failures. They also say that planning did not lead to loss of freedom in democracies with large welfare states. Unit 12 returns to the debate about government spending."
    ]},
    {h:"Milton Friedman: money and markets", body:[
      "**Milton Friedman** (1912–2006) was an American economist at the University of Chicago. With Anna Schwartz he wrote *A Monetary History of the United States, 1867–1960* (1963). They argued that the US central bank let the amount of money in the economy shrink sharply in the early 1930s, which made the Great Depression much worse.",
      "Friedman argued that rising prices in general, or inflation, come mainly from too much money being created. This view, known as [[monetarism]], gained influence in the 1970s and 1980s, when many countries had high inflation. In *Capitalism and Freedom* (1962) he argued for a smaller role for government. He received the Nobel prize in economics in 1976. You also met his 1953 view on models in Lesson 9.",
      "Critics argue that the link between the amount of money and inflation became much weaker from the 1980s on, so central banks stopped targeting money growth. Others criticize his support for markets in areas such as health and education. Unit 12 explains how central banks work today."
    ]},
    {h:"Amartya Sen and Elinor Ostrom: widening the questions", body:[
      "{{amartya-sen|Amartya Sen}} (born 1933, in India) asked what poverty and well-being really mean. As a boy he saw the Bengal famine of 1943. In *Poverty and Famines* (1981) he argued that famines can happen even when there is enough food overall. They happen when some groups lose the means to get food, for example when their wages collapse. In *Development as Freedom* (1999) he argued that development should be judged by people’s real freedoms, or [[capability|capabilities]], as well as by income. He received the Nobel prize in economics in 1998 “for his contributions to welfare economics”.",
      "{{elinor-ostrom|Elinor Ostrom}} (1933–2012) was an American political scientist. In a well-known essay of 1968, Garrett Hardin argued that land or fish open to everyone will be overused. Each user gains from taking a little more. He called this the [[tragedy-of-the-commons|tragedy of the commons]]. Ostrom studied real cases around the world, from mountain meadows and forests in Switzerland and Japan to irrigation systems in Spain and the Philippines. In *Governing the Commons* (1990) she showed that many communities manage shared resources well for centuries, with their own rules. Successful rules often include clear boundaries, monitoring by the users themselves, and penalties that start small. In 2009 she became the first woman to receive the Nobel prize in economics, “for her analysis of economic governance, especially the commons”.",
      {fig:'<svg viewBox="0 0 340 400"><path class="d-ink" d="M60 20L60 388" fill="none" stroke-width="2.5"/><circle class="d-inkf" cx="60" cy="34" r="6"/><text x="74" y="30">1776 Adam Smith</text><text class="s" x="74" y="46">division of labor, markets</text><circle class="d-inkf" cx="60" cy="78" r="6"/><text x="74" y="74">1817 David Ricardo</text><text class="s" x="74" y="90">comparative advantage</text><circle class="d-inkf" cx="60" cy="122" r="6"/><text x="74" y="118">1867 Karl Marx</text><text class="s" x="74" y="134">critique of capitalism</text><circle class="d-inkf" cx="60" cy="166" r="6"/><text x="74" y="162">1936 John Maynard Keynes</text><text class="s" x="74" y="178">spending and slumps</text><circle class="d-inkf" cx="60" cy="210" r="6"/><text x="74" y="206">1944–45 Friedrich Hayek</text><text class="s" x="74" y="222">knowledge and prices</text><circle class="d-inkf" cx="60" cy="254" r="6"/><text x="74" y="250">1962–63 Milton Friedman</text><text class="s" x="74" y="266">money and inflation</text><circle class="d-inkf" cx="60" cy="298" r="6"/><text x="74" y="294">1981–99 Amartya Sen</text><text class="s" x="74" y="310">famines, capabilities</text><circle class="d-inkf" cx="60" cy="342" r="6"/><text x="74" y="338">1990 Elinor Ostrom</text><text class="s" x="74" y="354">governing the commons</text><text class="s" x="74" y="384">Years of key works</text></svg>', alt:"A vertical timeline of key works. Adam Smith in 1776: division of labor and markets. David Ricardo in 1817: comparative advantage. Karl Marx in 1867: a critique of capitalism. John Maynard Keynes in 1936: spending and slumps. Friedrich Hayek in 1944 and 1945: knowledge and prices. Milton Friedman in 1962 and 1963: money and inflation. Amartya Sen from 1981 to 1999: famines and capabilities. Elinor Ostrom in 1990: governing the commons.", cap:"Eight thinkers and the years of their key works. Each answered questions of their own time."}
    ]},
    {h:"Many voices, no single winner", body:[
      "These eight are only a small part of the story. Economists from every region have shaped the field. Examples include the Argentine economist {{raul-prebisch|Raúl Prebisch}} on trade and development, the Caribbean economist W. Arthur Lewis on how poorer economies grow, and the many researchers working today in universities and central banks on every continent. International Studies, Unit 15 meets several of them.",
      {table:[["Thinker","Main worry","Main answer"],["Smith","How do nations grow rich?","Division of labor, trade and competition, with a role for government"],["Marx","Why are workers poor in rich economies?","Capitalism exploits workers and will be replaced"],["Keynes","Why can unemployment last for years?","Too little total spending; government can help"],["Hayek","Can planners run an economy?","No: knowledge is spread out; prices coordinate it"],["Friedman","What causes inflation?","Mainly too much money; keep government limited"],["Sen","What is poverty really?","A lack of real freedoms, as well as of income"],["Ostrom","Must shared resources be ruined?","No: communities can govern them with good rules"]]},
      {ex:"**Statement:** “Keynes proved that governments should always spend more.”\n\n**Step 1. What did the thinker argue?** Keynes argued for more spending when an economy is stuck with high unemployment, not always.\n**Step 2. Is the claim positive or normative?** “Should” makes it normative, so “proved” is the wrong word.\n**Step 3. What do critics say?** Debt can pile up, and spending is hard to stop in good times.\n**Step 4. Fair version:** “Keynes argued that in deep slumps, governments should support spending. Others disagree about when and how much.”", label:"Worked example: summarizing a thinker fairly"},
      {h:"Your turn"},
      "Choose one thinker from this lesson. In your notes, write their main idea in one sentence, the problem of their time that it answered, and one criticism. Then write one sentence that a supporter might say in reply."
    ]},
    {h:"What comes next: Unit 10, markets", body:[
      "**A note on Your turn.** A good answer is short and fair. For example: “Ostrom showed that communities can manage shared resources with their own rules. She answered the fear that commons are always overused. Critics note that her cases worked best in small, stable groups. A supporter might reply that her design principles have since been used in larger systems too.”",
      "You now have the economist’s toolkit. Scarcity makes every choice a trade-off. Opportunity cost names what you give up. Marginal thinking asks about the next step. Incentives predict how people respond. Discounting compares now and later. Comparative advantage explains trade, and the PPF shows a society’s choices. Models, evidence and the positive–normative distinction help you think clearly about all of it.",
      "Unit 10 puts these tools to work in **markets**. You will see how demand and supply set prices, why a frost or a new tax changes them, and what happens when governments set prices by law. Then come firms and competition, wages, and the cases where markets fail: pollution, public goods, missing information. You will also meet behavioral economics, which studies how real choices differ from the models in this unit."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Adam Smith said governments should do nothing.","He saw duties for government, including defense, justice, public works and education."],["Keynes wanted governments to spend more at all times.","He argued for spending to support demand in slumps with high unemployment."],["One school of economics has been proved right.","Schools answer different questions and disagree about evidence and values."],["The history of economics is only about Europe and the United States.","Thinkers from every region have shaped it, and research happens on every continent."],["Shared resources are always ruined.","Ostrom found many communities that manage commons well over long periods."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["classical-economics","keynesian-economics","monetarism","spontaneous-order","capability","tragedy-of-the-commons"]}
    ]}
   ],
   try:[
    {id:"e2u13-l12-x1", after:1, type:"mcq", q:"Which statement about Adam Smith is **accurate**?", options:[
      {t:"He described the division of labor and also saw duties for government, such as justice and education", ok:true, why:"Right. Smith supported markets and competition, and also gave government important roles."},
      {t:"He argued that governments should do nothing at all", why:"Smith named duties for government: defense, justice, public works and education."},
      {t:"He wrote *Capital* in 1867", why:"*Capital* was Karl Marx’s work. Smith’s main economic work was *The Wealth of Nations* (1776)."},
      {t:"He invented comparative advantage in 1817", why:"That was David Ricardo, in 1817."}
    ]},
    {id:"e2u13-l12-x2", after:5, type:"match", q:"Match each thinker to their main work and year.", pairs:[
      ["Adam Smith","*The Wealth of Nations* (1776)","Smith’s book opened with the pin factory."],
      ["Karl Marx","*Capital*, volume 1 (1867)","Marx’s main economic analysis of capitalism."],
      ["John Maynard Keynes","*The General Theory of Employment, Interest and Money* (1936)","Written during the Great Depression."],
      ["Friedrich Hayek","*The Road to Serfdom* (1944)","A warning that central planning could endanger freedom."],
      ["Elinor Ostrom","*Governing the Commons* (1990)","Her study of how communities manage shared resources."]
    ]},
    {id:"e2u13-l12-x3", after:5, type:"sort", q:"Which thinker’s view does each statement best fit?", buckets:["Keynes","Hayek","Friedman"], items:[
      {t:"In a deep slump, governments should spend more to support demand.", b:0, why:"This is Keynes’s main policy argument from the 1930s."},
      {t:"No planning office can gather the knowledge that prices pass along.", b:1, why:"This is Hayek’s knowledge problem (1945)."},
      {t:"Inflation comes mainly from creating too much money.", b:2, why:"This is the core of Friedman’s monetarism."},
      {t:"Markets are an order that no one designed.", b:1, why:"Hayek called this a spontaneous order."},
      {t:"The central bank made the Great Depression worse by letting money shrink.", b:2, why:"Friedman and Schwartz argued this in 1963."}
    ]},
    {id:"e2u13-l12-x4", after:5, type:"mcq", q:"What did Amartya Sen argue about famines in *Poverty and Famines* (1981)?", options:[
      {t:"Famines can happen even when there is enough food overall, because some groups lose the means to get it", ok:true, why:"Right. Sen showed that a collapse in some people’s wages or entitlements can cause famine without a fall in total food."},
      {t:"Famines are always caused by bad weather alone", why:"Sen argued that weather is not the whole story; people’s ability to get food matters."},
      {t:"Famines are caused by too much money", why:"That is not Sen’s argument. He focused on people’s means to obtain food."},
      {t:"Famines can’t happen in modern economies", why:"Sen studied modern famines, such as Bengal in 1943."}
    ]},
    {id:"e2u13-l12-x5", after:6, type:"spot", q:"Tap each sentence in this quiz answer that is **unfair or inaccurate**.", ask:"unfair or inaccurate", parts:[
      {t:"Ostrom showed that communities can govern shared resources with their own rules.", flag:false, why:"Accurate. This is her main finding in *Governing the Commons* (1990)."},
      " ",
      {t:"Marx’s critics are all wrong, so his predictions came true.", flag:true, why:"Not fair or accurate. The revolutions he expected in rich industrial countries did not happen; supporters and critics debate what that means."},
      " ",
      {t:"Ricardo set out comparative advantage in 1817.", flag:false, why:"Accurate."},
      " ",
      {t:"Keynes proved that governments must always spend more.", flag:true, why:"Inaccurate. He argued for more spending in slumps, and “must” is a normative claim that can’t be proved."},
      " ",
      {t:"Friedman argued that inflation comes mainly from too much money.", flag:false, why:"Accurate summary of monetarism."}
    ]},
    {id:"e2u13-l12-x6", after:7, type:"explain", q:"Choose either Keynes and Hayek, or Smith and Marx. Explain what each one argued, what problem each was responding to, and why it is fair to present both rather than call one of them right.", size:"4–6 sentences", prompt:"Keynes argued… Hayek argued…", model:"Keynes was responding to the mass unemployment of the Great Depression. He argued that total spending can stay too low and that governments should spend more in slumps. Hayek worried about planners’ power and information. He argued that knowledge is spread among millions of people, so prices coordinate an economy better than a plan, and that central planning could threaten freedom. Each saw a real problem: long slumps on one side, the limits of planning on the other. Their disagreement is partly about evidence and partly about values, such as freedom and security, so it is fairer to present both.", points:["States the first thinker’s main argument and the problem behind it", "States the second thinker’s main argument and the problem behind it", "Notes a strength or a criticism of each", "Explains that the disagreement involves values as well as evidence"]}
   ],
   apply:{
    intro:"These tasks connect the history of ideas to what you read and hear today.",
    tasks:[
     {t:"Spot an old idea in a new debate", how:[
       "Find a recent news story or speech about the economy: taxes, prices, jobs, trade, government spending.",
       "Write which thinker from this lesson the argument sounds closest to, and why.",
       "Write one point that a thinker from a different school might make in reply."
     ], write:"Story… sounds like… because… reply from another school…"},
     {t:"Write a fair profile", how:[
       "Choose one thinker. Read their Codex entry or an encyclopedia article about them.",
       "Write five sentences: who they were, when they lived, their main idea, one criticism, and one reply from supporters.",
       "Check that each sentence could be accepted by both a supporter and a critic as a fair description."
     ], write:"Who… when… main idea… criticism… reply…"},
     {t:"Look back and look ahead", how:[
       "Look at the economic question you wrote down in Lesson 1.",
       "Write which tools from this unit help with it. Look back at the list of tools in the last part of this lesson.",
       "Write what you still need to know. Keep the note for Units 10 to 12."
     ], write:"My question… tools that help… what I still need to know…"}
    ],
    proof:"One current debate linked to a thinker, with a reply from another school. A five-sentence fair profile of one thinker. Your Lesson 1 question with the tools that help answer it."
   },
   read:[
    {book:"osecon", where:"Chapter 1 “Welcome to Economics!”, section 1.1 “What Is Economics, and Why Is It Important?”, and Chapter 25 “The Keynesian Perspective”, section 25.1 “Aggregate Demand in Keynesian Analysis”", note:"Background reading: the book has no chapter on the history of ideas. Section 1.1 discusses Adam Smith, and section 25.1 introduces Keynes’s view. Chapter 26 “The Neoclassical Perspective” gives the other side."},
    {book:"soc", where:"Chapter 1 “An Introduction to Sociology”, section 1.2 “The History of Sociology”", note:"For Marx as a founder of sociology, and how sociologists use his ideas."}
   ]
  }
  ],
  checkpoint:["e2u13-q02","e2u13-q09","e2u13-q15","e2u13-q21","e2u13-q27","e2u13-q33","e2u13-q39","e2u13-q45","e2u13-q51","e2u13-q57","e2u13-q63","e2u13-q69"],
  cpBank:[
   {id:"e2u13-cp01", lesson:"e2u13-l1", level:1, q:"A news site has two sections: one on why a single airline raised its fares, and one on why a whole country’s output shrank. Which branches of economics do they belong to?", options:[
     {t:"Both are macroeconomics, because airlines are big", why:"Size of the firm doesn’t decide the branch. One firm’s prices are a micro topic."},
     {t:"Airline fares: microeconomics. National output: macroeconomics", ok:true, why:"Right. One firm and one market is micro; the whole economy’s output is macro."},
     {t:"Airline fares: macroeconomics. National output: microeconomics", why:"This is reversed. Micro studies single firms and markets; macro studies the whole economy."},
     {t:"Neither, because economics is only about money", why:"Both stories are about choices under scarcity, and both are economic topics."}]},
   {id:"e2u13-cp02", lesson:"e2u13-l2", level:2, q:"Wei has 2,000 yen to spend on notebooks at 200 yen and pens at 100 yen. He buys 6 notebooks. What is the most pens he can still buy, and what does each extra notebook cost him in pens?", options:[
     {t:"8 pens; each notebook costs 2 pens", ok:true, why:"Right. 6 × 200 = 1,200 yen, leaving 800 yen: 800 ÷ 100 = 8 pens. A notebook is 200 yen, the price of 2 pens."},
     {t:"14 pens; each notebook costs 2 pens", why:"14 pens would cost 1,400 yen, more than the 800 yen left after the notebooks."},
     {t:"8 pens; each notebook costs half a pen", why:"The number of pens is right, but the cost is reversed: one notebook costs 2 pens, not half a pen."},
     {t:"20 pens; notebooks cost nothing in pens", why:"20 pens uses the whole 2,000 yen and leaves nothing for notebooks. Every notebook costs pens."}]},
   {id:"e2u13-cp03", lesson:"e2u13-l3", level:2, q:"Nia could spend Saturday (a) working at a market stall for 7,000 naira, (b) at a free community festival, or (c) at home studying. She ranks the festival first and studying second, and she values the study more than 7,000 naira. What is the opportunity cost of going to the festival?", options:[
     {t:"The 7,000 naira from the stall", why:"The stall is her third choice. She would have studied instead, so the stall isn’t her next best option."},
     {t:"Nothing, since the festival is free", why:"Free entry doesn’t make the day free. She gives up her next best use of it."},
     {t:"The 7,000 naira plus the study time", why:"She could only have done one other thing that day. Only the next best counts."},
     {t:"The day of study she gives up", ok:true, why:"Right. Studying is her second choice, so it is the opportunity cost of the festival."}]},
   {id:"e2u13-cp04", lesson:"e2u13-l4", level:3, q:"A clinic has paid 300,000 pesos for a machine that can’t be resold. Each extra hour of use costs 4,000 pesos in staff and power, and brings in 5,000 pesos at first, falling by 500 pesos per extra hour after that. Should the 300,000 pesos affect how many hours a day it runs the machine?", options:[
     {t:"Yes: it should run the machine as long as possible to earn back the 300,000", why:"The 300,000 is sunk. Running past the point where an hour brings in less than 4,000 only adds losses."},
     {t:"No: it is sunk; run hours while each brings in at least 4,000, which is 3 hours", ok:true, why:"Right. Hours bring 5,000, 4,500, 4,000, then 3,500. The first three cover their 4,000 cost; the fourth doesn’t."},
     {t:"No: it should never run the machine, because it already lost money", why:"Past spending doesn’t make future hours unprofitable. The first hours still bring in more than they cost."},
     {t:"Yes: it should divide the 300,000 by the hours run and add that share to each hour’s cost", why:"Spreading a sunk cost over hours mixes the past into a forward-looking choice. Only the 4,000 per hour matters."}]},
   {id:"e2u13-cp05", lesson:"e2u13-l5", level:2, q:"A software company pays programmers a bonus for each bug they fix. Soon the number of bugs found and fixed rises sharply, but the product isn’t better. What is the most likely explanation?", options:[
     {t:"Programmers stopped responding to incentives once the bonus became normal", why:"They responded strongly: bug fixes rose. The incentive pointed them at the wrong target."},
     {t:"The product was already perfect", why:"Nothing suggests this. The rise in fixes without better quality points to the reward design."},
     {t:"The bonus rewards a count, which people can raise without better work", ok:true, why:"Right. A reward tied to an easy count can be gamed, like rat tails in Hanoi."},
     {t:"Bonuses always make work worse", why:"Many bonuses work. This one rewarded a measure that people could raise without reaching the goal."}]},
   {id:"e2u13-cp06", lesson:"e2u13-l6", level:1, q:"Leila is promised 2,000 euros in one year. Which change would make its present value **smaller**?", options:[
     {t:"A higher discount rate", ok:true, why:"Right. A higher rate means each future euro is discounted more, so the present value falls."},
     {t:"A lower discount rate", why:"A lower rate gives the future payment more weight, so its present value rises."},
     {t:"Receiving the money sooner", why:"Sooner money is discounted less, so its present value rises."},
     {t:"Being more certain the money will be paid", why:"More certainty makes the payment more valuable today, not less."}]},
   {id:"e2u13-cp07", lesson:"e2u13-l7", level:3, q:"Island A can make 40 nets or 20 canoes with all its workers. Island B can make 30 nets or 10 canoes. Each island’s frontier is a straight line. If they specialize by comparative advantage, which island should make canoes, and why?", options:[
     {t:"Island B, because it makes fewer of both and needs the work", why:"Having less output overall doesn’t decide specialization. Compare opportunity costs."},
     {t:"Island A, because a canoe costs it 2 nets, while it costs Island B 3 nets", ok:true, why:"Right. A: 40 ÷ 20 = 2 nets per canoe. B: 30 ÷ 10 = 3 nets. A’s cost is lower, so A makes canoes and B makes nets."},
     {t:"Island A, because it has an absolute advantage in canoes", why:"A does make more canoes. But who should make what depends on what each island gives up, not on who makes more."},
     {t:"Neither: when one island is better at both goods, specializing and trading can’t help", why:"Their opportunity costs differ, so both can gain by specializing."}]},
   {id:"e2u13-cp08", lesson:"e2u13-l8", level:2, q:"A country’s PPF shows that moving from 100 to 110 tonnes of steel costs 5 tonnes of rice, but moving from 200 to 210 tonnes of steel costs 40 tonnes of rice. What best explains the difference?", options:[
     {t:"The country is inside its frontier at 200 tonnes", why:"Points on the frontier are compared here; being inside would mean less, not more, cost."},
     {t:"Rice prices rose in world markets", why:"The PPF is about what can be produced, not about prices."},
     {t:"Increasing opportunity cost: the resources moved last suit rice best", ok:true, why:"Right. As steel output grows, the resources moved are better and better at rice, so each tonne of steel costs more rice."},
     {t:"Steel and rice are made by exactly the same resources", why:"If resources were equally suited, the cost would stay the same and the frontier would be straight."}]},
   {id:"e2u13-cp09", lesson:"e2u13-l9", level:1, q:"Which of these is a **positive** statement?", options:[
     {t:"Taxes on sugary drinks are unfair to families with low incomes.", why:"“Unfair” is a value judgment, so this is normative."},
     {t:"The city ought to build more bike lanes.", why:"“Ought to” signals a normative statement."},
     {t:"It would be better to spend less on roads.", why:"“Better” depends on values, so this is normative."},
     {t:"After the tax, sales of sugary drinks fell by a fifth.", ok:true, why:"Right. It is a claim about what happened, which data can check."}]},
   {id:"e2u13-cp10", lesson:"e2u13-l10", level:3, q:"A minister says: “Towns that gave small grants to new shops now have lower unemployment, which proves the grants work, so every town should copy them.” Which response fits both Lesson 9 and Lesson 10?", options:[
     {t:"The claim is correct, because a correlation shows cause when the numbers are large", why:"Large numbers don’t remove third factors or reverse causality."},
     {t:"“Should copy” is a value judgment, and the evidence is a correlation; towns that chose grants may differ in other ways", ok:true, why:"Right. The policy advice is normative, and the evidence needs a fair comparison to show cause."},
     {t:"Nothing can be learned, because unemployment data are always wrong", why:"Data have limits, but they can still be used carefully with a good comparison."},
     {t:"The only problem is that the minister used the word “proves”; the rest is fine", why:"The bigger problems are the missing comparison group and the jump to a value judgment."}]},
   {id:"e2u13-cp11", lesson:"e2u13-l11", level:2, q:"A government fixes the price of cooking oil below what buyers would pay, and orders factories to produce a set amount. Soon some shops have none while others have too much. Which idea from this unit best explains this?", options:[
     {t:"Comparative advantage between the factories", why:"Comparative advantage explains who should make what in trade. It doesn’t explain oil missing in some shops and piling up in others."},
     {t:"Diminishing marginal utility of cooking oil", why:"That is about each buyer’s satisfaction, not about why supplies reach the wrong places."},
     {t:"Sunk costs in the factories", why:"Past spending on factories doesn’t explain the mismatch between shops."},
     {t:"Hayek’s knowledge problem: without prices that move, local needs aren’t passed along", ok:true, why:"Right. Fixed prices and fixed orders can’t react to changing local needs."}]},
   {id:"e2u13-cp12", lesson:"e2u13-l12", level:3, q:"A town council debates two plans for a shared forest. Plan 1: sell it to a private firm, “because shared land is always ruined”. Plan 2: let residents keep managing it with their own rules, which have worked for 80 years. Which thinker’s findings most directly question the reason given for Plan 1, and what should the council still check?", options:[
     {t:"Ostrom’s; it should still check whether the community’s rules include things like clear boundaries and monitoring", ok:true, why:"Right. Ostrom found many long-lasting community commons. Her research also shows what makes such rules work."},
     {t:"Keynes’s; it should check whether the town is in a recession", why:"Keynes studied total spending and slumps, not how forests are governed."},
     {t:"Friedman’s; it should check how fast money is growing", why:"Money growth and inflation don’t bear on how to manage a shared forest."},
     {t:"Ricardo’s; it should check which town has a comparative advantage in wood", why:"Ricardo’s idea is about who should make what for trade. It says nothing about shared land."}]}
  ],
  codex:[
   {id:"scarcity-and-choice", title:"Scarcity, choice and opportunity cost", aka:["scarcity","trade-off","opportunity cost","budget constraint","sunk cost","factors of production","microeconomics","macroeconomics"], tags:["economics","foundations"],
    summary:"Why every choice has a cost: scarce resources, trade-offs, opportunity cost and the costs that shouldn’t count.",
    levels:{
     starter:[
      "**Economics** studies how people make choices when resources are scarce. **Scarcity** means that wants are larger than the means to meet them. It is not the same as poverty. A rich person still has only 24 hours in a day.",
      "Because of scarcity, every choice involves a **trade-off**: more of one thing means less of another. The real cost of a choice is its **opportunity cost**, the best alternative you give up. A free concert ticket still costs you the evening you could have spent working or resting.",
      "Economics has two branches. **Microeconomics** studies single households, firms and markets. **Macroeconomics** studies the whole economy: total output, prices in general, jobs and growth.",
      {key:"Scarcity forces choices, and every choice has an opportunity cost."}
     ],
     builder:[
      "Economists group resources into four **factors of production**: land (natural resources), labor (human work), capital (tools, machines and buildings) and entrepreneurship (organizing the others and taking risks). Some textbooks list only the first three.",
      "A **budget constraint** shows scarcity for one person. With 600 rupees, tea at 20 and bus rides at 40, the choices run from 30 cups and no rides to 15 rides and no tea. Each ride costs 2 cups: that is its opportunity cost.",
      {table:[["Count it?","Example (one year of study)"],["Yes: paid only because of the choice","Fees, books"],["Yes: income given up","Wages from the job you leave"],["No: paid either way","Rent and food"],["No: already paid and unrecoverable","A non-refundable deposit (sunk cost)"]]},
      "A **sunk cost** is already paid and can’t be recovered. It should not change a decision about the future. The forward-looking question is whether the remaining benefits exceed the remaining costs.",
      "Every society must answer three questions: what to produce, how, and for whom. Custom, plans and markets answer them in different mixes.",
      "**How to use it.** Before any choice, name the next best alternative, count the time as well as the money, and leave out costs you would pay either way. This short routine catches most mistakes about costs."
     ],
     pro:[
      "Lionel Robbins’s 1932 *Essay on the Nature and Significance of Economic Science* defined economics as the study of behavior as a relationship between ends and scarce means with alternative uses. The definition made economics a study of choice in general, rather than of wealth or money. Critics have argued that it is too broad, and that it leaves out power, institutions and history. Sociologists and political economists often prefer definitions that start from how societies provision themselves.",
      "Opportunity cost is easy to state and hard to measure. The next best alternative may be uncertain, or valued differently by different people. Time costs vary with circumstances: an hour costs more for someone with many offers of paid work. In cost-benefit analysis of public projects, analysts try to value forgone alternatives with “shadow prices”, which involve judgment.",
      "The sunk-cost rule is normative advice for clear decisions. Behavioral research finds that people often keep investing because of past spending (the sunk-cost fallacy). Some argue that this can sometimes protect reputations or commitments. Unit 10 meets behavioral economics.",
      "Scarcity is different from a shortage. A shortage is a gap between the amount people want to buy and the amount for sale at a given price. It can disappear when prices or supply change. Scarcity can’t."
     ]
    },
    related:["thinking-at-the-margin","economic-models-and-evidence","economic-systems"],
    read:[{book:"osecon", where:"Chapter 1, section 1.1 “What Is Economics, and Why Is It Important?”, and Chapter 2, section 2.1 “How Individuals Make Choices Based on Their Budget Constraint”"}],
    sources:[{t:"OpenStax, Principles of Economics 3e: 1.1 What Is Economics, and Why Is It Important?", url:"https://openstax.org/books/principles-economics-3e/pages/1-1-what-is-economics-and-why-is-it-important"},{t:"OpenStax, Principles of Economics 3e: 2.1 How Individuals Make Choices Based on Their Budget Constraint", url:"https://openstax.org/books/principles-economics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint"}],
    checked:"2026-12"},
   {id:"thinking-at-the-margin", title:"Thinking at the margin", aka:["marginal analysis","marginal benefit","marginal cost","diminishing marginal utility","diminishing returns","water–diamond paradox","marginal revolution"], tags:["economics","foundations"],
    summary:"Deciding about the next small step by comparing its extra benefit with its extra cost.",
    levels:{
     starter:[
      "Most choices are not all or nothing. They are about **one more** or **one less**: one more hour of study, one more worker, one more bus on a route. Economists call the next step “the margin”.",
      "**Thinking at the margin** means comparing the **marginal benefit** (what one more unit adds) with the **marginal cost** (what it costs). Keep going while the extra benefit is at least the extra cost. Stop when the extra cost is bigger.",
      "This explains an old puzzle. Water is essential and diamonds are not, yet diamonds cost more. Where water is plentiful, one more glass adds little, so it is cheap. Diamonds are rare, so one more is valued highly.",
      {key:"Decide about the next unit, not the total. Compare what it adds with what it costs."}
     ],
     builder:[
      "Two patterns explain why marginal benefits usually fall. **Diminishing marginal utility**: each extra unit of a good gives less extra satisfaction (the fourth glass of water). The **law of diminishing returns**: adding more of one input to fixed amounts of others adds less and less output (more fertilizer on one field).",
      {ex:"A café can stay open extra hours. Each hour costs 40,000 pesos. The hours would bring in 90,000, 60,000, 35,000 and 20,000. Open for the first two (both above 40,000). Stop before the third (35,000 is less than 40,000).", label:"Example"},
      "Marginal and average figures can point in different directions. Four bags of fertilizer may add 225 kg each **on average** while the fourth bag adds only 50 kg. For the decision about the fourth bag, the marginal figure is the right one.",
      "Sunk costs never affect the margin, because they don’t change with the next step.",
      "**How to use it.** Write the next step in plain words (one more hour, one more batch, one more worker). Estimate what it adds and what it costs, including time. If the answer is close, remember that both numbers are estimates, and small errors can change the decision.",
      "Marginal thinking also explains why people spread their spending. Because each extra unit of one good adds less, it usually pays to buy some of many goods rather than a lot of one."
     ],
     pro:[
      "Adam Smith described the water–diamond contrast in *The Wealth of Nations* (1776): “Nothing is more useful than water: but it will purchase scarce anything.” Theories of value based on the marginal unit were developed independently in the early 1870s by William Stanley Jevons, Carl Menger and Léon Walras, a shift historians call the marginal revolution. It led to the “neoclassical” economics taught in most textbooks today.",
      "In competitive markets, firms produce where price equals marginal cost, and consumers buy until the marginal benefit equals the price. Unit 10 develops this with supply and demand. In public policy, “marginal” thinking appears as cost-benefit analysis of the next project, and as the idea that a tax should be judged by its effect on the next unit of work or spending.",
      "Critics note that marginal analysis works best for small, smooth changes. Big, lumpy choices (migrating, building a dam) don’t fit as neatly, and real decisions often follow habits or rules of thumb. Behavioral economics studies these departures.",
      "Measurement is another limit. Firms rarely know their exact marginal cost or marginal revenue. In practice they test small changes, such as one extra opening hour for a month, and watch what happens. Economists see this trial and error as marginal thinking done with real data."
     ]
    },
    related:["scarcity-and-choice","adam-smith","economic-models-and-evidence"],
    read:[{book:"osecon", where:"Chapter 2, section 2.1 (“Marginal Decision-Making and Diminishing Marginal Utility”) and Chapter 6, section 6.1 “Consumption Choices”"}],
    sources:[{t:"OpenStax, Principles of Economics 3e: 2.1 How Individuals Make Choices Based on Their Budget Constraint", url:"https://openstax.org/books/principles-economics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint"},{t:"Adam Smith, The Wealth of Nations, Book I, Chapter 4 (open edition, Toronto Metropolitan University Pressbooks)", url:"https://pressbooks.library.torontomu.ca/wealthofnations/chapter/4/"}],
    checked:"2026-12"},
   {id:"incentives-in-economics", title:"Incentives and how they backfire", aka:["incentive","perverse incentive","unintended consequences","cobra effect","Goodhart’s law","crowding out"], tags:["economics","policy","behavior"],
    summary:"People respond to changes in costs and benefits, sometimes in ways the designers of a rule never intended.",
    levels:{
     starter:[
      "An **incentive** is anything that makes a choice more or less attractive. A discount, a fine, a bonus, praise from neighbors or a sense of duty can all change what people do.",
      "Economists see “people respond to incentives” as one of their most useful ideas. But people respond with **every** option they have. A rule can cause **unintended consequences**, and a reward tied to the wrong thing becomes a **perverse incentive**.",
      "In Hanoi in 1902, the colonial government paid for each rat tail brought in. Investigators later found people breeding rats outside the city to collect the reward. The reward paid for tails, not for fewer rats.",
      {key:"Before a rule starts, ask how people could get the reward, or avoid the penalty, without reaching the goal."}
     ],
     builder:[
      {table:[["Case","What happened","Lesson"],["Hanoi rat tails, 1902","Rat farming for tails (Vann)","Pay for the goal, not an easy sign of it"],["Israeli day-care fine (Gneezy and Rustichini, 2000)","Late pickups rose, and stayed high when the fine ended","A small fine can become a price and push out duty"],["Mexico City Hoy No Circula, from 1989","No evidence of cleaner air (Davis, 2008); evidence of extra, older cars","People find ways around a rule"]]},
      "A checklist for any new incentive: What exactly is rewarded? What is the cheapest way to get the reward? Could money push out an existing duty or habit? Who can respond and who can’t? Can it be tested small first?",
      "Incentives often work as planned, for example deposits on bottles or lower fares at quiet times. The point is to think through all likely responses.",
      "**Three kinds of incentive.** Money incentives change a price, a wage, a fine or a reward. Social incentives change how others see you, such as public praise. Moral incentives change how you see yourself, such as a sense of duty. A rule can use more than one, and adding a money incentive can weaken a moral one that was already working."
     ],
     pro:[
      "When a measure becomes a target, it tends to stop being a good measure: Goodhart’s law, named after the economist Charles Goodhart. It applies to test scores, hospital waiting times and sales targets. Common fixes are to measure several things, audit a sample by hand, and change targets over time.",
      "The day-care result is a classic example of “crowding out”: an external reward weakens an internal or social motive. Research on this is mixed. Some studies find that payments reduce volunteering or blood donation; others find little effect or the opposite. The size of the payment, how it is framed, and the existing social norms all matter.",
      "The story of Indian cobras and a bounty, often called the “cobra effect”, is widely told but poorly documented. The Hanoi rat case is better documented in archives, which is why this unit uses it.",
      "Economists debate how far to rely on money incentives versus rules, information and social norms. Unit 10 continues the discussion with taxes on harmful activities and the debate about “nudges”.",
      "When you read about a new policy, look for evidence from a pilot or a comparison group (Lesson 10). Reports that only count the target number, such as tails, arrests or calls handled, may hide what happened to the real goal."
     ]
    },
    related:["thinking-at-the-margin","economic-models-and-evidence"],
    read:[{book:"osecon", where:"Chapter 2, section 2.3 “Confronting Objections to the Economic Approach”"}],
    sources:[{t:"Gneezy and Rustichini (2000), “A Fine Is a Price”, Journal of Legal Studies 29(1) (RePEc record)", url:"https://ideas.repec.org/a/ucp/jlstud/v29y2000i1p1-17.html"},{t:"Davis (2008), “The Effect of Driving Restrictions on Air Quality in Mexico City”, Journal of Political Economy 116(1) (RePEc record)", url:"https://econpapers.repec.org/RePEc:ucp:jpolec:v:116:y:2008:i:1:p:38-81"},{t:"World History Connected: interview with Michael G. Vann on the 1902 Hanoi rat hunt", url:"https://worldhistoryconnected.press.uillinois.edu/15.2/vann_interview.html"}],
    checked:"2026-12"},
   {id:"time-and-discounting", title:"Time, interest and discounting", aka:["present value","discount rate","time preference","present bias","Stern Review"], tags:["economics","finance","policy"],
    summary:"How economists compare costs and benefits that arrive at different times, without heavy math.",
    levels:{
     starter:[
      "Many choices put costs and benefits at different times. Studying costs effort now and pays off later. A loan gives you something now and costs you later.",
      "Money now is usually worth more than the same money later. You could use it now or save it and earn interest. Prices may rise. And a promise of future money may not be kept.",
      "**Interest** is the price of using money now instead of later. **Discounting** reverses it: it works out what a future amount is worth today, its **present value**. At 5% a year, 1,050 in one year is worth 1,000 today.",
      {key:"To compare now and later, bring both to the same point in time: grow today’s money forward, or discount future money back."}
     ],
     builder:[
      "Forward: multiply by (1 + rate) for each year. At 5%, 1,000 becomes 1,050 after one year and 1,102.50 after two. The second year earns interest on the first year’s interest too (compound interest, Unit 12).",
      "Backward: divide by (1 + rate) for each year.",
      {table:[["1,000 received in…","Present value at 5%","At 1%"],["1 year","952","990"],["10 years","614","905"],["50 years","87","608"]]},
      "The table shows why the choice of discount rate matters so much for long-term projects such as flood defenses, forests or climate policy. A higher rate makes distant benefits look small.",
      "**Time preference** is how much a person prefers sooner to later. Circumstances shape it: with no savings, present needs must come first.",
      {ex:"A grant of 1,000 euros arrives in one year. At a 5% discount rate, its present value is 1,000 ÷ 1.05 = 952.38 euros. Check: 952.38 × 1.05 = 1,000.", label:"Example"},
      "**How to use it.** When you compare a payment now with one later, first decide on a rate. Then move both amounts to the same year. If you are unsure of the rate, try two or three rates and see whether your answer changes. Reports on public projects should show this kind of check."
     ],
     pro:[
      "For climate policy, the discount rate has been one of the most debated choices in economics. The 2006 *Stern Review*, prepared for the UK government by Nicholas Stern, used a very low rate and recommended strong early action. William Nordhaus and others argued for a higher rate based on observed market returns, which supported a more gradual path. The disagreement mixes positive questions (future growth, returns on capital) with normative ones (how to weigh the well-being of future generations).",
      "Many governments publish official discount rates for appraising public projects, and some use lower rates for effects far in the future. If you read a cost-benefit study, look for the rate used and whether results are shown at other rates.",
      "Behavioral research finds “present bias”: people give extra weight to now compared with any later date, so plans made for “next month” are often put off again. Pension rules that enroll workers by default are one response; Unit 10 discusses the debate about such nudges.",
      "Inflation matters too. If prices are expected to rise, a lender will ask for a higher interest rate to protect what the money can buy. Economists separate the interest rate you see (nominal) from the rate after inflation (real). Unit 12 explains this difference with worked examples."
     ]
    },
    related:["scarcity-and-choice","economic-models-and-evidence"],
    read:[{book:"osecon", where:"Chapter 17, section 17.2 “How Households Supply Financial Capital”"}],
    sources:[{t:"OpenStax, Principles of Economics 3e: 17.2 How Households Supply Financial Capital", url:"https://openstax.org/books/principles-economics-3e/pages/17-2-how-households-supply-financial-capital"}],
    checked:"2026-12"},
   {id:"economic-models-and-evidence", title:"Models, assumptions and evidence in economics", aka:["economic model","assumption","ceteris paribus","rational choice","positive and normative","correlation and causation","randomized controlled trial","natural experiment","Mariel boatlift"], tags:["economics","methods","research"],
    summary:"How economists simplify, separate facts from values, and test whether one thing causes another.",
    levels:{
     starter:[
      "An **economic model** is a simplified picture of part of the economy, like a map that keeps only what its user needs. Models rest on **assumptions**, such as *ceteris paribus* (“other things being equal”).",
      "Economists separate **positive** statements (about what is, which evidence can test) from **normative** statements (about what ought to be, which rest on values). Many disagreements between economists are about values, not facts.",
      "Two things moving together is not proof that one causes the other. A third factor, reverse causality or chance can produce the same pattern. To test causes, economists use experiments and natural experiments. Good studies say clearly what they compared, and why the groups are alike.",
      {key:"Simplify on purpose, test against data, and keep facts and values apart."}
     ],
     builder:[
      {table:[["Tool","What it does","Limit"],["Randomized controlled trial","A lottery makes groups alike, so differences show the effect","Costly; not always ethical or possible"],["Natural experiment","An event or rule creates comparable groups","Researchers must still choose comparisons"],["Comparison of countries or people","Shows patterns and correlations","Third factors and reverse causality"]]},
      "In 2019, Abhijit Banerjee, Esther Duflo and Michael Kremer received the Nobel prize in economics “for their experimental approach to alleviating global poverty”. In 2021, David Card shared it for labor-market studies built on natural experiments, with Joshua Angrist and Guido Imbens for methods to analyze causal relationships.",
      "Rational choice, the assumption that people pursue their goals given what they know, is a model. Behavioral economics studies where real behavior departs from it.",
      "**Positive or normative?** Words like *should*, *ought*, *fair*, *better* and *too much* usually signal a normative statement. A positive statement can still be false; what makes it positive is that evidence can test it.",
      "**How to use it.** Faced with an economic claim, ask four questions. Is it about facts or values? If facts, is the evidence a correlation or a test? Could a third factor or reverse causality explain it? What would change the speaker’s mind?"
     ],
     pro:[
      "Milton Friedman’s 1953 essay “The Methodology of Positive Economics” argued that a theory should be judged by its predictions, not by the realism of its assumptions. Critics reply that models with unrealistic assumptions can fail when conditions change.",
      "The Mariel boatlift shows both the power and the difficulty of natural experiments. In 1980, about 125,000 Cubans arrived in Miami in a few months, raising the local labor force by about 7%. Card (1990) found virtually no effect on less-skilled workers’ wages or unemployment. Borjas (2017), focusing on workers without a high school diploma, found wage falls of roughly 10 to 30%. Peri and Yasenov (2019), using a different comparison method, found no significant effect. The debate turns on comparison groups and small samples.",
      "RCTs are not free of problems either. Angus Deaton and Nancy Cartwright (2018) argued that trial results may not transfer to other places, and that trials are one source of evidence among several.",
      "*Ceteris paribus* is a statement about the model, not about the world. In real data, many things change at once. Much of the craft of empirical economics is finding situations, or statistical methods, that come close to holding other things equal. Readers can ask one simple question of any study: what else changed at the same time?"
     ]
    },
    related:["correlation-causation","scarcity-and-choice","incentives-in-economics"],
    read:[{book:"osecon", where:"Chapter 1, section 1.3 “How Economists Use Theories and Models to Understand Economic Issues”, and Chapter 2, section 2.3 “Confronting Objections to the Economic Approach”"}],
    sources:[{t:"Royal Swedish Academy of Sciences: The Prize in Economic Sciences 2021, natural experiments", url:"https://www.kva.se/en/news/ekonomipriset-2021-2/"},{t:"Card (1990), “The Impact of the Mariel Boatlift on the Miami Labor Market” (NBER Working Paper 3069)", url:"https://www.nber.org/papers/w3069"},{t:"Borjas (2017), “The Wage Impact of the Marielitos: A Reappraisal” (NBER Working Paper 21588)", url:"https://www.nber.org/papers/w21588"}],
    checked:"2026-12"},
   {id:"adam-smith", title:"Adam Smith", aka:["Smith","The Wealth of Nations","invisible hand","division of labor","pin factory"], tags:["economics","thinkers"],
    summary:"Scottish philosopher (1723–1790) whose Wealth of Nations (1776) founded modern economics.",
    levels:{
     starter:[
      "Adam Smith was a Scottish philosopher and teacher. His book *The Wealth of Nations* (1776) is often seen as the start of modern economics.",
      "Smith argued that a nation’s wealth comes from what its people produce, not from how much gold it holds. He showed how dividing work into small steps, the **division of labor**, raises output, using a pin workshop as his example. He also described how self-interested trade can serve others: “It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest.”",
      "Smith also wrote a book about morality, *The Theory of Moral Sentiments* (1759), about sympathy and how people judge right and wrong.",
      {key:"Smith explained how specialization and trade make nations rich. He also saw clear duties for government."}
     ],
     builder:[
      "**Key ideas.** The division of labor (ten pin workers making upwards of 48,000 pins a day); markets coordinating people’s choices without central direction, the image later called the “invisible hand”, which appears only once in *The Wealth of Nations*; and competition as a check on high prices.",
      "**Government.** Smith gave the state duties: defense, justice and public works and institutions, including education. He warned that merchants often try to limit competition, and he criticized the trade restrictions of his time, known as mercantilism.",
      "**Use today.** Economists cite Smith for specialization, gains from trade and the way prices coordinate. Both supporters of free markets and their critics quote him, often selectively.",
      "**Why the pin factory matters.** Smith gave three reasons why dividing work raises output: workers gain skill, no time is lost switching tasks, and simple tasks invite machines. He also saw that the division of labor is limited by the size of the market. A village can’t support a specialist pin maker; a large trading city can. This links specialization to trade, roads and ports.",
      "**How to read him.** Read the famous lines in context. The butcher sentence is about exchange between strangers, not a claim that people care only about money."
     ],
     pro:[
      "**Context.** Smith wrote in Scotland during the Scottish Enlightenment, as trade and early manufacturing grew. He knew David Hume and drew on French thinkers.",
      "**Readings and debates.** The “Adam Smith problem” asks how the self-interest of *The Wealth of Nations* fits with the sympathy of *Moral Sentiments*. Most scholars now see the books as consistent: markets work within moral and legal limits. Smith also warned that very repetitive work could dull workers’ minds, and he supported public schooling partly for that reason.",
      "**Critiques.** Later economists noted that Smith’s labor-based ideas of value had problems that marginal thinking later addressed. Critics on the left argue that his followers ignored his concerns about power and inequality; critics on the right argue that his support for some regulation is overstated. Presenting Smith fairly means reading both books.",
      "**Legacy.** Smith’s ideas on trade influenced the end of many trade restrictions in the 19th century. His portrait appeared on the Bank of England’s £20 note, first issued in 2007. His name is also used by groups with very different politics, which shows how widely, and how differently, he is read. Historians of economics still publish new readings of his work, and his lectures on law and on language are studied too."
     ]
    },
    related:["david-ricardo","thinking-at-the-margin","economic-systems"],
    read:[{book:"osecon", where:"Chapter 1, section 1.1 “What Is Economics, and Why Is It Important?”"}],
    sources:[{t:"Econlib: Adam Smith (Concise Encyclopedia of Economics, biography)", url:"https://www.econlib.org/library/Enc/bios/Smith.html"},{t:"Adam Smith, The Wealth of Nations (Econlib, Cannan edition)", url:"https://www.econlib.org/library/Smith/smWN.html"}],
    checked:"2026-12"},
   {id:"david-ricardo", title:"David Ricardo", aka:["Ricardo","comparative advantage","Corn Laws","classical economics"], tags:["economics","thinkers","trade"],
    summary:"English economist (1772–1823) who set out comparative advantage in 1817.",
    levels:{
     starter:[
      "David Ricardo was a London stockbroker who became one of the most important economists of the early 19th century. His book *On the Principles of Political Economy and Taxation* appeared in 1817.",
      "He is best known for **comparative advantage**. Two countries can both gain from trade even if one is better at making everything, as long as each specializes in the good it makes at a lower opportunity cost.",
      "His famous example used England and Portugal, cloth and wine. Portugal needed fewer workers for both, yet both countries could gain if England made cloth and Portugal made wine. The idea still shapes how economists think about trade today.",
      {key:"Ricardo showed that gains from trade depend on opportunity costs, not on who is best at everything."}
     ],
     builder:[
      {table:[["Workers needed for a year’s output","Cloth","Wine"],["England","100","120"],["Portugal","90","80"]]},
      "Portugal has the absolute advantage in both goods. But wine is relatively cheaper to make in Portugal (80 against 90), and cloth relatively cheaper in England (100 against 120). So England should export cloth and Portugal wine.",
      "Ricardo also built a theory of **rent**: landowners gain as more and poorer land must be farmed. He argued against Britain’s Corn Laws, which taxed imported grain. He is one of the main **classical economists**, with Adam Smith.",
      "**How to use the idea.** To find a comparative advantage, never ask who is faster. Ask what each producer gives up to make one more unit. In the table, one unit of wine costs Portugal 80 ÷ 90 ≈ 0.89 units of cloth, but costs England 120 ÷ 100 = 1.2 units. Wine is cheaper, in cloth given up, in Portugal. Any trade price between those two costs lets both countries gain.",
      "Ricardo also wrote on money and on taxes, and he later sat in the British Parliament, where he spoke for freer trade. The Corn Laws were finally repealed in 1846, more than twenty years after his death. Economists still use his England and Portugal example to teach the idea."
     ],
     pro:[
      "Comparative advantage is still the starting point for the economics of trade (Unit 7 and International Studies, Unit 14). Later economists extended it: the Heckscher–Ohlin model explains comparative advantage by differences in resources such as land and labor, and newer models add economies of scale.",
      "Criticisms: the simple model assumes workers can move easily between industries and that trade stays balanced. In reality, adjustment can be slow and painful for some workers and towns. Some economists argue that comparative advantage can be built through policy, which supports arguments for protecting young industries; others say such protection usually costs more than it brings.",
      "Ricardo’s example has also been read historically: the 1703 trade treaty between England and Portugal shaped the wine and cloth trade, and some historians argue the gains were shared unequally.",
      "**Rent and distribution.** Ricardo’s theory of rent asked who gains as an economy grows. He argued that, with the Corn Laws keeping grain prices high, landowners would take a growing share of income, at the expense of profits and growth. His focus on how income is divided between landowners, workers and owners of capital influenced later economists, including Marx. Today, economists still use the word “rent” for income that comes from owning something scarce, beyond what is needed to bring it into use."
     ]
    },
    related:["adam-smith","gains-from-trade","scarcity-and-choice"],
    read:[{book:"osecon", where:"Chapter 33 “International Trade”, sections 33.1 “Absolute and Comparative Advantage” and 33.2 “What Happens When a Country Has an Absolute Advantage in All Goods”"}],
    sources:[{t:"Econlib: David Ricardo (biography)", url:"https://www.econlib.org/library/Enc/bios/Ricardo.html"},{t:"David Ricardo, On the Principles of Political Economy and Taxation, Chapter 7 “On Foreign Trade” (Econlib)", url:"https://www.econlib.org/library/Ricardo/ricP.html?chapter_num=8"}],
    checked:"2026-12"},
   {id:"john-maynard-keynes", title:"John Maynard Keynes", aka:["Keynes","The General Theory","Keynesian economics","aggregate demand","Bretton Woods"], tags:["economics","thinkers","macroeconomics"],
    summary:"British economist (1883–1946) who argued that governments can fight slumps by supporting total spending.",
    levels:{
     starter:[
      "John Maynard Keynes was a British economist. He wrote his most famous book during the Great Depression of the 1930s, when unemployment stayed very high in many countries for years.",
      "In *The General Theory of Employment, Interest and Money* (1936), Keynes argued that an economy can get stuck with high unemployment when total spending is too low. Businesses don’t hire because people aren’t buying, and people aren’t buying because they don’t have jobs. In such times, he said, governments should spend more to support demand.",
      "A famous line of his, from 1923, makes a point about policy: “In the long run we are all dead.” Waiting for markets to fix themselves, he meant, may take too long.",
      {key:"Keynes argued that slumps can last, and that government spending can help end them."}
     ],
     builder:[
      "**Key works.** *The Economic Consequences of the Peace* (1919) criticized the harsh reparations imposed on Germany after the First World War. *A Tract on Monetary Reform* (1923). *The General Theory* (1936).",
      "**Key ideas.** Total spending (aggregate demand, Unit 11) can be too low for full employment; wages and prices may not fall fast enough to fix this; government spending and lower interest rates can help in slumps.",
      "**Influence.** Keynesian economics shaped policy in many countries after 1945. Keynes helped design the international money system agreed at Bretton Woods in 1944, which created the IMF and the World Bank. Many governments used Keynesian arguments again after the 2008 financial crisis and during the COVID-19 pandemic.",
      "**The paradox of thrift.** Keynes pointed out that if every household saves more at the same time in a slump, total spending falls, incomes fall, and total saving may not rise at all. What is sensible for one family can be harmful when everyone does it together. This is one reason economists separate micro from macro questions.",
      "**How to use it.** When you hear a call for more public spending in a downturn, or for cuts, ask whether the economy has many unused resources (Lesson 8). Keynes’s argument is strongest when it does."
     ],
     pro:[
      "**Debates.** In the 1930s Keynes debated Friedrich Hayek about the causes of slumps. In the 1970s, high inflation together with high unemployment challenged simple Keynesian models and helped Milton Friedman’s monetarism gain ground. Modern “New Keynesian” models combine Keynes’s focus on demand with ideas from his critics.",
      "**Critiques.** Critics argue that government borrowing can pile up debt, that spending programs are hard to end in good times, and that timing is difficult: help may arrive after the slump is over. Supporters reply that the costs of long unemployment are larger. Unit 12 looks at fiscal policy and this debate.",
      "Keynes died in 1946, before the economics prize in memory of Alfred Nobel was first awarded (1969).",
      "**Fair reading.** Keynes did not argue for permanent deficits or for government to run industry. He argued that in good times governments could save, and that the aim was to keep total spending close to what the economy can produce. Later “Keynesian” policies sometimes went further than he did, and critics and supporters both use his name for positions he never held. Historians also stress that Keynes changed his views over time, as new evidence and new problems appeared, and that he worked closely with governments as an adviser as well as writing theory."
     ]
    },
    related:["friedrich-hayek","milton-friedman","adam-smith"],
    read:[{book:"osecon", where:"Chapter 25 “The Keynesian Perspective”, section 25.1 “Aggregate Demand in Keynesian Analysis”"}],
    sources:[{t:"Econlib: John Maynard Keynes (biography)", url:"https://www.econlib.org/library/Enc/bios/Keynes.html"},{t:"History Today: Keynes in the long run", url:"https://www.historytoday.com/keynes-long-run"}],
    checked:"2026-12"},
   {id:"friedrich-hayek", title:"Friedrich Hayek", aka:["Hayek","F. A. Hayek","The Road to Serfdom","knowledge problem","spontaneous order"], tags:["economics","thinkers"],
    summary:"Austrian-born economist (1899–1992) who argued that prices coordinate knowledge that no planner could gather.",
    levels:{
     starter:[
      "Friedrich Hayek was an economist born in Vienna who worked in London, then in the United States and later in Germany. He shared the Nobel prize in economics in 1974.",
      "Hayek’s best-known idea is the **knowledge problem**. The knowledge needed to run an economy is spread among millions of people: what a farmer knows about her soil, what a shopkeeper knows about his customers. No planning office can gather it all in time. Prices pass this knowledge along: a rising price tells people to use less and produce more, without anyone needing to know why.",
      "In *The Road to Serfdom* (1944) he warned that central economic planning could endanger political freedom.",
      {key:"Hayek saw markets as a way of using knowledge that no single mind could hold."}
     ],
     builder:[
      "**Key works.** *The Road to Serfdom* (1944); “The Use of Knowledge in Society” (*American Economic Review*, 1945); *The Constitution of Liberty* (1960).",
      "**Key ideas.** The knowledge problem; markets as a **spontaneous order**, a pattern that no one designed; and a theory of business cycles in which money and credit pushed artificially cheap can lead to booms and then busts.",
      "**Debates.** In the 1930s Hayek debated Keynes about slumps. He also took part in the “socialist calculation debate” about whether planners could set efficient prices. He shared the 1974 Nobel prize with Gunnar Myrdal, an economist with very different views.",
      "**The tin example.** In his 1945 article, Hayek imagined that a new use for tin is found, or a mine closes. Users of tin don’t need to know why. The price rises, and each user decides whether to save tin or switch to something else. In this way the price spreads the effects of a change through the whole economy.",
      "**How to use it.** When a plan sets prices or quantities, ask how it will learn about local, fast-changing conditions, and how it will react when they change. Then ask the same question of a market: what happens when prices can’t move, or when buyers and sellers lack information?"
     ],
     pro:[
      "**Influence.** Hayek’s ideas gained influence from the 1970s, when many governments reduced their role in the economy. The knowledge problem is widely accepted by economists of many schools as a real challenge for central planning.",
      "**Critiques.** Critics argue that Hayek underrated market failures such as pollution, information problems and long slumps. They also note that the path he feared, from planning to loss of freedom, did not happen in many democracies that built large welfare states. Others argue that modern data and computing change the planning debate, though this is disputed.",
      "**Fair reading.** Hayek did not oppose all government action. In *The Road to Serfdom* he accepted some social insurance and rules for markets; his concern was central direction of the economy.",
      "**Legacy.** Hayek helped found the Mont Pelerin Society in 1947, a meeting place for economists and thinkers who supported markets. His ideas on knowledge also influenced later work on information in economics, which Unit 10 meets in its lesson on information problems. Economists of many schools now accept that information is costly and spread out, while disagreeing about what follows for policy. Hayek also wrote on law, on the history of ideas, and on how money is issued; in 1976 he even proposed that private banks could issue competing currencies."
     ]
    },
    related:["john-maynard-keynes","milton-friedman","economic-systems"],
    read:[{book:"osecon", where:"Chapter 4 “Labor and Financial Markets”, section 4.3 “The Market System as an Efficient Mechanism for Information”"}],
    sources:[{t:"Econlib: Friedrich August Hayek (biography)", url:"https://www.econlib.org/library/Enc/bios/Hayek.html"},{t:"Nobel Prize: The Prize in Economic Sciences 1974, summary", url:"https://www.nobelprize.org/prizes/economic-sciences/1974/summary/"}],
    checked:"2026-12"},
   {id:"milton-friedman", title:"Milton Friedman", aka:["Friedman","monetarism","A Monetary History of the United States","Capitalism and Freedom","Chicago school"], tags:["economics","thinkers","money"],
    summary:"American economist (1912–2006) who argued that inflation comes mainly from too much money, and for a smaller role for government.",
    levels:{
     starter:[
      "Milton Friedman was an American economist at the University of Chicago and one of the best-known economists of the 20th century. He received the Nobel prize in economics in 1976.",
      "With Anna Schwartz he wrote *A Monetary History of the United States, 1867–1960* (1963). They argued that the US central bank let the amount of money shrink sharply in the early 1930s, which made the Great Depression much worse.",
      "Friedman argued that inflation, a rise in prices in general, comes mainly from too much money being created. This view is called **monetarism**. He also argued, in *Capitalism and Freedom* (1962), for a smaller role for government in the economy.",
      {key:"Friedman put money at the center of explanations of inflation and depressions."}
     ],
     builder:[
      "**Key works.** “The Methodology of Positive Economics” (1953); *Capitalism and Freedom* (1962); *A Monetary History of the United States* (1963, with Anna Schwartz); *Free to Choose* (1980, with Rose Friedman).",
      "**Key ideas.** Monetarism: keep money growing at a steady rate. The idea that people’s spending depends on the income they expect over several years, more than on this year’s income. And the argument, made separately by Friedman and by Edmund Phelps, that governments can’t keep unemployment low for long by accepting higher inflation (Unit 11).",
      "**Influence.** His ideas gained ground in the 1970s and 1980s, when many countries had high inflation. Several central banks set targets for the growth of money for a time.",
      "**The Great Depression.** Friedman and Schwartz showed that the amount of money in the US economy fell by about a third between 1929 and 1933, as many banks failed. They argued that the central bank could have prevented this. Many central bankers later accepted this view and acted to support banks and the money supply in crises.",
      "**How to use it.** When inflation is high, ask how fast money and credit have been growing, as well as what else is pushing prices up (Unit 11). Today most economists treat money growth as one signal among many, not as the only cause to watch."
     ],
     pro:[
      "**Critiques.** From the 1980s, the link between measures of money and inflation became unstable in many countries, so central banks stopped targeting money growth and moved to targeting inflation and setting interest rates (Unit 12). Critics also question his support for markets in areas such as education and health. Supporters point to his influence on the fight against high inflation and on central banks’ focus on price stability.",
      "**Method.** His 1953 essay argued that theories should be judged by their predictions, not by the realism of their assumptions; this remains debated (Lesson 9).",
      "**Fair reading.** Friedman also proposed a “negative income tax”, a payment to people with low incomes, as a simpler alternative to many separate welfare programs.",
      "**Public role.** Friedman wrote a popular magazine column and, with Rose Friedman, presented the television series *Free to Choose* (1980). He argued for ending military conscription in the United States and for school vouchers. Admirers see him as a defender of freedom and stable money; critics see his influence behind cuts to public services and rising inequality. Both views are common, and this primer doesn’t choose between them. His work on consumption, which won praise even from critics, is still taught in most macroeconomics courses."
     ]
    },
    related:["john-maynard-keynes","friedrich-hayek","economic-models-and-evidence"],
    read:[{book:"osecon", where:"Chapter 26 “The Neoclassical Perspective”, section 26.1 “The Building Blocks of Neoclassical Analysis”"}],
    sources:[{t:"Econlib: Milton Friedman (biography)", url:"https://www.econlib.org/library/Enc/bios/Friedman.html"},{t:"Nobel Prize: The Prize in Economic Sciences 1976, summary", url:"https://www.nobelprize.org/prizes/economic-sciences/1976/summary/"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"economics", term:"Economics", def:"The study of how people, firms and societies make choices when resources are scarce.", codex:"scarcity-and-choice"},
   {id:"microeconomics", term:"Microeconomics", def:"The branch of economics that studies single households, firms and markets, such as how one price is set.", codex:"scarcity-and-choice"},
   {id:"macroeconomics", term:"Macroeconomics", def:"The branch of economics that studies the economy as a whole: total output, prices in general, jobs and growth.", codex:"scarcity-and-choice"},
   {id:"scarcity", term:"Scarcity", def:"The gap between people’s wants and the limited resources available to meet them. It means every choice involves giving something up.", codex:"scarcity-and-choice"},
   {id:"trade-off", term:"Trade-off", def:"Giving up some of one thing to get more of another. Scarcity makes trade-offs unavoidable.", codex:"scarcity-and-choice"},
   {id:"factors-of-production", term:"Factors of production", def:"The resources used to make goods and services, usually listed as land, labor, capital and entrepreneurship.", codex:"scarcity-and-choice"},
   {id:"budget-constraint", term:"Budget constraint", def:"The limit on what a person can buy with a fixed budget at given prices. On a graph it is a line showing every combination that spends the whole budget.", codex:"scarcity-and-choice"},
   {id:"sunk-cost", term:"Sunk cost", def:"A cost already paid that can’t be recovered whatever you decide now. It should not affect a decision about the future.", codex:"scarcity-and-choice"},
   {id:"marginal-thinking", term:"Thinking at the margin", def:"Deciding about the next small step, such as one more hour or one more worker, by comparing its extra benefit with its extra cost.", codex:"thinking-at-the-margin"},
   {id:"marginal-benefit", term:"Marginal benefit", def:"The extra benefit from one more unit of something, such as one more hour of opening or one more glass of water.", codex:"thinking-at-the-margin"},
   {id:"diminishing-marginal-utility", term:"Diminishing marginal utility", def:"The pattern in which each extra unit of a good gives less extra satisfaction than the one before.", codex:"thinking-at-the-margin"},
   {id:"law-of-diminishing-returns", term:"Law of diminishing returns", def:"When more of one input is added to fixed amounts of others, each extra unit of that input eventually adds less output than the one before.", codex:"thinking-at-the-margin"},
   {id:"incentive", term:"Incentive", def:"Anything that makes one choice more or less attractive, such as a price, a fine, a reward, praise or a sense of duty.", codex:"incentives-in-economics"},
   {id:"unintended-consequences", term:"Unintended consequences", def:"Results of a rule or action that its designers did not plan or expect. They can be helpful or harmful.", codex:"incentives-in-economics"},
   {id:"perverse-incentive", term:"Perverse incentive", def:"An incentive that rewards the wrong behavior, so it works against its own goal, like paying for rat tails instead of fewer rats.", codex:"incentives-in-economics"},
   {id:"discounting", term:"Discounting", def:"Working out what an amount received in the future is worth today, by reversing the growth that interest would give.", codex:"time-and-discounting"},
   {id:"present-value", term:"Present value", def:"What a future amount is worth today, at a chosen discount rate. For example, 1,050 in one year is worth 1,000 today at 5%.", codex:"time-and-discounting"},
   {id:"time-preference", term:"Time preference", def:"How much a person prefers to have good things sooner rather than later. It differs between people and situations.", codex:"time-and-discounting"},
   {id:"specialization", term:"Specialization", def:"Focusing on a narrower range of tasks or goods, and trading for the rest. It can raise total output a great deal.", codex:"adam-smith"},
   {id:"division-of-labor", term:"Division of labor", def:"Splitting a job into separate steps done by different workers, as in Adam Smith’s pin factory (1776).", codex:"adam-smith"},
   {id:"productive-efficiency", term:"Productive efficiency", def:"Making goods with no waste of resources, so that more of one good is impossible without less of another. On a PPF, any point on the frontier.", codex:"gains-from-trade"},
   {id:"allocative-efficiency", term:"Allocative efficiency", def:"Producing the mix of goods that people value most. On a PPF, the point on the frontier that best matches what society wants.", codex:"gains-from-trade"},
   {id:"economic-model", term:"Economic model", def:"A simplified picture of part of the economy, built to explain or predict something. It keeps a few features and leaves the rest out on purpose.", codex:"economic-models-and-evidence"},
   {id:"economic-assumption", term:"Assumption (in a model)", def:"Something a model takes as true to keep things simple, such as fixed prices or only two goods.", codex:"economic-models-and-evidence"},
   {id:"rational-choice", term:"Rational choice", def:"The assumption, used in many models, that people choose the option that best serves their own goals, given what they know. Behavioral economics studies where it fails.", codex:"economic-models-and-evidence"},
   {id:"positive-statement", term:"Positive statement", def:"A statement about what is, was or will be. Evidence can test it, and it may turn out true or false.", codex:"economic-models-and-evidence"},
   {id:"normative-statement", term:"Normative statement", def:"A statement about what ought to be. It rests on values, so evidence can inform it but can’t settle it alone.", codex:"economic-models-and-evidence"},
   {id:"traditional-economy", term:"Traditional economy", def:"An economic system in which custom answers what to produce, how and for whom, for example through inherited jobs and shared land.", codex:"economic-systems"},
   {id:"command-economy", term:"Command economy", def:"An economic system in which the government decides what to produce, how and for whom, through a central plan.", codex:"economic-systems"},
   {id:"market-economy", term:"Market economy", def:"An economic system in which households and private firms answer the basic questions mainly through buying and selling at market prices.", codex:"economic-systems"},
   {id:"invisible-hand", term:"Invisible hand", def:"Adam Smith’s image for the way people pursuing their own interest in markets can, without meaning to, serve others.", codex:"adam-smith"},
   {id:"spontaneous-order", term:"Spontaneous order", def:"Friedrich Hayek’s term for a pattern, such as a market, that arises from many people’s choices without anyone designing it.", codex:"friedrich-hayek"},
   {id:"classical-economics", term:"Classical economics", def:"The school of Adam Smith, David Ricardo and others (late 18th to mid-19th century), which studied markets, trade and long-run growth.", codex:"david-ricardo"},
   {id:"keynesian-economics", term:"Keynesian economics", def:"Economics based on the ideas of John Maynard Keynes: total spending can be too low, and governments can support it in slumps.", codex:"john-maynard-keynes"},
   {id:"monetarism", term:"Monetarism", def:"The view, linked to Milton Friedman, that inflation comes mainly from too much money being created, so money growth should be kept steady.", codex:"milton-friedman"}
  ],
  bank:[
   /* ---- Lesson 1 (e2u13-l1) ---- */
   {id:"e2u13-q01", lesson:"e2u13-l1", level:1, q:"Which definition of economics matches the one in this lesson?", options:[
     {t:"The study of how people make choices when resources are scarce", ok:true, why:"Right. This is the OpenStax definition: decisions in the face of scarcity."},
     {t:"The study of how people and businesses make as much money as they can", why:"Making money is one goal. Economics studies all choices under scarcity, including choices about time."},
     {t:"The study of banks and the stock market", why:"Banks and markets are topics within economics, not its definition."},
     {t:"The study of how governments collect taxes", why:"Taxes are one topic. Economics also studies households, firms and markets."}]},
   {id:"e2u13-q02", lesson:"e2u13-l1", level:1, q:"Which question belongs to **macroeconomics**?", options:[
     {t:"How many cooks should one restaurant hire?", why:"One firm’s hiring is a micro question."},
     {t:"Why did the price of mangoes rise at one market in the capital this week?", why:"One product in one market is a micro question."},
     {t:"Why did the whole country’s unemployment rate rise this year?", ok:true, why:"Right. Unemployment across a whole economy is a macro topic."},
     {t:"Should a family buy a used car or a new one?", why:"A single household’s choice is micro."}]},
   {id:"e2u13-q03", lesson:"e2u13-l1", level:2, q:"Dmitri says: “I have no money, so economics has nothing to say about my life.” Which reply fits the lesson best?", options:[
     {t:"He is right: without any money he can’t buy anything at all, so he has no economic choices to make.", why:"Economics studies any choice under scarcity. Time and energy are scarce even without money."},
     {t:"He still has only 24 hours a day, so he must choose how to use his time. That is an economic choice.", ok:true, why:"Right. Time is a scarce resource with other uses, so choosing how to use it is an economic choice."},
     {t:"Economics is only about countries, not people.", why:"Microeconomics studies single households and people too."},
     {t:"He should study business to get some money first.", why:"This doesn’t answer his point. Economics applies to him already."}]},
   {id:"e2u13-q04", lesson:"e2u13-l1", level:2, q:"In Robbins’s 1932 definition, economics studies the relationship between “ends” and “scarce means which have alternative uses”. In Mei’s plan to use her savings for a cooking course, what are the **means**?", options:[
     {t:"Her goal of becoming a cook", why:"That is the end: the goal she wants to reach."},
     {t:"Her savings and her time", ok:true, why:"Right. Means are the scarce resources used to reach a goal, and each could be used in other ways."},
     {t:"The restaurant she hopes to work in", why:"That is part of her goal, not a resource she has now."},
     {t:"The rules of the cooking school", why:"Rules shape her choice, but they are not the scarce means she uses."}]},
   {id:"e2u13-q05", lesson:"e2u13-l1", level:3, q:"A city lets street vendors sell only from licensed stalls, and the number of licenses is fixed. Vendors without a license start selling from bicycles. What does this case show best?", options:[
     {t:"Markets follow natural laws, so rules have no effect.", why:"The rule clearly changed what vendors do. Rules shape markets."},
     {t:"Economies are made by people and rules, and people respond when rules change.", ok:true, why:"Right. A rule changed the market, and vendors changed their choices in response."},
     {t:"Street selling is a macroeconomic question.", why:"Vendors in one city are a micro topic."},
     {t:"Economists, not city councils, should decide whether the license system is fair to vendors.", why:"Whether a rule is fair is a question about values. Economists can describe the effects; citizens decide."}]},
   {id:"e2u13-q06", lesson:"e2u13-l1", level:3, q:"Two economists agree that a rise in interest rates will make families buy fewer cars. One says the rise is a good idea; the other says it is a bad one. What is the most likely reason they disagree?", options:[
     {t:"One of them doesn’t understand microeconomics, because economists who know the facts always agree.", why:"They agree on the effect, so both understand the economics of it."},
     {t:"They give different weight to the goals involved, such as lower inflation and more car sales.", ok:true, why:"Right. They agree on the facts but weigh the goals differently. That is a disagreement about values."},
     {t:"Interest rates are not an economic topic.", why:"Interest rates are a central macro topic."},
     {t:"Economists never disagree, so one must be lying.", why:"Economists often disagree, sometimes about evidence and sometimes about values."}]},
   /* ---- Lesson 2 (e2u13-l2) ---- */
   {id:"e2u13-q07", lesson:"e2u13-l2", level:1, q:"What does **scarcity** mean in economics?", options:[
     {t:"People’s wants are greater than the resources available to meet them", ok:true, why:"Right. Scarcity is the gap between unlimited wants and limited means."},
     {t:"A product has sold out in the shops", why:"That is a shortage, which is temporary. Scarcity is permanent."},
     {t:"A family has very little money", why:"That is poverty. Rich people face scarcity too, for example of time."},
     {t:"Something is very rare in nature, like gold or diamonds, so few people can own it", why:"Rare things are scarce, but so are common things like sand when people want more than is freely there."}]},
   {id:"e2u13-q08", lesson:"e2u13-l2", level:1, q:"A bakery’s ovens belong to which factor of production?", options:[
     {t:"Land", why:"Land means natural resources such as soil, water and minerals."},
     {t:"Labor", why:"Labor is human work. The bakers are labor; the ovens are not."},
     {t:"Capital", ok:true, why:"Right. Ovens are tools made in order to make other goods, so they are capital."},
     {t:"Entrepreneurship", why:"Entrepreneurship is organizing the factors and taking risks, not the tools themselves."}]},
   {id:"e2u13-q09", lesson:"e2u13-l2", level:2, q:"Fatima has 900 naira for samosas at 30 naira each and juice at 90 naira each. Which combination is **on** her budget line (it spends exactly 900 naira)?", options:[
     {t:"15 samosas and 5 juices", ok:true, why:"Right. 15 × 30 = 450 and 5 × 90 = 450. 450 + 450 = 900 naira."},
     {t:"20 samosas and 5 juices", why:"20 × 30 = 600 and 5 × 90 = 450, which is 1,050 naira. That is above her budget."},
     {t:"10 samosas and 5 juices", why:"10 × 30 = 300 and 5 × 90 = 450, which is 750 naira. It is affordable, but below the line."},
     {t:"30 samosas and 1 juice", why:"30 × 30 = 900 already, plus 90 for the juice, makes 990 naira. That is above her budget."}]},
   {id:"e2u13-q10", lesson:"e2u13-l2", level:2, q:"Ali’s weekly budget rises, but the prices of the two goods he buys stay the same. What happens to his budget line?", options:[
     {t:"It moves outward, parallel to the old line, so more combinations become affordable", ok:true, why:"Right. With the same prices, he can buy more of both, so both ends of the line move out by the same share."},
     {t:"It disappears, because with a bigger budget he no longer faces scarcity or has to choose", why:"A bigger budget is still a limit. He still has to choose."},
     {t:"It becomes steeper", why:"The slope depends on the price ratio, which hasn’t changed."},
     {t:"It moves inward", why:"A bigger budget allows more, not less."}]},
   {id:"e2u13-q11", lesson:"e2u13-l2", level:3, q:"After a heavy snowfall, a town’s only shop runs out of shovels for two days. A resident says: “Shovels have become scarce.” What would an economist say?", options:[
     {t:"This is a shortage, a short gap at the current price. Shovels were scarce before the snow too, because they take resources to make.", ok:true, why:"Right. A shortage is temporary; scarcity is permanent and applies to almost every good."},
     {t:"Shovels were not scarce before the snow, because the shop had plenty of them on its shelves; now that they are gone, they are scarce.", why:"Shovels always take resources to make and have a price, so they were scarce all along. The empty shelf is a shortage."},
     {t:"Nothing can be scarce in a town with a shop.", why:"Shops sell scarce goods. Having a shop doesn’t end scarcity."},
     {t:"Scarcity only applies to natural resources like water.", why:"Scarcity applies to goods, services, time and resources of every kind."}]},
   {id:"e2u13-q12", lesson:"e2u13-l2", level:3, q:"A country decides that newly built housing will go first to nurses and teachers. Which basic economic question is this rule mainly answering?", options:[
     {t:"What to produce", why:"The housing is already chosen. The rule decides who gets it."},
     {t:"How to produce", why:"“How” is about methods of building. The rule is about who receives the homes."},
     {t:"For whom to produce", ok:true, why:"Right. Deciding who gets the goods is the “for whom” question."},
     {t:"Whether to have an economy at all", why:"Every society has an economy. This rule answers one of its three questions."}]},
   /* ---- Lesson 3 (e2u13-l3) ---- */
   {id:"e2u13-q13", lesson:"e2u13-l3", level:1, q:"What is the **opportunity cost** of a choice?", options:[
     {t:"The price you pay for it", why:"The price is part of the cost, but opportunity cost also includes time and other things you give up."},
     {t:"The value of the next best alternative you give up", ok:true, why:"Right. Opportunity cost is the best option you didn’t choose."},
     {t:"The total of all the alternatives you didn’t choose", why:"You could only have chosen one alternative, so only the next best one counts."},
     {t:"The money you have already spent on it", why:"Money already spent that can’t be recovered is a sunk cost, not the opportunity cost."}]},
   {id:"e2u13-q14", lesson:"e2u13-l3", level:1, q:"Which is a **sunk cost**?", options:[
     {t:"Next month’s rent on an apartment you plan to rent", why:"You pay it only if you choose to rent, so it is a future cost that still matters."},
     {t:"The wages you would give up by studying next year", why:"That is a future opportunity cost, which depends on your choice."},
     {t:"A non-refundable fee you paid last week for a course", ok:true, why:"Right. It is already paid and can’t be recovered, whatever you decide now."},
     {t:"A deposit you will get back when you return a rented tool", why:"It can be recovered, so it is not sunk."}]},
   {id:"e2u13-q15", lesson:"e2u13-l3", level:2, q:"Mei can work a 4-hour shift for 1,100 yen an hour, or spend the afternoon at a free museum. The shift is her next best option. What is the opportunity cost of the museum visit?", options:[
     {t:"Nothing, because the museum is free", why:"The museum has no price, but going means giving up the shift’s pay."},
     {t:"1,100 yen", why:"That is one hour’s pay. The shift is 4 hours long."},
     {t:"4,400 yen of pay she gives up", ok:true, why:"Right. 4 × 1,100 = 4,400 yen is the value of her next best option."},
     {t:"The price of a museum ticket in another city", why:"That isn’t something Mei gives up. Her next best option is the shift."}]},
   {id:"e2u13-q16", lesson:"e2u13-l3", level:2, q:"To work out the cost of a year at college, which item should **not** be counted?", options:[
     {t:"Tuition fees", why:"Fees are paid only because of college, so they count."},
     {t:"Food the student would eat whether or not they studied", ok:true, why:"Right. A cost paid either way isn’t changed by the choice, so it isn’t part of its cost."},
     {t:"Wages given up by not working full-time during the year", why:"These are given up because of college, so they are a big part of the opportunity cost."},
     {t:"Books needed for the course", why:"Books are bought only because of the course, so they count."}]},
   {id:"e2u13-q17", lesson:"e2u13-l3", level:3, q:"A company has spent 40 million euros on a new factory. Finishing it will cost 10 million more. The finished factory will earn 8 million euros in total. A manager says: “We must finish it, or the 40 million is wasted.” What should the company consider?", options:[
     {t:"The 40 million: it is too big to throw away.", why:"The 40 million is sunk. It can’t be recovered whatever the company does now."},
     {t:"Only the future: 10 million more in costs against 8 million in earnings, so on these numbers finishing loses money.", ok:true, why:"Right. Looking forward, finishing costs 10 million and brings 8 million, so it adds a loss of 2 million."},
     {t:"Whether the manager will be embarrassed.", why:"Feelings are real, but they don’t change which choice adds more value from now on."},
     {t:"The total of 50 million against 8 million, since the whole project’s cost must be compared with all its future earnings", why:"Adding the sunk 40 million mixes the past with the future. Only the remaining 10 million can still be saved."}]},
   {id:"e2u13-q18", lesson:"e2u13-l3", level:3, q:"A village has a piece of shared land. It could become a football field or a vegetable garden for the school. People agree the garden would be second best. If the village builds the football field, what is the opportunity cost?", options:[
     {t:"The vegetable garden that could have been there", ok:true, why:"Right. The next best use of the land is the garden, so that is what the village gives up."},
     {t:"The cost of the football goals and nets only", why:"Those are money costs. The opportunity cost of the land is its best other use."},
     {t:"Nothing, because the land was already owned", why:"Owning land doesn’t make its use free. Using it one way means not using it another."},
     {t:"Every other possible use of the land added together", why:"The land could hold only one alternative at a time. Only the next best counts."}]},
   /* ---- Lesson 4 (e2u13-l4) ---- */
   {id:"e2u13-q19", lesson:"e2u13-l4", level:1, q:"What does “thinking at the margin” mean?", options:[
     {t:"Comparing the extra benefit and the extra cost of one more unit", ok:true, why:"Right. Marginal thinking looks at the next small step."},
     {t:"Looking only at the total benefit of all units together", why:"Totals hide what the next unit adds. Marginal thinking looks at the next unit."},
     {t:"Choosing the cheapest option every time", why:"Marginal thinking weighs cost against benefit; the cheapest option may add too little."},
     {t:"Writing notes in the margins of a book", why:"In economics, the margin means the next step from where you are now."}]},
   {id:"e2u13-q20", lesson:"e2u13-l4", level:1, q:"Which example shows **diminishing marginal utility**?", options:[
     {t:"A second umbrella is less useful to you than the first", ok:true, why:"Right. The extra satisfaction from one more umbrella is smaller than from the first."},
     {t:"An umbrella’s price rises in the rainy season", why:"That is a change in price, which Unit 10 explains with supply and demand."},
     {t:"An umbrella you bought last year can’t be returned to the shop for a refund", why:"That is about a sunk cost, not about extra satisfaction."},
     {t:"A factory makes more umbrellas with more workers", why:"That is about production, not about a buyer’s satisfaction."}]},
   {id:"e2u13-q21", lesson:"e2u13-l4", level:2, q:"A farmer’s harvest rises from 2,000 kg to 2,600 kg with one more worker, and to 2,900 kg with a second extra worker. Each worker costs as much as 250 kg of crop. How many extra workers should the farmer hire?", options:[
     {t:"None", why:"The first extra worker adds 600 kg, which is more than the 250 kg cost."},
     {t:"One", why:"The second worker adds 2,900 − 2,600 = 300 kg, which is still more than the 250 kg cost."},
     {t:"Two", ok:true, why:"Right. Both add more than they cost: 600 kg and 300 kg, each above 250 kg."},
     {t:"As many as possible, because the harvest keeps rising", why:"A rising harvest isn’t enough. Each worker must add more than they cost."}]},
   {id:"e2u13-q22", lesson:"e2u13-l4", level:2, q:"Why is water usually cheaper than diamonds, even though water is more necessary for life?", options:[
     {t:"Because the price depends on the value of one more unit, and water is usually plentiful", ok:true, why:"Right. One more glass of plentiful water adds little, so its price is low."},
     {t:"Because water is not useful", why:"Water is very useful in total. The point is about the value of one more glass."},
     {t:"Because nobody owns water", why:"Water is often owned and sold. The explanation is the marginal value."},
     {t:"Because diamonds cost much more to transport than water, which comes through pipes to most homes", why:"Transport is a small part. The main reason is the marginal value of each good."}]},
   {id:"e2u13-q23", lesson:"e2u13-l4", level:3, q:"A website gets 10,000 visitors from its first 1,000 euros of ads and 1,500 more visitors from its second 1,000 euros. The manager says: “On average, each 1,000 euros brought 5,750 visitors, so let’s spend 10,000 euros.” What is the main problem?", options:[
     {t:"The average hides that the second 1,000 euros added far fewer visitors; the next 1,000 may add even fewer", ok:true, why:"Right. Decisions should rest on what the next 1,000 euros adds, and that has already fallen from 10,000 to 1,500."},
     {t:"Averages can never be used in economics", why:"Averages are useful, but not for deciding about the next unit."},
     {t:"Ads never work", why:"The first 1,000 euros clearly worked. The question is what more spending adds."},
     {t:"The manager forgot to count the sunk cost of the first 1,000 euros, which should be added to the cost of the second", why:"Sunk costs shouldn’t be counted. The problem is using the average instead of the marginal figure."}]},
   {id:"e2u13-q24", lesson:"e2u13-l4", level:3, q:"A bus company already runs 8 buses on a route. A 9th bus would carry 40 extra passengers a day and cost more than their fares. But the city wants fewer people driving. What is the best economic description of this choice?", options:[
     {t:"The 9th bus’s marginal cost exceeds its fare income, but there may be other benefits, like less traffic, that the city could weigh", ok:true, why:"Right. Marginal thinking counts all the extra benefits and costs, including ones that don’t appear in fares. The city then has to judge how much they are worth."},
     {t:"The 9th bus is clearly worth it, because 8 buses were worth it", why:"The first 8 buses don’t tell you what the 9th adds. Look at the margin."},
     {t:"The 9th bus is never worth it, because fares don’t cover it", why:"Fares are not the only benefit. Less traffic or pollution may matter too."},
     {t:"The company should look at the average cost per bus across all 9 buses, and add the 9th only if that average is below the fare income", why:"The average hides what the 9th bus adds. Use marginal figures."}]},
   /* ---- Lesson 5 (e2u13-l5) ---- */
   {id:"e2u13-q25", lesson:"e2u13-l5", level:1, q:"What is an **incentive**?", options:[
     {t:"Anything that makes one choice more or less attractive than another", ok:true, why:"Right. Rewards and penalties of any kind, money or not, are incentives."},
     {t:"A payment from the government to people who do what it wants them to do", why:"Some incentives are payments, but praise, fines, prices and duty are incentives too."},
     {t:"A law that forbids something", why:"A ban can create incentives, but incentives are much wider than laws."},
     {t:"The price of a good after tax", why:"A price is one kind of incentive, not the definition."}]},
   {id:"e2u13-q26", lesson:"e2u13-l5", level:1, q:"In the Hanoi rat reward of 1902, what did people bring to officials to claim the reward?", options:[
     {t:"Whole dead rats", why:"Officials didn’t want piles of dead rats, so they asked for something smaller."},
     {t:"Rat tails", ok:true, why:"Right. Paying for tails made it possible to cut off a tail and let the rat live, or even breed rats."},
     {t:"Photographs of rats", why:"Officials asked for tails, which were small and easy to count."},
     {t:"Written reports", why:"The reward was paid for each tail brought in."}]},
   {id:"e2u13-q27", lesson:"e2u13-l5", level:2, q:"Why did late pickups **rise** in the day-care centers that introduced a small fine?", options:[
     {t:"The fine was so large that parents stopped caring about the rules and simply paid it every time", why:"The fine was small. The researchers’ explanation is that it felt like a price."},
     {t:"Parents seemed to treat the fine as a price for extra care, which replaced their sense of duty", ok:true, why:"Right. Gneezy and Rustichini’s title, “A Fine Is a Price”, sums up this explanation."},
     {t:"The teachers asked parents to come later", why:"Nothing suggests this. The change followed the fine."},
     {t:"Parents didn’t know about the fine", why:"If they hadn’t known, their behavior wouldn’t have changed after it was introduced."}]},
   {id:"e2u13-q28", lesson:"e2u13-l5", level:2, q:"A city bans cars with even-numbered plates from driving on Mondays to cut traffic. What response would most clearly **work against** the goal?", options:[
     {t:"Some families buy a second car with an odd-numbered plate", ok:true, why:"Right. This gets around the rule and may even add cars, as happened in Mexico City."},
     {t:"Some people take the bus on Mondays", why:"That is what the rule intended."},
     {t:"Some people work from home on Mondays", why:"That reduces traffic, as intended."},
     {t:"Some people share rides on Mondays", why:"Sharing rides cuts the number of cars, as intended."}]},
   {id:"e2u13-q29", lesson:"e2u13-l5", level:3, q:"A government pays police units a bonus for each arrest. A year later, arrests are up, but serious crime has not fallen. Which explanation fits this lesson best?", options:[
     {t:"The bonus rewarded an easy number, so units may have made more minor arrests instead of preventing serious crime", ok:true, why:"Right. When a measure becomes a target, people work to hit the number, which may not match the goal (Goodhart’s law)."},
     {t:"Police don’t respond to incentives, so a bonus can’t change what officers actually choose to do on the job each day", why:"Arrests rose, so they did respond. The incentive pointed at the wrong target."},
     {t:"Crime always rises when arrests rise", why:"Nothing in the lesson supports this. The issue is what the bonus rewarded."},
     {t:"The bonus was a moral incentive", why:"A bonus is a money incentive. The problem is what it was tied to."}]},
   {id:"e2u13-q30", lesson:"e2u13-l5", level:3, q:"A village has always cleaned its well together, out of a sense of shared duty. The council now plans to pay people a small amount for each hour of cleaning. Based on the lesson, what is a real risk?", options:[
     {t:"The payment could replace the sense of duty, so some people stop helping unless they are paid enough", ok:true, why:"Right. As in the day-care study, money can push out a moral or social incentive that already worked."},
     {t:"Nobody will ever clean the well again", why:"That is too strong. Some will still help; the risk is that duty weakens."},
     {t:"Payments always work better than duty", why:"The lesson shows that money can sometimes weaken an existing habit."},
     {t:"There is no risk, because incentives always add up: duty plus money gives people two good reasons to help", why:"Incentives can work against each other. Adding money can reduce a moral incentive."}]},
   /* ---- Lesson 6 (e2u13-l6) ---- */
   {id:"e2u13-q31", lesson:"e2u13-l6", level:1, q:"What does **discounting** do?", options:[
     {t:"It works out what a future amount is worth today", ok:true, why:"Right. Discounting moves an amount backward in time to its present value."},
     {t:"It lowers the price of a good during a sale in a shop", why:"That is the everyday meaning. In economics, discounting is about time."},
     {t:"It adds interest to savings", why:"Adding interest moves money forward. Discounting moves it backward."},
     {t:"It removes inflation from prices", why:"Removing inflation is a different adjustment, taught in Unit 11."}]},
   {id:"e2u13-q32", lesson:"e2u13-l6", level:1, q:"In economics, what is **interest**?", options:[
     {t:"A tax on savings", why:"Taxes are paid to governments. Interest is paid by a borrower to a lender."},
     {t:"The price paid for using money now instead of later", ok:true, why:"Right. A borrower pays it; a saver or lender earns it."},
     {t:"A fee for opening a bank account", why:"Fees are charges for services. Interest is a payment for the use of money over time."},
     {t:"The rise in prices in general", why:"That is inflation."}]},
   {id:"e2u13-q33", lesson:"e2u13-l6", level:2, q:"At 10% a year, what is 1,100 euros received in one year worth today?", options:[
     {t:"990 euros", why:"This subtracts 10% of 1,100. To reverse 10% growth, divide by 1.10."},
     {t:"1,000 euros", ok:true, why:"Right. 1,100 ÷ 1.10 = 1,000. Check: 1,000 grows to 1,100 in a year at 10%."},
     {t:"1,100 euros", why:"That ignores the cost of waiting. A future amount is worth less today."},
     {t:"1,210 euros", why:"That moves the money forward another year (× 1.10). Discounting goes backward."}]},
   {id:"e2u13-q34", lesson:"e2u13-l6", level:2, q:"Why does the second year of savings at 5% earn a little more interest than the first year?", options:[
     {t:"Because the bank usually raises the interest rate in the second year", why:"The rate stays at 5%. The amount it applies to has grown."},
     {t:"Because interest is now also earned on the first year’s interest", ok:true, why:"Right. This is compound interest: 5% of 1,050 is more than 5% of 1,000."},
     {t:"Because of inflation", why:"Inflation changes what money buys. It doesn’t change the interest the bank pays."},
     {t:"Because savers pay a fee in the first year", why:"Nothing about fees is involved. The difference comes from interest on interest."}]},
   {id:"e2u13-q35", lesson:"e2u13-l6", level:3, q:"A town compares two projects with the same cost today. Project A gives its benefits within 3 years. Project B gives the same total benefits, but spread over years 20 to 40. The town uses a high discount rate. What will its calculation probably show?", options:[
     {t:"Project A looks better, because a high rate shrinks benefits far in the future a lot", ok:true, why:"Right. The further away a benefit is, the more a high discount rate reduces its present value."},
     {t:"Project B looks better, because its benefits last much longer and help more future people", why:"They come later, and a high rate gives late benefits little weight."},
     {t:"They look the same, because the totals are equal", why:"Equal totals at different times have different present values."},
     {t:"The discount rate doesn’t affect projects with the same cost", why:"The rate affects the value of the benefits, which differ in timing."}]},
   {id:"e2u13-q36", lesson:"e2u13-l6", level:3, q:"Diego earns little and has no savings. He chooses 9,000 pesos now instead of 10,000 pesos in three months. A friend calls this irrational. What does the lesson suggest?", options:[
     {t:"His friend is right: waiting always pays", why:"Waiting has costs, and for Diego they may be high."},
     {t:"His choice may be sensible: with no savings, money now may cover urgent needs, and the later payment carries risk", ok:true, why:"Right. Circumstances change how much the present matters. When money is very short, the present has to come first."},
     {t:"He should have taken a loan to cover his needs now, then safely waited three months for the full 10,000 pesos instead", why:"A loan has its own costs and risks, and the lesson gives no advice on borrowing."},
     {t:"Interest rates don’t affect choices like this", why:"The cost of waiting, including interest and risk, is exactly what this choice is about."}]},
   /* ---- Lesson 7 (e2u13-l7) ---- */
   {id:"e2u13-q37", lesson:"e2u13-l7", level:1, q:"What is a **comparative advantage**?", options:[
     {t:"Being able to make more of a good than someone else, using the same amount of time", why:"That is absolute advantage."},
     {t:"Being able to make a good at a lower opportunity cost than someone else", ok:true, why:"Right. Comparative advantage compares what each producer gives up."},
     {t:"Having lower wages than another country", why:"Wages can matter, but comparative advantage is defined by opportunity cost."},
     {t:"Being the only producer of a good", why:"That is a monopoly, a topic in Unit 10."}]},
   {id:"e2u13-q38", lesson:"e2u13-l7", level:1, q:"In Adam Smith’s pin factory (1776), about how many pins did ten specialized workers make in a day?", options:[
     {t:"About 48,000", ok:true, why:"Right. Smith wrote “upwards of forty-eight thousand pins in a day”, about 4,800 each."},
     {t:"About 200", why:"Smith said a worker alone could not make twenty, perhaps not one. Ten specialized workers made far more."},
     {t:"About 4,800", why:"That is about the number per worker, not the total for ten."},
     {t:"About 1 million", why:"Smith’s figure was upwards of 48,000."}]},
   {id:"e2u13-q39", lesson:"e2u13-l7", level:2, q:"In an hour, Fatima can type 10 pages or answer 20 emails. Omar can type 4 pages or answer 4 emails. Who has the comparative advantage in **typing pages**?", options:[
     {t:"Fatima, because she types more pages in an hour than Omar does, 10 against 4", why:"That is absolute advantage. Compare what each gives up to type one page."},
     {t:"Omar, because a page costs him 1 email, while it costs Fatima 2 emails", ok:true, why:"Right. Omar: 4 ÷ 4 = 1 email per page. Fatima: 20 ÷ 10 = 2 emails per page. Omar’s cost is lower."},
     {t:"Neither, because Fatima is better at both", why:"Each person has a comparative advantage in something, even if one is better at both."},
     {t:"Both have the same opportunity cost", why:"Their costs differ: 1 email for Omar, 2 for Fatima."}]},
   {id:"e2u13-q40", lesson:"e2u13-l7", level:2, q:"In Ricardo’s 1817 example, why should England export cloth even though Portugal can make cloth with fewer workers?", options:[
     {t:"Because England’s opportunity cost of cloth, in wine given up, is lower than Portugal’s", ok:true, why:"Right. Cloth is England’s relatively cheaper good, so that is its comparative advantage."},
     {t:"Because England has an absolute advantage in cloth, needing fewer workers to make it than Portugal", why:"Portugal needs fewer workers for cloth (90 against 100), so England has no absolute advantage."},
     {t:"Because Portugal doesn’t want cloth", why:"Portugal imports cloth in the example. The reason is opportunity cost."},
     {t:"Because wine can’t be traded", why:"Wine is traded in the example: Portugal exports it."}]},
   {id:"e2u13-q41", lesson:"e2u13-l7", level:3, q:"Two neighbors, Kai and Lina, both grow vegetables and fix bicycles. Lina is faster at both. Kai says: “I should do everything myself, because Lina won’t gain anything from me.” What is wrong with his reasoning?", options:[
     {t:"If their opportunity costs differ, both can gain by each specializing in their lower-cost task and trading", ok:true, why:"Right. Gains depend on comparative advantage, not on who is faster at everything."},
     {t:"Nothing: if Lina is faster at both, trade can’t help either of them", why:"This confuses absolute and comparative advantage. Both can gain."},
     {t:"Lina should do everything for both of them", why:"Lina’s time is scarce. Doing everything would cost her more than trading."},
     {t:"Kai should stop working", why:"Kai’s work still has value where his opportunity cost is lower."}]},
   {id:"e2u13-q42", lesson:"e2u13-l7", level:3, q:"A report says: “Since trade with other countries grew, the country’s total income rose. So every worker is better off.” What is the main problem with the conclusion?", options:[
     {t:"A rise in total income can hide losses for some groups, such as workers in industries that face new imports", ok:true, why:"Right. Total gains and individual losses can happen at the same time."},
     {t:"Trade never raises a country’s total income, so the rise in total income must have come from something else entirely", why:"Comparative advantage shows how trade can raise total output. The problem is about who gains."},
     {t:"Workers are never affected by trade", why:"Workers in industries facing new imports can be strongly affected."},
     {t:"Total income can’t be measured", why:"It can be measured (Unit 11). The problem is jumping from the total to every worker."}]},
   /* ---- Lesson 8 (e2u13-l8) ---- */
   {id:"e2u13-q43", lesson:"e2u13-l8", level:1, q:"What does a **production possibilities frontier** show?", options:[
     {t:"The combinations of two goods an economy can make when it uses all its resources and current technology", ok:true, why:"Right. It is the society’s menu of what is possible."},
     {t:"The prices of two goods in a market", why:"Prices come from supply and demand (Unit 10). The PPF shows what can be produced."},
     {t:"What a society should produce", why:"It shows what is possible. Which point is best depends on values."},
     {t:"How much of each of two goods one person can afford to buy with a fixed weekly budget at today’s prices in the shops", why:"That is a budget constraint (Lesson 2)."}]},
   {id:"e2u13-q44", lesson:"e2u13-l8", level:1, q:"A point **inside** a country’s PPF means that…", options:[
     {t:"the country can’t produce that combination", why:"Points outside the frontier can’t be reached. Points inside can."},
     {t:"some resources are unused or used badly", ok:true, why:"Right. The economy could make more of both goods."},
     {t:"the country is as efficient as possible", why:"Productive efficiency means being on the frontier, not inside it."},
     {t:"the country trades with others", why:"Trade lets a country consume outside its frontier; it says nothing about points inside."}]},
   {id:"e2u13-q45", lesson:"e2u13-l8", level:2, q:"A country can make 60 tractors and 200 tonnes of wheat, or 70 tractors and 170 tonnes of wheat, using all its resources. What is the opportunity cost of each of the 10 extra tractors?", options:[
     {t:"3 tonnes of wheat", ok:true, why:"Right. 200 − 170 = 30 tonnes for 10 tractors, so 30 ÷ 10 = 3 tonnes each."},
     {t:"30 tonnes of wheat", why:"30 tonnes is the cost of all 10 tractors. Divide by 10."},
     {t:"10 tractors", why:"Opportunity cost is measured in what is given up, here wheat."},
     {t:"170 tonnes of wheat", why:"That is the wheat still produced, not the wheat given up."}]},
   {id:"e2u13-q46", lesson:"e2u13-l8", level:2, q:"Which event would shift a country’s PPF **outward**?", options:[
     {t:"A rise in unemployment", why:"That moves the economy to a point inside the frontier; the frontier itself doesn’t move."},
     {t:"A large flood that destroys many roads, bridges and factories across the country", why:"Losing capital shifts the frontier inward."},
     {t:"A new technology that lets factories make more with the same workers", ok:true, why:"Right. Better technology raises what the economy can make."},
     {t:"A change in what people prefer to buy", why:"Preferences change which point is chosen, not where the frontier is."}]},
   {id:"e2u13-q47", lesson:"e2u13-l8", level:3, q:"A country is on its PPF. Its leaders promise “more hospitals, more schools and lower taxes, all next year, with no cuts anywhere”. Based on the PPF, what is the most reasonable response?", options:[
     {t:"If resources are fully used, more of some goods needs less of others, unless the frontier shifts out or unused resources exist", ok:true, why:"Right. On the frontier, more of one thing has an opportunity cost. The promise would need growth, unused resources, or trade-offs somewhere."},
     {t:"It is always possible, because governments can make more of everything", why:"Governments face the same frontier as everyone else in the economy."},
     {t:"It is impossible, because the frontier can never shift", why:"The frontier can shift out with growth, but usually not quickly."},
     {t:"Hospitals and schools are not goods, so the PPF doesn’t apply", why:"They use workers, land and materials, so the PPF logic applies."}]},
   {id:"e2u13-q48", lesson:"e2u13-l8", level:3, q:"Country X makes mostly consumer goods today. Country Y makes more machines and fewer consumer goods. Both are on their frontiers. What does the PPF model suggest about the future?", options:[
     {t:"Country Y’s frontier may shift out faster, because more machines today raise what it can make later", ok:true, why:"Right. Capital goods today can raise future output: a now-or-later trade-off for a whole society."},
     {t:"Country X will grow faster, because people who enjoy more consumer goods now are happier and work harder", why:"Consumer goods raise well-being now but do less to raise future output."},
     {t:"Both frontiers will stay the same", why:"Investment in machines can shift a frontier out over time."},
     {t:"Country Y is inside its frontier", why:"The question says both are on their frontiers."}]},
   /* ---- Lesson 9 (e2u13-l9) ---- */
   {id:"e2u13-q49", lesson:"e2u13-l9", level:1, q:"Which is a **normative** statement?", options:[
     {t:"Inflation was 4% last year.", why:"This is positive: it can be checked against data."},
     {t:"A higher tax on cigarettes reduces smoking.", why:"This is positive: evidence can test it."},
     {t:"Health care should be free for everyone.", ok:true, why:"Right. “Should” signals a judgment about values."},
     {t:"Most workers in the city travel by bus.", why:"This is positive: a survey can check it."}]},
   {id:"e2u13-q50", lesson:"e2u13-l9", level:1, q:"What is an **economic model**?", options:[
     {t:"A simplified picture of part of the economy, built to answer a question", ok:true, why:"Right. Models keep what matters for a question and leave out the rest."},
     {t:"A full copy of the real economy", why:"No model includes everything. That would be as useless as a map the size of the country."},
     {t:"A forecast of growth and inflation that a government publishes each year for planning", why:"Forecasts may use models, but a model is the simplified picture itself."},
     {t:"An economist who appears in advertisements", why:"In economics, a model is a tool for thinking, not a person."}]},
   {id:"e2u13-q51", lesson:"e2u13-l9", level:2, q:"A study finds that when bus fares fell, more people rode the bus. But a new subway line closed in the same month. Which assumption is most clearly broken?", options:[
     {t:"*Ceteris paribus*: other things that affect bus riding did not stay the same", ok:true, why:"Right. The subway closure also pushed people onto buses, so the fare change can’t be judged alone."},
     {t:"Rational choice: riders acted against their own goals when they switched to the bus", why:"Taking the bus when the subway closes is sensible. The problem is the other change."},
     {t:"Scarcity: buses were not scarce", why:"Scarcity isn’t the issue. Two things changed at the same time."},
     {t:"Specialization: riders didn’t specialize", why:"Specialization has nothing to do with this test."}]},
   {id:"e2u13-q52", lesson:"e2u13-l9", level:2, q:"What does the assumption of **rational choice** mean in economic models?", options:[
     {t:"People are selfish and care only about money, never about family, friends or others", why:"Goals can include family, community or kindness. Rational choice is about pursuing your goals."},
     {t:"People choose the option that best serves their goals, given what they know", ok:true, why:"Right. It is a simplifying assumption, and behavioral economics studies where it fails."},
     {t:"People never make mistakes", why:"The assumption is a simplification. Economists know people make mistakes."},
     {t:"People always do what experts recommend", why:"Rational choice is about each person’s own goals, not experts’ advice."}]},
   {id:"e2u13-q53", lesson:"e2u13-l9", level:3, q:"Two economists agree on every number in a report about raising the retirement age. One supports the change; the other opposes it. Which statement fits best?", options:[
     {t:"Their disagreement is normative: they weigh the same effects, such as public spending and older workers’ health, differently", ok:true, why:"Right. When the facts are shared, the remaining disagreement is about values."},
     {t:"One of them must have made a calculation error", why:"They agree on all the numbers, so the difference isn’t a calculation."},
     {t:"Their disagreement is positive and more data will settle it", why:"They already agree on the data. More data won’t settle a value judgment."},
     {t:"They are not really economists", why:"Economists can share the facts and still hold different values."}]},
   {id:"e2u13-q54", lesson:"e2u13-l9", level:3, q:"A model predicted fuel sales well for ten years. Then a fast switch to electric cars made its forecasts badly wrong. What does this case show?", options:[
     {t:"A model can predict well while conditions stay the same, then fail when something it left out changes", ok:true, why:"Right. This is why many economists say assumptions matter as well as past predictions."},
     {t:"The model was always useless", why:"It was useful for ten years. Its limits showed when conditions changed."},
     {t:"Models should include every possible future change, so that they never give a badly wrong forecast again", why:"No model can include everything. Models need testing and revising as conditions change."},
     {t:"Data can never test models", why:"The data showed exactly where the model failed."}]},
   /* ---- Lesson 10 (e2u13-l10) ---- */
   {id:"e2u13-q55", lesson:"e2u13-l10", level:1, q:"What is a **natural experiment**?", options:[
     {t:"A situation where an event or rule, not the researcher, creates comparable groups that differ in one way", ok:true, why:"Right. The researcher uses an event they didn’t design, like a lottery or a sudden change, as if it were an experiment."},
     {t:"An experiment done outdoors", why:"“Natural” refers to how the groups were formed, not where the study happens."},
     {t:"An experiment on plants or animals, done in their natural setting, such as a forest, instead of in a laboratory", why:"In economics, natural experiments are usually about people, firms and places."},
     {t:"A survey of people’s opinions", why:"A survey doesn’t create comparable groups by itself."}]},
   {id:"e2u13-q56", lesson:"e2u13-l10", level:1, q:"Cities with more police officers often have more crime. Which explanation is an example of **reverse causality**?", options:[
     {t:"Police cause crime", why:"That is the direct reading of the correlation, which the lesson questions."},
     {t:"Cities send more police where there is more crime", ok:true, why:"Right. The cause runs from crime to police, not the other way."},
     {t:"Big cities have both more police and more crime", why:"That is a third factor (city size), not reverse causality."},
     {t:"The numbers moved together by chance in the cities studied", why:"Chance is a different explanation from reverse causality."}]},
   {id:"e2u13-q57", lesson:"e2u13-l10", level:2, q:"A study finds that workers who took an evening course earn more than workers who didn’t. Which is the strongest reason to doubt that the course caused the higher pay?", options:[
     {t:"Workers who chose the course may have been more motivated to begin with", ok:true, why:"Right. Motivation is a third factor that could raise both course-taking and pay."},
     {t:"Evening courses are held at night, when workers are tired after their day jobs", why:"The time of day doesn’t explain the difference in pay."},
     {t:"Some workers earn a lot", why:"High earners exist in both groups. The issue is whether the groups were alike to begin with."},
     {t:"Courses cost money", why:"Cost doesn’t explain why course-takers earn more."}]},
   {id:"e2u13-q58", lesson:"e2u13-l10", level:2, q:"Why are some economic questions, like the effect of a central bank’s interest rate, hard to test with a randomized controlled trial?", options:[
     {t:"Because you can’t randomly give one interest rate to some people in a country and another rate to the rest", ok:true, why:"Right. A national interest rate applies to everyone, so it can’t be assigned by lottery."},
     {t:"Because economists don’t like experiments", why:"Many economists run experiments. The limit here is practical."},
     {t:"Because interest rates never change", why:"They change often. The problem is that one rate applies to the whole country."},
     {t:"Because randomized experiments are only used in medicine and biology, to test new drugs and treatments on patients", why:"Economists run many trials, for example on poverty programs."}]},
   {id:"e2u13-q59", lesson:"e2u13-l10", level:3, q:"The 1980 Mariel boatlift added about 7% to Miami’s workers. Why do researchers disagree about its effect on wages?", options:[
     {t:"They compared different groups of workers and cities with different methods, and the samples were small", ok:true, why:"Right. Card, Borjas, and Peri and Yasenov made different choices about whom to compare and how, which changed the results."},
     {t:"Some researchers made up their data", why:"Nothing suggests this. The differences come from method choices."},
     {t:"The boatlift never happened", why:"It is a well-documented event of 1980."},
     {t:"Natural experiments always give the same answer", why:"The case shows they can give different answers depending on the choices made."}]},
   {id:"e2u13-q60", lesson:"e2u13-l10", level:3, q:"A town offers free bus passes to 300 older residents chosen by lottery from 600 who applied. A year later, the pass holders visit the doctor more often. What can the town most reasonably conclude?", options:[
     {t:"The free pass probably caused more doctor visits, because the lottery made the two groups alike", ok:true, why:"Right. Random selection balances other factors, so the pass is the most likely cause."},
     {t:"Nothing at all, because it is only a correlation between two things, and a correlation never shows a cause", why:"The lottery makes the two groups alike, so this is more than a simple link between two things."},
     {t:"Older people always visit the doctor more", why:"Both groups were older residents. The comparison removes this."},
     {t:"The result will hold in every country", why:"A trial in one town may not hold everywhere. That is one of its limits."}]},
   /* ---- Lesson 11 (e2u13-l11) ---- */
   {id:"e2u13-q61", lesson:"e2u13-l11", level:1, q:"In a **command economy**, who mainly decides what to produce?", options:[
     {t:"Households and private firms, through prices", why:"That describes a market economy."},
     {t:"The government, through a central plan", ok:true, why:"Right. A plan sets what is made, how much and for whom."},
     {t:"Custom and tradition", why:"That describes a traditional economy."},
     {t:"Foreign countries", why:"Command economies are run by their own governments."}]},
   {id:"e2u13-q62", lesson:"e2u13-l11", level:1, q:"Which statement about real economies today is accurate?", options:[
     {t:"Most are pure market economies", why:"No country has zero government role."},
     {t:"Almost all are mixed economies, combining markets and government", ok:true, why:"Right. They differ in the mix, not in whether they mix."},
     {t:"Most are traditional economies", why:"Custom matters everywhere, but few whole countries run on tradition alone."},
     {t:"Most are command economies, in which the government plans most production", why:"Most former command economies moved toward markets from the late 1970s on."}]},
   {id:"e2u13-q63", lesson:"e2u13-l11", level:2, q:"In a market economy, the price of tomatoes rises sharply after a storm. What is the price change mainly doing?", options:[
     {t:"Telling buyers to use fewer tomatoes and sellers to bring more, without a planner", ok:true, why:"Right. Prices carry information and incentives to both sides."},
     {t:"Punishing farmers for the storm", why:"Farmers who still have tomatoes may earn more. The price is a signal, not a punishment."},
     {t:"Showing that the market has failed, because tomatoes are now too expensive for many people", why:"Prices rising when supply falls is how markets normally respond."},
     {t:"Making tomatoes no longer scarce", why:"Tomatoes are still scarce. The price helps decide who uses the smaller supply."}]},
   {id:"e2u13-q64", lesson:"e2u13-l11", level:2, q:"A fishing community shares its fishing grounds by rules handed down for generations, and fish stocks have stayed healthy. Which statement fits this lesson best?", options:[
     {t:"Rules handed down over time can keep a shared resource healthy, as Ostrom found", ok:true, why:"Right. Customary systems can protect shared resources over long periods."},
     {t:"The community is backward because it uses tradition", why:"“Traditional” describes how decisions are made, not whether people are modern."},
     {t:"Only markets can protect fish stocks", why:"This case, and Ostrom’s research, show that other arrangements can work too."},
     {t:"The government must be running the fishing grounds, since healthy stocks need official rules", why:"Here, community rules and custom do the managing."}]},
   {id:"e2u13-q65", lesson:"e2u13-l11", level:3, q:"A planning office sets the number of winter coats each factory must make. One year, a warm winter means many coats go unsold, while some towns have no umbrellas during heavy rains. Which idea best explains the problem?", options:[
     {t:"The knowledge problem: planners couldn’t gather and act on scattered, changing information in time", ok:true, why:"Right. Hayek argued that prices spread this kind of local, fast-changing knowledge better than a plan."},
     {t:"Scarcity has ended in that country", why:"Scarcity remains; the plan put resources in the wrong places."},
     {t:"Comparative advantage", why:"Ricardo’s idea is about who should make what for trade. It doesn’t explain a plan that misses local needs."},
     {t:"Sunk costs", why:"Sunk costs are past spending. The problem here is missing information."}]},
   {id:"e2u13-q66", lesson:"e2u13-l11", level:3, q:"Two people argue. Amina says the government should run all hospitals. Joon says hospitals should be private, with help for poor patients. Which description is fairest?", options:[
     {t:"They are arguing about the mix of government and markets, which involves both evidence and values", ok:true, why:"Right. Evidence can show what each design does; values decide how to weigh outcomes like cost, access and choice."},
     {t:"Amina wants a command economy and Joon wants a pure market economy", why:"Both proposals are mixes. Joon includes help from government; Amina’s country would still have markets elsewhere."},
     {t:"Economists have already settled which one is right", why:"Economists disagree, and the answer depends partly on values."},
     {t:"Only one of them is talking about economics", why:"Both are discussing how to answer the “how” and “for whom” questions."}]},
   /* ---- Lesson 12 (e2u13-l12) ---- */
   {id:"e2u13-q67", lesson:"e2u13-l12", level:1, q:"Which thinker set out the idea of **comparative advantage** in 1817?", options:[
     {t:"Adam Smith", why:"Smith wrote about the division of labor in 1776. Comparative advantage came from Ricardo."},
     {t:"David Ricardo", ok:true, why:"Right. Ricardo explained it in *On the Principles of Political Economy and Taxation* (1817)."},
     {t:"Karl Marx", why:"Marx wrote a critique of capitalism; *Capital* appeared in 1867."},
     {t:"Milton Friedman", why:"Friedman worked on money and inflation in the 20th century."}]},
   {id:"e2u13-q68", lesson:"e2u13-l12", level:1, q:"What did Elinor Ostrom show in *Governing the Commons* (1990)?", options:[
     {t:"Shared resources are always overused unless a government or private owner takes control", why:"That is close to Hardin’s 1968 argument. Ostrom found many counter-examples."},
     {t:"Many communities manage shared resources well with their own rules", ok:true, why:"Right. She documented cases that lasted for centuries."},
     {t:"Only governments can protect forests", why:"Ostrom showed that community rules can work too."},
     {t:"Inflation comes from too much money", why:"That is Friedman’s monetarism."}]},
   {id:"e2u13-q69", lesson:"e2u13-l12", level:2, q:"A speaker says: “In this deep recession, the government should borrow and spend to support demand and jobs.” Which thinker’s argument is this closest to?", options:[
     {t:"John Maynard Keynes", ok:true, why:"Right. Keynes argued for government spending to support demand when unemployment is high."},
     {t:"Friedrich Hayek", why:"Hayek was wary of government management of the economy."},
     {t:"Milton Friedman", why:"Friedman focused on money and argued for a smaller role for government."},
     {t:"David Ricardo", why:"Ricardo worked on trade and rent, long before modern recession policy."}]},
   {id:"e2u13-q70", lesson:"e2u13-l12", level:2, q:"Which statement presents Karl Marx **fairly**?", options:[
     {t:"He said capitalism exploits workers. Critics note his predicted revolutions didn’t come; supporters still use his ideas.", ok:true, why:"Right. It states his argument, a main criticism and a supporter’s view."},
     {t:"Marx was simply wrong about everything", why:"This dismisses him without stating his argument or the debate."},
     {t:"Marx proved that capitalism will end next century", why:"“Proved” is too strong; his predictions are debated."},
     {t:"Marx designed the Soviet five-year plans", why:"Marx died in 1883; the first five-year plan began in 1928."}]},
   {id:"e2u13-q71", lesson:"e2u13-l12", level:3, q:"A region has enough rice in total, yet many day laborers go hungry after their wages collapse. Which thinker’s work best explains this?", options:[
     {t:"Amartya Sen, who argued that famines can happen when groups lose the means to get food, even if food exists", ok:true, why:"Right. This is the core of *Poverty and Famines* (1981)."},
     {t:"Adam Smith, who described the pin factory", why:"The division of labor doesn’t explain why food fails to reach people who have it nearby."},
     {t:"Elinor Ostrom, who studied how communities share land, water and other resources, including farmland and rice fields", why:"Ostrom studied the governance of commons, not famine."},
     {t:"Milton Friedman, who studied money and inflation", why:"Friedman’s work was about money and prices, not this kind of famine."}]},
   {id:"e2u13-q72", lesson:"e2u13-l12", level:3, q:"A government plans to replace a fishing village’s long-standing rules with a new national license system, saying “shared resources are always ruined without the state”. Whose research most directly questions that reason?", options:[
     {t:"Elinor Ostrom’s, which found many villages that look after shared land well with their own rules", ok:true, why:"Right. Ostrom’s cases challenge the idea that commons always fail without the state or markets."},
     {t:"Karl Marx’s, which predicted that capitalism would one day be replaced by a society without classes", why:"Marx wrote about class and capitalism, not about how fishing communities manage stocks."},
     {t:"John Maynard Keynes’s, on spending in slumps", why:"Keynes’s work was about total spending and unemployment."},
     {t:"David Ricardo’s, on comparative advantage", why:"Ricardo’s work was about trade between producers."}]}
  ]
});

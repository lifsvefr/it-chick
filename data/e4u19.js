/* International Studies · Migration Studies Unit 1 (e4u19; moved from the Social Science Primers, Dec 2026) · Who moves, and how we count them (redone Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e4u19", track:"e4", n:19, title:"Who moves, and how we count them", icon:"🧳",
  blurb:"Twelve lessons on the basics of migration studies. Learn who counts as a migrant and why definitions differ, then sort moves by place, reason and time. Meet family, student and lifestyle migration, the words that carry assumptions, and the precise legal words for refugees, asylum seekers, internally displaced and stateless people. Then count: stocks, flows, net migration and where the numbers fall short, with small sums on the practice sheet. Last, a history of human movement told from every region.",
  goals:[
    "Explain what migration studies is. Tell apart three definitions of a migrant: the UN statistical one, IOM’s broad working one, and everyday use",
    "Classify moves as internal or international, by main reason and by time pattern. Use “irregular” and explain the debate about “illegal”",
    "Define refugee, asylum seeker, internally displaced person and stateless person precisely. Quote the latest UNHCR figures with their source and date",
    "Tell stocks from flows, calculate net migration and a rate per 1,000 people, name the main data sources and their gaps, and read a migration statistic critically",
    "Describe major migrations in history across all regions. They range from early human journeys and the slave trade to guest workers, the Gulf and today’s mostly regional movement"
  ],
  read:[
    {book:"imis", where:"Chapter 1 “An Introduction to Migration Studies: The Rise and Coming of Age of a Research Field” (Scholten, Pisarevskaya & Levy), Chapter 2 “Migration Histories” (Schrover), Chapter 6 “Migration Forms: What Forms of Migration Can Be Distinguished?” (Talleraas), Chapter 8 “Family Migration”, Chapter 9 “Humanitarian Migration” (Talleraas, Brekke & Buhr), Chapter 11 “Student Mobilities”, Chapter 12 “Irregular Migration” (Spencer & Triandafyllidou) and Chapter 27 “Migration Statistics” (Kraler & Reichel)", note:"Academic chapters written for university students. Read each one after the matching lesson: the lessons build the background the chapters assume."},
    {book:"wmr", where:"Chapter 1 “Report overview: migration during a time of increasing disruption and distortion” and Part I “Key data and information on migration and migrants”", note:"The latest global and regional figures, explained by IOM’s research team. Good for checking any number you meet in the news."},
    {book:"soc", where:"Chapter 20, Section 20.1 “Demography and Population”", note:"A short sociology view of migration as one of the three forces (with births and deaths) that change a population."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Who counts as a migrant ===================== */
  {id:"e4u19-l1", title:"What migration studies is, and who counts as a migrant", minutes:95,
   hook:{q:"International migrants live in a country other than the one where they were born. According to the United Nations’ latest estimate (mid-2024), roughly what share of the world’s people were international migrants?", options:["About 1 in 100 (1%)","About 1 in 27 (3.7%)","About 1 in 10 (10%)","About 1 in 4 (25%)"], answer:1, reveal:"**About 1 in 27, or 3.7 percent.** UN DESA estimated 304 million international migrants in mid-2024. That is more people than ever before, yet still a small share of humanity. Most people live in the country where they were born. This lesson explains who counts as a migrant, and why different organizations answer that question differently."},
   goals:[
     "Describe migration studies as a field that uses many subjects, and name the questions each one asks",
     "Explain the UN statistical definition of an international migrant, with long-term and short-term migrants",
     "Explain IOM’s broad working definition of “migrant”, and how it differs from the UN one and from everyday use",
     "Explain why two honest figures about “migrants” can be very different"
   ],
   learn:[
    {h:"One street, many journeys", body:[
      {lead:"Walk down almost any street in the world and you will pass people who have moved."},
      "Picture one apartment building. Lucía grew up in a farming village. She moved to the capital city of her own country for a job in a hospital. Kenji’s grandmother crossed an ocean fifty years ago and never went back. Amara is spending two years abroad for a master’s degree. Sione works on farms in another country for a few months each year, then goes home. Fatima’s family fled fighting and now waits for a decision on their request for protection.",
      "Are they all migrants? Most people would say some of them are and some aren’t, and they wouldn’t agree on which. Lucía never crossed a border. Amara plans to go home. Sione keeps coming and going. Fatima’s family didn’t choose to leave. Kenji’s grandmother has been a citizen of her new country for decades.",
      "These are the questions migration studies asks first. Before we can explain why people move, or what happens when they arrive, we need to be clear about **who** we are talking about. As you’ll see, the answer depends on who is asking and why.",
      {key:"“Migrant” is not one fixed thing. Different people define the word in different ways, for different purposes."},
      {h:"Your turn 1"},
      "Open your notes app. Write the five names: Lucía, Kenji’s grandmother, Amara, Sione and Fatima. Next to each, write **yes** or **no**: would you call this person a migrant? Add one short reason for each. There is no single right answer yet. Keep your list: you will check it against two official definitions in this lesson."
    ]},
    {h:"A field built from many subjects", body:[
      "**Answer to Your turn 1.** People who do this task rarely agree, and that is the point. Many say yes for Sione and Kenji’s grandmother, and hesitate over Lucía (no border) or Amara (she plans to return). Your reasons probably used three things: crossing a border, how long someone stays, and why they moved. Official definitions use the same three things, but they draw the lines in different places.",
      "[[migration-studies|Migration studies]] is the study of [[migration|human movement from place to place]]. It also studies what that movement means for the people who move, the people they leave and the people they join. No single subject owns it. Researchers from many subjects bring their own questions and methods. A field like this is called **interdisciplinary**.",
      {table:[["Subject","A typical question"],["Sociology","How do migrants and their children find a place in a new society?"],["Geography","Where do people move, along which routes, and why there?"],["Economics","How does moving change people’s earnings? What do sending and receiving places gain or lose?"],["Law","Who has the right to enter, stay or be protected? What do treaties require of states?"],["Politics","How do governments decide migration policy, and how do they work together or clash over it?"],["Anthropology","How do people keep family life, faith and culture going across borders?"],["History","How did past migrations shape today’s populations and cities?"],["Demography","How does migration change a population’s size and age structure?"]]}
    ]},
    {h:"How the field grew", body:[
      "The field has old roots. In 1885 and 1889 the geographer Ernst Georg Ravenstein used census records of where people were born, first for Britain and then for many other countries. From them he proposed “laws of migration” (you’ll meet them in {{push-pull-theories|Unit 20}}). Between 1918 and 1920 the sociologists William I. Thomas and Florian Znaniecki published *The Polish Peasant in Europe and America*. This famous study was built partly from letters that migrants wrote home.",
      "Migration studies grew fast from the 1990s. Stephen Castles and Mark Miller’s textbook *The Age of Migration* (first edition 1993) argued that migration had become central to how societies change. Large research networks formed, such as IMISCOE in Europe, which began in 2004. It later produced this unit’s companion book. Migration research centers now exist on every continent.",
      {tip:"When you read migration research, ask which subject it comes from. An economist and an anthropologist can study the same village. They ask very different questions, and both are useful."}
    ]},
    {h:"Who counts as a migrant? The statistical answer", body:[
      "Statisticians need a definition that they can count. The [[united-nations|United Nations]] Department of Economic and Social Affairs (UN DESA) set one out in 1998, in its *Recommendations on Statistics of International Migration*. It says an [[international-migrant|international migrant]] is “any person who changes his or her country of usual residence”.",
      "**[[usual-residence|Usual residence]]** means the place where you normally live and sleep. It is not where you happen to be today. So a tourist, a business traveler or someone visiting family abroad is not an international migrant, however far they travel.",
      "The recommendations then split migrants by how long they stay:",
      {list:[
        "A **[[long-term-migrant|long-term migrant]]** moves to another country for at least a year. The new country becomes their country of usual residence.",
        "A **[[short-term-migrant|short-term migrant]]** moves for at least three months but less than a year. Trips for vacations, visits to friends and relatives, business, medical treatment or religious pilgrimage don’t count. Work and study do count."
      ]},
      "In practice, UN DESA’s global estimates count people living in a country other than their **country of birth**. Some countries don’t record birthplace. For them, UN DESA uses **country of citizenship** instead, so foreign citizens are counted. Take someone who became a citizen of their new country decades ago, like Kenji’s grandmother. In most of the statistics, she still counts as an international migrant.",
      "In 2025 the UN Statistical Commission, where the heads of national statistics offices meet, endorsed revised recommendations, called *Recommendations on Statistics of International Migration and Temporary Mobility*. The basic idea stays the same: an international migrant changes their country of residence. The new version adds better ways to count short stays and back-and-forth movement. Countries will take years to change their own statistics, so you will meet the 1998 time limits for a long time yet.",
      {ex:"Amara’s two-year master’s abroad makes her a long-term international migrant in the statistics, even though she plans to go home.\nSione’s four-month farm season makes him a short-term migrant.\nLucía is not counted at all in international migration figures, because she never left her country.", label:"Example: applying the statistical definition"},
      {h:"Your turn 2"},
      "Use the UN definition. In your notes, label each person **long-term**, **short-term** or **not an international migrant**. The answers are at the start of the next part.",
      {ol:[
        "Priya takes an 18-month nursing contract in another country.",
        "Omar spends two weeks abroad visiting his cousins.",
        "Lin moves abroad for a five-month language course.",
        "Arjun moves from his village to his country’s second city.",
        "Grace moved abroad thirty years ago and is now a citizen there."
      ]}
    ]},
    {h:"IOM’s broad definition, and everyday use", body:[
      "**Answers to Your turn 2.** (1) Priya: long-term, because she stays a year or more. (2) Omar: not an international migrant, because visits to relatives are left out. (3) Lin: short-term, because study counts and five months is between three months and a year. (4) Arjun: not an international migrant, because he crossed no border. (5) Grace: counted as an international migrant in most UN figures, because they use country of birth.",
      "The International Organization for Migration (IOM), the UN’s migration agency, uses a much wider working definition. In its *Glossary on Migration* (2019), IOM calls “migrant” “an umbrella term, not defined under international law”. It reflects “the common lay understanding” of a person who leaves their usual home. That person may move “within a country or across an international border, temporarily or permanently, and for a variety of reasons.”",
      "In plain words: an “umbrella term” is one word that covers many kinds of people. “Lay” means everyday, not legal. Notice three things in IOM’s sentence. It says that international law has **no** agreed legal definition of “migrant”. It includes people who move **within** their own country, like Lucía. And it covers people who move for **any** reason, including people forced to flee.",
      "Everyday use is different again. In news stories and conversation, “migrant” often suggests someone poorer, foreign-looking or recently arrived. A wealthy professional from a rich country who moves abroad is often called an “expat” instead, though the move is the same. Lesson 6 looks at these words.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-soft" x="6" y="6" width="328" height="288" rx="14" stroke-width="2" stroke-dasharray="6 4"/><text x="20" y="30">Everyday speech</text><text class="s" x="20" y="48">varies; often carries ideas about</text><text class="s" x="20" y="64">wealth, origin or race</text><rect class="d-sage" x="22" y="78" width="296" height="200" rx="12" stroke-width="2"/><text x="36" y="102">IOM working definition</text><text class="s" x="36" y="120">anyone who moves from their usual home,</text><text class="s" x="36" y="136">inside a country or across a border,</text><text class="s" x="36" y="152">for any reason</text><rect class="d-lup" x="40" y="168" width="260" height="96" rx="10" stroke-width="2"/><text x="56" y="192">UN statistics</text><text class="s" x="56" y="210">changed country of usual residence</text><text class="s" x="56" y="226">long-term: 1 year or more</text><text class="s" x="56" y="242">short-term: 3 to 12 months</text></svg>', alt:"Three nested boxes. The smallest, inside, is UN statistics: people who changed their country of usual residence; long-term means one year or more, short-term means three to twelve months. Around it is the IOM working definition: anyone who moves from their usual home, inside a country or across a border, for any reason. Around both, with a dashed edge, is everyday speech, which varies and often carries ideas about wealth, origin or race.", cap:"Three answers to “who is a migrant?”. The UN statistical group is inside IOM’s wider one. Everyday speech has no fixed edge."},
      {table:[["Who is asking","Definition","Moves within a country?"],["UN DESA (statistics)","Changed country of usual residence; long-term = 1 year or more","Not included"],["IOM (working definition)","Anyone who moves from their usual residence, within or across borders, for any reason","Included"],["Everyday speech","Varies; often loaded with ideas about wealth, origin or race","Usually not"]]},
      "One more difference matters a great deal. UNHCR, the UN Refugee Agency, stresses that **refugees** have a specific legal status and protection under international law. IOM’s umbrella term includes refugees. UNHCR prefers to speak of “refugees and migrants” as two groups. Lesson 7 explains why that difference has real effects."
    ]},
    {h:"Why two numbers can both be right", body:[
      "Definitions are not a small technical detail. They decide the size of the numbers you read.",
      {ex:"A speech says: “Migrants are less than 4% of the world’s people.”\nA report says: “About one person in eight is a migrant.”\n\nThe speech uses UN DESA’s international migrants: 304 million in 2024, 3.7% of the world.\nThe report uses a wider group that also counts people who moved inside their own country. A UN Development Programme report in 2009 estimated about 740 million internal migrants. Add those to the 2024 international figure and you get about a billion people, roughly one person in eight.\nThe two figures come from different years (2009 and 2024), so the total is only a rough guide. A careful report says so.", label:"Example: one word, two numbers"},
      "Neither source is lying. They count different groups. So when two figures disagree, look for the definition before you decide that one of them is wrong.",
      {warn:"Don’t assume two sources mean the same thing by “migrant”. A figure of 304 million international migrants (UN DESA) and a claim about “migrants” in a speech may be counting quite different people. Always check which definition is in use."},
      {h:"Your turn 3"},
      "Write 3–5 sentences in your notes for a friend who asks, “How many migrants are there in the world?” Use this checklist:",
      {ol:[
        "Say that the answer depends on the definition.",
        "Give the UN figure with its year and what it counts.",
        "Say what a wider definition adds.",
        "Give one tip for reading any migrant figure."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model).** It depends on who you count as a migrant. The UN counted about 304 million international migrants in mid-2024, about 3.7% of the world’s people. That figure counts people living outside the country where they were born. A wider definition, like IOM’s, also counts people who moved inside their own country, and there are far more of them. So before you compare two migrant figures, check which definition each one uses.",
      {table:[["Misconception","Closer to the truth"],["There is one legal definition of “migrant”.","International law has no agreed general definition. UN DESA has a statistical one; IOM has a broad working one."],["Migrants are only people who cross borders.","IOM’s definition and most research include people who move within their own country."],["Once you become a citizen, you stop being a migrant.","In most international statistics you still count, because they use country of birth."],["Most of the world’s people are on the move.","About 3.7% of people were international migrants in 2024. Most live in the country where they were born."],["Migration studies is part of economics.","Many subjects add to it, from law and economics to history."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["migration-studies","migrant","international-migrant","usual-residence","long-term-migrant","short-term-migrant"]}
    ]}
   ],
   try:[
    {id:"e4u19-l1-x1", after:1, type:"sort", q:"Which subject would most naturally ask each research question?", buckets:["Economics","Law","Sociology or anthropology"], items:[
      {t:"How much more do people earn, on average, after moving to another country?", b:0, why:"Earnings and income gains are the core of economic questions about migration."},
      {t:"What does a treaty oblige a state to do when someone asks for protection at its border?", b:1, why:"Treaty duties and rights are questions for law."},
      {t:"How do families keep their festivals and language alive across two countries?", b:2, why:"Everyday culture, family life and identity across borders are classic topics in sociology and anthropology."},
      {t:"Do money transfers from abroad reduce poverty in the villages migrants come from?", b:0, why:"Money sent home and its effect on poverty are measured and studied mainly by economists."},
      {t:"Which residence rights does a long-term resident without citizenship hold?", b:1, why:"Rights that come with a legal status are a question for law."},
      {t:"How do the children of migrants describe where they belong?", b:2, why:"Belonging and identity are studied mainly through interviews and observation, the methods of sociology and anthropology."}
    ]},
    {id:"e4u19-l1-x2", after:3, type:"mcq", q:"Which of these people is an international migrant, using the UN DESA statistical definition of 1998?", options:[
      {t:"Tomás, who moved from Bolivia to Argentina three years ago and lives and works there", ok:true, why:"Right. He changed his country of usual residence for more than a year, so he is a long-term international migrant."},
      {t:"Kaito, a first-year student, who moved from a small mountain town in Gifu to the harbor town of Shioura, also in Japan, for university", why:"Gifu and Shioura are both in Japan. Kaito moved inside one country, which the UN’s *international* definition doesn’t cover."},
      {t:"Hana, who spent two weeks abroad on vacation", why:"A vacation does not change your country of usual residence. Vacations are left out even of short-term migration."},
      {t:"Dmitri, who flies abroad for a three-day business meeting every month", why:"Business trips are left out. Dmitri’s country of usual residence never changes."}
    ]},
    {id:"e4u19-l1-x3", after:3, type:"sort", q:"Under the UN’s 1998 recommendations, is each person a long-term international migrant, a short-term one, or neither?", buckets:["Long-term migrant","Short-term migrant","Neither"], items:[
      {t:"A nurse who moves abroad on a three-year hospital contract", b:0, why:"At least a year in a new country of usual residence makes a long-term migrant."},
      {t:"A student on a six-month exchange at a university abroad", b:1, why:"Study abroad for three months to a year is short-term migration. Vacations, visits, business, medical treatment and pilgrimage are left out; study is not."},
      {t:"A tourist on a three-week trip", b:2, why:"Tourism doesn’t change usual residence and is left out of short-term migration too."},
      {t:"A worker who moves from a rural province to the capital of the same country", b:2, why:"No border was crossed, so this move is outside the international definition."},
      {t:"A seasonal fruit picker who works abroad for five months, then returns home", b:1, why:"Five months abroad for work is between three months and a year: short-term."},
      {t:"A woman who moved abroad twenty years ago and still lives there", b:0, why:"She changed her country of usual residence long ago. She is still counted, even if she has since become a citizen."}
    ]},
    {id:"e4u19-l1-x4", after:4, type:"mcq", q:"Which statement correctly compares IOM’s idea of a “migrant” with the UN’s statistical one?", options:[
      {t:"IOM’s includes moves within a country; UN DESA’s does not.", ok:true, why:"Correct. IOM’s umbrella term covers moves “within a country or across an international border”. UN DESA counts only changes of country of usual residence."},
      {t:"They are the same definition written in different words.", why:"They differ in who they cover: IOM includes moves within a country and any length of stay."},
      {t:"IOM’s definition is binding international law; UN DESA’s is only advice.", why:"IOM itself says “migrant” is “not defined under international law”. Neither definition is a binding legal rule."},
      {t:"UN DESA counts only people who moved for work.", why:"The statistical definition is about a change of country of usual residence, for any reason."}
    ]},
    {id:"e4u19-l1-x9", after:5, type:"mcq", q:"One article says a country has 2 million migrants. Another says it has 5 million. Both name a UN agency as their source. What should you check first?", options:[
      {t:"Which definition of “migrant” each figure uses", ok:true, why:"Right. One figure may count only people born abroad. The other may also count people who moved inside the country. Different definitions give different, honest numbers."},
      {t:"Which article was published more recently, because newer is always right", why:"The date matters, but a newer figure can still count a different group. Check the definition first."},
      {t:"Nothing: one of the articles must be wrong", why:"Both can be right if they count different groups. Look for the definition before you decide."},
      {t:"Which article uses the bigger number, because bigger counts are more complete", why:"A bigger number may simply use a wider definition. Size alone says nothing about accuracy."}
    ]},
    {id:"e4u19-l1-x8", after:5, type:"explain", q:"Mei moves from her village to her country’s capital for work. Diego moves abroad for a two-year master’s degree and plans to go home afterwards. Explain whether each counts as a migrant under UN DESA’s statistical definition and under IOM’s working definition, and why the difference matters.", size:"4–5 sentences", model:"UN DESA’s statistical definition counts international migrants: people who change their country of usual residence. Diego, abroad for two years, is a long-term international migrant even though he plans to return, because he stays at least a year. Mei is not, because she hasn’t crossed a border. IOM’s working definition is a broad umbrella: anyone who moves away from their usual residence, within a country or across a border, for any reason. So both count. That is why two sources that say “migrants” may be counting quite different groups, and why you should check the definition before comparing figures.", points:["Explains UN DESA’s definition (change of country of usual residence)", "Classifies Diego as a long-term migrant despite his plan to return", "Explains that Mei counts for IOM but not for UN DESA", "Says to check which definition a figure uses before comparing"]}
   ],
   apply:{
    intro:"These tasks help you see migration in your own world. They are optional and private: keep your notes to yourself unless you choose to share them.",
    tasks:[
     {t:"Map the moves in a family", how:[
       "Choose a family: your own, if you’re comfortable, or a family from a novel, film or published memoir.",
       "Go back two or three generations if you can. For each person, note where they were born and where they live (or lived) as adults.",
       "Mark each move as inside one country or across a border, and roughly how long the person stayed.",
       "If you want to ask a relative, ask only someone who agrees, let them skip any question, and don’t record without their permission. Never ask anyone about their legal or immigration status.",
       "You can come back to this task later, after you have talked with someone. Lessons 2 to 5 add more labels to the same list."
     ], write:"Person… born in… moved to… inside one country or across a border… how long… What surprised me…"},
     {t:"Check which definition a statistic uses", how:[
       "Find one migration figure for your country or region. Look on your national statistics office’s website or on the Migration Data Portal (migrationdataportal.org).",
       "Look for the small print. Does it count people by country of birth, by citizenship, or something else? Does it include people who moved inside the country?",
       "Write down the figure, the source, the year and the definition used."
     ], write:"The figure… source… year… counts people by… includes moves inside the country? …"}
    ],
    proof:"Notes on one family’s moves, each marked as inside one country or across a border. One migration statistic with its source, year and definition."
   },
   read:[
    {book:"imis", where:"Chapter 1 “An Introduction to Migration Studies: The Rise and Coming of Age of a Research Field” (Peter Scholten, Asya Pisarevskaya and Nathan Levy)", note:"Read it after this lesson: it traces how the field grew and maps its main topics and subjects."},
    {book:"wmr", where:"Chapter 1 “Report overview: migration during a time of increasing disruption and distortion”", note:"IOM’s own overview of the report and its main findings."}
   ]
  },
  /* ===================== LESSON 2 · Inside a country or across a border ===================== */
  {id:"e4u19-l6", title:"Inside a country or across a border: one journey, many viewpoints", minutes:75,
   hook:{q:"Which is larger worldwide: the number of people who moved to another country, or the number who moved to another part of their own country?", options:["People who moved to another country, by far","About the same","People who moved inside their own country, by far","Nobody has tried to estimate it"], answer:2, reveal:"**People who moved inside their own country, by far.** A UN Development Programme report in 2009 estimated about 740 million internal migrants. That is more than twice today’s 304 million international migrants. Moves from village to city or from one region to another are the largest migrations of all. This lesson looks at both kinds of move, and at the words for the places a journey connects."},
   goals:[
     "Tell internal from international migration, and explain why internal migration is larger",
     "Work out what share of a population has moved, using a percentage",
     "Use emigration, immigration, country of origin, transit and destination correctly",
     "Explain how a border change can turn people into international migrants without a journey"
   ],
   learn:[
    {h:"Inside a country or across a border", body:[
      {lead:"Most people who move never cross a border."},
      "[[internal-migration|Internal migration]] is moving to live in another place within one country. Examples are a move from a village to a city, or from one province or state to another. **International migration** means crossing an international border to live in another country.",
      "Internal migration is much larger. The UN Development Programme’s *Human Development Report 2009* estimated about 740 million internal migrants worldwide. That is more than twice the number of international migrants today. Two countries show the scale:",
      {list:[
        "**China.** The 2020 census counted about 376 million people living away from the place where their household is registered. Registration under China’s *hukou* system decides where people can use many public services. This group is often called the “floating population”. Many of them are rural workers in cities. China’s population in 2020 was about 1,412 million.",
        "**India.** The 2011 census recorded roughly 450 million people as migrants. These were people counted somewhere other than their last place of residence. India’s population that year was about 1,211 million. Most women recorded as migrants had moved when they married."
      ]},
      "Both censuses use their own definitions, so the two groups are not exactly the same kind of thing. But both show that movement inside a country can involve hundreds of millions of people.",
      {h:"Your turn 1"},
      "What share of each population had moved? Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=376/1412*100` and tap **Enter**. In A2 type `=450/1211*100`. Always start with `=`. Round each answer to one decimal place and write both in your notes. Then compare them with the world share of international migrants, 3.7%. Tap **Back to the lesson** to return. The answers are on the next card.",
      {lab:"practice", t:"Your turn 1: two shares of a population (practice sheet)"}
    ]},
    {h:"When borders move across people", body:[
      "**Answers to Your turn 1.** A1 shows **26.628…**, so about **26.6%** of China’s people lived away from their registered home. A2 shows **37.159…**, so about **37.2%** of India’s people were recorded as migrants. Both shares are many times larger than the world share of international migrants (3.7%).",
      "The line between internal and international can move, even when people don’t. Millions of people had moved inside the Soviet Union, for example from Russia to Kazakhstan. When the Soviet Union broke up in 1991, they suddenly lived in a different independent state. In the statistics they became international migrants without taking a single step.",
      "The same can happen when a new state is born. When South Sudan became independent in 2011, many people of South Sudanese origin had lived for years in Sudan’s capital. They now lived in a foreign state, and many lost Sudanese citizenship. A border change can turn neighbors into foreigners overnight.",
      {key:"A person can become an international migrant because a border moved, not because they did."}
    ]},
    {h:"Leaving and arriving: emigration and immigration", body:[
      "The same move has different names, depending on where you stand. [[emigration|Emigration]] is leaving your country to live in another. The person is an **emigrant** from the country they left. [[immigration|Immigration]] is arriving in a country to live there. The same person is an **immigrant** in their new country.",
      "Three words describe the places involved. The [[country-of-origin|country of origin]] is the country a migrant comes from: their country of nationality or former usual residence. The [[country-of-destination|country of destination]] is where they are going or now live. A **country of transit** is one they pass through on the way.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e4u19-l1-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="6" y="6" width="328" height="104" rx="12" stroke-width="1.5"/><text x="170" y="28" text-anchor="middle">Country A: country of origin</text><rect class="d-sage" x="20" y="42" width="96" height="40" rx="8" stroke-width="2"/><text x="68" y="67" text-anchor="middle">Village</text><rect class="d-sage" x="224" y="42" width="96" height="40" rx="8" stroke-width="2"/><text x="272" y="67" text-anchor="middle">City</text><path class="d-ink" d="M120 62 L218 62" stroke-width="2" marker-end="url(#e4u19-l1-ar)"/><text class="s" x="170" y="100" text-anchor="middle">internal migration: no border crossed</text><path class="d-ink" d="M170 112 L170 140" stroke-width="2" marker-end="url(#e4u19-l1-ar)"/><text class="s" x="180" y="131">emigration from A</text><rect class="d-gold" x="40" y="144" width="260" height="52" rx="8" stroke-width="2"/><text x="170" y="166" text-anchor="middle">Country B: transit</text><text class="s" x="170" y="184" text-anchor="middle">passed through; some stay for years</text><path class="d-ink" d="M170 198 L170 226" stroke-width="2" marker-end="url(#e4u19-l1-ar)"/><text class="s" x="180" y="217">immigration to C</text><rect class="d-lup" x="40" y="230" width="260" height="52" rx="8" stroke-width="2"/><text x="170" y="252" text-anchor="middle">Country C: destination</text><text class="s" x="170" y="270" text-anchor="middle">where the person now lives</text><text class="s" x="170" y="304" text-anchor="middle">Crossing a border to live elsewhere</text><text class="s" x="170" y="322" text-anchor="middle">makes it international migration.</text></svg>', alt:"Top panel: Country A, the country of origin, with an arrow from a village to a city labeled internal migration, no border crossed. An arrow leads down, labeled emigration from A, to Country B, transit, passed through, where some stay for years. Another arrow, labeled immigration to C, leads to Country C, the destination, where the person now lives.", cap:"One journey seen from several places. The same move is emigration from the country of origin and immigration to the country of destination."},
      {h:"Your turn 2"},
      "Ana grew up in Bolivia. She worked for two years in Chile to save money. Then she moved to Spain, where she lives now. In your notes, write one line for each of the three countries. Say whether it is her country of origin, transit or destination, and whether that country would see her as an emigrant or an immigrant. The answers are at the start of the next part."
    ]},
    {h:"Transit is rarely simple", body:[
      "**Answers to Your turn 2.** **Bolivia** is her country of origin; Bolivia sees her as an emigrant. **Chile** was a country of transit. But she lived there for two years, so Chile’s statistics would have counted her as an immigrant (a long-term one) while she was there. **Spain** is her country of destination; Spain sees her as an immigrant.",
      "[[transit-migration|Transit migration]] means passing through one or more countries on the way to another. It is rarely as simple as the word suggests. People sometimes spend months or years in a “transit” country. They may be working to pay for the next stage, waiting for papers, or deciding to stay.",
      "Countries such as Mexico, Morocco, Türkiye and Libya are often described as transit countries. Each is also a country of origin and a destination for others. Take two of them:",
      {list:[
        "**Mexico.** Millions of people born in Mexico live in the United States, so Mexico is a large country of origin. People from Central America and elsewhere cross Mexico on their way north. Some of them stay and work in Mexico, and retirees and workers from other countries settle there too.",
        "**Morocco.** Many Moroccans live in Spain, France and other European countries. People from West and Central Africa cross Morocco on their way toward Europe. Many of them stay in Moroccan cities instead, and Morocco has run programs to give some of them legal status."
      ]},
      {ex:"Oluwaseun leaves Nigeria and spends a year working in Ghana to save for the next stage. Then he moves on to the United Kingdom.\nSeen from Nigeria, he is an emigrant. In the United Kingdom he is an immigrant.\nGhana was a country of transit for him. For co-workers of his who decided to stay, Ghana became a country of destination.", label:"Example: one person, three viewpoints"},
      {key:"Most countries are countries of origin, transit and destination at the same time, for different people."},
      {h:"Your turn 3"},
      "Choose Mexico or Morocco. Write 3–5 sentences in your notes explaining why it is a country of origin, transit and destination at the same time. Use this checklist:", {ol:["One way it is a country of origin.","One way it is a country of transit.","One way it is a destination.","One sentence on why the label “transit country” on its own can mislead."]}, "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model, for Morocco).** Morocco is a country of origin, because many Moroccans live in Spain, France and other European countries. It is a country of transit, because people from West and Central Africa cross it on their way toward Europe. It is also a destination, because many of those people stay and work in Moroccan cities, and some have received legal status there. Calling Morocco only a “transit country” hides the people who settle there and the Moroccans who leave.",
      {table:[["Misconception","Closer to the truth"],["Most migrants cross borders.","Far more people move inside their own country than across borders."],["A country is either a sending or a receiving country.","Most countries are origin, transit and destination at the same time."],["Transit is a short stop.","People can spend years in a “transit” country, and many stay."],["You must travel to become an international migrant.","When borders change, people can become international migrants without moving."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["internal-migration","emigration","immigration","country-of-origin","country-of-destination","transit-migration"]}
    ]}
   ],
   try:[
    {id:"e4u19-l6-x1", after:0, type:"number", q:"Invented figures. A census in a country of 50 million people finds 9 million living outside the province where they were born. What percentage of the population is that?", answer:18, tol:0.05, unit:"%", why:"Divide the part by the whole and multiply by 100: 9 ÷ 50 × 100 = **18%**.", wrongs:[
      {v:0.18, tol:0.001, why:"That is the fraction (9 ÷ 50). Multiply by 100 to turn it into a percentage."},
      {v:555.6, tol:1, why:"You divided the whole by the part (50 ÷ 9 × 100). Put the part on top: 9 ÷ 50."},
      {v:82, tol:0.05, why:"That is the share who were **not** living outside their birth province (100 − 18)."}
    ]},
    {id:"e4u19-l6-x2", after:0, type:"sort", q:"Is each move **internal** or **international** migration?", buckets:["Internal","International"], items:[
      {t:"A farmer moves from a village in Sichuan to a factory city in Guangdong, both in China.", b:0, why:"Both places are in China, so no international border is crossed."},
      {t:"A builder moves from Nepal to work in India for three years.", b:1, why:"He crosses the border between two countries and stays more than a year."},
      {t:"A teacher moves from Lagos to Abuja, both in Nigeria.", b:0, why:"A move between two cities of the same country is internal."},
      {t:"A nurse moves from the Philippines to Canada.", b:1, why:"She changes her country of usual residence."},
      {t:"A family moves from the north of Mexico to Mexico City.", b:0, why:"They stay inside one country."},
      {t:"A student moves from Kenya to Uganda for a three-year degree.", b:1, why:"She crosses an international border to live in another country for more than a year."}
    ]},
    {id:"e4u19-l1-x6", after:1, type:"mcq", q:"In the early 1990s the number of international migrants recorded in Central Asia and Eastern Europe jumped, though few people had moved that year. What is the best explanation?", options:[
      {t:"The Soviet Union broke up, so borders moved across people.", ok:true, why:"Right. People who had moved inside one country now lived in a different independent state. Someone born in Russia and living in Kazakhstan became an international migrant in the statistics."},
      {t:"Statisticians started counting tourists as migrants.", why:"Tourists are left out of every UN definition of a migrant."},
      {t:"Millions of people crossed borders in a single year.", why:"The question says few people moved. The jump came from new borders, not new journeys."},
      {t:"The UN changed the definition to include people who move inside a country.", why:"The UN’s international migrant definition still leaves out moves inside a country."}
    ]},
    {id:"e4u19-l1-x5", after:2, type:"match", q:"Match each term to the example that shows it.", pairs:[
      ["Emigration","Mei leaves her country to take a job abroad, as seen from the country she leaves","Emigration is leaving, seen from the country of origin."],
      ["Immigration","A country’s statistics office records Mei’s arrival as a new resident","Immigration is arrival to live, seen from the destination."],
      ["Country of transit","The country where Mei changes planes and spends one night on the way","She passes through it without settling."],
      ["Internal migration","Mei’s brother moves from their home town to the capital of the same country","No international border is crossed."],
      ["Country of origin","The country where Mei was born and held citizenship before leaving","The country a migrant comes from."]
    ]},
    {id:"e4u19-l6-x3", after:3, type:"mcq", q:"A report calls Libya “a transit country”. Which follow-up question is most useful?", options:[
      {t:"For whom is it a transit country, and who stays or leaves from there?", ok:true, why:"Right. Most countries are origin, transit and destination at the same time. People can spend years in a “transit” country, and some settle there."},
      {t:"Why does nobody ever stay in Libya?", why:"The question assumes the label is the whole story. Some people do stay and work in transit countries."},
      {t:"Why are there no emigrants from Libya?", why:"Every country has some emigrants. The label “transit” describes one group of people, not all of them."},
      {t:"Is Libya’s border closed?", why:"Whether a border is open doesn’t decide if a country is called a transit country. The useful question is who passes through and who stays."}
    ]},
    {id:"e4u19-l1-x7", after:3, type:"spot", q:"Kenji wrote this summary for a study group. Tap each claim that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"Migration studies uses ideas from many fields, such as law, history and economics.", flag:false, why:"Accurate: many subjects add to the field."},
      " ",
      {t:"International law gives one clear legal definition of “migrant”.", flag:true, why:"Inaccurate. IOM itself says the term is “not defined under international law”. Refugees and stateless people have legal definitions; “migrant” in general does not."},
      " ",
      {t:"Far more people move within their own country than across borders.", flag:false, why:"Accurate. The UNDP estimated about 740 million internal migrants in 2009. UN DESA counted 304 million international migrants in 2024."},
      " In the UN figures, ",
      {t:"you only count as an international migrant if you hold a foreign passport.", flag:true, why:"Inaccurate. UN DESA mostly uses country of birth, so people who have become citizens of their new country still count."},
      " And ",
      {t:"the same person can be an emigrant and an immigrant at once, depending on the country’s viewpoint.", flag:false, why:"Accurate: an emigrant from the country left, an immigrant in the country joined."}
    ]}
   ],
   apply:{
    intro:"Look at internal and international moves around you.",
    tasks:[
     {t:"Two kinds of move in your family list", how:[
       "Take the family moves you noted in Lesson 1 (or a family from a book or film).",
       "Count how many moves stayed inside one country and how many crossed a border.",
       "For each border crossing, write the country of origin and the country of destination. Note any country that was a place of transit."
     ], write:"Moves inside one country… moves across a border… origin and destination for each… any transit…"},
     {t:"Find your country’s internal migration", how:[
       "Search your national statistics office’s website for “internal migration” or “migration between regions”.",
       "Find one figure, such as how many people moved between regions in a year, or how many live outside the region where they were born.",
       "Write the figure, its year and the question the census or survey asked."
     ], write:"The figure… year… the question asked… what it shows…"}
    ],
    proof:"Your family moves split into internal and international, with origin and destination for each border crossing. One dated internal migration figure for your country."
   },
   read:[
    {book:"soc", where:"Chapter 20, Section 20.1 “Demography and Population”", note:"Background reading on how migration, with births and deaths, changes a population."},
    {book:"wmr", where:"Part I “Key data and information on migration and migrants”", note:"Look for what the report says about internal migration and about the largest countries of origin and destination."}
   ]
  },
  /* ===================== LESSON 3 · Work, safety and mixed reasons ===================== */
  {id:"e4u19-l2", title:"Why people move: work, safety and mixed reasons", minutes:80,
   hook:{q:"The International Labour Organization (ILO) estimated how many international migrants were in work, or looking for work, in 2022. Roughly how many?", options:["About 17 million","About 68 million","About 168 million","About 300 million"], answer:2, reveal:"**About 168 million** (167.7 million). That was 4.7% of all the world’s workers, and more than half of all international migrants. Work is one of the main reasons people move. But as this lesson shows, very few people move for one reason only."},
   goals:[
     "Classify a move as mainly labor migration or forced migration, and explain why real reasons are often mixed",
     "Place moves on a scale from more choice to more force, and say why a scale works better than two boxes",
     "Explain what mixed migration means and why it makes officials’ work harder",
     "Compare two views of the label “economic migrant” fairly"
   ],
   learn:[
    {h:"Reasons are usually mixed", body:[
      {lead:"Ask ten people why they moved and you will rarely get a one-word answer."},
      "Researchers sort movement into kinds so that they can count it, compare it and make rules for it. The most common sorting is by **main reason**: work, safety, family or study. This lesson covers work and safety. Lesson 4 covers family, study and some newer reasons.",
      "These kinds are tools, not boxes that people live in. A young woman may move to study, find a job, marry and stay. In one life she passes through three kinds of migration. A man may leave because his farm failed in a drought, *and* because armed groups were threatening his village, *and* because his cousin abroad offered him work. Researchers call this **mixed motives**.",
      "Governments also sort people, through visas and permits: a work visa, a family visa, a student visa, a protection status. The category on the paper shapes a person’s rights. But it is not the whole story of why they moved.",
      {key:"Kinds of migration are tools for seeing patterns, not labels that describe a whole person."},
      {h:"Your turn 1"},
      "Read this short story. In your notes, list **every** reason Rahim had for moving. Then write which one his visa shows.",
      {ex:"Rahim’s family fishing business lost money for three years, as the catch got smaller. His younger sister needed money for school. A cousin who works in a port abroad told him that a shipping company was hiring. Rahim also wanted to see more of the world. He applied for a two-year work visa and left.", label:"Your turn 1: Rahim’s reasons"},
      "The answer is at the start of the next part."
    ]},
    {h:"Labor migration", body:[
      "**Answer to Your turn 1.** Rahim had at least four reasons: the business was failing, his sister’s school costs, a job offer through his cousin, and wanting to see the world. His visa shows only one of them: **work**. The visa category is true, but it tells only part of the story.",
      "[[labour-migration|Labor migration]] is moving, within a country or across borders, for work. The ILO estimated that 167.7 million international migrants were in the labor force of their destination countries in 2022. That was 4.7% of all workers in the world. About two in three of them (68%) worked in services, such as care, cleaning, stores, hotels and transport.",
      "Labor migration covers the whole range of jobs and incomes:",
      {list:[
        "Construction and domestic workers in the Gulf states. They come from Nepal, Bangladesh, India, Pakistan, the Philippines, Kenya and many other countries.",
        "Software engineers from India and China working in North America and Europe.",
        "Workers from Poland and other countries that joined the European Union in 2004, using the right to work elsewhere in the EU.",
        "Farm and mine workers from Zimbabwe, Mozambique and Lesotho in South Africa. Workers from Burkina Faso and Mali on plantations in Côte d’Ivoire.",
        "Nurses and care workers from the Philippines, India, Nigeria and the Caribbean. They work in hospitals and care homes in many richer countries."
      ]},
      "Labor migration can be highly skilled or less skilled, legal or outside the rules, short or long. Many schemes tie a worker’s visa to one employer. You’ll look at those systems (such as [[kafala]] in several Gulf states) and at migrant workers’ rights in {{migrant-workers-rights|Unit 21}}."
    ]},
    {h:"Forced migration, and a scale from choice to force", body:[
      "[[forced-migration|Forced migration]] is movement that involves force, threats or pressure that people cannot resist. People flee war, persecution, violence or disasters. Others are moved out by development projects such as dams. China’s Three Gorges Dam relocated more than a million people. Still others are moved by criminals who trade in people ([[human-trafficking]], Unit 20).",
      "Many researchers see “forced” and “voluntary” as two ends of a scale, not as two boxes. Almost every move involves some choice and some limits. People who flee still make choices: where to go, when, with whom. And people who move “voluntarily” for work may have had very few options at home. Showing both the limits and the choices treats people as active decision-makers. It avoids seeing them as victims with no choices, or as cold calculators.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e4u19-l2-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><text x="10" y="22">More choice</text><text x="330" y="22" text-anchor="end">More force</text><path class="d-ink" d="M14 40 L326 40" stroke-width="3" marker-end="url(#e4u19-l2-ar)"/><circle class="d-sage" cx="30" cy="40" r="8" stroke-width="2"/><circle class="d-gold" cx="130" cy="40" r="8" stroke-width="2"/><circle class="d-gold" cx="210" cy="40" r="8" stroke-width="2"/><circle class="d-rose" cx="300" cy="40" r="8" stroke-width="2"/><path class="d-soft" d="M30 50 L30 74 M130 50 L130 128 M210 50 L210 182 M300 50 L300 236" stroke-width="1.5"/><text x="24" y="92">An engineer takes a</text><text x="24" y="110">better-paid job abroad</text><text x="124" y="146">A farmer leaves after</text><text x="124" y="164">drought and debt</text><text x="140" y="200">A worker leaves as</text><text x="140" y="218">gangs take over the town</text><text x="96" y="254">A family flees bombing</text><text x="96" y="272">with one bag each</text></svg>', alt:"A long arrow runs from more choice on the left to more force on the right. Four points are marked on it. Near the choice end: an engineer takes a better-paid job abroad. Further along: a farmer leaves after drought and debt. Further still: a worker leaves as gangs take over the town. Near the force end: a family flees bombing with one bag each.", cap:"A scale instead of two boxes. Most moves fall somewhere between the ends."},
      "Refugees, asylum seekers and people displaced inside their own country are forced migrants. Each group has a precise legal definition. Lessons 7 and 8 are about them.",
      {h:"Your turn 2"},
      "In your notes, draw a line from **more choice** to **more force**. Place these four people on it, and write one reason for each place. The answers are at the start of the next part.",
      {ol:[
        "Lucía moves to the city because the factory in her town closed and there is no other work.",
        "Kenji moves abroad to join a company that offered him a promotion.",
        "Fatima’s family flees after their street is shelled.",
        "Oluwaseun leaves after threats from a local gang, and he also hopes for better pay abroad."
      ]}
    ]},
    {h:"Mixed migration: many reasons on one route", body:[
      "**Answers to Your turn 2.** A sensible order, from choice to force, is Kenji, Lucía, Oluwaseun, then Fatima’s family. **Kenji** had a real choice between good options. **Lucía** chose to move, but had few other options. **Oluwaseun** is pushed by threats, and he also hopes for pay. **Fatima’s family** had to flee to stay safe. Your places may differ a little. What matters is your reasons.",
      "[[mixed-migration|Mixed migration]] describes people with different reasons and different legal situations who travel together along the same routes. They often use the same smugglers. They may include refugees, people seeking work, children traveling alone and victims of trafficking.",
      "Well-studied examples are routes across the Mediterranean Sea, the Bay of Bengal and Andaman Sea, and the Gulf of Aden. Another is the Darién region between Colombia and Panama. Because of mixed movements, officials cannot tell who needs protection just by looking. Each person’s situation has to be checked on its own.",
      {ex:"One small boat carries 40 people. Some are fleeing persecution for their politics. Some lost their jobs and want work abroad. Two are teenagers traveling alone. One woman was tricked by a trafficker who promised her a job.\nThey share a route and a boat. They do not share a legal situation. Each one needs a different response.", label:"Example: one boat, many situations"}
    ]},
    {h:"Two views of “economic migrants”", body:[
      "The phrase “economic migrant” is common in politics and the news. People use it in two quite different ways, and it helps to know both.",
      {table:[["","View 1","View 2"],["Who often holds it","Many governments and politicians","Many migration researchers and aid groups"],["Main point","States must separate people who move for work from people who need protection","Few people move for money alone, and the label hides other reasons"],["Main worry","If everyone claims protection, the asylum system is overloaded and loses public support","The label can be used to dismiss people before their claims are checked"],["What they agree on","Each person’s case should be checked on its own","Each person’s case should be checked on its own"]]},
      "Both views use evidence. Governments point to the many asylum claims that are refused each year. Researchers point to interviews that show mixed motives, like Rahim’s. Both agree on the key step: a fair check of each person’s case. Lesson 7 shows how that check works for refugees."
    ]},
    {h:"Comparing the two views fairly", body:[
      {h:"Your turn 3"},
      "Write 3–5 sentences in your notes comparing the two views. Use this checklist:", {ol:["State View 1’s main point fairly.","State View 2’s main point fairly.","Give one piece of evidence each side uses.","Say what the two views agree on."]}, "Don’t say which view is right. A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model).** Many governments say states must separate people who move for work from people who need protection, so that the asylum system is not overloaded. They point to the many asylum claims that are refused each year. Many researchers reply that few people move for money alone, and that the label “economic migrant” can be used to dismiss people before their claims are checked. They point to interviews that show mixed reasons for moving. Both sides agree that each person’s case should be checked fairly on its own.",
      {table:[["Misconception","Closer to the truth"],["People move for one reason.","Most moves mix several reasons: work, safety, family and hope."],["Forced and voluntary are two separate boxes.","Many researchers see a scale: most moves combine some choice with some limits."],["Everyone on the same boat is in the same situation.","Mixed movements carry people with very different reasons and legal situations."],["Labor migrants are all low-paid.","Labor migration covers every kind of job, from farm work to medicine and software."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["labour-migration","forced-migration","mixed-migration"]}
    ]}
   ],
   try:[
    {id:"e4u19-l2-x11", after:0, type:"mcq", q:"Priya moves abroad on a work visa. She also wanted to leave an unhappy marriage and to live near her sister. What does her case show?", options:[
      {t:"A visa category shows one reason; real reasons for moving are often mixed.", ok:true, why:"Right. Her work visa is accurate, but she had family and personal reasons too. Researchers call this mixed motives."},
      {t:"She lied on her visa application.", why:"Nothing suggests that. She does plan to work. Having other reasons as well is normal."},
      {t:"She is really a family migrant, so her visa is wrong.", why:"Her visa fits her legal route: work. Family is one of several reasons, not the only true one."},
      {t:"People with mixed reasons are not counted as migrants.", why:"She changed her country of usual residence, so she is counted whatever her reasons."}
    ]},
    {id:"e4u19-l2-x9", after:2, type:"sort", q:"Is each move **mainly labor migration** or **mainly forced migration**?", buckets:["Mainly labor","Mainly forced"], items:[
      {t:"Dmitri signs a two-year contract on a building site in another country.", b:0, why:"A work contract abroad is labor migration."},
      {t:"Thousands of people are moved from a valley before it is flooded for a new dam.", b:1, why:"Being moved out for a development project is a form of forced migration."},
      {t:"Ana accepts a job offer as an engineer in another country.", b:0, why:"Moving to take up a job is labor migration."},
      {t:"A family flees across the border after armed groups burn their village.", b:1, why:"Fleeing violence involves force: forced migration."},
      {t:"A nurse is recruited to work in a hospital abroad.", b:0, why:"Recruitment for a job is labor migration."},
      {t:"A young woman is tricked by a fake job offer and held against her will abroad.", b:1, why:"Trafficking moves people by deception and force, so it is forced migration."}
    ]},
    {id:"e4u19-l2-x6", after:2, type:"mcq", q:"Why do many researchers see “forced” and “voluntary” migration as the two ends of a scale, not as two separate boxes?", options:[
      {t:"Most moves combine some choice with some limits.", ok:true, why:"Right. A scale shows both people’s own decisions and the pressures on them. People who flee still make choices, and people who move “voluntarily” may have had few real options."},
      {t:"Because forced migration doesn’t really exist.", why:"It certainly does: millions flee war and persecution. The scale view makes the categories more precise; it doesn’t deny them."},
      {t:"Because the law treats everyone the same, whatever their reason for moving.", why:"The law treats people very differently: refugees have specific protections. The scale is a research tool, not a legal rule."},
      {t:"Because voluntary migrants always face more danger than forced migrants.", why:"There’s no such rule. Risks depend on the route and the situation, not on a neat category."}
    ]},
    {id:"e4u19-l2-x10", after:3, type:"mcq", q:"At a mountain border post, officials meet a group of 30 people who walked the same path together. Some say they fear their government, some want work, and one is a 14-year-old traveling alone. What should the officials do?", options:[
      {t:"Check each person’s situation, because people on one route can have very different needs.", ok:true, why:"Right. This is mixed migration. A shared route says nothing about each person’s legal situation."},
      {t:"Treat everyone the same way, because they all arrived together.", why:"Traveling together doesn’t give people the same situation. Some may need protection; others may not."},
      {t:"Decide who is a refugee by looking at people’s clothes and luggage.", why:"Appearance shows nothing about the reasons someone fled. Each case needs a proper check."},
      {t:"Accept everyone as a refugee, because the journey was dangerous.", why:"A dangerous route doesn’t make someone a refugee. The legal definition is about the reasons they fled."}
    ]},
    {id:"e4u19-l2-x12", after:4, type:"explain", q:"A news report calls everyone who arrived on one boat “economic migrants”. Explain why many researchers would question this, and what step both governments and researchers say is needed.", size:"3–4 sentences", model:"Many researchers would question the label, because people on one route often have mixed reasons and different legal situations. Some may be fleeing persecution, some looking for work, and some may be children or trafficking victims. Calling everyone an economic migrant decides their situation before anyone has checked it. Governments and researchers both say each person’s case should be checked fairly on its own.", points:["Mentions mixed motives or mixed migration", "Gives at least two different situations people on the boat could be in", "Says the label decides people’s situation before a check", "Says that each case should be checked on its own"]}
   ],
   apply:{
    intro:"Two short tasks on reasons for moving.",
    tasks:[
     {t:"Find the reasons behind the moves you mapped", how:[
       "Take the family moves you noted in Lesson 1 (or a family from a book or film).",
       "For each move, list every reason you know. Then mark the main one: work, safety, family, study or a mix.",
       "Place each move on a line from more choice to more force, and write one reason for its place."
     ], write:"Move… reasons… main reason… place on the scale… why…"},
     {t:"Listen for “economic migrant”", how:[
       "Find one news story, speech or post that uses the phrase “economic migrant” or “economic migrants”.",
       "Note who uses it, and about whom.",
       "Write which of the two views in this lesson it fits best, and whether the story says how people’s cases were checked."
     ], write:"Source… who uses the phrase… about whom… fits View 1 or View 2… any mention of checking cases…"}
    ],
    proof:"Each family move tagged with its reasons and placed on the choice–force scale. One use of “economic migrant” matched to one of the two views."
   },
   read:[
    {book:"imis", where:"Chapter 6 “Migration Forms: What Forms of Migration Can Be Distinguished?” (Talleraas)", note:"Read it after this lesson: it discusses how categories of migration are made and why they blur. Chapter 7 “Labour Migration” goes deeper into work."}
   ]
  },
  /* ===================== LESSON 4 · Family, study and lifestyle (new, Dec 2026) ===================== */
  {id:"e4u19-l7", title:"Family, study and lifestyle: other ways to move", minutes:80,
   hook:{q:"About 6.1 million people became new permanent immigrants in the 38 OECD countries in 2025. What was the most common route?", options:["Work","Family","Protection as refugees","Study"], answer:1, reveal:"**Family.** The OECD’s *International Migration Outlook 2026* found that family migration made up 45% of new permanent immigrants in 2025. Work was 20% and humanitarian routes 10%. Family, study and lifestyle moves get less attention than work and safety, but they move very large numbers of people. This lesson looks at them, and at how phones and computers have changed both moving and borders."},
   goals:[
     "Explain family migration and family reunification, and work out a share from a percentage",
     "Describe student migration and how fast it has grown",
     "Explain lifestyle migration and digital nomads, and present the debate about them fairly",
     "Describe how digital tools shape migrants’ lives and how states use technology at borders, with views for and against"
   ],
   learn:[
    {h:"Family migration", body:[
      {lead:"Many people move because someone they love already has."},
      "[[family-migration|Family migration]] means moving to join, or move with, family members. A spouse joins a partner abroad. Children join parents, or parents join adult children. Sometimes a whole family moves together.",
      "**[[family-reunification|Family reunification]]** is the legal route that lets a family member join someone who already lives in a country. Most countries set rules for it: who counts as family, how much income the sponsor needs, and sometimes a language test. Rules differ a lot from country to country.",
      "In many richer countries, family is the largest route for long-term immigrants. The OECD (a group of 38 mostly high-income countries) counted about 6.1 million new permanent immigrants in its member countries in 2025. Family migration made up 45% of them.",
      {fig:'<svg viewBox="0 0 340 260"><text x="10" y="20">New permanent immigrants, OECD, 2025</text><text x="10" y="50">Family</text><rect class="d-lup" x="10" y="58" width="270" height="22" rx="4" stroke-width="1.5"/><text x="288" y="75">45%</text><text x="10" y="104">Work</text><rect class="d-sage" x="10" y="112" width="120" height="22" rx="4" stroke-width="1.5"/><text x="138" y="129">20%</text><text x="10" y="158">Humanitarian</text><rect class="d-gold" x="10" y="166" width="60" height="22" rx="4" stroke-width="1.5"/><text x="78" y="183">10%</text><text x="10" y="212">All other routes</text><rect class="d-soft" x="10" y="220" width="150" height="22" rx="4" stroke-width="1.5"/><text x="168" y="237">25%</text></svg>', alt:"A bar chart of new permanent immigrants to OECD countries in 2025 by route. Family: 45 percent. Work: 20 percent. Humanitarian: 10 percent. All other routes: 25 percent.", cap:"Family was the largest route into OECD countries in 2025. Source: OECD, International Migration Outlook 2026."},
      "**Marriage migration** is a large part of family migration. Many marriages link South Korea or Taiwan with Viet Nam or the Philippines, for example. Inside India, as Lesson 2 showed, marriage is the main reason women are recorded as migrants.",
      {h:"Your turn 1"},
      "How many of the 6.1 million new permanent immigrants came through family routes? Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=6.1*45/100` and tap **Enter**. In A2 type `=6.1*20/100` for the work route. Always start with `=`. Round both to one decimal place and write them in your notes, in millions. Tap **Back to the lesson** to return. The answers are on the next card.",
      {lab:"practice", t:"Your turn 1: two routes in millions (practice sheet)"}
    ]},
    {h:"Student migration", body:[
      "**Answers to Your turn 1.** A1 shows **2.745**, so about **2.7 million** people came through family routes. A2 shows **1.22**, so about **1.2 million** came through work routes. Family routes brought more than twice as many people as work routes.",
      "[[student-migration|Student migration]] means moving to study. UNESCO counted nearly **6.9 million** internationally mobile students in 2023, most of them at universities. In 2000 there were about **2.1 million**.",
      "China and India are the largest countries of origin. The main destinations include the United States, the United Kingdom, Australia, Canada and Germany. Students also go to Malaysia, the United Arab Emirates, Türkiye, South Africa, Japan and many others.",
      "Study is often the start of a longer journey. Many students later work in the country where they studied, and some marry and stay. Others return home with new skills, or move on to a third country. Student numbers also follow politics. The OECD reported that new international students in its member countries fell from 1.9 million in 2024 to 1.6 million in 2025, after several main destinations tightened their rules.",
      {tip:"Family and study migration show why “temporary” and “permanent” are tricky. A student visa is temporary, but a student who meets a partner may end up staying for life."},
      {h:"Your turn 2"},
      "How many times bigger was the number of international students in 2023 than in 2000? In the practice sheet, tap A4 and type `=6.9/2.1`. Round to one decimal place. Then write one sentence in your notes about what this growth might mean for the universities that receive students. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: how many times bigger (practice sheet)"}
    ]},
    {h:"Lifestyle migration and digital nomads", body:[
      "**Answer to Your turn 2.** A4 shows **3.2857…**, so about **3.3 times** bigger. A sentence could be: “Universities in the main destinations now depend more on international students, so a fall in numbers, like the one in 2025, can hurt their budgets.”",
      "Some people move mainly for a different way of life. The sociologists Michaela Benson and Karen O’Reilly (2009) called this **[[lifestyle-migration|lifestyle migration]]**. In their account, it describes people who are relatively well off and move, part-time or full-time, to places they believe offer a better quality of life.",
      {list:[
        "**Retirees** move to a warmer or cheaper place. Examples are people from northern Europe who move to Spain, or from the United States and Canada to Mexico or Costa Rica.",
        "**Families** move from big cities to the countryside or the coast, in their own country or abroad.",
        "**[[digital-nomad|Digital nomads]]** work online for employers or clients in one country while living in another for months at a time. Estonia started a special “digital nomad visa” in 2020. Dozens of countries now offer something similar, with different rules on income and length of stay."
      ]},
      "Lifestyle migration has supporters and critics. Supporters say these newcomers spend money, start businesses and bring life to quiet places. Critics, including many local residents, say they can push up rents and house prices. In some cities, such as Lisbon and Mexico City, residents have protested about this. Both sides point to real effects, and the size of the effects differs from place to place.",
      "Lifestyle migration also shows that mobility is unequal. A person from a rich country can often get a visa for a beach town easily. A person from a poorer country, doing the same kind of remote work, may find the same door closed.",
      {key:"The same move can be called “lifestyle”, “labor” or “migration” depending on who makes it. Ask who gets which word, and why."}
    ]},
    {h:"A small case: one shared house", body:[
      "The Japanese course in this academy follows the people of **Kamome House**, an invented shared house in Shioura, an invented harbor town on the Sea of Japan. Here is what we know about some of them from the start of the story. Use it as a small case.",
      {table:[["Person","Where from","What we know"],["Ngô Hải Yến","Viet Nam","Worked four years at a software company in Japan. Now a master’s student in information engineering."],["Cheska Ibabao","Philippines","A master’s student. Her program is taught in English."],["Toby Whitlock","Australia","A master’s student in Japanese linguistics. Before that, he taught English in the Japanese countryside for two years."],["Rodrigo Mondragón","Mexico","Studies Japanese at a language school."],["Dr Amoako","Ghana","Has lived in Japan for twenty years. Teaches information science at the university. He doesn’t live in the house."]]}
    ]},
    {h:"Which kind of move brought each person?", body:[
      {h:"Your turn 3"},
      "Look back at the Kamome House table on the last card. In your notes, write each person’s name and the main kind of move that brought them to Shioura **now**: work, study or family. Then pick two people whose stories show more than one kind of migration, and explain why in one sentence each. The answers are at the start of the next part."
    ]},
    {h:"Digital lives and digital borders", body:[
      "**Answers to Your turn 3.** Now: **Yến** study, **Cheska** study, **Toby** study, **Rodrigo** study, **Dr Amoako** work. **Yến** first came for work (four years at a software company), then became a student. **Toby** first came to work as a teacher, then became a student. Notice also what we **don’t** know: their family reasons, their plans, how long they will stay. A table shows only part of a life.",
      "Phones and the internet have changed how people move. Migrants use video calls to stay close to family, apps to send money home, and online groups to find rooms, jobs and advice. Researchers sometimes call the person who moves with a phone in their pocket a “connected migrant”. The same tools can also spread false promises from smugglers and fake recruiters.",
      "States use digital tools too. Many visas are now applied for online. Airports and borders use fingerprints and face scans. The European Union began its Entry/Exit System in October 2025. It records the fingerprints and a face photo of many non-EU travelers when they cross the EU’s outer borders. Some governments also test computer programs, including artificial intelligence (AI), to check documents, sort visa applications or analyze how an asylum seeker speaks.",
      "Views on these **border technologies** differ:",
      {table:[["Supporters say","Critics say"],["Checks are faster and travelers wait less","Errors can harm people, and they are hard to challenge"],["Fraud and false identities are easier to catch","Data about people in a weak position can be misused or leaked"],["Officials can focus on the cases that need attention","Programs can carry bias against some groups"]]},
      "Lawmakers have started to respond. The EU’s AI Act (2024) treats many AI systems used in migration, asylum and border control as “high-risk”, so they must meet extra rules. Debate continues on whether those rules are strong enough, or too strict.",
      {warn:"A digital record is not the same as the truth. A face scan can fail, and a program can be wrong. Researchers ask who checks the machine, and how a person can correct a mistake."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Most permanent immigrants to rich countries come for work.","In OECD countries in 2025, family routes (45%) were larger than work routes (20%)."],["International students always go home.","Many stay to work, marry or move on; others return with new skills."],["Lifestyle migrants aren’t really migrants.","If they change their country of usual residence, they count like anyone else."],["Border technology is neutral.","Supporters and critics agree it has effects on people; they disagree on how to weigh them."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["family-migration","family-reunification","student-migration","lifestyle-migration","digital-nomad"]}
    ]}
   ],
   try:[
    {id:"e4u19-l7-x1", after:0, type:"number", q:"About 6.1 million people became new permanent immigrants in OECD countries in 2025, and 10% came through humanitarian routes. About how many people is that, in millions? Round to two decimal places.", answer:0.61, tol:0.01, unit:"million", why:"10% of 6.1 million: 6.1 × 10 ÷ 100 = **0.61 million**, about 610,000 people.", wrongs:[
      {v:61, tol:0.5, why:"You multiplied by 10 but didn’t divide by 100. 10% means 10 out of every 100: 6.1 × 10 ÷ 100."},
      {v:6.1, tol:0.05, why:"That is the total, not 10% of it."},
      {v:0.061, tol:0.002, why:"You divided by 100 twice. 10% of 6.1 is 0.61."}
    ]},
    {id:"e4u19-l2-x1", after:1, type:"sort", q:"What is the **main** kind of movement described in each case?", buckets:["Labor","Family","Study","Forced"], items:[
      {t:"Ana accepts a job offer as an engineer in another country.", b:0, why:"Moving to take up a job is labor migration."},
      {t:"Kwame’s wife moves abroad to join him where he lives.", b:1, why:"Joining a spouse is family migration (family reunification)."},
      {t:"Mei enrolls in a three-year degree program abroad.", b:2, why:"Moving to study is student migration."},
      {t:"A family flees abroad after armed groups burn their home.", b:3, why:"Fleeing violence involves force: forced migration."},
      {t:"Hana’s elderly parents move abroad to live with her.", b:1, why:"Parents moving to live with adult children is family migration."},
      {t:"People are moved out of a valley before a dam floods it.", b:3, why:"Being moved out for a development project is a form of forced migration."},
      {t:"Dmitri signs a two-year contract on a building site in another country.", b:0, why:"A work contract abroad is labor migration, here also temporary."}
    ]},
    {id:"e4u19-l2-x3", after:1, type:"mcq", q:"Oluwaseun moves abroad to study, then gets a work permit, then marries a local citizen and stays. What does his story best show?", options:[
      {t:"One person can pass through several kinds of migration.", ok:true, why:"Right. Kinds of migration describe situations, not fixed types of people. He was a student migrant, then a labor migrant, then a family migrant."},
      {t:"He was secretly a labor migrant from the start, and the student visa was a cover.", why:"Nothing in the story suggests that. Plans commonly change as lives change. Reading bad faith into it is an assumption, not evidence."},
      {t:"Student migration is always permanent.", why:"Many students return home or move on. His case is one possible path, not a rule."},
      {t:"He stopped being a migrant when he married.", why:"In the statistics he remains an international migrant (born abroad). Marriage changed his legal route, not that fact."}
    ]},
    {id:"e4u19-l7-x2", after:2, type:"sort", q:"Which kind of move fits each case best?", buckets:["Lifestyle","Study","Family"], items:[
      {t:"A retired teacher sells her city apartment and moves abroad to a warm coastal town.", b:0, why:"A move by a fairly well-off person for a better quality of life is lifestyle migration."},
      {t:"A designer keeps her clients at home and works online from another country for six months.", b:0, why:"Working online while living abroad for months is the digital nomad form of lifestyle migration."},
      {t:"A young man moves abroad for a two-year nursing degree.", b:1, why:"Moving to study is student migration."},
      {t:"A woman joins her husband, who has worked abroad for three years.", b:2, why:"Joining a spouse who already lives abroad is family reunification."},
      {t:"Two grandparents move abroad to help raise their grandchildren.", b:2, why:"Moving to live with or help family is family migration."}
    ]},
    {id:"e4u19-l7-x3", after:2, type:"mcq", q:"Residents of a popular city say that digital nomads are pushing up rents. Local café owners say the newcomers keep their businesses alive. What is the fairest summary?", options:[
      {t:"Both describe real effects; their size depends on the place and needs evidence.", ok:true, why:"Right. Lifestyle migration can raise demand for housing and support local businesses at the same time. Data on rents and spending help weigh the two."},
      {t:"The residents are right, so the café owners must be wrong.", why:"Both effects can happen at once. One being true doesn’t make the other false."},
      {t:"The café owners are right, so rents can’t be affected.", why:"More demand for housing can raise rents even while it helps some businesses."},
      {t:"Digital nomads aren’t really migrants, so their effects on the city don’t count.", why:"If they live in the city for months, they affect it like other residents, whatever we call them."}
    ]},
    {id:"e4u19-l7-x4", after:5, type:"mcq", q:"A government plans to use a computer program to sort visa applications. Which question reflects a concern raised by critics of border technology?", options:[
      {t:"How can an applicant find out about a mistake and get it corrected?", ok:true, why:"Right. Critics worry that errors by programs are hard to see and hard to challenge, especially for people far from home."},
      {t:"Will the program make the wait shorter?", why:"That is a point supporters make: faster checks. It isn’t one of the critics’ concerns."},
      {t:"Can the program catch fake documents?", why:"Catching fraud is a benefit supporters point to."},
      {t:"Does the program need electricity?", why:"That is true of any computer and isn’t part of the debate about border technology."}
    ]}
   ],
   apply:{
    intro:"Look at family, study and lifestyle moves in real data and real places.",
    tasks:[
     {t:"Family and study in your country’s numbers", how:[
       "Search for your country’s immigration statistics by route or by type of permit. Search terms such as “residence permits by reason” or “immigration by category” often work.",
       "Find the share for family, for study and for work in the latest year.",
       "Write the three shares, the year and the source. Compare them with the OECD shares in this lesson (family 45%, work 20%)."
     ], write:"Source… year… family %… study %… work %… how it compares…"},
     {t:"Two views of newcomers in one place", how:[
       "Find one news story about lifestyle migrants or digital nomads in a city or town.",
       "List the benefits the story mentions and the problems it mentions.",
       "Note whose voices are quoted. Is anyone missing, such as long-time renters, business owners or the newcomers themselves?"
     ], write:"Place… benefits… problems… voices quoted… voices missing…"}
    ],
    proof:"Your country’s shares of family, study and work routes with year and source. One news story on lifestyle migration with its benefits, problems and voices listed."
   },
   read:[
    {book:"imis", where:"Chapter 8 “Family Migration” and Chapter 11 “Student Mobilities”", note:"Read them after this lesson: they go deeper into the rules for family migration and the reasons students move."},
    {book:"wmr", where:"Part I “Key data and information on migration and migrants”", note:"Look for the sections on international students and on migrants’ use of digital technology."}
   ]
  },
  /* ===================== LESSON 5 · Time and status ===================== */
  {id:"e4u19-l8", title:"How long people stay, and how status can change", minutes:75,
   hook:{q:"Each year New Zealand’s Recognised Seasonal Employer scheme brings workers from Pacific Island countries to pick and pack fruit for a few months. Then they go home, and many come back the next season. What do migration researchers call this pattern?", options:["Permanent migration","Circular migration","Transit migration","Return migration"], answer:1, reveal:"**Circular migration.** People move back and forth between two places, again and again, often for seasonal work. Schemes like this one (running since 2007) are designed that way. Circular migration is easy to miss in the statistics, because each stay is short. This lesson sorts moves by time, and shows how a person’s legal status can change over time too."},
   goals:[
     "Tell temporary, circular, return and permanent migration apart, and explain why plans change",
     "Explain why short and repeated stays are easy to miss in the statistics",
     "Explain irregular status and the different ways people come to have it",
     "Explain how status can change in both directions, including through regularization"
   ],
   learn:[
    {h:"Four time patterns", body:[
      {lead:"Lessons 3 and 4 sorted moves by reason. Another way to sort them is by their shape over time."},
      {list:[
        "**[[temporary-migration|Temporary migration]]**: a stay for a limited period, often tied to a contract, a course or a visa. After it, the person plans to leave.",
        "**[[circular-migration|Circular migration]]**: repeated moves back and forth between places. Examples are seasonal farm work or rotating contracts.",
        "**[[return-migration|Return migration]]**: going back to the country of origin after a long stay abroad (Unit 22).",
        "**Permanent migration**: settling for good, often with permanent residence or citizenship."
      ]},
      {fig:'<svg viewBox="0 0 340 300"><text class="s" x="330" y="18" text-anchor="end">time →</text><text x="8" y="50">Temporary</text><path class="d-ink" d="M110 46 L330 46" stroke-width="2"/><rect class="d-lup" x="160" y="38" width="90" height="16" rx="3" stroke-width="1.5"/><text class="s" x="110" y="72">one stay abroad, then home</text><text x="8" y="112">Circular</text><path class="d-ink" d="M110 108 L330 108" stroke-width="2"/><rect class="d-lup" x="120" y="100" width="40" height="16" rx="3" stroke-width="1.5"/><rect class="d-lup" x="190" y="100" width="40" height="16" rx="3" stroke-width="1.5"/><rect class="d-lup" x="260" y="100" width="40" height="16" rx="3" stroke-width="1.5"/><text class="s" x="110" y="134">back and forth, again and again</text><text x="8" y="174">Return</text><path class="d-ink" d="M110 170 L330 170" stroke-width="2"/><rect class="d-lup" x="120" y="162" width="150" height="16" rx="3" stroke-width="1.5"/><text class="s" x="110" y="196">long stay abroad, then back home</text><text x="8" y="236">Permanent</text><path class="d-ink" d="M110 232 L150 232" stroke-width="2"/><rect class="d-lup" x="150" y="224" width="180" height="16" rx="3" stroke-width="1.5"/><text class="s" x="110" y="258">settles abroad for good</text><rect class="d-lup" x="110" y="276" width="22" height="12" rx="2" stroke-width="1.5"/><text class="s" x="140" y="287">= living abroad; line = at home</text></svg>', alt:"Four timelines running left to right. Temporary: one block abroad in the middle, then home. Circular: three short blocks abroad separated by time at home. Return: one long block abroad followed by time at home. Permanent: a short time at home, then living abroad to the end of the line. A key says blocks mean living abroad and the line means living at home.", cap:"Four time patterns. Real lives often switch from one pattern to another."},
      {h:"Your turn 1"},
      "Label each person’s pattern in your notes: temporary, circular, return or permanent. The answers are at the start of the next part.",
      {ol:[
        "Mei works abroad on a two-year research contract, then goes home as planned.",
        "Tomás crosses the border every spring to work on farms and comes home every autumn.",
        "Hana moves abroad, gets permanent residence and plans to stay for life.",
        "After 25 years abroad, Kwame moves back to the town where he grew up."
      ]}
    ]},
    {h:"Plans change", body:[
      "**Answers to Your turn 1.** (1) Mei: temporary. (2) Tomás: circular. (3) Hana: permanent. (4) Kwame: return.",
      "People don’t always follow the pattern they planned. Many who plan a short stay end up settling, and many who plan to settle go home.",
      "A famous case is West Germany’s “guest workers”, recruited from abroad from the 1950s to 1973. The scheme assumed workers would rotate home after a few years. Many did return. But many others stayed, and their families joined them (Lesson 12 tells this story). A student visa can lead to a job, a marriage and a whole life abroad, as Lesson 4 showed.",
      "So statistics based on people’s **intentions** or on their **visa type** can mislead. A visa says what a person was allowed to do on the day it was issued. It doesn’t say what they will do next.",
      {key:"A time pattern describes a period of someone’s life, not the whole of it."}
    ]},
    {h:"Short stays slip through the count", body:[
      "Remember the UN time limits from Lesson 1: a long-term migrant stays at least a year; a short-term migrant stays three months to a year. Many countries publish only long-term figures. So circular migrants, who come and go, can be invisible in the main statistics, even after many years of work abroad.",
      {ex:"Sione works on farms abroad for 6 months every year. He has done this for 7 years.\nTime abroad in total: 6 × 7 = 42 months, or 3.5 years.\nBut each stay is under a year, so he is never counted as a long-term migrant.", label:"Example: years abroad, never counted"},
      "The UN’s revised recommendations of 2025 ask countries to count “temporary mobility” better, partly for this reason. Lesson 10 looks at more gaps in migration data.",
      {h:"Your turn 2"},
      "Tomás works on farms abroad for 5 months every year, and has done so for 6 years. Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=5*6` and tap **Enter**. In A2 type `=A1/12`. Always start with `=`. Write both results in your notes. Then answer: is Tomás counted as a long-term migrant? Tap **Back to the lesson** to return. The answer is on the next card.",
      {lab:"practice", t:"Your turn 2: total time abroad (practice sheet)"}
    ]},
    {h:"Regular and irregular status", body:[
      "**Answer to Your turn 2.** A1 shows **30** months, and A2 shows **2.5** years abroad in total. But each stay is only 5 months, under a year, so Tomás is **not** counted as a long-term migrant.",
      "Time is one thing that changes; legal status is another. Most migrants have **regular** status: they entered and stay under the rules, with a valid visa or permit. [[irregular-migration|Irregular migration]] is, in IOM’s words, movement “that takes place outside the laws, regulations, or international agreements” about entering or leaving a country. A person can come to have irregular status in several ways:",
      {list:[
        "entering a country without permission, for example away from an official border crossing;",
        "**overstaying**: staying on after a visa that was valid on arrival has run out (in many countries this is a common route into irregular status);",
        "losing status, for example when a work permit tied to one employer ends, or a permit isn’t renewed in time;",
        "being born to parents with irregular status, in a country that doesn’t give citizenship by birth. The child never migrated at all."
      ]},
      {tip:"Many people with irregular status entered legally. A news image of people crossing a border shows only one of the routes."}
    ]},
    {h:"Status can change both ways", body:[
      "Status can also change from irregular to regular. **[[regularization|Regularization]]** means a program that gives legal status to people who already live in a country without it. Examples:",
      {list:[
        "The United States’ Immigration Reform and Control Act of 1986 gave legal status to about 2.7 million people.",
        "Morocco ran regularization campaigns in 2014 and 2017, mostly for people from West and Central Africa.",
        "From 2021, Colombia gave Venezuelans a ten-year protection status. It let them live and work legally."
      ]},
      "Regularization is debated. Supporters say it lets people work openly, pay taxes and report abuse without fear. Critics say it may reward breaking the rules and encourage more irregular arrivals. Researchers have studied both effects, and the results depend on how each program was designed.",
      {warn:"Asylum seekers are a special case. A person who crosses a border without papers to ask for protection is using a right recognized in international law. Article 31 of the 1951 Refugee Convention says some refugees who enter or stay without permission should not be punished. They must come directly from a place where their life or freedom was threatened, report to the authorities without delay and show good cause. Lesson 7 explains who counts as a refugee."},
      {h:"Your turn 3"},
      "Write 3–5 sentences in your notes about this invented person: Sari arrives with a one-year work permit tied to one employer. After ten months the company closes. She stays and takes cash jobs. Three years later, the country runs a regularization program, and she applies. Use this checklist:", {ol:["Her status on arrival.","When and how it changed.","What kind of route into irregular status this was.","What regularization could change."]}, "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model).** Sari arrived with regular status, because she had a valid work permit. When the company closed, her permit, which was tied to that employer, no longer gave her the right to stay, so she slipped into irregular status. She lost her status without crossing any border, which is a common route. If the regularization program accepts her, she will have regular status again and can work openly.",
      {table:[["Misconception","Closer to the truth"],["Temporary migrants always leave.","Many stay, and their families often join them."],["The statistics count everyone who works abroad.","Short and repeated stays often slip through counts built on one-year stays."],["People with irregular status all crossed a border secretly.","Many entered legally and later overstayed or lost a permit; some were born in the country."],["Once irregular, always irregular.","Status can change both ways, for example through regularization."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["temporary-migration","circular-migration","irregular-migration","regularization"]}
    ]}
   ],
   try:[
    {id:"e4u19-l2-x2", after:0, type:"match", q:"Match each time pattern to the example that fits it best.", pairs:[
      ["Circular migration","Sione picks fruit abroad every season, going home between seasons","Repeated back-and-forth moves."],
      ["Return migration","After twenty years working abroad, Fatima moves back to her home town","Going back to the country of origin after a long stay."],
      ["Temporary migration","Kenji takes a one-year research post abroad and then goes home as planned","A single stay for a limited period."],
      ["Permanent migration","Lucía moves abroad, buys a home, becomes a citizen and settles for good","Settling permanently."]
    ]},
    {id:"e4u19-l8-x1", after:1, type:"mcq", q:"A country gives out only two-year work visas. A report says: “So all of these workers will leave within two years.” What is the main problem with this claim?", options:[
      {t:"A visa shows what was allowed, not what people will do; many renew or settle.", ok:true, why:"Right. Some also change to another route. Plans change. Guest-worker schemes and student visas both show that temporary routes often lead to longer stays."},
      {t:"Work visas are always permanent.", why:"These visas are for two years. The problem is assuming that the visa decides the future."},
      {t:"Workers on temporary visas are not counted as migrants, so their plans don’t matter.", why:"They are counted if they change their country of usual residence. The problem lies elsewhere."},
      {t:"Nobody ever leaves when a visa ends.", why:"Many people do leave. The claim is wrong because it says **all** will leave, not because nobody does."}
    ]},
    {id:"e4u19-l8-x2", after:2, type:"number", q:"Ravi works abroad for 4 months every year, and has done so for 8 years. How many months has he spent abroad in total?", answer:32, tol:0, unit:"months", why:"4 months × 8 years = **32 months**, a little over 2.5 years. Each stay is under a year, so he would not be counted as a long-term migrant.", wrongs:[
      {v:12, why:"You added 4 and 8. Multiply instead: 4 months each year, for 8 years."},
      {v:2, why:"You divided 8 by 4. Multiply: 4 × 8."},
      {v:96, why:"That is 8 years in months (8 × 12), as if he spent the whole time abroad. He was abroad only 4 months a year."}
    ]},
    {id:"e4u19-l2-x4", after:3, type:"mcq", q:"Which of these are ways a person can come to have **irregular** status in a country? Choose all that apply.", options:[
      {t:"Staying on after their visa has expired", ok:true, why:"Yes. Overstaying a visa that was valid on arrival is a common route into irregular status."},
      {t:"Entering the country without permission", ok:true, why:"Yes. Entry outside the rules is irregular entry."},
      {t:"Losing a work permit that was tied to one employer, and not finding another route to stay", ok:true, why:"Yes. People can fall out of status without moving at all."},
      {t:"Studying abroad on a valid student visa", why:"A valid visa means regular status, as long as its conditions are met."},
      {t:"Becoming a citizen of the country", why:"Citizenship is the most secure status there is. A citizen cannot have irregular status in their own country."}
    ]},
    {id:"e4u19-l8-x3", after:3, type:"sort", q:"Does each person have **regular** or **irregular** status right now?", buckets:["Regular","Irregular"], items:[
      {t:"Kenji is in the third year of a valid four-year work visa.", b:0, why:"A valid visa whose conditions he meets gives regular status."},
      {t:"Ana’s tourist visa ran out eight months ago, and she is still in the country.", b:1, why:"Overstaying an expired visa is a common route into irregular status."},
      {t:"Mei’s work permit was tied to one employer, who dismissed her a year ago. She found no new permit and stayed.", b:1, why:"She lost her status when her permit ended, though she never moved."},
      {t:"Oluwaseun was accepted in a regularization program last month.", b:0, why:"Regularization gives legal status to people already in the country."},
      {t:"Hana became a citizen after ten years in the country.", b:0, why:"A citizen has the most secure status there is."}
    ]},
    {id:"e4u19-l8-x4", after:4, type:"mcq", q:"Which statement about regularization programs is accurate and fair?", options:[
      {t:"They give legal status to people already in a country; their effects are debated.", ok:true, why:"Right. Supporters point to open work, taxes and safety from abuse. Critics worry about rewarding rule-breaking and encouraging more arrivals. Results depend on each program’s design."},
      {t:"They give citizenship to every person who applies.", why:"Most programs give a residence or work status, not citizenship, and they set conditions."},
      {t:"Only one country has ever run one.", why:"Many countries have run them, including the United States, Morocco and Colombia."},
      {t:"Researchers all agree that they always increase irregular arrivals in the years after.", why:"Research findings are mixed and depend on how each program was designed."}
    ]}
   ],
   apply:{
    intro:"Look at time and status in the moves you know.",
    tasks:[
     {t:"Add time patterns to your family list", how:[
       "Take the family moves you noted in Lesson 1 (or a family from a book or film).",
       "For each move, write the time pattern: temporary, circular, return or permanent.",
       "Mark any move whose pattern changed over time, and note what changed it."
     ], write:"Move… time pattern… did it change? why…"},
     {t:"Find one regularization debate", how:[
       "Search the news for “regularization” or “legal status program” and a country name.",
       "Note who the program is for, how many people it covers (if the story says), and the main arguments for and against it.",
       "Check that you have one argument from each side, in the words of the people who made it."
     ], write:"Country… who it covers… number… argument for… argument against… sources…"}
    ],
    proof:"Each family move tagged with its time pattern. One regularization program with one argument for and one against."
   },
   read:[
    {book:"imis", where:"Chapter 12 “Irregular Migration”", note:"Read it after this lesson: it explains how irregular status is produced by rules, and how it is counted and studied."}
   ]
  },
  /* ===================== LESSON 6 · Words that carry assumptions ===================== */
  {id:"e4u19-l9", title:"Words that carry assumptions", minutes:75,
   hook:{q:"In 2013 the AP Stylebook, a writing guide used by many English-language newsrooms, stopped using one phrase to describe people. Which one?", options:["“Refugee”","“Illegal immigrant”","“Migrant worker”","“Asylum seeker”"], answer:1, reveal:"**“Illegal immigrant”.** The guide now says “illegal” should describe an action, such as entering a country illegally, not a person. Not everyone agrees with that change, and some politicians and writers still use the phrase on purpose. This lesson looks at the words used for people who move, what each word suggests, and the arguments on each side."},
   goals:[
     "Tell words that describe a situation from words that label a person",
     "Explain the debate about “illegal” and “irregular”, presenting both sides fairly",
     "Explain how words such as “expat”, “flood” and “wave” carry assumptions",
     "Rewrite a sentence in specific, person-first language"
   ],
   learn:[
    {h:"Why the words matter", body:[
      {lead:"The same person can be described in many ways, and each word suggests something different."},
      "Some words **describe a situation**: “a woman seeking asylum”, “a man whose visa expired”, “a worker on a two-year contract”. A situation can change. Other words **label a person**: “an illegal”, “a bogus refugee”. A label makes a situation sound like who someone is.",
      "Researchers call the way a choice of words shapes what readers notice **[[framing]]**. You’ll study framing in depth in {{migration-narratives|Unit 22}}. Here the aim is simpler: to notice what each word suggests, and to choose words that say exactly what you mean.",
      "A simple habit helps: **put the person first**. “A person with irregular status”, “people on the move” and “a woman seeking asylum” keep the human being in view. They describe a situation rather than an identity.",
      {fig:'<svg viewBox="0 0 340 296"><rect class="d-sage" x="10" y="10" width="320" height="124" rx="12" stroke-width="2"/><text x="26" y="36">Describes a situation</text><text class="s" x="26" y="56">says what is true now, and can change</text><text x="26" y="84">“a woman seeking asylum”</text><text x="26" y="106">“a man whose visa expired”</text><text x="26" y="126">“a worker on a 2-year contract”</text><rect class="d-rose" x="10" y="150" width="320" height="104" rx="12" stroke-width="2"/><text x="26" y="176">Labels a person</text><text class="s" x="26" y="196">makes a status or judgment the whole person</text><text x="26" y="224">“an illegal”</text><text x="26" y="246">“a bogus refugee”</text><text class="s" x="170" y="284" text-anchor="middle">Same people, different words.</text></svg>', alt:"Two boxes. The top box, describes a situation, says what is true now and can change. Its examples: a woman seeking asylum, a man whose visa expired, a worker on a two-year contract. The bottom box, labels a person, makes a status or judgment the whole person. Its examples: an illegal, a bogus refugee. A line below says: same people, different words.", cap:"Situation words leave room for change. Label words fix a person to one status or judgment."},
      {h:"Your turn 1"},
      "In your notes, mark each phrase **situation** or **label**. The answers are at the start of the next part.",
      {ol:[
        "“an illegal”",
        "“a student whose visa ends in June”",
        "“a family waiting for an asylum decision”",
        "“a bogus refugee”",
        "“a worker who overstayed her permit”",
        "“the illegals”"
      ]}
    ]},
    {h:"“Illegal” or “irregular”? Two views", body:[
      "**Answers to Your turn 1.** Situation: 2, 3 and 5. Label: 1, 4 and 6. The labels turn a status or a judgment into the whole person.",
      "The words “illegal” and “irregular” are at the center of a real debate. It helps to know both sides.",
      {table:[["","View 1: prefer “irregular” or “undocumented”","View 2: keep “illegal”"],["Who often holds it","The UN, many researchers, many newsrooms and aid groups","Some politicians, commentators and officials"],["Main argument","An action can break a law, but a person cannot be illegal","The word is plain and accurate: a law was broken"],["Main worry","“Illegal” is often used for asylum seekers, who have a right to seek protection","Softer words can hide that rules were broken and make enforcement look unfair"]]},
      "The first view has a long history. As early as 1975, a UN General Assembly resolution (3449) asked UN bodies to use “non-documented or irregular migrant workers”. In 2013 the AP Stylebook stopped using “illegal immigrant”. Many laws describe the **act** instead, with phrases such as “illegal entry” or “unlawful presence”.",
      "Each word has limits. “Undocumented” is common, but some people with irregular status do have documents, such as an expired visa. “Irregular” is precise but less familiar to many readers. Careful writers often describe the situation itself: “people who entered without permission” or “a man who overstayed his visa”.",
      {h:"Your turn 2"},
      "Write 3–5 sentences in your notes comparing the two views. Use this checklist:", {ol:["State View 1’s main argument fairly.","State View 2’s main argument fairly.","Name one limit of the word “undocumented”.","Suggest one way to write about the situation that both sides could accept as accurate."]}, "Don’t say which view is right. A model answer is at the start of the next part."
    ]},
    {h:"“Expat” and “migrant”", body:[
      "**Answer to Your turn 2 (a model).** People who prefer “irregular” or “undocumented” argue that an action can break a law, but a person cannot be illegal. They add that “illegal” is often wrongly used for asylum seekers. People who keep “illegal” argue that the word is plain and accurate, and that softer words can hide that a rule was broken. “Undocumented” has a limit: some people with irregular status do hold documents, such as an expired visa. A description such as “people who entered without permission” states the facts in a way both sides could accept.",
      "Researchers have noticed that **“expat”** (short for [[expatriate|expatriate]]) tends to be used for professionals from richer countries, often white or Western. People doing the same thing from poorer countries are more often called “migrants” or “immigrants”. The move is the same; the word signals status.",
      {ex:"A newspaper calls American engineers in Lisbon “expats” and Brazilian waiters in Lisbon “immigrants”.\nBoth groups moved from one country to another to work.\nBoth are international migrants in the UN statistics.\nThe different words follow income, job and origin, not the kind of move.", label:"Example: one city, two words"},
      "Some people choose “expat” for themselves, and that is their right. The question researchers ask is whether a writer uses the same word for the same act, whoever does it."
    ]},
    {h:"Floods, waves and numbers", body:[
      "Other words describe migration as a danger: “flood”, “wave”, “swarm”, “invasion”. Water and war images make people sound like a natural disaster or an enemy, not like individuals. Researchers who study the news have found such images often, in many countries.",
      "There are also images on the other side, such as “a gift” or “a lifeline”. These are also frames. A careful writer replaces an image with a fact: a number, a date and a source.",
      {table:[["Instead of","Many researchers and style guides use","Why"],["“Illegal immigrant”, “illegals”","A person with irregular status, or the situation itself","Acts can break laws; the person is more than the act."],["“Flood” or “wave” of migrants","An increase in arrivals, with the number and the source","Facts instead of disaster images."],["“Expat” for some, “migrant” for others","The same word for everyone, or the specific status (student, worker)","The same move gets the same word."]]},
      "This course follows the style-guide view in its own writing and in the exercises below. That is a choice, not the end of the debate: as the two views above showed, some writers keep “illegal” on purpose, for reasons of their own.",
      {h:"Your turn 3"},
      "Rewrite these three headlines in your notes. Keep the facts, but use specific, person-first words. Add a source where a number appears. The answers are at the start of the next part.",
      {ol:[
        "“Flood of illegals swamps border town”",
        "“Wave of migrants: 900 land in one week” (the number comes from the coast guard)",
        "“Expats love our city, while migrants crowd the old port”"
      ]}
    ]},
    {h:"Spot the claim and the evidence", body:[
      "**Answers to Your turn 3 (models).** (1) “More people arrive in border town without permission.” (2) “900 people arrive by boat in one week, coast guard says.” (3) “Newcomers from many countries settle in the city and the old port.” Your versions may differ. Check that each one has no water or war image, no label for people, and a source for any number.",
      "Careful reading goes beyond single words. When you read a story about migration, separate the **claims** (what the writer says is true) from the **evidence** (what supports it).",
      {ex:"“Officials said 2,300 people arrived by boat last month, according to the interior ministry’s monthly figures. All of them sneaked across the border.”\n\nClaim 1: 2,300 people arrived. Evidence: the ministry’s monthly figures.\nClaim 2: all of them “sneaked” across. Evidence: none given, and the verb is loaded.", label:"Example: claims and evidence"},
      {key:"Ask two questions of every sentence about migrants: what does this word suggest, and what evidence supports this claim?"}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Word choice is only about being polite.","Words decide what readers notice; precise words are also more accurate."],["Everyone agrees “illegal” is wrong.","It is a real debate. Many institutions prefer “irregular”; some politicians and writers keep “illegal” on purpose."],["“Undocumented” is always accurate.","Some people with irregular status hold documents, such as an expired visa."],["“Expat” is a legal status.","It is an everyday word, often used unevenly by income and origin."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["expatriate","irregular-migration"]}
    ]}
   ],
   try:[
    {id:"e4u19-l9-x1", after:1, type:"mcq", q:"Which sentence presents the debate about the word “illegal” most fairly?", options:[
      {t:"Some say a person can’t be illegal, only an act; others say the word is accurate.", ok:true, why:"Right. The second side argues the word is plain and accurate because a law was broken. It states each side’s main argument in its own terms, without choosing a winner."},
      {t:"Only careless writers use “illegal”; no serious person or newspaper defends it today.", why:"That dismisses one side. Some politicians, officials and writers defend the word with arguments."},
      {t:"Everyone now agrees that “undocumented” is the correct word.", why:"There is no agreement, and “undocumented” has limits of its own: some people with irregular status hold documents."},
      {t:"The word doesn’t matter, because all words mean the same thing.", why:"Words suggest different things to readers. That is why the debate exists."}
    ]},
    {id:"e4u19-l2-x8", after:1, type:"explain", q:"Explain why most migration researchers and the UN say “a person with irregular status” rather than “an illegal immigrant”. Use two different ways a person can come to have irregular status.", size:"3–5 sentences", model:"An action, such as crossing a border without permission, can break a law, but a person cannot be illegal. Irregular status describes a situation, not an identity, and it can change. People reach it in different ways. Some enter without permission, but many arrive legally and later overstay a visa, or lose status when a work permit tied to one employer ends. A child born to parents with irregular status may never have migrated at all. Status can also change the other way, through regularization programs.", points:["Explains that acts can break laws but people can’t be illegal", "Describes irregular status as a situation that can change", "Gives one route into irregular status", "Gives a second, different route"]},
    {id:"e4u19-l2-x7", after:2, type:"mcq", q:"Why do many researchers question the word “expat”?", options:[
      {t:"It signals status rather than describing a different act.", ok:true, why:"Correct. It is often kept for wealthier, often Western, professionals, while others doing the same thing are called migrants. The move is the same; the word changes with the person’s origin and income."},
      {t:"Because expats never stay longer than a year.", why:"Many people called expats stay for decades. Length of stay isn’t what decides who gets the word."},
      {t:"Because “expat” is a legal status that only some countries give.", why:"It isn’t a legal status anywhere. It’s an everyday word."},
      {t:"Because expats are not counted as international migrants in UN statistics.", why:"They are counted. Anyone who changes country of usual residence counts, whatever they call themselves."}
    ]},
    {id:"e4u19-l9-x2", after:3, type:"sort", q:"Sort these phrases from news stories.", buckets:["Specific, with a source","Loaded image"], items:[
      {t:"“1,200 arrivals in March, the border agency reports”", b:0, why:"A number, a date and a named source."},
      {t:"“a tidal wave of foreigners”", b:1, why:"A water image that makes people sound like a natural disaster."},
      {t:"“arrivals rose 8% on last year, according to the statistics office”", b:0, why:"A specific change with its source."},
      {t:"“an invasion at the southern border”", b:1, why:"A war image that makes people sound like an enemy army."},
      {t:"“swarms of migrants at the port”", b:1, why:"An insect image that removes people’s individuality."},
      {t:"“about 300 people are waiting for asylum decisions, a court official said”", b:0, why:"A number, a situation and a source."}
    ]},
    {id:"e4u19-l2-x5", after:4, type:"spot", q:"Tap each phrase in this news paragraph that the lesson’s advice on careful language would **change**.", ask:"should be changed", parts:[
      "Officials said ",
      {t:"2,300 people", flag:false, why:"Fine: a specific number, linked to officials."},
      " arrived by boat last month, ",
      {t:"a flood of illegals", flag:true, why:"Two problems. “Flood” is a disaster image, and “illegals” labels people instead of describing a status. Better: “an increase in irregular arrivals”."},
      " according to ",
      {t:"the interior ministry’s monthly figures", flag:false, why:"Fine: the source of the number is named."},
      ". Some of those arriving ",
      {t:"have applied for asylum", flag:false, why:"Fine: an accurate description of a legal step."},
      ", and ",
      {t:"all of them sneaked across the border", flag:true, why:"It claims to know how every single person entered, without evidence, and uses a loaded verb. Some of them have just been described as asylum seekers, who have a recognized right to seek protection."},
      ". Meanwhile ",
      {t:"expats from wealthy countries", flag:true, why:"Using “expats” for some migrants and “illegals” for others gives the same act different moral weight. Use the same word, or the specific status, for everyone."},
      " continue to move into the old town."
    ]}
   ],
   apply:{
    intro:"Practice noticing words in real stories.",
    tasks:[
     {t:"Listen for the words", how:[
       "Read or listen to one news story about migration from any source you use.",
       "Note every word used for the people who move. Examples are migrants, refugees, expats, illegals, workers and families.",
       "For each word, ask: does it describe a situation, or label a person? Does it carry an image (water, war, insects)?",
       "Rewrite one sentence in person-first, specific language."
     ], write:"The story… words used… which label people… images… my rewritten sentence…"},
     {t:"Compare two sources on one event", how:[
       "Find two stories about the same migration event from two different sources, ideally with different political views.",
       "List the words each uses for the people involved, and the numbers each gives with their sources.",
       "Write two sentences on how the word choices differ, without saying which source is right."
     ], write:"Event… source 1 words… numbers… source 2 words… numbers… how they differ…"}
    ],
    proof:"A list of words from one news story with one sentence rewritten. Two stories on one event compared for their words and numbers."
   },
   read:[
    {book:"imis", where:"Chapter 12 “Irregular Migration”", note:"Read the parts on terms and categories: they show how the words used for irregular status have changed."}
   ]
  },
  /* ===================== LESSON 7 · Refugees and asylum seekers ===================== */
  {id:"e4u19-l3", title:"Refugees and asylum seekers", minutes:85,
   hook:{q:"Elias fled his country after being jailed for his writing. He meets every part of the legal refugee definition, but no country has decided his case yet. Is he a refugee?", options:["No: only a government decision makes someone a refugee","Yes: he is a refugee as soon as he meets the definition","Only if he arrived with a valid visa","Only after he has lived abroad for a year"], answer:1, reveal:"**Yes.** UNHCR’s *Handbook* explains that a person is a refugee as soon as they meet the definition. A decision by a state or by UNHCR **declares** that fact; it does not create it. Until his case is decided, Elias is also an asylum seeker. This lesson takes the refugee definition apart, piece by piece, and shows how claims are decided."},
   goals:[
     "State the 1951 Refugee Convention definition of a refugee and break it into its five parts",
     "Explain the 1967 Protocol, the declaratory nature of refugee status and the wider regional definitions",
     "Explain what an asylum seeker is, how claims are decided, and why a refused claim doesn’t mean someone lied",
     "Work out a recognition rate from a table of decisions"
   ],
   learn:[
    {h:"Four situations, four words", body:[
      {lead:"Imagine four people. None of them is defined by the word that follows; each word describes a legal situation they are in right now."},
      {list:[
        "**Daniel** fled his country after being jailed and beaten for his political writing. Another country has examined his case and recognized him as a [[refugee]].",
        "**Ana** fled threats from an armed group and has asked for protection in a neighboring country. Her case hasn’t been decided yet. She is an [[asylum-seeker|asylum seeker]].",
        "**Kwame** fled fighting near his town and now lives with relatives in another region of the same country. He is an [[internally-displaced-person|internally displaced person]] (IDP).",
        "**Nadia** was born and has always lived in the same country, but no state, including that one, recognizes her as a citizen. She is a [[stateless-person|stateless person]]."
      ]},
      "The differences are not about who suffered more or who deserves sympathy. They decide which laws apply, which organization is responsible and what rights a person can claim. That is why journalists, lawyers and researchers take care to get them right. This lesson covers refugees and asylum seekers. Lesson 8 covers internally displaced and stateless people.",
      {key:"Refugee, asylum seeker, IDP and stateless person are legal situations, not identities. A person can move from one to another."}
    ]},
    {h:"Refugee: the 1951 definition, piece by piece", body:[
      "Article 1A(2) of the 1951 Convention relating to the Status of Refugees gives the legal definition. A refugee is a person who, “owing to well-founded fear of being persecuted for reasons of race, religion, nationality, membership of a particular social group or political opinion, is outside the country of his nationality and is unable or, owing to such fear, is unwilling to avail himself of the protection of that country”.",
      "In plain words: the person is outside their own country. They have a real fear, backed by evidence, of being persecuted. Persecution means serious harm, such as threats to their life or freedom. The harm is linked to one of five reasons. And they cannot ask their own government for protection, or will not because of that fear. People without a nationality who are outside the country where they used to live are covered in the same way.",
      "It helps to break the definition into parts. A person must meet **all** of them:",
      {fig:'<svg viewBox="0 0 340 392"><rect class="d-lup" x="10" y="8" width="320" height="64" rx="8" stroke-width="2"/><text x="24" y="34">1. Outside their own country</text><text class="s" x="24" y="56">of nationality (or former home, if stateless)</text><rect class="d-sage" x="10" y="84" width="320" height="64" rx="8" stroke-width="2"/><text x="24" y="110">2. A well-founded fear</text><text class="s" x="24" y="132">a real risk, judged on the evidence</text><rect class="d-gold" x="10" y="160" width="320" height="64" rx="8" stroke-width="2"/><text x="24" y="186">3. Of being persecuted</text><text class="s" x="24" y="208">serious harm, such as threats to life or freedom</text><rect class="d-rose" x="10" y="236" width="320" height="76" rx="8" stroke-width="2"/><text x="24" y="260">4. For one of five reasons</text><text class="s" x="24" y="280">race, religion, nationality, a particular</text><text class="s" x="24" y="298">social group, or political opinion</text><rect class="d-soft" x="10" y="324" width="320" height="64" rx="8" stroke-width="2"/><text x="24" y="350">5. Unable or unwilling to seek</text><text class="s" x="24" y="372">their own state’s protection, owing to that fear</text></svg>', alt:"Five stacked boxes list the parts of the refugee definition. First: outside their own country, or former home if stateless. Second: a well-founded fear, a real risk judged on the evidence. Third: of being persecuted, which means serious harm such as threats to life or freedom. Fourth: for one of five reasons. These are race, religion, nationality, a particular social group, or political opinion. Fifth: unable or unwilling to seek their own state’s protection because of that fear.", cap:"The 1951 refugee definition in five parts. All five must be met."},
      {h:"Your turn 1"},
      "Test each case against the five parts. In your notes, write **meets all five** or the number of the part that is missing. The answers are at the start of the next part.",
      {ol:[
        "Amara is still in her own country, hiding from police who arrested her brother for joining an opposition party.",
        "Kenji left his country because wages were low and he could earn three times more abroad.",
        "Lucía crossed the border after a militia threatened to kill her for her religion. The police at home work with that militia."
      ]}
    ]},
    {h:"Wider rules: 1967, declaratory status and regional definitions", body:[
      "**Answers to Your turn 1.** (1) Amara: part **1** is missing, because she is still inside her own country. (2) Kenji: parts **2 to 5** are missing. He fears no persecution, only low pay, so there is no Convention reason and no fear that stops him turning to his own state. (3) Lucía: **meets all five**. She is outside her country, the threat is real and serious, it is linked to her religion, and her own police won’t protect her.",
      "The 1951 Convention first covered only events before January 1, 1951. It also let states limit it to events in Europe. The **1967 Protocol** removed those time and place limits, so the definition now applies worldwide. You will study the other key rules of the Convention in {{refugee-law|Unit 21}}, such as [[non-refoulement]]: not sending a refugee back to danger.",
      "Two details matter. First, refugee status is **declaratory**. UNHCR’s *Handbook* explains that a person is a refugee as soon as they meet the definition. Recognition by a state or by UNHCR *declares* that fact. It does not create it.",
      "Second, some regions use wider definitions. Examples are the [[oau-refugee-convention|OAU (now African Union) Convention of 1969]] and the Latin American [[cartagena-declaration|Cartagena Declaration of 1984]]. They also include people who flee generalized violence or events that seriously disturb public order. Unit 21 looks at both.",
      "Palestine refugees are a separate case. About 6 million are registered with UNRWA, a UN agency created for them in 1949. While they receive its help, they fall outside the 1951 Convention under its Article 1D."
    ]},
    {h:"Asylum seekers and how claims are decided", body:[
      "An **asylum seeker** is a person who is asking for international protection. Their claim has not yet been finally decided. Article 14 of the [[universal-declaration-human-rights|Universal Declaration of Human Rights]] (1948) says: “Everyone has the right to seek and to enjoy in other countries asylum from persecution.”",
      "States decide claims through **[[refugee-status-determination|refugee status determination]]** (RSD, Unit 21). Officials or courts look at the person’s account and the evidence about their country. In some large emergencies, people who flee a particular conflict are recognized as a group, without individual interviews. This is called *prima facie* recognition.",
      "Not every asylum seeker is recognized as a refugee. A refusal can mean the person’s situation doesn’t fit the five-part definition. For example, the danger they fled may not be linked to one of the five reasons. Some refused applicants receive another form of protection instead ([[complementary-protection]], Unit 21). A refusal is a legal finding about the definition. It isn’t proof that someone lied.",
      "Researchers and governments often report a **recognition rate**: the share of decisions in a year that grant refugee status. A **total protection rate** also counts other forms of protection.",
      {ex:"An invented country made 2,000 asylum decisions last year.\n700 granted refugee status. 300 granted another form of protection. 1,000 were refusals.\n\nRecognition rate: 700 ÷ 2,000 × 100 = 35%.\nTotal protection rate: (700 + 300) ÷ 2,000 × 100 = 50%.", label:"Example: two rates from one table"},
      {h:"Your turn 2"},
      "Another invented country made 1,000 decisions: 420 refugee status, 130 another form of protection, 450 refusals. Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=420/1000*100` and tap **Enter**. In A2 type `=(420+130)/1000*100`. Always start with `=`. Write both rates in your notes, and say in one sentence what the difference between them shows. Tap **Back to the lesson** to return. The answers are on the next card.",
      {lab:"practice", t:"Your turn 2: recognition and protection rates (practice sheet)"}
    ]},
    {h:"What a refusal does and doesn’t show", body:[
      "**Answers to Your turn 2.** A1 shows **42**: a recognition rate of 42%. A2 shows **55**: a total protection rate of 55%. The difference, 13 points, is the people who were not recognized as refugees but still received protection. A report that gives only the first figure would make it look as if more people were sent away than really were.",
      "Some people call refused applicants “bogus asylum seekers”. Seeking asylum is itself a lawful act, so the phrase mixes up two things. A decision tests whether a person meets a legal definition. People can be refused for several reasons. Their danger may have no link to the five reasons. They may not be able to prove their account. Or the decision may be wrong, and later changed on appeal. Some people do make false claims, and checking claims is part of the system. But a refusal on its own doesn’t tell you which of these happened.",
      {h:"Your turn 3"},
      "A friend says: “Most asylum claims in that country were refused last year, so most asylum seekers were lying.” Write 3–5 sentences in your notes in reply. Use this checklist:", {ol:["What a decision tests.","One reason a true account can still be refused.","One other kind of protection a refused person may get.","One fair point about false claims."]}, "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model).** An asylum decision tests whether a person meets the legal refugee definition, not simply whether their story is true. A person can tell the truth about real danger and still be refused, for example if the danger isn’t linked to one of the five reasons. Some refused people receive another form of protection instead, so the refusal figure can overstate how many were sent away. Some claims are false, and checking claims is part of the system. But a high refusal rate on its own doesn’t show that most people were lying.",
      {table:[["Misconception","Closer to the truth"],["Refugee and migrant mean the same thing.","Refugees meet a specific legal definition and have specific protections. UNHCR speaks of “refugees and migrants”."],["Asylum seekers are breaking the law.","Seeking asylum is a right (UDHR Article 14). Refugees who enter irregularly to seek protection should not be punished (1951 Convention, Article 31)."],["A person becomes a refugee only when a state says so.","Refugee status is declaratory: recognition confirms a fact that already exists."],["A refused claim proves the person lied.","A refusal is a finding about the legal definition; true accounts can fall outside it."],["The 1951 definition covers only Europeans.","The 1967 Protocol removed the time and place limits."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["refugee","asylum-seeker"]}
    ]}
   ],
   try:[
    {id:"e4u19-l3-x2", after:1, type:"match", q:"Match each part of the 1951 refugee definition to what it rules in or out.", pairs:[
      ["Outside their country","Someone still inside their own country is not a refugee, however serious the danger","This is what separates refugees from IDPs."],
      ["Well-founded fear","The fear must be backed by a real risk, judged on the evidence","It is more than a feeling: decision-makers look at facts about the person and their country."],
      ["One of five reasons","The persecution must be linked to race, religion, nationality, a social group or political opinion","Danger with no link to these grounds may call for other protection, but not 1951 refugee status."],
      ["Unable or unwilling to seek protection","Their own state can’t or won’t protect them, or they fear it","If their own state can and will protect them, they don’t need refugee protection."]
    ]},
    {id:"e4u19-l3-x3", after:1, type:"mcq", q:"Tomás left his country because a long drought ruined his farm. Nobody threatened or targeted him. Under the **1951 Convention’s** definition, is he a refugee?", options:[
      {t:"No: there is no persecution linked to one of the five reasons.", ok:true, why:"Correct. Hardship from a drought alone isn’t persecution for a Convention reason. That doesn’t mean his need is unreal; it means the 1951 definition doesn’t cover it. Other forms of help may still apply (Unit 20 looks at climate and mobility)."},
      {t:"Yes, because he is outside his country and cannot go home.", why:"Being outside your country is only one of the five parts. All five must be met."},
      {t:"Yes, because anyone who crosses a border in hardship is a refugee.", why:"The legal definition is narrower. It requires a well-founded fear of persecution for one of five reasons."},
      {t:"No, because only people from Europe can be refugees.", why:"That limit was removed by the 1967 Protocol. The definition applies worldwide."}
    ]},
    {id:"e4u19-l3-x12", after:1, type:"sort", q:"Based only on what is described, does each person meet **all five parts** of the 1951 definition, or is a part **missing**?", buckets:["Meets all five","A part is missing"], items:[
      {t:"A journalist abroad who would be jailed at home for criticizing the government, where the courts follow the government", b:0, why:"Outside the country, real risk, serious harm, political opinion, and no protection at home: all five parts."},
      {t:"A man who fled abroad from a gang that targets his ethnic group, while police at home ignore attacks on that group", b:0, why:"The link to his ethnic group fits “race” or “nationality”, and the state fails to protect him."},
      {t:"A woman who moved abroad because jobs at home paid too little", b:1, why:"Low pay is hardship, not persecution for one of the five reasons."},
      {t:"A teacher hiding in another city of his own country after threats for his religion", b:1, why:"Part 1 is missing: he is still inside his own country, so he may be an internally displaced person."},
      {t:"A student abroad who could safely go home and get police protection there", b:1, why:"Part 5 is missing: her own state can and will protect her."}
    ]},
    {id:"e4u19-l3-x9", after:2, type:"mcq", q:"What does it mean that refugee status is **declaratory**?", options:[
      {t:"A person is a refugee once they meet the definition; recognition confirms it.", ok:true, why:"Right. UNHCR’s Handbook explains that recognition declares a fact that already exists. It does not create the person’s refugee status."},
      {t:"A person becomes a refugee only on the day a state declares it.", why:"This is the reverse. Recognition declares the status; it doesn’t create it."},
      {t:"Refugees must declare their nationality at the border.", why:"“Declaratory” is about how status works in law, not about forms at the border."},
      {t:"Any person who declares themselves a refugee is one.", why:"A person must meet all five parts of the definition. Saying so doesn’t make it true; meeting the definition does."}
    ]},
    {id:"e4u19-l3-x10", after:3, type:"number", q:"An invented country made 800 asylum decisions in a year: 240 granted refugee status, 160 granted another form of protection and 400 were refusals. What is the **recognition rate**, the share granted refugee status?", answer:30, tol:0.05, unit:"%", why:"Recognition rate = refugee decisions ÷ all decisions × 100 = 240 ÷ 800 × 100 = **30%**.", wrongs:[
      {v:50, tol:0.05, why:"That is the total protection rate: (240 + 160) ÷ 800 × 100. The recognition rate counts refugee status only."},
      {v:60, tol:0.05, why:"You divided by the refusals (240 ÷ 400). Divide by all 800 decisions."},
      {v:0.3, tol:0.01, why:"That is the fraction. Multiply by 100 to get a percentage."}
    ]},
    {id:"e4u19-l3-x11", after:4, type:"mcq", q:"Kenji’s asylum claim is refused because officials believe his own police could protect him. A year later an appeal court finds they could not, and recognizes him as a refugee. What does his case show?", options:[
      {t:"A first refusal is not final proof; decisions can be wrong and changed on appeal.", ok:true, why:"Right. A refusal is a legal finding, and findings can be mistaken. Here the court decided that part 5 of the definition was met after all."},
      {t:"He became a refugee only on the day the court decided.", why:"Refugee status is declaratory. He met the definition all along; the court confirmed it."},
      {t:"The first officials proved that he had lied.", why:"They made a judgment about police protection, not about lying, and the court found that judgment was wrong."},
      {t:"Appeals are only for people who entered with a visa.", why:"Nothing in refugee law ties an appeal to how a person entered."}
    ]}
   ],
   apply:{
    intro:"Practice using the precise words the way a careful researcher would.",
    tasks:[
     {t:"Check the words in one story", how:[
       "Find one news story about people forced to move.",
       "List every term it uses. Examples are refugee, asylum seeker, migrant and displaced.",
       "For each, decide whether the term fits the situation described, using this lesson’s definitions. Note any place where the story mixes them up."
     ], write:"The story… terms used… correct or mixed up… what a better word would be…"},
     {t:"Find one recognition rate", how:[
       "Search for asylum statistics for one country. Try the national asylum office’s website, or the Eurostat or UNHCR data pages.",
       "Find the number of decisions in one year, and how many granted refugee status and other protection.",
       "Work out the recognition rate and the total protection rate, and write the year and the source."
     ], write:"Country… year… decisions… refugee status… other protection… recognition rate… total protection rate… source…"}
    ],
    proof:"One news story’s terms checked against the definitions. One country’s recognition rate and total protection rate, with year and source."
   },
   read:[
    {book:"imis", where:"Chapter 9 “Humanitarian Migration” (Talleraas, Brekke & Buhr)", note:"Read it after this lesson: it covers refugee and asylum research, protection categories and their debates."}
   ]
  },
  /* ===================== LESSON 8 · Displaced inside a country, and stateless ===================== */
  {id:"e4u19-l10", title:"Internally displaced and stateless people, and the numbers", minutes:80,
   hook:{q:"At the end of 2025, UNHCR estimated that 117.8 million people worldwide had been forced from their homes by persecution, conflict, violence or human rights violations. Where were most of them?", options:["In Europe and North America","In refugee camps run by the UN","Still inside their own country","In countries far from their own"], answer:2, reveal:"**Still inside their own country.** About 68.7 million of them were internally displaced. They had fled their homes but not crossed an international border, so they are not refugees in law. Of those who did cross a border, most stayed in a neighboring country. This lesson explains internal displacement, and people who have no nationality at all. Then it puts all the numbers together."},
   goals:[
     "Define internally displaced people using the 1998 Guiding Principles, and explain why they are not refugees",
     "Define statelessness using the 1954 Convention, describe its causes and its effects on people’s lives",
     "Explain how refugees, asylum seekers, IDPs, stateless people and international migrants overlap",
     "Quote the latest UNHCR figures with their source and date, and work out a share from them"
   ],
   learn:[
    {h:"Internally displaced people", body:[
      {lead:"Most people who flee their homes never cross a border."},
      "The UN’s *Guiding Principles on Internal Displacement* (1998) describe [[internally-displaced-person|internally displaced persons]] as people “forced or obliged to flee or to leave their homes”. The causes listed include armed conflict, generalized violence, violations of human rights, and natural or human-made disasters. The last words of the definition matter most: they “have not crossed an internationally recognized State border.”",
      "Because IDPs are still inside their own country, they are **not refugees** in law, however similar their experience. Their own government has the main responsibility for protecting them, even when that government is part of the conflict they fled. That is one reason IDPs can be especially hard to reach.",
      "The Guiding Principles are not a treaty, but they draw on human rights and humanitarian law that is binding. Africa has gone further. The African Union’s **Kampala Convention** (adopted 2009, in force 2012) is the first binding treaty on internal displacement to cover a whole continent.",
      "The Internal Displacement Monitoring Centre (IDMC) counts IDPs worldwide. It reports displacement by conflict and violence separately from displacement by disasters such as floods, storms and earthquakes. Disasters force millions of people from their homes every year, most of them for a short time.",
      {h:"Your turn 1"},
      "Kwame fled fighting and now lives in another region of his own country. His cousin Yusuf fled the same fighting across the border. In your notes, write two short lines: which legal word fits each man now, and who has the main duty to protect each one. The answers are at the start of the next part."
    ]},
    {h:"Stateless people", body:[
      "**Answers to Your turn 1.** **Kwame** is an internally displaced person. His own government has the main duty to protect him. **Yusuf** is an asylum seeker if he has asked for protection, and a refugee if he meets the 1951 definition. The country he reached, helped by UNHCR, must protect him. At the least, it must not send him back to danger.",
      "Article 1 of the 1954 Convention relating to the Status of Stateless Persons defines a [[stateless-person|stateless person]] as “a person who is not considered as a national by any State under the operation of its law.” In plain words, no country counts the person as its citizen. A second treaty, the 1961 Convention on the Reduction of Statelessness, sets rules to prevent it.",
      "Many stateless people have never moved. Statelessness has several causes:",
      {list:[
        "**Discrimination** in nationality laws, against ethnic or religious groups or against women. In some countries a mother cannot pass her nationality to her children on the same terms as a father. Then, if the father is stateless, unknown or a foreigner who cannot pass on his own nationality, the child may be left with none.",
        "**Gaps between laws.** Picture a child born in a country that gives nationality only through a parent. Their parents’ country gives nationality only to children born on its land. The child may fall between the two.",
        "**New states and changed borders**, when some residents are left out of the new state’s citizenship rules.",
        "**Missing documents**, such as an unregistered birth. These can make it impossible to prove a nationality."
      ]},
      "Without nationality, people can be shut out of school, health care, legal work, bank accounts, marriage registration and travel. This can last for generations. Most Rohingya were left without nationality under Myanmar’s 1982 citizenship law. They are one of the largest stateless groups in the world. Many are also refugees in Bangladesh and elsewhere.",
      "UNHCR’s #IBelong campaign (2014–2024) aimed to end statelessness. It did not reach that goal. But over that decade about half a million stateless people gained a nationality, and several countries changed their laws. UNHCR reported 4.5 million stateless people at the end of 2025. It stresses that the true number is likely to be much higher, because many countries have no data.",
      {h:"Your turn 2"},
      "Two invented countries. **Norland** gives nationality only to children born on its land. **Sudo** gives nationality only to children of its own citizens. In your notes, answer: (a) A child is born in Norland to parents from Sudo. How many nationalities can she have? (b) A child is born in Sudo to parents from Norland. How many? Give a reason for each. The answers are at the start of the next part."
    ]},
    {h:"How the groups overlap", body:[
      "**Answers to Your turn 2.** (a) **Two**: Norland’s law gives her nationality because she was born there, and Sudo’s law gives her nationality through her parents. (b) **None**: Sudo’s law needs a parent from Sudo, and Norland’s law needs birth in Norland. This child is stateless because of a gap between two laws, though she has never moved.",
      {fig:'<svg viewBox="0 0 340 348"><rect class="d-panel" x="6" y="6" width="328" height="250" rx="14" stroke-width="1.5"/><text x="170" y="28" text-anchor="middle">People who have moved home</text><rect class="d-sage" x="16" y="40" width="122" height="200" rx="10" stroke-width="2"/><text x="77" y="62" text-anchor="middle">Within their</text><text x="77" y="80" text-anchor="middle">own country</text><ellipse class="d-rose" cx="77" cy="160" rx="50" ry="36" stroke-width="2"/><text x="77" y="165" text-anchor="middle">IDPs</text><rect class="d-lup" x="146" y="40" width="178" height="200" rx="10" stroke-width="2"/><text x="235" y="62" text-anchor="middle">Across a border</text><text class="s" x="235" y="80" text-anchor="middle">(international migrants)</text><rect class="d-gold" x="156" y="94" width="158" height="132" rx="24" stroke-width="2"/><text class="s" x="235" y="114" text-anchor="middle">forcibly displaced</text><ellipse class="d-panel" cx="196" cy="168" rx="36" ry="30" stroke-width="1.5"/><text x="196" y="173" text-anchor="middle">Refugees</text><ellipse class="d-panel" cx="276" cy="168" rx="34" ry="30" stroke-width="1.5"/><text x="276" y="164" text-anchor="middle">Asylum</text><text x="276" y="182" text-anchor="middle">seekers</text><ellipse class="d-soft" cx="170" cy="266" rx="118" ry="32" stroke-width="2" stroke-dasharray="6 4" fill-opacity="0.7"/><text x="170" y="272" text-anchor="middle">Stateless people</text><text class="s" x="170" y="318" text-anchor="middle">Stateless people can be in any group,</text><text class="s" x="170" y="336" text-anchor="middle">and many have never moved at all.</text></svg>', alt:"A large panel labeled people who have moved home, split into two areas. Left: within their own country, containing an oval for IDPs. Right: across a border, international migrants, containing a box labeled forcibly displaced with two ovals, refugees and asylum seekers. A dashed oval labeled stateless people overlaps the bottom edge of the panel, partly inside and partly outside it. Text below: stateless people can be in any group, and many have never moved at all.", cap:"How the groups relate. Refugees and asylum seekers are international migrants in UN statistics, but they hold a distinct legal status. Stateless people may or may not have moved."},
      "UN DESA counts refugees and asylum seekers who live abroad as international migrants. In mid-2024, about 51.7 million of the 304 million international migrants had been forced to flee across borders: roughly one in six. So **most international migrants are not refugees**. People displaced across borders are a minority of them.",
      "UNHCR adds a caution. International law defines and protects refugees in ways that do not apply to other migrants. So mixing the words up can weaken that protection. That is why UNHCR usually says “refugees and migrants” when both are involved."
    ]},
    {h:"The numbers, with their dates", body:[
      "UNHCR’s yearly report *Global Trends: Forced Displacement in 2025* (published June 2026) gives these estimates for the **end of 2025**:",
      {table:[["Group (end of 2025)","Estimate"],["All forcibly displaced people","117.8 million"],["Internally displaced by conflict and violence (IDMC)","68.7 million"],["Refugees under UNHCR’s mandate (including about 1.5 million in refugee-like situations)","28.5 million"],["Palestine refugees under UNRWA’s mandate","6 million"],["Asylum seekers","about 9 million"],["Other people in need of international protection","7.2 million"],["Stateless people (reported)","4.5 million"]]},
      "The parts don’t add up exactly to the total. One reason is rounding. Another is that some people, for example internally displaced Palestine refugees in Gaza, are counted only once. The total was 5.4 million lower than a year before: the first fall in global forced displacement in a decade. 65% of refugees and other people needing international protection lived in neighboring countries, and 68% in low- and middle-income countries. Colombia hosted the most, about 2.8 million, mostly from Venezuela.",
      "Newer figures keep arriving. UNHCR’s *Mid-Year Trends 2026* estimated 69.4 million internally displaced people at the end of June 2026, a little more than at the end of 2025.",
      {warn:"These numbers change every year and are revised as new data arrive. When you quote one, give the group, the date it refers to (for example, the end of 2025) and the source (UNHCR Global Trends)."},
      {h:"Your turn 3"},
      "Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=28.5/117.8*100` and tap **Enter**: the share of all forcibly displaced people who were refugees under UNHCR’s mandate. In A2 type `=51.7/304*100`: the share of international migrants who were displaced across borders (mid-2024). Always start with `=`. Round both to one decimal place and write them in your notes, each with its date and source. Tap **Back to the lesson** to return. The answers are on the next card.",
      {lab:"practice", t:"Your turn 3: two shares with their dates (practice sheet)"}
    ]},
    {h:"Common misconceptions", body:[
      "**Answers to Your turn 3.** A1 shows **24.193…**, so about **24.2%** of forcibly displaced people at the end of 2025 were refugees under UNHCR’s mandate (UNHCR Global Trends). A2 shows **17.006…**, so about **17.0%** of international migrants in mid-2024 had been displaced across borders (UN DESA). Notice that the two figures use different dates and different sources. Say so whenever you put them side by side.",
      {table:[["Misconception","Closer to the truth"],["People fleeing war inside their country are refugees.","If they do not cross a border, they are internally displaced people. A different legal framework applies to them."],["Stateless people are all migrants.","Many stateless people live in the country where they were born and have never moved."],["Most international migrants are refugees.","About one in six international migrants (mid-2024) had been forced to flee across borders."],["Most refugees go to rich countries.","At the end of 2025, 68% lived in low- and middle-income countries and 65% in neighboring countries."],["The official stateless figure is the full number.","The reported 4.5 million is a floor: many countries collect no data."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["internally-displaced-person","stateless-person","forced-migration"]}
    ]}
   ],
   try:[
    {id:"e4u19-l3-x4", after:0, type:"mcq", q:"Why are internally displaced people not refugees in international law?", options:[
      {t:"Because they have not crossed an international border.", ok:true, why:"Right. They are still under their own state’s responsibility. Being outside your country is part of the refugee definition; the Guiding Principles define IDPs by the fact that they haven’t crossed a border."},
      {t:"Because their danger is always less serious than refugees’.", why:"Many IDPs face severe danger. The difference is legal and geographic, not about how much someone has suffered."},
      {t:"Because IDPs moved voluntarily.", why:"IDPs were “forced or obliged to flee” by definition."},
      {t:"Because only disasters, never conflict, cause internal displacement.", why:"Conflict and violence displaced about 68.7 million people inside their own countries (end of 2025). Disasters displace many others."}
    ]},
    {id:"e4u19-l3-x7", after:1, type:"mcq", q:"Nadia’s parents come from Country X, which gives nationality only to children born on its land. Nadia was born in Country Y, which gives nationality only to children of its own citizens. Neither country considers her a national. What best explains her situation?", options:[
      {t:"A gap between two nationality laws has left her stateless.", ok:true, why:"Right. This happened even though she has never moved. X’s law needs birth in X; Y’s law needs a parent from Y. She meets neither, so no state considers her a national under its law: the 1954 definition."},
      {t:"She is a refugee, because she has no country.", why:"Refugee status needs a well-founded fear of persecution and being outside one’s country. Statelessness is a different situation, though some people are both."},
      {t:"She is an internally displaced person.", why:"She hasn’t been forced from her home. IDP status is about displacement, not nationality."},
      {t:"She is automatically a citizen of Country Y because she lives there.", why:"Living somewhere doesn’t make you a national. Country Y’s law gives nationality only through a parent."}
    ]},
    {id:"e4u19-l3-x1", after:2, type:"sort", q:"Which word describes each person’s **current** legal situation?", buckets:["Refugee","Asylum seeker","Internally displaced","Stateless"], items:[
      {t:"Ana fled abroad and asked for protection last month. Her interview is next week.", b:1, why:"She has asked for international protection and her claim hasn’t been decided: an asylum seeker."},
      {t:"Daniel fled persecution. Another country has recognized him under the 1951 Convention.", b:0, why:"He meets the definition and has been recognized: a refugee."},
      {t:"Kwame fled fighting and lives in a camp elsewhere in his own country.", b:2, why:"Forced from his home but still inside his own country: an IDP."},
      {t:"Nadia has never moved, but no state recognizes her as a national.", b:3, why:"Not considered a national by any state under its law: stateless, though she never moved."},
      {t:"A flood destroyed Hana’s town. She stays with relatives in another city of her country.", b:2, why:"The Guiding Principles include people displaced by disasters who have not crossed a border."},
      {t:"A man who fled religious persecution was recognized by UNHCR in the country where he sheltered.", b:0, why:"Recognized as meeting the refugee definition, here by UNHCR rather than the state: a refugee."}
    ]},
    {id:"e4u19-l3-x8", after:2, type:"explain", q:"Fatima fled fighting and now lives with relatives in another region of her own country. Her brother Yusuf fled the same fighting across the border and has asked for protection there. Explain why international law treats them differently, even though their experiences are similar.", size:"4–5 sentences", model:"The main difference is the border. Yusuf is outside his country, so he may be a refugee if he meets the 1951 Convention definition. That means he has a well-founded fear of being persecuted for reasons of race, religion, nationality, membership of a particular social group or political opinion, and no protection at home. Until his claim is decided, he is an asylum seeker. Fatima is still inside her own country, so she is an internally displaced person, not a refugee in law. Her own government has the main responsibility to protect her. These are legal situations, not judgments about who suffered more.", points:["Identifies crossing a border as the key difference", "Gives the main parts of the refugee definition", "Explains that Yusuf is an asylum seeker until his claim is decided", "Explains that Fatima is an IDP and her own government is mainly responsible"]},
    {id:"e4u19-l3-x5", after:3, type:"number", q:"UNHCR estimated 117.8 million forcibly displaced people at the end of 2025, of whom 68.7 million were internally displaced by conflict and violence. What percentage were internally displaced? Round to the nearest whole number.", answer:58, tol:1, unit:"%", why:"Divide the part by the whole and multiply by 100: 68.7 ÷ 117.8 = 0.583…, × 100 ≈ **58%**. More than half of all forcibly displaced people were still inside their own country.", wrongs:[
      {v:42, tol:0.6, why:"That’s the share who were **not** internally displaced (100 − 58). The question asks for the internally displaced share."},
      {v:171, tol:2, why:"You divided the whole by the part (117.8 ÷ 68.7). Put the part on top: 68.7 ÷ 117.8."},
      {v:0.58, tol:0.01, why:"That’s the fraction. Multiply by 100 to turn it into a percentage."}
    ]},
    {id:"e4u19-l3-x6", after:3, type:"spot", q:"Tap each claim in this blog post that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"A person meets the refugee definition before any official recognizes them. Recognition only confirms it.", flag:false, why:"Accurate: UNHCR’s Handbook says refugee status is declaratory."},
      " ",
      {t:"Asylum seekers are illegal migrants until their case is decided.", flag:true, why:"Inaccurate. Seeking asylum is a recognized right, and asylum seekers are in a legal procedure."},
      " ",
      {t:"Most of the world’s refugees live in wealthy countries far from home.", flag:true, why:"Inaccurate. At the end of 2025, 68% lived in low- and middle-income countries and 65% in neighboring countries (UNHCR)."},
      " ",
      {t:"People who flee fighting but stay in their own country are internally displaced, not refugees.", flag:false, why:"Accurate: they haven’t crossed an international border."},
      " ",
      {t:"Stateless people are always people who have crossed a border.", flag:true, why:"Inaccurate. Many stateless people live in the country where they were born and have never moved."}
    ]}
   ],
   apply:{
    intro:"Read the latest figures yourself, and look into one cause of statelessness.",
    tasks:[
     {t:"Read the latest UNHCR figures yourself", how:[
       "Open UNHCR’s Global Trends page (unhcr.org/global-trends) or its Refugee Data Finder.",
       "Find three figures: all forcibly displaced people, refugees, and internally displaced people.",
       "For each one, write the date it refers to (for example “end of 2025”) and the exact name of the report or page. If there is a newer report than the one in this lesson, note what changed."
     ], write:"Figure 1… date… source… Figure 2… Figure 3… anything newer…"},
     {t:"One country’s nationality rule", how:[
       "Choose one country. Search for how it gives nationality to children: by birth on its land, through a parent, or both.",
       "Check whether a mother and a father can pass on nationality on the same terms.",
       "Write whether a child could fall into a gap under this rule, and how the country tries to prevent it."
     ], write:"Country… by birth or through a parent… equal for mothers and fathers?… possible gap… how it is prevented…"}
    ],
    proof:"Three UNHCR figures with their dates and sources. One country’s nationality rule for children, with any gap it could leave."
   },
   read:[
    {book:"imis", where:"Chapter 9 “Humanitarian Migration” (Talleraas, Brekke & Buhr)", note:"Read the parts on internal displacement and on how protection categories are counted."},
    {book:"wmr", where:"Part I “Key data and information on migration and migrants”", note:"Look for the global figures on refugees and internally displaced people, and compare them with UNHCR’s Global Trends."}
   ]
  },
  /* ===================== LESSON 9 · Stocks, flows and net migration ===================== */
  {id:"e4u19-l4", title:"Stocks, flows and net migration", minutes:70,
   hook:{q:"In one year, 500 people move into a town of 10,000 and 500 of its residents move away. What is the town’s net migration for the year?", options:["1,000","500","0","It can’t be worked out"], answer:2, reveal:"**Zero.** Net migration is arrivals minus departures: 500 − 500 = 0. Yet 1,000 people moved, one in ten of the town. A net figure can hide a lot of movement. This lesson shows the three basic kinds of migration number, stocks, flows and net migration, and how to work them out yourself."},
   goals:[
     "Tell a migrant stock from a migration flow",
     "Calculate net migration and gross migration from two flows",
     "Calculate a net migration rate per 1,000 people and use it to compare places of different sizes",
     "Explain what a net figure hides"
   ],
   learn:[
    {h:"A bathtub of people", body:[
      {lead:"Picture a bathtub with a tap and a drain."},
      "The water in the tub at any moment is a **stock**: how much is there right now. The water running in through the tap and out through the drain are **flows**. A flow is how much moves in or out over a period of time. If more runs in than out, the level rises; if more runs out, it falls.",
      "Migration statistics work the same way. An [[international-migrant-stock|international migrant stock]] is the number of international migrants living in a place **at one point in time**, such as census day or July 1. A [[migration-flow|migration flow]] is the number of people moving in or out **during a period**, usually a year. Immigration is the inflow; emigration is the outflow.",
      {fig:'<svg viewBox="0 0 340 336"><defs><marker id="e4u19-l4-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><text x="10" y="22">Inflow: immigration</text><text class="s" x="10" y="40">people arriving during a year</text><path class="d-ink" d="M70 50 L118 106" stroke-width="3" marker-end="url(#e4u19-l4-ar)"/><path class="d-ink" d="M70 112 L70 224 L270 224 L270 112" fill="none" stroke-width="3"/><rect class="d-lup" x="72" y="150" width="196" height="72" stroke-width="0"/><text x="170" y="180" text-anchor="middle">Stock</text><text class="s" x="170" y="200" text-anchor="middle">migrants living here on one day</text><path class="d-ink" d="M240 226 L292 268" stroke-width="3" marker-end="url(#e4u19-l4-ar)"/><text x="330" y="290" text-anchor="end">Outflow: emigration</text><text class="s" x="330" y="306" text-anchor="end">people leaving during a year</text><text x="10" y="330">Net migration = inflow − outflow</text></svg>', alt:"A bathtub drawn as a U shape, partly filled. The water is labeled stock: migrants living here on one day. An arrow pours in from the top left, labeled inflow: immigration, people arriving during a year. An arrow leaves from the bottom right, labeled outflow: emigration, people leaving during a year. Below: net migration equals inflow minus outflow.", cap:"Stocks are levels; flows are movements over time. Net migration is the difference between the two flows."},
      "UN DESA’s famous global figure (304 million in 2024) is a **stock**. A headline such as “1.2 million people moved to Country X last year” is a **flow**. Mixing them up is one of the most common mistakes in migration reporting.",
      {h:"Your turn 1"},
      "In your notes, mark each figure **stock** or **flow**. The answers are at the start of the next part.",
      {ol:[
        "“3.1 million foreign-born residents on census day, 2021”",
        "“48,000 people left the country to live abroad in 2025”",
        "“12% of the city’s residents were born abroad (January 1, 2026)”",
        "“Work permits issued this year: 210,000”"
      ]}
    ]},
    {h:"Net migration and gross migration", body:[
      "**Answers to Your turn 1.** (1) Stock: a count on one day. (2) Flow: people leaving during a year. (3) Stock: a share of residents on one date. (4) Flow: permits issued during a year (though they count documents, not people, as Lesson 10 shows).",
      "[[net-migration|Net migration]] is the difference between the two flows: **immigrants minus emigrants** over a period. It is positive when more people arrive than leave, and negative when more leave than arrive.",
      "**[[gross-migration|Gross migration]]** is the total movement: immigrants **plus** emigrants. It shows how much moving happened in all.",
      {ex:"An imaginary country has 4.6 million people. In one year 85,000 people move in to live there and 62,000 of its residents move abroad.\nNet migration = 85,000 − 62,000 = **+23,000**.\nGross migration = 85,000 + 62,000 = **147,000**.", label:"Example (invented figures)"},
      {h:"Your turn 2"},
      "Another imaginary country has 1.8 million people. In one year 54,000 people move in and 63,000 move out. Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `54000` and tap **Enter**. In A2 type `63000`. In A3 type `=A1-A2` for net migration. In A4 type `=A1+A2` for gross migration. Write both results in your notes, with a sign (+ or −) for the net figure. Tap **Back to the lesson** to return. The answers are on the next card.",
      {lab:"practice", t:"Your turn 2: net and gross migration (practice sheet)"}
    ]},
    {h:"Rates: comparing places of different sizes", body:[
      "**Answers to Your turn 2.** A3 shows **−9000**: net migration of **−9,000**, because more people left than arrived. A4 shows **117000**: gross migration of **117,000** moves.",
      "A net figure of 23,000 means a lot in a small country and very little in a huge one. To compare places of different sizes, demographers turn it into a **net migration rate per 1,000 people**:",
      {ex:"Net migration rate = net migration ÷ population × 1,000\n\nThe first imaginary country: 23,000 ÷ 4,600,000 × 1,000 = **5 per 1,000 people**.\nIn words: for every 1,000 residents, 5 more people arrived than left.", label:"Example: a rate per 1,000", mono:true},
      "This is the same idea as the birth and death rates in {{demography|Unit 4 of the Social Science Primers}}. A [[rate-per|rate per 1,000]] tells you how common something is for the size of the population.",
      {h:"Your turn 3"},
      "Two imaginary countries. **Country A** has 12 million people and net migration of +60,000. **Country B** has 300,000 people and net migration of +6,000. Which has more migration for its size? In the practice sheet, tap B1 and type `=60000/12000000*1000`. In B2 type `=6000/300000*1000`. Write both rates in your notes and answer the question. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 3: two rates per 1,000 (practice sheet)"}
    ]},
    {h:"What the net hides", body:[
      "**Answer to Your turn 3.** B1 shows **5**: Country A’s rate is 5 per 1,000. B2 shows **20**: Country B’s rate is 20 per 1,000. Country A gained ten times more people, but **Country B** has four times more migration for its size.",
      "Net migration is useful, but it hides a lot. A net figure of zero could mean nobody moved, or that 500,000 arrived and 500,000 left. The people arriving may also be very different from those leaving: young graduates leaving and retirees arriving, for example. That changes the population’s age and skills even when the net is zero. Always ask for the **gross** flows, in and out separately, when you can get them.",
      "Migration is one of three things that change a population. The other two are births and deaths:",
      {ex:"Population change = births − deaths + net migration\n\nExample: 50,000 births, 40,000 deaths, net migration −15,000\n50,000 − 40,000 + (−15,000) = −5,000", label:"Example: the population equation", mono:true},
      {warn:"In some countries, official net migration isn’t measured directly. It is worked out as what is left after births and deaths are taken from the change in population. Any error in the population count then shows up as “migration”."},
      {key:"A stock is a level on one date. A flow is movement over a period. A net figure is the difference between two flows, and it can hide large movements both ways."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A stock and a flow are the same kind of number.","A stock is a level on one date; a flow is movement over a period."],["Zero net migration means no one moved.","It can hide large movements in both directions."],["A bigger net figure always means more migration.","Compare rates per 1,000 people: a small country can have a much higher rate."],["Net migration alone explains population change.","Births and deaths matter too: change = births − deaths + net migration."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["international-migrant-stock","migration-flow","net-migration","gross-migration"]}
    ]}
   ],
   try:[
    {id:"e4u19-l4-x1", after:0, type:"sort", q:"Is each figure a **stock** or a **flow**?", buckets:["Stock","Flow"], items:[
      {t:"The number of foreign-born residents counted on census day", b:0, why:"A level on one date: a stock."},
      {t:"The number of people who moved abroad to live during 2025", b:1, why:"Movement during a period: a flow (emigration)."},
      {t:"UN DESA’s 304 million international migrants in mid-2024", b:0, why:"People living outside their country of birth or citizenship on July 1, 2024: a stock."},
      {t:"Asylum applications made in a country last year", b:1, why:"Events during a period: a flow."},
      {t:"Foreign citizens registered as living in a country on January 1", b:0, why:"A count on one date: a stock."},
      {t:"First residence permits issued in 2025", b:1, why:"Permits issued during a year measure an inflow, though they count documents, not people."}
    ]},
    {id:"e4u19-l4-x2", after:1, type:"number", q:"In one year, 85,000 people move to an (imaginary) country to live there, and 62,000 of its residents move abroad. What is its net migration for the year?", answer:23000, tol:0, unit:"people", why:"Net migration = immigrants − emigrants = 85,000 − 62,000 = **+23,000**. More people arrived than left.", wrongs:[
      {v:147000, why:"You added the two flows. That gives **gross** migration (total movement), not net. Net is in minus out."},
      {v:-23000, why:"You subtracted the wrong way round (emigrants − immigrants). Net migration is immigrants minus emigrants, so it’s positive here."}
    ]},
    {id:"e4u19-l4-x3", after:2, type:"number", q:"The same country has a population of 4.6 million and net migration of 23,000. What is its net migration rate **per 1,000 people**?", answer:5, tol:0.05, unit:"per 1,000", why:"Rate = net migration ÷ population × 1,000 = 23,000 ÷ 4,600,000 × 1,000 = **5 per 1,000**.", wrongs:[
      {v:0.5, tol:0.01, why:"That’s the rate per 100 (a percentage, 0.5%). The question asks per 1,000, so multiply by 1,000, not 100."},
      {v:0.005, tol:0.0005, why:"That’s the raw fraction (23,000 ÷ 4,600,000). Multiply by 1,000 to get a rate per 1,000 people."},
      {v:50, tol:0.5, why:"Check the population: 4.6 million is 4,600,000, not 460,000."}
    ]},
    {id:"e4u19-l4-x9", after:3, type:"number", q:"Invented figures. In one year a country has 72,000 births, 80,000 deaths and net migration of +20,000. By how many people does its population change?", answer:12000, tol:0, unit:"people", why:"Population change = births − deaths + net migration = 72,000 − 80,000 + 20,000 = **+12,000**. Without migration, the population would have fallen by 8,000.", wrongs:[
      {v:-28000, why:"You took net migration away instead of adding it. Net migration of +20,000 adds people."},
      {v:-8000, why:"That is births minus deaths only. Add net migration: −8,000 + 20,000."},
      {v:172000, why:"You added all three numbers. Deaths reduce the population, so subtract them."}
    ]},
    {id:"e4u19-l4-x6", after:3, type:"mcq", q:"A town reports net migration of zero last year. Which conclusion is justified?", options:[
      {t:"Arrivals equaled departures; there could still have been a lot of movement.", ok:true, why:"Correct. Net zero says the flows balanced, not that they were small."},
      {t:"Nobody moved in or out.", why:"Net migration can be zero with large gross flows, for example 5,000 in and 5,000 out."},
      {t:"The people arriving were similar in age, skills and income to those leaving.", why:"Net figures say nothing about who moved. Young people could be leaving while older people arrive."},
      {t:"The town’s population stayed exactly the same.", why:"Births and deaths also change population. Net migration is only one of the three parts."}
    ]},
    {id:"e4u19-l4-x8", after:3, type:"explain", q:"A country reports net migration of zero last year. A politician says, “So migration had no effect on us.” Explain what net migration measures and why this conclusion doesn’t follow.", size:"3–5 sentences", model:"Net migration is the difference between two flows over a period: immigrants minus emigrants. A net figure of zero could mean nobody moved, or that 500,000 people arrived and 500,000 left. The people arriving may be very different from those leaving: for example, young graduates leaving and retirees arriving, which changes the population’s age and skills. Net migration also says nothing about the stock, the number of migrants living in the country. To judge the effect, you need the gross flows, in and out separately.", points:["Defines net migration as immigrants minus emigrants", "Explains that zero can hide large flows in both directions", "Explains that the people arriving and leaving can differ", "Says you need the gross flows (or mentions stock versus flow)"]}
   ],
   apply:{
    intro:"Work with real flow figures for a place you choose.",
    tasks:[
     {t:"Net and gross for one country", how:[
       "Find “immigration and emigration” figures for one recent year. Try your national statistics office’s website, Eurostat or the OECD.",
       "Write down the inflow and the outflow, with the year.",
       "Work out net migration and gross migration on the practice sheet. If you can find the population, work out the net migration rate per 1,000 too."
     ], write:"Country… year… inflow… outflow… net… gross… population… rate per 1,000… source…"},
     {t:"One headline, stock or flow?", how:[
       "Find one news headline with a migration number.",
       "Decide whether the number is a stock, a flow or a net figure. Check the story’s text or its source to confirm.",
       "Note whether the headline makes the kind of number clear."
     ], write:"Headline… number… stock, flow or net… how I checked… clear or not…"}
    ],
    proof:"Net and gross migration, and if possible a rate per 1,000, for one country and year with its source. One headline number identified as a stock, flow or net figure."
   },
   read:[
    {book:"imis", where:"Chapter 27 “Migration Statistics” (Albert Kraler & David Reichel)", note:"Read the parts on stocks and flows after this lesson."},
    {book:"soc", where:"Chapter 20, Section 20.1 “Demography and Population”", note:"How migration fits with births and deaths in population change."}
   ]
  },
  /* ===================== LESSON 10 · Sources, gaps and the world in numbers ===================== */
  {id:"e4u19-l11", title:"Where migration numbers come from, and where they fall short", minutes:80,
   hook:{q:"Which of these do many countries’ statistics offices find hardest to count?", options:["Babies born each year","Deaths each year","People leaving the country to live abroad","People arriving to live in the country"], answer:2, reveal:"**People leaving.** Arrivals usually need a visa, a residence permit or a registration, so they leave a paper trail. People who leave rarely tell anyone: few cancel their registration, and many plan to come back. So emigration is often estimated from the *destination* countries’ data instead. This lesson shows where migration numbers come from, where they fall short, and what the latest global figures say."},
   goals:[
     "Describe censuses, population registers, surveys and administrative data, with a strength and a weakness of each",
     "Explain the main gaps in migration data, including why emigration is undercounted",
     "Quote the latest global figures with their source and year, and work out a share from them",
     "Take apart any migration statistic with six questions"
   ],
   learn:[
    {h:"Where the numbers come from", body:[
      {lead:"No country has one perfect source. Statisticians put together several, each with strengths and weaknesses."},
      {table:[["Source","What it gives","Main weakness"],["[[census|Census]]","Everyone counted on one day, with country of birth and citizenship. The main source for UN DESA’s estimates","Usually only every ten years; people with irregular status may avoid it"],["[[population-register|Population register]]","A list of residents that is kept up to date (Nordic countries, the Netherlands and others); good for flows","Relies on people registering arrivals and, harder, departures"],["Household and labor force [[survey|surveys]]","Details such as reasons for moving, jobs and earnings","Samples are small, so rare groups and small areas are uncertain"],["[[administrative-data|Administrative data]]","Records of visas, residence and work permits, asylum applications, border crossings","Counts documents and events, not people; one person can hold several permits"],["New digital sources","Phone and social media data can show movement quickly","Privacy risks, and not everyone has a phone or account"]]}
    ]},
    {h:"From national sources to global figures", body:[
      "Censuses also ask about **internal** migration, usually with questions such as “Where did you live five years ago?” India’s and China’s internal migration figures in Lesson 2 come from questions like these.",
      "International organizations then combine national sources. UN DESA builds its migrant stock estimates mainly from censuses, with registers and surveys added. For the 2024 edition, 60 countries and areas got a full reassessment; for the rest, the 2024 figures were extended from the 2020 edition. UNHCR relies largely on governments’ registration of refugees and asylum seekers, and on its own. IDMC uses many field sources for internal displacement.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e4u19-l11-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-sage" x="10" y="10" width="152" height="52" rx="8" stroke-width="2"/><text x="86" y="34" text-anchor="middle">Census</text><text class="s" x="86" y="52" text-anchor="middle">every ~10 years</text><rect class="d-sage" x="178" y="10" width="152" height="52" rx="8" stroke-width="2"/><text x="254" y="34" text-anchor="middle">Register</text><text class="s" x="254" y="52" text-anchor="middle">kept up to date</text><rect class="d-gold" x="10" y="74" width="152" height="52" rx="8" stroke-width="2"/><text x="86" y="98" text-anchor="middle">Surveys</text><text class="s" x="86" y="116" text-anchor="middle">reasons, jobs</text><rect class="d-gold" x="178" y="74" width="152" height="52" rx="8" stroke-width="2"/><text x="254" y="98" text-anchor="middle">Records</text><text class="s" x="254" y="116" text-anchor="middle">visas, permits</text><path class="d-ink" d="M170 132 L170 170" stroke-width="2" marker-end="url(#e4u19-l11-ar)"/><rect class="d-lup" x="40" y="176" width="260" height="60" rx="10" stroke-width="2"/><text x="170" y="202" text-anchor="middle">One national estimate</text><text class="s" x="170" y="222" text-anchor="middle">with gaps and a date</text><text class="s" x="170" y="262" text-anchor="middle">Many national estimates are then</text><text class="s" x="170" y="280" text-anchor="middle">combined into one global figure.</text></svg>', alt:"Four boxes at the top: census, every ten years or so; register, kept up to date; surveys, about reasons and jobs; records, of visas and permits. An arrow leads down from them to one box: one national estimate, with gaps and a date. Text below says many national estimates are then combined into one global figure.", cap:"How a migration number is built. Each source fills some gaps and leaves others."},
      {h:"Your turn 1"},
      "Which source in the table in the last part would you try first for each question? Write one source for each in your notes, with a reason. The answers are at the start of the next part.",
      {ol:[
        "How many people born abroad live in each district of the country?",
        "Why did recent immigrants choose this country, and what jobs do they do?",
        "How many work permits were issued to nurses last year?"
      ]}
    ]},
    {h:"Gaps and traps", body:[
      "**Answers to Your turn 1.** (1) A **census**: it counts everyone, with country of birth, down to small areas. (2) A **survey**: only surveys ask about reasons and jobs. (3) **Administrative data**: permit records count permits issued (documents, not people).",
      "Migration is one of the hardest things in population statistics to measure well. The [[migration-data-gap|migration data gap]] is the distance between what policymakers and researchers need to know and what the data can tell them. The 2018 [[global-compact-migration|Global Compact for Migration]] (Unit 21) made better data its first objective. The main gaps:",
      {list:[
        "**Different definitions.** Some countries count people by country of birth, others by citizenship. A person who becomes a citizen disappears from a citizenship-based count but not from a birth-based one. And in countries that don’t give citizenship by birth, children born locally to foreign parents can be counted as foreign citizens, though they never migrated.",
        "**Emigration is undercounted.** People rarely cancel their registration when they leave. So analysts often use **[[mirror-statistics|mirror statistics]]**: the counts that other countries make of arrivals from that country."
      ]}
    ]},
    {h:"More gaps: hidden, short and missing", body:[
      "Four more gaps:",
      {list:[
        "**Irregular migration is estimated, not counted.** By definition it is outside official records, so the figures are ranges built with indirect methods.",
        "**Short and circular moves slip through**, as Lesson 5 showed.",
        "**Data get old.** A census every ten years can’t show a sudden displacement.",
        "**Missing breakdowns.** Data by sex, age, disability or reason for moving are often missing, which makes some groups invisible."
      ]},
      {tip:"A careful migration statistic often comes with a range or a note on uncertainty. That isn’t a weakness of the source; it shows the source is being careful."}
    ]},
    {h:"The world in numbers", body:[
      "Here are the latest global estimates, each with its source and date. They will change, so check the source for updates.",
      {table:[["Figure","Estimate","Source"],["International migrants (mid-2024)","304 million, 3.7% of world population","UN DESA, International Migrant Stock 2024"],["International migrants (1990)","154 million, 2.9% of world population","UN DESA, International Migrant Stock 2024"],["Women and girls among international migrants (2024)","48%","UN DESA"],["Displaced across borders (mid-2024)","51.7 million refugees, asylum seekers and others needing protection","UN DESA, using UNHCR data"],["All forcibly displaced (end of 2025)","117.8 million, including 68.7 million IDPs","UNHCR, Global Trends 2025"]]}
    ]},
    {h:"Regions, countries and corridors", body:[
      "UN DESA’s 2024 figures show more patterns. Europe hosted the most international migrants of any region (94 million). Northern America came next (61 million), then Northern Africa and Western Asia (54 million). The countries with the most international migrants were the United States (52.4 million), Germany (16.8 million), Saudi Arabia (13.7 million) and the United Kingdom (11.8 million).",
      "A [[migration-corridor|migration corridor]] is a route between an origin and a destination that many migrants share. The largest corridor between world regions ran from Latin America and the Caribbean to Northern America (27 million). The next ran from Central and Southern Asia to Northern Africa and Western Asia (20 million), much of it to the Gulf.",
      "Much migration stays within a region. In 2024, 64% of international migrants born in sub-Saharan Africa lived in another country of sub-Saharan Africa. IOM’s *World Migration Report 2026*, published in May 2026, uses these UN DESA figures and adds others. One is [[remittances]], the money migrants send home (Unit 21): about USD 905 billion in 2024.",
      {h:"Your turn 2"},
      "Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=94/304*100` and tap **Enter**: Europe’s share of the world’s international migrants. In A2 type `=(304-154)/154*100`: the percentage growth from 1990 to 2024. Always start with `=`. Round both to one decimal place and write them in your notes. Then answer: do “most” international migrants live in Europe? Tap **Back to the lesson** to return. The answers are on the next card.",
      {lab:"practice", t:"Your turn 2: a share and a growth rate (practice sheet)"}
    ]},
    {h:"Reading a migration number like a researcher", body:[
      "**Answers to Your turn 2.** A1 shows **30.921…**, so about **30.9%**: Europe hosts the most of any region, but less than a third, so **not** most. A2 shows **97.402…**, so the number grew about **97.4%**, almost doubling. The share of the world’s people grew much less, from 2.9% to 3.7%, because the world population grew too.",
      "Whenever you meet a migration figure, in a report, a speech or a social media post, run through six questions:",
      {ol:[
        "**Who is counted?** Which definition: born abroad, foreign citizens, refugees only, internal migrants too?",
        "**Stock or flow?** People living somewhere on one date, or people moving during a year?",
        "**Where and when?** Which country or region, and what reference date? UN DESA uses July 1; UNHCR often uses December 31.",
        "**What source?** A statistics office, a UN agency, a research team, a campaign group?",
        "**How exact?** Is it a count, an estimate or a projection? Is there a range?",
        "**Compared with what?** A share of the population, an earlier year, another country?"
      ]},
      {ex:"A post says “Migrants are now 3.7%!”\nOf what? The world’s population, not any one country’s.\nWho? International migrants, by UN DESA’s definition: mostly people born abroad.\nWhen? Mid-2024.\nSource? UN DESA, International Migrant Stock 2024.\nWith those four answers, the number becomes meaningful.", label:"Example: taking a statistic apart"},
      {h:"Your turn 3"},
      "A post says: “Our country took in 2 million migrants!” It gives no source. In your notes, write the six questions and, next to each, what you would need to find out before trusting the number. A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model).** (1) Who: born abroad, foreign citizens, refugees, or all newcomers? (2) Stock or flow: 2 million living here now, or arriving in one year? (3) Where and when: the whole country, and which year? (4) Source: which office or report, since the post names none? (5) How exact: a count, an estimate or a guess? (6) Compared with what: what share of the population is 2 million, and how does it compare with earlier years or with people who left?",
      {table:[["Misconception","Closer to the truth"],["Migration numbers are exact counts.","Most are estimates, built from several sources, with gaps."],["Most of the world’s migrants live in Europe.","Europe hosts the most of any region (94 million), but that’s under a third of the total."],["If a country has no emigration figure, few people leave.","Emigration is hard to count; mirror statistics often show many more leavers."],["A visa count is a head count.","Visas and permits count documents and events, not people."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["census","population-register","administrative-data","migration-data-gap","migration-corridor"]}
    ]}
   ],
   try:[
    {id:"e4u19-l4-x4", after:0, type:"match", q:"Match each data source to its main weakness.", pairs:[
      ["Census","Usually held only once every ten years","So stock figures can be years out of date."],
      ["Population register","Depends on people reporting when they leave","Departures are often missed, so emigration is undercounted."],
      ["Visa and permit records","Count documents and events, not people","One person can hold several permits, and permits don’t show who actually stayed."],
      ["Household survey","Small samples make rare groups and small areas uncertain","Migrants may be too few in a sample for reliable detail."]
    ]},
    {id:"e4u19-l4-x5", after:2, type:"mcq", q:"Analysts often estimate how many people leave a country (**emigration**) from other countries’ data (mirror statistics). Why?", options:[
      {t:"Because leavers rarely cancel their registration, but arrivals are recorded.", ok:true, why:"Right. Destination countries usually record arrivals through visas, permits or registration. Arrivals leave a paper trail in the destination; departures often leave none at home."},
      {t:"Because emigration is illegal in most countries, so it is hidden.", why:"Leaving your own country is a right in international human rights law (UDHR Article 13). The problem is recording, not legality."},
      {t:"Because emigrants are not counted as migrants anywhere.", why:"They are counted, as immigrants, in the country they move to. That’s exactly what mirror statistics use."},
      {t:"Because statistics offices are not allowed to count people who leave.", why:"There’s no such rule. Departures are simply hard to observe."}
    ]},
    {id:"e4u19-l11-x1", after:5, type:"number", q:"UN DESA counted 61 million international migrants in Northern America in 2024, out of 304 million worldwide. What percentage is that? Round to one decimal place.", answer:20.1, tol:0.1, unit:"%", why:"61 ÷ 304 × 100 = 20.065…, which rounds to **20.1%**: about one in five of the world’s international migrants.", wrongs:[
      {v:0.2, tol:0.01, why:"That is the fraction (61 ÷ 304). Multiply by 100 to get a percentage."},
      {v:498.4, tol:1, why:"You divided the total by the part (304 ÷ 61 × 100). Put the part on top."},
      {v:79.9, tol:0.1, why:"That is the share living **outside** Northern America (100 − 20.1)."}
    ]},
    {id:"e4u19-l4-x7", after:5, type:"spot", q:"A social media post makes these claims about global migration. Tap each one that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"UN DESA estimated about 304 million international migrants in mid-2024,", flag:false, why:"Accurate (UN DESA, International Migrant Stock 2024)."},
      " ",
      {t:"about 3.7% of the world’s population.", flag:false, why:"Accurate, according to the same source."},
      " ",
      {t:"About half of them are refugees.", flag:true, why:"Inaccurate. About 51.7 million of the 304 million (roughly one in six) had been forcibly displaced across borders."},
      " ",
      {t:"Women and girls make up just under half.", flag:false, why:"Accurate: 48% in 2024."},
      " ",
      {t:"Most of the world’s international migrants live in Europe.", flag:true, why:"Inaccurate. Europe hosts more than any other region (94 million), but that’s under a third of 304 million."},
      " ",
      {t:"These are exact head counts taken in 2024.", flag:true, why:"Inaccurate. They are estimates: 60 countries were fully reassessed and the rest extended from the 2020 edition."}
    ]},
    {id:"e4u19-l11-x2", after:6, type:"mcq", q:"A report says “Immigration hit 900,000”. Which of the six questions does the headline leave **most** unclear?", options:[
      {t:"Stock or flow, and when: 900,000 living here, or arriving in one year, and which year?", ok:true, why:"Right. Without a period and a date, you can’t tell whether this is a flow over a year or a stock, or compare it with anything."},
      {t:"Whether the number is written in digits", why:"How a number is written doesn’t change what it measures."},
      {t:"Whether 900,000 is more than zero", why:"That is obvious. The useful questions are about what and when it counts."},
      {t:"Whether the reporter likes migration", why:"The writer’s views may matter, but the six questions are about the number itself: who, what kind, when, source, how exact, compared with what."}
    ]}
   ],
   apply:{
    intro:"Look at real migration data yourself, and practice reading it carefully. No accounts are needed.",
    tasks:[
     {t:"Find one statistic and take it apart", how:[
       "Open the Migration Data Portal (migrationdataportal.org), or the website of your national statistics office.",
       "Pick one migration figure for your country or region.",
       "Answer the six questions from the lesson: who is counted, stock or flow, where and when, what source, how exact, compared with what."
     ], write:"The figure… who… stock or flow… where and when… source… how exact… compared with…"},
     {t:"Compare two sources", how:[
       "Choose one country. Find its number of international migrants in two different sources, such as UN DESA and the country’s own statistics office.",
       "Note whether the numbers differ, and look for reasons: different years, birthplace or citizenship, who is included.",
       "On the practice sheet, work out each figure as a share of the population, and the gap between the two shares."
     ], write:"Source 1… figure and year… Source 2… figure and year… shares… why they might differ…"}
    ],
    proof:"One migration statistic taken apart with the six questions. Two sources for the same country, compared, with reasons for any difference."
   },
   read:[
    {book:"imis", where:"Chapter 27 “Migration Statistics” (Albert Kraler & David Reichel)", note:"Read it after this lesson: a clear account of definitions, sources and their limits. Chapter 26 “Quantitative Methods in Migration Research” (Salamońska) goes further."},
    {book:"wmr", where:"Part I “Key data and information on migration and migrants”", note:"Brings together the latest global and regional figures from UN agencies, the World Bank and others."}
   ]
  },
  /* ===================== LESSON 11 · Early journeys, slavery and indenture ===================== */
  {id:"e4u19-l5", title:"Migration in history: early journeys, slavery and indenture", minutes:75,
   hook:{q:"Which of these large land masses was one of the last that people reached and settled?", options:["Australia","The Americas","Aotearoa New Zealand","Japan"], answer:2, reveal:"**Aotearoa New Zealand.** Polynesian voyagers settled it around 1250–1300 CE. People reached Australia at least 50,000 years ago and the Americas at least 15,000 years ago. Humans have always moved. This lesson follows some of the great early journeys. Then it looks at two systems that moved millions of people by force or by contract: the transatlantic slave trade and indentured labor."},
   goals:[
     "Outline early human journeys across Africa, Asia, the Pacific and the Americas, and explain why their dates are ranges",
     "Explain the transatlantic slave trade as forced migration, and work with its estimated numbers",
     "Explain indentured labor as the system that followed slavery in many colonies, and the debate about how free it was",
     "Compare slavery and indenture in a short written answer"
   ],
   learn:[
    {h:"Humans have always moved", body:[
      {lead:"Migration is not a modern problem or a modern invention. It is one of the oldest things humans do."},
      "Our species, *Homo sapiens*, first appeared in Africa. Some of the oldest known fossils, from Jebel Irhoud in Morocco, are around 300,000 years old. Genetic and archaeological evidence suggests that the ancestors of most people living outside Africa today left the continent roughly 50,000 to 70,000 years ago. Earlier, smaller movements came before.",
      "From there, people reached Australia at least 50,000 years ago; some researchers argue for earlier dates. They reached the Americas at least 15,000 years ago, with some evidence, still debated, of earlier arrivals. Exact dates keep changing as new sites are found, so treat them as ranges.",
      {fig:'<svg viewBox="0 0 340 360"><path class="d-soft" d="M30 20 L30 330" stroke-width="3"/><circle class="d-lup" cx="30" cy="24" r="8" stroke-width="2"/><text x="50" y="29">about 300,000 years ago</text><text class="s" x="50" y="46">early Homo sapiens in Africa</text><circle class="d-lup" cx="30" cy="80" r="8" stroke-width="2"/><text x="50" y="85">about 70,000–50,000 ago</text><text class="s" x="50" y="102">main movement out of Africa</text><circle class="d-sage" cx="30" cy="136" r="8" stroke-width="2"/><text x="50" y="141">at least 50,000 ago</text><text class="s" x="50" y="158">people reach Australia</text><circle class="d-sage" cx="30" cy="192" r="8" stroke-width="2"/><text x="50" y="197">at least 15,000 ago</text><text class="s" x="50" y="214">people reach the Americas</text><circle class="d-gold" cx="30" cy="248" r="8" stroke-width="2"/><text x="50" y="253">about 3,000 years ago</text><text class="s" x="50" y="270">Lapita settlers reach Remote Oceania</text><circle class="d-gold" cx="30" cy="304" r="8" stroke-width="2"/><text x="50" y="309">about 1250–1300 CE</text><text class="s" x="50" y="326">Polynesians settle Aotearoa</text><text class="s" x="170" y="352" text-anchor="middle">Not to scale. All dates are ranges.</text></svg>', alt:"A vertical timeline with six points. About 300,000 years ago: early Homo sapiens in Africa. About 70,000 to 50,000 years ago: the main movement out of Africa. At least 50,000 years ago: people reach Australia. At least 15,000 years ago: people reach the Americas. About 3,000 years ago: Lapita settlers reach Remote Oceania. About 1250 to 1300 CE: Polynesians settle Aotearoa New Zealand. A note says the timeline is not to scale and all dates are ranges.", cap:"Some of the great early journeys. New finds keep moving the dates, so each one is a range."},
      {h:"Your turn 1"},
      "How long ago did Polynesian voyagers settle Aotearoa New Zealand? Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=2026-1300` and tap **Enter**. In A2 type `=2026-1250`. Always start with `=`. Write the range in your notes as “about … to … years ago”. Tap **Back to the lesson** to return. The answer is on the next card.",
      {lab:"practice", t:"Your turn 1: a range of years (practice sheet)"}
    ]},
    {h:"Later journeys that reshaped continents", body:[
      "**Answer to Your turn 1.** A1 shows **726** and A2 shows **776**, so the settlement was about **726 to 776 years ago** (counting from 2026). Because the starting date is a range, the answer is a range too.",
      "Later migrations reshaped whole continents. Over the last few thousand years, farmers who spoke Bantu languages spread from west-central Africa across much of central, eastern and southern Africa. Seafarers who spoke Austronesian languages moved through Island South-East Asia and across the Pacific. People of the Lapita culture began to settle the islands of Remote Oceania about 3,000 years ago. Austronesian speakers also reached Madagascar, off the coast of Africa.",
      "Polynesian voyagers settled Aotearoa New Zealand around 1250–1300 CE. It was one of the last large land masses that people reached. These voyages crossed thousands of kilometers of open ocean, guided by stars, waves and birds.",
      {tip:"What *is* new is not movement but borders. Passports, visas and border controls of the modern kind are only about a century old (you’ll meet their history in {{borders-and-sovereignty|Unit 21}})."}
    ]},
    {h:"The transatlantic slave trade: forced migration on a vast scale", body:[
      "The [[transatlantic-slave-trade|transatlantic slave trade]] lasted from the early 1500s to the 1860s. Traders based in Europe and the Americas carried enslaved Africans by force across the Atlantic to the Americas. Historians built the SlaveVoyages database from shipping records. It estimates that about **12.5 million** people were put on slave ships between 1501 and 1866. By its estimate, about **10.7 million** survived the crossing, known as the Middle Passage.",
      "This was [[forced-migration|forced migration]] in its most brutal form. People were captured, sold and transported against their will, and their children were born into slavery. It shaped the populations, economies and cultures of Brazil, the Caribbean, the United States and much of Latin America. And it devastated societies in West and Central Africa. The African [[diaspora]] (Unit 22) in the Americas today traces much of its history to it.",
      {h:"Your turn 2"},
      "Use the two SlaveVoyages estimates. In the practice sheet, tap A4 and type `=12.5-10.7`: the number of people, in millions, who did not survive the crossing. In A5 type `=A4/12.5*100`: that number as a percentage of those put on ships. Round A5 to one decimal place. Write both in your notes. The answers are at the start of the next part.",
      {lab:"practice", t:"Your turn 2: deaths in the Middle Passage (practice sheet)"}
    ]},
    {h:"Other slave trades, and the words we use", body:[
      "**Answers to Your turn 2.** A4 shows **1.8**: about **1.8 million** people died during the crossing. A5 shows **14.4**: about **14.4%** of those put on ships. These are estimates built from shipping records, so treat them as careful approximations, not exact counts. Many more people died before the ships sailed, during capture and the march to the coast, and these deaths are not in the figures.",
      "The Atlantic trade was not the only slave trade. Over many centuries, enslaved people were also carried across the Sahara, the Red Sea and the Indian Ocean.",
      {warn:"Language matters here too. Many historians now write “enslaved people” rather than “slaves”. This keeps the person in view and makes clear that slavery was something done to them."},
      {key:"The slave trade was migration without choice: the most extreme point on the scale from choice to force."}
    ]},
    {h:"Indentured labor after slavery", body:[
      "When the British Empire abolished slavery (by an 1833 law that took effect in 1834), plantation owners looked for new workers. Their answer was [[indentured-labour|indentured labor]]. Workers signed contracts, typically for about five years, binding them to one employer in a distant colony. In return they got the journey, wages and sometimes a ticket home.",
      {list:[
        "More than a million people from India went to Mauritius, Trinidad, British Guiana (now Guyana), Fiji, Natal in South Africa, East Africa and elsewhere. This lasted from 1834 until the system ended around 1917–1920.",
        "More than 200,000 Chinese contract workers went to Cuba and Peru between the late 1840s and the 1870s.",
        "Javanese workers went to Suriname. Tens of thousands of Pacific Islanders were recruited, often by lies or force (“blackbirding”), to work in Queensland and Fiji."
      ]},
      "Indenture was legally different from slavery, and many workers chose to sign. But conditions were often harsh. Contracts were enforced with penalties, and recruiters often misled people. Historians still debate how free the choice was. Today we can see its legacy in the large Indo-Fijian, Indo-Mauritian, Indo-Caribbean and Chinese-Caribbean communities."
    ]},
    {h:"Comparing slavery and indenture", body:[
      {h:"Your turn 3"},
      "Write 3–5 sentences in your notes comparing the transatlantic slave trade and indentured labor. Use this checklist:", {ol:["One way they were different in law.","One way they were similar in practice.","Where each one moved people.","One sentence on why historians debate how free indenture was."]}, "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model).** In law, enslaved people were treated as property, while indentured workers signed contracts for a fixed period. In practice, both systems bound people to plantations and used harsh punishment, and many indentured workers were misled by recruiters. The slave trade carried Africans to the Americas; indenture carried workers from India, China, Java and the Pacific Islands to colonies around the world. Historians debate how free indenture was, because many people signed, but often under pressure and with false information.",
      {table:[["Misconception","Closer to the truth"],["Migration is a modern crisis.","Humans have always moved; modern borders and passports are what’s new."],["Early migration dates are fixed facts.","They are ranges, and new finds keep changing them."],["The Atlantic was the only slave trade.","Enslaved people were also carried across the Sahara, the Red Sea and the Indian Ocean."],["Indenture was the same as slavery.","It was legally different and based on contracts, though often harsh and coercive in practice."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["transatlantic-slave-trade","indentured-labour"]}
    ]}
   ],
   try:[
    {id:"e4u19-l5-x8", after:0, type:"mcq", q:"A museum sign says people reached the Americas “at least 15,000 years ago”. Why “at least”?", options:[
      {t:"The date is the earliest that is well supported so far; new finds could push it earlier.", ok:true, why:"Right. Dates for early migrations are ranges based on the evidence found so far, and some earlier dates are still debated."},
      {t:"Because nobody knows anything about early migration.", why:"Researchers know a great deal from genetics and archaeology. “At least” marks how far the evidence reaches, not ignorance."},
      {t:"Because the museum wants to round the number.", why:"It isn’t about rounding. It shows that earlier arrival is possible but not yet well supported."},
      {t:"Because people arrived exactly 15,000 years ago, and “at least” is just a figure of speech.", why:"No early migration has an exact date. “At least” means the arrival may have been earlier."}
    ]},
    {id:"e4u19-l5-x9", after:1, type:"order", q:"Put these journeys in time order, earliest first.", items:[
      {t:"Early Homo sapiens appear in Africa", why:"About 300,000 years ago, from fossils such as those at Jebel Irhoud in Morocco."},
      {t:"The main movement out of Africa", why:"Roughly 70,000 to 50,000 years ago."},
      {t:"People reach Australia", why:"At least 50,000 years ago."},
      {t:"People reach the Americas", why:"At least 15,000 years ago."},
      {t:"Lapita settlers reach Remote Oceania", why:"About 3,000 years ago."},
      {t:"Polynesian voyagers settle Aotearoa New Zealand", why:"About 1250–1300 CE, one of the last large land masses people reached."}
    ]},
    {id:"e4u19-l5-x10", after:2, type:"number", q:"SlaveVoyages estimates that about 12.5 million people were put on slave ships and about 10.7 million survived the crossing. What percentage of those put on ships survived? Round to one decimal place.", answer:85.6, tol:0.1, unit:"%", why:"10.7 ÷ 12.5 × 100 = **85.6%**. The other 14.4% died during the Middle Passage.", wrongs:[
      {v:14.4, tol:0.1, why:"That is the share who died. The question asks what share survived."},
      {v:116.8, tol:0.2, why:"You divided the larger number by the smaller (12.5 ÷ 10.7 × 100). Put the survivors on top."},
      {v:0.856, tol:0.002, why:"That is the fraction. Multiply by 100 to get a percentage."}
    ]},
    {id:"e4u19-l5-x11", after:4, type:"sort", q:"Does each feature describe the **transatlantic slave trade**, **indentured labor**, or **both**?", buckets:["Slave trade","Indenture","Both"], items:[
      {t:"People were captured and sold as property.", b:0, why:"Enslaved people were treated as property in law; indentured workers were not."},
      {t:"Workers signed contracts for about five years.", b:1, why:"Contracts for a fixed period are the mark of indenture."},
      {t:"It was used to replace enslaved workers after the British Empire abolished slavery in 1834.", b:1, why:"Indenture grew after 1834 to replace enslaved labor on plantations."},
      {t:"People worked on plantations far from home, under harsh punishment.", b:2, why:"Both systems bound people to plantations, often with harsh punishment."},
      {t:"Children were born into the same status as their parents.", b:0, why:"Under slavery, children of enslaved people were born enslaved. Indenture was for a contract period."},
      {t:"It left large communities whose ancestors were moved across oceans.", b:2, why:"The African diaspora in the Americas and Indo-Caribbean, Indo-Fijian and other communities all trace their history to these systems."}
    ]},
    {id:"e4u19-l5-x12", after:4, type:"mcq", q:"Why do historians still debate how free indentured labor was?", options:[
      {t:"Workers signed contracts, but often under pressure and with false information.", ok:true, why:"Right. Harsh penalties also enforced the contracts. There was a legal choice, but recruiters often misled people and contracts were enforced with punishment. Historians weigh both sides."},
      {t:"Because indenture was legally the same as slavery.", why:"It was legally different: workers signed contracts for a fixed period. The debate is about how free that choice really was."},
      {t:"Because no records of indenture survive.", why:"Many records survive, including ship lists and contracts. The debate is about how to interpret them."},
      {t:"Because indentured workers were always paid more than their contracts had promised them.", why:"Nothing suggests that. Many were paid less or worked in worse conditions than they were promised."}
    ]}
   ],
   apply:{
    intro:"Connect the big history to places and records you can reach. All of these can be done with a library or a web browser.",
    tasks:[
     {t:"The migrations behind a place", how:[
       "Choose a town, city or region you know: where you live, where you grew up, or one you’re curious about.",
       "Use a local museum website, a library, an encyclopedia or a local history society. Find out which migrations shaped it: who arrived, who left, when and why.",
       "Place each one on a simple timeline. Label it with the kinds of movement from this unit (labor, family, forced, inside one country, across a border…).",
       "You can add to this timeline after Lesson 12, which covers the last 180 years."
     ], write:"Place… migration 1: who, when, why, kind… migration 2… migration 3… what surprised me…"},
     {t:"Look at one voyage record", how:[
       "Open the SlaveVoyages website (slavevoyages.org). Or open a museum page about indentured workers, such as a national archive’s ship lists.",
       "Find one voyage or one ship. Note the years, the places it linked and the numbers recorded.",
       "Write one sentence on what the record shows, and one on what it can’t tell you about the people on board."
     ], write:"Record… years… places… numbers… what it shows… what it can’t tell me…"}
    ],
    proof:"A timeline of migrations that shaped one place, labeled by kind. Notes on one voyage record, with what it shows and what it leaves out."
   },
   read:[
    {book:"imis", where:"Chapter 2 “Migration Histories” (Marlou Schrover)", note:"Read it after this lesson: it explains how historians study migration and why the past is often misremembered."}
   ]
  },
  /* ===================== LESSON 12 · Mass migration to today ===================== */
  {id:"e4u19-l12", title:"Mass migration, the end of empires, and today’s regional moves", minutes:85,
   hook:{q:"Between 1846 and 1940, tens of millions of Europeans crossed the Atlantic. How did long-distance migration from India and southern China in the same years compare?", options:["It was tiny: a few hundred thousand people","About a tenth of the European total","Roughly similar in size","About ten times bigger"], answer:2, reveal:"**Roughly similar in size.** The historian Adam McKeown (2004) estimated about 55–58 million long-distance migrants from Europe, mostly to the Americas. He estimated about 48–52 million from India and southern China, mostly to South-East Asia and around the Indian Ocean. He put another 46–51 million moving into Manchuria, Siberia and Central Asia. The European story is the one most textbooks tell. This lesson tells all three, and follows migration through the end of empires to today."},
   goals:[
     "Describe the age of mass migration (1846–1940) as three great systems, not one, and work out a share from estimated ranges",
     "Describe partition and post-colonial migration after the Second World War, with care for the different views of contested events",
     "Describe guest-worker schemes and Gulf labor migration, and what happened when plans met reality",
     "Explain why most migration today stays within world regions, with examples from several continents"
   ],
   learn:[
    {h:"The age of mass migration: three great systems", body:[
      {lead:"Between the mid-1800s and the Second World War, steamships and railways made long journeys cheaper and faster."},
      "Historians call this period the **age of mass migration**. Adam McKeown’s 2004 article “Global Migration, 1846–1940” showed that it had three great systems of similar size, not one:",
      {fig:'<svg viewBox="0 0 340 312"><text x="10" y="22">Europe → the Americas</text><rect class="d-lup" x="10" y="32" width="275" height="24" rx="4" stroke-width="1.5"/><rect class="d-soft" x="285" y="32" width="15" height="24" rx="2" stroke-width="1.5"/><text x="20" y="49">55–58 million</text><text x="10" y="92">India, southern China → South-East</text><text class="s" x="10" y="110">Asia, Indian Ocean rim, South Pacific</text><rect class="d-sage" x="10" y="118" width="240" height="24" rx="4" stroke-width="1.5"/><rect class="d-soft" x="250" y="118" width="20" height="24" rx="2" stroke-width="1.5"/><text x="20" y="135">48–52 million</text><text x="10" y="178">North-east Asia, Russia → Manchuria,</text><text class="s" x="10" y="196">Siberia, Central Asia, Japan</text><rect class="d-gold" x="10" y="204" width="230" height="24" rx="4" stroke-width="1.5"/><rect class="d-soft" x="240" y="204" width="25" height="24" rx="2" stroke-width="1.5"/><text x="20" y="221">46–51 million</text><text class="s" x="10" y="262">Long-distance migrants, 1846–1940,</text><text class="s" x="10" y="280">estimated by Adam McKeown (2004).</text><text class="s" x="10" y="298">Pale ends show the range of estimates.</text></svg>', alt:"Three horizontal bars of similar length. Europe to the Americas: 55 to 58 million. India and southern China to South-East Asia, the Indian Ocean rim and the South Pacific: 48 to 52 million. North-east Asia and Russia to Manchuria, Siberia, Central Asia and Japan: 46 to 51 million. Pale ends on each bar show the range of estimates.", cap:"The age of mass migration had three systems of similar size. Most textbooks describe only the first."},
      "Each estimate is a range. To compare them, you can use the middle of each range: add the low and high ends and divide by 2.",
      {h:"Your turn 1"},
      "What share of all long-distance migration came from Europe? Use the practice sheet. Tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=(55+58)/2` and tap **Enter**. In A2 type `=(48+52)/2`. In A3 type `=(46+51)/2`. In A4 type `=A1/(A1+A2+A3)*100`. Always start with `=`. Round A4 to one decimal place and write it in your notes. Tap **Back to the lesson** to return. The answer is on the next card.",
      {lab:"practice", t:"Your turn 1: Europe’s share of three systems (practice sheet)"}
    ]},
    {h:"Where people went, and the first race-based limits", body:[
      "**Answer to Your turn 1.** A1 shows **56.5**, A2 **50** and A3 **48.5** (millions). A4 shows **36.451…**, so Europe’s share was about **36.5%**: roughly a third. Telling only the European story leaves out about two-thirds of the movement.",
      "Europeans went mainly to the United States, Canada, Argentina and Brazil. Smaller numbers went to Australia, New Zealand and southern Africa. Indians and southern Chinese went mainly to Burma, Malaya, Ceylon (now Sri Lanka), Thailand, the Dutch East Indies and the Philippines. Many were contract workers who later returned. Russians, Chinese, Koreans and Japanese moved into Manchuria, Siberia and Central Asia.",
      "This era also built the first modern immigration limits, and many of them were openly racist. Examples are the United States’ Chinese Exclusion Act of 1882 and Australia’s Immigration Restriction Act of 1901, the start of the “White Australia” policy.",
      {key:"The age of mass migration was global. A Europe-only story leaves out about two-thirds of it."}
    ]},
    {h:"Partition and the end of empires", body:[
      "The end of empires in the 20th century ([[decolonization]]) moved millions of people. The moves were often violent.",
      {list:[
        "**The Partition of British India (1947).** When India and Pakistan became independent, around 15 million people crossed the new borders. Most Hindus and Sikhs moved to India and most Muslims to Pakistan. It was one of the largest displacements in history. Estimates of the deaths in the violence range from about 200,000 to 2 million.",
        "**Palestine and Israel (1947–1949).** In the fighting around the creation of the State of Israel in 1948, more than 700,000 Palestinians fled or were expelled from their homes. Palestinians call this the *Nakba* (“catastrophe”). They and their descendants are the core of the Palestine refugees registered with UNRWA, about 6 million people today (Lesson 7). Over the next two decades, most Jews living in Arab countries left or were forced to leave, and many of them settled in Israel. Historians still debate the causes and the responsibility for these events."
      ]}
    ]},
    {h:"After the war: Europe and the former colonies", body:[
      "Two more movements followed the war and the end of empires:",
      {list:[
        "**Europe after the Second World War.** Millions of displaced people needed new homes. An estimated 12 to 14 million ethnic Germans fled or were expelled from central and eastern Europe.",
        "**Post-colonial migration.** People moved from former [[colonialism|colonies]] to the former ruling countries, often as citizens or subjects of the empire. They went from the Caribbean, India and Pakistan to the United Kingdom. (The ship *Empire Windrush* arrived in 1948.) Others went from Algeria and West Africa to France, from Indonesia and Suriname to the Netherlands, and from Angola and Mozambique to Portugal."
      ]},
      "After the wars in Viet Nam, Laos and Cambodia ended in 1975, more than a million people fled by boat and over land in the following years. Many were resettled in North America, Australia, Europe and elsewhere through international agreements. Episodes like these shaped the refugee system you’ll study in Unit 21."
    ]},
    {h:"Guest workers and the Gulf", body:[
      "After the Second World War, growing economies recruited workers abroad on purpose. The United States’ **Bracero Program** (1942–1964) issued millions of short-term work contracts to Mexican farm workers. West Germany signed recruitment agreements with Italy (1955), Spain and Greece (1960), Türkiye (1961), Morocco (1963), Portugal (1964), Tunisia (1965) and Yugoslavia (1968). These [[guest-worker|guest workers]] (*Gastarbeiter*) were expected to rotate home.",
      "Recruitment stopped in 1973. Many workers returned. But many stayed, their families joined them, and their children and grandchildren are now part of German society. Other Western European countries had similar schemes with similar results.",
      "From the 1970s, oil wealth in the Gulf states (Saudi Arabia, Kuwait, the United Arab Emirates, Qatar, Bahrain and Oman) drew very large numbers of workers. At first they came mainly from other Arab countries such as Egypt and Yemen. Later, more and more came from South and South-East Asia. In 2024 international migrants were about two-thirds of the residents of Kuwait and about three-quarters in Qatar and the United Arab Emirates (UN DESA). Saudi Arabia had the third-largest number of international migrants of any country in 2024 (13.7 million). Most are on temporary contracts linked to an employer ([[kafala]], Unit 21).",
      {ex:"A carpenter from Kerala in southern India works in the United Arab Emirates for eight years on renewed contracts. The money he sends home pays for his daughters’ schooling. Then he returns to open a workshop. Millions of similar stories link South Asia and the Gulf, one of the world’s largest migration corridors.", label:"A typical Gulf story (invented, based on research patterns)"},
      {h:"Your turn 2"},
      "In your notes, write two things:", {ol:["Two events in West Germany’s scheme that its planners did not expect.","One lesson for a country that runs a temporary worker scheme today."]}, "The answers are at the start of the next part."
    ]},
    {h:"Today: most movement stays in its region", body:[
      "**Answers to Your turn 2.** (1) Many workers stayed instead of rotating home, and their families joined them, so a labor scheme became family migration and settlement. (2) A lesson: plan for the chance that some workers will stay, for example with clear rules on family, language classes and routes to longer residence.",
      "Long-distance moves get the most attention, but much migration is regional. Some examples, region by region:",
      {list:[
        "**Africa.** In 2024, 64% of international migrants born in sub-Saharan Africa lived in another country of sub-Saharan Africa (UN DESA). Examples are moves from Burkina Faso and Mali to Côte d’Ivoire, or from Zimbabwe and Mozambique to South Africa. [[free-movement|Free-movement agreements]] such as ECOWAS’s support this (Unit 21).",
        "**Asia.** Large corridors run from Myanmar to Thailand, Indonesia to Malaysia and Bangladesh to India. Citizens of Nepal and India can live and work in each other’s country under a 1950 treaty.",
        "**Latin America.** Millions of people have left Venezuela since the mid-2010s, and most live in other Latin American and Caribbean countries. At the end of 2025 Colombia hosted more refugees and other people needing protection than any other country (UNHCR)."
      ]}
    ]},
    {h:"Which region is which?", body:[
      "When researchers say a move stays “within a region”, they usually mean one of UN DESA’s large world regions. A region doesn’t always match a continent on the map. For example, UN DESA puts Mexico in Latin America and the Caribbean, not in Northern America, and the Gulf states in Northern Africa and Western Asia. These are the regions used in this lesson:",
      {table:[["UN DESA region","Includes, for example"],["Sub-Saharan Africa","Burkina Faso, Côte d’Ivoire, Zimbabwe, South Africa"],["Northern Africa and Western Asia","Egypt, Türkiye and the Gulf states, such as Saudi Arabia and the United Arab Emirates"],["Central and Southern Asia","India, Bangladesh, Nepal"],["Eastern and South-Eastern Asia","China, Myanmar, Thailand, Indonesia, the Philippines"],["Latin America and the Caribbean","Mexico, Venezuela, Colombia"],["Northern America","The United States, Canada"],["Europe","Poland, Romania, Germany"],["Oceania","Australia, New Zealand, the Pacific islands"]]},
    ]},
    {h:"More regional moves, and moves inside countries", body:[
      "More examples of regional moves, and the largest moves of all:",
      {list:[
        "**The Pacific.** Many more Cook Islanders and Niueans live in New Zealand, whose citizenship they hold, than in their home islands. Samoan, Tongan and Fijian communities are part of life in New Zealand and Australia.",
        "**Europe.** Citizens of European Union countries can live and work in other EU countries, so many moves stay within Europe, such as from Poland or Romania to Germany.",
        "**Inside countries.** The largest movements of all are internal, such as moves from the countryside to cities ([[urbanization]]) in China and India (Lesson 2)."
      ]},
      {h:"Your turn 3"},
      "Remember: in 2024, 64% of international migrants born in sub-Saharan Africa lived in another country of the region (UN DESA). Now write 3–5 sentences in your notes to answer someone who says: “Migration means people from poor countries going to rich ones far away.” Use this checklist:", {ol:["The 64% figure for sub-Saharan Africa, with its year and source.","One example from another continent.","One point about internal migration.","One point that shows long-distance moves do happen too."]}, "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model).** Much migration stays close to home. In 2024, 64% of international migrants born in sub-Saharan Africa lived in another country of the same region (UN DESA). In Latin America, most people who have left Venezuela live in neighboring countries, such as Colombia. The largest movements of all are inside countries, from the countryside to cities. Long-distance moves do happen, for example from South Asia to the Gulf, but they are only part of the picture.",
      {table:[["Misconception","Closer to the truth"],["The age of mass migration was European.","Asian systems were of similar size (McKeown, 2004)."],["Most African migrants go to Europe.","In 2024, 64% of migrants born in sub-Saharan Africa lived in another country of the region."],["Temporary worker schemes are always temporary.","Many guest workers stayed and their families joined them."],["Modern immigration rules have always been neutral.","Some of the first modern limits, such as the Chinese Exclusion Act (1882), were openly based on race."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["guest-worker","migration-corridor"]}
    ]}
   ],
   try:[
    {id:"e4u19-l5-x3", after:0, type:"mcq", q:"What did Adam McKeown’s 2004 research show about long-distance migration between 1846 and 1940?", options:[
      {t:"There were three great migration systems of similar size.", ok:true, why:"Correct. They ran from Europe, from India and southern China, and from north-east Asia and Russia. Each moved roughly 46–58 million people."},
      {t:"Almost all long-distance migration was from Europe to the Americas.", why:"That’s the traditional story McKeown challenged. Asian migration was of similar scale."},
      {t:"Asian migration began only after 1945.", why:"Tens of millions moved within and from Asia in 1846–1940."},
      {t:"Migration in this period was mostly forced, like the slave trade.", why:"Some was forced or pressured (for example under some indenture contracts), but most of these movements were not slave trades."}
    ]},
    {id:"e4u19-l5-x7", after:1, type:"explain", q:"The age of mass migration ran from the mid-1800s to the Second World War. Historians such as Adam McKeown say it is often told only as a story of Europeans going to the Americas. Explain why this leaves out most of it.", size:"3–5 sentences", model:"McKeown estimated three great flows of long-distance migration of roughly similar size. About 55–58 million people left Europe, mostly for the Americas. About 48–52 million left India and southern China, mostly for South-East Asia and around the Indian Ocean, many as contract workers who later returned. Another 46–51 million moved into Manchuria, Siberia and Central Asia. So the European story, which most textbooks tell, covers only about a third of the movement. Steamships and railways made all three possible.", points:["Says there were three great systems, not one", "Describes the flow from India and southern China", "Describes the flow into Manchuria, Siberia and Central Asia", "Concludes that the European story is only about a third of the whole"]},
    {id:"e4u19-l5-x2", after:4, type:"match", q:"Match each episode to the description that fits it best.", pairs:[
      ["Transatlantic slave trade","Forced migration: people captured, sold and transported against their will","About 12.5 million people put on ships, 1501–1866 (SlaveVoyages)."],
      ["Indentured labor","Contract workers bound to one employer in a distant colony for several years","The system that replaced slavery on many plantations after 1834."],
      ["Partition of British India","Mass displacement across new borders at the end of empire","Around 15 million people crossed the new borders in 1947."],
      ["Guest-worker schemes","Recruitment of workers expected to rotate home, many of whom stayed","West Germany’s agreements, 1955–1968, ended in 1973."],
      ["Windrush generation","Post-colonial migration from the Caribbean to the United Kingdom","Named after the ship that arrived in 1948."]
    ]},
    {id:"e4u19-l5-x1", after:4, type:"order", q:"Put these events in time order, earliest first.", items:[
      {t:"People of the Lapita culture begin settling the islands of Remote Oceania", why:"About 3,000 years ago: by far the earliest event here."},
      {t:"The transatlantic slave trade begins", why:"Early 1500s. It lasted until the 1860s."},
      {t:"Indentured workers from India begin arriving in Mauritius", why:"From 1834, after the British Empire’s abolition of slavery took effect."},
      {t:"The United States passes the Chinese Exclusion Act", why:"1882, one of the first modern immigration limits."},
      {t:"The Partition of British India displaces around 15 million people", why:"1947, at independence."},
      {t:"West Germany signs a recruitment agreement with Türkiye", why:"1961, one of a series of guest-worker agreements."},
      {t:"West Germany stops recruiting guest workers", why:"1973, the year of the oil price shock."}
    ]},
    {id:"e4u19-l5-x5", after:4, type:"spot", q:"Tap each claim in this short history that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"Migration is a recent phenomenon that began with industrialization.", flag:true, why:"Inaccurate. Humans have migrated since our species began; people reached Australia at least 50,000 years ago."},
      " ",
      {t:"The transatlantic slave trade was a form of forced migration.", flag:false, why:"Accurate: people were captured and transported against their will."},
      " ",
      {t:"Indentured labor was a system of contracts. It replaced slavery on many plantations.", flag:false, why:"Accurate, though conditions were often harsh and coercive."},
      " ",
      {t:"Migration from Asia in 1846–1940 was tiny compared with migration from Europe.", flag:true, why:"Inaccurate. McKeown estimated about 48–52 million from India and southern China alone. This is similar to Europe’s 55–58 million."},
      " ",
      {t:"West Germany stopped recruiting guest workers in 1973.", flag:false, why:"Accurate."},
      " ",
      {t:"After that, all the guest workers went home as planned.", flag:true, why:"Inaccurate. Many returned, but many stayed and were joined by their families."}
    ]},
    {id:"e4u19-l5-x4", after:7, type:"sort", q:"Does each move stay **within** one of the UN’s world regions, or go **between** regions? The feedback names each region.", buckets:["Within one region","Between regions"], items:[
      {t:"From Burkina Faso to Côte d’Ivoire", b:0, why:"Both are in sub-Saharan Africa."},
      {t:"From Myanmar to Thailand", b:0, why:"Both are in Eastern and South-Eastern Asia."},
      {t:"From Venezuela to Colombia", b:0, why:"Both are in Latin America and the Caribbean."},
      {t:"From India to the United Arab Emirates", b:1, why:"From Central and Southern Asia to Northern Africa and Western Asia."},
      {t:"From Mexico to the United States", b:1, why:"From Latin America and the Caribbean to Northern America."},
      {t:"From the Philippines to Saudi Arabia", b:1, why:"From Eastern and South-Eastern Asia to Northern Africa and Western Asia."},
      {t:"From Poland to Germany", b:0, why:"Both are in Europe."}
    ]},
    {id:"e4u19-l5-x6", after:7, type:"mcq", q:"UN DESA reports that 64% of international migrants born in sub-Saharan Africa lived in another sub-Saharan African country in 2024. Which conclusion does this support?", options:[
      {t:"Most international migrants from sub-Saharan Africa stay within the region.", ok:true, why:"Right. 64% is a clear majority."},
      {t:"Most people in sub-Saharan Africa are international migrants.", why:"The 64% is a share of migrants, not of the whole population. Most people in the region have never migrated internationally."},
      {t:"No one from sub-Saharan Africa migrates to Europe.", why:"About a third of the region’s international migrants live outside it, including many in Europe."},
      {t:"Migration within Africa is mostly forced.", why:"The figure says nothing about reasons. Much migration within Africa is for work, trade, family and study."}
    ]}
   ],
   apply:{
    intro:"Connect the last 180 years of migration to people and places you can learn about.",
    tasks:[
     {t:"Add the recent past to your place timeline", how:[
       "Go back to the timeline of a place from Lesson 11, or start one now.",
       "Add any migrations since 1846: mass migration, the end of empires, guest workers, recent regional moves.",
       "Label each one with its kind of movement and its time pattern."
     ], write:"Place… migration… when… kind… time pattern…"},
     {t:"Read one first-person account", how:[
       "Find a published first-person account of migration from the last 180 years. It could be an oral history from a museum or archive, a memoir, or letters.",
       "Note the person’s reasons for moving, the obstacles they met and what they did about them.",
       "Write how their story fits, or doesn’t fit, the categories in this unit."
     ], write:"Whose account… reasons… obstacles… choices they made… how the categories fit…"}
    ],
    proof:"A place timeline that now reaches the present. Notes on one first-person account, compared with the categories of the unit."
   },
   read:[
    {book:"imis", where:"Chapter 2 “Migration Histories” (Marlou Schrover)", note:"Read the parts on the 19th and 20th centuries after this lesson."},
    {book:"wmr", where:"Part I “Key data and information on migration and migrants”", note:"Look for the regional sections, which show how much migration stays within each region today."}
   ]
  }
  ],
  checkpoint:["e4u19-q08","e4u19-q48","e4u19-q51","e4u19-q56","e4u19-q12","e4u19-q14","e4u19-q22","e4u19-q26","e4u19-q34","e4u19-q33","e4u19-q38","e4u19-q43"],
  cpBank:[
   {id:"e4u19-cp01", lesson:"e4u19-l1", level:1, q:"Under the UN’s 1998 recommendations, which person counts as a **short-term** international migrant?", options:[
     {t:"Yusuf, who spends four months abroad on a religious pilgrimage", why:"Trips for pilgrimage, vacations, visits, business or medical treatment are not counted, however long they last."},
     {t:"Lena, who moves abroad to work for three years", why:"A stay of a year or more makes Lena a long-term international migrant, not a short-term one."},
     {t:"Ravi, who moves abroad for a seven-month construction contract", ok:true, why:"Right. A move to another country for at least three months but less than a year, for a reason like work, is short-term migration."},
     {t:"Mateus, who moves from his village to his country’s capital for a year", why:"Mateus never crossed a border. He is an internal migrant, so he isn’t counted in international migration figures."}]},
   {id:"e4u19-cp02", lesson:"e4u19-l10", level:1, q:"When a new state was created, its citizenship law left out residents whose parents had been born elsewhere. Many of them hold no other nationality and have never moved. What is their situation?", options:[
     {t:"They are refugees", why:"Refugees are outside their country because of a well-founded fear of persecution. These people have never left."},
     {t:"They are stateless", ok:true, why:"Correct. No state considers them nationals under its law. New states and changed borders are one cause of statelessness, even for people who never move."},
     {t:"They are internally displaced people", why:"IDPs have been forced to flee their homes within their country. These people haven’t been displaced; they lack a nationality."},
     {t:"They are asylum seekers", why:"Asylum seekers have asked another country for international protection. These people are living where they always have."}]},
   {id:"e4u19-cp03", lesson:"e4u19-l4", level:1, q:"Which of these figures is a migration **flow**?", options:[
     {t:"The number of foreign-born residents counted on census day", why:"A count on one date is a stock: the level in the bathtub at that moment."},
     {t:"The number of international students enrolled at universities on October 1", why:"This counts people present on one date, so it is a stock."},
     {t:"The share of a city’s residents born abroad in 2024", why:"A share of residents at one point in time describes a stock, not movement over a period."},
     {t:"The number of people who moved to Country P to live during 2025", ok:true, why:"Yes. People moving in during a period (here, a year) is a flow: immigration."}]},
   {id:"e4u19-cp04", lesson:"e4u19-l6", level:2, q:"Ahmed leaves his country and works in a neighboring country for two years, saving for the next stage. Then he finds a good job there and decides to stay. What was the neighboring country for him?", options:[
     {t:"First a country of transit, then his country of destination", ok:true, why:"Right. People often spend long periods in a “transit” country, and some decide to stay, so it becomes their destination. Most countries are origin, transit and destination for different people."},
     {t:"Only a country of transit, because he first planned to move on", why:"Plans change. Once he settled there, it became his country of destination."},
     {t:"His country of origin", why:"The country of origin is the one he left. He moved to the neighboring country from there."},
     {t:"Not part of his migration, because he never reached the place he first imagined", why:"His move to the neighboring country changed his country of usual residence. That is migration, wherever he first planned to go."}]},
   {id:"e4u19-cp05", lesson:"e4u19-l8", level:2, q:"Lina was born in a country that doesn’t give citizenship by birth. Her parents have irregular status there. Lina has never left the country. Which statement is accurate?", options:[
     {t:"She can’t have irregular status, because she never crossed a border", why:"Irregular status is about legal permission to stay, not only about how someone arrived. A child born to parents with irregular status can have it too."},
     {t:"She is an illegal immigrant", why:"Lina never immigrated. And researchers, the UN and many style guides avoid calling any person “illegal”."},
     {t:"She can have irregular status even though she has never migrated", ok:true, why:"Correct. Being born to parents with irregular status, in a country without citizenship by birth, is one way to come to have irregular status."},
     {t:"She is automatically a refugee", why:"Refugee status needs a well-founded fear of persecution for a Convention reason and being outside your country. Nothing here suggests that."}]},
   {id:"e4u19-cp06", lesson:"e4u19-l3", level:2, q:"Hamid fled his country and meets every part of the 1951 refugee definition. His asylum claim is still waiting for a decision. Which statement is accurate?", options:[
     {t:"He will become a refugee only on the day a state finally decides his claim", why:"This is the reverse of what UNHCR’s *Handbook* explains. Refugee status is declaratory: recognition declares a fact; it doesn’t create it."},
     {t:"He is already a refugee; recognition would declare that, not create it", ok:true, why:"Right. Refugee status is declaratory: a person is a refugee as soon as they meet the definition. Until his claim is decided, he is also an asylum seeker."},
     {t:"He can’t be a refugee at all, because he entered without papers", why:"Article 31 protects refugees who come straight from danger and report to the authorities without delay. They should not be punished for irregular entry."},
     {t:"He is an internally displaced person until he is recognized", why:"IDPs haven’t crossed an international border. Hamid has left his country."}]},
   {id:"e4u19-cp07", lesson:"e4u19-l4", level:2, q:"Invented figures. A country of 2.5 million people has 30,000 immigrants and 42,500 emigrants in one year. What is its net migration rate per 1,000 people?", options:[
     {t:"+5 per 1,000", why:"More people left than arrived, so net migration is negative: 30,000 − 42,500 = −12,500."},
     {t:"−12.5 per 1,000", why:"−12,500 is the net migration itself. To get the rate, divide by the population and multiply by 1,000."},
     {t:"−0.5 per 1,000", why:"Check the calculation: −12,500 ÷ 2,500,000 × 1,000 = −5, not −0.5."},
     {t:"−5 per 1,000", ok:true, why:"Correct. Net migration = 30,000 − 42,500 = −12,500. Rate = −12,500 ÷ 2,500,000 × 1,000 = −5 per 1,000."}]},
   {id:"e4u19-cp08", lesson:"e4u19-l5", level:2, q:"In the 1800s, workers sign five-year contracts that bind them to one plantation in a distant colony, in return for passage and wages. Breaking the contract brings penalties. Which system is this?", options:[
     {t:"The transatlantic slave trade", why:"Enslaved people were captured and sold, not hired on contracts. Indenture was legally different, though conditions were often harsh."},
     {t:"Indentured labor", ok:true, why:"Yes. Contracts of about five years, binding workers to one employer in a distant colony, describe indentured labor after slavery was abolished."},
     {t:"A post-war guest-worker scheme", why:"Guest-worker schemes like West Germany’s came after the Second World War. They recruited workers for industrial economies. They did not belong to the plantation colonies of the 1800s."},
     {t:"Circular migration", why:"Circular migration means repeated moves back and forth. These workers were bound to one place for years."}]},
   {id:"e4u19-cp09", lesson:"e4u19-l3", level:3, q:"Rosa flees threats from an armed group that targets her for her political activism. Tomás, traveling on the same boat, left after his factory closed and he could find no work. Both ask for asylum in Country Q. What is most accurate?", options:[
     {t:"Both are refugees, because they traveled together on a dangerous route", why:"Traveling together doesn’t give people the same legal situation. Each claim is tested against the definition."},
     {t:"Neither can apply, because both arrived without authorization", why:"Seeking asylum is a right. Article 31 protects refugees who enter irregularly to seek protection."},
     {t:"If Tomás is refused, that proves he lied", why:"A refusal is a legal finding that a situation doesn’t fit the definition. It isn’t proof that someone lied."},
     {t:"Rosa’s reason is a Convention ground and Tomás’s is not; their shared route is mixed migration", ok:true, why:"Right. Persecution for political opinion is a Convention reason; losing a job is not, though Tomás may still need other help. People with different reasons and legal situations on one route is mixed migration."}]},
   {id:"e4u19-cp10", lesson:"e4u19-l10", level:3, q:"A student says: “The UN’s international migrant figure includes all forcibly displaced people, so most international migrants are refugees.” What is the best correction?", options:[
     {t:"Refugees and asylum seekers abroad are counted, but they are a minority of international migrants. IDPs aren’t counted, because they haven’t crossed a border", ok:true, why:"Correct. People displaced across borders are a minority of international migrants. IDPs stay inside their own country, so they fall outside international migration figures."},
     {t:"The student is right: the figure includes IDPs, so refugees are the majority", why:"International migrant figures count people living outside their country of birth or citizenship. IDPs never left their country."},
     {t:"Refugees are never counted among international migrants", why:"UN DESA does count refugees and asylum seekers living abroad among international migrants. They are simply a minority."},
     {t:"Nobody can say, because migration data are always exact counts", why:"Migration figures are mostly estimates, not exact counts. But they clearly show that refugees are a minority of international migrants."}]},
   {id:"e4u19-cp11", lesson:"e4u19-l12", level:3, q:"A country recruits foreign workers on two-year contracts, expecting them to rotate home. Twenty years later, many have settled and their families have joined them. What does history suggest about this pattern?", options:[
     {t:"It is unusual: temporary worker schemes are always temporary", why:"History suggests the opposite. Many of West Germany’s guest workers stayed and their families joined them."},
     {t:"It is common. As with West Germany’s guest workers, temporary schemes often lead to settlement and family migration", ok:true, why:"Right. Many who plan a short stay end up settling, so statistics based on intentions or visa types can mislead. Family reunification often follows."},
     {t:"The workers who stayed became circular migrants", why:"Circular migration means repeated moves back and forth. Settling with family is permanent migration."},
     {t:"It shows that all the workers who stayed had irregular status", why:"Staying on doesn’t mean irregular status. Many get permits renewed, permanent residence or citizenship."}]},
   {id:"e4u19-cp12", lesson:"e4u19-l5", level:3, q:"SlaveVoyages estimates that about 12.5 million enslaved Africans were embarked on ships between 1501 and 1866, and about 10.7 million survived the crossing. What do the two figures tell us?", options:[
     {t:"They are exact counts of everyone forced across the Atlantic", why:"Historians built these figures from shipping records. Like most migration numbers, they are estimates."},
     {t:"The second figure is a correction that replaces the first", why:"The figures measure different things: people embarked and people who survived the Middle Passage. Both are needed."},
     {t:"About 1.8 million people died during the crossing, and both figures are estimates built from shipping records", ok:true, why:"Correct. 12.5 − 10.7 = 1.8 million people who did not survive the Middle Passage. The figures are careful estimates, not exact counts."},
     {t:"About 1.8 million more people arrived in the Americas than left Africa", why:"The difference runs the other way. Fewer people arrived than were put on ships, because about 1.8 million died during the crossing."}]}
  ],
  codex:[
   {id:"migration-studies-field", title:"Migration studies (the field)", aka:["migration research","migration and diversity studies","mobility studies"], tags:["migration","foundations"],
    summary:"The interdisciplinary study of human movement and of what it means for the people who move, the places they leave and the places they join.",
    levels:{
     starter:[
      "**Migration studies** looks at why people move from place to place, how they do it, and what happens to them, their families and the places they leave and join. It covers moves within a country as well as across borders, and moves of every length, from a seasonal job to a whole lifetime.",
      "No single subject owns it. Sociologists, geographers, economists, lawyers, political scientists, anthropologists, historians and demographers all study migration, each asking different questions. That mix is a strength: a move that looks like a simple job change to an economist may look like a family strategy to an anthropologist and a question of rights to a lawyer.",
      "The field also studies the words and numbers we use. Who counts as a migrant depends on who is asking, and migration studies helps you notice that.",
      {key:"Migration studies brings many subjects together to look at one very human activity: moving to live somewhere else."}
     ],
     builder:[
      {table:[["Discipline","Typical focus"],["Sociology","Integration, networks, identity, inequality"],["Geography","Routes, places, distance, cities"],["Economics","Wages, labor markets, remittances, public finances"],["Law","Status, rights, treaties, citizenship"],["Politics and international relations","Policy making, borders, cooperation between states"],["Anthropology","Everyday life, culture, family across borders"],["History","Past migrations and how they are remembered"],["Demography","Population size, age structure, measurement"]]},
      "Early landmarks include E. G. Ravenstein’s “laws of migration” (1885, 1889), based on census birthplace data, first British and then from many countries, and W. I. Thomas and Florian Znaniecki’s *The Polish Peasant in Europe and America* (1918–1920). Stephen Castles and Mark Miller’s *The Age of Migration* (first edition 1993; later editions with Hein de Haas) helped define the modern field.",
      "Since the 1990s the field has grown rapidly, with dedicated journals, degree programs and research networks such as IMISCOE in Europe (since 2004), and research centers in Africa, Asia, Latin America and elsewhere. Its main themes include why people move (Unit 20), how states govern movement (Unit 21) and how migrants and societies change each other (Unit 22).",
      "Methods are just as varied. Researchers analyze censuses and large surveys, interview migrants about their life histories, spend months doing fieldwork in neighborhoods, workplaces or along routes, read archives and court decisions, and compare laws across countries. Many projects mix several methods: numbers to show a pattern, interviews to explain it.",
      "Because some people who move are in vulnerable situations, ethics are central. Researchers ask for [[informed-consent|informed consent]], protect people’s identities, never put anyone’s legal status at risk and think about their own position in relation to the people they study ([[positionality]]) ({{researching-migration-ethically}}, Unit 22)."
     ],
     pro:[
      "Scholten, Pisarevskaya and Levy, in the opening chapter of *Introduction to Migration Studies* (2022), describe the field as having “come of age”: once scattered across disciplines, it now has its own institutions and a growing body of shared concepts. They also note its limits, including a historical focus on Europe and North America.",
      "Two critiques shape current work. **Methodological nationalism** (Wimmer and Glick Schiller, 2002) is the habit of treating the [[nation-state]] as the natural unit of analysis, so that migrants appear as anomalies. And researchers warn against the field taking over policy categories (“economic migrant”, “illegal”) without questioning them. Many therefore study **mobility** broadly, and ask how categories are made.",
      "Brettell and Hollifield’s *Migration Theory: Talking across Disciplines* (first edition 2000) remains a good map of how each discipline frames migration. Because data, laws and politics change fast, migration research leans heavily on official sources (UN DESA, UNHCR, IOM, the World Bank, national statistics offices), always read with their definitions in mind.",
      "Another debate concerns geography. Much research has focused on migration into Europe and North America, partly because that is where many research funds and universities are. Yet a great deal of migration happens between countries of the [[global-south|Global South]], and within them. Researchers based in Africa, Asia, Latin America and the Pacific increasingly lead work on these movements, and some argue that concepts built on Northern cases (such as “integration” or “irregularity”) don’t travel well without adjustment.",
      "A practical rule for reading the field: check the place, period and population a study covers before applying its findings elsewhere."
     ]
    },
    related:["who-is-a-migrant","measuring-migration","migration-in-history","why-people-move"],
    read:[{book:"imis", where:"Chapter 1 “An Introduction to Migration Studies: The Rise and Coming of Age of a Research Field”"}],
    sources:[{t:"Scholten (ed.), Introduction to Migration Studies (Springer, open access, 2022)", url:"https://doi.org/10.1007/978-3-030-92377-8"},{t:"IOM: Key migration terms", url:"https://www.iom.int/key-migration-terms"}],
    checked:"2026-11"},

   {id:"who-is-a-migrant", title:"Who is a migrant?", aka:["migrant","international migrant","definition of migrant","long-term migrant","short-term migrant"], tags:["migration","definitions"],
    summary:"UN DESA counts people who change their country of usual residence. IOM uses a broad umbrella term that includes internal moves. Everyday use differs again.",
    levels:{
     starter:[
      "There is no single answer to “who is a migrant?”, and that surprises many people.",
      "For **statistics**, the UN counts an international migrant as anyone who changes their country of usual residence: the country where they normally live. A tourist or business traveler doesn’t count. Someone who moves abroad for a year or more is a long-term migrant; three months to a year makes a short-term migrant.",
      "The **International Organization for Migration** (IOM) uses a wider working definition: anyone who moves away from their usual home, within their own country or across a border, for any reason and for any length of time.",
      "In **everyday speech**, “migrant” often carries extra ideas about wealth, origin or race, and some people who move are called “expats” instead.",
      {key:"Always ask which definition a number or a claim is using."}
     ],
     builder:[
      "**UN DESA (1998 Recommendations on Statistics of International Migration, Rev. 1):** an international migrant is “any person who changes his or her country of usual residence”. Long-term: at least one year. Short-term: at least three months but less than a year, excluding recreation, vacations, visits to friends and relatives, business, medical treatment and religious pilgrimage.",
      "In practice, UN DESA’s stock estimates use **country of birth**, or **country of citizenship** where birthplace isn’t recorded. So naturalized citizens usually still count, and children born in a country to foreign parents may count where citizenship is used.",
      "**IOM (Glossary on Migration, 2019):** “An umbrella term, not defined under international law, reflecting the common lay understanding of a person who moves away from his or her place of usual residence, whether within a country or across an international border, temporarily or permanently, and for a variety of reasons.”",
      {table:[["","UN DESA (statistics)","IOM (working)"],["Internal moves","No","Yes"],["Minimum stay","3 months (short-term) or 1 year (long-term)","None"],["Refugees","Counted in the stock","Included in the umbrella"],["Legal status","Not a legal definition","Says it is not a legal definition"]]},
      "Several related categories appear in statistics, and they are not the same:",
      {list:["**Foreign-born population**: people living in a country who were born in another one (the basis of most UN figures).","**Foreign population**: residents who hold another country’s citizenship, whether or not they were born abroad.","**People with a migrant background**: a term used in some European statistics for residents with at least one parent born abroad. Many of them were born in the country and have never migrated."]}
     ],
     pro:[
      "The two definitions reflect a debate. An **inclusive** view (IOM) uses “migrant” for everyone who moves, including refugees, and stresses shared rights. A **residual** view, associated with UNHCR, keeps “migrant” for people who are not refugees, to protect the distinct legal status refugees have under the 1951 Convention; UNHCR therefore says “refugees and migrants”.",
      "Statistical definitions are being refined. A revised UN conceptual framework for international migration statistics, endorsed by the UN Statistical Commission in 2021, aims to capture temporary and circular mobility better and to link migration with population statistics. Revised *Recommendations on Statistics of International Migration and Temporary Mobility* followed in 2025; they keep the basic idea of a change of country of residence and add ways to count short and repeated stays.",
      "Edge cases show why definitions matter: borders that move (the break-up of the Soviet Union in 1991 turned many internal migrants into international ones), cross-border commuters, seafarers, nomadic and pastoralist peoples, and people who move frequently between two homes. Each can be counted, or missed, depending on the rules used.",
      "Definitions also have consequences beyond statistics. They decide who is covered by a policy target, a program or a set of rights, and who is left out. That is one reason organizations argue over them so carefully, and why a careful writer says which definition they are using.",
      "Some groups are counted very differently from country to country. International students may be included in long-term migration if they stay a year or more, or left out as temporary residents. Asylum seekers may or may not appear in census counts. Before comparing two countries, check how each treats these groups."
     ]
    },
    related:["migration-studies-field","measuring-migration","refugees-and-displacement","words-and-migration"],
    read:[{book:"imis", where:"Chapter 6 “Migration Forms: What Forms of Migration Can Be Distinguished?”"}],
    sources:[{t:"IOM: Key migration terms (definitions of migrant and international migrant)", url:"https://www.iom.int/key-migration-terms"},{t:"Migration Data Portal: International migrant stocks (definitions and data)", url:"https://www.migrationdataportal.org/themes/international-migrant-stocks-overview"},{t:"UN DESA Population Division: International Migrant Stock", url:"https://www.un.org/development/desa/pd/content/international-migrant-stock"}],
    checked:"2026-11"},

   {id:"refugees-and-displacement", title:"Refugees, asylum seekers and displaced people", aka:["refugee","asylum seeker","IDP","internally displaced person","forcibly displaced","1951 Refugee Convention definition"], tags:["migration","law","displacement"],
    summary:"A refugee meets the 1951 Convention definition; an asylum seeker’s claim is undecided; an IDP fled but stayed inside their country.",
    levels:{
     starter:[
      "These words describe different legal situations of people forced to move.",
      {list:[
        "A **refugee** has fled their country because of a well-founded fear of persecution for one of five reasons, and cannot get protection from their own state.",
        "An **asylum seeker** has asked another country for protection and is waiting for a decision.",
        "An **internally displaced person (IDP)** has fled their home but stayed inside their own country."
      ]},
      "The difference isn’t about who suffered more. It decides which laws apply and who is responsible. Refugees are protected by international refugee law; IDPs are mainly the responsibility of their own government.",
      "Most people forced from their homes never cross a border: at the end of 2025, UNHCR counted 68.7 million IDPs out of 117.8 million forcibly displaced people.",
      {key:"A refugee has crossed a border and meets the 1951 definition. An asylum seeker’s claim has not been decided yet. An IDP has fled home but is still inside their own country."}
     ],
     builder:[
      "**1951 Convention, Article 1A(2):** a refugee is a person who, “owing to well-founded fear of being persecuted for reasons of race, religion, nationality, membership of a particular social group or political opinion, is outside the country of his nationality and is unable or, owing to such fear, is unwilling to avail himself of the protection of that country”. The **1967 Protocol** removed the original time limit (events before 1951) and the optional limit to Europe.",
      "Refugee status is **declaratory**: recognition confirms that someone already meets the definition. Regional instruments widen it: the 1969 OAU Convention and the 1984 Cartagena Declaration also cover people fleeing generalized violence or events seriously disturbing public order.",
      "**Asylum seekers** use the right in Article 14 of the Universal Declaration of Human Rights to seek asylum. A refused claim means the person didn’t meet the legal definition; some receive complementary protection instead.",
      "**IDPs** are defined in the *Guiding Principles on Internal Displacement* (1998): forced or obliged to flee because of armed conflict, generalized violence, human rights violations or disasters, without crossing an internationally recognized border. The AU’s Kampala Convention (2009, in force 2012) is the first binding continent-wide treaty on IDPs.",
      "**Who is responsible?** States are responsible for protecting refugees on their territory. UNHCR, created in 1950, supervises the refugee treaties and helps states; it also works with stateless people and, in many emergencies, with IDPs. UNRWA assists Palestine refugees in its areas of operation. For IDPs, the main duty lies with their own government."
     ],
     pro:[
      {table:[["UNHCR, Global Trends: Forced Displacement in 2025 (end of 2025)","Estimate"],["All forcibly displaced","117.8 million"],["IDPs (conflict and violence, IDMC)","68.7 million"],["Refugees under UNHCR’s mandate","28.5 million"],["Palestine refugees under UNRWA’s mandate","6 million"],["Other people in need of international protection","7.2 million"],["Asylum seekers","about 9 million"]]},
      "The report found the first fall in global forced displacement in a decade (5.4 million fewer than at the end of 2024), 14.7 million refugee and IDP returns during 2025, 68% of refugees and others in need of international protection hosted in low- and middle-income countries and 65% in neighboring countries. Components overlap slightly and are rounded.",
      "Palestine refugees assisted by UNRWA fall outside the 1951 Convention under Article 1D while they receive that assistance. “Other people in need of international protection” is a UNHCR reporting category for people outside their country who need protection but haven’t been formally recognized; most of them (about 6 million at the end of 2025) are Venezuelans.",
      "Debates continue over whether the 1951 definition fits today’s displacement (generalized violence, gang persecution, climate-related harm), and over the gap between the legal concept and the much larger group of people who are forced to move. These are taken up in {{refugee-law}} and {{climate-and-mobility}}.",
      "For refugees, UNHCR and states seek three **[[durable-solutions|durable solutions]]** (Unit 21): voluntary return home in safety and dignity, local integration in the country of asylum, or resettlement to a third country. In practice many refugees live for years, even decades, in “protracted” situations without any of the three."
     ]
    },
    related:["statelessness","who-is-a-migrant","refugee-law","non-refoulement","measuring-migration"],
    read:[{book:"imis", where:"Chapter 9 “Humanitarian Migration”"}],
    sources:[{t:"UNHCR: The 1951 Refugee Convention", url:"https://www.unhcr.org/about-unhcr/who-we-are/1951-refugee-convention"},{t:"UNHCR: Global Trends: Forced Displacement in 2025 (PDF, June 2026)", url:"https://www.unhcr.org/sites/default/files/2026-06/global-trends-report-2025.pdf"},{t:"UNHCR: Internally displaced people", url:"https://www.unhcr.org/about-unhcr/who-we-protect/internally-displaced-people"}],
    checked:"2026-11"},

   {id:"statelessness", title:"Statelessness", aka:["stateless person","stateless people","nationality","#IBelong"], tags:["migration","law","rights"],
    summary:"A stateless person is not considered a national by any state under the operation of its law; many have never moved.",
    levels:{
     starter:[
      "Most people have a nationality from birth and never think about it. A **stateless person** has none: no country recognizes them as a citizen.",
      "Many stateless people have never left the country where they were born. They may have been left out by a nationality law, belong to a group that a state refuses to recognize, or lack the documents to prove where they belong.",
      "Without nationality, everyday life can be very hard: going to school, seeing a doctor, getting a legal job, opening a bank account, registering a marriage or traveling can all be blocked. The problem can pass from parents to children.",
      "UNHCR reported 4.5 million stateless people at the end of 2025, and says the true number is likely much higher.",
      {key:"Statelessness is about nationality, not movement. A person can be stateless without ever crossing a border."}
     ],
     builder:[
      "**Definition.** Article 1 of the 1954 Convention relating to the Status of Stateless Persons: “a person who is not considered as a national by any State under the operation of its law.” The 1961 Convention on the Reduction of Statelessness sets rules to prevent new cases, for example by giving nationality to children born on a state’s territory who would otherwise be stateless.",
      {list:[
        "**Discrimination** in nationality laws against ethnic or religious groups, or against women passing nationality to their children.",
        "**Conflicts of laws**, when a child falls between a country that grants nationality only by birth on its territory and one that grants it only by descent.",
        "**State succession**: new states or changed borders leaving some residents out.",
        "**Lack of documentation**, such as unregistered births."
      ]},
      "The Rohingya, most of whom were left without nationality under Myanmar’s 1982 citizenship law, are among the largest stateless populations; many are also refugees.",
      "**Protection.** The 1954 Convention gives stateless people certain rights, such as identity and travel documents and access to courts, schools and work on terms set out in the treaty. Some countries have **statelessness determination procedures** to identify stateless people on their territory and grant them a protected status, and some offer a route to naturalization.",
      "Statelessness can also overlap with forced displacement: some refugees are stateless, and lacking a nationality can make it impossible to return home."
     ],
     pro:[
      "UNHCR’s **#IBelong** campaign (2014–2024) sought to end statelessness within ten years. It didn’t reach that goal, but about half a million stateless people acquired nationality, more states joined the 1954 and 1961 Conventions and laws improved in every region. A **Global Alliance to End Statelessness**, bringing together states, UN agencies, civil society and stateless-led groups, was launched in 2024 to continue the work. Fewer than half of UN member states are party to both conventions.",
      "Counting is hard. Statelessness is often invisible in censuses, and many countries report no data at all, so UNHCR’s figures (4.4 million at mid-2024; 4.5 million at the end of 2025) are a floor, not an estimate of the total.",
      "Researchers distinguish people who are stateless *in situ* (in their own country of long residence) from stateless migrants and refugees, and stress the difference between **de jure** statelessness (no nationality under any law, the 1954 definition) and situations where people have a nationality on paper but cannot prove or use it.",
      "Prevention is often simpler than cure. Universal birth registration, laws that give nationality to children born on a state’s territory who would otherwise be stateless (as the 1961 Convention requires), and gender-equal nationality laws close most of the gaps through which statelessness arises. Reforms in several countries over the past decade have allowed mothers to pass on nationality equally."
     ]
    },
    related:["refugees-and-displacement","citizenship","who-is-a-migrant"],
    read:[{book:"imis", where:"Chapter 22 “Citizenship & Migration” (Džankić & Vink)"}],
    sources:[{t:"UNHCR: Ending statelessness", url:"https://www.unhcr.org/what-we-do/protect-human-rights/ending-statelessness"},{t:"IOM: Key migration terms (stateless person)", url:"https://www.iom.int/key-migration-terms"},{t:"UNHCR: Global Trends: Forced Displacement in 2025 (PDF)", url:"https://www.unhcr.org/sites/default/files/2026-06/global-trends-report-2025.pdf"}],
    checked:"2026-11"},

   {id:"measuring-migration", title:"Measuring migration", aka:["migration statistics","migrant stock","migration flow","net migration","migration data"], tags:["migration","data","methods"],
    summary:"Stocks count migrants on a date; flows count movements over a period; net migration is inflow minus outflow. All rest on imperfect sources.",
    levels:{
     starter:[
      "Think of a bathtub. The water in it is a **stock**; the water running in and out is a **flow**.",
      "A **migrant stock** is how many migrants live in a place on one date (UN DESA: 304 million international migrants worldwide in mid-2024). A **migration flow** is how many people move in or out during a period, usually a year. **Net migration** is arrivals minus departures.",
      "The numbers come from **censuses**, **population registers**, **surveys** and **administrative records** such as visas and permits. Each has gaps. People leaving rarely tell anyone, people with irregular status may avoid being counted, and censuses happen only about once a decade.",
      {key:"Before trusting a migration number, ask: who is counted, stock or flow, where, when, and according to whom?"}
     ],
     builder:[
      {table:[["Source","Strength","Weakness"],["Census","Covers everyone in principle; birthplace and citizenship","About every 10 years; may miss irregular migrants"],["Population register","Continuous; good for flows","Depends on people registering departures"],["Surveys","Reasons, jobs, earnings","Small samples"],["Administrative data","Timely; visas, permits, asylum claims","Counts documents and events, not people"]]},
      "**Net migration rate** = net migration ÷ population × 1,000. Example (invented): 85,000 people arrive, 62,000 leave, and the population is 4.6 million. Net migration is +23,000, or 5 per 1,000.",
      "UN DESA’s International Migrant Stock 2024 combines national sources: 60 countries and areas were fully reassessed and the rest extrapolated from the 2020 edition. It uses country of birth where possible, otherwise citizenship, and refers to July 1. Key figures: 304 million (3.7%) in 2024, up from 154 million (2.9%) in 1990; 48% women and girls; Europe 94 million, Northern America 61 million.",
      "**Internal migration** is measured differently. Censuses ask where people lived a fixed number of years ago (often one or five), or where they lived before, and some countries use registers. Because countries draw their internal boundaries differently, internal migration rates are hard to compare.",
      "**Reference dates** matter: UN DESA’s stock refers to July 1 of each year, while UNHCR reports at mid-year and at the end of each year. Always quote the date the number refers to, not just the year a report came out."
     ],
     pro:[
      "Common traps: **definitions** (birthplace versus citizenship; naturalization; children of foreign citizens), **emigration undercounts** (handled with mirror statistics from destination countries), **irregular migration** (only indirect estimates), **short and circular moves** missed by 12-month thresholds, **residual net migration** that absorbs errors in population counts, and **missing breakdowns** by sex, age or disability.",
      "Global flow data are especially weak: only some countries publish annual flow statistics, and researchers such as Abel and Sander (2014) have estimated global flows indirectly from changes in stocks. New sources (cell phone records, social media advertising audiences, satellite imagery for displacement) are promising but raise privacy and bias concerns.",
      "The 2018 Global Compact for Migration made data its first objective, and a revised UN statistical framework was endorsed in 2021. Kraler and Reichel’s chapter in *Introduction to Migration Studies* is a clear guide to these issues. See also {{survey-research}} and {{demography}}.",
      "Estimates of **irregular migration** use indirect methods, such as comparing a census count of the foreign-born with the number of people holding residence permits (the residual method), or working back from regularization programs. They come with wide ranges and should be quoted as such.",
      "Displacement data have their own traps: IDMC counts both **displacements** (movements, which one person can make several times in a year) and the number of **people** displaced at the end of the year. Mixing the two gives very different numbers."
     ]
    },
    related:["who-is-a-migrant","refugees-and-displacement","survey-research","demography"],
    read:[{book:"imis", where:"Chapter 27 “Migration Statistics” (Kraler & Reichel)"},{book:"wmr", where:"Part I “Key data and information on migration and migrants”"}],
    sources:[{t:"UN DESA: International Migrant Stock 2024, Key facts and figures (PDF)", url:"https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2025_intlmigstock_2024_key_facts_and_figures_advance-unedited.pdf"},{t:"Migration Data Portal: International migrant stocks", url:"https://www.migrationdataportal.org/themes/international-migrant-stocks-overview"},{t:"Kraler & Reichel, “Migration Statistics”, in Introduction to Migration Studies (2022)", url:"https://doi.org/10.1007/978-3-030-92377-8_27"}],
    checked:"2026-11"},

   {id:"migration-in-history", title:"Migration in history", aka:["history of migration","age of mass migration","transatlantic slave trade","indentured labor","guest workers","Partition"], tags:["migration","history"],
    summary:"From early human dispersal to Gulf labor migration: a global history in which Asia, Africa and the Pacific matter as much as Europe.",
    levels:{
     starter:[
      "People have always moved. *Homo sapiens* first appeared in Africa, and over tens of thousands of years people spread to every continent except Antarctica. Pacific voyagers settled islands across thousands of kilometers of ocean.",
      "Some of history’s largest movements were forced. In the **transatlantic slave trade** (1500s–1860s) about 12.5 million enslaved Africans were put on ships to the Americas. After slavery was abolished in the British Empire, more than a million Indians and many Chinese, Javanese and Pacific Islanders went to distant plantations as **indentured laborers**.",
      "From the 1840s to 1940, tens of millions moved from Europe *and* from India, China, Russia and north-east Asia. In the 20th century, the end of empires (such as the Partition of India in 1947), guest-worker schemes and the Gulf oil boom all moved millions.",
      {key:"Migration history is global. Most of it isn’t European, and much of it stayed within regions."}
     ],
     builder:[
      {table:[["Period","Examples"],["Deep past","Dispersal from Africa (roughly 50,000–70,000 years ago for most non-African ancestry); Australia by at least 50,000 years ago; Americas by at least 15,000 years ago; Bantu expansion; Austronesian and Polynesian voyaging"],["1500s–1860s","Transatlantic slave trade (SlaveVoyages: about 12.5 million embarked, 10.7 million disembarked)"],["1834–1930s","Indentured and contract labor from India, China, Java and the Pacific"],["1846–1940","Three systems of mass migration (McKeown 2004)"],["1940s–1970s","Partition (1947); displacement after the Second World War; post-colonial migration; Bracero Program; Western European guest workers"],["1970s–today","Gulf labor migration; regional corridors in Africa, Asia and Latin America"]]},
      "The age of mass migration also produced the first modern race-based restrictions, such as the US Chinese Exclusion Act (1882) and Australia’s Immigration Restriction Act (1901).",
      "The end of empires moved millions: around 15 million people crossed the new borders at the Partition of British India in 1947; more than 700,000 Palestinians fled or were expelled in 1947–1949; an estimated 12 to 14 million ethnic Germans fled or were expelled from central and eastern Europe after 1945; and people from former colonies moved to Britain, France, the Netherlands and Portugal.",
      "Postwar economies recruited workers on purpose: the US Bracero Program (1942–1964) for Mexican farm workers, and West Germany’s agreements with Italy (1955), Spain and Greece (1960), Türkiye (1961), Morocco (1963), Portugal (1964), Tunisia (1965) and Yugoslavia (1968), ended in 1973. From the 1970s the Gulf states recruited workers, first mainly from other Arab countries and then from South and South-East Asia."
     ],
     pro:[
      "Adam McKeown’s “Global Migration, 1846–1940” (*Journal of World History*, 2004) estimated 55–58 million long-distance migrants from Europe, 48–52 million from India and southern China and 46–51 million from north-east Asia and Russia, challenging Atlantic-centered histories. Historians such as Marlou Schrover also stress that migration was often temporary and circular, and that the line between “free” and “unfree” migration was blurry (indenture, debt bondage, convict transportation).",
      "Dates for early human dispersal are ranges that shift with new evidence from archaeology and ancient DNA; claims of very early arrivals in Australia and the Americas are actively debated.",
      "Today’s geography carries this history: Gulf–South Asia corridors, intra-African mobility (64% of migrants born in sub-Saharan Africa lived elsewhere in the region in 2024, UN DESA), and diasporas formed by slavery, indenture and empire.",
      "How migration is remembered is itself a research topic. National stories often celebrate some migrations (founding settlers, a “nation of immigrants”) and forget others (forced removals, indenture, expulsions). Museums, monuments and school curricula in many countries have been revised as historians and descendants have pressed for fuller accounts, for example of slavery, indenture and the Windrush generation.",
      "Historians also question the line between “migration history” and “national history”. Many places that now think of themselves as long-settled were shaped by repeated arrivals and departures, and many diasporas (African, Indian, Chinese, Irish, Lebanese and others) were formed by the movements described here ({{diaspora}}, Unit 22)."
     ]
    },
    related:["migration-studies-field","refugees-and-displacement","diaspora","decolonization"],
    read:[{book:"imis", where:"Chapter 2 “Migration Histories” (Schrover)"}],
    sources:[{t:"McKeown, “Global Migration, 1846–1940”, Journal of World History 15(2), 2004 (DOI)", url:"https://doi.org/10.1353/jwh.2004.0026"},{t:"SlaveVoyages: Trans-Atlantic Slave Trade estimates", url:"https://www.slavevoyages.org/assessment/estimates"},{t:"UN DESA: International Migrant Stock 2024, Key facts and figures (PDF)", url:"https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2025_intlmigstock_2024_key_facts_and_figures_advance-unedited.pdf"}],
    checked:"2026-11"},

   {id:"words-and-migration", title:"Words and migration", aka:["illegal immigrant","irregular migrant","undocumented","expat","language about migrants"], tags:["migration","language","media"],
    summary:"Why researchers say “irregular” rather than “illegal”, why “expat” carries assumptions, and why refugee and migrant shouldn’t be mixed up.",
    levels:{
     starter:[
      "The words we use for people who move shape how we think about them.",
      {list:[
        "**“Illegal” or “irregular”?** An act, such as crossing a border without permission, can break a law. A person can’t *be* illegal. Researchers, the UN and many newsrooms say “irregular” or “undocumented”.",
        "**“Expat” or “migrant”?** The two words describe the same move, but “expat” is often used for wealthier people from richer countries.",
        "**“Refugee” or “migrant”?** Refugees have a specific legal status. Calling everyone “migrants”, or everyone “refugees”, blurs important differences."
      ]},
      "A good habit is to put the person first: “a person with irregular status”, “a woman seeking asylum”.",
      {key:"Describe the situation, not the person: status can change, people remain people."}
     ],
     builder:[
      "**Irregular migration** is movement outside the rules governing entry, stay or exit (IOM). People can become irregular by entering without authorization, overstaying a visa or losing a permit, and can become regular again through regularization.",
      "Early official guidance: UN General Assembly resolution 3449 (1975) asked UN bodies to use “non-documented or irregular migrant workers”. In 2013 the AP Stylebook stopped using “illegal immigrant”. The PICUM network’s “Words Matter” campaign promotes “undocumented” and person-first language.",
      "**Asylum seekers** are a special case: seeking asylum is a right (UDHR Article 14), and Article 31 of the 1951 Convention protects refugees who enter without authorization from penalties, under conditions.",
      "Metaphors matter too: “flood”, “wave”, “swarm” and “invasion” frame people as a disaster or an enemy. Specific numbers with sources say more and frame less.",
      "Some useful contrasts:",
      {table:[["Loaded or vague","More precise"],["Illegal immigrant","Irregular or undocumented migrant; a person with irregular status"],["Bogus asylum seeker","Asylum seeker (whose claim was refused, if that is the case)"],["Flood, wave, swarm","An increase in arrivals, with the number, the period and the source"],["Expat (for some only)","Migrant, or the specific status, for everyone"]]},
      "Even “undocumented” isn’t perfect: some people with irregular status hold documents, such as an expired visa or a passport, and the word can hide that they once had legal status. “Irregular” describes the status more exactly; many writers use both, depending on context."
     ],
     pro:[
      "The “refugee or migrant” debate has two positions. UNHCR keeps the terms apart to protect refugee status, and speaks of “refugees and migrants”. IOM treats “migrant” as an umbrella that includes refugees and stresses rights common to all. Both are defensible; careful writers say which sense they use.",
      "Researchers on “expat” language (for example studies of professionals in Asian and Gulf cities) show how the term marks class, race and nationality, and how it shapes access to housing, social life and status. Some people adopt it, others reject it.",
      "Language changes, and preferences differ between communities and countries. Follow the self-description of the people involved where you can, prefer precise legal terms where they apply, and avoid words that turn a status into an identity. Framing and its effects are covered in {{migration-narratives}}.",
      "Researchers also study how these words travel: from politicians and campaigners to headlines, and from headlines into everyday speech. Studies of media coverage in several countries have found that coverage often concentrates on borders, crises and numbers, and less often quotes migrants themselves; Unit 22 looks at that evidence and its limits.",
      "Other languages have their own debates. French activists popularized *sans-papiers* (“without papers”) as a self-chosen name for undocumented people, and similar discussions exist in Spanish, German, Japanese and other languages. When writing in or translating from another language, check which terms the people concerned and specialist organizations use there."
     ]
    },
    related:["who-is-a-migrant","refugees-and-displacement","migration-narratives"],
    read:[{book:"imis", where:"Chapter 12 “Irregular Migration” (Spencer & Triandafyllidou)"}],
    sources:[{t:"IOM: Key migration terms (irregular migration)", url:"https://www.iom.int/key-migration-terms"},{t:"PICUM: Words Matter", url:"https://picum.org/words-matter/"}],
    checked:"2026-11"},
   {id:"migration-forms", title:"Family, study and lifestyle migration", aka:["family reunification","international students","lifestyle migration","digital nomads"], tags:["migration","forms"],
    summary:"Three large kinds of movement that get less attention than work and refuge: joining family, moving to study, and moving for a different way of life.",
    levels:{
     starter:[
      "When people talk about migration, they often think of work or of people fleeing danger. But many people move for other reasons.",
      "**Family migration** means moving to join or move with family: a spouse joining a partner, children joining parents, parents joining adult children. In many richer countries it is the largest route for people who come to stay. In OECD countries in 2025, family routes made up 45% of new permanent immigrants.",
      "**Student migration** means moving to study. UNESCO counted nearly 6.9 million international students in 2023, more than three times the number in 2000. Many go home after their studies; others find work, marry or move on.",
      "**Lifestyle migration** means moving, often from a richer country, for a better quality of life: retirees moving somewhere warm, or **digital nomads** who work online while living abroad for months.",
      {key:"Work and safety are not the only reasons to move. Family, study and lifestyle move millions of people every year, and one life can include several of them."}
     ],
     builder:[
      "**Family reunification** is the legal route that lets a family member join someone already living in a country. States set the rules: who counts as family (spouses, children, sometimes parents), how much income the sponsor needs, whether housing or a language test is required, and how long the process takes. These rules differ widely, and they change with politics.",
      "**Marriage migration** is a large part of family migration. Some corridors are well studied, such as marriages linking South Korea or Taiwan with Viet Nam or the Philippines. Inside some countries, such as India, marriage is the main reason women are recorded as migrants.",
      "**Student migration** grew fast after 2000. China and India are the largest countries of origin. The main destinations include the United States, the United Kingdom, Australia, Canada and Germany, with many others in Asia, the Gulf and Africa. Numbers follow policy: the OECD reported that new international students in its member countries fell from 1.9 million in 2024 to 1.6 million in 2025, after several main destinations tightened their rules.",
      "**Lifestyle migration**, a term from Michaela Benson and Karen O’Reilly (2009), covers relatively well-off people who move, part-time or full-time, to places they believe offer a better life. Digital nomads are a newer form. Estonia started a digital nomad visa in 2020, and dozens of countries now offer similar permits.",
      {table:[["Form","Typical legal route","A common debate"],["Family","Family reunification permit","How strict should income and language rules be?"],["Study","Student visa, sometimes followed by a work permit","Do universities depend too much on fees from abroad?"],["Lifestyle","Retirement or digital nomad visa, or free movement","Do newcomers push up rents, or bring life to quiet places?"]]}
     ],
     pro:[
      "These forms overlap with each other and with work and protection. A student may become a worker and then a family migrant; a family member may also work. Researchers therefore treat the categories as **routes and situations**, not as types of people. Statistics based on the first permit a person holds can misread whole life paths.",
      "Family migration raises questions of rights and of control. The right to family life is protected in several human rights treaties, but states argue that they must set conditions. Debates focus on income thresholds, age limits for spouses, waiting times and tests taken abroad. Research has found that strict rules can delay or prevent family life for lower-income sponsors, while supporters of the rules argue that they help newcomers settle and reduce costs to the state.",
      "Lifestyle migration studies show that mobility is unequal. A person with a strong passport and a remote job can choose where to live; a person from a poorer country doing the same job may not get a visa. Local effects are contested: newcomers can bring spending and skills, and can also push up housing costs, as protests in cities such as Lisbon and Mexico City have shown.",
      "Digital technology affects all these forms. Migrants keep family ties through video calls, send money through apps and find rooms and jobs online, the figure Dana Diminescu called the “connected migrant”. States, in turn, use online visa systems, biometric border checks and sometimes AI tools. The EU’s AI Act (2024) treats many such tools in migration, asylum and border control as high-risk, with extra rules."
     ]
    },
    related:["who-is-a-migrant","measuring-migration","words-and-migration"],
    read:[{book:"imis", where:"Chapter 8 “Family Migration” and Chapter 11 “Student Mobilities”"}],
    sources:[{t:"OECD: Migration to OECD countries declines for second consecutive year but remains high by historical standards (press release, November 2026)", url:"https://www.oecd.org/en/about/news/press-releases/2026/11/migration-to-oecd-countries-declines-for-second-consecutive-year-but-remains-high-by-historical-standards.html"},{t:"Migration Data Portal: International students", url:"https://www.migrationdataportal.org/themes/international-students"}],
    checked:"2026-12"},
  ],
  terms:[
   {id:"migration-studies", term:"Migration studies", def:"The interdisciplinary field that studies human movement and what it means for the people who move and the places they leave and join.", codex:"migration-studies-field"},
   {id:"migrant", term:"Migrant", def:"In IOM’s broad working definition, anyone who moves away from their usual place of residence, within a country or across a border, for any reason. It has no agreed definition in international law.", codex:"who-is-a-migrant"},
   {id:"international-migrant", term:"International migrant", def:"In UN statistics, any person who changes their country of usual residence. Estimates usually count people living outside their country of birth (or citizenship).", codex:"who-is-a-migrant"},
   {id:"long-term-migrant", term:"Long-term migrant", def:"In UN statistics, a person who moves to another country for at least a year, so that it becomes their country of usual residence.", codex:"who-is-a-migrant"},
   {id:"short-term-migrant", term:"Short-term migrant", def:"In UN statistics, a person who moves to another country for at least three months but less than a year. Vacations, visits, business, medical treatment and pilgrimage don’t count.", codex:"who-is-a-migrant"},
   {id:"internal-migration", term:"Internal migration", def:"Moving to live in another place within the same country, such as from a village to a city. It involves far more people than international migration.", codex:"who-is-a-migrant"},
   {id:"emigration", term:"Emigration", def:"Leaving one’s country to live in another, seen from the country being left. The person is an emigrant from that country.", codex:"who-is-a-migrant"},
   {id:"immigration", term:"Immigration", def:"Moving into a country to live there, seen from the country of arrival. The person is an immigrant in that country.", codex:"who-is-a-migrant"},
   {id:"country-of-origin", term:"Country of origin", def:"The country a migrant comes from: their country of nationality or former usual residence.", codex:"who-is-a-migrant"},
   {id:"country-of-destination", term:"Country of destination", def:"The country a migrant is going to, or now lives in.", codex:"who-is-a-migrant"},
   {id:"transit-migration", term:"Transit migration", def:"Passing through one or more countries on the way to another. Stays in “transit” countries can last months or years, and some people settle there.", codex:"who-is-a-migrant"},
   {id:"labour-migration", term:"Labor migration", def:"Moving, within a country or across borders, for work.", codex:"who-is-a-migrant"},
   {id:"family-migration", term:"Family migration", def:"Moving to join or accompany family members, such as a spouse, parents or children; includes family reunification and marriage migration.", codex:"who-is-a-migrant"},
   {id:"student-migration", term:"Student migration", def:"Moving to another place, often another country, to study. It is often the first step of a longer stay or a return with new skills.", codex:"who-is-a-migrant"},
   {id:"forced-migration", term:"Forced migration", def:"Movement that involves force, compulsion or coercion, for example because of conflict, persecution, disasters, development projects or trafficking.", codex:"refugees-and-displacement"},
   {id:"mixed-migration", term:"Mixed migration", def:"People with different reasons and legal situations (refugees, workers, children traveling alone, trafficking victims) moving together along the same routes.", codex:"refugees-and-displacement"},
   {id:"temporary-migration", term:"Temporary migration", def:"Migration for a limited period, often tied to a contract, course or visa, after which the person plans to leave. Plans often change.", codex:"who-is-a-migrant"},
   {id:"circular-migration", term:"Circular migration", def:"Repeated movement back and forth between places, such as seasonal work abroad followed by time at home.", codex:"who-is-a-migrant"},
   {id:"irregular-migration", term:"Irregular migration", def:"Movement or stay outside the laws and rules governing entry, stay or exit, for example entry without authorization or overstaying a visa. Many researchers and style guides avoid calling people “illegal”; some politicians and writers keep the word.", codex:"words-and-migration"},
   {id:"expatriate", term:"Expatriate (expat)", def:"Someone living outside their country of origin. In practice the word is often reserved for wealthier people from richer countries, which researchers question.", codex:"words-and-migration"},
   {id:"refugee", term:"Refugee", def:"Under the 1951 Convention, a person outside their country who has a well-founded fear of persecution for reasons of race, religion, nationality, a particular social group or political opinion. They must also be unable or unwilling to seek that country’s protection.", codex:"refugees-and-displacement"},
   {id:"asylum-seeker", term:"Asylum seeker", def:"A person seeking international protection whose claim has not yet been finally decided. Seeking asylum is a human right.", codex:"refugees-and-displacement"},
   {id:"internally-displaced-person", term:"Internally displaced person (IDP)", def:"A person forced to flee their home, for example by conflict, violence, human rights violations or disaster, who has not crossed an international border.", codex:"refugees-and-displacement"},
   {id:"stateless-person", term:"Stateless person", def:"A person who is not considered as a national by any state under the operation of its law (1954 Convention). Many stateless people have never moved.", codex:"statelessness"},
   {id:"international-migrant-stock", term:"International migrant stock", def:"The number of international migrants living in a place at one point in time, such as census day or July 1.", codex:"measuring-migration"},
   {id:"migration-flow", term:"Migration flow", def:"The number of people moving into (immigration) or out of (emigration) a place during a period, usually a year.", codex:"measuring-migration"},
   {id:"net-migration", term:"Net migration", def:"Immigrants minus emigrants over a period. Positive when more arrive than leave; it can hide large movements both ways.", codex:"measuring-migration"},
   {id:"census", term:"Census", def:"An official count of a whole population at one time, usually every ten years, often asking country of birth, citizenship and previous residence.", codex:"measuring-migration"},
   {id:"population-register", term:"Population register", def:"A continuously updated official list of a country’s residents, recording arrivals, departures, births and deaths.", codex:"measuring-migration"},
   {id:"administrative-data", term:"Administrative data", def:"Records kept for running a service, such as visas, residence permits or asylum applications, that can also be used for statistics. They count documents and events, not people.", codex:"measuring-migration"},
   {id:"migration-data-gap", term:"Migration data gap", def:"The distance between what we need to know about migration and what the available data can tell us. It comes from differing definitions, missing sources and hard-to-count groups.", codex:"measuring-migration"},
   {id:"transatlantic-slave-trade", term:"Transatlantic slave trade", def:"The forced transport of enslaved Africans across the Atlantic to the Americas, from the early 1500s to the 1860s; about 12.5 million people were embarked (SlaveVoyages).", codex:"migration-in-history"},
   {id:"indentured-labour", term:"Indentured labor", def:"Work under a contract binding a worker to one employer for several years, often in a distant colony, in return for passage and wages. It was widely used on plantations after slavery was abolished.", codex:"migration-in-history"},
   {id:"guest-worker", term:"Guest worker", def:"A worker recruited from abroad under a scheme that expects them to stay only temporarily, as in West Germany’s Gastarbeiter recruitment (1955–1973).", codex:"migration-in-history"},
   {id:"usual-residence", term:"Usual residence", def:"The place where a person normally lives and sleeps, not where they happen to be today. UN migration statistics are built on changes of country of usual residence.", codex:"who-is-a-migrant"},
   {id:"family-reunification", term:"Family reunification", def:"The legal route that lets a family member, such as a spouse or child, join someone who already lives in a country. Each state sets its own rules.", codex:"migration-forms"},
   {id:"lifestyle-migration", term:"Lifestyle migration", def:"Moves by relatively well-off people, part-time or full-time, to places they believe offer a better quality of life, such as retirees moving somewhere warm (Benson and O’Reilly, 2009).", codex:"migration-forms"},
   {id:"digital-nomad", term:"Digital nomad", def:"A person who works online for employers or clients in one country while living in another for months at a time. Many countries now offer special visas for them.", codex:"migration-forms"},
   {id:"regularization", term:"Regularization", def:"A program that gives legal status to people who already live in a country without it.", codex:"words-and-migration"},
   {id:"gross-migration", term:"Gross migration", def:"Immigrants plus emigrants over a period: the total amount of movement, which a net figure can hide.", codex:"measuring-migration"},
   {id:"migration-corridor", term:"Migration corridor", def:"A route between a country or region of origin and one of destination that many migrants share, such as South Asia to the Gulf.", codex:"measuring-migration"}
  ],
  bank:[
   /* ---- Lesson 1 (e4u19-l1) ---- */
   {id:"e4u19-q01", lesson:"e4u19-l1", level:1, q:"Which best describes migration studies?", options:[
     {t:"An interdisciplinary field drawing on many social sciences", ok:true, why:"Correct. It draws on many subjects, from law and economics to history. The field brings these views together."},
     {t:"A branch of economics about wages", why:"Economics is one contributor, but the field is much broader."},
     {t:"The legal study of visas", why:"Law is one part; the field also studies history, culture, identity and data."},
     {t:"A government department that sets and enforces migration policy", why:"It is an academic field of research, not a government body."}]},
   {id:"e4u19-q02", lesson:"e4u19-l1", level:2, q:"Kenji’s grandmother moved abroad fifty years ago and became a citizen of her new country long ago. In UN DESA’s international migrant figures, is she usually counted?", options:[
     {t:"Yes, because the estimates mostly use country of birth", ok:true, why:"Right. Naturalization doesn’t change a person’s country of birth. UN DESA uses birthplace where available, so naturalized citizens usually remain in the migrant stock."},
     {t:"No, because citizens of a country are never counted as migrants there", why:"That is true only of citizenship-based counts. Most UN figures are birthplace-based."},
     {t:"No, because she moved more than 30 years ago", why:"There is no time limit. Anyone living outside their country of birth is counted."},
     {t:"Only if she still holds her original passport", why:"Passports don’t decide it; country of birth (or, where unavailable, citizenship) does."}]},
   {id:"e4u19-q03", lesson:"e4u19-l1", level:1, q:"Under the UN’s 1998 recommendations, how long must someone move abroad for to count as a **long-term** international migrant?", options:[
     {t:"At least one year", ok:true, why:"Correct. Long-term migrants change their country of usual residence for at least a year."},
     {t:"At least three months", why:"Three months to a year makes a short-term migrant."},
     {t:"At least five years", why:"No; the threshold is one year."},
     {t:"For the rest of their life", why:"Plans don’t matter; a stay of a year or more is enough."}]},
   {id:"e4u19-q04", lesson:"e4u19-l1", level:1, q:"What does IOM say about the legal status of the word “migrant”?", options:[
     {t:"It is an umbrella term, not defined under international law", ok:true, why:"Correct. IOM’s Glossary says exactly that."},
     {t:"It is defined in the 1951 Refugee Convention", why:"That Convention defines refugees, not migrants in general."},
     {t:"It is defined in the UN Charter", why:"The UN Charter doesn’t define migrants."},
     {t:"It means the same as asylum seeker in law", why:"Asylum seeker is a specific situation; “migrant” is a broad, non-legal term."}]},
   {id:"e4u19-q08", lesson:"e4u19-l1", level:3, q:"A speech claims “migrants are 3.7% of people”, and a report claims “migrants are over 10% of people”. What is the most likely reason they differ?", options:[
     {t:"They use different definitions of who counts as a migrant", ok:true, why:"Right. 3.7% is the share of international migrants in UN DESA data. A larger figure probably includes internal migrants. If internal migrants are included (about 740 million in 2009), the share is much larger."},
     {t:"One of them must be lying", why:"Different definitions can give different, honest numbers. Check the definition before assuming bad faith."},
     {t:"The world population changed by a factor of three in between", why:"It didn’t. The difference comes from who is counted."},
     {t:"The 3.7% figure counts only refugees", why:"UN DESA’s 3.7% covers all international migrants, refugees included."}]},
   {id:"e4u19-q09", lesson:"e4u19-l1", level:2, q:"In his first paper on the “laws of migration” (1885), which source did E. G. Ravenstein use?", options:[
     {t:"British census records of where people were born", ok:true, why:"Correct. Birthplace data from censuses showed who had moved where."},
     {t:"Satellite images of cities", why:"Satellites didn’t exist in the 1880s."},
     {t:"Cell phone records", why:"These are a 21st-century data source."},
     {t:"Interviews with refugees under the 1951 Convention", why:"The 1951 Convention came more than 60 years later."}]},
   /* ---- Lesson 2 (e4u19-l6) ---- */
   {id:"e4u19-q05", lesson:"e4u19-l6", level:2, q:"Lucía moves from a farming village to the capital city of her own country. Which statement is correct?", options:[
     {t:"She is an internal migrant, not an international one", ok:true, why:"Right. She is included in IOM’s broad definition, but not in UN DESA’s international migrant figures, because she crossed no international border."},
     {t:"She is an international migrant because she moved more than 100 km", why:"Distance doesn’t matter. International migration means crossing an international border."},
     {t:"She isn’t a migrant under any definition", why:"IOM’s definition includes moves within a country."},
     {t:"She is a transit migrant", why:"Transit means passing through a country on the way to another."}]},
   {id:"e4u19-q06", lesson:"e4u19-l6", level:1, q:"About how many internal migrants did the UNDP’s Human Development Report 2009 estimate in the world?", options:[
     {t:"About 740 million", ok:true, why:"Correct, more than twice today’s number of international migrants."},
     {t:"About 30 million", why:"Far too low. China’s 2020 census alone counted about 376 million in its “floating population”."},
     {t:"About 304 million", why:"That’s UN DESA’s 2024 figure for international migrants."},
     {t:"About 4 billion", why:"That would be about half of humanity; the estimate was about 740 million."}]},
   {id:"e4u19-q07", lesson:"e4u19-l6", level:2, q:"Oluwaseun leaves Nigeria, stays a year in Ghana, then settles in the United Kingdom. From the UK’s point of view, what is he?", options:[
     {t:"An immigrant", ok:true, why:"Right. Seen from the country he arrives in, he is an immigrant."},
     {t:"An emigrant", why:"He is an emigrant from Nigeria’s point of view, not the UK’s."},
     {t:"An internal migrant", why:"He crossed international borders."},
     {t:"A short-term migrant, since he stayed in Ghana only a year", why:"His time in Ghana doesn’t decide his status in the UK, where he has settled."}]},
   {id:"e4u19-q46", lesson:"e4u19-l6", level:2, q:"In 2011 South Sudan became independent. A man born in the south had lived in Sudan’s capital for twenty years and never moved. What changed for him in international statistics?", options:[
     {t:"He became an international migrant without moving", ok:true, why:"Right. He now lived outside the state where he was born. A new border made him an international migrant without a journey, just as the end of the Soviet Union did for millions in 1991."},
     {t:"Nothing, because he didn’t move", why:"The border moved instead. He now lives in a different state from the one where he was born."},
     {t:"He became an internal migrant for the first time in his life", why:"Before 2011 his move had been internal. After independence, the two places were in different states."},
     {t:"He became a refugee automatically", why:"A border change doesn’t make anyone a refugee. Refugee status needs persecution and the other parts of the definition."}]},
   {id:"e4u19-q47", lesson:"e4u19-l6", level:1, q:"Seen from the country a person arrives in to live, what is their move called?", options:[
     {t:"Immigration", ok:true, why:"Correct. The same move is emigration from the country they left."},
     {t:"Emigration", why:"Emigration is the same move seen from the country being left."},
     {t:"Transit", why:"Transit means passing through on the way to somewhere else."},
     {t:"Internal migration", why:"Internal migration happens inside one country."}]},
   {id:"e4u19-q48", lesson:"e4u19-l6", level:3, q:"A report calls Türkiye “a transit country”. Which statement is most accurate?", options:[
     {t:"It is a transit country for some, and a country of origin and destination for others", ok:true, why:"Right. Most countries play all three roles at once. Some people who arrive “in transit” stay for years or settle."},
     {t:"Nobody stays in Türkiye; everyone passes through", why:"Many people settle in transit countries. The label describes only one group."},
     {t:"A transit country can’t have emigrants of its own", why:"Every country has some emigrants. The roles overlap."},
     {t:"“Transit country” is an official legal status that the UN gives to a few countries on major routes", why:"It is a description used by researchers and officials, not a legal status."}]},
   /* ---- Lesson 3 (e4u19-l2) ---- */
   {id:"e4u19-q15", lesson:"e4u19-l2", level:2, q:"Which of these is an example of forced migration that is **not** caused by war or violence?", options:[
     {t:"Families moved out of their homes to make way for a new airport", ok:true, why:"Correct. Being moved out for a development project is forced migration, even without any conflict."},
     {t:"A student moving abroad for a degree", why:"That is student migration, chosen by the student."},
     {t:"An engineer accepting a job offer abroad for higher pay", why:"That is labor migration by choice."},
     {t:"A retired couple moving to the coast", why:"That is a move by choice, for lifestyle."}]},
   {id:"e4u19-q16", lesson:"e4u19-l2", level:3, q:"Researchers study a sea route used by refugees, people seeking work, children traveling alone and people moved by traffickers, often with the same smugglers. What concept describes this?", options:[
     {t:"Mixed migration", ok:true, why:"Right. People with different reasons and legal situations travel the same route together, so each person’s situation must be checked."},
     {t:"Circular migration", why:"Circular migration is repeated back-and-forth movement."},
     {t:"Internal migration", why:"They are crossing a sea between countries."},
     {t:"Guest-worker migration", why:"Guest workers are recruited under official schemes."}]},
   {id:"e4u19-q49", lesson:"e4u19-l2", level:1, q:"What do researchers mean by **mixed motives**?", options:[
     {t:"One person has several reasons for moving at the same time", ok:true, why:"Correct. For example, a failing business, a family need and a job offer abroad can all push one person to move."},
     {t:"People with different reasons travel together on the same route", why:"That is mixed migration: many people, many situations, one route."},
     {t:"A person moves back and forth many times", why:"That is circular migration."},
     {t:"A person changes their mind after arriving", why:"Plans do change, but mixed motives means having several reasons at once."}]},
   {id:"e4u19-q50", lesson:"e4u19-l2", level:1, q:"According to the ILO, about how many international migrants were in the labor force of their destination countries in 2022?", options:[
     {t:"About 168 million (167.7 million)", ok:true, why:"Correct. That was 4.7% of all the world’s workers."},
     {t:"About 17 million", why:"Far too low: Germany alone hosted about 16.8 million international migrants in 2024."},
     {t:"About 304 million", why:"That is UN DESA’s figure for all international migrants in 2024, including children and people not working."},
     {t:"About 1 billion", why:"Far too high: there were 304 million international migrants in all in 2024."}]},
   {id:"e4u19-q51", lesson:"e4u19-l2", level:3, q:"Kwame leaves after his store is burned in an attack on his ethnic group. He also hopes to earn more abroad. Where would most researchers place his move on the scale from choice to force?", options:[
     {t:"Near the force end, while noting his own choices and hopes", ok:true, why:"Right. The attack pushed him strongly, and the scale lets researchers show both the force and his own decisions."},
     {t:"At the choice end, because he also wants to earn more money abroad", why:"His hope for higher pay doesn’t cancel the violence that pushed him."},
     {t:"It can’t be placed, because he has two reasons", why:"The scale exists for cases like this: most moves combine choice and force."},
     {t:"In a separate box for economic migrants", why:"The scale replaces separate boxes. One reason doesn’t erase the other."}]},
   {id:"e4u19-q52", lesson:"e4u19-l2", level:2, q:"Governments that separate “economic migrants” from refugees and researchers who question that label disagree on much. What do both usually agree on?", options:[
     {t:"Each person’s case should be checked on its own", ok:true, why:"Correct. Both views lead to a fair individual check, though they disagree about labels and their effects."},
     {t:"No one should ever be refused protection", why:"Governments refuse many claims, and many researchers accept that some claims don’t fit the definition."},
     {t:"Everyone who arrives by boat is an economic migrant", why:"Neither view says this. Researchers stress mixed situations, and governments check claims."},
     {t:"The word “refugee” should be dropped", why:"Both views keep the legal category of refugee."}]},
   /* ---- Lesson 4 (e4u19-l7) ---- */
   {id:"e4u19-q11", lesson:"e4u19-l7", level:2, q:"Kenji has a residence permit and has lived abroad for four years. His wife applies to join him under a route that most countries set rules for, such as income and who counts as family. What is this route called?", options:[
     {t:"Family reunification", ok:true, why:"Right. Family reunification is the legal route that lets a family member join someone who already lives in a country."},
     {t:"Student migration", why:"She isn’t moving to study."},
     {t:"Regularization", why:"Regularization gives status to people already living in a country without it. She is applying from abroad to join her husband."},
     {t:"Transit migration", why:"She is joining her husband to live there, not passing through."}]},
   {id:"e4u19-q53", lesson:"e4u19-l7", level:1, q:"What is **family reunification**?", options:[
     {t:"The legal route for joining a family member who already lives in a country", ok:true, why:"Correct. Countries set rules for it, such as who counts as family and how much income the sponsor needs."},
     {t:"A program that gives legal status to people already living in a country without it", why:"That is regularization."},
     {t:"Moving back home after many years abroad", why:"That is return migration."},
     {t:"Moving abroad to study", why:"That is student migration."}]},
   {id:"e4u19-q54", lesson:"e4u19-l7", level:1, q:"UNESCO counted about how many internationally mobile students in 2023?", options:[
     {t:"Nearly 6.9 million", ok:true, why:"Correct, more than three times the 2.1 million of 2000."},
     {t:"About 690,000", why:"Far too low: that is about a tenth of the real figure."},
     {t:"About 69 million", why:"Far too high: that is ten times the real figure."},
     {t:"About 2.1 million", why:"That was the figure in 2000."}]},
   {id:"e4u19-q55", lesson:"e4u19-l7", level:1, q:"How did Benson and O’Reilly (2009) describe **lifestyle migration**?", options:[
     {t:"Well-off people moving to places they believe offer a better quality of life", ok:true, why:"Correct. The moves can be part-time or full-time, by relatively well-off people. Retirees moving to warmer places and digital nomads are common examples."},
     {t:"Moves forced by disasters", why:"That is forced migration."},
     {t:"Moves to join a spouse abroad", why:"That is family migration."},
     {t:"Moves by seasonal farm workers who return home every year after the harvest is over", why:"That is labor migration, often circular."}]},
   {id:"e4u19-q56", lesson:"e4u19-l7", level:3, q:"A mayor says digital nomads in her city “bring only benefits”. Which reply is most balanced?", options:[
     {t:"They can bring spending but also raise rents; data would show the balance", ok:true, why:"Right. They can bring spending and new businesses, and they can also push up rents. Supporters and critics both describe real effects. Evidence on rents and spending helps weigh them."},
     {t:"They bring only harm, so they should be banned", why:"That ignores the benefits supporters point to, such as spending and new businesses."},
     {t:"Their effects can’t be studied", why:"Rents, house prices and spending can all be measured."},
     {t:"They don’t count as official residents, so they can’t have any effects on the city", why:"People who live in a city for months affect it like other residents."}]},
   {id:"e4u19-q57", lesson:"e4u19-l7", level:2, q:"How does the EU’s AI Act (2024) treat many AI systems used in migration, asylum and border control?", options:[
     {t:"As “high-risk”, so they must meet extra rules", ok:true, why:"Correct. Debate continues on whether those rules are strong enough or too strict."},
     {t:"As completely banned", why:"The Act sets extra rules for many such systems; it doesn’t ban all of them."},
     {t:"As free of any rules", why:"The Act places many of them in its high-risk group, with extra rules."},
     {t:"As matters for each airline or border agency to decide alone", why:"The Act is EU law, not a choice left to airlines."}]},
   /* ---- Lesson 5 (e4u19-l8) ---- */
   {id:"e4u19-q10", lesson:"e4u19-l8", level:1, q:"What is circular migration?", options:[
     {t:"Repeated movement back and forth between places", ok:true, why:"Correct. Seasonal work abroad is an example. Circular migrants come and go again and again."},
     {t:"Moving once and settling permanently", why:"That is permanent migration."},
     {t:"Moving within a single city", why:"That is local residential mobility, not circular migration."},
     {t:"Returning home for good after a single long stay", why:"That is return migration."}]},
   {id:"e4u19-q12", lesson:"e4u19-l8", level:2, q:"Which is the most accurate description of a person whose visa has expired but who stays on?", options:[
     {t:"A person with irregular status, who overstayed a visa", ok:true, why:"Correct. Overstaying is one of the most common routes into irregular status. “Irregular” describes the situation, not the person."},
     {t:"An illegal person", why:"A person can’t be illegal; an act or a status can be irregular."},
     {t:"A refugee", why:"Refugee status depends on the 1951 definition, not on visa status."},
     {t:"A stateless person", why:"An expired visa doesn’t remove anyone’s nationality."}]},
   {id:"e4u19-q17", lesson:"e4u19-l8", level:2, q:"West Germany stopped recruiting guest workers in 1973. Why did family migration to West Germany keep growing after that?", options:[
     {t:"Many workers stayed instead of rotating home, and their families joined them", ok:true, why:"Correct. A temporary labor scheme turned into settlement and family migration, which the planners hadn’t expected."},
     {t:"Every guest worker returned home, and completely new families arrived in their place", why:"Many workers did return, but many stayed. Their families are the ones who joined."},
     {t:"West Germany started a new student visa scheme", why:"The growth came from the families of workers who stayed, not from students."},
     {t:"The workers became circular migrants", why:"Circular migrants move back and forth. These workers settled, and their families joined them."}]},
   {id:"e4u19-q18", lesson:"e4u19-l8", level:1, q:"Article 31 of the 1951 Refugee Convention covers refugees who come directly from danger and present themselves to the authorities without delay. They should not be…", options:[
     {t:"penalized for entering or being present without authorization", ok:true, why:"Correct, provided they meet the article’s conditions."},
     {t:"allowed to apply for asylum", why:"The opposite: the Convention exists to protect people who seek refuge."},
     {t:"given any documents", why:"The Convention provides for identity and travel documents for refugees."},
     {t:"counted in migration statistics", why:"The Convention says nothing about statistics; refugees are counted."}]},
   {id:"e4u19-q58", lesson:"e4u19-l8", level:1, q:"What is **regularization**?", options:[
     {t:"A program giving legal status to people living in a country without it", ok:true, why:"Correct. Examples include the United States in 1986, Morocco in 2014 and 2017, and Colombia’s status for Venezuelans from 2021."},
     {t:"Checking each asylum claim against the refugee definition, one person at a time", why:"That is refugee status determination."},
     {t:"Counting migrants on census day", why:"That is part of a census."},
     {t:"A rule that every migrant must leave after one year", why:"Regularization does the opposite: it lets people stay legally."}]},
   {id:"e4u19-q59", lesson:"e4u19-l8", level:3, q:"Sione has worked abroad for 6 months every year for 7 years. Why might he never appear in his destination country’s long-term migration statistics?", options:[
     {t:"Each stay is under a year, and many countries publish only long-term figures", ok:true, why:"Right. He has spent 42 months abroad in all, but no single stay reaches the one-year line."},
     {t:"Seasonal workers are not allowed to be counted in any official statistics at all", why:"There is no such ban. They fall below the time limit that many statistics use."},
     {t:"He must have irregular status", why:"Nothing suggests that. Seasonal schemes are usually legal."},
     {t:"Only refugees are counted", why:"Migration statistics count many kinds of migrants, and refugees are only one of them."}]},
   /* ---- Lesson 6 (e4u19-l9) ---- */
   {id:"e4u19-q13", lesson:"e4u19-l9", level:1, q:"What did UN General Assembly resolution 3449 (1975) ask UN bodies to do?", options:[
     {t:"Use the terms “non-documented or irregular migrant workers”", ok:true, why:"Correct. It was an early official move away from labeling people “illegal”."},
     {t:"Close all borders to migrant workers", why:"The resolution concerned human rights and terminology, not closing borders."},
     {t:"Create the 1951 Refugee Convention", why:"That Convention was adopted in 1951, 24 years earlier."},
     {t:"Count internal migrants in every census", why:"The resolution wasn’t about census methods."}]},
   {id:"e4u19-q14", lesson:"e4u19-l9", level:3, q:"A newspaper calls British professionals in Dubai “expats” and Indian construction workers in Dubai “migrants”. What would a migration researcher point out?", options:[
     {t:"Both made the same kind of move; the words signal status", ok:true, why:"Right. The different words signal status, class or origin rather than a real difference in what they did. Researchers note that “expat” is often reserved for wealthier people from richer countries."},
     {t:"Expats are not counted in migration statistics", why:"Both groups are international migrants in UN statistics."},
     {t:"Construction workers are forced migrants, so “migrant” is correct", why:"Nothing in the case shows force. The point is the uneven use of words."},
     {t:"“Expat” is a legal status given only to professionals", why:"“Expat” isn’t a legal status anywhere."}]},
   {id:"e4u19-q60", lesson:"e4u19-l9", level:2, q:"Some politicians and writers keep the word “illegal” for people who entered without permission. What is their main argument?", options:[
     {t:"The word is plain and accurate, because a law was broken", ok:true, why:"Right. That is View 2 in the lesson. The other view replies that an act can break a law, but a person can’t be illegal."},
     {t:"Asylum seekers have no right to seek protection", why:"That isn’t the argument for the word, and the right to seek asylum is recognized in international law."},
     {t:"The UN asked everyone to use it in 1975", why:"The 1975 UN resolution asked for “non-documented or irregular migrant workers”, not “illegal”."},
     {t:"“Illegal” is the official term used in the 1951 Refugee Convention", why:"The Convention defines refugees; it doesn’t use “illegal immigrant”."}]},
   {id:"e4u19-q61", lesson:"e4u19-l9", level:1, q:"What is one limit of the word “undocumented”?", options:[
     {t:"Some people with irregular status do have documents, such as an expired visa", ok:true, why:"Correct. That is why careful writers often describe the situation itself."},
     {t:"It is an official legal status, defined the same way in every country’s law", why:"It is an everyday word, not a legal status."},
     {t:"It only applies to refugees", why:"Recognized refugees have documents and a legal status."},
     {t:"It means the same as “stateless”", why:"Stateless means no country counts you as a national; that is a different situation."}]},
   {id:"e4u19-q62", lesson:"e4u19-l9", level:2, q:"Which headline uses specific, sourced language?", options:[
     {t:"“Arrivals rose 8% in 2025, statistics office says”", ok:true, why:"Right. It gives a number, a year and a source, with no loaded image."},
     {t:"“Tidal wave of foreigners hits the coast”", why:"A water image makes people sound like a disaster, and no number or source is given."},
     {t:"“Invasion at the border”", why:"A war image, with no number or source."},
     {t:"“Swarms of migrants everywhere”", why:"An insect image and a vague claim, with no evidence."}]},
   {id:"e4u19-q63", lesson:"e4u19-l9", level:3, q:"A story says: “Arrivals rose last year, according to the interior ministry’s figures. Locals say the town feels crowded.” Which part is evidence for the rise?", options:[
     {t:"The interior ministry’s figures", ok:true, why:"Right. Official figures are evidence for a change in numbers. What locals feel is a view, not a count."},
     {t:"Locals saying the town feels crowded", why:"Feelings can matter, but they don’t measure arrivals."},
     {t:"The word “rose”", why:"The word states the claim; it isn’t evidence for it."},
     {t:"The fact that the story was published", why:"Being published doesn’t make a claim true. Look for the source of the numbers."}]},
   /* ---- Lesson 7 (e4u19-l3) ---- */
   {id:"e4u19-q19", lesson:"e4u19-l3", level:1, q:"Which of these is one of the five reasons for persecution in the 1951 refugee definition?", options:[
     {t:"Membership of a particular social group", ok:true, why:"Correct. The five reasons are race, religion, nationality, membership of a particular social group and political opinion."},
     {t:"Poverty", why:"Poverty alone isn’t one of the five grounds."},
     {t:"Losing one’s home in a flood or other disaster", why:"Disasters aren’t a Convention ground, though they displace many people."},
     {t:"Unemployment", why:"Not one of the five grounds."}]},
   {id:"e4u19-q21", lesson:"e4u19-l3", level:1, q:"What did the 1967 Protocol change?", options:[
     {t:"It removed the Convention’s time and geographic limits", ok:true, why:"Correct. Since 1967 the definition applies worldwide. Before 1967, the Convention covered events before 1951 and could be limited to Europe."},
     {t:"It added climate change as a sixth ground for protection", why:"No such ground was added."},
     {t:"It created the office of UNHCR", why:"UNHCR was established in 1950, before the Convention."},
     {t:"It defined internally displaced persons", why:"IDPs are described in the 1998 Guiding Principles."}]},
   {id:"e4u19-q22", lesson:"e4u19-l3", level:2, q:"Ana’s asylum claim is refused because the danger she fled was not linked to one of the five Convention reasons. What does the refusal show?", options:[
     {t:"That her case didn’t fit the definition", ok:true, why:"Right. It doesn’t show she lied, and she may still qualify for another form of protection. A refusal is a finding about the definition. Complementary protection may apply."},
     {t:"That she invented her story", why:"Nothing in the case suggests that. The danger was real but not linked to a Convention ground."},
     {t:"That she was never really an asylum seeker", why:"She was an asylum seeker while her claim was pending."},
     {t:"That she is now stateless", why:"A refused asylum claim doesn’t affect nationality."}]},
   {id:"e4u19-q64", lesson:"e4u19-l3", level:1, q:"Which document says: “Everyone has the right to seek and to enjoy in other countries asylum from persecution”?", options:[
     {t:"The Universal Declaration of Human Rights (1948), Article 14", ok:true, why:"Correct. Seeking asylum is a human right."},
     {t:"The 1954 Convention on stateless persons", why:"That treaty defines and protects stateless people."},
     {t:"The Kampala Convention", why:"That African treaty protects internally displaced people."},
     {t:"The AP Stylebook", why:"That is a writing guide for journalists, not a human rights text."}]},
   {id:"e4u19-q65", lesson:"e4u19-l3", level:2, q:"Invented figures: 500 asylum decisions, of which 150 granted refugee status, 100 granted another form of protection and 250 were refusals. What is the **total protection rate**?", options:[
     {t:"50%", ok:true, why:"Right. (150 + 100) ÷ 500 × 100 = 50%."},
     {t:"30%", why:"That is the recognition rate (refugee status only): 150 ÷ 500 × 100."},
     {t:"20%", why:"That is other protection only: 100 ÷ 500 × 100."},
     {t:"60%", why:"Check the sum: 150 + 100 = 250, and 250 ÷ 500 = 0.5, or 50%."}]},
   {id:"e4u19-q66", lesson:"e4u19-l3", level:2, q:"Which regional texts widen the refugee definition to include people fleeing generalized violence?", options:[
     {t:"The OAU Convention of 1969 and the Cartagena Declaration of 1984", ok:true, why:"Correct. They also cover events that seriously disturb public order."},
     {t:"The 1967 Protocol and the UN Charter", why:"The Protocol removed time and place limits but didn’t add generalized violence. The Charter doesn’t define refugees."},
     {t:"The Kampala Convention and the 1954 Convention", why:"These cover internally displaced people and stateless people."},
     {t:"The AI Act and the AP Stylebook", why:"Neither defines refugees."}]},
   /* ---- Lesson 8 (e4u19-l10) ---- */
   {id:"e4u19-q20", lesson:"e4u19-l10", level:2, q:"After an earthquake destroys her village, Mei moves to a relative’s home in another province of the same country. What is she?", options:[
     {t:"An internally displaced person", ok:true, why:"Right. The Guiding Principles include people forced from home by disasters, as long as they haven’t crossed an international border."},
     {t:"A refugee", why:"Refugees are outside their own country and fear persecution. Mei is still in her country, and an earthquake isn’t persecution."},
     {t:"An asylum seeker", why:"She hasn’t asked another country for protection."},
     {t:"Not displaced at all, because only war displaces people", why:"Disasters displace millions of people every year, and the Guiding Principles include them."}]},
   {id:"e4u19-q23", lesson:"e4u19-l10", level:3, q:"A politician says wealthy countries host most of the world’s refugees. Which UNHCR finding for the end of 2025 tests this claim most directly?", options:[
     {t:"68% of refugees and others in need lived in low- and middle-income countries", ok:true, why:"Right. This figure is about where refugees live by country income, which is exactly what the claim is about. It shows the claim is wrong."},
     {t:"117.8 million people were forcibly displaced in total, inside and outside their countries", why:"The total says nothing about which countries host refugees."},
     {t:"4.5 million stateless people were reported", why:"Statelessness is a different subject from where refugees live."},
     {t:"68.7 million people were internally displaced", why:"IDPs are inside their own country. The claim is about where refugees, who have crossed borders, live."}]},
   {id:"e4u19-q24", lesson:"e4u19-l10", level:1, q:"How does the 1954 Convention define a stateless person?", options:[
     {t:"A person who is not considered as a national by any State under the operation of its law", ok:true, why:"Correct, word for word."},
     {t:"A person who has left their country", why:"Many stateless people never move."},
     {t:"A refugee without a passport", why:"Lacking a passport isn’t the same as lacking a nationality."},
     {t:"A person living in a country that isn’t a UN member", why:"Statelessness is about nationality law, not UN membership."}]},
   {id:"e4u19-q25", lesson:"e4u19-l10", level:2, q:"In some countries a mother cannot pass her nationality to her children on the same terms as a father. Why does this matter for statelessness?", options:[
     {t:"If the father can’t pass on nationality, the child may have none", ok:true, why:"Right. This happens if the father is stateless, unknown or unable to pass on his nationality. Gender-discriminatory nationality laws are a known cause of statelessness."},
     {t:"It makes the child a refugee automatically", why:"Refugee status needs persecution and being outside one’s country."},
     {t:"It has no effect, because every child gets the nationality of where they are born", why:"Many countries don’t give nationality by birth on their territory."},
     {t:"It only matters for adults who emigrate", why:"It affects children from birth, wherever they live."}]},
   {id:"e4u19-q26", lesson:"e4u19-l10", level:3, q:"A student writes: “Refugees, asylum seekers and IDPs are all just migrants, so the words don’t matter.” What is the best reply?", options:[
     {t:"The words mark different legal situations and rights", ok:true, why:"Right. Refugees have Convention protections, asylum seekers have a pending claim, and IDPs are protected mainly by their own state. UNHCR warns that blurring the terms can weaken refugee protection."},
     {t:"You’re right: in law they are identical", why:"In law they are quite different."},
     {t:"Only IDPs are migrants; refugees aren’t people who moved", why:"Refugees have moved across borders; the point is their distinct status."},
     {t:"The words only matter for statistics, not for people’s rights", why:"They decide which rights and protections apply."}]},
   {id:"e4u19-q27", lesson:"e4u19-l10", level:1, q:"Which treaty is the first binding agreement on internal displacement that covers a whole continent?", options:[
     {t:"The African Union’s Kampala Convention (2009, in force 2012)", ok:true, why:"Correct. The 1998 Guiding Principles came first, but they are not a treaty."},
     {t:"The 1951 Refugee Convention", why:"It covers refugees, who are outside their country, not IDPs."},
     {t:"The 1954 Statelessness Convention", why:"That concerns stateless people."},
     {t:"The UN Charter", why:"The Charter doesn’t deal with internal displacement."}]},
   /* ---- Lesson 9 (e4u19-l4) ---- */
   {id:"e4u19-q28", lesson:"e4u19-l4", level:1, q:"What is a migrant stock?", options:[
     {t:"The number of migrants living in a place at one point in time", ok:true, why:"Correct, like the water level in a bathtub."},
     {t:"The number of people who moved during a year", why:"That is a flow."},
     {t:"Arrivals minus departures", why:"That is net migration."},
     {t:"Money sent home by migrants", why:"That is remittances."}]},
   {id:"e4u19-q29", lesson:"e4u19-l4", level:2, q:"A country records 40,000 immigrants and 55,000 emigrants in a year. What is its net migration?", options:[
     {t:"−15,000", ok:true, why:"Right: 40,000 − 55,000 = −15,000. More people left than arrived."},
     {t:"+15,000", why:"You subtracted the wrong way round. Net migration is immigrants minus emigrants."},
     {t:"95,000", why:"That’s the total (gross) movement, not net."},
     {t:"55,000", why:"That’s just the emigrant figure."}]},
   {id:"e4u19-q34", lesson:"e4u19-l4", level:3, q:"A country’s net migration last year was +2,000. A reporter writes: “Hardly anyone moved in or out.” What is the problem with this claim?", options:[
     {t:"A small net figure can hide large flows in both directions", ok:true, why:"Right. For example, 150,000 arrivals and 148,000 departures also give +2,000. Only the gross flows show how many people moved."},
     {t:"Net migration can’t be positive", why:"It can: it is positive when more people arrive than leave."},
     {t:"Net migration only counts refugees", why:"It counts all migrants arriving and leaving."},
     {t:"A net figure counts the people living in a country, not people moving", why:"That describes a stock. Net migration is the difference between two flows."}]},
   {id:"e4u19-q67", lesson:"e4u19-l4", level:1, q:"What is **gross migration**?", options:[
     {t:"Immigrants plus emigrants: the total movement", ok:true, why:"Correct. It shows how much moving happened, which a net figure can hide."},
     {t:"Immigrants minus emigrants", why:"That is net migration."},
     {t:"The number of migrants living in a place on one day", why:"That is a stock."},
     {t:"Money migrants send home", why:"That is remittances."}]},
   {id:"e4u19-q68", lesson:"e4u19-l4", level:2, q:"Country A has 2 million people and net migration of +10,000. Country B has 50 million people and net migration of +100,000. Which has the higher net migration rate per 1,000 people?", options:[
     {t:"Country A (5 per 1,000, against 2 per 1,000)", ok:true, why:"Right. A: 10,000 ÷ 2,000,000 × 1,000 = 5. B: 100,000 ÷ 50,000,000 × 1,000 = 2."},
     {t:"Country B, because 100,000 is more than 10,000", why:"A bigger net figure isn’t a bigger rate. Divide by the population first."},
     {t:"They are the same", why:"Work out both: 5 per 1,000 and 2 per 1,000."},
     {t:"It can’t be worked out without the number of births", why:"The net migration rate needs only net migration and population."}]},
   {id:"e4u19-q69", lesson:"e4u19-l4", level:2, q:"Which equation shows how a population changes over a year?", options:[
     {t:"Births − deaths + net migration", ok:true, why:"Correct. Migration is one of the three forces that change a population."},
     {t:"Births + deaths + net migration", why:"Deaths reduce the population, so they are subtracted."},
     {t:"Immigrants + emigrants", why:"That is gross migration, which leaves out births and deaths."},
     {t:"Net migration ÷ population × 1,000", why:"That is the net migration rate, not the change in population."}]},
   /* ---- Lesson 10 (e4u19-l11) ---- */
   {id:"e4u19-q30", lesson:"e4u19-l11", level:2, q:"A country’s population register shows 5,000 departures last year, but other countries recorded 40,000 arrivals from it. What best explains the gap?", options:[
     {t:"Many leavers don’t cancel their registration, but destinations record arrivals", ok:true, why:"Correct. Departures are often missed at home, so analysts use mirror statistics from destination countries."},
     {t:"35,000 people must have been counted twice abroad", why:"Double counting is possible but couldn’t explain a gap this large. Missed departures are the usual reason."},
     {t:"Leaving the country is forbidden by law, so people hide their departures from officials", why:"Leaving any country is a right (UDHR Article 13). The problem is recording, not law."},
     {t:"The other countries must be inventing numbers", why:"Destination records of arrivals are normally more complete than home records of departures."}]},
   {id:"e4u19-q31", lesson:"e4u19-l11", level:1, q:"According to UN DESA, how many international migrants were there in mid-2024?", options:[
     {t:"About 304 million (3.7% of the world population)", ok:true, why:"Correct (International Migrant Stock 2024)."},
     {t:"About 154 million", why:"That was the 1990 figure."},
     {t:"About 1 billion", why:"Far too high for international migrants."},
     {t:"About 117.8 million", why:"That is UNHCR’s figure for all forcibly displaced people at the end of 2025."}]},
   {id:"e4u19-q32", lesson:"e4u19-l11", level:2, q:"Which source is the main basis of UN DESA’s migrant stock estimates?", options:[
     {t:"National population censuses", ok:true, why:"Correct. Registers and surveys supplement them. Censuses record country of birth or citizenship for the whole population."},
     {t:"Airline passenger lists", why:"Passenger lists count trips, not residents."},
     {t:"Social media posts", why:"Digital sources are experimental, not the main basis."},
     {t:"UNHCR refugee registrations only", why:"Those cover refugees, a minority of all migrants."}]},
   {id:"e4u19-q33", lesson:"e4u19-l11", level:3, q:"Country A counts migrants by citizenship; Country B by country of birth. Country A has a high naturalization rate. What should you expect when comparing their figures?", options:[
     {t:"Country A’s count will look lower", ok:true, why:"Right. Naturalized migrants drop out of a citizenship-based count. Definitions shape the numbers as well as reality does."},
     {t:"The figures will be directly comparable", why:"Different definitions make direct comparison misleading."},
     {t:"Country B’s count will exclude everyone born abroad", why:"A birth-based count includes everyone born abroad."},
     {t:"Country A will count tourists", why:"Neither definition counts tourists."}]},
   {id:"e4u19-q35", lesson:"e4u19-l11", level:1, q:"Which world region hosted the most international migrants in 2024, according to UN DESA?", options:[
     {t:"Europe (94 million)", ok:true, why:"Correct, though that is still under a third of the 304 million total."},
     {t:"Oceania", why:"Oceania hosted about 10 million."},
     {t:"Latin America and the Caribbean", why:"About 17.5 million lived there."},
     {t:"Sub-Saharan Africa", why:"About 24 million lived there."}]},
   {id:"e4u19-q36", lesson:"e4u19-l11", level:2, q:"Visa records show 200,000 work visas issued last year. Why can’t you say 200,000 workers arrived?", options:[
     {t:"Visas count documents, not people", ok:true, why:"Right. Some people hold several visas and some never travel. Permits and visas are events and documents, not head counts."},
     {t:"Because work visas are secret", why:"Many countries publish visa statistics."},
     {t:"Because visas only cover tourists", why:"Work visas are for workers; the issue is counting documents."},
     {t:"Because 200,000 is a stock, not a flow", why:"Visas issued during a year are a flow measure; the issue is that they count documents."}]},
   /* ---- Lesson 11 (e4u19-l5) ---- */
   {id:"e4u19-q37", lesson:"e4u19-l5", level:1, q:"According to SlaveVoyages, about how many enslaved Africans were put on ships in the transatlantic slave trade (1501–1866)?", options:[
     {t:"About 12.5 million", ok:true, why:"Correct; about 10.7 million survived the crossing."},
     {t:"About 125,000", why:"Far too low; the trade lasted over three centuries."},
     {t:"About 125 million", why:"Far too high; the estimate is about 12.5 million."},
     {t:"No estimates exist", why:"Historians have built detailed estimates from shipping records."}]},
   {id:"e4u19-q38", lesson:"e4u19-l5", level:2, q:"The British Empire’s abolition of slavery took effect in 1834. After that, how did many plantation colonies such as Mauritius, Trinidad and Fiji get workers?", options:[
     {t:"Through indentured labor, especially from India", ok:true, why:"Correct. More than a million Indians went as indentured workers between 1834 and about 1917–1920."},
     {t:"Through guest-worker agreements with Türkiye", why:"Those were West German agreements in the 1960s."},
     {t:"Through the EU’s free movement rules", why:"The EU didn’t exist until the 20th century."},
     {t:"By hiring only local workers", why:"Plantation owners recruited workers from far away."}]},
   {id:"e4u19-q42", lesson:"e4u19-l5", level:1, q:"When did people of the Lapita culture begin settling the islands of Remote Oceania?", options:[
     {t:"About 3,000 years ago", ok:true, why:"Correct, one of the great seafaring migrations in history."},
     {t:"In the 1800s, on steamships", why:"Pacific islands were settled by voyaging canoe thousands of years earlier."},
     {t:"About 300,000 years ago", why:"That is about when *Homo sapiens* appears in the fossil record in Africa."},
     {t:"In 1947", why:"That is the year of Partition in South Asia."}]},
   {id:"e4u19-q70", lesson:"e4u19-l5", level:1, q:"Where were some of the oldest known fossils of *Homo sapiens*, around 300,000 years old, found?", options:[
     {t:"Jebel Irhoud, in Morocco", ok:true, why:"Correct. Our species first appeared in Africa."},
     {t:"Aotearoa New Zealand", why:"People reached Aotearoa only around 1250–1300 CE."},
     {t:"The Americas", why:"People reached the Americas at least 15,000 years ago, much later."},
     {t:"Remote Oceania", why:"Lapita settlers reached Remote Oceania about 3,000 years ago."}]},
   {id:"e4u19-q71", lesson:"e4u19-l5", level:2, q:"What does “blackbirding” refer to?", options:[
     {t:"Recruiting Pacific Islanders by lies or force for plantation work", ok:true, why:"Correct. Recruiters, often using lies or force, took them to work in Queensland and Fiji. Tens of thousands were recruited this way from the 1860s to the early 1900s."},
     {t:"A route of the transatlantic slave trade", why:"The term refers to recruitment in the Pacific, not the Atlantic trade."},
     {t:"West Germany’s guest-worker scheme", why:"That was a 20th-century recruitment program in Europe."},
     {t:"Early voyages by Pacific Islanders that first settled Remote Oceania", why:"Those voyages happened about 3,000 years ago and had nothing to do with forced labor."}]},
   {id:"e4u19-q72", lesson:"e4u19-l5", level:3, q:"The SlaveVoyages estimates count people put on ships and people who survived the crossing. What do they leave out?", options:[
     {t:"People who died during capture and on the march to the coast", ok:true, why:"Right. These deaths happened before the ships sailed. So the full human cost of the trade was larger than the 1.8 million deaths at sea."},
     {t:"Nothing: the figures cover every death in the trade, on land and at sea", why:"They start when people were put on ships. Deaths before that are not in them."},
     {t:"People who survived the crossing", why:"The 10.7 million figure is exactly those who survived."},
     {t:"Ships that sailed after 1501", why:"The estimates cover 1501 to 1866."}]},
   /* ---- Lesson 12 (e4u19-l12) ---- */
   {id:"e4u19-q39", lesson:"e4u19-l12", level:1, q:"Which event in 1947 displaced around 15 million people?", options:[
     {t:"The Partition of British India", ok:true, why:"Correct. People crossed the new borders between India and Pakistan."},
     {t:"The end of West Germany’s guest-worker scheme", why:"That was in 1973 and didn’t displace millions."},
     {t:"The Chinese Exclusion Act", why:"That was a US law of 1882."},
     {t:"The arrival of the Empire Windrush", why:"That ship arrived in 1948 with around a thousand passengers."}]},
   {id:"e4u19-q40", lesson:"e4u19-l12", level:3, q:"Using the middle of each of McKeown’s three ranges for 1846–1940, about what share of long-distance migrants left from Europe?", options:[
     {t:"About a third", ok:true, why:"Right. Europe’s middle figure is about 56.5 million out of about 155 million in all three systems: about 36%."},
     {t:"Almost all of them", why:"That is the traditional story McKeown challenged. Two Asian systems were of similar size."},
     {t:"About a tenth", why:"Europe’s system was similar in size to each of the other two, so it was far more than a tenth."},
     {t:"Exactly half", why:"There were three systems of similar size, so Europe’s share was nearer a third."}]},
   {id:"e4u19-q41", lesson:"e4u19-l12", level:2, q:"Which description of Gulf labor migration is accurate?", options:[
     {t:"From the 1970s, oil wealth drew workers from abroad", ok:true, why:"Correct. They came first mainly from other Arab countries, then increasingly from South and South-East Asia. Today migrants are most residents in several Gulf states."},
     {t:"It began in the 1500s with the slave trade", why:"Modern Gulf labor migration grew from the 1970s oil boom."},
     {t:"Gulf migrants are mostly refugees", why:"Most are workers on contracts."},
     {t:"Migrants are a small minority in every single Gulf state", why:"They are most of the residents in Kuwait, Qatar and the United Arab Emirates."}]},
   {id:"e4u19-q43", lesson:"e4u19-l12", level:3, q:"Someone claims: “Most migrants from sub-Saharan Africa go to Europe.” Which evidence would test this claim best?", options:[
     {t:"The UN’s figure for the share of migrants from sub-Saharan Africa who live in another country of the region", ok:true, why:"Right. It covers all such migrants and shows where they live. In 2024 the share was 64%, which contradicts the claim."},
     {t:"Photos of boats arriving in southern Europe", why:"Photos show some journeys but not how many people go elsewhere. They can’t test “most”."},
     {t:"The number of arrivals in one European country", why:"One country’s arrivals can’t show what share of all migrants from the region go to Europe."},
     {t:"A story about one family’s journey", why:"One story can be true without telling you what most people do."}]},
   {id:"e4u19-q44", lesson:"e4u19-l12", level:2, q:"Which was one of the first modern immigration restrictions based openly on race?", options:[
     {t:"The United States’ Chinese Exclusion Act of 1882", ok:true, why:"Correct. Australia’s Immigration Restriction Act of 1901 is another example."},
     {t:"The 1951 Refugee Convention", why:"That treaty protects refugees; it isn’t a restriction based on race."},
     {t:"The 1967 Protocol", why:"It extended refugee protection worldwide."},
     {t:"The Kampala Convention", why:"It protects internally displaced people in Africa."}]},
   {id:"e4u19-q45", lesson:"e4u19-l12", level:3, q:"Many more Cook Islanders and Niueans live in New Zealand than in their home islands. What helps explain this?", options:[
     {t:"They hold New Zealand citizenship", ok:true, why:"Right. They can live and work there freely. Free movement through citizenship makes migration much easier."},
     {t:"They are refugees under the 1951 Convention", why:"Nothing suggests persecution; this is migration under citizenship rights."},
     {t:"They are stateless", why:"They hold New Zealand citizenship."},
     {t:"Their islands were never settled", why:"The islands were settled by Polynesian voyagers centuries ago."}]}
  ]
});

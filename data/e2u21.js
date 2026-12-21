/* Social Science Primers · International Relations Unit 1 (e2u21) · What International Relations studies */
ICA.addUnit({
  id:"e2u21", track:"e2", n:21, title:"What International Relations studies", icon:"🌐",
  blurb:"Eleven lessons on what International Relations studies and where the field came from. Learn what a state is, what sovereignty and nations mean, how order works with no government above states, and who besides states takes part. Then explain events at three levels and follow the modern system from empires to today. You sort cases, read tables and charts, work out percentages and write short answers along the way.",
  goals:[
    "Say what IR studies, and tell the story of how the field began and what that story leaves out",
    "Say what a state, a nation and sovereignty are, and test a case against the four signs of a state",
    "Explain what anarchy means in IR (no world government, not chaos), how order is kept, and what non-state actors can do",
    "Explain one event at the individual, state and system levels",
    "Tell how today’s world of states grew out of a world of empires, and count the leading powers then and now"
  ],
  read:[
    {book:"eir", where:"“Getting Started”, Chapter 1 “The Making of the Modern World” (Erik Ringmar), Chapter 2 “Diplomacy” (Stephen McGlinchey) and Chapter 3 “One World, Many Actors” (Carmen Gebhard)", note:"Short chapters that move quickly. Each lesson says which part to read and what to look for. The reading is extra: it isn’t counted in a lesson’s time estimate."},
    {book:"ospol", where:"Chapter 14 “International Relations”, sections 14.2 “Understanding the Different Types of Actors in the International System”, 14.3 “Sovereignty and Anarchy” and 14.4 “Using Levels of Analysis to Understand Conflict”", note:"A gentler textbook with many United States examples. The lessons add cases from other regions."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What IR studies ===================== */
  {id:"e2u21-l1", title:"What International Relations studies", minutes:85,
   hook:{q:"Almost every passport in the world has the same size and the same two lines of letters at the bottom of the photo page. Why?", options:["One company prints every passport","Governments agreed on a shared format","A world government requires it","It is a coincidence of design"], answer:1, reveal:"**Governments agreed on a shared format.** They did it through the International Civil Aviation Organization (ICAO), a United Nations agency. That way, any border officer anywhere can read any passport. No world government forced this. States cooperated because all of them gain. Dealings like this between states are what the field of International Relations studies, and this lesson starts there."},
   goals:[
     "Spot international relations in ordinary things such as a passport, a price or a news story",
     "Say what the field of International Relations (IR) studies, and name its big questions",
     "Tell IR from comparative politics, its closest neighbor",
     "Tell an explaining question from a judging (normative) question"
   ],
   learn:[
    {h:"A morning full of international relations", body:[
      {lead:"You don’t have to work at an embassy to take part in international relations. Most people do it before breakfast."},
      "Think about the phone you may be reading this on. Its chips, screen and battery usually come from several countries. They are put together in another country and sold in yet another. Every border those parts crossed had rules: import taxes, safety standards, trade agreements. Governments negotiated those rules with each other.",
      "Or think about a passport. As the opening question showed, its size and layout follow a format that governments agreed through a UN agency.",
      "Prices tell the same story. A war, a drought or a trade dispute far away can raise the price of fuel, bread or rice in your local store a few weeks later. And most days the news brings an international story. It may be a summit, a ceasefire or a climate conference. It may be an election abroad that changes your country’s trade or travel rules.",
      {ex:"Amara, a nurse, wakes up and checks her phone (parts from several countries). She reads that two governments have signed a fishing agreement. On the way to work she buys bread whose price rose after a poor harvest abroad. At lunch she mails a package to her cousin overseas. It will arrive because almost every country belongs to the Universal Postal Union, set up by treaty in 1874. That evening she renews her passport for a family wedding in another country. None of this feels like “politics”. But every step depends on agreements between states.", label:"Example: one ordinary day"},
      {fig:'<svg viewBox="0 0 340 344"><rect class="d-lup" x="8" y="8" width="112" height="52" rx="8" stroke-width="2"/><text x="64" y="39" text-anchor="middle">Phone</text><text x="132" y="29">Parts from many countries,</text><text class="s" x="132" y="47">moved under trade agreements</text><rect class="d-sage" x="8" y="74" width="112" height="52" rx="8" stroke-width="2"/><text x="64" y="105" text-anchor="middle">Passport</text><text x="132" y="95">One shared format,</text><text class="s" x="132" y="113">agreed through a UN agency</text><rect class="d-gold" x="8" y="140" width="112" height="52" rx="8" stroke-width="2"/><text x="64" y="171" text-anchor="middle">Prices</text><text x="132" y="161">World markets: wars, deals</text><text class="s" x="132" y="179">and harvests abroad move them</text><rect class="d-rose" x="8" y="206" width="112" height="52" rx="8" stroke-width="2"/><text x="64" y="237" text-anchor="middle">Post</text><text x="132" y="227">A postal treaty</text><text class="s" x="132" y="245">in force since 1874</text><rect class="d-lup" x="8" y="272" width="112" height="52" rx="8" stroke-width="2"/><text x="64" y="303" text-anchor="middle">News</text><text x="132" y="293">Summits, wars, elections</text><text class="s" x="132" y="311">abroad that change your rules</text><text class="s" x="170" y="340" text-anchor="middle">Each one depends on agreements between states.</text></svg>', alt:"Five boxes down the left side, labeled phone, passport, prices, post and news. Beside each, a note on its international link. Phone: parts moved under trade agreements. Passport: one format agreed through a UN agency. Prices: moved by wars, deals and harvests abroad. Post: a postal treaty in force since 1874. News: news from abroad that changes your own rules.", cap:"International relations in one ordinary morning. The field studies the agreements, conflicts and power behind each of these."},
      {h:"Your turn 1"},
      "Read the short news item below (it is invented). In your notes, write three things: (a) every country it names, (b) one decision a government made, and (c) one way the story could reach someone’s kitchen table. The answer is at the start of the next part.",
      {ex:"A cargo ship carrying rice from Thailand to Senegal is held up for two weeks after a storm closes a port in Sri Lanka. Rice prices in Dakar’s markets rise. Senegal’s government cuts its import tax on rice for three months to keep prices down. Thailand’s exporters ask their government to find other shipping routes.", label:"Your turn 1: the news item"}
    ]},
    {h:"What the field studies", body:[
      "**Answer to Your turn 1.** (a) Thailand, Senegal and Sri Lanka. (b) Senegal’s government cut its import tax on rice. (Thailand’s exporters also asked their own government to act.) (c) Families in Senegal pay more for rice, at least until the tax cut brings prices down. One storm in one country reached markets in another continent.",
      "Textbooks use a small spelling trick. **international relations**, in small letters, means the relations themselves: dealings between states, organizations and people across borders. **International Relations**, with capitals, or **IR** for short, is the academic field that studies them. As the E-IR textbook puts it, IR does not describe events; it tries to understand them.",
      "So [[international-relations|International Relations]] is the study of how states and other actors deal with each other across borders. It asks why they fight, why they cooperate, how they trade, and who wins and loses. One of its main topics is a country’s [[foreign-policy|foreign policy]]. That means the goals its government has toward the outside world, and what it does to reach them.",
      "The field asks big questions that every generation has to answer again:",
      {table:[["Big question","An example"],["Why do wars start, and how do they end?","Why did Europe’s great powers go to war in 1914?"],["Why do states cooperate when no one can force them to?","How did almost every country agree to protect the ozone layer?"],["Who gains from the world economy?","Why do some countries export raw materials while others sell finished goods?"],["Whose rights are protected, and by whom?","When, if ever, may outsiders act inside a state to stop mass killing?"],["How is power shifting?","What happens when a rising country catches up with a leading one?"]]},
      "Over time the field has widened. Early IR looked almost only at war, peace and diplomacy between governments. Today it also studies trade and money, the environment, [[migration]], health, human rights, technology and culture. And it looks at many actors besides states: international organizations, companies, campaign groups, armed groups, cities and individuals. You will meet all of these in this unit.",
      {key:"IR is the study of relations across borders: conflict and cooperation, [[power]] and wealth, rules and rights, between states and many other actors."},
      {h:"Your turn 2"},
      "Each headline below fits one big question from the table. In your notes, write the headline number and the big question it fits best. The answers are at the start of the next part.",
      {ol:[
        "“Ceasefire agreed after three months of border fighting”",
        "“Coffee farmers earn less than 10% of the price of a cup sold abroad, report says”",
        "“Rival powers race to build the fastest computer chips”",
        "“Twenty countries agree to share data on bird flu”"
      ]}
    ]},
    {h:"IR and its neighbors", body:[
      "**Answers to Your turn 2.** (1) Why do wars start, and how do they end? (2) Who gains from the world economy? (3) How is power shifting? (4) Why do states cooperate when no one can force them to? Some headlines touch two questions. For example, a race for chips is also about the world economy. That is normal: the questions overlap.",
      "IR borrows from many other subjects, which is one reason it can feel big at first. History gives it cases. Law gives it treaties and courts. Economics gives it trade and money. Sociology and anthropology give it identity, culture and [[norm|norms]]. Geography gives it territory and resources.",
      "Inside political science, IR’s closest neighbor is **[[comparative-politics|comparative politics]]**. It compares what happens *inside* different countries: elections, parties, courts and the basic laws that set up each government. IR looks mostly at what happens *between* them.",
      "The line is blurry, and that blur is useful. A country’s election can change its foreign policy. A war abroad can change who wins an election at home. Many researchers work on both sides of the line.",
      {table:[["Question","Mostly"],["Why do some democracies have two big parties and others have ten?","Comparative politics"],["Why did these two countries sign a river-sharing treaty?","IR"],["How did a war abroad change who won the election at home?","Both"]]},
      {h:"Your turn 3"},
      "In your notes, label each question **IR** or **comparative politics**, with one reason each. The answers are at the start of the next part.",
      {ol:[
        "Why do women hold more seats in some parliaments than in others?",
        "Why did several Southeast Asian states form a regional organization?",
        "How do the courts of Kenya and South Africa check the power of presidents?",
        "Why do some countries give much more aid to poorer countries than others do?"
      ]}
    ]},
    {h:"Explaining questions and judging questions", body:[
      "**Answers to Your turn 3.** (1) Comparative politics: it compares parliaments inside countries. (2) IR: states working together across borders. (3) Comparative politics: courts and presidents inside two countries. (4) Mostly IR: aid is part of a country’s foreign policy toward other countries. (A researcher might also study the politics at home that drives it, which is where the two fields meet.)",
      "IR asks two kinds of questions, and it helps to keep them apart.",
      {list:[
        "**Explaining** questions ask what happens and why. “Why did these two countries sign a trade deal?” Evidence can test the answer: documents, data, interviews.",
        "**Judging** questions, also called **normative** questions, ask what *should* happen. “Is it right to put economic sanctions on a country whose people are already poor?” The answer depends on values as well as evidence."
      ]},
      "Both kinds belong in IR. Good analysis says clearly which kind of question it is answering. Trouble starts when a judgment is dressed up as a fact (“sanctions never work, so they are wrong”). Here a factual claim and a value claim are mixed in one sentence.",
      {ex:"Headline: “Country A stops buying gas from Country B.”\n\nExplaining question: Why did Country A stop buying gas from B now, and not five years ago? (Evidence: government statements, trade data, events between the two.)\n\nJudging question: Should Country A have stopped, if it means higher heating bills for poor families? (Values: safety, fairness, loyalty to allies, the cost to ordinary people.)", label:"Example: two questions about one headline"},
      {tip:"A quick test for any IR claim: is it telling me **what is**? If so, can I check the evidence? Or is it telling me **what ought to be**? If so, what values is it based on?"}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["IR is only about wars.","War and peace matter, but IR also studies trade, health, climate, migration, rights and technology."],["IR is only about governments.","States are central. But companies, organizations, campaign groups, cities and individuals also act across borders."],["IR predicts the news.","IR explains patterns and offers tools for thinking. Like most social sciences, it is weak at forecasting single events."],["IR is just opinions about foreign policy.","IR uses evidence: archives, data, interviews and careful comparison. It also has judging debates, which it labels as such."]]}
    ]},
    {h:"What this unit covers", body:[
      "IR gives you a set of questions to ask whenever the wider world touches your life. Who made this rule? Why did these governments agree, or fail to agree? Who gains and who pays? Whose voices are missing from the story?",
      "The rest of this unit builds the basic toolkit, one idea per lesson:",
      {ol:[
        "Where the field came from, and who its usual story leaves out",
        "What a state is ({{the-state}})",
        "Sovereignty, and the story of 1648 ({{sovereignty}})",
        "Nations, nationalism and self-determination",
        "Anarchy: order without a world government ({{anarchy-ir}})",
        "The many actors besides states ({{non-state-actors}})",
        "Levels of analysis: three ways to explain one event ({{levels-of-analysis}})",
        "Three lessons of history, from empires to today ({{modern-international-system}})"
      ]},
      "Unit 22 then adds the big theories. Unit 23 covers organizations, law and the world economy. Unit 24 covers war, peace and shared problems."
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["international-relations","foreign-policy","comparative-politics"]}
    ]}
   ],
   try:[
    {id:"e2u21-l1-x1", after:0, type:"sort", q:"Does each situation cross borders (an international relations matter), or does it stay within one country?", buckets:["Crosses borders","Stays within one country"], items:[
      {t:"Two countries agree how to share the water of a river that flows through both.", b:0, why:"Two governments negotiating over a shared resource is a classic international relations matter."},
      {t:"A town council changes its bus schedule.", b:1, why:"One local authority decides a local service. No other country is involved."},
      {t:"A phone maker buys chips from three countries and assembles them in a fourth.", b:0, why:"A company moves goods across several borders under trade rules. It is a business, but it is also international."},
      {t:"A national parliament moves the start of the school year by a week.", b:1, why:"A domestic decision about a domestic institution. Nothing here involves another country."},
      {t:"A new virus spreads from one country to dozens of others within weeks.", b:0, why:"Disease that crosses borders raises questions about cooperation, travel rules and world health bodies."},
      {t:"A government puts a tax on steel imported from abroad.", b:0, why:"The decision is made at home, but it targets goods from other countries and can start a trade dispute. That makes it international."}
    ]},
    {id:"e2u21-l1-x3", after:0, type:"match", q:"Match each everyday thing to the international link behind it.", pairs:[
      ["A passport any border officer can read","A shared format agreed through a UN aviation agency (ICAO)","Governments agreed common passport standards so travel documents work everywhere."],
      ["A package mailed overseas","A postal treaty dating from 1874 (the Universal Postal Union)","The UPU lets mail move between almost all countries under shared rules."],
      ["A phone in your pocket","Parts made in several countries, traded under agreements","Global supply chains depend on trade rules between states."],
      ["Bread costing more after a harvest fails abroad","World markets for grain","A shortage in one exporting region can push up prices far away."]
    ]},
    {id:"e2u21-l1-x2", after:1, type:"mcq", q:"Kenji writes: “I want to study International Relations so I can find out what happened at yesterday’s summit.” Which reply best describes the field?", options:[
      {t:"IR is less about reporting events and more about explaining them.", ok:true, why:"Right. IR asks why the summit happened, why states agreed or didn’t, and who gains. As the E-IR textbook puts it, IR doesn’t describe events; it seeks to understand them. Journalism reports; IR explains patterns."},
      {t:"That’s exactly it: IR is the study of the latest international news.", why:"News is raw material for IR, but the field is about explaining patterns and causes, not keeping up with headlines."},
      {t:"IR only studies events before 1945, so yesterday’s summit isn’t part of it.", why:"IR studies the past and the present. Recent events are very much part of it."},
      {t:"IR is the training course for diplomats, so only diplomats need to know about summits.", why:"Diplomats may study IR, but IR is an academic field for anyone who wants to understand world politics."}
    ]},
    {id:"e2u21-l1-x9", after:2, type:"sort", q:"Is each research question mostly about **IR** (between countries) or mostly about **comparative politics** (inside countries, compared)?", buckets:["Mostly IR","Mostly comparative politics"], items:[
      {t:"Why do some countries have presidents and others prime ministers?", b:1, why:"It compares how governments are organized inside countries."},
      {t:"Why did three neighboring states sign a treaty to share electricity?", b:0, why:"States making an agreement across borders is IR’s main territory."},
      {t:"Why is voter turnout higher in some democracies than in others?", b:1, why:"Turnout happens inside each country; comparing it across countries is comparative politics."},
      {t:"Why do small states often join regional organizations?", b:0, why:"Joining an organization of states is about relations between states."},
      {t:"How did one country’s new tariffs change its trade with its neighbors?", b:0, why:"Trade between countries, and how one state’s choices affect others, is IR."},
      {t:"How do the courts of Brazil and India protect free speech?", b:1, why:"It compares institutions inside two countries."}
    ]},
    {id:"e2u21-l1-x7", after:3, type:"mcq", q:"Which question is a **normative** (judging) question rather than an explaining one?", options:[
      {t:"Should rich countries cancel the debts of the poorest countries?", ok:true, why:"Right. “Should” asks what ought to happen, which depends on values as well as evidence."},
      {t:"Why did trade between these two countries double after their agreement?", why:"This asks for an explanation of what happened, which evidence can test."},
      {t:"How many countries attended the conference?", why:"This is a factual question with a checkable answer."},
      {t:"Which countries voted for the resolution, and what did they have in common?", why:"This asks for a description and an explanation of a pattern, not a judgment."}
    ]},
    {id:"e2u21-l1-x8", after:4, type:"explain", q:"Choose an ordinary cup of coffee. Explain how it connects to international relations, and what questions the field of IR would ask about it.", size:"3–5 sentences", model:"The beans may be grown in one country, roasted in another and sold in a third. Every border they cross has rules, such as import taxes, safety standards and trade agreements, that governments negotiated. The price can rise after a drought, a war or a trade dispute far away. IR, the field, asks questions about this: who made these rules, why governments agreed or failed to agree, and who gains and who pays along the way. The actors include states, but also companies, organizations and campaign groups.", points:["Traces the coffee across more than one border", "Names rules made between governments, such as taxes or trade agreements", "Shows how distant events can change the price", "Asks an IR question, such as who made the rules or who gains and who pays"]}
   ],
   apply:{
    intro:"Start noticing international relations around you. Nothing here needs an account or costs money. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"One news story, all its links", how:[
       "Open any news source you trust and find one story that involves more than one country.",
       "Write the headline in your own words.",
       "List who is involved: governments, organizations, companies and people.",
       "Write one way the story could affect ordinary people somewhere."
     ], write:"The story… Who is involved… How it might affect everyday life…"},
     {t:"Ask an explaining question and a judging question", how:[
       "Using the same story, write one question that asks *why* something happened (an explaining question).",
       "Then write one question that asks what *should* happen (a judging question).",
       "Note what kind of evidence would help with the first, and what values the second depends on."
     ], write:"Explaining question… Evidence that would help… Judging question… Values it depends on…"},
     {t:"IR or comparative politics?", how:[
       "Look at the main page of a news site.",
       "Find two headlines about politics inside one country and two about relations between countries.",
       "For one headline of each kind, write a question that IR or comparative politics would ask about it."
     ], write:"Inside-country headline… question… Between-countries headline… question…"}
    ],
    proof:"Notes on one international news story and its actors. A pair of questions about it: one that explains, one that judges. Two headlines sorted into IR and comparative politics, each with a research question."
   },
   read:[
    {book:"eir", where:"“Getting Started” (the book’s opening section, before Chapter 1)", note:"Read it after this lesson. As you read, look for: how the book separates “international relations” from “International Relations”, and its advice on reading sources critically."},
    {book:"ospol", where:"Chapter 14 “International Relations”, Introduction", note:"A short, gentle opening to the chapter, for a second explanation of what the field covers."}
   ]
  },
  /* ===================== LESSON 2 · Where the field came from ===================== */
  {id:"e2u21-l6", title:"Where the field came from, and who its story leaves out", minutes:90,
   hook:{q:"The word “international” is younger than you might think. Roughly when was it invented?", options:["In ancient Rome","In the 1300s","In the 1780s","In 1945, with the United Nations"], answer:2, reveal:"**In the 1780s.** The English philosopher Jeremy Bentham coined “international” in a book written in 1780 and published in 1789. He needed a word for law *between* nations. People had been thinking about war, trade and diplomacy between political communities for thousands of years; they just used other words. This lesson tells the usual story of how the field began, and then what that story leaves out."},
   goals:[
     "Tell the standard story of IR’s founding at Aberystwyth in 1919, and say what was new then",
     "Describe the early field’s hope and E. H. Carr’s attack on it",
     "Name older traditions of thought about world politics from several regions",
     "Explain how race and gender were left out of the field’s usual history, and what Global IR asks for"
   ],
   learn:[
    {h:"The standard story: Aberystwyth, 1919", body:[
      {lead:"Most IR textbooks say the field was born in a small seaside town in Wales, right after a terrible war."},
      "The First World War (1914–1918) killed millions of soldiers and civilians. Afterward, many people wanted to understand war so they could prevent it.",
      "In 1918 David Davies, a wealthy Welsh politician, and his sisters Gwendoline and Margaret gave £20,000 to the University College of Wales in Aberystwyth. They gave it in memory of the university’s students who had died in the war. The money was to fund the study of law, politics, ethics and economics, and the problems raised by the new League of Nations.",
      "The gift created the **Woodrow Wilson Chair of International Politics**. (A *chair* here means a senior professor’s post.) It was named after the United States president who had supported the League. In 1919 the university founded a Department of International Politics. It says this was the first of its kind in the world. Its first professor was the historian Alfred Zimmern.",
      {ex:"Aberystwyth’s own history pages date the founding to 1919. They call it the first department of its kind and name Alfred Zimmern as the first Woodrow Wilson Professor. So when you read “IR was founded in 1919”, it means this: the first university department and chair with that name. It does not mean the first thinking about world politics.", label:"What the date really means"},
      {h:"Your turn 1"},
      "In your notes, answer in one sentence each: (a) What exactly was new in 1919? (b) Name one thing that was *not* new then. The answers are at the start of the next part."
    ]},
    {h:"A hopeful field and its first critic", body:[
      "**Answers to Your turn 1.** (a) A university department and a professor’s chair devoted to international politics, the first of their kind. (b) Thinking about war, diplomacy and relations between peoples was not new. Even the word “international” dates from the 1780s, and the next part shows much older examples.",
      "Similar institutes, chairs and journals soon followed in Britain, the United States and elsewhere. Because of its origin, the early field had a strong hope built in. Many of its founders hoped that knowledge, international law and organizations such as the League could make war less likely.",
      "In 1936 the historian E. H. Carr became the fourth holder of the Wilson chair. In his book *The Twenty Years’ Crisis* (1939), written as Europe slid toward a second war, he attacked that hope as naive. In his view, it ignored power: strong states shape the rules to suit themselves, and talk of harmony often hides their interests.",
      "Textbooks often call this argument between hope (sometimes labeled “idealism”) and “realism” the field’s **first great debate**. You will meet realism properly in Unit 22 ({{realism}}). Some historians of the field add a warning. The early writers were more varied than the label “idealist” suggests. And the “debate” was partly a story told later to give the field a neat shape.",
      {table:[["Question","Early hopeful view (1920s)","Carr’s view (1939)"],["What causes war?","Ignorance, secret deals, the lack of shared rules","Clashing interests and shifts in power"],["What can prevent it?","Law, open diplomacy, the League","Facing the facts of power and making deals that fit them"],["Main weakness, according to critics","Ignores power","Can make injustice look natural"]]},
      {h:"Your turn 2"},
      "Read the two invented quotes. In your notes, write which view each one is closer to (the early hopeful view or Carr’s), and one phrase that shows it. The answers are at the start of the next part.",
      {ol:[
        "“If every nation brings its quarrels to a shared court, war will become as old-fashioned as dueling.”",
        "“The great powers praise the League’s rules only because those rules protect what they already hold.”"
      ]}
    ]},
    {h:"Older and wider roots", body:[
      "**Answers to Your turn 2.** (1) The early hopeful view: “a shared court” would make war “old-fashioned”, so law and institutions are the cure. (2) Carr’s view: “only because those rules protect what they already hold” says the rules serve the powerful. That is his point about power and interests.",
      "The 1919 story is true as far as it goes. But many scholars argue it misleads. People were thinking carefully about relations between political communities long before 1919, in many parts of the world:",
      {list:[
        "**The Amarna letters** (14th century BCE) are clay tablets of diplomatic letters between Egypt’s pharaohs and rulers in Babylon, Mitanni, Hatti and elsewhere. They deal with gifts, marriages, alliances and rank. They show that diplomacy is an old human practice.",
        "**Thucydides** was a Greek historian of the 5th century BCE. He wrote a history of the war between Athens and Sparta that IR scholars still argue about today.",
        "**The *Arthashastra*** is an ancient Indian book on statecraft (how to run a state). It is traditionally linked to Kautilya, and scholars debate when it was written. It analyzes alliances, rivals and spies in a cool, practical way."
      ]}
    ]},
    {h:"Later roots, on one timeline", body:[
      "Later thinkers carried this work on:",
      {list:[
        "**Ibn Khaldun**, a North African scholar, wrote the *Muqaddimah* (1377). It offers a theory of how dynasties and empires rise and fall, and many historians and social scientists still read it.",
        "**Chinese thinkers** wrote about order between rulers for centuries. East Asian states also ran a long-lasting system of relations centered on the Chinese court (Lesson 9 returns to it)."
      ]},
      "The timeline that follows puts these roots in order. It also marks some later moments: Bentham’s new word from the opening question, the *Journal of Race Development* (the next part explains it), the Aberystwyth department and Carr’s book.",
      {fig:'<svg viewBox="0 0 340 392"><path class="d-ink" d="M60 20 L60 372" stroke-width="2"/><circle class="d-gold" cx="60" cy="30" r="8" stroke-width="2"/><text x="80" y="27">Amarna letters</text><text class="s" x="80" y="43">14th century BCE · Egypt</text><circle class="d-gold" cx="60" cy="74" r="8" stroke-width="2"/><text x="80" y="71">Thucydides</text><text class="s" x="80" y="87">5th century BCE · Greece</text><circle class="d-gold" cx="60" cy="118" r="8" stroke-width="2"/><text x="80" y="115">Arthashastra</text><text class="s" x="80" y="131">ancient India · date debated</text><circle class="d-gold" cx="60" cy="162" r="8" stroke-width="2"/><text x="80" y="159">Ibn Khaldun’s Muqaddimah</text><text class="s" x="80" y="175">1377 · North Africa</text><circle class="d-sage" cx="60" cy="206" r="8" stroke-width="2"/><text x="80" y="203">Bentham coins “international”</text><text class="s" x="80" y="219">written 1780, published 1789</text><circle class="d-rose" cx="60" cy="250" r="8" stroke-width="2"/><text x="80" y="247">Journal of Race Development</text><text class="s" x="80" y="263">1910 · United States</text><circle class="d-lup" cx="60" cy="294" r="8" stroke-width="2"/><text x="80" y="291">Aberystwyth department</text><text class="s" x="80" y="307">1919 · the usual starting point</text><circle class="d-lup" cx="60" cy="338" r="8" stroke-width="2"/><text x="80" y="335">Carr’s Twenty Years’ Crisis</text><text class="s" x="80" y="351">1939 · the first great debate</text><text class="s" x="170" y="386" text-anchor="middle">Not to scale: the top four span about 3,000 years.</text></svg>', alt:"A vertical timeline with eight dots. From the top: the Amarna letters, 14th century BCE, Egypt. Thucydides, 5th century BCE, Greece. The Arthashastra, ancient India, date debated. Ibn Khaldun’s Muqaddimah, 1377, North Africa. Bentham coins the word international, written 1780 and published 1789. The Journal of Race Development, 1910, United States. The Aberystwyth department, 1919, the usual starting point. Carr’s Twenty Years’ Crisis, 1939, the first great debate. A note says the timeline is not to scale: the top four span about 3,000 years.", cap:"Thinking about world politics is thousands of years old. The 1919 department is one starting point among several."}
    ]},
    {h:"What the story leaves out: race", body:[
      "The founding story also hides some of the field’s early concerns. In 1900 the African American scholar W. E. B. Du Bois wrote a line he later made famous in *The Souls of Black Folk* (1903): “The problem of the twentieth century is the problem of the color-line.” He meant a global problem: how lighter-skinned peoples ruled darker-skinned peoples in Asia, Africa, the Americas and the islands. That is a claim about world politics.",
      "The historian Robert Vitalis wrote *White World Order, Black Power Politics* (2015). He argues that much early American writing on world politics was about empire and so-called “race development”. One of its journals, the *Journal of Race Development* (founded 1910), was renamed the *Journal of International Relations* in 1919. In 1922 it was merged into the new journal *Foreign Affairs*, still one of the best-known magazines on world politics.",
      "Scholars at Howard University in Washington challenged that racial thinking. Among them were Alain Locke, Rayford Logan, Ralph Bunche and Merze Tate. Bunche later worked for the UN and won the 1950 Nobel Peace Prize for his work as a mediator. Yet, Vitalis shows, the Howard scholars were long left out of the field’s history of itself.",
      {key:"The usual story starts in 1919 and leaves out the field’s early interest in empire and race, and the scholars who challenged it."}
    ]},
    {h:"What the story leaves out: women and gender", body:[
      "Histories of the field also tended to leave out women. Merze Tate, one of the Howard group, earned a doctorate in government and international relations from Harvard’s Radcliffe College in 1941. She wrote on disarmament and on empire in the Pacific, at a time when very few women of any background taught IR.",
      "In 1989 the political scientist Cynthia Enloe asked a simple question in *Bananas, Beaches and Bases*: **“Where are the women?”** She looked where the field rarely looked. She studied workers on banana farms and women near military bases. She also studied diplomats’ wives, and tourists and the people who serve them. Her argument is that world politics depends on this everyday work, and on ideas about what men and women should do.",
      {ex:"A trade deal opens a new clothing factory zone for exports.\n\nA usual IR account: which governments signed the deal, and which industries gained.\n\nEnloe’s question adds: most of the workers are young women. Who hired them, at what wages, and why were women seen as the “right” workers? What happens to their families? The deal looks different once these people are in the picture.", label:"Example: asking “Where are the women?”"},
      "Feminist IR, which grew from questions like Enloe’s, is one of the approaches you will meet in Unit 22 ({{feminism-ir}}).",
      {h:"Your turn 3"},
      "The claim: “The usual story of IR’s founding leaves important things out.” In your notes, write (a) two pieces of evidence from this lesson that support the claim, and (b) one thing the usual story gets right. The model answer is at the start of the next part."
    ]},
    {h:"Global IR, and a fair verdict on 1919", body:[
      "**Answer to Your turn 3 (a model).** (a) Any two of these. Diplomacy is thousands of years old (the Amarna letters). Thinkers in Greece, India, North Africa and China wrote about relations between rulers. The early American field was closely tied to empire and race (Vitalis). The Howard scholars and women such as Merze Tate were left out of the field’s history. (b) It gets the date and place of the first university department right: Aberystwyth, 1919.",
      "In a 2011 article, the scholars Benjamin de Carvalho, Halvard Leira and John M. Hobson called 1919 (and 1648, which you will meet in Lesson 4) the field’s “big bang” myths. In their view, these are neat origin stories that hide a longer, messier and more global past. Told mostly from Europe and North America, such stories are what critics call a [[eurocentrism|Eurocentric]] view.",
      "A growing movement called **Global IR** answers this ({{global-ir}}, Unit 22). In a 2014 speech to a large group of IR scholars, Amitav Acharya made the case. He asked the field to take ideas and histories from every region seriously: Asia, Africa, Latin America, the Middle East and the Pacific.",
      {warn:"Avoid two opposite mistakes. One is thinking IR began in 1919 because no one thought about world politics before. The other is thinking that, because people thought about it before, the 1919 founding doesn’t matter. A university field with departments, journals and debates *did* take shape after 1919. The thinking it drew on is much older and wider."},
      {table:[["Misconception","Closer to the truth"],["IR began in 1919.","The university field took shape then. Thinking about world politics is thousands of years old and found in many cultures."],["The early field was only about peace.","Much of it was also about running empires, and some of it was shaped by ideas of race."],["Calling 1919 a myth means it’s false.","The facts are right; the “myth” is the idea that everything began there."]]},
      {terms:["international-relations"]}
    ]}
   ],
   try:[
    {id:"e2u21-l1-x4", after:0, type:"mcq", q:"Which statement about the founding of IR at Aberystwyth is accurate?", options:[
      {t:"In 1919 a department and chair were founded, funded by the Davies family.", ok:true, why:"Correct. The University College of Wales founded a Department of International Politics and the Woodrow Wilson Chair, in memory of students killed in the First World War. The Davies family’s gift (1918) created the chair; the department was founded in 1919, with Alfred Zimmern as its first professor."},
      {t:"It was founded in 1945 to train staff for the new United Nations.", why:"The date and the reason are wrong. It came after the First World War, linked to hopes for the League of Nations, not the UN."},
      {t:"Woodrow Wilson founded it personally and taught its first classes.", why:"It was *named* after Wilson, who championed the League of Nations. The Davies family funded it and Alfred Zimmern was its first professor."},
      {t:"It was the first time anyone had written about how political communities relate to each other.", why:"That thinking is thousands of years older. Examples are the Amarna letters, Thucydides, the Arthashastra and Ibn Khaldun. 1919 marks the first university department of its kind."}
    ]},
    {id:"e2u21-l6-x1", after:1, type:"mcq", q:"What was E. H. Carr’s main criticism of the early, hopeful field in *The Twenty Years’ Crisis* (1939)?", options:[
      {t:"It ignored power: strong states shape the rules to suit their own interests.", ok:true, why:"Right. Carr argued that talk of shared harmony often hid the interests of the powerful, and that plans for peace had to take power into account."},
      {t:"It paid too much attention to military power and too little to law.", why:"That is close to the opposite of Carr’s view. He thought the early field leaned too heavily on law and too little on power."},
      {t:"It was founded in the wrong country.", why:"Carr held the Aberystwyth chair himself. His criticism was about ideas, not location."},
      {t:"It studied empires instead of nation-states.", why:"Carr’s attack was on hopes that law and the League could prevent war, not on the field’s choice of topics."}
    ]},
    {id:"e2u21-l1-x5", after:4, type:"order", q:"Put these moments in the history of thinking about world politics in time order, earliest first.", items:[
      {t:"Diplomatic letters between Egypt and other kingdoms (the Amarna letters)", why:"14th century BCE: the oldest item here, showing diplomacy between kingdoms is ancient."},
      {t:"Thucydides writes his history of the war between Athens and Sparta", why:"5th century BCE, about a thousand years after the Amarna letters."},
      {t:"Ibn Khaldun writes the *Muqaddimah* on the rise and fall of dynasties", why:"1377 CE."},
      {t:"Jeremy Bentham coins the word “international”", why:"Written 1780, published 1789."},
      {t:"The *Journal of Race Development* is founded in the United States", why:"1910. It was renamed the *Journal of International Relations* in 1919."},
      {t:"Aberystwyth founds the first Department of International Politics", why:"1919, the date in the standard founding story."}
    ]},
    {id:"e2u21-l6-x2", after:4, type:"mcq", q:"What does Robert Vitalis’s research on the early American field show?", options:[
      {t:"It was often about empire and race, and Black critics were later left out of its history.", ok:true, why:"Right. Much early work was about empire and “race development”, and the Black scholars who challenged this were later left out. Vitalis traces the *Journal of Race Development* becoming the *Journal of International Relations* and then part of *Foreign Affairs*, and shows how the Howard University scholars were written out."},
      {t:"The field began in the United States in 1910, not in Wales in 1919.", why:"Vitalis doesn’t move the date. He shows what the early field was concerned with, and who was left out of its history."},
      {t:"Early IR scholars paid no attention to race at all.", why:"The opposite: race and empire were central concerns of much early work."},
      {t:"The Howard scholars agreed with the idea of “race development” and helped to spread it widely.", why:"They challenged it. That is why Vitalis argues their exclusion from the field’s history matters."}
    ]},
    {id:"e2u21-l6-x3", after:5, type:"mcq", q:"A report on a new military base abroad lists the two governments, the treaty and the cost. Which question would Cynthia Enloe most likely add?", options:[
      {t:"How does the base shape the lives of women who live and work around it?", ok:true, why:"Right. Her question “Where are the women?” looks at the everyday lives and work that keep international politics going, which official reports often leave out."},
      {t:"Which of the two governments has the larger army?", why:"That is a question about military power. Enloe asks who is missing from the usual picture."},
      {t:"How many votes did the treaty get in each parliament?", why:"That is a useful question, but it stays with officials. Enloe looks beyond them."},
      {t:"Should the base be closed?", why:"That is a judging question. Enloe’s question first asks who is affected and how, which is an explaining question."}
    ]},
    {id:"e2u21-l1-x6", after:6, type:"spot", q:"Tomás wrote this paragraph for a study group. Tap each claim that is **inaccurate or misleading**.", ask:"inaccurate or misleading", parts:[
      {t:"The first university department of international politics was founded at Aberystwyth in 1919.", flag:false, why:"Accurate: the university founded the department in 1919."},
      " ",
      {t:"Before then, nobody had thought seriously about relations between peoples.", flag:true, why:"Misleading. Diplomacy and thinking about war, alliances and empires go back thousands of years, in Egypt, Greece, India, China, North Africa and elsewhere."},
      " ",
      {t:"The chair was funded by the Davies family in memory of students who died in the First World War.", flag:false, why:"Accurate: that is how the gift was described when it was made."},
      " Today ",
      {t:"IR draws on history, law, economics and sociology.", flag:false, why:"Accurate: IR is strongly interdisciplinary."},
      " But ",
      {t:"it still only studies wars between governments.", flag:true, why:"Inaccurate. IR also studies trade, climate, health, migration and rights, and many non-state actors."},
      " Some scholars argue ",
      {t:"the field’s origin story leaves out early work on empire and race, and non-Western traditions.", flag:false, why:"Accurate: this is the critique made by scholars such as Robert Vitalis and the Global IR movement."}
    ]},
    {id:"e2u21-l6-x4", after:6, type:"explain", q:"Choose any international agreement you know of, or invent one (a trade deal, a fishing agreement, a peace deal). Explain what the usual account would focus on, and what asking “Where are the women?” would add.", size:"3–5 sentences", hint:"Think about who does the everyday work the agreement depends on, and who is affected by it.", model:"Take a fishing agreement between two countries. The usual account would focus on the two governments, the size of the catch each may take and the officials who negotiated it. Asking “Where are the women?” turns attention to the people who clean, sell and process the fish, many of whom may be women, and to the families who depend on the catch. It asks whether they were consulted and how the agreement changes their work and income. The agreement then looks less like a deal between two governments and more like something that reaches into many households.", points:["Names an agreement and what the usual account focuses on", "Identifies people, such as women workers or families, that the usual account leaves out", "Explains how the agreement affects them", "Says how the picture of the agreement changes as a result"]}
   ],
   apply:{
    intro:"Look at how the field tells its own history. Everything here is free and needs no account.",
    tasks:[
     {t:"Check a founding story", how:[
       "Find the “About us” or history page of a university department that teaches IR.",
       "Note the founding date and the people it names.",
       "Then note one thing the page leaves out that this lesson mentioned, such as older thinkers, women scholars or the field’s ties to empire."
     ], write:"Department… Founding date and people… What it leaves out…"},
     {t:"An older text, in its own words", how:[
       "Choose one of the older sources from this lesson: the Amarna letters, Thucydides, the Arthashastra or Ibn Khaldun.",
       "Find a short passage from it in a free translation or encyclopedia.",
       "Write one sentence on what it says about relations between rulers, and one on whether it still sounds relevant today."
     ], write:"Source… What the passage says… Is it still relevant, and why…"},
     {t:"Where are the women in today’s news?", how:[
       "Choose one international news story from this week.",
       "List the people the story names, and how many are women.",
       "Write one question about people the story leaves out, in the spirit of Enloe’s question."
     ], write:"The story… People named… My question about who is missing…"}
    ],
    proof:"Notes on one department’s founding story and what it leaves out. A passage from an older source, with your comment. One news story with a question about who is missing."
   },
   read:[
    {book:"eir", where:"“Getting Started” (the book’s opening section, before Chapter 1)", note:"If you haven’t read it yet, read it now. As you read, ask: whose history of the field does it tell, and who might tell it differently?"}
   ]
  },
  /* ===================== LESSON 3 · What makes a state ===================== */
  {id:"e2u21-l2", title:"What makes a state", minutes:85,
   hook:{q:"A 1933 treaty, the Montevideo Convention, is the most quoted legal definition of a state. Does it say a state needs other states to recognize it before it exists?", options:["Yes, at least one other state must recognize it","Yes, most states in the world must recognize it","No: it says a state’s political existence is independent of recognition","It says only UN membership counts"], answer:2, reveal:"**No.** Article 3 of the Montevideo Convention says “the political existence of the state is independent of recognition by the other states”. In practice, though, a state that almost nobody recognizes struggles to trade, travel or join organizations. So scholars still argue about how much recognition matters. (The UN didn’t exist yet in 1933.) This lesson looks at what a state is and how it is accepted by others."},
   goals:[
     "Tell a state from a government and a country",
     "Apply the four Montevideo criteria to a case",
     "Explain two views on whether others must accept a state, using the case of Manchukuo",
     "Describe how a state joins the United Nations, and why some cases stay contested"
   ],
   learn:[
    {h:"State, government and country", body:[
      {lead:"Picture a map. Draw a line around a piece of land and add the people who live there. Add an organization that makes and enforces rules for them. Then add other countries willing to deal with that organization. You have just sketched a state."},
      "In IR a [[state]] is a political organization with a permanent population, a defined territory and a government that has [[authority]] over them. It deals with other states as an independent equal. In IR, “state” and “country” mean the same thing. (In federations such as Brazil, India or Nigeria, “state” also names a region inside the country. IR doesn’t mean that.)",
      "A state is not the same as its government. The **government** is the group of people in charge at a given moment: a president, a prime minister, ministers. Governments come and go after elections, coups or revolutions. The state carries on. That is why a treaty a country signed fifty years ago still binds it today, even though everyone who signed it has left office.",
      {table:[["Word","What it means","Example"],["State","The lasting political organization: territory, people, government, independence","The state signs a treaty"],["Government","The people running the state right now","A new government is elected"],["Country","Everyday word, usually the same as state","“Which country are you from?”"],["Nation","A people who see themselves as one community (Lesson 5)","A nation may live in several states"]]},
      {h:"Your turn 1"},
      "A country took a loan from a foreign bank in 2015. In 2020 there was a coup, and in 2024 an election brought in another new government. The loan is due in 2026. In your notes, answer: who must repay it, and why? The answer is at the start of the next part."
    ]},
    {h:"The Montevideo criteria", body:[
      "**Answer to Your turn 1.** The state must repay it. The loan was taken by the state, not by the people in power in 2015. Governments changed twice, but the state, with its debts and treaties, continued.",
      "The most quoted legal checklist comes from the **Montevideo Convention on the Rights and Duties of States**. States of the Americas signed it in Montevideo, Uruguay, on December 26, 1933. Its Article 1 says a state “should possess the following qualifications”:",
      {ol:[
        "**A permanent population.** People who live there long-term. There’s no minimum size: some states have only a few thousand people.",
        "**A defined territory.** Land the state controls. Its borders don’t all have to be agreed. Many states have border disputes and are still states.",
        "**Government.** An authority that actually runs things: keeps order, makes laws, provides some services.",
        "**Capacity to enter into relations with the other states.** In practice this means independence. The state can make its own treaties and deals, rather than having another state do it for it."
      ]},
      "These are known as the [[montevideo-criteria|Montevideo criteria]]. Only countries in the Americas signed the convention. But lawyers worldwide quote its first article as a fair statement of what a state is in international law.",
      {fig:'<svg viewBox="0 0 340 334"><rect class="d-panel" x="6" y="6" width="328" height="210" rx="12" stroke-width="1.5"/><text x="170" y="30" text-anchor="middle">Montevideo Convention, Article 1</text><rect class="d-lup" x="18" y="44" width="146" height="74" rx="8" stroke-width="2"/><text x="91" y="72" text-anchor="middle">Permanent</text><text x="91" y="90" text-anchor="middle">population</text><rect class="d-sage" x="176" y="44" width="146" height="74" rx="8" stroke-width="2"/><text x="249" y="72" text-anchor="middle">Defined</text><text x="249" y="90" text-anchor="middle">territory</text><rect class="d-gold" x="18" y="128" width="146" height="74" rx="8" stroke-width="2"/><text x="91" y="170" text-anchor="middle">Government</text><rect class="d-rose" x="176" y="128" width="146" height="74" rx="8" stroke-width="2"/><text x="249" y="156" text-anchor="middle">Capacity to deal</text><text x="249" y="174" text-anchor="middle">with other states</text><rect class="d-soft" x="6" y="230" width="328" height="96" rx="12" stroke-width="1.5" stroke-dasharray="5 4"/><text x="170" y="254" text-anchor="middle">Recognition by other states?</text><text class="s" x="170" y="276" text-anchor="middle">Declaratory view: not required (Article 3)</text><text class="s" x="170" y="296" text-anchor="middle">Constitutive view: recognition makes the state</text><text class="s" x="170" y="316" text-anchor="middle">In practice: it decides who will deal with you</text></svg>', alt:"Four boxes inside a panel labeled Montevideo Convention, Article 1: permanent population, defined territory, government, and capacity to deal with other states. Below, a dashed box asks: recognition by other states? The declaratory view says it is not required (Article 3). The constitutive view says recognition makes the state. In practice, it decides who will deal with you.", cap:"The four Montevideo criteria, and the debate about recognition just outside them."},
      {tip:"Notice what is **not** on the list: democracy, wealth, size, a particular religion or UN membership. A tiny, poor or authoritarian state is still a state."},
      {h:"Your turn 2"},
      "Check two invented places against the four criteria. In your notes, write **yes**, **no** or **unclear** for each criterion, and say whether the place looks like a state. The answers are at the start of the next part.",
      {ex:"Port Selin: an island with 4,000 people. It has its own elected council, courts and police. It signs its own fishing and trade deals with its neighbors.\n\nVaros: a region with 2 million people and clear borders. It has a local government, but a neighboring state’s army runs its security, and that state appoints its “foreign minister”.", label:"Your turn 2: the two cases"}
    ]},
    {h:"Recognition: does a state need others to say yes?", body:[
      "**Answers to Your turn 2.** Port Selin: population yes (there is no minimum size), territory yes, government yes, capacity yes. It looks like a state. Varos: population yes, territory yes, government unclear (it has one, but key powers are held by outsiders), capacity no: another state runs its foreign relations. Varos fails the test of real independence.",
      "[[recognition-of-states|Recognition]] is when one state formally accepts another as a state. Usually it says so publicly, then exchanges ambassadors or signs treaties. It works a bit like being accepted by your neighbors. You can live in your house without their approval, but life is much harder if none of them will talk to you.",
      "Two classic views compete:",
      {list:[
        "The **declaratory view** says a state exists as soon as it meets the criteria. Recognition only *declares* a fact. Montevideo’s Article 3 takes this view.",
        "The **constitutive view** says recognition *constitutes*, or creates, the state. Without it, an entity isn’t a full member of the club."
      ]},
      "Most international lawyers lean toward the declaratory view. But practice keeps the constitutive view alive. Without wide recognition, an entity usually can’t join the UN or have its passports accepted. And recognition is a political choice: governments’ interests shape it, not only the legal checklist.",
      {ex:"In 1931 Japan’s army occupied Manchuria in north-east China. In 1932 Japan set up a new state there called Manchukuo. On paper it had a population, territory and a government. In practice, Japan’s army, not Manchukuo’s own leaders, ran its affairs, including its dealings with other states.\n\nIn 1933 the League of Nations accepted a report that found Manchukuo did not come from a genuine independence movement. The League called on members not to recognize it. Japan then announced it was leaving the League.\n\nMost of the world never recognized Manchukuo. The few governments that did were mostly Japan’s allies and partners. It disappeared at the end of the Second World War in 1945.", label:"Case: Manchukuo, 1932–1945"},
      {h:"Your turn 3"},
      "In your notes, answer two questions about Manchukuo: (a) Which Montevideo criterion did the League’s report call into doubt? (b) What did the League ask its members to do, and why would that matter for Manchukuo’s future? The answers are at the start of the next part."
    ]},
    {h:"Joining the United Nations", body:[
      "**Answers to Your turn 3.** (a) Capacity to enter into relations with other states, that is, real independence. Manchukuo was set up and controlled by Japan’s army. (b) Not to recognize it. Without recognition, Manchukuo could not join organizations, make normal treaties or be accepted as an equal. The case shows the power of **collective non-recognition**, which later became a widely accepted rule for entities created by force.",
      "Joining the UN is the clearest sign of being accepted by the world. Under Article 4 of the [[un-charter|UN Charter]], a state applies and accepts the Charter’s duties. The Security Council then decides whether to recommend it. Any of the Council’s five permanent members can block that recommendation with a [[veto]]. Finally the General Assembly votes, and admission needs a two-thirds majority.",
      "So UN membership depends on great-power politics as well as on statehood. The UN had 193 member states as of December 2026. The most recent to join was South Sudan, in 2011.",
      "A few places are recognized as states by some countries but not by others. IR textbooks often discuss Kosovo, Palestine and Taiwan, each in a different situation. Their status is politically contested, and this course takes no side. If you study one, read sources from several perspectives and check the date, because recognitions change.",
      {tip:"Recognizing a **state** is different from recognizing a **government**. After a coup, other countries usually keep treating the country as a state. But they may hesitate to accept the new rulers as its government. That affects who may take the country’s UN seat, use the state’s money abroad or sign treaties in its name."}
    ]},
    {h:"A state at home: holding authority", body:[
      "International law looks at a state from the outside. Sociology adds a view from the inside. In a 1919 lecture, Max Weber ({{max-weber}}) described the state as a community that successfully claims the monopoly of the legitimate use of physical force within a territory. In plain words: inside its borders, only the state may use force (through police, courts and an army), and most people accept that it has the right to.",
      "When that claim weakens, for example when armed groups control large areas, IR scholars speak of **fragile states**. A fragile state usually keeps its legal statehood and its UN seat. What it loses is real control at home.",
      {ex:"Imagine a country where rebels hold the north and a militia holds the capital’s port. The government still runs the south and sends ambassadors abroad. Other states still recognize it, and it keeps its UN seat.\n\nLegally it is still a state. In Weber’s sense, its claim to be the only legitimate user of force is in trouble.", label:"Example: a state on paper and on the ground"},
      {key:"A state needs people, territory, a government and independence. Recognition decides who will deal with it. Control at home decides how well it can govern."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The state and the government are the same thing.","Governments change. The state, with its treaties and debts, continues."],["A state must be recognized by the UN to exist.","The Montevideo view is that statehood doesn’t depend on recognition. In practice, though, recognition matters a lot."],["A very small state isn’t a real state.","There is no minimum size. A state of a few thousand people has one vote in the UN General Assembly, like the largest."],["Losing control of territory ends statehood.","A fragile state usually stays a state in law, even when its control at home is weak."]]}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["state","montevideo-criteria","recognition-of-states"]}
    ]}
   ],
   try:[
    {id:"e2u21-l2-x1", after:0, type:"sort", q:"Is each item describing a **state**, a **nation** or a **government**?", buckets:["State","Nation","Government"], items:[
      {t:"The prime minister and cabinet who took office after this year’s election", b:2, why:"These are the people running the state right now. After the next election they may be replaced, but the state continues."},
      {t:"Somali people who live in Somalia, Ethiopia, Kenya and Djibouti and share a language and identity", b:1, why:"A people with a shared identity, spread across several states: a nation."},
      {t:"A legal entity with borders, a population and a government, which still honors a treaty signed 40 years ago", b:0, why:"Lasting legal identity that outlives governments is the mark of a state."},
      {t:"A community that sees itself as one people with a shared history and homeland", b:1, why:"Shared identity and a sense of belonging make a nation, whether or not it has a state."},
      {t:"The president and ministers who were removed in a coup last month", b:2, why:"A group in charge at one moment. The coup changed the government, not the existence of the state."},
      {t:"A country that joined the United Nations and signs its own trade agreements", b:0, why:"An independent political organization that deals with other states as an equal: a state."}
    ]},
    {id:"e2u21-l2-x2", after:1, type:"mcq", q:"Which of these are among the four Montevideo criteria for statehood? Choose all that apply.", options:[
      {t:"A permanent population", ok:true, why:"Yes, criterion (a). There is no minimum size."},
      {t:"A defined territory", ok:true, why:"Yes, criterion (b). Borders can be partly disputed; there must be a territory the state controls."},
      {t:"A government", ok:true, why:"Yes, criterion (c): an authority that actually governs."},
      {t:"Capacity to enter into relations with other states", ok:true, why:"Yes, criterion (d), which in practice means independence."},
      {t:"Membership of the United Nations", why:"Not a criterion. The UN didn’t exist in 1933, and statehood comes before UN membership, not from it."},
      {t:"Democratic elections", why:"Not a criterion. The convention says nothing about how a government is chosen."}
    ]},
    {id:"e2u21-l2-x3", after:2, type:"mcq", q:"A territory has a stable population, clear borders and an effective government that collects taxes and runs schools. It conducts its own trade talks. But almost no state recognizes it. What would the **declaratory** view say?", options:[
      {t:"It may already be a state, because it meets the criteria; recognition would only acknowledge that fact.", ok:true, why:"Right. The declaratory view says statehood comes from meeting the criteria, not from other states’ approval (Montevideo, Article 3)."},
      {t:"It cannot be a state until most UN members recognize it.", why:"That is closer to the constitutive view, which says recognition creates statehood."},
      {t:"It is a state only if it holds democratic elections.", why:"Neither view, nor Montevideo, makes democracy a condition of statehood."},
      {t:"It becomes a state as soon as its government declares independence, even if it controls no territory.", why:"Declaring is not enough under either view. The criteria include a defined territory and an effective government."}
    ]},
    {id:"e2u21-l2-x4", after:3, type:"order", q:"Put the steps for a new state to join the United Nations in order (UN Charter, Article 4).", items:[
      {t:"The state applies for membership, accepting the Charter’s obligations", why:"Membership starts with the state’s own application."},
      {t:"The Security Council considers the application and recommends admission", why:"The Council must recommend first. A permanent member can block the recommendation with a veto."},
      {t:"The General Assembly votes to admit the state, by a two-thirds majority", why:"Admission is decided by the Assembly, on the Council’s recommendation."},
      {t:"The state takes its seat as a UN member", why:"Only after the Assembly’s decision does the state become a member."}
    ]},
    {id:"e2u21-l2-x8", after:3, type:"explain", q:"Imagine a new entity, ‘Teralia’. It has a permanent population, a defined territory and a working government, but most states refuse to recognize it. Is Teralia a state? Explain using the declaratory and constitutive views of recognition.", size:"4–5 sentences", model:"It depends on the view. The declaratory view says a state exists as soon as it meets the Montevideo criteria: a permanent population, a defined territory, a government and the capacity to enter into relations with other states. Recognition only declares a fact. So if Teralia can deal with other states independently, it is a state. The constitutive view says an entity becomes a state only when other states recognize it. So Teralia is not one yet. Most international lawyers lean toward the declaratory view. But in practice, without wide recognition, Teralia couldn’t join the UN or have its passports widely accepted.", points:["Explains the declaratory view and applies it to Teralia", "Mentions the Montevideo criteria, including the capacity to deal with other states", "Explains the constitutive view and applies it", "Notes that recognition matters in practice, for example for UN membership or passports"]},
    {id:"e2u21-l2-x9", after:4, type:"mcq", q:"Armed groups control half of a country’s territory. Its government still sends ambassadors abroad, and the country keeps its UN seat. What does this case show?", options:[
      {t:"A state can keep its legal statehood while its real control at home is weak.", ok:true, why:"Right. This is what scholars call a fragile state. Others still recognize it, but its claim to be the only legitimate user of force inside its borders (Weber’s definition) is in trouble."},
      {t:"The country stopped being a state when it lost control of half its land.", why:"Statehood doesn’t end that easily in law. Other states still recognize it, and it keeps its UN seat."},
      {t:"The armed groups have become a new state, because they control territory.", why:"Controlling land is not enough. Under the Montevideo criteria they would also need a government with real independence, and in practice recognition matters too."},
      {t:"The UN now governs the country until order returns.", why:"The UN is not a government above states. It does not take over countries that lose control."}
    ]}
   ],
   apply:{
    intro:"Use real documents to see statehood at work. Everything here is free and needs no account.",
    tasks:[
     {t:"Check a state against the Montevideo criteria", how:[
       "Choose any country you know a little about (not a disputed case).",
       "For each of the four criteria, write one piece of evidence that the country meets it.",
       "Then note one thing about that country that is *not* a criterion, such as its wealth, size, religion or political system."
     ], write:"Country… Population… Territory… Government… Capacity… Something that isn’t a criterion…"},
     {t:"Read the Montevideo Convention itself", how:[
       "Search for “Montevideo Convention on the Rights and Duties of States”. Open a full text, for example on the Avalon Project site at Yale Law School.",
       "Read Articles 1, 3 and 6.",
       "For each article, write one sentence in your own words."
     ], write:"Article 1 in my words… Article 3… Article 6…"},
     {t:"Find when a country joined the UN", how:[
       "Search for the UN page “Growth in United Nations membership” on un.org.",
       "Find the year a country you know joined, and two other states that joined the same year.",
       "Write one sentence on what was happening in the world that year (Lessons 10 and 11 will help you check)."
     ], write:"Country… Year it joined… Others that year… What was happening…"}
    ],
    proof:"A Montevideo checklist for one country. Articles 1, 3 and 6 of the Convention in your own words. The year one country joined the UN, with two others from the same year."
   },
   read:[
    {book:"ospol", where:"Chapter 14, section 14.2 “Understanding the Different Types of Actors in the International System” (the part on states)", note:"Read it after this lesson. As you read, compare its “four characteristics” of a state with the Montevideo list. Which items are different, and why might a textbook add them?"}
   ]
  },
  /* ===================== LESSON 4 · Sovereignty ===================== */
  {id:"e2u21-l7", title:"Sovereignty, and the story of 1648", minutes:85,
   hook:{q:"Tuvalu, a Pacific island state, has about 11,000 people. India has more than 1.4 billion. How many votes does each have in the UN General Assembly?", options:["Tuvalu 1, India about 100","One each","Votes depend on how much each pays to the UN","Only India votes; Tuvalu is too small"], answer:1, reveal:"**One each.** In the General Assembly every member state has one vote, whatever its size, wealth or army. This is **sovereign equality**: in law, all states are equal. Power is a different matter, and this lesson looks at both. It explains what sovereignty means, how often it is bent, and why the famous story of its birth in 1648 is now doubted."},
   goals:[
     "Explain internal and external sovereignty, and sovereign equality",
     "Find sovereignty and non-interference in the UN Charter",
     "Explain why Krasner called sovereignty “organized hypocrisy”, and how states share it",
     "Tell the standard story of the Peace of Westphalia (1648) and the historians’ “Westphalian myth” critique"
   ],
   learn:[
    {h:"Final say at home, no boss abroad", body:[
      {lead:"Think of your home. Inside it, you decide the rules: when meals happen, who visits. Outside, no one is your boss, and your neighbors expect you not to walk into their homes either."},
      "[[sovereignty|Sovereignty]] is that idea applied to states. It means the final say inside a territory, and no higher authority outside it. Scholars split it into two faces.",
      {list:[
        "**Internal sovereignty** is the state’s final authority over its own territory and people. Its laws apply there, and its courts decide.",
        "**External sovereignty** is independence. No other state or body ranks above it. All states are legally equal, whatever their size. This is called **sovereign equality**."
      ]},
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-panel" x="6" y="6" width="328" height="150" rx="12" stroke-width="1.5"/><text x="170" y="30" text-anchor="middle">Internal sovereignty</text><rect class="d-gold" x="110" y="44" width="120" height="34" rx="8" stroke-width="2"/><text x="170" y="66" text-anchor="middle">The state</text><path class="d-ink" d="M170 80 L170 100" stroke-width="2"/><rect class="d-sage" x="40" y="102" width="260" height="34" rx="8" stroke-width="2"/><text x="170" y="124" text-anchor="middle">Its people and territory</text><text class="s" x="170" y="150" text-anchor="middle">final say on laws and courts at home</text><rect class="d-panel" x="6" y="170" width="328" height="152" rx="12" stroke-width="1.5"/><text x="170" y="194" text-anchor="middle">External sovereignty</text><rect class="d-soft" x="100" y="206" width="140" height="30" rx="8" stroke-width="1.5" stroke-dasharray="5 4"/><text class="s" x="170" y="226" text-anchor="middle">no authority above</text><circle class="d-lup" cx="70" cy="272" r="26" stroke-width="2"/><circle class="d-rose" cx="150" cy="272" r="14" stroke-width="2"/><circle class="d-gold" cx="220" cy="272" r="22" stroke-width="2"/><circle class="d-sage" cx="284" cy="272" r="10" stroke-width="2"/><text class="s" x="170" y="314" text-anchor="middle">different sizes, equal in law</text></svg>', alt:"Two panels. Top, internal sovereignty: a box labeled the state above a wider box labeled its people and territory, with a note: final say on laws and courts at home. Bottom, external sovereignty: an empty dashed box labeled no authority above, over four circles of different sizes, with a note: different sizes, equal in law.", cap:"The two faces of sovereignty. Inside, the state has the final say. Outside, no one ranks above it, and every state is equal in law."},
      {h:"Your turn 1"},
      "In your notes, label each example **internal** or **external** sovereignty. The answers are at the start of the next part.",
      {ol:[
        "A country’s highest court has the final say on a tax dispute.",
        "A small state refuses a large neighbor’s demand to change its school textbooks.",
        "A new law on driving applies everywhere in the country.",
        "A country signs a treaty as an equal partner with a far richer one."
      ]}
    ]},
    {h:"Sovereignty in the UN Charter", body:[
      "**Answers to Your turn 1.** (1) Internal: final authority over law at home. (2) External: no outside power can give it orders. (3) Internal: its laws apply across its territory. (4) External: it deals with other states as an equal.",
      "The UN Charter, signed in 1945, writes these ideas into its first principles (Article 2):",
      {list:[
        "**Article 2(1):** the UN “is based on the principle of the sovereign equality of all its Members.”",
        "**Article 2(4):** members must not use force, or threaten to use it, against another state’s land or its independence.",
        "**Article 2(7):** the UN may not step into matters “essentially within the domestic jurisdiction” of a state, that is, its own home affairs. The one exception is action ordered by the Security Council."
      ]},
      "The rule that outsiders should not interfere in a state’s internal affairs is often called **non-interference**, or [[westphalian-sovereignty|Westphalian sovereignty]]. You will see where that name comes from later in this lesson.",
      {h:"Your turn 2"},
      "Each sentence below describes a real kind of event. In your notes, write which Charter article (2(1), 2(4) or 2(7)) each one appeals to. The answers are at the start of the next part.",
      {ol:[
        "A government protests that a foreign power sent troops across its border.",
        "A small state insists its vote at the UN counts as much as a great power’s.",
        "A government says a UN body has no right to judge how it runs its own elections."
      ]}
    ]},
    {h:"A rule that is often bent", body:[
      "**Answers to Your turn 2.** (1) Article 2(4): no use of force against another state’s territory. (2) Article 2(1): sovereign equality. (3) Article 2(7): no UN interference in domestic matters. (Whether a given matter really is purely domestic is often disputed, as the next paragraphs show.)",
      "In practice sovereignty is often bent. The political scientist Stephen Krasner wrote *Sovereignty: Organized Hypocrisy* (1999). He showed that powerful states have interfered in weaker ones for centuries. In his account, sovereignty is a rule that everyone claims and many break when it suits them. He called this “organized hypocrisy”.",
      "Krasner also showed that states regularly give up bits of control by choice. They sign treaties, join organizations or accept loans that come with conditions. States can also **pool** sovereignty, or share it. Members of the European Union make joint decisions in many areas. Members of the World Trade Organization accept its rulings on trade disputes.",
      "Is that a loss of sovereignty? Views differ. Many lawyers say no: the state chose to join and can, in principle, leave, so joining is itself an act of sovereignty. Critics reply that leaving is often too costly to be a real choice, so the loss of control is real.",
      "A newer idea adds a duty. World leaders backed the Responsibility to Protect in 2005. It says a state must protect its own people from genocide, war crimes, ethnic cleansing and crimes against humanity. If it clearly fails, others may act through the Security Council ({{responsibility-to-protect}}, Unit 23). Supporters see this as sovereignty growing up; critics fear it gives powerful states an excuse to intervene.",
      {key:"Sovereignty means the final say at home and no boss abroad. It is the system’s central rule, and one of its most often bent."},
      {h:"Your turn 3"},
      "A politician says: “By joining this regional trade court, we have given away our sovereignty.” In your notes, write 3–4 sentences giving **both** views from this part. Checklist: (1) what the court can do to the country; (2) the view that joining is an act of sovereignty; (3) the critics’ reply; (4) no side taken unless you give a reason. A model answer is at the start of the next part."
    ]},
    {h:"Westphalia, 1648: the standard story", body:[
      "**Answer to Your turn 3 (a model).** By joining, the country accepts that the court’s rulings on trade cases bind it, so it has less freedom to act alone in that area. Many lawyers would say this is an exercise of sovereignty, not a loss: the country chose to join and could, in principle, leave. Critics reply that leaving may be so costly that the choice is not real, so some control has been lost in practice. Which view is stronger depends on how easy it would be to leave.",
      "The standard story says the modern system of sovereign states began in 1648. That year, peace treaties were signed in the towns of Münster and Osnabrück, in the region of Westphalia in today’s Germany.",
      "The treaties ended the Thirty Years’ War in the Holy Roman Empire. The Empire was a loose union of hundreds of small lands in today’s Germany and central Europe, under an emperor. They also ended the Eighty Years’ War between Spain and the Dutch Republic.",
      "In the standard story, the **Peace of Westphalia** ended a world in which church, emperor and local rulers all claimed power over the same places. In its place came a world of separate, equal, sovereign states that didn’t interfere in each other’s religion or politics. That is why non-interference is called “Westphalian sovereignty”."
    ]},
    {h:"The Westphalian myth", body:[
      "Many historians and IR scholars now call this story the **Westphalian myth**. In a well-known 2001 article, Andreas Osiander argued that the treaties don’t set out sovereignty in the modern sense. His evidence includes:",
      {list:[
        "The Holy Roman Empire wasn’t dissolved. It lasted until 1806, and the treaties became part of its constitution.",
        "The treaties gave France and Sweden rights as guarantors (official protectors) of the settlement inside the Empire. That is closer to permitted *interference* than to non-interference.",
        "The rule that a ruler could choose the religion of his territory dates back to the Peace of Augsburg in 1555, not 1648.",
        "Sovereign states took shape slowly. They spread worldwide mainly through European empires and, later, decolonization (Lessons 9 and 10)."
      ]},
      "“Westphalian” is still a handy shorthand for a system of territorial states that claim sovereignty and equality. Just remember it names an idea that grew slowly, not one born in a single year.",
      {warn:"If a source says “the Peace of Westphalia created the modern state system”, read it as the traditional textbook story, not a settled fact. A more careful version: 1648 became a *symbol* of a system that developed over centuries."}
    ]},
    {h:"Sovereignty after empire", body:[
      "For most of the world, sovereignty arrived when empires ended in the 20th century. Many new states valued non-interference very highly. It protected them from their former colonial rulers. That is one reason many governments in Africa, Asia and Latin America still defend it strongly.",
      "Scholars disagree about how strong these new states were. In *Quasi-States* (1990), Robert Jackson argued that many gained legal independence without strong control at home. Critics, including postcolonial scholars, reply that this label overlooks how colonial rule and the world economy created those weaknesses in the first place.",
      {table:[["Misconception","Closer to the truth"],["Sovereignty means a state can do anything it likes.","States have agreed to treaties, human rights law and the UN Charter, and sovereignty is often bent."],["Joining an organization always means losing sovereignty.","Many lawyers see joining as an act of sovereignty. Critics say the loss of control can still be real."],["The Peace of Westphalia created today’s state system in 1648.","Many historians call this a myth. The system grew over centuries and spread through empire and decolonization."]]},
      {terms:["sovereignty","westphalian-sovereignty"]}
    ]}
   ],
   try:[
    {id:"e2u21-l7-x1", after:0, type:"sort", q:"Does each example show **internal** or **external** sovereignty?", buckets:["Internal sovereignty","External sovereignty"], items:[
      {t:"A national parliament passes a law that applies in every province.", b:0, why:"Final authority over law inside the territory is internal sovereignty."},
      {t:"A small state has one vote in the UN General Assembly, the same as a giant.", b:1, why:"Legal equality with other states is part of external sovereignty."},
      {t:"A country’s courts have the final say on crimes committed on its soil.", b:0, why:"The state’s own courts decide: internal sovereignty."},
      {t:"A government refuses to let a foreign power choose its ministers.", b:1, why:"Independence from outside authority is external sovereignty."},
      {t:"A state collects taxes from everyone living in its territory.", b:0, why:"Authority over its own people and territory is internal sovereignty."}
    ]},
    {id:"e2u21-l7-x2", after:1, type:"mcq", q:"A UN committee criticizes how a country runs its prisons. The government replies: “This is our internal affair.” Which part of the UN Charter is the government appealing to?", options:[
      {t:"Article 2(7), on matters within a state’s domestic jurisdiction", ok:true, why:"Right. It bars the UN from intervening in matters essentially within a state’s domestic jurisdiction. Governments often cite Article 2(7). Whether prison conditions are purely domestic is debated, because states have also signed human rights treaties."},
      {t:"Article 2(1), sovereign equality", why:"Sovereign equality is about states being equal to each other. The government’s point is that outsiders should stay out of its domestic affairs."},
      {t:"Article 2(4), the ban on the threat or use of force against other states", why:"No one used or threatened force here. The dispute is about criticism of domestic affairs."},
      {t:"Article 4, on admitting new members", why:"Article 4 is about joining the UN, not about interference."}
    ]},
    {id:"e2u21-l2-x7", after:2, type:"mcq", q:"Stephen Krasner described sovereignty as “organized hypocrisy”. What did he mean?", options:[
      {t:"States all claim the rule, yet often break it or give parts away.", ok:true, why:"Right. Powerful states often break the sovereignty rule, and states regularly give parts of it away. The rule is widely proclaimed and widely bent, by intervention, treaties and conditional loans."},
      {t:"Sovereignty is an illusion and has no effect on how states behave.", why:"Krasner didn’t say it was meaningless. It shapes behavior, even though it is often broken."},
      {t:"Only democracies can be truly sovereign.", why:"Sovereignty has nothing to do with the type of government."},
      {t:"International organizations have replaced sovereign states.", why:"Krasner’s point is about states bending the rule, not about states disappearing."}
    ]},
    {id:"e2u21-l7-x3", after:2, type:"mcq", q:"Several states agree that a joint council will set fishing limits for all of them, and that its decisions will bind every member. What is this called?", options:[
      {t:"Pooling sovereignty", ok:true, why:"Right. The states share decision-making in one area through a common body, as EU members do in many fields."},
      {t:"Losing statehood", why:"They remain states with populations, territory, governments and independence. They have chosen to decide one area together."},
      {t:"Organized hypocrisy", why:"Krasner’s phrase is about claiming a rule while breaking it. Here the states openly agree to share decisions."},
      {t:"Non-interference", why:"Non-interference means outsiders stay out of a state’s internal affairs. Here the states invite joint decisions."}
    ]},
    {id:"e2u21-l2-x6", after:4, type:"spot", q:"Priya found this summary online. Tap each claim that is **inaccurate or overstated**.", ask:"inaccurate or overstated", parts:[
      {t:"The Peace of Westphalia was signed in 1648 in Münster and Osnabrück.", flag:false, why:"Accurate: the treaties were negotiated and signed in those two Westphalian towns in 1648."},
      " ",
      {t:"It ended the Thirty Years’ War.", flag:false, why:"Accurate (and it also ended the Eighty Years’ War between Spain and the Dutch Republic)."},
      " ",
      {t:"It abolished the Holy Roman Empire,", flag:true, why:"Inaccurate. The Empire continued until 1806, and the treaties became part of its constitution."},
      " and ",
      {t:"from that moment on every state in the world was sovereign and equal.", flag:true, why:"Overstated. Sovereign statehood developed over centuries. Most of the world was under empires and colonial rule until the 20th century."},
      " Today, ",
      {t:"many historians call the idea that 1648 created the modern state system a myth or a simplification.", flag:false, why:"Accurate. Scholars such as Andreas Osiander have argued this."}
    ]},
    {id:"e2u21-l7-x4", after:5, type:"explain", q:"Explain why many newly independent states valued non-interference so highly, and give one problem the principle can create.", size:"3–4 sentences", hint:"Think about who had interfered in them before independence, and about people inside a state who may need help.", model:"Many new states had just won independence from colonial rule, so non-interference protected them from their former rulers and from great powers. It also matched the UN Charter’s promise of sovereign equality, which gave small and poor states the same legal standing as rich ones. One problem is that a government can use the principle to shield itself from criticism when it mistreats its own people. That is why ideas such as the Responsibility to Protect are debated.", points:["Links the value of non-interference to the experience of colonial rule", "Mentions sovereign equality or protection from more powerful states", "Names a problem, such as shielding abuses from outside criticism", "Connects the problem to a debate such as the Responsibility to Protect"]}
   ],
   apply:{
    intro:"Read sovereignty in real documents and news. Everything here is free and needs no account.",
    tasks:[
     {t:"Read sovereignty in the UN Charter", how:[
       "Find the UN Charter on the United Nations website (un.org) and open Chapter I.",
       "Read Article 2, paragraphs 1, 4 and 7.",
       "Copy one phrase from each and write what it means in your own words."
     ], write:"2(1) phrase… In my words… 2(4) phrase… In my words… 2(7) phrase… In my words…"},
     {t:"Find sovereignty in the news", how:[
       "Search a news site for the word “sovereignty” and choose one recent story.",
       "Write who is claiming sovereignty, and against whom.",
       "Decide which face of sovereignty the claim is about: the inside face, the outside face, or keeping outsiders out."
     ], write:"The story… Who claims sovereignty… Against whom… Which face of sovereignty…"},
     {t:"Shared or given away?", how:[
       "Choose one organization a country you know belongs to (a regional body, a trade agreement, a court).",
       "Find one decision it can make that binds its members.",
       "Write one sentence for the view that membership is an act of sovereignty, and one for the view that it is a loss of control."
     ], write:"Organization… A decision members must follow… Sovereign choice because… Loss of control because…"}
    ],
    proof:"Three phrases from Article 2 of the UN Charter in your own words. One news story about sovereignty, labeled by type. Two views on one organization’s binding decisions."
   },
   read:[
    {book:"ospol", where:"Chapter 14, section 14.3 “Sovereignty and Anarchy” (the part on sovereignty)", note:"Read it after this lesson. As you read, look for: does the book present 1648 as settled fact or as a debated story?"},
    {book:"eir", where:"Chapter 1 “The Making of the Modern World” (Erik Ringmar), first half", note:"How sovereign states took shape in Europe, and the traditional Westphalian story told well."}
   ]
  },
  /* ===================== LESSON 5 · Nations and nationalism ===================== */
  {id:"e2u21-l8", title:"Nations, nationalism and self-determination", minutes:80,
   hook:{q:"Which of these countries is most often given as an example of “one nation, one state”?", options:["Iceland","India","Nigeria","The United Kingdom"], answer:0, reveal:"**Iceland.** Most of its people share one language and one history, so it comes close to the ideal of one nation with its own state. Even so, Iceland has immigrants and minorities. India, Nigeria and the United Kingdom each bring together several peoples in one state, and that pattern is far more common. This lesson looks at what a nation is, why nations and states rarely line up, and the powerful ideas of nationalism and self-determination."},
   goals:[
     "Explain what a nation is, and Anderson’s idea of “imagined communities”",
     "Tell the nation-state ideal from the two more common patterns, with examples",
     "Describe the two faces of nationalism, and civic and ethnic nationalism",
     "Explain self-determination and the hard questions it raises"
   ],
   learn:[
    {h:"What a nation is", body:[
      {lead:"A state is an organization. A nation is a feeling of belonging, shared by millions of people who will never meet."},
      "A [[nation]] is a large group of people who see themselves as one community. They usually share some mix of language, history, culture, religion or homeland. Often they want to govern themselves.",
      "In 1983 the political scientist Benedict Anderson called nations **“imagined communities”**. You will never meet most members of your nation. Yet many people feel a deep bond with them. Anderson argued that newspapers, books in shared languages, maps and schools helped people imagine themselves as one nation.",
      "“Imagined” doesn’t mean fake. Nations are [[social-construction|socially constructed]]: people make them through shared stories, symbols and habits. That doesn’t make them any less real in their effects. People vote, march, celebrate and sometimes die for their nation.",
      {h:"Your turn 1"},
      "Think of a nation you know well, your own or another. In your notes, list three things that help millions of strangers feel part of it: symbols, stories, events or habits. Then compare your list with the model at the start of the next part."
    ]},
    {h:"Nation-states, and why few states fit", body:[
      "**Answer to Your turn 1 (a model).** Common answers include a flag and an anthem, a national holiday and history taught in schools. Others are a national sports team, national news, a shared language, maps of the homeland and money with national heroes on it. Each one lets strangers feel they share something. That is Anderson’s point.",
      "A [[nation-state]] is the ideal in which one nation has its own state, so that political borders and national identity line up. Few states fit it perfectly. Iceland and Japan are often given as close examples, though both have minorities and immigrants.",
      {fig:'<svg viewBox="0 0 340 384"><rect class="d-panel" x="6" y="6" width="328" height="112" rx="12" stroke-width="1.5"/><text x="170" y="28" text-anchor="middle">Close to one nation, one state</text><rect class="d-ink" x="110" y="40" width="120" height="60" rx="6" fill="none" stroke-width="2"/><circle class="d-lup" cx="170" cy="70" r="24" stroke-width="2"/><rect class="d-panel" x="6" y="130" width="328" height="112" rx="12" stroke-width="1.5"/><text x="170" y="152" text-anchor="middle">Several nations in one state</text><rect class="d-ink" x="80" y="164" width="180" height="60" rx="6" fill="none" stroke-width="2"/><circle class="d-lup" cx="122" cy="194" r="20" stroke-width="2"/><circle class="d-sage" cx="170" cy="194" r="20" stroke-width="2"/><circle class="d-gold" cx="218" cy="194" r="20" stroke-width="2"/><rect class="d-panel" x="6" y="254" width="328" height="122" rx="12" stroke-width="1.5"/><text x="170" y="276" text-anchor="middle">One nation across several states</text><rect class="d-ink" x="28" y="290" width="88" height="60" rx="6" fill="none" stroke-width="2"/><rect class="d-ink" x="126" y="290" width="88" height="60" rx="6" fill="none" stroke-width="2"/><rect class="d-ink" x="224" y="290" width="88" height="60" rx="6" fill="none" stroke-width="2"/><ellipse class="d-rose" cx="170" cy="320" rx="120" ry="18" stroke-width="2" fill-opacity="0.6"/><text class="s" x="170" y="368" text-anchor="middle">Square = state border · circle = a nation</text></svg>', alt:"Three panels. Top: one square (a state border) with one circle (a nation) inside it, labeled close to one nation, one state. Middle: one square containing three different circles, labeled several nations in one state. Bottom: three squares side by side with one long oval stretching across all three, labeled one nation across several states.", cap:"Nations and states rarely line up neatly. Squares are state borders; circles are nations."},
      "Two other patterns are much more common.",
      {list:[
        "**Several nations or peoples in one state.** The United Kingdom brings together England, Scotland, Wales and Northern Ireland. Nigeria and India contain hundreds of [[ethnicity|ethnic]] and language groups. Bolivia’s 2009 constitution calls the country a “Plurinational State”.",
        "**One nation across several states.** Somali communities live in Somalia, Ethiopia, Kenya and Djibouti. Kurdish communities live mainly in Turkey, Iraq, Iran and Syria. The Kurds are often described as one of the largest nations without a state of their own: a **[[stateless-nation|stateless nation]]**."
      ]},
      {h:"Your turn 2"},
      "In your notes, put each case into one of the three patterns in the diagram. The answers are at the start of the next part.",
      {ol:[
        "Belgium, with Dutch-speaking, French-speaking and German-speaking communities",
        "Basque communities living on both sides of the border between Spain and France",
        "An island state where nearly everyone shares one language, history and religion, and few of its people live abroad",
        "Canada, whose parliament voted in 2006 that the Québécois form a nation within a united Canada"
      ]}
    ]},
    {h:"Nationalism: two faces", body:[
      "**Answers to Your turn 2.** (1) Several nations or peoples in one state. (2) One nation across several states. (3) Close to one nation, one state. (4) Several nations in one state: the Québécois are recognized as a nation inside Canada, and so are many Indigenous peoples, who call themselves First Nations.",
      "[[nationalism|Nationalism]] is the belief that a nation should have its own state, or more broadly a strong loyalty to one’s nation.",
      "It has two very different faces. Nationalism drove the fight for independence that ended empires in Latin America, Asia, Africa and the Caribbean. It has also fueled wars, the persecution of minorities and, at worst, [[genocide]]. IR scholars study both faces without assuming nationalism is always good or always bad.",
      "Many scholars separate two kinds:",
      {table:[["Question","Civic nationalism","Ethnic nationalism"],["Who belongs?","Everyone who shares citizenship and the country’s political values","People who share descent, ancestry or a culture"],["Can newcomers join?","Yes, by becoming citizens","Hard or impossible"],["A common criticism","Can still pressure minorities to give up their culture","Easily excludes or targets minorities"]]},
      "Real nationalisms usually mix the two. The labels help you see which idea a speech or a policy leans on.",
      {h:"Your turn 3"},
      "Read the two invented speeches. In your notes, write whether each leans toward **civic** or **ethnic** nationalism, and the phrase that shows it. The answers are at the start of the next part.",
      {ol:[
        "“Anyone who lives here, obeys our laws and takes our oath is one of us, wherever their parents were born.”",
        "“Our nation is the people whose grandparents’ grandparents farmed this valley. Others may live here, but they will never belong.”"
      ]}
    ]},
    {h:"Self-determination", body:[
      "**Answers to Your turn 3.** (1) Civic: “anyone who … takes our oath is one of us” makes belonging a matter of shared citizenship and law. (2) Ethnic: “whose grandparents’ grandparents farmed this valley” makes belonging a matter of descent, and “they will never belong” shuts newcomers out.",
      "Closely tied to nationalism is [[self-determination]]: the principle that a people has the right to choose its own political status. The UN Charter names “self-determination of peoples” among the UN’s purposes (Article 1). It was central to the end of empires after 1945 (Lesson 10).",
      "But it is hard to apply. Two questions cause most of the trouble.",
      {list:[
        "**Who counts as “a people”?** A whole colony? A region? A language group? People disagree, and the answer decides who gets to choose.",
        "**Does it mean independence?** Self-determination can mean a new state. It can also mean self-government inside an existing state, with its own parliament, language rights or local laws."
      ]},
      "It can also clash with another principle: the **territorial integrity** of existing states (the protection of a state’s borders in the UN Charter). Most states fear that if one region may leave, others will follow.",
      {ex:"South Sudan, January 2011: under a peace agreement that ended a long civil war, the south voted on independence. About 99% voted to leave Sudan, and South Sudan became independent in July 2011.\n\nScotland, September 2014: by agreement between the UK and Scottish governments, voters were asked whether Scotland should become independent. About 55% voted No, so Scotland stayed in the United Kingdom.\n\nBoth votes happened with the agreement of the existing state. Where a state refuses, a vote is much more contested.", label:"Example: two votes on independence"},
      {key:"Nations are imagined but powerful. Self-determination gives peoples a right to choose, but who counts as a people, and what they may choose, is often disputed."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Every country is a nation-state.","Most states contain several nations or peoples, and some nations span several states."],["“Imagined communities” means nations are fake.","The bonds are built by people, but they are real in their effects."],["Nationalism is always bad.","It has powered independence movements as well as wars and persecution."],["Self-determination always means a new state.","It can also mean self-government inside an existing state."]]}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["nation","nation-state","stateless-nation","nationalism","self-determination"]}
    ]}
   ],
   try:[
    {id:"e2u21-l8-x1", after:1, type:"sort", q:"Which pattern does each case fit best?", buckets:["Close to one nation, one state","Several nations in one state","One nation across several states"], items:[
      {t:"Iceland, where most people share one language and history", b:0, why:"Often given as a close example of the nation-state ideal, though it has immigrants and minorities."},
      {t:"The United Kingdom, made up of England, Scotland, Wales and Northern Ireland", b:1, why:"Several nations within one state."},
      {t:"Kurdish communities living mainly in Turkey, Iraq, Iran and Syria", b:2, why:"One people spread across several states, often called a stateless nation."},
      {t:"India, with hundreds of languages and many peoples", b:1, why:"Many peoples and language groups in one state."},
      {t:"Hungarian-speaking communities in Hungary, Romania, Slovakia and Serbia", b:2, why:"One national community living across several neighboring states."},
      {t:"Bolivia, whose constitution calls it a “Plurinational State”", b:1, why:"The constitution itself says the state holds several nations or peoples."}
    ]},
    {id:"e2u21-l8-x2", after:2, type:"mcq", q:"A country’s new law says that anyone who has lived there for ten years, passes a language test and swears loyalty to the constitution can become a citizen. Which kind of nationalism does the law reflect?", options:[
      {t:"Civic nationalism", ok:true, why:"Right. Belonging is based on residence, shared law and political loyalty, so newcomers can join."},
      {t:"Ethnic nationalism", why:"Ethnic nationalism bases belonging on descent. This law lets people of any ancestry join."},
      {t:"Stateless nationalism", why:"That isn’t a standard term. A stateless nation is a nation without a state; this law is about who can join a state’s nation."},
      {t:"No nationalism at all", why:"The law still defines who belongs to the nation. It just uses civic rules rather than descent."}
    ]},
    {id:"e2u21-l2-x5", after:3, type:"match", q:"Match each idea to the example that best shows it.", pairs:[
      ["Internal sovereignty","A country’s courts have the final say on crimes committed in its territory","Final authority inside the state’s own territory."],
      ["Sovereign equality (external sovereignty)","A small island state has one vote in the UN General Assembly, the same as a giant","All states are legal equals, whatever their size."],
      ["Non-interference (Westphalian sovereignty)","A government protests that a foreign power is funding one side in its election","The norm that outsiders stay out of a state’s internal affairs. It belongs to the outside face of sovereignty, but this example is about meddling inside a state, not about equal standing."],
      ["Self-determination","A colony’s people vote on whether to become independent","A people choosing its own political status."],
      ["Nationalism","A movement argues that its people must have a state of their own","The belief that a nation should govern itself, or strong loyalty to the nation."]
    ]},
    {id:"e2u21-l8-x3", after:3, type:"mcq", q:"A region holds a vote and most voters choose independence. The national government says the vote is illegal because the constitution protects the country’s borders. Which two principles are pulling against each other?", options:[
      {t:"Self-determination and territorial integrity", ok:true, why:"Right. The region appeals to its people’s right to choose; the government appeals to the protection of the state’s existing borders."},
      {t:"Internal and external sovereignty", why:"Both of those belong to the existing state. The clash here is between a people’s claim and the state’s borders."},
      {t:"Civic and ethnic nationalism", why:"Either kind of nationalism could be involved, but the legal clash is between self-determination and territorial integrity."},
      {t:"Recognition and non-recognition", why:"Other states may later decide whether to recognize the region, but that comes after this clash, not before it."}
    ]},
    {id:"e2u21-l8-x4", after:5, type:"explain", q:"A friend says: “Nationalism is always dangerous.” Write a short reply that shows both faces of nationalism, with one example of each.", size:"3–5 sentences", hint:"Think about independence movements, and about wars and the treatment of minorities.", model:"Nationalism has two faces. It powered independence movements that ended empires in Asia, Africa, Latin America and the Caribbean, so it has helped many peoples win the right to govern themselves. But it has also fueled wars and the persecution of minorities, and at worst genocide. Many scholars also separate civic nationalism, open to anyone who shares citizenship, from ethnic nationalism, based on descent, which more easily excludes people. So it is more accurate to ask which kind of nationalism, and what it is used for, than to call it always dangerous.", points:["Gives a positive example, such as independence movements", "Gives a harmful example, such as wars or persecution of minorities", "Uses the civic and ethnic distinction or a similar idea", "Ends with a balanced judgment rather than “always good” or “always bad”"]}
   ],
   apply:{
    intro:"Look at nations and nationalism around you. Keep notes private unless you choose to share them.",
    tasks:[
     {t:"State, nation or both?", how:[
       "Think of a group you belong to or know well: a national, ethnic, language or regional community.",
       "Write whether it has its own state, shares a state with others, or lives across several states.",
       "Note one symbol, story or practice that makes people feel part of it."
     ], write:"The group… How it relates to states… What makes people feel they belong…"},
     {t:"Civic or ethnic?", how:[
       "Find a country’s official page on how to become a citizen.",
       "List the main conditions (years of residence, language, birth, parents, oath).",
       "Decide which conditions are civic (open to newcomers) and which are based on descent."
     ], write:"Country… Conditions… Civic ones… Descent-based ones…"},
     {t:"A vote on independence", how:[
       "Choose one vote on independence or self-government from anywhere in the world (an encyclopedia page is enough).",
       "Write who voted, what the choices were and the result.",
       "Note whether the existing state agreed to the vote, and how that affected what happened next."
     ], write:"The vote… Who voted and the choices… Result… Did the state agree, and what followed…"}
    ],
    proof:"Notes on how one community relates to states. A country’s citizenship rules sorted into civic and descent-based. One independence vote, with its result and context."
   },
   read:[
    {book:"ospol", where:"Chapter 14, section 14.2 “Understanding the Different Types of Actors in the International System” (the parts on states and nations)", note:"As you read, look for: how does the book separate a nation from a state, and which examples does it use?"}
   ]
  },
  /* ===================== LESSON 6 · Anarchy ===================== */
  {id:"e2u21-l3", title:"Anarchy: order without a world government", minutes:85,
   hook:{q:"When IR scholars say the international system is an “anarchy”, what do they mean?", options:["The world is in chaos and constant war","There is no government above states","Anarchist movements run many countries","Most states have collapsed"], answer:1, reveal:"**There is no government above states.** In IR, anarchy is a technical word. It means no world government, no world police and no court that can force every state to obey. It does *not* mean chaos. Planes land safely at foreign airports and letters cross oceans, all without a world government. This lesson explains how order can exist without a ruler."},
   goals:[
     "Explain what anarchy means in IR and why it is not the same as chaos",
     "Describe self-help and the security dilemma, and Wendt’s reply that “anarchy is what states make of it”",
     "Define the international system and great powers",
     "Explain five ways states keep order with no world government"
   ],
   learn:[
    {h:"A neighborhood with no police", body:[
      {lead:"Imagine a street of twenty households with no police, no courts and no mayor. No one can call for help if a neighbor breaks a promise. What happens?"},
      "It probably isn’t a war of all against all. Most households keep their promises, because they want others to keep theirs and because they’ll be living side by side for years. They make agreements about noise, parking and shared trees. A few households are much bigger and richer than the others, and their wishes count for more. Some families build tall fences and buy guard dogs. Now and then two households have a serious fight, and others take sides.",
      "That street is a good picture of the [[anarchy|anarchy]] IR scholars talk about. Inside a country, there is a **hierarchy**: a government above everyone that can make laws, enforce them and punish people who break them. Between countries there is no such thing. No world government passes laws for all states. No world police arrests a state that breaks a treaty, and no court can force every state to appear.",
      "That is all “anarchy” means in IR: **the absence of a central authority above states.** It comes from Greek words meaning “without a ruler”. It doesn’t mean disorder, and it doesn’t mean that rules don’t exist.",
      {fig:'<svg viewBox="0 0 340 404"><defs><marker id="e2u21-l3-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="6" y="6" width="328" height="176" rx="12" stroke-width="1.5"/><text x="170" y="28" text-anchor="middle">Inside a state: hierarchy</text><rect class="d-gold" x="100" y="40" width="140" height="40" rx="8" stroke-width="2"/><text x="170" y="65" text-anchor="middle">Government</text><path class="d-ink" d="M130 82 L80 116" stroke-width="2" marker-end="url(#e2u21-l3-a)"/><path class="d-ink" d="M170 82 L170 116" stroke-width="2" marker-end="url(#e2u21-l3-a)"/><path class="d-ink" d="M210 82 L260 116" stroke-width="2" marker-end="url(#e2u21-l3-a)"/><circle class="d-soft" cx="74" cy="134" r="16" stroke-width="1.5"/><circle class="d-soft" cx="170" cy="134" r="16" stroke-width="1.5"/><circle class="d-soft" cx="266" cy="134" r="16" stroke-width="1.5"/><text class="s" x="170" y="172" text-anchor="middle">laws, police and courts above everyone</text><rect class="d-panel" x="6" y="194" width="328" height="202" rx="12" stroke-width="1.5"/><text x="170" y="216" text-anchor="middle">Between states: anarchy</text><rect class="d-soft" x="90" y="228" width="160" height="34" rx="8" stroke-width="1.5" stroke-dasharray="5 4"/><text class="s" x="170" y="250" text-anchor="middle">no world government</text><circle class="d-lup" cx="58" cy="306" r="24" stroke-width="2"/><circle class="d-sage" cx="134" cy="306" r="18" stroke-width="2"/><circle class="d-rose" cx="206" cy="306" r="30" stroke-width="2"/><circle class="d-gold" cx="282" cy="306" r="16" stroke-width="2"/><path class="d-soft" d="M82 306 L116 306 M152 306 L176 306 M236 306 L266 306" stroke-width="2" stroke-dasharray="3 3"/><text class="s" x="170" y="360" text-anchor="middle">states side by side, of unequal size,</text><text class="s" x="170" y="378" text-anchor="middle">linked by deals, law and diplomacy</text></svg>', alt:"Two panels. Top, labeled inside a state, hierarchy: a box marked government, with arrows pointing down to three people. The caption says laws, police and courts are above everyone. Bottom, labeled between states, anarchy: an empty dashed box marked no world government, above four circles of different sizes standing side by side and joined by dotted lines. The caption says states stand side by side, of unequal size, linked by deals, law and diplomacy.", cap:"Hierarchy inside a state, anarchy between states. Anarchy means nobody is above the states, not that nothing connects them."},
      {h:"Your turn 1"},
      "In your notes, mark each statement **true** or **false** for the IR meaning of anarchy. The answers are at the start of the next part.",
      {ol:[
        "No world police can arrest a state that breaks a treaty.",
        "Because of anarchy, there are no international rules.",
        "No court can force every state to appear before it.",
        "Anarchy means states are always at war with each other."
      ]}
    ]},
    {h:"What anarchy does, and doesn’t, imply", body:[
      "**Answers to Your turn 1.** (1) True. (2) False: there are many rules, and states mostly keep them. (3) True. (4) False: most states are at peace with most others most of the time.",
      "Because no one is above them, states in the end have to look after their own safety. Some scholars call this [[self-help]]. It can lead to worry and arms build-ups. When one state strengthens its army for defense, its neighbor may see a threat and do the same, leaving both less safe. This trap is called the [[security-dilemma|security dilemma]] (Unit 22 returns to it).",
      "But anarchy doesn’t decide everything. The same anarchic system holds bitter rivals and close friends. Norway and Sweden have shared a long border in peace for over two centuries. France and Germany fought three major wars between 1870 and 1945, yet now treat war between them as unthinkable.",
      "The political scientist Alexander Wendt summed up one school of thought in the title of a 1992 article: “anarchy is what states make of it.” In this view, how dangerous anarchy is depends partly on how states see each other: as enemies, rivals or friends.",
      {tip:"Textbooks differ here. OpenStax’s *Introduction to Political Science* describes anarchy as a lack of “a general sense of order”. Most IR scholars use the narrower meaning in this lesson: no authority above states. Order can and does exist inside an anarchy."},
      {h:"Your turn 2"},
      "Two neighboring states both double the size of their navies in the same five years. In your notes, write one sentence on how a scholar who stresses **self-help** would read this, and one on how **Wendt** would read it. The model answer is at the start of the next part."
    ]},
    {h:"The international system and great powers", body:[
      "**Answer to Your turn 2 (a model).** Self-help reading: with no one above them, each state builds up to protect itself, and each build-up makes the other feel less safe. This is a security dilemma. Wendt’s reading: it depends on how the two see each other. If they see each other as rivals, the build-up feeds fear. If they are friends, like Norway and Sweden, the same ships may cause no fear at all.",
      "Two more terms help describe the setting. The [[international-system|international system]] is the whole set of states and other actors, and the patterns of interaction between them, from trade to war.",
      "A [[great-power|great power]] is a state with enough military, economic and political strength to shape events far beyond its own region. The term became common in 19th-century Europe. When one or two powers tower over the rest, people sometimes call them **superpowers**, as with the United States and the Soviet Union during the Cold War (Lesson 11).",
      "Great powers matter in an anarchy because nothing above them limits their reach. They often set the rules that others follow, as the biggest households on the street do. Which states count as great powers today is debated; you will meet that debate in Lesson 11."
    ]},
    {h:"Order without a government", body:[
      "If no one can force states to behave, why does so much of international life run smoothly? Several things keep order:",
      {list:[
        "**Diplomacy.** [[diplomacy|Diplomacy]] means managing relations between states by talks, through official representatives such as ambassadors. The Vienna Convention on Diplomatic Relations (1961) protects embassies. It gives diplomats immunity from arrest in the country where they work, so even enemies can keep talking.",
        "**Treaties and law.** States sign agreements and mostly keep them. The legal scholar Louis Henkin wrote a famous line in *How Nations Behave*: “almost all nations observe almost all principles of international law and almost all of their obligations almost all of the time.” ({{international-law}}, Unit 23.)",
        "**Organizations.** Bodies whose members are states, such as the UN, the World Health Organization or the Universal Postal Union, give states places to meet and rules to follow. Lesson 7 looks at them closely.",
        "**Reciprocity and reputation.** A state that breaks deals finds others reluctant to deal with it, and the state it cheated may cheat back. Like households on the street, states expect to live together for a long time.",
        "**Habits and norms.** Some rules become so normal that breaking them is rare and shocking, such as treating ambassadors as untouchable."
      ]},
      {ex:"In 1944, during the Second World War, governments met in Chicago and signed the Convention on International Civil Aviation. It set shared rules for flying over and landing in other countries, and it created the International Civil Aviation Organization (ICAO).\n\nToday a pilot from one country can land in dozens of others using the same procedures. On international flights, pilots and controllers also share a language, English, for radio calls.\n\nThere is no world aviation police. States follow the rules because everyone gains from safe, predictable flights.", label:"Example: order in the sky"},
      {key:"Anarchy means no ruler above states. Order still comes from diplomacy, law, organizations, reciprocity and shared habits."},
      {h:"Your turn 3"},
      "In your notes, name the main source of order in each case: **diplomacy**, **law**, **organizations**, **reciprocity** or **habits**. The answers are at the start of the next part.",
      {ol:[
        "Two countries at odds keep their embassies open and their ambassadors talking.",
        "Country A lowers its tariffs on Country B’s fruit after B lowered its tariffs on A’s cars.",
        "Member states send data on a new disease to a shared health body, which then issues advice to all.",
        "A country pays a fine set under a trade treaty it signed, though no one could force it to."
      ]}
    ]},
    {h:"Where the neighborhood picture falls short", body:[
      "**Answers to Your turn 3.** (1) Diplomacy. (2) Reciprocity: each side returns the other’s move. (3) Organizations: a body of states gathers information and sets shared advice. (4) Law: the country keeps an obligation it agreed to. (Some cases mix sources. For example, reciprocity and reputation also help explain why the country in case 4 pays.)",
      "The street picture is useful, but it has limits. There are only about two hundred states, not millions of people. States differ in size far more than households do. And states are rarely wiped out entirely, while a household can be. These differences are one reason scholars argue about how dangerous international anarchy really is.",
      "Some scholars also question how “anarchic” the system really is. They point to ranks inside it. Some alliances have a clear leader. Some great powers treat nearby states as their own zone. And five states hold permanent seats on the UN Security Council. Postcolonial scholars add that for centuries European states treated each other as equals while ruling colonies through hierarchy (Lesson 9).",
      {table:[["Misconception","Closer to the truth"],["Anarchy means chaos.","It means no authority above states. There is a lot of order and cooperation inside it."],["The UN is a world government.","The UN is an organization of states. It has no general power to make laws for them or police them."],["Without a world police, states never keep treaties.","Most states keep most of their obligations most of the time, for reasons of reciprocity, reputation and habit."],["Anarchy makes every state equally afraid.","How much states fear each other depends on their relations: rivals fear each other, friends usually don’t."]]}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["anarchy","international-system","great-power","diplomacy"]}
    ]}
   ],
   try:[
    {id:"e2u21-l3-x1", after:0, type:"mcq", q:"Lucía’s friend says: “The world is an anarchy, so nothing stops countries from attacking each other whenever they like, and international rules don’t exist.” What is the best correction?", options:[
      {t:"Anarchy means no government above states; rules still exist.", ok:true, why:"Right. Rules, treaties and diplomacy still exist, and most states follow most of them most of the time. Anarchy describes the lack of a central authority, not the lack of rules or order."},
      {t:"Your friend is right: anarchy means constant disorder.", why:"That is the everyday meaning of anarchy, not the IR meaning. Air travel, post and trade show a great deal of order."},
      {t:"The world isn’t an anarchy, because the UN is a world government.", why:"The UN is an organization of states; it isn’t a government above them."},
      {t:"Anarchy means anarchist movements govern most countries.", why:"In IR the word has nothing to do with anarchist political movements."}
    ]},
    {id:"e2u21-l3-x10", after:1, type:"mcq", q:"Norway and Sweden share a long border, and neither fears an attack from the other. How would Alexander Wendt explain this?", options:[
      {t:"Anarchy is what states make of it: these two see each other as friends.", ok:true, why:"Right. So the lack of a world government doesn’t make them afraid. Wendt argues that how dangerous anarchy is depends on how states see each other."},
      {t:"There is a world government above Norway and Sweden that keeps the peace.", why:"There isn’t. Both exist in the same anarchy as everyone else; the difference is in how they see each other."},
      {t:"Anarchy always forces neighbors into a security dilemma, so they must secretly fear each other.", why:"That is the self-help reading pushed to an extreme. Wendt’s point is that anarchy doesn’t decide this on its own."},
      {t:"Small states can’t fight wars, so anarchy doesn’t apply to them.", why:"Anarchy applies to all states. Size isn’t the reason for this peace."}
    ]},
    {id:"e2u21-l3-x9", after:3, type:"match", q:"Match each source of order to the example that shows it.", pairs:[
      ["Diplomacy","Two rival governments keep their ambassadors in each other’s capitals during a crisis","Negotiation through official representatives keeps contact open even between rivals."],
      ["Law","A state changes a policy after losing a case under a treaty it signed","It keeps an obligation it agreed to, without being forced."],
      ["Reciprocity","Each of two states lets the other’s citizens visit without a visa","Each side gives the same treatment it receives."],
      ["Habits and norms","Embassies are almost never entered by force, even in wartime","Some rules are so normal that breaking them is rare and shocking."],
      ["Organizations","States agree shared rules for radio frequencies through a UN agency","A body of states gives a place to meet and rules to follow."]
    ]},
    {id:"e2u21-l3-x2", after:3, type:"mcq", q:"Why do most states keep most of their treaties, even though no world police can force them to? Choose the **best** explanation.", options:[
      {t:"Keeping deals usually serves their own interests.", ok:true, why:"Right. Others keep their side in return, and a state that cheats loses trust and partners. Reciprocity, reputation and the gains from cooperation give states strong reasons to comply even without enforcement from above."},
      {t:"The UN Secretary-General can arrest leaders who break treaties.", why:"No such power exists. The Secretary-General is the UN’s chief official, not a police chief."},
      {t:"States don’t actually keep their treaties; it only looks that way.", why:"The evidence points the other way. Henkin’s famous observation is that almost all nations keep almost all of their obligations almost all of the time."},
      {t:"Every treaty is enforced by the world’s strongest state.", why:"Powerful states sometimes push others to comply. But most treaties are kept without any outside enforcer."}
    ]},
    {id:"e2u21-l3-x7", after:3, type:"mcq", q:"A country’s government expels a foreign diplomat for spying, but doesn’t put him on trial. Why not?", options:[
      {t:"Diplomats have immunity from arrest and trial.", ok:true, why:"Right. Under the Vienna Convention on Diplomatic Relations, the host can only declare them unwelcome and send them home. Immunity lets diplomats work even between hostile states; the host’s remedy is expulsion (declaring them “persona non grata”)."},
      {t:"Spying is allowed under the host country’s own laws.", why:"Host countries’ laws forbid spying on them. The diplomat escapes trial because of immunity, not because spying is allowed."},
      {t:"The UN must approve any trial of a foreign national.", why:"There is no such rule; states try foreigners in their courts all the time. Diplomats are a special case."},
      {t:"Only the diplomat’s home country can expel him.", why:"It is the host country that expels a diplomat it no longer accepts."}
    ]},
    {id:"e2u21-l3-x8", after:5, type:"explain", q:"A friend says, ‘There’s no world government, so international politics must be chaos.’ Explain what IR scholars mean by anarchy. Explain why it isn’t the same as chaos.", size:"3–5 sentences", model:"In IR, anarchy simply means there is no central authority above states. No world government can make and enforce laws over them. It doesn’t mean disorder. Because no one is above them, states must look after their own safety. This can lead to worry and arms build-ups. But a lot of order still exists. It comes from diplomacy, treaties that states mostly keep, organizations such as the UN or WHO, reciprocity (returning favors) and reputation. It also comes from habits, such as treating ambassadors as untouchable. The same anarchy holds both rivals and close friends. Norway and Sweden, for example, have been at peace for over two centuries.", points:["Defines anarchy as no authority above states", "Says that anarchy does not mean disorder or the absence of rules", "Names at least two sources of order, such as diplomacy, law or organizations", "Gives an example or notes the self-help pressure anarchy can create"]}
   ],
   apply:{
    intro:"Find order without a government in the world around you. A phone and a free news site are enough.",
    tasks:[
     {t:"Spot order without a government", how:[
       "Think of one thing that works across borders every day without a world government: flights, mail, phone calls between countries, shipping, sports competitions.",
       "Write who made the rules: governments, a body of states or a private group. Then write why most people follow them.",
       "Note what happens to those who break the rules."
     ], write:"The thing that works… Who made the rules… Why people follow them… What happens to rule-breakers…"},
     {t:"Find a security dilemma, or its absence", how:[
       "Search the news for two neighboring countries that are buying more weapons, or for two that have cut their forces.",
       "Write what each side says about why it is acting.",
       "Decide whether the story looks like a security dilemma or like Wendt’s point that friends don’t fear each other."
     ], write:"The two countries… What each says… Security dilemma or not, and why…"},
     {t:"Read the Vienna Convention", how:[
       "Search for the Vienna Convention on Diplomatic Relations (1961). Open it on the UN’s treaty website or another official site.",
       "Read Articles 22 and 29.",
       "Write each one in your own words, and one reason states agree to such rules."
     ], write:"Article 22 in my words… Article 29 in my words… Why states agree…"}
    ],
    proof:"Notes on one example of order without a government. One news story judged as a security dilemma or not. Two articles of the Vienna Convention in your own words."
   },
   read:[
    {book:"ospol", where:"Chapter 14, section 14.3 “Sovereignty and Anarchy”", note:"Read it after this lesson. As you read, note its broader definition of anarchy (discussed in this lesson) and decide which definition you find clearer."},
    {book:"eir", where:"Chapter 2 “Diplomacy” (Stephen McGlinchey)", note:"What diplomacy is and how it works between rivals. As you read, look for one way diplomacy keeps order without a world government."}
   ]
  },
  /* ===================== LESSON 7 · Many actors ===================== */
  {id:"e2u21-l9", title:"Many actors besides states", minutes:85,
   hook:{q:"In 1997 a treaty banning anti-personnel landmines was signed in Ottawa. Who launched the campaign that led to it?", options:["A world government","A group of non-governmental organizations, working with governments","The UN Security Council alone","One superpower acting by itself"], answer:1, reveal:"**A group of NGOs.** In 1992 six non-governmental organizations launched the International Campaign to Ban Landmines. Working with supportive governments, they helped produce a treaty that binds the states that join it. States are still the main actors in IR, but they share the stage with many others. This lesson meets them: international organizations, NGOs, companies, armed groups, cities and individuals."},
   goals:[
     "Use four questions to analyze any actor in world politics",
     "Tell intergovernmental organizations (IGOs) from NGOs, and give examples of each",
     "Explain what big companies and armed groups can do across borders",
     "Explain how cities and single people act in world politics"
   ],
   learn:[
    {h:"One world, many actors", body:[
      {lead:"States are still the main actors in IR. They have the biggest armies, sign treaties and hold seats at the UN. But they are not alone."},
      "Many other actors also cross borders and shape what happens. The E-IR textbook calls this “one world, many actors”. This lesson meets six kinds: intergovernmental organizations, NGOs, companies, armed groups, cities and individuals.",
      "To make sense of any actor, ask four questions:",
      {ol:[
        "**Who are its members or owners?** States, private people, shareholders, fighters?",
        "**What resources does it have?** Money, expert knowledge, a good name, large numbers of supporters, the ability to use force?",
        "**To whom does it answer?** Voters, member states, donors, shareholders, no one?",
        "**Where does it act?** At the UN, in markets, in the media, on the battlefield?"
      ]},
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-gold" x="8" y="8" width="324" height="46" rx="10" stroke-width="2"/><text x="170" y="36" text-anchor="middle">States: still the main actors</text><rect class="d-lup" x="8" y="70" width="156" height="56" rx="8" stroke-width="2"/><text x="86" y="94" text-anchor="middle">IGOs</text><text class="s" x="86" y="114" text-anchor="middle">UN, AU, WHO</text><rect class="d-sage" x="176" y="70" width="156" height="56" rx="8" stroke-width="2"/><text x="254" y="94" text-anchor="middle">NGOs</text><text class="s" x="254" y="114" text-anchor="middle">Red Cross, Amnesty</text><rect class="d-rose" x="8" y="138" width="156" height="56" rx="8" stroke-width="2"/><text x="86" y="162" text-anchor="middle">Companies</text><text class="s" x="86" y="182" text-anchor="middle">car makers, miners</text><rect class="d-soft" x="176" y="138" width="156" height="56" rx="8" stroke-width="2"/><text x="254" y="162" text-anchor="middle">Armed groups</text><text class="s" x="254" y="182" text-anchor="middle">rebels, militias</text><rect class="d-lup" x="8" y="206" width="156" height="56" rx="8" stroke-width="2"/><text x="86" y="230" text-anchor="middle">Cities</text><text class="s" x="86" y="250" text-anchor="middle">climate networks</text><rect class="d-sage" x="176" y="206" width="156" height="56" rx="8" stroke-width="2"/><text x="254" y="230" text-anchor="middle">Individuals</text><text class="s" x="254" y="250" text-anchor="middle">campaigners, leaders</text><text class="s" x="170" y="290" text-anchor="middle">All of them act across borders.</text></svg>', alt:"A wide box at the top says: states, still the main actors. Below it are six smaller boxes in two columns. IGOs: the UN, the African Union, the WHO. NGOs: the Red Cross, Amnesty. Companies: car makers, miners. Armed groups: rebels, militias. Cities: climate networks. Individuals: campaigners, leaders. A note says all of them act across borders.", cap:"One world, many actors. States remain central, and six other kinds of actor also shape world politics."},
      {key:"Members, resources, accountability, arenas: four questions that work for any actor."}
    ]},
    {h:"Intergovernmental organizations", body:[
      "An [[intergovernmental-organization|intergovernmental organization]] (IGO) is a body whose members are states. States set it up by agreement to work on shared problems. The UN, the African Union, ASEAN, the World Trade Organization and the World Health Organization are all IGOs.",
      "IGOs are older than many people think. A body that manages shipping on the river Rhine dates from 1815. The International Telegraph Union, today’s ITU, dates from 1865. The Universal Postal Union dates from 1874.",
      "IGOs have a double nature. They are tools of their member states, especially the most powerful ones, which often pay the most and shape the rules. But once created, they can also act with some independence. Their staff gather data, write reports, set standards and sometimes criticize members. Units 22 and 23 look at how much IGOs really change state behavior.",
      {tip:"Strictly, IGOs are made of states, so they are not “non-state” actors. Textbooks group them with the others because they are actors besides individual states."},
      {h:"Your turn 1"},
      "In your notes, write whether each body is an **IGO** or **not an IGO**, with one reason. The answers are at the start of the next part.",
      {ol:[
        "The African Union",
        "FIFA, which runs world football and whose members are national football associations",
        "The World Bank, whose members are about 190 countries",
        "The International Olympic Committee, a private not-for-profit body"
      ]}
    ]},
    {h:"NGOs and global civil society", body:[
      "**Answers to Your turn 1.** (1) IGO: its members are African states. (2) Not an IGO: its members are football associations, not states. (3) IGO: its members are states. (4) Not an IGO: it is a private, not-for-profit body, not a body of states.",
      "A [[ngo|non-governmental organization]] (NGO) is a private, not-for-profit group that is independent of governments and works on a cause. Some work across borders. Examples are the International Committee of the Red Cross (Geneva, 1863), Amnesty International (1961) and Doctors Without Borders (Médecins Sans Frontières, 1971).",
      "NGOs deliver aid, monitor human rights, campaign for new rules and give states expert advice. Together with social movements, they are often called **global civil society**.",
      {warn:"Watch the label. Some groups that call themselves NGOs are in fact set up or funded by governments (sometimes nicknamed GONGOs, “government-organized NGOs”). Ask who funds a group and to whom it answers before trusting the label."}
    ]},
    {h:"NGOs and the Mine Ban Treaty", body:[
      "Here is one case of NGOs changing the rules between states.",
      {ex:"In 1992 six NGOs launched the International Campaign to Ban Landmines. Working with a group of supportive governments, it pushed for a treaty outside the usual negotiating forums.\n\nThe Mine Ban Treaty was signed in Ottawa in December 1997. It entered into force on March 1, 1999, after 40 states had ratified it. The campaign and its coordinator, Jody Williams, received the 1997 Nobel Peace Prize.\n\nNot every state has joined. In 2025 five treaty members bordering Russia (Estonia, Finland, Latvia, Lithuania and Poland) gave notice that they would leave. Their withdrawals took effect between December 2025 and February 2026. Ukraine, which is at war, said in 2025 that it would suspend the treaty, but the other members said the treaty does not allow this.", label:"Case: NGOs and a treaty"},
      {h:"Your turn 2"},
      "The claim: “NGOs can help create international law.” In your notes, write (a) two pieces of evidence for it from the landmines case, and (b) one limit the case also shows. The model answer is at the start of the next part."
    ]},
    {h:"Companies and armed groups", body:[
      "**Answer to Your turn 2 (a model).** (a) Six NGOs started the campaign in 1992, and it led to a treaty signed in 1997 and in force in 1999. The campaign won the Nobel Peace Prize for this work. (b) Only states could sign and ratify the treaty, so the NGOs needed governments. And states can stay out or leave, as five did in 2025–2026.",
      "A [[multinational-corporation|multinational corporation]] (MNC) is a company that owns or controls operations in more than one country. Companies have long shaped world politics. The English East India Company, chartered in 1600, came to rule large parts of South Asia with its own army.",
      "Today’s multinationals decide where factories go, move money between countries and lobby governments on trade and tax rules. Their choices can matter as much to a small country as those of a foreign government.",
      "A [[non-state-armed-group|non-state armed group]] uses or threatens violence but isn’t part of a state’s armed forces. Examples are rebel movements, militias, some criminal organizations and terrorist groups. Some control territory, collect taxes and run courts.",
      "Many civil wars end only when such a group signs a peace deal. For example, Colombia’s government and the FARC rebels signed a peace agreement in 2016. The Red Cross (ICRC) talks with armed groups so that it can reach civilians and detainees. Talking with them doesn’t mean approving of them.",
      {table:[["Actor","Who belongs","Examples"],["IGO","States","UN, African Union, ASEAN, WHO"],["NGO","Private people and groups, not for profit","Red Cross (ICRC), Amnesty, MSF"],["Multinational corporation","Owners and shareholders, for profit","Car makers, mining, tech, shipping firms"],["Non-state armed group","Fighters outside state forces","Rebel groups, militias"]]}
    ]},
    {h:"Your turn: test an actor", body:[
      "Now try the four questions on an actor of a kind you have just met.",
      {h:"Your turn 3"},
      "Use the four questions from the start of this lesson on the case below. In your notes, write one line for each question. The model answer is at the start of the next part.",
      {ex:"A rebel group controls a mountain valley. About 3,000 fighters belong to it. It taxes trucks on the valley road and sells timber across the border. Local leaders in the valley can complain to its commander. It has signed a ceasefire with the government twice, through talks hosted by a neighboring state.", label:"Your turn 3: the case (invented)"}
    ]},
    {h:"Cities and individuals", body:[
      "**Answer to Your turn 3 (a model).** (1) Members: about 3,000 fighters. (2) Resources: the ability to use force, control of land and a road, and money from taxes and timber. (3) Accountability: weak; local leaders can complain to the commander, but no voters or courts hold it to account. (4) Arenas: the battlefield, the cross-border timber market, and peace talks hosted by another state.",
      "Individuals can matter too. The Kenyan environmentalist Wangari Maathai founded the Green Belt Movement, which planted millions of trees. In 2004 she became the first African woman to win the Nobel Peace Prize. Malala Yousafzai was shot by the Pakistani Taliban for campaigning for girls’ education. She shared the 2014 Nobel Peace Prize with India’s Kailash Satyarthi, who campaigns against child labor.",
      "Leaders, diplomats, investors and people who post online can all affect events in other countries.",
      "Cities act abroad as well, a practice called **[[city-diplomacy|city diplomacy]]**. Mayors sign partnership agreements and speak at UN climate conferences. They join networks such as C40, a network of large cities working on climate change, founded in 2005. Cities can’t sign treaties as states do. But they run transport, buildings and waste, where much of the action on climate happens.",
      "So who matters most? Most IR scholars would say states remain central, especially great powers. But the others increasingly shape the agenda, the information and the rules. Scholars describe a shift from a purely *inter-national* picture (between states) to a *trans-national* one, in which people, money, ideas and organizations cross borders on their own."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The UN is a world government.","The UN is an IGO whose members are states. It has no general power to make laws for them or police them."],["NGOs are just charities with no political role.","Many NGOs set agendas, monitor states and help write treaties."],["Only states matter in IR.","States are central, but IGOs, NGOs, companies, armed groups, cities and individuals all act across borders."],["Anything called an NGO is independent.","Some are set up or funded by governments. Check who funds a group and to whom it answers."]]}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["intergovernmental-organization","ngo","multinational-corporation","non-state-armed-group","city-diplomacy"]}
    ]}
   ],
   try:[
    {id:"e2u21-l9-x1", after:2, type:"mcq", q:"A group calls itself an NGO, but most of its money comes from one government, which also appoints its board. Which of the four questions best reveals the problem?", options:[
      {t:"To whom does it answer?", ok:true, why:"Right. If a government funds it and picks its leaders, the group answers to that government, so it may not be independent. Critics call such groups GONGOs."},
      {t:"Where does it act?", why:"Where it acts matters, but it doesn’t reveal whether the group is independent of governments."},
      {t:"How large is its budget?", why:"Size alone says nothing about independence. The issue is who controls it."},
      {t:"Is it for profit?", why:"It may well be not-for-profit. The problem is its tie to one government."}
    ]},
    {id:"e2u21-l3-x5", after:3, type:"order", q:"Put the steps of the Mine Ban Treaty’s story in order, from campaign to law.", items:[
      {t:"Six NGOs launch the International Campaign to Ban Landmines", why:"1992: the campaign starts outside governments."},
      {t:"Supportive governments join the campaign and negotiate a treaty text", why:"NGOs needed states: only states can make a treaty."},
      {t:"States sign the treaty in Ottawa", why:"December 1997. Signing shows intent to be bound but doesn’t yet make the treaty law."},
      {t:"Forty states ratify, the number the treaty requires", why:"Ratification is each state’s formal consent to be bound, usually after approval at home."},
      {t:"The treaty enters into force", why:"March 1, 1999: from then on it binds the states that have ratified it."}
    ]},
    {id:"e2u21-l3-x3", after:4, type:"sort", q:"Which kind of actor is each one?", buckets:["IGO","NGO","Multinational corporation","Non-state armed group"], items:[
      {t:"The World Health Organization, whose members are states", b:0, why:"An organization set up by and made of states: an IGO."},
      {t:"Médecins Sans Frontières, a private medical charity working in many countries", b:1, why:"Private, not-for-profit and independent of governments: an NGO."},
      {t:"A mining company with mines in five countries and its headquarters in a sixth", b:2, why:"A for-profit firm controlling operations in several countries: a multinational corporation."},
      {t:"A rebel movement that controls a mountain region and fights the national army", b:3, why:"It uses violence and isn’t part of the state’s forces: a non-state armed group."},
      {t:"ASEAN, the Association of Southeast Asian Nations", b:0, why:"Its members are states in Southeast Asia, so it is an IGO."},
      {t:"Amnesty International, a human rights campaign group", b:1, why:"A private, not-for-profit group independent of governments: an NGO."},
      {t:"A car maker with factories in Mexico, Thailand and Morocco", b:2, why:"A company operating in several countries."}
    ]},
    {id:"e2u21-l3-x4", after:6, type:"match", q:"Match each actor to the way it shaped world politics.", pairs:[
      ["An individual","Wangari Maathai’s tree-planting movement and 2004 Nobel Peace Prize","One person can shift agendas and inspire movements across borders."],
      ["A coalition of NGOs","The campaign that led to the 1997 Mine Ban Treaty","NGOs pushed governments to negotiate and sign a new treaty."],
      ["A network of cities","Mayors working together on climate action through C40","Cities act abroad on issues they control, such as transport and buildings."],
      ["An IGO","Shared postal rules that let packages cross almost every border","The Universal Postal Union (1874) sets common rules for its member states."],
      ["A multinational corporation","Choosing which country gets a new factory and its jobs","Companies’ investment decisions affect governments and workers far away."]
    ]},
    {id:"e2u21-l3-x6", after:6, type:"spot", q:"Mei wrote this paragraph about world politics. Tap each claim that is **wrong**.", ask:"wrong", parts:[
      {t:"In IR, anarchy means there is no authority above states.", flag:false, why:"Correct: that is the technical meaning."},
      " ",
      {t:"That is why there is no cooperation between countries at all.", flag:true, why:"Wrong. Anarchy coexists with a great deal of cooperation: trade agreements, alliances, aviation and postal rules, and more."},
      " ",
      {t:"Diplomats are protected by the 1961 Vienna Convention on Diplomatic Relations.", flag:false, why:"Correct: it protects embassies and gives diplomats immunity."},
      " ",
      {t:"The UN is a world government that passes laws every country must obey.", flag:true, why:"Wrong. The UN is an organization of states. Its General Assembly mostly makes recommendations; only some Security Council decisions are binding, and there is no general law-making power."},
      " ",
      {t:"Non-state actors such as NGOs and companies also influence international affairs.", flag:false, why:"Correct: IR increasingly studies them alongside states."}
    ]},
    {id:"e2u21-l9-x2", after:8, type:"explain", q:"Someone says: “Only states matter in world politics.” Write a reply that gives the strongest point in favor of this view and two examples against it.", size:"3–5 sentences", hint:"What can states do that no other actor can? Then think of an NGO, a company, a city or a person.", model:"States are still the main actors: only they can sign treaties, hold seats at the UN and command national armies, so the view has a real point. But other actors shape what states do. A coalition of NGOs started the campaign that led to the 1997 Mine Ban Treaty. Multinational companies decide where factories and jobs go, which can matter to a small country as much as a foreign government does. So a better statement is that states are central, but many other actors shape the agenda and the rules.", points:["Gives a fair point in favor of the view, such as only states can sign treaties", "Gives one example of a non-state actor shaping world politics", "Gives a second, different example", "Ends with a balanced conclusion"]}
   ],
   apply:{
    intro:"Map the actors in the news and look one up in detail. A phone and free websites are enough.",
    tasks:[
     {t:"Map the actors in one news story", how:[
       "Choose one international news story from this week.",
       "List every actor mentioned. Label each one: state, IGO, NGO, company, armed group, city or individual.",
       "Circle the one you think has the most influence in the story, and write one sentence on why."
     ], write:"The story… Actors and their types… Most influential and why…"},
     {t:"Four questions about one organization", how:[
       "Pick one organization you have heard of, such as the Red Cross or Red Crescent, the WHO or a regional organization near you.",
       "On its official website, find who its members or funders are and what it says it does.",
       "Answer the four questions: members, resources, accountability, arenas. Then decide whether it is an IGO or an NGO."
     ], write:"Organization… Members… Resources… Answers to… Where it acts… IGO or NGO…"},
     {t:"Your city abroad", how:[
       "Search for your city’s or region’s name with words such as “sister city”, “partner city” or “climate network”.",
       "Note any partnerships or networks it belongs to.",
       "Write one thing the city can do abroad and one thing only the national government can do."
     ], write:"City… Partnerships or networks… What the city can do… What only the state can do…"}
    ],
    proof:"A labeled list of the actors in one news story. A four-question profile of one organization. Notes on one city’s links abroad."
   },
   read:[
    {book:"eir", where:"Chapter 3 “One World, Many Actors” (Carmen Gebhard)", note:"Read it after this lesson. As you read, look for the difference between an “inter-national” and a “trans-national” view of the world."},
    {book:"ospol", where:"Chapter 14, section 14.2 “Understanding the Different Types of Actors in the International System”", note:"A second, gentler explanation of the different actors."}
   ]
  },
  /* ===================== LESSON 8 · Levels of analysis ===================== */
  {id:"e2u21-l4", title:"Levels of analysis: three ways to explain one event", minutes:90,
   hook:{q:"In 1959 the political scientist Kenneth Waltz asked a simple question: where should we look for the causes of war? What was his answer?", options:["Only in human nature","Only in what kind of government a country has","Only in the international system","In all three, which he called three “images”, while stressing that the system makes war possible"], answer:3, reveal:"**All three.** In *Man, the State, and War* (1959) Waltz sorted explanations of war into three “images”: human nature and individuals, the inner make-up of states, and the international system. He argued the third matters most for understanding why war is always *possible*: with no authority above states, nothing stops it. This lesson turns his images into a tool you can use on any event, from a war to a treaty."},
   goals:[
     "Explain what levels of analysis are and why IR uses them",
     "Describe the individual, state and system levels, and what evidence each looks at",
     "Summarize Waltz’s three images and Singer’s level-of-analysis problem",
     "Explain one act of cooperation (the Montreal Protocol) and one turning point (the end of the Cold War) at three levels"
   ],
   learn:[
    {h:"Zooming in and out", body:[
      {lead:"Imagine a satellite photo of a city, then a photo of one street, then a close-up of one face. All three are true pictures of the same place. Each shows things the others can’t."},
      "Explaining a world event works the same way. You can zoom in on the people who made the decisions. You can zoom out to the country they led. Or you can zoom all the way out to the whole system of states. IR scholars call these [[levels-of-analysis|levels of analysis]]: the scale at which you look for the causes of what happens.",
      "Why bother? Because the same event can have causes at every scale. And people often argue past each other because they are looking at different levels without noticing. One person says a war happened because a leader was reckless. Another says it happened because the country was a dictatorship. A third says rising powers always clash. They might all be partly right.",
      "Most introductory textbooks use three levels, as OpenStax does: the **individual**, the **state** and the **system**. Some add a fourth, such as the **group** level (organizations, parties, lobbies) used in the E-IR textbook. The number matters less than being clear which level you are using."
    ]},
    {h:"The three levels", body:[
      "The three levels fit inside each other like rings: one person at the center, the country around them, and the whole system of states on the outside.",
      {fig:'<svg viewBox="0 0 340 470"><circle class="d-lup" cx="170" cy="168" r="160" stroke-width="2"/><circle class="d-sage" cx="170" cy="198" r="110" stroke-width="2"/><circle class="d-gold" cx="170" cy="226" r="60" stroke-width="2"/><text x="170" y="34" text-anchor="middle">System level</text><text class="s" x="170" y="52" text-anchor="middle">power between states, anarchy,</text><text class="s" x="170" y="68" text-anchor="middle">alliances, world economy</text><text x="170" y="112" text-anchor="middle">State level</text><text class="s" x="170" y="130" text-anchor="middle">government type, elections,</text><text class="s" x="170" y="146" text-anchor="middle">economy, identity, agencies</text><text x="170" y="216" text-anchor="middle">Individual</text><text class="s" x="170" y="234" text-anchor="middle">beliefs, character,</text><text class="s" x="170" y="250" text-anchor="middle">perceptions</text><rect class="d-panel" x="6" y="344" width="328" height="118" rx="12" stroke-width="1.5"/><text x="18" y="368">Ask at each level:</text><text class="s" x="18" y="392">Individual: what did the leaders believe and want?</text><text class="s" x="18" y="416">State: what pushed from inside the country?</text><text class="s" x="18" y="440">System: what did the distribution of power</text><text class="s" x="18" y="456">and the lack of a world authority push states to do?</text></svg>', alt:"Three nested circles. The outer circle is the system level: power between states, anarchy, alliances and the world economy. Inside it is the state level: government type, elections, economy, identity and agencies. At the center is the individual: beliefs, character and perceptions. Below, a box gives the question to ask at each level. What did the leaders believe and want? What pushed from inside the country? What did the spread of power, and the lack of a world authority, push states to do?", cap:"The three levels of analysis, nested inside each other like rings. Each ring asks a different question about the same event."},
      "The **individual level** treats people as the key. Leaders misjudge rivals, take risks, hold grudges or follow their advisers. Psychology matters here: research on **misperception** shows that leaders often see others’ actions as more hostile and more planned than they are.",
      "The **state level** treats what happens inside countries as the key. Are democracies different from dictatorships in how they go to war? Does an election, an economic crisis or a powerful industry push a government toward a decision? The political scientist Graham Allison showed in *Essence of Decision* (1971) how the routines and rivalries of government agencies (the [[bureaucracy]]) shape what leaders can do. A rule of thumb: when an organization such as an army or a ministry acts through its routines and plans, that is the state level, even though people work inside it. The individual level is about one person’s own beliefs and choices.",
      "The **system level** treats the setting as the key. If there is no authority above states, and power is spread unevenly, then states in similar positions may act alike whoever leads them. The number of great powers (the system’s [[polarity]], covered in Lesson 11) and the pattern of alliances can make some outcomes far more likely than others.",
      {table:[["Level","Where it looks","A typical question"],["Individual","Leaders and decision-makers: their beliefs, personalities, health, mistakes and perceptions","Would this have happened with a different leader?"],["State","Inside the country: the kind of government, elections, public views, the economy, a sense of who “we” are, and groups that push for their interests","What pressures at home pushed the government this way?"],["System","Between states: how power is spread, the lack of a world government, alliances, the world economy and shared rules","What would almost any state have done in this position?"]]}
    ]},
    {h:"Your turn: why Arland left", body:[
      "Now try the three levels on one invented decision.",
      {h:"Your turn 1"},
      "Each sentence explains why an invented country, Arland, left a regional fishing agreement. In your notes, label each one **individual**, **state** or **system**. The answers are at the start of the next part.",
      {ol:[
        "Arland’s new prime minister had always distrusted the agreement and said so in her first speech.",
        "Arland’s fishing industry lobbied hard, and an election was six months away.",
        "A larger power had just offered Arland a better fishing deal of its own.",
        "Two parts of Arland’s government disagreed about the deal, and the fishing office won."
      ]}
    ]},
    {h:"Example: saving the ozone layer", body:[
      "**Answers to Your turn 1.** (1) Individual: one leader’s beliefs. (2) State: industry pressure and an election at home. (3) System: a rival offer from another state changes Arland’s options. (4) State: a contest between agencies inside the government (some textbooks would call it the group level).",
      "Levels work for cooperation as well as for war. Here is a case of cooperation.",
      "In 1974 the chemists Mario Molina and F. Sherwood Rowland warned that CFCs, chemicals then used in spray cans and refrigerators, could destroy the ozone layer that shields the Earth from harmful sunlight. In 1985 British scientists reported a deep seasonal “hole” in the ozone layer over Antarctica.",
      "In September 1987 governments signed the **Montreal Protocol**, agreeing to cut the production of CFCs. Later changes turned the cuts into a phase-out. In 2009 it became one of the first two UN treaties that every UN member state had ratified. UN scientific assessments report that the ozone layer is slowly recovering.",
      "Why did so many states agree, when no one could force them to? Each level gives part of the answer.",
      {table:[["Level","One explanation"],["Individual","Scientists such as Molina and Rowland made the danger clear. Mostafa Tolba, head of the UN’s environment body, pushed the talks hard."],["State","In the United States, public worry grew. In 1986 a group of US makers and users of CFCs said the world should consider a global limit on the growth of CFC production, and in 1988 DuPont, the largest maker, said it would stop making them."],["System","The United States, the leading power and the biggest producer, pushed others. A few rich countries made most CFCs, so a deal among them covered most of the problem."]]},
      {key:"A good explanation of a big event usually combines levels, and says clearly what each level adds."}
    ]},
    {h:"Your turn: more about the ozone deal", body:[
      "Now sort some more facts about the same treaty.",
      {h:"Your turn 2"},
      "Here are three more facts about the Montreal Protocol. In your notes, label each one **individual**, **state** or **system**, with a reason. The answers are at the start of the next part.",
      {ol:[
        "In 1988 the US Senate approved the treaty by 83 votes to 0.",
        "The European Community, home to big CFC makers, at first resisted strict cuts.",
        "Poorer countries got ten extra years to phase out CFCs, and a fund set up in 1990, paid for by richer countries, helped them switch."
      ]}
    ]},
    {h:"Waltz’s three images and Singer’s problem", body:[
      "**Answers to Your turn 2.** (1) State: a vote in one country’s parliament is domestic politics. (2) State: industry interests inside the European countries shaped their position. (3) System: it is about the bargain between richer and poorer states, which brought almost every country into the treaty.",
      "Kenneth Waltz ({{kenneth-waltz}}, Unit 22) organized a whole book around levels. In *Man, the State, and War* (1959) he surveyed centuries of thinking about war and sorted it into three **images**:",
      {ol:[
        "**First image: human nature and individuals.** War comes from selfishness, aggression or foolishness in people, especially leaders. (The title’s “man”, the language of the 1950s, means human beings.)",
        "**Second image: the inner structure of states.** War comes from bad kinds of states: some thinkers blamed monarchies, others capitalism, others dictatorships.",
        "**Third image: the international system.** War comes from anarchy itself. With no authority above states, each must judge its own interests and defend itself, and nothing guarantees peace."
      ]},
      "Waltz didn’t say the first two images were useless. He argued that they help explain *particular* wars, while the third explains why war is always *possible*. He later built his theory of neorealism on this base (Unit 22).",
      "In 1961 J. David Singer wrote a famous article on the “level-of-analysis problem”. He compared two levels, the **international system** and the **national state**. He showed that each gives a different picture.",
      {list:[
        "The system level gives the big, comparable view, but tends to treat all states as alike.",
        "The state level gives rich detail, but tends to exaggerate how different each state is."
      ]},
      "His “problem” is that you can’t simply add the two pictures together. You need to choose a level for your question, and be clear when you move between them.",
      {tip:"Levels are not theories. They are places to look. Theories (Unit 22) make claims about which level matters most. Neorealism stresses the system, for example, while some liberal and constructivist theories look closely at what happens inside states."}
    ]},
    {h:"Your turn: the end of the Cold War", body:[
      "The Cold War was the long rivalry between the United States and the Soviet Union (Lesson 11 tells its story). Between 1989 and 1991 it ended, without a war between the two. Historians still debate why.",
      {h:"Your turn 3"},
      "In your notes, label each fact **individual**, **state** or **system**. Then write one sentence on which level you find most convincing, and why. The answers are at the start of the next part.",
      {ol:[
        "Mikhail Gorbachev, the Soviet leader from 1985, chose reform, and in 1989 he did not send troops to stop the revolutions in Eastern Europe.",
        "The Soviet economy had grown slowly for years, and falling oil prices in the mid-1980s cut its income.",
        "The United States spent heavily on its military in the early 1980s. This made the arms race between the two superpowers more costly for the Soviet Union to keep up with.",
        "Gorbachev and his advisers came to believe that Western Europe was not a real threat.",
        "In 1987 the two superpowers signed a treaty with each other that removed a whole class of nuclear missiles."
      ]}
    ]},
    {h:"Using the levels well", body:[
      "**Answers to Your turn 3.** (1) Individual: one leader’s choices. (2) State: the Soviet Union’s own economy. (3) System: the point is the arms race between the two superpowers, not US politics at home. (4) Individual: leaders’ beliefs. (Constructivist scholars stress such changes in ideas, Unit 22.) (5) System: an agreement shaping relations between the two states. Any level can be your “most convincing” one, if your reason says what that level explains that the others don’t.",
      "A few habits make the levels useful rather than confusing:",
      {list:[
        "**Match the level to the question.** “Why did this leader decide on Tuesday?” points to the individual. “Why do rising powers and leading powers so often clash?” points to the system.",
        "**Name the level you are using.** If you move from leaders to alliances halfway through an argument, say so. Singer’s warning was about sliding between levels without noticing.",
        "**Beware one-cause stories.** “The war happened because of one bullet” or “because of human nature” usually hides other levels at work. And human nature is roughly the same everywhere and at all times, so on its own it can’t explain why wars happen at some times and not at others."
      ]},
      {list:[
        "**Remember who is missing.** A focus on leaders, states and great powers can leave many people out. Feminist and postcolonial scholars point to soldiers, civilians, women, colonized peoples and the everyday work that keeps states running ({{feminism-ir}}, {{postcolonialism-ir}}, Unit 22)."
      ]},
      {warn:"A level of analysis is not a verdict. Saying “the system made war likely” doesn’t excuse the leaders who chose it. And saying “a leader chose war” doesn’t mean the system played no part."},
      {table:[["Misconception","Closer to the truth"],["Only one level can be right.","Most big events have causes at several levels. The question is how much each matters."],["The system level ignores people.","It sets them aside on purpose, to see patterns that hold whoever is in charge."],["Levels and theories are the same thing.","Levels are where you look. Theories claim which level matters most and why."]]}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["levels-of-analysis","foreign-policy"]}
    ]}
   ],
   try:[
    {id:"e2u21-l4-x1", after:2, type:"sort", q:"At which level of analysis is each explanation of a war pitched?", buckets:["Individual","State","System"], items:[
      {t:"The leader was too confident after early victories and ignored warnings from advisers.", b:0, why:"It points to one person’s judgment and personality: the individual level."},
      {t:"An election was coming, and the governing party wanted to look tough.", b:1, why:"Domestic politics inside the country: the state level."},
      {t:"Two rival alliance blocs had formed, so a local quarrel pulled in every great power.", b:2, why:"The pattern of alliances between states is a feature of the system."},
      {t:"With no authority above states, each prepared for the worst and armed itself.", b:2, why:"Anarchy, the lack of a world authority, is the classic system-level cause (Waltz’s third image)."},
      {t:"The foreign minister wrongly believed the rival would back down.", b:0, why:"A misperception in one decision-maker’s mind: the individual level."},
      {t:"The army’s generals had a single rigid mobilization plan and pressed the government to use it.", b:1, why:"An organization inside the state shaping its choices: the state level (some textbooks would call it a group level)."},
      {t:"A rising power was quickly catching up with the leading power.", b:2, why:"A shift in the distribution of power among states: the system level."}
    ]},
    {id:"e2u21-l4-x5", after:4, type:"mcq", q:"Which explanation of the Montreal Protocol’s success is pitched at the **system** level?", options:[
      {t:"The leading power pushed others, and a few rich producer states agreed among themselves.", ok:true, why:"Right. The spread of power and production among states, and the bargain between them, describe the system level."},
      {t:"Mostafa Tolba, head of the UN Environment Programme, pushed the negotiators hard at every meeting.", why:"One person’s drive points to the individual level."},
      {t:"US chemical companies came to accept limits once they had substitute chemicals.", why:"Industry interests inside one country are a state-level explanation."},
      {t:"Two scientists’ 1974 warning made the danger clear.", why:"The work of particular people points to the individual level."}
    ]},
    {id:"e2u21-l4-x2", after:5, type:"match", q:"Match each of Waltz’s three images to the cause of war it points to.", pairs:[
      ["First image","Human nature and the choices of individual leaders","Waltz’s first image looks at people: selfishness, aggression, foolishness."],
      ["Second image","The internal structure of states, such as their type of government","The second image blames certain kinds of states."],
      ["Third image","International anarchy: no authority above states","The third image looks at the system itself."]
    ]},
    {id:"e2u21-l4-x3", after:5, type:"mcq", q:"According to Waltz, what does the third image (the international system) explain best?", options:[
      {t:"Why war is always possible: with no authority above states, nothing prevents it.", ok:true, why:"Right. Waltz saw anarchy as the permissive cause of war, while the first two images help explain particular wars."},
      {t:"Exactly which leader started each war.", why:"That is a first-image question about individuals."},
      {t:"Why democracies never fight anyone.", why:"That is a second-image claim about kinds of states, and it isn’t what Waltz argued."},
      {t:"Why war will end once every state has the same government.", why:"Waltz was skeptical of such second-image hopes: even good states exist in anarchy."}
    ]},
    {id:"e2u21-l4-x4", after:5, type:"mcq", q:"What was J. David Singer’s “level-of-analysis problem” (1961)?", options:[
      {t:"Different levels give different pictures, so choose one with care.", ok:true, why:"Right. The system level and the state level give different pictures of world politics. So analysts must choose a level for their question. They must also be careful when moving between levels. Singer compared the two levels and showed what each one reveals and hides. He warned against mixing them without noticing."},
      {t:"Only the individual level can explain anything in IR.", why:"Singer compared the system and the national state. He didn’t claim that individuals explain everything."},
      {t:"There are exactly seven levels, and all must always be used together.", why:"Singer discussed two main levels and stressed choosing between them."},
      {t:"Levels of analysis are useless and should be abandoned.", why:"He wanted the levels used carefully, not dropped."}
    ]},
    {id:"e2u21-l4-x6", after:8, type:"spot", q:"Dmitri wrote this for an essay. Tap each claim that is **wrong or oversimplified**.", ask:"wrong or oversimplified", parts:[
      {t:"Governments signed the Montreal Protocol in 1987 to protect the ozone layer.", flag:false, why:"Correct: it was signed in September 1987."},
      " ",
      {t:"Its success is fully explained by one official’s personality.", flag:true, why:"Oversimplified. Individuals mattered, but so did pressures inside states and the bargain between rich and poor states."},
      " ",
      {t:"Waltz sorted explanations of war into three images: individuals, states and the international system.", flag:false, why:"Correct: that is the structure of *Man, the State, and War* (1959)."},
      " ",
      {t:"Every country joined at once in 1987, with no special terms for poorer countries.", flag:true, why:"Wrong. Membership grew over time and became universal only in 2009, and poorer countries got extra time and a fund to help them switch."},
      " ",
      {t:"Using several levels helps organize the debate about causes.", flag:false, why:"Correct: the levels show what each explanation is claiming."}
    ]},
    {id:"e2u21-l4-x7", after:8, type:"mcq", q:"Hana asks: “Why have wars between powerful states happened again and again over centuries, under very different leaders and governments?” Which level fits her question best?", options:[
      {t:"The system level, because the pattern repeats whoever leads and whatever kind of state they run.", ok:true, why:"Right. A pattern that survives changes of leaders and regimes points to something about the system itself."},
      {t:"The individual level, because each war had particular leaders.", why:"Leaders differ from war to war, so they can’t explain a pattern that repeats across all of them."},
      {t:"The state level, because each country had a different government.", why:"If many kinds of government all ended up at war, the type of government can’t be the main explanation of the pattern."},
      {t:"No level can help, because wars have no causes.", why:"IR assumes wars have causes that can be studied, even if they are complex."}
    ]},
    {id:"e2u21-l4-x8", after:8, type:"explain", q:"A government suddenly pulls out of a regional trade agreement. Suggest one possible cause at each level of analysis, and explain why a good explanation says which level each claim belongs to.", size:"4–5 sentences", model:"At the individual level, a new leader might distrust the agreement or want to look tough. At the state level, pressure at home could matter. Examples are an election, struggling industries, or interest groups that blame the deal for lost jobs. At the system level, a shift in how power is spread might push any government in that position the same way. For example, a rival power might offer a better deal. These can all be true at once. Singer warned against sliding between levels without noticing. Naming the level makes clear what each claim adds. It also shows what evidence would test it.", points:["Gives an individual-level cause, about a leader", "Gives a state-level cause, about pressures inside the country", "Gives a system-level cause, about the setting between states", "Explains why naming the level matters (Singer’s warning)"]}
   ],
   apply:{
    intro:"Practice switching levels on events you choose. Work from news reports or history pages you can read for free.",
    tasks:[
     {t:"Explain one news event at three levels", how:[
       "Choose a recent international decision: a summit, a sanction, a trade deal, a peace agreement.",
       "Write one sentence explaining it at the individual level, one at the state level and one at the system level.",
       "Decide which explanation you find most convincing, and say what evidence would test it."
     ], write:"The event… Individual… State… System… Most convincing, and how I’d test it…"},
     {t:"Find the level in an article", how:[
       "Read one analysis or opinion piece about international affairs.",
       "Note the main explanation it gives.",
       "Name the level it works at, and one level it leaves out. What might that missing level add?"
     ], write:"The article… Main explanation… Its level… Missing level and what it might add…"},
     {t:"A historical event of your choice", how:[
       "Pick a historical event that matters where you live or to your family: an independence day, a treaty, a war, a migration.",
       "Write a short explanation at the level you think matters most.",
       "Then add one sentence at another level that complicates your first explanation."
     ], write:"The event… Main reason and its level… A sentence at another level that makes it less simple…"}
    ],
    proof:"Three-level explanations of one current event and one historical event. Notes that name the level an article uses and the one it leaves out."
   },
   read:[
    {book:"ospol", where:"Chapter 14, section 14.4 “Using Levels of Analysis to Understand Conflict”", note:"Read it after this lesson. It uses the individual, state and system levels on a Cold War crisis. As you read, try sorting its points into the three levels yourself."},
    {book:"eir", where:"Chapter 3 “One World, Many Actors” (Carmen Gebhard), the sections on levels of analysis", note:"Uses four levels (system, state, group, individual) and the 2008 financial crisis as its example, and discusses Waltz and Singer."}
   ]
  },
  /* ===================== LESSON 9 · Empires and the spread of Europe's system ===================== */
  {id:"e2u21-l5", title:"Empires, and how Europe’s state system spread", minutes:85,
   hook:{q:"In 1884–1885 European powers met in Berlin to agree on rules for claiming land in Africa. How many African rulers were invited?", options:["None","About half","All of them","Only the emperor of Ethiopia"], answer:0, reveal:"**None.** The Berlin Conference set rules among outside powers, almost all of them European, for claiming African territory. The people whose land was being divided had no seat. Within a few decades almost the whole continent was under European rule. This lesson looks at the world of empires. Then it shows how Europe’s system spread across the globe: by conquest and unequal treaties, and in the end through resistance."},
   goals:[
     "Describe how empires and other ranked systems organized much of the world",
     "Explain how Europe’s great powers managed crises together after 1815",
     "Explain how colonial rule and unfair treaties spread Europe’s system",
     "Give examples of resistance and independence before 1914, from Haiti to Ethiopia"
   ],
   learn:[
    {h:"A world of empires", body:[
      {lead:"For most of history, the world wasn’t divided into equal, sovereign states. It was a patchwork of empires, kingdoms, city-states and peoples who moved with their herds. Many people lived outside any state."},
      "An [[empire]] is a large political unit in which one center rules over many different peoples and territories, usually unequally. Empires were the most common big political form for thousands of years. Think of Rome, the successive Chinese dynasties, the Mali Empire in West Africa and the Inca in the Andes. Think too of the Ottoman Empire (from around 1300 until 1922) or the Mughal Empire in South Asia (1526–1857).",
      "These worlds had their own international relations and rules. In East Asia, for centuries, neighboring kingdoms sent missions and gifts to the Chinese court. In return they received recognition and trading rights. Historians call this the **[[tributary-system|tributary system]]**, though they debate how much it was real hierarchy and how much was ritual.",
      "Around the Indian Ocean, merchants linked East Africa’s Swahili coast, Arabia, India and Southeast Asia. No single ruler controlled their trade.",
      "What most of these systems shared was **hierarchy**. Rulers and peoples were openly ranked, not treated as equals. The idea that every state, big or small, is legally equal is fairly new, and it spread unevenly.",
      {h:"Your turn 1"},
      "In your notes, answer three questions about the tributary system: (a) Who ranked highest? (b) What did neighboring kingdoms give? (c) What did they get in return? The answers are at the start of the next part."
    ]},
    {h:"Europe’s states and the Concert of Europe", body:[
      "**Answers to Your turn 1.** (a) The Chinese emperor and his court. (b) Missions and gifts (the “tribute”). (c) Recognition of their rulers and the right to trade. Notice how different this is from sovereign equality: the order was built on rank, even if, as some historians argue, much of it was ceremony.",
      "In Europe, sovereign territorial states took shape gradually between about the 15th and 18th centuries (Lesson 4 discussed the debate about 1648). These states fought often, and each tried to stop any one of them from dominating the rest.",
      "After the Napoleonic Wars, Europe’s great powers met at the Congress of Vienna (1814–1815). For several decades afterward Austria, Prussia, Russia and Britain, later joined by France, met in conferences. They managed crises and kept a [[balance-of-power|balance of power]] among themselves. This practice is known as the **[[concert-of-europe|Concert of Europe]]**.",
      "The Concert was an early experiment in great powers managing problems together. It also shows hierarchy inside a system of “equal” states: the great powers decided matters that affected smaller states, often without asking them. The League of Nations and the UN later tried to make such management global (Lesson 10)."
    ]},
    {h:"Colonialism and the scramble for Africa", body:[
      "At the same time, European states were building empires overseas. [[colonialism|Colonialism]] is the rule of one people’s territory by a foreign power. It usually comes with settlement, economic exploitation and the claim that the colonized are inferior.",
      "It began with Spanish and Portuguese conquests in the Americas from the 1490s. It grew with the Atlantic slave trade, which forced more than 12 million enslaved Africans onto ships bound for the Americas. Companies played a part too: the English East India Company, chartered in 1600, came to rule much of South Asia with its own army.",
      "In 1884–1885, at the **Berlin Conference**, European powers agreed on rules among themselves for claiming African territory. The Ottoman Empire and the United States also took part. No African rulers were invited. Within a few decades almost the whole continent was under European control. By 1914 only Ethiopia and Liberia were independent.",
      "Borders were drawn in European capitals. Many are straight lines on the map. They often cut across existing communities and kingdoms.",
      {h:"Your turn 2"},
      "The claim: “Many colonial borders in Africa were drawn with little regard for the people living there.” In your notes, decide which of these statements are **evidence for** the claim and which are **not**. The answers are at the start of the next part.",
      {ol:[
        "No African rulers were invited to the Berlin Conference.",
        "Many borders in Africa run in straight lines across deserts and plains.",
        "A border drawn between British and German lands in East Africa split Maasai communities. Today it is the border of Kenya and Tanzania.",
        "Ethiopia defeated an Italian invasion in 1896."
      ]}
    ]},
    {h:"Unequal treaties and the “standard of civilization”", body:[
      "**Answers to Your turn 2.** Evidence for the claim: (1), (2) and (3). Leaving Africans out of the decisions, straight lines that ignore the land and its people, and divided communities all support it. Statement (4) is true and important, but it is about resistance, not about how borders were drawn, so it is not evidence for this claim.",
      "Not everywhere was colonized. But many independent states outside Europe were still treated as less than equal. In the 19th century, many European lawyers saw international law as the law of a “family of nations”: Christian, European states plus a few others. Other states could join only if they met a **“standard of civilization”** set by Europeans. The scholar Gerrit Gong traced this idea in a 1984 book.",
      "Those who didn’t meet the standard were often forced into **[[unequal-treaty|unequal treaties]]**. These treaties gave foreigners special rights, such as being tried in their own consuls’ courts rather than local courts, and fixed low import taxes.",
      {ex:"China: after losing the First Opium War, it signed the Treaty of Nanjing (1842). It handed Hong Kong Island to Britain and opened five ports to British trade. Later treaties added more special rights for foreigners.\n\nJapan: it signed unequal treaties in the 1850s. After rapid reforms it won an end to foreigners’ special courts in 1899 and full control of its own tariffs in 1911.\n\nSiam (today’s Thailand): it kept its independence between British and French colonies, but it also signed unequal treaties from the 1850s.", label:"Example: three unequal treaties"},
      "These ranks were tied to ideas of race. Many Europeans of the time claimed that peoples could be placed on a ladder from “savage” to “civilized”, with themselves at the top. Such ideas were used to justify colonial rule. Today they are rejected, and historians study how they shaped the system.",
      {h:"Your turn 3"},
      "In your notes, write 3–4 sentences comparing the “standard of civilization” with **sovereign equality** (Lesson 4). Checklist: (1) say what sovereign equality means, (2) say what the standard did to non-European states, (3) give one example, (4) say whether the two ideas fit together. A model answer is at the start of the next part."
    ]},
    {h:"Resistance and independence", body:[
      "**Answer to Your turn 3 (a model).** Sovereign equality means every state is equal in law, whatever its size or strength. The “standard of civilization” did the opposite: it let European states decide which other states counted as full equals. For example, China had to accept the Treaty of Nanjing, which gave foreigners special rights on its soil. So the two ideas don’t fit together: in the 19th century, equality was real mostly among European states.",
      "Resistance was constant, and the first great wave of independence came in the Americas. The United States declared independence in 1776. Haiti, in 1804, became the first independent state founded after a successful revolt of enslaved people. Most of Spanish America and Brazil won independence in the 1810s and 1820s.",
      "In Africa, Ethiopia defeated an Italian invasion at the Battle of Adwa in 1896 and stayed independent. In Asia, Siam kept its independence between British and French colonies. Japan, after the Meiji Restoration of 1868, modernized rapidly and became a great power. It then built its own empire, taking Taiwan in 1895 and Korea in 1910.",
      {fig:'<svg viewBox="0 0 340 418"><path class="d-ink" d="M60 18 L60 400" stroke-width="2"/><circle class="d-rose" cx="60" cy="26" r="7" stroke-width="2"/><text x="78" y="31">1490s: conquest of the Americas</text><circle class="d-rose" cx="60" cy="64" r="7" stroke-width="2"/><text x="78" y="69">1600: East India Company</text><circle class="d-sage" cx="60" cy="102" r="7" stroke-width="2"/><text x="78" y="107">1776: US independence</text><circle class="d-sage" cx="60" cy="140" r="7" stroke-width="2"/><text x="78" y="145">1804: Haiti independent</text><circle class="d-gold" cx="60" cy="178" r="7" stroke-width="2"/><text x="78" y="183">1814–15: Congress of Vienna</text><circle class="d-sage" cx="60" cy="216" r="7" stroke-width="2"/><text x="78" y="221">1810s–20s: Spanish America</text><circle class="d-rose" cx="60" cy="254" r="7" stroke-width="2"/><text x="78" y="259">1842: Treaty of Nanjing</text><circle class="d-gold" cx="60" cy="292" r="7" stroke-width="2"/><text x="78" y="297">1868: Meiji Restoration</text><circle class="d-rose" cx="60" cy="330" r="7" stroke-width="2"/><text x="78" y="335">1884–85: Berlin Conference</text><circle class="d-sage" cx="60" cy="368" r="7" stroke-width="2"/><text x="78" y="373">1896: Ethiopia wins at Adwa</text><text class="s" x="170" y="412" text-anchor="middle">Red: conquest · green: independence · gold: other</text></svg>', alt:"A timeline from top to bottom. 1490s: conquest of the Americas. 1600: East India Company. 1776: US independence. 1804: Haiti is free. 1814 to 1815: Congress of Vienna. 1810s and 1820s: Spanish America. 1842: Treaty of Nanjing. 1868: Meiji Restoration. 1884 to 1885: Berlin Conference. 1896: Ethiopia wins at Adwa. Red dots mark conquest. Green dots mark independence. Gold dots mark other events.", cap:"Conquest and resistance ran side by side. The Spanish American independence wars overlapped with the Congress of Vienna."},
      {key:"The modern state system didn’t simply spread because others copied Europe. It spread through conquest, colonial rule and unequal treaties, and then through peoples using the idea of sovereignty to win their freedom."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The world has always been made of equal sovereign states.","Empires and other ranked systems were the norm for most of history."],["Countries that were never colonized were treated as equals.","Many, such as China, Japan and Siam, were forced into unequal treaties."],["Colonized peoples accepted European rule.","Resistance was constant, from Haiti in 1804 to Adwa in 1896 and many other places."],["Europe’s state system spread because others freely copied it.","It spread mainly through conquest and colonial rule, and then through independence movements. Some, such as Japan and Siam, did choose to adopt European forms, but under heavy outside pressure."]]}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["empire","colonialism","tributary-system","concert-of-europe"]}
    ]}
   ],
   try:[
    {id:"e2u21-l5-x9", after:0, type:"mcq", q:"How did the East Asian tributary system differ from the ideal of sovereign equality?", options:[
      {t:"It openly ranked rulers, with the Chinese court at the top.", ok:true, why:"Right. Kingdoms sent missions and gifts and received recognition and trade in return. The order was built on rank, not legal equality (though historians debate how much was ritual)."},
      {t:"It treated every kingdom as an equal with one vote.", why:"That describes the UN General Assembly today, not the tributary system."},
      {t:"It was run by a council of European great powers.", why:"That sounds like the Concert of Europe. The tributary system centered on the Chinese court."},
      {t:"It had no rules at all.", why:"It had detailed rules about missions, gifts, rank and trade."}
    ]},
    {id:"e2u21-l5-x1", after:2, type:"mcq", q:"What did the Berlin Conference of 1884–1885 do?", options:[
      {t:"Outside powers agreed on rules for claiming African territory, with no African rulers present.", ok:true, why:"Right. Almost all of the powers were European. It set terms for the “scramble for Africa” among outsiders, without the people whose land was being divided."},
      {t:"It ended colonial rule in Africa.", why:"The opposite: it helped speed up European colonization of Africa. Most African independence came in the 1950s–1970s."},
      {t:"It founded the League of Nations.", why:"The League began in 1920, after the First World War."},
      {t:"African kingdoms and European powers agreed their borders together, as equal partners at the table.", why:"African rulers weren’t invited; the borders were drawn by Europeans."}
    ]},
    {id:"e2u21-l5-x10", after:3, type:"mcq", q:"Under a 19th-century treaty, a foreign merchant accused of a crime in a port city is tried by his own country’s consul, not by the local courts. What does this show?", options:[
      {t:"An unequal treaty: the host state did not have full authority over its own territory.", ok:true, why:"Right. Special courts for foreigners were a typical feature of unequal treaties, and they broke the host state’s internal sovereignty."},
      {t:"Diplomatic immunity under the 1961 Vienna Convention.", why:"That convention came much later, and it covers diplomats, not ordinary merchants."},
      {t:"The tributary system at work.", why:"The tributary system was built around the Chinese court. These treaties were imposed by Western powers."},
      {t:"Sovereign equality between the two states.", why:"The opposite: one state’s citizens were placed above the other state’s laws."}
    ]},
    {id:"e2u21-l5-x11", after:4, type:"order", q:"Put these events in time order, earliest first.", items:[
      {t:"Haiti becomes independent after a revolt of enslaved people", why:"1804."},
      {t:"The Congress of Vienna reorganizes Europe after Napoleon", why:"1814–1815."},
      {t:"China signs the Treaty of Nanjing after the First Opium War", why:"1842."},
      {t:"Japan’s Meiji Restoration begins rapid reform", why:"1868."},
      {t:"European powers meet in Berlin to set rules for claiming Africa", why:"1884–1885."},
      {t:"Ethiopia defeats an Italian invasion at Adwa", why:"1896."}
    ]},
    {id:"e2u21-l5-x12", after:4, type:"spot", q:"Kenji wrote this summary for a study group. Tap each claim that is **wrong**.", ask:"wrong", parts:[
      {t:"Empires were the most common large political form for thousands of years.", flag:false, why:"Correct."},
      " ",
      {t:"The Concert of Europe gave every European state an equal say.", flag:true, why:"Wrong. The great powers managed crises among themselves and often decided matters for smaller states."},
      " ",
      {t:"Japan avoided colonial rule and later built an empire of its own.", flag:false, why:"Correct: it took Taiwan in 1895 and Korea in 1910."},
      " ",
      {t:"By 1914 every African state was still independent.", flag:true, why:"Wrong. By 1914 only Ethiopia and Liberia were independent; the rest of Africa was under European rule."},
      " ",
      {t:"Haiti became independent in 1804 after a revolt of enslaved people.", flag:false, why:"Correct."}
    ]},
    {id:"e2u21-l5-x8", after:6, type:"explain", q:"Explain why it is misleading to say that the modern system of sovereign states spread around the world because other regions copied Europe.", size:"3–4 sentences", model:"For most of history, empires and other hierarchies organized much of the world. One example is the tributary system in East Asia, in which rulers were openly ranked rather than equal (though historians debate how much of this was ritual). Europe’s state system spread largely through conquest and colonial rule. At the Berlin Conference of 1884–1885, for example, European powers agreed on rules for claiming Africa without inviting any African ruler. Some states that stayed independent, such as Japan and Siam, did adopt European forms by choice, but they did so under heavy pressure from the European powers. Colonized peoples then used the ideas of sovereignty and self-determination to win their freedom, in waves of decolonization. Most new states kept their colonial borders and joined the UN.", points:["Notes that empires and hierarchies were the norm before", "Explains that the system spread mainly through conquest and colonial rule, and that even states that adopted it by choice did so under pressure", "Gives an example, such as the Berlin Conference", "Explains that independence movements used the idea of sovereignty to win freedom"]}
   ],
   apply:{
    intro:"Connect the big story to places you know. Use free sources such as encyclopedias, national archives or museum websites.",
    tasks:[
     {t:"Trace one border", how:[
       "Choose one international border you know or can see on a free online map.",
       "Find out when it was drawn and by whom (a treaty, a colonial agreement, a war, a referendum).",
       "Note whether it follows a natural feature, a straight line or a people’s homeland, and what that suggests about its origin."
     ], write:"The border… When and how it was drawn… What it follows… What that suggests…"},
     {t:"An empire from another point of view", how:[
       "Choose one empire you have heard of, from any region and any century.",
       "Find one source that shows the rulers’ view, and one that shows the view of the people they ruled. A museum page or encyclopedia article that quotes both is enough.",
       "Write how the two views differ."
     ], write:"The empire… The rulers’ view… The ruled people’s view… How they differ…"},
     {t:"An unequal treaty", how:[
       "Search for one unequal treaty: for example the Treaty of Nanjing (1842), the Bowring Treaty with Siam (1855) or the Harris Treaty with Japan (1858).",
       "List two rights it gave foreigners.",
       "Write when and how the country ended those rights."
     ], write:"Treaty… Two rights for foreigners… When and how they ended…"}
    ],
    proof:"The history of one border. Two views of one empire. Notes on one unequal treaty and how it ended."
   },
   read:[
    {book:"eir", where:"Chapter 1 “The Making of the Modern World” (Erik Ringmar)", note:"Read it after this lesson. As you read, look for how the author explains the way Europe’s state system spread to the rest of the world, and compare it with this lesson."}
   ]
  },
  /* ===================== LESSON 10 · World wars to decolonization ===================== */
  {id:"e2u21-l10", title:"From world wars to decolonization", minutes:90,
   hook:{q:"The United Nations started in 1945 with 51 member states. About how many members does it have today?", options:["About 75","About 120","193","About 250"], answer:2, reveal:"**193** (as of December 2026). Membership almost quadrupled, and most of the growth came from decolonization. Dozens of former colonies in Asia, Africa, the Caribbean and the Pacific became independent states and joined. This lesson tells how a world of empires turned into a world of states. It starts with the First World War and sees the story from many regions."},
   goals:[
     "Explain the “Wilsonian moment” of 1919 and why it disappointed people in the colonies",
     "Describe the League of Nations, the mandate system and the founding of the UN",
     "Describe the waves of decolonization, and read UN membership figures",
     "Explain the Bandung Conference, non-alignment and the term “Global South”"
   ],
   learn:[
    {h:"The First World War and a broken promise", body:[
      "The First World War (1914–1918) destroyed four empires: the German, the Austro-Hungarian, the Russian and the Ottoman.",
      "In January 1918 the US president Woodrow Wilson set out his “Fourteen Points” for peace, including a new association of nations. In speeches that year he also argued that peoples should consent to how they are governed. This idea became known as [[self-determination]] (Lesson 5).",
      "Many people across the colonized world heard Wilson’s words as a promise. The historian Erez Manela calls 1919 “the Wilsonian moment”. Nationalists from Egypt, India, China and Korea appealed to self-determination at the peace conference in Paris.",
      "They were largely ignored: the victors applied the principle mainly in Europe. In 1919 protests broke out in Egypt, India, China and Korea. At the same conference, Japan proposed adding a statement of racial equality to the League’s founding document. That proposal was also blocked.",
      {h:"Your turn 1"},
      "Imagine you are a student in Seoul or Cairo in 1919. In your notes, write 2–3 sentences: what did Wilson’s words seem to promise you, and what actually happened? The model answer is at the start of the next part."
    ]},
    {h:"The League of Nations and the mandates", body:[
      "**Answer to Your turn 1 (a model).** Wilson spoke of peoples choosing how they are governed, so it seemed that colonies such as Korea or Egypt might win the right to rule themselves. But at Paris the victors applied self-determination mainly to Europe, and the requests from Korea and Egypt were not heard. Many people felt betrayed, and protests followed in 1919.",
      "The **League of Nations** began work in 1920. It was the first organization that aimed to keep peace worldwide. The United States never joined. The League settled some disputes, but it failed to stop aggression in the 1930s: Japan’s invasion of Manchuria (1931, Lesson 3) and Italy’s invasion of Ethiopia (1935).",
      "The League also ran the **[[mandate-system|mandate system]]**. Former German colonies and Ottoman lands were placed under the rule of victorious powers such as Britain and France, supervised by the League. They were ranked by how soon they were thought “ready” for self-government. Critics then and now saw it as colonialism under a new name. Supporters saw it as the first international oversight of colonial rule.",
      "The Second World War followed. In Asia fighting between Japan and China began in 1937; in Europe the war began in 1939. It ended in 1945, after tens of millions of deaths, including the Holocaust and the atomic bombings of Hiroshima and Nagasaki."
    ]},
    {h:"The United Nations, 1945", body:[
      "The **[[united-nations|United Nations]]** was designed to do better than the League. Its Charter was signed in San Francisco on June 26, 1945, and entered into force on 24 October 1945, with 51 original members. Unlike the League, it gave the most powerful states permanent seats and a veto in the Security Council ({{united-nations}}, Unit 23).",
      "The Charter’s opening words speak of “the equal rights of men and women”. Four women signed the Charter. Delegates from Latin America, among them Brazil’s Bertha Lutz, pushed hard for women’s rights to be written in.",
      "As colonies won independence, UN membership rose fast. You can measure that growth with a percentage. **Percentage growth** = (new number − old number) ÷ old number × 100.",
      {ex:"In 1945 the UN had 51 members. In 1955 it had 76.\n\nChange: 76 − 51 = 25\nGrowth: 25 ÷ 51 = 0.49\n0.49 × 100 = 49%\n\nMembership grew by about 49% in ten years.", label:"Example: percentage growth", mono:true},
      {h:"Your turn 2"},
      "In 1960 the UN had 99 members, and in 1970 it had 127. In your notes, work out (a) the percentage growth from 1960 to 1970, and (b) what percentage of the 127 members in 1970 had joined since 1945. Round to whole numbers. Use a calculator, or the practice sheet: if it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=(127-99)/99*100` and tap **Enter**. In A2 type `=(127-51)/127*100` and tap **Enter**. Then tap **‹ Back to the lesson** at the top of the sheet to return. The answers are at the start of the next part.",
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Decolonization", body:[
      "**Answers to Your turn 2.** (a) 127 − 99 = 28. 28 ÷ 99 = 0.283, so about **28%**. (b) 127 − 51 = 76 new members. 76 ÷ 127 = 0.598, so about **60%**. Part (b) is a **share of a total**: divide the part by the whole, then multiply by 100. By 1970, most UN members had not existed as members in 1945.",
      "[[decolonization|Decolonization]] is the process by which colonies became independent states. It happened mostly from the 1940s to the 1970s, with later cases into the 1990s. The UN says that more than 80 former colonies have gained independence since it was created.",
      "In 1960 the UN General Assembly adopted the Declaration on the Granting of Independence to Colonial Countries and Peoples (resolution 1514). It said that all peoples have the right to self-determination. As of 2026 the UN still lists 17 Non-Self-Governing Territories, home to about two million people.",
      "Independence came in waves, region by region:",
      {list:[
        "**Asia, late 1940s:** the Philippines (1946), India and Pakistan (1947), Burma and Sri Lanka (1948), and Indonesia. The partition of British India drove millions of people from their homes. Hundreds of thousands or more were killed; estimates vary widely. Indonesia declared independence in 1945. The Dutch accepted it in 1949, after years of fighting.",
        "**Africa, 1950s–1970s:** Ghana (1957) was one of the first in sub-Saharan Africa. So many states became independent in 1960 that it is called “the Year of Africa”. Algeria won independence in 1962 after a long war against France; Angola and Mozambique in 1975 after wars against Portugal; Zimbabwe in 1980 and Namibia in 1990.",
        "**The Caribbean and the Pacific:** Jamaica and Trinidad and Tobago became independent in 1962. In the same year Samoa became the first Pacific Islands country to win independence from colonial rule. Fiji (1970), Papua New Guinea (1975) and Vanuatu (1980) followed."
      ]},
      "Most new states kept the borders drawn under colonial rule. In 1964 the Organisation of African Unity agreed that African states would keep the borders they had at independence. Redrawing them could have set off endless wars.",
      {fig:'<svg viewBox="0 0 340 366"><text x="170" y="22" text-anchor="middle">UN member states</text><text x="8" y="57">1945</text><rect class="d-lup" x="56" y="40" width="61" height="24" rx="4" stroke-width="1.5"/><text x="123" y="57">51</text><text x="8" y="91">1955</text><rect class="d-lup" x="56" y="74" width="91" height="24" rx="4" stroke-width="1.5"/><text x="153" y="91">76</text><text x="8" y="125">1960</text><rect class="d-gold" x="56" y="108" width="119" height="24" rx="4" stroke-width="1.5"/><text x="181" y="125">99</text><text x="8" y="159">1970</text><rect class="d-lup" x="56" y="142" width="152" height="24" rx="4" stroke-width="1.5"/><text x="214" y="159">127</text><text x="8" y="193">1980</text><rect class="d-lup" x="56" y="176" width="185" height="24" rx="4" stroke-width="1.5"/><text x="247" y="193">154</text><text x="8" y="227">1990</text><rect class="d-lup" x="56" y="210" width="191" height="24" rx="4" stroke-width="1.5"/><text x="253" y="227">159</text><text x="8" y="261">2000</text><rect class="d-sage" x="56" y="244" width="227" height="24" rx="4" stroke-width="1.5"/><text x="289" y="261">189</text><text x="8" y="295">2011</text><rect class="d-lup" x="56" y="278" width="232" height="24" rx="4" stroke-width="1.5"/><text x="294" y="295">193</text><text class="s" x="8" y="328">Gold: 1960, 17 joined (16 African states)</text><text class="s" x="8" y="350">Green: the 1990s rise includes new states from</text><text class="s" x="8" y="364">the Soviet and Yugoslav break-ups (1991–1992)</text></svg>', alt:"Horizontal bar chart of UN member states: 51 in 1945, 76 in 1955, 99 in 1960, 127 in 1970, 154 in 1980, 159 in 1990, 189 in 2000 and 193 in 2011. Notes: in 1960, 17 states joined, 16 of them African; the jump between 1990 and 2000 includes new states after the Soviet Union and Yugoslavia broke up in 1991–1992.", cap:"UN membership by year, from the UN’s own figures. The steepest climbs came with decolonization and with the break-up of the Soviet Union and Yugoslavia."},
      {h:"Your turn 3"},
      "Use the chart. In your notes, answer: (a) Between which two neighboring bars did membership grow by the most members? (b) Which period grew fastest **per year**? (Hint: divide each increase by the number of years.) The answers are at the start of the next part."
    ]},
    {h:"Bandung, non-alignment and the Global South", body:[
      "**Answers to Your turn 3.** (a) 1990 to 2000: from 159 to 189, an increase of 30, much of it from the break-up of the Soviet Union and Yugoslavia. (b) 1955 to 1960: 23 new members in 5 years, about 4.6 a year. Compare 1960–1970 (28 in 10 years, 2.8 a year) and 1990–2000 (30 in 10 years, 3 a year). The fastest growth came at the peak of African independence.",
      "In April 1955, leaders of 29 Asian and African governments met in Bandung, Indonesia. Burma, India, Indonesia, Pakistan and Sri Lanka sponsored the meeting. The **Bandung Conference** called for cooperation in trade and culture, human rights and self-determination. It also called for an end to racial discrimination, and for states to live side by side in peace.",
      "Many newly independent states did not want to be forced to choose sides in the Cold War (Lesson 11). That aim led to the **[[non-aligned-movement|Non-Aligned Movement]]**. Its first summit met in Belgrade, Yugoslavia, in 1961. Its founding leaders included Josip Broz Tito of Yugoslavia, Jawaharlal Nehru of India, Gamal Abdel Nasser of Egypt, Sukarno of Indonesia and Kwame Nkrumah of Ghana. In 1964 developing countries also formed the Group of 77 (G77) at the UN to work together on economic issues.",
      "The new states used their votes in the General Assembly to push against colonialism and racism. They helped put apartheid in South Africa on the UN’s agenda. In 1965 the Assembly adopted a treaty against racial discrimination.",
      "Today people often speak of the [[global-south|Global South]]. The term covers the countries of Africa, Latin America and the Caribbean, and much of Asia and the Pacific. Many of them were once colonies, and most are not among the richest economies.",
      "It is a political and economic idea, not a strict map. Australia and New Zealand lie in the south but aren’t usually counted, while some countries north of the equator are. Its members differ hugely from each other, so the label is a starting point, not a description of any one country.",
      {key:"In about three decades, a world of empires became a world of many sovereign states. The new states then changed the UN’s agenda."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Decolonization happened all at once in 1945.","It came in waves: Asia in the late 1940s, Africa from the 1950s, the Caribbean and the Pacific into the 1980s, and Namibia in 1990."],["Wilson’s self-determination freed the colonies in 1919.","The victors applied it mainly in Europe. Most colonies waited decades."],["Most new states redrew their borders to match their nations.","Most kept colonial borders, partly to avoid endless wars."],["“Global South” is a geographic term.","It is a political and economic grouping, not a line on the map."]]}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["decolonization","self-determination","non-aligned-movement","global-south"]}
    ]}
   ],
   try:[
    {id:"e2u21-l10-x1", after:0, type:"mcq", q:"Why does the historian Erez Manela call 1919 “the Wilsonian moment”?", options:[
      {t:"Colonized peoples hoped Wilson’s talk of self-determination would apply to them.", ok:true, why:"Right. Nationalists across the colonized world hoped this. People from Egypt, India, China and Korea appealed to it at the peace conference. When the victors applied it mainly in Europe, protests broke out."},
      {t:"Wilson freed all the colonies in 1919.", why:"He didn’t. The victors kept their colonies, which is why so many people felt let down."},
      {t:"It was the moment the United Nations was founded.", why:"The UN was founded in 1945. In 1919 the League of Nations was being planned."},
      {t:"The United States joined the League of Nations in 1919, just as Wilson had promised.", why:"The United States never joined the League."}
    ]},
    {id:"e2u21-l10-x2", after:1, type:"mcq", q:"After 1919, a former Ottoman territory is placed under French rule, with reports sent to the League of Nations, until it is judged “ready” to govern itself. What is this?", options:[
      {t:"A League of Nations mandate", ok:true, why:"Right. The mandate system placed former German colonies and Ottoman lands under victorious powers, supervised by the League and ranked by how soon they were thought ready for self-government."},
      {t:"An unequal treaty", why:"Unequal treaties gave foreigners special rights inside independent states, such as China. This territory is ruled by France outright."},
      {t:"A UN trust territory", why:"Trust territories came under the UN after 1945. In this case the League supervises, so it is earlier."},
      {t:"A member of the Non-Aligned Movement", why:"That movement began in 1961 and was made up of independent states."}
    ]},
    {id:"e2u21-l5-x3", after:2, type:"number", q:"UN membership grew from 51 states in 1945 to 99 in 1960. By what **percentage** did it grow over those fifteen years? (Round to the nearest whole number.)", answer:94, tol:1, unit:"%", why:"Change = 99 − 51 = 48 new members. Percentage growth = change ÷ starting value × 100 = 48 ÷ 51 × 100 ≈ 94%. Membership nearly doubled in fifteen years, mostly because of decolonization.", wrongs:[
      {v:48, tol:0.2, why:"48 is the number of new members, not the percentage. Divide it by the starting value, 51, and multiply by 100."},
      {v:48.5, tol:0.25, why:"That divides the change by the 1960 figure (99). Percentage growth always divides by the *starting* value, 51."},
      {v:194, tol:1, why:"That is 99 as a percentage of 51 (the new total is 194% of the old). The *growth* is that minus 100%: 94%."}
    ], hint2:"Find the change first (99 − 51), then divide by the 1945 figure."},
    {id:"e2u21-l10-x3", after:3, type:"match", q:"Match each independence to its year.", pairs:[
      ["India and Pakistan","1947","Independence from Britain, with a violent partition."],
      ["Ghana","1957","One of the first in sub-Saharan Africa."],
      ["Jamaica and Samoa","1962","A Caribbean and a Pacific independence in the same year."],
      ["Angola and Mozambique","1975","After long wars against Portugal."],
      ["Namibia","1990","One of the last African states to win independence."]
    ]},
    {id:"e2u21-l5-x7", after:4, type:"mcq", q:"A news article describes Australia as part of the Global South because it lies south of the equator. What is the problem?", options:[
      {t:"“Global South” is a political and economic grouping, not a line on a map; Australia usually isn’t counted.", ok:true, why:"Right. It is mostly countries with colonial histories that are outside the richest economies. The term describes shared histories and positions in the world economy, not latitude."},
      {t:"There is no problem: every country south of the equator is in the Global South, by definition of the term.", why:"Geography isn’t the test. Many Global South countries lie north of the equator, such as India and most of West Africa."},
      {t:"The term only covers Africa.", why:"It is usually used for much of Africa, Asia, Latin America, the Caribbean and the Pacific."},
      {t:"The term means the Cold War’s Soviet bloc.", why:"The Soviet bloc was sometimes called the “Second World”; Global South is a different idea."}
    ]},
    {id:"e2u21-l10-x4", after:4, type:"explain", q:"Explain what non-alignment meant for a newly independent state in the 1950s and 1960s, and why it appealed to many such states.", size:"3–4 sentences", hint:"Think about the two superpowers, and about what new states had just escaped.", model:"Non-alignment meant refusing to join either superpower’s bloc in the Cold War. Many new states had just escaped colonial rule and did not want to fall under the control of another great power. Staying out of the blocs let them keep their freedom of action and seek aid or trade from both sides. Working together through Bandung, the Non-Aligned Movement and the G77 also gave them a stronger voice at the UN on colonialism, racism and development.", points:["Defines non-alignment as staying out of both Cold War blocs", "Links its appeal to the recent experience of colonial rule", "Mentions freedom of action or dealing with both sides", "Mentions working together, for example through Bandung, the movement or the G77"]}
   ],
   apply:{
    intro:"Connect the big story to places you know. Use free, official sources such as the UN’s website or a national archive.",
    tasks:[
     {t:"One independence story", how:[
       "Choose a country that became independent between 1945 and 1990.",
       "Find out who ruled it before, how independence came (talks, a vote, a war) and the year it joined the UN.",
       "Write one sentence on what was happening elsewhere in the world that year."
     ], write:"Country… Former ruler… How independence came… Year it joined the UN… What else was happening…"},
     {t:"The territories still on the list", how:[
       "Search for the UN page “Non-Self-Governing Territories”.",
       "Choose one territory on the list and note who administers it and how many people live there.",
       "The UN lists three choices for such places: full independence, free association with another state, or joining one. Write them down without picking one."
     ], write:"Territory… Administered by… Population… The choices…"},
     {t:"Read the Bandung communiqué", how:[
       "Search for the Final Communiqué of the Asian-African Conference (Bandung, 1955).",
       "Find its list of principles near the end.",
       "Copy two principles and write what each meant for a newly independent state."
     ], write:"Principle 1… What it meant… Principle 2… What it meant…"}
    ],
    proof:"The independence story of one country. Notes on one territory still on the UN list. Two Bandung principles explained in your own words."
   },
   read:[
    {book:"eir", where:"Chapter 1 “The Making of the Modern World” (Erik Ringmar), the second half", note:"As you read, look for how the author explains decolonization, and whose actions the story stresses: the colonial powers or the colonized peoples."}
   ]
  },
  /* ===================== LESSON 11 · The Cold War and after ===================== */
  {id:"e2u21-l11", title:"The Cold War and after: polarity", minutes:85,
   hook:{q:"During the Cold War (about 1947–1991), did the United States and the Soviet Union ever fight a war directly against each other?", options:["Yes, in Korea","Yes, in 1962","No, never directly","Yes, in Afghanistan"], answer:2, reveal:"**No, never directly.** That is why the rivalry is called “cold”. But it was hot in many other places. In Korea, Vietnam, Angola, Afghanistan and elsewhere, each side backed or fought forces opposed to the other. This lesson tells the story of the Cold War and its end. It also introduces **polarity**: a way to describe how power is spread among the strongest states."},
   goals:[
     "Describe the Cold War, its blocs and the main debates about its origins",
     "Explain why it was “cold” for the superpowers but hot for many others",
     "Describe how it ended, and the jump in UN membership that followed",
     "Say how many “poles” a system has, and why people disagree about today’s world"
   ],
   learn:[
    {h:"Two superpowers", body:[
      {lead:"After 1945 the wartime allies split. Two states, the United States and the Soviet Union, stood far above the rest."},
      "The [[cold-war|Cold War]] (roughly 1947–1991) was a rivalry between the United States and the Soviet Union and their allies. It was also a contest between two ways of running a country: free markets with elections, and communist one-party rule.",
      "It was fought mainly through politics, money, propaganda, spying and arms races, rather than direct war between the two. The US-led alliance NATO was founded in 1949; the Soviet-led Warsaw Pact in 1955. Both sides built huge nuclear arsenals, and [[deterrence]] (the threat of unacceptable retaliation) became central to their strategies.",
      {table:[["Year","Event"],["1949","NATO founded"],["1950–1953","Korean War"],["1955","Warsaw Pact founded"],["1962","Cuban Missile Crisis: the closest the superpowers came to nuclear war"],["1979–1989","Soviet war in Afghanistan"],["1989","Berlin Wall opened"],["1991","Soviet Union dissolves"]]},
      "Historians still argue about who started it. **Traditional** accounts blamed Soviet expansion in Eastern Europe. **Revisionist** historians stressed US economic and strategic ambitions. **Post-revisionists** stress fear on both sides, and so does later work based on newly opened files. In their view, each side read the other’s defensive moves as threats.",
      {h:"Your turn 1"},
      "Read the two invented quotes. In your notes, write which school of historians each one is closest to: traditional, revisionist or post-revisionist. The answers are at the start of the next part.",
      {ol:[
        "“Washington wanted open markets for its goods everywhere, and it built alliances to get them. Moscow was reacting.”",
        "“Each side saw its own moves as defense and the other’s as attack. Fear fed fear.”"
      ]}
    ]},
    {h:"Cold for some, hot for others", body:[
      "**Answers to Your turn 1.** (1) Revisionist: it puts the main blame on US economic ambitions. (2) Post-revisionist: it stresses mutual fear and misperception, a security dilemma like the one in Lesson 6.",
      "It was called “cold” because the two superpowers never fought each other directly. But it was hot in many places. There was the Korean War (1950–1953), and wars in Vietnam, Angola, Afghanistan and Central America. There were also many coups and civil wars in which the superpowers backed opposing sides. Wars like these, where powers fight through others, are often called [[proxy-war|proxy wars]].",
      "So which is the better picture: a long peace or a global war? The historian John Lewis Gaddis called the period “the Long Peace”, because the great powers avoided war with each other for over four decades. The historian Odd Arne Westad, in *The Global Cold War* (2005), shifted attention to Asia, Africa and Latin America, where, he argues, the rivalry’s deadliest effects were felt.",
      "Many newly independent states tried to stay out of the blocs through the Non-Aligned Movement (Lesson 10).",
      {h:"Your turn 2"},
      "In your notes, write 3–4 sentences comparing Gaddis’s “Long Peace” with Westad’s “Global Cold War”. Checklist: (1) what each one focuses on, (2) one fact that supports each, (3) why both can be partly right. The model answer is at the start of the next part."
    ]},
    {h:"How the Cold War ended", body:[
      "**Answer to Your turn 2 (a model).** Gaddis looks at relations between the great powers: the United States and the Soviet Union never fought each other directly in over forty years. Westad looks at the rest of the world, where wars such as those in Korea, Vietnam, Angola and Afghanistan were tied to the rivalry and killed millions. Both can be partly right, because they describe different parts of the world: peace between the superpowers existed alongside war in many other places.",
      "The Cold War ended surprisingly fast and peacefully. The Soviet leader Mikhail Gorbachev introduced reforms in the late 1980s. In 1989 communist governments across Eastern Europe fell, and on November 9, 1989, the Berlin Wall was opened. Germany reunified in 1990. At the end of 1991 the Soviet Union dissolved into 15 independent states.",
      "In Lesson 8 you explained this ending at three levels: Gorbachev’s choices and beliefs, the Soviet economy, and the arms race. Historians still weigh those causes differently.",
      "The break-up of the Soviet Union and of Yugoslavia created many new states. UN membership jumped from 159 in 1990 to 179 by 1992.",
      {ex:"Bipolar: two poles, the United States and the Soviet Union, each leading a bloc. Most other states either joined a bloc, tried to stay non-aligned, or became places where the rivalry was fought by others.", label:"The Cold War in one sentence"}
    ]},
    {h:"Polarity: counting the poles", body:[
      "[[polarity|Polarity]] describes how power is spread among the strongest states, the “poles” of the system:",
      {list:[
        "[[multipolarity|Multipolarity]]: several great powers of about the same strength, as in Europe before 1914.",
        "[[bipolarity|Bipolarity]]: two dominant powers, as in the Cold War.",
        "[[unipolarity|Unipolarity]]: one power far ahead of all others. Many scholars described the United States this way in the 1990s. The commentator Charles Krauthammer called it “the unipolar moment” in an essay in *Foreign Affairs* (its 1990–91 issue)."
      ]},
      {fig:'<svg viewBox="0 0 340 352"><rect class="d-panel" x="6" y="6" width="328" height="104" rx="12" stroke-width="1.5"/><text x="18" y="28">Multipolar</text><text class="s" x="322" y="28" text-anchor="end">several great powers</text><circle class="d-lup" cx="62" cy="72" r="22" stroke-width="2"/><circle class="d-sage" cx="126" cy="72" r="20" stroke-width="2"/><circle class="d-gold" cx="188" cy="72" r="23" stroke-width="2"/><circle class="d-rose" cx="250" cy="72" r="19" stroke-width="2"/><circle class="d-soft" cx="304" cy="76" r="10" stroke-width="1.5"/><rect class="d-panel" x="6" y="122" width="328" height="104" rx="12" stroke-width="1.5"/><text x="18" y="144">Bipolar</text><text class="s" x="322" y="144" text-anchor="end">two superpowers</text><circle class="d-lup" cx="90" cy="186" r="32" stroke-width="2"/><circle class="d-rose" cx="250" cy="186" r="32" stroke-width="2"/><circle class="d-soft" cx="170" cy="200" r="9" stroke-width="1.5"/><circle class="d-soft" cx="148" cy="176" r="7" stroke-width="1.5"/><circle class="d-soft" cx="194" cy="174" r="8" stroke-width="1.5"/><rect class="d-panel" x="6" y="238" width="328" height="106" rx="12" stroke-width="1.5"/><text x="18" y="260">Unipolar</text><text class="s" x="322" y="260" text-anchor="end">one power far ahead</text><circle class="d-gold" cx="110" cy="302" r="38" stroke-width="2"/><circle class="d-soft" cx="196" cy="310" r="12" stroke-width="1.5"/><circle class="d-soft" cx="236" cy="300" r="10" stroke-width="1.5"/><circle class="d-soft" cx="272" cy="314" r="11" stroke-width="1.5"/><circle class="d-soft" cx="306" cy="300" r="9" stroke-width="1.5"/></svg>', alt:"Three panels of circles, where circle size stands for power. Multipolar: four large circles of similar size and one small one. Bipolar: two large circles with a few small ones between them. Unipolar: one very large circle and several small ones.", cap:"Polarity: the number of “poles”, or leading powers. Circle size stands for power."},
      "Polarity matters to many theories. Kenneth Waltz argued that bipolar systems are more stable than multipolar ones, because each superpower knows exactly whom to watch. Critics point to the many proxy wars, and to the role of nuclear weapons, which may explain the superpowers’ caution better than the number of poles.",
      {h:"Your turn 3"},
      "The table shows three **invented** systems. Each number is a state’s share of all the power in its system (a mix of military and economic strength). A share is worked out as part ÷ total × 100, as in Lesson 10’s Your turn 2. In your notes, label each system multipolar, bipolar or unipolar, with a reason. The answers are at the start of the next part.",
      {table:[["System","Largest five states’ shares"],["A","21%, 20%, 19%, 18%, 17%"],["B","38%, 35%, 6%, 5%, 4%"],["C","55%, 12%, 10%, 8%, 6%"]]}
    ]},
    {h:"Today’s debate", body:[
      "**Answers to Your turn 3.** A: multipolar, because five states have about equal shares. B: bipolar, because two states are far ahead of the rest and close to each other. C: unipolar, because one state holds more than four times the share of the next.",
      "Which word fits today’s world is a live debate, and this course takes no side. Some scholars argue the United States is still the single leading power. Some see a new bipolar rivalry between the United States and China. Others describe a multipolar world, with India, Russia, the European Union and others as poles. Amitav Acharya suggests a “multiplex” world, like a cinema showing many films at once, in which many kinds of actors and regions shape order.",
      "Much of the disagreement comes from measurement. What counts as power: armies, the size of an economy, technology, alliances, the ability to attract others? A state can lead on one measure and trail on another. So before you weigh a claim about polarity, ask how the author measures power and what evidence they give.",
      "Other changes since 1991 cut across polarity. [[globalization|Globalization]] tied economies together. The attacks of September 11, 2001, were carried out by al-Qaeda, a non-state group. After the 2008 financial crisis, leaders of the Group of Twenty (G20) economies began meeting regularly. And shared problems such as climate change and pandemics don’t respect any pole. Units 22 to 24 give you the tools to analyze them.",
      {key:"Polarity counts the poles. The count is clear for the Cold War, and debated for today, because it depends on how power is measured."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The Cold War involved no fighting.","The superpowers didn’t fight each other directly, but many wars around the world were linked to their rivalry."],["Historians agree on who started the Cold War.","Traditional, revisionist and post-revisionist accounts still disagree."],["Polarity is easy to measure.","It depends on what counts as power and how gaps are judged."],["Today’s world is clearly unipolar (or bipolar, or multipolar).","Each of these is argued by serious scholars. Weigh their definitions and evidence."]]}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["cold-war","polarity","bipolarity","unipolarity","multipolarity"]}
    ]}
   ],
   try:[
    {id:"e2u21-l11-x1", after:0, type:"mcq", q:"A historian writes that the Cold War grew mainly from mutual fear: each side read the other’s defensive moves as threats. Which school is this closest to?", options:[
      {t:"Post-revisionist", ok:true, why:"Right. Post-revisionist and later archive-based accounts stress mutual misperception, much like a security dilemma."},
      {t:"Traditional", why:"Traditional accounts put the main blame on Soviet expansion."},
      {t:"Revisionist", why:"Revisionist accounts put the main blame on US economic and strategic ambitions."},
      {t:"Non-aligned", why:"Non-alignment was a policy of states staying out of the blocs, not a school of historians."}
    ]},
    {id:"e2u21-l5-x2", after:2, type:"sort", q:"Sort these events into the right period.", buckets:["Before 1914","1914–1945","1945–1991","After 1991"], items:[
      {t:"Haiti becomes independent after a revolt of enslaved people", b:0, why:"1804."},
      {t:"The League of Nations begins work", b:1, why:"1920, after the First World War."},
      {t:"Japan sets up Manchukuo in north-east China", b:1, why:"1932."},
      {t:"Leaders of 29 Asian and African governments meet at Bandung", b:2, why:"April 1955."},
      {t:"The Cuban Missile Crisis", b:2, why:"October 1962."},
      {t:"European powers meet in Berlin to set rules for claiming Africa", b:0, why:"1884–1885."},
      {t:"South Sudan becomes the 193rd member of the UN", b:3, why:"2011."}
    ]},
    {id:"e2u21-l5-x5", after:2, type:"order", q:"Put these events in time order, earliest first.", items:[
      {t:"The Congress of Vienna reorganizes Europe after Napoleon", why:"1814–1815."},
      {t:"The League of Nations begins work", why:"1920."},
      {t:"The UN Charter enters into force with 51 members", why:"October 24, 1945."},
      {t:"The Bandung Conference meets in Indonesia", why:"April 1955."},
      {t:"The UN adopts its Declaration on decolonization (resolution 1514)", why:"1960."},
      {t:"The Berlin Wall is opened", why:"November 9, 1989."},
      {t:"The Soviet Union dissolves into 15 states", why:"End of 1991."}
    ]},
    {id:"e2u21-l5-x6", after:2, type:"spot", q:"Ana is checking a classmate’s paragraph. Tap each claim that is **wrong**.", ask:"wrong", parts:[
      {t:"In 1960, seventeen new states joined the UN, sixteen of them African.", flag:false, why:"Correct, according to the UN’s membership records."},
      " ",
      {t:"Decolonization happened all at once, in 1945.", flag:true, why:"Wrong. It came in waves: the Americas around 1800, Asia in the late 1940s, Africa from the 1950s, the Pacific into the 1980s."},
      " ",
      {t:"Most new states redrew their borders to match their nations.", flag:true, why:"Wrong. Most kept colonial-era borders. In 1964 the Organisation of African Unity agreed to respect the borders inherited at independence."},
      " ",
      {t:"The Bandung Conference of 1955 brought together 29 Asian and African governments.", flag:false, why:"Correct."},
      " ",
      {t:"Because the Cold War was “cold”, no wars were fought during it.", flag:true, why:"Wrong. The superpowers didn’t fight each other directly, but Korea, Vietnam, Angola, Afghanistan and other wars were tied to their rivalry."}
    ]},
    {id:"e2u21-l5-x4", after:3, type:"match", q:"Match each term to the example that best fits it.", pairs:[
      ["Bipolarity","The United States and the Soviet Union leading rival blocs, 1947–1991","Two dominant powers: the Cold War system."],
      ["Unipolarity","The United States as the only superpower in the 1990s","One power far ahead of all others."],
      ["Multipolarity","Several European great powers of similar strength before 1914","Several roughly equal great powers."],
      ["Non-alignment","Newly independent states refusing to join either Cold War bloc","The aim of the Non-Aligned Movement, founded in 1961."],
      ["Decolonization","Seventeen new states joining the UN in 1960","Colonies becoming independent states."]
    ]},
    {id:"e2u21-l11-x2", after:3, type:"number", q:"In an invented system, the five largest states spend 1,200, 400, 300, 200 and 100 billion dollars a year on their armed forces. What **percentage** of the five states’ total does the largest one spend? (Round to the nearest whole number.)", answer:55, tol:1, unit:"%", why:"Total = 1,200 + 400 + 300 + 200 + 100 = 2,200. Share = 1,200 ÷ 2,200 × 100 ≈ 54.5%, so about 55%. On this one measure the largest state spends more than the other four together, which points toward unipolarity. Other measures of power might tell a different story.", wrongs:[
      {v:0.55, tol:0.01, why:"That is the share as a decimal. Multiply by 100 to get a percentage: 55%."},
      {v:300, tol:1, why:"That divides the largest by the second largest (1,200 ÷ 400). The question asks for its share of all five states’ total."},
      {v:183, tol:1, why:"That divides the total by the largest (2,200 ÷ 1,200). Divide the largest by the total instead."},
      {v:120, tol:1, why:"That divides 1,200 by 1,000, but the total of the five is 2,200. Add all five first."}
    ], hint2:"Add the five numbers first, then divide the largest by that total."},
    {id:"e2u21-l11-x3", after:4, type:"explain", q:"Explain why scholars disagree about whether today’s world is unipolar, bipolar or multipolar.", size:"3–4 sentences", hint:"Think about what counts as power, and about how a state can lead on one measure and trail on another.", model:"Polarity depends on how power is measured, and scholars count different things. Some look mainly at military strength, where one state may still be far ahead. Others look at the size of economies, technology or alliances, where two or more states may be close. So the same world can look unipolar on one measure and bipolar or multipolar on another. Some, such as Acharya, argue that the idea of poles leaves out the many other actors and regions that now shape order.", points:["Says the answer depends on how power is measured", "Names at least two kinds of power, such as military, economic or technology", "Explains that one state can lead on one measure and not another", "Mentions that some reject the single-axis picture, or that the course takes no side"]}
   ],
   apply:{
    intro:"Test the big ideas against sources you can find for free. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"A Cold War story from your region", how:[
       "Choose one country or region you know and search for how the Cold War affected it.",
       "Write one event (a war, a coup, an alliance, a non-aligned choice) and its dates.",
       "Decide whether the story fits Gaddis’s “Long Peace”, Westad’s “Global Cold War”, or both."
     ], write:"Country or region… Event and dates… Long Peace, Global Cold War, or both, and why…"},
     {t:"Polarity today: collect the arguments", how:[
       "Find two short articles that say how many leading powers today’s world has: one, two or several.",
       "For each, write the claim and the evidence given.",
       "Do not pick a winner. Note what each author counts as power: military, economic, technology or alliances."
     ], write:"Article 1: claim… evidence… what counts as power… Article 2: claim… evidence… what counts as power…"},
     {t:"Check one number", how:[
       "Find one official or research source that compares countries for a recent year. It can compare military spending or the size of economies.",
       "Note the top three countries and their figures, with the source and year.",
       "Work out the largest one’s share of the three together, and say what polarity this one measure suggests."
     ], write:"Source and year… Top three and figures… Largest one’s share… What this one measure suggests…"}
    ],
    proof:"One Cold War story from a region you know. Two competing descriptions of today’s polarity, with their evidence. One calculated share, with its source and year."
   },
   read:[
    {book:"eir", where:"Chapter 1 “The Making of the Modern World” (Erik Ringmar), the sections on the Cold War", note:"As you read, look for how the author describes the Cold War’s end, and compare it with the three levels you used in Lesson 8."}
   ]
  }
  ],
  checkpoint:["e2u21-q02","e2u21-q06","e2u21-q11","e2u21-q14","e2u21-q18","e2u21-q24","e2u21-q60","e2u21-q31","e2u21-q35","e2u21-q43","e2u21-q39","e2u21-q69"],
  cpBank:[
   {id:"e2u21-cp01", lesson:"e2u21-l1", level:1, q:"Which research question belongs more to **comparative politics** than to IR?", options:[
     {t:"Why did two neighboring countries sign a new fishing agreement last year?", why:"This is about dealings between two states, which is IR’s main territory."},
     {t:"How do election rules differ between Brazil, India and Germany?", ok:true, why:"Right. Comparative politics compares what happens inside different countries, such as elections and constitutions. IR looks mostly at what happens between them."},
     {t:"How did ASEAN members respond together to a regional crisis?", why:"States working together through an international organization is a question about relations across borders. That is IR."},
     {t:"Why do rising powers so often clash with leading powers?", why:"This asks about relations between states in the international system, a classic IR question."}]},
   {id:"e2u21-cp02", lesson:"e2u21-l9", level:1, q:"A shipping firm, owned by shareholders, runs ports in eight countries and lobbies several governments on trade rules. What kind of actor is it?", options:[
     {t:"An intergovernmental organization (IGO)", why:"An IGO’s members are states, set up by agreement between them. This firm is owned by private shareholders."},
     {t:"A non-governmental organization (NGO)", why:"NGOs are private but not-for-profit, working on a cause. A shareholder-owned firm works for profit."},
     {t:"A non-state armed group", why:"Armed groups use or threaten violence outside state forces. Nothing suggests this firm does."},
     {t:"A multinational corporation (MNC)", ok:true, why:"Correct. A company that owns or controls operations in more than one country is an MNC. Lobbying governments is one way MNCs shape world politics."}]},
   {id:"e2u21-cp03", lesson:"e2u21-l5", level:1, q:"In an invented history, Kingdom A sends settlers to an island, takes its land and mines, and rules the islanders, claiming they are “not ready” to govern themselves. Which term fits best?", options:[
     {t:"Colonialism", ok:true, why:"Yes. Rule of one people’s territory by a foreign power, with settlement, exploitation and a claim that the colonized are inferior, is colonialism."},
     {t:"Non-alignment", why:"Non-alignment was newly independent states refusing to join either Cold War bloc. It has nothing to do with conquering an island."},
     {t:"Bipolarity", why:"Bipolarity describes a system with two dominant powers. It is about how power is spread, not one kingdom ruling another people."},
     {t:"Decolonization", why:"Decolonization is the opposite process: colonies becoming independent states."}]},
   {id:"e2u21-cp04", lesson:"e2u21-l2", level:2, q:"Territory X has a permanent population, clear land and a working government. But all its treaties are signed for it by neighboring State Y, whose officials also control its ministries. Which Montevideo criterion is X weakest on?", options:[
     {t:"A permanent population", why:"The question says X has a permanent population, and there is no minimum size."},
     {t:"A defined territory", why:"X controls clear land. Even disputed borders wouldn’t stop it meeting this criterion."},
     {t:"Capacity to enter into relations with other states", ok:true, why:"Right. In practice this criterion means independence. If another state makes X’s deals and controls its ministries, X lacks real capacity, as with Manchukuo."},
     {t:"Being a democracy", why:"Democracy is not one of the Montevideo criteria. An authoritarian state can still be a state."}]},
   {id:"e2u21-cp05", lesson:"e2u21-l8", level:2, q:"In State Q, almost everyone speaks one language and sees themselves as one nation. Very few members of that nation live outside Q’s borders. Which idea does Q come closest to?", options:[
     {t:"A stateless nation", why:"A stateless nation has no state of its own, like the Kurds. Q’s nation has its own state."},
     {t:"The nation-state", ok:true, why:"Yes. A nation-state is the ideal where one nation has its own state and borders match national identity. Few states fit it perfectly, but Q is close."},
     {t:"A plurinational state", why:"A plurinational state, like Bolivia under its 2009 constitution, contains several nations or peoples. Q has one."},
     {t:"An empire", why:"An empire is one center ruling over many different peoples, usually unequally. Q has one people."}]},
   {id:"e2u21-cp06", lesson:"e2u21-l3", level:2, q:"Country A buys new missiles only to defend itself. Its neighbor, Country B, sees a threat and buys missiles too. Now both feel less safe than before. Which idea describes this?", options:[
     {t:"Reciprocity between rivals", why:"Reciprocity is states returning good or bad treatment, which helps keep deals. This case is about defense that accidentally creates fear."},
     {t:"Self-determination", why:"Self-determination is a people’s right to choose its political status. It isn’t about arms build-ups."},
     {t:"The security dilemma", ok:true, why:"Correct. When one state strengthens its defense, its neighbor may see a threat and respond, leaving both less safe."},
     {t:"City diplomacy", why:"City diplomacy is cities acting abroad, for example on climate. This case involves national armies."}]},
   {id:"e2u21-cp07", lesson:"e2u21-l4", level:2, q:"A study argues that a government’s decision during a crisis was shaped mainly by rivalry between its defense ministry and its foreign ministry. At which level of analysis is this explanation?", options:[
     {t:"The individual level", why:"The individual level looks at leaders’ beliefs and personalities. This explanation looks at government agencies."},
     {t:"The system level", why:"The system level looks at relations between states, such as polarity and alliances. Rivalry between ministries happens inside one state."},
     {t:"The third image", why:"Waltz’s third image is the international system and anarchy. Rival ministries are part of a state’s inner workings."},
     {t:"The state level", ok:true, why:"Right. The routines and rivalries of government agencies are inside the country. Graham Allison showed how such rivalries between agencies can shape decisions."}]},
   {id:"e2u21-cp08", lesson:"e2u21-l10", level:2, q:"In 1962 a newly independent state refuses to join either NATO or the Warsaw Pact. It works with similar states at the UN to oppose colonialism. Which grouping fits its approach best?", options:[
     {t:"The Non-Aligned Movement", ok:true, why:"Yes. Many newly independent states wanted to avoid choosing a superpower bloc. The Non-Aligned Movement held its first summit in Belgrade in 1961."},
     {t:"The Concert of Europe", why:"The Concert of Europe was 19th-century great powers managing crises after the Congress of Vienna. It ended long before 1962."},
     {t:"The League of Nations", why:"The League began work in 1920 and was replaced by the UN in 1945."},
     {t:"The Berlin Conference powers", why:"At the Berlin Conference (1884–1885), European powers agreed on rules for claiming Africa. That is the opposite of this state’s aims."}]},
   {id:"e2u21-cp09", lesson:"e2u21-l4", level:3, q:"Which of these is an **explaining** question pitched at the **system** level?", options:[
     {t:"Should our country join an alliance against the rising power?", why:"“Should” makes this a normative (judging) question about what ought to happen."},
     {t:"Why did the president, known for caution, refuse to join the alliance?", why:"This is an explaining question, but it focuses on one leader’s personality. That is the individual level."},
     {t:"Why do states in similar positions so often join together against a rising power, whoever leads them?", ok:true, why:"Right. It asks what happens and why (explaining), and it looks for a pattern that holds whoever is in charge (system level)."},
     {t:"Was it right for the leader to break the alliance?", why:"Asking whether something was right is a normative question, which depends on values as well as evidence."}]},
   {id:"e2u21-cp10", lesson:"e2u21-l9", level:3, q:"A state agrees to follow WHO rules on reporting disease outbreaks and lets WHO experts visit. A politician says: “We have lost our sovereignty. The WHO is now a world government.” What is the best response?", options:[
     {t:"He is right: once a state signs a treaty like this, its sovereignty is gone", why:"Making treaties is something sovereign states do. Krasner notes states regularly give up bits of control this way and remain sovereign."},
     {t:"He is right: the WHO can now make laws for all its member states, like a government", why:"The WHO is an IGO whose members are states. No body above states can pass laws for all of them; that is what anarchy means in IR."},
     {t:"He is wrong, because only great powers have sovereignty to lose in the first place", why:"Sovereign equality covers all states, whatever their size. A small state is as sovereign as a large one."},
     {t:"It was a sovereign choice, and the WHO is a body of states, not a world government", ok:true, why:"Correct. Agreeing to rules gives up some control, but states often limit their own freedom this way and stay sovereign. The WHO is an IGO set up by states, with no general power to rule them."}]},
   {id:"e2u21-cp11", lesson:"e2u21-l10", level:3, q:"At independence, most African states kept the borders drawn under colonial rule, even where those borders cut across communities. Why, and what tension did this leave?", options:[
     {t:"Redrawing them risked endless wars, but keeping them clashed with self-determination", ok:true, why:"Right. In 1964 the OAU agreed to respect independence borders to avoid wars. But self-determination pulls the other way, and it is hard to apply when who counts as “a people” is disputed."},
     {t:"The colonial borders matched nations exactly, so there was no reason to change them", why:"The borders were drawn in European capitals and often cut across communities and kingdoms. They rarely matched nations."},
     {t:"African rulers had agreed the borders at the Berlin Conference, so they were seen as fair", why:"No African rulers were invited to the Berlin Conference. Outsiders drew the borders."},
     {t:"Self-determination says borders can never change, so there was no tension", why:"Self-determination is the right of a people to choose its political status. It can push for border changes, which is exactly the tension."}]},
   {id:"e2u21-cp12", lesson:"e2u21-l11", level:3, q:"A historian explains why the two superpowers never fought each other directly during the Cold War. With two dominant powers both holding nuclear weapons, direct war became too costly. Which level and features does this explanation use?", options:[
     {t:"The individual level; the leaders’ personal kindness", why:"The explanation doesn’t mention any leader’s personality. It points to the structure of power and weapons between states."},
     {t:"The state level; both superpowers were democracies", why:"The Soviet Union was not a democracy. Also, the explanation is about relations between states, not their inner workings."},
     {t:"The system level; bipolarity and deterrence", ok:true, why:"Correct. Two dominant powers is bipolarity, and the threat of unacceptable retaliation is deterrence. Both describe the system, not any one state or leader."},
     {t:"The system level; multipolarity and the balance of power", why:"The system level fits. But the Cold War had two dominant powers, which is bipolarity, not multipolarity."}]}
  ],
  codex:[
   {id:"international-relations-field", title:"International Relations (the field)", aka:["IR","international politics","world politics","global politics"], tags:["international relations","foundations"],
    summary:"The study of relations across borders, between states and many other actors: conflict and cooperation, power, wealth, rules and rights.",
    levels:{
     starter:[
      "**International Relations** (IR) is the study of how countries and other groups deal with each other across borders. It asks why wars start and end, why countries cooperate, who gains from trade, and how shared problems such as disease or climate change are handled.",
      "Textbooks often write the field with capital letters (International Relations) and the thing it studies in small letters (international relations). The relations themselves are all around you: the parts of your phone, the format of your passport, the price of fuel and much of the news depend on agreements, conflicts and power between states.",
      "IR isn’t only about governments. It also studies international organizations such as the UN, campaign groups, companies, armed groups, cities and individuals.",
      {key:"IR is the study of relations across borders: who does what to whom, why, and with what results."}
     ],
     builder:[
      "IR asks two kinds of question. **Explaining** questions ask what happened and why (why did these states sign a treaty?). **Normative** questions ask what should happen (should rich countries cancel poor countries’ debts?). Good work says which kind it is doing.",
      {table:[["Main area","Examples of questions"],["Security","Why do wars start? How do arms races end?"],["International political economy","Who gains from trade? Why do debt crises happen?"],["Global governance","How do the UN and regional bodies work?"],["Rights and justice","Who protects human rights, and how?"],["Global challenges","Climate, health, migration, technology"]]},
      "IR draws on history, law, economics, sociology, geography and philosophy. Inside political science it is next to comparative politics, which compares what happens *inside* countries. The two overlap, because domestic politics shapes foreign policy and the outside world shapes domestic politics.",
      "The standard founding story dates the university field to 1919, when the University College of Wales, Aberystwyth, founded a Department of International Politics and the Woodrow Wilson Chair, funded by David Davies and his sisters Gwendoline and Margaret in memory of students killed in the First World War. Its first professor was Alfred Zimmern.",
      "IR uses many methods: historical case studies built from archives and memoirs, statistics on wars, trade or votes at the UN, interviews with officials, analysis of speeches and documents, and simple game models of bargaining. Its big theories (Unit 22) work like lenses: each brings some features of world politics into focus and blurs others."
     ],
     pro:[
      "Historians of the discipline treat the 1919 story as a useful date, not a full account. Benjamin de Carvalho, Halvard Leira and John M. Hobson (“The Big Bangs of IR”, *Millennium*, 2011) argue that 1919, like 1648, works as a founding myth that hides continuity with earlier thinking and with imperial concerns.",
      "Robert Vitalis (*White World Order, Black Power Politics*, 2015) shows that much early US scholarship on world politics centered on empire and “race development”: the *Journal of Race Development* (founded 1910) was renamed the *Journal of International Relations* in 1919 and merged into the new *Foreign Affairs* in 1922. Scholars at Howard University, among them Alain Locke, Rayford Logan, Ralph Bunche and Merze Tate, challenged that thinking and were long written out of disciplinary histories.",
      "Thinking about relations between political communities is far older and more global: the Amarna letters (14th century BCE), Thucydides (5th century BCE), the *Arthashastra* traditionally linked to Kautilya (date debated), Ibn Khaldun’s *Muqaddimah* (1377) and Chinese thought on order between rulers. Jeremy Bentham coined the word “international” in 1780 (published 1789).",
      "The **Global IR** agenda, associated with Amitav Acharya’s 2014 presidential address to the International Studies Association, asks the field to draw on histories and ideas from all regions ({{global-ir}}). Debates about the field’s “great debates” (idealism versus realism, then later ones) are themselves contested: some historians argue the first great debate was partly constructed after the fact.",
      "The E-IR textbook’s line is a good working motto: IR doesn’t describe events; it seeks to understand them."
     ]
    },
    related:["the-state","anarchy-ir","levels-of-analysis","modern-international-system","global-ir","ir-theory"],
    read:[{book:"eir", where:"“Getting Started”"}],
    sources:[{t:"Aberystwyth University: International Politics centenary timeline of events", url:"https://www.aber.ac.uk/en/interpol/about/centenary/interpollegacy/timelineofevents/"},{t:"E-International Relations: International Relations (ed. Stephen McGlinchey)", url:"https://www.e-ir.org/p/international-relations"},{t:"Carvalho, Leira and Hobson, “The Big Bangs of IR”, Millennium 39(3), 2011 (DOI)", url:"https://doi.org/10.1177/0305829811401459"}],
    checked:"2026-11"},

   {id:"the-state", title:"The state", aka:["country","state","Montevideo criteria","recognition"], tags:["international relations","states"],
    summary:"A political organization with a permanent population, a defined territory, a government and the capacity to deal with other states; recognition by others is debated.",
    levels:{
     starter:[
      "In IR a **state** means a country: a political organization with people, land, a government and independence. It isn’t the same as the government, which is the group of people running the state at a given moment. Governments change; the state continues, keeping its treaties and debts.",
      "The best-known legal checklist comes from the **Montevideo Convention** (1933). It says a state should have a permanent population, a defined territory, a government and the capacity to enter into relations with other states.",
      "Notice what isn’t required: a minimum size, wealth, democracy, a particular religion or UN membership.",
      "Recognition is when other states formally accept a state as a state. The Montevideo Convention says a state’s existence doesn’t depend on recognition, but in practice a state that nobody recognizes finds it very hard to trade, travel or join organizations.",
      {key:"State = population + territory + government + independence. Recognition is debated, but it matters in practice."}
     ],
     builder:[
      {table:[["Montevideo criterion","What it means in practice"],["Permanent population","People living there long-term; no minimum size"],["Defined territory","Land the state controls; some borders may be disputed"],["Government","Effective authority that keeps order and runs services"],["Capacity to enter into relations","Independence: making its own treaties and deals"]]},
      "**Recognition** has two classic theories. The **declaratory** view (Montevideo, Article 3) says statehood is a fact; recognition only acknowledges it. The **constitutive** view says recognition creates statehood in the eyes of other states. Most lawyers lean declaratory; practice gives recognition great weight, because without it an entity usually can’t join the UN, borrow from international banks or have its passports accepted.",
      "UN membership is the clearest form of collective acceptance. Under Article 4 of the UN Charter, the General Assembly admits a state on the recommendation of the Security Council, where a permanent member’s veto can block it.",
      "Max Weber’s sociological definition ({{max-weber}}), from a 1919 lecture, adds another angle: a state is a community that successfully claims the monopoly of the legitimate use of physical force within a territory. When that claim weakens, IR scholars speak of fragile states.",
      "States differ enormously, from Pacific island states with fewer than 20,000 people to India and China with over a billion each, yet all are legally equal: each has one vote in the UN General Assembly. Size, wealth and military strength shape what a state can do, not whether it is a state."
     ],
     pro:[
      "The Montevideo Convention on the Rights and Duties of States was signed on December 26, 1933, at the Seventh International Conference of American States. Only states of the Americas are parties, but its Article 1 is widely quoted as reflecting customary international law. Other provisions matter too: Article 3 (existence independent of recognition), Article 6 (recognition is “unconditional and irrevocable”) and Article 8 (“No state has the right to intervene in the internal or external affairs of another”).",
      "Textbooks phrase the criteria differently. OpenStax’s *Introduction to Political Science* (section 14.2) lists land with boundaries, a government, a population that willingly gives its allegiance, and recognition as an equal among states. That list mixes legal and political ideas; compare it with Montevideo.",
      "Practice has added conditions the convention doesn’t contain. When Yugoslavia and the Soviet Union broke up in 1991, the European Community issued guidelines making recognition depend on commitments to democracy, minority rights and existing borders. And the case of Manchukuo (1932) shows the reverse principle: collective non-recognition of an entity created by force, which later became a widely accepted rule.",
      "Recognition of **states** differs from recognition of **governments**. When a government takes power unconstitutionally, other states may keep recognizing the state while hesitating over the new government, which affects who can sit in the UN, access the state’s money abroad or sign treaties in its name.",
      "A few entities are today recognized by some states and not others. Their status is politically contested; analysis should describe positions and dates neutrally."
     ]
    },
    related:["sovereignty","modern-international-system","international-relations-field","united-nations","international-law"],
    read:[{book:"ospol", where:"Chapter 14, section 14.2 “Understanding the Different Types of Actors in the International System”"}],
    sources:[{t:"Montevideo Convention on the Rights and Duties of States (1933), Avalon Project, Yale Law School", url:"https://avalon.law.yale.edu/20th_century/intam03.asp"},{t:"United Nations Charter, full text", url:"https://www.un.org/en/about-us/un-charter/full-text"}],
    checked:"2026-11"},

   {id:"sovereignty", title:"Sovereignty", aka:["Westphalian sovereignty","sovereign equality","non-interference","Peace of Westphalia"], tags:["international relations","states"],
    summary:"Final authority inside a territory and independence from any higher authority outside it; the central rule of the state system, and often bent.",
    levels:{
     starter:[
      "Think of your home: inside, you decide the rules; outside, no one is your boss, and you don’t walk into your neighbors’ homes. **Sovereignty** is that idea for states.",
      "**Internal sovereignty** is a state’s final authority over its own territory: its laws apply and its courts decide. **External sovereignty** is independence: no other state or body ranks above it, and all states are legally equal, whatever their size.",
      "The rule that states shouldn’t interfere in each other’s internal affairs is often called **Westphalian sovereignty**, after the Peace of Westphalia of 1648.",
      "The UN Charter is built on it: the UN “is based on the principle of the sovereign equality of all its Members” (Article 2(1)).",
      {key:"Sovereignty: the final say at home, and no boss abroad."}
     ],
     builder:[
      "The French jurist Jean Bodin gave an early systematic account of sovereignty in *Six Books of the Commonwealth* (1576). Later, sovereignty came to belong to states and, in democratic thought, to peoples.",
      "The UN Charter writes sovereignty into its principles: sovereign equality (Article 2(1)), no threat or use of force against other states’ territorial integrity or political independence (Article 2(4)) and no UN intervention in matters “essentially within the domestic jurisdiction” of a state, except Security Council enforcement measures (Article 2(7)).",
      "The standard story says the Peace of Westphalia (1648), signed in Münster and Osnabrück, ended the Thirty Years’ War and the Eighty Years’ War and created a system of sovereign, equal states. Many historians call this the **Westphalian myth**: the Holy Roman Empire continued until 1806; the treaties gave France and Sweden rights as guarantors inside the Empire; and the principle that rulers choose their territory’s religion dates from 1555. Sovereign statehood developed gradually.",
      "Stephen Krasner’s *Sovereignty: Organized Hypocrisy* (1999) shows that powerful states often intervene in weaker ones, and that states regularly trade away control through treaties and loans.",
      "States can also choose to share or pool sovereignty. Members of the European Union make joint decisions in many areas, and members of the World Trade Organization accept its dispute rulings. Lawyers often describe such choices as exercises of sovereignty rather than losses of it, because the state consented and can, in principle, leave."
     ],
     pro:[
      "Krasner distinguishes four meanings: **domestic sovereignty** (the organization and effectiveness of authority inside a state), **interdependence sovereignty** (control over flows across borders, such as goods, money, people and pollution), **international legal sovereignty** (recognition as a juridically independent equal) and **Westphalian sovereignty** (the exclusion of external actors from domestic authority structures). A state can have one without the others: a weak state may be fully recognized yet unable to control its territory.",
      "Andreas Osiander’s “Sovereignty, International Relations, and the Westphalian Myth” (*International Organization*, 2001) is the classic critique of 1648 as the birth of sovereignty. Britannica’s account likewise presents the “foundation of the modern state system” as something some scholars credit the treaties with, rather than settled fact.",
      "Since the 1990s, sovereignty has been reinterpreted as carrying responsibilities. The 2005 World Summit endorsed the Responsibility to Protect: states must protect their populations from genocide, war crimes, ethnic cleansing and crimes against humanity, and the international community may act through the Security Council when a state manifestly fails ({{responsibility-to-protect}}).",
      "For most of the world, sovereignty arrived through decolonization. Robert Jackson, in *Quasi-States* (1990), argued that many new states gained legal independence without strong internal control; critics, including postcolonial scholars, reply that the label overlooks how colonial rule and the world economy produced those weaknesses. Others note that many new states valued non-interference especially highly, as protection against former colonial powers, which is one reason the principle remains strongly defended in the Global South."
     ]
    },
    related:["the-state","anarchy-ir","modern-international-system","responsibility-to-protect","international-law"],
    read:[{book:"ospol", where:"Chapter 14, section 14.3 “Sovereignty and Anarchy”"},{book:"eir", where:"Chapter 1 “The Making of the Modern World”"}],
    sources:[{t:"United Nations Charter, full text", url:"https://www.un.org/en/about-us/un-charter/full-text"},{t:"Britannica: Peace of Westphalia", url:"https://www.britannica.com/event/Peace-of-Westphalia"},{t:"Osiander, “Sovereignty, International Relations, and the Westphalian Myth”, International Organization 55(2), 2001 (DOI)", url:"https://doi.org/10.1162/00208180151140577"}],
    checked:"2026-11"},

   {id:"anarchy-ir", title:"Anarchy in IR", aka:["international anarchy","anarchy","no world government"], tags:["international relations","concepts"],
    summary:"The absence of any central authority above states. It describes the structure of the system, not chaos.",
    levels:{
     starter:[
      "In everyday speech “anarchy” means chaos. In IR it has a narrower meaning: **there is no government above states**. No world government makes laws for all countries, no world police arrests a state that breaks a treaty, and no court can force every state to appear.",
      "Picture a street with no police or mayor. Most neighbors still keep their promises, make agreements and get along, because they’ll live side by side for years. But each family also has to look after its own safety, and the biggest households have the most say.",
      "Inside a country there is **hierarchy**: a government above everyone. Between countries there is anarchy. Yet planes land safely in foreign airports and letters cross borders every day, because states make rules together and mostly keep them.",
      {key:"Anarchy = no ruler above states. It doesn’t mean no rules or no order."}
     ],
     builder:[
      "Because no one stands above them, states must in the end rely on themselves for security, a condition realists call **self-help**. This can produce a **security dilemma**: one state’s defensive build-up looks threatening to its neighbor, which builds up too, leaving both less safe ({{realism}}).",
      "But anarchy coexists with a lot of order. Order comes from:",
      {list:["**diplomacy**, protected by the Vienna Convention on Diplomatic Relations (1961);","**treaties and international law**, which, in Louis Henkin’s words, almost all nations observe almost all of the time;","**organizations** such as the UN and regional bodies;","**reciprocity and reputation**, since cheaters lose partners;","**norms and habits**, such as the inviolability of embassies."]},
      "Different theories read anarchy differently. Realists stress danger and competition; liberals stress how institutions reduce uncertainty; constructivists, following Alexander Wendt’s 1992 article, argue that “anarchy is what states make of it”: the same structure can hold enemies, rivals or friends ({{constructivism}}). The English School speaks of an “anarchical society” with shared rules ({{english-school}}).",
      "The neighborhood analogy has limits. There are only about two hundred states, not millions of people; they differ in size far more than households do; and they can rarely be wiped out entirely. Those differences are one reason scholars argue about how dangerous international anarchy really is."
     ],
     pro:[
      "The term comes from the Greek *anarchia*, “without a ruler”. Its use as the defining feature of the international system was sharpened by Kenneth Waltz: in *Theory of International Politics* (1979) he contrasted the **hierarchic** ordering of domestic politics with the **anarchic** ordering of international politics, and argued that anarchy pushes states to balance power and look to their relative position.",
      "Definitions in textbooks vary. OpenStax’s *Introduction to Political Science* (section 14.3) describes anarchy as a lack of “a general sense of order” as well as of overarching authority; most IR scholarship separates the two, treating anarchy as the absence of a central authority and leaving the amount of order as an open question.",
      "Critics question how “anarchic” the system really is. Some point to hierarchies within anarchy: empires and spheres of influence, alliance leaders, and the special powers of the Security Council’s permanent members. Others, from postcolonial perspectives, note that for much of history European states treated each other as equals under anarchy while ruling colonies through hierarchy, so the image of a world of equal sovereign units fits only part of the past.",
      "A useful habit: when someone argues “because of anarchy, X must happen”, ask which other factors (power, institutions, identities, domestic politics) the argument relies on without saying so."
     ]
    },
    related:["sovereignty","realism","constructivism","english-school","international-law","non-state-actors"],
    read:[{book:"ospol", where:"Chapter 14, section 14.3 “Sovereignty and Anarchy”"}],
    sources:[{t:"OpenStax, Introduction to Political Science, 14.3 Sovereignty and Anarchy", url:"https://openstax.org/books/introduction-political-science/pages/14-3-sovereignty-and-anarchy"},{t:"United Nations Charter, full text", url:"https://www.un.org/en/about-us/un-charter/full-text"}],
    checked:"2026-11"},

   {id:"non-state-actors", title:"Non-state actors", aka:["IGOs","NGOs","multinational corporations","armed groups","city diplomacy","transnational actors"], tags:["international relations","actors"],
    summary:"The actors besides states that shape world politics: intergovernmental organizations, NGOs, companies, armed groups, cities and individuals.",
    levels:{
     starter:[
      "States are the main players in IR, but they aren’t alone on the stage.",
      {list:[
        "**Intergovernmental organizations (IGOs)** are made of states: the UN, the African Union, ASEAN, the World Health Organization.",
        "**Non-governmental organizations (NGOs)** are private, not-for-profit groups: the Red Cross, Amnesty International, Médecins Sans Frontières.",
        "**Multinational corporations** are companies operating in several countries.",
        "**Non-state armed groups** fight outside state armies: rebels, militias, some criminal and terrorist groups.",
        "**Cities and individuals** act across borders too: mayors on climate, campaigners, leaders, ordinary people online."
      ]},
      "Strictly, IGOs are made of states rather than being “non-state”; textbooks group them with the others because they are actors besides individual states.",
      {key:"One world, many actors: states remain central, but many others shape the rules and the news."}
     ],
     builder:[
      {table:[["Actor","Members or owners","What it can do"],["IGO","States","Set standards, host talks, gather data, deploy missions"],["NGO","Private people and groups","Deliver aid, monitor rights, campaign for treaties"],["Multinational corporation","Shareholders","Invest, employ, lobby, move money and goods"],["Non-state armed group","Fighters","Control territory, fight, negotiate peace"],["Cities","Local governments","City diplomacy, climate networks such as C40"]]},
      "IGOs are older than many people think: the Central Commission for Navigation on the Rhine (1815), the International Telegraph Union (1865, today’s ITU) and the Universal Postal Union (1874).",
      "NGOs can change law. The International Campaign to Ban Landmines, launched by six NGOs in 1992, worked with supportive governments to produce the Mine Ban Treaty, signed in Ottawa in 1997 and in force from March 1, 1999; the campaign and Jody Williams won the 1997 Nobel Peace Prize.",
      "Companies have long shaped world politics; the English East India Company, chartered in 1600, came to rule much of South Asia with its own army.",
      "To analyze any actor, ask four questions: Who are its members or owners? What resources does it have (money, expertise, legitimacy, numbers, the capacity for violence)? To whom is it accountable? And in which arenas does it act: the UN, markets, the media, the battlefield?"
     ],
     pro:[
      "Scholars debate how much non-state actors matter relative to states. Realists argue they mostly operate within limits set by powerful states; liberal and constructivist scholars show NGOs and transnational networks changing norms, framing issues and supplying information that states rely on. Carmen Gebhard’s E-IR chapter describes a shift from an “inter-national” to a “trans-national” view of the world.",
      "IGOs have a double nature: they are instruments of their members, especially the powerful ones that fund them and shape their rules, and they are also bureaucracies with their own expertise and some autonomy.",
      "Non-state armed groups raise hard questions for international law. International humanitarian law binds parties to armed conflicts, including such groups, and the ICRC engages with them to reach civilians and detainees, which doesn’t imply approval or recognition. Peace processes often depend on them, as with the 2016 agreement between Colombia’s government and the FARC.",
      "Watch definitions: “NGO” sometimes covers business associations and religious bodies; some groups called NGOs are in fact created or funded by governments (sometimes nicknamed GONGOs). When assessing an organization’s influence, ask who funds it, whom it represents and to whom it is accountable.",
      "Data on actors change quickly: the number of IGOs and NGOs, or companies’ size relative to states’ economies, depends heavily on definitions. Quote such figures only with a named source and year."
     ]
    },
    related:["anarchy-ir","the-state","international-relations-field","united-nations","regional-organizations"],
    read:[{book:"eir", where:"Chapter 3 “One World, Many Actors”"},{book:"eir", where:"Chapter 7 “Global Civil Society”"}],
    sources:[{t:"E-International Relations: “Introducing International Relations: One World, Many Actors” (Carmen Gebhard)", url:"https://www.e-ir.org/p/one-world-many-actors"},{t:"OpenStax, Introduction to Political Science, 14.2 Understanding the Different Types of Actors in the International System", url:"https://openstax.org/books/introduction-political-science/pages/14-2-understanding-the-different-types-of-actors-in-the-international-system"}],
    checked:"2026-11"},

   {id:"levels-of-analysis", title:"Levels of analysis", aka:["individual, state and system levels","Waltz’s three images","level-of-analysis problem"], tags:["international relations","method"],
    summary:"Explaining an event at different scales: the individual, the state and the international system (sometimes also the group).",
    levels:{
     starter:[
      "A satellite photo, a street photo and a close-up of a face can all show the same city. **Levels of analysis** do the same for world events: they let you explain one event at different scales.",
      {list:["**Individual:** the leaders and decision-makers: their beliefs, personalities and mistakes.","**State:** what happens inside the country: its type of government, elections, economy, identity and agencies.","**System:** the relations between states: how power is spread, alliances, the lack of a world government."]},
      "People often argue past each other because they are looking at different levels. One blames a reckless leader; another blames a dictatorship; a third says rising powers always clash. Each may be partly right.",
      {key:"Ask: which level is this explanation using, and what would another level add?"}
     ],
     builder:[
      "Kenneth Waltz, in *Man, the State, and War* (1959), sorted explanations of war into three **images**: human nature and individuals (first), the internal structure of states (second) and international anarchy (third). He argued the first two help explain particular wars, while the third explains why war is always possible ({{kenneth-waltz}}).",
      "J. David Singer’s article “The Level-of-Analysis Problem in International Relations” (*World Politics*, 1961) compared the **international system** and the **national state** as levels. The system view is comprehensive but tends to treat states as alike; the state view is detailed but tends to exaggerate their differences. Analysts should choose a level for the question and be explicit when they shift.",
      {table:[["Event","Individual","State","System"],["1914","Leaders’ misjudgments; Germany’s “blank check”","Austria-Hungary’s fear of nationalism; rigid war plans","Two alliance blocs; rising German power"],["Cuba 1962","Kennedy’s and Khrushchev’s choices","Domestic pressure; agencies’ routines","Bipolar rivalry; nuclear deterrence"],["Montreal Protocol 1987","Scientists’ warnings; Tolba’s push at UNEP","US industry accepts limits; public worry","Leading power pushes; few producer states; a fund for poorer states"]]},
      "A practical method: write the event at the top of a page, draw three columns, and put each proposed cause in the column for its level. Gaps show where you need more evidence; a crowded column may show that one level dominates, or that your sources only look at one level. Then ask how the levels interact: leaders act within the constraints of their states, and states within the system."
     ],
     pro:[
      "Textbooks vary in how many levels they use. OpenStax (section 14.4) uses three; Carmen Gebhard’s E-IR chapter uses four (system, state, group, individual), illustrated with the 2008 financial crisis. Foreign policy analysis adds bureaucratic and small-group levels; Graham Allison’s *Essence of Decision* (1971) read the Cuban Missile Crisis through rational-actor, organizational-process and governmental-politics models.",
      "Levels are not theories. Theories make claims about which level carries most causal weight: Waltz’s neorealism is systemic; democratic peace arguments work largely at the state level; studies of misperception (for example Robert Jervis’s *Perception and Misperception in International Politics*, 1976) work at the individual level.",
      "Critics argue that the levels picture, with its neat nested rings, can hide connections that cross scales. Feminist scholars such as Cynthia Enloe show how the personal and everyday sustain international politics; postcolonial scholars show how a focus on great-power systems leaves out colonized peoples. Gebhard also notes the contrast between seeing IR as an *arena* of levels and as a web of *processes*.",
      "Historians’ debates map onto the levels: Fritz Fischer stressed German leaders’ aims in 1914, while Christopher Clark’s *The Sleepwalkers* (2012) spread responsibility across the powers. The levels organize such debates rather than settle them.",
      "Finally, beware “level slippage” in your own writing: an argument that starts by explaining one leader’s decision and ends by claiming a law of the whole system has changed its question halfway through."
     ]
    },
    related:["kenneth-waltz","realism","neorealism","causes-of-war","international-relations-field","cold-war"],
    read:[{book:"ospol", where:"Chapter 14, section 14.4 “Using Levels of Analysis to Understand Conflict”"},{book:"eir", where:"Chapter 3 “One World, Many Actors”"}],
    sources:[{t:"Singer, “The Level-of-Analysis Problem in International Relations”, World Politics 14(1), 1961 (DOI)", url:"https://doi.org/10.2307/2009557"},{t:"OpenStax, Introduction to Political Science, 14.4 Using Levels of Analysis to Understand Conflict", url:"https://openstax.org/books/introduction-political-science/pages/14-4-using-levels-of-analysis-to-understand-conflict"},{t:"Office of the Historian (US Department of State): The Cuban Missile Crisis, October 1962", url:"https://history.state.gov/milestones/1961-1968/cuban-missile-crisis"}],
    checked:"2026-12"},

   {id:"modern-international-system", title:"The modern international system", aka:["state system","Westphalian system","Concert of Europe","polarity"], tags:["international relations","history"],
    summary:"How a world of empires became a world of nearly 200 sovereign states, and how power has been spread among them: multipolar, bipolar, unipolar.",
    levels:{
     starter:[
      "For most of history the world was a patchwork of empires, kingdoms, city-states and peoples outside any state. Empires such as the Ottoman, the Mughal, the successive Chinese dynasties, Mali and the Inca ruled many peoples unequally.",
      "Europe’s system of sovereign states grew gradually and then spread across the world, first through conquest and colonial rule and then through decolonization, as colonized peoples used the idea of sovereignty to win independence.",
      "The UN started in 1945 with 51 members. It had 193 as of December 2026; the latest, South Sudan, joined in 2011.",
      "**Polarity** describes how many leading powers there are: several (**multipolar**, Europe before 1914), two (**bipolar**, the Cold War) or one (**unipolar**, as many described the 1990s).",
      {key:"From empires to nearly 200 states in a few centuries, with most of the growth after 1945."}
     ],
     builder:[
      {table:[["Period","Key features"],["Before 1800s","Empires and regional orders, such as the East Asian tributary system and Indian Ocean trade"],["1815–1914","Concert of Europe; European empires expand (Berlin Conference 1884–1885); independence in the Americas (Haiti 1804, Spanish America 1810s–20s)"],["1914–1945","Two world wars; four empires collapse; League of Nations (1920); UN Charter (1945)"],["1945–1991","Decolonization; Bandung (1955); Cold War bipolarity"],["1991–","Unipolar moment; globalization; debates about multipolarity"]]},
      "UN membership tells the story in numbers (UN figures): 51 in 1945, 76 in 1955, 99 in 1960, 127 in 1970, 154 in 1980, 159 in 1990, 179 in 1992, 189 in 2000 and 193 in 2011.",
      "The **Concert of Europe** (after the Congress of Vienna, 1814–1815) was an early experiment in great powers managing crises together. The League of Nations and then the UN tried to make such management global and lasting.",
      "Empires fell in clusters. The First World War ended the German, Austro-Hungarian, Russian and Ottoman empires (the Ottoman sultanate was abolished in 1922), and China’s Qing dynasty had fallen in 1912. After the Second World War, the British, French, Dutch, Belgian and Portuguese empires largely ended over the following three decades, mostly through decolonization (a few small territories stayed under their rule longer)."
     ],
     pro:[
      "Accounts of the system’s expansion differ. The English School story (Hedley Bull and Adam Watson, *The Expansion of International Society*, 1984) describes European international society widening to include others. Critics argue this underplays coercion, colonial violence and the agency of non-Europeans, who reshaped the rules: Japan proposed racial equality at the 1919 peace conference; Bandung (1955) and the Non-Aligned Movement asserted new principles; newly independent states used the UN General Assembly against colonialism.",
      "Polarity is a central variable in neorealism. Waltz argued bipolar systems are more stable than multipolar ones because responsibility and threats are clearer. The long absence of direct war between the superpowers (1947–1991), often called the “Long Peace” after John Lewis Gaddis, is cited for this view; critics note the many “hot” proxy wars in the Global South and the role of nuclear weapons.",
      "Measuring polarity today is contested: it depends on what counts as power (military, economic, technological, alliances, soft power) and how gaps are judged. Positions range from continued US unipolarity to US–China bipolarity to multipolarity; Amitav Acharya’s “multiplex world” rejects the single-axis picture. Treat confident claims about today’s polarity as arguments to be weighed.",
      "After 1919 the League of Nations’ **mandate system** placed former German colonies and Ottoman territories under the rule of victorious powers, supervised by the League, and graded by how soon they were thought ready for self-government. Critics then and now saw it as colonialism under a new name; supporters saw the first international oversight of colonial rule."
     ]
    },
    related:["decolonization","cold-war","sovereignty","the-state","english-school","united-nations"],
    read:[{book:"eir", where:"Chapter 1 “The Making of the Modern World”"}],
    sources:[{t:"United Nations: Growth in United Nations membership", url:"https://www.un.org/en/about-us/growth-in-un-membership"},{t:"Britannica: Peace of Westphalia", url:"https://www.britannica.com/event/Peace-of-Westphalia"}],
    checked:"2026-12"},

   {id:"decolonization", title:"Decolonization", aka:["decolonization","independence movements","Bandung Conference","Non-Aligned Movement"], tags:["international relations","history"],
    summary:"The process by which colonies became independent states, mostly from the 1940s to the 1970s, reshaping the UN and world politics.",
    levels:{
     starter:[
      "**Decolonization** is how colonies became independent states. Colonialism meant rule by a foreign power, usually with economic exploitation and claims that the colonized were inferior.",
      "It came in waves. In the Americas, independence came from 1776 (the United States), 1804 (Haiti) and the 1810s–1820s (most of Spanish America and Brazil). In Asia, a wave came in the late 1940s; in Africa, mainly from the late 1950s, with 1960 called “the Year of Africa”; in the Caribbean and the Pacific, mostly from the 1960s to the 1980s.",
      "The UN says more than 80 former colonies have gained independence since 1945. It still lists 17 Non-Self-Governing Territories.",
      {key:"Decolonization turned a world of empires into a world of many sovereign states, mostly within one lifetime."}
     ],
     builder:[
      {table:[["Region","Examples"],["South and Southeast Asia","Philippines 1946; India and Pakistan 1947; Burma, Sri Lanka 1948; Indonesia declared 1945, accepted by the Dutch 1949"],["Africa","Ghana 1957; 16 African states joined the UN in 1960; Algeria 1962; Angola, Mozambique 1975; Zimbabwe 1980; Namibia 1990"],["Caribbean","Jamaica, Trinidad and Tobago 1962"],["Pacific","Samoa 1962; Fiji 1970; Papua New Guinea 1975; Vanuatu 1980"]]},
      "Paths differed: negotiation in some places, long wars of independence in others (Indonesia, Algeria, Angola, Mozambique), and violent partition in South Asia in 1947. Methods ranged from Gandhi’s non-violent resistance to armed liberation struggles, and many leaders knew each other through student networks, pan-African congresses and the UN itself.",
      "In 1960 the UN General Assembly adopted the Declaration on the Granting of Independence to Colonial Countries and Peoples (resolution 1514), affirming the right of all peoples to self-determination.",
      "At Bandung, Indonesia, in April 1955, 29 Asian and African governments called for cooperation, human rights and self-determination, an end to racial discrimination and peaceful coexistence. The Non-Aligned Movement followed in 1961 (first summit in Belgrade).",
      "The UN also supervised **trust territories**, mostly former League of Nations mandates, through its Trusteeship Council. The last of them, Palau, became independent in 1994, and the Council then suspended its operations."
     ],
     pro:[
      "Most new states kept colonial borders. The Organisation of African Unity’s 1964 Cairo resolution committed members to respect the borders existing at independence, a version of the legal principle *uti possidetis*. Supporters saw it as preventing endless wars; critics argue it locked in borders that divided peoples and grouped rivals.",
      "Historians debate why empires ended when they did: the strength of nationalist movements, the costs of war, the weakening of European powers after 1945, Cold War pressures and the changing norms expressed at the UN all played parts, in proportions that varied by case.",
      "Formal independence did not end all inequality. Dependency and world-systems scholars argue that economic patterns set under colonialism persisted ({{theories-global-inequality}}); postcolonial scholars study how colonial ideas continued in knowledge and culture ({{postcolonialism-ir}}). Others stress the agency of new states, which used their numbers in the General Assembly to put racism, apartheid, development and trade on the agenda, for example through the Group of 77 (1964).",
      "Decolonization is unfinished in the UN’s formal sense, with 17 territories on its list. Whether particular territories should become independent, integrate with another state or keep an association is decided case by case and is often politically contested.",
      "Language note: British and most Commonwealth spelling is “decolonisation”; US spelling is “decolonization”. Both mean the same thing, and UN documents use the “z” form."
     ]
    },
    related:["modern-international-system","cold-war","sovereignty","postcolonialism-ir","theories-global-inequality","global-ir"],
    read:[{book:"eir", where:"Chapter 1 “The Making of the Modern World”, section “The Europeans and the rest of the world”"}],
    sources:[{t:"United Nations: Decolonization (global issues)", url:"https://www.un.org/en/global-issues/decolonization"},{t:"Office of the Historian (US Department of State): Bandung Conference (Asian-African Conference), 1955", url:"https://history.state.gov/milestones/1953-1960/bandung-conf"},{t:"United Nations: Growth in United Nations membership", url:"https://www.un.org/en/about-us/growth-in-un-membership"}],
    checked:"2026-11"},

   {id:"cold-war", title:"The Cold War", aka:["Cold War","bipolarity","superpower rivalry","East–West conflict"], tags:["international relations","history"],
    summary:"The rivalry between the United States and the Soviet Union and their allies, roughly 1947–1991: a bipolar system with nuclear deterrence and many proxy wars.",
    levels:{
     starter:[
      "The **Cold War** was the rivalry between the United States and the Soviet Union, and their allies, from the late 1940s to 1991. It was a contest of political systems (liberal capitalism and communism), fought with alliances, money, propaganda, spies and huge nuclear arsenals.",
      "It was “cold” because the two superpowers never fought each other directly. But it was hot in many places: Korea, Vietnam, Angola, Afghanistan, Central America and elsewhere, where each side backed opposing forces.",
      "It ended peacefully and fast: communist governments in Eastern Europe fell in 1989, the Berlin Wall was opened on November 9, 1989, Germany reunified in 1990 and the Soviet Union dissolved into 15 states at the end of 1991.",
      {key:"Two superpowers, two blocs, nuclear fear, and many wars fought by others."}
     ],
     builder:[
      {table:[["Year","Event"],["1947","US aid to Western Europe and containment of Soviet influence take shape"],["1949","NATO founded"],["1950–1953","Korean War"],["1955","Warsaw Pact founded"],["1962","Cuban Missile Crisis"],["1979–1989","Soviet war in Afghanistan"],["1989","Berlin Wall opened; Eastern European revolutions"],["1991","Soviet Union dissolves"]]},
      "The Cuban Missile Crisis (October 1962) was the closest the superpowers came to nuclear war. A US spy plane photographed missile sites on October 14; Kennedy announced a naval “quarantine” on October 22; on October 28 Khrushchev announced the missiles would be removed. The US pledged not to invade Cuba and secretly agreed to remove its Jupiter missiles from Turkey (done in April 1963).",
      "The system was **bipolar**. Many states joined a bloc; others, through the Non-Aligned Movement (1961), tried to stay out.",
      "The rivalry also produced arms control: the Partial Test Ban Treaty (1963), the Nuclear Non-Proliferation Treaty (signed 1968, in force 1970), the first Strategic Arms Limitation agreements (1972) and the Intermediate-Range Nuclear Forces Treaty (1987). In the 1970s a period of relaxed tensions, **détente**, included the Helsinki Final Act (1975), whose human rights commitments were later used by dissidents in Eastern Europe."
     ],
     pro:[
      "Historians debate the Cold War’s origins: traditional accounts blamed Soviet expansion; revisionists stressed US economic and strategic ambitions; post-revisionists and later archive-based work emphasize mutual misperception and the security dilemma. Odd Arne Westad’s *The Global Cold War* (2005) shifted attention to the Third World, arguing the rivalry’s deadliest effects were felt there.",
      "Why it ended peacefully is also debated: Soviet economic stagnation, Gorbachev’s choices (individual level), Western pressure and arms racing, popular movements in Eastern Europe, and changing ideas among Soviet elites (a constructivist emphasis) are all cited.",
      "For IR theory the Cold War was both laboratory and puzzle. Neorealists such as Waltz saw bipolarity and nuclear deterrence as sources of stability; the system’s sudden peaceful end, which few predicted, encouraged constructivist and liberal arguments about ideas, institutions and domestic change.",
      "Graham Allison’s *Essence of Decision* (1971) made the Cuban Missile Crisis the classic case for comparing levels of analysis and decision models.",
      "Terms differ between sources. The Cold War’s start is dated anywhere from 1945 to 1947 (some historians trace tensions back to 1917), and its end to 1989 (the opening of the Berlin Wall), 1990 (German reunification) or December 1991 (the Soviet Union’s dissolution). The labels “First”, “Second” and “Third World” also come from this period; many writers now prefer “Global South” for the third."
     ]
    },
    related:["modern-international-system","decolonization","levels-of-analysis","nuclear-weapons","realism","constructivism"],
    read:[{book:"eir", where:"Chapter 2 “Diplomacy”"},{book:"ospol", where:"Chapter 14, section 14.4 “Using Levels of Analysis to Understand Conflict”"}],
    sources:[{t:"Britannica: Cold War", url:"https://www.britannica.com/event/Cold-War"},{t:"Office of the Historian (US Department of State): The Cuban Missile Crisis, October 1962", url:"https://history.state.gov/milestones/1961-1968/cuban-missile-crisis"}],
    checked:"2026-11"}
  ],
  terms:[
   {id:"international-relations", term:"International Relations (IR)", def:"The academic field that studies relations across borders between states and other actors: conflict and cooperation, power, wealth, rules and rights. In small letters, “international relations” means the relations themselves.", codex:"international-relations-field"},
   {id:"foreign-policy", term:"Foreign policy", def:"The goals a government pursues toward the outside world, and the actions it takes to reach them.", codex:"levels-of-analysis"},
   {id:"state", term:"State", def:"A political organization with a permanent population, a defined territory, a government and the capacity to deal with other states; in IR, the same as a country.", codex:"the-state"},
   {id:"nation", term:"Nation", def:"A large group of people who see themselves as one community. They usually share some mix of language, history, culture or homeland, and often want to govern themselves.", codex:"the-state"},
   {id:"nation-state", term:"Nation-state", def:"The ideal of a state whose borders match one nation. Few states fit it exactly: most contain several peoples, and some nations live across several states.", codex:"the-state"},
   {id:"stateless-nation", term:"Stateless nation", def:"A nation that doesn’t have a state of its own, whose members live as citizens or residents of one or more other states.", codex:"the-state"},
   {id:"sovereignty", term:"Sovereignty", def:"Final authority over a territory (internal sovereignty) and independence from any higher authority outside it (external sovereignty).", codex:"sovereignty"},
   {id:"westphalian-sovereignty", term:"Westphalian sovereignty", def:"The principle that outside powers should not interfere in a state’s internal affairs. Named after the Peace of Westphalia (1648), though historians debate how much the treaties really created it.", codex:"sovereignty"},
   {id:"recognition-of-states", term:"Recognition (of states)", def:"One state’s formal acceptance of another as a state. The declaratory view says recognition only acknowledges statehood; the constitutive view says it creates it.", codex:"the-state"},
   {id:"montevideo-criteria", term:"Montevideo criteria", def:"The four qualifications for statehood in the 1933 Montevideo Convention: a permanent population, a defined territory, a government and the capacity to enter into relations with other states.", codex:"the-state"},
   {id:"anarchy", term:"Anarchy (in IR)", def:"The absence of any central authority, such as a world government, above states. It describes the structure of the system, not chaos.", codex:"anarchy-ir"},
   {id:"international-system", term:"International system", def:"The whole set of states and other actors, and the patterns of interaction between them, from trade and diplomacy to war.", codex:"modern-international-system"},
   {id:"great-power", term:"Great power", def:"A state with enough military, economic and political strength to shape events well beyond its own region. The strongest of all are sometimes called superpowers.", codex:"modern-international-system"},
   {id:"intergovernmental-organization", term:"Intergovernmental organization (IGO)", def:"An organization whose members are states, set up by agreement between them, such as the UN, the African Union or ASEAN.", codex:"non-state-actors"},
   {id:"ngo", term:"Non-governmental organization (NGO)", def:"A private, not-for-profit group independent of governments that works on a cause, such as the Red Cross, Amnesty International or Médecins Sans Frontières.", codex:"non-state-actors"},
   {id:"multinational-corporation", term:"Multinational corporation (MNC)", def:"A company that owns or controls operations, such as factories, mines or offices, in more than one country.", codex:"non-state-actors"},
   {id:"non-state-armed-group", term:"Non-state armed group", def:"A group that uses or threatens armed violence but is not part of a state’s forces, such as a rebel movement or militia.", codex:"non-state-actors"},
   {id:"levels-of-analysis", term:"Levels of analysis", def:"The scale at which an event is explained: usually the individual (leaders), the state (what happens inside countries) and the system (relations between states).", codex:"levels-of-analysis"},
   {id:"diplomacy", term:"Diplomacy", def:"Managing relations between states by negotiation, through official representatives such as ambassadors.", codex:"anarchy-ir"},
   {id:"empire", term:"Empire", def:"A large political unit in which one center rules over many different peoples and territories, usually unequally.", codex:"modern-international-system"},
   {id:"colonialism", term:"Colonialism", def:"Rule over a people’s territory by a foreign power, usually with economic exploitation and claims that the colonized are inferior; often with settlement.", codex:"decolonization"},
   {id:"decolonization", term:"Decolonization", def:"The process by which colonies became independent states, especially from the 1940s to the 1970s.", codex:"decolonization"},
   {id:"self-determination", term:"Self-determination", def:"The principle that a people has the right to choose its own political status, named in the UN Charter and central to decolonization.", codex:"decolonization"},
   {id:"nationalism", term:"Nationalism", def:"The belief that a nation should have its own state, or more broadly strong loyalty to one’s nation. It has powered both independence movements and wars.", codex:"the-state"},
   {id:"cold-war", term:"Cold War", def:"The rivalry between the United States and the Soviet Union and their allies, roughly 1947–1991, fought mainly without direct war between the two superpowers.", codex:"cold-war"},
   {id:"polarity", term:"Polarity", def:"How power is spread among the leading states (the “poles”) of the international system: one, two or several.", codex:"modern-international-system"},
   {id:"bipolarity", term:"Bipolarity", def:"A system with two dominant powers, as in the Cold War.", codex:"cold-war"},
   {id:"unipolarity", term:"Unipolarity", def:"A system with one power far ahead of all others, as many scholars described the United States in the 1990s.", codex:"modern-international-system"},
   {id:"multipolarity", term:"Multipolarity", def:"A system with several great powers of roughly similar strength, as in Europe before 1914.", codex:"modern-international-system"},
   {id:"non-aligned-movement", term:"Non-Aligned Movement", def:"A group of states, founded at a summit in Belgrade in 1961, that aimed to stay out of the Cold War blocs.", codex:"decolonization"},
   {id:"global-south", term:"Global South", def:"A political and economic term for countries of Africa, Latin America and the Caribbean, much of Asia and the Pacific. Many have colonial histories and lie outside the richest economies. It is not a strict geographic line.", codex:"decolonization"},
   {id:"comparative-politics", term:"Comparative politics", def:"The part of political science that compares what happens inside different countries, such as elections, parties, constitutions and courts. IR looks mostly at what happens between countries.", codex:"international-relations-field"},
   {id:"city-diplomacy", term:"City diplomacy", def:"Cities acting abroad: signing partnerships, joining networks such as C40 and speaking at international meetings on matters they control, such as transport and buildings.", codex:"non-state-actors"},
   {id:"tributary-system", term:"Tributary system", def:"The long-lasting East Asian order in which neighboring kingdoms sent missions and gifts to the Chinese court and received recognition and trade in return. Historians debate how much of it was real hierarchy and how much ritual.", codex:"modern-international-system"},
   {id:"concert-of-europe", term:"Concert of Europe", def:"The practice, after the Congress of Vienna (1814–1815), of Europe’s great powers meeting in conferences to manage crises and keep a balance among themselves.", codex:"modern-international-system"}
  ],
  bank:[
   /* ---- Lesson 1 · What IR studies ---- */
   {id:"e2u21-q01", lesson:"e2u21-l1", level:1, q:"What is the difference between “international relations” and “International Relations” in textbooks?", options:[
     {t:"Lower case means the activity; capitals mean the academic field.", ok:true, why:"The small-letter version means the relations themselves. The capitalized version means the field that studies them. The E-IR textbook explains this convention: IR, the field, studies international relations, the activity."},
     {t:"There is no difference; it’s a matter of style.", why:"Textbooks use the capitals deliberately to separate the field from what it studies."},
     {t:"The capitalized version means only relations between great powers.", why:"Capitals mark the academic field, not a subset of states."},
     {t:"The small-letter version means relations inside one country.", why:"Both versions are about relations across borders."}]},
   {id:"e2u21-q02", lesson:"e2u21-l1", level:2, q:"Mei notices that cleaning products sold in many different countries carry the same warning symbols in red-bordered diamonds. What best explains this?", options:[
     {t:"Governments agreed a shared labeling system through the United Nations.", ok:true, why:"Right. States worked out a common system for labeling dangerous chemicals through the UN, and many have put it into their own laws. It is an everyday example of international cooperation."},
     {t:"One company prints every label in the world.", why:"Many companies make the labels. The shared design comes from an agreement between states."},
     {t:"It is a coincidence of design.", why:"The match is deliberate: a shared system means a warning can be understood wherever the product is sold."},
     {t:"A world government requires it.", why:"There is no world government. The system comes from cooperation between states."}]},
   {id:"e2u21-q07", lesson:"e2u21-l1", level:2, q:"Lucía’s essay question is: “Should rich countries accept more refugees?” What will a good answer need?", options:[
     {t:"Evidence about effects, and an open statement of the values used to judge them.", ok:true, why:"Right. “Should” makes it a judging question. Evidence helps, but the answer also rests on values such as fairness, safety or duty, so a good essay states them."},
     {t:"Only numbers, because every question in IR has one factual answer.", why:"Numbers help, but they can’t settle what ought to happen on their own."},
     {t:"Only the author’s own feelings, because evidence is useless for answering judging questions.", why:"Evidence still matters: it shows what different choices would actually lead to."},
     {t:"Nothing: judging questions don’t belong in IR.", why:"Judging (normative) questions are part of IR. Good work just labels them as such."}]},
   {id:"e2u21-q08", lesson:"e2u21-l1", level:3, q:"Oluwaseun reads that fuel prices in his city rose after fighting closed a shipping route on another continent. Which idea does this best illustrate?", options:[
     {t:"Events in one place can change daily life far away, through trade and markets.", ok:true, why:"Right. Countries depend on each other through trade, so a distant conflict can reach local prices. This is one reason IR studies the world economy."},
     {t:"Prices are set by a world government.", why:"There is no world government. Prices move through markets."},
     {t:"It has nothing to do with international relations, because fuel prices are a purely local matter.", why:"Trade between countries, and the conflicts that disrupt it, are core IR topics."},
     {t:"It proves that every country produces all its own fuel.", why:"It shows the opposite: many countries depend on imports."}]},
   {id:"e2u21-q46", lesson:"e2u21-l1", level:2, q:"Which of these is mainly a **foreign policy** decision?", options:[
     {t:"A government decides to open an embassy in a neighboring country.", ok:true, why:"Right. Foreign policy is what a government does toward the outside world, and opening an embassy is a step in relations with another state."},
     {t:"A government raises the national minimum wage.", why:"That is a domestic decision about the country’s own economy."},
     {t:"A city council builds a new library.", why:"That is a local decision with no other country involved."},
     {t:"A court rules on a tax case between two citizens.", why:"That is domestic law, inside one country."}]},
   {id:"e2u21-q47", lesson:"e2u21-l1", level:3, q:"Ana says: “IR is just opinions about foreign policy.” Which reply is best?", options:[
     {t:"IR tests claims with evidence, and it says openly when it is making a judgment.", ok:true, why:"Right. IR uses evidence such as archives, data and interviews. IR has both explaining and judging questions. Good work tests explanations with evidence and says openly when it is making a value judgment."},
     {t:"She’s right: IR has no way of checking claims, so every answer is just a personal view.", why:"IR checks claims against documents, data, interviews and careful comparison."},
     {t:"IR uses only mathematics, so opinions play no part.", why:"IR uses many methods, and it also has judging debates about what should happen."},
     {t:"IR avoids judging questions completely.", why:"Judging questions are part of IR. The point is to keep them apart from explaining questions."}]},
   /* ---- Lesson 2 · Where the field came from ---- */
   {id:"e2u21-q03", lesson:"e2u21-l6", level:1, q:"Where and when was the first university Department of International Politics founded, according to the standard story?", options:[
     {t:"Aberystwyth, Wales, in 1919", ok:true, why:"Correct. The University College of Wales founded it in 1919, with the Woodrow Wilson Chair funded by the Davies family."},
     {t:"Geneva, in 1945", why:"Geneva hosted the League of Nations from 1920, but the first department was in Wales, in 1919."},
     {t:"Paris, in 1648", why:"1648 is the date of the Peace of Westphalia, signed in Münster and Osnabrück, not the founding of a university department."},
     {t:"New York, in 1961", why:"Far too late, and the wrong place."}]},
   {id:"e2u21-q04", lesson:"e2u21-l6", level:2, q:"Why was the early field of IR so hopeful about preventing war?", options:[
     {t:"It began just after the First World War, when many hoped the League could prevent war.", ok:true, why:"Right. Many founders hoped law and the League of Nations could make war less likely. The Aberystwyth gift was made in memory of students killed in the war, to study the problems raised by the new League. That hope is what E. H. Carr later attacked."},
     {t:"It was founded after the Second World War, when nuclear weapons seemed to make war impossible.", why:"The first department was founded in 1919, after the First World War."},
     {t:"Its founders believed that power did not exist between states.", why:"That overstates it. Carr accused them of underrating power, not of denying it."},
     {t:"Its founders had never seen a major war.", why:"The opposite: the field was born from the shock of the First World War."}]},
   {id:"e2u21-q05", lesson:"e2u21-l6", level:2, q:"Which of these is the best evidence that thinking about relations between political communities is older than 1919?", options:[
     {t:"The Amarna letters between Egypt and other kingdoms", ok:true, why:"Right. These diplomatic letters date from the 14th century BCE. They show organized diplomacy, with alliances, gifts and status, thousands of years before 1919."},
     {t:"The founding of the United Nations in San Francisco in 1945", why:"That comes after 1919, so it can’t show earlier thinking."},
     {t:"The Cold War", why:"The Cold War began after 1945."},
     {t:"The invention of the internet", why:"That is much later and isn’t about thinking on world politics."}]},
   {id:"e2u21-q06", lesson:"e2u21-l6", level:3, q:"A student says: “The 1919 founding story is false, so it doesn’t matter.” Which response best reflects the scholarly critique?", options:[
     {t:"Its facts are right, but it leaves out older, non-Western thought.", ok:true, why:"Right. The story is accurate about the first university department, but it hides older and non-Western thought and the early field’s concern with empire and race. Critics such as Carvalho, Leira and Hobson, and Vitalis, call it a myth because of what it leaves out, not because nothing happened in 1919."},
     {t:"The student is right: nothing important happened in Wales in 1919.", why:"The department and chair were real, and the field did take shape as a university subject after 1919."},
     {t:"The critique says IR was actually founded in 1945.", why:"No. The critique is that origins are older and wider, not that a different date is correct."},
     {t:"The critique says only European thinkers matter.", why:"The opposite: the critique asks the field to include thinkers and histories from outside Europe and North America."}]},
   {id:"e2u21-q09", lesson:"e2u21-l6", level:1, q:"Who coined the word “international”?", options:[
     {t:"Jeremy Bentham, in a book written in 1780 and published in 1789", ok:true, why:"Correct. He needed a word for law between nations."},
     {t:"Woodrow Wilson, in 1919", why:"The word was already over a century old by then."},
     {t:"Thucydides, in ancient Greece", why:"Thucydides wrote in Greek about the war between Athens and Sparta; the English word came much later."},
     {t:"The UN, in 1945", why:"The word predates the UN by over 150 years."}]},
   {id:"e2u21-q48", lesson:"e2u21-l6", level:2, q:"Why do historians of the field now stress scholars such as Ralph Bunche and Merze Tate of Howard University?", options:[
     {t:"They challenged racial thinking in early American IR, yet were long left out of its history.", ok:true, why:"Right. Robert Vitalis shows how the Howard scholars questioned ideas of “race development” and how the field’s story of itself later left them out."},
     {t:"They founded the Aberystwyth department in 1919.", why:"That department was founded in Wales, with Alfred Zimmern as its first professor."},
     {t:"They coined the word “international”.", why:"Jeremy Bentham coined it, in a book written in 1780."},
     {t:"They argued that European empires should last forever and that IR should study only Europe.", why:"The opposite: their work challenged empire and racial hierarchy."}]},
   /* ---- Lesson 3 · What makes a state ---- */
   {id:"e2u21-q10", lesson:"e2u21-l2", level:1, q:"Which list gives the four Montevideo criteria for statehood?", options:[
     {t:"Population, territory, government, capacity for foreign relations", ok:true, why:"Correct: a permanent population, a defined territory, a government, and the capacity to enter into relations with other states (Article 1 of the 1933 Montevideo Convention)."},
     {t:"Population, territory, democracy, membership of the United Nations", why:"Democracy and UN membership aren’t criteria."},
     {t:"Army, currency, flag, national anthem", why:"These are common features of states, but they aren’t the legal criteria."},
     {t:"Recognition by most states, territory, wealth, a capital city", why:"Montevideo says a state’s existence does not depend on recognition. Wealth is not a criterion."}]},
   {id:"e2u21-q11", lesson:"e2u21-l2", level:2, q:"After an election, a country gets a new president and cabinet. A treaty the country signed 30 years ago still binds it. Why?", options:[
     {t:"Treaties bind the state, which continues when governments change.", ok:true, why:"Right. The government is the group in charge now; the state, with its obligations, carries on."},
     {t:"The new government must sign every old treaty again.", why:"No. Treaty obligations stay with the state unless it withdraws according to the treaty’s rules."},
     {t:"Treaties bind only the people who signed them.", why:"Treaties are made by states, not by the individuals who sign them on the state’s behalf."},
     {t:"Because the UN re-signs all treaties after each election.", why:"There is no such procedure."}]},
   {id:"e2u21-q12", lesson:"e2u21-l2", level:2, q:"Which statement matches the **constitutive** view of recognition?", options:[
     {t:"An entity becomes a state, in the eyes of other states, when they recognize it.", ok:true, why:"Right. On this view, recognition creates (constitutes) statehood."},
     {t:"An entity is a state as soon as it meets the four criteria, whatever other states say.", why:"That is the declaratory view, which Montevideo’s Article 3 takes."},
     {t:"Recognition is impossible under international law.", why:"States recognize each other all the time."},
     {t:"Only the UN Secretary-General can recognize states.", why:"Recognition is done by individual states. The UN admits members, a separate step."}]},
   {id:"e2u21-q49", lesson:"e2u21-l2", level:2, q:"An island state of about 10,000 people has its own government and makes its own treaties. A commentator says it is “too small to be a real state”. What does the Montevideo Convention imply?", options:[
     {t:"It can be a state: there is no minimum size, and it meets the criteria.", ok:true, why:"Right. The criteria ask for a permanent population, not a large one. Several UN members have only tens of thousands of people or fewer."},
     {t:"A state needs at least one million people.", why:"No such rule exists in the convention."},
     {t:"Small places can only be regions of larger states.", why:"Many small places are independent states with UN seats."},
     {t:"It is a state only if a great power recognizes it.", why:"Montevideo’s Article 3 says a state’s existence doesn’t depend on recognition."}]},
   {id:"e2u21-q50", lesson:"e2u21-l2", level:1, q:"What did the League of Nations ask its members to do about Manchukuo in 1933?", options:[
     {t:"Not to recognize it", ok:true, why:"Correct. A League report found it did not come from a genuine independence movement, and the League called for non-recognition."},
     {t:"Recognize it as a new state", why:"The League asked for the opposite."},
     {t:"Send troops to defend it", why:"The League called for non-recognition, not military support."},
     {t:"Admit it as a League member", why:"Manchukuo was never admitted. Japan itself announced it was leaving the League."}]},
   {id:"e2u21-q51", lesson:"e2u21-l2", level:3, q:"After a coup in Country Z, most other countries keep treating Z as a state but refuse to accept the new rulers as its government. What are they doing?", options:[
     {t:"Recognizing the state while withholding recognition of the new government", ok:true, why:"Right. Recognition of a state and recognition of a government are different. The state continues; the question is who may speak for it."},
     {t:"Withdrawing recognition of Z as a state", why:"They still treat Z as a state. Only the new rulers are in question."},
     {t:"Applying the constitutive view, so Z stops being a state until it is recognized", why:"That view is about whether a state exists at all. Here no one doubts that Z is a state."},
     {t:"Expelling Z from the UN", why:"Nothing here removes Z from the UN. Other states are only deciding who represents it."}]},
   /* ---- Lesson 4 · Sovereignty ---- */
   {id:"e2u21-q13", lesson:"e2u21-l7", level:1, q:"What does Article 2(1) of the UN Charter say the UN is based on?", options:[
     {t:"The principle of the sovereign equality of all its Members", ok:true, why:"Correct. It is the Charter’s first principle."},
     {t:"The leadership of the five permanent members", why:"They have special powers in the Security Council. But Article 2(1) states sovereign equality."},
     {t:"A world government over all states", why:"The UN isn’t a world government; it is built on sovereign states."},
     {t:"Democratic elections in every member state", why:"The Charter doesn’t require members to be democracies."}]},
   {id:"e2u21-q14", lesson:"e2u21-l7", level:3, q:"A textbook says: “The Peace of Westphalia in 1648 created the system of sovereign states we have today.” How would historians who speak of the “Westphalian myth” respond?", options:[
     {t:"The treaties didn’t create it; the system grew gradually.", ok:true, why:"Right. The treaties didn’t set out modern sovereignty: the Holy Roman Empire continued until 1806, outside powers gained guarantor rights, and the state system spread through empire and decolonization. This is the core of Osiander’s critique and of later historians’ work."},
     {t:"The treaties were never signed.", why:"They were signed in Münster and Osnabrück in 1648; the debate is about what they did."},
     {t:"Sovereign states were actually created by the UN in 1945.", why:"The critique doesn’t replace 1648 with 1945; it says the system grew over centuries."},
     {t:"The treaties abolished all empires.", why:"They didn’t; empires dominated much of the world for centuries afterward."}]},
   {id:"e2u21-q17", lesson:"e2u21-l7", level:3, q:"Stephen Krasner called sovereignty “organized hypocrisy”. Which situation best shows his point?", options:[
     {t:"A strong state demands non-interference but meddles abroad.", ok:true, why:"Right. For example, it insists on non-interference for itself while funding opposition groups in a weaker neighbor. The rule is proclaimed by all and broken by some when it suits them."},
     {t:"Two equal states respect each other’s borders for centuries.", why:"That shows sovereignty working as intended, not hypocrisy."},
     {t:"A state holds an election.", why:"Elections are domestic politics. They say nothing about breaking the sovereignty rule."},
     {t:"A small state joins the UN.", why:"Joining the UN is a voluntary act consistent with sovereignty."}]},
   {id:"e2u21-q52", lesson:"e2u21-l7", level:1, q:"What is **internal** sovereignty?", options:[
     {t:"A state’s final authority over its own territory and people", ok:true, why:"Correct. Its laws apply there and its courts decide."},
     {t:"A state’s independence from any outside authority", why:"That is external sovereignty."},
     {t:"A people’s right to choose its political status", why:"That is self-determination."},
     {t:"Membership of the United Nations", why:"UN membership is a separate matter. Sovereignty comes first."}]},
   {id:"e2u21-q53", lesson:"e2u21-l7", level:2, q:"Members of a regional union let a shared court settle their trade disputes, and any member may leave the union. How do many international lawyers describe this?", options:[
     {t:"As an exercise of sovereignty, because the states chose it and can leave", ok:true, why:"Right. The states chose it and can, in principle, leave. Many lawyers see joining as a sovereign act. Critics reply that leaving may be too costly to be a real choice."},
     {t:"As the end of the members’ statehood", why:"The members remain states with populations, territory, governments and independence."},
     {t:"As organized hypocrisy", why:"Krasner’s phrase is about claiming a rule while breaking it. Here the states openly agreed."},
     {t:"As a breach of Article 2(7) of the UN Charter, which protects domestic jurisdiction", why:"Article 2(7) limits the UN. It doesn’t stop states from agreeing to shared courts."}]},
   {id:"e2u21-q54", lesson:"e2u21-l7", level:3, q:"Why does the Peace of Augsburg (1555) matter to the “Westphalian myth” debate?", options:[
     {t:"The rule that a ruler chose his territory’s religion dates from 1555, not 1648.", ok:true, why:"Right. This is one of the pieces of evidence Osiander and others use to show that 1648 did not invent the ideas it is credited with."},
     {t:"It abolished the Holy Roman Empire.", why:"The Empire lasted until 1806."},
     {t:"It founded the United Nations.", why:"The UN was founded in 1945."},
     {t:"It created the first sovereign states outside Europe, almost a century before Westphalia.", why:"Augsburg was a settlement inside the Holy Roman Empire."}]},
   /* ---- Lesson 5 · Nations ---- */
   {id:"e2u21-q15", lesson:"e2u21-l8", level:1, q:"What did Benedict Anderson mean by calling nations “imagined communities”?", options:[
     {t:"Members never meet most others, yet feel bound together.", ok:true, why:"Right. They feel bound together through shared stories, symbols and media. “Imagined” doesn’t mean fake: the bond is real in its effects."},
     {t:"Nations don’t really exist and have no effects on anyone.", why:"Anderson’s point is the opposite: imagined bonds are powerful."},
     {t:"Nations are invented by novelists.", why:"He studied how print and media helped people imagine the nation, not fiction writers inventing them."},
     {t:"Only small villages count as communities.", why:"His point is precisely about large groups that can’t all meet."}]},
   {id:"e2u21-q16", lesson:"e2u21-l8", level:2, q:"Which example best shows one nation living across several states?", options:[
     {t:"Somali communities in Somalia, Ethiopia, Kenya and Djibouti", ok:true, why:"Right. One people with a shared identity spread across several states."},
     {t:"A country with one dominant language and very few minorities", why:"That is closer to the nation-state ideal."},
     {t:"A state whose constitution calls it plurinational", why:"That is several nations in one state, the reverse pattern."},
     {t:"A city with residents from many countries", why:"That is diversity inside one place, not a nation spread across states."}]},
   {id:"e2u21-q18", lesson:"e2u21-l8", level:2, q:"Lucía reads that a movement wants its people to decide by vote whether to become independent. Which principle is the movement appealing to?", options:[
     {t:"Self-determination", ok:true, why:"Right. Self-determination is the principle that a people chooses its own political status."},
     {t:"Sovereign equality", why:"Sovereign equality is about relations between existing states. It is not about a people choosing its status."},
     {t:"Non-interference", why:"Non-interference protects existing states from outsiders. It isn’t a claim to independence."},
     {t:"Recognition", why:"Recognition is what other states may do afterward. The movement’s claim rests on self-determination."}]},
   {id:"e2u21-q55", lesson:"e2u21-l8", level:1, q:"What is a **stateless nation**?", options:[
     {t:"A nation without a state of its own, whose members live in other states", ok:true, why:"Correct. Its members are citizens or residents of one or more other states. The Kurds are often given as an example."},
     {t:"A state with no nation inside it", why:"Every state has people. A stateless nation is the reverse: a nation without a state."},
     {t:"A person who has no citizenship of any state, also called a stateless person", why:"That is a stateless person, a different idea. A stateless nation is a whole people without its own state."},
     {t:"A nation that refuses to join the UN", why:"Only states can join the UN. A stateless nation has no state to join with."}]},
   {id:"e2u21-q56", lesson:"e2u21-l8", level:2, q:"A party says only people whose ancestors were born in the country can ever be “real” members of the nation. Which idea does this lean on?", options:[
     {t:"Ethnic nationalism", ok:true, why:"Right. It bases belonging on descent, so newcomers can never fully join."},
     {t:"Civic nationalism", why:"Civic nationalism bases belonging on shared citizenship and law, so newcomers can join."},
     {t:"Self-determination", why:"Self-determination is a people’s right to choose its political status, not a rule about who belongs."},
     {t:"Sovereign equality", why:"Sovereign equality is about states being equal in law, not about who belongs to a nation."}]},
   {id:"e2u21-q57", lesson:"e2u21-l8", level:3, q:"A language group in one province asks for its own parliament and schools in its language, but not for independence. Is this a claim to self-determination?", options:[
     {t:"Yes: self-determination can mean self-government inside an existing state.", ok:true, why:"Right. Self-determination does not always mean a new state. It can also mean powers to govern local matters within the state."},
     {t:"No: self-determination always means a new state.", why:"Independence is one form. Self-government inside a state is another."},
     {t:"No: only colonies can claim self-determination.", why:"It was central to decolonization, but the idea is used much more widely."},
     {t:"Yes, and the state must therefore give the province independence.", why:"The group isn’t asking for independence, and self-determination doesn’t force any one outcome."}]},
   /* ---- Lesson 6 · Anarchy ---- */
   {id:"e2u21-q19", lesson:"e2u21-l3", level:1, q:"In IR, what does “anarchy” mean?", options:[
     {t:"There is no central authority, such as a world government, above states.", ok:true, why:"Correct. It describes the structure of the system."},
     {t:"Constant chaos and war", why:"That is the everyday meaning, not the IR one. There is much order inside anarchy."},
     {t:"Rule by anarchist parties", why:"The IR term has nothing to do with anarchist movements."},
     {t:"The collapse of a country’s government", why:"That is state failure, a different idea."}]},
   {id:"e2u21-q20", lesson:"e2u21-l3", level:2, q:"Pilots from dozens of countries use the same procedures to land at foreign airports, though no world police enforces them. What does this best show?", options:[
     {t:"Order can exist inside anarchy when states agree on rules.", ok:true, why:"Right. States agree on rules and follow them for mutual benefit. Aviation rules, set through the 1944 Chicago Convention and ICAO, are kept because everyone gains."},
     {t:"The world has a single government in charge of aviation.", why:"ICAO is an IGO of states, not a government above them."},
     {t:"Anarchy means chaos in the skies.", why:"The example shows the opposite."},
     {t:"Only great powers fly planes.", why:"Airlines from many countries use the shared rules."}]},
   {id:"e2u21-q23", lesson:"e2u21-l3", level:1, q:"What does the 1961 Vienna Convention on Diplomatic Relations do?", options:[
     {t:"Protects embassies and gives diplomats immunity", ok:true, why:"Correct. This lets states keep talking even when relations are bad. It is one of the most widely respected treaties."},
     {t:"Creates a world government", why:"It sets rules for diplomacy between sovereign states; it creates no government."},
     {t:"Bans all spying", why:"It deals with diplomatic missions and immunity, not a spying ban."},
     {t:"Founded the United Nations and its Security Council", why:"The UN was founded by its Charter in 1945."}]},
   {id:"e2u21-q24", lesson:"e2u21-l3", level:3, q:"A commentator argues: “Because there is no world government, cooperation between states is impossible.” Which is the strongest counter-example?", options:[
     {t:"The Universal Postal Union, in place since 1874", ok:true, why:"Right. Almost every country belongs to it, and post has crossed borders under its shared rules ever since. Long-lasting, near-universal cooperation inside anarchy refutes the claim."},
     {t:"Some wars have happened between neighboring states.", why:"Wars don’t refute the claim; they are consistent with it. A counter-example must show cooperation."},
     {t:"Some states are larger than others.", why:"Size differences don’t address whether cooperation happens."},
     {t:"The UN is a world government.", why:"That is false, so it can’t be a counter-example."}]},
   {id:"e2u21-q27", lesson:"e2u21-l3", level:2, q:"What is a great power?", options:[
     {t:"A state that can shape events far beyond its region", ok:true, why:"Correct. It is strong militarily, economically and politically. Great powers have reach as well as strength; the very strongest are sometimes called superpowers."},
     {t:"Any state that is a member of the UN", why:"Almost every state is a UN member; few are great powers."},
     {t:"A state with a very large population and a big territory", why:"Population alone doesn’t make a great power; reach and capability do."},
     {t:"A state with the oldest government", why:"Age of government has nothing to do with it."}]},
   {id:"e2u21-q58", lesson:"e2u21-l3", level:2, q:"With no authority above it, State K builds up its own army because it can’t count on anyone else to protect it. What do some scholars call this?", options:[
     {t:"Self-help", ok:true, why:"Right. In an anarchy each state must in the end look after its own safety."},
     {t:"Reciprocity", why:"Reciprocity is returning another state’s treatment. Here K acts alone for its own safety."},
     {t:"Sovereign equality", why:"Sovereign equality is about legal status, not about providing for one’s own defense."},
     {t:"Hierarchy", why:"Hierarchy means an authority above everyone. K acts as it does because there isn’t one."}]},
   /* ---- Lesson 7 · Many actors ---- */
   {id:"e2u21-q21", lesson:"e2u21-l9", level:1, q:"Which is an intergovernmental organization (IGO)?", options:[
     {t:"The African Union", ok:true, why:"Correct. Its members are African states."},
     {t:"Amnesty International", why:"Amnesty is an NGO: private and independent of governments."},
     {t:"A car company with factories in five countries", why:"That is a multinational corporation."},
     {t:"A rebel movement", why:"That is a non-state armed group."}]},
   {id:"e2u21-q22", lesson:"e2u21-l9", level:2, q:"Clean Water Now, a charity funded by private donors, drills wells in several countries and lobbies governments for safe water laws. What kind of actor is it?", options:[
     {t:"An NGO", ok:true, why:"Right. It is private, not-for-profit and independent of governments, and it works on a cause across borders."},
     {t:"An IGO", why:"IGOs have states as members. This charity is run by private people."},
     {t:"A multinational corporation", why:"It works in several countries, but it isn’t a for-profit company."},
     {t:"A government agency", why:"It is funded by private donors and independent of governments."}]},
   {id:"e2u21-q25", lesson:"e2u21-l9", level:2, q:"Which case best shows NGOs helping to create international law?", options:[
     {t:"The International Campaign to Ban Landmines", ok:true, why:"Right. It worked with governments to produce the 1997 Mine Ban Treaty. NGOs pushed for the treaty; states then negotiated, signed and ratified it."},
     {t:"The Congress of Vienna in 1815, after Napoleon’s defeat", why:"That was a meeting of great-power governments."},
     {t:"The founding of NATO in 1949", why:"NATO was created by states as a military alliance."},
     {t:"The Berlin Conference of 1884–1885", why:"That was a conference of governments, almost all European, that set rules for claiming Africa. No NGOs were involved."}]},
   {id:"e2u21-q26", lesson:"e2u21-l9", level:3, q:"Several big-city mayors from different continents agree to cut emissions from buses and buildings, through a network such as C40. How should an IR student classify this?", options:[
     {t:"City diplomacy: sub-state actors working across borders on issues they control", ok:true, why:"Right. Cities can’t sign treaties as states do, but they act internationally in their own areas of responsibility."},
     {t:"A treaty between states", why:"Mayors aren’t making a treaty on behalf of their states."},
     {t:"The work of an IGO of states", why:"The members are cities, not states."},
     {t:"It isn’t international at all, because cities are local.", why:"Local governments cooperating across borders is international activity."}]},
   {id:"e2u21-q59", lesson:"e2u21-l9", level:2, q:"A city network, a company and an IGO all join the same climate campaign. Which of the four questions best tells the IGO apart from the other two?", options:[
     {t:"Who are its members or owners?", ok:true, why:"Right. An IGO’s members are states. The network’s members are cities, and the company is owned by shareholders."},
     {t:"Where does it act?", why:"All three act in the same campaign, so this doesn’t separate them."},
     {t:"Does it care about the climate?", why:"All three joined the campaign. Caring isn’t what defines an IGO."},
     {t:"Is it older than ten years?", why:"Age doesn’t decide what kind of actor something is."}]},
   {id:"e2u21-q60", lesson:"e2u21-l9", level:3, q:"The Red Cross (ICRC) meets the leaders of an armed group so that it can visit detainees. A critic says the Red Cross is “supporting rebels”. What is the best response?", options:[
     {t:"Talking with armed groups to reach detainees does not mean approving of them.", ok:true, why:"Right. Humanitarian law binds all parties to a conflict, and the ICRC engages with them to protect people, without approving their aims."},
     {t:"The critic is right: any contact with an armed group means supporting its aims.", why:"Contact for humanitarian reasons is not the same as support, and it often saves lives."},
     {t:"Armed groups are IGOs, so meeting them is normal diplomacy.", why:"Armed groups are not IGOs; IGOs are made up of states."},
     {t:"The Red Cross is a government agency, so it must meet everyone.", why:"The ICRC is a private, independent organization, not a government agency."}]},
   /* ---- Lesson 8 · Levels of analysis ---- */
   {id:"e2u21-q28", lesson:"e2u21-l4", level:1, q:"What are the three most common levels of analysis in IR?", options:[
     {t:"Individual, state and system", ok:true, why:"Correct. Some textbooks add a group level."},
     {t:"Local, regional and national", why:"Those are levels of government inside a country."},
     {t:"Past, present and future", why:"Those are time periods, not levels of analysis."},
     {t:"Economic, military and cultural", why:"Those are kinds of power or issue areas."}]},
   {id:"e2u21-q29", lesson:"e2u21-l4", level:1, q:"In Waltz’s *Man, the State, and War* (1959), what is the “second image”?", options:[
     {t:"The internal structure of states, such as their type of government", ok:true, why:"Correct. The first image is individuals; the third is the international system."},
     {t:"Human nature", why:"That is the first image."},
     {t:"International anarchy", why:"That is the third image."},
     {t:"The weather and geography", why:"Waltz’s images don’t include these."}]},
   {id:"e2u21-q30", lesson:"e2u21-l4", level:2, q:"“During the crisis the president was ill and exhausted, and he made a rushed choice.” At which level is this explanation?", options:[
     {t:"Individual", ok:true, why:"Right. A leader’s health and state of mind are individual-level causes."},
     {t:"State", why:"Nothing about the country’s institutions or domestic politics is mentioned."},
     {t:"System", why:"The explanation is about one person, not the relations between states."},
     {t:"None: a leader’s health can’t affect world events", why:"Leaders’ health, stress and judgment are classic individual-level causes."}]},
   {id:"e2u21-q31", lesson:"e2u21-l4", level:3, q:"Kenji explains a trade war by pointing to the steel industry’s lobbying at home. Mei explains it by pointing to a new rival power offering cheap loans to the region. What is happening?", options:[
     {t:"They are working at different levels, and both could be partly true.", ok:true, why:"Right. Kenji works at the state level, Mei at the system level. Seeing the levels shows the two aren’t necessarily rivals."},
     {t:"One of them must be wrong, because only one level can explain an event.", why:"Most big events have causes at several levels."},
     {t:"Both are using the individual level.", why:"Industry lobbying is state-level politics; a rival power’s moves are system-level."},
     {t:"Neither is using a level of analysis.", why:"Both are, without naming them."}]},
   {id:"e2u21-q32", lesson:"e2u21-l4", level:3, q:"An essay starts by explaining one country’s decision through its election campaign. It ends: “This proves that all states balance against rising powers.” What is the main problem?", options:[
     {t:"It slides from the state level to the system level without noticing.", ok:true, why:"Right. This is Singer’s level-of-analysis problem. Evidence about one country’s election can’t prove a law about the whole system. Singer warned analysts to choose a level and be clear when they switch."},
     {t:"Elections can never affect foreign policy.", why:"They often do. The problem is the jump to a claim about all states."},
     {t:"It uses too many levels of analysis at once, which IR scholars never allow.", why:"Using several levels is fine if each is named. The problem is switching without noticing."},
     {t:"There is no problem: one case proves a general law.", why:"One case can’t prove a pattern across all states."}]},
   {id:"e2u21-q33", lesson:"e2u21-l4", level:2, q:"Which explanation of the end of the Cold War is pitched at the **system** level?", options:[
     {t:"The arms race with the United States made it too costly for the Soviet Union to keep up.", ok:true, why:"Right. Competition between the two superpowers is about relations between states: the system level."},
     {t:"Gorbachev came to believe that Western Europe was not a real military threat to the Soviet Union.", why:"A leader’s beliefs point to the individual level."},
     {t:"The Soviet economy had grown slowly for years.", why:"A country’s own economy is a state-level cause."},
     {t:"Gorbachev chose not to send troops into Eastern Europe in 1989.", why:"One leader’s choice points to the individual level."}]},
   {id:"e2u21-q34", lesson:"e2u21-l4", level:1, q:"What did the Montreal Protocol (1987) set out to do?", options:[
     {t:"Cut, and later end, the production of chemicals that destroy the ozone layer", ok:true, why:"Correct. Later changes turned the cuts into a phase-out, and in 2009 every UN member state had ratified it."},
     {t:"Ban nuclear weapons tests", why:"That was the subject of other treaties. The Montreal Protocol is about chemicals that harm the ozone layer."},
     {t:"Set up the United Nations", why:"The UN was set up in 1945."},
     {t:"Ban landmines", why:"That was the 1997 Mine Ban Treaty."}]},
   {id:"e2u21-q35", lesson:"e2u21-l4", level:3, q:"Priya’s essay says: “Wars happen because of human nature: people are aggressive.” What is the main weakness?", options:[
     {t:"Human nature is roughly constant, so it can’t explain why wars start and stop.", ok:true, why:"Right. A constant can’t explain why wars happen at some times and not others. Waltz made exactly this point about first-image explanations: a constant can’t explain variation. State and system factors are needed too."},
     {t:"Human nature is a system-level explanation.", why:"It is a first-image, individual-level explanation."},
     {t:"Scholars already agree completely on the causes of war, so no new essay is needed.", why:"The causes of war are still debated."},
     {t:"Human nature has nothing to do with IR.", why:"It is one level IR considers; the problem is relying on it alone."}]},
   {id:"e2u21-q36", lesson:"e2u21-l4", level:2, q:"Which statement about levels and theories is accurate?", options:[
     {t:"Levels are places to look for causes; theories say which level matters most.", ok:true, why:"Correct. Neorealism, for example, stresses the system level."},
     {t:"Levels and theories are the same thing.", why:"A level is a scale of analysis; a theory makes a causal argument."},
     {t:"Each theory must use all three levels equally, or it doesn’t count as a theory.", why:"Theories usually emphasize one level."},
     {t:"Only the individual level has theories.", why:"There are theories at every level."}]},
   /* ---- Lesson 9 · Empires ---- */
   {id:"e2u21-q38", lesson:"e2u21-l5", level:1, q:"What was the Concert of Europe?", options:[
     {t:"Great powers meeting after 1815 to manage crises", ok:true, why:"Correct. After the Congress of Vienna (1814–1815), Europe’s great powers met to manage crises and keep a balance. Austria, Prussia, Russia and Britain, later joined by France, met in conferences for several decades."},
     {t:"A music festival celebrating the end of the Napoleonic Wars", why:"It was a diplomatic practice, not a musical event."},
     {t:"The European Union’s first name", why:"The EU and its predecessors came after 1950."},
     {t:"A treaty dividing Africa", why:"No. The closest match is the Berlin Conference of 1884–1885, which set rules for outside powers claiming African territory."}]},
   {id:"e2u21-q43", lesson:"e2u21-l5", level:3, q:"Which piece of evidence best challenges the claim that non-European states were treated as equals in the 19th century?", options:[
     {t:"China was forced to sign the Treaty of Nanjing, which gave foreigners special rights on its soil.", ok:true, why:"Right. Unequal treaties placed foreigners above local law and fixed low tariffs, so these states were not treated as legal equals."},
     {t:"Europe’s great powers met at the Congress of Vienna.", why:"That shows how European powers managed crises among themselves. It says nothing about how others were treated."},
     {t:"Haiti became independent in 1804.", why:"That shows successful resistance, not how other states were treated in law."},
     {t:"The UN Charter promises sovereign equality.", why:"The Charter dates from 1945, long after the 19th century."}]},
   {id:"e2u21-q61", lesson:"e2u21-l5", level:1, q:"What is an **empire**?", options:[
     {t:"A large unit in which one center rules many peoples and territories, usually unequally", ok:true, why:"Correct. Examples range from Rome and Mali to the Ottoman and Mughal empires."},
     {t:"Any state with a king or queen", why:"Many monarchies are not empires. An empire rules over many different peoples."},
     {t:"A group of equal states that meet regularly to manage crises and keep a balance of power", why:"That describes something like the Concert of Europe, not an empire."},
     {t:"A state whose borders match one nation", why:"That is the nation-state ideal, almost the opposite of an empire."}]},
   {id:"e2u21-q62", lesson:"e2u21-l5", level:2, q:"What did the “standard of civilization” do in 19th-century international law?", options:[
     {t:"It let European states decide who counted as full members of the “family of nations”.", ok:true, why:"Right. States judged not to meet the standard were often forced into unequal treaties."},
     {t:"It gave every state an equal vote in a world assembly, whatever its size, wealth or religion.", why:"No such assembly existed then, and the standard did the opposite of creating equality."},
     {t:"It required all states to become democracies.", why:"The standard was set by European states and was about being accepted by them, not about democracy."},
     {t:"It ended colonial rule in Africa.", why:"Colonial rule in Africa spread in the late 19th century."}]},
   {id:"e2u21-q63", lesson:"e2u21-l5", level:2, q:"Which country avoided colonial rule and later built an empire of its own, taking Taiwan in 1895 and Korea in 1910?", options:[
     {t:"Japan", ok:true, why:"Correct. After the Meiji Restoration of 1868 it modernized rapidly and became a great power."},
     {t:"Haiti", why:"Haiti won independence from French colonial rule in 1804, and it did not build an empire."},
     {t:"Algeria", why:"Algeria was ruled by France until 1962."},
     {t:"India", why:"Much of India was under British rule until 1947."}]},
   {id:"e2u21-q64", lesson:"e2u21-l5", level:1, q:"Why is Haiti’s independence in 1804 important in world history?", options:[
     {t:"It was the first independent state founded after a successful revolt of enslaved people.", ok:true, why:"Correct. It was also one of the first independence victories in the Americas."},
     {t:"It was the first state to join the United Nations.", why:"The UN was founded in 1945."},
     {t:"It ended the Atlantic slave trade everywhere at once.", why:"The trade and slavery continued elsewhere for decades."},
     {t:"It was agreed at the Berlin Conference.", why:"The Berlin Conference was in 1884–1885 and dealt with Africa."}]},
   /* ---- Lesson 10 · World wars to decolonization ---- */
   {id:"e2u21-q37", lesson:"e2u21-l10", level:1, q:"How many members did the UN have when it began in 1945, and how many does it have now?", options:[
     {t:"51 then; 193 now", ok:true, why:"Correct, according to the UN’s own membership records. South Sudan joined in 2011."},
     {t:"193 then; 251 now", why:"193 is today’s figure; the UN began with 51."},
     {t:"25 then; 150 now", why:"Both figures are wrong."},
     {t:"51 then; 99 now", why:"The UN reached 99 members in 1960; it is 193 today."}]},
   {id:"e2u21-q39", lesson:"e2u21-l10", level:2, q:"Why did UN membership jump between 1955 and 1970?", options:[
     {t:"Decolonization: dozens of former colonies became independent and joined.", ok:true, why:"Right. They were in Africa, Asia and the Caribbean. Membership rose from 76 to 127; 17 states joined in 1960 alone."},
     {t:"The Soviet Union broke up.", why:"That happened in 1991, raising membership in the early 1990s."},
     {t:"Many small states merged into larger ones and then joined again under new names.", why:"Mergers would reduce the number of members."},
     {t:"The UN started admitting cities.", why:"Only states can be UN members."}]},
   {id:"e2u21-q40", lesson:"e2u21-l10", level:1, q:"What happened at the Bandung Conference in April 1955?", options:[
     {t:"Asian and African leaders called for cooperation.", ok:true, why:"Correct. Leaders of 29 Asian and African governments called for cooperation, self-determination, an end to racial discrimination and peaceful coexistence. It laid the base for the Non-Aligned Movement."},
     {t:"The superpowers divided Asia between them.", why:"Bandung was a meeting of Asian and African states, many aiming to avoid superpower blocs."},
     {t:"The UN Charter was signed.", why:"That was in San Francisco on June 26, 1945."},
     {t:"European powers agreed on rules for colonizing Africa.", why:"That was the Berlin Conference of 1884–1885."}]},
   {id:"e2u21-q44", lesson:"e2u21-l10", level:3, q:"Which is a fair criticism of the term “Global South”?", options:[
     {t:"It groups together countries that differ hugely, from very large economies to small island states.", ok:true, why:"Right. The label points to shared histories and positions, but its members differ a great deal, so it is a starting point, not a description of any one country."},
     {t:"It is wrong because some of its countries lie north of the equator.", why:"That isn’t a flaw: the term was never meant as a line on the map."},
     {t:"It only includes countries in South America.", why:"It covers much of Africa, Asia, Latin America, the Caribbean and the Pacific."},
     {t:"It means the same as the Cold War’s Soviet bloc.", why:"That bloc was sometimes called the Second World. Global South is a different idea."}]},
   {id:"e2u21-q65", lesson:"e2u21-l10", level:2, q:"Which statement about the League of Nations is accurate?", options:[
     {t:"It began work in 1920, the United States never joined, and it failed to stop aggression in the 1930s.", ok:true, why:"Correct. It could not stop Japan in Manchuria (1931) or Italy in Ethiopia (1935)."},
     {t:"It was founded in 1945 in San Francisco.", why:"That was the United Nations."},
     {t:"Its five permanent members had a veto in a Security Council.", why:"That is a feature of the UN, designed partly to fix the League’s weaknesses."},
     {t:"It ended colonial rule through its mandate system.", why:"The mandates placed territories under the rule of victorious powers. Critics saw it as colonialism under a new name."}]},
   {id:"e2u21-q66", lesson:"e2u21-l10", level:1, q:"In 1919 Japan proposed adding a statement of racial equality to the League of Nations’ founding document. What happened?", options:[
     {t:"The proposal was blocked.", ok:true, why:"Correct. Its rejection, together with the limited use of self-determination, showed how unequal the postwar order still was."},
     {t:"It was adopted and ended colonial rule.", why:"It was not adopted, and colonial rule continued for decades."},
     {t:"It became Article 2(1) of the UN Charter.", why:"The UN Charter was written in 1945. Article 2(1) is about sovereign equality of members."},
     {t:"The United States joined the League because of it.", why:"The United States never joined the League."}]},
   /* ---- Lesson 11 · The Cold War and after ---- */
   {id:"e2u21-q41", lesson:"e2u21-l11", level:2, q:"Why does the historian Odd Arne Westad speak of a “global” Cold War?", options:[
     {t:"He argues its deadliest effects were felt in Asia, Africa and Latin America.", ok:true, why:"Right. Wars and coups tied to the rivalry killed millions outside Europe and North America, even though the superpowers never fought each other directly."},
     {t:"He argues the superpowers fought a direct world war in every region of the globe.", why:"They never fought each other directly. Westad’s point is about wars elsewhere."},
     {t:"He argues the Cold War was mainly about the weather.", why:"“Cold” refers to the absence of direct war between the superpowers."},
     {t:"He argues the Cold War ended in 1962.", why:"It ended between 1989 and 1991."}]},
   {id:"e2u21-q42", lesson:"e2u21-l11", level:2, q:"In an invented system, five states each hold about one fifth of all military and economic power. Which term describes this system?", options:[
     {t:"Multipolarity", ok:true, why:"Correct: several poles of similar strength."},
     {t:"Bipolarity", why:"Bipolarity has two dominant powers far ahead of the rest."},
     {t:"Unipolarity", why:"Unipolarity has one power far ahead of all others."},
     {t:"Non-alignment", why:"Non-alignment was a policy of staying out of blocs, not a distribution of power."}]},
   {id:"e2u21-q45", lesson:"e2u21-l11", level:3, q:"Two articles disagree: one calls today’s world unipolar, the other multipolar. What is the most useful first question for an IR student?", options:[
     {t:"What does each author count as power, and what evidence do they give?", ok:true, why:"Right. Polarity judgments depend on how power is measured: military, economic, technological or alliances."},
     {t:"Which author is from a more powerful country?", why:"An author’s nationality doesn’t settle an argument. Their evidence and definitions do."},
     {t:"Which article is longer?", why:"Length says nothing about accuracy."},
     {t:"Which answer the student would prefer to be true?", why:"Preference isn’t evidence. Weigh the definitions and data."}]},
   {id:"e2u21-q67", lesson:"e2u21-l11", level:2, q:"Which statement best describes **deterrence** during the Cold War?", options:[
     {t:"Each superpower threatened unacceptable retaliation, so attacking the other became too costly.", ok:true, why:"Right. The threat of nuclear retaliation was central to both sides’ strategies."},
     {t:"Each superpower promised never to build nuclear weapons.", why:"Both built huge nuclear arsenals."},
     {t:"The UN forced both sides to disarm.", why:"The UN had no such power, and both sides kept large arsenals."},
     {t:"The superpowers fought each other directly every few years.", why:"They never fought each other directly."}]},
   {id:"e2u21-q68", lesson:"e2u21-l11", level:2, q:"How did the end of the Cold War change UN membership?", options:[
     {t:"It rose from 159 in 1990 to 179 by 1992, as new states emerged.", ok:true, why:"Correct. Many came from the former Soviet Union and Yugoslavia, according to the UN’s membership figures."},
     {t:"It fell sharply, as many states merged.", why:"Membership rose. The break-ups created new states."},
     {t:"It stayed the same, because only states that existed in 1945 could join.", why:"Many new states joined in the early 1990s."},
     {t:"It doubled within a year.", why:"It rose by about 20 members in two years, not by double."}]},
   {id:"e2u21-q69", lesson:"e2u21-l11", level:3, q:"A commentator says: “The Cold War proves that bipolar systems are peaceful.” What is the strongest objection?", options:[
     {t:"Proxy wars raged elsewhere, and nuclear weapons may better explain the superpowers’ caution.", ok:true, why:"Right. Many proxy wars were fought in Asia, Africa and Latin America. Peace between the two superpowers existed alongside war elsewhere, and other causes, such as nuclear deterrence, may explain it."},
     {t:"The two superpowers fought each other directly many times.", why:"They didn’t. The objection is about wars elsewhere and about other causes."},
     {t:"The Cold War system was multipolar, not bipolar.", why:"With two dominant powers, the Cold War is the standard example of bipolarity."},
     {t:"Polarity has nothing to do with war or peace, so the commentator’s claim can’t even be tested.", why:"Many theorists, such as Waltz, link polarity to stability. The claim is debated, not irrelevant."}]}
  ]
});

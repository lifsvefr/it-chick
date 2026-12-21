/* International Studies · Migration Studies Unit 4 (e4u22; moved from the Social Science Primers, Dec 2026) · Belonging: integration, transnational lives and diaspora */
ICA.addUnit({
  id:"e4u22", track:"e4", n:22, title:"Belonging: integration, transnational lives and diaspora", icon:"🏡",
  blurb:"What happens after people move. How societies and newcomers adjust to each other, and how we measure it. How children of migrants find their way. How people keep lives that span several countries. What makes a diaspora, and why people return. How stories about migration shape opinion, and what the evidence on wages, public money and crime does and doesn’t show. How to research all this ethically. The unit ends with a send-off for the Social Science Primers.",
  goals:[
    "Compare the main models of how newcomers and a society adjust to each other, and the debates about each one",
    "Tell integration policies, outcomes and feelings apart, and work out a simple employment gap",
    "Use Berry’s four strategies and the idea of segmented assimilation to explain why migrants and their children have different paths",
    "Explain how people keep ties across borders and how ideas travel with them, with examples from many parts of the world",
    "Define a diaspora in three ways, describe how states reach out to people abroad, and explain why people go back",
    "Analyze how news frames migration, sum up with care what research says on wages, public money and crime, and plan research that keeps people safe"
  ],
  read:[
    {book:"imis", where:"Chapter 14 “The Contested Concept of ‘Integration’” (Sarah Spencer), Chapter 15 “Transnationalism” (Ludger Pries), Chapter 16 “Cities of Migration” (Asya Pisarevskaya and Peter Scholten), Chapter 21 “The Governance of Migration-Related Diversity” (Thomas Huddleston and Peter Scholten), Chapter 23 “Public Opinion and the Politics of Migration” (James Dennison and Alina Vrânceanu) and Chapter 25 “Qualitative Methods in Migration Research” (Ricard Zapata-Barrero and Evren Yalaz)", note:"Open-access chapters written by migration researchers. They are academic in tone; you don’t need them to start. Each one is easier after the matching lesson, which builds the background they take for granted."},
    {book:"soc", where:"Chapter 11 “Race and Ethnicity”, Section 11.4 “Intergroup Relationships”", note:"The sociology textbook’s account of assimilation, pluralism and other patterns of intergroup relations, which this unit builds on. Its examples are mostly from the United States."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Who adapts to whom? ===================== */
  {id:"e4u22-l1", title:"Who adapts to whom? Assimilation and two-way integration", minutes:60,
   hook:{q:"In 2004 the European Union agreed on principles for the integration of immigrants. The first one calls integration a “two-way process”. Who does that mean must adapt?", options:["Only the newcomers","Both the newcomers and the society","Only the government","Only employers"], answer:1, reveal:"**Both sides.** The principle speaks of “mutual accommodation by all immigrants and residents”. Newcomers adapt, and so do schools, offices, employers and neighbors. That is a big change from the older idea that only newcomers should change. This lesson compares the two ideas and gives you a tool for seeing integration in different areas of life."},
   goals:[
     "Explain what integration and belonging mean, and why “who adapts to whom?” is the main question",
     "Compare classic assimilation with Alba and Nee’s newer view of it",
     "Explain what “two-way” integration asks of newcomers and of the receiving society",
     "Use Ager and Strang’s framework to see that integration can be strong in one area of life and weak in another"
   ],
   learn:[
    {h:"Who changes when someone new arrives?", body:[
      {lead:"Picture a community choir. A new singer joins, bringing a different musical tradition. What happens next?"},
      "Perhaps the newcomer learns the choir’s songs and drops their own. Perhaps the choir learns a few of the newcomer’s songs too, and the sound slowly changes. Or perhaps the newcomer never feels welcome and stops coming.",
      "Each ending answers one question: **who adapts to whom?** Societies answer it too, every time people arrive to live in them. Earlier units asked who moves, why, and under what rules. This unit asks what happens next.",
      "Researchers call this **incorporation**: how newcomers become part of the economy, politics, schools, neighborhoods and social life of a place. The most common word for it is [[integration|integration]]. The word has three uses. It can describe a **process** (what actually happens), a **goal** (what a government wants to happen) or a **policy** (what a government does). Always check which one a text means.",
      {key:"Integration is about relationships between newcomers and a society. Every model of it answers the same question differently: who is expected to change, how much, and in what?"}
    ]},
    {h:"Belonging, and the politics of belonging", body:[
      "A second key word is [[belonging]]: feeling at home somewhere, and being accepted as part of a community.",
      "The sociologist Nira Yuval-Davis (2006) separated two things. The first is the **feeling** of belonging. The second is the **politics of belonging**: the arguments over who gets to count as “one of us”, and on what terms. Laws on citizenship, debates about language and what neighbors say all take part in these arguments.",
      "The two can differ. A person can hold a passport and still feel excluded. Another person can feel deeply at home without full legal rights.",
      {ex:"Mariya Seto is a character from this academy’s Japanese course, and the places in her story are invented too. She grew up on Shiojima, an island an hour by ferry from the harbor town of Shioura. A year ago she moved into Kamome House, a shared house in Shioura. She is Japanese and has every legal right in Shioura. But for her first months the town’s dialect and habits still felt new. Formal membership and the feeling of belonging don’t always arrive together, even inside one country.", label:"Example: belonging is more than papers"}
    ]},
    {h:"Assimilation: the older, one-way expectation", body:[
      "The sociology units defined [[assimilation]] ({{intergroup-relations}}). A minority group gives up its own ways and takes on the culture of the main group. For a long time, migration researchers expected this to happen. In the early 1900s, Robert Park and other sociologists in Chicago described it. In their view, newcomers met and competed with locals, and slowly blended in, generation by generation.",
      "In this classic picture, the change is **one-way**. Newcomers learn the language, adopt local customs and marry into the majority. The society itself stays much the same.",
      "Many governments once pushed this openly, sometimes by force. It was also forced on Indigenous peoples and other minorities. For example, some schools banned children from using their own languages. That is one reason the word is painful for many people.",
      "Later scholars changed the idea. Richard Alba and Victor Nee wrote a book called *Remaking the American Mainstream* (2003). They argued that assimilation is the slow fading of an ethnic difference that affects people’s chances in life. In their view, the **mainstream itself changes** as newcomers join it. They described this as something that happens to many families over generations, not something a state should demand.",
      {tip:"When you meet the word “assimilation”, ask which meaning the writer has in mind. Is it a forced policy? A one-way hope that only newcomers change? Or the slow fading of a gap over generations? These are very different claims."}
    ]},
    {h:"Integration as a two-way process", body:[
      "Since the 1990s, many governments have used the word **integration** instead. They often call it two-way. In 2004 the Council of the European Union agreed on a set of basic principles for the integration of immigrants. The first one describes integration as “a dynamic, two-way process of mutual accommodation by all immigrants and residents”. IOM, the UN migration agency, also calls it a two-way process of mutual adaptation.",
      "“Two-way” means both sides have work to do. Newcomers may learn a language and local rules. Institutions may translate key information, recognize qualifications earned abroad, tackle [[discrimination]] and make room for different religions and customs.",
      {ex:"In Shioura, the town where Kamome House stands, both sides adapt.\n\nNewcomers adapt: when Ngô Hải Yến arrived from Viet Nam, Mariya explained the garbage rules before Yến had put down her suitcases.\n\nThe town adapts: the city asked Dr Amoako’s lab at the university for a web page with the city’s alerts in many languages. Yến built it in six languages.", label:"Example: two-way integration in one town"},
      {h:"Your turn 1"},
      "In your notes app, write **N** (the newcomer adapts) or **S** (the receiving society adapts) for each line:",
      {ol:["A hospital hires interpreters for its main clinic.","A newly arrived student joins an evening class in the local language.","A city publishes its guide to garbage sorting in five languages.","A newcomer learns which forms to fill in to register a new address.","An employer starts accepting work experience gained abroad.","A family learns the rules for the local school calendar."]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** 1 S, 2 N, 3 S, 4 N, 5 S, 6 N. Lines 1, 3 and 5 are institutions changing what they do. Lines 2, 4 and 6 are newcomers learning. A two-way policy expects both kinds."
    ]},
    {h:"Ten areas of life: Ager and Strang’s framework", body:[
      "Researchers often split integration into **domains**, or areas of life. Alastair Ager and Alison Strang published a widely used framework in 2008. It came from research with refugees and long-settled residents in the United Kingdom. It groups ten domains into four levels:",
      {table:[["Level","Domains"],["Markers and means","Employment, housing, education, health"],["Social connections","Bonds (within one’s own community), bridges (with other groups), links (with institutions)"],["Facilitators","Language and cultural knowledge; safety and stability"],["Foundation","Rights and citizenship"]]},
      "“Markers and means” are both signs of integration and ways to reach it: a job is a sign, and it also pays for housing. Facilitators make the other domains easier. The foundation is the base under everything else.",
      "The framework shows that integration is **uneven**. Someone can be well integrated at work but isolated socially, or fluent in the language but blocked from their profession.",
      {h:"Your turn 2"},
      "Read this invented case. In your notes, write the level (markers and means, social connections, facilitators or foundation) for each numbered fact:",
      {ex:"Nadia arrived three years ago. (1) She works as a nurse. (2) She now speaks the local language well. (3) Her closest friends are other people from her home country. (4) She has a residence permit, but she can’t vote in local elections.", label:"Your turn 2: Nadia’s case"}
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2.** (1) Markers and means: employment. (2) Facilitators: language. (3) Social connections: these are **bonds**, ties within her own community. (4) Foundation: rights and citizenship, where her position is only partly secure. Nadia is strong in some areas and weaker in others, which is the framework’s main point."
    ]},
    {h:"Questions about the word “integration”", body:[
      "Some scholars criticize the whole idea of integration. Willem Schinkel (2018) argued that “integration” talk keeps treating migrants and their children as outsiders who must prove themselves. At the same time, he argued, it pictures “society” as a finished whole that never needs to change. Sarah Spencer’s chapter in the *Introduction to Migration Studies* reviews this debate.",
      "Defenders reply that a two-way approach, carried out in full, answers much of this criticism, because it asks the society to change too. Both sides agree on one point: the word means little until you say who is expected to do what.",
      {h:"Your turn 3"},
      "Write 3–4 sentences in your notes about a time you joined a new group: a school, a job, a club, a family, a city or a country. Check that your answer:",
      {list:["says who adapted to whom","names at least one thing the group did, or failed to do, for you","names one area of life from Ager and Strang’s framework","says whether it felt more like one-way assimilation or two-way integration"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model; yours will be different): “When I started a new job, I learned the team’s software and its unwritten rules. The team also changed one thing for me: they moved a weekly meeting so that I could take my child to school. My social connections grew slowly, through lunch with two colleagues. It felt mostly two-way, because both sides changed something.”"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Integration means migrants becoming the same as everyone else.","That is closer to classic assimilation. Most official texts now say it is two-way: schools, offices and neighbors also adapt."],["Integration is only about culture.","Jobs, housing, health, schools, legal status, rights and discrimination all shape it, as Ager and Strang’s domains show."],["Holding a passport means you belong.","Legal membership and the feeling of belonging can differ, in both directions."],["Integration happens all at once.","It is uneven: strong in some areas of life, weak in others, and it changes over time."]]},
    ]},
    {h:"Key ideas", body:[
      {key:"Who adapts to whom? Classic assimilation says: the newcomer. Two-way integration says: both. And integration is never one thing: look area by area."}
    ]},
    {h:"Key terms", body:[
      {terms:["integration","belonging","assimilation"]}
    ]}
   ],
   try:[
    {id:"e4u22-l1-x9", after:1, type:"mcq", q:"Joon has held citizenship for ten years, but he says: “I still never feel I belong here.” What does Yuval-Davis’s distinction help explain?", options:[
      {t:"The feeling of belonging and formal membership can differ.", ok:true, why:"Citizenship is one part of the politics of belonging. The feeling of being at home and accepted is another, and it can be missing even with a passport."},
      {t:"Joon can’t really be a citizen if he doesn’t feel at home.", why:"His legal status is clear. The point is that legal status alone doesn’t create the feeling of belonging."},
      {t:"Belonging is only a legal question, so his feelings don’t matter.", why:"Yuval-Davis separated the feeling from the politics. Both matter, and the lesson treats feelings as real evidence."},
      {t:"Joon must have arrived only recently.", why:"He has been a citizen for ten years. The point is that time and a passport don’t always bring the feeling of belonging."}
    ]},
    {id:"e4u22-l1-x2", after:3, type:"mcq", q:"An official report says: “Integration is a two-way process.” What does “two-way” mean here?", options:[
      {t:"Both newcomers and the receiving society, including its institutions, are expected to adapt.", ok:true, why:"Long-time residents are part of that society too. The EU’s 2004 Common Basic Principles speak of “mutual accommodation by all immigrants and residents”."},
      {t:"Migrants integrate first, and then, if that succeeds, they may return to their country of origin.", why:"“Two-way” is about who adapts, not about traveling back and forth."},
      {t:"There are exactly two routes to integration: work or study.", why:"The phrase doesn’t count routes. Integration covers many domains, from jobs and housing to rights and social ties."},
      {t:"Two governments, the origin and the destination, share responsibility for integration.", why:"Origin countries can matter, but “two-way” refers to the newcomers and the society they join."}
    ]},
    {id:"e4u22-l1-x3", after:5, type:"match", q:"Match each of Ager and Strang’s integration levels to an example.", pairs:[
      ["Markers and means","Hana finds a job that uses her nursing qualification","Employment, housing, education and health are both signs of integration and means to it."],
      ["Social connections","Mateo joins a local football team and makes friends from many backgrounds","Ties with people from other groups are “bridges”, one of the three kinds of social connection."],
      ["Facilitators","Rodrigo studies at a Japanese language school and learns local customs","Language and cultural knowledge help people integrate in other domains. So do safety and stability."],
      ["Foundation","Elif gains permanent residence and the right to vote locally","Rights and citizenship are the base that the framework places under everything else."]
    ]},
    {id:"e4u22-l1-x8", after:7, type:"explain", q:"A doctor trained abroad moves to a new country. Explain how classic assimilation and integration as a two-way process answer the question ‘who adapts to whom?’ in her case.", size:"3–4 sentences", model:"Classic assimilation expects one-way change. The newcomer learns the language, adopts local customs and blends into the majority, while the society itself stays much the same. Integration as a two-way process, as in the EU’s 2004 Common Basic Principles, expects both sides to change. The doctor might learn the language and local medical rules. Institutions might translate key information and recognize her qualifications, so she can work as a doctor and not in a lower-skilled job. Integration can also be uneven across domains. She might do well at work but be isolated socially.", points:["Describes assimilation as one-way change by the newcomer", "Describes integration as two-way change", "Gives something the doctor does and something institutions do", "Notes that integration can be uneven, or names a critique"]}
   ],
   apply:{
    intro:"Look at integration around you, with care and respect. Nothing here needs an account or costs money, and none of it involves asking anyone about their legal status.",
    tasks:[
     {t:"Compare two definitions of integration", how:[
       "Find one official definition of integration: from a government, a city, the EU, IOM or another body. Note the source and year.",
       "Find a second definition from a different country or organization.",
       "For each one, note who is expected to change: newcomers only, or also institutions and residents. Also note which areas of life it mentions (jobs, language, rights, culture…)."
     ], write:"Definition 1 (source, year)… who adapts… areas of life… Definition 2… How they differ…"},
     {t:"Look for two-way integration in a public service", how:[
       "Visit, in person or online, a public service: a library, a clinic, a town hall website, a school notice board. You can do this on another day and come back to finish your notes.",
       "Note any signs that the place adapts to newcomers. Look for notices in several languages, help with translation, classes, events or a welcome guide.",
       "Note anything that might make life harder for a newcomer. Don’t photograph people."
     ], write:"Where I looked… signs that the institution adapts… possible barriers…"}
    ],
    proof:"Notes that compare two dated definitions of integration, with their sources, and notes on one public service."
   },
   read:[
    {book:"imis", where:"Chapter 14 “The Contested Concept of ‘Integration’” (Sarah Spencer)", note:"Optional, and you can start the lesson first. Come back to it once you have finished, for the debate about whether “integration” is a useful word at all, and how researchers define it."},
    {book:"soc", where:"Chapter 11 “Race and Ethnicity”, Section 11.4 “Intergroup Relationships”", note:"For the sociology of assimilation that this lesson builds on."}
   ]
  },
  /* ===================== LESSON 2 · Multiculturalism, interculturalism and civic integration ===================== */
  {id:"e4u22-l6", title:"Multiculturalism, interculturalism and civic integration", minutes:55,
   hook:{q:"Which country was the first in the world to adopt multiculturalism as an official government policy, in 1971?", options:["Canada","Australia","The United Kingdom","Brazil"], answer:0, reveal:"**Canada**, in 1971. Australia followed with its own multicultural policies later in the 1970s. In 1988 Canada turned its policy into law with the Canadian Multiculturalism Act. Other countries chose different paths: some stress contact between groups, some require newcomers to pass tests, and many mix approaches. This lesson compares these models and the debates about each."},
   goals:[
     "Describe four more models of how a society takes in newcomers, with one example of each",
     "Present the main arguments for and against multiculturalism without taking sides",
     "Explain why leaders’ speeches and actual policies can tell different stories",
     "Identify the model behind a policy and who it expects to adapt"
   ],
   learn:[
    {h:"Multiculturalism: recognizing difference", body:[
      {lead:"The last lesson compared one-way assimilation with two-way integration. Societies have built several other answers to “who adapts to whom?”"},
      "[[multiculturalism|Multiculturalism]] as a policy goes further than tolerance. The state publicly **recognizes and supports** cultural diversity, with equal rights for all. Canada adopted it first, in 1971, and made it law in the Canadian Multiculturalism Act of 1988. Australia followed from the 1970s.",
      "The sociology units called the pattern behind this [[pluralism]]. Groups keep their own ways of life, and all of them have equal standing. People sometimes call this a “salad bowl”: the pieces are mixed together, but each keeps its own taste.",
      "Typical multicultural measures include:",
      {list:["public money for community organizations","teaching in heritage languages (the languages families brought with them)","public broadcasting in several languages","anti-discrimination law","exceptions to rules so that people can follow their faith, for example a head covering worn with a uniform"]}
    ]},
    {h:"The debate about multiculturalism", body:[
      "The debate has been strong, and both sides make serious points.",
      {list:[
        "**Supporters** argue that recognition helps people feel they belong, and that groups which feel respected take part more fully. They add that equal citizenship should not require giving up one’s culture.",
        "**Critics** argue that it can lead to separate communities that rarely meet. In 2001 there were riots in several towns in the north of England. An official review led by Ted Cantle then said that groups there lived “parallel lives”. Some feminist and liberal critics add a warning. When the state protects group traditions, some people inside the group may face pressure from its leaders. Women and people who disagree with those leaders are most at risk."
      ]},
      "In 2010 and 2011, the leaders of Germany, the United Kingdom and France each said in public that it had failed, or that a version of it had failed.",
      {h:"Your turn 1"},
      "In your notes, write one sentence giving the strongest argument **for** multiculturalism, and one sentence giving the strongest argument **against** it. Then write one sentence: what kind of evidence would help decide between them? Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1** (yours can differ): For: “When people feel respected, they feel they belong, so they take a fuller part in society.” Against: “If each group has its own clubs and schools, groups may meet less.” Evidence: data over time on contact, trust and voting, in places with more and fewer such policies."
    ]},
    {h:"Speeches and policies", body:[
      "Did countries really give multiculturalism up after those speeches? Keith Banting and Will Kymlicka built a **Multiculturalism Policy Index**. It counts actual laws and programs in each country over time.",
      "Their index suggested that in most Western democracies, multicultural policies held steady or grew between 1980 and 2010. There were a few exceptions, most notably the Netherlands. In their reading, the “retreat” was louder in speeches than in law. They also found that new civic integration rules (later in this lesson) were often added **on top of** existing multicultural programs, not in place of them. Other scholars, such as Christian Joppke, read the same period as a real turn toward civic integration.",
      {tip:"To check a claim that a policy was “abandoned”, look for evidence about laws and programs, not only about speeches."}
    ]},
    {h:"Interculturalism: contact around a shared core", body:[
      "[[interculturalism|Interculturalism]] puts the stress on **contact and exchange** between groups. The groups meet around a shared core, such as one common public language and shared rules. Researchers call this a shared civic core.",
      "The Council of Europe backed this idea in a 2008 report on dialogue between cultures. Its Intercultural Cities program asks cities to treat diversity as an advantage. It wants equal rights, a lot of contact between groups, and a voice for all residents.",
      "In Quebec, Canada, Gérard Bouchard and Charles Taylor led a public commission in 2008. It recommended interculturalism as Quebec’s model, with French as the shared public language.",
      "Scholars debate whether interculturalism really differs from multiculturalism. Nasar Meer and Tariq Modood (2012) argued that the differences are smaller than often claimed. Supporters of interculturalism reply that its stress on mixing and a common core is a real change."
    ]},
    {h:"Civic integration and the republican model", body:[
      "Another trend, mainly in Europe since the late 1990s, is [[civic-integration]]. Newcomers must take courses or pass tests on the language and the rules of the country. Only then can they stay for good or become citizens. Some must do this before they arrive.",
      "Germany has run national integration courses since 2005. The Netherlands introduced a civic integration exam that some family migrants must take abroad, before they move. **Supporters** see these rules as giving newcomers useful skills and a clear path. **Critics** see them as filtering who can come and placing the whole burden on migrants.",
      "France is often said to follow a **republican model**. It treats each person as an equal citizen, and the state does not give ethnic groups an official place. Its official data mostly do not record ethnic origin. Supporters say this protects equality. Critics say it makes discrimination harder to measure.",
      {h:"Your turn 2"},
      "In your notes, name the model behind each invented measure, and say who is mainly expected to adapt:",
      {ol:["To get permanent residence, a newcomer must pass a language test and a test on the country’s laws.","A city funds a radio station that broadcasts in four community languages.","A city builds a park program that brings neighbors of all backgrounds together around shared projects, in the common public language."]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2.** Measure 1 is civic integration: the newcomer must adapt. Measure 2 is multiculturalism: the city backs each group’s own culture. Measure 3 is interculturalism: all residents are asked to mix, both old and new."
    ]},
    {h:"Four models side by side", body:[
      {fig:'<svg viewBox="0 0 340 380"><defs><marker id="m12a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="8" y="10" width="150" height="76" rx="8" stroke-width="2"/><text x="83" y="38" text-anchor="middle">Assimilation</text><text class="s" x="83" y="58" text-anchor="middle">newcomers change</text><text class="s" x="83" y="74" text-anchor="middle">to fit in</text><rect class="d-soft" x="176" y="28" width="52" height="40" rx="6" stroke-width="2"/><text x="202" y="53" text-anchor="middle">New</text><rect class="d-sage" x="268" y="28" width="64" height="40" rx="6" stroke-width="2"/><text x="300" y="53" text-anchor="middle">Society</text><path class="d-ink" d="M230 48L264 48" stroke-width="2" marker-end="url(#m12a)"/><rect class="d-sage" x="8" y="100" width="150" height="76" rx="8" stroke-width="2"/><text x="83" y="128" text-anchor="middle">Integration</text><text class="s" x="83" y="148" text-anchor="middle">two-way: both</text><text class="s" x="83" y="164" text-anchor="middle">sides adjust</text><rect class="d-soft" x="176" y="118" width="52" height="40" rx="6" stroke-width="2"/><text x="202" y="143" text-anchor="middle">New</text><rect class="d-sage" x="268" y="118" width="64" height="40" rx="6" stroke-width="2"/><text x="300" y="143" text-anchor="middle">Society</text><path class="d-ink" d="M230 132L264 132" stroke-width="2" marker-end="url(#m12a)"/><path class="d-ink" d="M264 146L230 146" stroke-width="2" marker-end="url(#m12a)"/><rect class="d-gold" x="8" y="190" width="150" height="76" rx="8" stroke-width="2"/><text x="83" y="218" text-anchor="middle">Multiculturalism</text><text class="s" x="83" y="238" text-anchor="middle">groups recognized,</text><text class="s" x="83" y="254" text-anchor="middle">equal rights</text><rect class="d-panel" x="170" y="190" width="166" height="76" rx="8" stroke-width="2"/><rect class="d-soft" x="182" y="200" width="60" height="36" rx="6" stroke-width="2"/><text x="212" y="223" text-anchor="middle">Group</text><rect class="d-soft" x="264" y="200" width="60" height="36" rx="6" stroke-width="2"/><text x="294" y="223" text-anchor="middle">Group</text><text class="s" x="253" y="256" text-anchor="middle">shared rights</text><rect class="d-rose" x="8" y="280" width="150" height="76" rx="8" stroke-width="2"/><text x="83" y="308" text-anchor="middle">Interculturalism</text><text class="s" x="83" y="328" text-anchor="middle">contact and mixing,</text><text class="s" x="83" y="344" text-anchor="middle">shared civic core</text><rect class="d-panel" x="170" y="280" width="166" height="76" rx="8" stroke-width="2"/><rect class="d-soft" x="182" y="290" width="60" height="36" rx="6" stroke-width="2"/><text x="212" y="313" text-anchor="middle">Group</text><rect class="d-soft" x="264" y="290" width="60" height="36" rx="6" stroke-width="2"/><text x="294" y="313" text-anchor="middle">Group</text><path class="d-ink" d="M244 302L260 302" stroke-width="2" marker-end="url(#m12a)"/><path class="d-ink" d="M260 314L244 314" stroke-width="2" marker-end="url(#m12a)"/><text class="s" x="253" y="346" text-anchor="middle">shared civic core</text><text class="s" x="170" y="376" text-anchor="middle">Real policies mix these. None exists in pure form.</text></svg>', alt:"Four rows. Assimilation: an arrow runs one way from a box labeled New to a box labeled Society. Integration: arrows run both ways between New and Society. Multiculturalism: two group boxes side by side inside a frame labeled shared rights. Interculturalism: two group boxes with arrows between them, inside a frame labeled shared civic core.", cap:"Four models, simplified. Civic integration is often added on top of any of them as a set of required courses or tests."},
    ]},
    {h:"Models in a real country", body:[
      "Real countries mix these models, and the mix changes over time. In Canada, the national state uses one model and the province of Quebec uses another. Germany runs courses for newcomers and also pays for many groups’ own clubs and projects.",
      {h:"Your turn 3"},
      "Write 3–5 sentences about one country you know, or one you can read about. Check that your answer:",
      {list:["names the model or mix of models it seems to follow","gives at least one policy as evidence","says who is mainly expected to adapt","mentions one criticism of that model"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model): “Germany seems to mix civic integration with some multicultural measures. Since 2005 it has run national integration courses in language and civic knowledge. It also funds community organizations. The courses put much of the work on newcomers, while the funding supports groups’ own cultures. Critics of civic integration say tests can filter who may stay.”"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Multiculturalism has been abandoned everywhere.","Leaders said it had failed. But a count of laws and programs suggests that many of them stayed in place. The Netherlands was one exception."],["Interculturalism and multiculturalism are opposites.","They share a lot. Interculturalism stresses contact and a common public core; scholars disagree about how different they really are."],["Civic integration is the same as integration.","It is one kind of rule: courses or tests that newcomers must pass to stay or to become citizens."],["One country follows one pure model.","Real countries mix models, and the mix changes over time."]]},
    ]},
    {h:"Key ideas", body:[
      {key:"Multiculturalism recognizes groups, interculturalism stresses mixing around a shared core, and civic integration sets requirements for newcomers. Each answers “who adapts?” differently, and each has supporters and critics."}
    ]},
    {h:"Key terms", body:[
      {terms:["multiculturalism","pluralism","interculturalism","civic-integration"]}
    ]}
   ],
   try:[
    {id:"e4u22-l6-x1", after:1, type:"mcq", q:"After riots in several English towns in 2001, Ted Cantle’s review described communities living “parallel lives”. What did he mean?", options:[
      {t:"Groups living side by side with little contact between them", ok:true, why:"The phrase described separate communities whose members rarely met. Critics of multiculturalism used it to argue that recognition of groups can encourage separation."},
      {t:"People living in two countries at the same time", why:"That describes lives that span borders, which a later lesson covers. Cantle was describing separation inside English towns."},
      {t:"Newcomers copying the majority’s way of life", why:"That is closer to assimilation. “Parallel” lives don’t meet."},
      {t:"Equal rights for all residents", why:"Equal rights are a goal of several models. The phrase pointed to a problem: little contact between groups."}
    ]},
    {id:"e4u22-l1-x4", after:3, type:"mcq", q:"Leaders in some European countries said multiculturalism had failed. Banting and Kymlicka counted the actual laws and programs. What did they find for 1980 to 2010?", options:[
      {t:"Policies mostly held steady or grew, with some exceptions.", ok:true, why:"This was true in most Western democracies, with exceptions such as the Netherlands. The index tracked laws and programs and found the “retreat” was clearer in speeches than in policy."},
      {t:"Every country studied abolished all its multicultural policies.", why:"The index found the opposite in most countries: policies largely stayed or expanded."},
      {t:"Multicultural policies existed only in Canada.", why:"Canada was first, in 1971. But Australia and many other democracies also adopted such policies."},
      {t:"It showed that multiculturalism causes higher crime.", why:"The index measures policies, not crime. It can’t show causes of that kind, and the lesson made no such claim."}
    ]},
    {id:"e4u22-l6-x2", after:5, type:"mcq", q:"In France, official data mostly do not record ethnic origin. Why do critics say this makes unfair treatment harder to fight?", options:[
      {t:"Without data on ethnic origin, unequal treatment of a group is hard to show.", ok:true, why:"To prove unequal treatment, you usually need to compare groups. Supporters reply that not recording ethnicity treats everyone as equal citizens."},
      {t:"Because the French model bans all anti-discrimination laws and the courts that enforce them", why:"France has laws against discrimination. The critics’ point is about how hard it is to measure it, not about the laws."},
      {t:"Because the model requires newcomers to pass tests", why:"That is civic integration. The French model is about treating each person as a citizen, without counting ethnic groups."},
      {t:"Because it funds too many community organizations", why:"Paying for groups’ own clubs is a multicultural step. The French model does not give groups an official place."}
    ]},
    {id:"e4u22-l1-x1", after:7, type:"sort", q:"Which model does each policy statement fit best?", buckets:["Assimilation","Multiculturalism","Interculturalism"], items:[
      {t:"“Newcomers should leave their old ways behind and become like everyone else.”", b:0, why:"The expectation is one-way: newcomers change and the society does not. This is the classic assimilation picture."},
      {t:"“The state pays for each group’s own clubs and language classes.”", b:1, why:"Multicultural policy aims to recognize and support distinct cultures in public."},
      {t:"“City projects bring residents of all backgrounds together, in one shared language.”", b:2, why:"The stress on contact, mixing and a shared civic core is what defines interculturalism."},
      {t:"“Only the majority language may be used in schools.”", b:0, why:"The rule pushes everyone into the main language and culture. This is assimilation forced by law."},
      {t:"“Radio shows in several groups’ languages get public money.”", b:1, why:"Public money for each group’s own language is a typical multicultural step."},
      {t:"“Public spaces are designed so that different groups meet and talk.”", b:2, why:"This fits the Council of Europe’s Intercultural Cities program. It treats diversity as an advantage and wants groups to meet."}
    ]}
   ],
   apply:{
    intro:"Use official sources and news to see the models at work.",
    tasks:[
     {t:"Find the model behind one country’s policies", how:[
       "Choose a country. On its government’s website, search for words such as “integration” or “newcomers”.",
       "List two or three real steps it takes. Look for courses, tests, money for groups, help with language, or rules against unfair treatment.",
       "Name the model or mix each measure fits, and note the date of the page."
     ], write:"Country… measure 1 and model… measure 2 and model… date of the source…"},
     {t:"Hear both sides", how:[
       "Find one article that supports one of the models from this lesson, and one that is against it.",
       "For each, note the main argument and the evidence it gives (data, a study, a story, an opinion).",
       "Note which piece gives stronger evidence, and why. You don’t have to agree with either side."
     ], write:"Source for… its main point… its evidence… Source against… its main point… its evidence… Which has stronger evidence, and why…"}
    ],
    proof:"Notes linking one country’s real measures to the models, and a comparison of two sources with opposite views."
   },
   read:[
    {book:"imis", where:"Chapter 21 “The Governance of Migration-Related Diversity” (Thomas Huddleston and Peter Scholten)", note:"How governments at different levels handle diversity, and how models such as multiculturalism and assimilation play out in policy."},
    {book:"soc", where:"Chapter 11 “Race and Ethnicity”, Section 11.4 “Intergroup Relationships”", note:"For pluralism as a pattern of intergroup relations."}
   ]
  },
  /* ===================== LESSON 3 · Measuring integration ===================== */
  {id:"e4u22-l7", title:"Measuring integration, and places that don’t expect settlement", minutes:50,
   hook:{q:"MIPEX, the Migrant Integration Policy Index, gives countries scores for their integration laws. Which of these can it tell you?", options:["What rights the laws give newcomers","Whether migrants feel at home","Why migrants earn less than others","Whether officials apply the laws fairly"], answer:0, reveal:"**What the laws say.** A policy index scores the rules on paper. It can’t tell you how people feel, why gaps exist, or how the rules are used. Those need other kinds of evidence. This lesson shows three kinds of measures and how to read a simple gap. It also asks why the classic models fit poorly where most migrants are not expected to stay."},
   goals:[
     "Tell measures of integration policies, outcomes and feelings apart, and say what each can’t show",
     "Work out employment rates and the gap between them in percentage points",
     "Explain why the same national policy can lead to different local outcomes",
     "Describe integration questions in the Gulf states, for internal migrants and for refugees"
   ],
   learn:[
    {h:"Three things you can measure", body:[
      {lead:"How would you know if integration is “working”? Researchers measure three different things."},
      {table:[["What is measured","Example","What it can’t tell you"],["Policies","MIPEX scores laws in eight areas, such as access to jobs, family reunion, education, health and citizenship","Whether the laws are applied, or what people experience"],["Outcomes","OECD and EU indicators compare migrants and the native-born on jobs, income, schooling, housing and health","Why the gaps exist"],["Feelings and relationships","Surveys of belonging, trust, friendships and experiences of discrimination","How representative the answers are, unless the sample is designed well"]]},
      "MIPEX is led by the Migration Policy Group, a research organization in Brussels, with partner research centers. Its latest edition was published in 2025. Each area gets a score from 0 to 100, where 100 means laws that give newcomers the most equal rights and support.",
      {key:"Policies, outcomes and feelings are different things. They often disagree, so a full picture needs all three."}
    ]},
    {h:"Reading an outcome gap", body:[
      "The most common outcome measure is the **employment rate**: the share of working-age people who have a job.",
      {ex:"Invented town, people aged 15–64:\nMigrants: 1,200 of 2,000 have a job. 1,200 ÷ 2,000 × 100 = 60%.\nNative-born: 7,200 of 9,000 have a job. 7,200 ÷ 9,000 × 100 = 80%.\nGap: 80 − 60 = 20 percentage points.", label:"Example: an employment gap", mono:true},
      "Notice the words **percentage points**. When you subtract one percentage from another, the difference is in percentage points. Saying “20% lower” would be a different claim: 20% of 80 is 16, so “20% lower” would mean 64%, not 60%.",
      {h:"Your turn 1"},
      "Invented numbers for another town. Open the Formula Lab practice sheet. Tap **Clear the sheet**; if it says **Tap again to clear**, tap it again. Then type:",
      {ol:["In A1 type `2400` (working-age migrants). In B1 type `1560` (migrants with a job). In C1 type `=B1/A1*100`. Expected: **65**.","In A2 type `10800` (working-age native-born). In B2 type `8100` (native-born with a job). In C2 type `=B2/A2*100`. Expected: **75**.","In C3 type `=C2-C1`. Expected: **10**, a gap of 10 percentage points."]},
      {lab:"practice", t:"Your turn 1: an employment gap (practice sheet)"},
      "Keep these results in mind. The next part asks what they can and can’t tell you."
    ]},
    {h:"Same policy, different lives", body:[
      "A gap of 10 points shows that something differs. It doesn’t show **why**. The cause could be discrimination, qualifications that aren’t recognized, age, time since arrival, the local economy, or several of these together.",
      {ex:"Two cities in one country share the same national policy. In City A, Lucía, an engineer, waits years for her qualification to be recognized and drives a taxi. In City B, a fast-track scheme lets engineers like her work under supervision while they finish the process. Same national policy, different local outcomes.", label:"Example: same policy, different lives"},
      "This is why researchers study cities as well as countries. Time matters too: outcomes such as earnings and language skills usually change with years since arrival.",
      {h:"Your turn 2"},
      "Read this invented table for two cities in the same country. In your notes, answer: (a) In which city is the employment gap bigger? (b) In which city do more migrants feel at home? (c) Can you tell from this table why the gaps differ?",
      {table:[["Measure","City A","City B"],["Migrants employed","58%","70%"],["Native-born employed","76%","74%"],["Migrants who feel at home","61%","55%"]]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2.** (a) City A: 76 − 58 = 18 points; City B: 74 − 70 = 4 points. (b) City A: 61% against 55%. (c) No. The table shows outcomes and feelings, not causes. Notice too that the city with the better job outcomes has the weaker sense of belonging. Measures can disagree."
    ]},
    {h:"Where settlement isn’t expected: the Gulf", body:[
      "The last two lessons met many models, from assimilation to Canada’s policy of 1971 and the tests some countries set for newcomers. Most of these models were built in Europe, North America and Australia. These countries expected at least some migrants to settle and become citizens. Much of the world’s migration happens elsewhere, under different assumptions.",
      "In several Gulf countries, migrant workers make up a large share of the population and workforce. Most come on temporary contracts tied to one employer, under sponsorship systems such as [[kafala]], with very limited routes to citizenship. Children born there to foreign workers do not usually gain local nationality by birth.",
      "Researchers study how people build lives and belonging there anyway: in workplaces, churches and temples, sports clubs and online groups. Belonging can grow without the promise of settlement."
    ]},
    {h:"Inside one country, and for refugees", body:[
      "Integration questions arise without crossing a border too ([[internal-migration]]). In China, hundreds of millions of people have moved from the countryside to cities. Under the household registration system (*hukou*), many have lacked full access to local schools, health care and housing support in the cities where they work. Reforms have eased this in many places.",
      "For refugees, local integration is one of the three [[durable-solutions]], the long-term answers for refugees. The other two are going home by choice when it is safe, and resettlement to a third country. Two cases are often cited:",
      {list:["**Uganda.** Its refugee law allows refugees to work and move around the country. In settlements, many receive plots of land to farm.","**Colombia.** In 2021 it created a Temporary Protection Statute. It gave Venezuelan migrants a ten-year status with access to work, health care and education."]},
      {h:"Your turn 3"},
      "Write 3 sentences in your notes comparing the Uganda and Colombia approaches. Check that you mention:",
      {list:["what legal status or rights each gives","what work each allows","who is expected to adapt: the newcomers, the host society or both"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model): “Uganda lets refugees work and move freely, and many get land in settlements. Colombia gave Venezuelans a ten-year legal status with access to work, health care and education. In both, the host state changes its rules to include newcomers, and the newcomers still have to build new lives.”"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A good policy score means good outcomes.","Policies and outcomes can diverge. A gap needs its own investigation."],["“20 points lower” and “20% lower” mean the same.","Subtracting percentages gives percentage points. A relative change in percent is a different number."],["Integration only concerns people who cross borders.","People who move within one country, as many have in China, can face the same kind of barriers."]]},
    ]},
    {h:"Key ideas", body:[
      {key:"Measure policies, outcomes and feelings separately. Read gaps in percentage points, then ask why they exist. And ask whether a society imagines newcomers as future members or as temporary guests."}
    ]}
   ],
   try:[
    {id:"e4u22-l1-x7", after:0, type:"sort", q:"Is each one a measure of **policies**, of **outcomes**, or of **feelings and relationships**? Sort them.", buckets:["Policies","Outcomes","Feelings and relationships"], items:[
      {t:"Whether long-term residents may vote in local elections", b:0, why:"A rule set by law: a policy measure, like those MIPEX scores."},
      {t:"The employment rate of migrants compared with the native-born", b:1, why:"What actually happens in the labor market: an outcome."},
      {t:"The share of migrants who say they feel at home in their neighborhood", b:2, why:"A survey of how people feel: belonging."},
      {t:"How long it takes, by law, to become eligible for citizenship", b:0, why:"A legal requirement, so it is a policy measure."},
      {t:"School results of children of migrants", b:1, why:"An educational outcome."},
      {t:"How many friends from other backgrounds people report having", b:2, why:"Social connections (Ager and Strang’s “bridges”) reported by people themselves."}
    ]},
    {id:"e4u22-l7-x1", after:1, type:"number", q:"In an invented town, 900 of 1,500 working-age migrants have a job. What is their employment rate, in percent?", answer:60, tol:0, unit:"%", why:"900 ÷ 1,500 × 100 = **60%**.", wrongs:[
      {v:40, tol:0, why:"40% is the share **without** a job (600 of 1,500). The employment rate counts people with a job."},
      {v:166.7, tol:0.1, why:"You divided the wrong way: 1,500 ÷ 900. Put the people with a job on top: 900 ÷ 1,500."}
    ], hint2:"Divide the people with a job by all working-age migrants, then multiply by 100."},
    {id:"e4u22-l7-x2", after:1, type:"number", q:"In an invented country, 62% of working-age migrants and 78% of working-age native-born people have a job. What is the gap, in percentage points?", answer:16, tol:0, unit:"percentage points", why:"Subtract the two rates: 78 − 62 = **16 percentage points**.", wrongs:[
      {v:20.5, tol:0.1, why:"You worked out a relative difference (16 ÷ 78 × 100). The question asks for the gap in percentage points: just subtract."},
      {v:140, tol:0, why:"You added the two rates. A gap is the difference: 78 − 62."}
    ], hint2:"Subtract the smaller rate from the larger one."},
    {id:"e4u22-l1-x6", after:2, type:"mcq", q:"A study reports that a country has strong anti-discrimination laws but that migrants with foreign degrees earn much less than similar native-born workers. Which conclusion is best supported?", options:[
      {t:"Policies and outcomes can diverge.", ok:true, why:"Researchers need to look at how laws work in practice, for example how foreign qualifications are recognized. A good policy score doesn’t guarantee good outcomes; the gap points to something worth investigating."},
      {t:"The anti-discrimination laws must be causing the pay gap.", why:"Nothing in the study links the laws to the gap. Treating a co-occurrence as a cause is the [[correlation]]–[[causation]] mistake."},
      {t:"The pay gap proves migrants are less skilled.", why:"Similar workers are being compared, and the gap could come from non-recognition of degrees, discrimination or networks. The data alone can’t show lower skill."},
      {t:"Outcome data are useless; only policy indexes matter.", why:"Both are needed. Outcome data reveal problems that policy scores alone would hide."}
    ]},
    {id:"e4u22-l1-x5", after:5, type:"spot", q:"Aiko wrote this paragraph for a class discussion. Tap each claim that is **inaccurate or misleading**.", ask:"inaccurate or misleading", parts:[
      {t:"Canada adopted multiculturalism as official policy in 1971.", flag:false, why:"Accurate: Canada was the first country to do so."},
      " ",
      {t:"Integration models were developed with every region of the world in mind.", flag:true, why:"Misleading. The classic models were mostly developed in Europe, North America and Australia, in countries expecting settlement. They fit poorly where most migration is temporary, as in several Gulf states."},
      " ",
      {t:"Some countries make newcomers pass a test on the language and the rules of the country before they can stay for good.", flag:false, why:"Accurate. Several European countries, for example Germany and the Netherlands, use courses or tests."},
      " ",
      {t:"Integration is purely about whether migrants adopt local culture.", flag:true, why:"Inaccurate. Jobs, housing, health, rights, social ties and discrimination are all part of integration."},
      " Researchers ",
      {t:"distinguish integration policies from integration outcomes.", flag:false, why:"Accurate. A policy index such as MIPEX measures laws. Outcome indicators measure jobs, income, education and so on."}
    ]}
   ],
   apply:{
    intro:"Look up real measures for one country. All the sources here are free.",
    tasks:[
     {t:"Read one country’s MIPEX scores", how:[
       "Open the MIPEX website (mipex.eu) and choose a country. If it isn’t covered, choose a neighbor.",
       "Note the overall score, the edition year, and the strongest and weakest of the eight areas.",
       "Write one sentence on what the scores can’t tell you about that country."
     ], write:"Country… edition year… overall score… strongest area… weakest area… what the scores can’t tell me…"},
     {t:"Find one outcome gap", how:[
       "Search for “Indicators of Immigrant Integration”. The OECD and the European Commission put these out together. Or use your country’s statistics office.",
       "Find the employment rate of foreign-born and native-born people in one country, and the year.",
       "Work out the gap in percentage points, and write two possible reasons for it that you would need more evidence to check."
     ], write:"Country and year… foreign-born rate… native-born rate… gap in points… two possible reasons…"}
    ],
    proof:"One country’s policy scores with their limits, and one outcome gap worked out in percentage points with possible reasons."
   },
   read:[
    {book:"imis", where:"Chapter 14 “The Contested Concept of ‘Integration’” (Sarah Spencer)", note:"Its sections on measuring integration explain why indicators of policies, outcomes and belonging often disagree."},
    {book:"imis", where:"Chapter 16 “Cities of Migration” (Asya Pisarevskaya and Peter Scholten)", note:"Why researchers study integration in cities, not only in countries."}
   ]
  },
  /* ===================== LESSON 4 · Acculturation ===================== */
  {id:"e4u22-l2", title:"Acculturation: Berry’s four strategies", minutes:60,
   hook:{q:"The psychologist John Berry asked how migrants combine their own culture with the culture around them. In large studies of young immigrants, which mix was most often linked with doing well?", options:["Keeping both cultures","Dropping their own culture","Keeping only their own culture","Belonging to neither culture"], answer:0, reveal:"**Keeping both**, on average. A study of young immigrants in 13 countries found this, and so did later reviews. But people differ, and whether they *can* keep both depends on how the wider society treats them. This lesson explains Berry’s model and its limits."},
   goals:[
     "Define acculturation and explain why it can change both newcomers and the society around them",
     "Use Berry’s two questions to place a situation in one of four acculturation strategies",
     "Explain how the wider society’s strategy opens or closes options",
     "Summarize what research finds about the strategies, and the main critiques"
   ],
   learn:[
    {h:"Acculturation: change on both sides", body:[
      {lead:"Think of two rivers meeting. Downstream, the water of each is changed by the other, though one may be much larger."},
      "In 1936 the anthropologists Robert Redfield, Ralph Linton and Melville Herskovits defined [[acculturation]]. For them, it meant the changes that happen when groups with different cultures come into continuous first-hand contact. These changes affect the original cultural patterns of “either or both groups”. So acculturation was never meant to be one-way.",
      "Acculturation happens in food and music. It also happens in values, family roles, the languages used at home and at work, and how people see themselves. It is different from [[culture-shock]], the short-term confusion of a new place. It overlaps with [[socialization]], the lifelong learning of a culture’s ways.",
      "The society that receives them changes too. New words come into the language. New dishes become everyday food. New festivals appear on the calendar.",
      {ex:"Priya grew up speaking Tamil at home and moved as an adult to a city where most people speak English. At work she speaks English. At home she cooks family recipes and video-calls her parents in Tamil, and she now celebrates two sets of holidays. Meanwhile, her neighbors have started buying spices from the store a Tamil family opened on the corner. Acculturation is happening to Priya, and to her street.", label:"Example: acculturation on both sides"}
    ]},
    {h:"Berry’s two questions", body:[
      "The psychologist John W. Berry published an influential article in 1997, “Immigration, Acculturation, and Adaptation”. He said that people in contact with another culture face two basic questions:",
      {ol:["**Do I keep my heritage culture and identity?**","**Do I have relationships with, and take part in, the wider society?**"]},
      "Crossing the two answers gives four [[acculturation-strategies|acculturation strategies]]:",
      {fig:'<svg viewBox="0 0 340 330"><text x="220" y="18" text-anchor="middle">Keep heritage culture?</text><text x="160" y="40" text-anchor="middle">Yes</text><text x="280" y="40" text-anchor="middle">No</text><text x="50" y="18" text-anchor="middle">Join wider</text><text x="50" y="34" text-anchor="middle">society?</text><text x="50" y="104" text-anchor="middle">Yes</text><text x="50" y="208" text-anchor="middle">No</text><rect class="d-sage" x="100" y="50" width="118" height="100" rx="8" stroke-width="2"/><text x="159" y="96" text-anchor="middle">Integration</text><text class="s" x="159" y="116" text-anchor="middle">keep both</text><rect class="d-lup" x="222" y="50" width="114" height="100" rx="8" stroke-width="2"/><text x="279" y="96" text-anchor="middle">Assimilation</text><text class="s" x="279" y="116" text-anchor="middle">take on the new</text><rect class="d-gold" x="100" y="154" width="118" height="100" rx="8" stroke-width="2"/><text x="159" y="200" text-anchor="middle">Separation</text><text class="s" x="159" y="220" text-anchor="middle">heritage only</text><rect class="d-rose" x="222" y="154" width="114" height="100" rx="8" stroke-width="2"/><text x="279" y="200" text-anchor="middle">Marginalization</text><text class="s" x="279" y="220" text-anchor="middle">neither; rarely</text><text class="s" x="279" y="236" text-anchor="middle">a free choice</text><text class="s" x="170" y="280" text-anchor="middle">Berry (1997). The wider society’s attitudes</text><text class="s" x="170" y="298" text-anchor="middle">and policies shape which options are</text><text class="s" x="170" y="316" text-anchor="middle">really open to people.</text></svg>', alt:"A two-by-two grid. Columns ask: keep heritage culture, yes or no. Rows ask: join the wider society, yes or no. Yes and yes is integration (keep both). No heritage but yes to the wider society is assimilation. Yes heritage but no to the wider society is separation. No and no is marginalization, rarely a free choice.", cap:"Berry’s acculturation strategies. The labels describe how people combine two cultures in a situation, not who they are."},
      {warn:"Berry’s “integration” is a psychological strategy of a person or group. It isn’t the same as a government’s integration policy from earlier lessons, though the two are related. Always check which meaning a text intends."}
    ]},
    {h:"Placing a situation on the grid", body:[
      "Use the grid one area of life at a time. Answer the two questions, then read off the strategy.",
      {ex:"Arjun, at work: Does he keep his heritage culture there? Mostly no: he speaks only the local language and eats what his colleagues eat. Does he take part in the wider society? Yes. Result: assimilation, at work.\n\nArjun, at home: Does he keep his heritage culture there? Yes: he speaks Gujarati at home and keeps the family festivals. Does he take part in the wider society? Also yes: he invites neighbors to those festivals. Result: integration, at home.", label:"Example: one person, two areas of life"},
      "Arjun gets two labels, one for each area. That is normal. The grid describes situations, not whole people."
    ]},
    {h:"Three cases to place", body:[
      {h:"Your turn 1"},
      "In your notes, answer Berry’s two questions for each invented case, then name the strategy:",
      {ol:["Sofia keeps her parents’ language and religion and also runs for her city council.","An older man speaks only his heritage language, shops only in his community’s stores and avoids local events.","A teenager feels shut out by classmates because of where her family is from, and also feels far from her parents’ traditions."]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** 1: yes and yes, integration. 2: yes heritage, no wider society, separation. 3: no and no, marginalization. Notice that case 3 is driven by rejection, not by a free choice."
    ]},
    {h:"The wider society has strategies too", body:[
      "Berry stressed that the **wider society** has strategies too. He paired each one with an individual strategy:",
      {table:[["When the wider society…","Berry called it…","It matches…"],["expects everyone to blend in","the melting pot","assimilation"],["forces groups to live apart","segregation","separation"],["pushes people to the margins","exclusion","marginalization"],["supports keeping heritage while taking part","multiculturalism","integration"]]},
      "So a newcomer can only “choose” integration if the society lets them keep their heritage **and** take part."
    ]},
    {h:"Three towns", body:[
      {h:"Your turn 2"},
      "In your notes, name the wider society’s strategy in each invented town:",
      {ol:["Town A: schools teach only the majority language, and teachers tell families to stop using their own languages at home.","Town B: law bans newcomers from living in most neighborhoods.","Town C: the town funds heritage-language clubs and also helps newcomers join local sports teams."]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2.** A: the melting pot. B: segregation. C: multiculturalism, in Berry’s sense."
    ]},
    {h:"What research finds", body:[
      "Berry, Jean Phinney, David Sam and Paul Vedder led a large study of young immigrants in 13 countries. It was published in 2006. Young people who were at home in both cultures tended to do best, in mind and in social life. Those who felt lost between cultures, close to marginalization, tended to do worst.",
      "A [[meta-analysis]] pools the results of many studies on the same question. In 2013 Angela-MinhTu Nguyen and Verónica Benet-Martínez did one that combined dozens of studies. People who felt at home in two cultures tended to cope better.",
      "Acculturation can also be hard. Researchers speak of [[acculturative-stress|acculturative stress]]: the strain of learning new rules, losing familiar support and facing prejudice. Social support, language learning and a welcoming environment tend to ease it."
    ]},
    {h:"Critiques of the model", body:[
      "The model is popular because it is simple and testable. It also has critics:",
      {list:[
        "**Choices are not free.** [[discrimination|Discrimination]] and [[prejudice]] can push people away from the wider society, whatever they would like to do.",
        "**Strategies vary by area of life.** As with Arjun, one label for a whole person can mislead.",
        "**Measurement debates.** The psychologist Floyd Rudmin (2003) argued that the four categories are hard to measure cleanly, and that the evidence was weaker than often claimed.",
        "**Cultures aren’t fixed packages.** Both “heritage” and “wider” cultures are varied and changing. Many people build new, mixed identities rather than combining two set ones."
      ]},
      {tip:"Use Berry’s grid to start a question, not as a box to put people in. Ask: “In this part of life, how does this person combine the two cultures? What helps, and what gets in the way?”"},
      {h:"Your turn 3"},
      "Choose a character from a novel, film or series who lives between cultures (or use Priya from this lesson). Write 3–4 sentences in your notes. Check that your answer:",
      {list:["places the character on the grid in two areas of life","answers Berry’s two questions for each area","names one thing in the wider society that helps or blocks them","uses the words as descriptions of situations, not labels for the person"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model, using Priya): “At work Priya speaks English and takes a full part. She keeps little of her own culture there, so work is close to assimilation. At home she keeps Tamil, family recipes and festivals while celebrating local holidays too, which is integration. A Tamil store nearby helps her keep her heritage, and her neighbors’ interest helps her share it. The labels describe her situations, not her.”"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Acculturation changes only migrants.","From the 1936 definition on, acculturation can change either or both groups in contact."],["Marginalization is a choice people make.","People rarely choose it. Exclusion and discrimination by the wider society often cause it."],["Each person has one strategy.","Strategies differ by area of life and change over time."],["Berry’s integration is a government policy.","It is a psychological strategy. Government policy is a related but different thing."]]},
    ]},
    {h:"Key ideas", body:[
      {key:"Acculturation is two-sided. Berry’s two questions give four strategies, but the wider society decides which ones are really open."}
    ]},
    {h:"Key terms", body:[
      {terms:["acculturation","acculturation-strategies","acculturative-stress"]}
    ]}
   ],
   try:[
    {id:"e4u22-l2-x8", after:0, type:"mcq", q:"A bakery in a town starts selling the bread of a newcomer family, and many long-time residents now buy it every week. Which part of the 1936 definition of acculturation does this show?", options:[
      {t:"Contact can change the receiving group as well as the newcomers.", ok:true, why:"The definition speaks of changes in “either or both groups”. Here the long-time residents’ habits change."},
      {t:"Acculturation only affects people who move.", why:"The 1936 definition says the opposite: either or both groups can change."},
      {t:"This is culture shock.", why:"Culture shock is the short-term confusion of a new place. Here a lasting habit is changing in the receiving town."},
      {t:"This shows that only newcomers change.", why:"Here it is the long-time residents whose habits change."}
    ]},
    {id:"e4u22-l2-x1", after:3, type:"sort", q:"Place each person’s situation in Berry’s grid.", buckets:["Integration","Assimilation","Separation","Marginalization"], items:[
      {t:"Tomás speaks Portuguese at home, plays in a community band from his parents’ region and also captains his workplace’s mixed football team.", b:0, why:"He keeps his heritage culture and takes an active part in the wider society: both answers are “yes”."},
      {t:"Mei has stopped speaking her first language, even with her parents, and says she wants to be “just like everyone else here”.", b:1, why:"She gives up the heritage culture and orients fully to the wider society."},
      {t:"An older woman lives and works only within her own language community. She avoids contact with the wider society.", b:2, why:"This is separation: keeping the heritage culture, with little contact with the wider society."},
      {t:"A young woman feels rejected by the wider society because of discrimination. She also feels distant from her parents’ culture.", b:3, why:"Little connection to either culture is marginalization. Note it is driven here by rejection, not choice."}
    ]},
    {id:"e4u22-l2-x2", after:5, type:"mcq", q:"According to Berry, why can’t a newcomer always “choose” integration?", options:[
      {t:"Because the wider society must also accept it.", ok:true, why:"Integration needs the wider society to accept people who keep their heritage while taking part. If the society demands assimilation or excludes them, the option is not really open."},
      {t:"Because integration is only possible for people who arrived as children.", why:"Berry’s model applies to people of all ages; age at arrival can matter, but it isn’t the reason given."},
      {t:"Because integration is a legal status that only governments can grant.", why:"In Berry’s model, integration is a psychological strategy. It is not a legal status like citizenship."},
      {t:"Because people must first pass through separation and marginalization.", why:"The model doesn’t describe fixed stages; the four strategies are alternatives, not steps."}
    ]},
    {id:"e4u22-l2-x9", after:5, type:"match", q:"Match each strategy of the wider society to the individual strategy Berry paired it with.", pairs:[
      ["Melting pot","Assimilation","When a society wants everyone to blend in, the person’s matching path is to blend in too."],
      ["Segregation","Separation","When society forces groups apart, the matching individual strategy is separation."],
      ["Exclusion","Marginalization","When society pushes people to the margins, the result is marginalization."],
      ["Multiculturalism","Integration","When society supports keeping heritage while taking part, integration becomes possible."]
    ]},
    {id:"e4u22-l2-x10", after:9, type:"mcq", q:"A report labels one woman “separated” after asking only about her home life. Which critique of Berry’s model does this ignore?", options:[
      {t:"Strategies can differ from one area of life to another.", ok:true, why:"She may keep her heritage culture at home but take a full part in the wider society at work. One label from one area can mislead."},
      {t:"Acculturation only changes the receiving society.", why:"That isn’t a critique of the model; the 1936 definition says either or both groups can change."},
      {t:"The model has no categories at all.", why:"It has four. The critique is that one category is applied to a whole life."},
      {t:"Acculturative stress never happens.", why:"Researchers do describe acculturative stress. It isn’t the problem with this report."}
    ]}
   ],
   apply:{
    intro:"These tasks use stories and willing conversation partners. Keep everything respectful and private, and never ask anyone about their legal status.",
    tasks:[
     {t:"Optional: a short conversation", how:[
       "Only with a friend or family member who grew up between languages or cultures and who agrees to talk. You can arrange it for another day and come back to this task later.",
       "Tell them they can skip any question or stop at any time. Don’t record unless they clearly agree, and don’t ask about legal status.",
       "Ask two or three open questions, such as: “What helped you feel at home here?” and “Which languages do you use where?” Write notes afterward, without their name."
     ], write:"What they shared (no names)… which areas of life… what helped or blocked them… which idea from the lesson it connects to…"},
     {t:"Spot acculturation in your surroundings", how:[
       "Find one food, word, festival or style in your town or city that arrived through migration.",
       "Note when it arrived (if you can find out) and how local people use it now.",
       "Write one sentence on how it shows change in the receiving society."
     ], write:"What it is… where it came from… how locals use it… what it shows…"}
    ],
    proof:"Notes on one way your own town has changed through contact with newcomers. If you had a talk, notes from it, with no names."
   },
   read:[
    {book:"imis", where:"Chapter 14 “The Contested Concept of ‘Integration’” (Sarah Spencer)", note:"Background reading: how integration research relates to psychological work on acculturation."},
    {book:"soc", where:"Chapter 11 “Race and Ethnicity”, Section 11.4 “Intergroup Relationships”", note:"For assimilation, amalgamation and pluralism as patterns of intergroup relations."}
   ]
  },
  /* ===================== LESSON 5 · The second generation ===================== */
  {id:"e4u22-l8", title:"The second generation and segmented assimilation", minutes:55,
   hook:{q:"A European study compared young adults of Turkish background in cities in several countries. Were their school and job results similar everywhere?", options:["Yes, about the same in every country","No, they differed a lot between countries","They were the same as everyone else’s everywhere","The study found no data"], answer:1, reveal:"**They differed a lot.** Young people with similar family backgrounds did much better in some countries than in others. The researchers linked the differences to how each country’s institutions work, such as schools. This lesson follows the children of migrants, a theory of their different paths, and what changes those paths."},
   goals:[
     "Define the first, 1.5, second and third generations, and explain why the labels need care",
     "Explain how citizenship laws shape the second generation’s position",
     "Describe Portes and Zhou’s three paths and the mode of incorporation that shapes them",
     "Summarize the critiques of segmented assimilation and what European comparisons add"
   ],
   learn:[
    {h:"Who is the second generation?", body:[
      {lead:"The first lesson met Alba and Nee’s view of assimilation (2003), and the last lesson met acculturation: defined by Redfield, Linton and Herskovits in 1936 and mapped by Berry in 1997. This lesson follows the children of migrants."},
      "Researchers count generations from the people who moved:",
      {table:[["Label","Usually means"],["First generation","People who migrated themselves, as adults"],["1.5 generation","Born abroad, arrived as children"],["Second generation","Born in the country to immigrant parents"],["Third generation","Grandchildren of immigrants, with locally born parents"]]},
      "The sociologist Rubén Rumbaut made the term [[one-point-five-generation|1.5 generation]] popular. He also split it in two. Children who arrive very young grow up much like the second generation. Those who arrive as teenagers did more of their schooling abroad.",
      "These labels help research, but they can feel wrong in life. Most [[second-generation|second-generation]] people have never moved at all. Some do not like being called “second-generation migrants”. Data also differ from country to country. Some count people by where their parents were born, some by passport, and some by the group people say they belong to ({{measuring-migration}})."
    ]},
    {h:"Why the second generation matters", body:[
      "Long-term integration shows most clearly in children: their schooling, jobs, friendships, marriages and sense of belonging.",
      "Law matters here too, as the unit on borders and rights showed. In countries with birthright citizenship ([[jus-soli]]), children born there are usually citizens at birth. Other countries pass citizenship mainly through parents ([[jus-sanguinis]]). There, children of migrants can grow up as foreign nationals in the only country they know, and may later need [[naturalisation]].",
      {h:"Your turn 1"},
      "In your notes, give the generation label for each person in this invented family:",
      {ex:"Farah’s grandparents moved to the country as adults. Farah’s mother was born there. Farah was born there too. Farah’s cousin Karim was born abroad and joined the family at age 9.", label:"Your turn 1: one family, four labels"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** The grandparents are the first generation. Farah’s mother is the second. Farah is the third. Karim, who came at 9, is the 1.5 generation."
    ]},
    {h:"Segmented assimilation: three paths", body:[
      "The older idea said that each generation would move steadily up and blend in. In the early 1990s, sociologists in the United States saw that this did not fit everyone. In 1993 Alejandro Portes and Min Zhou published “The New Second Generation: Segmented Assimilation and Its Variants”. They argued that children of immigrants were assimilating into **different segments** of society: [[segmented-assimilation]]. They described three paths:",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="m12b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="60" y="8" width="220" height="44" rx="8" stroke-width="2"/><text x="170" y="35" text-anchor="middle">Children of immigrants</text><rect class="d-soft" x="8" y="64" width="324" height="58" rx="8" stroke-width="2"/><text class="s" x="170" y="84" text-anchor="middle">Shaped by: parents’ resources, family,</text><text class="s" x="170" y="100" text-anchor="middle">policy, reception, discrimination,</text><text class="s" x="170" y="116" text-anchor="middle">local schools, jobs and co-ethnic community</text><path class="d-ink" d="M110 126L58 176" stroke-width="2" marker-end="url(#m12b)"/><path class="d-ink" d="M170 126L170 176" stroke-width="2" marker-end="url(#m12b)"/><path class="d-ink" d="M230 126L282 176" stroke-width="2" marker-end="url(#m12b)"/><rect class="d-sage" x="8" y="182" width="104" height="110" rx="8" stroke-width="2"/><text x="60" y="206" text-anchor="middle">1 Upward</text><text class="s" x="60" y="228" text-anchor="middle">into the</text><text class="s" x="60" y="244" text-anchor="middle">middle-class</text><text class="s" x="60" y="260" text-anchor="middle">mainstream</text><rect class="d-rose" x="118" y="182" width="104" height="110" rx="8" stroke-width="2"/><text x="170" y="206" text-anchor="middle">2 Downward</text><text class="s" x="170" y="228" text-anchor="middle">into poverty</text><text class="s" x="170" y="244" text-anchor="middle">and exclusion</text><rect class="d-gold" x="228" y="182" width="104" height="110" rx="8" stroke-width="2"/><text x="280" y="206" text-anchor="middle">3 Upward</text><text class="s" x="280" y="228" text-anchor="middle">while keeping</text><text class="s" x="280" y="244" text-anchor="middle">community ties</text><text class="s" x="280" y="260" text-anchor="middle">and values</text><text class="s" x="170" y="318" text-anchor="middle">Portes and Zhou (1993), simplified</text></svg>', alt:"A box labeled children of immigrants is above a box listing the factors that shape their path. The factors are parents’ resources, family, policy, reception, discrimination, local schools, jobs and co-ethnic community. Three arrows lead down to three outcomes. One goes upward into the middle-class mainstream. One goes downward into poverty and exclusion. One goes upward while keeping community ties and values.", cap:"Segmented assimilation’s three paths. The theory is about the conditions that make each path more or less likely, not about any group’s character."},
      {list:[
        "**Upward assimilation** into the middle-class mainstream: the classic path.",
        "**Downward assimilation**: some young people face discrimination, poor schools and few good jobs, and end up in lasting poverty.",
        "**Moving up with community ties**: doing well while keeping the values and help of the parents’ community."
      ]}
    ]},
    {h:"What decides the path?", body:[
      "Portes and Zhou pointed to the [[mode-of-incorporation|mode of incorporation]]: the conditions a group meets on arrival. It has three parts:",
      {list:["**government policy** toward the group: welcoming, neutral or hostile","**the wider society’s reception**, including [[racism]] and discrimination","**the co-ethnic community**: how strong the local group of people from the same place of origin is, and what help it can give"]},
      "Other things matter too: how much school and money the parents have, the shape of the family, and the jobs in the area.",
      "For the third path, they used research by Margaret Gibson. She studied Punjabi Sikh students in a farm town in California. The students did well at school, and their parents asked them to keep close to the community. Later, Portes and Rubén Rumbaut wrote a book called *Legacies* (2001). In it they named this path [[selective-acculturation|selective acculturation]]. Children learn the new language and ways, and also keep key parts of the parents’ language and culture, with help from the community. They argued that it tended to go with better school results and less conflict between parents and children.",
      {h:"Your turn 2"},
      "Read the two invented families. In your notes, list the parts of the mode of incorporation that differ, and say which children the theory expects to have more chances of an upward path.",
      {ex:"Family A arrives with refugee status, a government program for housing and language classes, and a large, well-organized community from their home region.\n\nFamily B has the same education and savings, but no secure status. Local politicians speak against people like them, and few people from their region live nearby.", label:"Your turn 2: two families"}
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2.** Policy: welcoming for A, hostile for B. Reception: better for A. Co-ethnic community: strong for A, weak for B. Parents’ resources are the same. So the theory expects Family A’s children to have more chances of an upward path. It expects nothing about any child’s character or effort."
    ]},
    {h:"Debates about the theory", body:[
      "Many researchers use this theory, and many argue about it:",
      {list:[
        "**How common is decline?** Richard Alba, Victor Nee and others argued that most children of immigrants in the United States were moving up, and that downward paths describe a minority. Herbert Gans had raised the possibility of “second-generation decline” in 1992. The evidence since then has been mixed and varies by group and place.",
        "**Risk of stereotyping.** Critics warn that talk of “downward” paths can sound as if poor neighborhoods or youth cultures are the problem. In their view, the real problems are discrimination, segregation and lack of opportunity. Portes and Zhou themselves placed the causes in structures and reception, not in the young people.",
        "**Does it travel?** The theory was built on US cities in the 1990s. Researchers elsewhere test whether it fits."
      ]}
    ]},
    {h:"Same origin, different countries", body:[
      "Studies in Europe add a lesson: **institutions matter**. One study was called TIES, led by Maurice Crul and others. It looked at children of immigrants with the same roots, for example in Turkey. They lived in cities in several European countries.",
      "Their school and job results differed a great deal between countries. The differences were linked to features such as how early a school system separates children into academic and vocational tracks. Where children are separated early, children whose parents don’t know the system well have less time to catch up. Similar families, different institutions, different results.",
      {h:"Your turn 3"},
      "Write 3–5 sentences in your notes explaining why children of the same origin group might do better in one country than another. Check that your answer:",
      {list:["mentions the TIES comparison","names at least one institution, such as school tracking","uses the idea of the mode of incorporation","avoids explaining the difference by the group’s “culture”"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model): “The TIES project looked at young people with Turkish roots in several European countries. Their school results were very different. One reason is school tracking: where children are sorted early into academic or vocational schools, children of immigrants have less time to catch up. Reception and policy also differ between countries, which is the mode of incorporation. The same origin group did differently, so the explanation lies in conditions, not in culture.”"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Second-generation people are migrants.","Most have never migrated. The label describes their parents’ history, and many prefer not to be called migrants."],["Segmented assimilation says some cultures fail.","The theory explains paths by the conditions people meet, such as laws, welcome, unfair treatment and money. It does not blame any group’s character."],["Outcomes for one origin group are the same everywhere.","In Europe, children with the same roots did very differently from one country to the next."],["Being born in a country always makes you its citizen.","Only where citizenship comes by birth on the territory (jus soli). Elsewhere it passes mainly through parents."]]},
    ]},
    {h:"Key ideas", body:[
      {key:"The second generation’s paths depend less on “culture” than on conditions: parents’ resources, legal status, discrimination, schools, the local economy and community support. Change the conditions and the paths change."}
    ]},
    {h:"Key terms", body:[
      {terms:["second-generation","one-point-five-generation","segmented-assimilation","mode-of-incorporation","selective-acculturation"]}
    ]}
   ],
   try:[
    {id:"e4u22-l2-x3", after:0, type:"match", q:"Match each term to the person it describes.", pairs:[
      ["First generation","Ana, who moved to a new country at 30 for work","People who migrated themselves as adults are the first generation."],
      ["1.5 generation","Oluwaseun, born abroad, who arrived aged 8 with his parents","Children who were born abroad and arrived young are often called the 1.5 generation."],
      ["Second generation","Fatima, born in the country her parents moved to","Born in the destination to immigrant parents: the second generation."],
      ["Third generation","Kenji, whose grandparents migrated and whose parents were born locally","Grandchildren of migrants, whose parents were born locally, are usually called the third generation."]
    ]},
    {id:"e4u22-l2-x4", after:4, type:"mcq", q:"In Portes and Zhou’s theory, what mainly decides which of the three paths the children of immigrants take?", options:[
      {t:"The mode of incorporation and parents’ resources", ok:true, why:"The mode of incorporation means policy, the wider society’s reception and the co-ethnic community; local conditions matter too. The theory explains paths by structural conditions and reception, not by any group’s character."},
      {t:"How hard each child works, and nothing else", why:"Effort matters to individuals, but the theory’s point is that conditions outside the child shape the paths available."},
      {t:"The children’s genes", why:"Nothing in the theory is biological; it is about social conditions."},
      {t:"Whether the parents speak the local language perfectly on arrival", why:"Parents’ resources matter. But the theory stresses reception, policy, discrimination and community. It does not stress one skill."}
    ]},
    {id:"e4u22-l2-x7", after:6, type:"explain", q:"Two children of immigrants grow up in the same country but follow very different paths. Explain Portes and Zhou’s segmented assimilation theory, and what it says decides the path.", size:"4–5 sentences", model:"Portes and Zhou (1993) argued that the old picture of steady, upward assimilation didn’t fit everyone. They described three paths. The first is upward assimilation into the middle-class mainstream. The second is downward assimilation into persistent poverty, for some young people facing discrimination, poor schools and few good jobs. The third is upward mobility while keeping the parents’ community’s values and support. What decides the path is mainly the mode of incorporation. This means how government policy treats the group, how the wider society receives it (including racism), and how strong the co-ethnic community is. Critics such as Alba and Nee argued that most children of immigrants in the United States were moving up.", points:["Describes the three paths", "Names the mode of incorporation", "Gives factors in it, such as policy, reception and community", "Mentions a critique or that conditions matter more than ‘culture’"]},
    {id:"e4u22-l2-x5", after:7, type:"order", q:"Put these contributions in time order, earliest first.", items:[
      {t:"Redfield, Linton and Herskovits define acculturation", why:"1936: the classic anthropological definition."},
      {t:"Portes and Zhou publish “The New Second Generation” on segmented assimilation", why:"1993, in the *Annals of the American Academy of Political and Social Science*."},
      {t:"Berry publishes “Immigration, Acculturation, and Adaptation”", why:"1997, in *Applied Psychology*."},
      {t:"Portes and Rumbaut publish *Legacies*, naming selective acculturation", why:"2001, based on their survey of children of immigrants."},
      {t:"Alba and Nee publish *Remaking the American Mainstream*", why:"2003: their revised view of assimilation, in which the mainstream itself changes."}
    ]},
    {id:"e4u22-l2-x6", after:7, type:"spot", q:"A blog post summarizes research on the second generation. Tap each claim that is **inaccurate or misleading**.", ask:"inaccurate or misleading", parts:[
      {t:"Segmented assimilation theory describes several possible paths for children of immigrants.", flag:false, why:"Accurate: Portes and Zhou described three main paths."},
      " ",
      {t:"It shows that some immigrant cultures are simply unsuited to success.", flag:true, why:"Misleading. The theory explains outcomes by conditions such as reception, discrimination, policy and resources. It does not say that cultures are unsuited."},
      " ",
      {t:"European studies found that children of Turkish background did equally well in every country.", flag:true, why:"Inaccurate. The TIES studies found large differences between countries, linked to institutions such as school tracking."},
      " ",
      {t:"Laws on citizenship at birth affect whether these children are citizens of the country they grow up in.", flag:false, why:"Accurate: under jus soli they are usually citizens at birth; under jus sanguinis they may not be."},
      " Finally, ",
      {t:"many second-generation people have never migrated themselves.", flag:false, why:"Accurate: they were born in the country their parents moved to."}
    ]}
   ],
   apply:{
    intro:"Look for how institutions shape children’s paths. Nothing here involves asking anyone about their legal status.",
    tasks:[
     {t:"Look for one support for children of migrants", how:[
       "Search for one school, library or city program that supports children of migrants. It could offer language support, homework clubs, mentoring or heritage-language classes.",
       "Note who runs it, who it serves, and which part of the mode of incorporation it changes: policy, reception or community.",
       "Write one sentence on which of the three paths it might make more likely."
     ], write:"The program… who runs it… who it serves… which part of the mode of incorporation… likely effect on paths…"},
     {t:"Check how your country gives citizenship at birth", how:[
       "Find your government’s official page on citizenship or nationality at birth.",
       "Note whether a child born there to two non-citizen parents is a citizen at birth, and under what conditions.",
       "Write which generation this rule affects most, and how."
     ], write:"Country… rule at birth… conditions… who it affects most…"}
    ],
    proof:"Notes on one support program linked to the mode of incorporation, and your country’s rule on citizenship at birth with the source."
   },
   read:[
    {book:"imis", where:"Chapter 17 “Locating Race in Migration and Diversity Studies” (Kristine Aquino, Laavanya Kathiravelu and Emma Mitchell)", note:"Background reading: why race and racism need to be part of any account of how migrants and their children are received."},
    {book:"imis", where:"Chapter 14 “The Contested Concept of ‘Integration’” (Sarah Spencer)", note:"Background reading: how integration research treats outcomes across generations."}
   ]
  },
  /* ===================== LESSON 6 · Transnational lives ===================== */
  {id:"e4u22-l3", title:"Transnational lives: ties that cross borders", minutes:60,
   hook:{q:"Many Filipino families know the *balikbayan* box. What is it?", options:["A box of gifts that Filipinos abroad send home","A Filipino passport for people living overseas","A savings account for migrant workers","A wooden fishing boat"], answer:0, reveal:"**A box of gifts and goods sent home**: clothes, food, toiletries, toys, packed carefully over weeks and shipped to relatives. *Balikbayan* comes from Filipino words for “return” and “homeland” or “town”. The box is a small, everyday sign of something large. Many migrants live their lives across two or more countries at once, sending money, goods, ideas, care and news. This lesson explains how researchers study these lives."},
   goals:[
     "Explain how migrants keep real ties with two places at once, with examples from many regions",
     "Sort transnational ties into economic, political and social-cultural ties",
     "Explain how hometown associations work, and calculate a simple matching scheme",
     "Define social remittances and classify them with Levitt’s three types"
   ],
   learn:[
    {h:"Living here and there", body:[
      {lead:"Sione drives a bus in Auckland. On Sunday his church collects money for a new hall in his parents’ village in Tonga. On Monday he video-calls his grandmother, who has always lived in that village. In December he flies home for a wedding."},
      "Is Sione “in” New Zealand or “in” Tonga? In a sense, both. His work, taxes and children’s schooling are in one place. His family duties, church, savings plans and many of his feelings stretch to another.",
      "For much of the 20th century, scholars pictured migration as a clean break. The historian Oscar Handlin wrote a prize-winning book on immigrants to the United States called *The Uprooted* (1951): people torn from their old worlds. Later historians, such as John Bodnar in *The Transplanted* (1985), stressed that migrants carried families, customs and networks with them.",
      "Since the early 1990s, migration researchers have gone further. They argue that many migrants **live across places at once**. Cheaper travel, phone calls and now messaging apps make this easier."
    ]},
    {h:"Transnationalism: the 1992 turn", body:[
      "In 1992 the anthropologists Nina Glick Schiller, Linda Basch and Cristina Szanton Blanc published a book that changed the field. In its first chapter they defined [[transnationalism]] as “the processes by which immigrants build social fields that link together their country of origin and their country of settlement”. In plain words, migrants keep real ties with both places at the same time.",
      "They called migrants whose daily lives depend on such ties [[transmigrant|transmigrants]]. Their research drew on migrants from Haiti, the English-speaking Caribbean and the Philippines living in New York.",
      "The central idea is the **transnational social field**: a web of relationships, money, information, duties and organizations that spans borders. People in the field need not move at all. Picture a grandmother in a village who receives calls, money and advice from her children abroad, and sends back food, prayers and opinions. She is part of it too.",
      {fig:'<svg viewBox="0 0 340 340"><defs><marker id="m12c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-sage" x="40" y="8" width="260" height="54" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Place of origin</text><text class="s" x="170" y="50" text-anchor="middle">family, village, church, land</text><rect class="d-lup" x="40" y="262" width="260" height="54" rx="10" stroke-width="2"/><text x="170" y="286" text-anchor="middle">Place of settlement</text><text class="s" x="170" y="304" text-anchor="middle">work, school, new friends, taxes</text><path class="d-ink" d="M30 66L30 256" stroke-width="2" marker-end="url(#m12c)"/><path class="d-ink" d="M310 256L310 66" stroke-width="2" marker-end="url(#m12c)"/><rect class="d-panel" x="48" y="78" width="244" height="170" rx="8" stroke-width="2"/><text x="170" y="104" text-anchor="middle">Money and goods</text><text x="170" y="136" text-anchor="middle">Calls, messages, visits</text><text x="170" y="168" text-anchor="middle">Ideas and practices</text><text x="170" y="200" text-anchor="middle">Votes, donations, causes</text><text class="s" x="170" y="232" text-anchor="middle">Flows run in both directions</text><text class="s" x="170" y="336" text-anchor="middle">One social field spanning two places</text></svg>', alt:"A box for the place of origin is at the top: family, village, church, land. A box for the place of settlement is at the bottom: work, school, new friends, taxes. Arrows run down on the left and up on the right. Between them, a panel lists what flows. It lists money and goods, calls and visits, ideas and practices, and votes and causes. Flows run both ways.", cap:"A transnational social field: one set of relationships that links two (or more) places. People who never move can be part of it."},
      {key:"Transnationalism changes the question from “Have migrants left one society and joined another?” to “How do people build lives that span several societies at once?”"}
    ]},
    {h:"Three kinds of ties", body:[
      "Researchers often sort transnational ties into three kinds:",
      {table:[["Kind of tie","Examples"],["Economic","Sending [[remittances]]; buying land or building a house back home; running a business that trades between two countries"],["Political","Voting from abroad; campaigning for causes in the country of origin; lobbying officials back home"],["Social and cultural","Calls, visits, weddings and funerals; faith groups; music, films and news shared across borders; care for family far away"]]},
      "Examples come from every region. Members of Senegal’s Mouride Sufi brotherhood built trading networks linking cities such as New York and towns in Italy with the holy city of Touba. Generations of workers from the Indian state of Kerala have worked in Gulf countries while supporting households and building houses back home. Churches and extended families link Tonga and Samoa with New Zealand and Australia. Inside China, many parents who moved to cities for work stay closely tied to children and grandparents in their home villages.",
      "Ties also carry care. The unit on why people move met [[global-care-chain|global care chains]]. A mother who works abroad may care for her own children by phone. At home, someone else looks after them.",
      {h:"Your turn 1"},
      "Zainab lives abroad. In your notes, write the kind of tie (economic, political or social and cultural) for each thing she does:",
      {ol:["She pays part of her brother’s rent back home every month.","She signs a petition to her home country’s parliament about a new law.","She joins her niece’s birthday party by video.","She buys a small store in her hometown and pays a cousin to run it."]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** 1 economic, 2 political, 3 social and cultural, 4 economic."
    ]},
    {h:"Hometown associations", body:[
      "A [[hometown-association|hometown association]] is an organization of migrants from the same town or region. Members meet, celebrate festivals together and raise money for projects back home, such as roads, schools, clinics and churches. They also press local officials there to carry the projects out. So one association can create economic, political and social ties at once.",
      "Mexican migrants in the United States have formed hundreds of these associations. For many years, a Mexican program called **3x1 for Migrants** matched their gifts. For each peso the migrants gave, three levels of government each added one peso: the national state, the region and the city. The federal government stopped funding the program in 2020.",
      {ex:"An association raises 50,000 pesos for a school roof.\nFederal government adds 50,000. State adds 50,000. City adds 50,000.\nTotal: 4 × 50,000 = 200,000 pesos.\nShare paid by the migrants: 50,000 ÷ 200,000 × 100 = 25%.", label:"Example: how a 3x1 match adds up", mono:true},
      "Supporters said the matches multiplied migrants’ money and gave them a voice in local decisions. Critics noted that the projects went mostly to towns with many emigrants, not always to the poorest towns."
    ]},
    {h:"Social remittances: ideas that travel", body:[
      "Money is the easiest flow to see, but not the only one. In 1998 the sociologist Peggy Levitt wrote about [[social-remittances]]. She meant “the ideas, behaviors, identities, and social capital” that flow from migrants’ new homes back to the places they came from.",
      "Her research followed people between a village in the Dominican Republic and a neighborhood of Boston in the United States. Migrants and visitors brought back new expectations: about women working outside the home, how local politics should be run, or what a clinic should provide. She sorted social remittances into three types:",
      {list:["**Normative structures**: ideas, values and beliefs, such as norms about family roles or fairness.","**Systems of practice**: what people actually do, such as how they organize a church group or a campaign.","**Social capital**: the status and connections people gain, which they can use back home."]},
      "Social remittances can be welcomed, ignored or resisted. They are not automatically “better” ideas from richer places. Levitt and Deepak Lamba-Nieves (2011) stressed that they flow in **both** directions and change as they travel.",
      {ex:"Amara works as a nurse abroad. On visits home she tells her old colleagues about a hand-washing routine her hospital uses, and one of them starts it in their clinic (a system of practice). Her daughter, raised abroad, asks why only women in the family cook at festivals (a normative idea). Meanwhile, Amara’s new colleagues adopt her habit of greeting each patient’s family by name. Ideas are traveling both ways.", label:"Example: social remittances both ways"},
      {h:"Your turn 2"},
      "In your notes, write Levitt’s type for each invented case:",
      {ol:["A returnee uses contacts from her years abroad to find buyers for her village’s coffee.","After working abroad, a man starts to believe that sons and daughters should inherit equally.","A visitor shows his town’s youth club how to keep written minutes and elect a treasurer."]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2.** 1 social capital, 2 a normative structure, 3 a system of practice."
    ]},
    {h:"Drawing a transnational social field", body:[
      "A simple way to study a transnational life is to draw it. Put each place on the page, add the people in each, and draw arrows for what flows: money, goods, calls, visits, ideas, care, votes. Label which way each arrow points.",
      {h:"Your turn 3"},
      "Using Sione’s story from the start of this lesson, write 3–5 sentences describing his transnational social field. Check that your answer:",
      {list:["names both places","names at least one person who has not migrated","gives at least one economic and one social or cultural tie","says which way at least two flows go"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model): “Sione’s field links Auckland, where he works and his children go to school, with his parents’ village in Tonga. His grandmother in Tonga has never migrated but is part of the field through weekly video calls. Money flows from Auckland to Tonga through his church’s collection for the village hall, an economic tie. Visits and the wedding are social and cultural ties, and news and family duties flow both ways.”"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Migrants make a clean break with home.","Many keep economic, political and social ties across borders for decades. Not everyone does."],["Only the people who move are part of it.","Relatives and neighbors who never move are part of the transnational social field."],["Remittances are only money.","Ideas, practices and connections travel too: social remittances."],["Social remittances flow only from rich to poor places.","They travel in both directions and change as they circulate."]]},
    ]},
    {h:"Key ideas", body:[
      {key:"Many migrants live in transnational social fields that link places through money, care, ideas and politics. Studying them means following people across borders."}
    ]},
    {h:"Key terms", body:[
      {terms:["transnationalism","transmigrant","hometown-association","social-remittances"]}
    ]}
   ],
   try:[
    {id:"e4u22-l3-x2", after:1, type:"mcq", q:"Which description fits Glick Schiller, Basch and Szanton Blanc’s idea of transnationalism?", options:[
      {t:"Migrants build social fields linking their countries of origin and settlement.", ok:true, why:"That is close to their 1992 definition: migrants live in social fields that span the two countries."},
      {t:"Migrants cut all ties with their country of origin to fit into their new society.", why:"That is the “uprooted” picture that transnationalism challenged."},
      {t:"Migrants move repeatedly between many countries without settling anywhere.", why:"Some do, but transnationalism is about ties spanning places, which also includes people who settle in one place."},
      {t:"Governments sign agreements to manage migration between two countries.", why:"Agreements between states are migration governance. Transnationalism looks at the social fields that migrants themselves build."}
    ]},
    {id:"e4u22-l3-x1", after:2, type:"sort", q:"What kind of transnational tie does each example show?", buckets:["Economic","Political","Social and cultural"], items:[
      {t:"Hamid sends part of his wages to pay for his brother’s university fees back home.", b:0, why:"Sending money is an economic tie: a remittance."},
      {t:"Diego votes at his country’s consulate in a national election.", b:1, why:"Voting from abroad is political participation across borders."},
      {t:"A family holds a wedding with relatives joining by video from three countries.", b:2, why:"Family rituals and communication across borders are social and cultural ties."},
      {t:"Migrants from one town lobby the mayor back home to repair the town’s road.", b:1, why:"Pressing officials in the place of origin is a political tie, even when the goal is a local project."},
      {t:"Noor runs a small business importing tea from her parents’ region.", b:0, why:"Trade linking two countries is an economic tie."},
      {t:"Members of a religious community in two countries share teachers and online services.", b:2, why:"Religious networks are a social and cultural tie."}
    ]},
    {id:"e4u22-l3-x9", after:4, type:"number", q:"Under a 3x1 matching scheme, the federal, state and city governments each add one peso for every peso migrants give. A hometown association raises 30,000 pesos for a clinic. How much money does the project have in total, in pesos?", answer:120000, tol:0, unit:"pesos", why:"The migrants’ 30,000 plus three matches of 30,000: 4 × 30,000 = **120,000 pesos**.", wrongs:[
      {v:90000, tol:0, why:"90,000 is only the three government matches (3 × 30,000). Add the migrants’ own 30,000."},
      {v:60000, tol:0, why:"That counts only one match. In a 3x1 scheme, three levels of government each add the same amount."}
    ], hint2:"Count four equal shares: the migrants plus three governments."},
    {id:"e4u22-l3-x3", after:5, type:"mcq", q:"Which of these is a **social remittance** in Levitt’s sense? Choose all that apply.", options:[
      {t:"A woman back from abroad gets her village’s women’s group to keep written notes of each meeting and to elect someone to look after its money.", ok:true, why:"A new way of organizing is a “system of practice”, one of Levitt’s types."},
      {t:"A migrant’s time abroad changes his family’s views on daughters going to college.", ok:true, why:"Changed ideas and values are “normative structures”."},
      {t:"A migrant sends money every month to pay for his mother’s medicine.", why:"That is money sent home. Social remittances are ideas, ways of doing things, and contacts."},
      {t:"A returnee uses contacts she made abroad to help her town’s cooperative find buyers.", ok:true, why:"Connections and status gained abroad are social capital, Levitt’s third type."}
    ]},
    {id:"e4u22-l3-x8", after:7, type:"explain", q:"Explain what a transnational social field is, and why someone who has never migrated can still be part of one.", size:"3–5 sentences", model:"In 1992 Glick Schiller, Basch and Szanton Blanc argued that many migrants don’t make a clean break. They build lives that span several societies at once. A transnational social field is a web of relationships, money, information, duties and organizations that spans borders. People in the field need not move at all. A teenager is part of the field too if an aunt abroad pays her school fees, talks with her every week and takes part in her family’s decisions. Transnationalism changes the question from whether migrants have left one society and joined another to how people build lives across borders.", points:["Defines a transnational social field", "Contrasts it with migration as a clean break", "Gives an example of a non-migrant inside the field", "Names a kind of tie, such as money, calls or duties"]}
   ],
   apply:{
    intro:"Map transnational ties with care. Family histories can be private or painful: use a family from a novel, film or memoir whenever you prefer.",
    tasks:[
     {t:"Map a transnational social field", how:[
       "Choose a family: your own (only if you are comfortable), a friend’s with their agreement, or one from a novel, film or memoir.",
       "Draw two or more places on a page. Add the people in each.",
       "Draw arrows for what flows between them: money, goods, calls, visits, ideas, care, votes. Label which way each arrow points, and which kind of tie it is."
     ], write:"The family and places… what flows which way… which ties are economic, political, social…"},
     {t:"Spot a social remittance", how:[
       "Think of one idea, practice or habit that arrived in your community through migration, or one that traveled the other way.",
       "Decide which of Levitt’s types it is: a norm, a practice or social capital.",
       "Note whether it was welcomed, changed or resisted."
     ], write:"The idea or practice… where it came from… Levitt’s type… how people responded…"}
    ],
    proof:"A map of one family’s ties across borders, with labels, and one idea that traveled with migrants, sorted by Levitt’s types."
   },
   read:[
    {book:"imis", where:"Chapter 15 “Transnationalism” (Ludger Pries)", note:"Optional, and you can start the lesson first. Come back to it once you have finished, for a fuller history of the transnational perspective and the different kinds of transnational ties and organizations."}
   ]
  },
  /* ===================== LESSON 7 · Critiques and superdiversity ===================== */
  {id:"e4u22-l9", title:"Is transnationalism new? Critiques, and superdiversity", minutes:55,
   hook:{q:"Around 1900, before phones and the internet, did immigrants in New York keep close ties with home?", options:["Yes: many sent money home, traveled back and followed politics at home","No: almost all of them cut every tie","Only rich immigrants wrote letters home","Nobody has studied this"], answer:0, reveal:"**Yes.** The sociologist Nancy Foner compared immigrants in New York around 1900 with immigrants today. Many back then sent money, traveled back and followed homeland politics. What changed is how fast and cheap it became. This lesson looks at the main critiques of transnationalism, and at superdiversity, a newer way of describing diverse places."},
   goals:[
     "Explain why some researchers limit “transnational” to regular, lasting activities",
     "Explain what is new and what is old about transnational lives",
     "Recognize methodological nationalism in a research design",
     "Describe how transnational ties and integration can fit together",
     "Explain superdiversity and the main critiques of the idea"
   ],
   learn:[
    {h:"How many migrants live transnational lives?", body:[
      "The last lesson showed many transnational ties. Glick Schiller and colleagues (1992) described transnational social fields, which include people who never move. Peggy Levitt (1998) showed that ideas, or social remittances, travel with migrants in both directions. But how common are such ties? Alejandro Portes, Luis Guarnizo and Patricia Landolt (1999) argued that the word “transnational” was being stretched too far. They proposed keeping it for **regular, lasting** activities across borders, not every occasional call or gift.",
      "Later surveys found that only a small share of migrants took a regular part in politics back home. Ties now and then, such as calls and sending some money, were much more common.",
      "Ties also need **resources and rights**. Traveling home needs money, time and often the right documents. People without secure legal status may be unable to visit for years. So transnational lives are unevenly shared.",
      {h:"Your turn 1"},
      "This invented survey asked 400 migrants what they did in the past year. In your notes: (a) work out the percentage for each line (count ÷ 400 × 100); (b) say which activities look common and which look rare.",
      {table:[["Activity in the past year","Number of migrants"],["Called or messaged family at home every week","340"],["Sent money home at least once","240"],["Visited the country of origin","140"],["Voted in an election back home","40"],["Took part in a hometown association","20"]]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** Weekly contact 85%, sending money 60%, visits 35%, voting 10%, hometown association 5%. Everyday contact is common. Regular political activity is rare. That matches what the survey research above found."
    ]},
    {h:"Is it new?", body:[
      "The last lesson met two older pictures: Oscar Handlin’s *The Uprooted* (1951), which saw migration as a clean break, and John Bodnar’s *The Transplanted* (1985), which stressed what migrants carried with them. Some early writing on transnational lives presented them as something new, made possible by cheap flights and phones. Nancy Foner (1997) tested this. She studied Italian, Jewish and other immigrants in New York around 1900. Many of them also sent money home, traveled back and followed homeland politics. Many even returned for good.",
      "So the pattern is old. What changed is the **speed and cost** of keeping in touch: a weekly letter that took a month became a daily video call. Researchers now ask how these faster ties change family life, politics and belonging, rather than whether ties exist."
    ]},
    {h:"Methodological nationalism", body:[
      "One critique turned back on researchers themselves. In 2002 Andreas Wimmer and Nina Glick Schiller named [[methodological-nationalism|methodological nationalism]]. It is the habit of treating each country as if it held all of social life inside its borders.",
      "With this habit, research assumes, without saying so, that societies stop at borders. A national survey asks about your neighbors but not about your family abroad. A study of poverty counts a household’s local income but not the money it sends or receives. The part of life that crosses the border disappears from the data.",
      "Transnational research tries to follow people and relationships wherever they go. Some studies interview family members in two countries. Others follow the same people over time as they move.",
      {h:"Your turn 2"},
      "This invented research plan has a problem. In your notes, name the problem, and rewrite one question so that it fixes it.",
      {ex:"We will study how families in our city cope with costs. We will ask: (1) How much does your household earn in this city? (2) Who in this city helps you when money is short?", label:"Your turn 2: a household study"}
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2.** The plan shows methodological nationalism: it assumes the household stops at the city limits. Money sent to or received from relatives abroad, and help from family in another country, will be missed. A fix: “(2) Who helps you when money is short, here or in another country?”"
    ]},
    {h:"Transnational ties and integration", body:[
      "Are transnational ties a barrier to integration? Research suggests: not necessarily. Marta Bivand Erdal and Ceri Oeppen (2013) described how the two can **add up**, **support each other** or sometimes **pull against each other**. It depends on the person and the context.",
      {list:["**Add up:** the two exist side by side without changing each other. A woman coaches a local youth football team and also video-calls her sister back home every week.","**Support each other:** each one makes the other stronger. A good job abroad pays for a house back home, and the house project keeps the family close.","**Pull against each other:** saving everything for a return home can mean a person spends little time learning the local language."]},
      "So a strong tie to home tells you little on its own. You need to know how it fits with the rest of a person’s life."
    ]},
    {h:"Superdiversity", body:[
      "In 2007 the anthropologist Steven Vertovec wrote about Britain, and London most of all. People used to describe a diverse city by the groups in it and where they came from. He argued that this no longer showed what was going on.",
      "[[superdiversity|Superdiversity]] means many differences that cut across each other. They include:",
      {list:[
        "country of origin, and within it languages, religions and regional identities",
        "the route of arrival and legal status (work, study, family, asylum or an [[irregular-migration|irregular]] route), each with very different rights",
        "education, skills and access to jobs",
        "age, gender and time since arrival",
        "where people live, and how local services and residents respond"
      ]},
      "Two people from the same country can have little in common. One may be a doctor on a skilled-work visa, another an [[asylum-seeker|asylum seeker]] waiting for a decision. Vertovec argued that services designed around a few large “communities” would miss many people."
    ]},
    {h:"Critiques of superdiversity", body:[
      "The idea spread to research on cities such as Toronto, Amsterdam and Sydney. It also fits cities like Dubai, where foreign nationals form a large majority of residents. But it has critics:",
      {list:["**Too vague.** If everything is a variable, what exactly does the term explain?","**Too celebratory.** The word can sound like a celebration and hide [[racism]] and inequality.","**Not new everywhere.** Many cities, especially old port and trading cities in Africa and Asia, have been highly diverse for centuries."]},
      "The reading for this lesson, “Cities of Migration”, looks at how cities deal with this kind of diversity.",
      {h:"Your turn 3"},
      "Write 3–4 sentences comparing the view of a supporter of the superdiversity idea with the view of a critic. Check that your answer:",
      {list:["says what the idea helps a city service notice","gives one critique in your own words","gives an example of two people from the same country with different needs","says which view you find more convincing, and why"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model): “A supporter would say the idea helps a city see that people from one country can need very different help. Take two people from Syria. A refugee waiting for a decision needs legal advice. An engineer on a work visa needs her degree to be accepted. A critic would say the word can sound like a celebration and hide racism and poverty. I find the supporter’s point useful for planning services, as long as inequality is measured too.”"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Transnationalism began with the internet.","Migrants around 1900 also sent money, traveled back and followed politics at home. Technology has made these ties cheaper and faster."],["Most migrants are politically active back home.","Only a small share take a regular part in politics back home. Ties now and then are much more common."],["Strong ties to home mean someone isn’t integrating.","Ties and integration can add up, support each other or pull against each other; it depends on context."],["Superdiversity just means “lots of nationalities”.","It means many cross-cutting differences, including legal status, rights, skills, age and time since arrival."]]},
    ]},
    {h:"Key ideas", body:[
      {key:"Transnational ties are old, uneven and shaped by resources and rights. Research that stops at the border misses them. And people from one country can differ in many ways at once."}
    ]},
    {h:"Key terms", body:[
      {terms:["methodological-nationalism","superdiversity"]}
    ]}
   ],
   try:[
    {id:"e4u22-l9-x1", after:0, type:"number", q:"In an invented survey, 36 of 300 migrants voted in an election in their country of origin in the past year. What percentage is that?", answer:12, tol:0, unit:"%", why:"36 ÷ 300 × 100 = **12%**. A minority, as Portes and colleagues expected for regular political activity.", wrongs:[
      {v:88, tol:0, why:"88% is the share who did **not** vote. The question asks for those who did."},
      {v:0.12, tol:0, why:"That is the share as a decimal. Multiply by 100 to get a percentage."}
    ], hint2:"Divide 36 by 300, then multiply by 100."},
    {id:"e4u22-l3-x7", after:5, type:"spot", q:"Tap each claim in this summary that is **inaccurate or misleading**.", ask:"inaccurate or misleading", parts:[
      {t:"Transnational social fields can include people who have never migrated.", flag:false, why:"Accurate: relatives at home who exchange money, calls and ideas are part of the field."},
      " ",
      {t:"Research shows that almost every migrant takes part regularly in politics back home.", flag:true, why:"Inaccurate. Surveys found that only a small share take a regular part in politics back home. Ties now and then are more common."},
      " ",
      {t:"Cheaper travel and communication made ties easier to keep.", flag:false, why:"Accurate: technology changed speed and cost, though the pattern itself is older."},
      " ",
      {t:"Strong ties to home always prevent integration.", flag:true, why:"Misleading. Research suggests transnational ties and integration can add up, support each other or sometimes conflict, depending on context."},
      " ",
      {t:"Social remittances can travel in both directions.", flag:false, why:"Accurate: Levitt and Lamba-Nieves (2011) stressed circulation in both directions."}
    ]},
    {id:"e4u22-l3-x6", after:6, type:"mcq", q:"A city plans a single outreach program for everyone born in one large country, assuming they all share the same needs. What would Vertovec’s superdiversity idea suggest?", options:[
      {t:"People from one country can differ in many ways.", ok:true, why:"They can differ by language, religion, legal status, skills, age and time since arrival, so one program may miss many of them. Superdiversity stresses differences that cut across country of origin."},
      {t:"There is no need for any program, because diversity solves itself.", why:"Superdiversity describes complexity. It does not claim that services are unnecessary."},
      {t:"The city should group everyone by continent instead.", why:"That would hide even more differences. It is the opposite of what superdiversity suggests."},
      {t:"Only the size of the community matters.", why:"Size matters for planning. But superdiversity is about the many variables within and across groups."}
    ]},
    {id:"e4u22-l3-x4", after:7, type:"match", q:"Match each critique to the scholars associated with it.", pairs:[
      ["Keep “transnational” for regular, sustained cross-border activities","Portes, Guarnizo and Landolt (1999)","They argued the term was being stretched too far and should be defined more strictly."],
      ["Migrants around 1900 also lived transnational lives","Nancy Foner (1997)","Her comparison of New York immigrants then and now showed the pattern is old."],
      ["Social science wrongly treats the nation-state as the natural container of society","Wimmer and Glick Schiller (2002)","They named this methodological nationalism."],
      ["Diversity now involves many cross-cutting variables, not just ethnicity","Steven Vertovec (2007)","His idea of superdiversity."]
    ]},
    {id:"e4u22-l3-x5", after:7, type:"order", q:"Put these ideas in time order, from the earliest publication.", items:[
      {t:"Handlin’s *The Uprooted* pictures migration as a painful break", why:"1951."},
      {t:"Bodnar’s *The Transplanted* stresses what migrants carried with them", why:"1985."},
      {t:"Glick Schiller, Basch and Szanton Blanc propose a transnational perspective", why:"1992."},
      {t:"Levitt introduces social remittances", why:"1998."},
      {t:"Wimmer and Glick Schiller criticize methodological nationalism", why:"2002."},
      {t:"Vertovec describes superdiversity", why:"2007."}
    ]}
   ],
   apply:{
    intro:"Test the ideas on data and on your own surroundings.",
    tasks:[
     {t:"Look for methodological nationalism in a real survey", how:[
       "On your country’s statistics website, find the list of questions for one national survey, such as the census.",
       "Look for questions about family, money or help. Note whether any of them ask about people or money in another country.",
       "Write one extra question that would capture a cross-border tie."
     ], write:"Survey and year… questions about family, money or help… any cross-border questions?… my extra question…"},
     {t:"Describe the diversity of one place", how:[
       "Choose a neighborhood, school, workplace or club you know (or one described in a news story).",
       "List at least four differences among the people there besides country of origin: language, religion, age, time since arrival, skills and so on. Use only what you can see or what is already public, and don’t ask anyone about their legal status. Don’t name or identify individuals.",
       "Write one sentence on what a service there might miss if it looked only at nationality."
     ], write:"The place… four or more differences… what a service might miss…"}
    ],
    proof:"Notes on one survey’s coverage of cross-border ties with one added question, and a short description of diversity in one place."
   },
   read:[
    {book:"imis", where:"Chapter 15 “Transnationalism” (Ludger Pries)", note:"Its later sections cover the critiques of transnationalism and the debate about methodological nationalism."},
    {book:"imis", where:"Chapter 16 “Cities of Migration” (Asya Pisarevskaya and Peter Scholten)", note:"For how cities experience and govern diversity, including debates about superdiversity."}
   ]
  },
  /* ===================== LESSON 8 · What makes a diaspora? ===================== */
  {id:"e4u22-l4", title:"What makes a diaspora?", minutes:50,
   hook:{q:"The word “diaspora” comes from ancient Greek. What did its root verb originally describe?", options:["Scattering seeds, as in sowing","Sailing a ship","Trading in a market","Writing a letter"], answer:0, reveal:"**Scattering, as in sowing seeds.** The Greek *diaspeirein* means “to scatter across”, from *speirein*, “to sow”. When Jewish scholars translated the Hebrew Bible into Greek, they used *diaspora* for the scattering of the Jewish people. Today the word is used for many communities living away from an ancestral homeland. This lesson asks what makes a group a diaspora, and who gets to say so."},
   goals:[
     "Explain where the term diaspora comes from and how its use has widened",
     "Test a case against Safran’s features and Cohen’s types",
     "Use Brubaker’s three core elements",
     "Treat “diaspora” as a claim: ask who makes it, why, and who is left out"
   ],
   learn:[
    {h:"A scattering of seeds", body:[
      {lead:"A seed carried far from its parent plant still carries the parent’s shape inside it, but grows in new soil."},
      "For centuries, [[diaspora]] referred mainly to a few classic cases. One is the Jewish diaspora. Another is the Armenian diaspora, scattered especially after the genocide of 1915–1923. Others are the Greek diaspora, and the African diaspora, created largely by the [[forced-migration|forced migration]] of the [[transatlantic-slave-trade|transatlantic slave trade]].",
      "Since the 1980s and 1990s, the word has spread widely. Today people speak of Indian, Chinese, Filipino, Irish, Lebanese, Somali, Haitian, Tongan and many other diasporas. A journal on the subject, *Diaspora: A Journal of Transnational Studies*, began in 1991.",
      "This spread is useful, and it is also a problem. If any group living abroad is a diaspora, the word stops telling us anything. So scholars have tried to define it more carefully. Three attempts are especially influential."
    ]},
    {h:"Safran’s checklist", body:[
      "In the journal’s first issue (1991), the political scientist William Safran made a list. A diaspora, he said, is a community whose members, or their parents and grandparents, share several of these features:",
      {ol:[
        "They were **scattered** from an original center to two or more other regions.",
        "They keep a **shared memory or myth** about the homeland: where it is, its history and its achievements.",
        "They believe they are **not fully accepted** by their host society.",
        "They see the ancestral homeland as their true home and a place of **eventual return**.",
        "They care about the homeland’s **safety and well-being**, or want to rebuild it.",
        "They continue to **relate to the homeland**, and this shapes their sense of community."
      ]},
      "The checklist is clear and easy to apply. Critics noted that it was modeled closely on the Jewish experience, and that few groups fit every point. Many people with strong homeland ties have no plan to “return”, and many feel fully at home where they live. Safran’s own wording allowed for this: a diaspora needed only **several** of the features.",
      {h:"Your turn 1"},
      "Read this invented case. In your notes, list which of Safran’s six features it shows, and which it doesn’t.",
      {ex:"People from the island of Varo left during a famine 150 years ago and settled in four countries. Their descendants hold a festival each year with songs about the island’s history, and they raise money for its schools. Most say they feel fully at home where they live and have no plan to move to Varo.", label:"Your turn 1: the Varo community (invented)"}
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** Shows: 1 (scattered to four countries), 2 (songs about the island’s history), 5 (money for its schools) and 6 (an ongoing relationship). Doesn’t show: 3 (they feel at home, so not “not accepted”) and 4 (no plan to return). Several features fit, so by Safran’s own wording it can count as a diaspora."
    ]},
    {h:"Cohen’s types", body:[
      "The sociologist Robin Cohen, in *Global Diasporas* (first edition 1997), widened the definition. He argued that scattering need not come from disaster: people may also move for work, trade or as part of an empire. What marks a diaspora is a strong group identity over a long time, and a sense of connection with members in other countries.",
      "He sorted diasporas into [[ideal-type|ideal types]], tools for comparison that no real case matches exactly. The second edition (2008) has five:",
      {table:[["Type","Examples Cohen used"],["Victim","Jewish, African and Armenian diasporas"],["Labor","Indian [[indentured-labour|indentured]] workers in the 19th and early 20th centuries"],["Imperial","British settlers across the empire"],["Trade","Chinese and Lebanese trading networks"],["Deterritorialized","Caribbean peoples, whose ancestral homelands are many and distant"]]},
      {warn:"Most diasporas fit more than one type, and change over time. Cohen’s examples are illustrations, not rankings of suffering or success."}
    ]},
    {h:"Brubaker’s three core elements", body:[
      "In 2005 the sociologist Rogers Brubaker wrote an article with a playful title, “The ‘diaspora’ diaspora”. He joked that the word itself had scattered, into universities, politics and everyday talk. He found three core elements in most definitions:",
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-sage" x="8" y="8" width="324" height="62" rx="8" stroke-width="2"/><text x="170" y="34" text-anchor="middle">1 Dispersion</text><text class="s" x="170" y="54" text-anchor="middle">spread across borders, often several places</text><rect class="d-lup" x="8" y="80" width="324" height="62" rx="8" stroke-width="2"/><text x="170" y="106" text-anchor="middle">2 Homeland orientation</text><text class="s" x="170" y="126" text-anchor="middle">a real or imagined homeland as a focus</text><rect class="d-gold" x="8" y="152" width="324" height="62" rx="8" stroke-width="2"/><text x="170" y="178" text-anchor="middle">3 Boundary maintenance</text><text class="s" x="170" y="198" text-anchor="middle">a distinct identity kept over generations</text><rect class="d-panel" x="8" y="232" width="158" height="90" rx="8" stroke-width="2"/><text x="87" y="256" text-anchor="middle">As a group</text><text class="s" x="87" y="278" text-anchor="middle">“the diaspora”</text><text class="s" x="87" y="294" text-anchor="middle">as a bounded</text><text class="s" x="87" y="310" text-anchor="middle">community</text><rect class="d-rose" x="174" y="232" width="158" height="90" rx="8" stroke-width="2"/><text x="253" y="256" text-anchor="middle">As a claim</text><text class="s" x="253" y="278" text-anchor="middle">a stance people</text><text class="s" x="253" y="294" text-anchor="middle">and leaders take,</text><text class="s" x="253" y="310" text-anchor="middle">more or less</text></svg>', alt:"Three boxes, one above the other, list Brubaker’s core elements. Dispersion: spread across borders, often to several places. Homeland orientation: a real or imagined homeland as a focus. Boundary maintenance: an identity kept over generations. Below, two boxes show two views. One sees the diaspora as a fixed group. The other sees it as a claim that people and leaders make, more or less.", cap:"Brubaker’s three core elements, and his suggestion to treat diaspora as a claim or stance rather than a fixed group."},
      "**Boundary maintenance** means that a group keeps its own identity over many years. It may do this through its language, by marrying within the group, or through its own festivals and clubs.",
      {h:"Your turn 2"},
      "Use the Varo community from Your turn 1. In your notes, write one piece of evidence for each of Brubaker’s three elements, or say that the case gives none.",
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2.** Dispersion: settled in four countries. Homeland orientation: songs about the island and money for its schools. Boundary maintenance: the yearly festival keeps a shared identity; the case says nothing about language or marriage, so the evidence is partial."
    ]},
    {h:"Diaspora as a claim", body:[
      "Brubaker’s main move was a warning. Don’t treat “the diaspora” as a solid, countable group whose members all think alike. He called that habit **groupism**. Many people of a given origin don’t feel part of any diaspora; others feel strongly so.",
      "He said we should treat diaspora as a **claim**. People, leaders and governments make this claim, for example to win support or to ask for loyalty.",
      {ex:"A government invites “our diaspora” to a summit. A community leader says “the diaspora demands a voice”. A young person whose grandparents emigrated says “I don’t really think of myself as diaspora”. Brubaker would say: notice who is making the diaspora claim, for what purpose, and who is left out of it.", label:"Example: who is claiming “diaspora”?"},
      {h:"Your turn 3"},
      "A community leader tells a newspaper: “All two million of us in the diaspora support the new airport back home.” In your notes, write three questions Brubaker would want you to ask about this claim. A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model): Who is this leader, and whom do they actually represent? How was the figure of two million counted, and who is included? Did anyone ask people of that origin, and do some of them disagree or not see themselves as diaspora at all?"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Any group living abroad is a diaspora.","Scholars look for features: the group is spread out, it looks to a homeland, and it keeps its own identity for a long time."],["A diaspora is a single group with one view.","Brubaker warns against this. Diaspora is often a claim made by leaders or governments, and members disagree."],["Every diaspora was created by disaster.","Cohen showed that scattering can also come from work, trade or empire."],["Everyone of a given origin belongs to “the diaspora”.","Many people of that origin don’t identify with it at all."]]},
    ]},
    {h:"Key ideas", body:[
      {key:"Diaspora describes a lasting, cross-border sense of belonging to a homeland. It is also a claim that people and states make, so always ask who is making it."}
    ]},
    {h:"Key terms", body:[
      {terms:["diaspora","ideal-type"]}
    ]}
   ],
   try:[
    {id:"e4u22-l4-x1", after:1, type:"mcq", q:"Which of these is **not** one of Safran’s 1991 features of a diaspora?", options:[
      {t:"Members must hold the citizenship of their ancestral homeland.", ok:true, why:"This isn’t on the list. Safran’s features concern scattering, memory, partial acceptance, the ideal of return, commitment to the homeland and an ongoing relationship with it, not legal status."},
      {t:"A shared memory or myth about the homeland", why:"This is one of Safran’s features."},
      {t:"Scattering from an original center to two or more other regions", why:"This is Safran’s first feature."},
      {t:"A belief that the ancestral homeland is a place of eventual return", why:"This is one of Safran’s features, and one critics say many groups don’t share."}
    ]},
    {id:"e4u22-l4-x2", after:3, type:"match", q:"Match each of Cohen’s diaspora types to an example he used.", pairs:[
      ["Victim","The Armenian diaspora after the genocide of 1915–1923","Cohen treats scattering through catastrophe as the victim type."],
      ["Labor","Indian indentured workers taken to plantations abroad","Movement for work, including indenture, is the labor type."],
      ["Trade","Chinese and Lebanese trading networks","Scattering linked to commerce is the trade type."],
      ["Imperial","British settlers across the empire","Scattering linked to colonial expansion is the imperial type."]
    ]},
    {id:"e4u22-l4-x3", after:4, type:"sort", q:"Which of Brubaker’s three core elements does each observation show?", buckets:["Dispersion","Homeland orientation","Boundary maintenance"], items:[
      {t:"People of the same origin live in many countries.", b:0, why:"Being spread across borders, often to several places, is dispersion."},
      {t:"Events mark the homeland’s national day and raise money for its hospitals.", b:1, why:"Treating the homeland as a focus of loyalty and action is homeland orientation."},
      {t:"For generations, families teach the old language and marry within the group.", b:2, why:"Keeping a distinct identity over generations is boundary maintenance."},
      {t:"Relatives from one region settled in five countries.", b:0, why:"Scattering to several destinations is dispersion."},
      {t:"A newspaper published abroad reports mainly on politics back home.", b:1, why:"Orientation toward the homeland’s affairs."},
      {t:"For a hundred years, a group keeps its own festivals and clubs.", b:2, why:"Lasting distinctiveness from the host society is boundary maintenance."}
    ]},
    {id:"e4u22-l4-x9", after:6, type:"mcq", q:"A report says: “The diaspora wants stricter laws at home.” The evidence is one statement by the head of one association. What would Brubaker call the report’s mistake?", options:[
      {t:"Groupism: treating “the diaspora” as one group with one view", ok:true, why:"One leader’s claim is presented as the view of everyone of that origin. Brubaker urged treating diaspora as a claim and asking who makes it."},
      {t:"Boundary maintenance", why:"That is one of his three core elements of diaspora, not a mistake in reporting."},
      {t:"Methodological nationalism", why:"That is the habit of treating each country as a closed container. The problem here is treating many people as one voice."},
      {t:"Homeland orientation", why:"That is a core element: a focus on the homeland. The mistake is about who speaks for whom."}
    ]}
   ],
   apply:{
    intro:"Test the definitions on real stories. Keep it respectful; nothing here needs an account.",
    tasks:[
     {t:"Test the definitions on a story", how:[
       "Choose a book, film, song or true story about a group that lives far from the land of its parents or grandparents.",
       "Check it against Safran’s six features and Brubaker’s three elements.",
       "Note whether anyone in the story rejects the diaspora label, and why."
     ], write:"The story… which of Safran’s features it shows… which of Brubaker’s three it shows… who takes the label… who turns it down…"},
     {t:"Find a diaspora claim in the news", how:[
       "Search the news for the word “diaspora” and pick one article.",
       "Note who uses the word (a government, a leader, a journalist, a community member) and what they want.",
       "Write who might be left out of their claim."
     ], write:"Article and date… who uses the word… what they want… who may be left out…"}
    ],
    proof:"One story checked against Safran’s and Brubaker’s ideas, and one claim from the news about a diaspora, with notes on who made it."
   },
   read:[
    {book:"imis", where:"Chapter 15 “Transnationalism” (Ludger Pries)", note:"Background reading: transnational ties and organizations, the wider family of ideas to which diaspora belongs."}
   ]
  },
  /* ===================== LESSON 9 · States and their diasporas ===================== */
  {id:"e4u22-l10", title:"States and their diasporas", minutes:50,
   hook:{q:"Israel has sold bonds to Jewish communities abroad to raise money for national projects. Since when?", options:["1951","1991","2003","2015"], answer:0, reveal:"**Since 1951.** India also raised money from Indians abroad in 1991, 1998 and 2000. Bonds are one of many tools that origin countries use to reach out to emigrants and their descendants. This lesson looks at why states do this, how, and the debate about it."},
   goals:[
     "Explain what diaspora engagement is and why origin states do it",
     "Give examples of diaspora institutions and tools from several regions",
     "Work out the interest on a simple diaspora bond",
     "Present arguments for and against engagement, including transnational repression"
   ],
   learn:[
    {h:"Why origin states reach out", body:[
      {lead:"For much of the 20th century, many governments saw emigrants as people who had left. Today many see them as people who can still help."},
      "[[diaspora-engagement|Diaspora engagement]] means the ways a country reaches out to the people who left it, and to their children. In 2014 the geographer Alan Gamlen showed that many countries now have an office for this, such as a ministry or a council.",
      "Motives vary:",
      {list:["**Protection**: helping citizens abroad with rights, safety and work problems","**Money**: attracting [[remittances]], investment and savings","**Skills**: bringing back knowledge and contacts","**Politics**: winning support, votes or loyalty","**Identity**: helping the children and grandchildren of emigrants keep the language and culture"]},
      {key:"Diaspora engagement turns emigrants from “people who left” into people the state still counts, and wants something from."}
    ]},
    {h:"Institutions and tools", body:[
      "Some examples of diaspora institutions:",
      {list:[
        "**The Philippines’** Commission on Filipinos Overseas, set up in 1980.",
        "**Mexico’s** Institute for Mexicans Abroad, set up in 2003.",
        "**India’s** meeting for Indians abroad, first held in 2003. It was yearly at first and has been held every two years since 2015. India also has a special visa for life, called Overseas Citizenship of India. It lets many people with Indian roots live and work in India without full citizenship.",
        "**Ireland’s** diaspora strategies. In 2026 the government launched a new strategy for 2026–2030.",
        "**The African Union**, which invites the African diaspora to take part in its work and often calls it Africa’s “sixth region”."
      ]},
      "States use many tools. They may allow [[dual-citizenship|dual citizenship]] and let citizens vote from abroad. They may cut the cost of sending money home. They may run plans for investment and skills, and culture programs for young people. And they may sell **diaspora bonds**.",
      {h:"Your turn 1"},
      "In your notes, put each invented measure into one group: **rights and voice**, **money and investment**, or **identity and culture**.",
      {ol:["Citizens abroad can vote at embassies in national elections.","A summer language camp for teenagers whose grandparents emigrated.","A bank account abroad that pays extra interest on savings sent home.","A consulate hotline for workers with unpaid wages.","Tax breaks for emigrants who start a business back home.","A festival abroad paid for by the culture ministry."]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** Rights and voice: 1, 4. Money and investment: 3, 5. Identity and culture: 2, 6."
    ]},
    {h:"Diaspora bonds: how they work", body:[
      "A **bond** is a loan to a government or company. You pay money now; you receive interest each year; at the end you get your money back. A [[diaspora-bond|diaspora bond]] is a bond sold mainly to emigrants and their descendants. Israel has sold them since 1951. India raised money this way in 1991, 1998 and 2000.",
      "The economists Suhas Ketkar and Dilip Ratha argued that emigrants may accept a lower interest rate than other investors, out of attachment to the homeland. They called this a “patriotic discount”.",
      {ex:"Bond: 1,000 dollars for 5 years at 4% a year.\nInterest each year: 1,000 × 4 ÷ 100 = 40 dollars.\nInterest over 5 years: 40 × 5 = 200 dollars.\nAt the end: the 1,000 dollars back.", label:"Example: simple yearly interest", mono:true},
      {h:"Your turn 2"},
      "An invented diaspora bond: 2,500 dollars for 6 years at 3.5% a year. Open the Formula Lab practice sheet. Tap **Clear the sheet**; if it says **Tap again to clear**, tap it again. Then type:",
      {ol:["In A1 type `2500` (the amount). In B1 type `3.5` (the rate). In C1 type `6` (the years).","In D1 type `=A1*B1/100`. Expected: **87.5** dollars a year.","In E1 type `=D1*C1`. Expected: **525** dollars of interest over 6 years."]},
      {lab:"practice", t:"Your turn 2: interest on a diaspora bond (practice sheet)"}
    ]},
    {h:"Supporters and critics", body:[
      "Views on diaspora engagement differ.",
      {list:[
        "**Supporters** say it treats emigrants as full members of the nation. It protects their rights abroad and helps the country grow.",
        "**Critics** say some governments see diasporas mainly as sources of money and votes. Voting from abroad also raises questions: should people who don’t live with a law’s effects help choose it?"
      ]},
      "There is a dark side too. Researchers and human rights groups have found cases where governments watch, threaten or harass critics who live abroad. Some also put pressure on the critics’ families at home. This is called [[transnational-repression|transnational repression]].",
      {warn:"Transnational repression is not the same as diaspora engagement. Engagement offers services and seeks support. Repression uses threats to silence people. The same government can do both."}
    ]},
    {h:"Diasporas as actors", body:[
      "Diasporas also act on their own. They fund relief after disasters, support development projects, and back political movements at home.",
      "In conflicts, research finds both sides. Some diaspora groups have funded armed groups. Others have supported peace talks, human rights work and rebuilding. A 2007 UN University book by Hazel Smith and Paul Stares named the debate in its title: *Diasporas in Conflict: Peace-Makers or Peace-Wreckers?* The answer depends on the group, the conflict and the time.",
      {h:"Your turn 3"},
      "Write 3–4 sentences answering: “Is diaspora engagement mainly good for emigrants?” Check that your answer:",
      {list:["gives one argument for","gives one argument against","uses one example from this lesson","ends with a careful conclusion that says what it depends on"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model): “Engagement can help emigrants: a consulate hotline can protect workers with unpaid wages, and voting from abroad keeps them full citizens. But some governments seem to value emigrants mainly for their money and votes, and a few use transnational repression against critics. So it depends on what a state offers, what it asks in return, and whether it respects people who disagree.”"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Only destination countries make policies about migrants.","Many of the countries people leave also have offices, votes from abroad, bonds and culture programs for them."],["Diaspora bonds are gifts.","They are loans: buyers get interest and their money back, though perhaps at a lower rate."],["Diasporas always fuel conflict, or always build peace.","Research finds both, depending on the group, the conflict and the time."],["Engagement and repression are the same thing.","Engagement offers services and seeks support; repression uses threats. The same state can do both."]]},
    ]},
    {h:"Key ideas", body:[
      {key:"Origin states increasingly treat emigrants as part of the nation. That can bring rights, voice and investment, and sometimes pressure and control."}
    ]},
    {h:"Key terms", body:[
      {terms:["diaspora-engagement","diaspora-bond","transnational-repression"]}
    ]}
   ],
   try:[
    {id:"e4u22-l4-x4", after:1, type:"mcq", q:"Which are examples of **diaspora engagement** by an origin state? Choose all that apply.", options:[
      {t:"Selling bonds to emigrants to raise money for national development", ok:true, why:"Diaspora bonds, as Israel and India have used, are a classic engagement tool."},
      {t:"Allowing citizens abroad to vote in national elections", ok:true, why:"Voting from abroad extends political rights to the diaspora."},
      {t:"Setting up a government office for citizens and descendants living abroad", ok:true, why:"Institutions for the diaspora are main examples. One is the Commission on Filipinos Overseas in the Philippines."},
      {t:"A destination country running language classes for newcomers", why:"That is an integration measure by the destination country. It is not engagement by the origin state."}
    ]},
    {id:"e4u22-l10-x1", after:3, type:"number", q:"An invented diaspora bond pays 5% a year on 4,000 dollars for 3 years. How much interest does the buyer receive in total, in dollars?", answer:600, tol:0, unit:"dollars", why:"Each year: 4,000 × 5 ÷ 100 = 200 dollars. Over 3 years: 200 × 3 = **600 dollars**.", wrongs:[
      {v:200, tol:0, why:"200 dollars is one year’s interest. Multiply by the 3 years."},
      {v:4600, tol:0, why:"That adds the 4,000 dollars that the buyer gets back. The question asks only for the interest."}
    ], hint2:"Work out one year’s interest first: amount × rate ÷ 100."},
    {id:"e4u22-l10-x2", after:4, type:"sort", q:"Is each invented action a way of reaching out to people abroad (engagement), or a way of scaring them (repression)? Sort them.", buckets:["Diaspora engagement","Transnational repression"], items:[
      {t:"An embassy runs free legal advice for its citizens working abroad.", b:0, why:"Offering a service to citizens abroad is engagement."},
      {t:"Officials call a student’s parents at home and warn them about her protest posts abroad.", b:1, why:"Pressuring relatives to silence a critic abroad is transnational repression."},
      {t:"A ministry sponsors a heritage-language school abroad.", b:0, why:"Supporting language and culture among descendants is engagement."},
      {t:"Agents of her home government follow a journalist who fled abroad, and take photos of her.", b:1, why:"Watching and intimidating a critic abroad is transnational repression."}
    ]},
    {id:"e4u22-l10-x3", after:5, type:"mcq", q:"What does research suggest about the role of diasporas in conflicts at home?", options:[
      {t:"It varies: some groups have funded fighting, others have supported peace.", ok:true, why:"The UN University book *Diasporas in Conflict: Peace-Makers or Peace-Wreckers?* framed this debate. The answer depends on the group, the conflict and the time."},
      {t:"Diasporas always make conflicts worse.", why:"Research finds diasporas supporting peace talks and rebuilding too."},
      {t:"Diasporas never take part in politics at home.", why:"Many back political movements at home, in peace and in war."},
      {t:"Only states, never diasporas, act in conflicts.", why:"Diasporas also act on their own: funding relief, movements and sometimes armed groups."}
    ]}
   ],
   apply:{
    intro:"Look at real diaspora policies through official sources.",
    tasks:[
     {t:"Read one diaspora office’s page", how:[
       "Pick any country. Find its official page for citizens, or their children, who live abroad. It may be a ministry, an office, a council or a plan.",
       "Note what it offers. Look for votes from abroad, two passports, ways to invest, culture, help for workers, or youth programs.",
       "Note who it seems to count as “diaspora”: citizens only, or also descendants? Note the date of the page."
     ], write:"Country and office… what it offers… who counts as diaspora… date of the page…"},
     {t:"Check voting from abroad", how:[
       "Choose a country (your own, or another). Find its official election page.",
       "Find whether citizens abroad can vote, and how: at embassies, by mail, online or only in person at home.",
       "Write one argument for and one against the rule you found."
     ], write:"Country… can citizens abroad vote?… how… one argument for… one against…"}
    ],
    proof:"Notes on one diaspora institution and whom it counts, and one country’s rule on voting from abroad with arguments on both sides."
   },
   read:[
    {book:"imis", where:"Chapter 19 “Migration and Development” (AKM Ahsan Ullah)", note:"Background reading: how migration, remittances and diasporas are linked to development in countries of origin."}
   ]
  },
  /* ===================== LESSON 10 · Return migration ===================== */
  {id:"e4u22-l11", title:"Going back: return migration", minutes:55,
   hook:{q:"A migrant comes home after five years abroad. What does that return mean?", options:["It always means the migration failed","It always means the migration succeeded","It depends: different theories, and different people, give it different meanings","Nothing: return is not part of migration"], answer:2, reveal:"**It depends.** One theory reads return as failure, another as planned success, another as one step in a life that spans places. And people return for many reasons, some of them not chosen at all. This lesson compares the theories, a classic set of types of return, and the hard work of settling back in."},
   goals:[
     "Describe the main forms of return, from voluntary to forced",
     "Compare how four theories interpret return",
     "Use Cerase’s four types to classify returnees",
     "Explain why reintegration can be hard, and what helps"
   ],
   learn:[
    {h:"Many kinds of return", body:[
      "[[return-migration|Return migration]] means moving back to one’s country or place of origin after a significant time elsewhere. It is common, and it takes many forms:",
      {list:["retiring back home after a working life abroad","coming home after studies","coming back after saving enough money","being sent back against one’s will","refugees going home when it is safe"]},
      "Return isn’t always the end of the story. The unit on who moves introduced [[circular-migration]], in which people move back and forth many times. Some people return and then leave again.",
      "Return is also hard to count. Many countries record departures poorly, and returning citizens may not be counted as migrants at all."
    ]},
    {h:"What theories say about return", body:[
      "The unit on why people move compared theories of migration. Jean-Pierre Cassarino (2004) compared what they say about return:",
      {table:[["Theory","How it sees return"],["[[neoclassical-migration-theory|Neoclassical economics]]","A **failure**: the migrant didn’t earn what they expected abroad"],["[[new-economics-of-labour-migration|New economics of labor migration]]","A **success**: the migrant reached a savings or family target and came home as planned"],["Structural approaches","Shaped by conditions at home: whether returnees can use what they bring"],["Transnational and network approaches","Part of ongoing ties; return may not be final"]]},
      {h:"Your turn 1"},
      "Pablo spent four years working abroad and came home. In your notes, write one sentence for each theory saying how it would read his return. The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1** (model): Neoclassical: Pablo probably didn’t earn as much abroad as he expected. New economics: he probably met his family’s savings goal and came home as planned. Structural: what happens next depends on whether his town lets him use his savings and skills. Transnational: he may keep working with contacts abroad and leave again."
    ]},
    {h:"Cerase’s four types", body:[
      "In 1974 Francesco Cerase studied Italians who came home from the United States. He found four types of return:",
      {table:[["Type","Meaning"],["Return of failure","Couldn’t settle or find work abroad"],["Return of conservatism","Saved to buy land or a house and fit back into old ways"],["Return of innovation","Brings new ideas and skills, often meeting resistance"],["Return of retirement","Returns at the end of working life"]]},
      {h:"Your turn 2"},
      "In your notes, write Cerase’s type for each invented returnee:",
      {ol:["Yusuf comes home after thirty years in a factory abroad and buys a small house near his sister.","After two years abroad, Lina never found steady work and her savings ran out, so she came home.","Teo returns with training in solar power and tries to start a solar cooperative. Older farmers say it is a waste of money."]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2.** Yusuf: return of retirement. Lina: return of failure. Teo: return of innovation."
    ]},
    {h:"Skills that come back, and ancestral return", body:[
      "The return of skilled people can change economies. AnnaLee Saxenian, in *The New Argonauts* (2006), followed engineers who moved between Silicon Valley and places such as Taiwan, Israel, China and India, carrying skills, contacts and money. In China, returnees from study abroad are nicknamed *haigui*, a pun on “sea turtles”. For the home country this is [[brain-gain]] (skilled people arriving) and [[brain-circulation]] (skilled people moving back and forth, so more than one place gains).",
      "Some people “return” to places they have never lived: descendants moving to an ancestral homeland. Special laws sometimes allow this. Examples are Israel’s Law of Return (1950) and Germany’s admission of ethnic German resettlers from the former Soviet Union. Researchers call this **ancestral return**."
    ]},
    {h:"Voluntary, assisted and forced return", body:[
      "Return differs in how much choice people have:",
      {list:[
        "**Voluntary return**: people decide and pay for it themselves.",
        "**Assisted voluntary return and reintegration**: IOM and governments pay for the trip home, and sometimes give help after arrival. Critics ask how free the choice is when the only other choice is detention or removal.",
        "**Forced return**: deportation removes people against their will.",
        "**Voluntary repatriation**: refugees go home by choice when it is safe. It is one of the three [[durable-solutions]], the long-term answers for refugees. The other two are local integration in the country of refuge and resettlement to a third country. The law also protects refugees from being sent back to danger ([[non-refoulement]])."
      ]}
    ]},
    {h:"Reintegration: settling back in", body:[
      "[[reintegration|Reintegration]] is the process of settling back in: finding work and housing, rebuilding social ties, and sometimes facing stigma. It can be hard:",
      {list:["savings run out","qualifications earned abroad aren’t recognized","family and friends have changed","children raised abroad may not speak the language well","people sent back by force may face debt, shame or danger"]},
      "Gender matters too. A woman back from domestic work abroad may meet different hopes and judgments than a man back from building work. Some programs offer advice, training or small grants to start a business. Studies differ on how much these help.",
      {h:"Your turn 3"},
      "An invented friend, Rosa, plans to return home after ten years abroad with her two children. Write 3–5 sentences of advice. Check that your answer:",
      {list:["names at least two reintegration challenges from this lesson","includes one about her children","suggests one source of support","notes that her return may not be final"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model): “Before you go, check whether your qualifications will be recognized at home, and keep some savings in case finding work takes time. Your children may need help with the language at school, so look for tutoring or a school with support classes. A returnee association or a counseling program can help you rebuild contacts. And keep your ties abroad: many people move again, and that is fine.”"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Return means migration failed.","That is one theory’s view. Others see return as a planned success, or as one step in ongoing ties."],["Returnees simply slot back in.","Reintegration can be hard, especially after forced return or many years away."],["“Assisted voluntary” return is always fully voluntary.","Critics ask how free the choice is when the alternative is detention or removal."],["You can only return to a place you have lived.","Ancestral return takes descendants to homelands they have never lived in."]]},
    ]},
    {h:"Key ideas", body:[
      {key:"Return has many forms and meanings: failure, success, retirement, innovation, or one step in a life across places. Settling back in takes work, and support helps."}
    ]},
    {h:"Key terms", body:[
      {terms:["return-migration","reintegration"]}
    ]}
   ],
   try:[
    {id:"e4u22-l4-x6", after:1, type:"sort", q:"Ivan returns home after three years abroad. Which theory would read his return in each way?", buckets:["Neoclassical economics","New economics of labor migration","Structural approaches","Transnational approaches"], items:[
      {t:"The move didn’t pay off: he earned less abroad than he expected.", b:0, why:"Neoclassical theory assumes people move to earn more and stay if it pays, so return suggests the move failed."},
      {t:"The plan worked: he reached his family’s savings target and came home to invest it in the family farm.", b:1, why:"NELM sees migration as a household strategy with a target. Coming home after meeting it is a success."},
      {t:"What he does next depends on whether banks, employers and officials at home let him use his savings and skills.", b:2, why:"Structural approaches look at conditions at home, which decide whether a returnee can use what he brings."},
      {t:"His return is one stop: he keeps working with partners abroad and may go back.", b:3, why:"Return is one moment in a continuing transnational life, not an ending."}
    ]},
    {id:"e4u22-l4-x8", after:1, type:"explain", q:"A migrant returns home after five years abroad. Explain how neoclassical economics and the new economics of labor migration (NELM) would interpret this return differently. Also explain why conditions at home matter.", size:"3–5 sentences", model:"Neoclassical economics sees migration as a move toward higher expected income, so it tends to read return as a failure: the migrant didn’t earn what they expected abroad. NELM sees migration as a household strategy, so it reads return as a success: the migrant reached a savings or family target and came home as planned. Jean-Pierre Cassarino compared these views. Structural approaches add that what happens next is shaped by conditions at home, such as whether returnees can use the money and skills they bring. So the same return can mean very different things.", points:["Gives the neoclassical reading of return as failure", "Gives the NELM reading of return as success", "Explains that conditions at home shape what returnees can do", "Concludes that one return can have different meanings"]},
    {id:"e4u22-l4-x5", after:3, type:"match", q:"Match each of Cerase’s types of return to the returnee it describes.", pairs:[
      ["Return of failure","Dmitri never found steady work or settled abroad and came back within a year","Cerase’s return of failure: people who couldn’t settle abroad."],
      ["Return of conservatism","Rania saved for years to buy land in her home village and returned to farm it","Saving to fit back into the old way of life."],
      ["Return of innovation","Chidi came back with new skills and tried to start a modern cooperative","Bringing new ideas home, often meeting resistance."],
      ["Return of retirement","Ana returned to her home town after a long working life abroad","Return at the end of working life."]
    ]},
    {id:"e4u22-l11-x1", after:6, type:"mcq", q:"A government offers a migrant a free flight home and a small grant, and says she will be detained if she stays. Why do critics question calling this “voluntary” return?", options:[
      {t:"Because the alternative is detention, so the choice is under pressure.", ok:true, why:"Assisted voluntary return programs are not deportation, but critics ask how free a choice is when the other option is detention or removal."},
      {t:"Because voluntary return always means paying for yourself.", why:"Assisted programs pay for travel. The question is about how free the choice is, not who pays."},
      {t:"Because she is a refugee, and refugees can’t return.", why:"Refugees can return voluntarily when it is safe; the case doesn’t say she is a refugee."},
      {t:"Because grants are illegal.", why:"Grants are a normal part of assisted return programs."}
    ]},
    {id:"e4u22-l4-x7", after:7, type:"spot", q:"Tap each claim that is **inaccurate or misleading**.", ask:"inaccurate or misleading", parts:[
      {t:"Return can be voluntary, assisted or forced.", flag:false, why:"Accurate: return differs in how much choice people have."},
      " ",
      {t:"Assisted voluntary return is just another name for deportation.", flag:true, why:"Inaccurate. Deportation removes people against their will. Assisted programs pay for travel and support, though critics ask how voluntary the choice is when the alternative is detention."},
      " ",
      {t:"Some descendants “return” to an ancestral homeland they have never lived in.", flag:false, why:"Accurate: researchers call this ancestral return, as under Israel’s Law of Return."},
      " ",
      {t:"Every theory of migration sees return as a sign of failure.", flag:true, why:"Inaccurate. Neoclassical theory tends to; the new economics of labor migration sees return as planned success, and transnational approaches as part of ongoing ties."},
      " ",
      {t:"Reintegration after return can be difficult.", flag:false, why:"Accurate: savings, skills recognition, family changes and stigma can all make it hard."}
    ]}
   ],
   apply:{
    intro:"Explore return through public sources and reflection.",
    tasks:[
     {t:"Find a return support program", how:[
       "Choose a country. Find a program that helps people return there. It may be a government plan for skilled people, an IOM program, or a club for people who came back.",
       "Note who it is for, what it offers (money, training, counseling, job contacts) and whether it reports any results.",
       "Write which of Cerase’s types of returnee it seems designed for."
     ], write:"Program and country… who it is for… what it offers… results reported… Cerase type…"},
     {t:"Reflect: what does “home” mean?", how:[
       "Write a short paragraph on what makes a place feel like home: people, language, food, landscape, papers, memories.",
       "Then imagine someone who “returns” to a country they left as a child, or have never lived in. What might they find hard?"
     ], write:"What makes home… what a returnee might find hard…"}
    ],
    proof:"Notes on one return or reintegration program linked to Cerase’s types, and a short reflection on home and return."
   },
   read:[
    {book:"imis", where:"Chapter 6 “Migration Forms: What Forms of Migration Can Be Distinguished?” (Cathrine Talleraas)", note:"Background reading: where return and circular migration fit among the forms of migration."},
    {book:"imis", where:"Chapter 19 “Migration and Development” (AKM Ahsan Ullah)", note:"Background reading: how return is linked to development in countries of origin."}
   ]
  },
  /* ===================== LESSON 11 · Stories about migration ===================== */
  {id:"e4u22-l5", title:"Stories about migration: opinion, framing and xenophobia", minutes:60,
   hook:{q:"Economists surveyed thousands of people in six rich countries and asked: “What share of the people living in your country are immigrants?” What did they find?", options:["People greatly overestimated the share","People guessed almost exactly right","People greatly underestimated the share","Most people refused to answer"], answer:0, reveal:"**People guessed far too high** in all six: France, Germany, Italy, Sweden, the United Kingdom and the United States. The study, by Alberto Alesina, Armando Miano and Stefanie Stantcheva, came out in 2023. Our pictures of migration come more from stories than from statistics. This lesson looks at what shapes attitudes, and how stories work."},
   goals:[
     "Sum up what research says about why people feel as they do about migration, including wrong guesses and contact",
     "Work out how far a guess is from a real figure, in percentage points",
     "Analyze how a news story frames migration, using Entman’s idea of framing",
     "Define xenophobia and othering, and describe responses to them"
   ],
   learn:[
    {h:"What shapes attitudes to migration", body:[
      {lead:"Ask ten people what they think about immigration and you may hear ten different stories. Researchers look for the patterns behind them."},
      "In 2014 Jens Hainmueller and Daniel Hopkins reviewed many years of research, mostly from North America and Western Europe. They looked at people’s **own** money and jobs. For example, does a person’s job compete with migrants? This showed little link with how people feel about migration.",
      "Attitudes are shaped much more by [[sociotropic|sociotropic]] concerns: beliefs about what migration means for the country as a whole. These are mainly about the country’s culture and, to a lesser extent, its economy.",
      {ex:"Personal: “Will a newcomer take **my** job?”\nSociotropic: “What will migration do to **our country’s** culture and economy?”\nThe review found the second kind of question linked more strongly with attitudes.", label:"Example: two kinds of concern"}
    ]},
    {h:"Misperceptions and salience", body:[
      "In the six-country study from the warm-up, people guessed too high for how many immigrants live in their country. Many also had wrong ideas about immigrants’ schooling and faith. In the same study’s experiments, giving people the true figures did not change their support for policies that share income more equally. Other studies have found the same: correcting facts alone rarely changes attitudes.",
      "Research by James Dennison and others suggests that attitudes to immigration in many countries change fairly slowly. But **salience**, how important people think the issue is, can rise and fall quickly with events and news coverage.",
      {ex:"Invented country: people’s average guess of the immigrant share = 30%.\nReal share = 13%.\nGap = 30 − 13 = 17 percentage points.\nThe guess is 30 ÷ 13 = about 2.3 times the real share.", label:"Example: how far off is a guess?", mono:true},
      {h:"Your turn 1"},
      "Invented survey results. In your notes, work out the gap in percentage points for each country, and say which country’s guess is furthest from reality.",
      {table:[["Country","Average guess","Real share"],["Country A","25%","10%"],["Country B","20%","16%"],["Country C","35%","14%"]]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** A: 25 − 10 = 15 points. B: 20 − 16 = 4 points. C: 35 − 14 = 21 points. Country C’s guess is furthest from reality."
    ]},
    {h:"Contact between groups", body:[
      "If facts alone rarely change minds, what does? One answer is contact. The psychologist Gordon Allport proposed the [[contact-hypothesis|contact hypothesis]] in 1954. Contact between groups reduces [[prejudice]], he argued, when four conditions are met:",
      {ol:["**equal status** in the situation","**shared goals**","**cooperation**, not competition","**support from institutions**, such as schools, employers or local government"]},
      "In 2006 Thomas Pettigrew and Linda Tropp combined more than 500 studies. Contact between groups usually did reduce prejudice. Allport’s conditions made the effect stronger, but contact helped even without all of them.",
      {h:"Your turn 2"},
      "An invented town plans a “welcome evening”: long-time residents sit in rows and watch newcomers perform songs, with no time to talk. In your notes, say which of Allport’s four conditions are missing, and suggest one change. The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2.** Missing: equal status (one group performs, one watches), shared goals and cooperation (no joint task), and probably institutional support beyond one evening. A change: mixed teams of residents and newcomers plan and run the next town festival together, with the council’s backing."
    ]},
    {h:"How framing works", body:[
      "The sociology units introduced [[framing]]. Media scholars use the idea too. Robert Entman (1993) wrote that to frame is to **select** some parts of reality and make them more **salient**, so that readers notice them. A frame suggests four things: what the problem is, what caused it, how to judge it morally, and what to do about it.",
      {fig:'<svg viewBox="0 0 340 360"><defs><marker id="m12d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="20" y="8" width="300" height="58" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">One fact</text><text class="s" x="170" y="52" text-anchor="middle">“A town’s population grew by 3% through migration”</text><path class="d-ink" d="M110 70L86 96" stroke-width="2" marker-end="url(#m12d)"/><path class="d-ink" d="M230 70L254 96" stroke-width="2" marker-end="url(#m12d)"/><rect class="d-rose" x="8" y="102" width="158" height="78" rx="8" stroke-width="2"/><text x="87" y="128" text-anchor="middle">Threat frame</text><text class="s" x="87" y="150" text-anchor="middle">“strain”, “pressure”,</text><text class="s" x="87" y="166" text-anchor="middle">“control”</text><rect class="d-gold" x="174" y="102" width="158" height="78" rx="8" stroke-width="2"/><text x="253" y="128" text-anchor="middle">Economic frame</text><text class="s" x="253" y="150" text-anchor="middle">“costs”, or “the</text><text class="s" x="253" y="166" text-anchor="middle">workers we need”</text><rect class="d-sage" x="8" y="188" width="158" height="78" rx="8" stroke-width="2"/><text x="87" y="214" text-anchor="middle">Humanitarian</text><text class="s" x="87" y="236" text-anchor="middle">“fleeing danger”,</text><text class="s" x="87" y="252" text-anchor="middle">“in need of help”</text><rect class="d-lup" x="174" y="188" width="158" height="78" rx="8" stroke-width="2"/><text x="253" y="214" text-anchor="middle">Human interest</text><text class="s" x="253" y="236" text-anchor="middle">“meet Hana, the</text><text class="s" x="253" y="252" text-anchor="middle">new town nurse”</text><rect class="d-soft" x="8" y="278" width="324" height="74" rx="8" stroke-width="2"/><text class="s" x="170" y="300" text-anchor="middle">Each frame selects what to show and suggests</text><text class="s" x="170" y="318" text-anchor="middle">a problem, a cause, a judgment and a remedy</text><text class="s" x="170" y="336" text-anchor="middle">(after Entman, 1993)</text></svg>', alt:"One fact at the top: a town’s population grew by 3% through migration. Four boxes show frames for it. A threat frame uses words like strain, pressure and control. An economic frame uses costs, or the workers we need. A humanitarian frame uses fleeing danger and in need of help. A human interest frame introduces Hana, the new town nurse. A note says each frame selects what to show and suggests a problem, a cause, a judgment and a remedy, after Entman 1993.", cap:"One invented fact, four frames. Each can be built from true details, and each leads readers toward different conclusions."},
      "Frames are not lies. Each of the four frames above can be built from true details. The choice of which details to show is what shapes the reader’s conclusion."
    ]},
    {h:"Words, voices and narratives", body:[
      "Words carry frames. Water metaphors (“flood”, “wave”) suggest a natural disaster. War metaphors (“invasion”) suggest an enemy. Numbers without people make migrants abstract, while one dramatic story can make a rare event seem typical. The unit on who moves discussed word choices such as “irregular” rather than “illegal” ({{words-and-migration}}).",
      "In 2018 Jakob-Moritz Eberl and others reviewed research from Europe. News about migrants often did not let migrants speak. It often used frames of conflict and threat. And news can change how people feel and vote. Presenting migration as a danger to the nation connects to [[securitization]]: treating an issue as a threat to security that needs urgent, special measures. You may have met it in International Relations.",
      "We all tell [[migration-narrative|migration narratives]]: stories that explain who migrants are, why they come and what it means. Stories of threat, of victims and of heroes all simplify. Better reporting lets migrants speak for themselves, gives sources and years for numbers, and shows variety.",
      {h:"Your turn 3"},
      "Here is an invented headline: “Wave of newcomers puts pressure on town’s schools”. The facts behind it: enrollment rose from 2,000 to 2,150 students in a year, and the town hired four teachers. In your notes, rewrite the headline twice, using only these facts: once in an **economic** frame and once in a **human interest** frame. Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (models): Economic: “Town hires four teachers as school enrollment rises by 150 students.” Human interest: “Meet the new teachers welcoming 150 more students this year.” Notice that “wave” and “pressure” are gone, and the numbers are back."
    ]},
    {h:"Xenophobia and othering", body:[
      "[[xenophobia|Xenophobia]] means fear, dislike or hostility toward people seen as foreigners or outsiders. It overlaps with [[racism]] but is not the same. People can face it from neighbors who look just like them. And racism can target citizens whose families have lived in a place for hundreds of years. The UN’s 2001 World Conference in Durban, South Africa, named “Racism, Racial Discrimination, Xenophobia and Related Intolerance” together.",
      "Xenophobia is found in every region. In May 2008, violence against foreign nationals in South Africa killed at least 62 people and displaced more than 100,000. Hostility has also targeted internal migrants and people from neighboring countries in many parts of the world.",
      "Behind xenophobia often lies [[othering]]: describing a group as completely different from “us”, as a single mass rather than individuals. Unfair treatment then seems normal. Othering draws on [[stereotype|stereotypes]] and builds [[in-group]] and [[out-group]] boundaries.",
      "There are many responses: laws against unfair treatment, records of hate crimes, rules for journalists, teaching, and contact between groups. In 2018 governments agreed the Global Compact for Migration ({{global-compacts}}). In its Objective 17 they promised to end all forms of discrimination. They also promised to support public debate based on evidence."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["People’s views on migration mainly reflect their own job situation.","Reviews find that worries about the whole country matter more than a person’s own job or money."],["Giving people the right numbers changes their minds.","Correcting facts often changes beliefs about the numbers more than attitudes."],["A frame means the story is false.","Frames can be built entirely from true details; they work by choosing what to show."],["Xenophobia only happens in rich countries.","It happens in every region, as South Africa in 2008 showed."]]},
    ]},
    {h:"Key ideas", body:[
      {key:"Ask of any migration story: what frame is this, who is speaking, who is missing, and where do the numbers come from?"}
    ]},
    {h:"Key terms", body:[
      {terms:["sociotropic","contact-hypothesis","migration-narrative","xenophobia","othering"]}
    ]}
   ],
   try:[
    {id:"e4u22-l5-x1", after:0, type:"mcq", q:"Hainmueller and Hopkins wrote a review in 2014. According to the review, which factor is most strongly linked to people’s attitudes toward immigration in North America and Western Europe?", options:[
      {t:"Beliefs about what immigration means for the country as a whole, especially its culture", ok:true, why:"These sociotropic concerns, cultural and to a lesser extent economic, matter more than personal circumstances."},
      {t:"Whether their own job competes directly with immigrants", why:"The review found personal economic circumstances show little link with attitudes."},
      {t:"Their exact knowledge of migration statistics", why:"Many people misjudge the statistics, and correcting them shifts views only a little; knowledge isn’t the main driver found."},
      {t:"How long they have lived in their town", why:"The review’s main finding was about concerns for the country as a whole, not this."}
    ]},
    {id:"e4u22-l5-x9", after:1, type:"number", q:"In an invented survey, people’s average guess of the immigrant share in their country is 28%. The real share is 12%. How far off is the guess, in percentage points?", answer:16, tol:0, unit:"percentage points", why:"Subtract: 28 − 12 = **16 percentage points**.", wrongs:[
      {v:2.3, tol:0.05, why:"That is how many times larger the guess is (28 ÷ 12). The question asks for the gap in percentage points: subtract."},
      {v:40, tol:0, why:"You added the two figures. The gap is the difference: 28 − 12."}
    ], hint2:"Subtract the real share from the guess."},
    {id:"e4u22-l5-x2", after:5, type:"sort", q:"Which frame does each invented headline mainly use?", buckets:["Threat","Economic","Humanitarian","Human interest"], items:[
      {t:"“Borders under strain as arrivals rise”", b:0, why:"“Under strain” presents migration as pressure or danger: a threat frame."},
      {t:"“Farms say harvest depends on seasonal workers”", b:1, why:"The focus is on the economy and labor needs."},
      {t:"“Families fleeing a hurricane need shelter, aid agencies say”", b:2, why:"The emphasis is on danger and need for help: a humanitarian frame."},
      {t:"“Meet Sana, who opened the town’s first bakery in decades”", b:3, why:"One person’s story told for its own interest: a human interest frame."},
      {t:"“Report counts the cost of new arrivals to local budgets”", b:1, why:"Costs and budgets are an economic frame."},
      {t:"“Calls for tougher controls after border incident”", b:0, why:"An incident linked to calls for control is a threat or security frame."}
    ]},
    {id:"e4u22-l5-x8", after:6, type:"explain", q:"Use Entman’s idea of framing to analyze the headline ‘Flood of migrants overwhelms border town’, and rewrite it more neutrally.", size:"3–5 sentences", model:"Entman (1993) wrote that to frame is to select some parts of reality and make them more salient. A frame suggests a problem, a cause, a moral judgment and a remedy. The headline defines the problem as a town being ‘overwhelmed’. The water metaphor ‘flood’ suggests a natural disaster, not individual people, and hints at a remedy: keeping people out. It gives no numbers, no source and no migrants’ voices. A more neutral version: ‘Arrivals in border town rise to 1,200 this month, officials say; shelters report a shortage of beds.’", points:["Explains framing as selecting and making some aspects salient", "Identifies the problem definition or implied remedy in the headline", "Points out the water metaphor and what it suggests", "Gives a rewrite with numbers or a source in place of the metaphor"]},
    {id:"e4u22-l5-x3", after:8, type:"spot", q:"Read this invented news paragraph. Tap each part that is **unsupported, loaded or misleading**.", ask:"unsupported, loaded or misleading", parts:[
      {t:"A flood of newcomers is swamping the town,", flag:true, why:"Loaded water metaphors (“flood”, “swamping”) frame people as a natural disaster rather than giving facts."},
      " according to residents. ",
      {t:"Council figures show the population grew by 3% between 2020 and 2025 through migration.", flag:false, why:"A specific figure with a source and period: the kind of claim you can check."},
      " ",
      {t:"One store owner’s store was broken into, which proves migrants are behind rising crime.", flag:true, why:"One story can’t prove a pattern, and the paragraph doesn’t show who committed the crime or that crime rose."},
      " ",
      {t:"The council said it is hiring two more interpreters for the health center.", flag:false, why:"A plain, checkable statement of what an institution is doing."},
      " ",
      {t:"Everyone knows newcomers don’t want to fit in.", flag:true, why:"An unsupported claim about a whole group: othering, with no evidence."},
      " ",
      {t:"Two newcomers said they hope to work in the town’s care homes.", flag:false, why:"Fine: it reports what migrants themselves said, adding their voices to the story."}
    ]}
   ],
   apply:{
    intro:"Use public sources and your own guesses. None of this involves asking anyone about their legal status.",
    tasks:[
     {t:"Guess first, then check one number", how:[
       "Before you look anything up, write your guess: what share of the people in your country (or region) were born abroad?",
       "Then find the real figure from an official or trusted source: your national statistics office, UN DESA or the Migration Data Portal (migrationdataportal.org). Note the year and how it was measured (census, survey or register).",
       "Work out the gap between your guess and the real figure in percentage points."
     ], write:"My guess… the real figure… source and year… how it was measured… gap in points…"},
     {t:"Count the voices in one news story", how:[
       "Choose one recent news story about migration from any outlet.",
       "Note the main frame and the words that signal it.",
       "Count who is quoted: officials, experts, residents, migrants themselves. Who is missing?"
     ], write:"The story and outlet… main frame and signal words… who is quoted (counts)… who is missing…"}
    ],
    proof:"One dated, sourced statistic compared with your own guess, and one news story analyzed for its frame and voices."
   },
   read:[
    {book:"imis", where:"Chapter 23 “Public Opinion and the Politics of Migration” (James Dennison and Alina Vrânceanu)", note:"Optional, and you can start the lesson first. Come back to it once you have finished, for what shapes attitudes to migration and how they relate to politics."}
   ]
  },
  /* ===================== LESSON 12 · The evidence ===================== */
  {id:"e4u22-l12", title:"What the evidence says: wages, public money and crime", minutes:55,
   hook:{q:"In 1980, during the Mariel boatlift, Cuban migrants arrived in Miami within a few months. About how many?", options:["About 1,250","About 12,500","About 125,000","About 1.25 million"], answer:2, reveal:"**About 125,000.** Economists have studied what happened to Miami’s wages afterward for more than thirty years, and they still disagree about the answer. This lesson shows how researchers measure effects like this, and what major reviews find about wages, public money and crime."},
   goals:[
     "Describe four research designs used to measure the effects of migration",
     "Work out a callback rate from a hiring experiment, and a net fiscal impact as a share of GDP",
     "Summarize carefully what major reviews find on wages, public money and crime",
     "Explain why results differ by place, group, period and method, and what evidence can’t decide"
   ],
   learn:[
    {h:"Three questions, many studies", body:[
      {lead:"Debates about migration often turn on three questions. Does it lower wages? Does it cost or benefit public budgets? Does it affect crime?"},
      "Researchers have studied all three for decades. This lesson reports what **major reviews** find. A review weighs many studies, so it is stronger than any single study.",
      "As you read, notice how carefully each finding is limited: to one country, one period and one method. That care is not weakness. It is what makes a finding trustworthy.",
      {key:"The careful answer is usually “it depends, and the average effect is smaller than the headlines suggest”. Always check the place, group, period and method."}
    ]},
    {h:"How researchers measure effects", body:[
      "To know whether migration **caused** a change, researchers need to compare what happened with what would have happened without it. Four designs are common:",
      {table:[["Design","How it works"],["[[natural-experiment|Natural experiment]]","A sudden event, such as the Mariel boatlift, affects one place but not similar places. Researchers compare them before and after."],["[[panel-study|Panel study]]","The same people are surveyed again and again over years, so changes can be followed."],["[[field-experiment|Field experiment]]","Researchers send matched fake job applications that differ only in the applicant’s name, and count the replies."],["[[meta-analysis|Meta-analysis]]","Researchers combine the results of many studies on one question. This is often one step in a **systematic review**: a search for every good study on the question, using rules set in advance."]]},
    ]},
    {h:"A field experiment, step by step", body:[
      {ex:"Researchers send 200 applications with a locally common name and 200 identical ones with a name common among migrants.\nCallbacks: 30 and 20.\nCallback rates: 30 ÷ 200 × 100 = 15%; 20 ÷ 200 × 100 = 10%.\nRatio: 15 ÷ 10 = 1.5. The local name got 1.5 times as many callbacks: 3 for every 2 that the migrant name got. Put another way, 50% more.", label:"Example: a hiring field experiment (invented numbers)", mono:true},
      "Real tests of this kind have found unfair hiring in many countries. People with a migrant or minority name got fewer replies. In 2019 a team led by Lincoln Quillian compared 97 such tests in nine countries. They found it in all nine.",
      {h:"Your turn 1"},
      "In your notes, name the design that fits each invented plan:",
      {ol:["Follow 3,000 refugee families every year for ten years.","Compare wages in a city before and after a sudden arrival with similar cities that had no arrival.","Combine the results of 60 published studies on migration and wages."]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** Plan 1 is a panel study. Plan 2 is a natural experiment. Plan 3 is a meta-analysis."
    ]},
    {h:"Wages", body:[
      "Two major reviews:",
      {list:[
        "**US National Academies (2017):** over the long run, the effect on the pay of US-born workers as a whole is very small. Any harm is most likely for earlier immigrants, and for US-born workers who did not finish high school.",
        "**UK Migration Advisory Committee (2018):** little or no effect on how many UK-born people have jobs. Migration was not a major factor in their pay. There was some sign of small losses for people with fewer skills, and small gains for people with more."
      ]},
      "The Mariel boatlift shows how hard this is. In 1990 the economist David Card found little effect on Miami’s low-skilled wages. In 2017 George Borjas reanalyzed the data for a narrower group of low-skilled men and found a large drop. Giovanni Peri and Vasil Yasenov (2019) argued that his small samples produced the result. Borjas has defended his approach. Same event, different samples and choices, different results."
    ]},
    {h:"Public money", body:[
      "The [[net-fiscal-impact|net fiscal impact]] of a group is the taxes it pays minus the public spending it receives, such as schooling, health care and benefits.",
      {list:[
        "**OECD (2014):** where there is a net fiscal impact in OECD countries, it rarely exceeds 0.5% of GDP, positive or negative.",
        "**US National Academies (2017):** immigrants themselves cost the state more than the US-born, mainly because their children go to school. Their grown-up children, the second generation, are among those who pay in the most."
      ]},
      "Estimates depend on choices. Is a child’s schooling a cost of the parents? Are shared costs, such as defense, included? Is the time span one year, or a whole life? And how old and skilled are the people counted, and how did they arrive?",
      {h:"Your turn 2"},
      "Invented figures, in billions of dollars, for one year. Migrants in a country pay 5.2 in taxes and receive 4.9 in public spending. The country’s GDP is 400. Open the Formula Lab practice sheet. Tap **Clear the sheet**; if it says **Tap again to clear**, tap it again. Then type:",
      {ol:["In A1 type `5.2` (taxes paid). In B1 type `4.9` (spending received).","In C1 type `=A1-B1`. Expected: **0.3** (billion): a small positive net impact.","In D1 type `400` (GDP). In E1 type `=C1/D1*100`. Expected: **0.075**, so about 0.08% of GDP when rounded to two decimal places."]},
      {lab:"practice", t:"Your turn 2: a net fiscal impact (practice sheet)"},
      "Compare your answer with the OECD’s finding: well under 0.5% of GDP either way."
    ]},
    {h:"Crime", body:[
      {list:[
        "**United States:** a 2015 National Academies report found that immigrants were less likely than the US-born to commit crimes. In 2018 Graham Ousey and Charis Kubrin combined studies from 1994 to 2014, most of them about the United States. They found the link between immigration and crime “negative—but very weak”.",
        "**United Kingdom** (Bell, Fasani and Machin, 2013): a wave of asylum seekers around 2000 was linked to a small rise in theft and similar crime. A later wave of workers from new EU member states was linked to a small fall. Neither wave was linked to violent crime. The authors said the two groups had very different chances of finding work.",
        "**Sweden:** children of immigrants appear more often in crime records than their share of the population. A 2013 study in Stockholm looked at why. For men, half to three-quarters of the gap was linked to the parents’ income and schooling and to living in poorer, separate areas."
      ]},
      "Crime statistics reflect reporting and policing as well as offending. Many crimes are never reported or recorded. This is the [[dark-figure-of-crime|dark figure of crime]] ({{crime-statistics}}). Age and sex profiles also differ between groups, and young men commit more recorded crime in every group."
    ]},
    {h:"What the evidence can’t decide", body:[
      {warn:"These studies don’t settle how many people a country should admit. That is a question of values as well as evidence. Averages also hide variety: results for one group, place or decade may not hold for another. Be wary of anyone, on any side, who quotes one study as the final word ({{misleading-numbers}})."},
      {h:"Your turn 3"},
      "A friend posts: “New study proves immigration destroys wages!” The link goes to one reanalysis of one city in one year. Write a 3–4 sentence reply in your notes. Check that your reply:",
      {list:["stays polite and doesn’t attack your friend","explains why one study can’t prove a general claim","mentions what a major review found","says what the evidence can’t decide"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model): “Thanks for sharing. This study looks at one city in one period, and other economists analyzing the same event found different results. Major reviews, such as the US National Academies in 2017, found the long-run effect on wages overall to be very small, with possible losses for some groups. How many people to admit is also a question about values, so the evidence alone can’t settle it.”"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["One study can settle the question.","Results depend on samples and methods; reviews weigh many studies."],["Migration hugely drains, or hugely boosts, public budgets.","Net fiscal impacts are usually small, and depend on age, work and accounting choices."],["Crime statistics show offending directly.","They also reflect reporting, recording and policing."],["Evidence can decide immigration policy alone.","Evidence informs, but how many to admit is also a question of values."]]},
    ]},
    {h:"Key ideas", body:[
      {key:"Read every finding with its limits: place, group, period and method. Ask what a study can show, and what it can’t."}
    ]},
    {h:"Key terms", body:[
      {terms:["net-fiscal-impact","natural-experiment","panel-study","field-experiment","meta-analysis"]}
    ]}
   ],
   try:[
    {id:"e4u22-l12-x1", after:2, type:"number", q:"In an invented hiring experiment, 400 applications with a name common among migrants get 32 callbacks. What is the callback rate, in percent?", answer:8, tol:0, unit:"%", why:"32 ÷ 400 × 100 = **8%**.", wrongs:[
      {v:0.08, tol:0, why:"That is the rate as a decimal. Multiply by 100 for a percentage."},
      {v:12.5, tol:0, why:"You divided 400 by 32. Put the callbacks on top: 32 ÷ 400 × 100."}
    ], hint2:"Divide the callbacks by the applications, then multiply by 100."},
    {id:"e4u22-l12-x2", after:4, type:"mcq", q:"Card (1990) and Borjas (2017) studied the same Mariel boatlift but reached very different results. What mainly explains the difference?", options:[
      {t:"They used different samples and comparison choices.", ok:true, why:"Borjas focused on a narrower group of low-skilled men; critics such as Peri and Yasenov argued his small samples produced the large drop. Method choices drive results."},
      {t:"One of them studied a different city.", why:"Both studied Miami after 1980."},
      {t:"One used made-up data.", why:"Both used real survey data. The disagreement is about which workers to compare and how."},
      {t:"Wages can’t be measured.", why:"Wages can be measured; the debate is about how to isolate the effect of the arrival."}
    ]},
    {id:"e4u22-l5-x4", after:4, type:"mcq", q:"The US National Academies published a report in 2017. What did it conclude about the long-run effect of immigration on the wages of native-born workers?", options:[
      {t:"Overall it is very small.", ok:true, why:"Any negative effects are most likely for earlier immigrants and native-born workers without a high-school diploma. That is the report’s finding. It is limited to the United States and to the evidence the report reviewed."},
      {t:"It cuts all native-born workers’ wages sharply.", why:"The report found the overall long-run effect to be very small."},
      {t:"It raises every worker’s wages by the same amount.", why:"The report didn’t find uniform gains; effects vary between groups."},
      {t:"It can’t be studied at all.", why:"It can be studied, though methods and results are debated, as the Mariel boatlift case shows."}
    ]},
    {id:"e4u22-l5-x5", after:5, type:"mcq", q:"Ewa reads two articles. One says “immigrants are a huge drain on public finances”; the other says “immigrants are a huge boost”. What does the OECD’s 2014 summary of research suggest?", options:[
      {t:"Where there is a net impact, it is usually small.", ok:true, why:"It is rarely more than 0.5% of GDP either way in OECD countries, and it depends on factors such as age, employment and accounting choices. Both “huge” claims go beyond what this research found."},
      {t:"The first article is right everywhere.", why:"The research found impacts are usually small and vary by country and group."},
      {t:"The second article is right everywhere.", why:"The same applies: the impact is usually small and varies."},
      {t:"Fiscal impacts are always exactly zero in every country.", why:"They are usually small, but not exactly zero; they can be slightly positive or negative."}
    ]},
    {id:"e4u22-l5-x7", after:6, type:"mcq", q:"A student says: “The 2018 meta-analysis proves immigration reduces crime everywhere.” What is the best correction?", options:[
      {t:"It found a very weak negative link, mostly in US studies.", ok:true, why:"The link between immigration and crime rates was negative but very weak, and results varied with study design and place. The finding is real but small and limited to the studies reviewed; it doesn’t prove an effect everywhere."},
      {t:"It found immigration doubles crime.", why:"That is the opposite of what Ousey and Kubrin reported."},
      {t:"It found no studies on the topic.", why:"It combined many studies published between 1994 and 2014."},
      {t:"It proves that crime statistics are always fully accurate.", why:"It doesn’t; crime statistics reflect reporting and policing as well as offending."}
    ]}
   ],
   apply:{
    intro:"Practice reading evidence carefully. Both tasks use free public sources.",
    tasks:[
     {t:"Trace one claim to its source", how:[
       "Find one claim about migration and wages, public money or crime in a news story or social media post.",
       "Follow the link or search for the study it cites. Note the country, period, data and design (natural experiment, panel, field experiment, meta-analysis, or something else).",
       "Write whether the claim in the post goes further than the study does."
     ], write:"The claim… the study… country and period… design… does the claim go further than the study?…"},
     {t:"Read one review’s summary", how:[
       "Open the summary page of one review from this lesson. You could use the 2017 US National Academies report on the economic effects of immigration. Or use the 2018 UK Migration Advisory Committee report on migration from Europe.",
       "Copy one finding in your own words, with its limits (place, group, period)."
     ], write:"Review and year… one finding in my words… its limits…"}
    ],
    proof:"One claim traced to its source and checked against what the study shows, and one review finding summarized with its limits."
   },
   read:[
    {book:"imis", where:"Chapter 23 “Public Opinion and the Politics of Migration” (James Dennison and Alina Vrânceanu)", note:"Background reading: how evidence and public debate interact."}
   ]
  },
  /* ===================== LESSON 13 · Researching migration ethically ===================== */
  {id:"e4u22-l13", title:"Researching migration ethically, and the end of the primers", minutes:50,
   hook:{q:"A student plans an interview study with migrant workers. Which piece of information would be riskiest to record?", options:["Their favorite food","Each person’s full name written next to their legal status","How many years they have lived in the city","Which languages they speak"], answer:1, reveal:"**A name next to legal status.** If that list leaked, it could lead to arrest, lost work or danger to relatives back home. Migration research can do real good, but it needs extra care. This lesson shows what that care looks like in practice, and ends the Social Science Primers."},
   goals:[
     "Explain why research with migrants needs extra care with risk, consent and data",
     "Spot gatekeeper pressure and risky data in a research plan, and fix them",
     "Write a positionality note and a short ethics plan",
     "Explain the ideas of going beyond “do no harm” and the dual imperative"
   ],
   learn:[
    {h:"Research that helps, research that harms", body:[
      {tip:"If you have done the Research Skills unit “Ethics, integrity and AI”, you know consent, ethics review and data protection already. Read this lesson for what is different with migration."},
      "Research with migrants can do real good. It can correct myths, improve services and let people speak for themselves. It can also do harm. Think of a list of names, an address, or a note about someone’s papers. In the wrong hands, it could lead to arrest, removal, lost jobs or danger to family back home."
    ]},
    {h:"Cheska’s first plan", body:[
      {ex:"Cheska Ibabao is a master’s student from the Philippines. She lives at Kamome House, an invented shared house in Shioura, an invented harbor town from this academy’s Japanese course. She came to Japan to study, and she is still learning the Shioura dialect herself. She wants to study how workers at the town’s seafood plant learn the dialect. Her roommate Rodrigo works part-time on the plant’s packing line. He says many of his co-workers are students still learning Japanese. Cheska’s first plan:\n“I will ask the plant manager to choose 10 foreign workers and sit in on the interviews to help. I will write each person’s name, nationality and visa type in a spreadsheet.”", label:"Example: a first research plan"},
      "This plan comes from good intentions. It also has problems. The next parts give you the tools to find them."
    ]},
    {h:"Vulnerability and consent", body:[
      "**Vulnerability.** Refugees, people without secure status, workers tied to one employer and children may face extra risks or pressures. As the Research Skills track stresses, [[vulnerable-participants|vulnerability]] is often about the situation, not the person. Avoid treating migrants as helpless.",
      "**Consent.** [[informed-consent|Informed consent]] must be understood (in a language and format people can follow), voluntary and ongoing: people can stop at any time.",
      "Pressure can come from **gatekeepers**: people who control access to participants, such as employers, camp authorities or community leaders. When a gatekeeper chooses participants or listens in, people may feel they can’t say no or speak freely. Recruiting through several routes helps.",
      "Sometimes a signed form is itself a risk. It can link a name to a study about people without papers. Then an ethics committee may allow **oral consent**: people agree out loud, and nothing links their name to the study.",
      {h:"Your turn 1"},
      "Look again at Cheska’s first plan. In your notes, name two problems with it, and write one fix for each. The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answer to Your turn 1.** Problem 1: the manager chooses the workers and sits in, so workers may feel unable to refuse or to speak freely. Fix: recruit through notices, language classes and word of mouth, and interview without the manager present. Problem 2: names next to visa type create a risky record she doesn’t need for a study about dialect. Fix: don’t record visa type, and use pseudonyms instead of names."
    ]},
    {h:"Safety and data", body:[
      "Good data practice protects people:",
      {list:[
        "**Collect only what you need.** Don’t ask about legal status unless it is essential to the question and protected.",
        "Use [[pseudonymisation]]. Replace names with codes, and keep the list that links codes to names in a separate, safe place.",
        "Protect [[confidentiality]]. Watch for **small details** in quotes. A job title plus a home town can be enough to show who someone is in a small community.",
        "**Think about online tools.** If you use an app or an AI tool to transcribe or translate recordings, the recordings may be stored on someone else’s servers. Check the tool’s terms, and your ethics approval, before uploading anything.",
        "Remember that people in other countries, such as relatives back home, can be affected too."
      ]}
    ]},
    {h:"Going beyond “do no harm”", body:[
      "Catriona Mackenzie, Christopher McDowell and Eileen Pittaway (2007) argued that refugee research must go **beyond “do no harm”**. In their view, it should build respectful relationships, give something back and involve people as partners, not just sources.",
      "Karen Jacobsen and Loren Landau (2003) wrote about the **dual imperative** in research with refugees. Research should be sound, and also useful to the people who make policy. Neither goal should be a reason to cut corners on ethics or method. Oliver Bakewell (2008) added a warning about categories. If researchers study only the groups that officials define, such as “refugees” in camps, they may miss people who move in other ways."
    ]},
    {h:"Positionality", body:[
      "Who you are shapes what people tell you. An insider may be trusted, or feared as a gossip. An outsider may miss meanings or be mistaken for an official. Reflect on your [[positionality]] and practice [[reflexivity]]: notice how you may be affecting the research.",
      {h:"Your turn 2"},
      "Write Cheska’s positionality note: 3 sentences, as if you were her. Check that it:",
      {list:["names one way her background could help","names one way it could create pressure or misunderstanding","says one thing she will do about it"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answer to Your turn 2** (a model): “As a foreign student who is also still learning the dialect, I may be trusted by workers who share that experience. But because my roommate works at the plant, some workers may worry that what they say will reach their supervisors. I will interview away from the plant, never share who took part, and tell people they can stop at any time.”"
    ]},
    {h:"A short ethics plan", body:[
      {tip:"A three-question check before any migration study, even a class project: Could anything I collect harm someone if it leaked? Does each person understand and freely agree? Who benefits, and how will I share what I learn with the people who took part?"},
      "A short ethics plan answers six questions: **What is the study about? Whom will I ask, and how will I recruit them without pressure? How will I explain it and get consent? What will I not collect? How will I protect the data? How will I share the findings?**",
      {h:"Your turn 3"},
      "Write a short ethics plan (5–6 sentences) for Cheska’s improved study. Check that it answers all six questions above. A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3** (a model): “I will study how plant workers learn the local dialect. I will recruit through notices at language classes and community centers, not through the plant’s managers. I will explain the study in plain Japanese or English, give a written sheet, and ask for oral consent; people can stop at any time. I will not ask about visa type or record full names. Notes will be stored with pseudonyms, in a protected folder, and deleted after the project. I will share a short summary with everyone who took part, in the languages they use.”",
    ]},
    {h:"Thank you: the end of Migration Studies", body:[
      "You have reached the end of Migration Studies. It draws on two fields from the Social Science Primers: **Sociology**, which sees private troubles as public issues, and **International Relations**, which looks at states, borders and shared world problems.",
      "In these four units you brought the two together. You asked who moves and how we count them, and why people move. You saw how borders and rights shape their journeys. In this unit you saw how people settle, belong, keep ties across borders, form diasporas, go back, and are talked about. Above all, you learned to see migrants as people with choices, all different, not as one group.",
      "The habits travel with you. When you hear a claim about migration, ask: who is speaking, and who is missing? What is the source, and what year? Which frame is this? What would a careful study need to show?",
      "Where next? The last part of **International Studies**, Japan and the regions (Units 23–27), shows how movement shapes particular places: labor migration and remittances in Southeast Asia, South Asia and the Pacific, and migration and diasporas in Africa, Latin America and the Middle East. Global governance (Units 9–13) and economy and development (Units 14–18), earlier in the track, explain how the rules on movement get made and the inequalities that make people move. **Academic Language** builds the reading and writing skills for studying in English and Japanese.",
      {key:"Belonging is built, by newcomers and by the societies they join. Studying it carefully, with evidence and respect, is one way to help build it well. Thank you for learning with us."}
    ]}
   ],
   try:[
    {id:"e4u22-l13-x1", after:2, type:"mcq", q:"Why might an ethics committee approve oral consent instead of a signed form for a study with people who lack secure legal status?", options:[
      {t:"A signed form would link each name to the study and could put people at risk.", ok:true, why:"The form itself can become a dangerous record. Oral consent, still fully explained and voluntary, avoids creating that list."},
      {t:"Because people without secure legal status are not able to give consent in law.", why:"They can. Consent must still be informed and voluntary; only the way it is recorded changes."},
      {t:"Because consent isn’t needed in migration research.", why:"Consent is always needed. The question is how to record it safely."},
      {t:"Because oral consent can’t be withdrawn later.", why:"Consent is ongoing in either form: people can stop at any time."}
    ]},
    {id:"e4u22-l5-x6", after:4, type:"sort", q:"Sort each research practice into good practice or a problem.", buckets:["Good practice","A problem"], items:[
      {t:"Explaining the study in a language the person understands, and checking they know they can stop at any time", b:0, why:"Consent must be understood and voluntary, and stopping must be a real option."},
      {t:"Asking an employer to “make sure” all their workers take part", b:1, why:"Pressure from a boss makes it hard to say no. That is worst when the person asking has power over people’s jobs."},
      {t:"Writing each person’s full name next to their visa status, in a file with no password", b:1, why:"This could expose people to serious harm if leaked; collect only what’s needed, use pseudonyms and store securely."},
      {t:"Removing small details from quotes that could identify someone in a small community", b:0, why:"Protecting confidentiality includes small identifying details, not just names."},
      {t:"Putting interview recordings into a free online tool to translate them, without checking where the files are kept", b:1, why:"The recordings may end up on someone else’s servers. Check the tool’s terms and your ethics approval first."},
      {t:"Storing notes under pseudonyms, with the key kept separately", b:0, why:"Pseudonymization lowers the risk if the notes are seen by the wrong person."}
    ]},
    {id:"e4u22-l13-x2", after:5, type:"spot", q:"Tap each part of this invented research plan that raises an ethical concern.", ask:"raises an ethical concern", parts:[
      {t:"We will study how newcomers find housing,", flag:false, why:"A useful question that could improve services."},
      " ",
      {t:"recruiting only through the landlords who rent to them,", flag:true, why:"Landlords are gatekeepers with power over tenants, so people may feel unable to refuse or speak freely."},
      " ",
      {t:"explaining the study in each person’s preferred language,", flag:false, why:"Good practice: consent must be understood."},
      " ",
      {t:"and recording each person’s address and visa type next to their answers.", flag:true, why:"The study does not need addresses or visa types. Put together, they could show who people are and put them in danger."},
      " ",
      {t:"We will share a short summary with participants at the end.", flag:false, why:"Good practice: giving findings back is part of going beyond “do no harm”."}
    ]},
    {id:"e4u22-l13-x3", after:5, type:"mcq", q:"A team studies only people that a government has registered as “refugees” in camps. What would Bakewell warn them about?", options:[
      {t:"They may miss people who move in other ways, outside official categories.", ok:true, why:"Bakewell warned that research built on policy categories can miss people who fall between them, and can repeat the state’s view."},
      {t:"They should never use official categories at all, in any kind of research.", why:"He asked researchers to question categories, not to throw them away."},
      {t:"Camps are always safe places for research.", why:"Camps can have powerful gatekeepers. His warning was about whom the categories leave out."},
      {t:"Refugee research can’t be useful for policy.", why:"That isn’t his point; Jacobsen and Landau argued research should be both sound and useful for policy."}
    ]}
   ],
   apply:{
    intro:"Your last Apply tasks for Migration Studies. They use your own writing and reflection, and none of them involves asking anyone about their legal status.",
    tasks:[
     {t:"Write a one-page ethics plan", how:[
       "Imagine a small study of your own: for example, what helps newcomers feel at home in a local library or club.",
       "Answer the six questions from the part “A short ethics plan”.",
       "Add a three-sentence positionality note."
     ], write:"My study… who I will ask and how… how they agree… what I will not collect… how I keep data safe… how I share what I find… who I am in this study…"},
     {t:"Look back over Migration Studies", how:[
       "Write down three ideas from Migration Studies that changed how you see the world: one about who moves, one about borders and rights, and one about belonging.",
       "Note one question you still want to explore."
     ], write:"About who moves… about borders and rights… about belonging… my question…"}
    ],
    proof:"A one-page ethics plan with a positionality note, and a short reflection on Migration Studies."
   },
   read:[
    {book:"imis", where:"Chapter 25 “Qualitative Methods in Migration Research” (Ricard Zapata-Barrero and Evren Yalaz)", note:"Background reading: interviews, fieldwork and the practical and ethical choices of qualitative migration research."},
    {book:"imis", where:"Chapter 29 “A Future Agenda for Migration Studies” (Riccardo Pozzo and colleagues)", note:"A fitting end to Migration Studies: where the field may go next."}
   ]
  }
  ],
  checkpoint:["e4u22-q02","e4u22-q05","e4u22-q11","e4u22-q14","e4u22-q20","e4u22-q23","e4u22-q29","e4u22-q32","e4u22-q35","e4u22-q38","e4u22-q41","e4u22-q44"],
  cpBank:[
   {id:"e4u22-cp01", lesson:"e4u22-l1", level:1, q:"Amir, who arrived two years ago, joins a neighborhood gardening club whose members were mostly born locally. In Ager and Strang’s framework, what kind of social connection is this?", options:[
     {t:"A bond", why:"Bonds are connections within one’s own community. The gardening club connects Amir with people from other groups."},
     {t:"A bridge", ok:true, why:"Bridges are connections with other groups, such as long-settled local residents."},
     {t:"A link", why:"Links are connections with institutions, such as local government or services. A gardening club of neighbors is a social group."},
     {t:"A foundation", why:"In the framework, the foundation level is rights and citizenship. A club membership is a social connection."}]},
   {id:"e4u22-cp02", lesson:"e4u22-l2", level:1, q:"Lan keeps her heritage language, food and friendships, but avoids contact with the wider society where she lives. Which of Berry’s strategies fits best?", options:[
     {t:"Integration", why:"Integration means keeping heritage culture and also taking part in the wider society. Lan avoids the wider society."},
     {t:"Assimilation", why:"Assimilation means giving up heritage culture to join the wider society. Lan does the opposite."},
     {t:"Marginalization", why:"Marginalization means little connection to either culture. Lan keeps her heritage culture strongly."},
     {t:"Separation", ok:true, why:"Keeping heritage culture while avoiding the wider society is separation. Berry notes that discrimination can push people toward it."}]},
   {id:"e4u22-cp03", lesson:"e4u22-l11", level:1, q:"After ten years abroad, Kwesi returns to his home village and tries to introduce farming methods he learned there. Many neighbors resist the changes. Which of Cerase’s types of return fits best?", options:[
     {t:"Return of innovation", ok:true, why:"Cerase described returnees who try to bring new ideas and skills, and often meet resistance, as the return of innovation."},
     {t:"Return of failure", why:"Return of failure describes people who never settled abroad. Kwesi stayed ten years and came back with new skills."},
     {t:"Return of conservatism", why:"Returnees of conservatism fit back into old ways, for example buying land and living as before. Kwesi is trying to change things."},
     {t:"Return of retirement", why:"Return of retirement is going home at the end of a working life. Kwesi is actively trying to change how the village farms."}]},
   {id:"e4u22-cp04", lesson:"e4u22-l6", level:2, q:"A city funds mixed neighborhood projects that bring residents of different backgrounds together around shared civic goals, with equal participation by all. Which model does this fit best?", options:[
     {t:"Assimilation", why:"Assimilation expects newcomers to give up their own ways and become like the majority. This policy builds exchange between groups."},
     {t:"Civic integration", why:"Civic integration requires newcomers to take courses or pass tests. This policy is about interaction among all residents."},
     {t:"Interculturalism", ok:true, why:"Interculturalism stresses contact and exchange between groups within a shared civic core, with equal rights and a voice for all."},
     {t:"Multiculturalism", why:"That model gives public support to each group’s own culture, for example by paying for its clubs. This plan is about mixing and shared goals."}]},
   {id:"e4u22-cp05", lesson:"e4u22-l8", level:2, q:"Yuki was born in a country that passes citizenship mainly through parents. Her parents migrated there before she was born, and she has never lived anywhere else. Which statement is accurate?", options:[
     {t:"She is first generation, because her family migrated", why:"The first generation are the people who migrated themselves, her parents. Yuki was born in the country."},
     {t:"She is 1.5 generation, because her parents are migrants", why:"The 1.5 generation were born abroad and arrived as children. Yuki was born in the country."},
     {t:"She is second generation, and may lack citizenship where she was born", ok:true, why:"She was born to migrant parents, so she is second generation. Under a jus sanguinis system, she may not get citizenship by birth there."},
     {t:"She is a citizen there, because everyone born in a country is its citizen", why:"Only countries with birthright citizenship (jus soli) give citizenship to children born there. This country passes it mainly through parents."}]},
   {id:"e4u22-cp06", lesson:"e4u22-l9", level:2, q:"A study of a town’s social life counts only activities inside the country. It ignores residents’ daily calls, money transfers and family obligations with relatives abroad. Which problem does this show?", options:[
     {t:"Methodological nationalism", ok:true, why:"Wimmer and Glick Schiller named the habit of treating the nation-state as the natural container of social life, so research assumes societies stop at borders."},
     {t:"Superdiversity among residents", why:"That idea is about the many ways residents differ. The problem here is that the study leaves out ties across borders."},
     {t:"Selective acculturation", why:"Selective acculturation is the second generation learning new ways while keeping key parts of their parents’ culture. It isn’t a research flaw."},
     {t:"Acculturative stress", why:"Acculturative stress is the strain of adapting to a new culture. It isn’t a flaw in how a study is designed."}]},
   {id:"e4u22-cp07", lesson:"e4u22-l10", level:2, q:"Researchers find that a government’s embassy photographs and threatens its critics who live abroad. What do researchers call this?", options:[
     {t:"Diaspora engagement by the state", why:"Diaspora engagement is states reaching out to emigrants, through ministries, voting from abroad or diaspora bonds. Threatening critics is a different practice."},
     {t:"A social remittance", why:"Social remittances are ideas, practices and connections that migrants send home. This is pressure from a state on people abroad."},
     {t:"A diaspora bond", why:"A diaspora bond is a way for states to borrow money from emigrants. It has nothing to do with threatening critics."},
     {t:"Transnational repression", ok:true, why:"Researchers have documented cases of governments watching or threatening critics who live abroad. They call this transnational repression."}]},
   {id:"e4u22-cp08", lesson:"e4u22-l5", level:2, q:"A town wants to reduce prejudice between long-term residents and newcomers. Which program fits Allport’s contact hypothesis best?", options:[
     {t:"A public lecture about newcomers’ home countries, with no chance to meet them", why:"Information can help, but the contact hypothesis is about meeting. Here residents and newcomers never interact."},
     {t:"Mixed teams with equal roles on a shared project, backed by the council", ok:true, why:"Allport proposed that contact reduces prejudice when people meet as equals, with shared goals and support from institutions."},
     {t:"A contest in which residents’ and newcomers’ teams compete for one prize", why:"Competing for one prize sets the groups against each other. The hypothesis calls for shared goals, not rival ones."},
     {t:"An event where residents watch newcomers perform, without talking", why:"Watching from a distance isn’t contact as equals, and there is no shared goal."}]},
   {id:"e4u22-cp09", lesson:"e4u22-l2", level:3, q:"A government says integration is “a two-way process”. But its schools punish students for speaking heritage languages, and employers routinely ignore foreign qualifications. What does Berry’s work suggest about this situation?", options:[
     {t:"Because the policy says “two-way”, all newcomers will integrate", why:"Words in a policy don’t decide outcomes. What institutions actually do shapes which options are open."},
     {t:"Newcomers who end up marginalized have freely chosen to reject both cultures", why:"People rarely choose to belong nowhere. Often the wider society causes it, by shutting people out and treating them unfairly."},
     {t:"Berry’s “integration” is the same thing as government policy, so the policy’s wording settles it", why:"Berry’s integration is a psychological strategy of individuals or groups. It is related to, but not the same as, a government’s integration policy."},
     {t:"In practice the society demands assimilation. Newcomers cannot freely choose integration, and some may be pushed to the margins", ok:true, why:"Berry argued that people can only choose integration if the wider society lets them keep their heritage while taking part. Two-way rhetoric doesn’t help if practice is one-way."}]},
   {id:"e4u22-cp10", lesson:"e4u22-l11", level:3, q:"Adaeze works as a surgeon in London for twelve years, then opens a hospital in Lagos. She still teaches in London twice a year and runs projects with colleagues in both cities. Which ideas fit best?", options:[
     {t:"A return of failure, as neoclassical theory would read it", why:"She succeeded abroad and went home to build a hospital. Neoclassical theory reads return as failure, but this case shows return as part of ongoing ties."},
     {t:"Cerase’s return of conservatism", why:"Returnees of conservatism fit back into old ways. She brings new skills, contacts and capital."},
     {t:"Brain circulation within a transnational social field, where return isn’t final", ok:true, why:"Like the engineers Saxenian followed, she carries skills and contacts between places (brain circulation, Unit 20). Transnational approaches see such return as part of ongoing cross-border ties that may not be final."},
     {t:"Methodological nationalism, because she belongs to one country", why:"Methodological nationalism is a research flaw, not a description of a person. Her life clearly spans two places."}]},
   {id:"e4u22-cp11", lesson:"e4u22-l5", level:3, q:"A news story describes “the migrants” from one country as a single mass who all think and act alike. Which pair of ideas from this unit best exposes the problem?", options:[
     {t:"Othering, and superdiversity", ok:true, why:"Othering describes a group as one mass, not individuals. Superdiversity shows that people from one country differ by language, religion, legal status, skills, age and time since arrival."},
     {t:"Methodological nationalism, and diaspora bonds", why:"Methodological nationalism is about research that assumes societies stop at borders. Diaspora bonds are a funding tool. Neither explains the stereotyping here."},
     {t:"Selective acculturation, and the contact hypothesis", why:"These describe how the second generation combines cultures and how contact can reduce prejudice. They don’t name the flaw in the story."},
     {t:"Transnational repression, and resettlement", why:"Neither idea is about how news describes a group of people."}]},
   {id:"e4u22-cp12", lesson:"e4u22-l13", level:3, q:"A student plans to study a diaspora community. She will recruit participants only through the government’s diaspora office and will record each person’s legal status. What are the main concerns?", options:[
     {t:"There are none, because a government office is a neutral source", why:"A government office is a gatekeeper with its own purposes. Its idea of “the diaspora” is a claim, and it may create pressure to take part."},
     {t:"The office may define “the diaspora” in its own way and pressure people, and recording legal status could cause harm unless it is essential", ok:true, why:"Brubaker warns that diaspora is often a claim made by states, which may leave people out. Gatekeepers can undermine voluntary consent, and status data should be collected only if essential and protected."},
     {t:"The only problem is that the sample will be too small", why:"Sample size matters less here than who controls access, who is left out and what harm the data could cause."},
     {t:"Recording legal status is always required in migration research", why:"Researchers should not ask about legal status unless it is essential to the question and protected. Collect only what you need."}]}
  ],
  codex:[
   {id:"integration-models", title:"Models of integration", aka:["incorporation","assimilation vs integration","multiculturalism","interculturalism","civic integration"], tags:["migration","integration"],
    summary:"The different answers societies give to “who adapts to whom?”: assimilation, two-way integration, multiculturalism, interculturalism and civic integration, and the debates about each.",
    levels:{
     starter:[
      "When people move to a new country or city, both they and the place they join change. **Models of integration** are the different answers societies give to the question: who is expected to adapt, how much, and in what?",
      {list:[
        "**Assimilation**: newcomers are expected to become like the majority.",
        "**Integration** as a two-way process: newcomers and the receiving society both adjust.",
        "**Multiculturalism**: the state publicly recognizes and supports different cultures, with equal rights for all.",
        "**Interculturalism**: the stress is on contact and exchange between groups around a shared civic core."
      ]},
      "Real countries mix these, and change their mix over time. Canada was the first country to adopt multiculturalism as official policy, in 1971.",
      {key:"Every model answers “who adapts to whom?” differently. None exists in pure form."}
     ],
     builder:[
      "**Assimilation** was the classic expectation in early 20th-century sociology and in many states’ policies, sometimes imposed by force. Richard Alba and Victor Nee (2003) recast it as the fading of an ethnic difference that affects life chances, with the mainstream itself changing.",
      "**Integration** is now the most common policy word. The EU’s Common Basic Principles (2004) call it “a dynamic, two-way process of mutual accommodation by all immigrants and residents”. Ager and Strang’s framework (2008) breaks it into ten domains at four levels: markers and means (employment, housing, education, health), social connections (bonds, bridges, links), facilitators (language and cultural knowledge, safety and stability) and a foundation of rights and citizenship.",
      "**Multiculturalism** became official in Canada in 1971 and law in the Canadian Multiculturalism Act of 1988; Australia adopted multicultural policies from the 1970s. Typical measures include support for community organizations, heritage languages, multilingual media, anti-discrimination law and religious exemptions.",
      "**Interculturalism** was promoted by the Council of Europe’s 2008 *White Paper on Intercultural Dialogue*; its Intercultural Cities program rests on equality, diversity and interaction between groups, and its later guidance adds active citizenship and participation. Quebec’s 2008 Bouchard–Taylor commission recommended it, with French as the common public language.",
      "**Civic integration** (language and civic courses or tests for residence or citizenship) spread in Europe from the late 1990s, for example in the Netherlands and Germany. France is often described as following a republican model of equal individual citizenship without official recognition of ethnic groups."
     ],
     pro:[
      "The debates are as important as the models. Critics of multiculturalism argued that it could encourage separate communities (the UK’s 2001 Cantle review spoke of “parallel lives”) or leave individuals under pressure from community leaders. In 2010–2011 the leaders of Germany, the United Kingdom and France each declared that multiculturalism, or a version of it, had failed. Keith Banting and Will Kymlicka’s Multiculturalism Policy Index nonetheless suggested that in most Western democracies multicultural policies largely held steady or grew between 1980 and 2010, with a few exceptions, most notably the Netherlands, and that civic integration was often layered on top of multicultural programs; Christian Joppke and others read the same period as a turn toward civic integration.",
      "Whether interculturalism differs in substance from multiculturalism is disputed: Nasar Meer and Tariq Modood (2012) argued that the differences are often overstated. Willem Schinkel (2018) criticized “integration” discourse for treating migrants and their descendants as permanently on probation and imagining society as a finished whole; Sarah Spencer’s chapter in *Introduction to Migration Studies* reviews these critiques.",
      "Measurement distinguishes **policies** (indexes such as MIPEX), **outcomes** (OECD and EU indicators of employment, income, education, housing and health) and **subjective belonging**. They often diverge, and local implementation matters, which is why research increasingly studies cities.",
      "The classic models presume settlement. They fit poorly where most migration is temporary and routes to citizenship are very limited, as in several Gulf states, and they need adapting for internal migrants (for example under China’s household registration system) and for refugees, where local integration is one of the durable solutions (Uganda and Colombia’s 2021 temporary protection status for Venezuelans are frequently cited cases)."
     ]
    },
    related:["acculturation","segmented-assimilation","second-generation","migration-narratives","intergroup-relations","citizenship"],
    read:[{book:"imis", where:"Chapter 14 “The Contested Concept of ‘Integration’” and Chapter 21 “The Governance of Migration-Related Diversity”"},{book:"soc", where:"Chapter 11, Section 11.4 “Intergroup Relationships”"}],
    sources:[{t:"Spencer, “The Contested Concept of ‘Integration’”, in Scholten (ed.), Introduction to Migration Studies, 2022, Chapter 14 (open access, DOI)", url:"https://doi.org/10.1007/978-3-030-92377-8_14"},{t:"Canadian Multiculturalism Act (1988), Justice Laws Website, Government of Canada", url:"https://laws-lois.justice.gc.ca/eng/acts/c-18.7/page-1.html"},{t:"Council of Europe: Intercultural Cities program, About", url:"https://www.coe.int/en/web/interculturalcities/about"}],
    checked:"2026-11"},

   {id:"acculturation", title:"Acculturation and Berry’s strategies", aka:["Berry’s model","integration, assimilation, separation, marginalization","biculturalism"], tags:["migration","integration","psychology"],
    summary:"The changes that follow continuous contact between cultures, and Berry’s four strategies for combining a heritage culture with the wider society.",
    levels:{
     starter:[
      "**Acculturation** is the change that happens when people from different cultures live in continuous contact. It can change newcomers, the society around them, or both: new words, foods, habits, values and identities.",
      "The psychologist John Berry suggested that people face two questions: do I keep my heritage culture? and do I take part in the wider society? The answers give four strategies:",
      {table:[["Keep heritage culture?","Take part in wider society: yes","Take part in wider society: no"],["Yes","Integration","Separation"],["No","Assimilation","Marginalization"]]},
      "People don’t choose freely. If the wider society discriminates or demands assimilation, some options close. And people may combine cultures differently at home, at work and with friends.",
      "For example, a family may keep its language and religion at home while children pick up new slang, sports and music at school, and the neighborhood’s stores start selling the family’s favorite foods.",
      {key:"Acculturation is two-sided, and the options open to newcomers depend on how the wider society treats them."}
     ],
     builder:[
      "The classic definition comes from Robert Redfield, Ralph Linton and Melville Herskovits (1936): the phenomena that result when groups with different cultures come into continuous first-hand contact, with changes in the original cultural patterns of either or both groups.",
      "John W. Berry’s article “Immigration, Acculturation, and Adaptation” (*Applied Psychology*, 1997) set out the four strategies above. Berry paired them with the **wider society’s strategies**: when it expects assimilation, a *melting pot*; when it enforces separation, *segregation*; when it marginalizes, *exclusion*; and when it accepts both heritage and participation, *multiculturalism*.",
      "Research often links the integration strategy (biculturalism) with better adjustment. The International Comparative Study of Ethnocultural Youth, reported by Berry, Phinney, Sam and Vedder (2006) and covering 13 countries, found an integration profile linked with the best psychological and social adaptation and a diffuse profile with the poorest. A 2013 meta-analysis by Nguyen and Benet-Martínez found biculturalism positively related to adjustment.",
      "Use the model as a question about a situation, not a label for a person. Ask which strategy fits which area of life, and what in the wider society opens or closes each option. Berry’s “integration” is a psychological strategy; don’t confuse it with a government’s integration policy.",
      "Acculturation can also be stressful. Researchers speak of **acculturative stress**: the strain of learning new rules, losing familiar support and facing prejudice. Social support, language learning and a welcoming environment tend to ease it."
     ],
     pro:[
      "Critiques cluster around measurement and assumptions. Floyd Rudmin (2003) argued that the fourfold scheme is hard to measure cleanly, that items asking about two cultures at once confuse respondents, and that evidence for the benefits of integration was weaker than often claimed. Others note that acculturation orientations are **domain-specific** (they can differ between private and public life), change over time and differ between generations in one family.",
      "The model treats “heritage” and “wider” cultures as two stable poles, while many people, especially young people in diverse cities, build hybrid or multiple identities and belong to several minorities at once. Power is also central: the larger society’s attitudes and policies, and [[discrimination]], shape which strategies are feasible. Marginalization in particular is rarely chosen.",
      "Acculturation research is mainly psychological; sociologists studying the same processes tend to speak of assimilation, integration and incorporation, and to emphasize structures (labor markets, schools, law). Reading across both literatures helps: Berry’s grid captures orientations, while segmented assimilation and integration frameworks capture opportunities and constraints.",
      "Acculturation also reaches the receiving society: the spread of foods, words, music and festivals, and changes in institutions, are acculturation in the wider society, a reminder of the 1936 phrase “either or both groups”. Studies of the majority’s own acculturation expectations, what locals want newcomers to do, show that mismatches between what migrants prefer and what the majority expects are linked with more conflict."
     ]
    },
    related:["integration-models","segmented-assimilation","second-generation","socialization","prejudice-discrimination"],
    read:[{book:"imis", where:"Chapter 14 “The Contested Concept of ‘Integration’”"}],
    sources:[{t:"Berry, “Immigration, Acculturation, and Adaptation”, Applied Psychology 46(1), 1997 (DOI)", url:"https://doi.org/10.1111/j.1464-0597.1997.tb01087.x"},{t:"Ager and Strang, “Understanding Integration: A Conceptual Framework”, Journal of Refugee Studies 21(2), 2008 (DOI)", url:"https://doi.org/10.1093/jrs/fen016"}],
    checked:"2026-11"},

   {id:"segmented-assimilation", title:"Segmented assimilation", aka:["Portes and Zhou","downward assimilation","selective acculturation","new second generation"], tags:["migration","integration","second generation"],
    summary:"Portes and Zhou’s 1993 theory that children of immigrants assimilate into different segments of society, along upward, downward or community-supported upward paths, depending on conditions.",
    levels:{
     starter:[
      "**Segmented assimilation** is a theory about the children of immigrants. The older idea said each generation would move steadily up and blend in. In 1993 the sociologists Alejandro Portes and Min Zhou argued that, in the United States, children of immigrants were following different paths:",
      {ol:["Upward, into the middle-class mainstream.","Downward, into persistent poverty and exclusion.","Upward while deliberately keeping the parents’ community ties and values."]},
      "Which path is more likely depends on conditions: parents’ education and money, legal status, how the government and the wider society receive the family (including [[racism]]), the local schools and jobs, and the strength of the co-ethnic community.",
      "The theory was built on research in US cities in the 1990s, but researchers in Europe and elsewhere now test whether its ideas travel.",
      {key:"The theory explains different outcomes by conditions and reception, not by any group’s character."}
     ],
     builder:[
      "Portes and Zhou’s article “The New Second Generation: Segmented Assimilation and Its Variants” appeared in the *Annals of the American Academy of Political and Social Science* (vol. 530, 1993). It responded to post-1965 immigration to the United States, when the children of new arrivals faced a changing economy with fewer secure middle-income jobs.",
      "Its central concept is the **mode of incorporation**: government policy toward a group (welcoming, neutral or hostile), the wider society’s reception, and the co-ethnic community. Together with parents’ human capital and family structure, it shapes the resources and obstacles young people meet.",
      "For the third path, Portes and Zhou drew on research by Margaret Gibson on Punjabi Sikh students in a Californian farming town, who did well at school while their parents encouraged them to keep community ties.",
      "In *Legacies* (2001), drawing on the Children of Immigrants Longitudinal Study in Miami and San Diego, Portes and Rubén Rumbaut named the third path **selective acculturation**: learning the new language and ways while keeping key parts of the parents’ language and culture, supported by the community. They argued that it tended to go with better school outcomes and less conflict between parents and children.",
      "Read the theory as a set of conditions to check, not a prediction for any individual: the same family can see one child follow one path and a sibling another."
     ],
     pro:[
      "The theory remains influential and contested. Richard Alba and Victor Nee (2003) argued that most of the new second generation was moving upward and that a reformulated assimilation theory fits much of the evidence. Herbert Gans had earlier (1992) raised the possibility of “second-generation decline”; subsequent evidence is mixed and varies by group, place and period.",
      "Critics argue that “downward assimilation” language risks pathologizing minority youth cultures and poor neighborhoods. Defenders note that the theory locates causes in structures, discrimination and reception, not in young people.",
      "Testing the theory outside the United States has stressed **institutional context**. The TIES project (The Integration of the European Second Generation), led by Maurice Crul and colleagues, compared second-generation young adults of the same origins, such as Turkish background, across European cities and found large cross-national differences linked to features such as early school tracking. That suggests that the “segments” are produced by national and local institutions as much as by group characteristics.",
      "Methodologically, the theory depends on long-term panel data and careful comparison of generations; cross-sectional snapshots can confuse generational change with differences between arrival cohorts. Legal status has become a central variable in later work: children growing up with undocumented parents, or without secure status themselves, face blocked paths that the original 1993 article did not foreground."
     ]
    },
    related:["second-generation","acculturation","integration-models","social-mobility","race-ethnicity"],
    read:[{book:"imis", where:"Chapter 14 “The Contested Concept of ‘Integration’” and Chapter 17 “Locating Race in Migration and Diversity Studies”"}],
    sources:[{t:"Portes and Zhou, “The New Second Generation: Segmented Assimilation and Its Variants”, Annals AAPSS 530, 1993 (DOI)", url:"https://doi.org/10.1177/0002716293530001006"},{t:"Aquino, Kathiravelu and Mitchell, “Locating Race in Migration and Diversity Studies”, in Introduction to Migration Studies, 2022, Chapter 17 (DOI)", url:"https://doi.org/10.1007/978-3-030-92377-8_17"}],
    checked:"2026-11"},

   {id:"second-generation", title:"The second generation", aka:["children of immigrants","1.5 generation","third generation","generations"], tags:["migration","integration","second generation"],
    summary:"People born in a country to parents who migrated there, and the related 1.5 and third generations: why researchers study them, and why the labels need care.",
    levels:{
     starter:[
      "Researchers count generations from the people who moved:",
      {table:[["Label","Usually means"],["First generation","People who migrated themselves"],["1.5 generation","Born abroad, arrived as children"],["Second generation","Born in the country to immigrant parents"],["Third generation","Grandchildren of immigrants, with locally born parents"]]},
      "The second generation matters because long-term integration shows most clearly in children: their schooling, jobs, friendships and sense of belonging.",
      "The labels need care. Most second-generation people have never migrated, and many don’t want to be called migrants. Countries also count them in different ways.",
      "Second-generation people often grow up bilingual, move between family traditions and the wider society, and may act as interpreters and guides for their parents. Their experiences vary hugely with their parents’ resources, legal status, neighborhood and the welcome their families receive.",
      {key:"“Second generation” describes the parents’ history, not the person’s own move."}
     ],
     builder:[
      "The term **1.5 generation** was popularized by the sociologist Rubén Rumbaut, who also distinguished children who arrived very young (and grew up much like the second generation) from those who arrived as teenagers (with more of their schooling abroad).",
      "Definitions differ between data sources. Some classify people by parents’ country of birth, some by nationality, some by self-identified ethnicity. Comparisons across countries must check definitions first ({{measuring-migration}}).",
      "**Citizenship law** shapes the second generation’s position. Under [[jus-soli]] children born in the country are usually citizens at birth; under [[jus-sanguinis]] they may grow up as foreign nationals, needing [[naturalisation]]. In several Gulf states, children born to foreign workers don’t acquire local nationality by birth.",
      "Two influential research traditions follow this group: **segmented assimilation** in the United States ({{segmented-assimilation}}), based on long-term surveys such as the Children of Immigrants Longitudinal Study; and European comparisons such as the TIES project, which found that the same origin group can have very different outcomes in different countries’ institutions.",
      "Researchers also study the second generation’s identities (many hold more than one), languages (heritage languages often fade by the third generation, though not always) and political participation."
     ],
     pro:[
      "Studying generations raises method problems. Comparing today’s second generation with today’s first confuses generational change with differences between arrival cohorts; tracking families over time (panel data) or comparing parents with their own children is stronger. Ethnic attrition, when people of mixed or distant origin stop identifying with a group, can make later generations look less successful or more successful than they are, depending on who keeps identifying.",
      "Outcomes vary by origin group, gender, legal status of parents, neighborhood and local labor market. Early school tracking, access to preschool, apprenticeship systems and [[discrimination]] in hiring are recurring explanations in European research; field experiments sending matched job applications with different names have documented hiring discrimination against children of immigrants in many countries.",
      "Identity research shows that many second-generation people hold hyphenated or multiple identities, and may feel more strongly “from” their parents’ country when they face exclusion. Transnational ties also continue: some take part in parents’ hometown associations, visit regularly or later move to the parents’ country, a form of “return” to a place they never lived ({{return-migration}}).",
      "Language matters: “second-generation migrant” is a contradiction in terms for someone who never moved, and terms such as “people with a migration background” are themselves debated."
     ]
    },
    related:["segmented-assimilation","acculturation","integration-models","return-migration","citizenship"],
    read:[{book:"imis", where:"Chapter 14 “The Contested Concept of ‘Integration’”"}],
    sources:[{t:"Portes and Zhou, “The New Second Generation: Segmented Assimilation and Its Variants”, Annals AAPSS 530, 1993 (DOI)", url:"https://doi.org/10.1177/0002716293530001006"},{t:"Džankić and Vink, “Citizenship & Migration”, in Introduction to Migration Studies, 2022, Chapter 22 (DOI)", url:"https://doi.org/10.1007/978-3-030-92377-8_22"}],
    checked:"2026-11"},

   {id:"transnationalism", title:"Transnationalism and social remittances", aka:["transnational social field","transmigrants","social remittances","methodological nationalism","superdiversity"], tags:["migration","transnationalism"],
    summary:"How migrants build social fields that link places of origin and settlement, the ideas and practices that travel through them, and the critiques of the approach.",
    levels:{
     starter:[
      "Many migrants don’t simply leave one country and join another. They **live across places at once**: sending money, calling family, voting from abroad, sending children to visit grandparents, joining churches or associations linked to home. Researchers call this **transnationalism**.",
      "The people and ties involved form a **transnational social field**. Relatives who never move are part of it too: a grandmother who receives calls and money and sends back advice and food.",
      "Money is the most visible flow, but ideas travel too. The sociologist Peggy Levitt called these **social remittances**: ideas, practices, identities and connections that migrants carry back, for example new expectations about how a clinic should work or how families share housework.",
      {key:"Transnationalism asks how people build lives that span borders, instead of assuming societies stop at the border."}
     ],
     builder:[
      "Nina Glick Schiller, Linda Basch and Cristina Szanton Blanc launched the approach in the volume *Toward a Transnational Perspective on Migration* (Annals of the New York Academy of Sciences, vol. 645, 1992). Their opening chapter defined transnationalism as “the processes by which immigrants build social fields that link together their country of origin and their country of settlement”, and called such migrants **transmigrants**. *Nations Unbound* (1994) developed the argument with research among Haitian, English-speaking Caribbean and Filipino migrants in New York.",
      "Ties are often grouped as **economic** (remittances, investment, trade), **political** (voting abroad, campaigns, hometown associations) and **social and cultural** (communication, rituals, religion, media, care).",
      "Peggy Levitt’s 1998 article in *International Migration Review* defined social remittances as “the ideas, behaviors, identities, and social capital” flowing from receiving- to sending-country communities, based on research linking a Dominican village and Boston. She distinguished **normative structures**, **systems of practice** and **social capital**. With Deepak Lamba-Nieves (2011) she later stressed that social remittances circulate in both directions and change in transit.",
      "Examples span every region: Mexican hometown associations; Senegalese Mouride trading networks; Kerala households linked to the Gulf; Tongan and Samoan churches linking the Pacific with New Zealand and Australia; and “translocal” ties between Chinese cities and villages."
     ],
     pro:[
      "Critiques sharpened the concept. Portes, Guarnizo and Landolt (1999) proposed limiting “transnational” to regular, sustained activities, and later surveys found regular transnational political engagement among a minority of migrants, with occasional ties more widespread. Nancy Foner (1997) showed that New York immigrants around 1900 also sent remittances, returned and engaged in homeland politics: the novelty lies more in speed, cost and scale.",
      "Andreas Wimmer and Nina Glick Schiller (2002) criticized **methodological nationalism**: taking the nation-state as the natural unit of analysis, ignoring cross-border processes and equating society with the national container. The critique influenced research design, encouraging multi-sited fieldwork and data that follow people rather than territories.",
      "On the relation with integration, research suggests no simple trade-off. Marta Bivand Erdal and Ceri Oeppen (2013) described interactions that can be additive, mutually reinforcing or in tension. Transnational activity also depends on resources and rights: secure legal status and money make visits possible; irregular status can freeze ties for years.",
      "Steven Vertovec’s **superdiversity** (*Ethnic and Racial Studies*, 2007) belongs to the same rethinking: diversity understood as the interplay of country of origin, migration channel, legal status, rights, skills, age, gender, time since arrival and locality, rather than by ethnicity alone. Critics call the term vague, potentially celebratory in ways that obscure racism and inequality, and centered on cities of the Global North, when many cities elsewhere have long been highly diverse."
     ]
    },
    related:["diaspora","return-migration","remittances","migration-networks","integration-models"],
    read:[{book:"imis", where:"Chapter 15 “Transnationalism”"},{book:"imis", where:"Chapter 16 “Cities of Migration”"}],
    sources:[{t:"Glick Schiller, Basch and Blanc-Szanton, “Transnationalism: A New Analytic Framework for Understanding Migration”, Annals of the New York Academy of Sciences 645, 1992 (DOI)", url:"https://doi.org/10.1111/j.1749-6632.1992.tb33484.x"},{t:"Levitt, “Social Remittances: Migration Driven Local-Level Forms of Cultural Diffusion”, International Migration Review 32(4), 1998 (DOI)", url:"https://doi.org/10.1177/019791839803200404"},{t:"Vertovec, “Super-diversity and its implications”, Ethnic and Racial Studies 30(6), 2007 (DOI)", url:"https://doi.org/10.1080/01419870701599465"}],
    checked:"2026-11"},

   {id:"diaspora", title:"Diaspora", aka:["diasporas","Safran’s criteria","Cohen’s types","diaspora engagement","diaspora bonds"], tags:["migration","diaspora"],
    summary:"Communities dispersed across borders who keep an orientation to a homeland and a lasting distinct identity; also a claim made by people, leaders and states.",
    levels:{
     starter:[
      "A **diaspora** is a community of people living outside an ancestral homeland, often in several countries, who keep a sense of connection to that homeland and to each other over a long time. The word comes from Greek for “scattering”, as in sowing seeds.",
      "Classic examples are the Jewish, Armenian, Greek and African diasporas. Today the word is used much more widely: Indian, Chinese, Filipino, Irish, Lebanese, Somali, Tongan and many more.",
      "Not everyone with roots abroad feels part of a diaspora. Some people feel deeply connected; others feel simply at home where they live.",
      "Many origin countries now reach out to their diasporas, with offices, voting from abroad, dual citizenship, investment schemes and cultural programs.",
      {key:"A diaspora is about lasting ties across borders to a homeland and to each other, and it is also a label people choose, or don’t."}
     ],
     builder:[
      "Three definitions shape the field. **William Safran** (1991, in the first issue of *Diaspora*) listed features such as dispersal from a center to two or more regions; a collective memory or myth of the homeland; a feeling of not being fully accepted; the homeland as an ideal place of eventual return; commitment to the homeland’s maintenance or restoration; and a continuing relationship with it.",
      "**Robin Cohen** (*Global Diasporas*, 1997; later editions) argued that dispersal could also be for work, trade or empire, and described ideal types: **victim** (Jewish, African, Armenian), **labor** (Indian indentured workers), **imperial** (British), **trade** (Chinese, Lebanese) and, in the second edition (2008), **deterritorialized** (for example Caribbean peoples).",
      "**Rogers Brubaker** (“The ‘diaspora’ diaspora”, 2005) found three core elements in most definitions (**dispersion**, **homeland orientation** and **boundary maintenance**) and urged treating diaspora as a stance or claim rather than a bounded group.",
      "**Diaspora engagement** by origin states includes institutions such as the Philippines’ Commission on Filipinos Overseas (1980) and Mexico’s Institute for Mexicans Abroad (2003); India’s Pravasi Bharatiya Divas (first held 2003) and Overseas Citizenship of India; diaspora bonds (Israel since 1951; India in 1991, 1998 and 2000); [[dual-citizenship]] and external voting. The African Union invites the diaspora into its work as Africa’s “sixth region”."
     ],
     pro:[
      "Safran’s list was criticized for taking the Jewish experience as the ideal type and for the “return” criterion, which many groups don’t share; Cohen’s and Brubaker’s work responded to that. Brubaker warned against **groupism**: treating “the diaspora” as a unitary actor, when in practice community leaders, organizations and governments make diaspora claims, often to mobilize loyalty, money or votes, and many people of the same origin don’t share them.",
      "Alan Gamlen (*International Migration Review*, 2014) showed that diaspora institutions had become common worldwide and argued that national-interest explanations alone can’t account for their spread, pointing to emerging global governance of migration. Motives range from protecting emigrants’ rights to attracting remittances, investment and skills, to cultivating political support.",
      "Engagement has a darker side: researchers and human rights organizations have documented **transnational repression**, in which governments monitor, threaten or harass critics abroad. Diasporas also act on their own: funding disaster relief, development projects, political movements and, in conflicts, both armed groups and peacebuilding; Smith and Stares’s volume *Diasporas in Conflict: Peace-Makers or Peace-Wreckers?* (UN University Press, 2007) framed the debate.",
      "Analytically, “diaspora” overlaps with transnationalism but stresses long-term identity and homeland orientation, often across generations, while transnationalism stresses everyday cross-border ties, which may be short-lived."
     ]
    },
    related:["transnationalism","return-migration","remittances","citizenship","the-state"],
    read:[{book:"imis", where:"Chapter 15 “Transnationalism”"},{book:"imis", where:"Chapter 19 “Migration and Development”"}],
    sources:[{t:"Safran, “Diasporas in Modern Societies: Myths of Homeland and Return”, Diaspora 1(1), 1991 (DOI)", url:"https://doi.org/10.1353/dsp.1991.0004"},{t:"Brubaker, “The ‘diaspora’ diaspora”, Ethnic and Racial Studies 28(1), 2005 (DOI)", url:"https://doi.org/10.1080/0141987042000289997"},{t:"Gamlen, “Diaspora Institutions and Diaspora Governance”, International Migration Review 48(S1), 2014 (DOI)", url:"https://doi.org/10.1111/imre.12136"}],
    checked:"2026-11"},

   {id:"return-migration", title:"Return migration", aka:["return","returnees","reintegration","Cerase’s types","assisted voluntary return"], tags:["migration","return"],
    summary:"Movement back to a country or place of origin after time abroad: its forms, the theories that give it different meanings, and the challenges of reintegration.",
    levels:{
     starter:[
      "**Return migration** means moving back to your country, or place, of origin after spending a significant time elsewhere. It is common, and it takes many forms: retiring back home, coming back after studies, returning after saving enough, being sent back against one’s will, or refugees going home when it is safe.",
      "Return isn’t always the end of the story. Many people go back and forth (circular migration), and some return and then leave again.",
      "Return can be hard. Savings run out, qualifications earned abroad may not be recognized, family and friends have changed, and children raised abroad may not feel at home in their parents’ country.",
      {key:"Return has many forms and meanings: a failure, a planned success, a new beginning, or one step in a life that spans places."}
     ],
     builder:[
      "Jean-Pierre Cassarino (2004) compared how theories understand return. **Neoclassical** economics tends to see it as the result of a failed migration (expected earnings didn’t materialize). The **new economics of labor migration** sees it as a planned success after reaching a savings or family target. **Structural** approaches stress conditions at home that decide whether returnees can use what they bring. **Transnational** and **network** approaches see return as part of ongoing ties.",
      "Francesco Cerase’s 1974 study of Italians returning from the United States proposed four types:",
      {table:[["Type","Meaning"],["Return of failure","Couldn’t settle or find work abroad"],["Return of conservatism","Saved to buy land or a house and fit back into old ways"],["Return of innovation","Brings new ideas and skills, often meeting resistance"],["Return of retirement","Returns at the end of working life"]]},
      "Forms of return differ in choice: **voluntary**; **assisted voluntary return and reintegration** programs run by IOM and governments; **forced** return (deportation); and refugees’ **voluntary repatriation**, one of the three [[durable-solutions]]. Skilled return can bring [[brain-gain]]: AnnaLee Saxenian’s *The New Argonauts* (2006) traced engineers linking Silicon Valley with Taiwan, Israel, China and India.",
      "Reintegration is the process of settling back in: finding work, housing and social ties, and sometimes overcoming stigma. Support programs may offer counseling, training or small business grants, with mixed evidence on how much they help."
     ],
     pro:[
      "Defining return is harder than it looks. Statistics often miss it, because many countries record departures poorly and returning citizens may not be counted as migrants at all ({{measuring-migration}}). “Return” is also used for descendants moving to an ancestral homeland they have never lived in, sometimes under special laws such as Israel’s Law of Return (1950) or Germany’s admission of ethnic German resettlers from the former Soviet Union; researchers call this ethnic or ancestral return migration.",
      "Reintegration has economic, social and psychosocial dimensions. Research on forced returnees highlights debt, stigma, lost networks and sometimes danger, and questions whether short reintegration packages can make return “sustainable”. Gender matters too: women returning from domestic work abroad may face different expectations than men returning from construction work.",
      "Return is entangled with policy. Destination states promote return to reduce irregular stays; origin states may court skilled returnees with tax breaks and recognition schemes, as with China’s programs for returnees, nicknamed *haigui* (“sea turtles”), or discourage it when remittances matter more. The idea that return automatically brings development is contested: what returnees can achieve depends on the conditions they return to, as structural approaches emphasize.",
      "For refugees, international law makes return voluntary in principle and protected by [[non-refoulement]]; debates focus on when conditions count as safe enough and how voluntary a return really is when support elsewhere is withdrawn."
     ]
    },
    related:["diaspora","transnationalism","why-people-move","refugee-law","second-generation"],
    read:[{book:"imis", where:"Chapter 6 “Migration Forms: What Forms of Migration Can Be Distinguished?”"},{book:"imis", where:"Chapter 19 “Migration and Development”"}],
    sources:[{t:"Talleraas, “Migration Forms: What Forms of Migration Can Be Distinguished?”, in Introduction to Migration Studies, 2022, Chapter 6 (DOI)", url:"https://doi.org/10.1007/978-3-030-92377-8_6"},{t:"Ullah, “Migration and Development”, in Introduction to Migration Studies, 2022, Chapter 19 (DOI)", url:"https://doi.org/10.1007/978-3-030-92377-8_19"}],
    checked:"2026-11"},

   {id:"migration-narratives", title:"Migration narratives, framing and xenophobia", aka:["media framing of migration","public opinion on migration","xenophobia","othering","contact hypothesis"], tags:["migration","media","public opinion"],
    summary:"How stories and frames shape what people think about migration, what research says drives attitudes, and how xenophobia and othering work.",
    levels:{
     starter:[
      "Most people form their picture of migration from stories: news, politicians’ speeches, films, social media and conversations. Those stories use **frames**: they choose what to show and suggest what it means.",
      "The same fact can be framed as a threat (“pressure on our borders”), an economic issue (“costs” or “workers we need”), a humanitarian issue (“fleeing danger”) or a human story (“meet the new town nurse”). Words matter: “flood” and “wave” make people sound like a natural disaster.",
      "People often overestimate how many immigrants live in their country. Meeting people as equals tends to reduce prejudice.",
      "**Xenophobia** is fear or hostility toward people seen as foreigners. It often rests on **othering**: describing a group as completely different from “us”, as a mass rather than individuals.",
      {key:"Ask of any migration story: what frame is this, who is speaking, who is missing, and where do the numbers come from?"}
     ],
     builder:[
      "Robert Entman (1993) defined framing as selecting some aspects of reality and making them more salient, to promote a particular problem definition, causal interpretation, moral evaluation and treatment recommendation. Common migration frames are **threat or security**, **economic**, **humanitarian** and **human interest**; security framing links to [[securitization]].",
      "Eberl and colleagues (2018), reviewing European research, found migrants often under-represented as speakers in news about them, frequent conflict and threat framing, and evidence that coverage influences attitudes and voting.",
      "On attitudes, Hainmueller and Hopkins (2014) found that personal economic circumstances show little link with views on immigration; **sociotropic** concerns about the nation’s culture and, to a lesser extent, its economy matter more (evidence mainly from North America and Western Europe). Alesina, Miano and Stantcheva (2023) found that people in six rich countries greatly overestimated the share of immigrants and misjudged their characteristics; giving them the true figures did not change their support for redistribution. Research by James Dennison and others suggests attitudes change slowly while the **salience** of the issue moves quickly.",
      "Allport’s **contact hypothesis** (1954) proposed that contact under conditions such as equal status, common goals and institutional support reduces prejudice; Pettigrew and Tropp’s 2006 meta-analysis of more than 500 studies found contact typically does.",
      "Governments in the 2018 Global Compact for Migration committed (Objective 17) to eliminate discrimination and promote evidence-based public discourse."
     ],
     pro:[
      "Xenophobia overlaps with but differs from [[racism]]: it targets perceived foreignness, which can cut across or combine with racial categories. The 2001 Durban World Conference against Racism, Racial Discrimination, Xenophobia and Related Intolerance treated them together. Cases from every region, including the May 2008 violence against foreign nationals in South Africa that killed at least 62 people, show it isn’t limited to the Global North, and internal migrants can be targeted too.",
      "Framing effects are real but conditional: they depend on prior attitudes, trust in the source, competing frames and repetition. Single vivid stories can shift perceived typicality of rare events; aggregate numbers without people can depersonalize. Both humanitarian and threat frames can deny agency, one by casting migrants as passive victims, the other as dangers.",
      "Studying narratives well means content analysis with clear coding rules, attention to who speaks, comparison across outlets and countries, and care in attributing effects: correlation between coverage and attitudes doesn’t settle causation without careful design (panels, experiments, natural experiments).",
      "Good practice for writers includes using precise legal terms ({{words-and-migration}}), giving source and year for every number, quoting migrants as experts on their own lives, and showing variety and agency. For readers, the toolkit of {{reading-world-news}} and {{lateral-reading}} applies directly."
     ]
    },
    related:["migration-impacts-evidence","words-and-migration","reading-world-news","prejudice-discrimination","integration-models"],
    read:[{book:"imis", where:"Chapter 23 “Public Opinion and the Politics of Migration”"}],
    sources:[{t:"Eberl et al., “The European media discourse on immigration and its effects: a literature review”, Annals of the International Communication Association 42(3), 2018 (DOI)", url:"https://doi.org/10.1080/23808985.2018.1497452"},{t:"Hainmueller and Hopkins, “Public Attitudes Toward Immigration”, Annual Review of Political Science 17, 2014 (DOI)", url:"https://doi.org/10.1146/annurev-polisci-102512-194818"},{t:"Dennison and Vrânceanu, “Public Opinion and the Politics of Migration”, in Introduction to Migration Studies, 2022, Chapter 23 (DOI)", url:"https://doi.org/10.1007/978-3-030-92377-8_23"}],
    checked:"2026-11"},

   {id:"migration-impacts-evidence", title:"Evidence on wages, public finances and crime", aka:["economic impact of immigration","fiscal impact of immigration","immigration and crime","Mariel boatlift"], tags:["migration","evidence","economics"],
    summary:"What major reviews find about migration’s effects on wages, public finances and crime, and why results differ by place, group, period and method.",
    levels:{
     starter:[
      "Arguments about migration often turn on three questions: does it lower wages, does it cost or benefit public budgets, and does it affect crime? Researchers have studied all three for decades.",
      "Major reviews generally find **small** average effects on wages and public finances, and in the United States no higher, often lower, crime among immigrants than among the native-born. But results vary with who arrives, where, when, and how the study is done.",
      "That variety is the main lesson. One study rarely settles anything, and claims that migration is “a huge drain” or “a huge boost” usually go beyond the evidence.",
      {key:"The careful answer is usually “it depends, and the average effect is smaller than the headlines suggest”: always check place, group, period and method."}
     ],
     builder:[
      {table:[["Question","Examples of major findings"],["Wages","US National Academies (2017): very small long-run effect on native-born wages overall; negative effects most likely for prior immigrants and native-born workers without a high-school diploma. UK Migration Advisory Committee (2018): little or no impact on UK-born workers’ overall employment; migration not a major determinant of their wages, with some evidence of small negative effects for the lower-skilled and positive effects for the higher-skilled"],["Public finances","OECD (2014): net fiscal impacts in OECD countries rarely exceed ±0.5% of GDP. US National Academies (2017): the first generation costs governments more than the native-born, largely through children’s education; the second generation are among the strongest fiscal contributors"],["Crime","Ousey and Kubrin (2018), meta-analysis of mainly US studies 1994–2014: immigration–crime association “negative—but very weak”. Bell, Fasani and Machin (2013), UK: an asylum wave of the late 1990s and early 2000s linked to a modest rise in property crime, the post-2004 EU accession wave to a small fall, neither to violent crime"]]},
      "Each finding is limited to its country, period and data. The UK crime study, for example, linked the difference between the two waves to the groups’ different labor market opportunities. And none of these findings speaks to every country: evidence from the Gulf, Africa, Asia and Latin America is growing but thinner, and conditions there can differ greatly."
     ],
     pro:[
      "The 1980 Mariel boatlift, when about 125,000 Cubans arrived in Miami, is the classic contested case. David Card (1990) found little effect on low-skilled wages; George Borjas (2017) reanalyzed a narrower group of low-skilled non-Hispanic men and found large declines; Giovanni Peri and Vasil Yasenov (2019) argued that small subsamples and the way comparison cities were matched produced large measurement error, and found no significant wage difference. Borjas has defended his analysis. The debate turns on sample definitions, comparison groups and measurement error, which is why reviews weigh many studies.",
      "Fiscal estimates depend on accounting: whether children’s education is assigned to parents, whether public goods such as defense are treated as fixed or shared, the time horizon (static one-year snapshots versus lifetime projections), and the age, skills and admission route of migrants. Results for refugees in the first years, when employment is low, differ from those for labor migrants.",
      "Crime data reflect reporting, recording and policing as well as offending (the [[dark-figure-of-crime]]); age and sex structures differ between groups; and studies differ by unit (individuals, neighborhoods, cities), period and design. In some European countries, registered-crime statistics show certain groups of migrants or their children over-represented. A Stockholm study by Martin Hällsten, Ryszard Szulkin and Jerzy Sarnecki (2013), following everyone who finished compulsory school there in 1990–93, found that parents’ socioeconomic resources and neighborhood segregation explained between half and three-quarters of the gap for men, and more for women, sometimes all of it. That is one city and one period, and results elsewhere may differ.",
      "Evidence informs but cannot decide normative questions, such as how many people a country should admit or what obligations it owes refugees: these also involve values. Present findings with their limits, and be wary of selective citation by any side ({{misleading-numbers}})."
     ]
    },
    related:["migration-narratives","crime-statistics","misleading-numbers","remittances","economic-migration-theories"],
    sources:[{t:"National Academies of Sciences, Engineering, and Medicine, The Economic and Fiscal Consequences of Immigration (released 2016, published 2017)", url:"https://www.nationalacademies.org/projects/DBASSE-CNSTAT-13-03/publication/23550"},{t:"OECD, “The Fiscal and Economic Impact of Migration”, policy brief, May 2014 (PDF)", url:"https://t4.oecd.org/migration/PB-Fiscal-Economic-Impact-Migration-May-2014.pdf"},{t:"Ousey and Kubrin, “Immigration and Crime: Assessing a Contentious Issue”, Annual Review of Criminology 1, 2018 (DOI)", url:"https://doi.org/10.1146/annurev-criminol-032317-092026"}],
    checked:"2026-11"},

   {id:"researching-migration-ethically", title:"Researching migration ethically", aka:["migration research ethics","refugee research ethics","do no harm","dual imperative"], tags:["migration","research ethics","methods"],
    summary:"The extra care migration research needs: situational vulnerability, real consent, safety and data protection, positionality, reciprocity, and questioning categories.",
    levels:{
     starter:[
      "Research with migrants can correct myths and improve services. It can also cause harm: a leaked name, address or detail about someone’s papers could lead to arrest, lost work or danger to relatives back home.",
      {list:[
        "**Ask only what you need.** Don’t ask about legal status unless it is essential and protected.",
        "**Make consent real**: explained in a language people understand, freely given, with the right to stop.",
        "**Protect people’s identities**, including small details that could identify someone in a small community.",
        "**Think about who you are** and how that shapes what people tell you.",
        "**Give something back** and share what you find."
      ]},
      "The Research Skills track covers ethics in depth ({{consent-process}}).",
      {key:"Migration research must first not harm, and should aim to benefit the people who make it possible."}
     ],
     builder:[
      "**Vulnerability** is often situational: insecure status, dependence on an employer or sponsor, detention, trauma or age can increase risks, without making people helpless ([[vulnerable-participants]]).",
      "**Consent** must be informed, voluntary and ongoing ([[informed-consent]]). Gatekeepers (employers, camp authorities, community leaders) can create pressure; recruiting through several routes helps. Where a signature could be risky, ethics committees may approve oral consent instead. Interpreters must also keep confidentiality.",
      "**Data**: minimize collection, avoid recording legal status unless essential, use [[pseudonymisation]], store securely, and consider indirect identifiers in quotes. Remember that people in origin countries can be affected too.",
      "**Positionality**: insiders may gain trust but face expectations; outsiders may miss meanings or be mistaken for officials. Practice [[reflexivity]] ({{qualitative-approach}}).",
      "Mackenzie, McDowell and Pittaway (2007) argued that refugee research must go **beyond “do no harm”**, building reciprocal relationships and involving participants as partners. Jacobsen and Landau (2003) discussed the **dual imperative**: refugee research should be both academically sound and policy-relevant, without cutting ethical or methodological corners.",
      "In practice this means planning ahead: getting approval from an [[ethics-review-board|ethics committee]] where required, preparing information sheets in the right languages, knowing where to refer people who need help, and deciding before you start what you will not ask."
     ],
     pro:[
      "Oliver Bakewell (2008) warned that research organized around policy categories (refugee, IDP, labor migrant) risks missing people who fall between them and reproducing the state’s view; “policy-irrelevant” questions can reveal more. This connects with critiques of methodological nationalism ({{transnationalism}}).",
      "Online and digital methods raise new issues: public posts are not automatically fair to quote, and location data or photos can identify people. Big data on mobility, from phones or satellites, can help humanitarian response but can also enable surveillance; data protection law treats some information, such as ethnic origin, as [[special-category-data]] requiring extra safeguards.",
      "Power runs through every stage: who sets the question, who is funded, whose knowledge counts, who is named as author. Participatory and co-produced research, with migrant organizations as partners, is one response, though it brings its own challenges of representation and time.",
      "Research can also be retraumatizing. Interview guides should avoid unnecessary questions about painful events, offer breaks and support information, and respect silence. Results should be shared in accessible forms with the communities studied, and researchers should consider how findings could be used, including by authorities, before publishing. Researchers who are themselves migrants bring valuable insight and can face particular pressures, from community expectations to their own legal precarity."
     ]
    },
    related:["consent-process","research-ethics","qualitative-approach","anonymisation","migration-narratives"],
    read:[{book:"imis", where:"Chapter 25 “Qualitative Methods in Migration Research”"}],
    sources:[{t:"Mackenzie, McDowell and Pittaway, “Beyond ‘Do No Harm’: The Challenge of Constructing Ethical Relationships in Refugee Research”, Journal of Refugee Studies 20(2), 2007 (DOI)", url:"https://doi.org/10.1093/jrs/fem008"},{t:"Zapata-Barrero and Yalaz, “Qualitative Methods in Migration Research”, in Introduction to Migration Studies, 2022, Chapter 25 (DOI)", url:"https://doi.org/10.1007/978-3-030-92377-8_25"}],
    checked:"2026-11"}
  ],
  terms:[
   {id:"acculturative-stress", term:"Acculturative stress", def:"The strain of adapting to a new culture: learning new rules, losing familiar support and facing prejudice. Social support and a welcoming environment tend to ease it.", codex:"acculturation"},
   {id:"mode-of-incorporation", term:"Mode of incorporation", def:"In segmented assimilation theory, the conditions a group meets on arrival: government policy toward it, the wider society’s reception and the strength of its co-ethnic community.", codex:"segmented-assimilation"},
   {id:"diaspora-bond", term:"Diaspora bond", def:"A bond (a loan with interest) that a government sells mainly to its emigrants and their descendants. Israel has sold them since 1951; India used them in 1991, 1998 and 2000.", codex:"diaspora"},
   {id:"transnational-repression", term:"Transnational repression", def:"When a government monitors, threatens or harasses its critics who live abroad, or pressures their relatives at home.", codex:"diaspora"},
   {id:"reintegration", term:"Reintegration", def:"Settling back in after returning home: finding work and housing, rebuilding social ties and sometimes facing stigma.", codex:"return-migration"},
   {id:"sociotropic", term:"Sociotropic concerns", def:"Concerns about what something means for the country or society as a whole, rather than for oneself. Research links attitudes to immigration more to these than to personal economic situation.", codex:"migration-narratives"},
   {id:"net-fiscal-impact", term:"Net fiscal impact", def:"The taxes a group pays minus the public spending it receives, such as schooling, health care and benefits, over a stated period.", codex:"migration-impacts-evidence"},
   {id:"integration", term:"Integration (of migrants)", def:"The process by which newcomers become part of a society’s economy, institutions and social life. Most official definitions now describe it as a two-way process in which the receiving society also adapts.", codex:"integration-models"},
   {id:"belonging", term:"Belonging", def:"Feeling at home somewhere and being accepted as part of a community. The “politics of belonging” is the debate over who counts as a member, and on what terms.", codex:"integration-models"},
   {id:"multiculturalism", term:"Multiculturalism", def:"A policy approach that publicly recognizes and supports cultural diversity, with equal rights for all groups. Canada adopted it as official policy first, in 1971.", codex:"integration-models"},
   {id:"interculturalism", term:"Interculturalism", def:"An approach to diversity that stresses contact, exchange and interaction between groups around a shared civic core and public language.", codex:"integration-models"},
   {id:"civic-integration", term:"Civic integration", def:"Policies that require newcomers to take language and civic courses or tests, sometimes before arrival, as a condition of residence or citizenship.", codex:"integration-models"},
   {id:"acculturation", term:"Acculturation", def:"The changes that follow continuous first-hand contact between groups with different cultures, in either or both groups.", codex:"acculturation"},
   {id:"acculturation-strategies", term:"Acculturation strategies", def:"Berry’s four ways of combining a heritage culture with the wider society: integration (both), assimilation (wider society only), separation (heritage only) and marginalization (neither).", codex:"acculturation"},
   {id:"second-generation", term:"Second generation", def:"People born in a country to parents who migrated there. Most have never migrated themselves.", codex:"second-generation"},
   {id:"one-point-five-generation", term:"1.5 generation", def:"People born abroad who migrated as children with or to join their parents, and grew up partly in the new country.", codex:"second-generation"},
   {id:"segmented-assimilation", term:"Segmented assimilation", def:"Portes and Zhou’s 1993 theory that children of immigrants follow different paths: upward, downward, or upward with community ties. The path depends on reception, policy, resources and local conditions.", codex:"segmented-assimilation"},
   {id:"selective-acculturation", term:"Selective acculturation", def:"Learning the new society’s language and ways while keeping key parts of the parents’ language and culture, supported by a co-ethnic community (Portes and Rumbaut, 2001).", codex:"segmented-assimilation"},
   {id:"transnationalism", term:"Transnationalism", def:"The processes by which migrants build social fields linking their places of origin and settlement, through money, communication, politics, care and ideas.", codex:"transnationalism"},
   {id:"transmigrant", term:"Transmigrant", def:"A migrant whose daily life depends on ties spanning borders: Glick Schiller, Basch and Szanton Blanc’s term for people who build transnational social fields.", codex:"transnationalism"},
   {id:"hometown-association", term:"Hometown association", def:"An organization of migrants from the same town or region that raises money and organizes projects, such as roads or schools, back home.", codex:"transnationalism"},
   {id:"social-remittances", term:"Social remittances", def:"Ideas, practices, identities and social connections that travel with migrants between communities (Levitt, 1998); they can flow in both directions.", codex:"transnationalism"},
   {id:"methodological-nationalism", term:"Methodological nationalism", def:"The habit in research of treating the nation-state as the natural container of social life, so that cross-border processes are overlooked (Wimmer and Glick Schiller, 2002).", codex:"transnationalism"},
   {id:"superdiversity", term:"Superdiversity", def:"Vertovec’s term (2007) for diversity shaped by many cross-cutting differences, such as origin, legal status, rights, skills, age and time since arrival, not just ethnicity.", codex:"transnationalism"},
   {id:"diaspora", term:"Diaspora", def:"A community dispersed across borders that keeps an orientation to a real or imagined homeland and a distinct identity over time. It is also a claim people and states make.", codex:"diaspora"},
   {id:"diaspora-engagement", term:"Diaspora engagement", def:"Policies and institutions through which origin states reach out to emigrants and their descendants, such as diaspora offices, external voting, dual citizenship and diaspora bonds.", codex:"diaspora"},
   {id:"return-migration", term:"Return migration", def:"Moving back to one’s country or place of origin after a significant time elsewhere, whether voluntary, assisted or forced.", codex:"return-migration"},
   {id:"migration-narrative", term:"Migration narrative", def:"A story that explains who migrants are, why they move and what it means, as told in media, politics or everyday talk.", codex:"migration-narratives"},
   {id:"contact-hypothesis", term:"Contact hypothesis", def:"Allport’s idea (1954) that contact between groups, under conditions such as equal status, shared goals and institutional support, reduces prejudice.", codex:"migration-narratives"},
   {id:"xenophobia", term:"Xenophobia", def:"Fear, dislike or hostility toward people seen as foreigners or outsiders. It overlaps with racism but is not the same.", codex:"migration-narratives"},
   {id:"othering", term:"Othering", def:"Describing a group as fundamentally different from “us” and as a single mass rather than individuals, which can make unfair treatment seem normal.", codex:"migration-narratives"}
  ],
  bank:[
   {id:"e4u22-q01", lesson:"e4u22-l1", level:1, q:"What central question do all models of integration answer differently?", options:[
     {t:"Who is expected to adapt to whom, how much, and in what?", ok:true, why:"Each model gives a different answer to this question. This is true from one-way assimilation to two-way integration."},
     {t:"How many migrants a country should admit each year", why:"That is an admissions question, not what models of incorporation address."},
     {t:"Which country migrants come from", why:"Origin matters, but the models are about how newcomers and society adjust."},
     {t:"Whether migrants should be allowed to travel", why:"Travel rights are a border question, not the core of integration models."}]},
   {id:"e4u22-q02", lesson:"e4u22-l1", level:2, q:"A government announces: “Our schools will translate key notices, our employers must recognize foreign qualifications fairly, and newcomers will get free language classes.” Which idea does this fit best?", options:[
     {t:"Integration as a two-way process", ok:true, why:"Both institutions and newcomers adapt: the mark of two-way integration."},
     {t:"Assimilation in the classic one-way sense", why:"Classic assimilation expects only newcomers to change; here institutions adapt too."},
     {t:"A purely cultural policy that leaves jobs and rights aside", why:"Accepting degrees from abroad is about jobs, so the policy is not only about culture."},
     {t:"A rule about who may enter the country", why:"The measures are about life after arrival, not about entry."}]},
   {id:"e4u22-q03", lesson:"e4u22-l6", level:1, q:"Which country was the first to adopt multiculturalism as official policy, and when?", options:[
     {t:"Canada, in 1971", ok:true, why:"The Canadian Multiculturalism Act followed in 1988."},
     {t:"Australia, in 1951", why:"Australia adopted multicultural policies later, from the 1970s."},
     {t:"France, in 1905", why:"France is usually said to follow a different model. It treats each person as a citizen and gives groups no official place."},
     {t:"Germany, in 2005", why:"Germany introduced national integration courses in 2005, a civic integration measure."}]},
   {id:"e4u22-q04", lesson:"e4u22-l6", level:2, q:"Which is an example of civic integration?", options:[
     {t:"A newcomer must pass a language and civics test to stay.", ok:true, why:"Here a test is required for permanent residence. Required courses or tests as a condition of residence or citizenship define civic integration."},
     {t:"A city funds a festival celebrating many different cultures.", why:"Public support for cultural diversity is closer to multiculturalism."},
     {t:"Neighbors start a shared community garden.", why:"Everyday contact like this fits the model that stresses mixing between groups. It is not a rule set by law."},
     {t:"A migrant sends money home.", why:"That is a remittance, money sent to family, not an integration policy."}]},
   {id:"e4u22-q05", lesson:"e4u22-l6", level:3, q:"Daniel reads: “Multiculturalism was abandoned across Europe after 2010.” Which evidence would test this claim best?", options:[
     {t:"A count of multicultural laws and programs in each country over time", ok:true, why:"That is what the Multiculturalism Policy Index does. It found that policies mostly held steady or grew, even when leaders said multiculturalism had failed."},
     {t:"Speeches by leaders saying it failed", why:"Speeches show what leaders said, not what laws and programs did. The index found they could differ."},
     {t:"One city’s festival program for one year", why:"One city in one year can’t show a trend across Europe."},
     {t:"A poll asking whether people enjoy festivals", why:"That measures opinions about festivals, not whether policies were abandoned."}]},
   {id:"e4u22-q06", lesson:"e4u22-l1", level:1, q:"In Ager and Strang’s framework, which domain belongs to the “foundation” level?", options:[
     {t:"Rights and citizenship", ok:true, why:"Rights and citizenship form the foundation under the other levels."},
     {t:"Employment", why:"Employment is a marker and means, with housing, education and health."},
     {t:"Social bridges", why:"Bridges are social connections, with bonds and links."},
     {t:"Language and cultural knowledge", why:"These are facilitators, with safety and stability."}]},
   {id:"e4u22-q07", lesson:"e4u22-l7", level:3, q:"A city wants to know whether newcomers feel welcome in their neighborhoods. Which measure fits the question best?", options:[
     {t:"A well-sampled survey of newcomers about belonging, trust and discrimination", ok:true, why:"Feelings and relationships need a survey of the people themselves, with a sample designed to represent them."},
     {t:"The country’s MIPEX score", why:"MIPEX scores laws. It can’t tell you how people feel."},
     {t:"The employment rate of newcomers", why:"That is an outcome. People can have jobs and still not feel welcome."},
     {t:"The number of newcomers who arrived in each neighborhood last year, from official records", why:"That counts arrivals; it says nothing about how welcome they feel."}]},
   {id:"e4u22-q08", lesson:"e4u22-l7", level:2, q:"Why do classic integration models fit poorly in several Gulf states?", options:[
     {t:"Most migrants there are on temporary contracts.", ok:true, why:"Contracts are employer-tied, with very limited routes to citizenship. The models were built for countries expecting migrants to settle and become members."},
     {t:"There are very few migrants living in Gulf states.", why:"Migrants make up a large share of the population and workforce in several Gulf states."},
     {t:"Gulf states have no laws about migration.", why:"They have detailed rules, including sponsorship systems."},
     {t:"Migrants there all become citizens quickly.", why:"Routes to citizenship are very limited, which is the point."}]},
   {id:"e4u22-q09", lesson:"e4u22-l1", level:2, q:"How did Alba and Nee (2003) reinterpret assimilation?", options:[
     {t:"As ethnic difference fading, with the mainstream changing too", ok:true, why:"They meant the fading over time of an ethnic difference that affects life chances, with the mainstream itself changing as newcomers join it. Their “new assimilation theory” rejects a one-way, forced picture."},
     {t:"As a policy the state should impose by banning minority languages", why:"They describe a social process, not a policy to impose."},
     {t:"As something that never happens", why:"They argued it happens for many families over generations."},
     {t:"As a one-way change in which the mainstream never changes", why:"They argued the opposite: the mainstream itself changes as newcomers join it."}]},
   {id:"e4u22-q10", lesson:"e4u22-l2", level:1, q:"The 1936 definition by Redfield, Linton and Herskovits says that acculturation can change…", options:[
     {t:"either or both of the groups in contact", ok:true, why:"The classic definition explicitly allows change in both groups."},
     {t:"only the smaller group", why:"The definition says “either or both”."},
     {t:"only the larger group", why:"Again, the definition says “either or both”."},
     {t:"neither group, only individuals’ legal status", why:"Acculturation is about cultural change, not legal status."}]},
   {id:"e4u22-q11", lesson:"e4u22-l2", level:2, q:"A country expects everyone to give up their heritage languages and customs in order to be accepted. In Berry’s terms, what is the wider society’s strategy?", options:[
     {t:"The melting pot", ok:true, why:"When the wider society expects everyone to blend in, Berry called it the melting pot; it matches the individual strategy of assimilation."},
     {t:"Multiculturalism", why:"In that case, the society helps people keep their own culture while they take part. This country asks people to give it up."},
     {t:"Segregation", why:"Segregation forces groups to live apart. This country pushes people to blend in."},
     {t:"Exclusion", why:"Exclusion pushes people to the margins. Here acceptance is offered, at the price of giving up heritage."}]},
   {id:"e4u22-q12", lesson:"e4u22-l2", level:2, q:"In Berry’s model, what does the wider society’s strategy called “exclusion” match?", options:[
     {t:"Pushing people to the margins, corresponding to marginalization", ok:true, why:"Berry pairs marginalization for individuals with exclusion for the society."},
     {t:"Supporting both heritage and participation", why:"That is multiculturalism."},
     {t:"Expecting everyone to blend in", why:"That is the melting pot."},
     {t:"Forcing groups to live apart", why:"That is segregation."}]},
   {id:"e4u22-q13", lesson:"e4u22-l8", level:2, q:"Rumbaut separated two groups within the 1.5 generation. Which two?", options:[
     {t:"Those who arrived as young children, and those who arrived as teenagers", ok:true, why:"Young arrivals grow up much like the second generation; teenagers had more of their schooling abroad."},
     {t:"Those with one migrant parent, and those with two", why:"Where the parents come from is a different question. Rumbaut split the 1.5 generation by age on arrival."},
     {t:"Those who stay one year, and those who stay five", why:"The 1.5 generation is defined by age at arrival, not length of stay."},
     {t:"Grandchildren and great-grandchildren of migrants", why:"Those are the third and later generations."}]},
   {id:"e4u22-q14", lesson:"e4u22-l8", level:3, q:"A report says children of Turkish-origin parents reach university far more often in one European country than another. Which explanation does TIES research make most plausible?", options:[
     {t:"Different national institutions, such as schools", ok:true, why:"For example, schools differ in how early they separate children into tracks. TIES linked cross-country differences for the same origin group to institutional context."},
     {t:"Turkish culture is different in each country.", why:"The origin group is similar; the study points to institutions, not culture."},
     {t:"The parents in one country care more about education.", why:"Nothing in the findings supports this generalization."},
     {t:"It must be random chance.", why:"The differences were large and linked to institutional features."}]},
   {id:"e4u22-q15", lesson:"e4u22-l8", level:2, q:"Which is one of the three paths in Portes and Zhou’s segmented assimilation theory?", options:[
     {t:"Upward mobility while deliberately keeping the parents’ community ties and values", ok:true, why:"This is the third path, later called selective acculturation."},
     {t:"Immediate return to the parents’ country", why:"Return is not one of the three paths."},
     {t:"Automatic citizenship at age 18", why:"The paths concern social and economic outcomes, not legal rules."},
     {t:"Moving to a third country", why:"Onward migration is not one of the paths."}]},
   {id:"e4u22-q16", lesson:"e4u22-l8", level:3, q:"Two groups of families arrive with similar education and savings. One gets secure status, housing help and a strong community from home; the other faces a hostile policy and has few community ties. What does segmented assimilation theory predict?", options:[
     {t:"The first group’s children are more likely to follow an upward path.", ok:true, why:"Their mode of incorporation (policy, reception and community) is more favorable, while parents’ resources are the same."},
     {t:"Both groups’ children will follow the same path, because the parents’ education is the same.", why:"What the parents have matters. But the theory says laws, the welcome they get and the community also shape the paths."},
     {t:"The second group’s children will do better, because hardship builds character.", why:"The theory explains paths by conditions, and here the conditions are worse for the second group."},
     {t:"The theory can’t say anything without knowing the families’ culture.", why:"The theory explains paths by conditions, not by any group’s culture."}]},
   {id:"e4u22-q17", lesson:"e4u22-l8", level:3, q:"Leila, born to immigrant parents, writes: “I hate being called a second-generation migrant.” Which response best reflects the lesson?", options:[
     {t:"She has a point: she never migrated herself.", ok:true, why:"The label describes her parents’ history, and many people prefer other descriptions. Researchers use the label for analysis, but it can misdescribe people who never moved."},
     {t:"She is wrong; anyone with migrant parents is a migrant.", why:"A migrant is someone who has moved; she hasn’t."},
     {t:"The label is a legal status she must accept.", why:"It is a research category, not a legal status."},
     {t:"Only first-generation people dislike labels.", why:"There is no evidence for this, and it dismisses her view."}]},
   {id:"e4u22-q18", lesson:"e4u22-l2", level:1, q:"Which critique of Berry’s model is accurate?", options:[
     {t:"People mix cultures differently across areas of life.", ok:true, why:"Discrimination can also limit their choices. Both are standard critiques. Strategies depend on the area of life, and they are not freely chosen."},
     {t:"The model ignores culture entirely.", why:"Culture is at the heart of the model."},
     {t:"The model only applies to tourists.", why:"It was developed for people in long-term contact, including immigrants."},
     {t:"The model says integration is impossible for most people.", why:"It names integration as one of four strategies."}]},
   {id:"e4u22-q19", lesson:"e4u22-l3", level:1, q:"Why did Glick Schiller, Basch and Szanton Blanc call some migrants “transmigrants”?", options:[
     {t:"Their daily lives depend on ties that span borders.", ok:true, why:"Transmigrants build and live in transnational social fields linking two or more places."},
     {t:"They travel through many countries without stopping.", why:"The term is about lasting ties across borders, not travel without stopping."},
     {t:"They have dual citizenship.", why:"Legal status isn’t part of the definition."},
     {t:"They have cut all ties with home.", why:"That is the “uprooted” picture the term challenged."}]},
   {id:"e4u22-q20", lesson:"e4u22-l3", level:2, q:"Bao’s mother has never left their village, but she receives weekly video calls and money from Bao abroad, and sends back advice and food. In transnational terms, the mother is…", options:[
     {t:"part of a transnational social field, even though she has not migrated", ok:true, why:"Social fields include people who don’t move but take part in cross-border ties."},
     {t:"a transmigrant, because she migrated", why:"She hasn’t migrated."},
     {t:"outside migration studies entirely", why:"Transnational research explicitly includes such relatives."},
     {t:"a hometown association, because she lives in the village", why:"A hometown association is an organization of migrants from one town; she is one person at home."}]},
   {id:"e4u22-q21", lesson:"e4u22-l3", level:2, q:"A returnee persuades her town’s council to publish its budget online, as her city abroad does. In Levitt’s terms this is mainly…", options:[
     {t:"a social remittance, of the “systems of practice” type", ok:true, why:"A new way of doing things, carried from abroad, is a system of practice."},
     {t:"a financial remittance", why:"No money is sent; an idea and practice travel."},
     {t:"brain drain", why:"Brain drain is the loss of skilled people, not the spread of a practice."},
     {t:"a hometown association", why:"A hometown association is an organization; this is one person bringing back a practice."}]},
   {id:"e4u22-q22", lesson:"e4u22-l9", level:1, q:"What is methodological nationalism?", options:[
     {t:"Treating the nation-state as society’s natural unit", ok:true, why:"Researchers treat the nation-state as the natural container of social life. Wimmer and Glick Schiller (2002) named this habit."},
     {t:"A political movement for national independence", why:"That is nationalism or self-determination, not this research critique."},
     {t:"Collecting data only through national censuses and registers", why:"Census use may reflect it, but the term names a broader assumption."},
     {t:"Studying only one’s own country’s history", why:"The critique is about assuming societies stop at borders, wherever you study."}]},
   {id:"e4u22-q23", lesson:"e4u22-l9", level:3, q:"A columnist claims: “Transnational ties are new; before the internet, migrants cut all links with home.” Which evidence best answers this?", options:[
     {t:"Foner’s study of New York immigrants around 1900", ok:true, why:"Foner showed those immigrants sent money, traveled back and followed homeland politics. The pattern is old; technology changed its speed and cost."},
     {t:"Vertovec’s work on superdiversity in present-day London", why:"That concerns the complexity of diversity, not whether old migrants kept ties."},
     {t:"Berry’s acculturation grid", why:"Berry’s model is about combining cultures, not about historical cross-border ties."},
     {t:"Portes and Zhou on the second generation", why:"Their work concerns children’s paths, not historical ties to home."}]},
   {id:"e4u22-q24", lesson:"e4u22-l9", level:2, q:"Which statement about transnational ties and integration does research support?", options:[
     {t:"It depends: they can reinforce or pull against each other.", ok:true, why:"They can add up, reinforce each other or sometimes pull against each other, depending on the person and context. Erdal and Oeppen (2013) describe this range of interactions."},
     {t:"Transnational ties always prevent migrants from integrating.", why:"Research doesn’t find a simple trade-off."},
     {t:"Integrated migrants never keep ties with home.", why:"Many well-integrated people keep strong ties."},
     {t:"Only refugees keep transnational ties.", why:"All kinds of migrants can keep them."}]},
   {id:"e4u22-q25", lesson:"e4u22-l9", level:1, q:"Superdiversity, in Vertovec’s sense, refers to…", options:[
     {t:"diversity shaped by many variables, not just ethnicity", ok:true, why:"Cross-cutting variables include legal status, rights, skills, age and time since arrival. That “diversification of diversity” is his central point."},
     {t:"a city with more than a million people from many places", why:"Size isn’t the definition."},
     {t:"diversity in the natural environment", why:"That is biodiversity."},
     {t:"a single large immigrant community", why:"It stresses complexity within and across groups."}]},
   {id:"e4u22-q26", lesson:"e4u22-l9", level:2, q:"Portes, Guarnizo and Landolt (1999) argued that “transnational” should be used for…", options:[
     {t:"regular, sustained cross-border activities, not every occasional contact", ok:true, why:"They wanted a stricter definition. Later surveys found that a minority took part regularly."},
     {t:"any migrant at all", why:"They argued against stretching the term this far."},
     {t:"only multinational companies", why:"Their concern was migrants’ activities."},
     {t:"only people with dual citizenship", why:"Legal status wasn’t their criterion."}]},
   {id:"e4u22-q27", lesson:"e4u22-l9", level:3, q:"Kofi, without secure legal status, hasn’t visited his family for eight years, while his cousin with citizenship visits every year. What point does this illustrate?", options:[
     {t:"Transnational lives depend on resources and rights.", ok:true, why:"So they are unevenly shared: status and money shape who can keep ties in person."},
     {t:"Kofi doesn’t care about his family.", why:"Nothing suggests this; his situation constrains him."},
     {t:"Transnationalism only applies to people who are citizens.", why:"Ties exist in many forms, including calls and remittances, whatever one’s status."},
     {t:"Superdiversity makes travel impossible.", why:"Superdiversity is a description of diversity. It does not cause limits on travel."}]},
   {id:"e4u22-q28", lesson:"e4u22-l4", level:1, q:"The Greek root of “diaspora” refers to…", options:[
     {t:"scattering, as in sowing seeds", ok:true, why:"From *diaspeirein*, “to scatter across”, from *speirein*, “to sow”."},
     {t:"a market", why:"The root is about scattering."},
     {t:"a ship’s voyage", why:"The root is about sowing and scattering."},
     {t:"a written law", why:"The root is about scattering."}]},
   {id:"e4u22-q29", lesson:"e4u22-l4", level:2, q:"Cohen described some Caribbean peoples, whose ancestral homelands are many and distant, as a particular type of diaspora. Which?", options:[
     {t:"Deterritorialized", ok:true, why:"Cohen added this type in his second edition (2008) for diasporas without one clear homeland territory."},
     {t:"Trade", why:"Trade diasporas formed through commerce, such as Chinese and Lebanese trading networks."},
     {t:"Imperial", why:"Imperial diasporas followed colonial expansion, such as British settlers."},
     {t:"Labor", why:"Labor diasporas formed through movement for work, such as Indian indentured workers."}]},
   {id:"e4u22-q30", lesson:"e4u22-l4", level:1, q:"Which are Brubaker’s three core elements of diaspora?", options:[
     {t:"Dispersion, homeland orientation and boundary maintenance", ok:true, why:"These are the elements he found in most definitions."},
     {t:"Citizenship, shared wealth and a common language spoken at home", why:"None of these is among his three elements."},
     {t:"Trade, empire and labor", why:"These resemble Cohen’s types, not Brubaker’s elements."},
     {t:"Memory, myth and return", why:"These echo parts of Safran’s checklist, not Brubaker’s three elements."}]},
   {id:"e4u22-q31", lesson:"e4u22-l4", level:3, q:"A government minister says: “Our diaspora of ten million stands united behind our policies.” What would Brubaker advise an analyst to do?", options:[
     {t:"Treat it as a claim: ask who makes it, why, and who disagrees.", ok:true, why:"Ask too who among people of that origin doesn’t identify with it. Brubaker warned against treating a diaspora as a unified, countable group."},
     {t:"Accept the number and unity as facts.", why:"That is the “groupism” Brubaker cautioned against."},
     {t:"Ignore the claim completely because diasporas don’t really exist.", why:"He doesn’t deny diasporas; he asks how the category is used."},
     {t:"Count only people who plan to return.", why:"Return isn’t one of his core elements."}]},
   {id:"e4u22-q32", lesson:"e4u22-l10", level:2, q:"Mexico set up an office for Mexicans abroad in 2003. The Philippines set up one for Filipinos abroad in 1980. What are these examples of?", options:[
     {t:"Diaspora institutions created by origin states", ok:true, why:"Gamlen showed that such institutions had become common around the world."},
     {t:"Integration programs run by destination countries", why:"Both are run by the countries people left, for their emigrants."},
     {t:"Hometown associations run by migrants", why:"Hometown associations are migrants’ own organizations; these are government bodies."},
     {t:"Diaspora bonds", why:"Bonds are one engagement tool; these are offices that run many programs."}]},
   {id:"e4u22-q33", lesson:"e4u22-l11", level:2, q:"How does the new economics of labor migration tend to interpret return?", options:[
     {t:"As a planned success, once goals are met", ok:true, why:"NELM sees migration as a household strategy with goals, such as a savings or family target."},
     {t:"As proof that the migration project failed", why:"That is closer to the neoclassical view."},
     {t:"As impossible", why:"NELM expects many migrants to return."},
     {t:"As always forced", why:"NELM focuses on planned, voluntary return."}]},
   {id:"e4u22-q34", lesson:"e4u22-l11", level:1, q:"Francesco Cerase’s four types of return (1974) came from a study of which returnees?", options:[
     {t:"Italians returning from the United States", ok:true, why:"In that study he found four types: failure, going back to old ways, bringing new ideas, and retiring."},
     {t:"Engineers moving between Silicon Valley and Taiwan", why:"That is AnnaLee Saxenian’s study, *The New Argonauts* (2006)."},
     {t:"Chinese students returning from study abroad", why:"They are the *haigui*, but they weren’t Cerase’s subject."},
     {t:"Refugees returning under voluntary repatriation", why:"Cerase studied labor migrants returning to Italy."}]},
   {id:"e4u22-q35", lesson:"e4u22-l11", level:3, q:"Ines, raised abroad, moves to her parents’ home country and struggles with the language and with having her degree recognized. What does this show?", options:[
     {t:"Even descendants can find “return” hard.", ok:true, why:"“Return” can be to a place someone has never lived, and reintegration, or integration, can be hard even for people of that origin. Ancestral return and reintegration difficulties are both covered in the lesson."},
     {t:"Return migration is always easy for descendants.", why:"Her experience shows the opposite."},
     {t:"She isn’t a migrant at all.", why:"She has moved countries, so she is migrating."},
     {t:"Degrees are always recognized in a parent’s country.", why:"Recognition of qualifications is a common problem."}]},
   {id:"e4u22-q36", lesson:"e4u22-l4", level:1, q:"Which criticism was made of Safran’s 1991 checklist?", options:[
     {t:"It was modeled closely on the Jewish experience.", ok:true, why:"Many groups do not share features such as a wish to return. Critics noted that few groups fit every point, especially the return point."},
     {t:"It ignored the homeland and its memory completely.", why:"Homeland memory and orientation run through his list."},
     {t:"It was written in 2015.", why:"It appeared in 1991, in the journal’s first issue."},
     {t:"It defined diaspora only by wealth.", why:"Wealth isn’t one of his features."}]},
   {id:"e4u22-q37", lesson:"e4u22-l5", level:1, q:"The study by Alesina, Miano and Stantcheva covered six countries. How did people’s guesses of the immigrant share compare with the real figure?", options:[
     {t:"They greatly overestimated it.", ok:true, why:"In all six countries, respondents overestimated the share of immigrants."},
     {t:"They guessed almost exactly.", why:"Their estimates were far too high."},
     {t:"They greatly underestimated it.", why:"The error went the other way."},
     {t:"The study didn’t ask.", why:"This was a central question of the study."}]},
   {id:"e4u22-q38", lesson:"e4u22-l5", level:2, q:"A headline reads: “Wave of arrivals swamps local services.” Which framing device is most obvious?", options:[
     {t:"Water metaphors for people", ok:true, why:"“Wave” and “swamps” present people as a natural disaster and frame migration as an overwhelming force."},
     {t:"A human interest story about one person", why:"No individual is mentioned."},
     {t:"A sourced statistic with a year", why:"The headline gives no figures or sources."},
     {t:"A quotation from a migrant", why:"No one is quoted."}]},
   {id:"e4u22-q39", lesson:"e4u22-l5", level:1, q:"According to Entman (1993), framing works by…", options:[
     {t:"selecting and emphasizing some aspects of reality", ok:true, why:"Some aspects are made more salient to promote a problem definition, cause, moral judgment and remedy. This is his widely cited definition."},
     {t:"printing every available fact equally and in full", why:"Framing is about selection and emphasis."},
     {t:"only using false information", why:"Frames can be built entirely from true details."},
     {t:"putting pictures in frames", why:"The term is a metaphor for selection and emphasis."}]},
   {id:"e4u22-q40", lesson:"e4u22-l5", level:2, q:"What did Pettigrew and Tropp’s 2006 meta-analysis of more than 500 studies find?", options:[
     {t:"Intergroup contact typically reduces prejudice.", ok:true, why:"This is the main finding, supporting Allport’s contact hypothesis."},
     {t:"Contact always increases prejudice.", why:"The overall finding was the opposite."},
     {t:"Contact has no measurable effect.", why:"They found a consistent effect."},
     {t:"Only online contact matters.", why:"The studies covered many kinds of contact."}]},
   {id:"e4u22-q41", lesson:"e4u22-l12", level:3, q:"Marco reads: “Study proves immigration destroys wages.” The article cites a single reanalysis of the 1980 Mariel boatlift. What is the most careful response?", options:[
     {t:"The Mariel case is contested; reviews find small effects.", ok:true, why:"Different researchers using different samples reached different results. Broad reviews such as the US National Academies’ find very small overall long-run effects. One contested study can’t prove a general claim. Reviews weigh many studies."},
     {t:"The headline is proven, because the study is about a real event.", why:"A real event can still be analyzed in disputed ways."},
     {t:"Wages can never be affected by anything.", why:"Wages respond to many things; the question is size and who is affected."},
     {t:"Any study about Miami is irrelevant.", why:"It is relevant evidence, just not the final word."}]},
   {id:"e4u22-q42", lesson:"e4u22-l5", level:2, q:"Which statement about xenophobia is accurate?", options:[
     {t:"It is hostility toward people seen as foreigners.", ok:true, why:"It overlaps with racism but is not identical, and it occurs in every region. The 2001 Durban conference named them together; cases such as South Africa in 2008 show it isn’t limited to one region."},
     {t:"It exists only in rich countries with many migrants.", why:"Xenophobic violence has occurred in many regions, including South Africa in 2008."},
     {t:"It is exactly the same as racism.", why:"It targets perceived foreignness, which can cut across racial categories."},
     {t:"It is a legal status.", why:"It is an attitude and behavior, not a status."}]},
   {id:"e4u22-q43", lesson:"e4u22-l12", level:2, q:"What is the net fiscal impact of a group of migrants?", options:[
     {t:"The taxes they pay minus the public spending they receive", ok:true, why:"Reviews such as the OECD’s (2014) found it usually small, rarely beyond 0.5% of GDP either way."},
     {t:"The total wages they earn", why:"Wages are income, not the balance of taxes and public spending."},
     {t:"The money they send home", why:"That is remittances."},
     {t:"The number of migrants divided by GDP", why:"The impact compares taxes paid with spending received."}]},
   {id:"e4u22-q44", lesson:"e4u22-l13", level:3, q:"A student plans to interview workers at a factory and asks the manager to choose participants and sit in on interviews. What is the main ethical problem?", options:[
     {t:"The manager’s power undermines consent and confidentiality.", ok:true, why:"Workers may feel unable to refuse or speak freely. Gatekeeper pressure is a key risk in migration research, especially for workers tied to employers."},
     {t:"There is no problem, because the manager knows the workers best.", why:"Knowing the workers doesn’t remove the pressure created by power over their jobs."},
     {t:"Interviews should never be used in research.", why:"Interviews are a standard method; the problem is how this one is set up."},
     {t:"The problem is only that the interviews might be too long.", why:"Length matters less than consent and confidentiality here."}]},
   {id:"e4u22-q45", lesson:"e4u22-l13", level:2, q:"What did Mackenzie, McDowell and Pittaway (2007) argue about refugee research?", options:[
     {t:"It should go beyond “do no harm”.", ok:true, why:"Research should build respectful, reciprocal relationships and involve refugees as partners. That is the argument of “Beyond ‘Do No Harm’”."},
     {t:"Refugees should never be researched.", why:"They argued for better research relationships, not for no research."},
     {t:"Consent isn’t needed in emergencies.", why:"They called for more care, not less."},
     {t:"Researchers should only use government records.", why:"Their focus was on ethical relationships with participants."}]},
   /* ---- New questions (December 2026 redo) ---- */
   {id:"e4u22-q46", lesson:"e4u22-l1", level:1, q:"What does “incorporation” mean in migration research?", options:[
     {t:"How newcomers become part of a place’s economy, politics, schools and social life", ok:true, why:"Incorporation is the broad research word; integration is the most common policy word for it."},
     {t:"Registering a new company", why:"That is the business meaning of the word. In migration research it means becoming part of a society."},
     {t:"Counting how many migrants arrive each year", why:"That is measuring flows. Incorporation is about what happens after arrival."},
     {t:"Giving newcomers citizenship on arrival", why:"Citizenship is one part of it at most. Incorporation covers jobs, schools, neighborhoods and social life too."}]},
   {id:"e4u22-q47", lesson:"e4u22-l1", level:3, q:"Hugo speaks the local language fluently and has many local friends, but his engineering degree isn’t recognized, so he works in a warehouse. What does Ager and Strang’s framework help you say about his case?", options:[
     {t:"Integration is uneven: strong in some areas, weak in employment.", ok:true, why:"Language (a facilitator) and social connections are strong, while a marker and means, employment, is blocked."},
     {t:"He is fully integrated, because he speaks the language.", why:"Language is one facilitator. The framework looks at ten domains, and employment is weak here."},
     {t:"He has not integrated at all.", why:"He is strong in several domains. The framework shows integration area by area."},
     {t:"Only his rights and citizenship matter.", why:"Rights are the foundation, but the framework also looks at jobs, language and social ties."}]},
   {id:"e4u22-q48", lesson:"e4u22-l6", level:1, q:"Which measure is typical of a multicultural policy?", options:[
     {t:"Public money for heritage-language classes run by community groups", ok:true, why:"Public money for each group’s own culture and language is a typical step of this model."},
     {t:"A required civic test for permanent residence", why:"That is civic integration."},
     {t:"A ban on minority languages in schools", why:"That is forced assimilation, the opposite of recognizing groups."},
     {t:"Official statistics that never record ethnicity", why:"That fits the French republican model, which avoids recognizing groups."}]},
   {id:"e4u22-q49", lesson:"e4u22-l6", level:2, q:"Supporters and critics of civic integration tests disagree. Which pair states their views fairly?", options:[
     {t:"Supporters: tests teach useful skills. Critics: tests filter who may stay and burden migrants.", ok:true, why:"Supporters also say tests give a clear path. Both sides are stated in their own strongest terms, without taking a side."},
     {t:"Supporters: tests are perfect. Critics: tests are always racist.", why:"Neither side is stated fairly; these are caricatures, not the arguments the lesson describes."},
     {t:"Supporters: tests recognize and celebrate each group’s culture. Critics: tests cause riots in cities.", why:"Recognizing groups is multiculturalism, and nothing in the lesson links tests to riots."},
     {t:"Both sides agree that tests have no effect.", why:"They disagree about the effects; that is the debate."}]},
   {id:"e4u22-q50", lesson:"e4u22-l6", level:3, q:"In 2008 a public commission in Quebec, led by Bouchard and Taylor, proposed a model built on contact between groups. It made French the shared public language. What does that choice show?", options:[
     {t:"A shared civic core around which groups meet and mix", ok:true, why:"Interculturalism stresses contact between groups within a common core, here a common public language."},
     {t:"Public money for each group’s separate institutions", why:"That is closer to multiculturalism. The shared language is about a common core."},
     {t:"A test newcomers must pass before arriving", why:"That is civic integration. The commission recommended a model of contact and exchange."},
     {t:"Treating people only as individual citizens, never as groups", why:"That describes France’s republican model."}]},
   {id:"e4u22-q51", lesson:"e4u22-l7", level:1, q:"What does MIPEX measure?", options:[
     {t:"Countries’ integration laws and policies, scored from 0 to 100 in eight areas", ok:true, why:"It is a policy index: it scores rules on paper, such as access to jobs, education and citizenship."},
     {t:"Migrants’ employment rates", why:"That is an outcome measure, from sources such as OECD and EU indicators."},
     {t:"How at home migrants feel", why:"That needs a survey of feelings and relationships."},
     {t:"The number of migrants in each country", why:"MIPEX scores policies, not population numbers."}]},
   {id:"e4u22-q52", lesson:"e4u22-l7", level:2, q:"Migrants’ employment rate is 55% and the native-born rate is 70%. A journalist writes that migrants’ rate is “15% lower”. What is the precise way to say it?", options:[
     {t:"It is 15 percentage points lower.", ok:true, why:"Subtracting one percentage from another gives percentage points: 70 − 55 = 15. A relative difference would be a different number (15 ÷ 70, about 21%)."},
     {t:"It is 15 times lower.", why:"55% is not 15 times smaller than 70%. The difference is 15 percentage points."},
     {t:"It is 125% lower.", why:"That adds the two rates. Subtract them instead."},
     {t:"The two rates can’t be compared at all.", why:"They can be compared; just say the gap in percentage points."}]},
   {id:"e4u22-q53", lesson:"e4u22-l7", level:2, q:"Under China’s household registration system (hukou), many people who moved from villages to cities lacked full access to city schools and health care. What does this case show about integration?", options:[
     {t:"Integration questions arise for internal migrants too.", ok:true, why:"People can face barriers to belonging without crossing a border."},
     {t:"Integration only concerns people who cross borders.", why:"This case shows the opposite."},
     {t:"Hukou is a model of multiculturalism.", why:"It is a system of records that limits who can use city services. It is not about support for cultures."},
     {t:"Internal migrants never face any barriers.", why:"The case describes barriers to schools and health care."}]},
   {id:"e4u22-q54", lesson:"e4u22-l7", level:3, q:"Uganda lets refugees work and move around the country, and many in settlements get plots of land. Why is this often cited as an example?", options:[
     {t:"It is a form of local integration, a durable solution for refugees.", ok:true, why:"Giving refugees the right to work, move and farm helps them build lives where they are."},
     {t:"It is an example of civic integration tests.", why:"Nothing in the case involves courses or tests."},
     {t:"It shows that refugees are always returned home once their country is safe.", why:"This approach helps refugees settle where they are, not return."},
     {t:"It is assimilation forced by law.", why:"Nothing in the case forces refugees to give up their culture. It gives them rights to work and move."}]},
   {id:"e4u22-q55", lesson:"e4u22-l2", level:1, q:"What is acculturative stress?", options:[
     {t:"The strain of learning new rules, losing support and facing prejudice", ok:true, why:"Social support, language learning and a welcoming environment tend to ease it."},
     {t:"The excitement and joy of discovering a new culture in the first weeks", why:"Acculturation can bring joys too, but the term names the strain."},
     {t:"A legal status for new arrivals", why:"It is a psychological experience, not a legal status."},
     {t:"Another name for the melting pot", why:"The melting pot is a wider-society strategy; acculturative stress is a strain people feel."}]},
   {id:"e4u22-q56", lesson:"e4u22-l2", level:3, q:"Mina keeps her own culture at home and takes a full part in the wider society at work. A survey asks one question about her whole life and calls her “separated”. Which comment is most accurate?", options:[
     {t:"The label is misleading, because strategies differ by area of life.", ok:true, why:"At work she is closer to integration or assimilation. One label for a whole life can mislead, which is a standard critique of how the model is used."},
     {t:"The label is right, because she keeps her heritage culture.", why:"Keeping heritage culture is only one of Berry’s two questions. She also takes part in the wider society."},
     {t:"She must be marginalized.", why:"Marginalization means little connection to either culture. She is connected to both."},
     {t:"Berry’s model can’t describe her at all.", why:"It can, if it is applied area by area."}]},
   {id:"e4u22-q57", lesson:"e4u22-l8", level:2, q:"Selective acculturation, as Portes and Rumbaut described it, means…", options:[
     {t:"learning the new language and ways while keeping key parts of the parents’ culture", ok:true, why:"This includes the parents’ language, and it relies on community support. They linked it to better school results and less conflict between parents and children."},
     {t:"choosing which country to migrate to", why:"The term is about how children combine two cultures, not about destinations."},
     {t:"dropping the parents’ culture completely", why:"That is closer to assimilation. Selective acculturation keeps key parts of it."},
     {t:"a government test that children of migrants must take at school to show how well they have adapted", why:"It is a pattern in families’ lives, not a policy or test."}]},
   {id:"e4u22-q58", lesson:"e4u22-l3", level:1, q:"Which is a political transnational tie?", options:[
     {t:"Voting in a national election at a consulate abroad", ok:true, why:"Taking part in politics back home from abroad is a political tie."},
     {t:"Sending money for a sister’s school fees", why:"That is an economic tie, a remittance."},
     {t:"Joining a cousin’s wedding by video", why:"That is a social and cultural tie."},
     {t:"Importing spices from one’s home region", why:"Trade between two countries is an economic tie."}]},
   {id:"e4u22-q59", lesson:"e4u22-l3", level:2, q:"In a 3x1 matching scheme, three levels of government each add one peso for every peso migrants give. What share of a project’s money comes from the migrants?", options:[
     {t:"25%", ok:true, why:"There are four equal shares (the migrants plus three governments), so the migrants pay 1 of 4, or 25%."},
     {t:"33%", why:"That counts three shares. There are four: the migrants and three levels of government."},
     {t:"75%", why:"That is the governments’ combined share."},
     {t:"100%", why:"The governments add three matching shares."}]},
   {id:"e4u22-q60", lesson:"e4u22-l3", level:3, q:"After years abroad, Femi persuades his home town’s football club to hold open elections for its board, as his club abroad does. Meanwhile, his colleagues abroad start celebrating a festival he introduced. What do these two changes show?", options:[
     {t:"Social remittances can travel in both directions.", ok:true, why:"A practice traveled home, and a custom traveled to his new community, as Levitt and Lamba-Nieves stressed."},
     {t:"Social remittances only flow from rich to poor places.", why:"The second change flowed the other way."},
     {t:"Only money travels across borders.", why:"Both changes are ideas and practices, not money."},
     {t:"Femi has cut all ties with home.", why:"He is actively changing life at home, so he keeps strong ties."}]},
   {id:"e4u22-q61", lesson:"e4u22-l4", level:2, q:"Why did Robin Cohen describe diaspora types such as labor, trade and imperial, as well as victim?", options:[
     {t:"To show that scattering can come from work, trade or empire, not only disaster", ok:true, why:"He widened Safran’s focus on traumatic scattering."},
     {t:"To rank all the world’s diasporas by how much each of them has suffered over time", why:"His types are tools for comparison, not rankings of suffering or success."},
     {t:"To show that only victim diasporas are real", why:"He argued the opposite: diasporas form in several ways."},
     {t:"To count how many members each diaspora has", why:"The types are about how and why groups scattered, not their size."}]},
   {id:"e4u22-q62", lesson:"e4u22-l10", level:1, q:"What is diaspora engagement?", options:[
     {t:"Ways origin states reach out to emigrants and their descendants", ok:true, why:"It works through policies and institutions. Examples include diaspora offices, voting from abroad, dual citizenship and diaspora bonds."},
     {t:"A destination country’s integration courses", why:"Those are run by destination countries for newcomers. Engagement comes from the origin state."},
     {t:"Emigrants choosing to marry within their own community in the country where they live", why:"That is closer to boundary maintenance, one of Brubaker’s elements."},
     {t:"A treaty between two destination countries", why:"Engagement is about an origin state’s ties to its own people abroad."}]},
   {id:"e4u22-q63", lesson:"e4u22-l10", level:2, q:"What did Alan Gamlen (2014) show about diaspora institutions?", options:[
     {t:"They had become common around the world.", ok:true, why:"Ministries, offices and councils for diasporas had spread to many countries."},
     {t:"Only one country has ever created one.", why:"He found them in many countries, from the Philippines to Mexico and India."},
     {t:"They were all closed after 2000.", why:"Many were created after 2000, such as Mexico’s institute in 2003."},
     {t:"They exist only in rich countries.", why:"Many origin countries with large emigrant populations have them."}]},
   {id:"e4u22-q64", lesson:"e4u22-l10", level:2, q:"What did economists Ketkar and Ratha mean by a “patriotic discount” on diaspora bonds?", options:[
     {t:"Emigrants may accept lower interest out of attachment to the homeland.", ok:true, why:"That can make borrowing cheaper for the origin country."},
     {t:"Emigrants pay less tax at home.", why:"The idea is about the interest rate on bonds, not tax."},
     {t:"The bonds are free gifts to the homeland.", why:"Bonds are loans: buyers receive interest and their money back."},
     {t:"Governments sell the bonds at a discount, but only on national holidays.", why:"The “discount” is about a lower interest rate, not timing."}]},
   {id:"e4u22-q65", lesson:"e4u22-l10", level:3, q:"Critics of voting from abroad ask a particular question. Which one?", options:[
     {t:"Should people who don’t live with a law’s effects help choose it?", ok:true, why:"Supporters reply that emigrants are still citizens with ties and stakes at home."},
     {t:"Can citizens abroad read?", why:"That is not a serious argument in the debate."},
     {t:"Should destination countries count those votes?", why:"The votes are in the origin country’s elections; the destination doesn’t count them."},
     {t:"Should only diaspora bonds holders vote?", why:"No such rule is part of the debate."}]},
   {id:"e4u22-q66", lesson:"e4u22-l10", level:3, q:"Which critique of diaspora engagement do critics stress most?", options:[
     {t:"Some governments see diasporas mainly as sources of money and votes.", ok:true, why:"Supporters reply that engagement also protects emigrants’ rights and supports development at home."},
     {t:"Engagement always involves violence.", why:"Most of it is offices, votes and culture programs. Scaring critics abroad is a separate, darker practice."},
     {t:"Engagement always prevents emigrants from integrating in the country where they live.", why:"The lesson presents no such general finding."},
     {t:"Engagement is illegal under international law.", why:"States are free to offer services and rights to their citizens abroad."}]},
   {id:"e4u22-q67", lesson:"e4u22-l11", level:1, q:"What is reintegration?", options:[
     {t:"The process of settling back in after return: work, housing, social ties", ok:true, why:"It can be hard after many years away or after forced return."},
     {t:"Moving to a third country", why:"That is onward migration, not reintegration."},
     {t:"A test returnees must pass", why:"Reintegration is a process people go through, not a test."},
     {t:"Sending money home while abroad", why:"That is a remittance."}]},
   {id:"e4u22-q68", lesson:"e4u22-l11", level:2, q:"Which describes forced return?", options:[
     {t:"Deportation: removal against a person’s will", ok:true, why:"Forced return differs from voluntary and assisted voluntary return."},
     {t:"A retiree choosing to go home", why:"That is voluntary return (Cerase’s return of retirement)."},
     {t:"A student returning after graduation", why:"That is voluntary return after study."},
     {t:"Refugees going home by choice when it is safe", why:"That is voluntary repatriation, one of the durable solutions."}]},
   {id:"e4u22-q69", lesson:"e4u22-l11", level:2, q:"In China, returnees from study abroad are nicknamed *haigui*, a pun on “sea turtles”. What do skilled returnees like them often bring?", options:[
     {t:"Skills, contacts and money gained abroad", ok:true, why:"Saxenian traced engineers carrying these between Silicon Valley and places such as Taiwan, China and India."},
     {t:"Nothing that is useful at home", why:"Studies of skilled return describe new firms, skills and contacts."},
     {t:"Only debts", why:"Debts can follow forced return; skilled returnees often bring resources."},
     {t:"A new citizenship for their home country", why:"Return isn’t about changing the home country’s citizenship."}]},
   {id:"e4u22-q70", lesson:"e4u22-l5", level:2, q:"What does “salience” mean in research on attitudes to migration?", options:[
     {t:"How important people think the issue is", ok:true, why:"Dennison and others suggest salience can rise and fall quickly, while attitudes change slowly."},
     {t:"Whether people support or oppose migration", why:"That is the attitude itself. Salience is how important the issue feels."},
     {t:"The number of migrants in a country", why:"That is a population figure, not salience."},
     {t:"The share of news stories that mention migration", why:"Coverage can raise salience, but salience itself is how important people think the issue is."}]},
   {id:"e4u22-q71", lesson:"e4u22-l12", level:1, q:"In a hiring field experiment, what do researchers send to employers?", options:[
     {t:"Matched applications that differ only in the applicant’s name", ok:true, why:"If callbacks differ, the name is the only explanation left."},
     {t:"A survey asking employers whether they ever discriminate against applicants", why:"People may not answer honestly; a field experiment measures behavior."},
     {t:"Real migrants to apply in person", why:"Some studies do that, but the design described uses matched written applications."},
     {t:"Tax forms", why:"Tax forms are not part of this design."}]},
   {id:"e4u22-q72", lesson:"e4u22-l12", level:2, q:"Which design follows the same people over many years?", options:[
     {t:"A panel study", ok:true, why:"Surveying the same people again and again lets researchers follow changes."},
     {t:"A natural experiment", why:"That compares places affected and not affected by a sudden event."},
     {t:"A meta-analysis", why:"That combines the results of many studies."},
     {t:"A field experiment", why:"That sends matched applications or tests behavior directly."}]},
   {id:"e4u22-q73", lesson:"e4u22-l12", level:3, q:"Two studies estimate the fiscal impact of immigrants in the same country and reach different results. Which is the most likely reason?", options:[
     {t:"They made different accounting choices, such as for children’s schooling", ok:true, why:"The time span is another such choice. Whether children’s costs are assigned to parents, whether shared costs are included, and one year versus a lifetime can all change the result."},
     {t:"One of them must have invented its numbers, since honest studies always agree.", why:"Two fair sets of choices can give two different results. That does not mean anyone made up data."},
     {t:"Fiscal impacts can’t be estimated.", why:"They can, though the choices behind them must be stated."},
     {t:"Taxes are the same for everyone.", why:"Taxes and spending vary with age, work and income, which is why the choices matter."}]},
   {id:"e4u22-q74", lesson:"e4u22-l12", level:3, q:"A Stockholm study (2013) linked half to three-quarters of the gap in registered crime between men with and without immigrant parents to two factors. Which?", options:[
     {t:"Parents’ resources and neighborhood segregation", ok:true, why:"The study is limited to one city and period, but it shows how much of a gap social conditions can explain."},
     {t:"Religion and diet", why:"The study pointed to parents’ resources and segregation."},
     {t:"Weather and sports", why:"These were not the factors the study examined."},
     {t:"The country’s multicultural policies", why:"The study looked at family resources and where people lived."}]},
   {id:"e4u22-q75", lesson:"e4u22-l13", level:1, q:"Who is a gatekeeper in research?", options:[
     {t:"Someone who controls access to participants, such as an employer", ok:true, why:"A camp authority is another example. Gatekeepers can create pressure to take part, so recruiting through several routes helps."},
     {t:"The person who stores the data", why:"That is a data manager, not a gatekeeper."},
     {t:"A participant who refuses to answer questions and stops others from taking part", why:"Refusing is a participant’s right; a gatekeeper controls access to others."},
     {t:"The ethics committee", why:"An ethics committee reviews plans; gatekeepers control access to people."}]},
   {id:"e4u22-q76", lesson:"e4u22-l13", level:2, q:"What did Jacobsen and Landau (2003) call the “dual imperative” in refugee research?", options:[
     {t:"Research should be sound and also useful for policy, without cutting corners", ok:true, why:"They argued that the two goals must not lead researchers to cut ethical or method corners."},
     {t:"Researchers must interview two people for every question", why:"The term is about two goals of research, not sample size."},
     {t:"Refugees must give consent twice", why:"Consent is ongoing, but that isn’t what the term means."},
     {t:"Research must be published in two languages", why:"Sharing findings accessibly is good practice, but the term means sound and useful research."}]},
   {id:"e4u22-q77", lesson:"e4u22-l13", level:2, q:"A researcher wants to upload interview recordings to a free online tool that transcribes them. What should she check first?", options:[
     {t:"Where the files go, who can see them, and whether her ethics approval allows it", ok:true, why:"Recordings may end up on someone else’s servers, which could put participants at risk."},
     {t:"Only whether the tool is fast", why:"Speed matters less than the safety of the participants’ data."},
     {t:"Nothing: online tools are always private", why:"Many tools store or reuse uploaded files; check before uploading."},
     {t:"Whether the participants have social media accounts that could be linked to them", why:"That is unrelated to the safety of the recordings."}]},
   {id:"e4u22-q78", lesson:"e4u22-l13", level:3, q:"Mohan, who grew up in the same migrant community he is studying, plans interviews there. Which positionality note is the most reflexive?", options:[
     {t:"“People may trust me more, but some may fear gossip, so I will meet them privately.”", ok:true, why:"He will also explain how he protects what they say. It names an advantage, a risk and a concrete step, which is what reflexivity asks."},
     {t:"“As an insider who knows everyone, my results will be completely objective and free of bias.”", why:"Being an insider brings its own pressures; no researcher’s position is neutral."},
     {t:"“My background doesn’t matter, so I won’t mention it.”", why:"Positionality asks researchers to think about how who they are shapes the research."},
     {t:"“I will tell participants what answers I expect.”", why:"That would push people toward answers, the opposite of careful research."}]}
  ]
});

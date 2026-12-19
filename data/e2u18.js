/* Social Science Primers · Political Science Unit 2 (display Unit 14) · States, constitutions and systems of government (written Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u18", track:"e2", n:14, title:"States, constitutions and systems of government", icon:"📜",
  blurb:"Twelve lessons on how states share out power. Learn what constitutions do and how they change. Compare unitary and federal states. See how the branches of government check each other. Then compare three ways to run a government, with examples from every region. Learn how coalitions form and how governments fall. See what lawmakers, ministers, officials and local councils do. Sort regimes from democracy to autocracy, and learn how three indices measure them. Last, compare two invented countries.",
  goals:[
    "Explain what constitutions do. Tell codified from uncodified ones. Describe how they are changed and protected",
    "Compare unitary, federal and devolved states. Explain the separation of powers and checks and balances",
    "Explain how governments form and fall in the three main systems. Include coalitions and minority governments",
    "Describe the work of lawmakers, ministers, officials and local councils. Explain why some parliaments have two chambers",
    "Place regimes on a scale from closed autocracy to liberal democracy. Explain hybrid regimes. Explain how regimes gain or lose democracy",
    "Describe how V-Dem, Freedom House and the EIU Democracy Index measure democracy, and why their results differ"
  ],
  read:[
    {book:"ospol", where:"Chapter 9 “Legislatures” (sections 9.1–9.4), Chapter 10 “Executives, Cabinets, and Bureaucracies” (sections 10.1–10.7) and Chapter 13 “Governing Regimes” (sections 13.1–13.3)", note:"The free OpenStax textbook that goes with the Political Science primer. Read each section after the matching lesson. Many of its examples are from the United States; the lessons add examples from other regions."},
    {book:"soc", where:"Chapter 17 “Government and Politics”, section 17.2 “Forms of Government”", note:"A short sociology view of monarchy, oligarchy, dictatorship and democracy, for Lesson 10."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What constitutions do ===================== */
  {id:"e2u18-l1", title:"What constitutions do: the rules about the rules", minutes:75,
   hook:{q:"One of these countries has no single document called “the constitution”. Which one?", options:["India","The United Kingdom","Japan","South Africa"], answer:1, reveal:"**The United Kingdom.** Its constitution is spread across ordinary laws, court decisions and long-standing habits called conventions. New Zealand and Israel are similar. India, Japan and South Africa each have one main written document. Both kinds do the same basic jobs, and this lesson explains what those jobs are."},
   goals:[
     "Say what Units 13–16 of the Social Science Primers cover, and where this unit fits",
     "Name five jobs that constitutions do, with an example of each",
     "Tell a codified constitution from an uncodified one. Explain what a constitutional convention is",
     "Explain why a constitution on paper can differ from how power is used in practice"
   ],
   learn:[
    {h:"Rules about the rules", body:[
      {lead:"Every group that decides things together needs rules about how it decides."},
      "Picture a football club run by its members. It has rules for the game itself. It also has rules about the club: who can join, how the committee is chosen, who spends the money, and how members can change the rules. The second kind of rule is different. It is a rule **about** the rules.",
      "A [[constitution]] is this second kind of rule for a whole country. It sets up the main parts of government. It says who may make laws, who carries them out and who settles disputes about them. It says how those people are chosen and how they can be removed. Most constitutions also list rights that the government must respect.",
      "In Unit 13 you met [[power]], [[authority]] and [[legitimacy]], and the idea of {{the-state|the state}}. A constitution is one of the main ways a state turns raw power into authority. It says, in effect: these people may make decisions for everyone, but only in these ways and only within these limits.",
      {key:"A constitution is the set of basic rules that creates a government, gives it powers, limits those powers and says how the rules themselves can change."}
    ]},
    {h:"Where this unit fits", body:[
      "This is Unit 14 of the Social Science Primers, the second of four Political Science units. Unit 13 asked what politics is. This unit looks at the **structures** that states build: constitutions, layers of government, branches of government and types of regime. Unit 15 looks at elections, parties and public opinion. Unit 16 looks at rights, courts and the rule of law.",
      "Political scientists who compare these structures across countries work in a subfield called [[comparative-politics|comparative politics]]. They ask questions such as: why do some countries have a president and others a prime minister? Does it matter whether a country is federal? Why do some democracies become less democratic? You will meet all three questions in this unit.",
      {table:[["Lessons","Big question"],["1–2","What do constitutions do, and how do they change?"],["3–4","How is power divided between places and between branches?"],["5–7","How do governments form, survive and fall?"],["8–9","What do legislatures, executives, civil servants and local councils do?"],["10–11","What kinds of regime exist, and how do we measure democracy?"],["12","How can you compare two countries’ institutions?"]]}
    ]},
    {h:"Five jobs a constitution does", body:[
      "Constitutions differ a lot in length and style. India’s is one of the longest in the world. The United States’ is one of the shortest. Still, most constitutions do the same five jobs.",
      {ol:[
        "**Create institutions.** It sets up a legislature, an executive and courts, and says how their members are chosen.",
        "**Divide power.** It shares power between branches of government and often between national and regional governments.",
        "**Limit power.** It says what the government may not do, and how leaders can be removed.",
        "**State rights.** Most constitutions include a list of rights, often called a bill of rights (Unit 16 looks at these).",
        "**Express identity and aims.** Many begin with a preamble, a short opening statement of who “the people” are and what the state is for."
      ]},
      {table:[["Job","An example (check the text on constituteproject.org)"],["Create institutions","Japan’s 1947 constitution creates the Diet, with two houses, as “the highest organ of state power”."],["Divide power","Kenya’s 2010 constitution creates 47 counties. Each one has its own elected government."],["Limit power","Germany’s Basic Law of 1949 says some of its principles can never be removed, even by amendment."],["State rights","South Africa’s 1996 Bill of Rights includes rights of access to housing and health care, and a right to basic education."],["Express identity","India’s preamble calls the country a “sovereign socialist secular democratic republic”."]]},
      {h:"Your turn 1"},
      "In your notes, write which of the five jobs each sentence does. Answers are at the start of the next section.",
      {ol:[
        "“The President shall hold office for a term of five years.”",
        "“No law shall be made that establishes a state religion.”",
        "“We, the people of this land, united in our diversity…”",
        "“The country is divided into nine provinces, each with a legislature.”"
      ]}
    ]},
    {h:"Codified and uncodified constitutions", body:[
      "**Answers to Your turn 1.** (1) Create institutions: it sets the president’s term. (2) Limit power: it forbids the legislature from doing something. (3) Express identity: it is a preamble. (4) Divide power: it shares power with regions.",
      "Most countries keep their main constitutional rules in one document, usually called “the constitution”. This is a [[written-constitution|codified constitution]]. “Codified” means collected into one code. Japan, India, Brazil, Kenya and Indonesia are examples.",
      "A few countries have an [[uncodified-constitution|uncodified constitution]]. Their basic rules exist, but they are spread across several places. The United Kingdom is the best-known case. Its rules are found in ordinary laws such as the Parliament Acts of 1911 and 1949, in court decisions and in conventions.",
      "New Zealand is similar. Its Constitution Act 1986 covers some basic rules, but many others are in other laws, in the Treaty of Waitangi of 1840 and in conventions. Israel has a series of Basic Laws, passed one at a time since 1958, instead of one complete document.",
      "A **constitutional convention** is an unwritten rule that political leaders follow because everyone expects them to. For example, in the United Kingdom the monarch gives formal agreement to laws passed by Parliament. No written law says the monarch must agree, but no monarch has refused since 1708. Codified constitutions also have conventions around them.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-sage" x="8" y="10" width="324" height="120" rx="12" stroke-width="2"/><text x="170" y="34" text-anchor="middle">Codified</text><text class="s" x="170" y="52" text-anchor="middle">one main document holds the basic rules</text><rect class="d-panel" x="110" y="64" width="120" height="56" rx="6" stroke-width="1.5"/><text x="170" y="88" text-anchor="middle">“The</text><text x="170" y="106" text-anchor="middle">Constitution”</text><rect class="d-lup" x="8" y="146" width="324" height="146" rx="12" stroke-width="2"/><text x="170" y="170" text-anchor="middle">Uncodified</text><text class="s" x="170" y="188" text-anchor="middle">the basic rules are spread across sources</text><rect class="d-panel" x="20" y="200" width="142" height="36" rx="6" stroke-width="1.5"/><text x="91" y="223" text-anchor="middle">Key laws</text><rect class="d-panel" x="178" y="200" width="142" height="36" rx="6" stroke-width="1.5"/><text x="249" y="223" text-anchor="middle">Court decisions</text><rect class="d-panel" x="20" y="246" width="142" height="36" rx="6" stroke-width="1.5"/><text x="91" y="269" text-anchor="middle">Conventions</text><rect class="d-panel" x="178" y="246" width="142" height="36" rx="6" stroke-width="1.5"/><text x="249" y="269" text-anchor="middle">Treaties, old texts</text></svg>', alt:"Two boxes. The top box, Codified, shows one document labeled The Constitution that holds the basic rules. The bottom box, Uncodified, shows four smaller boxes: key laws, court decisions, conventions, and treaties or old texts. The basic rules are spread across these sources.", cap:"Codified and uncodified constitutions do the same jobs. The difference is where the rules are written down."},
      {warn:"“Unwritten constitution” is a common name for an uncodified one, but it is misleading. Most of the United Kingdom’s constitutional rules are written down. They are just not collected in one document."}
    ]},
    {h:"Paper and practice", body:[
      "A constitution is a set of promises. Whether the promises are kept depends on people and institutions. Some governments follow their constitution closely. Others ignore parts of it.",
      "The Soviet Union’s constitution of 1936 listed freedom of speech, of the press and of assembly. In the same years, the state arrested and killed very large numbers of its own people. The words on paper did not limit the people in power. The legal scholars David Law and Mila Versteeg call constitutions like this “sham constitutions”.",
      "The opposite also happens. Practice can be more stable than the paper suggests. The United Kingdom’s rules can, in law, be changed by an ordinary act of Parliament. In practice, conventions, courts, voters and the media make big changes hard.",
      "Constitutions change more often than many people think. The Comparative Constitutions Project has collected national constitutions since 1789. Its researchers found that only about half of national constitutions last more than 19 years. The United States’ constitution (in force since 1789) and Norway’s (1814) are unusually old.",
      {tip:"When you read about a country’s constitution, ask two questions. What does the text say? And what do the courts, the leaders and the public actually do with it?"},
      {ex:"South Africa’s 1996 constitution has 14 chapters. Here are some of them, and the job each one does.\nChapter 1, Founding Provisions: express identity. It states the founding values.\nChapter 2, Bill of Rights: state rights.\nChapter 4, Parliament, and Chapter 5, The President and National Executive: create institutions.\nChapter 6, Provinces, and Chapter 7, Local Government: divide power between places.\nChapter 8, Courts and Administration of Justice: create institutions and limit power.\nChapter 9, State Institutions Supporting Constitutional Democracy: limit power. It creates bodies such as the Public Protector. This official looks into complaints about government.\nOne chapter can do more than one job. Courts are institutions. They also limit the other branches.", label:"Worked example: reading a table of contents"}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A country without one constitutional document has no constitution.","It has an uncodified constitution: the rules are spread across laws, court decisions and conventions."],["A constitution is only a list of rights.","Rights are one job. Constitutions also create institutions, divide and limit power, and set out identity and aims."],["If the constitution says it, it happens.","Some constitutions are not followed. Practice depends on courts, leaders, voters and other institutions."],["Constitutions last for centuries.","A few do. Only about half of national constitutions since 1789 have lasted more than 19 years."],["“Unwritten” means nothing is written down.","Most uncodified rules are written in laws and court decisions. They are not gathered into one text."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["constitution","written-constitution","uncodified-constitution","comparative-politics","legitimacy"]}
    ]}
   ],
   try:[
    {id:"e2u18-l1-x1", after:2, type:"sort", q:"Which job does each part of a constitution mainly do?", buckets:["Create institutions","Limit power","State rights","Express identity"], items:[
      {t:"“There shall be a Supreme Court of nine judges.”", b:0, why:"It sets up a body and says how big it is: creating an institution."},
      {t:"“Parliament may not pass a law that extends its own term of office.”", b:1, why:"It forbids the legislature from doing something that would keep it in power longer. That limits power."},
      {t:"“Everyone has the right to basic education.”", b:2, why:"It is written as a right that belongs to everyone."},
      {t:"“We, the people, mindful of our shared history and many languages…”", b:3, why:"Preambles like this say who “the people” are. That is the identity job."},
      {t:"“The National Assembly consists of 300 members elected for five years.”", b:0, why:"It creates the legislature and says how it is formed."},
      {t:"“The President may serve no more than two terms.”", b:1, why:"A term limit restricts how long one person can hold power."}
    ]},
    {id:"e2u18-l1-x2", after:3, type:"mcq", q:"Which statement about the United Kingdom’s constitution is accurate?", options:[
      {t:"It is uncodified: its rules are in several laws, court decisions and conventions.", ok:true, why:"Right. The basic rules exist and are mostly written down, but not in one document."},
      {t:"It does not exist, because there is no document called “the constitution”.", why:"A constitution is a set of basic rules, wherever they are written. The United Kingdom has these rules."},
      {t:"It is codified in the Parliament Acts of 1911 and 1949, which together form its single main text.", why:"Those Acts are two important sources, but they cover only part of the rules. No single document holds them all."},
      {t:"Nothing in it is written down; it is all conventions.", why:"Conventions are one source. Most rules are in written laws and court decisions."}
    ]},
    {id:"e2u18-l1-x3", after:3, type:"match", q:"Match each country to how its basic constitutional rules are kept.", pairs:[
      ["Japan","One codified document in force since 1947","Japan’s constitution is a single document. It has never been amended."],
      ["Israel","A series of Basic Laws passed one at a time since 1958","Israel has no single constitutional document. It has built a set of Basic Laws over time."],
      ["New Zealand","A 1986 Act, other laws, the Treaty of Waitangi and conventions","New Zealand’s rules are uncodified and spread across several sources."],
      ["South Africa","One codified document from 1996 with 14 chapters","South Africa wrote a new constitution after apartheid ended. It is one single document."]
    ]},
    {id:"e2u18-l1-x4", after:4, type:"spot", q:"A student wrote this summary. Tap the parts that are wrong.", ask:"is wrong", parts:[
      "Constitutions ", {t:"create institutions and limit their power", flag:false, why:"Correct. These are two of the five main jobs."}, ". ",
      {t:"A country with no single constitutional document has no constitution", flag:true, why:"Wrong. It has an uncodified constitution, with rules spread across several sources."}, ". ",
      {t:"A constitutional convention is an unwritten rule. Leaders follow it because everyone expects them to", flag:false, why:"Correct. That is the meaning of a convention."}, ". ",
      {t:"If a right is in the constitution, the government always respects it", flag:true, why:"Wrong. Some constitutions are not followed. The Soviet constitution of 1936 listed freedoms that the state did not respect."}, ". ",
      {t:"Most national constitutions last for more than a century", flag:true, why:"Wrong. Research from the Comparative Constitutions Project found that only about half of national constitutions last more than 19 years."}, "."
    ]},
    {id:"e2u18-l1-x5", after:4, type:"mcq", q:"Country R’s constitution promises a free press. Yet journalists who criticize the government are often jailed, and the courts never stop it. What is the best description?", options:[
      {t:"The constitution on paper differs from practice. The text does not limit the people in power.", ok:true, why:"Right. Promises on paper matter only if institutions such as courts and the public make leaders keep them."},
      {t:"Country R has no constitution.", why:"It has one: a document that sets out rules and rights. The problem is that the rules are not followed."},
      {t:"Country R has an uncodified constitution.", why:"Codified or uncodified describes where rules are written. It says nothing about whether they are followed."},
      {t:"A free press is not a constitutional right in any country, so the promise in Country R’s text has no meaning.", why:"Many constitutions do protect press freedom. The issue here is the gap between text and practice."}
    ]},
    {id:"e2u18-l1-x6", after:5, type:"explain", q:"A friend says: “The United Kingdom has no constitution, because it never wrote one.” Explain why a political scientist would disagree.", size:"3–4 sentences", model:"A constitution is the set of basic rules that creates a government, gives it powers and limits them. The United Kingdom has those rules, so it has a constitution. Its constitution is uncodified: the rules are spread across ordinary laws such as the Parliament Acts, court decisions and conventions, instead of one document. Most of these rules are written down, so “unwritten” is also misleading.", points:["Defines a constitution as basic rules, not one document","Says the UK’s constitution is uncodified","Names at least two sources, such as laws, court decisions or conventions","Notes that most of the rules are written down"]}
   ],
   apply:{
    intro:"These tasks help you read real constitutions. They are free and private. You don’t need an account.",
    tasks:[
     {t:"Read a constitution’s table of contents", how:[
       "Open constituteproject.org. It has the text of almost every national constitution in English.",
       "Choose your own country, or any country you are curious about. If its constitution is uncodified, choose another country for this task.",
       "Open the table of contents. Don’t read the whole text.",
       "Next to each chapter or part, write its main job. Choose from: create institutions, divide power, limit power, state rights or express identity."
     ], write:"Country… year of the constitution… Chapter 1 is about… it mainly does this job… The job I found most space for…"},
     {t:"Find a preamble", how:[
       "In the same constitution, read the preamble (the opening statement), if there is one.",
       "Note which words describe who “the people” are and what the state is for."
     ], write:"The preamble says the people are… The state’s aims are… One word that surprised me…"}
    ],
    proof:"Notes that match each part of one constitution to a job, and the key words of its preamble."
   },
   read:[
    {book:"ospol", where:"Chapter 13, section 13.1 “Contemporary Government Regimes: Power, Legitimacy, and Authority”", note:"Background reading: it explains how governments use constitutions to turn power into authority."},
    {book:"ospol", where:"Chapter 1, section 1.6 “Individuals, Groups, Institutions, and International Relations”", note:"A short map of the whole textbook, including the institutions this unit covers."}
   ]
  },
  /* ===================== LESSON 2 · Changing constitutions ===================== */
  {id:"e2u18-l2", title:"Changing a constitution: amendment and entrenchment", minutes:75,
   hook:{q:"Japan’s constitution came into force in 1947. How many times has it been amended since then?", options:["Never","3 times","18 times","More than 50 times"], answer:0, reveal:"**Never.** Changing it needs two-thirds of all members in each house of the Diet and then a majority in a national referendum. That has never happened. India’s constitution, which came into force in 1950, has been amended more than 100 times. This lesson explains why some constitutions change often and others almost never."},
   goals:[
     "Explain why constitutions are usually harder to change than ordinary laws",
     "Describe the main ways of amending a constitution, with examples from several regions",
     "Calculate whether a vote reaches a supermajority",
     "Explain clauses that can never be changed, and the debate about them. Name other ways a constitution can change"
   ],
   learn:[
    {h:"Hard to change, on purpose", body:[
      {lead:"If one vote could change the rules of the game, the winners could rewrite the rules to stay in power."},
      "Think again of the members’ football club. The committee can choose this season’s training times by a simple vote. But the club’s rules say a change to how the committee is elected needs two-thirds of all members at a general meeting. The rules about the rules are protected more strongly than everyday decisions.",
      "Most constitutions work the same way. A [[constitutional-amendment|constitutional amendment]] is a formal change to the text of a constitution. Most constitutions require more for an amendment than for an ordinary law. This extra protection is called [[entrenchment]]. An entrenched rule can be changed only by a special, harder procedure.",
      "The British legal writer James Bryce described this in 1901 with two words. A **flexible** constitution can be changed like ordinary law. A **rigid** constitution needs a special procedure. Today almost every codified constitution is rigid to some degree. The United Kingdom’s uncodified constitution is the classic flexible case, though conventions and politics make big changes hard in practice.",
      {key:"Entrenchment protects the basic rules from a passing majority. The price is that needed changes also become harder."}
    ]},
    {h:"Ways to amend", body:[
      "Constitutions use four main tools to make amendment harder. Many combine two or more of them.",
      {table:[["Tool","What it means","Example (check on constituteproject.org)"],["Supermajority","More than half is needed, such as two-thirds of all members.","Germany: two-thirds of the Bundestag and two-thirds of the votes in the Bundesrat."],["Referendum","Voters must approve the change.","Japan: two-thirds in each house of the Diet, then a majority of votes cast in a referendum."],["Regions agree","States or provinces must approve.","United States: two-thirds of both houses of Congress, then three-quarters of the states."],["Tiers","Different parts need different levels of support.","South Africa: 75% of the National Assembly to change section 1 (its founding values); two-thirds for most other parts."]]},
      "A [[supermajority]] is any required level of support above a simple majority. “Two-thirds of all members” is stricter than “two-thirds of those voting”, because members who stay away count against the change.",
      "Referendums also come in different forms. In Australia, a change needs a **double majority**: a majority of voters across the country, and a majority of voters in at least four of the six states. Only 8 of the 45 proposals put to voters since 1901 have passed. The most recent vote was in 2023.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e2u18-l2-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="70" y="8" width="200" height="40" rx="8" stroke-width="1.5"/><text x="170" y="33" text-anchor="middle">Amendment proposed</text><path class="d-ink" d="M170 48 L170 74" stroke-width="2" marker-end="url(#e2u18-l2-ar)"/><rect class="d-sage" x="40" y="76" width="260" height="56" rx="8" stroke-width="2"/><text x="170" y="100" text-anchor="middle">Legislature votes</text><text class="s" x="170" y="118" text-anchor="middle">often a supermajority, e.g. two-thirds</text><path class="d-ink" d="M110 132 L70 168" stroke-width="2" marker-end="url(#e2u18-l2-ar)"/><path class="d-ink" d="M170 132 L170 168" stroke-width="2" marker-end="url(#e2u18-l2-ar)"/><path class="d-ink" d="M230 132 L270 168" stroke-width="2" marker-end="url(#e2u18-l2-ar)"/><rect class="d-gold" x="6" y="170" width="104" height="70" rx="8" stroke-width="2"/><text x="58" y="196" text-anchor="middle">Done</text><text class="s" x="58" y="214" text-anchor="middle">(e.g. Germany)</text><rect class="d-gold" x="118" y="170" width="104" height="70" rx="8" stroke-width="2"/><text x="170" y="196" text-anchor="middle">Referendum</text><text class="s" x="170" y="214" text-anchor="middle">(e.g. Japan,</text><text class="s" x="170" y="230" text-anchor="middle">Australia)</text><rect class="d-gold" x="230" y="170" width="104" height="70" rx="8" stroke-width="2"/><text x="282" y="196" text-anchor="middle">Regions</text><text x="282" y="214" text-anchor="middle">approve</text><text class="s" x="282" y="230" text-anchor="middle">(e.g. USA)</text><rect class="d-rose" x="40" y="262" width="260" height="60" rx="8" stroke-width="2"/><text x="170" y="286" text-anchor="middle">Some clauses can never</text><text x="170" y="306" text-anchor="middle">be amended (e.g. Germany)</text></svg>', alt:"A flow chart. An amendment is proposed, then the legislature votes, often needing a supermajority such as two-thirds. Then there are three paths: done (for example Germany), a referendum (for example Japan and Australia), or regions approve (for example the United States). A red box at the bottom says some clauses can never be amended, for example in Germany.", cap:"Most amendment procedures start in the legislature. Some then add voters or regions. A few clauses cannot be changed at all."}
    ]},
    {h:"Doing the math of a supermajority", body:[
      "Supermajority rules are often written as a fraction of **all** members. You need to round up, because a member cannot vote in part.",
      {ex:"South Africa’s National Assembly has 400 members.\nMost of the constitution needs two-thirds of members to vote yes. 400 × 2 ÷ 3 = 266.67. Nobody can cast part of a vote. So the bill needs **267** yes votes.\nSection 1 needs 75% of members. 400 × 0.75 = **300** yes votes.\nA simple majority of all members is more than 200. That is **201** votes.\nA party with 250 seats could pass ordinary laws alone. It could not change the constitution alone.", label:"Worked example: counting a supermajority"},
      {h:"Your turn 1"},
      "A legislature has 150 members. An amendment needs three-fifths of all members. In your notes, work out how many yes votes it needs. Then say whether 89 yes votes are enough. The answer is at the start of the next section."
    ]},
    {h:"Clauses that can’t be changed", body:[
      "**Answer to Your turn 1.** Three-fifths of 150 is 150 × 3 ÷ 5 = 90. The amendment needs 90 yes votes, so 89 is one vote short.",
      "Some constitutions go further. They say that certain parts can **never** be amended. Germany’s Basic Law of 1949 is the famous case. Its Article 79(3) forbids any amendment that touches the division of the country into states (Länder) or the principles in Articles 1 and 20. These cover human dignity, democracy, federalism and the rule of law. People call this an “eternity clause”.",
      "Brazil’s 1988 constitution also lists “stone clauses”. Article 60 says no amendment may abolish the federal form of the state. None may abolish the direct, secret, universal and periodic vote. The separation of powers and individual rights and guarantees are also protected.",
      "In some countries, courts created limits that the text does not state. In 1973, in the case known as *Kesavananda Bharati*, India’s Supreme Court decided that Parliament can amend any part of the constitution, but cannot destroy its **basic structure**. Courts in several other countries have since used similar ideas.",
      {h:"Two sides of the debate"},
      {list:[
        "**Supporters** say these limits stop a leader or a passing majority from ending democracy by legal steps. Germany wrote its clause soon after the Nazi period. The Nazi party had used legal steps to help destroy the democracy before it.",
        "**Critics** say these limits let unelected judges block the will of the people, or tie today’s voters to choices made by people long ago. They ask who should have the final word on what is “basic”."
      ]}
    ]},
    {h:"How often constitutions change, and change without amendment", body:[
      "Countries amend their constitutions at very different rates.",
      {table:[["Country","Amendments (as of December 2026)"],["Japan (in force 1947)","None"],["United States (in force 1789)","27; the most recent in 1992"],["India (in force 1950)","More than 100"],["Australia (in force 1901)","8 of 45 proposals passed"]]},
      "Researchers point to several reasons. A harder procedure means fewer amendments. A long and detailed text, like India’s, needs updating more often than a short one. Political culture matters too: in some countries, changing the constitution is a normal part of politics, and in others it feels close to unthinkable.",
      "Constitutions also change **without** amendment. Courts give new interpretations. Conventions grow or fade. Governments read the text in new ways. For example, in 2014 Japan’s cabinet adopted a new official interpretation of Article 9 (see {{constitution-of-japan|the Constitution of Japan}}), the article on war and armed forces. It allowed some forms of collective self-defense without changing a word. Supporters and critics still disagree about whether this was proper.",
      "Sometimes a country replaces its whole constitution. South Africa held its first democratic election in 1994. Then an elected Constitutional Assembly wrote the 1996 constitution. Chile’s voters said no to two new draft constitutions, in 2022 and 2023. So the old one stayed in force."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A constitution can be changed like any other law.","Most need a supermajority, a vote of the people, the regions’ approval, or a mix."],["“Two-thirds” always means two-thirds of those present.","Many constitutions require two-thirds of all members, which is harder."],["A constitution that is never amended never changes.","Interpretation, court decisions and conventions can change how it works."],["Unamendable clauses are found only in Germany.","Brazil, India (through its courts) and other countries have similar limits."],["Many amendments mean a weak constitution.","Often they reflect an easier procedure or a long, detailed text."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["constitutional-amendment","entrenchment","supermajority","constitution"]}
    ]}
   ],
   try:[
    {id:"e2u18-l2-x1", after:2, type:"order", q:"Put the steps for amending Japan’s constitution (Article 96) in the correct order.", items:[
      {t:"A draft amendment is proposed in the Diet", why:"Amendments must start in the Diet, Japan’s legislature."},
      {t:"Two-thirds or more of all members of each house vote for it", why:"Both houses must reach a two-thirds supermajority of all their members."},
      {t:"It is put to the people in a referendum", why:"After the Diet, voters must ratify the change."},
      {t:"A majority of votes cast approve it", why:"The referendum needs a majority of the votes cast."},
      {t:"The Emperor promulgates it in the name of the people", why:"Promulgation, the formal announcement, is the last step. It is a ceremonial act."}
    ]},
    {id:"e2u18-l2-x2", after:3, type:"number", q:"South Africa’s National Assembly has 400 members. To amend the Bill of Rights, at least two-thirds of all members must vote yes (and six provinces must agree in the second chamber). What is the smallest number of yes votes needed in the National Assembly?", answer:267, tol:0, unit:"votes", why:"Two-thirds of 400 = 400 × 2 ÷ 3 = 266.67. A vote can’t be split, so round up: 267 votes.", wrongs:[
      {v:266, tol:0, why:"266 is less than 266.67, so it falls short of two-thirds. Always round up for a supermajority."},
      {v:201, tol:0, why:"201 is a simple majority of all members. A constitutional amendment needs two-thirds."},
      {v:300, tol:0, why:"300 is 75%, the level needed to change section 1. The Bill of Rights needs two-thirds."},
      {v:133, tol:1, why:"About 133 is one-third. Two-thirds is twice as many."}
    ]},
    {id:"e2u18-l2-x3", after:4, type:"mcq", q:"Germany’s Basic Law says no amendment may touch the principles of human dignity, democracy and federalism. What is this kind of rule called?", options:[
      {t:"A constitutional convention", why:"A convention is unwritten. This rule is written in Article 79(3)."},
      {t:"An unamendable or “eternity” clause", ok:true, why:"Right. It protects certain principles from any amendment, however large the majority."},
      {t:"A double majority", why:"A double majority is a referendum rule, as in Australia. This rule forbids some changes completely."},
      {t:"The basic structure doctrine", why:"That doctrine was created by India’s Supreme Court, not written into Germany’s text."}
    ]},
    {id:"e2u18-l2-x4", after:4, type:"match", q:"Match each country to the way it protects its constitution.", pairs:[
      ["Australia","Referendum with a double majority: voters nationally and in most states","Section 128 needs a national majority and a majority in at least four of six states."],
      ["United States","Two-thirds of both houses of Congress, then three-quarters of the states","Article V gives the states a central role."],
      ["India","A court doctrine that protects the “basic structure”","The Supreme Court set this limit in 1973, in the Kesavananda Bharati case."],
      ["Brazil","“Stone clauses” that forbid abolishing federalism or the vote","The 1988 constitution lists principles that no amendment may abolish."]
    ]},
    {id:"e2u18-l2-x5", after:5, type:"sort", q:"Is each change a formal amendment or a change without amendment?", buckets:["Formal amendment","Change without amendment"], items:[
      {t:"Voters approve a new article in a referendum after a two-thirds vote in the legislature", b:0, why:"The text itself changes through the formal procedure."},
      {t:"A top court gives a new reading of an old article", b:1, why:"The words stay the same. The meaning applied to them changes."},
      {t:"Leaders stop following a long-standing unwritten practice", b:1, why:"Conventions are not in the text, so their decline changes practice without amendment."},
      {t:"A government adopts a new official interpretation of an article", b:1, why:"Like Japan’s 2014 reading of Article 9, this changes how the text is applied, not the text."},
      {t:"The legislature and three-quarters of the states approve new wording", b:0, why:"This is the formal United States procedure, which changes the text."}
    ]},
    {id:"e2u18-l2-x6", after:5, type:"explain", q:"Why do most constitutions make amendment harder than passing an ordinary law? Give one reason for, and one cost of, this design.", size:"3–4 sentences", model:"Constitutions set the rules that decide who holds power and how. If a simple majority could change them, the winners of one election could rewrite the rules to keep power or remove rights. Entrenchment, through supermajorities, referendums or regional approval, protects the basic rules from a passing majority. The cost is that useful or widely wanted changes also become hard, and present voters may be bound by choices made long ago.", points:["Says entrenchment protects the basic rules or rights from a temporary majority","Names a tool such as a supermajority, referendum or regional approval","Names a cost, such as blocking wanted changes or binding future generations"]}
   ],
   apply:{
    intro:"These tasks use real constitutions. They are free and private.",
    tasks:[
     {t:"Find the amendment rule", how:[
       "Go to constituteproject.org. Open a constitution: your own country’s, or any other.",
       "Use the search box or the topic list to find “amendment”.",
       "Note who can propose an amendment, what level of support is needed, and whether voters or regions must agree.",
       "Check whether any part can never be amended."
     ], write:"Country… who proposes… level of support needed… voters or regions? … any parts that can’t be changed? …"},
     {t:"Compare two procedures", how:[
       "Choose a second country from a different region.",
       "Write which procedure looks harder to use, and why."
     ], write:"Country A needs… Country B needs… I think … is harder because…"}
    ],
    proof:"Notes on the amendment rules of two constitutions from different regions, with a judgment about which is harder to use."
   },
   read:[
    {book:"ospol", where:"Chapter 13, section 13.1 “Contemporary Government Regimes: Power, Legitimacy, and Authority”", note:"Background reading: the parts on legitimacy show why the rules about changing the rules matter."}
   ]
  },
  /* ===================== LESSON 3 · Unitary, federal and devolved states ===================== */
  {id:"e2u18-l3", title:"Unitary, federal and devolved states: dividing power between places", minutes:75,
   hook:{q:"The Forum of Federations, an international body that studies federal countries, counts roughly 25 of them. About what share of the world’s people live in them?", options:["About 10%","About 25%","About 40%","About 70%"], answer:2, reveal:"**About 40 percent.** Federal countries are a small share of the world’s states, but they include very large ones: India, the United States, Brazil, Mexico, Nigeria and Pakistan, among others. This lesson explains what makes a country federal, and how it differs from a unitary state with regions."},
   goals:[
     "Explain the difference between a unitary state and a federal state",
     "Explain devolution and decentralization. Say why a devolved state is not a federation",
     "Give examples of each arrangement from several regions",
     "Describe the main arguments for and against federalism"
   ],
   learn:[
    {h:"Layers of government", body:[
      {lead:"Almost every country has more than one layer of government."},
      "There is a national government. There are usually regions with names like states, provinces, prefectures or counties. And there are local councils for cities, towns and villages. The question for this lesson is: **who decides what each layer may do, and can that be taken away?**",
      "Think of two shops. In the first, a single owner runs several branches. Branch managers make many choices, but the owner can change their jobs or close a branch whenever she likes. In the second, several shop owners join together into one company. Their agreement says which decisions belong to the company and which stay with each shop. Neither side can change that agreement alone.",
      "The first shop is like a [[unitary-state|unitary state]]. The second is like a federation. Most of the world’s states are unitary. A minority are federal, but they include some of the largest countries."
    ]},
    {h:"Federal states", body:[
      "[[federalism|Federalism]] is a system in which the constitution divides power between a national (federal) government and regional governments. Each level has some powers of its own. The national government cannot simply take those powers away. Changing the division usually needs the regions to agree, or a constitutional amendment.",
      "Federations usually share some features:",
      {list:[
        "A written constitution lists each level’s powers. For example, defense may go to the federal government and schools to the regions.",
        "Regions have their own elected legislatures and governments.",
        "A national second chamber often represents the regions. Brazil’s Senate has three senators from each state. Nigeria’s Senate has three senators from each of its 36 states, plus one from the Federal Capital Territory.",
        "A top court settles disputes between the levels."
      ]},
      {table:[["Federation","Main regional units"],["India","States and union territories"],["Nigeria","36 states and a Federal Capital Territory"],["Brazil","26 states and a Federal District"],["Canada","10 provinces and 3 territories"],["Malaysia","13 states and 3 federal territories"],["Switzerland","26 cantons"],["Australia","6 states and 2 self-governing mainland territories"],["Nepal","7 provinces (under its 2015 constitution)"]]},
      "The political scientist Alfred Stepan (1999) saw two routes to federalism. In **coming-together** federations, separate units chose to unite. They kept some powers. The American states in the 1780s and the Swiss cantons are examples. In **holding-together** federations, one country shared out power to keep its regions together. India, Belgium and Spain did this in different ways.",
      {tip:"Switzerland’s official name is the Swiss Confederation, but political scientists class it as a federation. A true confederation is a looser union in which the member states keep almost all power. Names can mislead."}
    ]},
    {h:"Unitary states, decentralization and devolution", body:[
      "In a unitary state, the national government holds final legal power. Regional and local governments exist, but their powers come from national law. The national legislature can change or remove them. Japan (with 47 prefectures), France, China, Indonesia, Ghana, Chile and New Zealand are unitary states.",
      "Unitary does not mean that the capital decides everything. Many unitary states practice [[decentralization]]. They give real tasks and money to regional and local governments. France began a big program of this in 1982. Indonesia passed laws in 1999 that moved many powers to districts and cities.",
      "[[devolution|Devolution]] goes further. The national government gives law-making power to elected regional bodies. In 1998 the United Kingdom passed laws to create a Scottish Parliament and a Welsh assembly (now the Senedd). A Northern Ireland Assembly came the same year. Spain’s 1978 constitution let regions become self-governing “autonomous communities”. There are now 17, plus two autonomous cities.",
      "Devolution is between unitary and federal government. In law, a devolved body’s powers come from the center. In principle, the UK Parliament could abolish the Scottish Parliament. In practice, a convention limits this. The UK Parliament will not normally make laws on devolved matters without the devolved body’s consent.",
      "Some unitary states protect devolution in the constitution itself. Kenya’s 2010 constitution created 47 county governments. It also created a Senate to speak for them. The constitution does not call Kenya either unitary or federal, and scholars disagree on the label. Some call it a unitary state with devolved government. Others call it quasi-federal, because the counties are in the constitution. So an ordinary national law cannot remove them.",
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="20" text-anchor="middle">Where regional power comes from</text><rect class="d-soft" x="8" y="34" width="324" height="62" rx="10" stroke-width="2"/><text x="20" y="58">Centralized unitary</text><text class="s" x="20" y="78">the center decides almost everything</text><rect class="d-sage" x="8" y="104" width="324" height="62" rx="10" stroke-width="2"/><text x="20" y="128">Decentralized unitary</text><text class="s" x="20" y="148">the center gives tasks and money by law</text><rect class="d-gold" x="8" y="174" width="324" height="62" rx="10" stroke-width="2"/><text x="20" y="198">Devolved</text><text class="s" x="20" y="218">elected regions make some laws</text><rect class="d-lup" x="8" y="244" width="324" height="78" rx="10" stroke-width="2"/><text x="20" y="268">Federal</text><text class="s" x="20" y="288">the constitution divides power;</text><text class="s" x="20" y="306">the center can’t take it back alone</text></svg>', alt:"Four boxes, from least to most protected regional power. Centralized unitary: the center decides almost everything. Decentralized unitary: the center gives tasks and money by law. Devolved: elected regions make some laws. Federal: the constitution divides power, and the center cannot take it back alone.", cap:"A spectrum, not two boxes. The key question is whether the center can take regional powers back on its own."}
    ]},
    {h:"Telling them apart", body:[
      "Labels in the news are often loose, so test each case with one question: **can the national government, on its own, change or remove the regions’ powers?**",
      {ex:"Country K has 20 provinces with elected assemblies. Its constitution lists the provinces’ powers. Changing that list needs two-thirds of the national parliament and the approval of most provincial assemblies.\n• Can the center act alone? No.\n• So Country K is **federal**.\n\nCountry L has 30 regions with elected councils that run schools and roads. A law passed in 2005 gave them these powers. A simple majority in the national parliament could change the law.\n• Can the center act alone? Yes.\n• So Country L is a **decentralized unitary** state. Its regions have real power, but the power comes from ordinary law.", label:"Worked example: one test question"},
      {h:"Your turn 1"},
      "Use the test question on Country M. Write your answer in your notes. The answer is at the start of the next section.",
      "Country M’s national parliament passed a law creating an elected regional parliament for one part of the country. The regional parliament makes laws on health and education. The national parliament keeps the legal power to change or end the arrangement, but by custom it asks the region first."
    ]},
    {h:"The debate about federalism", body:[
      "**Answer to Your turn 1.** Country M is a devolved, unitary state. The region makes laws, but its power comes from a national law that the national parliament could change. The custom of asking first is a convention, like the one in the United Kingdom.",
      "Political scientists disagree about whether federalism is a good design. The table gathers common arguments on both sides. The OpenStax textbook (section 13.2) discusses several of them.",
      {table:[["Arguments for federalism","Arguments against federalism"],["Decisions are made closer to the people they affect.","Laws become a patchwork that differs from region to region."],["Regions can try different policies and learn from each other.","Two levels can duplicate work and blame each other."],["Regional minorities can govern themselves on some matters.","Rights or services may depend on where you live."],["Power is spread, so no single government holds all of it.","Strong regional identities can grow into demands to break away."]]},
      "Supporters of unitary systems add that clear lines of authority make it easier for voters to know who is responsible. Supporters of federalism reply that one center can ignore distant or minority regions. Evidence is mixed. Results seem to depend on how a system is designed and on the country’s history, more than on the label alone."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Unitary means everything is decided in the capital.","Many unitary states share out a lot of power. They have elected regional and local governments."],["Any country with states or provinces is federal.","What matters is whether the constitution protects regional powers from the center."],["Devolution and federalism are the same.","Devolved powers usually come from national law. Federal powers come from the constitution."],["A “confederation” is always a confederation.","Switzerland’s official name says confederation, but it is a federation."],["Federalism always protects minorities.","It can, but outcomes depend on design and history."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["unitary-state","federalism","decentralization","devolution"]}
    ]}
   ],
   try:[
    {id:"e2u18-l3-x1", after:3, type:"sort", q:"Sort each description into the arrangement it best fits.", buckets:["Unitary (centralized or decentralized)","Devolved","Federal"], items:[
      {t:"Regional governments run hospitals under a national law. Parliament can change that law by a simple majority.", b:0, why:"Real tasks, but given by ordinary national law: decentralized unitary."},
      {t:"The constitution lists the provinces’ powers, and changing the list needs most provinces to agree.", b:2, why:"Power divided by the constitution and protected from the center: federal."},
      {t:"An elected regional parliament makes some laws, under a national act that could in law be repealed.", b:1, why:"The center passed on law-making power but kept final legal authority. That is devolution."},
      {t:"Every school follows one national plan, set by the education ministry in the capital.", b:0, why:"Central control of a major policy fits a centralized unitary state."},
      {t:"A national second chamber gives each state the same number of senators, and states have their own constitutions.", b:2, why:"Equal regional representation and state constitutions are typical features of federations."}
    ]},
    {id:"e2u18-l3-x2", after:2, type:"mcq", q:"What is the most important difference between a federal state and a unitary state?", options:[
      {t:"Federal states have regions; unitary states do not.", why:"Almost all unitary states have regions too, such as Japan’s prefectures."},
      {t:"In a federal state, the constitution protects the regions’ powers from the national government.", ok:true, why:"Right. In a unitary state, regional powers come from national law and can be changed by the center."},
      {t:"Federal states are always larger.", why:"Many federations are large, but Switzerland and Belgium are small. Size is not the test."},
      {t:"Unitary states cannot hold regional elections; their regional leaders are always appointed by the center.", why:"Many unitary states hold regional elections. Japan and Indonesia do."}
    ]},
    {id:"e2u18-l3-x3", after:3, type:"match", q:"Match each country to its arrangement.", pairs:[
      ["Nigeria","A federation of 36 states and a Federal Capital Territory","Nigeria’s constitution divides power between the federal government and the states."],
      ["Japan","A unitary state with 47 prefectures","Prefectures elect their governors and assemblies. But their powers come from national law."],
      ["United Kingdom","A unitary state with devolved parliaments and assemblies","Scotland, Wales and Northern Ireland received devolved powers by laws passed in 1998."],
      ["Kenya","A devolved system with 47 counties protected by the constitution","The 2010 constitution created county governments and a Senate for them. Scholars disagree on the right label for Kenya."]
    ]},
    {id:"e2u18-l3-x4", after:2, type:"mcq", q:"A large, diverse country with one central government rewrites its constitution to give strong, protected powers to regions with different languages, hoping to keep them inside the country. In Stepan’s terms, what kind of federalism is this?", options:[
      {t:"Coming-together federalism", why:"Coming-together federations form when separate units choose to unite. This country was already one state."},
      {t:"A confederation", why:"In a confederation, members keep almost all power. Here a central government remains and shares power."},
      {t:"Holding-together federalism", ok:true, why:"Right. An existing state divides power to keep diverse regions inside it, as India, Belgium and Spain did in different ways."},
      {t:"Devolution", why:"Devolution is usually done by ordinary national law. Here the powers are protected in the constitution, which makes the change federal."}
    ]},
    {id:"e2u18-l3-x5", after:4, type:"spot", q:"Tap the claims in this short article that are not supported.", ask:"is unsupported", parts:[
      "Country P is debating a move to federalism. ",
      {t:"Supporters say decisions would be made closer to the people they affect", flag:false, why:"This is a standard argument for federalism, fairly reported as what supporters say."}, ". ",
      {t:"Critics worry that laws could differ from region to region", flag:false, why:"The patchwork concern is a standard argument against federalism."}, ". ",
      {t:"Research proves that federal countries are always richer", flag:true, why:"No such proof exists. The evidence on federalism’s effects is mixed and depends on design and history."}, ". ",
      {t:"Since Country P has provinces, it is already federal", flag:true, why:"Unitary states have provinces too. The test is whether the constitution protects their powers."}, " ",
      {t:"A federal change would need a new or amended constitution", flag:false, why:"Federal powers are set in the constitution, so this is accurate."}, "."
    ]},
    {id:"e2u18-l3-x6", after:5, type:"explain", q:"Scotland has its own parliament that makes laws. Explain why the United Kingdom is still usually called a unitary state.", size:"3–4 sentences", model:"The Scottish Parliament’s powers come from a law passed by the UK Parliament in 1998. That is devolution: the center transferred powers it still legally holds. In principle, the UK Parliament could change or remove those powers by its own law, which is the test of a unitary state. In practice, a convention says it will not normally legislate on devolved matters without consent, so the arrangement is more stable than the law alone suggests.", points:["Says Scotland’s powers come from a national law (devolution)","Explains the test: the center can in law change or remove them","Contrasts this with a federation, where the constitution protects regional powers","Mentions the convention or practical limits"]}
   ],
   apply:{
    intro:"These tasks help you see the layers of government around you. They are free and private.",
    tasks:[
     {t:"Map your layers", how:[
       "Write down the layers of government where you live: national, regional (state, province, prefecture, county…) and local.",
       "For one service you use, such as water, buses or schools, find out which layer runs it. A government website or a local council page usually says.",
       "Decide whether your country is federal, devolved or unitary. Use the test question from this lesson."
     ], write:"National… regional… local… The service I chose is run by… My country is … because…"},
     {t:"Find the regions in the constitution", how:[
       "On constituteproject.org, open your country’s constitution (or another country’s).",
       "Search for “province”, “state”, “region” or “county”. Note whether the constitution lists the regions’ powers."
     ], write:"The constitution mentions regions in… It lists their powers: yes / no… This suggests the country is…"}
    ],
    proof:"A map of the layers of government in one country. Match one service to its layer. Give a label with a reason: unitary, devolved or federal."
   },
   read:[
    {book:"ospol", where:"Chapter 13, section 13.2 “Categorizing Contemporary Regimes” (the part “Unitary versus Federal Representative Regimes”)", note:"Read it after this lesson: it sets out the arguments for and against each design."}
   ]
  },
  /* ===================== LESSON 4 · Separation of powers and checks and balances ===================== */
  {id:"e2u18-l4", title:"Separation of powers and checks and balances", minutes:75,
   hook:{q:"In 1748 a writer argued that people are not free if the power to judge is joined to the power to make laws or carry them out. Who was it?", options:["Thomas Hobbes","Montesquieu","Jean-Jacques Rousseau","Confucius"], answer:1, reveal:"**Montesquieu**, a French judge and writer, in *The Spirit of the Laws* (1748). He argued that when one person or group makes the laws, carries them out and judges them, nothing stops that power from being abused. His idea shaped many later constitutions. This lesson explains the idea and the “checks” that make it work."},
   goals:[
     "Name the three main jobs of government and the branch that does each",
     "Explain the separation of powers and where the idea comes from",
     "Give examples of checks and balances between branches",
     "Explain why some systems separate powers more than others. Name bodies that are outside the three branches"
   ],
   learn:[
    {h:"Three jobs of government", body:[
      {lead:"In a football match, the people who write the rules, the players and the referee are different people. That is on purpose."},
      "If one team’s captain could also rewrite the rules during the game and act as referee, the other team would have no chance. Governments face the same problem. Political thinkers describe three main jobs of government:",
      {list:[
        "**Making laws.** This is the job of the [[legislature]]: a parliament, congress, assembly or diet.",
        "**Carrying out laws and running the government.** This is the job of the [[executive]]: a president or prime minister, the ministers, and the civil service under them.",
        "**Judging disputes about the law.** This is the job of the **judiciary**: the courts and judges."
      ]},
      "The [[separation-of-powers|separation of powers]] is the idea that these three jobs should be held by different people and bodies. Then no single person or group holds all the power of the state.",
      {key:"Separating the jobs of government is a way to limit power. Each branch can stop the others from going too far."}
    ]},
    {h:"Where the idea came from", body:[
      "The idea has a long history. Ancient Greek and Roman writers, such as Polybius, praised “mixed government”, which combined rule by one, by a few and by many. In *Two Treatises of Government* (1689), the English philosopher John Locke separated the power to make laws from the power to carry them out.",
      "Montesquieu, writing in 1748, gave the best-known version. He studied the English system of his time and described three powers: legislative, executive and judicial. He argued that liberty is safe only when they are held by different hands.",
      "The writers of the United States Constitution in 1787 used his ideas closely. In 1788 James Madison explained the plan in an essay known as *Federalist No. 51*: “Ambition must be made to counteract ambition.” In other words, each branch’s wish to protect its own power would stop the others from growing too strong.",
      "Since then, versions of the idea have spread to constitutions in every region. Many constitutions name the three branches in separate chapters. You saw this in Lesson 1 with South Africa’s chapters on Parliament, the President and the courts."
    ]},
    {h:"Checks and balances", body:[
      "Complete separation would not work. If the branches had nothing to do with each other, each could act without limit inside its own area. So constitutions add [[checks-and-balances|checks and balances]]: ways for each branch to limit the others.",
      {table:[["Check","Who checks whom","Example"],["Veto","Executive checks legislature","A president refuses to sign a bill. In many systems the legislature can override the veto with a supermajority."],["Budget","Legislature checks executive","The government cannot spend money unless the legislature approves the budget."],["Approval of appointments","Legislature checks executive","Some senates must approve top judges or ministers."],["Removal from office","Legislature checks executive","Through [[impeachment]], a legislature can charge and remove a president for serious wrongdoing."],["Judicial review","Courts check both","Courts can declare laws or government actions unconstitutional (Unit 16)."],["Appointing judges","Executive and legislature check courts","The government often picks judges. Sometimes the legislature must agree. Sometimes a separate body picks them."]]},
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u18-l4-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-sage" x="100" y="8" width="140" height="50" rx="10" stroke-width="2"/><text x="170" y="30" text-anchor="middle">Legislature</text><text class="s" x="170" y="48" text-anchor="middle">makes laws</text><rect class="d-gold" x="8" y="220" width="140" height="50" rx="10" stroke-width="2"/><text x="78" y="242" text-anchor="middle">Executive</text><text class="s" x="78" y="260" text-anchor="middle">carries out laws</text><rect class="d-lup" x="192" y="220" width="140" height="50" rx="10" stroke-width="2"/><text x="262" y="242" text-anchor="middle">Courts</text><text class="s" x="262" y="260" text-anchor="middle">judge disputes</text><path class="d-ink" d="M118 60 L70 214" stroke-width="2" marker-end="url(#e2u18-l4-ar)"/><path class="d-ink" d="M96 214 L140 64" stroke-width="2" marker-end="url(#e2u18-l4-ar)"/><path class="d-ink" d="M222 60 L262 214" stroke-width="2" marker-end="url(#e2u18-l4-ar)"/><path class="d-ink" d="M240 214 L200 64" stroke-width="2" marker-end="url(#e2u18-l4-ar)"/><path class="d-ink" d="M150 245 L186 245" stroke-width="2" marker-end="url(#e2u18-l4-ar)"/><path class="d-ink" d="M190 233 L154 233" stroke-width="2" marker-end="url(#e2u18-l4-ar)"/><text class="s" x="36" y="120">budget,</text><text class="s" x="36" y="136">removal</text><text class="s" x="122" y="150">veto</text><text class="s" x="246" y="120">judicial</text><text class="s" x="246" y="136">review</text><text class="s" x="168" y="164">approve</text><text class="s" x="168" y="180">judges</text><text class="s" x="170" y="212" text-anchor="middle">appoints / reviews</text></svg>', alt:"A triangle of three boxes. The legislature at the top makes laws. The executive at bottom left carries out laws. The courts at bottom right judge disputes. Arrows run both ways between each pair. The legislature checks the executive through the budget and removal. The executive checks the legislature by veto. The courts check laws by judicial review. The legislature can approve judges. The executive appoints judges, and the courts review its actions.", cap:"Each branch has ways to limit the others. Which checks exist differs from country to country."}
    ]},
    {h:"Separation is a matter of degree", body:[
      "Countries separate powers to different degrees. The biggest difference is between the two main systems you will meet in Lessons 5 and 6.",
      "Take a **presidential system**, like those of Mexico, Indonesia or the United States. Voters elect the president and the legislature in two separate votes. Neither can normally remove the other. So the two branches are kept well apart.",
      "In a **parliamentary system**, such as those of India, Japan or Canada, the government comes from the legislature and needs its support to stay in office. Ministers usually sit in the legislature too. Political scientists call this the [[fusion-of-powers|fusion of powers]] between executive and legislature. In both systems, courts are meant to stay independent.",
      {ex:"In invented Country A (presidential), the legislature passes a bill to raise a tax. The president dislikes it and uses a veto. The legislature tries to override, but it needs two-thirds and gets only 60%. The bill dies. Then a citizen challenges an older tax law in court, and the top court rules it unconstitutional.\nChecks used: the veto (executive on legislature), the failed override (legislature on executive), and judicial review (courts on legislature).\n\nIn invented Country B (parliamentary), the government writes the tax bill itself. Its party has a majority, so the bill passes. Here the main check on the government is not a veto. It is the risk of losing a vote of confidence (Lesson 5), plus the courts.", label:"Worked example: checks in two countries"},
      {h:"Your turn 1"},
      "For each event, write which branch is checking which. Answers are at the start of the next section. (a) A senate rejects the president’s choice for the top court. (b) A court cancels a ministry’s decision because it broke the law. (c) A legislature refuses to approve the government’s spending plan."
    ]},
    {h:"Beyond the three branches", body:[
      "**Answers to Your turn 1.** (a) The legislature checks the executive. (b) The courts check the executive. (c) The legislature checks the executive through the budget.",
      "Many newer constitutions create independent bodies that do not belong to any of the three branches. Their job is to watch over the government or to run sensitive tasks fairly. Examples include electoral commissions, audit offices that check public spending, ombudsmen who handle complaints, human rights commissions and central banks.",
      "South Africa’s constitution groups several of these in Chapter 9. They include the Public Protector, the Auditor-General and the Electoral Commission. India’s constitution creates an Election Commission. It also creates an official who audits public spending, the Comptroller and Auditor General. Some writers call such bodies a “fourth branch”.",
      {h:"Two views of checks"},
      {list:[
        "**Supporters** say checks prevent abuse of power and force leaders to explain and compromise.",
        "**Critics** say too many checks cause gridlock, when nothing can get done, and let small groups block what most people want."
      ]},
      "Political scientists also study what happens when checks get weaker. Nancy Bermeo (2016) described “executive aggrandizement”. In this, elected leaders slowly weaken courts, legislatures and other bodies. They use legal steps to do it. This is one form of [[democratic-backsliding|democratic backsliding]]. Lesson 11 comes back to it."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Separation of powers means the branches never interact.","Checks and balances require them to interact and limit each other."],["Parliamentary systems have no separation of powers.","The executive and legislature are joined. But courts are independent, and the legislature can remove the government."],["The idea was invented in 1787.","It grew from ancient ideas of mixed government, Locke (1689) and Montesquieu (1748)."],["Only three branches exist.","Many constitutions add separate watchdogs, such as bodies that run elections or check spending."],["More checks are always better.","Checks prevent abuse but can also cause gridlock. Designers try to balance the two."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["separation-of-powers","checks-and-balances","legislature","executive","impeachment","fusion-of-powers"]}
    ]}
   ],
   try:[
    {id:"e2u18-l4-x1", after:1, type:"sort", q:"Which branch of government does each task belong to?", buckets:["Legislature","Executive","Judiciary"], items:[
      {t:"Debating and passing a new law on road safety", b:0, why:"Making laws is the legislature’s job."},
      {t:"A ministry hiring inspectors to enforce the road safety law", b:1, why:"Carrying out laws is the executive’s job, through ministries and the civil service."},
      {t:"Deciding whether a driver broke the road safety law", b:2, why:"Judging disputes about the law is the courts’ job."},
      {t:"Approving the national budget", b:0, why:"Approving budgets is a core power of legislatures."},
      {t:"Deciding whether the road safety law fits the constitution", b:2, why:"Reviewing laws against the constitution is a court power (judicial review)."},
      {t:"Negotiating a treaty with another country", b:1, why:"The executive usually negotiates treaties. In many countries the legislature must then approve them."}
    ]},
    {id:"e2u18-l4-x2", after:3, type:"match", q:"Match each check to who is being checked.", pairs:[
      ["A president vetoes a bill","The legislature","The veto lets the executive block the legislature’s bill."],
      ["A court declares a law unconstitutional","The legislature, through its law","Judicial review lets courts cancel laws that break the constitution."],
      ["A legislature removes a president through impeachment","The executive","Impeachment is the legislature’s strongest check on a president."],
      ["The executive appoints judges","The courts","Appointment gives the executive some influence over who serves as a judge."]
    ]},
    {id:"e2u18-l4-x3", after:2, type:"mcq", q:"What was Montesquieu’s main argument for separating powers?", options:[
      {t:"Separation makes government faster and cheaper.", why:"He was concerned with liberty, not speed. Separation often makes government slower."},
      {t:"Kings should hold all three powers, so that the state can act quickly and speak with a single voice.", why:"He argued the opposite: power held in one place threatens liberty."},
      {t:"People are free only when different hands hold the power to make laws, carry them out and judge.", ok:true, why:"Right. If one body holds all three, nothing stops it from abusing power."},
      {t:"Judges should be elected every year.", why:"He did not argue this. His point was about who holds which power."}
    ]},
    {id:"e2u18-l4-x4", after:4, type:"mcq", q:"In Country N, the prime minister and ministers are members of parliament, and the government must keep parliament’s support to stay in office. What does this show?", options:[
      {t:"A fusion of powers between the executive and the legislature", ok:true, why:"Correct. This is typical of parliamentary systems such as India, Japan and Canada."},
      {t:"A strict separation of powers", why:"Strict separation is typical of presidential systems. There, voters elect the president on their own."},
      {t:"A country with no courts", why:"Nothing here is about courts. Parliamentary systems also have independent courts."},
      {t:"A federal system", why:"Federalism is about national and regional levels. It is not about how the government relates to parliament."}
    ]},
    {id:"e2u18-l4-x5", after:5, type:"sort", q:"Is each body one of the three branches, or an independent institution outside them?", buckets:["One of the three branches","Independent institution"], items:[
      {t:"The national parliament", b:0, why:"The parliament is the legislature."},
      {t:"An electoral commission that runs elections", b:1, why:"Election commissions are usually set up so the government cannot control them."},
      {t:"An auditor-general who checks how public money is spent", b:1, why:"Audit offices like South Africa’s Auditor-General are independent watchdogs."},
      {t:"The supreme court", b:0, why:"The top court is part of the judiciary."},
      {t:"An ombudsman who investigates complaints about public services", b:1, why:"Ombudsmen, like South Africa’s Public Protector, watch over the government from outside it."},
      {t:"The ministry of health", b:0, why:"Ministries are part of the executive."}
    ]},
    {id:"e2u18-l4-x6", after:5, type:"explain", q:"Explain the difference between the separation of powers and checks and balances. Use one example.", size:"3–4 sentences", model:"The separation of powers means that making laws, carrying them out and judging disputes are given to different bodies: the legislature, the executive and the courts. Checks and balances are the ways those bodies can limit each other, so none of them acts without limit in its own area. For example, a legislature passes a bill, but the president can veto it, and the legislature can override the veto with a supermajority. Separation divides the power; checks make the parts watch each other.", points:["Defines separation as giving the three jobs to different bodies","Defines checks as ways the branches limit each other","Gives a correct example of a check","Shows how the two ideas work together"]}
   ],
   apply:{
    intro:"These tasks help you see checks and balances in a real country. They are free and private.",
    tasks:[
     {t:"Find three checks in a constitution", how:[
       "Go to constituteproject.org. Open a constitution: your own country’s or another one.",
       "Search for “veto”, “budget”, “appoint”, “remove” or “impeach”.",
       "Find three checks. For each, note who checks whom."
     ], write:"Check 1… who checks whom… Check 2… Check 3…"},
     {t:"Spot an independent institution", how:[
       "Search the same constitution for “commission”, “auditor” or “ombudsman” (or “protector”).",
       "Note what the body does and how its members are chosen."
     ], write:"Body… its job… how members are chosen… how independent it seems…"}
    ],
    proof:"Three checks from one constitution, each with who checks whom, and notes on one independent institution."
   },
   read:[
    {book:"ospol", where:"Chapter 13, section 13.2 “Categorizing Contemporary Regimes” (the part “Democratic Representative Systems with a Congress, President, and Independent Judiciary, and Blended Systems”)", note:"Read it after this lesson: it uses Mexico as an example of separated powers."},
    {book:"ospol", where:"Chapter 11, section 11.6 “Judicial Review versus Executive Sovereignty”", note:"Background reading for the courts’ check, which Unit 16 covers in depth."}
   ]
  },
  /* ===================== LESSON 5 · Parliamentary systems ===================== */
  {id:"e2u18-l5", title:"Parliamentary systems: how governments form and fall", minutes:80,
   hook:{q:"On 28 March 1979, the United Kingdom’s government lost a vote of no confidence in the House of Commons, and an election followed. By how many votes did it lose?", options:["One vote","Ten votes","Fifty votes","More than a hundred votes"], answer:0, reveal:"**One vote: 311 to 310.** Twenty years later, in April 1999, India’s government also lost a confidence vote in the Lok Sabha by a single vote, 269 to 270. In parliamentary systems, the government needs the legislature’s support every day it stays in office. This lesson explains how that works."},
   goals:[
     "Describe the chain of accountability in a parliamentary system",
     "Explain how a government is formed after an election and what a cabinet does",
     "Tell the head of state from the head of government, with examples from several regions",
     "Explain votes of no confidence, including the “constructive” kind. Work out a majority"
   ],
   learn:[
    {h:"A chain of accountability", body:[
      {lead:"In a parliamentary system, voters do not choose the head of the government directly."},
      "Voters elect the legislature, often called parliament. The government is then formed from parliament. The head of the government, usually called the **prime minister**, is the person who can win the support of a majority in parliament. Most often, that is the leader of the largest party or group of parties.",
      "So in a [[parliamentary-system|parliamentary system]], the executive depends on the legislature. The government must keep parliament’s support, called its **confidence**, to stay in office. If it loses that support, it must resign or call an election.",
      "Political scientists describe this as a single **chain of accountability**. Voters hold parliament to account at elections. Parliament holds the government to account every day. Ministers hold civil servants to account in their ministries.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u18-l5-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-soft" x="90" y="8" width="160" height="44" rx="10" stroke-width="2"/><text x="170" y="35" text-anchor="middle">Voters</text><path class="d-ink" d="M170 52 L170 80" stroke-width="2" marker-end="url(#e2u18-l5-ar)"/><text class="s" x="178" y="70">elect</text><rect class="d-sage" x="70" y="82" width="200" height="44" rx="10" stroke-width="2"/><text x="170" y="109" text-anchor="middle">Parliament</text><path class="d-ink" d="M150 126 L150 156" stroke-width="2" marker-end="url(#e2u18-l5-ar)"/><path class="d-ink" d="M190 156 L190 126" stroke-width="2" marker-end="url(#e2u18-l5-ar)"/><text class="s" x="48" y="146">supports</text><text class="s" x="198" y="146">answers to</text><rect class="d-gold" x="50" y="158" width="240" height="56" rx="10" stroke-width="2"/><text x="170" y="182" text-anchor="middle">Prime minister</text><text x="170" y="202" text-anchor="middle">and cabinet</text><path class="d-ink" d="M170 214 L170 244" stroke-width="2" marker-end="url(#e2u18-l5-ar)"/><text class="s" x="178" y="234">direct</text><rect class="d-panel" x="70" y="246" width="200" height="44" rx="10" stroke-width="1.5"/><text x="170" y="273" text-anchor="middle">Civil service</text></svg>', alt:"A vertical chain. Voters elect parliament. Parliament supports the prime minister and cabinet, and the prime minister and cabinet answer to parliament. The prime minister and cabinet direct the civil service.", cap:"One chain: the government’s power comes from parliament, and parliament can take it away."}
    ]},
    {h:"Forming a government", body:[
      "After an election, the first question is: **who can command a majority in parliament?** If one party wins more than half the seats, its leader usually becomes prime minister. If no party does, parties may bargain to form a coalition or a minority government. Lesson 7 looks at that.",
      "The formal steps differ from country to country, but the logic is the same.",
      {list:[
        "In **Japan**, the Diet designates the prime minister by a vote, and the Emperor then formally appoints the person the Diet chose.",
        "In **Germany**, the Federal President proposes a name. Then the Bundestag elects the Federal Chancellor. The winner needs a majority of all members.",
        "In **India**, the President appoints as prime minister the person most likely to win the support of the Lok Sabha, the lower house.",
        "In the **United Kingdom** and **Canada**, the monarch (or, in Canada, the governor general) appoints the leader who can command the confidence of the House of Commons. This is a convention."
      ]},
      "The prime minister then chooses the other ministers. Together they form the [[cabinet]], the top group that leads the government. In most parliamentary systems, the cabinet works by **collective responsibility**. Once it decides, all ministers must support the decision in public, or resign."
    ]},
    {h:"Head of state and head of government", body:[
      "Every country has a [[head-of-state|head of state]], who represents the country as a whole. It also has a [[head-of-government|head of government]], who leads the government’s daily work. In parliamentary systems, these are usually two different people.",
      "The head of state in a parliamentary system has a mostly ceremonial role. They open parliament, sign laws, receive foreign ambassadors and formally appoint the prime minister. They are expected to stay out of party politics.",
      {table:[["Country","Head of state","Head of government"],["Japan","Emperor (a hereditary monarch)","Prime minister"],["Malaysia","King, chosen for five years by the Conference of Rulers","Prime minister"],["India","President, elected by members of the national and state legislatures","Prime minister"],["Germany","Federal President, elected by a Federal Convention","Federal Chancellor"],["Australia","The monarch, represented by a governor-general","Prime minister"],["Israel","President, elected by the Knesset","Prime minister"]]},
      "A country with a monarch whose powers are limited by the constitution is a [[constitutional-monarchy|constitutional monarchy]]. Japan, Malaysia, Thailand, Spain, Sweden and Lesotho are examples. Malaysia’s monarchy is unusual: the rulers of nine states choose one of themselves to serve as king for five years.",
      {tip:"A few systems mix the roles. In South Africa and Botswana, the legislature elects a president who is both head of state and head of government. But in South Africa the National Assembly can remove the president by a vote of no confidence, which is a parliamentary feature."}
    ]},
    {h:"How governments fall: votes of no confidence", body:[
      "A [[vote-of-no-confidence|vote of no confidence]] is a vote in parliament on whether the government still has its support. If a majority votes against the government, it usually must resign, or the prime minister asks the head of state to dissolve parliament and call an early election.",
      {list:[
        "**Japan.** The House of Representatives may pass a vote of no confidence. Then the cabinet must resign, unless the House is dissolved within ten days (Article 69).",
        "**United Kingdom, 1979.** The government lost by one vote, and a general election followed.",
        "**India, 1999.** The government lost a confidence vote by one vote and resigned. An election was held later that year."
      ]},
      "Some countries add a safeguard. Under a [[constructive-vote-of-no-confidence|constructive vote of no confidence]], parliament can remove the head of government only by electing a successor in the same vote. Germany’s Basic Law (Article 67) works this way, and it has succeeded once, in 1982. Spain’s constitution (Article 113) has the same rule, and a motion first succeeded there in 2018. The idea is to stop parties that agree only on what they oppose from bringing down a government without a replacement.",
      {ex:"A parliament has 240 seats. A majority is more than half: 240 ÷ 2 = 120, so 121 seats.\nParty A has 118 seats. It is 3 seats short of a majority.\nIf Party A governs alone, it needs help in every confidence vote. At least 3 other members must vote with it or not vote.\nAll the other parties together have 122 seats. If they all vote against Party A, the government falls.\nUnder a constructive vote, those 122 members would also have to agree on one new prime minister.", label:"Worked example: counting a majority"},
      {h:"Your turn 1"},
      "A parliament has 301 seats. In your notes, work out how many seats a majority needs. Then decide: can a party with 148 seats survive a confidence vote if every other member votes against it? The answer is at the start of the next section."
    ]},
    {h:"Strengths and criticisms", body:[
      "**Answer to Your turn 1.** Half of 301 is 150.5, so a majority is 151. A party with 148 seats faces 153 opponents. If they all vote against it, the government falls.",
      "Supporters of parliamentary systems point to several strengths. The government usually controls a majority, so it can pass its program. If a government becomes unpopular or loses its majority, it can be replaced without waiting for a fixed date. Responsibility is clear: voters know which party or parties to reward or punish.",
      "Critics point to other features. A government with a large majority faces few checks between elections, because it controls the legislature. In countries with many parties, governments can fall often and spend a long time being formed. The prime minister is not chosen directly by voters.",
      "OpenStax (section 10.4) discusses coalition governments as part of this debate. Many political scientists add that the answer depends a lot on the party system. A parliamentary system with two large parties works very differently from one with ten small ones. That is why Lesson 7 looks at coalitions."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Voters directly elect the prime minister.","Voters elect parliament. The prime minister is whoever can command a majority there."],["The head of state runs the government.","In parliamentary systems the head of state is mostly ceremonial. The head of government leads."],["Losing one vote in parliament always brings down a government.","Only a vote of confidence (or one treated as such) does. Governments can lose ordinary votes and stay."],["Constitutional monarchs are all hereditary.","Malaysia’s king is chosen for five years by the Conference of Rulers."],["Parliamentary systems are always unstable.","Stability depends a lot on the party system and on rules such as the constructive vote."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["parliamentary-system","cabinet","head-of-state","head-of-government","constitutional-monarchy","vote-of-no-confidence","constructive-vote-of-no-confidence"]}
    ]}
   ],
   try:[
    {id:"e2u18-l5-x1", after:2, type:"order", q:"Put the steps of forming a government in a typical parliamentary system in order.", items:[
      {t:"Voters elect the members of parliament", why:"Everything starts with the parliamentary election."},
      {t:"Parties work out who can command a majority", why:"If no party has a majority, this step can include coalition talks."},
      {t:"The head of state appoints (or parliament elects) the prime minister", why:"The formal step depends on the country, but it follows the majority."},
      {t:"The prime minister chooses the cabinet ministers", why:"The cabinet is formed after the prime minister is in place."},
      {t:"The government governs while it keeps parliament’s confidence", why:"Its time in office depends on keeping majority support."}
    ]},
    {id:"e2u18-l5-x2", after:3, type:"match", q:"Match each country to its head of state.", pairs:[
      ["Japan","A hereditary emperor","The Emperor is a symbol of the state with no powers related to government."],
      ["Malaysia","A king chosen for five years by the Conference of Rulers","The nine state rulers choose one of themselves."],
      ["India","A president elected by members of the national and state legislatures","The President of India is chosen by an electoral college."],
      ["Australia","The monarch, represented by a governor-general","Australia is a constitutional monarchy with a governor-general."]
    ]},
    {id:"e2u18-l5-x3", after:4, type:"number", q:"A parliament has 450 seats. What is the smallest number of seats that forms a majority?", answer:226, tol:0, unit:"seats", why:"Half of 450 is 225. A majority must be more than half, so 226 seats.", wrongs:[
      {v:225, tol:0, why:"225 is exactly half. A tie is not a majority; you need one more."},
      {v:300, tol:0, why:"300 is two-thirds, a supermajority. To form a government you need only a simple majority."},
      {v:451, tol:0, why:"That is more than the whole parliament. Halve 450, then add one."}
    ]},
    {id:"e2u18-l5-x4", after:4, type:"mcq", q:"In Germany, opposition parties want to remove the chancellor, but they cannot agree on who should replace her or him. What happens under Article 67?", options:[
      {t:"They can remove the chancellor anyway, and the president governs until an election", why:"Article 67 does not allow removal without a successor."},
      {t:"They cannot remove the chancellor unless they elect a successor in the same vote", ok:true, why:"Correct. That is the constructive vote of no confidence. It prevents a government falling with no replacement."},
      {t:"The courts choose a new chancellor", why:"Courts play no role in choosing the chancellor."},
      {t:"The chancellor must call a referendum", why:"No referendum is involved. The Bundestag decides."}
    ]},
    {id:"e2u18-l5-x5", after:3, type:"sort", q:"In a typical parliamentary system, who does each task?", buckets:["Head of state","Head of government"], items:[
      {t:"Formally opens a new session of parliament", b:0, why:"Ceremonial roles like this belong to the head of state."},
      {t:"Chooses ministers and leads cabinet meetings", b:1, why:"The prime minister leads the government’s daily work."},
      {t:"Receives foreign ambassadors’ credentials", b:0, why:"Representing the state to other countries is a head-of-state role."},
      {t:"Answers questions in parliament about government policy", b:1, why:"The head of government is accountable to parliament."},
      {t:"Formally signs laws passed by parliament", b:0, why:"Signing (or giving assent to) laws is usually a formal head-of-state task."}
    ]},
    {id:"e2u18-l5-x6", after:5, type:"explain", q:"Voters cannot remove a prime minister directly. Explain why parliament can remove one between elections.", size:"3–4 sentences", model:"In a parliamentary system, voters elect parliament. The government is formed by whoever can win a majority there. It must keep parliament’s confidence to stay in office. If a majority votes no confidence, it must resign or call an early election. So the prime minister’s power comes from parliament, not straight from voters. Parliament can take it away at any time. Voters act through the members they elect.", points:["Says voters elect parliament, not the prime minister","Explains that the government needs parliament’s confidence","Describes what happens after a vote of no confidence","Links removal to the chain of accountability"]}
   ],
   apply:{
    intro:"These tasks look at how real parliaments make and unmake governments. They are free and private.",
    tasks:[
     {t:"Find the confidence rule", how:[
       "Go to constituteproject.org. Open the constitution of a country with a parliamentary system. You could choose India, Japan, Germany, Spain, Jamaica or Papua New Guinea.",
       "Search for “confidence”.",
       "Note what happens after a vote of no confidence. Does the government resign? Is parliament dissolved? Must a successor be elected?"
     ], write:"Country… article number… After a vote of no confidence, the government must… Must they elect someone new? …"},
     {t:"Name the two heads", how:[
       "Choose two countries from different regions.",
       "For each, find the head of state and the head of government and how each one is chosen. The government’s official website usually explains this."
     ], write:"Country 1: head of state… chosen by… head of government… Country 2: …"}
    ],
    proof:"The no-confidence rule of one parliamentary constitution, and the two heads of two countries with how each is chosen."
   },
   read:[
    {book:"ospol", where:"Chapter 10, sections 10.1 “Democracies: Parliamentary, Presidential, and Semi-Presidential Regimes” and 10.3 “The Executive in Parliamentary Regimes”", note:"Read it after this lesson: it explains the prime minister’s role and how votes of confidence work."},
    {book:"ospol", where:"Chapter 9, section 9.2 “What Is the Difference between Parliamentary and Presidential Systems?”", note:"The same comparison seen from the legislature’s side."}
   ]
  },
  /* ===================== LESSON 6 · Presidential and semi-presidential systems ===================== */
  {id:"e2u18-l6", title:"Presidential and semi-presidential systems", minutes:80,
   hook:{q:"Under Mexico’s constitution, how long can a person serve as president?", options:["Two terms of four years","One term of six years, with no re-election","Any number of five-year terms","Two terms of six years"], answer:1, reveal:"**One term of six years, with no re-election.** The Philippines uses the same rule. Other presidential systems allow two terms, and a few allow more. In all of them, the president is elected separately from the legislature and serves a fixed term. This lesson explains what follows from that, and how semi-presidential systems mix the two models."},
   goals:[
     "Describe the main features of a presidential system. Give examples from several regions",
     "Explain term limits and impeachment",
     "Summarize the debate about whether presidentialism is risky for democracy",
     "Explain how a semi-presidential system works, including cohabitation"
   ],
   learn:[
    {h:"Two separate mandates", body:[
      {lead:"In a presidential system, voters choose the head of government in a separate election."},
      "A **mandate** is the authority that comes from winning an election. In a [[presidential-system|presidential system]], there are two separate mandates. Voters elect the president, and voters elect the legislature. Each can claim to speak for the people.",
      "Presidential systems share four main features:",
      {ol:[
        "The president is elected by voters (directly, or through a body chosen for that purpose), not by the legislature.",
        "The president serves a **fixed term**. The legislature cannot remove the president just because it disagrees with their policies.",
        "The president is both head of state and head of government.",
        "The president appoints the cabinet. Ministers often may not sit in the legislature at the same time."
      ]},
      "The United States is the oldest example. Most countries in Latin America use presidential systems. Mexico, Brazil, Argentina and Chile are examples. In Asia, Indonesia, the Philippines and South Korea use them. In Africa, Kenya and Nigeria do. Indonesia’s voters have elected the president directly since 2004.",
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="e2u18-l6-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-soft" x="100" y="8" width="140" height="44" rx="10" stroke-width="2"/><text x="170" y="35" text-anchor="middle">Voters</text><path class="d-ink" d="M130 52 L80 104" stroke-width="2" marker-end="url(#e2u18-l6-ar)"/><path class="d-ink" d="M210 52 L260 104" stroke-width="2" marker-end="url(#e2u18-l6-ar)"/><text class="s" x="62" y="80">elect</text><text class="s" x="246" y="80">elect</text><rect class="d-gold" x="8" y="106" width="150" height="56" rx="10" stroke-width="2"/><text x="83" y="130" text-anchor="middle">President</text><text class="s" x="83" y="150" text-anchor="middle">fixed term</text><rect class="d-sage" x="182" y="106" width="150" height="56" rx="10" stroke-width="2"/><text x="257" y="130" text-anchor="middle">Legislature</text><text class="s" x="257" y="150" text-anchor="middle">fixed term</text><path class="d-ink" d="M83 162 L83 196" stroke-width="2" marker-end="url(#e2u18-l6-ar)"/><text class="s" x="91" y="184">appoints</text><rect class="d-panel" x="8" y="198" width="150" height="44" rx="10" stroke-width="1.5"/><text x="83" y="225" text-anchor="middle">Cabinet</text><text class="s" x="257" y="186" text-anchor="middle">No confidence vote:</text><text class="s" x="257" y="204" text-anchor="middle">only impeachment</text><text class="s" x="257" y="222" text-anchor="middle">for serious wrongdoing</text></svg>', alt:"Voters elect the president and, separately, the legislature. Both serve fixed terms. The president appoints the cabinet. A note says there is no confidence vote; the legislature can remove the president only by impeachment for serious wrongdoing.", cap:"Two separate chains from the voters. Neither branch depends on the other to stay in office."}
    ]},
    {h:"Term limits and impeachment", body:[
      "Because presidents hold so much power in one person, most presidential constitutions limit how long one person can serve. These rules differ widely.",
      {table:[["Country","Term rule (constitution, checked December 2026)"],["Mexico","One six-year term; no re-election"],["Philippines","One six-year term; no re-election"],["United States","Four-year terms; at most two"],["Brazil","Four-year terms; one immediate re-election"],["Indonesia","Five-year terms; at most two"],["Kenya","Five-year terms; at most two"]]},
      "A president cannot be removed by a simple vote of no confidence. Instead, most constitutions allow [[impeachment]] for serious wrongdoing, such as breaking the constitution or committing a crime. The details differ. In Brazil, the Chamber of Deputies accuses the president and the Senate holds the trial. In South Korea, the National Assembly votes to impeach and the Constitutional Court decides whether to remove the president. South Korea’s court removed a president in 2017 and another in 2025. Brazil’s Senate removed a president in 2016.",
      {warn:"Impeachment is meant to be a legal process for serious wrongdoing, not a vote on policies. In practice, political scientists argue about how often it becomes a political weapon. When you read about an impeachment, look at the legal charge and the process, as well as the politics."}
    ]},
    {h:"Is presidentialism risky? A debate", body:[
      "In 1990 Juan Linz published an essay called “The Perils of Presidentialism”. He looked at Latin America. Many democracies there with a president had broken down into military rule. He gave three reasons why this system might carry more risk:",
      {list:[
        "**Dual legitimacy.** When the president and the legislature disagree, both can claim the people’s support, and no rule says who wins.",
        "**Rigidity.** A fixed term means an unpopular or failing president cannot easily be replaced.",
        "**Winner takes all.** One person wins the presidency; the losers get nothing for years."
      ]},
      "Others disagreed. Scott Mainwaring (1993) saw the main problem in a **combination**: presidents plus many parties. With many parties, a president finds it hard to build a majority. José Antonio Cheibub (2007) studied democracies from 1946 to 2002. He agreed that presidential democracies broke down more often. But he argued that the main reason was a history of military rule in those countries. Presidentialism itself was not the main cause, he said.",
      "The debate is not settled. Most political scientists now agree that the effects of any system depend on other things: the party system, the president’s powers, the courts and the country’s history.",
      {ex:"In invented Country Q, the president wins with 52% of the vote. In the same year, the president’s party wins only 40% of the legislature’s seats. This situation is called **divided government**.\n• The president proposes a budget. The legislature rejects it.\n• The legislature passes its own budget. The president vetoes it.\n• Neither can remove the other, so both must bargain, or the government may run out of money.\nIn a parliamentary system, the same disagreement would usually bring down the government and lead to a new one or an election. In Country Q, both sides stay in office until their terms end.", label:"Worked example: divided government"}
    ]},
    {h:"Semi-presidential systems", body:[
      "Some countries combine the two models. In 1980 the French political scientist Maurice Duverger described a [[semi-presidential-system|semi-presidential system]]. It has:",
      {list:[
        "a president **directly elected** by voters for a fixed term, with real powers; and",
        "a prime minister and cabinet who are **responsible to the legislature**, which can remove them by a vote of no confidence."
      ]},
      "France’s Fifth Republic, created by the 1958 constitution, is the classic case. Portugal, Poland, Romania and Taiwan are other examples. In Taiwan, the president is directly elected (since 1996) and appoints the premier. The Legislative Yuan can pass a no-confidence vote against the premier with the support of more than half of all its members.",
      "Who leads in practice depends on whether the president’s side also controls the legislature. In France, when it does, the president usually leads policy. When it does not, the president must appoint a prime minister from the opposing side. This is called [[cohabitation]]. France had three periods of it: 1986–88, 1993–95 and 1997–2002. In 2000, French voters approved cutting the president’s term from seven years to five, so that presidential and parliamentary elections would usually fall close together.",
      "Matthew Shugart and John Carey (1992) split semi-presidential systems into two types. In **premier-presidential** systems, the prime minister answers only to the legislature. France and Portugal are examples. In **president-parliamentary** systems, the president can also dismiss the prime minister. That gives the president more power. Scholars sometimes disagree about which type a country is."
    ]},
    {h:"Comparing the three systems", body:[
      {table:[["Feature","Parliamentary","Presidential","Semi-presidential"],["Who chooses the head of government?","Parliament (in effect)","Voters elect the president","President appoints a PM who needs parliament’s support"],["Can the legislature remove the government for policy reasons?","Yes, by no confidence","No; only impeachment","Yes, the PM and cabinet"],["Head of state and head of government","Usually two people","One person","Two people, both with real power"],["Examples","India, Japan, Germany","Mexico, Indonesia, Kenya","France, Portugal, Taiwan"]]},
      {h:"Your turn 1"},
      "Classify invented Country Z. Write your answer and one reason in your notes. The answer is in the next section. Country Z’s voters elect a president for five years. The president appoints a prime minister. The parliament can remove the prime minister and cabinet by a majority vote, but it cannot remove the president except for serious crimes."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 1.** Country Z is semi-presidential. It has a directly elected president with a fixed term, and a prime minister and cabinet who are responsible to parliament.",
      {table:[["Misconception","Closer to the truth"],["Any country with a president is presidential.","India and Germany have a president. But the role is mostly ceremonial, and the prime minister leads."],["Impeachment is a vote of no confidence.","Impeachment is for serious wrongdoing and follows a legal process. It is not a vote on policy."],["Presidential systems always lead to breakdown.","Linz raised the risk; Cheibub and others found the causes are more complex."],["In semi-presidential systems the president always leads.","During cohabitation the prime minister leads most domestic policy."],["All presidents can be re-elected once.","Rules range from one term only (Mexico, the Philippines) to two or more."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["presidential-system","semi-presidential-system","impeachment","cohabitation","head-of-state","head-of-government"]}
    ]}
   ],
   try:[
    {id:"e2u18-l6-x1", after:1, type:"sort", q:"Is each feature typical of a presidential or a parliamentary system?", buckets:["Presidential","Parliamentary"], items:[
      {t:"The head of government is elected separately from the legislature", b:0, why:"Separate election of the executive is the defining feature of presidentialism."},
      {t:"The government can be removed by a vote of no confidence", b:1, why:"Dependence on the legislature’s confidence defines parliamentary systems."},
      {t:"One person is both head of state and head of government", b:0, why:"Presidents usually hold both roles."},
      {t:"Ministers are usually members of the legislature", b:1, why:"In parliamentary systems ministers usually sit in parliament (fusion of powers)."},
      {t:"The head of government serves a fixed term", b:0, why:"Presidents serve fixed terms; prime ministers stay while they keep confidence."},
      {t:"An early election can be called when the government loses its majority", b:1, why:"Dissolution and early elections are typical of parliamentary systems."}
    ]},
    {id:"e2u18-l6-x2", after:2, type:"match", q:"Match each country to its presidential term rule.", pairs:[
      ["Mexico","One six-year term, no re-election","Mexico’s constitution bans re-election of the president."],
      ["United States","Two four-year terms at most","The 22nd Amendment, ratified in 1951, limits presidents to two elected terms."],
      ["Brazil","Four-year terms with one immediate re-election","Brazil allows a president to be re-elected once in a row."],
      ["Indonesia","Five-year terms, at most two","Indonesia’s amended constitution limits presidents to two terms."]
    ]},
    {id:"e2u18-l6-x3", after:3, type:"mcq", q:"Which of these is one of Juan Linz’s arguments about the “perils of presidentialism”?", options:[
      {t:"Presidents are always less popular than prime ministers, so they find it much harder to win a second term.", why:"Linz did not argue this. His points were about how the system is built."},
      {t:"When president and legislature disagree, both can claim the people’s support, and no rule settles it.", ok:true, why:"Right. This “dual legitimacy” was one of his three main arguments, with rigidity and winner-takes-all."},
      {t:"Presidential systems have no elections.", why:"Presidential systems hold elections for both president and legislature."},
      {t:"Presidents cannot appoint ministers.", why:"Presidents do appoint their cabinets."}
    ]},
    {id:"e2u18-l6-x4", after:4, type:"mcq", q:"In a semi-presidential country, the president’s party loses the parliamentary election badly. The opposing side now holds a clear majority. What is most likely to happen?", options:[
      {t:"The president must resign.", why:"The president has a fixed term and is not responsible to parliament."},
      {t:"Parliament elects a new president.", why:"The president is directly elected by voters."},
      {t:"The president appoints a prime minister from the opposing side: cohabitation.", ok:true, why:"Correct. The prime minister needs parliament’s confidence, so the president must choose someone the majority accepts."},
      {t:"Nothing changes, because the president controls the government.", why:"The cabinet must keep parliament’s support, so the majority’s change matters a lot."}
    ]},
    {id:"e2u18-l6-x5", after:5, type:"spot", q:"Tap the statements in this summary that are wrong.", ask:"is wrong", parts:[
      {t:"In a presidential system, voters elect the president and the lawmakers in two votes", flag:false, why:"Correct: two separate mandates."}, ". ",
      {t:"The legislature can remove the president at any time if it dislikes the president’s plans", flag:true, why:"Wrong. Presidents serve fixed terms. Removal needs impeachment for serious wrongdoing."}, ". ",
      {t:"France has a semi-presidential system", flag:false, why:"Correct. France’s 1958 constitution is the classic case."}, ". ",
      {t:"Cheibub found that presidentialism itself caused most breakdowns", flag:true, why:"Wrong. Cheibub argued that a history of military rule, not presidentialism itself, explained most of the difference."}, ". ",
      {t:"India is a presidential system because it has a president", flag:true, why:"Wrong. India’s president is mostly ceremonial; the government answers to the Lok Sabha. India is parliamentary."}, "."
    ]},
    {id:"e2u18-l6-x6", after:5, type:"explain", q:"Explain how a semi-presidential system differs from the other two systems.", size:"3–5 sentences", model:"A semi-presidential system has a president elected by voters for a fixed term. This is like a presidential system. The legislature cannot remove the president over policy. But there is also a prime minister and cabinet. They answer to the legislature, which can remove them by a vote of no confidence. This is like a parliamentary system. So two people share executive power. When the president’s opponents control the legislature, the president must choose a prime minister from their side. This is called cohabitation.", points:["Names the directly elected president with a fixed term","Names the prime minister and cabinet responsible to the legislature","Says executive power is shared between two people","Mentions cohabitation or how control of the legislature matters"]}
   ],
   apply:{
    intro:"These tasks compare real executives. They are free and private.",
    tasks:[
     {t:"Classify three countries", how:[
       "Choose three countries from different regions.",
       "For each, find out how the head of government is chosen and whether the legislature can remove them by a vote of no confidence. A government website or the constitution on constituteproject.org will say.",
       "Label each one parliamentary, presidential or semi-presidential, with your reason."
     ], write:"Country 1… head of government chosen by… Can a no-confidence vote remove them? … label… Country 2… Country 3…"},
     {t:"Find a term limit", how:[
       "For one presidential or semi-presidential country, find the rule on the president’s term in its constitution. Search for “term” or “re-election”."
     ], write:"Country… term length… how many terms… article number…"}
    ],
    proof:"Three countries from different regions, each with a label and reasons. One presidential term rule with its article number."
   },
   read:[
    {book:"ospol", where:"Chapter 10, sections 10.2 “The Executive in Presidential Regimes”, 10.4 “Advantages, Disadvantages, and Challenges of Presidential and Parliamentary Regimes” and 10.5 “Semi-Presidential Regimes”", note:"Read it after this lesson: it adds the debate about the strengths and weaknesses of each system."}
   ]
  },
  /* ===================== LESSON 7 · Coalitions and minority governments ===================== */
  {id:"e2u18-l7", title:"When no party wins: coalitions and minority governments", minutes:80,
   hook:{q:"After Belgium’s election in June 2010, no party came close to a majority. How long did it take to form a new government?", options:["About 30 days","About 100 days","About 300 days","About 540 days"], answer:3, reveal:"**About 540 days.** Belgium’s parties needed 541 days to agree on a new government, which took office in December 2011. Meanwhile, the outgoing ministers ran the country as a temporary “caretaker” government. Most formations are much faster, but they all raise the same question: what happens when no party wins a majority? This lesson answers it."},
   goals:[
     "Explain why many parliaments have no single-party majority",
     "Describe how coalitions form. Find a minimal winning coalition from seat numbers",
     "Explain minority governments and confidence-and-supply agreements",
     "Weigh the case for and against coalition government, with examples from several regions"
   ],
   learn:[
    {h:"When nobody has a majority", body:[
      {lead:"In many democracies, no single party wins more than half the seats."},
      "This happens most often where seats are given out in proportion to votes, a system called [[proportional-representation|proportional representation]] (Unit 15 explains electoral systems). If votes are spread across five or six parties, seats will be spread too. It can also happen under other systems, when voters divide among many parties.",
      "A parliament with no majority party is sometimes called a **hung parliament**. In a parliamentary system, a government still needs the confidence of the parliament. So the parties have three main options:",
      {ol:[
        "Several parties join to form a [[coalition-government|coalition government]] with a majority.",
        "One party, or a small group, governs without a majority. This is a [[minority-government|minority government]].",
        "If no government can be formed, a new election is held."
      ]},
      "While the parties bargain, the outgoing ministers usually keep running the country as a **caretaker** government. By convention, they avoid big new decisions."
    ]},
    {h:"How coalitions form", body:[
      "A coalition government is one in which two or more parties share the cabinet. The parties usually agree on a written **coalition agreement**. It lists the policies they will pursue and says which party gets which ministries. In Germany, these agreements are often long and detailed.",
      "Which parties end up together? Political scientists have offered several ideas.",
      {list:[
        "**Minimal winning coalitions.** William Riker (1962) argued that parties want as many ministries as possible. So they prefer a coalition with just enough seats to win, without extra partners who would also want ministries.",
        "**Connected coalitions.** Robert Axelrod (1970) argued that parties prefer partners that are close to them on the left–right scale (Unit 13), because agreeing on policy is easier.",
        "**Policy and history.** In practice, parties also weigh promises they made to voters, trust between leaders and past experience of working together."
      ]},
      "A coalition is **minimal winning** if every party in it is needed. Remove any one party and the coalition falls below a majority.",
      {fig:'<svg viewBox="0 0 340 290"><text x="170" y="18" text-anchor="middle">Invented parliament: 150 seats</text><text class="s" x="170" y="36" text-anchor="middle">majority = 76</text><rect class="d-gold" x="8" y="48" width="104" height="30" rx="4" stroke-width="1.5"/><text x="16" y="68">A 52</text><rect class="d-sage" x="112" y="48" width="76" height="30" rx="4" stroke-width="1.5"/><text x="120" y="68">B 38</text><rect class="d-lup" x="188" y="48" width="50" height="30" rx="4" stroke-width="1.5"/><text x="194" y="68">C 25</text><rect class="d-rose" x="238" y="48" width="40" height="30" rx="4" stroke-width="1.5"/><text x="242" y="68">D 20</text><rect class="d-soft" x="278" y="48" width="30" height="30" rx="4" stroke-width="1.5"/><text x="280" y="68">E</text><text class="s" x="312" y="68">15</text><path class="d-ink" d="M160 86 L160 282" stroke-width="1" stroke-dasharray="4 4"/><text class="s" x="164" y="100">76 line</text><rect class="d-gold" x="8" y="110" width="104" height="24" rx="4" stroke-width="1.5"/><rect class="d-lup" x="112" y="110" width="50" height="24" rx="4" stroke-width="1.5"/><text x="180" y="128">A+C = 77 ✓</text><rect class="d-gold" x="8" y="146" width="104" height="24" rx="4" stroke-width="1.5"/><rect class="d-sage" x="112" y="146" width="76" height="24" rx="4" stroke-width="1.5"/><text x="196" y="164">A+B = 90 ✓</text><rect class="d-sage" x="8" y="182" width="76" height="24" rx="4" stroke-width="1.5"/><rect class="d-lup" x="84" y="182" width="50" height="24" rx="4" stroke-width="1.5"/><rect class="d-rose" x="134" y="182" width="40" height="24" rx="4" stroke-width="1.5"/><text x="182" y="200">B+C+D = 83 ✓</text><rect class="d-gold" x="8" y="218" width="104" height="24" rx="4" stroke-width="1.5"/><rect class="d-rose" x="112" y="218" width="40" height="24" rx="4" stroke-width="1.5"/><text x="180" y="236">A+D = 72 ✗</text><rect class="d-sage" x="8" y="254" width="76" height="24" rx="4" stroke-width="1.5"/><rect class="d-lup" x="84" y="254" width="50" height="24" rx="4" stroke-width="1.5"/><text x="180" y="272">B+C = 63 ✗</text></svg>', alt:"Bars for an invented parliament of 150 seats. A majority is 76. Parties: A 52, B 38, C 25, D 20, E 15. Below, combined bars are compared with a dashed line at 76. A plus C is 77, a majority. A plus B is 90, a majority. B plus C plus D is 83, a majority. A plus D is 72, short. B plus C is 63, short.", cap:"Several coalitions can reach a majority. A+C is the smallest; B+C+D is a majority without the largest party."}
    ]},
    {h:"Counting a coalition", body:[
      {ex:"Use the invented parliament in the diagram: 150 seats, so a majority is 76 (half of 150 is 75, plus one).\n• **A+C = 77.** A majority. Remove A and C has 25; remove C and A has 52. Both are needed, so it is minimal winning. It is also the smallest possible majority.\n• **A+B = 90.** A majority, and also minimal winning: A alone (52) and B alone (38) are both short.\n• **A+B+E = 105.** A majority, but not minimal winning: without E, A+B still has 90.\n• **B+C+D = 83.** A majority without the largest party. Without B, C+D has 45; without C, B+D has 58; without D, B+C has 63. All three are needed, so it is minimal winning.\nThe largest party does not always get to govern. What matters is who can build a majority.", label:"Worked example: which coalitions win?"},
      {h:"Your turn 1"},
      "Use the same parliament. In your notes, decide for each coalition whether it has a majority, and whether it is minimal winning. The answers are at the start of the next section. (a) A+D+E. (b) B+C+E. (c) A+B+C."
    ]},
    {h:"Minority governments", body:[
      "**Answers to Your turn 1.** (a) A+D+E = 87: a majority, and minimal winning (without A: 35; without D: 67; without E: 72). (b) B+C+E = 78: a majority, and minimal winning (without B: 40; without C: 53; without E: 63). (c) A+B+C = 115: a majority, but not minimal winning, because A+B or A+C would still have a majority without the third party.",
      "A minority government governs without a majority of seats. It survives because enough members of other parties choose not to bring it down. This can be case by case: the government builds a different majority for each law. Or it can be a formal deal.",
      "A common formal deal is a [[confidence-and-supply|confidence-and-supply agreement]]. A party outside the cabinet promises to support the government in confidence votes and on the budget (“supply” means money). In return, the government agrees to some of that party’s policies. New Zealand has often used these deals since it changed its electoral system in 1996.",
      "Minority governments are common in Denmark, Sweden, Norway and Canada. The political scientist Kaare Strøm (1990) showed that they are often a deliberate choice. A party may prefer to stay out of the cabinet but keep influence over policy. Minority governments are not always weak or short-lived."
    ]},
    {h:"Coalitions around the world", body:[
      "Coalitions and minority governments are found in every region. Here are some dated examples.",
      {table:[["Country","What happened"],["India","No single party won a majority of seats in the Lok Sabha in the elections from 1989 to 2009, so coalitions or minority governments governed. In 2024 the largest party won 240 of 543 seats and governs with allied parties."],["South Africa","In 2024 the governing party won about 40% of the vote, losing its majority for the first time since 1994. It formed a multi-party Government of National Unity."],["Netherlands","In 2021–22, forming a four-party coalition took 299 days."],["Germany","Coalitions have governed for almost all of the time since 1949."]]},
      "Presidents build coalitions too. Brazil’s presidents usually need many parties in Congress to pass laws. Political scientists call this **coalitional presidentialism**.",
      {h:"Two views of coalition government"},
      "Arend Lijphart (*Patterns of Democracy*, 1999) compared two kinds of democracy. In **majoritarian** ones, one party often rules alone. In **consensus** ones, many parties share power.",
      {list:[
        "**For coalitions:** governments represent a broader range of voters. Policy changes less sharply after each election. Parties must compromise and explain their choices.",
        "**Against coalitions:** voters cannot know which government they will get when they vote. Small parties can gain power far beyond their size. Forming a government can take a long time, and it is harder to know whom to blame."
      ]},
      "Lijphart argued that consensus democracies perform at least as well as majoritarian ones on many measures. Other scholars dispute some of his findings. Here, too, the evidence is debated."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The party with the most seats always forms the government.","A coalition of smaller parties can build a majority without it."],["A minority government is always weak and short.","Many minority governments last a full term, often with confidence-and-supply deals."],["Coalitions only exist in parliamentary systems.","Presidents also build coalitions in the legislature, as in Brazil."],["A country without a new government has no government.","Caretaker ministers keep running the state while parties bargain."],["Coalition governments are always unstable.","Stability depends on the parties, the rules and the agreement, as well as on the number of parties."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["coalition-government","minority-government","confidence-and-supply","vote-of-no-confidence"]}
    ]}
   ],
   try:[
    {id:"e2u18-l7-x1", after:1, type:"mcq", q:"After an election, no party in Country G has a majority. Which of these is NOT one of the usual options?", options:[
      {t:"Several parties form a coalition with a majority", why:"This is one of the usual options."},
      {t:"One party governs as a minority government with support from other parties outside the cabinet", why:"This is one of the usual options."},
      {t:"The largest party takes power with no vote and rules alone, without parliament’s confidence", ok:true, why:"Right. In a parliamentary system, any government needs parliament’s confidence. Being largest is not enough on its own."},
      {t:"A new election is held if no government can be formed", why:"This is one of the usual options when bargaining fails."}
    ]},
    {id:"e2u18-l7-x2", after:3, type:"number", q:"A parliament has 120 seats. Party P has 41, Q has 33, R has 26 and S has 20. What is the smallest number of seats that forms a majority?", answer:61, tol:0, unit:"seats", why:"Half of 120 is 60. A majority must be more than half: 61 seats.", wrongs:[
      {v:60, tol:0, why:"60 is exactly half, which ties. A majority needs one more seat."},
      {v:41, tol:0, why:"41 is party P’s seat total, the largest party, not the majority line."},
      {v:80, tol:0, why:"80 is two-thirds of 120, a supermajority. Governing needs a simple majority."}
    ]},
    {id:"e2u18-l7-x3", after:3, type:"sort", q:"Using the same parliament (120 seats; P 41, Q 33, R 26, S 20; majority 61), sort each coalition.", buckets:["Minimal winning","Majority, but not minimal","Not a majority"], items:[
      {t:"P + R (67)", b:0, why:"67 is a majority. Without P, R has 26; without R, P has 41. Both are needed."},
      {t:"P + Q (74)", b:0, why:"74 is a majority, and both parties are needed: P alone has 41 and Q alone has 33."},
      {t:"P + Q + S (94)", b:1, why:"94 is a majority, but P + Q (74) already wins without S."},
      {t:"Q + S (53)", b:2, why:"53 is below 61."},
      {t:"Q + R + S (79)", b:0, why:"79 is a majority. Without Q: 46; without R: 53; without S: 59. All are needed."},
      {t:"P + S (61)", b:0, why:"Exactly 61 is a majority, and both parties are needed."}
    ]},
    {id:"e2u18-l7-x4", after:4, type:"mcq", q:"Party K governs alone with 45% of the seats. Party L, outside the cabinet, promises to vote with K on confidence votes and the budget. In return, K adopts two of L’s policies. What is this arrangement?", options:[
      {t:"A coalition government", why:"In a coalition, parties share cabinet posts. L stays outside the cabinet."},
      {t:"A minority government with a confidence-and-supply agreement", ok:true, why:"Correct. L supports the government on confidence and money in return for policy."},
      {t:"Cohabitation", why:"Cohabitation happens between a president and a prime minister. It is a feature of the semi-presidential system."},
      {t:"A caretaker government", why:"A caretaker government only keeps the state running while parties bargain."}
    ]},
    {id:"e2u18-l7-x5", after:5, type:"match", q:"Match each country to the dated example from the lesson.", pairs:[
      ["Belgium","541 days to form a government after the 2010 election","The formation lasted until December 2011."],
      ["South Africa","A Government of National Unity formed in 2024","The governing party lost its majority for the first time since 1994."],
      ["India","No single-party majority in the Lok Sabha in the elections from 1989 to 2009","Coalitions or minority governments governed in those years."],
      ["New Zealand","Frequent confidence-and-supply deals since a 1996 electoral change","Its proportional electoral system made single-party majorities rare."]
    ]},
    {id:"e2u18-l7-x6", after:5, type:"explain", q:"Give one argument for and one against coalition government. Explain why the question is still debated.", size:"3–5 sentences", model:"Supporters say coalitions speak for a wider range of voters. Several parties share power and must compromise. Policy also changes less sharply after elections. Critics say voters can’t know which government they will get. Small parties can gain far more power than their size. And it is harder to know whom to blame. Lijphart argued that consensus democracies do at least as well as majoritarian ones. Other scholars dispute some of his findings, so the evidence is still debated.", points:["Gives a valid argument for coalitions","Gives a valid argument against coalitions","Mentions evidence or scholars on both sides, such as Lijphart and his critics"]}
   ],
   apply:{
    intro:"These tasks use real parliament results. They are free and private. You don’t need to share any political view.",
    tasks:[
     {t:"Count a real coalition", how:[
       "Choose a country with a coalition or minority government. Its parliament’s website, or IPU Parline (data.ipu.org), lists seats by party.",
       "Write down the total seats and the majority line.",
       "Add up the seats of the governing parties. Check whether the government has a majority and whether every party is needed."
     ], write:"Country… total seats… majority… governing parties and seats… total… minimal winning? …"},
     {t:"Read a coalition agreement’s contents", how:[
       "Search for a government’s published coalition agreement. Many are on party or government websites.",
       "Read only the table of contents. Note which topics come first and how ministries are shared, if it says."
     ], write:"Government… topics listed first… how ministries are shared… one compromise I noticed…"}
    ],
    proof:"Seat arithmetic for one real government, and notes on the contents of one coalition agreement."
   },
   read:[
    {book:"ospol", where:"Chapter 10, section 10.6 “How Do Cabinets Function in Presidential and Parliamentary Regimes?”", note:"Read it after this lesson: it explains how cabinets are formed and how coalitions share them."},
    {book:"ospol", where:"Chapter 9, section 9.1 “What Do Legislatures Do?” (the part “Political Parties”, with the Irish coalition example)", note:"A short worked case of a three-party coalition deal."}
   ]
  },
  /* ===================== LESSON 8 · Legislatures ===================== */
  {id:"e2u18-l8", title:"Legislatures: what they do, and why some have two chambers", minutes:80,
   hook:{q:"The Inter-Parliamentary Union (IPU) counts 189 national parliaments. About how many of them have two chambers?", options:["About 20","About 80","About 130","About 180"], answer:1, reveal:"**About 80.** In December 2026 the IPU listed 82 parliaments with two chambers and 107 with one. Large and federal countries often have two; many small countries have one. This lesson explains what legislatures do, how a bill becomes a law, and why the number of chambers matters."},
   goals:[
     "Describe the main jobs of a legislature, including oversight",
     "Put the usual stages of a bill in order",
     "Tell one-chamber from two-chamber legislatures. Describe how second chambers are chosen",
     "Explain the arguments for one or two chambers, and why legislatures can lose influence"
   ],
   learn:[
    {h:"More than making laws", body:[
      {lead:"A legislature is a body of representatives with the power to make laws."},
      "Legislatures have many names: parliament, congress, national assembly, diet, the Knesset, the Lok Sabha. Making laws is their best-known job, but OpenStax (section 9.1) shows they do much more.",
      {table:[["Job","What it means"],["Making laws","Debating, changing and passing bills. A **bill** is a proposed law."],["Representation","Speaking for voters and places. Members hear from constituents, the people of the area they represent."],["Budget","Approving taxes and spending. In most democracies, the government can’t spend money unless the legislature agrees."],["Oversight","Checking what the executive does, through questions, committees and hearings."],["Forming governments","In parliamentary systems, choosing and removing the government (Lesson 5)."],["Other powers","Approving treaties, judges or officials. Amending the constitution. In some systems, impeachment."]]},
      "[[legislative-oversight|Legislative oversight]] means watching over the executive. Members can ask ministers questions, in writing or face to face. Many parliaments hold a regular question time. Committees can call ministers and officials to explain their decisions. Audit reports on public spending are often sent to a committee for review.",
      {key:"A legislature makes laws, but it also represents, controls the money and watches the government."}
    ]},
    {h:"How a bill becomes a law", body:[
      "The details differ in every country, but most legislatures follow a similar path. Bills usually come from the government. Members can also propose bills; in some countries citizens or regions can too.",
      {ol:[
        "**Introduction (first reading).** The bill is published and formally presented.",
        "**Debate on the main ideas (second reading).** Members debate whether the bill is a good idea in general.",
        "**Committee stage.** A smaller group of members studies the bill line by line, hears experts and proposes amendments.",
        "**Report and final vote (third reading).** The whole chamber considers the changes and votes.",
        "**The other chamber** (if there are two) goes through similar stages. If it makes changes, the chambers must agree.",
        "**Assent or signature.** The head of state signs the bill or gives formal assent, and it becomes law. In presidential systems, the president may veto it instead."
      ]},
      {fig:'<svg viewBox="0 0 340 360"><defs><marker id="e2u18-l8-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="70" y="8" width="200" height="36" rx="8" stroke-width="1.5"/><text x="170" y="31" text-anchor="middle">Bill introduced</text><path class="d-ink" d="M170 44 L170 64" stroke-width="2" marker-end="url(#e2u18-l8-ar)"/><rect class="d-sage" x="30" y="66" width="280" height="100" rx="10" stroke-width="2"/><text x="170" y="88" text-anchor="middle">First chamber</text><text class="s" x="170" y="108" text-anchor="middle">1st reading, 2nd reading (debate)</text><text class="s" x="170" y="126" text-anchor="middle">committee (line by line)</text><text class="s" x="170" y="144" text-anchor="middle">report and 3rd reading (vote)</text><path class="d-ink" d="M170 166 L170 186" stroke-width="2" marker-end="url(#e2u18-l8-ar)"/><rect class="d-lup" x="30" y="188" width="280" height="64" rx="10" stroke-width="2"/><text x="170" y="212" text-anchor="middle">Second chamber</text><text class="s" x="170" y="232" text-anchor="middle">similar stages; may amend</text><path class="d-ink" d="M300 220 L332 220 L332 120 L314 120" stroke-width="2" marker-end="url(#e2u18-l8-ar)"/><text class="s" x="326" y="181" text-anchor="end">if changed</text><path class="d-ink" d="M170 252 L170 274" stroke-width="2" marker-end="url(#e2u18-l8-ar)"/><rect class="d-gold" x="50" y="276" width="240" height="56" rx="10" stroke-width="2"/><text x="170" y="300" text-anchor="middle">Assent or signature</text><text class="s" x="170" y="320" text-anchor="middle">(a president may veto)</text><text class="s" x="170" y="352" text-anchor="middle">Law</text></svg>', alt:"A flow chart of a bill. The bill is introduced. In the first chamber it has a first reading and a second reading with debate. Then comes the committee stage, line by line. Then a report and a third reading with a vote. Next, the second chamber goes through similar stages and may amend it. If it changes the bill, the bill goes back to the first chamber. Finally the bill gets assent or a signature, and becomes law. A president may veto it instead.", cap:"A typical bill path in a legislature with two chambers. Names and order vary by country."},
      "Committees do much of the detailed work. In some legislatures, such as the United States Congress and Germany’s Bundestag, committees are strong and can change bills a lot. In others, the government’s majority controls committees closely."
    ]},
    {h:"One chamber or two", body:[
      "A legislature with two chambers is **bicameral** ([[bicameralism]]). One with a single chamber is **unicameral** ([[unicameralism]]). In December 2026 the IPU listed 82 national parliaments with two chambers. It listed 107 with one.",
      "The two chambers are often called the lower house and the upper house. The lower house is usually directly elected by population, and in parliamentary systems the government depends on it. The upper house, often called a senate, is chosen in many different ways.",
      {table:[["How the second chamber is chosen","Example"],["Directly elected, often with equal seats per region","Brazil’s Senate (3 per state); Australia’s Senate (12 per state); Nigeria’s Senate (3 per state)"],["Elected by regional legislatures","India’s Rajya Sabha. Most members are elected by the state assemblies"],["Delegates of regional governments","Germany’s Bundesrat, made up of members of the state (Land) governments"],["Elected by local officials","France’s Senate, chosen by an electoral college made up mostly of local council members"],["Appointed","Canada’s Senate, appointed on the prime minister’s advice. Most of the UK’s House of Lords, appointed for life"]]},
      "The two chambers may have equal or unequal power. In the United States, both chambers must pass every bill in the same form. Japan is different. Its House of Councillors may reject a bill that the House of Representatives passed. The lower house can then still pass it with two-thirds of the members present (Article 59). In the United Kingdom, the House of Lords can delay most bills. It cannot block them for good."
    ]},
    {h:"Why one chamber or two?", body:[
      {table:[["Arguments for two chambers","Arguments for one chamber"],["In federations, the second chamber represents the regions.","One chamber is simpler, faster and cheaper."],["A second look can catch mistakes in rushed bills.","Voters can see clearly who is responsible."],["It slows hasty decisions and protects minorities.","An unelected second chamber can block the elected one."],["It can bring in different kinds of members, such as experts.","Small countries may not need two."]]},
      "Several countries have abolished their upper house. New Zealand abolished its Legislative Council in 1950, with effect from 1951. Denmark became unicameral in 1953 and Sweden in 1971. Most federations keep two chambers, because the second one represents the regions (Lesson 3).",
      {ex:"A bill to change school funding passes Country H’s lower house by 210 votes to 190. The upper house gives each region the same number of seats. It rejects the bill, because small regions would lose money.\nSuppose the chambers have **equal power**, like the United States. Then the bill fails unless they agree on a compromise.\nSuppose the lower house can **override**, like Japan, with two-thirds of members present. If the lower house votes the same way again, 210 out of 400 is 52.5%, not two-thirds. The bill fails.\nSuppose the upper house can **only delay**, like the House of Lords for most bills. Then the bill becomes law after the delay.\nThe same vote gives three different results under three sets of rules.", label:"Worked example: one bill, three rule books"}
    ]},
    {h:"Strong and weak legislatures", body:[
      "Not all legislatures have real influence. OpenStax (section 9.4) describes a **decline of legislative influence**. It names three causes. Executives take on more power. Legislatures defer to them, sometimes approving whatever they propose. And growing polarization can cause gridlock. Other researchers add that in many parliamentary systems, the government drafts most bills and relies on strict party discipline: members vote as their party tells them. In such systems, the legislature’s most important work may be oversight rather than writing laws.",
      "In many autocracies, legislatures exist but rarely challenge the leaders. People sometimes call them “rubber-stamp” legislatures, because they approve whatever is put in front of them. Yet researchers note that even these bodies can matter. They give rulers a place to bargain with elites and to share benefits with supporters.",
      {h:"Your turn 1"},
      "In your notes, write which job of a legislature each action shows. Answers are below. (a) A committee calls the health minister to explain hospital waiting times. (b) A member raises a problem with a local bridge on behalf of residents. (c) The legislature votes on the national budget. (d) The legislature approves a treaty.",
      "**Answers.** (a) Oversight. (b) Representation. (c) Budget. (d) Other powers (approving treaties)."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Legislatures only make laws.","They also speak for voters, approve budgets and watch the executive. In parliamentary systems, they form governments too."],["Most bills come from ordinary members.","In most democracies, the government drafts most bills."],["Every upper house is elected by voters.","Many are elected by regional bodies or made up of regional governments. Some are appointed."],["Two chambers always have equal power.","Many upper houses can only delay, or can be overridden."],["A legislature in an autocracy has no role at all.","It rarely challenges rulers, but it can be a place where elites bargain."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["legislature","legislative-oversight","bicameralism","unicameralism"]}
    ]}
   ],
   try:[
    {id:"e2u18-l8-x1", after:1, type:"sort", q:"Which job of a legislature does each action show?", buckets:["Making laws","Oversight","Budget","Representation"], items:[
      {t:"Members vote on a new data protection bill", b:0, why:"Voting on a bill is law-making."},
      {t:"A committee questions officials about a failed computer system", b:1, why:"Questioning officials about their decisions is oversight."},
      {t:"The legislature approves next year’s spending plan", b:2, why:"Approving spending is the budget job."},
      {t:"A member passes on residents’ complaints about flooding in their area", b:3, why:"Speaking for constituents is representation."},
      {t:"Ministers answer questions in a weekly question time", b:1, why:"Question time is a classic oversight tool."},
      {t:"A committee proposes amendments to a bill’s wording", b:0, why:"Changing a bill’s text is part of making laws."}
    ]},
    {id:"e2u18-l8-x2", after:2, type:"order", q:"Put the usual stages of a bill in a two-chamber legislature in order.", items:[
      {t:"First reading: the bill is introduced and published", why:"The bill must be formally presented first."},
      {t:"Second reading: debate on the bill’s main ideas", why:"The chamber decides whether the general idea is acceptable."},
      {t:"Committee stage: line-by-line study and amendments", why:"Detailed work comes after general approval."},
      {t:"Third reading: final vote in the first chamber", why:"The whole chamber votes on the amended bill."},
      {t:"The second chamber considers the bill", why:"In a bicameral legislature the other chamber must also act."},
      {t:"Assent or signature makes it law", why:"The formal final step, unless a president vetoes."}
    ]},
    {id:"e2u18-l8-x3", after:3, type:"match", q:"Match each second chamber to how its members are chosen.", pairs:[
      ["Germany’s Bundesrat","Members of the state governments","The Länder governments send delegates."],
      ["India’s Rajya Sabha","Mostly elected by state legislative assemblies","It represents the states through their legislatures."],
      ["Canada’s Senate","Appointed on the prime minister’s advice","Canadian senators are appointed, not elected."],
      ["Brazil’s Senate","Directly elected, three per state","Each state has equal representation."]
    ]},
    {id:"e2u18-l8-x4", after:3, type:"mcq", q:"Japan’s House of Councillors rejects a bill that the House of Representatives passed. Under Article 59, how can the bill still become law?", options:[
      {t:"The Emperor can approve it alone", why:"The Emperor has no powers related to government."},
      {t:"It cannot become law in any way", why:"Japan’s constitution gives the lower house a way to override."},
      {t:"The House of Representatives passes it again with two-thirds of the members present", ok:true, why:"Correct. This makes Japan’s chambers unequal: the lower house has the final word if it reaches two-thirds."},
      {t:"A referendum must be held, and the bill becomes law if a majority of voters approve it", why:"Referendums are needed for constitutional amendments, not ordinary bills."}
    ]},
    {id:"e2u18-l8-x5", after:4, type:"mcq", q:"Why do most federations keep a second chamber?", options:[
      {t:"Because the second chamber represents the regions in national law-making", ok:true, why:"Right. Equal or weighted seats for each region help protect the federal balance."},
      {t:"Because federations are required by international law to have two chambers", why:"No such rule exists. It is a design choice."},
      {t:"Because two chambers make law-making faster", why:"Two chambers usually make it slower."},
      {t:"Because federations have no lower house", why:"Federations have a lower house elected by population, plus the upper house."}
    ]},
    {id:"e2u18-l8-x6", after:5, type:"explain", q:"A legislature rarely changes the government’s bills, but its committees often question ministers. Explain why it may still be an important institution.", size:"3–4 sentences", model:"Making laws is only one job of a legislature. It also speaks for voters, controls the budget and watches the executive. Committees question ministers and officials. This makes the government explain its decisions in public. It can bring mistakes and abuses to light. In many democracies, party discipline is strict, so governments write most bills. Then oversight may be the legislature’s most important work.", points:["Names jobs beyond law-making","Explains oversight and why it matters","Mentions party discipline or government control of bills"]}
   ],
   apply:{
    intro:"These tasks look at a real legislature. They are free and private.",
    tasks:[
     {t:"Look up your legislature on IPU Parline", how:[
       "Open data.ipu.org (IPU Parline) and search for a country: your own or another.",
       "Note whether it is bicameral or unicameral, how many members each chamber has, and how they are chosen."
     ], write:"Country… one or two chambers… chamber 1: members… chosen by… chamber 2: …"},
     {t:"Track one bill", how:[
       "Go to a national parliament’s website. Many list current bills and their stages.",
       "Choose one bill on any topic. Don’t look for a controversial one.",
       "Note which stages it has passed and what comes next."
     ], write:"Parliament… bill title… stages passed… next stage… one thing that surprised me…"}
    ],
    proof:"The structure of one legislature from IPU Parline, and the stages of one real bill."
   },
   read:[
    {book:"ospol", where:"Chapter 9, sections 9.1 “What Do Legislatures Do?”, 9.3 “What Is the Difference between Unicameral and Bicameral Systems?” and 9.4 “The Decline of Legislative Influence”", note:"Read it after this lesson: it adds committees, types of representation and more on one- and two-chamber legislatures."}
   ]
  },
  /* ===================== LESSON 9 · Executives, civil services and local government ===================== */
  {id:"e2u18-l9", title:"Executives, civil services and local government: who carries out decisions", minutes:80,
   hook:{q:"Imperial China chose many of its officials through written examinations for about 1,300 years. In which year were the exams abolished?", options:["1644","1850","1905","1949"], answer:2, reveal:"**1905.** The exams began under the Sui dynasty around 605 and were abolished in 1905, near the end of the Qing dynasty. They are the oldest large example of choosing officials by merit. Today most countries use some version of the idea. This lesson looks at the people who carry out government decisions, from cabinet ministers to local councils."},
   goals:[
     "Tell the political executive from the permanent civil service",
     "Explain what civil services do and why most countries hire officials by merit",
     "Describe how ministers and civil servants are held accountable",
     "Describe what local governments do and explain the idea of subsidiarity"
   ],
   learn:[
    {h:"Two parts of the executive", body:[
      {lead:"When a law is passed, someone has to turn it into action."},
      "Think of a hospital. A board decides the hospital’s goals and budget. Then doctors, nurses and managers do the daily work. Board members come and go. Most staff stay for many years and know how things work.",
      "The [[executive]] branch of a government has two similar parts:",
      {list:[
        "The **political executive**: the president or prime minister and the ministers. They are chosen through elections, directly or indirectly. They set the direction and answer to voters or to the legislature. They change when governments change.",
        "The [[civil-service|civil service]]: the permanent officials who work in ministries and agencies. They give advice, write detailed rules, deliver services and collect taxes. Most keep their jobs when the government changes."
      ]},
      "Sociology Units 1–4 introduced [[bureaucracy]]: a large organization run by written rules, a clear hierarchy and trained staff. Max Weber argued that this form of organization was the most efficient way to run a modern state. Civil services are the bureaucracy of the state.",
      {fig:'<svg viewBox="0 0 340 280"><rect class="d-gold" x="70" y="8" width="200" height="54" rx="10" stroke-width="2"/><text x="170" y="31" text-anchor="middle">PM or president, ministers</text><text class="s" x="170" y="50" text-anchor="middle">changes with elections</text><rect class="d-sage" x="30" y="78" width="280" height="54" rx="10" stroke-width="2"/><text x="170" y="101" text-anchor="middle">Senior civil servants</text><text class="s" x="170" y="120" text-anchor="middle">advise ministers, manage ministries</text><rect class="d-lup" x="8" y="148" width="324" height="54" rx="10" stroke-width="2"/><text x="170" y="171" text-anchor="middle">Ministries and agencies</text><text class="s" x="170" y="190" text-anchor="middle">write rules, deliver services, collect taxes</text><rect class="d-panel" x="8" y="218" width="324" height="54" rx="10" stroke-width="1.5"/><text x="170" y="241" text-anchor="middle">Regional and local governments</text><text class="s" x="170" y="260" text-anchor="middle">deliver many services close to people</text></svg>', alt:"Four stacked layers. At the top, the political executive: president or prime minister and ministers, which changes with elections. Below, senior civil servants who advise ministers and manage ministries. Below that, ministries and agencies that write rules, deliver services and collect taxes. At the bottom, regional and local governments that deliver many services close to people.", cap:"A few elected leaders at the top direct a large, mostly permanent organization below them."}
    ]},
    {h:"Choosing officials by merit", body:[
      "How should a state choose its officials? For much of history, rulers gave jobs to relatives, friends and supporters. This is called **patronage**. When a new leader replaces many officials with loyal supporters, people call it a **spoils system**, from the saying “to the victor belong the spoils”.",
      "The other choice is a [[merit-system|merit system]]. Officials are hired and promoted for their ability, often through open exams. They cannot be fired for political reasons. Many states moved toward merit over time.",
      {table:[["Place and date","Step toward merit"],["China, about 605–1905","Imperial civil service exams chose many officials."],["United Kingdom, 1854","The Northcote–Trevelyan Report asked for open exams. It also asked for promotion by ability."],["United States, 1883","The Pendleton Act began merit hiring for part of the federal government."],["India, from 1950","The constitution set up public service commissions. The Union Public Service Commission runs exams for the top national jobs."]]},
      "Most countries mix the two. In the United States, the president fills thousands of senior posts with people of their own choice. Other countries are different. In the United Kingdom, Japan and many more, almost all officials are career civil servants, even near the top. Ministers bring only a few political advisers.",
      {h:"Two views"},
      {list:[
        "**For a strong merit system:** officials have expert knowledge. They serve any elected government fairly. They are also less open to corruption.",
        "**For more political appointees:** elected leaders can make sure the bureaucracy follows the policies voters chose. Critics of career services say they can resist change."
      ]}
    ]},
    {h:"Who answers for the civil service?", body:[
      "Civil servants are not elected. So who is responsible when something goes wrong? In parliamentary systems, the main answer is **ministerial responsibility**: the minister answers to parliament for what their ministry does. Civil servants advise in private and stay politically neutral in public.",
      "Other tools help too. Audit offices check spending. Ombudsmen handle complaints. Courts review decisions. Freedom of information laws open records (Unit 16). And legislative committees ask questions (Lesson 8).",
      "In the 1980s and 1990s, several countries, including New Zealand and the United Kingdom, reformed their civil services in a movement called **New Public Management**. It split ministries into agencies with targets and used ideas from business, such as contracts and performance measures. Supporters said it made services more efficient. Critics said it blurred who was responsible and focused on what is easy to measure."
    ]},
    {h:"Local government", body:[
      "[[local-government|Local government]] is the layer closest to people: cities, towns, municipalities, districts and villages. Local councils are usually elected. Their leaders, often called mayors, are elected directly in some countries, and chosen by the council in others.",
      "What local governments do varies a lot. Common tasks include waste collection, local roads, water, parks, building permits, local planning and, in some countries, primary schools or clinics. They are paid for by local taxes, fees and money from the national government.",
      "Many constitutions protect local government. India’s 73rd and 74th Amendments, passed in 1992, gave elected village councils (panchayats) and urban local bodies a place in the constitution. They also reserved at least one-third of seats for women. Japan’s constitution has a chapter on local self-government, and its prefectural governors and mayors are directly elected. South Africa’s constitution has a whole chapter (Chapter 7) on local government.",
      "Local government is also a place for new ideas. In 1989 the city of Porto Alegre in Brazil began **participatory budgeting**: residents meet to decide how part of the city’s budget is spent. Many cities around the world have since tried versions of it, with mixed results.",
      "One principle often guides who should do what: [[subsidiarity]]. It says decisions should be taken at the lowest level that can handle them well, and higher levels should step in only when needed. The European Union’s treaties have included it since the Maastricht Treaty of 1992. The idea is older: it appears in Catholic social teaching from 1931."
    ]},
    {h:"From decision to delivery", body:[
      {ex:"Invented Country J decides to give free lunches in all primary schools.\n1. **Legislature:** passes a law and approves the money in the budget.\n2. **Political executive:** the education minister announces the plan and sets the start date.\n3. **Civil service:** the education ministry writes detailed rules: food standards, which schools, how to report numbers.\n4. **Local government:** municipal councils hire cooks and suppliers and run the program in each school.\n5. **Accountability:** the audit office checks the spending; a parliamentary committee questions the minister about delays; parents complain to the ombudsman about one school.\nIf lunches don’t arrive, voters may blame the minister, but the problem could be at any of these steps.", label:"Worked example: one policy, many hands"},
      {h:"Your turn 1"},
      "Think of one public service you use, such as trash collection, a bus route or a health clinic. In your notes, list the layers and people involved, from the law to the person who delivers it. If you don’t know a step, write a question mark."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The executive is just the president or prime minister.","It includes ministers and a large, mostly permanent civil service."],["Civil servants change with every government.","In merit systems, most stay. Only some top posts change, more in some countries than others."],["Merit hiring is a modern Western idea.","China used civil service exams for about 1,300 years, until 1905."],["Local government only collects trash.","Depending on the country, it may run schools, clinics, planning, water and more."],["Subsidiarity means the national government does nothing.","It means each task goes to the lowest level that can handle it well."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["executive","civil-service","merit-system","bureaucracy","local-government","subsidiarity"]}
    ]}
   ],
   try:[
    {id:"e2u18-l9-x1", after:1, type:"sort", q:"Is each person part of the political executive or the civil service?", buckets:["Political executive","Civil service"], items:[
      {t:"The minister of agriculture", b:0, why:"Ministers are political leaders who change with the government."},
      {t:"A tax inspector hired through an open exam", b:1, why:"Permanent officials hired by merit are civil servants."},
      {t:"The prime minister", b:0, why:"The head of government leads the political executive."},
      {t:"A senior official who has advised five different ministers", b:1, why:"Staying across governments is the mark of a career civil servant."},
      {t:"A statistician who prepares the monthly inflation figures", b:1, why:"Statistics offices are staffed by permanent officials."}
    ]},
    {id:"e2u18-l9-x2", after:2, type:"match", q:"Match each step toward merit hiring to its place and date.", pairs:[
      ["Imperial civil service exams","China, about 605 to 1905","The exams lasted about 1,300 years."],
      ["Northcote–Trevelyan Report","United Kingdom, 1854","It called for open competitive exams."],
      ["Pendleton Act","United States, 1883","It began merit hiring for part of the federal government."],
      ["Union Public Service Commission","India, under the 1950 constitution","It runs exams for India’s top civil services."]
    ]},
    {id:"e2u18-l9-x3", after:2, type:"mcq", q:"A new leader dismisses thousands of experienced officials and gives their jobs to party supporters. What is this called?", options:[
      {t:"A merit system", why:"A merit system hires people for ability. It protects officials from being fired for political reasons."},
      {t:"A spoils system, or patronage", ok:true, why:"Right. Jobs go to supporters as rewards, “to the victor belong the spoils”."},
      {t:"Subsidiarity", why:"Subsidiarity is about which level of government does a task."},
      {t:"Ministerial responsibility", why:"That is the rule that ministers answer to the legislature for their ministries."}
    ]},
    {id:"e2u18-l9-x4", after:4, type:"mcq", q:"A country decides that each village will choose how to maintain its own footpaths, while the national government keeps control of national highways. Which principle does this follow?", options:[
      {t:"Fusion of powers", why:"Fusion of powers is about how a cabinet and its parliament are joined."},
      {t:"Collective responsibility", why:"That is about cabinet ministers supporting cabinet decisions."},
      {t:"Subsidiarity", ok:true, why:"Correct. Each task goes to the lowest level that can handle it well."},
      {t:"Patronage", why:"Patronage is about giving jobs to supporters."}
    ]},
    {id:"e2u18-l9-x5", after:5, type:"order", q:"Put the steps of a new national program in a typical order, from decision to checking.", items:[
      {t:"The legislature passes the law and approves the money", why:"A program needs legal authority and funding first."},
      {t:"The minister announces the plan and its start date", why:"The political executive sets direction once the law exists."},
      {t:"The ministry writes the detailed rules", why:"Civil servants turn the law into rules that can be applied."},
      {t:"Local governments deliver the service", why:"Delivery often happens at the local level."},
      {t:"The audit office checks the spending", why:"Audit usually comes after money has been spent."}
    ]},
    {id:"e2u18-l9-x6", after:5, type:"explain", q:"Civil servants are not elected. Explain how they can still be held accountable in a democracy.", size:"3–4 sentences", model:"In parliamentary systems, ministers answer to parliament for everything their ministry does. So the elected minister is responsible for the civil servants’ work. Other bodies add checks. Audit offices examine spending. Ombudsmen look into complaints. Courts can cancel unlawful decisions. Committees question officials. Freedom of information laws let the public see records. So unelected officials work inside a chain that leads back to elected leaders and the public.", points:["Explains ministerial responsibility","Names at least two other accountability tools","Links officials back to elected leaders or the public"]}
   ],
   apply:{
    intro:"These tasks look at the people and layers that deliver government decisions. They are free and private.",
    tasks:[
     {t:"Trace a service", how:[
       "Choose one public service you use or see, such as trash collection, a bus route or a clinic.",
       "Using official websites, find which ministry, agency or local government runs it, and which law it comes from if you can.",
       "Note one way someone could complain or ask for a review."
     ], write:"Service… run by… law or policy… how to complain… steps I couldn’t find…"},
     {t:"Find how officials are hired", how:[
       "Search your country’s (or another country’s) civil service or public service commission website.",
       "Find how new officials are recruited: exams, interviews, or appointment."
     ], write:"Country… recruiting body… method… one thing that surprised me…"}
    ],
    proof:"A traced path for one public service, from law to delivery, and notes on how one country recruits officials."
   },
   read:[
    {book:"ospol", where:"Chapter 10, section 10.7 “What Are the Purpose and Function of Bureaucracies?”", note:"Read it after this lesson: it explains what bureaucracies do and how they are controlled."},
    {book:"ospol", where:"Chapter 13, section 13.2 “Categorizing Contemporary Regimes” (the part “Unitary versus Federal Representative Regimes”)", note:"Background reading on how local matters fit into unitary and federal systems."}
   ]
  },
  /* ===================== LESSON 10 · Regime types ===================== */
  {id:"e2u18-l10", title:"Regime types: democracy, autocracy and the space between", minutes:80,
   hook:{q:"The Varieties of Democracy (V-Dem) project sorts every country into one of four regime types. Which of these is NOT one of its four?", options:["Closed autocracy","Electoral autocracy","Military democracy","Liberal democracy"], answer:2, reveal:"**Military democracy** is not one of them. V-Dem’s “Regimes of the World” uses closed autocracy, electoral autocracy, electoral democracy and liberal democracy. Look at the middle two. Many countries hold elections but are not democracies. This lesson shows how political scientists sort regimes. It also shows why the space in the middle matters."},
   goals:[
     "Tell a regime from a government and a state",
     "Describe what makes a regime democratic. Tell the two levels of democracy apart",
     "Name the main kinds of autocracy",
     "Explain hybrid regimes, such as competitive authoritarianism. Place a country on a scale of regimes"
   ],
   learn:[
    {h:"State, regime and government", body:[
      {lead:"Three words are often mixed up: state, regime and government."},
      "Think of a sports league. The stadium and the league itself last for many years: that is like the **state**. The rules of the game, such as how teams score and who referees, can change now and then: that is like the **regime**. The players on the field change every season: that is like the **government**.",
      "A political [[regime-type|regime]] is the set of basic rules and practices that decide who holds power, how they get it and how they can be limited. Governments come and go inside a regime. When a democracy holds an election and a new party takes over, the government changes, but the regime stays the same. When a military coup ends elections, the regime changes.",
      "Political scientists compare regimes along a few key questions. Do citizens choose their leaders in real elections? Can people speak, organize and get information freely? Are leaders limited by courts, legislatures and law?",
      {key:"A regime is the set of rules about how power is gained and used. A government is the group of people using it now."}
    ]},
    {h:"Democracy", body:[
      "Sociology Units 1–4 defined [[democracy]] as rule in which power comes from the people. Usually the people act through elected representatives. Political scientists have tried to make this more exact.",
      "In *Polyarchy* (1971), Robert Dahl described two sides of democracy. The first is **contestation**: can people compete for power and criticize the government? The second is **participation**: how many adults can take part? Dahl called real-world democracies “polyarchies”. He said they need several guarantees, including:",
      {list:[
        "elected officials who control government decisions;",
        "free, fair and frequent elections;",
        "the right of almost all adults to vote and to run for office;",
        "freedom of expression;",
        "access to other sources of information besides the government;",
        "freedom to form independent groups and parties."
      ]},
      "Many scholars separate two levels. An [[electoral-democracy|electoral democracy]] holds free and fair multiparty elections with the basic freedoms that make them meaningful. A [[liberal-democracy|liberal democracy]] adds strong protection of individual and minority rights, equality before the law, and limits on the executive from courts and the legislature. Unit 16 looks at rights and courts in detail."
    ]},
    {h:"Autocracy", body:[
      "In an [[autocracy]], one person or a small group holds power. Citizens cannot remove them in free and fair elections. Sociology Units 1–4 described [[authoritarianism]] and [[totalitarian]] rule. Political scientists use “autocracy” as the wider word for all regimes that are not democratic.",
      "Autocracies differ in who holds power. Barbara Geddes (1999) sorted them into military, single-party and personalist regimes, by their main group of rulers. Later researchers often add monarchies as a fourth kind:",
      {table:[["Kind","Who holds power","Note"],["Military regime","A group of officers","Often after a coup; may promise a return to civilian rule."],["Single-party regime","One party controls the state","Other parties are banned or have no real chance (see [[party-state]])."],["Personalist regime","One leader and a close circle","Institutions depend on the leader’s personal choices."],["Monarchy","A ruling family","In absolute monarchies, the monarch holds real executive power."]]},
      "Real regimes often mix these kinds. A single-party regime may become more personal over time. A military regime may create a party.",
      "A [[closed-autocracy|closed autocracy]] holds no elections with several parties for its leaders or its legislature. Some absolute monarchies and some one-party states are like this."
    ]},
    {h:"The space between: hybrid regimes", body:[
      "Since the end of the Cold War, many regimes have held regular elections with several parties, yet citizens still cannot remove their rulers in a fair contest. Political scientists call these [[hybrid-regime|hybrid regimes]].",
      "Steven Levitsky and Lucan Way (2002; book 2010) described [[competitive-authoritarianism|competitive authoritarianism]]. Elections are real, and the opposition can sometimes win. But the people in power misuse the state to make the contest unfair. They control most of the media and harass opponents. They misuse public money and lean on the courts. Andreas Schedler (2002) wrote about the “menu of manipulation” such rulers choose from. He called these regimes electoral authoritarian regimes. V-Dem uses a similar term: [[electoral-autocracy|electoral autocracies]].",
      {table:[["Sign","What it looks like"],["Uneven media","State and friendly media give the ruling side most coverage."],["Pressure on opponents","Opposition candidates face lawsuits, arrests or bans."],["Misuse of state resources","Public money, vehicles and officials help the ruling party campaign."],["Captured referees","Election commissions and courts lean toward the rulers."]]},
      "Hybrid regimes are not always on the way to democracy or to full autocracy. Some stay in the middle for decades. Others move in either direction. Lesson 11 looks at how regimes change.",
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="20" text-anchor="middle">V-Dem “Regimes of the World”</text><rect class="d-rose" x="8" y="34" width="324" height="56" rx="10" stroke-width="2"/><text x="20" y="57">Closed autocracy</text><text class="s" x="20" y="77">no multiparty elections for leaders</text><rect class="d-gold" x="8" y="98" width="324" height="56" rx="10" stroke-width="2"/><text x="20" y="121">Electoral autocracy</text><text class="s" x="20" y="141">elections, but not free and fair</text><rect class="d-sage" x="8" y="162" width="324" height="56" rx="10" stroke-width="2"/><text x="20" y="185">Electoral democracy</text><text class="s" x="20" y="205">free and fair elections, basic freedoms</text><rect class="d-lup" x="8" y="226" width="324" height="66" rx="10" stroke-width="2"/><text x="20" y="249">Liberal democracy</text><text class="s" x="20" y="269">plus rule of law, rights and limits</text><text class="s" x="20" y="285">on the executive</text></svg>', alt:"Four stacked boxes from V-Dem’s Regimes of the World. Closed autocracy: no elections with several parties for leaders. Electoral autocracy: elections that are not free and fair. Electoral democracy: free and fair elections and basic freedoms. Liberal democracy: all of that, plus rule of law, rights and limits on the executive.", cap:"A spectrum of four types (Lührmann, Tannenberg and Lindberg, 2018). The two middle types are where most arguments about classification happen."}
    ]},
    {h:"Placing a regime", body:[
      "V-Dem’s Regimes of the World (Lührmann, Tannenberg and Lindberg, 2018) uses a short series of questions. You can use the same logic.",
      {ex:"Invented Country S holds elections for president and parliament every five years. Four parties take part. But the main opposition leader has been in prison since before the last election, and the two biggest TV channels belong to the president’s family.\n1. Are there multiparty elections for the chief executive and the legislature? **Yes.** So it is not a closed autocracy.\n2. Are they free and fair, with freedom of expression and association? **No.** The main rival is jailed and the media are one-sided.\n3. So Country S is an **electoral autocracy**. In Levitsky and Way’s terms, it may be competitive authoritarian if opposition parties still have a real, if unequal, chance.", label:"Worked example: three questions"},
      {h:"Your turn 1"},
      "Use the three questions for invented Country F. Write your answer and reasons in your notes. The answer is in the next section. Country F holds free and fair multiparty elections, and the opposition won the last one. But the government regularly ignores court rulings, and the legislature rarely checks the president."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 1.** Country F is an electoral democracy, but not a liberal democracy. Its elections are free and fair, but the executive is not well limited by the courts and the legislature.",
      {table:[["Misconception","Closer to the truth"],["Any country that holds elections is a democracy.","Elections can be held without being free and fair. Many hybrid regimes hold them."],["Regime and government mean the same thing.","Governments change at elections; the regime is the set of rules they work within."],["All autocracies are the same.","Military, single-party, personalist and monarchic regimes work differently."],["Hybrid regimes are just on the way to democracy.","Many stay hybrid for decades or move toward autocracy."],["Experts always agree on a country’s type.","Classification is debated, especially near the borders between types (Lesson 11)."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["regime-type","democracy","electoral-democracy","liberal-democracy","autocracy","closed-autocracy","hybrid-regime","competitive-authoritarianism","electoral-autocracy"]}
    ]}
   ],
   try:[
    {id:"e2u18-l10-x1", after:1, type:"mcq", q:"In Country D, a new party wins the election and replaces the old cabinet. Courts, elections and the constitution stay the same. What changed?", options:[
      {t:"The state", why:"The state, with its territory and institutions, stays the same."},
      {t:"The regime", why:"The basic rules about how power is gained and used did not change."},
      {t:"The government", ok:true, why:"Right. The people in office changed, inside the same regime."},
      {t:"Nothing at all", why:"The government changed: new people now hold office."}
    ]},
    {id:"e2u18-l10-x2", after:2, type:"sort", q:"Is each item one of Dahl’s guarantees for democracy (polyarchy), or not?", buckets:["One of Dahl’s guarantees","Not one of them"], items:[
      {t:"Free, fair and frequent elections", b:0, why:"Central to contestation."},
      {t:"Freedom of expression", b:0, why:"Citizens must be able to criticize the government."},
      {t:"Access to sources of information other than the government", b:0, why:"Dahl called this alternative information."},
      {t:"A single national religion", b:1, why:"Not part of Dahl’s list. His guarantees are about competition and participation."},
      {t:"Freedom to form independent parties and groups", b:0, why:"Dahl called this associational autonomy."},
      {t:"A high average income", b:1, why:"Income may relate to democracy, but it is not one of the guarantees."}
    ]},
    {id:"e2u18-l10-x3", after:3, type:"match", q:"Match each kind of autocracy to who holds power.", pairs:[
      ["Military regime","A group of officers","Military regimes often follow coups."],
      ["Single-party regime","One party that controls the state","Other parties are banned or have no real chance."],
      ["Personalist regime","One leader and a small circle","Institutions depend on the leader’s personal choices."],
      ["Absolute monarchy","A ruling family whose monarch holds real executive power","Power passes within the family."]
    ]},
    {id:"e2u18-l10-x4", after:4, type:"spot", q:"A report describes Country X’s last election. Tap the details that point to competitive authoritarianism.", ask:"suggests competitive authoritarianism", parts:[
      {t:"Five parties took part", flag:false, why:"Several parties competing is found in democracies and hybrid regimes alike. On its own it says little."}, ". ",
      {t:"The main opposition candidate was banned from running two months before the vote", flag:true, why:"Removing strong rivals tilts the field: a classic sign."}, ". ",
      {t:"Ministers used government cars and staff for party rallies", flag:true, why:"Misusing state resources for the ruling party is a sign of an uneven field."}, ". ",
      {t:"Voting took place on one day in all regions", flag:false, why:"Normal election organization; not a sign of manipulation."}, ". ",
      {t:"State TV gave the ruling party nearly all of its election coverage", flag:true, why:"One-sided media coverage is a key sign."}, ". ",
      {t:"International observers were present", flag:false, why:"Observers can be present in many kinds of regime. Their reports matter more than their presence."}, "."
    ]},
    {id:"e2u18-l10-x5", after:5, type:"sort", q:"Place each invented country in V-Dem’s Regimes of the World.", buckets:["Closed autocracy","Electoral autocracy","Electoral democracy","Liberal democracy"], items:[
      {t:"A monarch appoints the government; there are no national elections.", b:0, why:"No multiparty elections for the executive or legislature."},
      {t:"Elections are held, but opposition parties are harassed and the media are controlled.", b:1, why:"Multiparty elections that are not free and fair."},
      {t:"Elections are free and fair, but courts are weak and the president often ignores them.", b:2, why:"Free elections, but weak limits on the executive."},
      {t:"Elections are free and fair, courts are independent, and minority rights are protected.", b:3, why:"All the electoral features plus rule of law and limits on power."},
      {t:"One party rules; other parties are banned and no contested elections are held.", b:0, why:"No multiparty elections: closed autocracy."}
    ]},
    {id:"e2u18-l10-x6", after:5, type:"explain", q:"Explain why holding elections does not by itself make a country a democracy.", size:"3–4 sentences", model:"Democracy needs elections that are free and fair. Citizens must really be able to choose and remove their leaders. But rulers can hold elections while they jail or ban opponents. They can control the media and misuse state money. They can lean on election officials and courts. Political scientists call such regimes hybrid regimes, competitive authoritarian regimes or electoral autocracies. So the question is whether elections happen, and also whether the freedoms and fair conditions that give them meaning exist.", points:["Says elections must be free and fair to count","Names at least two ways elections can be manipulated","Uses a term such as hybrid regime or electoral autocracy"]}
   ],
   apply:{
    intro:"These tasks help you think about regime types using public information. They are free and private. You don’t need to share any opinion about your own country.",
    tasks:[
     {t:"Read one regime definition closely", how:[
       "Open Our World in Data’s article “The ‘Regimes of the World’ data: how do researchers measure democracy?” (ourworldindata.org).",
       "Copy the four definitions into your notes in your own words.",
       "For each, write one question you would ask to test whether a country fits."
     ], write:"Type 1 means… my test question… Type 2 means… Type 3 means… Type 4 means…"},
     {t:"Classify invented or historical cases", how:[
       "Choose two historical cases you know something about, from different regions, or invent two countries.",
       "Use the three questions from the worked example to place each one, and note what extra information you would need to be sure."
     ], write:"Case 1… elections? free and fair? limits on the executive? … type… Case 2…"}
    ],
    proof:"The four Regimes of the World types in your own words, with test questions, and two cases placed on the spectrum with reasons."
   },
   read:[
    {book:"ospol", where:"Chapter 13, section 13.2 “Categorizing Contemporary Regimes”", note:"Read it after this lesson: it describes authoritarian regimes, with cases from Thailand, Morocco, North Korea and Iran, and representative democracies."},
    {book:"soc", where:"Chapter 17, section 17.2 “Forms of Government”", note:"A short sociology view of monarchy, oligarchy, dictatorship and democracy."}
   ]
  },
  /* ===================== LESSON 11 · Democratization, backsliding and measuring democracy ===================== */
  {id:"e2u18-l11", title:"How regimes change, and how democracy is measured", minutes:85,
   hook:{q:"Freedom House’s yearly report *Freedom in the World* gives each country a score. What is the highest possible score?", options:["10","40","60","100"], answer:3, reveal:"**100.** Up to 40 points come from political rights and up to 60 from civil liberties. Other well-known indices use different scales: the EIU Democracy Index runs from 0 to 10, and V-Dem’s main indices from 0 to 1. Because they measure in different ways, they don’t always agree. This lesson explains how regimes change, and how to read these numbers carefully."},
   goals:[
     "Describe Huntington’s waves of democracy. Give examples of changes in several regions",
     "Explain the main theories of why democratization happens",
     "Explain democratic backsliding and how it usually happens today",
     "Describe how V-Dem, Freedom House and the EIU Democracy Index measure democracy, and why they can disagree"
   ],
   learn:[
    {h:"Waves of democratization", body:[
      {lead:"Regimes change. Democracies are born, and sometimes they break down."},
      "[[democratization|Democratization]] is the process by which a regime becomes more democratic: elections become free and fair, freedoms grow, and limits on power become real. It can be fast, after a revolution, or slow, over many years.",
      "In *The Third Wave* (1991), Samuel Huntington said democracy spread in waves. After each wave came a smaller “reverse wave”. In it, some democracies broke down.",
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="18" text-anchor="middle">Huntington’s waves (1991)</text><rect class="d-sage" x="8" y="32" width="324" height="50" rx="10" stroke-width="2"/><text x="20" y="54">First wave: 1828–1926</text><text class="s" x="20" y="72">slow, mostly in Europe and the Americas</text><rect class="d-rose" x="40" y="88" width="292" height="34" rx="8" stroke-width="1.5"/><text class="s" x="52" y="110">Reverse wave: 1922–42</text><rect class="d-sage" x="8" y="130" width="324" height="50" rx="10" stroke-width="2"/><text x="20" y="152">Second wave: 1943–62</text><text class="s" x="20" y="170">after the Second World War, decolonization</text><rect class="d-rose" x="40" y="186" width="292" height="34" rx="8" stroke-width="1.5"/><text class="s" x="52" y="208">Reverse wave: 1958–75</text><rect class="d-lup" x="8" y="228" width="324" height="62" rx="10" stroke-width="2"/><text x="20" y="250">Third wave: from 1974</text><text class="s" x="20" y="268">Portugal, Spain, Latin America, Asia,</text><text class="s" x="20" y="284">Eastern Europe, Africa</text></svg>', alt:"A vertical timeline of Huntington’s waves. First wave 1828 to 1926, slow, mostly in Europe and the Americas. Reverse wave 1922 to 1942. Second wave 1943 to 1962, after the Second World War and with decolonization. Reverse wave 1958 to 1975. Third wave from 1974, in Portugal, Spain, Latin America, Asia, Eastern Europe and Africa.", cap:"Huntington’s dates. Other scholars date the waves differently, and some question whether “waves” is the right picture."},
      "The [[third-wave-democratisation|third wave]] began with Portugal’s revolution in April 1974. It reached every region.",
      {table:[["Year","Transition (examples)"],["1974–78","Portugal; Spain after 1975, with a new constitution in 1978"],["1986","The Philippines’ [[people-power-revolution|People Power Revolution]]"],["1987","South Korea’s June protests and new constitution (see {{south-korea-democratisation}})"],["1988–90","Chile’s plebiscite and return to elected government"],["1990","Mongolia’s first multiparty elections; Benin’s national conference"],["1994","South Africa’s first democratic election"],["1998–99","Indonesia’s Reformasi and free elections"]]}
    ]},
    {h:"Why do regimes democratize?", body:[
      "Political scientists have offered several explanations. Most now think that more than one is usually at work.",
      {list:[
        "**Modernization.** Seymour Martin Lipset (1959) argued that richer, more educated, more urban societies are more likely to be democratic. Adam Przeworski and Fernando Limongi (1997) added a finding. Wealth helps democracies survive. But it does not on its own explain when a change to democracy happens.",
        "**Elite bargains.** Guillermo O’Donnell and Philippe Schmitter (1986) studied transitions in Latin America and Southern Europe. They stressed splits inside the ruling group and deals, or **pacts**, between moderate rulers and moderate opponents. Spain and Chile are often given as examples.",
        "**Pressure from below.** Mass protests, strikes and civil society can force rulers out, as in the Philippines in 1986 and South Korea in 1987.",
        "**International influence.** Neighbors, regional organizations and the end of the Cold War changed rulers’ choices. Countries hoping to join the European Union, for example, had to meet democratic conditions."
      ]},
      {tip:"When you read an explanation of one country’s transition, ask which of these factors it stresses, and what evidence it gives. Many good accounts combine several."}
    ]},
    {h:"Backsliding", body:[
      "Regimes can also move away from democracy. [[democratic-backsliding|Democratic backsliding]] is the weakening of democratic institutions and freedoms in a democracy. Researchers also use a wider word, **autocratization**. It means any move away from democracy, from any starting point. Anna Lührmann and Staffan Lindberg (2019) argued that a “third wave of autocratization” had begun.",
      "In the past, democracies often ended suddenly, through military coups. Coups still happen. But Nancy Bermeo (2016) showed that today backsliding is more often slow and legal. Elected leaders change election rules and weaken courts. They take control of media and put pressure on opponents, one step at a time. Lesson 4 called this executive aggrandizement. Each step looks legal, so it is hard to tell when a line has been crossed. That is one reason to measure democracy.",
      {ex:"Invented Country R elects a new government with a large majority. Over eight years, it takes these steps one at a time.\nYear 1: A new law lowers the retirement age for judges. Many senior judges must leave, and the government names their replacements.\nYear 3: The governing party chooses most members of the council that oversees state media.\nYear 5: Election districts are redrawn in ways that help the governing party.\nYear 7: New rules make it harder to register new parties.\nThe legislature passed each step, so each one is legal. No single step ends elections. Together, they make it much harder for voters to remove the government. This is the pattern Bermeo called executive aggrandizement. A democracy index would probably show Country R’s score falling a little each year, not one sudden drop.", label:"Worked example: backsliding one step at a time"}
    ]},
    {h:"Three ways to measure democracy", body:[
      "Three indices are widely used. Each one defines democracy a little differently and gathers evidence in its own way. All figures below come from each group’s own pages on its methods, checked in December 2026.",
      {table:[["Index","Who and how","Scale and categories"],["V-Dem (Varieties of Democracy)","Based at the University of Gothenburg. More than 4,000 country experts answer detailed questions. A statistical model combines their answers and shows how sure it is.","Scores from 0 to 1, such as the Electoral Democracy Index. Regimes of the World puts countries in 4 types (Lesson 10)."],["Freedom House, *Freedom in the World*","Analysts score 25 indicators, reviewed with expert advisers. The 2026 edition covers 195 countries and 13 territories and the year 2025.","Political rights 0–40 plus civil liberties 0–60 (0–100 in all); status: Free, Partly Free or Not Free."],["EIU Democracy Index (Economist Intelligence Unit)","Mostly experts’ judgments on 60 indicators in 5 groups, plus surveys of the public. Published since 2006 for 167 countries and territories.","0–10, the average of 5 group scores. Full democracy: above 8. Flawed democracy: above 6. Hybrid regime: above 4. Authoritarian: 4 or below."]]},
      "[[measuring-democracy|Measuring democracy]] is hard because democracy has many parts. An index must choose which parts to include, how to weigh them and who judges them.",
      {ex:"The EIU gives invented Country M these five category scores.\nElectoral process and pluralism: 9.17.\nFunctioning of government: 6.07.\nPolitical participation: 7.22.\nPolitical culture: 6.88.\nCivil liberties: 8.53.\nOverall score = (9.17 + 6.07 + 7.22 + 6.88 + 8.53) ÷ 5 = 37.87 ÷ 5 = **7.57** (rounded).\nThat is above 6 but not above 8. So the EIU would call Country M a **flawed democracy**. This is true even though two categories are above 8.", label:"Worked example: an EIU-style score"}
    ]},
    {h:"Why indices disagree, and how to read them", body:[
      "The three indices usually agree about countries at the two ends of the spectrum. They disagree more often about countries in the middle. There are several reasons.",
      {list:[
        "**Different definitions.** V-Dem’s Electoral Democracy Index looks at elections and freedoms. The EIU also counts political culture and participation. Part of this comes from surveys.",
        "**Different sources.** V-Dem combines many experts per country; Freedom House uses its analysts and advisers; the EIU uses its own experts and surveys.",
        "**Different cut-off points.** A country near a border can fall on different sides in different indices.",
        "**Different years.** Each edition usually describes the previous year, so a report published in 2026 may describe 2025."
      ]},
      {warn:"Never quote one index’s rank as a fact about a country without saying which index, which edition and which year it describes. Small changes in score are often within the margin of uncertainty."},
      {h:"Your turn 1"},
      "Freedom House gives invented Country Q 31 out of 40 for political rights and 44 out of 60 for civil liberties. In your notes, work out its total score. Then write one reason why the EIU might place Country Q in a different category.",
      "**Answer.** 31 + 44 = 75 out of 100. The EIU uses other indicators, such as political culture. It also uses other sources and other cut-off points. So its category could differ."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Democracy, once reached, is permanent.","Democracies can break down through coups or slow backsliding."],["Democratization always follows economic growth.","Wealth helps democracies survive, but transitions have many causes."],["All democracy indices measure the same thing.","Each defines and measures democracy differently, so results can differ."],["An index score is an exact fact.","Scores rest on judgments and have uncertainty; check the methodology."],["A report dated 2026 describes 2026.","Most editions describe the previous year."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["democratization","third-wave-democratisation","democratic-backsliding","measuring-democracy"]}
    ]}
   ],
   try:[
    {id:"e2u18-l11-x1", after:1, type:"order", q:"Put these third-wave transitions in time order, earliest first.", items:[
      {t:"Portugal’s revolution", why:"April 1974: Huntington’s starting point for the third wave."},
      {t:"The Philippines’ People Power Revolution", why:"February 1986."},
      {t:"South Korea’s June protests and new constitution", why:"1987."},
      {t:"South Africa’s first democratic election", why:"April 1994."},
      {t:"Indonesia’s Reformasi", why:"1998, followed by free elections in 1999."}
    ]},
    {id:"e2u18-l11-x2", after:2, type:"match", q:"Match each explanation of democratization to the scholars who argued it.", pairs:[
      ["Richer, more educated societies are more likely to be democratic","Lipset (1959)","This is the classic modernization argument."],
      ["Wealth helps democracies survive more than it causes transitions","Przeworski and Limongi (1997)","They refined the modernization argument with data."],
      ["Splits among rulers and pacts with moderate opponents drive transitions","O’Donnell and Schmitter (1986)","They studied Latin America and Southern Europe."],
      ["Democracy spread in waves, each followed by a reverse wave","Huntington (1991)","*The Third Wave* dated the waves."]
    ]},
    {id:"e2u18-l11-x3", after:4, type:"number", q:"The EIU gives invented Country L these category scores: 8.75, 5.36, 6.11, 5.63 and 7.65. What is its overall score (to 2 decimal places)?", answer:6.70, tol:0.01, unit:"out of 10", why:"Add the five scores: 8.75 + 5.36 + 6.11 + 5.63 + 7.65 = 33.50. Divide by 5: 33.50 ÷ 5 = 6.70. That is above 6, so the EIU would call it a flawed democracy.", wrongs:[
      {v:33.5, tol:0.05, why:"33.50 is the total. The overall score is the average, so divide by 5."},
      {v:8.38, tol:0.02, why:"That divides by 4 instead of 5. There are five categories."},
      {v:6.11, tol:0.01, why:"6.11 is the middle value of one category, not the average of all five."}
    ]},
    {id:"e2u18-l11-x4", after:5, type:"mcq", q:"Index A calls Country K an electoral democracy, while Index B calls it a hybrid regime, for the same year. What is the most likely explanation?", options:[
      {t:"One index must have made a typing error", why:"Disagreement is common for countries near the borders between categories. It need not be an error."},
      {t:"The indices use different definitions, sources and cut-offs, and Country K is near a border between types", ok:true, why:"Right. Indices agree most at the extremes and disagree most in the middle."},
      {t:"Country K changed its regime halfway through the year, so each index described a different part of that year", why:"Possible, but not the most likely reason. Different methods explain most disagreements."},
      {t:"Democracy cannot be measured at all", why:"It can be measured, but every method involves choices. That is why methods matter."}
    ]},
    {id:"e2u18-l11-x5", after:5, type:"spot", q:"A news article uses democracy data. Tap the claims that misuse the data.", ask:"misuses the data", parts:[
      {t:"According to Freedom House’s 2026 edition, which covers 2025", flag:false, why:"Good practice: it names the index, the edition and the year it describes."}, ", Country P scored 62 out of 100. ",
      {t:"This proves Country P is the 62nd most democratic country in the world", flag:true, why:"A score is not a rank. 62 out of 100 says nothing directly about position."}, ". ",
      {t:"Its score fell by 1 point, so its democracy has collapsed", flag:true, why:"A one-point change is small and may be within the uncertainty. “Collapsed” overstates it."}, ". ",
      {t:"The EIU and V-Dem use different methods, so their results for Country P may differ", flag:false, why:"Accurate and careful."}, "."
    ]},
    {id:"e2u18-l11-x6", after:5, type:"explain", q:"A friend shares a chart saying one country is “the 40th most democratic in the world”. Explain what you would check before trusting it.", size:"3–5 sentences", model:"First I would check which index the chart uses, because V-Dem, Freedom House and the EIU define and measure democracy differently. I would check the edition and the year it describes, since most reports describe the previous year. I would look at the score and its uncertainty, as well as the rank, because small differences may not be meaningful. Finally, I would compare it with another index, especially if the country is in the middle of the spectrum, where indices disagree most.", points:["Checks which index is used","Checks the edition and the year it describes","Mentions uncertainty or the difference between score and rank","Suggests comparing more than one index"]}
   ],
   apply:{
    intro:"These tasks use the indices’ own methodology pages. They are free and private. You don’t need to share any opinion about any country.",
    tasks:[
     {t:"Read one methodology page", how:[
       "Open one page about an index’s methods. You could use Freedom House’s research methodology page, V-Dem’s methods page or the EIU report’s appendix.",
       "Note what the index counts as democracy, who makes the judgments and what the scale is.",
       "Write one strength and one weakness of this method, in your own words."
     ], write:"Index… what it measures… who judges… scale… strength… weakness…"},
     {t:"Compare two indices for one country", how:[
       "Choose any country. On Our World in Data (ourworldindata.org), find its result in two different democracy indices for the same year.",
       "Write down both results with the index name and year. Don’t compare ranks; compare categories and trends.",
       "If they disagree, list possible reasons from this lesson."
     ], write:"Country… Index 1 (year)… result… Index 2 (year)… result… agree? … possible reasons…"}
    ],
    proof:"Notes on one index’s method, with a strength and a weakness. Two indices’ results for one country, with dates and possible reasons for any difference."
   },
   read:[
    {book:"ospol", where:"Chapter 13, sections 13.2 “Categorizing Contemporary Regimes” (the part “Regime Types and Data Analysis”) and 13.3 “Recent Trends: Illiberal Representative Regimes”", note:"Read it after this lesson: it shows a chart of regime types and discusses illiberal trends in several countries."}
   ]
  },
  /* ===================== LESSON 12 · Comparing two countries ===================== */
  {id:"e2u18-l12", title:"Putting it together: comparing two countries’ institutions", minutes:85,
   hook:{q:"Which single fact tells you the most about whether a legislature can remove a country’s government between elections?", options:["Whether the country has a monarch","Whether the country is federal","Whether the head of government needs the legislature’s confidence","How many chambers the legislature has"], answer:2, reveal:"**Whether the head of government needs the legislature’s confidence.** That is what separates parliamentary from presidential systems. A monarch, federalism or a second chamber can matter for other questions, but not for this one. Each design choice in this unit answers a different question. This lesson brings them together to compare two invented countries."},
   goals:[
     "Use a checklist of questions from this unit to describe any country’s institutions",
     "Compare two countries and predict how each would handle a political conflict",
     "Explain why the same rules on paper can work differently in practice",
     "Describe what Units 15 and 16 of the Social Science Primers cover next"
   ],
   learn:[
    {h:"A toolkit of questions", body:[
      {lead:"You now have a set of tools for describing how any state organizes power."},
      "Each lesson in this unit answered one question. Together they form a checklist. Political scientists who compare countries in this way use the {{comparative-method|comparative method}}: they look at similarities and differences across cases to explain outcomes.",
      {table:[["Question","Lessons","Possible answers"],["What kind of constitution? How hard to amend?","1–2","Codified or uncodified; flexible or rigid; unamendable clauses?"],["How is power divided between places?","3","Unitary, decentralized, devolved or federal"],["How are the branches checked?","4","Vetoes, budgets, courts, independent bodies"],["How does the government form and fall?","5–6","Parliamentary, presidential or semi-presidential"],["Who governs when no one has a majority?","7","Single party, coalition or minority government"],["How is the legislature built?","8","One or two chambers; equal or unequal power"],["Who carries out decisions?","9","Merit civil service or political appointees; local government"],["What kind of regime is it?","10–11","Closed autocracy to liberal democracy; what indices say"]]},
      {key:"No single feature explains how a country works. The features fit together, and practice can differ from the paper."}
    ]},
    {h:"Two invented countries", body:[
      "Here are two invented countries. Neither is based on a real country. Read their profiles carefully.",
      {table:[["Feature","Aldoria","Benvara"],["Constitution","Codified, 1992; amendment needs two-thirds of both chambers and a referendum","Codified, 2005; amendment needs three-fifths of the single chamber"],["Territory","Federal: 8 provinces with protected powers","Unitary: 30 districts with powers set by ordinary law"],["Executive","Parliamentary; a constitutional monarch as head of state","Presidential; president is head of state and of government"],["Legislature","Two chambers: a House elected by population, and a Senate with 4 seats per province","One chamber of 200 seats"],["Current majority","No party has a majority; a three-party coalition governs","The president’s party holds 140 of 200 seats"],["Civil service","Mostly career officials hired by exam","Many senior posts filled by presidential appointees"],["Independent bodies","Electoral commission chosen by a two-thirds vote of the House","Electoral commission appointed by the president"]]},
      {fig:'<svg viewBox="0 0 340 330"><text x="85" y="20" text-anchor="middle">Aldoria</text><text x="255" y="20" text-anchor="middle">Benvara</text><rect class="d-soft" x="8" y="32" width="154" height="40" rx="8" stroke-width="1.5"/><text x="85" y="57" text-anchor="middle">Voters</text><rect class="d-soft" x="178" y="32" width="154" height="40" rx="8" stroke-width="1.5"/><text x="255" y="57" text-anchor="middle">Voters</text><rect class="d-sage" x="8" y="88" width="154" height="56" rx="8" stroke-width="2"/><text x="85" y="111" text-anchor="middle">House + Senate</text><text class="s" x="85" y="130" text-anchor="middle">no majority party</text><rect class="d-gold" x="178" y="88" width="72" height="56" rx="8" stroke-width="2"/><text x="214" y="111" text-anchor="middle">President</text><text class="s" x="214" y="130" text-anchor="middle">fixed term</text><rect class="d-sage" x="258" y="88" width="74" height="56" rx="8" stroke-width="2"/><text x="295" y="111" text-anchor="middle">Assembly</text><text class="s" x="295" y="130" text-anchor="middle">140 of 200</text><rect class="d-gold" x="8" y="160" width="154" height="56" rx="8" stroke-width="2"/><text x="85" y="183" text-anchor="middle">3-party coalition</text><text class="s" x="85" y="202" text-anchor="middle">needs confidence</text><rect class="d-lup" x="178" y="160" width="154" height="56" rx="8" stroke-width="2"/><text x="255" y="183" text-anchor="middle">Cabinet</text><text class="s" x="255" y="202" text-anchor="middle">appointed by president</text><rect class="d-panel" x="8" y="232" width="154" height="56" rx="8" stroke-width="1.5"/><text x="85" y="255" text-anchor="middle">8 provinces</text><text class="s" x="85" y="274" text-anchor="middle">protected powers</text><rect class="d-panel" x="178" y="232" width="154" height="56" rx="8" stroke-width="1.5"/><text x="255" y="255" text-anchor="middle">30 districts</text><text class="s" x="255" y="274" text-anchor="middle">powers set by law</text><text class="s" x="85" y="314" text-anchor="middle">power is spread</text><text class="s" x="255" y="314" text-anchor="middle">power is concentrated</text></svg>', alt:"Two columns. Aldoria: voters elect a House and a Senate, and no party has a majority. A three-party coalition governs and needs confidence. Eight provinces have protected powers. Power is spread. Benvara: voters elect a president for a fixed term, and an assembly. The president’s party holds 140 of 200 seats. The president appoints the cabinet. Thirty districts have powers set by law. Power is concentrated.", cap:"The same toolkit applied to two invented countries. Aldoria spreads power; Benvara concentrates it."}
    ]},
    {h:"Working through a comparison", body:[
      {ex:"**Question 1: Could the legislature remove each government tomorrow?**\nAldoria: yes. It is parliamentary, and the coalition needs the House’s confidence. If one coalition party leaves, the government may fall.\nBenvara: no. The president has a fixed term. Removal needs impeachment for serious wrongdoing.\n\n**Question 2: Could the governing side change the constitution alone?**\nAldoria: no. It needs two-thirds of both chambers and a referendum. No party even has a majority.\nBenvara: three-fifths of 200 is 120 seats. The president’s party has 140. So it could amend the constitution with no other party’s votes.\n\n**Question 3: Who checks the executive?**\nAldoria: coalition partners, two chambers and provinces with protected powers. Its electoral commission is chosen by a two-thirds vote.\nBenvara: one chamber, controlled by the president’s party. Districts that depend on national law. An electoral commission chosen by the president. The courts may be the main check left.", label:"Worked example: three questions, two countries"},
      "Notice what the comparison shows. Aldoria spreads power among many players. That makes abuse harder, but decisions slower. Benvara concentrates power. That makes decisions faster, but leaves fewer checks if the president abuses power. Neither design guarantees good or bad government. Much depends on how leaders, courts, parties and citizens behave."
    ]},
    {h:"Predicting how conflicts play out", body:[
      {h:"Your turn 1"},
      "For each event, write in your notes what would most likely happen in Aldoria and in Benvara. Answers are at the start of the next section.",
      {ol:[
        "The budget is rejected by the legislature.",
        "A scandal makes the head of government very unpopular, but no crime is proven.",
        "The government wants to extend the leader’s term limit or time in office."
      ]}
    ]},
    {h:"Paper and practice, again", body:[
      "**Answers to Your turn 1.** (1) In Aldoria, losing a budget vote usually counts as losing confidence, so the coalition would fall or call an election. In Benvara, the president stays; the two sides must bargain, and the government may run short of money. (2) In Aldoria, coalition partners or the House could replace the prime minister. In Benvara, the president stays until the term ends, because unpopularity is not grounds for impeachment. (3) In Aldoria, it would need two-thirds of both chambers and a referendum, which is very hard. In Benvara, the president’s party has enough seats (140, more than the 120 needed) to amend the constitution alone.",
      "These predictions come from the rules on paper. Real outcomes also depend on practice. Benvara’s courts might be strong and independent. Its president’s party might split. Aldoria’s coalition parties might collude to protect each other. As Lesson 1 showed, a constitution’s text is only the start.",
      "Two cautions help when you compare real countries:",
      {list:[
        "**Compare like with like.** A rule can mean different things in different contexts. A two-thirds amendment rule is easy to meet for a party with 70% of seats and very hard for a coalition of small parties.",
        "**Describe; don’t rank.** Comparing institutions helps you understand how a country works. It does not tell you which country is best. Every design has supporters and critics, and every country has its own history."
      ]}
    ]},
    {h:"Looking back and looking ahead", body:[
      "In this unit you learned how states organize power. Constitutions set the rules and protect them from easy change. Power is divided between places: unitary, devolved or federal. It is also divided between branches, with checks and balances. The three main systems answer one question in different ways: how do governments form and fall? Coalitions and minority governments show how parties share power. Legislatures, civil services and local governments do the daily work. Regimes range from closed autocracy to liberal democracy. Three main indices try to measure where each country stands.",
      "Two things were left for the next units. **Unit 15**, “Elections, parties and public opinion”, looks at how votes become seats. It asks why some countries have two parties and others ten. It also shows how public opinion is measured. You will see why Aldoria has a coalition and Benvara a large majority. **Unit 16**, “Rights, courts and the rule of law”, looks at the rights in constitutions. It also looks at the courts that protect them. In Benvara, the courts were the main check left.",
      {tip:"Keep your notes from this unit. In Units 15 and 16 you can add the electoral system and the courts to each country you studied."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["One institution explains everything.","Constitutions, territory, branches, parties and practice work together."],["Spreading power is always better.","It makes abuse harder but decisions slower. Each design has trade-offs."],["Concentrated power always means autocracy.","It can exist in democracies too; what matters is whether other checks and free elections remain."],["Comparing countries means ranking them.","Comparison explains how systems work. It does not crown a winner."],["Rules on paper predict exactly what will happen.","Practice depends on leaders, courts, parties and citizens."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["constitution","federalism","parliamentary-system","presidential-system","coalition-government","regime-type"]}
    ]}
   ],
   try:[
    {id:"e2u18-l12-x1", after:1, type:"match", q:"Match each question from the toolkit to the concept that answers it.", pairs:[
      ["Can the legislature remove the government between elections?","Parliamentary, presidential or semi-presidential system","The confidence relationship defines these systems."],
      ["Can the center remove the regions’ powers alone?","Unitary, devolved or federal state","This test separates federal states from the others."],
      ["How hard is it to change the basic rules?","Amendment procedure and entrenchment","Supermajorities, referendums and regional approval make change harder."],
      ["Are elections free and fair, and are leaders limited?","Regime type","These questions place a country from closed autocracy to liberal democracy."]
    ]},
    {id:"e2u18-l12-x2", after:3, type:"number", q:"In Benvara, an amendment needs three-fifths of the 200-seat assembly. The president’s party holds 140 seats. How many more votes than the minimum does it have?", answer:20, tol:0, unit:"votes", why:"Three-fifths of 200 = 200 × 3 ÷ 5 = 120. The party has 140, so 140 − 120 = 20 votes more than needed.", wrongs:[
      {v:120, tol:0, why:"120 is the minimum needed, not the margin above it. Subtract it from 140."},
      {v:39, tol:0, why:"39 would be the margin over a simple majority (101). Amendments need three-fifths."},
      {v:60, tol:0, why:"60 is the number of seats held by other parties, not the margin."}
    ]},
    {id:"e2u18-l12-x3", after:3, type:"mcq", q:"In Aldoria, one of the three coalition parties leaves the government after a dispute. The remaining two parties no longer have a majority. What is most likely?", options:[
      {t:"The government continues until its fixed term ends, as it would in a presidential system, since coalitions cannot fall", why:"Aldoria is parliamentary. The government needs the House’s confidence."},
      {t:"The monarch takes over the government", why:"A constitutional monarch is mostly ceremonial and does not govern."},
      {t:"The government may lose a confidence vote. Then comes a new coalition, a minority government or an early election", ok:true, why:"Correct. These are the usual outcomes in parliamentary systems."},
      {t:"The provinces choose a new prime minister", why:"Provinces have protected powers, but they don’t choose the national government."}
    ]},
    {id:"e2u18-l12-x4", after:4, type:"sort", q:"Which features make it harder to concentrate power, and which make it easier?", buckets:["Harder to concentrate power","Easier to concentrate power"], items:[
      {t:"Amendment needs two-thirds of both chambers and a referendum", b:0, why:"Strong entrenchment stops one party from rewriting the rules."},
      {t:"An electoral commission appointed by the president alone", b:1, why:"The referee is chosen by one player."},
      {t:"Provinces with powers protected by the constitution", b:0, why:"Federalism spreads power across places."},
      {t:"One chamber controlled by the president’s party with 70% of seats", b:1, why:"Few checks inside the legislature."},
      {t:"Senior civil servants hired by open exam", b:0, why:"A merit civil service is harder to fill with loyal supporters."},
      {t:"Many senior posts filled by presidential appointees", b:1, why:"The executive controls more of the state’s staff."}
    ]},
    {id:"e2u18-l12-x5", after:5, type:"mcq", q:"A classmate says: “Aldoria’s design is clearly better than Benvara’s, so every country should copy it.” Which reply fits the lesson best?", options:[
      {t:"Agreed: spreading power has no costs", why:"Spreading power can slow decisions and blur responsibility."},
      {t:"Each design has trade-offs, and results depend on practice and history, so comparison explains rather than ranks", ok:true, why:"Right. Aldoria’s design makes abuse harder but decisions slower; Benvara’s is the reverse."},
      {t:"Benvara’s design is always the better one, because it lets leaders act faster, and speed matters most in a crisis", why:"Speed comes with fewer checks. Neither design is always better."},
      {t:"Designs don’t matter at all; only leaders matter", why:"Rules shape what leaders can do, even if practice also matters."}
    ]},
    {id:"e2u18-l12-x6", after:6, type:"explain", q:"Imagine a head of government who is very unpopular, but has committed no proven crime. Using Aldoria and Benvara, explain why this would lead to different outcomes.", size:"3–5 sentences", model:"Aldoria is parliamentary, so the prime minister depends on the House’s confidence. Coalition partners or the House could replace the prime minister, or an early election could follow. Benvara is presidential, so the president serves a fixed term and can be removed only by impeachment for serious wrongdoing, which unpopularity alone is not. So the president would stay until the term ends. The difference comes from whether the head of government needs the legislature’s confidence.", points:["Explains the parliamentary outcome in Aldoria","Explains the presidential outcome in Benvara","Names confidence versus fixed term (or impeachment) as the cause"]}
   ],
   apply:{
    intro:"These tasks apply the whole unit to real countries. They are free and private. Describe institutions; you don’t need to judge any country or share any political view.",
    tasks:[
     {t:"Fill in the toolkit for one real country", how:[
       "Choose a real country, perhaps one you have studied in earlier lessons.",
       "Use its constitution on constituteproject.org. Also use IPU Parline (data.ipu.org) and the government’s own sites.",
       "Answer each question from the toolkit table in one line. Note the source and the date for any fact that can change."
     ], write:"Country… rule book… layers… checks… system… majority now (source, date)… chambers… staff… regime (index, year)…"},
     {t:"Compare two countries from different regions", how:[
       "Choose a second country from another region and fill in the toolkit again.",
       "Write three sentences comparing how each would handle one event, such as a budget defeat."
     ], write:"Country A would… Country B would… The main reason for the difference is…"}
    ],
    proof:"A completed toolkit for two real countries from different regions, with sources and dates. A short comparison of how each would handle one event."
   },
   read:[
    {book:"ospol", where:"Chapter 10, section 10.4 “Advantages, Disadvantages, and Challenges of Presidential and Parliamentary Regimes”", note:"Read it after this lesson: it weighs the trade-offs that the Aldoria and Benvara comparison shows."},
    {book:"ospol", where:"Chapter 1, section 1.6 “Individuals, Groups, Institutions, and International Relations”", note:"A map of where institutions fit in the whole subject, and what comes next."}
   ]
  },
  ],
  checkpoint:["e2u18-q02","e2u18-q09","e2u18-q15","e2u18-q21","e2u18-q28","e2u18-q33","e2u18-q39","e2u18-q46","e2u18-q51","e2u18-q57","e2u18-q64","e2u18-q69"],
  cpBank:[
   {id:"e2u18-cp01", lesson:"e2u18-l1", level:1, q:"Country A has no document called “the constitution”. Its basic rules are found in several important laws, some court rulings and practices that leaders have followed for centuries. How do political scientists describe this?", options:[
     {t:"A country without a constitution, ruled by custom alone", why:"It does have a constitution: the basic rules exist. They are just spread across several sources."},
     {t:"An uncodified constitution", ok:true, why:"Correct. The United Kingdom, New Zealand and Israel are real examples."},
     {t:"A codified constitution kept in several volumes", why:"Codified means collected into one main document. Here the rules are in separate laws, rulings and practices."},
     {t:"A confederation of separate legal systems", why:"A confederation is a loose union of states. This is about where one country’s rules are written."}]},
   {id:"e2u18-cp02", lesson:"e2u18-l3", level:1, q:"Country B’s constitution lists the powers of its 12 regions. The national parliament can change that list only with the agreement of most regional assemblies. What kind of state is Country B?", options:[
     {t:"A decentralized unitary state, because regions have real tasks", why:"In a unitary state, the center can change regional powers on its own. Here it cannot."},
     {t:"A devolved state, like the United Kingdom", why:"Devolved powers come from national law that the center could in principle change alone."},
     {t:"A federal state", ok:true, why:"Right. The constitution protects the regions’ powers, and the center cannot change them alone."},
     {t:"A closed autocracy", why:"That is a regime type. The question is about how power is divided between places."}]},
   {id:"e2u18-cp03", lesson:"e2u18-l8", level:1, q:"In Country C, members of the upper house are chosen by the members of each regional legislature, not by voters directly. Which real chamber is chosen in a similar way?", options:[
     {t:"India’s Rajya Sabha", ok:true, why:"Correct. Most of its members are elected by the state legislative assemblies."},
     {t:"Brazil’s Senate, with three directly elected senators per state", why:"Brazil’s senators are elected directly by voters."},
     {t:"Canada’s Senate, whose members are appointed on the prime minister’s advice", why:"Canadian senators are appointed, not elected by regional legislatures."},
     {t:"Germany’s Bundesrat, made up of members of state governments", why:"Bundesrat members are sent by the state governments. State legislatures do not elect them."}]},
   {id:"e2u18-cp04", lesson:"e2u18-l2", level:2, q:"A parliament has 300 members. A three-party coalition holds 190 seats and governs. It wants to amend the constitution, which needs two-thirds of all members. What is true?", options:[
     {t:"It can amend the constitution, because it governs with a majority", why:"A governing majority (151 or more) is not the same as a two-thirds supermajority."},
     {t:"It is 10 votes short, so it needs support from outside the coalition", ok:true, why:"Correct. Two-thirds of 300 is 200. The coalition has 190, so it needs at least 10 more votes."},
     {t:"It is 10 votes short, so the coalition must resign", why:"Failing to reach a supermajority does not remove a government. Only losing confidence does."},
     {t:"Two-thirds of those present is enough, so members who stay away on the day will help the coalition", why:"The rule here is two-thirds of all members. Absent members count against the change."}]},
   {id:"e2u18-cp05", lesson:"e2u18-l5", level:2, q:"After an election in Country D, the king meets party leaders and then appoints as prime minister the person who can win a majority in parliament. The king plays no other part in government. What best describes Country D?", options:[
     {t:"An absolute monarchy, because the king appoints the prime minister", why:"In an absolute monarchy the monarch holds real power. Here the choice follows parliament’s majority."},
     {t:"A presidential system with a king", why:"There is no separately elected head of government here."},
     {t:"A semi-presidential system, because power is shared", why:"Semi-presidential systems have a directly elected president with real power."},
     {t:"A parliamentary system with a constitutional monarch", ok:true, why:"Right. The monarch is head of state; the prime minister, who needs parliament’s support, is head of government."}]},
   {id:"e2u18-cp06", lesson:"e2u18-l6", level:2, q:"In Country E, the legislature strongly disagrees with the president’s new trade policy. Several members propose a vote to remove the president. Country E has a presidential system. What is most accurate?", options:[
     {t:"They can remove the president with a simple majority, just as a parliament can remove a prime minister", why:"That describes a no-confidence vote in a parliamentary system. Presidential systems don’t have one."},
     {t:"Policy disputes aren’t grounds for removal; only impeachment for wrongdoing is", ok:true, why:"Correct. Presidents serve fixed terms. Impeachment is for wrongdoing, not policy."},
     {t:"The president must call an early election for the legislature", why:"In presidential systems, neither branch can usually force the other into an early election."},
     {t:"The courts will choose a new president", why:"Courts may play a role in some impeachments, but not in policy disputes."}]},
   {id:"e2u18-cp07", lesson:"e2u18-l9", level:2, q:"A government decides that town councils will plan their own local bus routes, regions will run hospitals, and the national government will keep control of the national railway. Which principle does this follow?", options:[
     {t:"Ministerial responsibility, because ministers answer for every bus route", why:"Ministerial responsibility is about ministers answering to parliament for their ministries."},
     {t:"Fusion of powers between levels of government", why:"Fusion of powers is about how a cabinet and its parliament are joined."},
     {t:"Subsidiarity", ok:true, why:"Right. Each task goes to the lowest level that can handle it well."},
     {t:"Patronage, because councils will hire local supporters", why:"Patronage is about giving jobs to supporters. Nothing here is about hiring."}]},
   {id:"e2u18-cp08", lesson:"e2u18-l4", level:2, q:"Country F’s auditor-general reports that a ministry wasted public money. A parliamentary committee then calls the minister to explain. Which ideas from the unit does this show?", options:[
     {t:"Oversight by the legislature and an independent watchdog", ok:true, why:"Correct. The audit office is an independent watchdog, and the committee holds the minister accountable."},
     {t:"Judicial review and impeachment, the two strongest checks in any system", why:"No court is involved, and nobody is being removed from office."},
     {t:"Devolution of powers from the ministry to the committee", why:"Devolution moves powers to regions. Here parliament is checking the ministry."},
     {t:"A vote of no confidence against the whole government", why:"Questioning a minister is oversight, not a confidence vote."}]},
   {id:"e2u18-cp09", lesson:"e2u18-l10", level:3, q:"For the same year, V-Dem’s Regimes of the World calls Country G an “electoral autocracy”, and the EIU calls it a “hybrid regime”. A student says the two sources contradict each other. What is the best reply?", options:[
     {t:"They contradict each other, so one of the two indices must simply be wrong about Country G", why:"The labels come from different category systems. Both can describe the same situation."},
     {t:"The EIU is right because it is newer", why:"Being newer does not make an index right. Each index uses its own method and names."},
     {t:"Both labels describe elections without fully free and fair conditions, named in each index’s own system", ok:true, why:"Right. The indices use different methods and names, but here they point in a similar direction."},
     {t:"An electoral autocracy and a hybrid regime are opposites", why:"Both are between closed autocracy and full democracy."}]},
   {id:"e2u18-cp10", lesson:"e2u18-l7", level:3, q:"A parliament has 200 seats. Party A has 95 and governs as a minority, with a confidence-and-supply deal with Party D (12 seats). The other parties (93 seats) bring a constructive no-confidence motion but can’t agree on a new leader. What is most likely?", options:[
     {t:"The government falls, because Party A alone holds less than half of the 200 seats in parliament", why:"Minority governments survive if enough others support them. With Party D, Party A has 107 votes."},
     {t:"The government survives: with Party D it has 107 votes, and the motion needs an agreed successor", ok:true, why:"Correct. Both the deal and the constructive rule protect the government here."},
     {t:"A new election is automatic whenever a motion is brought", why:"A failed motion does not trigger an election."},
     {t:"Party D must join the cabinet for the deal to count", why:"In confidence-and-supply, the supporting party stays outside the cabinet."}]},
   {id:"e2u18-cp11", lesson:"e2u18-l12", level:3, q:"Country H is federal and presidential. After the senate rejects her plan, the president announces a decree taking education powers away from the provinces. What does the unit suggest?", options:[
     {t:"The decree works, because presidents control every level of government", why:"Separation of powers and federalism both limit what a president can do alone."},
     {t:"The senate must now resign, because it opposed the president", why:"Presidential systems have no such rule. The senate keeps its fixed term."},
     {t:"Provincial powers are protected by the constitution, so a decree can’t remove them; courts could review it", ok:true, why:"Right. Changing federal powers usually needs an amendment with regional consent."},
     {t:"The provinces must accept it, because the country is unitary", why:"Country H is federal, so its provinces’ powers are protected."}]},
   {id:"e2u18-cp12", lesson:"e2u18-l11", level:3, q:"An index report published in March 2026 says Country J’s democracy score fell from 0.62 to 0.61. A blog writes: “Democracy collapsed in Country J in 2026.” What is the best correction?", options:[
     {t:"The blog is right: any fall shows collapse", why:"A change of 0.01 is small and may be within the index’s uncertainty."},
     {t:"Scores below 1 mean the country is not a democracy at all", why:"Many indices use a 0–1 scale. A score of 0.61 is not automatically non-democratic."},
     {t:"The report most likely describes 2025, and a 0.01 change may be within the uncertainty", ok:true, why:"Correct. Check the year described, the size of the change and its uncertainty, and compare indices."},
     {t:"Index scores never change, so the report must be mistaken", why:"Scores change every year as experts update their judgments."}]}
  ],
  codex:[
   {id:"what-constitutions-do", title:"What constitutions do", aka:["constitution","codified constitution","uncodified constitution","amendment","entrenchment"], tags:["political science","constitutions"],
    summary:"A constitution is the set of basic rules that creates a government, gives it powers, limits them and says how the rules can change. Most are codified in one document; a few are uncodified.",
    levels:{
     starter:[
      "A **constitution** is the rule book about the rules. Ordinary laws say what people may or may not do. A constitution says who may make those laws, who carries them out, who judges disputes, and how all of these people are chosen and removed.",
      "Most constitutions do five jobs: they create institutions, divide power, limit power, state rights and express the identity and aims of the state, often in an opening preamble.",
      "Most countries keep these rules in one document. This is a **codified** constitution, as in Japan, India, Kenya or Brazil. A few countries, such as the United Kingdom, New Zealand and Israel, have an **uncodified** constitution: the rules are spread across ordinary laws, court decisions and unwritten habits called conventions.",
      {key:"A constitution organizes power and limits it. Whether those limits work depends on how people and institutions use it."}
     ],
     builder:[
      "Constitutions are usually **entrenched**: they are harder to change than ordinary laws. Common tools are a **supermajority** (such as two-thirds of all members of the legislature), a **referendum**, the approval of regions, or a mix.",
      {table:[["Country","Amendment rule (summary)"],["Japan","Two-thirds of all members of each house, then a majority in a referendum (Article 96)"],["Germany","Two-thirds of the Bundestag and two-thirds of the votes in the Bundesrat (Article 79)"],["United States","Two-thirds of both houses, then three-quarters of the states (Article V)"],["South Africa","Two-thirds of the National Assembly for most parts; 75% for section 1; some parts also need six provinces (section 74)"],["Australia","Parliament, then a referendum with a double majority (section 128)"]]},
      "Supermajorities “of all members” must be rounded up: two-thirds of 400 members is 266.67, so 267 votes are needed.",
      "Some parts can never be amended. Germany’s Article 79(3) protects human dignity, democracy, federalism and the rule of law. Brazil’s 1988 constitution lists “stone clauses”. India’s Supreme Court created the **basic structure** doctrine in the *Kesavananda Bharati* case (1973).",
      "Rates of amendment differ greatly: Japan’s constitution (in force 1947) has never been amended; the United States has 27 amendments; India more than 100; in Australia only 8 of 45 proposals have passed (as of December 2026)."
     ],
     pro:[
      "James Bryce (1901) distinguished **flexible** constitutions, changed like ordinary law, from **rigid** ones. Today almost all codified constitutions are rigid to some degree. Political scientists also study informal change: new court interpretations, changing conventions and new government readings of the text, such as Japan’s 2014 cabinet interpretation of Article 9.",
      "Unamendable clauses and court-made limits are debated. Supporters see them as protection against leaders who use legal steps to end democracy, an argument shaped by the fall of the Weimar Republic. Critics say they shift final power to unelected judges and bind later generations.",
      "Text and practice can differ. David Law and Mila Versteeg call constitutions that promise rights the state does not respect “sham constitutions”; the Soviet constitution of 1936 is a classic historical case. The Comparative Constitutions Project, which has collected national constitutions since 1789, finds that only about half last more than 19 years; long-lived texts such as the United States’ (1789) and Norway’s (1814) are unusual.",
      "Constitute (constituteproject.org) offers searchable English texts of almost every national constitution, tagged by topic, which makes comparison practical."
     ]
    },
    related:["federal-and-unitary-states","parliamentary-vs-presidential","regime-types","constitution-of-japan"],
    read:[{book:"ospol", where:"Chapter 13, section 13.1 “Contemporary Government Regimes: Power, Legitimacy, and Authority”"}],
    sources:[{t:"Constitute: the world’s constitutions to read, search and compare", url:"https://www.constituteproject.org/"},{t:"Constitute: South Africa’s Constitution (sections 74, 86, 102)", url:"https://www.constituteproject.org/constitution/South_Africa_2012"},{t:"Australian Electoral Commission: Referendums overview", url:"https://www.aec.gov.au/elections/referendums/Referendums_Overview.htm"}],
    checked:"2026-12"},

   {id:"federal-and-unitary-states", title:"Federal, unitary and devolved states", aka:["federalism","unitary state","devolution","decentralization"], tags:["political science","territory"],
    summary:"In a federal state the constitution divides power between national and regional governments; in a unitary state the center holds final power, though it may decentralize or devolve it.",
    levels:{
     starter:[
      "Almost every country has several layers of government: national, regional and local. The key question is whether the national government can change or remove the regions’ powers on its own.",
      "In a **unitary state**, it can. Regions may have elected governments, but their powers come from national law. Japan, France, Indonesia, Ghana and New Zealand are unitary.",
      "In a **federal state**, it cannot. The constitution divides power, and changing the division usually needs the regions to agree. India, Nigeria, Brazil, Canada, Malaysia and Switzerland are federal. The Forum of Federations counts roughly 25 federal countries, home to about 40% of the world’s people.",
      {key:"The test is not whether regions exist, but whether the constitution protects their powers."}
     ],
     builder:[
      "Between the two is **devolution**: the center transfers law-making power to elected regional bodies but keeps final legal authority. The United Kingdom created the Scottish Parliament, the Welsh assembly (now the Senedd) and the Northern Ireland Assembly by laws passed in 1998. Spain has 17 autonomous communities and two autonomous cities under its 1978 constitution.",
      "**Decentralization** moves tasks and money to lower levels in any kind of state, as in France from 1982 and Indonesia from 1999. Kenya’s 2010 constitution created 47 county governments that an ordinary law cannot remove; scholars disagree on whether to call Kenya a unitary state with devolution or quasi-federal.",
      "Federations usually have a codified constitution that lists powers, regional legislatures, a second chamber that represents the regions (Brazil and Nigeria give each state three senators) and a court that settles disputes between levels.",
      {table:[["For federalism","Against federalism"],["Decisions closer to people","A patchwork of different laws"],["Regions can try different policies","Duplication and blame-shifting"],["Self-government for regional minorities","Rights may depend on where you live"],["Power is spread","Regional identities may grow into demands to leave"]]}
     ],
     pro:[
      "Alfred Stepan (1999) distinguished **coming-together** federations, formed when units unite (the United States, Switzerland), from **holding-together** federations, where a single state divides power to keep diverse regions inside it (India, Belgium, Spain). Federations can also be **asymmetric**, giving some regions more powers than others.",
      "Names can mislead. Switzerland’s official name is the Swiss Confederation, but it is a federation; a true confederation leaves almost all power with its members. Some unitary states are more decentralized in practice than some federations.",
      "Evidence on outcomes is mixed. Researchers link federalism both to the peaceful management of diversity and, in some cases, to stronger regional divisions. Results seem to depend on design (how many units, how they match ethnic or language groups, how money is shared) and history. In the United Kingdom, the Sewel convention says Westminster will not normally legislate on devolved matters without consent, which shows how conventions can make devolution more stable than law alone suggests."
     ]
    },
    related:["what-constitutions-do","legislatures","executives-and-bureaucracies"],
    read:[{book:"ospol", where:"Chapter 13, section 13.2 “Categorizing Contemporary Regimes” (the part “Unitary versus Federal Representative Regimes”)"}],
    sources:[{t:"Forum of Federations: Federal countries", url:"https://forumfed.org/countries/"},{t:"Constitute: Kenya’s Constitution of 2010", url:"https://www.constituteproject.org/constitution/Kenya_2010"},{t:"OpenStax, Introduction to Political Science, 13.2 Categorizing Contemporary Regimes", url:"https://openstax.org/books/introduction-political-science/pages/13-2-categorizing-contemporary-regimes"}],
    checked:"2026-12"},

   {id:"parliamentary-vs-presidential", title:"Parliamentary, presidential and semi-presidential systems", aka:["separation of powers","checks and balances","vote of no confidence","coalition government","minority government","cohabitation"], tags:["political science","executives"],
    summary:"Systems differ in whether the head of government depends on the legislature’s confidence: parliamentary (yes), presidential (no), semi-presidential (a directly elected president plus a prime minister who does).",
    levels:{
     starter:[
      "Governments have three main jobs: making laws (the legislature), carrying them out (the executive) and judging disputes (the courts). The **separation of powers** gives these jobs to different bodies, and **checks and balances** let each limit the others.",
      "In a **parliamentary system**, voters elect parliament and the government is formed from it. The prime minister needs parliament’s confidence and can be removed by a **vote of no confidence**. India, Japan, Germany and Canada work this way.",
      "In a **presidential system**, voters elect the president separately, for a fixed term. The president leads the government and cannot be removed for policy reasons, only by **impeachment**. Mexico, Indonesia, Kenya and the United States work this way.",
      "In a **semi-presidential system**, such as France, Portugal or Taiwan, a directly elected president shares power with a prime minister who answers to the legislature."
     ],
     builder:[
      {table:[["Feature","Parliamentary","Presidential","Semi-presidential"],["Head of government chosen by","Parliament (in effect)","Voters","President appoints; legislature can remove"],["Removal for policy reasons","Yes, by no confidence","No","Yes, the PM"],["Heads of state and government","Usually two people","One person","Two, both with real power"]]},
      "In parliamentary systems the head of state is mostly ceremonial: a monarch (Japan, Malaysia, Spain) or a president chosen by a legislature or electoral college (India, Germany, Israel). Germany (Article 67) and Spain (Article 113) use a **constructive vote of no confidence**: parliament can remove the head of government only by electing a successor.",
      "When no party has a majority, parties form a **coalition government** or a **minority government**, often supported through a **confidence-and-supply** deal. A coalition is minimal winning if every party in it is needed for a majority.",
      "Presidential term rules vary: one six-year term in Mexico and the Philippines; at most two terms in the United States, Indonesia and Kenya. In semi-presidential France, the president had to work with a prime minister from the opposing side (**cohabitation**) in 1986–88, 1993–95 and 1997–2002."
     ],
     pro:[
      "Juan Linz (1990) argued that presidentialism is riskier for democracy because of dual legitimacy, rigid fixed terms and winner-takes-all contests. Scott Mainwaring (1993) located the problem mainly in presidentialism combined with many parties. José Antonio Cheibub (2007) argued that presidential democracies broke down more often mainly because they were more common where the military had ruled before. Brazil’s “coalitional presidentialism” shows presidents building legislative coalitions too.",
      "Maurice Duverger (1980) defined semi-presidentialism; Shugart and Carey (1992) split it into premier-presidential (the PM answers only to the legislature, as in France and Portugal) and president-parliamentary (the president can also dismiss the PM). Classifying individual countries is often debated.",
      "On coalitions, Riker (1962) predicted minimal winning coalitions, Axelrod (1970) connected ones, and Strøm (1990) showed that minority governments are often deliberate and durable. Lijphart (1999) contrasted majoritarian and consensus democracies and argued that consensus systems perform at least as well; critics dispute parts of his evidence.",
      "Since the 1990s, research on backsliding (Bermeo 2016) has stressed that checks matter in all three systems: when courts, audit offices and electoral commissions are weakened step by step, the formal design matters less."
     ]
    },
    related:["legislatures","executives-and-bureaucracies","regime-types","japanese-political-system"],
    read:[{book:"ospol", where:"Chapter 10, sections 10.1–10.6"}],
    sources:[{t:"Constitute: Germany’s Basic Law (Articles 63, 67, 79)", url:"https://www.constituteproject.org/constitution/German_Federal_Republic_2014"},{t:"Constitute: Taiwan’s Constitution with Additional Articles", url:"https://www.constituteproject.org/constitution/Taiwan_2005"},{t:"OpenStax, Introduction to Political Science, 10.1 Democracies: Parliamentary, Presidential, and Semi-Presidential Regimes", url:"https://openstax.org/books/introduction-political-science/pages/10-1-democracies-parliamentary-presidential-and-semi-presidential-regimes"}],
    checked:"2026-12"},

   {id:"legislatures", title:"Legislatures", aka:["parliament","congress","bicameralism","unicameralism","legislative oversight"], tags:["political science","legislatures"],
    summary:"Legislatures make laws, represent voters, approve budgets and oversee the executive. About 80 of the world’s 189 national parliaments have two chambers.",
    levels:{
     starter:[
      "A **legislature** is a body of elected (and sometimes appointed) representatives with the power to make laws. It has many names: parliament, congress, national assembly, diet.",
      "Making laws is only part of its work. It also represents voters, approves taxes and spending, and checks what the government does through questions, committees and hearings. This last job is called **oversight**. In parliamentary systems it also forms and removes governments.",
      "Some legislatures have one chamber (**unicameral**) and some have two (**bicameral**). In December 2026 the Inter-Parliamentary Union listed 189 national parliaments: 82 with two chambers and 107 with one."
     ],
     builder:[
      "A typical bill passes through introduction (first reading), a debate on its main ideas (second reading), a committee stage, a report stage and final vote (third reading), the second chamber if there is one, and finally assent or signature. In presidential systems the president may veto it.",
      {table:[["How second chambers are chosen","Example"],["Direct election, equal per region","Brazil, Australia, Nigeria"],["By regional legislatures","India’s Rajya Sabha"],["Delegates of regional governments","Germany’s Bundesrat"],["By local officials","France’s Senate"],["Appointment","Canada’s Senate; most of the UK House of Lords"]]},
      "The two chambers may be equal (the United States) or unequal. Japan’s lower house can override the upper house with two-thirds of members present (Article 59). The UK House of Lords can delay most bills but not block them.",
      "New Zealand (1950, effective 1951), Denmark (1953) and Sweden (1971) abolished their upper houses."
     ],
     pro:[
      "Arguments for two chambers: regional representation in federations, a second look at rushed bills, protection against hasty majorities. Arguments for one: speed, lower cost and clear accountability. Lijphart described “strong bicameralism” as two chambers with roughly equal powers and different ways of choosing members.",
      "OpenStax (section 9.4) describes a decline of legislative influence, caused by growing executive power, legislative deference and polarization. In parliamentary systems, governments also draft most bills and rely on party discipline. Many scholars therefore see oversight as the main practical power of modern legislatures. Researchers on autocracies note that even “rubber-stamp” legislatures can serve rulers as places to bargain with elites and share benefits.",
      "IPU Parline (data.ipu.org) gives up-to-date data on each parliament’s structure, size and electoral system. Counts change when countries reform their parliaments, so always give the date."
     ]
    },
    related:["parliamentary-vs-presidential","federal-and-unitary-states","executives-and-bureaucracies"],
    read:[{book:"ospol", where:"Chapter 9, sections 9.1–9.4"}],
    sources:[{t:"Inter-Parliamentary Union: Parliaments", url:"https://www.ipu.org/parliaments"},{t:"OpenStax, Introduction to Political Science, 9.3 What Is the Difference between Unicameral and Bicameral Systems?", url:"https://openstax.org/books/introduction-political-science/pages/9-3-what-is-the-difference-between-unicameral-and-bicameral-systems"}],
    checked:"2026-12"},

   {id:"executives-and-bureaucracies", title:"Executives, civil services and local government", aka:["executive","cabinet","civil service","merit system","local government","subsidiarity"], tags:["political science","executives"],
    summary:"The executive has a political part (leaders and ministers) and a permanent part (the civil service). Local governments deliver many services close to people.",
    levels:{
     starter:[
      "The **executive** carries out laws. At the top is the political executive: a president or prime minister and the ministers in the **cabinet**. They change with elections.",
      "Below them is the **civil service**: permanent officials in ministries and agencies who advise, write detailed rules, deliver services and collect taxes. Most stay when governments change.",
      "**Local government** (city, town, district and village councils) runs many everyday services, such as waste collection, local roads and planning. The principle of **subsidiarity** says each task should go to the lowest level that can handle it well."
     ],
     builder:[
      "Most states hire officials by **merit**, often through exams, rather than by **patronage**. Milestones include China’s imperial exams (about 605–1905), the UK Northcote–Trevelyan Report (1854), the US Pendleton Act (1883) and India’s public service commissions under the 1950 constitution. Countries differ in how many top posts are political appointments: thousands in the United States, few in the United Kingdom or Japan.",
      "Accountability runs through **ministerial responsibility** (ministers answer to the legislature for their ministries), audit offices, ombudsmen, courts, freedom of information laws and legislative committees.",
      "Local government is protected in many constitutions. India’s 73rd and 74th Amendments (1992) gave village and urban bodies constitutional status and reserved at least one-third of seats for women. Japan’s constitution has a chapter on local self-government, and South Africa’s has Chapter 7. Porto Alegre in Brazil began participatory budgeting in 1989."
     ],
     pro:[
      "Max Weber described bureaucracy as rule-bound, hierarchical, expert and based on written records and merit, and saw it as the most efficient form of administration. Critics since have pointed to rigidity and to officials’ own interests.",
      "From the 1980s, New Public Management reforms, notably in New Zealand and the United Kingdom, split ministries into agencies with targets and contracts. Supporters claimed efficiency gains; critics said responsibility became blurred and measurement distorted priorities.",
      "Debates continue over the balance between political control and a neutral, expert service. More political appointees may make the bureaucracy follow voters’ choices; a stronger merit system protects expertise and reduces corruption. Subsidiarity appears in the European Union’s treaties and has older roots in Catholic social teaching (1931)."
     ]
    },
    related:["parliamentary-vs-presidential","legislatures","federal-and-unitary-states","bureaucracy"],
    read:[{book:"ospol", where:"Chapter 10, section 10.7 “What Are the Purpose and Function of Bureaucracies?”"}],
    sources:[{t:"OpenStax, Introduction to Political Science, 10.7 What Are the Purpose and Function of Bureaucracies?", url:"https://openstax.org/books/introduction-political-science/pages/10-7-what-are-the-purpose-and-function-of-bureaucracies"},{t:"Constitute: the world’s constitutions", url:"https://www.constituteproject.org/"}],
    checked:"2026-12"},

   {id:"regime-types", title:"Regime types: from closed autocracy to liberal democracy", aka:["regime","democracy","autocracy","hybrid regime","democratization","electoral autocracy"], tags:["political science","regimes"],
    summary:"Political scientists sort regimes on a spectrum: closed autocracy, electoral autocracy, electoral democracy and liberal democracy, with hybrid regimes in the middle.",
    levels:{
     starter:[
      "A **regime** is the set of basic rules about who holds power and how they get and use it. A government is the people in office now; governments change inside a regime.",
      "In a **democracy**, citizens choose and can remove their leaders in free and fair elections, with freedoms of speech and association. In an **autocracy**, one person or a small group holds power and cannot be removed this way.",
      "Many regimes fall between: they hold elections, but the elections are not fair. Political scientists call these **hybrid regimes**. V-Dem’s Regimes of the World uses four types: closed autocracy, electoral autocracy, electoral democracy and liberal democracy."
     ],
     builder:[
      "Robert Dahl (*Polyarchy*, 1971) described democracy along two dimensions, contestation and participation, and listed guarantees such as free and fair elections, freedom of expression, alternative information and freedom to form groups. A **liberal democracy** adds strong rights, equality before the law and limits on the executive.",
      "Barbara Geddes (1999) sorted autocracies into military, single-party and personalist regimes; monarchies are often added. Levitsky and Way (2002, 2010) described **competitive authoritarianism**, where opposition can win but rulers tilt the field. Schedler (2002) described the “menu of manipulation” of electoral authoritarian regimes, which V-Dem calls **electoral autocracies**.",
      "**Democratization** came in waves, according to Huntington (*The Third Wave*, 1991): 1828–1926, 1943–62 and from 1974, each but the last followed by a reverse wave. Third-wave examples include Portugal (1974), the Philippines (1986), South Korea (1987), South Africa (1994) and Indonesia (1998–99)."
     ],
     pro:[
      "Explanations of democratization include modernization (Lipset 1959), refined by Przeworski and Limongi (1997), who found that wealth helps democracies survive more than it causes transitions; elite pacts (O’Donnell and Schmitter 1986); pressure from below; and international influence.",
      "Regimes also move away from democracy. Bermeo (2016) showed that backsliding today usually happens through gradual, legal **executive aggrandizement** rather than coups; Lührmann and Lindberg (2019) described a “third wave of autocratization”.",
      "Classification is contested near the borders between types. Hybrid regimes can be stable for decades. When classifying, state the definition and source you use, and the year."
     ]
    },
    related:["democracy-indices","parliamentary-vs-presidential","political-systems","south-korea-democratisation","latin-american-democratisation"],
    read:[{book:"ospol", where:"Chapter 13, sections 13.2 “Categorizing Contemporary Regimes” and 13.3 “Recent Trends: Illiberal Representative Regimes”"}],
    sources:[{t:"Our World in Data: The “Regimes of the World” data: how do researchers measure democracy?", url:"https://ourworldindata.org/regimes-of-the-world-data"},{t:"OpenStax, Introduction to Political Science, 13.2 Categorizing Contemporary Regimes", url:"https://openstax.org/books/introduction-political-science/pages/13-2-categorizing-contemporary-regimes"}],
    checked:"2026-12"},

   {id:"democracy-indices", title:"Measuring democracy: V-Dem, Freedom House and the EIU", aka:["democracy index","Freedom in the World","Varieties of Democracy","EIU Democracy Index"], tags:["political science","measurement"],
    summary:"Three widely used indices measure democracy with different definitions, sources and scales, so they can disagree, especially about countries in the middle.",
    levels:{
     starter:[
      "Democracy has many parts, so measuring it means choosing which parts count, how to weigh them and who judges them. Three indices are widely used.",
      "**V-Dem** (Varieties of Democracy) uses more than 4,000 country experts and gives scores from 0 to 1. **Freedom House**’s *Freedom in the World* gives up to 100 points: 40 for political rights and 60 for civil liberties. The **EIU Democracy Index** gives a score from 0 to 10.",
      "They usually agree about countries at the two ends and disagree more about countries in the middle. Never quote a rank without naming the index, the edition and the year it describes."
     ],
     builder:[
      {table:[["Index","Method","Output"],["V-Dem","Expert surveys combined by a statistical model that shows uncertainty","0–1 indices; Regimes of the World (4 types)"],["Freedom House","Analysts score 10 political rights and 15 civil liberties indicators (0–4 each), reviewed with advisers; 2026 edition: 195 countries, 13 territories, covering 2025","0–100; Free, Partly Free, Not Free"],["EIU","60 indicators in 5 categories, mostly expert assessments plus surveys; since 2006, 167 countries and territories","0–10; full democracy (above 8), flawed (above 6), hybrid (above 4), authoritarian"]]},
      "Worked example: EIU category scores 9.17, 6.07, 7.22, 6.88 and 8.53 average 7.57, a flawed democracy."
     ],
     pro:[
      "Disagreements come from definitions (V-Dem’s Electoral Democracy Index is “thinner” than the EIU’s, which includes political culture), sources (many experts per country, a staff of analysts, or surveys), cut-off points and timing (most editions describe the previous year).",
      "V-Dem reports uncertainty intervals; small year-to-year changes often fall inside them. Freedom House also labels countries as electoral democracies using minimum scores on electoral process, political rights and civil liberties. Critics of all indices point to expert bias, the weight given to some rights over others, and funding sources; defenders reply that methods are public and results are broadly consistent at the extremes.",
      "Good practice: name the index, edition and year; compare two indices; read the methodology; prefer trends and categories to ranks."
     ]
    },
    related:["regime-types","what-constitutions-do"],
    read:[{book:"ospol", where:"Chapter 13, section 13.2 “Categorizing Contemporary Regimes” (the part “Regime Types and Data Analysis”)"}],
    sources:[{t:"Freedom House: Freedom in the World Research Methodology", url:"https://freedomhouse.org/reports/freedom-world/freedom-world-research-methodology"},{t:"Our World in Data: Democracy index (EIU)", url:"https://ourworldindata.org/grapher/democracy-index-eiu"},{t:"Our World in Data: The “Regimes of the World” data", url:"https://ourworldindata.org/regimes-of-the-world-data"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"constitution", term:"Constitution", def:"The basic rules of a state. It creates the main institutions of government, gives them powers, limits those powers and says how the rules themselves can change.", codex:"what-constitutions-do"},
   {id:"written-constitution", term:"Written (codified) constitution", def:"A constitution whose main rules are collected in one document, usually called “the constitution”, as in Japan, India or Kenya.", codex:"what-constitutions-do"},
   {id:"uncodified-constitution", term:"Uncodified constitution", def:"A constitution whose basic rules are spread across ordinary laws, court decisions, conventions and other texts instead of one document, as in the United Kingdom, New Zealand and Israel.", codex:"what-constitutions-do"},
   {id:"constitutional-amendment", term:"Constitutional amendment", def:"A formal change to the text of a constitution, made through the procedure the constitution sets out.", codex:"what-constitutions-do"},
   {id:"entrenchment", term:"Entrenchment", def:"Protecting constitutional rules by making them harder to change than ordinary laws, for example by requiring a supermajority, a referendum or regional approval.", codex:"what-constitutions-do"},
   {id:"supermajority", term:"Supermajority", def:"A required level of support higher than a simple majority, such as three-fifths or two-thirds. “Of all members” is stricter than “of those voting”.", codex:"what-constitutions-do"},
   {id:"unitary-state", term:"Unitary state", def:"A state in which the national government holds final legal power. Regional and local governments exist, but their powers come from national law and can be changed by the center.", codex:"federal-and-unitary-states"},
   {id:"federalism", term:"Federalism", def:"A system in which the constitution divides power between a national government and regional governments, so that neither level can take the other’s powers away alone.", codex:"federal-and-unitary-states"},
   {id:"decentralization", term:"Decentralization", def:"Moving tasks, money or decision-making from the national government to regional or local governments, in a unitary or a federal state.", codex:"federal-and-unitary-states"},
   {id:"devolution", term:"Devolution", def:"The transfer of law-making powers from the national government to elected regional bodies, while the center keeps final legal authority, as in the United Kingdom.", codex:"federal-and-unitary-states"},
   {id:"separation-of-powers", term:"Separation of powers", def:"The idea that making laws, carrying them out and judging disputes should be held by different bodies: the legislature, the executive and the courts.", codex:"parliamentary-vs-presidential"},
   {id:"checks-and-balances", term:"Checks and balances", def:"Ways for each branch of government to limit the others, such as vetoes, budget approval, impeachment and judicial review.", codex:"parliamentary-vs-presidential"},
   {id:"fusion-of-powers", term:"Fusion of powers", def:"In parliamentary systems, the joining of the executive and the legislature: the government comes from parliament and needs its support.", codex:"parliamentary-vs-presidential"},
   {id:"impeachment", term:"Impeachment", def:"A legal process in which a legislature charges a president or other official with serious wrongdoing, which can lead to removal from office.", codex:"parliamentary-vs-presidential"},
   {id:"parliamentary-system", term:"Parliamentary system", def:"A system in which the government is formed from the legislature and must keep its confidence to stay in office. The head of government is usually a prime minister.", codex:"parliamentary-vs-presidential"},
   {id:"presidential-system", term:"Presidential system", def:"A system in which voters elect the president separately from the legislature for a fixed term. The president is head of state and of government and cannot be removed by a vote of no confidence.", codex:"parliamentary-vs-presidential"},
   {id:"semi-presidential-system", term:"Semi-presidential system", def:"A system with a directly elected president who has real powers and a prime minister and cabinet who are responsible to the legislature, as in France.", codex:"parliamentary-vs-presidential"},
   {id:"cohabitation", term:"Cohabitation", def:"In a semi-presidential system, a period when the president must work with a prime minister from the opposing side, because that side controls the legislature.", codex:"parliamentary-vs-presidential"},
   {id:"vote-of-no-confidence", term:"Vote of no confidence", def:"A vote in which a legislature decides whether the government still has its support. If the government loses, it usually must resign or call an early election.", codex:"parliamentary-vs-presidential"},
   {id:"constructive-vote-of-no-confidence", term:"Constructive vote of no confidence", def:"A no-confidence vote that can remove the head of government only by electing a successor at the same time, as in Germany and Spain.", codex:"parliamentary-vs-presidential"},
   {id:"head-of-state", term:"Head of state", def:"The person who represents the state as a whole, such as a monarch or a president. In parliamentary systems the role is mostly ceremonial.", codex:"parliamentary-vs-presidential"},
   {id:"head-of-government", term:"Head of government", def:"The person who leads the government’s daily work, such as a prime minister, or a president in a presidential system.", codex:"parliamentary-vs-presidential"},
   {id:"constitutional-monarchy", term:"Constitutional monarchy", def:"A state with a monarch as head of state whose powers are limited by the constitution, while elected leaders govern, as in Japan, Spain or Malaysia.", codex:"parliamentary-vs-presidential"},
   {id:"cabinet", term:"Cabinet", def:"The group of senior ministers who lead the government together. In parliamentary systems they usually share collective responsibility for its decisions.", codex:"executives-and-bureaucracies"},
   {id:"coalition-government", term:"Coalition government", def:"A government formed by two or more parties that share the cabinet, usually on the basis of a written coalition agreement.", codex:"parliamentary-vs-presidential"},
   {id:"minority-government", term:"Minority government", def:"A government that does not control a majority of seats in the legislature and survives with support from other parties, case by case or through a formal deal.", codex:"parliamentary-vs-presidential"},
   {id:"confidence-and-supply", term:"Confidence and supply", def:"A deal in which a party outside the cabinet agrees to support a minority government in confidence votes and on the budget, usually in return for some policies.", codex:"parliamentary-vs-presidential"},
   {id:"legislature", term:"Legislature", def:"The body of representatives with the power to make laws, such as a parliament, congress, assembly or diet. It also approves budgets and oversees the executive.", codex:"legislatures"},
   {id:"legislative-oversight", term:"Legislative oversight", def:"The legislature’s work of checking what the executive does, through questions, committees, hearings and reviews of audit reports.", codex:"legislatures"},
   {id:"bicameralism", term:"Bicameralism", def:"Having a legislature with two chambers, often a lower house elected by population and an upper house chosen in another way.", codex:"legislatures"},
   {id:"unicameralism", term:"Unicameralism", def:"Having a legislature with one chamber. In December 2026 the IPU listed 107 national parliaments of this kind.", codex:"legislatures"},
   {id:"executive", term:"Executive", def:"The branch of government that carries out laws and runs the government: the president or prime minister, the ministers and the civil service.", codex:"executives-and-bureaucracies"},
   {id:"civil-service", term:"Civil service", def:"The permanent officials who work in government ministries and agencies. They advise ministers, write detailed rules and deliver services, and most stay when governments change.", codex:"executives-and-bureaucracies"},
   {id:"merit-system", term:"Merit system", def:"Hiring and promoting public officials for their ability, often through open exams, and protecting them from being fired for political reasons.", codex:"executives-and-bureaucracies"},
   {id:"local-government", term:"Local government", def:"The layer of government closest to people, such as city, town, district or village councils, which run local services like waste collection, roads and planning.", codex:"executives-and-bureaucracies"},
   {id:"subsidiarity", term:"Subsidiarity", def:"The principle that decisions should be taken at the lowest level of government that can handle them well, with higher levels acting only when needed.", codex:"executives-and-bureaucracies"},
   {id:"regime-type", term:"Regime type", def:"A category for a country’s basic rules about who holds power and how they gain and use it, such as liberal democracy, electoral autocracy or closed autocracy.", codex:"regime-types"},
   {id:"electoral-democracy", term:"Electoral democracy", def:"A regime in which citizens choose their leaders in free and fair multiparty elections, with the basic freedoms that make those elections meaningful.", codex:"regime-types"},
   {id:"liberal-democracy", term:"Liberal democracy", def:"An electoral democracy that also protects individual and minority rights, treats people equally before the law and limits the executive through courts and the legislature.", codex:"regime-types"},
   {id:"autocracy", term:"Autocracy", def:"A regime in which one person or a small group holds power and cannot be removed by citizens in free and fair elections.", codex:"regime-types"},
   {id:"closed-autocracy", term:"Closed autocracy", def:"An autocracy with no multiparty elections for the head of government or the legislature.", codex:"regime-types"},
   {id:"democratization", term:"Democratization", def:"The process by which a regime becomes more democratic: elections become free and fair, freedoms grow and limits on power become real.", codex:"regime-types"},
   {id:"measuring-democracy", term:"Measuring democracy", def:"Scoring or classifying countries by how democratic they are, as V-Dem, Freedom House and the EIU Democracy Index do with different definitions, sources and scales.", codex:"democracy-indices"}
  ],
  bank:[
   /* ---- Lesson 1 (e2u18-l1) ---- */
   {id:"e2u18-q01", lesson:"e2u18-l1", level:1, q:"What is a constitution?", options:[
     {t:"Any law passed by the national legislature, on any subject, as long as a majority of its members vote for it", why:"Ordinary laws are made under the constitution. The constitution is the set of rules about how laws are made."},
     {t:"The basic rules that create a government, give it powers, limit them and say how the rules can change", ok:true, why:"Correct. A constitution is the “rules about the rules” for a state."},
     {t:"A list of rights, and nothing else", why:"Rights are one job of a constitution. Constitutions also create institutions and divide and limit power."},
     {t:"The speech a new leader gives when taking office", why:"An inaugural speech is not a set of binding rules. A constitution is."}]},
   {id:"e2u18-q02", lesson:"e2u18-l1", level:1, q:"What does “uncodified constitution” mean?", options:[
     {t:"The basic rules are spread across several sources instead of one document", ok:true, why:"Right. The United Kingdom, New Zealand and Israel keep their rules in laws, court decisions, conventions and other texts."},
     {t:"Nothing about the constitution is written down; all of its rules exist only as habits", why:"Most uncodified rules are written in laws and court decisions. They are just not collected in one text."},
     {t:"The country has no constitution", why:"A country with an uncodified constitution still has basic constitutional rules."},
     {t:"The constitution is secret", why:"Uncodified constitutions are public. Their rules are just found in several places."}]},
   {id:"e2u18-q03", lesson:"e2u18-l1", level:2, q:"Which sentence from a constitution mainly does the job of **expressing identity and aims**?", options:[
     {t:"“The legislature shall meet at least once a year.”", why:"This sets a rule for an institution, so it creates institutions."},
     {t:"“No person shall be punished without a trial.”", why:"This limits power and protects a right."},
     {t:"“We, the people, determined to build a just and united nation…”", ok:true, why:"Correct. A preamble like this says who the people are and what the state is for."},
     {t:"“The country is divided into twelve regions, each with an elected council.”", why:"This divides power between places."}]},
   {id:"e2u18-q04", lesson:"e2u18-l1", level:2, q:"In the United Kingdom, the monarch formally agrees to every law Parliament passes, though no written law requires it. What is this an example of?", options:[
     {t:"A codified rule", why:"Codified rules are written in one constitutional document. This rule is not written in any law."},
     {t:"A bill of rights", why:"A bill of rights lists rights. This is a rule about how leaders behave."},
     {t:"A preamble", why:"A preamble is an opening statement in a constitutional document."},
     {t:"A constitutional convention", ok:true, why:"Right. Conventions are unwritten rules that leaders follow because everyone expects them to."}]},
   {id:"e2u18-q05", lesson:"e2u18-l1", level:3, q:"Ana reads that Country T’s constitution lists freedom of assembly. A news report says peaceful protests there are often broken up and organizers jailed. What should Ana conclude?", options:[
     {t:"The news report must be false, because a right written in the constitution is always respected in practice", why:"A text can promise a right that is not respected. Check the practice as well as the paper."},
     {t:"The text and the practice may differ, so she should look at what courts and leaders actually do", ok:true, why:"Correct. Constitutions on paper can differ from practice. Political scientists study both."},
     {t:"Country T must have an uncodified constitution", why:"Codified or uncodified is about where rules are written, not whether they are followed."},
     {t:"Freedom of assembly is not really a constitutional right", why:"Many constitutions list it. The question is whether the government respects it."}]},
   {id:"e2u18-q06", lesson:"e2u18-l1", level:3, q:"A website says: “Most countries have had the same constitution for over a hundred years.” Which reply is best supported?", options:[
     {t:"True: constitutions are designed to last forever", why:"They may be designed to last, but research shows most are replaced fairly quickly."},
     {t:"True for every democracy", why:"Many democracies have new constitutions from recent decades. South Africa (1996) and Kenya (2010) are two examples."},
     {t:"It is impossible to know, because no one has ever collected the world’s constitutions to measure how long they last", why:"The Comparative Constitutions Project has collected constitutions since 1789. So researchers can measure how long they last."},
     {t:"False: research finds that only about half of national constitutions last more than 19 years", ok:true, why:"Right. Very old constitutions, like those of the United States (1789) and Norway (1814), are unusual."}]},
   /* ---- Lesson 2 (e2u18-l2) ---- */
   {id:"e2u18-q07", lesson:"e2u18-l2", level:1, q:"What does “entrenchment” mean for a constitution?", options:[
     {t:"The constitution can be changed only by a special procedure that is harder than passing an ordinary law", ok:true, why:"Correct. Entrenched rules are protected by supermajorities, referendums or similar steps."},
     {t:"The constitution can never be changed in any way, not even by a unanimous vote of parliament and the people", why:"Most entrenched constitutions can be amended. It is just harder. Only some clauses are unamendable."},
     {t:"The constitution is kept secret by the army", why:"Entrenchment is about how hard amendment is, not who holds the text."},
     {t:"The constitution is uncodified", why:"Uncodified constitutions are usually the easiest to change. They are the opposite of strongly protected."}]},
   {id:"e2u18-q08", lesson:"e2u18-l2", level:1, q:"In Australia, what is a “double majority” in a constitutional referendum?", options:[
     {t:"Two votes in the national parliament on the same proposal, held at least a year apart, before it can take effect", why:"The double majority is about voters, not about two votes in parliament."},
     {t:"Two-thirds of voters in the whole country", why:"It is not a two-thirds rule. It needs two separate majorities."},
     {t:"A majority of voters nationally, and a majority of voters in at least four of the six states", ok:true, why:"Right. Both conditions must be met, which is one reason only 8 of 45 proposals have passed."},
     {t:"A majority in both houses of parliament", why:"Parliament must pass the proposal first. But the double majority is about the vote of the people."}]},
   {id:"e2u18-q09", lesson:"e2u18-l2", level:2, q:"A legislature has 300 members. An amendment needs two-thirds of all members. On the day of the vote, 270 members are present and 190 vote yes. Does it pass?", options:[
     {t:"Yes, because 190 is more than two-thirds of the 270 present", why:"Two-thirds of those present would be 180, but the rule says two-thirds of **all** members."},
     {t:"Yes, because 190 is a majority", why:"A simple majority is not enough for an amendment here."},
     {t:"It can’t be known without the number of no votes", why:"The rule depends only on yes votes and the total membership."},
     {t:"No, because two-thirds of all 300 members is 200", ok:true, why:"Correct. 300 × 2 ÷ 3 = 200. With 190 yes votes it is 10 short. Absent members count against it."}]},
   {id:"e2u18-q10", lesson:"e2u18-l2", level:2, q:"Which is an example of a constitution changing **without** a formal amendment?", options:[
     {t:"Voters approve new wording in a referendum", why:"That is a formal amendment: the text changes."},
     {t:"A government adopts a new official reading of an article, and the courts accept it", ok:true, why:"Right. The words stay the same but their practical meaning changes, as with Japan’s 2014 reading of Article 9."},
     {t:"Three-quarters of the states ratify a change passed by the national legislature", why:"That is the formal United States amendment procedure."},
     {t:"An elected assembly writes a new constitution", why:"That replaces the constitution. It is a bigger change than an amendment, and the text changes."}]},
   {id:"e2u18-q11", lesson:"e2u18-l2", level:3, q:"A new country’s founders fear that a future popular leader could use legal steps to end free elections. Which design choice speaks most directly to that fear?", options:[
     {t:"Making amendment possible by a simple majority, so the constitution can respond quickly to new problems", why:"That would make it easier, not harder, for a leader with a majority to change the rules."},
     {t:"Leaving the constitution uncodified", why:"Uncodified constitutions are usually the easiest to change, so they give less protection here."},
     {t:"An unamendable clause protecting free elections, perhaps with a court to enforce it", ok:true, why:"Correct. Like Germany’s eternity clause, it puts some principles beyond any majority. Critics note this gives judges a lot of power."},
     {t:"A long preamble about national history", why:"A preamble expresses identity. It rarely limits what a majority can do."}]},
   {id:"e2u18-q12", lesson:"e2u18-l2", level:3, q:"Mei compares two countries. Country A has amended its constitution 90 times in 70 years. Country B has never amended its constitution. Which conclusion is best supported?", options:[
     {t:"Country A’s constitution must be weak and ignored", why:"Frequent change often comes from an easier rule or a long, detailed text. It doesn’t mean the constitution is weak."},
     {t:"Country B’s constitution has not changed in practice", why:"New readings, court decisions and conventions can change how a constitution works without amendment."},
     {t:"Country B must be less democratic", why:"The number of amendments says nothing direct about how democratic a country is."},
     {t:"She should compare their amendment procedures and text length before judging", ok:true, why:"Right. How hard amendment is, and how detailed the text is, explain much of the difference."}]},
   /* ---- Lesson 3 (e2u18-l3) ---- */
   {id:"e2u18-q13", lesson:"e2u18-l3", level:1, q:"What is federalism?", options:[
     {t:"A system where the constitution splits power between the center and the regions", ok:true, why:"Correct. Each level has powers of its own that the other cannot simply take away."},
     {t:"A system in which the national government holds all power", why:"That describes a centralized unitary state."},
     {t:"A loose alliance of independent states that keep almost all power and can leave whenever they choose", why:"That is a confederation, which is looser than a federation."},
     {t:"Any system with elected local councils", why:"Unitary states have elected local councils too."}]},
   {id:"e2u18-q14", lesson:"e2u18-l3", level:1, q:"What is devolution?", options:[
     {t:"A region declaring independence", why:"That is secession. Devolution happens inside the state."},
     {t:"Joining a regional organization such as the African Union and sharing some decisions with its other members", why:"That is about relations between states, not layers inside one."},
     {t:"The center gives some law-making power to elected regional bodies, but keeps the final say", ok:true, why:"Right. Devolution, as in the United Kingdom and Spain, gives regions real power that comes from the center."},
     {t:"Abolishing the national legislature", why:"Devolution keeps the national legislature. It shares some powers with regions."}]},
   {id:"e2u18-q15", lesson:"e2u18-l3", level:2, q:"Japan has 47 prefectures, each with an elected governor and assembly. Why is Japan still called a unitary state?", options:[
     {t:"Because the prefectures have no real tasks, so national ministries run all public services in them directly", why:"Prefectures run many services. The point is where their powers come from."},
     {t:"Because the prefectures’ powers come from national law, which the national legislature can change", ok:true, why:"Correct. Elected regional governments do not make a state federal on their own."},
     {t:"Because Japan has an emperor", why:"Having a monarch has nothing to do with being unitary or federal. Malaysia has a monarch and is federal."},
     {t:"Because Japan is small", why:"Size is not the test. Switzerland is small and federal."}]},
   {id:"e2u18-q16", lesson:"e2u18-l3", level:2, q:"Which feature is most typical of a federation’s national legislature?", options:[
     {t:"It has only one chamber", why:"Most federations have two chambers, one of which represents the regions."},
     {t:"Its members are all appointed by the head of state", why:"Members are usually elected, directly or by regional bodies."},
     {t:"It can abolish the regions by a simple majority whenever the national government finds them too costly", why:"A federal constitution protects the regions. If a simple majority could abolish them, the state would be unitary in effect."},
     {t:"A second chamber represents the regions, as Brazil’s Senate gives each state three senators", ok:true, why:"Right. Regional representation in a second chamber is a common federal feature."}]},
   {id:"e2u18-q17", lesson:"e2u18-l3", level:3, q:"Fatima reads that Country V is “federal” because it has 15 provinces with elected councils. She learns that parliament created the councils by an ordinary law in 2010 and could abolish them the same way. What should she conclude?", options:[
     {t:"Country V is a decentralized unitary state, not a federation", ok:true, why:"Correct. Regional powers that the center can remove by ordinary law come from the center. That is unitary, however decentralized."},
     {t:"Country V is federal, because it has provinces", why:"Unitary states have provinces too. The test is constitutional protection."},
     {t:"Country V is a confederation", why:"In a confederation, the members hold most power. Here the center holds it."},
     {t:"There is no way to tell", why:"The test question gives an answer: the center can act alone, so it is unitary."}]},
   {id:"e2u18-q18", lesson:"e2u18-l3", level:3, q:"Two people debate federalism. Kofi says federalism lets regions try different policies. Lucía says it makes rights depend on where you live. Which statement is fair to both?", options:[
     {t:"Kofi is right and Lucía is wrong, because federalism always improves policy", why:"Evidence on federalism is mixed. Neither side is simply right."},
     {t:"Lucía is right and Kofi is wrong, because unitary states never differ by region", why:"Decentralized unitary states can also differ by region."},
     {t:"Both describe real features of federalism; which matters more depends on design, history and values", ok:true, why:"Right. Policy variety and patchwork rights are two sides of the same feature."},
     {t:"Neither point is about federalism", why:"Both are standard arguments in the federalism debate, as Lesson 3 shows."}]},
   /* ---- Lesson 4 (e2u18-l4) ---- */
   {id:"e2u18-q19", lesson:"e2u18-l4", level:1, q:"What does the “separation of powers” mean?", options:[
     {t:"Dividing power between the national government and regional governments, so each level has its own tasks", why:"That is federalism. The separation of powers is about the branches of government."},
     {t:"Giving the jobs of making laws, carrying them out and judging disputes to different bodies", ok:true, why:"Correct. Legislature, executive and judiciary each hold one main job."},
     {t:"Keeping religion out of government", why:"That is a separate idea, often called separation of religion and state."},
     {t:"Splitting the legislature into two chambers", why:"That is bicameralism (Lesson 8)."}]},
   {id:"e2u18-q20", lesson:"e2u18-l4", level:1, q:"Which is an example of a check by the **legislature** on the **executive**?", options:[
     {t:"A president vetoes a bill", why:"That is the executive checking the legislature."},
     {t:"A court cancels a law", why:"That is the courts checking the legislature."},
     {t:"Parliament refuses to approve the government’s budget", ok:true, why:"Right. Control of the budget is one of the legislature’s strongest checks."},
     {t:"A president appoints a judge", why:"That is the executive influencing the courts."}]},
   {id:"e2u18-q21", lesson:"e2u18-l4", level:2, q:"Why are parliamentary systems said to have a “fusion of powers”?", options:[
     {t:"Because the courts and the parliament are joined into one body, so judges also vote on new laws", why:"Courts stay independent in parliamentary systems."},
     {t:"Because the government comes from the legislature and needs its support to stay in office", ok:true, why:"Correct. Ministers usually sit in the legislature, so the executive and legislature are joined."},
     {t:"Because national and regional governments are merged", why:"That would be about federalism, not branches."},
     {t:"Because there are no elections", why:"Parliamentary systems elect the legislature. The government is then formed from it."}]},
   {id:"e2u18-q22", lesson:"e2u18-l4", level:2, q:"In 1788 James Madison wrote that “ambition must be made to counteract ambition.” What did he mean?", options:[
     {t:"Leaders should have no ambition", why:"He assumed leaders would be ambitious and designed around it."},
     {t:"Each branch’s wish to protect its own power would stop the other branches from growing too strong", ok:true, why:"Right. Checks work because each branch has reasons to defend its own role."},
     {t:"The strongest branch should win every conflict", why:"The aim was balance, not victory for one branch."},
     {t:"Ambitious people should be kept out of government, so that leaders serve the public instead of themselves", why:"The design accepts ambitious people and uses their ambition to limit each other."}]},
   {id:"e2u18-q23", lesson:"e2u18-l4", level:3, q:"Over several years, an elected government in Country W fills the election commission with loyal supporters. It cuts the audit office’s budget. It changes the rules for choosing judges. Each step is legal. How would political scientists describe this?", options:[
     {t:"A normal use of checks and balances", why:"Checks are meant to limit the executive. Here the executive is weakening the bodies that check it."},
     {t:"Executive aggrandizement, a form of democratic backsliding", ok:true, why:"Correct. Bermeo (2016) described elected leaders weakening checks through legal steps."},
     {t:"A move to federalism", why:"Nothing here moves power to regions."},
     {t:"Fusion of powers", why:"Fusion describes how parliamentary systems join the government and the legislature. It is not about weakening watchdogs."}]},
   {id:"e2u18-q24", lesson:"e2u18-l4", level:3, q:"Priya says: “Our parliament passes laws faster than the United States Congress, so our system must be more democratic.” Which reply is best?", options:[
     {t:"She is right: speed shows democracy", why:"Speed says little about democracy. Strong checks can slow a system on purpose."},
     {t:"She is wrong: slow systems are always more democratic, because every delay gives citizens more time to object to a law", why:"Slowness can also be gridlock. Neither speed nor slowness alone measures democracy."},
     {t:"More checks mean slower laws but more protection against abuse, so speed alone doesn’t show which is more democratic", ok:true, why:"Right. Designers trade off protection against abuse and the ability to act."},
     {t:"Parliamentary systems have no checks at all", why:"They have courts, votes of confidence and often independent bodies."}]},
   /* ---- Lesson 5 (e2u18-l5) ---- */
   {id:"e2u18-q25", lesson:"e2u18-l5", level:1, q:"In a parliamentary system, where does the government’s right to stay in office come from?", options:[
     {t:"A direct vote of the people for the prime minister, held every four or five years", why:"Voters elect parliament. The prime minister is whoever can command a majority there."},
     {t:"A fixed term that cannot be cut short", why:"Parliamentary governments can fall at any time if they lose parliament’s confidence."},
     {t:"The support (confidence) of a majority in parliament", ok:true, why:"Correct. The government must keep parliament’s confidence to stay in office."},
     {t:"The approval of the courts", why:"Courts can review laws, but they do not decide who forms the government."}]},
   {id:"e2u18-q26", lesson:"e2u18-l5", level:1, q:"What is the head of state’s usual role in a parliamentary system?", options:[
     {t:"Leading cabinet meetings, setting government policy and answering questions in parliament every week", why:"That is the head of government’s role."},
     {t:"Mostly ceremonial: it speaks for the whole country, opens parliament and names the prime minister", ok:true, why:"Right. Heads of state in parliamentary systems are expected to stay out of party politics."},
     {t:"Running the army day to day", why:"Day-to-day command is not a ceremonial head of state’s job."},
     {t:"Writing the budget", why:"The government prepares the budget, and parliament approves it."}]},
   {id:"e2u18-q27", lesson:"e2u18-l5", level:2, q:"What is a constructive vote of no confidence?", options:[
     {t:"A vote that praises the government", why:"It is a vote to remove a head of government, with a condition."},
     {t:"A vote in which parliament can remove the head of government only by electing a successor at the same time", ok:true, why:"Correct. Germany (Article 67) and Spain (Article 113) use this rule."},
     {t:"A vote held by the courts", why:"Votes of confidence are held in parliament."},
     {t:"A vote that can remove the head of government only if at least two-thirds of all members of parliament support it", why:"The constructive vote needs a majority for a named successor. It does not need two-thirds."}]},
   {id:"e2u18-q28", lesson:"e2u18-l5", level:2, q:"A parliament has 350 seats. Party X has 172 seats and governs alone. All other members unite against it in a confidence vote. What happens?", options:[
     {t:"The government survives, because 172 is the largest party", why:"Being largest is not enough. A majority is 176, and the other 178 members outvote it."},
     {t:"The vote is a tie", why:"172 against 178 is not a tie."},
     {t:"The government loses: the 178 other members are a majority", ok:true, why:"Right. 350 − 172 = 178, which is more than half of 350. The government must resign or call an election."},
     {t:"Nothing happens until the next scheduled election", why:"In a parliamentary system, losing a confidence vote has effects right away."}]},
   {id:"e2u18-q29", lesson:"e2u18-l5", level:3, q:"In Country Y, the president signs laws, meets ambassadors and appoints the prime minister after elections. The prime minister leads the cabinet and must keep parliament’s support. What kind of system is this most likely?", options:[
     {t:"A presidential system, because the president signs laws and meets ambassadors", why:"In a presidential system the president leads the government. Here the prime minister leads the cabinet and needs parliament’s support."},
     {t:"An absolute monarchy", why:"There is no monarch here, and power is shared with an elected parliament."},
     {t:"A parliamentary republic with a mostly ceremonial president, like India", ok:true, why:"Correct. The president is head of state; the prime minister is head of government and answers to parliament."},
     {t:"A federal system", why:"Federalism is about levels of government. The description is about how the executive relates to parliament."}]},
   {id:"e2u18-q30", lesson:"e2u18-l5", level:3, q:"In a parliamentary country, two opposition parties that disagree on almost everything want to bring down the government together. Which rule would most likely stop them unless they agree on a new leader?", options:[
     {t:"An ordinary no-confidence vote", why:"An ordinary vote lets them remove the government without agreeing on a replacement."},
     {t:"A constructive vote of no confidence", ok:true, why:"Right. They would have to elect a successor in the same vote, so they must agree on someone."},
     {t:"A double majority", why:"That is a referendum rule for amendments, not for removing governments."},
     {t:"A presidential veto", why:"Vetoes block bills. They are not a rule about confidence votes."}]},
   /* ---- Lesson 6 (e2u18-l6) ---- */
   {id:"e2u18-q31", lesson:"e2u18-l6", level:1, q:"Which feature defines a presidential system?", options:[
     {t:"The president is elected apart from the legislature and serves a fixed term", ok:true, why:"Correct. Two separate mandates and a fixed term are the core of presidentialism."},
     {t:"The country has a president", why:"Germany and India have a president. But the role is mostly ceremonial, so both are parliamentary."},
     {t:"The president is chosen by parliament and can be removed by a vote of no confidence", why:"That describes a parliamentary arrangement, as in South Africa or Botswana."},
     {t:"The president shares power with a monarch", why:"Presidential systems are republics, with no monarch."}]},
   {id:"e2u18-q32", lesson:"e2u18-l6", level:1, q:"What is cohabitation in a semi-presidential system?", options:[
     {t:"When the president and the prime minister belong to the same party, and that party also controls the legislature", why:"That is the usual situation. Cohabitation is the opposite."},
     {t:"When two presidents share one term", why:"There is only one president at a time."},
     {t:"When the president must work with a prime minister from the opposing side, which controls the legislature", ok:true, why:"Right. France had cohabitation in 1986–88, 1993–95 and 1997–2002."},
     {t:"When parliament and the courts merge", why:"Cohabitation is about the two parts of the executive, not the courts."}]},
   {id:"e2u18-q33", lesson:"e2u18-l6", level:2, q:"Why do most presidential constitutions limit the number of terms a president can serve?", options:[
     {t:"Because presidents can be removed by no confidence at any time", why:"They cannot. That is part of why term limits matter."},
     {t:"Because so much power sits with one person for a fixed term, and limits stop anyone from holding it indefinitely", ok:true, why:"Correct. Term limits are a check on concentrated, hard-to-remove executive power."},
     {t:"Because the legislature must choose a new president every year", why:"Presidents serve fixed terms of several years."},
     {t:"Because term limits are required by international law, under a United Nations treaty that every country has signed", why:"No international treaty requires presidential term limits. They are national choices."}]},
   {id:"e2u18-q34", lesson:"e2u18-l6", level:2, q:"Cheibub (2007) and Linz (1990) disagree about presidentialism. Which summary is fair?", options:[
     {t:"Both say presidential systems never break down", why:"Linz worried that they break down more often."},
     {t:"Linz said presidential systems are safer than parliamentary ones; Cheibub said they are riskier than parliamentary ones", why:"It is the other way around. Linz argued that presidentialism is riskier; Cheibub argued that it is not riskier in itself."},
     {t:"Linz said features of presidentialism make breakdown more likely. Cheibub said past military rule explains most of it", ok:true, why:"Right. The debate continues, and most scholars now look at other factors too."},
     {t:"They agree completely", why:"They reached different conclusions about the causes of breakdown."}]},
   {id:"e2u18-q35", lesson:"e2u18-l6", level:3, q:"Tomás reads that his country’s president lost a majority in the legislature after a mid-term election, but stays in office and now struggles to pass the budget. What is the best description?", options:[
     {t:"Divided government in a presidential system", ok:true, why:"Correct. The president and the legislature have separate mandates. Neither can remove the other, so they must bargain."},
     {t:"A vote of no confidence", why:"No such vote exists for a president. That is why the president stays."},
     {t:"Cohabitation in a parliamentary system", why:"Cohabitation is a term for semi-presidential systems. In a parliamentary system, no leader is elected on their own."},
     {t:"An impeachment", why:"Nothing suggests serious wrongdoing or a removal process."}]},
   {id:"e2u18-q36", lesson:"e2u18-l6", level:3, q:"Country E’s voters elect a president, who appoints a premier. The legislature can remove the premier by a no-confidence vote of more than half its members; the premier can then ask the president to dissolve the legislature. Which description fits best?", options:[
     {t:"Parliamentary, because a no-confidence vote exists", why:"A president elected by voters, with real powers, makes it more than parliamentary."},
     {t:"Presidential, because the president is directly elected", why:"In a presidential system, no premier answers to the legislature."},
     {t:"An absolute monarchy", why:"There is no monarch, and power is divided by rules."},
     {t:"Semi-presidential, like Taiwan’s rules for its premier and Legislative Yuan", ok:true, why:"Right. It has a president elected by voters plus a premier who answers to the legislature. That is semi-presidential."}]},
   /* ---- Lesson 7 (e2u18-l7) ---- */
   {id:"e2u18-q37", lesson:"e2u18-l7", level:1, q:"What is a coalition government?", options:[
     {t:"A government formed by two or more parties that share the cabinet", ok:true, why:"Correct. The parties usually agree on policies and on who gets which ministries."},
     {t:"A government with no ministers", why:"Coalitions have ministers from several parties."},
     {t:"A government of independent experts with no parties", why:"That is a technocratic government, not a coalition."},
     {t:"A government formed by the army", why:"Coalitions are formed by parties in a legislature."}]},
   {id:"e2u18-q38", lesson:"e2u18-l7", level:1, q:"What does a confidence-and-supply agreement provide?", options:[
     {t:"Cabinet posts for every party in parliament, so that all of them share responsibility for the national budget", why:"The supporting party stays outside the cabinet."},
     {t:"Support from a party outside the cabinet on confidence votes and the budget, in return for some policies", ok:true, why:"Right. It helps a minority government survive."},
     {t:"A promise to hold a new election within a year", why:"It is a deal to keep a government in office, not to end it."},
     {t:"A trade agreement with another country", why:"“Supply” here means government money, not trade."}]},
   {id:"e2u18-q39", lesson:"e2u18-l7", level:2, q:"A parliament has 200 seats. Parties: F 70, G 60, H 40, I 30. Which coalition is minimal winning?", options:[
     {t:"F + G + H (170)", why:"It is a majority, but F + G alone (130) would still win, so H is not needed."},
     {t:"G + I (90)", why:"90 is below the majority line of 101."},
     {t:"F + I (100)", why:"100 is exactly half. A majority needs 101."},
     {t:"G + H + I (130)", ok:true, why:"Correct. 130 is a majority. Without G: 70; without H: 90; without I: 100. Every party is needed."}]},
   {id:"e2u18-q40", lesson:"e2u18-l7", level:2, q:"Why did Riker (1962) expect parties to prefer minimal winning coalitions?", options:[
     {t:"Because voters demand small governments", why:"His argument was about what parties gain, not what voters demand."},
     {t:"Because extra partners would also want ministries, so each party’s share would shrink", ok:true, why:"Right. With just enough seats to win, each party gets more of the rewards of office."},
     {t:"Because the constitution forbids large coalitions", why:"Constitutions do not set coalition sizes."},
     {t:"Because small parties cannot hold ministries", why:"Small parties often hold ministries in coalitions."}]},
   {id:"e2u18-q41", lesson:"e2u18-l7", level:3, q:"After an election, Party A has the most seats, but Parties B, C and D together hold a majority and agree to govern. A’s supporters say this is undemocratic. Which reply fits how parliamentary systems work?", options:[
     {t:"They are right: the largest party has a legal right to govern", why:"No such right exists. A government needs a majority in parliament."},
     {t:"Any group that can command a majority can form the government; the largest party has no automatic right", ok:true, why:"Correct. The test is parliament’s confidence. Whether the result is fair is a political judgment people may disagree about."},
     {t:"The president must choose Party A’s leader", why:"The head of state normally appoints whoever can command a majority."},
     {t:"A new election is required by law whenever the party with the most seats is left out of the new government", why:"No such rule exists in parliamentary systems generally."}]},
   {id:"e2u18-q42", lesson:"e2u18-l7", level:3, q:"Hana says minority governments are always weak and fall quickly. What does research on them suggest?", options:[
     {t:"She is right: minority governments never last a full term, because the opposition always unites against them", why:"Many minority governments last a full term."},
     {t:"Minority governments are illegal in most democracies", why:"They are legal and common in parliamentary democracies."},
     {t:"Minority governments only exist in presidential systems", why:"They belong to parliamentary systems. They are common in Denmark, Sweden, Norway and Canada."},
     {t:"Strøm (1990) found they are often a deliberate choice and not always weak or short-lived", ok:true, why:"Right. Parties outside the cabinet can keep influence over policy, and many such governments survive."}]},
   /* ---- Lesson 8 (e2u18-l8) ---- */
   {id:"e2u18-q43", lesson:"e2u18-l8", level:1, q:"What does “bicameral” mean?", options:[
     {t:"A legislature with two chambers", ok:true, why:"Correct. In December 2026, the IPU listed 82 bicameral national parliaments."},
     {t:"A legislature elected every two years", why:"The term is about the number of chambers, not the length of terms."},
     {t:"A system with two main parties", why:"That is a two-party system (Unit 15)."},
     {t:"A government formed by two parties", why:"That is a two-party coalition."}]},
   {id:"e2u18-q44", lesson:"e2u18-l8", level:1, q:"What is legislative oversight?", options:[
     {t:"The legislature writing the constitution", why:"Oversight is about watching the executive, not writing constitutions."},
     {t:"The courts reviewing laws to check that they agree with the constitution, and striking down those that don’t", why:"That is judicial review."},
     {t:"The president signing bills", why:"That is assent or signature."},
     {t:"The legislature checking what the executive does, through questions, committees and hearings", ok:true, why:"Right. Oversight makes the government explain its decisions."}]},
   {id:"e2u18-q45", lesson:"e2u18-l8", level:2, q:"At which stage of a bill does a small group of members usually study it line by line and propose changes?", options:[
     {t:"First reading", why:"First reading is the formal introduction, usually without debate."},
     {t:"Committee stage", ok:true, why:"Correct. Committees do the detailed work, often hearing experts."},
     {t:"Assent", why:"Assent is the final formal approval by the head of state."},
     {t:"Second reading", why:"Second reading is a debate on the bill’s main ideas, by the whole chamber."}]},
   {id:"e2u18-q46", lesson:"e2u18-l8", level:2, q:"Which second chamber is made up of delegates of regional governments?", options:[
     {t:"Germany’s Bundesrat", ok:true, why:"Right. Members of the state (Land) governments sit in the Bundesrat."},
     {t:"Brazil’s Senate", why:"Brazil’s senators are directly elected by voters, three per state."},
     {t:"Canada’s Senate", why:"Canadian senators are appointed on the prime minister’s advice."},
     {t:"France’s Senate", why:"French senators are elected by an electoral college made up mostly of local council members."}]},
   {id:"e2u18-q47", lesson:"e2u18-l8", level:3, q:"A small island country of 100,000 people is writing a constitution. One adviser proposes two chambers; another proposes one. Which argument best supports one chamber here?", options:[
     {t:"A second chamber is needed to represent federal regions", why:"A small unitary island country has no federal regions to represent."},
     {t:"One chamber is required by international law for any state with fewer than a million people", why:"No such law exists."},
     {t:"One chamber is simpler and cheaper, and voters can see clearly who is responsible", ok:true, why:"Correct. These are standard arguments for unicameralism, and many small countries use one chamber."},
     {t:"Two chambers always make worse laws", why:"A second chamber can catch mistakes. The point is that the benefits may be smaller here."}]},
   {id:"e2u18-q48", lesson:"e2u18-l8", level:3, q:"Kenji reads that his country’s parliament passes 95% of the government’s bills without changes. He concludes that parliament has no power. What is the best reply?", options:[
     {t:"He is right: a legislature that doesn’t change the government’s bills has no real role left in the political system", why:"Legislatures also watch the government, approve budgets and speak for voters. In parliamentary systems, they can remove governments."},
     {t:"Passing bills unchanged proves the courts are in control", why:"Courts are not involved in passing bills."},
     {t:"It proves the country is an autocracy", why:"Strong party discipline in democracies also produces this pattern."},
     {t:"Party discipline often explains it. Parliament may still matter through oversight, budgets and confidence votes", ok:true, why:"Right. OpenStax calls this the decline of legislative influence, but oversight and confidence remain real powers."}]},
   /* ---- Lesson 9 (e2u18-l9) ---- */
   {id:"e2u18-q49", lesson:"e2u18-l9", level:1, q:"What is the civil service?", options:[
     {t:"The elected members of the legislature, who serve until the next election and then may be replaced", why:"Legislators are elected; civil servants are hired."},
     {t:"The permanent staff in ministries and agencies who carry out the government’s decisions", ok:true, why:"Correct. Most stay in their jobs when governments change."},
     {t:"The country’s armed forces", why:"The armed forces are separate from the civil service."},
     {t:"The cabinet", why:"The cabinet is part of the political executive."}]},
   {id:"e2u18-q50", lesson:"e2u18-l9", level:1, q:"What does a merit system for public officials mean?", options:[
     {t:"Officials are chosen by the ruling party, which rewards its loyal members with public jobs after each election win", why:"That is patronage, the opposite of merit."},
     {t:"Officials are elected by voters", why:"Most officials are hired, not elected."},
     {t:"Officials are hired and promoted for ability, often by open exams. They can’t be fired for their politics", ok:true, why:"Right. China’s exams, the Northcote–Trevelyan Report and the Pendleton Act are milestones."},
     {t:"Officials serve only one year", why:"Merit systems usually offer long careers."}]},
   {id:"e2u18-q51", lesson:"e2u18-l9", level:2, q:"In a parliamentary system, a ministry makes a serious mistake. Who must answer to parliament for it?", options:[
     {t:"The minister in charge of the ministry", ok:true, why:"Correct. The elected minister answers for the ministry, while civil servants stay politically neutral in public."},
     {t:"The head of state", why:"The head of state is mostly ceremonial and not responsible for ministries."},
     {t:"The most junior official involved", why:"Ministerial responsibility puts the duty on the minister."},
     {t:"Nobody, because civil servants are not elected", why:"Accountability runs through the minister and other tools such as audit and ombudsmen."}]},
   {id:"e2u18-q52", lesson:"e2u18-l9", level:2, q:"What did India’s 73rd and 74th constitutional Amendments (1992) do?", options:[
     {t:"They made India a federal state for the first time", why:"India was already federal. These amendments dealt with local government."},
     {t:"They abolished local councils", why:"They did the opposite: they strengthened them."},
     {t:"They created India’s Union Public Service Commission to hire national officials through open and competitive exams", why:"The UPSC was set up under the 1950 constitution."},
     {t:"They gave elected village and town councils a place in the constitution, with one-third of seats kept for women", ok:true, why:"Right. They protected local government in the constitution."}]},
   {id:"e2u18-q53", lesson:"e2u18-l9", level:3, q:"After an election, a new government in Country U wants to replace 4,000 senior officials with its own supporters, saying the old officials will resist its policies. Which response gives both sides of the debate?", options:[
     {t:"The plan is always illegal everywhere", why:"Rules differ by country. Some systems allow many political appointments."},
     {t:"Appointees may follow voters’ choices more closely, but they may have less expertise and be open to patronage", ok:true, why:"Correct. This is the trade-off between political control and a neutral, expert civil service."},
     {t:"There is no downside, because elected leaders should control everything", why:"Critics point to lost expertise and patronage."},
     {t:"There is no upside, because officials never resist new policies", why:"Supporters of appointees argue that career officials can sometimes resist change."}]},
   {id:"e2u18-q54", lesson:"e2u18-l9", level:3, q:"A city lets residents vote in neighborhood meetings on how to spend part of the city’s budget. Which idea from the lesson does this follow, and where did it start?", options:[
     {t:"New Public Management, which began in Porto Alegre", why:"New Public Management was a 1980s–90s reform of civil services in countries such as New Zealand."},
     {t:"Ministerial responsibility, which began in India", why:"Ministerial responsibility is about ministers answering to parliament."},
     {t:"Participatory budgeting, which Porto Alegre in Brazil began in 1989", ok:true, why:"Right. Many cities have since tried versions of it, with mixed results."},
     {t:"Patronage, which began in China", why:"Patronage means giving jobs to supporters. China is known for the opposite: merit exams."}]},
   /* ---- Lesson 10 (e2u18-l10) ---- */
   {id:"e2u18-q55", lesson:"e2u18-l10", level:1, q:"What is a political regime?", options:[
     {t:"The people who hold office right now, such as the current president, prime minister and cabinet ministers", why:"That is the government."},
     {t:"The basic rules and practices that decide who holds power, how they get it and how they are limited", ok:true, why:"Correct. Governments change inside a regime; a regime change alters the rules themselves."},
     {t:"The territory and population of a country", why:"Those are features of the state."},
     {t:"The ruling party’s program", why:"A party program is a set of policies, not the rules of the political system."}]},
   {id:"e2u18-q56", lesson:"e2u18-l10", level:1, q:"What does a liberal democracy add to an electoral democracy?", options:[
     {t:"More frequent elections, held every two years instead of every four or five, so leaders face voters more often", why:"Frequency of elections is not the difference."},
     {t:"A single dominant party", why:"A single dominant party is not a feature of liberal democracy."},
     {t:"Strong protection of rights, equality before the law, and courts and a legislature that limit the executive", ok:true, why:"Right. Free elections are the base; liberal democracy adds rule of law and constraints."},
     {t:"An elected head of state", why:"Many liberal democracies have monarchs as heads of state."}]},
   {id:"e2u18-q57", lesson:"e2u18-l10", level:2, q:"Which description fits competitive authoritarianism, as Levitsky and Way describe it?", options:[
     {t:"No elections are held at all", why:"That is a closed autocracy."},
     {t:"Free and fair elections with strong courts", why:"That is a liberal democracy."},
     {t:"A military council rules openly, bans all political parties and postpones elections with no new date set", why:"That is a military regime without real elections."},
     {t:"Real elections in which the opposition can sometimes win, but rulers abuse the state to tilt the field", ok:true, why:"Correct. The competition is real but unfair."}]},
   {id:"e2u18-q58", lesson:"e2u18-l10", level:2, q:"Barbara Geddes sorted autocracies by their main group of rulers. In which kind do institutions depend mostly on one leader’s personal choices?", options:[
     {t:"Personalist regime", ok:true, why:"Right. Power is concentrated in one leader and a small circle."},
     {t:"Military regime", why:"In military regimes, a group of officers holds power."},
     {t:"Single-party regime", why:"In single-party regimes, a party organization holds power."},
     {t:"Electoral democracy", why:"That is a democracy, not an autocracy."}]},
   {id:"e2u18-q59", lesson:"e2u18-l10", level:3, q:"Oluwaseun reads that Country N “held elections, so it is a democracy”. The same article says the election commission is run by the president’s relatives and opposition rallies were banned. Which conclusion fits the lesson best?", options:[
     {t:"Country N is a liberal democracy", why:"Without free and fair elections, it is not even an electoral democracy."},
     {t:"Country N is a closed autocracy", why:"It does hold multiparty elections, so it is not closed."},
     {t:"Country N looks like an electoral autocracy: elections are held, but not under free and fair conditions", ok:true, why:"Correct. Captured referees and banned rallies show elections without democracy."},
     {t:"There is no way to say anything without a democracy index", why:"Indices help, but the lesson’s questions already point to a likely answer."}]},
   {id:"e2u18-q60", lesson:"e2u18-l10", level:3, q:"Ana says: “Hybrid regimes are always moving toward democracy.” Which reply is best supported?", options:[
     {t:"True: every hybrid regime eventually becomes a democracy", why:"Many hybrid regimes have lasted for decades or become more autocratic."},
     {t:"Hybrid regimes can stay in the middle for a long time, or move in either direction", ok:true, why:"Right. Hybrid is not a waiting room; it can be stable."},
     {t:"Hybrid regimes always become military regimes", why:"There is no such rule."},
     {t:"Hybrid regimes don’t exist; each country is either free or not free", why:"Political scientists use hybrid categories because many cases fall between."}]},
   /* ---- Lesson 11 (e2u18-l11) ---- */
   {id:"e2u18-q61", lesson:"e2u18-l11", level:1, q:"According to Huntington, when and where did the third wave of democratization begin?", options:[
     {t:"In 1945, in Germany", why:"The years after the Second World War belong to Huntington’s second wave."},
     {t:"In 1989, in Eastern Europe", why:"Eastern Europe’s transitions were part of the third wave, but it began earlier."},
     {t:"In 1974, with Portugal’s revolution", ok:true, why:"Correct. Huntington dated the third wave from April 1974 in Portugal."},
     {t:"In 1828, in the United States", why:"Huntington used 1828 as the start of the first wave."}]},
   {id:"e2u18-q62", lesson:"e2u18-l11", level:1, q:"How does Freedom House build a country’s total score in *Freedom in the World*?", options:[
     {t:"Political rights (0–40) plus civil liberties (0–60), for a total out of 100", ok:true, why:"Right. Each of 25 indicators is scored 0 to 4."},
     {t:"An average of five categories on a 0–10 scale", why:"That describes the EIU Democracy Index."},
     {t:"A statistical model of answers from more than 4,000 experts, on a 0–1 scale", why:"That describes V-Dem."},
     {t:"A public vote in each country", why:"Freedom House uses analysts and expert advisers, not a public vote."}]},
   {id:"e2u18-q63", lesson:"e2u18-l11", level:2, q:"How does democratic backsliding most often happen today, according to Bermeo (2016)?", options:[
     {t:"Mostly through sudden military coups", why:"Coups still happen, but Bermeo found slow, legal steps more common today."},
     {t:"Through elected leaders weakening courts, media and election rules step by step, often legally", ok:true, why:"Correct. This is executive aggrandizement."},
     {t:"Through foreign invasion", why:"Backsliding is about changes inside a regime."},
     {t:"Through voters choosing, in a national referendum, to abolish future elections and keep the current leader", why:"This is very rare. Most backsliding is gradual."}]},
   {id:"e2u18-q64", lesson:"e2u18-l11", level:2, q:"The EIU gives a country an overall score of 6.00. Which category does it fall into?", options:[
     {t:"Full democracy", why:"Full democracy needs a score above 8."},
     {t:"Flawed democracy", why:"Flawed democracy needs a score above 6. A score of exactly 6.00 is not above 6."},
     {t:"Hybrid regime", ok:true, why:"Right. Hybrid regimes score above 4 and up to 6, so 6.00 is the top of the hybrid band."},
     {t:"Authoritarian regime", why:"Authoritarian regimes score 4 or below."}]},
   {id:"e2u18-q65", lesson:"e2u18-l11", level:3, q:"Fatima reads two explanations of one country’s transition. One stresses a deal between reformers in the ruling party and moderate opposition leaders. The other stresses months of mass street protests. What is the best conclusion?", options:[
     {t:"Only one can be right, so she should choose the more recent source", why:"Newer is not always more accurate, and the two can both be partly right."},
     {t:"Both are known causes: elite deals and pressure from below. Many transitions combine several causes", ok:true, why:"Correct. O’Donnell and Schmitter stressed pacts; protest from below mattered in cases like the Philippines and South Korea."},
     {t:"Neither matters, because only a country’s level of wealth explains whether and when it becomes a democracy", why:"Wealth helps democracies survive, but it does not explain all transitions."},
     {t:"Transitions are random, so explanations are useless", why:"Political scientists find patterns, even if no single cause explains every case."}]},
   {id:"e2u18-q66", lesson:"e2u18-l11", level:3, q:"A headline says: “Country Z falls from 55th to 58th in the democracy rankings. Democracy in crisis!” What is the most careful response?", options:[
     {t:"Accept it: any fall in rank shows a crisis", why:"A small change in rank can come from other countries’ scores or from uncertainty."},
     {t:"Check which index and year it describes, ask if the change is bigger than the uncertainty, and compare another index", ok:true, why:"Right. Ranks hide details; small moves may not be meaningful."},
     {t:"Reject it: democracy indices are always wrong", why:"Indices are useful when read carefully. They are not always wrong."},
     {t:"Look only at the newest edition of the best-known index, because it replaces all older editions and every rival measure", why:"Different indices measure different things. Comparing them is more informative."}]},
   /* ---- Lesson 12 (e2u18-l12) ---- */
   {id:"e2u18-q67", lesson:"e2u18-l12", level:1, q:"Political scientists compare countries to explain why outcomes differ. What is this method called?", options:[
     {t:"The comparative method", ok:true, why:"Correct. Comparative politics uses it to explain why institutions and results differ."},
     {t:"Judicial review", why:"Judicial review is the courts’ power to check laws against the constitution."},
     {t:"Devolution", why:"Devolution is the transfer of powers to regions."},
     {t:"Entrenchment", why:"Entrenchment protects a constitution from easy change."}]},
   {id:"e2u18-q68", lesson:"e2u18-l12", level:1, q:"Which unit of the Social Science Primers looks next at how votes become seats and why party systems differ?", options:[
     {t:"Unit 13, “What politics is”", why:"Unit 13 came before this unit and covered power, authority and ideas."},
     {t:"Unit 15, “Elections, parties and public opinion”", ok:true, why:"Right. It explains electoral systems, parties and public opinion."},
     {t:"Unit 16, “Rights, courts and the rule of law”", why:"Unit 16 covers rights and courts, not elections."},
     {t:"Unit 5, on International Relations", why:"Units 5–8 cover International Relations, not elections."}]},
   {id:"e2u18-q69", lesson:"e2u18-l12", level:2, q:"Country O is parliamentary, unitary and has one chamber, and one party holds 65% of the seats. Amendment needs three-fifths of the chamber. What follows?", options:[
     {t:"The governing party cannot pass ordinary laws without first finding coalition partners", why:"With 65% of seats it has a clear majority for ordinary laws."},
     {t:"The governing party could amend the constitution without other parties’ votes", ok:true, why:"Correct. 65% is more than three-fifths (60%), so it meets the threshold alone."},
     {t:"Regional governments can block constitutional changes", why:"In a unitary state with this rule, regions have no veto."},
     {t:"The head of government has a fixed term and cannot be removed", why:"In a parliamentary system the government needs confidence and can be removed."}]},
   {id:"e2u18-q70", lesson:"e2u18-l12", level:2, q:"Why might two countries with almost identical constitutions work very differently?", options:[
     {t:"Because constitutions have no effect at all", why:"Rules shape what is possible, even if they don’t decide everything."},
     {t:"Because one must have a hidden second constitution", why:"There is no need for a hidden text. Practice explains it."},
     {t:"Because practice depends on party systems, courts, leaders, history and citizens, as well as the text", ok:true, why:"Right. Paper and practice can differ, as Lesson 1 showed."},
     {t:"Because identical constitutions are illegal under international law, so one country must have changed its text", why:"No law forbids identical constitutions. Countries often borrow from each other’s constitutions."}]},
   {id:"e2u18-q71", lesson:"e2u18-l12", level:3, q:"Mei compares Country A (federal, two equal chambers, coalition government) with Country B (unitary, one chamber, single-party majority). A new law is needed urgently. What is the most reasonable prediction?", options:[
     {t:"Country A will pass it faster because it has more institutions", why:"More institutions usually mean more steps and more bargaining."},
     {t:"Both will pass it at the same speed, because institutions don’t affect how fast laws can be passed", why:"Institutions affect how many actors must agree."},
     {t:"Country B can usually pass it faster, but with fewer checks; Country A needs more actors to agree", ok:true, why:"Correct. Concentrated power is faster; spread power is slower but harder to abuse."},
     {t:"Country B cannot pass laws without its regions’ approval", why:"In a unitary state with one chamber, regions have no such veto."}]},
   {id:"e2u18-q72", lesson:"e2u18-l12", level:3, q:"Kofi writes a report comparing two real countries and ends: “Therefore Country X is the best-governed country in its region.” What is the main problem?", options:[
     {t:"He used the comparative method", why:"Using the comparative method is good practice."},
     {t:"He described each country’s institutions in too much detail, which makes a short comparative report hard to read", why:"Detail is helpful in a comparison."},
     {t:"He compared countries from the same region", why:"Comparing within a region can be useful."},
     {t:"Comparison explains how institutions work; it can’t alone show which is best, because each design has trade-offs", ok:true, why:"Right. A neutral comparison describes and explains rather than ranks."}]}
  ]
});

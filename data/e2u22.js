/* Social Science Primers · International Relations Unit 22 · Theories as lenses (redone Dec 2026: 11 lessons, one idea each) */
ICA.addUnit({
  id:"e2u22", track:"e2", n:22, title:"Theories as lenses", icon:"🔍",
  blurb:"Eleven lessons on the main theories of International Relations (IR) and how to use them. Start with what a theory is and two test cases: the 1962 missile crisis and the treaty that protects the ozone layer. Then meet realism, liberalism, constructivism, the English School, Marxist, feminist, postcolonial and poststructural lenses, and Global IR. Each lens is tried on both cases, with its strongest critiques. You sort examples, read small tables, work out shares and write short answers along the way.",
  goals:[
    "Explain what an IR theory is, its working parts, and the difference between explaining, understanding and judging",
    "Use realist ideas (self-help, the security dilemma, the balance of power) and say where realism struggles",
    "Use liberal ideas such as trade ties, institutions and the democratic peace, and weigh the evidence for them",
    "Explain how constructivists and the English School put ideas, identities, norms and shared rules at the center",
    "Describe the critical lenses (Marxist, feminist, postcolonial, poststructural), race in world politics and Global IR, with care",
    "Read one event through several lenses without declaring a single winner"
  ],
  read:[
    {book:"eirt", where:"Introduction “Getting Started with International Relations Theory” and Part One, Chapters 1–10 (Realism to “Towards a Global IR?”)", note:"Companion reading for going further. Each chapter is short, and most include a real-world case study; read each one after the matching lesson."},
    {book:"eir", where:"Chapter 4 “International Relations Theory” (Dana Gold and Stephen McGlinchey)", note:"A brisk one-chapter tour of the same ground: good as a review at the end of the unit."},
    {book:"ospol", where:"Chapter 14 “International Relations”, sections 14.5 “The Realist Worldview”, 14.6 “The Liberal and Social Worldview” and 14.7 “Critical Worldviews”", note:"The gentlest of the three books. It is written for US students and uses US examples; the lessons add cases from other regions."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Why theory? ===================== */
  {id:"e2u22-l1", title:"Why theory? Lenses and maps", minutes:85,
   hook:{q:"In October 1962 the world came close to nuclear war over Soviet missiles in Cuba. In the United States this is called the Cuban Missile Crisis. What was it usually called in the Soviet Union?", options:["The Missile Gap","The October Crisis","The Caribbean Crisis","The Thirteen Days"], answer:2, reveal:"**The Caribbean Crisis.** In Cuba it is usually called the **October Crisis**. Each name puts a different thing at the center: the missiles, the region, or the month a small country lived through. Theories do the same with every event. This lesson shows what a theory is, and the next one sets up this crisis as a test case for every lens."},
   goals:[
     "Explain what an IR theory is, and why leaving things out can be a strength",
     "Name the three working parts of a theory: assumptions, a mechanism and expectations",
     "Tell explaining, understanding and judging (normative) claims apart",
     "Name the main families of IR theory and the question each one asks first"
   ],
   learn:[
    {h:"Glasses for looking at the world", body:[
      {lead:"Everyone who talks about world politics is already using a theory, even if they never use the word."},
      "Imagine three friends watching the same news story: two countries have signed a trade deal. One says, “They only signed because it makes them stronger.” Another says, “Trade ties make war less likely.” The third asks, “Who gets the factory jobs, and who loses them?” They saw the same facts. They noticed different things because they were looking through different **lenses**.",
      "An [[ir-theory|IR theory]] is a lens like that, made careful and open. IR is short for International Relations, the study of world politics. A theory says which actors matter most, what drives them, and how the pieces fit. Then you can explain patterns and check the explanation against evidence. The word builds on the general idea of a [[theory]] from Unit 1.",
      "The political scientist Stephen Walt wrote a well-known article in 1998, “International Relations: One World, Many Theories”. The world is one; the ways of making sense of it are many. Learning them does not mean choosing a team. It means owning several pairs of glasses and knowing what each pair shows well and what it blurs.",
      {key:"A theory is a deliberate way of looking. It tells you where to point your attention, and it can be checked against what happens."},
      {h:"Your turn 1"},
      "Two neighboring countries agree to build a shared port. Read the three comments below. In your notes app, write what each one notices first: **power and threats**, **rules and cooperation**, or **who wins and loses money**. The answers are at the start of the next part.",
      {ol:[
        "“The port lets both navies use the harbor. Watch which one gets more ships there.”",
        "“A joint port authority will meet every month. Disputes now have a place to be settled.”",
        "“The building contracts went to two large foreign firms. Local dock workers lost their jobs.”"
      ]}
     ]},
    {h:"A theory is a map, not the territory", body:[
      "**Answer to Your turn 1.** (1) Power and threats: it asks who gains military strength. (2) Rules and cooperation: it notices a shared body that settles disputes. (3) Who wins and loses money: it follows the contracts and the jobs. Later lessons give these lenses their names.",
      "Think of a city’s metro map. It leaves out almost everything: streets, parks, real distances, the shape of the river. That is exactly why it is useful. If it showed every lamp post, you could never find your train. A street map of the same city is useful for a different job.",
      "IR theories simplify in the same way. Realism, for example, leaves out most of what happens inside countries and looks at power between them. Critics say this leaves out too much. Realists reply that a map with everything on it is no map at all. Both sides agree on the real question: **is this map good for the journey you are making?**",
      "Every theory has three working parts:",
      {list:[
        "**Assumptions**: starting points it takes as given (for example, “states want to survive”).",
        "**A mechanism**: the chain of cause and effect it proposes (fear leads to arming, and arming leads to more fear).",
        "**Expectations**: what we should see in the world if the theory is right. They let evidence count for or against it."
      ]},
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u22-l1-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="30" y="10" width="280" height="54" rx="8" stroke-width="2"/><text x="170" y="33" text-anchor="middle">Assumptions</text><text class="s" x="170" y="52" text-anchor="middle">“States want to survive”</text><path class="d-ink" d="M170 66 L170 88" stroke-width="2" marker-end="url(#e2u22-l1-a)"/><rect class="d-gold" x="30" y="90" width="280" height="54" rx="8" stroke-width="2"/><text x="170" y="113" text-anchor="middle">Mechanism</text><text class="s" x="170" y="132" text-anchor="middle">fear → arming → more fear</text><path class="d-ink" d="M170 146 L170 168" stroke-width="2" marker-end="url(#e2u22-l1-a)"/><rect class="d-sage" x="30" y="170" width="280" height="54" rx="8" stroke-width="2"/><text x="170" y="193" text-anchor="middle">Expectations</text><text class="s" x="170" y="212" text-anchor="middle">what we should see if it is right</text><path class="d-ink" d="M170 226 L170 248" stroke-width="2" marker-end="url(#e2u22-l1-a)"/><rect class="d-rose" x="30" y="250" width="280" height="40" rx="8" stroke-width="2"/><text x="170" y="275" text-anchor="middle">Check against evidence</text><path class="d-ink" d="M312 270 L330 270 L330 37 L313 37" fill="none" stroke-width="2" marker-end="url(#e2u22-l1-a)"/></svg>', alt:"Four boxes stacked top to bottom: assumptions, mechanism, expectations, check against evidence. An arrow loops from the evidence box back up to the assumptions box.", cap:"The working parts of a theory. When evidence does not fit, scholars revise the theory, limit what it claims, or look for a better one."},
      "A good theory explains a lot with a little. It fits the evidence across many cases, and it tells you what would prove it wrong. Kenneth Waltz, whom you will meet in Lesson 3, stressed one more limit. A theory of the whole system explains broad, repeated patterns, such as why powerful states keep balancing one another. It does not try to predict what one government will do next Tuesday.",
      {h:"Your turn 2"},
      "Here is a small invented theory, in mixed-up order. In your notes, label each sentence **assumption**, **mechanism** or **expectation**. The answer is at the start of the next part.",
      {ol:[
        "So we should see fewer wars between countries that trade a lot with each other.",
        "Governments want to stay in power.",
        "A war with a big trading partner hurts the economy, and voters punish governments for a bad economy."
      ]}
     ]},
    {h:"Explaining, understanding and judging", body:[
      "**Answer to Your turn 2.** (1) Expectation: it says what we should see, so data on trade and wars can test it. (2) Assumption: a starting point taken as given. (3) Mechanism: the chain from war to a weak economy to angry voters.",
      "IR theories do different jobs, and mixing them up causes many arguments. Three jobs matter most:",
      {table:[
        ["Job","The question","Example"],
        ["Explaining","What caused this?","Why did the crisis end without war?"],
        ["Understanding","What did it mean to the people involved?","How did Cuban leaders see the missiles?"],
        ["Judging (normative)","What should happen?","Was it right to risk nuclear war?"]
      ]},
      "**Explaining** looks for causes and patterns, much like the natural sciences. Theories that do this are sometimes called [[empirical-theory|empirical theories]], and the approach is often called positivist (see [[positivism]]). **Understanding** tries to rebuild meanings from the inside: what leaders believed, feared and took for granted.",
      "**Judging** is [[normative-theory|normative theory]]: arguments about what is just or right. Examples are when war can be justified, or what rich countries owe poor ones. Normative claims are not “unscientific opinions”. People can argue them carefully, with reasons and consistency. But evidence alone cannot settle them.",
      {tip:"A quick test for any sentence about world politics: does it say what **is** (explaining), what something **means** (understanding) or what **ought** to be (judging)? Many news articles mix all three in one paragraph."},
      {h:"Your turn 3"},
      "These sentences come from one invented news article about a border dispute. In your notes, write **is**, **means** or **ought** for each. The answers are at the start of the next part.",
      {ol:[
        "“Both armies moved troops closer to the border after the election.”",
        "“For villagers on both sides, the old bridge is a symbol of shared history.”",
        "“The two governments should hand the dispute to an international court.”",
        "“Border clashes usually rise when food prices rise.”"
      ]}
     ]},
    {h:"The families of IR theory", body:[
      "**Answer to Your turn 3.** (1) Is: it reports what happened. (2) Means: it describes what the bridge means to people. (3) Ought: “should” marks a judgment. (4) Is: it claims a pattern that data could check.",
      "IR theories come in families, sometimes called [[paradigm|paradigms]] or “isms”. Each family asks one question before any other. Here is the whole map of this unit, in two parts. First, the families in Lessons 3–8:",
      {table:[
        ["Family","First question","Lesson"],
        ["Realism","Who has power, and who fears whom?","3–4"],
        ["Liberalism","How can trade, rules and institutions reduce conflict?","5–6"],
        ["Constructivism","What do ideas, identities and norms make possible?","7"],
        ["English School","What shared rules make states a society?","8"]
      ]},
      "Then the critical lenses and Global IR, in Lessons 9–11:",
      {table:[
        ["Family","First question","Lesson"],
        ["Marxist","Who gains from the world economy?","9"],
        ["Feminist","Where are the women, and how does gender shape power?","9"],
        ["Postcolonial","What did empire leave behind, and whose voice is missing?","10"],
        ["Poststructural","How do words and stories make some actions seem normal?","10"],
        ["Global IR","How do ideas from every region change the field?","11"]
      ]}
     ]},
    {h:"Two cautions about the families", body:[
      {warn:"Words differ between textbooks. “Liberalism” in IR is a theory of world politics. It is not the same thing as a party called “liberal” in any one country. And “neoliberal” in IR means something different from “neoliberal” economic policy. The lessons point out these traps when they come up."},
      "The families also disagree about **what kind of knowledge** IR can have. Realism and liberalism mostly aim to explain. Constructivism is in the middle. Many critical approaches doubt that a neutral, outside view of politics is possible at all. In their view, the observer is always standing somewhere."
     ]},
    {h:"Theories are not ideologies", body:[
      "One more confusion is common. A theory is not the same as a political ideology. An ideology is a program for action, such as a party’s plan for the country. A theory tries to explain or understand.",
      "So being a realist scholar does not mean you favor war. Many realists have argued **against** wars they thought were reckless. And being a liberal theorist says nothing about how you vote. People of any political view can find a theory useful.",
      "A useful habit for any lens is to ask three questions: **What does it explain well? What does it leave out? Whose point of view does it start from?** You will use them in every lesson of this unit.",
      {key:"Theories are tools for seeing. Using one well means knowing what it shows and what it hides."}
     ]},
    {h:"Key terms", body:[
      {terms:["ir-theory","theory","empirical-theory","normative-theory","positivism","paradigm"]}
     ]}
   ],
   try:[
    {id:"e2u22-l1-x1", after:1, type:"mcq", q:"Ana says: “Realism is useless, because it ignores elections, religion, culture and the economy inside countries.” Which reply best fits how theories work?", options:[
      {t:"Leaving things out is what makes a theory useful, like a metro map.", ok:true, why:"Right. The real test is whether realism explains the patterns it claims to explain. Every theory simplifies. The fair question is whether the simplification works for its purpose, which is also how realism’s critics argue against it."},
      {t:"Realism doesn’t ignore anything; it includes every factor in world politics.", why:"It deliberately focuses on power and security between states. That is a choice, and its critics are right that it leaves things out."},
      {t:"Ana is right: a good theory must include every factor that could possibly matter.", why:"A theory that included everything would be as complicated as the world itself and would explain nothing. Good theories explain a lot with a little."},
      {t:"Theories can’t be judged at all, so it makes no difference what realism leaves out.", why:"Theories can be judged: by how well their expectations fit the evidence, how much they explain and what they miss."}
    ]},
    {id:"e2u22-l1-x7", after:1, type:"explain", q:"A classmate says, ‘Realism ignores most of what happens inside countries, so it’s a bad theory.’ Use the map analogy to explain why simplifying can be a strength. Then explain what makes a theory good, apart from being simple.", size:"4–5 sentences", model:"A theory is like a metro map. It leaves out almost everything, such as streets and real distances. That is exactly why it helps you find your route. Realism deliberately sets aside what happens inside countries. It focuses on power and security between them. That isn’t a flaw in itself. A theory states its assumptions, a mechanism and expectations, so it can be tested against what happens. A good theory explains a lot with a little. It fits the evidence across many cases and says what would prove it wrong. The fair question is whether its simplification hides something that matters for the question asked.", points:["Uses the map analogy: leaving things out makes a map useful", "Explains that simplifying focuses attention", "Mentions that a theory can be tested through its expectations", "Gives a test of a good theory, such as fitting many cases or saying what would prove it wrong"]},
    {id:"e2u22-l1-x8", after:1, type:"mcq", q:"Invented theory: “Leaders fear looking weak at home. So after an attack, they hit back hard. So we should see stronger responses in the months before an election.” Which sentence could evidence check most directly?", options:[
      {t:"“We should see stronger responses in the months before an election.”", ok:true, why:"Right. This is the expectation. You could collect cases and compare responses before and after elections. If there is no difference, the theory is in trouble."},
      {t:"“Leaders fear looking weak at home.”", why:"This is the assumption, the starting point. It is hard to observe fear directly, which is why theories state expectations that can be seen."},
      {t:"“So after an attack, they hit back hard.”", why:"This is part of the mechanism, the chain of cause and effect. The expectation turns it into something you can count and compare."},
      {t:"None of them: theories can’t be checked against evidence.", why:"Theories state expectations exactly so that evidence can count for or against them."}
    ]},
    {id:"e2u22-l1-x2", after:2, type:"sort", q:"Is each sentence mainly explaining (what caused something), understanding (what it meant to those involved) or judging (what ought to be)?", buckets:["Explaining","Understanding","Judging"], items:[
      {t:"Rising fear of a neighbor’s army makes states more likely to form alliances.", b:0, why:"It proposes a cause (fear) and an effect (alliances) that could be checked across many cases."},
      {t:"Rich countries have a duty to help poor countries cope with climate change.", b:2, why:"“Have a duty” is an ought-claim. Reasons can support it, but evidence alone cannot settle it."},
      {t:"For many Cubans, the 1962 crisis meant living under the threat of invasion.", b:1, why:"It rebuilds how the event looked and felt from the inside, to the people who lived it."},
      {t:"Leaders should never threaten to use nuclear weapons.", b:2, why:"“Should never” is a normative judgment about right conduct."},
      {t:"Heavy trade between two states makes war between them less likely.", b:0, why:"It is a claim about a cause (trade) and an effect (less war), which researchers can test with data."},
      {t:"To officials in 1962, backing down *meant* weakness, and they believed it would damage their country’s standing.", b:1, why:"It describes the meanings and beliefs that shaped choices, the core of understanding."}
    ]},
    {id:"e2u22-l1-x3", after:3, type:"match", q:"Match each family of IR theory to the question it asks first.", pairs:[
      ["Realism","Who has power, and who fears whom?","Realists start from power and survival in a world without a government above states."],
      ["Liberalism","How can trade, rules and institutions make cooperation easier?","Liberals start from the possibility of cooperation and progress."],
      ["Constructivism","What do shared ideas and identities make possible?","Constructivists start from meanings: friend or enemy, normal or unthinkable."],
      ["Feminist IR","Where are the women, and how does gender shape power?","Feminist scholars start by asking whose lives and work the usual story leaves out."],
      ["Postcolonialism","What did empire leave behind, and whose voice is missing?","Postcolonial scholars start from the legacies of colonial rule."]
    ]}
   ],
   apply:{intro:"Practice noticing lenses in the world around you. You need only a news source you already use and your notes.", tasks:[
     {t:"Find the lens in a news story", how:["Pick one news article or broadcast about relations between two or more countries.","Copy one or two sentences that explain why something happened.","Ask: does it stress power and threats, cooperation and rules, ideas and identity, money and inequality, or someone’s missing voice?","Mark each sentence **is**, **means** or **ought**."], write:"The story… The key sentences… The lens it seems to use… Is / means / ought…"},
     {t:"Draw your own map", how:["Think of a place you know well: your street, workplace or school.","Imagine two maps of it for two different jobs (for example, a fire-safety map and a map for a new visitor).","List what each map would leave out, and why that is fine for its job.","Write one sentence on what this suggests about IR theories."], write:"Map 1 is for… it leaves out… Map 2 is for… it leaves out… What this says about theories…"}
   ], proof:"Notes naming the lens used in one real news story, with each key sentence marked is, means or ought, and two imagined maps with what each leaves out."},
   read:[
    {book:"eirt", where:"Introduction “Getting Started with International Relations Theory” (Stephen McGlinchey, Rosie Walters and Dana Gold)", note:"Read it after this lesson: it explains why theory matters and how the rest of the book is organized."},
    {book:"ospol", where:"Chapter 14, section 14.5 “The Realist Worldview”, opening paragraphs", note:"Its first paragraphs explain how theories and “worldviews” help us understand state decisions."}
   ]
  },
  /* ===================== LESSON 2 · Two test cases ===================== */
  {id:"e2u22-l6", title:"Two test cases, and using lenses well", minutes:85,
   hook:{q:"In 1985 British scientists reported a deep hole that opened each spring in the ozone layer over Antarctica. How long did governments take to agree on a treaty to cut the chemicals that caused it?", options:["About two years","About ten years","About twenty-five years","They never agreed one"], answer:0, reveal:"**About two years.** The Montreal Protocol was agreed in September 1987. Today every country in the world is a party to it. In this unit it is the second test case, next to the 1962 missile crisis. One case is about war and fear; the other is about cooperation on a slow, invisible danger. A good lens should have something to say about both."},
   goals:[
     "Outline the 1962 missile crisis and the ozone treaty, the two cases this unit uses",
     "Read a timeline and work out the years between events",
     "Describe the “great debates” story of the field and why historians question it",
     "Avoid four common mistakes when using theories"
   ],
   learn:[
    {h:"Case 1: thirteen days in October 1962", body:[
      {lead:"To compare lenses fairly, you need cases that every lens has to face. This unit uses two."},
      "The first is the crisis of October 1962. It is a well-documented event of the {{cold-war|Cold War}}, the long rivalry between the United States and the Soviet Union after 1945.",
      "The background: Cuba’s 1959 revolution brought Fidel Castro to power, and relations with the United States broke down. In April 1961, Cuban exiles trained and backed by the CIA landed at the Bay of Pigs and were defeated. In 1962 the Soviet Union, led by Nikita Khrushchev, secretly began to put nuclear-armed missiles in Cuba. Cuba is about 150 km from Florida. The United States already had nuclear missiles in Turkey, on the Soviet Union’s southern border.",
      {fig:'<svg viewBox="0 0 340 392"><path class="d-soft" d="M30 26 L30 316" stroke-width="3"/><circle class="d-lup" cx="30" cy="30" r="8" stroke-width="2"/><text x="50" y="35">Oct 14</text><text class="s" x="50" y="52">A US spy plane photographs</text><text class="s" x="50" y="67">missile sites in Cuba</text><circle class="d-lup" cx="30" cy="86" r="8" stroke-width="2"/><text x="50" y="91">Oct 16</text><text class="s" x="50" y="108">Kennedy is told; his advisers</text><text class="s" x="50" y="123">(the “ExComm”) start meeting</text><circle class="d-gold" cx="30" cy="142" r="8" stroke-width="2"/><text x="50" y="147">Oct 22</text><text class="s" x="50" y="164">Kennedy announces a naval</text><text class="s" x="50" y="179">“quarantine” of Cuba</text><circle class="d-gold" cx="30" cy="198" r="8" stroke-width="2"/><text x="50" y="203">Oct 24</text><text class="s" x="50" y="220">Quarantine begins; UN leader</text><text class="s" x="50" y="235">U Thant appeals to both sides</text><circle class="d-rose" cx="30" cy="254" r="8" stroke-width="2"/><text x="50" y="259">Oct 27</text><text class="s" x="50" y="276">A US spy plane is shot down</text><text class="s" x="50" y="291">over Cuba; secret talks</text><circle class="d-sage" cx="30" cy="310" r="8" stroke-width="2"/><text x="50" y="315">Oct 28</text><text class="s" x="50" y="332">Khrushchev says the missiles</text><text class="s" x="50" y="347">will be removed</text><text class="s" x="170" y="372" text-anchor="middle">Secretly, the US also agreed to remove</text><text class="s" x="170" y="387" text-anchor="middle">its missiles from Turkey (done in 1963).</text></svg>', alt:"A vertical timeline of October 1962. On October 14, a US spy plane photographs missile sites in Cuba. On October 16, Kennedy is told and his advisers start meeting. On October 22, Kennedy announces a naval quarantine. On October 24, the quarantine begins and UN leader U Thant appeals to both sides. On October 27, a US spy plane is shot down over Cuba and secret talks continue. On October 28, Khrushchev says the missiles will be removed. A note says the US secretly agreed to remove its missiles from Turkey. That was done in 1963.", cap:"The crisis in six dates. Historians still debate why Soviet leaders sent the missiles: to protect Cuba from invasion, to make up for the US lead in long-range missiles, to answer the missiles in Turkey, or all three."},
      "The crisis ended when Khrushchev announced on October 28 that the missiles would be removed. In return, the US publicly promised not to invade Cuba. It also promised in private to withdraw its missiles from Turkey. Afterwards the two sides set up a direct communication link (the “hotline”, 1963) and signed the Partial Test Ban Treaty (1963).",
      {h:"Your turn 1"},
      "Read the timeline and the paragraph above again. In your notes, make two short lists: **what the Soviet Union gave** and **what the United States gave** in the deal. Mark which promise was secret. The answer is at the start of the next part."
     ]},
    {h:"Case 2: a hole in the sky", body:[
      "**Answer to Your turn 1.** The Soviet Union gave: it removed its missiles from Cuba. The United States gave: a public promise not to invade Cuba, and a **secret** promise to remove its missiles from Turkey (done in 1963).",
      "The second case is slower and quieter. High above the Earth, about 15 to 35 km up, is the **ozone layer**: a thin layer of a gas called ozone. It blocks most of the sun’s harmful ultraviolet light, which can cause skin cancer and damage crops.",
      "In 1974 two chemists, Mario Molina and F. Sherwood Rowland, warned of a danger. Chemicals called **CFCs** (chlorofluorocarbons) could destroy ozone. CFCs were used in fridges, air conditioners, spray cans and foam. They were cheap and safe to handle, so industry made them in huge amounts.",
      "In 1985 scientists of the British Antarctic Survey reported a deep fall in ozone over Antarctica each spring: the “ozone hole”. Governments had already signed a general agreement in Vienna that year. In September 1987 they agreed on the [[montreal-protocol|Montreal Protocol]], which set dates to cut CFCs and later to end them.",
      {fig:'<svg viewBox="0 0 340 384"><path class="d-soft" d="M30 26 L30 352" stroke-width="3"/><circle class="d-lup" cx="30" cy="30" r="8" stroke-width="2"/><text x="50" y="35">1974</text><text class="s" x="50" y="52">Molina and Rowland warn that</text><text class="s" x="50" y="67">CFCs can destroy ozone</text><circle class="d-rose" cx="30" cy="86" r="8" stroke-width="2"/><text x="50" y="91">1985</text><text class="s" x="50" y="108">The “ozone hole” over Antarctica</text><text class="s" x="50" y="123">is reported; Vienna Convention</text><circle class="d-gold" cx="30" cy="142" r="8" stroke-width="2"/><text x="50" y="147">1987</text><text class="s" x="50" y="164">Montreal Protocol agreed:</text><text class="s" x="50" y="179">dates to cut CFCs</text><circle class="d-gold" cx="30" cy="198" r="8" stroke-width="2"/><text x="50" y="203">1990</text><text class="s" x="50" y="220">A fund to help developing</text><text class="s" x="50" y="235">countries pay to switch</text><circle class="d-sage" cx="30" cy="254" r="8" stroke-width="2"/><text x="50" y="259">2009</text><text class="s" x="50" y="276">Every country in the world</text><text class="s" x="50" y="291">is now a party</text><circle class="d-sage" cx="30" cy="310" r="8" stroke-width="2"/><text x="50" y="315">2016</text><text class="s" x="50" y="332">Kigali Amendment adds gases</text><text class="s" x="50" y="347">that warm the climate</text><text class="s" x="170" y="376" text-anchor="middle">Expected recovery over Antarctica: about 2066</text></svg>', alt:"A vertical timeline. In 1974, Molina and Rowland warn that CFCs can destroy ozone. In 1985, the ozone hole over Antarctica is reported, and the Vienna Convention is signed. In 1987, the Montreal Protocol is agreed, with dates to cut CFCs. In 1990, a fund is agreed to help developing countries pay to switch. By 2009, every country in the world is a party. In 2016, the Kigali Amendment adds gases that warm the climate. A note says the expected recovery over Antarctica is about 2066.", cap:"The ozone treaty in six dates. Molina, Rowland and Paul Crutzen shared the 1995 Nobel Prize in Chemistry for this research."},
      "Two features made the deal work for poorer countries. Developing countries got **ten extra years** to meet each deadline. And in 1990 the parties agreed to create a fund that pays for factories in those countries to switch to safer chemicals. In 2009 the Protocol and the Vienna agreement behind it became the first treaties in UN history that every country had joined.",
      "Has it worked? A UN-backed scientific assessment published in January 2023 found that nearly 99% of the banned chemicals had been phased out. It expected the ozone layer to return to its 1980 state by about 2040 over most of the world, about 2045 over the Arctic and about 2066 over Antarctica. The next big assessment is due at the end of 2026.",
      {h:"Your turn 2"},
      "Use the timeline. In your notes, work out two numbers: (a) the years from the first warning to the treaty; (b) the years from the treaty to the expected recovery over Antarctica. Then write one sentence on what the second number tells you about this kind of problem. The answer is at the start of the next part."
     ]},
    {h:"Why these two cases?", body:[
      "**Answer to Your turn 2.** (a) 1987 − 1974 = **13 years**. (b) 2066 − 1987 = **79 years**. The harm lasts far longer than the decision. CFCs stay in the air for decades, so a problem like this needs cooperation that lasts across many governments and generations.",
      "The two cases are very different, and that is the point. A lens that works well for one may struggle with the other.",
      {table:[
        ["","October 1962","The ozone treaty"],
        ["The danger","Nuclear war, within days","Slow harm to health and crops, over decades"],
        ["Main actors","Two superpowers and their leaders","Governments, scientists, firms and UN bodies"],
        ["How it ended","A bargain made under threat","A treaty that grew stronger over time"],
        ["Who else was involved","Cuba, Turkey, the UN","Almost every country, rich and poor"]
      ]},
      "Each theory lesson ends by asking what its lens sees in both cases, and what it misses. Keep your notes from this lesson: you will come back to them."
     ]},
    {h:"How the field tells its own story", body:[
      "IR textbooks often tell the history of the field as a series of **great debates**. The usual version goes like this:",
      {ol:[
        "**First debate (1930s–1940s): “idealists” against realists.** After 1919, many scholars hoped the League of Nations and international law could end war. (The field’s founding is covered in Unit 21.) The Second World War seemed to prove them wrong. Realists such as E. H. Carr (*The Twenty Years’ Crisis*, 1939) and Hans Morgenthau took over.",
        "**Second debate (1950s–1960s):** “traditional” scholars used history, law and philosophy. They argued against “behavioralists”, who wanted measurement and statistics.",
        "**Inter-paradigm debate (1970s–1980s):** realists, liberals and Marxists argued about which picture of the world was best.",
        "**A later debate (from the late 1980s):** positivists aim to explain from the outside. Post-positivists question whether that is possible."
      ]},
      "It is a handy outline, but historians of the field warn against taking it literally. In a 1998 article, “The Myth of the ‘First Great Debate’”, Peter Wilson argued that the 1930s scholars later called “idealists” never formed a single school. He also argued that their critics mostly gave them that label. Others note that the story starts in Britain and the United States and leaves out thinkers elsewhere. Lesson 11 comes back to this point.",
      {key:"Treat the great debates as a rough sketch drawn by the winners of each round, not as a full history of ideas about world politics."}
     ]},
    {h:"Using lenses well", body:[
      "Four misunderstandings trip up most beginners:",
      {list:[
        "**“Theories are just opinions.”** No. A theory states its assumptions and its expectations so that others can test it. An opinion does not have to.",
        "**“One case that doesn’t fit proves a theory wrong.”** Theories in IR describe tendencies, not iron laws. One odd case is a puzzle; many odd cases are a problem.",
        "**“There must be one right theory.”** Most scholars use more than one. Rudra Sil and Peter Katzenstein (2010) called combining ideas from several theories [[analytic-eclecticism|analytic eclecticism]].",
        "**“Every lens fits every case equally.”** Some lenses are strongest on war, others on cooperation or inequality. Part of the skill is matching the lens to the question."
      ]},
      {h:"Your turn 3"},
      "Write 3–5 sentences in your notes comparing the two cases. Use this checklist: (1) name the main danger in each case; (2) say who the main actors were in each; (3) say how fast each one unfolded; (4) say which case you expect to be harder for a theory that looks only at military power, and why. A model answer is at the start of the next part."
     ]},
    {h:"What each lesson will ask", body:[
      "**Answer to Your turn 3 (a model).** In 1962 the danger was nuclear war within days, while the ozone case was about slow damage over decades. The 1962 crisis was decided mostly by two superpowers and their leaders. The ozone treaty involved almost every government, plus scientists, firms and UN bodies. One case unfolded in thirteen days; the other has lasted more than fifty years. A theory that looks only at military power should find the ozone case harder, because no army or missile decided it.",
      "From here on, each lesson asks the same questions of both cases:",
      {table:[
        ["Lesson","Lens","A question for both cases"],
        ["3–4","Realism","Who gained or lost power?"],
        ["5–6","Liberalism","Which channels and rules helped?"],
        ["7","Constructivism","What did the weapons or chemicals mean?"],
        ["8","English School","Which shared rules held?"],
        ["9","Marxist and feminist","Who gained, who decided, who paid?"],
        ["10","Postcolonial and poststructural","Whose voice was missing, and which words did the work?"],
        ["11","Global IR","Who else shaped the outcome?"]
      ]}
     ]},
    {h:"Key terms", body:[
      {key:"Two very different cases test every lens. A strong lens explains a lot in both, and is honest about what it misses."},
      {terms:["analytic-eclecticism","montreal-protocol"]}
     ]}
   ],
   try:[
    {id:"e2u22-l1-x5", after:0, type:"order", q:"Put these events of the 1962 crisis in the order they happened.", items:[
      {t:"A US spy plane photographs missile sites in Cuba.", why:"October 14: the photographs started the crisis for the US government."},
      {t:"President Kennedy announces a naval “quarantine” of Cuba.", why:"October 22, after almost a week of secret meetings with his advisers."},
      {t:"The quarantine begins, and the UN’s acting Secretary-General, U Thant, appeals to both sides.", why:"October 24, as Soviet ships approached the quarantine line."},
      {t:"A US spy plane is shot down over Cuba.", why:"October 27, often seen as the most dangerous day of the crisis."},
      {t:"Khrushchev announces that the missiles will be removed.", why:"October 28: the public end of the crisis."},
      {t:"The two governments set up a direct “hotline” link.", why:"This came in 1963, as a lesson from the crisis. During the crisis, messages had taken hours to arrive."}
    ]},
    {id:"e2u22-l6-x1", after:1, type:"order", q:"Put these steps of the ozone story in the order they happened.", items:[
      {t:"Two chemists warn that CFCs can destroy ozone.", why:"1974: Molina and Rowland’s warning came more than ten years before the treaty."},
      {t:"Scientists report a deep “ozone hole” over Antarctica each spring.", why:"1985: the British Antarctic Survey’s report made the danger visible."},
      {t:"Governments agree on the Montreal Protocol, with dates to cut CFCs.", why:"September 1987, about two years after the hole was reported."},
      {t:"The parties agree to create a fund that helps developing countries switch.", why:"1990: the fund helped bring poorer countries into the treaty."},
      {t:"The Protocol becomes one of the first UN treaties that every country has joined.", why:"2009: universal membership came more than twenty years after the treaty."}
    ]},
    {id:"e2u22-l6-x2", after:2, type:"mcq", q:"Why is the ozone treaty a useful second case next to the 1962 crisis?", options:[
      {t:"It is about lasting cooperation on a slow danger, so it tests lenses built mainly for war.", ok:true, why:"Right. The 1962 crisis is about fear and threats over days. The ozone case is about cooperation over decades. A lens that explains only one of them has a clear limit."},
      {t:"It was another crisis between the same two superpowers.", why:"It wasn’t a superpower crisis. Almost every country took part, along with scientists and firms."},
      {t:"It shows that environmental problems are always solved quickly.", why:"Thirteen years passed between the first warning and the treaty, and recovery will take decades. Many other environmental problems have been much harder."},
      {t:"It has no political side, so no theory applies to it.", why:"Governments, firms and poorer countries bargained hard over it. Every lens in this unit has something to say about it."}
    ]},
    {id:"e2u22-l1-x4", after:3, type:"spot", q:"A student wrote this summary of the great debates. Tap the claims that are wrong or overstated.", ask:"wrong or overstated", parts:[
      "The field’s history is often told as a series of debates. ",
      {t:"In the first, realists such as E. H. Carr criticized hopes that law and the League could end war.", flag:false, why:"Fine. Carr’s *The Twenty Years’ Crisis* (1939) is the classic realist attack on those hopes."},
      " ",
      {t:"The “idealists” were a tightly organized school who all called themselves idealists.", flag:true, why:"Historians such as Peter Wilson (1998) argue the opposite: they were a varied group, and their critics mostly gave them the label."},
      " ",
      {t:"A second debate set history and philosophy against measurement and statistics.", flag:false, why:"Fine. That is the usual description of the traditionalist–behavioralist debate."},
      " ",
      {t:"These debates are a complete history of all thinking about world politics.", flag:true, why:"The story starts in Britain and the United States and leaves out much older and non-Western thought. It is a sketch, not a full history."},
      " ",
      {t:"Realism won the last debate, so the other theories have been disproved.", flag:true, why:"No theory has been disproved in that way. All the families are still used and argued over today."}
    ]},
    {id:"e2u22-l1-x6", after:4, type:"mcq", q:"Kenji reads that one democracy once went to war with another and says: “So the theory that democracies don’t fight each other is dead.” What is the best response?", options:[
      {t:"One case is a puzzle; the test is the pattern across many cases.", ok:true, why:"Right. IR theories describe strong tendencies, so one unusual case is worth studying but doesn’t settle things. Scholars examine the case (was it really a war? were both really democracies?) and weigh it against the whole record. Lesson 6 does exactly this."},
      {t:"He is right: any single exception proves a theory wrong completely and forever.", why:"That standard would sink almost every theory in the social sciences, which describe tendencies rather than iron laws."},
      {t:"Exceptions don’t matter at all; a theory can never be wrong.", why:"A theory that no evidence could ever count against would not be a theory. Many exceptions would be a serious problem."},
      {t:"He should pick another theory he likes better instead.", why:"Liking a theory isn’t a test. The question is what the evidence shows."}
    ]}
   ],
   apply:{intro:"Get to know the two cases a little better, using free public sources.", tasks:[
     {t:"One event, several names", how:["Choose a well-known historical event that has different names in different countries or languages. The 1962 crisis is one. An encyclopedia will give you others.","Write down each name and what it puts at the center.","Note what each name might lead a reader to notice or overlook."], write:"The event… Name 1 and what it stresses… Name 2… What I noticed…"},
     {t:"Find the ozone treaty’s own story", how:["Open the official site of the ozone treaty’s office at the UN (ozone.unep.org), or another official page about the Montreal Protocol.","Find one fact that is not in this lesson, such as which chemicals it covers or when the last big assessment came out.","Write it down with the page name and the date you read it."], write:"The fact… The page… The date I read it…"}
   ], proof:"Notes on one event with several names, and one dated fact about the ozone treaty from an official page."},
   read:[
    {book:"eir", where:"Chapter 4 “International Relations Theory” (Dana Gold and Stephen McGlinchey)", note:"A quick tour of all the main theories; useful now for the big picture and again at the end of the unit."}
   ]
  },
  /* ===================== LESSON 3 · Realism ===================== */
  {id:"e2u22-l2", title:"Realism: power, fear and survival", minutes:85,
   hook:{q:"Thucydides, an Athenian historian, wrote nearly 2,500 years ago about the long war between Athens and Sparta. He named what he saw as its truest cause. What was it?", options:["A quarrel over a stolen temple treasure","The growth of Athens’ power and the fear it caused in Sparta","A trade ban that ruined Sparta’s farmers","A dispute between the two cities’ priests"], answer:1, reveal:"**The growth of Athens’ power and the fear it caused in Sparta.** Thucydides separated the immediate quarrels from that deeper cause. Realists have claimed him as an ancestor ever since, because power and fear are where their lens begins. This lesson shows the realist starting points and its two main schools."},
   goals:[
     "Explain anarchy and self-help, and the four realist starting points",
     "Describe classical realism (Morgenthau): human nature, the national interest and prudence",
     "Describe neorealism (Waltz): the structure of the system and polarity",
     "Tell the two schools apart in a short argument"
   ],
   learn:[
    {h:"A neighborhood with no police", body:[
      {lead:"Picture a neighborhood with no police, no courts and no one to call if a neighbor breaks into your house."},
      "Most neighbors may be decent. But you can never be sure, and if you guess wrong, the cost could be terrible. So you put stronger locks on your doors and perhaps team up with the family next door. You keep an eye on the person who has just bought a large dog. You are not evil. You are being careful in a place where no one else will protect you.",
      "That is the realist picture of world politics. Unit 21 introduced [[anarchy]]: the lack of any government above states (see {{anarchy-ir}}). Anarchy does not mean chaos. It means each state must rely on itself in the end. Realists call this [[self-help]]. They draw four conclusions from it:",
      {list:[
        "**States are the main actors**, because they hold most of the organized force.",
        "**Survival comes first.** A state that is conquered cannot pursue any other goal.",
        "**[[power|Power]] is the currency**, above all military power and the wealth that pays for it.",
        "**Trust is scarce.** You cannot know for certain what another government intends, today or in ten years."
      ]},
      "[[realism|Realism]] is a family of theories that share these starting points. Its members disagree about **why** states seek power: because of human nature, or because of the anarchic system itself.",
      {h:"Your turn 1"},
      "An invented defense minister says three things. In your notes, write which of the four realist starting points each one shows best. The answers are at the start of the next part.",
      {ol:[
        "“Our neighbor is friendly today. Who knows who will rule there in ten years?”",
        "“If we lose our independence, nothing else we want will matter.”",
        "“Our economy pays for our navy. A strong economy is part of our defense.”"
      ]}
     ]},
    {h:"Ancestors that realists claim", body:[
      "**Answer to Your turn 1.** (1) Trust is scarce: you can’t know future intentions. (2) Survival comes first. (3) Power is the currency, including the wealth that pays for military power.",
      "Realists like to trace their lens back a long way. These thinkers did not call themselves realists. Later scholars **claimed them as ancestors**, and each claim is debated:",
      {list:[
        "**Thucydides** (5th century BCE), *History of the Peloponnesian War*. He named the war’s truest cause: the growth of Athens’ power and the fear it caused in Sparta. In the Melian Dialogue, Athenian envoys tell the small island of Melos that “the strong do what they can and the weak suffer what they must” (in a well-known translation). But Thucydides also shows Athens’ pride leading to disaster, so many classicists think he may be warning against this attitude.",
        "**The Arthashastra** is a book on statecraft (how to run a state). Tradition credits it to Kautilya, an adviser at India’s Maurya court in the 4th century BCE. Many scholars think the text was put together over later centuries. Its “circle of states” advises a ruler that a neighboring kingdom is a likely enemy and the kingdom beyond it a likely friend.",
        "**Niccolò Machiavelli**, *The Prince* (written 1513). He wrote about rulers who must sometimes act against ordinary morality to keep the state safe.",
        "**Thomas Hobbes**, *Leviathan* (1651). He described life without a government as a war of all against all, “solitary, poor, nasty, brutish, and short”."
      ]}
     ]},
    {h:"Classical realism: human nature and prudence", body:[
      "**[[classical-realism|Classical realism]]** took shape in the 20th century. Its central figure was {{hans-morgenthau|Hans Morgenthau}}, a German-born Jewish legal scholar. He left Europe as the Nazis rose and settled in the United States. His *Politics Among Nations* (1948) became the field’s best-known textbook.",
      "From its second edition (1954), the book opens with six “principles of political realism”. One is that politics, like society in general, follows laws rooted in human nature. Another is that leaders think and act in terms of “interest defined as power”.",
      "Morgenthau used the [[national-interest|national interest]] as a guide. Leaders should pursue their country’s real interests with care. They should not go on crusades to remake the world in their own image. He wrote that **prudence**, weighing the results of actions, is the highest virtue in politics.",
      "This was not a call for ruthless policy. Morgenthau was an early and outspoken critic of the US war in Vietnam. In his view, it served no vital US interest. E. H. Carr, a British historian and diplomat, made a similar case in *The Twenty Years’ Crisis* (1939). Hopes for peace through law alone, he wrote, had ignored the realities of power.",
      {h:"Your turn 2"},
      "An invented president wants to invade a distant country to spread her country’s political system there. Write 3–4 sentences in your notes giving Morgenthau’s likely advice. Checklist: (1) use the words “national interest”; (2) mention prudence; (3) say why he would be wary of a crusade. A model answer is at the start of the next part."
     ]},
    {h:"Neorealism: it’s the structure", body:[
      "**Answer to Your turn 2 (a model).** Morgenthau would ask first whether the invasion serves the national interest, such as the country’s security. Prudence means weighing the likely costs, risks and results before acting. A crusade to spread a political system mixes ideals with interests. In his view, that leads to wars without limits and to failure, as he argued about Vietnam.",
      "In 1979 the American scholar {{kenneth-waltz|Kenneth Waltz}} published *Theory of International Politics* and changed the conversation. Twenty years earlier, in *Man, the State, and War* (1959), he had sorted explanations of war into three “images”. They are human nature, the type of state, and the international system (Unit 21’s [[levels-of-analysis|levels of analysis]]). His new theory, called **[[neorealism]]** or **structural realism**, looks at the third.",
      "Waltz argued that you don’t need to assume people are hungry for power. The **structure** of the system pushes states into similar behavior, whatever their leaders are like. He defined that structure by three things:",
      {ol:[
        "**The ordering principle**: anarchy (no one is in charge).",
        "**The character of the units**: in anarchy, every state must handle its own security. So states end up doing broadly similar jobs.",
        "**The distribution of capabilities**: how power is spread across the [[great-power|great powers]]."
      ]},
      "That third element is **[[polarity]]**. A world with two dominant powers is [[bipolarity|bipolar]], as in the Cold War. With several, it is [[multipolarity|multipolar]]. Waltz argued that bipolarity was more stable. Two superpowers watching each other leave less room for mistakes. Critics noted that his theory had not foreseen the peaceful end of that bipolar world.",
      {fig:'<svg viewBox="0 0 340 260"><text x="170" y="20" text-anchor="middle">Bipolar</text><circle class="d-rose" cx="100" cy="72" r="36" stroke-width="2"/><circle class="d-lup" cx="240" cy="72" r="36" stroke-width="2"/><text x="100" y="77" text-anchor="middle">A</text><text x="240" y="77" text-anchor="middle">B</text><text class="s" x="170" y="128" text-anchor="middle">two powers far ahead of the rest</text><text x="170" y="160" text-anchor="middle">Multipolar</text><circle class="d-rose" cx="55" cy="200" r="22" stroke-width="2"/><circle class="d-lup" cx="135" cy="200" r="22" stroke-width="2"/><circle class="d-gold" cx="205" cy="200" r="22" stroke-width="2"/><circle class="d-sage" cx="280" cy="200" r="22" stroke-width="2"/><text x="55" y="205" text-anchor="middle">A</text><text x="135" y="205" text-anchor="middle">B</text><text x="205" y="205" text-anchor="middle">C</text><text x="280" y="205" text-anchor="middle">D</text><text class="s" x="170" y="246" text-anchor="middle">several great powers of similar size</text></svg>', alt:"Two pictures. Bipolar: two large circles, A and B, far ahead of the rest. Multipolar: four smaller circles of similar size, A to D.", cap:"Polarity: how power is spread among the great powers. Waltz argued that the bipolar picture was the more stable one."}
     ]},
    {h:"Polarity in numbers", body:[
      {h:"Your turn 3"},
      "Here are invented shares of military spending among the great powers in three systems:",
      {table:[
        ["System","Shares of great-power military spending"],
        ["System 1","45%, 40%, 8%, 7%"],
        ["System 2","27%, 25%, 24%, 24%"],
        ["System 3","Power X spends 300; the other three spend 120, 100 and 80"]
      ]},
      "In your notes, decide which system is **bipolar** and which is **multipolar**. Then work out Power X’s share in System 3: it spends 300 out of a total of 600. The answers are at the start of the next part.",
      {lab:"practice", t:"Your turn 3: one share (practice sheet)"},
      "Tap **Clear the sheet** (tap it again if it asks). Then tap A1, type `=300/600` in the bar and tap **Enter**. Expected: **0.5**. To show it as a percentage, tap A1 and set **Show as** to **Percent** (if you can’t see **Show as**, scroll down). Use your browser’s Back button to return."
     ]},
    {h:"Classical or structural? Telling them apart", body:[
      "**Answer to Your turn 3.** System 1 is **bipolar**: two powers (45% and 40%) are far ahead of the rest. System 2 is **multipolar**: four powers of similar size. In System 3, Power X’s share is 300 ÷ 600 = **0.5, or 50%**. One power with half of all great-power spending, and no near rival, is close to what scholars call a unipolar system.",
      "The two schools of realism agree on anarchy and power. They disagree about where the pressure comes from:",
      {table:[
        ["","Classical realism","Neorealism"],
        ["Key figure","Morgenthau (1948)","Waltz (1979)"],
        ["Root cause","Human nature","The anarchic structure"],
        ["Main level","Individual and state","System"],
        ["Focus","Statecraft, prudence, the national interest","Patterns across the whole system"]
      ]}
     ]},
    {h:"A quick test, and two common mistakes", body:[
      "A quick test: if an argument talks about leaders’ wisdom, character or the drive for power, it sounds classical. If it says “whoever is in charge, states in this position will act the same way”, it sounds structural.",
      "Two common mistakes are worth avoiding. Realism does **not** say states are always at war. It says war is always possible, so states prepare for it. And realists do not praise war. Morgenthau and Waltz both argued against wars they saw as reckless.",
      {key:"Realism starts from anarchy: no one is in charge, so states must look after their own survival. Classical realists find the cause in human nature; neorealists find it in the structure of the system."}
     ]},
    {h:"Key terms", body:[
      {terms:["realism","self-help","classical-realism","national-interest","neorealism","polarity"]}
     ]}
   ],
   try:[
    {id:"e2u22-l2-x1", after:0, type:"mcq", q:"Two neighboring countries have been at peace for decades. Each still keeps an army and watches the other’s military spending closely. What would a realist say this shows?", options:[
      {t:"Under anarchy, even peaceful states must prepare for the worst.", ok:true, why:"Right. No one guarantees a state’s survival: that is self-help. Realists say watchfulness follows from the structure of the system, not from hostility. Peace and preparation can go together."},
      {t:"The two countries must secretly be planning to attack each other.", why:"Realism doesn’t claim that. Preparing for the worst is prudent even when no attack is planned."},
      {t:"There must be a world government that requires them to keep armies.", why:"There is no world government; that absence (anarchy) is the realist starting point."},
      {t:"Armies are kept only for national pride and play no role in security.", why:"Pride can matter, but realists explain armies mainly by security under anarchy."}
    ]},
    {id:"e2u22-l2-x9", after:1, type:"match", q:"Match each thinker or text that realists claim as an ancestor to the idea linked with it.", pairs:[
      ["Thucydides","The strong do what they can and the weak suffer what they must","The Melian Dialogue, in his history of the war between Athens and Sparta."],
      ["The Arthashastra","A neighboring kingdom is a likely enemy; the one beyond it a likely friend","Its “circle of states” advice on statecraft."],
      ["Machiavelli","A ruler may have to act against ordinary morality to keep the state safe","*The Prince* (written 1513)."],
      ["Hobbes","Life without a government is a war of all against all","*Leviathan* (1651)."]
    ]},
    {id:"e2u22-l2-x10", after:2, type:"mcq", q:"A leader wants to send troops abroad to topple a government whose ideas she dislikes, though it threatens no vital interest. What would Morgenthau most likely say?", options:[
      {t:"Don’t: prudence means pursuing real interests, not crusades.", ok:true, why:"Right. Morgenthau warned against foreign policy as an ideological crusade. He used this kind of argument against the US war in Vietnam."},
      {t:"Go ahead: realists believe force is always the best tool.", why:"Realists see force as sometimes necessary, but Morgenthau valued prudence and opposed wars that served no vital interest."},
      {t:"It doesn’t matter, because the structure of the system decides everything.", why:"That sounds more like a crude reading of neorealism. Morgenthau, a classical realist, put great weight on leaders’ choices and prudence."},
      {t:"She should first ask the United Nations to become a world government.", why:"Morgenthau did not expect a world government. His advice was about prudence within anarchy."}
    ]},
    {id:"e2u22-l2-x11", after:3, type:"sort", q:"Invented systems. Is each one closer to bipolar or multipolar?", buckets:["Bipolar","Multipolar"], items:[
      {t:"Two great powers each spend about 40% of the great-power total; three smaller ones share the rest.", b:0, why:"Two powers far ahead of the others make a bipolar system."},
      {t:"Five great powers each spend between 17% and 23% of the total.", b:1, why:"Several great powers of similar size make a multipolar system."},
      {t:"Europe before 1914, with Britain, France, Germany, Russia and Austria-Hungary as great powers.", b:1, why:"Several great powers of broadly similar weight: the classic multipolar example."},
      {t:"The Cold War world, with the United States and the Soviet Union far ahead of all others.", b:0, why:"Waltz’s main example of a bipolar system."}
    ]},
    {id:"e2u22-l2-x2", after:6, type:"sort", q:"Does each claim sound more like classical realism or neorealism?", buckets:["Classical realism","Neorealism"], items:[
      {t:"States seek power because human beings have a drive for power.", b:0, why:"Rooting power politics in human nature is the classical realist move, as in Morgenthau."},
      {t:"Whatever their leaders are like, states in anarchy behave in similar ways.", b:1, why:"This is Waltz’s structural argument. The system, not personality, pushes states into similar behavior."},
      {t:"Wise leaders guide policy by the national interest and by prudence.", b:0, why:"Statecraft, prudence and the national interest are Morgenthau’s themes."},
      {t:"A world with two superpowers is more stable than one with several great powers.", b:1, why:"Waltz’s argument about polarity is a claim about how capabilities (power resources) are spread in the system."},
      {t:"To explain world politics, look at how power is distributed across the system.", b:1, why:"The distribution of capabilities is one of Waltz’s three elements of structure."},
      {t:"Leaders should not crusade to remake the world in their own image.", b:0, why:"Morgenthau warned against ideological crusades. He argued for a modest foreign policy based on interests."}
    ]}
   ],
   apply:{intro:"Try the realist starting points on the world around you. There are no right or wrong conclusions here, only clear reasoning.", tasks:[
     {t:"Realism in everyday life", how:["Think of a situation with no referee: a group of neighbors sharing a parking area, or stores competing on one street.","Describe how a realist would predict people behave there.","Note one way the prediction might be wrong, and why."], write:"The situation… What a realist would expect… Where that might be wrong…"},
     {t:"Classical or structural in the news", how:["Find a news analysis that explains why a country chose a foreign policy.","Copy the sentence that gives the main reason.","Decide whether it sounds more classical (leaders, character, prudence) or structural (the country’s position in the system), and say why."], write:"The article… The key sentence… Classical or structural, because…"}
   ], proof:"Notes with an everyday realist prediction and its limits. One news explanation marked classical or structural, with a reason."},
   read:[
    {book:"eirt", where:"Chapter 1 “Realism” (Sandrina Antunes and Isabel Camisão)", note:"Read it after Lessons 3 and 4: it adds the debate between realism’s branches and applies realism to the Islamic State group."},
    {book:"ospol", where:"Chapter 14, section 14.5 “The Realist Worldview”", note:"A gentle introduction to realism, game theory and polarity, with US examples."}
   ]
  },
  /* ===================== LESSON 4 · Security dilemma and balance of power ===================== */
  {id:"e2u22-l7", title:"The security dilemma and the balance of power", minutes:85,
   hook:{q:"In 1906 Britain launched HMS *Dreadnought*, a battleship far stronger than any before it. What happened to Britain’s lead over Germany’s navy?", options:["It grew so large that Germany gave up","It shrank, because older ships now counted for less and Germany built the new type too","Nothing changed, because Germany had no navy","Britain sold the design to Germany"], answer:1, reveal:"**It shrank.** Many historians argue that the new design made older battleships, where Britain had a big lead, count for much less. Germany began building the same type, and a costly race followed. Each side saw its own ships as defense and the other’s as a threat. This lesson is about that trap, the security dilemma, and about how states respond to a rising power."},
   goals:[
     "Trace the security dilemma step by step and recognize it in a case",
     "Say what can make the dilemma milder",
     "Tell balancing from bandwagoning, and defensive from offensive realism",
     "State realism’s main critiques, and use the realist lens on both test cases"
   ],
   learn:[
    {h:"The security dilemma", body:[
      {lead:"Go back to the neighborhood with no police. You buy a large dog for protection."},
      "Your neighbor sees a large dog and wonders whether you are planning something. So they buy two. Now you feel less safe than before. Neither of you wanted trouble.",
      "The [[security-dilemma|security dilemma]] (a term from John Herz in 1950) is this trap. Steps one state takes to make itself safer can make others feel less safe, so they respond. In the end **everyone is less secure**, even though no one wanted conflict.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u22-l2-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="8" y="20" width="148" height="60" rx="8" stroke-width="2"/><text x="82" y="45" text-anchor="middle">A arms for safety</text><text class="s" x="82" y="64" text-anchor="middle">ships, missiles, allies</text><rect class="d-gold" x="184" y="20" width="148" height="60" rx="8" stroke-width="2"/><text x="258" y="45" text-anchor="middle">B can’t read A</text><text class="s" x="258" y="64" text-anchor="middle">defense or attack?</text><rect class="d-rose" x="184" y="190" width="148" height="60" rx="8" stroke-width="2"/><text x="258" y="215" text-anchor="middle">B arms too</text><text class="s" x="258" y="234" text-anchor="middle">“just in case”</text><rect class="d-lup" x="8" y="190" width="148" height="60" rx="8" stroke-width="2"/><text x="82" y="215" text-anchor="middle">A feels less safe</text><text class="s" x="82" y="234" text-anchor="middle">and arms more</text><path class="d-ink" d="M158 50 L182 50" stroke-width="2" marker-end="url(#e2u22-l2-a)"/><path class="d-ink" d="M258 82 L258 188" stroke-width="2" marker-end="url(#e2u22-l2-a)"/><path class="d-ink" d="M182 220 L158 220" stroke-width="2" marker-end="url(#e2u22-l2-a)"/><path class="d-ink" d="M82 188 L82 82" stroke-width="2" marker-end="url(#e2u22-l2-a)"/><text x="170" y="130" text-anchor="middle">Both end up</text><text x="170" y="148" text-anchor="middle">less secure</text><text class="s" x="170" y="280" text-anchor="middle">No one has to want war for the spiral to turn.</text></svg>', alt:"Four boxes in a loop. A arms for safety. B cannot tell whether this is defense or attack. B arms too, just in case. A feels less safe and arms more, which leads back to the start. In the middle: both end up less secure.", cap:"The security dilemma spiral. The trap is uncertainty: weapons that defend can usually also attack."},
      {ex:"Before 1914, Britain’s security depended on its navy controlling the seas around it. Germany began building a large modern fleet in the 1890s and 1900s, partly for prestige and to strengthen its hand in diplomacy. British leaders read the fleet as a direct threat. After Britain launched HMS *Dreadnought* in 1906, both countries raced to build similar ships. Each step seemed defensive to the side taking it and dangerous to the other. Historians still debate how much the race added to the causes of the war of 1914. But it is the textbook example of the spiral.", label:"Example: the naval race"},
      {h:"Your turn 1"},
      "Invented case: Island State buys four fast patrol boats “to stop smugglers”. Its neighbor, Coast State, notices that the boats can also carry missiles. In your notes, write the next three steps of a possible spiral, one line each. The answer is at the start of the next part."
     ]},
    {h:"Making the dilemma milder", body:[
      "**Answer to Your turn 1 (a model).** (1) Coast State can’t tell whether the boats are for smugglers or for attack, so it buys patrol boats and coastal missiles “just in case”. (2) Island State sees those missiles as a new threat and buys more boats. (3) Both spend more and feel less safe than before, though neither planned an attack.",
      "Robert Jervis (1978) showed when the dilemma is milder. It eases when **defensive weapons can be told apart from offensive ones**, or when defense has the advantage. A wall along your own border is hard to use for an invasion. A fleet of long-range bombers is not.",
      "This is one reason arms-control talks often focus on which kinds of weapons are allowed. Openness helps too. Inspections, shared data and advance notice of military exercises make it easier to read the other side’s intentions. Unit 24 covers this topic under [[deterrence]] and [[arms-race|arms races]].",
      {h:"Your turn 2"},
      "In your notes, sort these invented purchases into **easier to read as defensive** and **harder to read**, with a reason for each. The answers are at the start of the next part.",
      {ol:[
        "Anti-aircraft guns fixed around the capital city",
        "Long-range missiles that can reach the neighbor’s cities",
        "Mines laid in a country’s own harbor entrance",
        "Landing ships that can carry tanks across the sea"
      ]}
     ]},
    {h:"Balancing and bandwagoning", body:[
      "**Answer to Your turn 2.** Easier to read as defensive: (1) the fixed guns and (3) the harbor mines, because they can’t easily move or reach another country. Harder to read: (2) the long-range missiles and (4) the landing ships, because they could be used to attack.",
      "If no one is in charge, what stops the strongest state from swallowing the rest? Realists answer: the [[balance-of-power|balance of power]]. When one state grows threatening, others **balance** against it. They build up their own strength (internal balancing) or form alliances (external balancing).",
      "The other choice is **[[bandwagoning]]**: joining the rising power instead, hoping to share in its success or avoid its anger. Stephen Walt studied alliances in *The Origins of Alliances* (1987). He found that states balance more often than they bandwagon.",
      "Walt also found that states balance against **threats**, not only against raw power. In his view, a threat has four parts: how much power a state has, how near it is, how much offensive capability it has, and how hostile its intentions seem.",
      {h:"Your turn 3"},
      "Invented case: Norland and Southland are equally strong. Norland is far away and friendly. Southland is next door, has just bought landing ships and calls its neighbor’s land “ours by history”. In your notes, write which one Walt expects the neighbor to balance against. Name the parts of threat that decide it. The answer is at the start of the next part."
     ]},
    {h:"How much power is enough?", body:[
      "**Answer to Your turn 3.** The neighbor should balance against **Southland**. Their power is equal, so power alone can’t decide. But Southland is near, has offensive capability (the landing ships) and shows hostile intentions (the claim to the neighbor’s land).",
      "Realists split over how much power states want:",
      {table:[
        ["","Defensive realism","Offensive realism"],
        ["Leading voice","Kenneth Waltz","John Mearsheimer"],
        ["States want","Enough power to be secure","As much power as they can get"],
        ["Expansion","Usually backfires: others balance","Sensible when it can succeed"],
        ["Key text","*Theory of International Politics* (1979)","*The Tragedy of Great Power Politics* (2001)"]
      ]},
      "Waltz argued that a state’s first concern is to keep its position in the system, not to gain as much power as possible. Grabbing too much makes others unite against it. Mearsheimer replied that you can never be sure of others’ intentions. So the safest position is to be the strongest power in your own region.",
      "Both care about [[relative-gains|relative gains]]: not only “do we gain?” but “do we gain **more than them**?” Lesson 6 shows why this makes cooperation harder.",
      {tip:"A third branch is **[[neoclassical-realism|neoclassical realism]]** (named by Gideon Rose in 1998). It keeps the system as the main driver but adds what happens inside states. Examples are leaders’ perceptions and how much money a government can raise from its society."}
     ]},
    {h:"Where realism struggles", body:[
      "Realism is powerful and still widely used, but its critics raise serious points:",
      {list:[
        "**It missed big changes.** The historian John Lewis Gaddis (1992) noted that none of the major theories, realism included, foresaw that the Cold War would end peacefully. A superpower let its alliance dissolve.",
        "**It underplays lasting cooperation.** Former enemies such as France and Germany built the European Union. Southeast Asian states with long-standing disputes built ASEAN. Liberals and constructivists argue that realism cannot fully explain such communities.",
        "**It leaves out what happens inside states**: elections, ideology, economic interests and government offices. Neoclassical realists answer by adding some of these back in.",
        "**It can be self-fulfilling.** If leaders assume everyone is a threat, they may act in ways that create the threats they feared.",
        "**Whose “realism”?** Feminist scholars such as J. Ann Tickner argue that its picture of independent, power-seeking actors reflects one masculine ideal. Postcolonial scholars note that it has little to say about empire, though empire shaped much of the world (Lessons 9 and 10)."
      ]},
      "Realists reply that they describe the world as it is, not as they would like it. Wars, arms races and great-power rivalry keep returning. On Western Europe, many realists point to the conditions under which its peace grew. A shared Soviet threat and a US-led alliance gave old rivals strong reasons to stick together."
     ]},
    {h:"Both cases through a realist lens", body:[
      "**October 1962.** A realist sees a struggle over the **balance of power**. In 1962 the United States had far more long-range nuclear missiles than the Soviet Union, and it had missiles in Turkey. Missiles in Cuba were a quick, cheap way for the Soviets to narrow that gap and protect an ally. For the United States, nuclear missiles about 150 km from its coast changed the balance in its own region. No great power accepts that lightly.",
      "The ending also looks realist. Two great powers, each able to destroy the other, made a bargain. The Soviet missiles left Cuba. The US promised not to invade and, in secret, agreed to remove its missiles from Turkey. Deterrence and hard interests, not trust, produced the deal.",
      "**The ozone treaty.** This is a harder case for realism, but realists still have something to say. The most powerful state, the United States, pushed hard for the treaty. Some scholars point out that the leading US maker of CFCs said in 1988 that it would stop making them. US firms were also developing replacement chemicals. So the deal cost the strongest players relatively little. And no country gained a military edge from it, so relative gains hardly mattered.",
      "**What the lens misses.** In 1962 it misses the mistakes and near-accidents. The spy plane shot down on October 27 was downed by Soviet forces in Cuba without a direct order from Moscow. It also misses Cuba’s own fears and goals. In the ozone case it struggles to explain why almost every government, weak and strong, kept to a treaty for decades with no threat of force behind it.",
      {key:"Realism’s strength is explaining recurring competition and danger. Its blind spots are change, lasting cooperation, ideas and the view from below."}
     ]},
    {h:"Key terms", body:[
      {terms:["security-dilemma","balance-of-power","bandwagoning","defensive-realism","offensive-realism","neoclassical-realism"]}
     ]}
   ],
   try:[
    {id:"e2u22-l2-x3", after:0, type:"order", q:"Put the steps of a security dilemma spiral in order.", items:[
      {t:"State A feels uncertain about its neighbors and builds up its forces for defense.", why:"The spiral starts with a step meant to increase safety."},
      {t:"State B sees the build-up but can’t tell whether it is for defense or attack.", why:"Uncertainty about intentions is the heart of the dilemma."},
      {t:"State B builds up its own forces, just in case.", why:"B’s response is also meant defensively."},
      {t:"State A sees B’s build-up as a new threat and arms further.", why:"The spiral turns again: each side reads the other’s defense as danger."},
      {t:"Both states spend more and feel less secure than when they started.", why:"The tragic outcome: no one wanted conflict, yet everyone is worse off."}
    ]},
    {id:"e2u22-l2-x8", after:1, type:"explain", q:"Two neighboring states, A and B, have no quarrel. State A buys new missiles purely for defense. Explain how the security dilemma could still leave both less safe, and one condition that makes the dilemma milder.", size:"3–5 sentences", model:"The security dilemma, John Herz’s term, is that steps one state takes to make itself safer can make others feel less safe. In an anarchy, B can’t be sure what A intends, today or in ten years, so the new missiles look like a possible threat. B arms in response; A then sees B arming and buys more. Neither wanted conflict, but both end up less secure and spending more. Robert Jervis showed the dilemma is milder when defensive weapons can be told apart from offensive ones, or when defense has the advantage.", points:["Defines the security dilemma", "Explains that B can’t be sure of A’s intentions", "Describes the spiral that leaves both less secure", "Gives a condition that makes it milder, such as telling defensive from offensive weapons"]},
    {id:"e2u22-l2-x5", after:2, type:"sort", q:"Invented example: a large state, Norland, is growing fast and stationing troops near its borders. Is each neighbor balancing or bandwagoning?", buckets:["Balancing","Bandwagoning"], items:[
      {t:"Eastmark doubles its defense budget and buys air-defense systems.", b:0, why:"Building up your own strength against a rising threat is internal balancing."},
      {t:"Southvale signs a military alliance with two other worried neighbors.", b:0, why:"Teaming up against the rising power is external balancing."},
      {t:"Westria joins Norland’s new alliance, hoping to share in its success.", b:1, why:"Siding with the rising power is bandwagoning."},
      {t:"Lakeland gives Norland military bases in return for a promise not to be attacked.", b:1, why:"Giving way to the threat to avoid its anger is a form of bandwagoning."},
      {t:"Rivermouth invites a distant great power to station forces on its soil to offset Norland.", b:0, why:"Bringing in an outside power to counter the threat is balancing."}
    ]},
    {id:"e2u22-l2-x4", after:3, type:"match", q:"Match each thinker to the idea most associated with them.", pairs:[
      ["Thucydides","A war caused by one power’s growth and the fear it created","His history of the Peloponnesian War is realism’s favorite ancient source."],
      ["Hans Morgenthau","Interest defined as power, pursued with prudence","*Politics Among Nations* (1948) is the classic of classical realism."],
      ["Kenneth Waltz","The structure of the system shapes how states behave","*Theory of International Politics* (1979) founded neorealism."],
      ["John Mearsheimer","Great powers seek as much power as they can get","*The Tragedy of Great Power Politics* (2001) set out offensive realism."],
      ["John Herz","Seeking security can make others, and yourself, less secure","Herz named the security dilemma in 1950."]
    ]},
    {id:"e2u22-l2-x6", after:4, type:"mcq", q:"Which of these is a critique of realism raised by its opponents, rather than a claim realists make?", options:[
      {t:"It did not foresee that the Cold War would end peacefully.", ok:true, why:"Right. One superpower let its alliance dissolve. Gaddis (1992) made this point about all the major theories, and it is often aimed at realism in particular."},
      {t:"Under anarchy, states must in the end rely on themselves for security.", why:"That is self-help, a core realist claim, not a critique of realism."},
      {t:"States balance against threatening powers.", why:"That is the realist balance-of-power idea."},
      {t:"Uncertainty about intentions makes cooperation hard.", why:"That is a realist argument, central to the security dilemma."}
    ]},
    {id:"e2u22-l2-x7", after:4, type:"spot", q:"Read this opinion piece about realism. Tap the claims that misrepresent realism or go beyond the evidence.", ask:"misleading or unsupported", parts:[
      "Realism has a long history. ",
      {t:"Its followers see anarchy, the lack of a world government, as the starting point of world politics.", flag:false, why:"Fine. That is an accurate summary of realism’s starting point."},
      " ",
      {t:"Realists believe war is good and should be encouraged.", flag:true, why:"Realists describe why wars happen; they don’t praise war. Morgenthau and Waltz both argued against wars they saw as reckless."},
      " ",
      {t:"Waltz argued that the structure of the system shapes how states behave.", flag:false, why:"Fine. That is neorealism’s central claim."},
      " ",
      {t:"Thucydides proudly called himself the first realist.", flag:true, why:"Thucydides never used the word. Later scholars claimed him as an ancestor, and some classicists dispute that reading."},
      " ",
      {t:"Because realism explains the naval race before 1914, it explains every event in world politics.", flag:true, why:"Explaining one case well doesn’t mean a theory explains everything. Realism has well-known blind spots, such as lasting cooperation and peaceful change."}
    ]},
    {id:"e2u22-l7-x1", after:5, type:"mcq", q:"Which realist reading of the ozone treaty is closest to the lesson?", options:[
      {t:"The strongest state backed it, its firms had substitutes, and no one gained militarily.", ok:true, why:"Right. A realist looks at the interests of the most powerful players. The deal cost them relatively little, and relative gains hardly mattered because the treaty gave no one military power."},
      {t:"Countries joined because they wanted to balance against the growing hole in the ozone layer.", why:"Balancing is a response to a threatening state, not to a natural danger."},
      {t:"The treaty proves that realism is wrong about everything.", why:"One hard case is a puzzle for a theory, not proof that it is wrong everywhere. Realists still offer a reading of it."},
      {t:"The Soviet Union forced the United States to sign it.", why:"Nothing in the case suggests this. The United States pushed for the treaty."}
    ]}
   ],
   apply:{intro:"Use the realist lens on real news and history. Keep your notes private; the aim is clear reasoning.", tasks:[
     {t:"Spot a security dilemma in the news", how:["Find a news report about a country increasing its military spending, buying new weapons or joining an alliance.","Write down how the country itself describes the step (usually “defensive”).","Find how a neighboring government or commentator describes the same step.","Explain in two or three sentences how this could become a spiral, and one thing that might stop it."], write:"The step… How the country describes it… How others see it… How a spiral could start… What might stop it…"},
     {t:"Balancing or bandwagoning in history", how:["Choose a historical alliance from any region. An encyclopedia or a library website is enough.","Note who joined it and what threat, if any, they were responding to.","Decide whether members were mainly balancing against a threat or bandwagoning with a strong power, and give your reason."], write:"The alliance… Members… The threat… Balancing or bandwagoning, and why…"}
   ], proof:"Notes on one real security dilemma: how each side describes the step, and how a spiral could start. One historical alliance marked as balancing or bandwagoning, with a reason."},
   read:[
    {book:"eirt", where:"Chapter 19 “A Contemporary Perspective on Realism” (Felix Rösch and Richard Ned Lebow)", note:"For going further: a newer reading of classical realism. It presents thinkers such as Morgenthau as more concerned with ethics than the label “power politics” suggests."}
   ]
  },
  /* ===================== LESSON 5 · Liberalism: interdependence and institutions ===================== */
  {id:"e2u22-l3", title:"Liberalism: interdependence and institutions", minutes:85,
   hook:{q:"In 1910 a British writer, Norman Angell, published a best-selling book about war between Europe’s rich industrial powers. What did it argue?", options:["War between them had become impossible","Conquest would no longer pay, even for the winner","Any war would be over within weeks","Only a world government could prevent war"], answer:1, reveal:"**That conquest would no longer pay, even for the winner.** *The Great Illusion* argued that trade and finance had tied economies together very tightly. So war would ruin victors as well as losers. Angell is often misremembered as saying war was impossible, which he denied. When war came in 1914, its enormous costs to winners and losers alike seemed to support his warning. This lesson follows the liberal idea that ties between societies change how states behave."},
   goals:[
     "Explain liberalism’s starting points and how they differ from realism’s",
     "Describe complex interdependence, and tell sensitivity from vulnerability",
     "Use the prisoner’s dilemma to explain why cooperation is hard",
     "Explain three ways institutions help states keep promises, using the ozone treaty"
   ],
   learn:[
    {h:"Neighbors who share a well", body:[
      {lead:"Go back to the neighborhood with no police, but add one detail: everyone draws water from the same well."},
      "Now the neighbors have a reason to talk. They agree on a schedule, fix the pump together and keep a notebook of who has paid for repairs. Nobody forces them. The well, the notebook and the habit of meeting change what is sensible. Cheating on the schedule would cost you your neighbors’ help next week.",
      "That is the heart of **[[liberalism-ir|liberalism]]** in IR. Liberals accept that there is no world government. But they argue that cooperation is possible and common, and that it can grow. Three things make the difference:",
      {list:[
        "**Interdependence**: trade, investment, travel and communication tie societies together. They raise the cost of conflict.",
        "**Institutions**: rules and organizations make promises easier to keep.",
        "**What happens inside states**: governments answer to their own societies. Democracies may behave differently toward each other (Lesson 6)."
      ]},
      "Liberals also see other actors besides states. Unit 21 introduced them: [[intergovernmental-organization|intergovernmental organizations]] such as the UN, [[ngo|NGOs]] such as aid charities, and [[multinational-corporation|multinational corporations]], firms that work in many countries.",
      {warn:"“Liberal” here names a theory of world politics. It is not the same as a party called liberal in any country. Also, “neoliberal institutionalism” in IR (below) is a different idea from “neoliberal” free-market economic policy. The words are easy to confuse."}
     ]},
    {h:"Roots: Kant, Angell and Wilson", body:[
      "Like realists, liberals claim ancestors:",
      {list:[
        "**Immanuel Kant**, the German philosopher, wrote *Perpetual Peace* (1795). He proposed three conditions for lasting peace. The first is states with representative (“republican”) constitutions. The second is a federation of free states. The third is a right of visitors to be treated without hostility (“universal hospitality”).",
        "**Norman Angell**, *The Great Illusion* (1910): economic interdependence makes conquest unprofitable.",
        "**Woodrow Wilson**, US president, gave the “Fourteen Points” speech (January 1918). It called for open diplomacy, freer trade, fewer weapons and a general association of nations, which became the League of Nations."
      ]},
      "This tradition is sometimes called **liberal internationalism**. After the League failed to stop the aggression of the 1930s, critics called its supporters “idealists” (Lesson 2). Liberal theory came back in a more careful, evidence-based form from the 1970s. That is what most IR courses mean by liberalism today.",
      {h:"Your turn 1"},
      "Invented case: Arland and Belmar trade heavily. A joint river commission sets fishing quotas every year. Both have elected parliaments, and voters in both oppose war. In your notes, write which of liberalism’s three things each detail shows: **interdependence**, **institutions** or **what happens inside states**. The answer is at the start of the next part."
     ]},
    {h:"Complex interdependence", body:[
      "**Answer to Your turn 1.** Heavy trade: **interdependence**. The river commission that sets quotas: an **institution**. Elected parliaments and voters who oppose war: **what happens inside states**.",
      "The American scholars Robert Keohane and Joseph Nye wrote *Power and Interdependence* (1977). In it they described an **ideal type**, a simplified model that real cases can be compared with. They called it [[complex-interdependence|complex interdependence]]. It has three features:",
      {ol:[
        "**Many channels** connect societies. These include governments, but also firms, banks, scientists, activists and officials who talk directly to their counterparts.",
        "**No fixed ranking of issues**: military security does not always come first. Trade, money, energy and the environment can matter as much.",
        "**Military force plays little role** among the countries and on the issues where complex interdependence holds."
      ]},
      "They did not claim the whole world worked this way. Relations between some countries came close to it, such as long-standing allies with dense trade. Others stayed closer to the realist picture.",
      "Keohane and Nye also made a point realists liked: interdependence is often **unequal**, and unequal dependence is a source of power. They separated **sensitivity** from **vulnerability**. Sensitivity is how quickly and how much a change abroad hurts you. Vulnerability is how costly it is to adjust, if you can adjust at all.",
      {ex:"In October 1973, Arab oil-exporting states cut production and placed an embargo on the United States and some other countries that had supported Israel in that month’s war. Oil prices roughly quadrupled within months. Importing countries were highly **sensitive**. Their **vulnerability** depended on what they could do about it. Countries with other energy sources or stored reserves adjusted more easily than those without. Interdependence did not end conflict; it changed which tools of pressure mattered.", label:"Example: the 1973 oil crisis"},
      {h:"Your turn 2"},
      "Invented figures. A gas supplier stops deliveries for a month. Read the table and, in your notes, rank the three countries from **most** to **least vulnerable**, with one reason each. The answer is at the start of the next part.",
      {table:[
        ["Country","Gas from this supplier","Days of stored gas","Other suppliers?"],
        ["P","90% of its gas","10 days","None nearby"],
        ["Q","90% of its gas","120 days","Yes, by ship"],
        ["R","20% of its gas","30 days","Yes, by pipeline"]
      ]}
     ]},
    {h:"The prisoner’s dilemma", body:[
      "**Answer to Your turn 2.** Most vulnerable: **P**. It is very sensitive (90%) and has almost no way to adjust (10 days, no other supplier). Next: **Q**. It is just as sensitive, but its stores and ships give it time to adjust. Least vulnerable: **R**. Only 20% of its gas is affected, and it can switch suppliers.",
      "Why cooperate at all, if no one can enforce a deal? Liberal scholars borrowed a puzzle from **game theory**, the study of choices where each side’s best move depends on what the other does. The puzzle is the [[prisoners-dilemma|prisoner’s dilemma]]. Here is an arms-control version with made-up points (higher is better):",
      {fig:'<svg viewBox="0 0 340 290"><rect class="d-panel" x="90" y="10" width="120" height="40" stroke-width="1.5"/><text x="150" y="35" text-anchor="middle">B limits</text><rect class="d-panel" x="210" y="10" width="120" height="40" stroke-width="1.5"/><text x="270" y="35" text-anchor="middle">B builds</text><rect class="d-panel" x="10" y="50" width="80" height="80" stroke-width="1.5"/><text x="50" y="95" text-anchor="middle">A limits</text><rect class="d-panel" x="10" y="130" width="80" height="80" stroke-width="1.5"/><text x="50" y="175" text-anchor="middle">A builds</text><rect class="d-sage" x="90" y="50" width="120" height="80" stroke-width="1.5"/><text x="150" y="85" text-anchor="middle">A 3 · B 3</text><text class="s" x="150" y="105" text-anchor="middle">both save money</text><rect class="d-gold" x="210" y="50" width="120" height="80" stroke-width="1.5"/><text x="270" y="85" text-anchor="middle">A 0 · B 5</text><text class="s" x="270" y="105" text-anchor="middle">A exposed</text><rect class="d-gold" x="90" y="130" width="120" height="80" stroke-width="1.5"/><text x="150" y="165" text-anchor="middle">A 5 · B 0</text><text class="s" x="150" y="185" text-anchor="middle">B exposed</text><rect class="d-rose" x="210" y="130" width="120" height="80" stroke-width="1.5"/><text x="270" y="165" text-anchor="middle">A 1 · B 1</text><text class="s" x="270" y="185" text-anchor="middle">costly arms race</text><text class="s" x="170" y="238" text-anchor="middle">Whatever B does, A scores more by building</text><text class="s" x="170" y="256" text-anchor="middle">(5 beats 3, and 1 beats 0). The same is true</text><text class="s" x="170" y="274" text-anchor="middle">for B. So both build and get 1, not 3.</text></svg>', alt:"A two-by-two grid. Rows: A limits, A builds. Columns: B limits, B builds. Both limit: A 3, B 3, both save money. A limits, B builds: A 0, B 5. A builds, B limits: A 5, B 0. Both build: A 1, B 1, a costly arms race. A note explains that whatever B does, A scores more by building, and the same for B, so both build and get 1 instead of 3.", cap:"The prisoner’s dilemma. Each side’s best move on its own leads to an outcome that is worse for both."},
      "Read the grid one row at a time. If B limits, A gets 3 by limiting or 5 by building. If B builds, A gets 0 by limiting or 1 by building. Either way, building scores more for A. B reasons the same way. So both build and end up with 1 each, though both limiting would give them 3.",
      "Played once, the dilemma looks hopeless. But states meet again and again. The political scientist Robert Axelrod (*The Evolution of Cooperation*, 1984) showed something important. When players expect to meet many times, cooperating and punishing cheating can win. He called the expectation of future meetings **the shadow of the future**."
     ]},
    {h:"Institutions: making promises easier to keep", body:[
      "**[[neoliberal-institutionalism|Neoliberal institutionalism]]**, set out by Robert Keohane in *After Hegemony* (1984), argues that **institutions** lengthen that shadow. They don’t need to be a world government. They work in three ways:",
      {list:[
        "**Providing information**: reports, inspections and monitoring show who is keeping the rules.",
        "**Lowering the costs of making deals**: a standing forum means you don’t negotiate from scratch each time.",
        "**Linking issues and building reputations**: a state that cheats in one area may lose trust in others. Rules can also be tied to other areas, such as trade, so that cheating costs a state something it values elsewhere."
      ]},
      "Some international institutions are older than most of today’s states. The International Telegraph Union (1865, now the International Telecommunication Union) and the Universal Postal Union (1874) exist because messages and letters cross borders. They are why an international letter or phone call usually just works.",
      {tip:"Scholars often use the word **regime** for the principles, norms, rules and decision-making procedures in one issue area (Stephen Krasner’s 1982 definition). See [[international-regime|international regime]]. The rules on international aviation and on the ozone layer are examples."},
      {h:"Your turn 3"},
      "Here are three real features of the ozone treaty. In your notes, write which of the three things institutions do each one shows best. The answer is at the start of the next part.",
      {ol:[
        "Every party must report each year how much of the controlled chemicals it produces and uses.",
        "The parties meet every year and can tighten the rules without writing a new treaty.",
        "Parties may not trade the controlled chemicals with countries that stay outside the treaty."
      ]}
     ]},
    {h:"Both cases through a liberal lens", body:[
      "**Answer to Your turn 3.** (1) **Providing information**: yearly reports show who is keeping the rules. (2) **Lowering the costs of making deals**: a standing meeting avoids starting from scratch. (3) **Linking issues**: staying outside the treaty costs a country trade, so cheating on ozone hurts it in another area.",
      "**The ozone treaty** is one of liberalism’s favorite cases. Scientists, firms, governments and UN bodies were all connected (many channels). An environmental problem rose to the top of the agenda next to security (no fixed ranking of issues). And the institution did what Keohane describes: it gathered information, met regularly and linked ozone to trade. Later lessons add more: a fund and extra time brought poorer countries in.",
      "**October 1962.** At first sight it is a hard case for liberalism. Here were two rivals with almost no trade between them, at the edge of nuclear war. But a liberal sees important things. Communication mattered. Back-channel contacts and public letters let each leader understand what the other could accept. The [[united-nations|United Nations]] gave a stage for the US and Soviet ambassadors’ public debate in the [[security-council|Security Council]]. It also gave a go-between in the acting Secretary-General, U Thant.",
      "Most of all, a liberal points to what came **after**: the hotline (1963), the Partial Test Ban Treaty (1963) and later the [[non-proliferation-treaty|Nuclear Non-Proliferation Treaty]] (opened for signature in 1968). Rivals who had nearly destroyed each other began building **institutions** to make the next crisis less dangerous.",
      "**What the lens misses.** The 1962 crisis was settled largely by threats and a secret bargain between two leaders, which looks more realist. In the ozone case, the liberal story says less about why the rich and the poor bargained so hard over who would pay (Lesson 9).",
      {key:"Liberals see cooperation under anarchy as possible and common. Interdependence raises the cost of conflict, and institutions make promises easier to keep."}
     ]},
    {h:"Key terms", body:[
      {terms:["liberalism-ir","complex-interdependence","prisoners-dilemma","neoliberal-institutionalism","international-regime"]}
     ]}
   ],
   try:[
    {id:"e2u22-l3-x1", after:2, type:"mcq", q:"Two long-standing allies trade heavily. Their ministries, firms, universities and city governments all work directly with each other, and neither would consider using force in a dispute over fishing rights. Which idea fits best?", options:[
      {t:"Complex interdependence: many channels, no fixed order of issues, little role for force.", ok:true, why:"Right. These are Keohane and Nye’s three features, and relations like this are the cases they said come closest to the ideal type."},
      {t:"The security dilemma: each is arming against the other.", why:"Nothing in the description suggests arming or fear. The security dilemma is a realist idea about uncertainty and arms build-ups."},
      {t:"Bandwagoning: one is joining the other out of fear.", why:"Bandwagoning means siding with a threatening power. Here the relationship is cooperative and dense, not fearful."},
      {t:"Anarchy has ended between them, because a shared world government now makes all their decisions.", why:"There is no world government. They are still sovereign states. Complex interdependence describes cooperation within anarchy."}
    ]},
    {id:"e2u22-l3-x2", after:3, type:"mcq", q:"In the prisoner’s dilemma diagram, why do both states end up building arms even though both would prefer the 3·3 outcome?", options:[
      {t:"Whatever the other does, each side scores more by building.", ok:true, why:"Right. So building is each one’s best move on its own. Building gives 5 instead of 3 if the other limits, and 1 instead of 0 if the other builds. Without trust or enforcement, both build and get only 1."},
      {t:"Because building arms always gives the highest score of all.", why:"Not always: if both build, each gets 1, which is less than the 3 they would get by both limiting."},
      {t:"Because one side is irrational and wants an arms race.", why:"The point of the dilemma is that both sides are acting rationally. The bad outcome comes from the situation, not from irrationality."},
      {t:"Because limiting arms is against international law.", why:"Nothing in the game involves law. The problem is the lack of a way to make promises to limit arms believable."}
    ]},
    {id:"e2u22-l3-x6", after:4, type:"mcq", q:"An environmental agreement sets up a secretariat. It collects each country’s emissions reports, publishes them and reviews them every year. According to neoliberal institutionalism, why does this help cooperation?", options:[
      {t:"It shows who is keeping the rules, so cheating is easier to spot.", ok:true, why:"Right. Information about who keeps the rules makes cheating easier to detect and promises more believable. Monitoring and openness are among the main ways institutions help states cooperate without a world government."},
      {t:"It gives the secretariat an army to punish countries that break the rules.", why:"Secretariats like this have no armies. Institutions work mainly through information, reputation and repeated dealings."},
      {t:"It removes anarchy, because the secretariat is now a world government.", why:"A secretariat is not a government above states. Neoliberal institutionalists accept anarchy. They explain cooperation within it."},
      {t:"It guarantees that every country gains equally from the agreement.", why:"Institutions don’t guarantee equal gains. Disputes about who gains more are exactly what realists highlight."}
    ]},
    {id:"e2u22-l3-x9", after:4, type:"sort", q:"Which job does each feature of an invented fisheries agreement mainly do?", buckets:["Provides information","Lowers the cost of deals","Links issues and reputations"], items:[
      {t:"Inspectors count the catch on every boat in the shared sea.", b:0, why:"Counting the catch shows who keeps the quotas: information."},
      {t:"A standing commission meets each spring to set the year’s quotas.", b:1, why:"A regular forum means no one has to build a new negotiation each year."},
      {t:"A country caught cheating loses its vote on next year’s trade talks.", b:2, why:"Cheating in one area now costs something in another: issue linkage."},
      {t:"Each country publishes its landings online every month.", b:0, why:"Published data make it easier to check promises: information."},
      {t:"A model contract for joint research boats is ready for anyone to use.", b:1, why:"A ready-made contract saves time and money for every new deal."}
    ]},
    {id:"e2u22-l3-x8", after:5, type:"explain", q:"Two states would both gain from cutting fishing in a shared sea, but each fears the other will keep fishing in secret. Using the prisoner’s dilemma and neoliberal institutionalism, explain how an institution could help them cooperate.", size:"4–5 sentences", model:"This is a prisoner’s dilemma. Both are better off if both cut back. But each is tempted to cheat and fears being cheated. So in a single round both may keep fishing, and both lose. But states meet again and again. Axelrod showed that cooperation can pay when players expect to meet repeatedly. Keohane’s neoliberal institutionalism argues that institutions lengthen that ‘shadow of the future’. A fisheries body could provide information through monitoring. It could lower the cost of making deals by offering a standing forum. It could also link issues, so a cheater loses trust elsewhere. No world government is needed.", points:["Explains why each side is tempted to cheat (the dilemma)", "Says repeated meetings make cooperation more likely", "Names at least two things an institution does, such as information, lower costs or linking issues", "Notes that no world government is needed"]}
   ],
   apply:{intro:"Look for liberal ideas at work in everyday life and in the news. Nothing here needs an account or a purchase.", tasks:[
     {t:"Find an institution that just works", how:["Think of something cross-border you used recently. Examples: an international letter or parcel, a phone call abroad, a flight, or a payment in another currency.","Look up which international organization or agreement sets the rules for it. For example, the Universal Postal Union sets rules for mail.","Write what would be harder if that institution did not exist."], write:"What I used… The institution behind it… What would be harder without it…"},
     {t:"Sensitive or vulnerable?", how:["Find a news story about a shortage or a sudden price rise caused by events in another country: energy, food, medicine or computer chips.","Note who was hit quickly (sensitivity).","Note who could adjust, and how, and who could not (vulnerability)."], write:"The shortage… Who was sensitive… Who could adjust, and how… Who was vulnerable…"}
   ], proof:"Notes on one cross-border institution and what it does for you. Notes on one real shortage: who was hit fast, and who could adjust."},
   read:[
    {book:"eirt", where:"Chapter 2 “Liberalism” (Jeffrey W. Meizer)", note:"Read it after Lessons 5 and 6: it adds more on liberalism’s core ideas and applies the theory to US–Mexico relations in the early 20th century."},
    {book:"ospol", where:"Chapter 14, section 14.6 “The Liberal and Social Worldview”", note:"A gentle overview of liberalism, collective security and complex interdependence. It calls NATO an example of collective security. NATO itself calls its mutual-defense pledge (Article 5) “collective defense”. Many scholars keep “collective security” for systems that include every state, possible aggressors too, as the League and the UN aimed to."}
   ]
  },
  /* ===================== LESSON 6 · Gains and the democratic peace ===================== */
  {id:"e2u22-l8", title:"Gains, the democratic peace and liberalism’s critics", minutes:85,
   hook:{q:"Researchers have searched two centuries of records for wars between established democracies. What have they found?", options:["None, or almost none, and the few possible cases are disputed","About twenty clear wars","About a hundred wars","More wars than between other kinds of state"], answer:0, reveal:"**None, or almost none.** The few possible cases depend on how you define “democracy” and “war”. This pattern, the democratic peace, is liberalism’s most famous claim about evidence. This lesson tests it, along with a realist objection to cooperation: what if a deal helps a rival more than it helps you?"},
   goals:[
     "Calculate and compare absolute and relative gains",
     "Say when relative gains matter most and least",
     "Explain the democratic peace, its two main explanations and five critiques",
     "Tell a claim from its evidence, and state liberalism’s main critiques"
   ],
   learn:[
    {h:"Absolute versus relative gains", body:[
      {lead:"A deal can make you richer and still leave you worried."},
      "Realists answered the liberal case for cooperation with a sharp objection. In 1988 Joseph Grieco argued that states worry about more than **[[absolute-gains|absolute gains]]**: am I better off than before? They also worry about **[[relative-gains|relative gains]]**: am I better off **compared with them**? A deal that helps both sides but helps a rival more may still be rejected. Today’s economic gain could become tomorrow’s military edge.",
      {ex:"Invented figures. Before a trade deal, countries A and B each have an income of 100. After it, A has 110 and B has 130.\n\nAbsolute gains: A +10, B +30. Both gained, so a liberal expects both to welcome the deal.\n\nRelative gains: A’s share of their combined income.\nBefore: 100 ÷ 200 = 0.50, or 50%.\nAfter: 110 ÷ 240 ≈ 0.46, or about 46%.\nIf A sees B as a rival, a realist expects A to hesitate.", label:"Example: the same deal, two ways to score it", mono:true},
      {fig:'<svg viewBox="0 0 340 170"><text x="10" y="22">Before the deal</text><rect class="d-lup" x="30" y="32" width="140" height="34" stroke-width="1.5"/><rect class="d-gold" x="170" y="32" width="140" height="34" stroke-width="1.5"/><text x="100" y="54" text-anchor="middle">A 50%</text><text x="240" y="54" text-anchor="middle">B 50%</text><text x="10" y="100">After the deal</text><rect class="d-lup" x="30" y="110" width="129" height="34" stroke-width="1.5"/><rect class="d-gold" x="159" y="110" width="151" height="34" stroke-width="1.5"/><text x="94" y="132" text-anchor="middle">A 46%</text><text x="234" y="132" text-anchor="middle">B 54%</text><text class="s" x="170" y="164" text-anchor="middle">Both grew, but A’s share of the total shrank</text></svg>', alt:"Two bars showing shares of combined income. Before the deal: A 50 percent, B 50 percent. After the deal: A 46 percent, B 54 percent. A note says both grew, but A’s share of the total shrank.", cap:"Absolute gains ask “did I grow?” Relative gains ask “did my share grow?”"},
      {h:"Your turn 1"},
      "Invented figures. Countries E and F each have an income of 50. After a deal, E has 60 and F has 90. In your notes, work out (a) each country’s absolute gain and (b) E’s share of the combined income after the deal, as a percentage. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 1: absolute and relative gains (practice sheet)"},
      "Tap **Clear the sheet** (tap it again if it asks). Then tap A1, type `=60-50` in the bar and tap **Enter**. Tap A2, type `=90-50` and tap **Enter**. Tap A3, type `=60/(60+90)` and tap **Enter**. Finally, tap A3 and set **Show as** to **Percent** (if you can’t see **Show as**, scroll down). Use your browser’s Back button to return."
     ]},
    {h:"When do relative gains matter?", body:[
      "**Answer to Your turn 1.** (a) Absolute gains: E **+10** (60 − 50), F **+40** (90 − 50). (b) E’s share after the deal: 60 ÷ 150 = 0.4, or **40%**. Before the deal it was 50%. So E is richer but has a smaller share, which is exactly the case where a realist expects E to hesitate.",
      "The debate led to a useful middle ground. Relative gains matter most **between rivals and on security issues**. They matter less between close allies. Duncan Snidal (1991) added that they also matter less when many countries take part, because no single rival gains much.",
      "The ozone treaty fits this middle ground. It had almost every country as a member, and it gave no one a military advantage. So it was hard for any government to argue that a rival was gaining too much from it.",
      {h:"Your turn 2"},
      "In your notes, mark each invented deal **relative gains matter a lot** or **relative gains matter little**, with a reason. The answers are at the start of the next part.",
      {ol:[
        "Two rival states agree to share jet-engine technology.",
        "Forty countries agree on common rules for sending parcels.",
        "Two close allies cut taxes on each other’s cheese.",
        "Two rivals agree to build a rocket that could launch satellites or missiles."
      ]}
     ]},
    {h:"The democratic peace", body:[
      "**Answer to Your turn 2.** (1) A lot: rivals, and jet engines have military uses. (2) Little: many countries take part and there is no security edge. (3) Little: close allies, and cheese gives no military power. (4) A lot: rivals, and the technology can be used for weapons.",
      "Liberalism’s most famous claim about evidence is the [[democratic-peace-theory|democratic peace]]. It says that **established democracies have very rarely, if ever, fought wars against each other**. In 1988 Jack Levy wrote that this “comes as close as anything we have to an empirical law in international relations”. Michael Doyle (1983) linked it to Kant’s ideas.",
      "Note what the claim says and what it does not say. It is about **pairs** of democracies. Democracies have fought many wars against non-democracies. The evidence that democracies are more peaceful **in general** is much weaker and disputed.",
      "Researchers offer two main explanations:",
      {list:[
        "**Norms**: democracies settle disputes at home by compromise and voting. They use that habit with other democracies they trust.",
        "**Institutions**: elected leaders must win public and parliamentary support. This slows decisions and makes costly wars risky for them."
      ]}
     ]},
    {h:"Testing the democratic peace", body:[
      "Critics raise five serious points:",
      {ol:[
        "**Definitions.** Results depend on what counts as a “democracy” and a “war”. Finland, a democracy, fought alongside Germany against the Soviet Union from 1941. Britain declared war on Finland in December 1941, though there was almost no fighting between them. Scholars argue over whether such cases count.",
        "**Small numbers.** Before the 20th century there were few democracies, so peace between them may be partly chance.",
        "**Other causes.** Henry Farber and Joanne Gowa (1995) argued that during the Cold War, democracies shared a common enemy, which could explain their peace. Alliances, wealth and trade may matter too: correlation is not causation (see [[correlation]] and [[causation]]).",
        "**Secret operations.** Democracies have used covert action against elected governments. Examples are the US-backed overthrow of Mohammad Mosaddegh in Iran (1953) and of Jacobo Árbenz in Guatemala (1954). Critics say this shows the peace is narrower than it looks.",
        "**Democratizing states.** Edward Mansfield and Jack Snyder (1995) found that countries in the middle of an unstable change to democracy can be especially likely to go to war."
      ]},
      {key:"The democratic peace is one of the strongest patterns in IR research. But why it holds, and how far, is still argued over."},
      {h:"Your turn 3"},
      "Read this invented blog paragraph. In your notes, copy (a) the main claim, (b) the evidence offered for it, and (c) one critique from this lesson that shows the claim goes too far. The answer is at the start of the next part.",
      {ex:"“Democracy guarantees peace. A study of wars since 1816 found almost no wars between established democracies. So if every country became a democracy tomorrow, war would end for good.”", label:"Your turn 3: the paragraph"}
     ]},
    {h:"Liberalism’s critics, and its reply", body:[
      "**Answer to Your turn 3.** (a) Claim: “Democracy guarantees peace”, and the last sentence, that war would end if every country became a democracy. (b) Evidence: the study finding almost no wars **between** established democracies. (c) Several critiques fit. The evidence is about pairs of democracies, not peace in general. Correlation is not causation: a shared enemy or alliances may explain part of it. And countries in the middle of a change to democracy can be more war-prone, so “tomorrow” is risky.",
      "Beyond the democratic peace debate, liberalism faces three broad critiques:",
      {list:[
        "**Realists** such as Mearsheimer argue that institutions mostly reflect the interests of powerful states and have little effect of their own.",
        "**Marxist and postcolonial critics** argue that the “liberal international order” has worked best for rich countries. They add that it was built while much of the world was still colonized.",
        "**Interdependence can be turned into a weapon.** Supply chains, energy pipelines and payment systems can be used to put pressure on others, as the 1973 oil embargo showed."
      ]},
      "Liberals reply that states keep creating, joining and using institutions even when they could walk away. That would make little sense if institutions had no effect. They also point to cases like the ozone treaty, where an institution helped almost every country change its behavior.",
      {key:"Liberals expect cooperation to grow through trade, institutions and democracy. Their critics ask who gains more, whom the rules serve, and whether ties can become weapons."}
     ]},
    {h:"Key terms", body:[
      {terms:["absolute-gains","relative-gains","democratic-peace-theory","correlation","causation"]}
     ]}
   ],
   try:[
    {id:"e2u22-l3-x3", after:1, type:"number", q:"Invented figures. Countries C and D each start with an income of 200. A deal raises C to 230 and D to 270. What share of the two countries’ combined income does C have after the deal? Give a percentage to the nearest whole number.", answer:46, tol:0.6, unit:"%", why:"Combined income after the deal: 230 + 270 = 500. C’s share: 230 ÷ 500 = 0.46 = 46%. Before the deal it was 200 ÷ 400 = 50%. So C gained in absolute terms (+30) but lost relative position, which is exactly the situation where a realist expects hesitation.", wrongs:[
      {v:50, tol:0.6, why:"50% was C’s share before the deal (200 ÷ 400). The question asks about after the deal."},
      {v:54, tol:0.6, why:"54% is D’s share (270 ÷ 500). C’s share is 230 ÷ 500."},
      {v:15, tol:0.6, why:"15% is C’s growth (30 ÷ 200), an absolute gain. The question asks for C’s share of the combined total."},
      {v:30, tol:0.6, why:"30 is C’s gain in income units, not its share of the combined income."}
    ], hint2:"Add the two incomes after the deal, then divide C’s income by that total."},
    {id:"e2u22-l3-x4", after:1, type:"sort", q:"Is each official reasoning mainly about absolute gains or relative gains?", buckets:["Absolute gains","Relative gains"], items:[
      {t:"“The deal adds jobs and income here. That’s what matters.”", b:0, why:"The official asks only whether their own country gains."},
      {t:"“They will gain three times as much as we do, and that money could fund their army.”", b:1, why:"Comparing gains with a rival and worrying about future power is relative-gains thinking."},
      {t:"“Every member of the agreement is better off than without it.”", b:0, why:"This looks at whether each party gains compared with no deal."},
      {t:"“We can’t accept anything that narrows our technological lead over them.”", b:1, why:"The concern is position compared with a rival, not the size of one’s own gain."},
      {t:"“Our exports will grow, even if theirs grow faster.”", b:0, why:"Accepting that the other grows faster shows the official cares about absolute gains."}
    ]},
    {id:"e2u22-l3-x7", after:2, type:"match", q:"Match each thinker or text to its liberal idea.", pairs:[
      ["Kant, *Perpetual Peace* (1795)","Representative government, a federation of free states and hospitality to visitors","Kant’s three conditions for lasting peace."],
      ["Angell, *The Great Illusion* (1910)","Conquest no longer pays in an interdependent economy","Angell’s argument about the economic costs of war."],
      ["Keohane and Nye (1977)","Many channels between societies and a small role for force","Their ideal type of complex interdependence."],
      ["Keohane, *After Hegemony* (1984)","Institutions help states cooperate by providing information","The core of neoliberal institutionalism."],
      ["Doyle (1983)","Liberal states keep a separate peace with each other","Doyle linked the democratic peace to Kant."]
    ]},
    {id:"e2u22-l3-x5", after:3, type:"spot", q:"A blog post on the democratic peace. Tap the claims that overstate or misstate the research.", ask:"overstated or wrong", parts:[
      "The democratic peace is a major finding in IR. ",
      {t:"It holds that established democracies have very rarely, if ever, fought wars against each other.", flag:false, why:"Fine. That is the standard statement of the claim about pairs."},
      " ",
      {t:"This proves that democracies never fight any wars at all.", flag:true, why:"Wrong. The claim concerns pairs of democracies. Democracies have fought many wars against non-democracies."},
      " ",
      {t:"Some scholars explain it through shared norms of compromise, others through elected leaders’ need for public support.", flag:false, why:"Fine. Those are the two main explanations."},
      " ",
      {t:"Because democracies are peaceful with each other, spreading democracy by force is sure to bring peace.", flag:true, why:"The research does not show this. Mansfield and Snyder found that unstable changes to democracy can raise the risk of war, and the theory says nothing about imposing democracy by force."},
      " ",
      {t:"Critics question how “democracy” and “war” are defined.", flag:false, why:"Fine. Definitions are one of the main debates."},
      " ",
      {t:"Since democracies and peace go together, democracy must be the only cause.", flag:true, why:"Correlation isn’t causation. Critics point to alliances, a shared enemy during the Cold War, wealth and trade as other possible causes."}
    ]},
    {id:"e2u22-l8-x1", after:3, type:"mcq", q:"Britain declared war on Finland in December 1941, but there was almost no fighting between them. Why do critics of the democratic peace raise this case?", options:[
      {t:"It shows that results depend on how “war” and “democracy” are defined.", ok:true, why:"Right. Both were democracies, and there was a declaration of war but almost no fighting. Whether it counts as a war between democracies depends on the definitions used."},
      {t:"It proves that democracies fight each other as often as other states do.", why:"One disputed case can’t show that. The point is about definitions, not frequency."},
      {t:"It shows that Finland was not a democracy.", why:"Finland was a democracy at the time. That is exactly why the case is awkward for the theory."},
      {t:"It shows that trade between them caused the war.", why:"The case is raised to question definitions, not to show a trade cause."}
    ]}
   ],
   apply:{intro:"Test liberal claims against real cases.", tasks:[
     {t:"Score a deal two ways", how:["Find a news story about a trade, investment or technology agreement between two countries.","Write down what each side says it gains.","Explain how a liberal (absolute gains) and a realist (relative gains) might judge the deal differently, and whether the two countries are rivals or allies."], write:"The deal… What each side gains… Rivals or allies?… The liberal view… The realist view…"},
     {t:"Claim and evidence", how:["Find an opinion piece or speech that says democracy, trade or an international organization keeps the peace.","Copy the main claim and the evidence it gives.","Write one critique from this lesson that applies to it."], write:"The source… The claim… The evidence… One critique…"}
   ], proof:"Notes on one real agreement judged from both absolute- and relative-gains viewpoints, and one real claim about peace with its evidence and a critique."},
   read:[
    {book:"eirt", where:"Chapter 2 “Liberalism” (Jeffrey W. Meizer)", note:"If you haven’t yet, read its sections on the democratic peace and liberalism’s critics."}
   ]
  },
  /* ===================== LESSON 7 · Constructivism ===================== */
  {id:"e2u22-l4", title:"Constructivism: ideas, identities and norms", minutes:85,
   hook:{q:"The United Kingdom has more nuclear weapons than North Korea. Yet US governments have long worried far more about North Korea’s. Which explanation would a constructivist give first?", options:["North Korea’s weapons are technically more advanced","The two countries are seen as a friend and an enemy","British missiles cannot reach the United States","Weapons only count if they are tested often"], answer:1, reveal:"**Friend and enemy.** Alexander Wendt made this point in 1995. British weapons worry the United States far less than a handful of North Korean ones, because the British are friends and North Korea is not. And friendship or hostility rests on shared understandings. The weapons are physical facts; what they **mean** depends on the relationship. This lesson is about that idea."},
   goals:[
     "Explain constructivism’s core claim that ideas, identities and norms shape interests",
     "Use Wendt’s “anarchy is what states make of it” and his three cultures of anarchy",
     "Trace a norm through emergence, cascade and internalization",
     "Say who spreads norms, and use the constructivist lens on both test cases"
   ],
   learn:[
    {h:"Same object, different meaning", body:[
      {lead:"A raised hand means “I have a question” in a classroom, “I bid” at an auction and “stop” to traffic. The hand is the same; the meaning comes from shared rules."},
      "Much of social life works like this. A piece of paper becomes money because people treat it as money. A line on a map becomes a border because governments and neighbors treat it as one. The sociology units called this [[social-construction|social construction]]: things that are real and powerful because people share an understanding of them.",
      "[[constructivism|Constructivism]] brings that idea to world politics. The American scholar Nicholas Onuf introduced the term to IR in *World of Our Making* (1989). Alexander Wendt’s work made it famous. Its core claims:",
      {list:[
        "**Ideas matter as much as material things.** Weapons, wealth and borders matter, but what they mean depends on shared understandings.",
        "**Identities shape interests.** What a state wants depends on who it thinks it is: a great power, a neutral country, a member of a region or a former colony. This is [[identity-ir|identity]] in IR.",
        "**[[norm|Norms]] shape behavior.** Shared expectations of proper conduct make some actions normal and others unthinkable.",
        "**Actors and rules make each other.** States act within shared rules, and by acting they keep or change those rules."
      ]},
      "Constructivism is often called an **approach** rather than one theory. It tells you where to look (ideas, identities, norms). It doesn’t predict which ideas will win.",
      {h:"Your turn 1"},
      "In your notes, write two things for each object: the **physical fact** and the **shared meaning** that makes it matter. The answers are at the start of the next part.",
      {ol:[
        "A line drawn on a map between two countries",
        "A banknote",
        "A missile owned by a close ally"
      ]}
     ]},
    {h:"Anarchy is what states make of it", body:[
      "**Answer to Your turn 1 (a model).** (1) Ink on paper, or a fence; it matters because governments and people treat it as a border. (2) Printed paper; it matters because everyone accepts it as money. (3) Metal, fuel and explosives; it feels like protection, not a threat, because the owner is seen as a friend.",
      "In 1992 Wendt published an article in the journal *International Organization*. Its title became a slogan: “Anarchy is What States Make of It”. Realists and liberals both treated [[anarchy]] as a fixed fact with fixed effects. Wendt replied that anarchy alone tells you very little. In his view, self-help is not built into anarchy. It develops when states treat each other as threats.",
      "In a 1999 book, *Social Theory of International Politics*, he described three “cultures” of anarchy. Each is named after a philosopher:",
      {fig:'<svg viewBox="0 0 340 296"><rect class="d-rose" x="20" y="10" width="300" height="72" rx="8" stroke-width="2"/><text x="170" y="34" text-anchor="middle">Hobbesian culture</text><text x="170" y="54" text-anchor="middle">Others are enemies</text><text class="s" x="170" y="72" text-anchor="middle">survival by force; no limits on violence</text><rect class="d-gold" x="20" y="102" width="300" height="72" rx="8" stroke-width="2"/><text x="170" y="126" text-anchor="middle">Lockean culture</text><text x="170" y="146" text-anchor="middle">Others are rivals</text><text class="s" x="170" y="164" text-anchor="middle">compete, but accept each other’s right to exist</text><rect class="d-sage" x="20" y="194" width="300" height="72" rx="8" stroke-width="2"/><text x="170" y="218" text-anchor="middle">Kantian culture</text><text x="170" y="238" text-anchor="middle">Others are friends</text><text class="s" x="170" y="256" text-anchor="middle">disputes settled without war; mutual help</text><text class="s" x="170" y="288" text-anchor="middle">All three are anarchy: no world government.</text></svg>', alt:"Three stacked boxes. Hobbesian culture: others are enemies, survival by force, no limits on violence. Lockean culture: others are rivals who compete but accept each other’s right to exist. Kantian culture: others are friends who settle disputes without war and help each other. A note says all three are anarchy, with no world government.", cap:"Wendt’s three cultures of anarchy. The structure is the same; the shared understanding is different, so behavior is different."},
      "Wendt argued that the modern states system has been mostly **Lockean**: states are rarely wiped off the map. He also argued that some regions have moved toward a **Kantian** culture. That is how constructivists explain the change between France and Germany. The two were enemies in three wars between 1870 and 1945. Now both are still armed, yet war between them is unthinkable.",
      {key:"For constructivists, the same material facts can lead to very different behavior, depending on shared identities and understandings."},
      {h:"Your turn 2"},
      "Three invented pairs of neighbors. In your notes, name the culture of anarchy for each (Hobbesian, Lockean or Kantian), with a reason. The answers are at the start of the next part.",
      {ol:[
        "Their citizens cross the border freely, and disputes go to a joint court.",
        "Each government’s official maps show the other country as part of its own land, and both plan for conquest.",
        "They compete for trade and argue over a river, but each accepts the other as a permanent neighbor."
      ]}
     ]},
    {h:"Norms: how the unthinkable changes", body:[
      "**Answer to Your turn 2.** (1) **Kantian**: friends who settle disputes without war. (2) **Hobbesian**: each treats the other as an enemy to be destroyed. (3) **Lockean**: rivals who compete but accept each other’s right to exist.",
      "Constructivists study how norms are born and spread. Martha Finnemore and Kathryn Sikkink (1998) described a **[[norm-life-cycle|norm life cycle]]**:",
      {fig:'<svg viewBox="0 0 340 290"><defs><marker id="e2u22-l4-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="20" y="10" width="300" height="62" rx="8" stroke-width="2"/><text x="170" y="34" text-anchor="middle">1 · Emergence</text><text class="s" x="170" y="54" text-anchor="middle">“norm entrepreneurs” argue for a new rule</text><path class="d-ink" d="M170 74 L170 96" stroke-width="2" marker-end="url(#e2u22-l4-a)"/><text class="s" x="182" y="90">tipping point</text><rect class="d-gold" x="20" y="98" width="300" height="62" rx="8" stroke-width="2"/><text x="170" y="122" text-anchor="middle">2 · Cascade</text><text class="s" x="170" y="142" text-anchor="middle">many states adopt it, partly to fit in</text><path class="d-ink" d="M170 162 L170 184" stroke-width="2" marker-end="url(#e2u22-l4-a)"/><rect class="d-sage" x="20" y="186" width="300" height="62" rx="8" stroke-width="2"/><text x="170" y="210" text-anchor="middle">3 · Internalization</text><text class="s" x="170" y="230" text-anchor="middle">taken for granted; breaking it is shocking</text><text class="s" x="170" y="278" text-anchor="middle">Norms can also weaken or be challenged.</text></svg>', alt:"Three stages stacked with arrows. Emergence: norm entrepreneurs argue for a new rule. After a tipping point, cascade: many states adopt it, partly to fit in. Internalization: the norm is taken for granted and breaking it is shocking. A note says norms can also weaken or be challenged.", cap:"The norm life cycle (Finnemore and Sikkink, 1998). “Norm entrepreneurs” are the people and groups who first push for a new rule."}
     ]},
    {h:"Two norms that changed", body:[
      {ex:"In 1900 most of Africa and much of Asia, the Pacific and the Caribbean were ruled as colonies. European governments presented empire as normal, even as a duty.\n\nEmergence: anti-colonial movements and leaders across those regions argued for [[self-determination]].\n\nCascade: after 1945, many colonies won independence. The new states joined the UN and used its [[general-assembly|General Assembly]]. In December 1960 the Assembly adopted Resolution 1514, the Declaration on the Granting of Independence to Colonial Countries and Peoples. No votes were cast against it.\n\nInternalization: today very few governments would openly defend ruling another people as a colony.\n\nMaterial changes mattered too, such as colonial powers weakened by war. But constructivists stress that the **legitimacy** of empire collapsed.", label:"Example: the end of empire’s legitimacy"},
      "Another example is what Nina Tannenwald called the **nuclear taboo**: a widely shared sense, growing since 1945, that using nuclear weapons is unacceptable. She argued that it helps explain why they have not been used in war since then.",
      {h:"Your turn 3"},
      "Think of a norm from the ozone case: “governments should stop the making of chemicals that destroy the ozone layer”. In your notes, label each event with its stage: **emergence**, **cascade** or **internalization**. The answers are at the start of the next part.",
      {ol:[
        "1974 onward: scientists warn about CFCs, and some campaign to ban CFCs in spray cans.",
        "In 2018 scientists found that emissions of one banned chemical had risen. It caused international alarm, and the country where the illegal production was traced tightened its enforcement.",
        "From 1987: country after country joins the Montreal Protocol and agrees to tighter deadlines."
      ]}
     ]},
    {h:"Who spreads norms?", body:[
      "**Answer to Your turn 3.** (1) **Emergence**: experts and campaigners argue for a new rule. (2) **Internalization**: breaking the rule caused shock, and the government responded. That shows the norm is taken for granted. (3) **Cascade**: many states adopt the norm after a tipping point.",
      "Norms don’t spread by themselves. Constructivists look at the people who carry them:",
      {list:[
        "**Experts.** Peter Haas used the term [[epistemic-community|epistemic community]] for a network of experts who share knowledge and push governments to act on it. Atmospheric scientists who studied ozone are a classic example.",
        "**Movements and organizations.** Anti-colonial movements, human rights groups and UN bodies argued for new norms in public.",
        "**Regions that adapt.** Norms don’t simply travel from powerful countries to others. Amitav Acharya (2004) showed how Southeast Asian states adapted outside ideas to fit local beliefs. He called this **norm localization**."
      ]},
      "A clear example of local norms is the **ASEAN Way**. Five Southeast Asian states (Indonesia, Malaysia, the Philippines, Singapore and Thailand) founded the Association of Southeast Asian Nations in August 1967. Several had recent disputes with each other. Instead of rivalry, the group built habits: non-interference in each other’s internal affairs, decisions by consensus, quiet diplomacy, and no use of force against each other.",
      "Acharya (*Constructing a Security Community in Southeast Asia*, 2001) and others argue that these shared norms helped create a regional identity. In their view, the norms made war between members far less likely. Critics, including some constructivists, see a cost. The same norm of non-interference has made it hard for [[asean|ASEAN]] to respond firmly to crises inside member states. Unit 23 looks at ASEAN as an organization."
     ]},
    {h:"Both cases, and what critics say", body:[
      "**October 1962.** Why were Soviet missiles in Cuba treated as intolerable? US missiles in Turkey were also close to the other side’s border, yet US leaders treated them as normal. Jutta Weldes (*Constructing National Interests*, 1999) argued that the answer lies in how US officials understood their country’s identity and role. It also lies in how they saw Cuba’s place in “their” hemisphere. The material facts were similar; the **meanings** were different.",
      "**The ozone treaty.** For decades CFCs were seen as “wonder chemicals”: safe, cheap and useful. Scientists’ work changed what they meant. They became pollutants that harm everyone. A constructivist points to that change in meaning, carried by an epistemic community, as a main reason governments acted.",
      "**What the lens misses.** It explains why the missiles seemed intolerable better than why the crisis ended as it did; the final bargain looks more realist. In the ozone case, it can underplay money: substitutes and a fund also made the change affordable.",
      {table:[
        ["Critics say","Constructivists reply"],
        ["Ideas are hard to measure","Documents, speeches and interviews can show them"],
        ["Explanations come after the fact","Careful case studies can test them"],
        ["It doesn’t say which ideas will win","It explains change that material theories miss"]
      ]},
      {key:"Constructivism asks what shared ideas make possible. The same weapons, chemicals or borders can mean very different things, and meanings can change."}
     ]},
    {h:"Key terms", body:[
      {terms:["constructivism","identity-ir","norm","norm-life-cycle","social-construction","epistemic-community"]}
     ]}
   ],
   try:[
    {id:"e2u22-l4-x1", after:1, type:"mcq", q:"What did Wendt mean by “anarchy is what states make of it”?", options:[
      {t:"Anarchy’s effects depend on ideas that states share and can change.", ok:true, why:"Right. The lack of a world government has no fixed effect. Whether states treat each other as enemies, rivals or friends depends on shared understandings they create. Wendt argued that self-help is not built into anarchy; it grows from how states interact and see each other."},
      {t:"States can simply vote to create a world government whenever they like.", why:"Wendt wasn’t talking about a world government. His three cultures are all forms of anarchy."},
      {t:"Anarchy means chaos, and states make it worse by fighting.", why:"In IR, anarchy means no government above states, not chaos. Wendt’s point was that anarchy can be friendly or hostile."},
      {t:"Power and weapons don’t exist; only ideas are real.", why:"Constructivists accept that weapons and wealth are real. They argue that what they mean depends on shared ideas."}
    ]},
    {id:"e2u22-l4-x2", after:1, type:"sort", q:"Is each explanation more typical of realism or constructivism?", buckets:["Realism","Constructivism"], items:[
      {t:"The two countries don’t fear each other’s armies because they see each other as part of the same community.", b:1, why:"Explaining the absence of fear through shared identity is constructivist."},
      {t:"The country armed because its neighbor’s military power was growing.", b:0, why:"Responding to the distribution of power is the realist explanation."},
      {t:"Colonial rule ended partly because it came to be seen as illegitimate.", b:1, why:"A change in shared beliefs about legitimacy is a constructivist explanation."},
      {t:"Small states sided with the strongest power to stay safe.", b:0, why:"Alliance choices driven by power and safety are realist explanations."},
      {t:"A government refused an option because it was “not the kind of country that does that”.", b:1, why:"Ruling out options because of identity and norms is constructivist."},
      {t:"Leaders backed down because the other side could do more damage.", b:0, why:"Explaining outcomes through relative capabilities is realist."}
    ]},
    {id:"e2u22-l4-x8", after:1, type:"explain", q:"Two pairs of neighboring states have similar armies. One pair leaves its border almost unguarded; the other pair is arming fast. Use Wendt’s idea that ‘anarchy is what states make of it’ to explain the difference.", size:"4–5 sentences", model:"Realists and liberals treat anarchy as a fixed fact that pushes all states in similar ways. Wendt argued that what anarchy means depends on the shared ideas and identities that states create through interaction. The same material facts can lead to very different behavior. Neighbors with similar armies may see each other as friends and leave their border open. Or they may see each other as enemies and arm. Wendt described three cultures of anarchy: Hobbesian (enemies), Lockean (rivals) and Kantian (friends). These understandings are made by people, so they can also change. Some regions have moved toward the Kantian culture.", points:["Contrasts Wendt with the view that anarchy has fixed effects", "Explains that shared ideas and identities shape how states see each other", "Applies this to the two pairs of states", "Mentions the three cultures or that these understandings can change"]},
    {id:"e2u22-l4-x3", after:3, type:"order", q:"Put the stages of the norm life cycle in order, using the end of empire as the example.", items:[
      {t:"Anti-colonial leaders and movements say that peoples have a right to self-determination.", why:"Emergence: norm entrepreneurs make the case for a new standard."},
      {t:"After 1945, many colonies win independence and join the UN.", why:"Cascade: after the tipping point, more and more states hold the new view."},
      {t:"In 1960 the UN General Assembly adopts Resolution 1514 with no votes against.", why:"Still the cascade: the norm has spread so far that no state votes against it."},
      {t:"Almost no government openly defends colonial rule.", why:"Internalization: the norm is taken for granted."}
    ]},
    {id:"e2u22-l4-x7", after:4, type:"spot", q:"A student’s paragraph on constructivism. Tap the claims that are wrong.", ask:"wrong", parts:[
      "Constructivism became prominent in IR from around 1990. ",
      {t:"Constructivists argue that identities shape what states want.", flag:false, why:"Fine. Identity shaping interests is a core constructivist claim."},
      " ",
      {t:"Constructivists deny that weapons and money are real.", flag:true, why:"They accept material facts. They argue that what those facts mean depends on shared understandings."},
      " ",
      {t:"Wendt argued that self-help is not built into anarchy.", flag:false, why:"Fine. That is the point of “anarchy is what states make of it”."},
      " ",
      {t:"Because norms are ideas, they can never change state behavior.", flag:true, why:"Constructivists argue the opposite. Norms such as the rejection of colonial rule have changed behavior deeply."},
      " ",
      {t:"Norms only ever spread from powerful Western states to everyone else.", flag:true, why:"Acharya’s work on norm localization and the role of anti-colonial movements show that norms can come from many places and be reshaped by them."}
    ]},
    {id:"e2u22-l4-x9", after:4, type:"mcq", q:"Which criticism of the ASEAN Way does the lesson report, even from some constructivists?", options:[
      {t:"Non-interference makes it hard to respond firmly to crises inside members.", ok:true, why:"Right. The same norm that helped keep peace between members can stop the group from acting on problems inside a member state."},
      {t:"It has led members into frequent wars with each other.", why:"Supporters argue the opposite: its norms made war between members far less likely."},
      {t:"It was imposed on Southeast Asia by a distant great power.", why:"The ASEAN Way grew from the members’ own habits. Acharya studied it as an example of local norms."},
      {t:"It requires members to vote by simple majority on every issue.", why:"The ASEAN Way stresses consensus, not majority voting."}
    ]}
   ],
   apply:{intro:"Notice ideas, identities and norms in action. Use public sources only.", tasks:[
     {t:"Find an identity at work", how:["Find a speech or statement by a government leader on foreign policy. Official government websites often publish them.","Copy one phrase where the leader describes what kind of country theirs is (“a peaceful nation”, “a bridge between regions”, “a defender of…”).","Write how that identity might make some policies seem natural and others unthinkable."], write:"The speech… The identity phrase… Policies it makes natural… Policies it rules out…"},
     {t:"Trace a norm", how:["Choose a norm in world politics. For example, against using child soldiers, for protecting refugees, or against colonial rule.","Look up when it began to be argued for, and by whom.","Note one sign of a cascade (a treaty, resolution or wave of adoptions) and one sign that it is or isn’t internalized today."], write:"The norm… Who argued for it first… Sign of a cascade… Internalized? Evidence…"}
   ], proof:"Notes on one leader’s identity language and its effects, and one norm traced through its life cycle."},
   read:[
    {book:"eirt", where:"Chapter 4 “Constructivism” (Sarina Theys)", note:"Read it after this lesson: it adds the different branches of constructivism and an example."},
    {book:"ospol", where:"Chapter 14, section 14.6 “The Liberal and Social Worldview”, part on constructivism", note:"A short, gentle introduction to constructivism and norms."}
   ]
  },
  /* ===================== LESSON 8 · The English School ===================== */
  {id:"e2u22-l9", title:"The English School: a society of states", minutes:85,
   hook:{q:"During the Cold War, did the United States and the Soviet Union keep embassies in each other’s capitals?", options:["Yes, for the whole Cold War","No, not between 1947 and 1991","Only after the 1962 crisis","Only at the United Nations in New York"], answer:0, reveal:"**Yes.** The two governments had exchanged ambassadors in 1933, and they kept their embassies open through the whole Cold War, even at its worst moments. Bitter rivals still followed shared rules about diplomats. For one group of scholars, the English School, rules like these show that states form a kind of society, even without a government above them."},
   goals:[
     "Tell an international system from an international society, in Hedley Bull’s sense",
     "Name the institutions of international society and spot them in the news",
     "Place the English School between realism and liberalism using Martin Wight’s three traditions",
     "Explain the pluralist–solidarist debate and the critique of the “expansion” story"
   ],
   learn:[
    {h:"Order without a government", body:[
      {lead:"Why is there so much order in a world with no government?"},
      "The **[[english-school|English School]]** is a group of scholars, many of them based in Britain from the late 1950s. Their question falls between realism and liberalism. Realists stress conflict; liberals stress cooperation. The English School asks how states keep a working order even when they compete.",
      "Its classic text is Hedley Bull’s *The Anarchical Society* (1977). Bull, an Australian who taught in Britain, separated two things:",
      {table:[
        ["","International system","International society"],
        ["What it is","States interact enough to affect each other’s plans","States see themselves as bound by common rules and share common institutions"],
        ["Everyday picture","Strangers on a crowded road","Neighbors who follow and defend shared rules"],
        ["Example","Rival empires that trade and fight but recognize no common rules","States that exchange ambassadors, sign treaties and accept each other’s sovereignty"]
      ]},
      "So an [[international-society|international society]] is more than contact. Its members accept that rules bind them, even when they break some of them.",
      {h:"Your turn 1"},
      "Go back to the 1962 crisis (Lesson 2). In your notes, list **two** things that show an international society at work, and **one** thing that looks more like a bare system. The answer is at the start of the next part."
     ]},
    {h:"The institutions of international society", body:[
      "**Answer to Your turn 1 (a model).** Society: the two governments kept talking through ambassadors and letters; they debated in the UN Security Council; U Thant acted as a go-between. System: the arming and threats, such as the missiles and the naval quarantine.",
      "Bull argued that international society rests on **institutions** in a broad sense. He did not mean only organizations. He meant deep, shared practices. He named five:",
      {list:[
        "**Diplomacy**: sending envoys, talking and negotiating, under agreed rules. See [[diplomacy]].",
        "**International law**: treaties and customs that states accept as binding. See [[international-law|international law]].",
        "**The balance of power**: a shared interest in stopping any one state from dominating.",
        "**Great powers’ special responsibilities**: the strongest states are expected to help manage order.",
        "**War**, fought within agreed limits: even war has rules, such as how prisoners must be treated."
      ]},
      {ex:"Under the 1961 Vienna Convention on Diplomatic Relations, the host country’s police cannot enter an embassy without the ambassador’s consent. Diplomats cannot be tried in the host country’s courts unless their own government gives up that protection. Governments keep these rules even with countries they dislike, because they want their own diplomats protected. For the English School, everyday rules like these show a society of states at work.", label:"Example: why embassies are protected"},
      {h:"Your turn 2"},
      "Invented news items. In your notes, name which of Bull’s five institutions each one shows. The answers are at the start of the next part.",
      {ol:[
        "Two governments that are not on speaking terms still let their ambassadors meet in secret.",
        "A court ruling settles where the sea border between two countries lies, and both accept it.",
        "Several states form an alliance so that a rising power cannot dominate their region.",
        "The five permanent members of the UN Security Council hold extra talks on a crisis.",
        "An army releases prisoners of war at the end of a conflict, as the rules of war require."
      ]}
     ]},
    {h:"Three traditions", body:[
      "**Answer to Your turn 2.** (1) Diplomacy. (2) International law. (3) The balance of power. (4) Great powers’ special responsibilities. (5) War fought within agreed limits.",
      "Martin Wight, another founder, described three traditions of thought about world politics. He named each one after thinkers. The middle one is named after **Grotius**, a Dutch lawyer of the 1600s who wrote about the laws of war and peace. The English School places itself in this middle tradition:",
      {table:[
        ["Tradition","Picture of world politics","Close to"],
        ["Realist (Hobbes, Machiavelli)","A state of war","Realism"],
        ["Rationalist (Grotius)","A society of states with shared rules","The English School"],
        ["Revolutionist (Kant)","A community of humankind","Liberal cosmopolitanism (one human community)"]
      ]},
      {fig:'<svg viewBox="0 0 340 150"><defs><marker id="e2u22-l9-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M20 40 L320 40" stroke-width="2" marker-start="url(#e2u22-l9-a)" marker-end="url(#e2u22-l9-a)"/><circle class="d-rose" cx="40" cy="40" r="10" stroke-width="2"/><circle class="d-gold" cx="170" cy="40" r="10" stroke-width="2"/><circle class="d-sage" cx="300" cy="40" r="10" stroke-width="2"/><text x="40" y="76" text-anchor="middle">Realist</text><text class="s" x="40" y="94" text-anchor="middle">a state</text><text class="s" x="40" y="110" text-anchor="middle">of war</text><text x="170" y="76" text-anchor="middle">Rationalist</text><text class="s" x="170" y="94" text-anchor="middle">a society of states</text><text class="s" x="170" y="110" text-anchor="middle">(English School)</text><text x="300" y="76" text-anchor="middle">Revolutionist</text><text class="s" x="300" y="94" text-anchor="middle">one human</text><text class="s" x="300" y="110" text-anchor="middle">community</text><text class="s" x="170" y="142" text-anchor="middle">Martin Wight’s three traditions</text></svg>', alt:"A line with three points. On the left, Realist: a state of war. In the middle, Rationalist: a society of states, the English School. On the right, Revolutionist: one human community.", cap:"The English School sees itself in the middle: more order than realists expect, less unity than revolutionists hope for."},
      "The English School takes from Grotius the idea that states are bound by law even without a world government."
     ]},
    {h:"Pluralists and solidarists", body:[
      "English School scholars divide on how much states should share:",
      {list:[
        "**Pluralists** (Bull in much of his work, Robert Jackson) say international society should rest on a few basic rules. Above all, these are sovereignty and non-intervention. Their reason is that states disagree about values.",
        "**Solidarists** (for example Nicholas Wheeler, *Saving Strangers*, 2000) say states can and should agree on more. This includes protecting people from mass atrocities. The debate feeds into the [[responsibility-to-protect|Responsibility to Protect]], which Unit 23 covers."
      ]},
      "Both sides want order. They disagree about whether outside states may act inside another state’s borders, and when. Each position has a real risk. Pluralists worry that a right to intervene will be abused by strong states. Solidarists worry that strict non-intervention leaves people unprotected.",
      {h:"Your turn 3"},
      "Invented case: a government is attacking its own people in one region, and thousands are fleeing. Write 3–5 sentences in your notes comparing how a pluralist and a solidarist would see it. Checklist: (1) state each view fairly; (2) give each side’s main worry; (3) don’t decide who is right, but say what evidence or conditions might matter. A model answer is at the start of the next part."
     ]},
    {h:"The expansion story and its critics", body:[
      "**Answer to Your turn 3 (a model).** A pluralist would stress sovereignty and non-intervention. Outside states should push through diplomacy and aid, not force, because a right to intervene can be abused by the strong. A solidarist would argue that international society should protect people from mass atrocities, even inside a state’s borders. Their worry is that doing nothing leaves people to die. What might matter: how large the killing is, whether the UN Security Council agrees, and whether action would make things better or worse.",
      "In *The Expansion of International Society* (1984), Bull and Adam Watson told how a European society of states spread to cover the world. Critics point out that this story mostly looks out from Europe. Societies in Asia, Africa and the Americas had their own long-standing rules for relations between states. And the “expansion” happened largely through conquest and colonial rule.",
      "Gerrit Gong (1984) showed how European powers used a **[[standard-of-civilization|“standard of civilization”]]** to decide who counted as a full member. States such as China, Siam (now Thailand) and the Ottoman Empire were treated as unequal until they passed European tests. This was done through unequal treaties and special legal privileges for Europeans. Postcolonial scholars build on this point (Lesson 10)."
     ]},
    {h:"Both cases through the English School", body:[
      "**October 1962.** Even at the brink, the two superpowers kept talking through ambassadors, letters and the UN. Both treated the crisis as something great powers had a special responsibility to manage. Afterwards they built new shared practices of crisis management. **What the lens misses:** order nearly failed through near-accidents that no shared rule prevented. And Cuba had little say in this society of great powers.",
      "**The ozone treaty.** Here the English School sees international law working well. A treaty, joined by every state, set binding rules that governments kept and tightened. **What the lens misses:** it says less about the scientists, firms and money that made the rules possible.",
      {key:"The English School asks what shared rules hold states together. Order among rivals rests on institutions such as diplomacy and international law."}
     ]},
    {h:"Key terms", body:[
      {terms:["english-school","international-society","diplomacy","international-law","standard-of-civilization"]}
     ]}
   ],
   try:[
    {id:"e2u22-l4-x4", after:0, type:"sort", q:"In Hedley Bull’s terms, is each case closer to an international system or an international society?", buckets:["International system","International society"], items:[
      {t:"Two rival empires trade and fight but recognize no common rules or each other’s legitimacy.", b:0, why:"They affect each other’s plans but share no rules: a system, not a society."},
      {t:"States exchange ambassadors and protect each other’s embassies, even during disputes.", b:1, why:"Shared rules and institutions such as diplomacy are the marks of a society."},
      {t:"Governments sign treaties and generally expect each other to keep them.", b:1, why:"States expect treaties to bind them. For Bull, that shared law is a core institution of a society of states."},
      {t:"Armies on a frontier watch each other, with no agreements or contact between their rulers.", b:0, why:"Interaction without shared rules or common institutions is a system."},
      {t:"States accept each other’s sovereignty and agree on rules for when war may be fought.", b:1, why:"Accepting each other and agreeing on limits to war are shared rules: the marks of a society of states."}
    ]},
    {id:"e2u22-l9-x1", after:1, type:"mcq", q:"For the English School, why do governments keep the rules protecting diplomats even with countries they dislike?", options:[
      {t:"Each wants its own diplomats protected, so all share an interest in the rules.", ok:true, why:"Right. Shared rules serve everyone, so even rivals keep them. That shared practice is what makes a society of states."},
      {t:"A world government punishes any state that breaks the rules.", why:"There is no world government. The English School explains order within anarchy."},
      {t:"Diplomats are protected only between allies.", why:"The rules apply between rivals too, which is why they are such a good example."},
      {t:"Because diplomacy has no real effect, nobody bothers to break the rules.", why:"Diplomacy matters a great deal. States keep the rules because they value them."}
    ]},
    {id:"e2u22-l4-x5", after:2, type:"match", q:"Match each of Martin Wight’s three traditions to its picture of world politics.", pairs:[
      ["Realist (Hobbes, Machiavelli)","A state of war in which each looks after itself","The realist tradition stresses conflict and self-help."],
      ["Rationalist (Grotius)","A society of states bound by shared rules","This middle way is where the English School places itself."],
      ["Revolutionist (Kant)","A community of all humankind","The revolutionist tradition looks beyond states to humanity as a whole."]
    ]},
    {id:"e2u22-l4-x6", after:3, type:"mcq", q:"Fatima argues that international society should rest only on sovereignty and non-intervention. She says states disagree too much about values to agree on more. Which English School position is this?", options:[
      {t:"Pluralism", ok:true, why:"Right. Pluralists want a thin set of rules that states with different values can all live with."},
      {t:"Solidarism", why:"Solidarists argue the opposite: that states can agree on more, such as protecting people from mass atrocities."},
      {t:"Offensive realism", why:"Offensive realism is a realist theory about seeking as much power as possible. It is not a position within the English School."},
      {t:"Complex interdependence", why:"That is Keohane and Nye’s liberal ideal type, not an English School position."}
    ]},
    {id:"e2u22-l9-x2", after:4, type:"mcq", q:"What was the “standard of civilization”, as Gerrit Gong described it?", options:[
      {t:"A European test for who counted as a full, equal member of international society.", ok:true, why:"Right. States that failed it, such as China, Siam and the Ottoman Empire, were treated as unequal, through unequal treaties and special privileges for Europeans."},
      {t:"A UN list of the world’s most developed countries.", why:"The standard came long before the UN. It was used by European powers in the 1800s."},
      {t:"A rule that all states must be treated as equals.", why:"It did the opposite: it was used to treat some states as unequal."},
      {t:"A measure of military power used by realists.", why:"It was a legal and cultural test, not a measure of military power."}
    ]}
   ],
   apply:{intro:"Look for the rules of international society around you. Use public sources only.", tasks:[
     {t:"Spot international society in the news", how:["Over a few days, watch for news stories about ambassadors, embassies, treaties or summits.","Pick one and name which of Bull’s five institutions it shows.","Write one sentence on what would happen if states stopped following that rule."], write:"The story… The institution it shows… What would happen without it…"}
   ], proof:"Notes on one news story that shows an institution of international society, and what would happen without it."},
   read:[
    {book:"eirt", where:"Chapter 3 “The English School” (Yannis A. Stivachtis)", note:"Read it for the full picture of international society and the pluralist–solidarist debate."}
   ]
  },
  /* ===================== LESSON 9 · Who is theory for? Marxist and feminist lenses ===================== */
  {id:"e2u22-l5", title:"Who is theory for? Marxist and feminist lenses", minutes:90,
   hook:{q:"In 1981 the Canadian scholar Robert Cox wrote a sentence that many IR students learn by heart: “Theory is always for ___ and for some purpose.” Which word completes it?", options:["someone","everyone","no one","the state"], answer:0, reveal:"**Someone.** “Theory is always for someone and for some purpose.” Cox meant that every theory starts from somewhere and serves some interests, even when it claims to be neutral. This lesson starts from his idea, then looks at two lenses that ask who gains and who is left out: Marxist lenses and feminist lenses."},
   goals:[
     "Tell problem-solving theory from critical theory, using Cox’s idea",
     "Use Marxist and world-systems ideas, including core, periphery and hegemony, and state their critiques",
     "Explain what feminist IR adds, using Enloe’s and Tickner’s work",
     "Use both lenses on the two test cases"
   ],
   learn:[
    {h:"Who is the theory for?", body:[
      {lead:"Imagine a factory’s efficiency report. It asks how to make the production line run faster. A different report might ask who works the line, how much they are paid and who owns the profits. Both are useful; they serve different people."},
      "Robert Cox made this into a distinction between two kinds of theory:",
      {list:[
        "**Problem-solving theory** takes the world as it is and asks how to make it run smoothly.",
        "**[[critical-theory-ir|Critical theory]]** asks how the current order came about, whose interests it serves and how it could change."
      ]},
      "Cox did not say problem-solving theory is useless. It is often exactly what a manager or a minister needs. His point was that it hides its own starting point: it treats the present order as natural.",
      "The lenses in this lesson and the next share Cox’s starting point but look at different things. Marxist lenses look at **class and the world economy**. Feminist lenses look at **gender**. Postcolonial lenses (Lesson 10) look at **empire and its legacies**.",
      {h:"Your turn 1"},
      "Two invented report titles. In your notes, write whether each is **problem-solving** or **critical**. Then write one critical question you could ask about the first one. The answer is at the start of the next part.",
      {ol:[
        "“How to speed up customs checks at our container ports”",
        "“Who profits from the global shipping system, and how did it come to work this way?”"
      ]}
     ]},
    {h:"Marxist lenses: class and the world economy", body:[
      "**Answer to Your turn 1.** (1) Problem-solving: it takes the port system as given and asks how to make it run faster. (2) Critical: it asks who benefits and how the order came about. A critical question about the first: “Who gains from faster checks, and who bears the costs, such as dock workers or small exporters?”",
      "Marxist lenses start from {{karl-marx|Karl Marx}}’s argument that the way a society produces wealth shapes its politics. Capitalism, he argued, divides those who own the means of production ([[bourgeoisie]]) from those who sell their labor ([[proletariat]]). In IR, the key move is to look at the **world** economy.",
      "Unit 3 introduced [[dependency-theory|dependency theory]] and [[world-systems-theory|world-systems theory]]. Here is a short reminder, and what they add to IR:",
      {list:[
        "**Lenin** wrote *Imperialism, the Highest Stage of Capitalism* (written 1916, published 1917). He argued that rivalry among capitalist powers for markets and colonies drove imperial expansion and the First World War.",
        "**Dependency theory** was built largely by Latin American economists and sociologists in the 1950s and 1960s. It argued that poorer countries stayed poor partly because of how they were tied into the world economy.",
        "**World-systems theory** comes from Immanuel Wallerstein (*The Modern World-System*, first volume 1974). It divides the world economy into a **core**, a **semi-periphery** and a **periphery**."
      ]},
      {fig:'<svg viewBox="0 0 340 372"><defs><marker id="e2u22-l5-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><circle class="d-gold" cx="170" cy="150" r="140" stroke-width="2"/><circle class="d-lup" cx="170" cy="150" r="92" stroke-width="2"/><circle class="d-rose" cx="170" cy="150" r="44" stroke-width="2"/><text x="170" y="36" text-anchor="middle">Periphery</text><text x="170" y="84" text-anchor="middle">Semi-periphery</text><text x="170" y="155" text-anchor="middle">Core</text><path class="d-ink" d="M300 132 L218 132" stroke-width="2" marker-end="url(#e2u22-l5-a)"/><path class="d-ink" d="M218 170 L300 170" stroke-width="2" marker-end="url(#e2u22-l5-a)"/><path class="d-ink" d="M20 316 L58 316" stroke-width="2" marker-end="url(#e2u22-l5-a)"/><text class="s" x="66" y="320">inward: raw materials, low-wage</text><text class="s" x="66" y="335">work and profits flow to the core</text><path class="d-ink" d="M58 352 L20 352" stroke-width="2" marker-end="url(#e2u22-l5-a)"/><text class="s" x="66" y="356">outward: high-value goods, loans, tech</text></svg>', alt:"Three nested circles: the core in the center, the semi-periphery around it and the periphery on the outside. One arrow points inward toward the core, another points outward. A legend explains that raw materials, low-wage work and profits flow inward to the core, while high-value goods, loans and technology flow outward.", cap:"Core and periphery in world-systems theory. Countries can move between zones over time; the semi-periphery has features of both."},
      "The [[core-periphery|core–periphery]] picture explains a pattern that realism ignores: why the gap between rich and poor regions can last even when no army is involved. Cox, drawing on the Italian Marxist Antonio Gramsci, added the idea of **[[hegemony]]**. Hegemony here means leadership that rests on force, and also on making one group’s interests look like common sense to everyone.",
      {h:"Your turn 2"},
      "Invented figures for one country’s exports last year, in millions of dollars:",
      {table:[
        ["Export","Value (million $)"],
        ["Cocoa beans","560"],
        ["Unprocessed gold","160"],
        ["Processed goods","80"],
        ["Total","800"]
      ]},
      "In your notes, work out the share of its exports that are raw materials (cocoa beans and unprocessed gold). Then say which zone of the world economy this pattern looks like. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: a share of exports (practice sheet)"},
      "Tap **Clear the sheet** (tap it again if it asks). Then tap A1, type `=(560+160)/800` in the bar and tap **Enter**. Tap A1 again and set **Show as** to **Percent** (if you can’t see **Show as**, scroll down). Use your browser’s Back button to return."
     ]},
    {h:"Critiques, and both cases through a Marxist lens", body:[
      "**Answer to Your turn 2.** Raw materials: 560 + 160 = 720. Share: 720 ÷ 800 = 0.9, or **90%**. Selling mostly raw materials and buying finished goods is the **periphery** pattern in world-systems theory. (Real countries can move between zones over time.)",
      "**Critiques.** Critics say Marxist lenses reduce politics to economics. In 1914, most workers backed their nations, not their class. They add that fast growth in some closely linked economies, such as South Korea’s, challenges strong dependency claims. Defenders reply that inequality between and within countries remains central and neglected.",
      "**October 1962.** A Marxist sees a clash between two economic systems. Cuba’s revolutionary government had taken over US-owned businesses in 1960. The United States had responded with a trade embargo. This lens ties the superpower showdown to that conflict over property and development.",
      "**The ozone treaty.** A Marxist asks who made the chemicals and who would pay to replace them. Rich countries had made and used most CFCs. Developing countries argued that they should not pay for a problem they had not caused. China and India joined the treaty only after the 1990 decision to create a fund that pays for their switch. The bargain was about money as much as science.",
      "**What the lens misses.** In 1962 the decisive moves were about missiles and threats, not property. In the ozone case, the lens says less about how scientists changed what governments believed."
     ]},
    {h:"Feminist IR: where are the women?", body:[
      "In *Bananas, Beaches and Bases* (1989), the American scholar Cynthia Enloe asked a simple question of world politics: **where are the women?** She found them everywhere the usual story ignored. They worked on banana plantations and cleaned hotels for international tourists. They were married to diplomats, doing unpaid work that kept diplomacy running. They worked around military bases, and moved abroad as domestic workers. Her conclusion: “the personal is international”, and the international is personal.",
      "**[[feminist-ir|Feminist IR]]** builds on the wider [[feminist-theory|feminist theory]] from the sociology units. It does more than “add women”. It uses a **[[gendered-lens|gendered lens]]**: looking at how ideas about masculinity and femininity shape what counts as strength, security and serious politics.",
      {list:[
        "**J. Ann Tickner**, in *Gender in International Relations* (1992), argued that core ideas such as security, power and the rational state had been defined around one masculine ideal. She proposed a broader idea of security that includes freedom from poverty and from violence at home.",
        "**Carol Cohn** (1987) studied the language of US nuclear strategists. She found that cold, technical terms such as “collateral damage” made it hard to speak about human costs. Anyone who did speak about them risked being seen as soft.",
        "In October 2000 the UN Security Council adopted **Resolution 1325** on Women, Peace and Security. It recognized women’s roles in preventing and settling conflict. Feminist researchers and activists had pushed for this step."
      ]},
      {h:"Your turn 3"},
      "Read this invented case. Then write 3–4 sentences in your notes using a gendered lens. Checklist: (1) ask Enloe’s question; (2) name one kind of work or experience the official talks leave out; (3) say how ideas of “toughness” might shape the talks. A model answer is at the start of the next part.",
      {ex:"After a civil war, twelve negotiators meet to agree on a ceasefire. All twelve are army officers. During the war, local women’s groups arranged food deliveries and short local truces between villages. The talks focus on dividing territory and on which side looks stronger.", label:"Your turn 3: the case"}
     ]},
    {h:"Gender as a structure, and debates", body:[
      "**Answer to Your turn 3 (a model).** Where are the women? They are not at the table, although women’s groups kept people fed and arranged local truces during the war. That work, and knowledge of what villages need, is left out of the talks. If the negotiators fear looking weak, they may focus on territory and toughness. Then they may miss food, safety and return home, which matter most to ordinary people.",
      "Feminist scholars treat gender as a **structure**, as well as a fact about individuals. Shared expectations about men and women shape who becomes a soldier or a diplomat, whose work is paid, and which concerns count as “serious”. These expectations shape the choices of men too.",
      "**Critiques and debates.** Some critics argue that gender matters less than power or class in explaining war. Within feminism, most scholars reject the stereotype that women are “naturally peaceful”. Chandra Talpade Mohanty (1984) warned Western feminists against speaking for women in the [[global-south|Global South]] as one victimized group. Feminists reply that leaving gender out is itself a choice that hides evidence. Many study everyday lives through interviews rather than statistics."
     ]},
    {h:"Both cases through a gendered lens", body:[
      "**October 1962.** The ExComm advisers who debated nuclear war were all men. Accounts of the crisis are full of talk of toughness, nerve and not appearing weak. A gendered lens asks how those ideas narrowed the options that felt acceptable. It also asks who would have paid the costs: millions of civilians who were never asked.",
      "**The ozone treaty.** A gendered lens asks who was in the room and whose knowledge counted. It also looks at how the harm falls: on outdoor workers, on farmers and on people with little access to health care. **What the lens misses:** gender alone doesn’t explain why the crisis ended without war, or why the treaty worked.",
      {key:"Critical lenses ask who a theory serves. Marxist lenses follow money and class across the world economy; feminist lenses ask where the women are and how gender shapes power."}
     ]},
    {h:"Key terms", body:[
      {terms:["critical-theory-ir","core-periphery","semi-periphery","hegemony","feminist-ir","gendered-lens"]}
     ]}
   ],
   try:[
    {id:"e2u22-l5-x8", after:0, type:"explain", q:"A government report asks how to make a country’s garment factories more efficient. Using Robert Cox’s distinction, explain how a critical theorist would read the same situation differently.", size:"3–5 sentences", model:"Cox argued that ‘theory is always for someone and for some purpose’. The report is problem-solving theory. It takes the world as given, with its factories, wages and trade rules, and asks how to make it run more smoothly. A critical theorist asks how that order came about, whose interests it serves and how it could change. They might ask who works the lines, how much they are paid and who owns the profits. They might also ask why the country is placed where it is in the world economy. A world-systems lens might call that place the periphery. Both are useful, but they serve different people.", points:["Explains the meaning of ‘theory is always for someone and for some purpose’", "Describes problem-solving theory as taking the world as given", "Describes critical theory as asking how the order arose, whose interests it serves and how it could change", "Applies the critical questions to the garment factories"]},
    {id:"e2u22-l5-x3", after:1, type:"mcq", q:"Oluwaseun reads that a country exports mostly unprocessed cocoa and imports most of its chocolate and machinery. Which lens explains this pattern most directly?", options:[
      {t:"World-systems theory: the periphery sells raw materials and buys high-value goods.", ok:true, why:"Right. This is the core–periphery pattern of trade that Wallerstein and dependency theorists described."},
      {t:"The security dilemma: the country is arming against its neighbors.", why:"Nothing here concerns weapons or fear. The security dilemma is a realist idea about arms build-ups."},
      {t:"Wendt’s Kantian culture: the country sees its trading partners as friends, so it trusts them.", why:"Friendship might affect trade, but it doesn’t explain why the country sells raw materials and buys finished goods."},
      {t:"Pluralism in the English School: states agree only on sovereignty.", why:"Pluralism concerns how many rules international society shares, not trade patterns."}
    ]},
    {id:"e2u22-l5-x9", after:2, type:"mcq", q:"Why did China and India join the ozone treaty only after 1990, according to a Marxist reading?", options:[
      {t:"A fund was created to pay for their switch to safer chemicals.", ok:true, why:"Right. They had argued that rich countries caused most of the problem. The bargain was about who pays. Rich countries had made and used most CFCs, so poorer countries asked for help before taking on the costs."},
      {t:"They were not allowed to join the treaty before 1990, because of a rule on membership.", why:"The treaty was open to every state. The question was whether joining was affordable and fair."},
      {t:"They had never used any CFCs.", why:"Both used CFCs, and use was growing. That is why the cost of switching mattered."},
      {t:"A great power threatened them with war.", why:"No threat of force was involved. The issue was money and fairness."}
    ]},
    {id:"e2u22-l5-x4", after:3, type:"mcq", q:"Which statement best describes what a gendered lens does in IR?", options:[
      {t:"It asks how ideas about gender shape power and security.", ok:true, why:"Right. It looks at how ideas about masculinity and femininity shape power, security and what counts as serious politics, as well as where women are. Feminist IR goes beyond counting women: it examines how gender shapes the concepts and choices of world politics."},
      {t:"It argues that women are naturally more peaceful than men.", why:"Most feminist IR scholars reject that stereotype. Their focus is on how gender roles are built and used, not on fixed natures."},
      {t:"It studies only women’s organizations and ignores war and security.", why:"Feminist IR studies war and security directly, as Tickner and Cohn did."},
      {t:"It counts how many women are heads of government, and nothing else.", why:"Counting is one starting point. A gendered lens also looks at ideas, language and unpaid work."}
    ]},
    {id:"e2u22-l5-x10", after:4, type:"sort", q:"Is each claim mainly from a Marxist lens or a feminist lens?", buckets:["Marxist","Feminist"], items:[
      {t:"Profits from mining in one region mostly flow to firms and investors in another.", b:0, why:"Following profits from periphery to core is the world-systems picture."},
      {t:"Diplomacy depended on the unpaid work of diplomats’ spouses, who were mostly women.", b:1, why:"Making women’s hidden work visible is Enloe’s feminist move."},
      {t:"Leaders feared looking “soft”, and that narrowed the options they would consider.", b:1, why:"Asking how ideas of masculinity shape policy is a gendered lens."},
      {t:"Capitalist rivalry for markets and colonies drove imperial expansion.", b:0, why:"That is Lenin’s Marxist argument about imperialism."},
      {t:"A ceasefire was negotiated without the women’s groups that had arranged local truces.", b:1, why:"Asking whose experience is left out of peace talks is a feminist question, as in Resolution 1325."},
      {t:"A leading power’s economic ideas came to look like common sense everywhere.", b:0, why:"That is hegemony in Cox’s and Gramsci’s sense."}
    ]}
   ],
   apply:{intro:"Use the critical lenses on the world around you. All tasks use free public sources; keep your notes private unless you choose to share them.", tasks:[
     {t:"Ask Enloe’s question", how:["Pick one international activity you see in daily life. Examples: a tourist resort, a port, a garment label, a care worker who has moved from another country, or an airport.","Ask “where are the women?” and “whose work makes this possible?”","List three kinds of work, paid or unpaid, that the usual story would leave out."], write:"The activity… Where are the women?… Three kinds of hidden work…"},
     {t:"Follow one export", how:["Choose one country you are interested in. Look up its main exports on an official or international statistics site (for example, the World Bank or the country’s own statistics office).","Note whether its top exports are mostly raw materials or mostly processed goods.","Write one sentence on what a world-systems lens would say, and one reason that picture might be too simple."], write:"The country… Top exports… Raw or processed?… The world-systems view… Why it might be too simple…"}
   ], proof:"Notes listing three kinds of hidden work found by asking Enloe’s question, and one country’s exports read through a world-systems lens."},
   read:[
    {book:"eirt", where:"Chapters 5 “Marxism” (Maïa Pal), 6 “Critical Theory” (Marcos Farias Ferreira) and 8 “Feminism” (Sarah Smith)", note:"Read them after this lesson: each adds the theory’s history and applies it to a recent case."},
    {book:"ospol", where:"Chapter 14, section 14.7 “Critical Worldviews”", note:"A gentle introduction to Marxist and feminist lenses."}
   ]
  },
  /* ===================== LESSON 10 · Empire, race and language ===================== */
  {id:"e2u22-l10", title:"Empire, race and language: postcolonial and poststructural lenses", minutes:90,
   hook:{q:"At the 1919 Paris Peace Conference, Japan asked to add a statement on racial equality to the founding rules of the League of Nations. Its final, softer version asked for “the equality of nations and just treatment of their nationals”. What happened?", options:["It was adopted with no objections","Most members of the drafting committee voted for it, but it was not adopted","No one voted for it","Japan withdrew it before any vote"], answer:1, reveal:"**Most of the committee voted for it, but it was not adopted.** Eleven of the 17 members present voted yes, and no one voted no. But the chair, US President Woodrow Wilson, ruled that such a clause needed everyone’s agreement, and the British and US delegations had not voted for it. The episode shows that race was part of world politics when the modern field of IR began. This lesson looks at three lenses that ask about empire, race and the power of words."},
   goals:[
     "Explain postcolonial critiques of IR, including Said’s idea of Orientalism",
     "Describe how race shaped world politics and the early field of IR",
     "Explain the poststructural idea that language and stories shape what seems normal",
     "Use these lenses on both test cases, and state their critiques"
   ],
   learn:[
    {h:"The view from the former colonies", body:[
      {lead:"For centuries much of the world was ruled by European empires. Classic IR theories often treat that as background. Postcolonial scholars put it in front."},
      "**[[postcolonialism|Postcolonialism]]** studies the lasting effects of colonial rule. Unit 21 covered [[colonialism]] and [[decolonization]]. When the UN was founded in 1945, most of Africa and much of Asia was still under colonial rule.",
      "Three thinkers from outside IR shaped the lens:",
      {list:[
        "**Edward Said**, a Palestinian-American literary scholar, wrote *Orientalism* (1978). He argued that Western writing, art and scholarship had built an image of “the Orient” as exotic, backward and unchanging. This **[[orientalism|Orientalism]]** was tied to imperial power: knowledge about a people helped justify ruling them.",
        "**Frantz Fanon** was a psychiatrist from Martinique who worked in Algeria during its war of independence. He wrote *The Wretched of the Earth* (1961) about the violence of colonialism and the struggle to free minds as well as land.",
        "**Gayatri Chakravorty Spivak** wrote “Can the Subaltern Speak?” (1988). The [[subaltern]] are the most marginalized people in a colonial society. She asked whether they can be heard when others always speak for them."
      ]},
      {h:"Your turn 1"},
      "Read this invented travel article. In your notes, copy the phrases that picture the place as **exotic, backward or unchanging**, as Said described. Leave out the plain facts. The answer is at the start of the next part.",
      {ex:"“The market opens at seven every morning. Step inside and you enter a mysterious world where nothing has changed for a thousand years. The simple villagers seem to live outside history. Buses from the capital take about two hours.”", label:"Your turn 1: the article"}
     ]},
    {h:"Postcolonial critiques of IR", body:[
      "**Answer to Your turn 1.** Orientalist phrases: “a mysterious world” (exotic), “nothing has changed for a thousand years” (unchanging) and “simple villagers… outside history” (backward and unchanging). The opening times and bus times are plain facts.",
      "Postcolonial IR scholars apply these ideas to the field itself. [[sovereignty|Sovereignty]] was presented as a universal principle. Yet for a long time it was denied to colonized peoples. Recall the “standard of civilization” from Lesson 8.",
      "They argue that theories built mostly from European history show **[[eurocentrism]]**: treating Europe’s experience as the normal pattern for everyone. For example, a theory of “how states are born” based only on European wars may not fit states that were born from independence struggles.",
      "**Critiques.** Critics say postcolonialism is better at criticizing than at offering explanations that can be tested. They also say it can treat “the West” as a single bloc, and may underplay the power and choices of leaders after independence. Defenders reply that seeing whose experience a theory rests on is the first step to better theory. Lesson 11 takes up that step."
     ]},
    {h:"Race in world politics", body:[
      "In 1903 the African American scholar W. E. B. Du Bois wrote: “The problem of the twentieth century is the problem of the color-line.” He meant that racial hierarchy shaped empires, labor and law around the world, and in the United States too.",
      "Scholars who study [[race]] in IR make two points. First, racial ideas helped justify empire and decide who counted as a full member of international society. The rejected 1919 equality clause is one example. Second, these ideas shaped the early field itself.",
      "The political scientist Robert Vitalis (*White World Order, Black Power Politics*, 2015) showed how much early US IR scholarship was about race. One of the first US journals in the field was called the *Journal of Race Development* (1910). It was renamed the *Journal of International Relations* in 1919 and later became part of *Foreign Affairs* (1922). Vitalis argues that the field later forgot this history.",
      {fig:'<svg viewBox="0 0 340 238"><defs><marker id="e2u22-l10-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-rose" x="30" y="8" width="280" height="50" rx="8" stroke-width="2"/><text x="170" y="30" text-anchor="middle">1910</text><text class="s" x="170" y="48" text-anchor="middle">Journal of Race Development</text><path class="d-ink" d="M170 60 L170 84" stroke-width="2" marker-end="url(#e2u22-l10-a)"/><rect class="d-gold" x="30" y="86" width="280" height="50" rx="8" stroke-width="2"/><text x="170" y="108" text-anchor="middle">1919</text><text class="s" x="170" y="126" text-anchor="middle">Journal of International Relations</text><path class="d-ink" d="M170 138 L170 162" stroke-width="2" marker-end="url(#e2u22-l10-a)"/><rect class="d-sage" x="30" y="164" width="280" height="50" rx="8" stroke-width="2"/><text x="170" y="186" text-anchor="middle">1922</text><text class="s" x="170" y="204" text-anchor="middle">becomes part of Foreign Affairs</text><text class="s" x="170" y="232" text-anchor="middle">One early journal, three names</text></svg>', alt:"Three boxes with arrows. In 1910 the journal is called the Journal of Race Development. In 1919 it is renamed the Journal of International Relations. In 1922 it becomes part of Foreign Affairs.", cap:"One early US journal of the field, as traced by Robert Vitalis. The word “race” dropped out of its name as the field grew."},
      "**Debates.** Some scholars reply that race is one factor among many, and that class, power or nationalism often matter more. Others answer that leaving race out of the story hides real evidence about how the world order was built. Both sides agree that the history should be known.",
      {h:"Your turn 2"},
      "Use the diagram. In your notes, work out how many years passed between the journal’s founding and its becoming part of *Foreign Affairs*. Then write one sentence on what the name changes might suggest, using Vitalis’s argument. The answer is at the start of the next part."
     ]},
    {h:"Poststructuralism: how words make worlds", body:[
      "**Answer to Your turn 2.** 1922 − 1910 = **12 years**. The name changed from race to international relations. Vitalis argues that early IR openly studied race, and that later the field forgot this, so its own history looked more neutral than it was.",
      "[[poststructuralism|Poststructuralism]] looks at **language and knowledge**. It draws on the French philosopher Michel Foucault, who argued that power and knowledge are bound together. Whoever decides what counts as true knowledge also shapes what seems normal and what can be done.",
      "Poststructural scholars study [[discourse]]: the ways of talking and writing about a subject that make some actions seem natural and others unthinkable. Words are never neutral labels. Calling fighters “terrorists” or “freedom fighters” changes what seems a reasonable response.",
      {list:[
        "**Self and other.** Stories about “us” need a “them”. David Campbell (*Writing Security*, 1992) argued that US foreign policy helped build US identity by describing dangers outside it.",
        "**Pairs of opposites.** Words often come in pairs where one side is valued: civilized and barbaric, modern and backward, order and chaos. Poststructural scholars look at how such pairs work.",
        "**Questioning the field.** Richard Ashley and R. B. J. Walker asked how IR’s own words, such as “inside” the state and “outside” it, shape what scholars can see."
      ]},
      "**Critiques.** Critics say poststructuralism can slide into a view where every account is as good as any other, and that its claims are hard to test. Defenders reply that they don’t deny facts. They show how facts are selected and framed, which affects which policies feel possible.",
      {h:"Your turn 3"},
      "Read this invented speech. In your notes, list the pairs of opposite words it uses for “us” and “them”. Then write one sentence on what action the pairs make seem natural. The answer is at the start of the next part.",
      {ex:"“We are a peaceful, modern nation. They are a violent, backward regime. Our soldiers defend; their fighters terrorize. The choice is between order and chaos.”", label:"Your turn 3: the speech"}
     ]},
    {h:"Both cases through these lenses", body:[
      "**Answer to Your turn 3.** The pairs are peaceful and violent, modern and backward, soldiers who defend and fighters who terrorize, and order and chaos. They make strong action against “them” seem natural and even necessary, before any evidence about the dispute is given.",
      "**October 1962, postcolonial.** In Cuba the event is the October Crisis, yet the island appears in most accounts mainly as a launch site. Cuba had lived under a US right to intervene (the Platt Amendment, 1901–1934), and the US base at Guantánamo remains. Fidel Castro publicly set out conditions of his own, including the return of Guantánamo. But the final deal was made between Washington and Moscow without Cuba.",
      "**October 1962, poststructural.** Words did work. Kennedy’s team called its naval action a “quarantine”, not a “blockade”, partly because a blockade is an act of war under international law. One word changed how the act could be read.",
      "**The ozone treaty.** A postcolonial reader notes that the rich countries that had made most CFCs set the first rules. Poorer countries won extra time and money only by pressing for them. A poststructural reader notes how the image of an “ozone hole” made an invisible thinning of gas easy to picture and urgent to fix.",
      "**What these lenses miss.** They push the nuclear balance and the superpowers’ bargaining into the background. That is where realists say the crisis was decided. And none of them alone explains why the ozone treaty worked so well.",
      {key:"Postcolonial lenses ask what empire left behind and whose voice is missing. Race scholars show how racial hierarchy shaped the world order and the field. Poststructural lenses show how words make some actions seem normal."}
     ]},
    {h:"Key terms", body:[
      {terms:["postcolonialism","orientalism","eurocentrism","subaltern","race","poststructuralism","discourse"]}
     ]}
   ],
   try:[
    {id:"e2u22-l10-x1", after:0, type:"mcq", q:"A museum label calls a region’s people “unchanged since ancient times, living in harmony with nature, far from the modern world”. What would Edward Said say about it?", options:[
      {t:"It pictures a people as timeless and outside history, a pattern he called Orientalism.", ok:true, why:"Right. Said argued that such images, even friendly ones, treat a people as unchanging and less modern. That picture was once used to justify ruling them."},
      {t:"It is fine, because the words are positive.", why:"Said’s point was about the pattern, and insults are only part of it. A kind-sounding picture can still deny a people their history and change."},
      {t:"It is an example of the security dilemma.", why:"The security dilemma is about arms spirals. This is about how a people is pictured."},
      {t:"It shows complex interdependence.", why:"Complex interdependence is about many channels between societies. This label is about images and power."}
    ]},
    {id:"e2u22-l5-x1", after:1, type:"sort", q:"Which critical lens does each claim come from?", buckets:["Marxist or world-systems","Feminist","Postcolonial"], items:[
      {t:"Poorer countries sell raw materials cheaply and buy finished goods from richer countries at high prices.", b:0, why:"Unequal trade between periphery and core is the dependency and world-systems picture."},
      {t:"Women cleaned the tourist hotels and worked around the military bases, yet histories of foreign policy leave them out.", b:1, why:"Asking where the women are, and making their work visible, is Enloe’s feminist move."},
      {t:"Western scholarship long portrayed “the East” as exotic and backward, which helped justify ruling it.", b:2, why:"That is Said’s argument about Orientalism, the founding text of postcolonial studies."},
      {t:"Strategists who spoke about the human costs of nuclear war risked being seen as soft.", b:1, why:"Carol Cohn showed how ideas of masculinity limit what can be said. That is a gendered lens."},
      {t:"Sovereignty was called universal, but it was denied to colonized peoples for generations.", b:2, why:"Exposing the double standard of the colonial era is a postcolonial critique."},
      {t:"To understand the ozone treaty, ask which firms made the chemicals and who paid to replace them.", b:0, why:"Following money and ownership is the Marxist starting point. It is the question a Marxist asks of the ozone treaty."}
    ]},
    {id:"e2u22-l10-x2", after:2, type:"spot", q:"A student’s summary of race in IR. Tap the claims that are wrong or go beyond the lesson’s evidence.", ask:"wrong or overstated", parts:[
      {t:"Du Bois wrote in 1903 that the problem of the twentieth century was the problem of the color-line.", flag:false, why:"Fine. That is his well-known sentence from *The Souls of Black Folk*."},
      " ",
      {t:"At the 1919 Paris conference, the racial equality clause was adopted unanimously.", flag:true, why:"Wrong. Most of the committee voted for it, but it was not adopted, because the chair ruled it needed everyone’s agreement."},
      " ",
      {t:"One early US journal of the field was called the *Journal of Race Development*.", flag:false, why:"Fine. It began in 1910 and was later renamed."},
      " ",
      {t:"All scholars agree that race explains every war.", flag:true, why:"No. Scholars debate how much race matters next to class, power and nationalism. No lens explains every war."}
    ]},
    {id:"e2u22-l10-x3", after:3, type:"match", q:"Match each thinker to the idea.", pairs:[
      ["Edward Said","Western images of “the Orient” helped justify empire","*Orientalism* (1978)."],
      ["Frantz Fanon","Decolonizing minds as well as land","*The Wretched of the Earth* (1961)."],
      ["Gayatri Chakravorty Spivak","Can the most marginalized be heard when others speak for them?","“Can the Subaltern Speak?” (1988)."],
      ["W. E. B. Du Bois","The problem of the twentieth century is the color-line","*The Souls of Black Folk* (1903)."],
      ["David Campbell","Foreign policy builds national identity by describing outside dangers","*Writing Security* (1992), a poststructural study."]
    ]},
    {id:"e2u22-l10-x4", after:4, type:"mcq", q:"In 1962 Kennedy’s team chose to call its naval action a “quarantine”, not a “blockade”. Why does a poststructural scholar find this interesting?", options:[
      {t:"The word changed how the act could be read, since a blockade counts as an act of war.", ok:true, why:"Right. Poststructural scholars study how words frame actions. Choosing “quarantine” made the same ships and orders sound less like war."},
      {t:"It proves the ships were not really there.", why:"Poststructural scholars don’t deny facts. They study how facts are framed."},
      {t:"It shows that words never matter in world politics.", why:"The example shows the opposite: one word changed how an act could be read."},
      {t:"It shows the balance of power between the two navies.", why:"That would be a realist reading. This question is about language."}
    ]}
   ],
   apply:{intro:"Look for empire, race and framing in real sources. Use public sources only.", tasks:[
     {t:"Compare two outlets", how:["Choose one international event in the news this week.","Find reports on it from two outlets based in different countries or regions. Many outlets publish free English-language editions. You can use any language you read.","For each, note who is quoted, whose experience is described, and one word choice that frames the event.","Write one sentence about a voice or angle that one report includes and the other leaves out."], write:"The event… Outlet 1: who is quoted, one framing word… Outlet 2… What one includes that the other leaves out…"},
     {t:"Two words for one thing", how:["Find a news topic where two sides use different words for the same thing (for example, a wall or a fence, a protest or a riot).","Write both words and who uses each.","Write what each word makes seem natural."], write:"The topic… Word 1 and who uses it… Word 2… What each makes seem natural…"}
   ], proof:"Notes comparing how two outlets from different places reported one event, and one pair of competing words with what each makes seem natural."},
   read:[
    {book:"eirt", where:"Chapters 7 “Poststructuralism” (Aishling Mc Morrow) and 9 “Postcolonialism” (Sheila Nair)", note:"Read them after this lesson: each adds the theory’s history and applies it to a recent case."}
   ]
  },
  /* ===================== LESSON 11 · Global IR and every lens ===================== */
  {id:"e2u22-l11", title:"Global IR, and every lens on two cases", minutes:90,
   hook:{q:"The International Studies Association, founded in 1959, is one of the largest professional bodies for IR scholars. Before Amitav Acharya was elected for 2014–15, how many non-Western scholars had been elected its president?", options:["None","About a quarter","About half","Most of them"], answer:0, reveal:"**None.** Acharya, born in India, is described by the universities he works with as the first non-Western scholar elected president of the association. He used his presidential address to call for a “Global IR” that draws on ideas and histories from every region. This lesson covers Global IR, then puts all the lenses side by side on both test cases."},
   goals:[
     "Describe the Global IR agenda and ideas from several regional traditions, with care",
     "Compare all the unit’s lenses on the 1962 crisis and the ozone treaty",
     "Choose a lens to fit a question, and combine lenses without declaring a single winner"
   ],
   learn:[
    {h:"Why is there no non-Western IR theory?", body:[
      {lead:"In 2007 two scholars, Amitav Acharya and Barry Buzan, wrote a journal article. Its title asked: “Why is there no non-Western international relations theory?”"},
      "Their answer was not that other regions lacked ideas. They pointed to the dominance of Western scholarship, and to ideas elsewhere that the field had overlooked. They also pointed to the lack of money and recognition for scholars in many countries.",
      "In his 2014 presidential address, “Global International Relations (IR) and Regional Worlds”, Acharya set out an agenda for **[[global-ir|Global IR]]**. A Global IR should:",
      {ol:[
        "Be universal in a **plural** way: one field that welcomes many perspectives, not one standard that everyone must copy.",
        "Be grounded in **world history**, not only European history.",
        "Add to existing theories rather than throw them away.",
        "Treat **regions** and regionalism as central.",
        "Reject **exceptionalism**: no culture or country should be treated as uniquely special or as the model for all.",
        "Recognize many forms of **agency** (the power to act and shape events). These include resistance, norm-making and local visions of order."
      ]},
      {h:"Your turn 1"},
      "Three invented statements. In your notes, write which of the six points each one **follows** or **breaks**, with a reason. The answers are at the start of the next part.",
      {ol:[
        "“Our nation’s culture is uniquely harmonious, so the whole world should copy our model.”",
        "“To understand order in Southeast Asia, start with ASEAN’s own habits as well as European history.”",
        "“Realism still helps explain arms races, but we should test it on cases from Africa and Latin America too.”"
      ]}
     ]},
    {h:"Ideas from many traditions", body:[
      "**Answer to Your turn 1.** (1) **Breaks** point 5: it treats one culture as uniquely special and as the model for all. (2) **Follows** points 2 and 4: it starts from a region’s own history. (3) **Follows** points 3 and 2: it keeps an existing theory but tests it on world history.",
      "Global IR draws on many traditions of thought. Each one below is diverse and argued over by its own scholars. These are examples, not summaries of whole civilizations:",
      {table:[
        ["Region or tradition","Examples of ideas"],
        ["South Asia","The Arthashastra’s circle of states. Gandhi’s non-violent resistance. Nehru’s non-alignment. The Five Principles of Peaceful Coexistence agreed by India and China in 1954"],
        ["China","Recent theories by Chinese scholars who draw on older ideas: Zhao Tingyang’s tianxia (“all under heaven”), Qin Yaqing’s relational theory, and Yan Xuetong’s moral realism"],
        ["Africa","Pan-Africanism (Kwame Nkrumah and others). Ubuntu, the idea that a person is a person through other people, which some scholars apply to world politics"],
        ["Latin America","Dependency theory. The Calvo and Drago doctrines on limits to foreign intervention (1868, 1902). Ideas of national autonomy"],
        ["Islamic thought","Ibn Khaldun’s *Muqaddimah* (1377) on group solidarity (asabiyya) and the rise and fall of dynasties. Siyar, the law of war, treaties and envoys, developed by jurists such as al-Shaybani (8th century)"],
        ["The Pacific","Pacific Islands leaders’ idea of the “Blue Pacific Continent”, adopted in their 2050 Strategy (2022)"]
      ]}
     ]},
    {h:"Careful with labels, and the critiques", body:[
      {warn:"Be careful with “civilizational” labels. Critics such as William Callahan argue that some new “national schools” can serve a government’s foreign-policy aims. One example is readings of tianxia that make a ranked order sound harmonious. Global IR itself warns against exceptionalism of any kind."},
      "**Critiques.** Some mainstream scholars say good theory is already universal. Some critical scholars say Global IR is too cautious about who holds power in the field. Acharya replies that it is an agenda for widening the conversation, not a single new theory."
     ]},
    {h:"One crisis, every lens", body:[
      "Now put all the lenses side by side on October 1962. Each one asks its own first question:",
      {fig:'<svg viewBox="0 0 340 432"><rect class="d-panel" x="90" y="6" width="160" height="30" rx="8" stroke-width="2"/><text x="170" y="26" text-anchor="middle">October 1962</text><rect class="d-rose" x="8" y="46" width="112" height="32" rx="6" stroke-width="1.5"/><text x="64" y="67" text-anchor="middle">Realism</text><text class="s" x="128" y="67">Who gained or lost power?</text><rect class="d-lup" x="8" y="84" width="112" height="32" rx="6" stroke-width="1.5"/><text x="64" y="105" text-anchor="middle">Liberalism</text><text class="s" x="128" y="105">Which channels and rules helped?</text><rect class="d-gold" x="8" y="122" width="112" height="32" rx="6" stroke-width="1.5"/><text x="64" y="143" text-anchor="middle">Constructivism</text><text class="s" x="128" y="143">What did the missiles mean?</text><rect class="d-sage" x="8" y="160" width="112" height="32" rx="6" stroke-width="1.5"/><text x="64" y="181" text-anchor="middle">English School</text><text class="s" x="128" y="181">Which shared rules held?</text><rect class="d-rose" x="8" y="198" width="112" height="32" rx="6" stroke-width="1.5"/><text x="64" y="219" text-anchor="middle">Marxist</text><text class="s" x="128" y="219">Which economic systems clashed?</text><rect class="d-lup" x="8" y="236" width="112" height="32" rx="6" stroke-width="1.5"/><text x="64" y="257" text-anchor="middle">Feminist</text><text class="s" x="128" y="257">Who decided, and who would pay?</text><rect class="d-gold" x="8" y="274" width="112" height="32" rx="6" stroke-width="1.5"/><text x="64" y="295" text-anchor="middle">Postcolonial</text><text class="s" x="128" y="295">Where was Cuba’s own voice?</text><rect class="d-sage" x="8" y="312" width="112" height="32" rx="6" stroke-width="1.5"/><text x="64" y="333" text-anchor="middle">Poststructural</text><text class="s" x="128" y="333">Which words framed the acts?</text><rect class="d-rose" x="8" y="350" width="112" height="32" rx="6" stroke-width="1.5"/><text x="64" y="371" text-anchor="middle">Global IR</text><text class="s" x="128" y="371">Who else shaped the outcome?</text><text class="s" x="170" y="414" text-anchor="middle">Each question brings different evidence into view.</text></svg>', alt:"One event, October 1962, at the top, with nine lenses listed below, each with its first question. Realism: who gained or lost power? Liberalism: which channels and rules helped? Constructivism: what did the missiles mean? English School: which shared rules held? Marxist: which economic systems clashed? Feminist: who decided, and who would pay? Postcolonial: where was Cuba’s own voice? Poststructural: which words framed the acts? Global IR: who else shaped the outcome?", cap:"Nine lenses, one event. Lessons 3 to 10 gave each reading in full."},
      "**Global IR adds one more person.** U Thant of Burma (now Myanmar) was the UN’s acting Secretary-General. He sent appeals to both leaders on October 24 and helped open space for a pause. At the end of the month he flew to Havana to discuss UN checks on the missiles’ removal, which Castro refused. A field that looked only at the superpowers would miss him.",
      "**Global IR on the ozone treaty.** The head of the UN Environment Programme during the talks was Mostafa Tolba, an Egyptian scientist. Many accounts credit him with pushing governments toward agreement. Developing countries also shaped the rules: their demands produced the extra ten years and the fund.",
      {h:"Your turn 2"},
      "Now do the same for the second case. In your notes, write **one sentence each** on what these four lenses see in the ozone treaty: realism, liberalism, constructivism, and a Marxist lens. Use your notes from earlier lessons. Model answers are at the start of the next part."
     ]},
    {h:"Choosing and combining lenses", body:[
      "**Answers to Your turn 2 (models).** **Realism:** the most powerful state backed the treaty, its firms had substitutes, and no one gained a military edge. **Liberalism:** an institution with yearly reports, regular meetings and trade rules made promises easy to check and keep. **Constructivism:** scientists changed what CFCs meant, from wonder chemicals to pollutants. **Marxist:** rich countries had caused most of the damage, and poorer countries joined only when a fund paid for their switch.",
      "So which theory is right? There is no agreed winner. Each lens is strongest on some questions:",
      {table:[
        ["If you want to understand…","Start with"],
        ["Arms races, alliances and great-power rivalry","Realism"],
        ["Trade, institutions and long-run cooperation","Liberalism"],
        ["Changing identities, norms and legitimacy","Constructivism, English School"],
        ["Inequality and the world economy","Marxist and world-systems lenses"],
        ["Who is left out, and how gender, race and empire shape power","Feminist and postcolonial lenses"],
        ["How words frame what seems possible","Poststructuralism"],
        ["Ideas and agency from every region","Global IR"]
      ]},
      "Good analysts move between lenses, test each against the evidence, and notice when two lenses together explain more than either alone. In 1962, realism explains the bargain, but constructivism explains why the missiles felt intolerable. In the ozone case, liberalism explains the institution, and a Marxist lens explains the fight over who paid.",
      "When you read about any event, try three questions: **Which lens is this writer using? What would a different lens notice? Whose voice is missing?** Unit 24 comes back to these questions for reading world news.",
      {h:"Your turn 3"},
      "Invented event: three countries share a river, and the upstream country starts building a large dam. Write 4–5 sentences in your notes comparing **two** lenses of your choice. Checklist: (1) name both lenses; (2) give each lens’s first question; (3) say what evidence each would look for; (4) say what each might miss; (5) don’t declare one the winner. A model answer is at the start of the next part."
     ]},
    {h:"What to take away", body:[
      "**Answer to Your turn 3 (a model, using realism and liberalism).** A realist asks who gains power: the upstream country can now control water that its neighbors need. The realist would look at the three countries’ armies, alliances and threats. A liberal asks which rules and channels could help: a river commission, shared data on water flow, or a treaty. The liberal would look for existing agreements and trade ties. The realist might miss chances for a deal that helps all three; the liberal might miss how unequal the countries’ positions are.",
      "This unit gave you a set of lenses. None is the whole truth, and each is a tool for a job:",
      {list:[
        "**Realism** and **liberalism** explain much of war and cooperation between states.",
        "**Constructivism** and the **English School** show how ideas and shared rules shape what states do.",
        "**Marxist**, **feminist**, **postcolonial** and **poststructural** lenses ask who gains, who is left out and how words frame choices.",
        "**Global IR** widens whose ideas and history count."
      ]},
      "Units 23 and 24 use these lenses on international organizations, law, war and security. The International Studies track goes further into each theory.",
      {key:"Theories are tools, not teams. The skill is choosing the right lens for the question, combining lenses where they help, and knowing what each one leaves out."}
     ]},
    {h:"Key terms", body:[
      {terms:["global-ir","analytic-eclecticism"]}
     ]}
   ],
   try:[
    {id:"e2u22-l11-x1", after:0, type:"mcq", q:"Which statement fits Acharya’s Global IR agenda?", options:[
      {t:"Test existing theories on world history and add ideas from every region.", ok:true, why:"Right. Global IR adds to existing theories, grounds them in world history and welcomes ideas from many regions."},
      {t:"Replace realism and liberalism with one new non-Western theory.", why:"Acharya says Global IR should add to existing theories, not throw them away. It is an agenda, not one new theory."},
      {t:"Pick one civilization’s ideas as the model for all.", why:"That is exceptionalism, which Global IR rejects."},
      {t:"Study only European history, because the modern state began there.", why:"Global IR asks for grounding in world history, not only Europe’s."}
    ]},
    {id:"e2u22-l5-x5", after:2, type:"spot", q:"A magazine column about Global IR. Tap the claims that are wrong or that stereotype whole regions.", ask:"wrong or stereotyping", parts:[
      "Global IR is a growing movement. ",
      {t:"It asks the field to draw on histories and ideas from every region, not only Europe’s.", flag:false, why:"Fine. That is the heart of Acharya’s agenda."},
      " ",
      {t:"Its aim is to throw out realism and liberalism completely.", flag:true, why:"Acharya’s agenda says Global IR should add to and widen existing theories, not discard them."},
      " ",
      {t:"Ibn Khaldun wrote about group solidarity and the rise and fall of dynasties.", flag:false, why:"Fine. That is the central theme of his *Muqaddimah* (1377)."},
      " ",
      {t:"All Asian thinkers share a single view of world order.", flag:true, why:"Each tradition is diverse and argued over by its own scholars. Treating a whole region as one view is exactly what Global IR warns against."},
      " ",
      {t:"It rejects the idea that any one country’s experience is the model for all.", flag:false, why:"Fine. Rejecting exceptionalism is one of the agenda’s six points."},
      " ",
      {t:"Ideas from the Global South are valuable only when Western scholars approve them.", flag:true, why:"Global IR argues the opposite: agency and ideas from every region count on their own terms."}
    ]},
    {id:"e2u22-l5-x2", after:2, type:"match", q:"Match each scholar to the work or idea.", pairs:[
      ["Robert Cox","“Theory is always for someone and for some purpose”","Cox (1981) distinguished problem-solving from critical theory."],
      ["Immanuel Wallerstein","Core, semi-periphery and periphery","His world-systems theory began with *The Modern World-System* (1974)."],
      ["Cynthia Enloe","*Bananas, Beaches and Bases* and “where are the women?”","Her 1989 book founded much of feminist IR."],
      ["Edward Said","*Orientalism* (1978)","Said showed how knowledge about “the Orient” was tied to imperial power."],
      ["Amitav Acharya","Global IR and norm localization","His 2014 address set out the Global IR agenda."],
      ["J. Ann Tickner","*Gender in International Relations* (1992)","Tickner argued that core IR concepts were built around a masculine ideal."]
    ]},
    {id:"e2u22-l5-x6", after:3, type:"sort", q:"Each sentence comes from an analysis of the 1962 crisis. Which lens is it using?", buckets:["Realism","Liberalism","Constructivism","Postcolonial"], items:[
      {t:"The Soviet missiles were a cheap way to narrow a gap in long-range nuclear forces.", b:0, why:"Explaining the move by the balance of power is realist."},
      {t:"After the crisis, the hotline and the test ban treaty made communication and limits more reliable.", b:1, why:"Building institutions to make cooperation easier is the liberal reading."},
      {t:"US leaders saw missiles in Cuba as intolerable, but their own in Turkey as normal. This was because of how they understood their country’s role in the hemisphere.", b:2, why:"Explaining the reaction through identity and meaning is constructivist (Weldes’s argument)."},
      {t:"The deal was struck between two great powers without the government of the island where the missiles were.", b:3, why:"Pointing out that Cuba’s voice was left out is the postcolonial reading."},
      {t:"Each superpower bargained from strength. Each accepted a deal because the alternative was mutual destruction.", b:0, why:"Bargaining backed by deterrence is the realist reading."},
      {t:"Cuba had lived for decades under a US right to intervene, which shaped how its leaders saw the crisis.", b:3, why:"Placing the crisis in a longer history of domination is postcolonial."}
    ]},
    {id:"e2u22-l5-x7", after:4, type:"mcq", q:"Priya asks: “After all these lessons, which IR theory is the correct one?” What is the most accurate answer?", options:[
      {t:"None has won: each explains some questions and misses others.", ok:true, why:"Right. Analysts test several lenses against the evidence and often combine them. There is no agreed winner. The skill is choosing and combining lenses and knowing their blind spots."},
      {t:"Realism, because it is the oldest.", why:"Age doesn’t make a theory right; realism’s claimed ancestors are old, but so are many other traditions of thought."},
      {t:"Global IR, because it replaces all the others.", why:"Global IR aims to widen the field and add to existing theories, not replace them."},
      {t:"It doesn’t matter, because theories can’t be checked against evidence.", why:"Theories can be checked: by how well their expectations fit what happens, across many cases."}
    ]},
    {id:"e2u22-l11-x2", after:4, type:"explain", q:"Choose the 1962 crisis or the ozone treaty. Explain how two different lenses together explain more than either one alone.", size:"4–5 sentences", model:"In 1962, realism explains the ending well. Two nuclear powers bargained under the threat of mutual destruction, trading the missiles in Cuba for a promise not to invade and the missiles in Turkey. But realism struggles to say why US leaders treated missiles in Cuba as intolerable while their own missiles in Turkey seemed normal. Constructivism fills that gap: Weldes argued that US officials’ sense of their country’s role in the hemisphere gave the Cuban missiles their meaning. Together, the two lenses explain both why the crisis started and how it ended.", points:["Names two lenses and the case", "Says what the first lens explains well", "Says what the first lens misses", "Shows how the second lens fills that gap"]}
   ],
   apply:{intro:"Use several lenses on one real event. Use free public sources.", tasks:[
     {t:"Three lenses on this week’s news", how:["Choose one international event in the news this week.","Write one sentence each on what three different lenses from this unit would notice first.","Write one sentence on whose voice is missing from the reports you read."], write:"The event… Lens 1 notices… Lens 2 notices… Lens 3 notices… Whose voice is missing…"},
     {t:"Find an idea from another tradition", how:["Choose one idea from the Global IR table that is new to you.","Read a short, reliable introduction to it. Use an encyclopedia, a university page or the E-IR chapters on Asian and Global South perspectives.","Write what it adds to the theories in this unit, and one debate about it."], write:"The idea… Where it comes from… What it adds… One debate about it…"}
   ], proof:"Notes reading one real event through three lenses, with a missing voice, and a short summary of one idea from a non-Western tradition with a debate about it."},
   read:[
    {book:"eirt", where:"Chapter 10 “Towards a Global IR?” (Amitav Acharya)", note:"Acharya’s own short introduction to the Global IR agenda."},
    {book:"eirt", where:"Chapters 16 “Asian Perspectives” (Pichamon Yeophantong) and 17 “Global South Perspectives” (Lina Benabdallah, Victor Adetula and Carlos Murillo-Zamora)", note:"For going further into ideas from Asia, Africa and Latin America."},
    {book:"eir", where:"Chapter 4 “International Relations Theory” (Dana Gold and Stephen McGlinchey)", note:"A short review of the whole unit."}
   ]
  }
  ],
  checkpoint:["e2u22-q02","e2u22-q47","e2u22-q13","e2u22-q11","e2u22-q24","e2u22-q21","e2u22-q31","e2u22-q33","e2u22-q37","e2u22-q62","e2u22-q44","e2u22-q17"],
  cpBank:[
   {id:"e2u22-cp01", lesson:"e2u22-l1", level:1, q:"A theory says: “States want to survive. So fear of a stronger neighbor leads them to arm. So we should see arms spending rise when a neighbor grows stronger.” What is the last sentence?", options:[
     {t:"An assumption", why:"An assumption is a starting point taken as given, like “states want to survive”. The last sentence is what we should observe."},
     {t:"The mechanism", why:"The mechanism is the chain of cause and effect: fear leads to arming. The last sentence states what evidence should show."},
     {t:"An expectation", ok:true, why:"Right. Expectations say what we should see in the world if the theory is right, so evidence can count for or against it."},
     {t:"A normative claim", why:"A normative claim says what ought to happen. The last sentence predicts what will be observed; it doesn’t judge."}]},
   {id:"e2u22-cp02", lesson:"e2u22-l7", level:1, q:"An analyst says: “Country K is wise to keep building its navy until no state in its region can challenge it. It can never be sure what others intend.” Which branch of realism is this?", options:[
     {t:"Defensive realism", why:"Defensive realists, like Waltz, say states want enough power to be secure, and that grabbing too much makes others unite against them."},
     {t:"Offensive realism", ok:true, why:"Yes. Mearsheimer argues that, since intentions are uncertain, the safest position is to be the strongest power in your region."},
     {t:"Neoliberal institutionalism", why:"This is a liberal theory about how institutions help states cooperate. It doesn’t advise seeking regional dominance."},
     {t:"English School pluralism", why:"Pluralists argue about how many shared rules international society needs. They don’t advise maximizing power."}]},
   {id:"e2u22-cp03", lesson:"e2u22-l5", level:1, q:"A leading power’s ideas about how the world economy should work come to be seen everywhere as simple common sense, so few governments question them. Which idea from Cox and Gramsci describes this?", options:[
     {t:"Bandwagoning", why:"Bandwagoning is joining a rising power instead of balancing against it. It is about alliances, not ideas that seem like common sense."},
     {t:"The security dilemma", why:"The security dilemma is about defense steps that make others feel less safe. It has nothing to do with economic ideas."},
     {t:"Complex interdependence", why:"Complex interdependence describes many channels linking societies. It doesn’t explain why one group’s ideas seem natural to all."},
     {t:"Hegemony", ok:true, why:"Correct. In Cox’s use of Gramsci, hegemony is leadership resting on force and also on making one group’s interests look like common sense."}]},
   {id:"e2u22-cp04", lesson:"e2u22-l3", level:2, q:"Country M broke a fishing agreement last year. Now, when it proposes a trade deal, several partners are reluctant to sign. Which liberal idea about institutions does this show?", options:[
     {t:"Linked issues and reputations: cheating in one area costs trust in others", ok:true, why:"Right. Institutions link issues and build reputations, which makes promises easier to keep without a world government. Cheating on one deal makes partners wary of the next."},
     {t:"Relative gains: states care only about who gains more from each deal", why:"Relative gains are a realist objection to cooperation. The partners here are reacting to M’s broken promise, not comparing gains."},
     {t:"Complex interdependence: military force plays little role between these states", why:"That is one feature of complex interdependence, but it doesn’t explain why breaking one deal hurts M’s chances on another."},
     {t:"Balancing: the partners are uniting against the power of Country M", why:"Balancing means building strength or alliances against a threat. The partners are simply wary of M’s record."}]},
   {id:"e2u22-cp05", lesson:"e2u22-l4", level:2, q:"For centuries two kingdoms each tried to conquer the other outright. Today they compete hard and sometimes clash at the border, but neither tries to wipe the other off the map. In Wendt’s terms, the culture between them has moved…", options:[
     {t:"from Lockean to Kantian", why:"In a Kantian culture states are friends who settle disputes without war. These two still clash at the border, and their old aim was conquest, which is not Lockean rivalry."},
     {t:"from Hobbesian to Kantian", why:"They have dropped the aim of conquest, but border clashes show they are not friends who settle disputes without force. Rivals who accept each other’s survival are Lockean."},
     {t:"from Kantian to Hobbesian", why:"This reverses the story. Trying to destroy the other was the old pattern; the new one is rivalry with limits."},
     {t:"from Hobbesian to Lockean", ok:true, why:"Yes. Trying to conquer the other treats it as an enemy (Hobbesian). Competing while accepting its right to exist makes them rivals (Lockean). The anarchy is the same; the shared understanding changed."}]},
   {id:"e2u22-cp06", lesson:"e2u22-l4", level:2, q:"Southeast Asian governments take up a global idea about security cooperation, but reshape it to fit their own habits of consensus and non-interference. What did Acharya call this?", options:[
     {t:"A regional norm cascade", why:"A cascade is the stage when a norm spreads rapidly among many states. This case is about reshaping a norm to fit local beliefs."},
     {t:"Orientalism", why:"Orientalism, Said’s idea, is Western writing that pictured “the Orient” as backward. It isn’t about states adapting outside norms."},
     {t:"Bandwagoning", why:"Bandwagoning is joining a rising power. Here governments are adapting an idea, not joining a power."},
     {t:"Norm localization", ok:true, why:"Correct. Acharya showed that norms don’t simply flow from powerful countries; local actors adapt outside ideas to fit their own beliefs."}]},
   {id:"e2u22-cp07", lesson:"e2u22-l5", level:2, q:"Report A asks how to make the global supply chain for phones run more efficiently. Report B asks who profits along that chain, how it came about and how it could change. In Cox’s terms…", options:[
     {t:"both are critical theory, because both study the world economy", why:"The topic doesn’t decide the type. Report A takes the order as given and asks how to improve it, which is problem-solving."},
     {t:"A is problem-solving theory and B is critical theory", ok:true, why:"Right. Problem-solving theory takes the world as given and helps it run smoothly. Critical theory asks how the order arose, whom it serves and how it might change."},
     {t:"A is critical theory and B is problem-solving theory", why:"This is the wrong way round. Asking who benefits and how the order could change is what makes a theory critical."},
     {t:"both are normative theory, so evidence can’t help", why:"Neither report mainly argues what ought to be, and both can use evidence. Cox’s distinction is about whether a theory accepts or questions the existing order."}]},
   {id:"e2u22-cp08", lesson:"e2u22-l5", level:2, q:"A researcher finds that in a parliament’s security debates, members who stress refugees’ suffering are mocked as “emotional”, while those who count missiles are called “serious”. Which lens is she using?", options:[
     {t:"Feminist IR", ok:true, why:"Yes. Asking how ideas of toughness and emotion decide what counts as serious security talk is a gendered lens, like Carol Cohn’s study of nuclear strategists’ language."},
     {t:"World-systems theory", why:"World-systems theory looks at core, semi-periphery and periphery in the global economy. It does not look at whose voices count in security debates."},
     {t:"The English School", why:"The English School studies the shared rules of a society of states. It doesn’t focus on gendered ideas of strength and emotion."},
     {t:"Neorealism", why:"Neorealism explains state behavior by the structure of the system. It sets language and gender aside."}]},
   {id:"e2u22-cp09", lesson:"e2u22-l8", level:3, q:"Invented case. Country A is offered the same trade deal with its close ally B and with its rival C. Both partners would gain more than A. A signs with B but hesitates with C. Which explanation fits the “middle ground” the unit describes?", options:[
     {t:"A cares only about absolute gains", why:"If A cared only about absolute gains, it would sign both deals, since it gains from each. Its hesitation with C shows it compares gains."},
     {t:"Relative gains matter most between rivals and on security issues, and much less between close allies", ok:true, why:"Right. Grieco’s relative-gains concern is strongest with a rival, whose extra gain could become a military edge. Between allies it matters less."},
     {t:"The democratic peace requires A to sign only with democracies", why:"The democratic peace is about wars between democracies, not which trade deals to sign. Nothing says B is a democracy and C is not."},
     {t:"Under complex interdependence, military force matters most", why:"Complex interdependence says the opposite: force plays little role among closely linked states. It doesn’t explain the difference between B and C."}]},
   {id:"e2u22-cp10", lesson:"e2u22-l8", level:3, q:"A study finds that pairs of democracies in its data never fought each other. But most of those pairs were also allies facing a shared enemy. What is the most careful conclusion?", options:[
     {t:"This proves democracies are more peaceful in general", why:"The democratic peace is about pairs of democracies. Evidence that democracies are more peaceful in general is much weaker and disputed."},
     {t:"The shared enemy disproves the democratic peace completely", why:"An alternative explanation is a reason for caution, not a disproof. The pattern is strong; the question is why it holds."},
     {t:"The pattern holds, but a shared enemy may explain part of it, so correlation alone can’t show democracy causes the peace", ok:true, why:"Correct. This is Farber and Gowa’s point: another cause may be at work. Correlation is not causation, and IR theories describe tendencies that need careful testing."},
     {t:"Because the democracies were allies, institutions and norms play no role", why:"An alliance doesn’t rule out norms or institutions. Several causes may work together."}]},
   {id:"e2u22-cp11", lesson:"e2u22-l9", level:3, q:"Two rival states arm against each other. Yet they keep exchanging ambassadors, follow the rules of war in their border clashes and accept each other’s sovereignty. Which combination of lenses explains both halves best?", options:[
     {t:"Realism alone: shared rules mean nothing in an anarchy", why:"Realism explains the arming well, but it can’t easily explain why rivals keep following shared rules. The rules here are clearly shaping behavior."},
     {t:"Liberalism alone: complex interdependence means states don’t arm", why:"These states are arming, and nothing describes dense trade or many channels. Liberalism alone doesn’t fit."},
     {t:"Postcolonialism: the shared rules show Orientalism at work", why:"Orientalism is about Western images of “the Orient” that served empire. It doesn’t explain rivals following diplomatic rules."},
     {t:"Realism for the arming, and the English School for the shared rules of a society of states", ok:true, why:"Yes. Realism explains rivalry and arming under anarchy. The English School explains why rivals still act as members of an international society with shared rules and institutions."}]},
   {id:"e2u22-cp12", lesson:"e2u22-l10", level:3, q:"A scholar argues that sovereignty was presented as a universal principle. Yet in the 19th century European powers forced unequal treaties on states that, they said, did not meet their tests. Which lens is she using, and what evidence from Lesson 8 supports her?", options:[
     {t:"Neorealism; Waltz’s idea of polarity", why:"Polarity describes how power is spread among great powers. It doesn’t show how sovereignty was denied to some states."},
     {t:"Postcolonialism; Gong’s “standard of civilization”", ok:true, why:"Right. Gong showed how European powers used a “standard of civilization” to treat states such as China, Siam and the Ottoman Empire as unequal. Postcolonial scholars build on this."},
     {t:"Liberalism; Kant’s “universal hospitality”", why:"Kant’s hospitality is a condition for peace in liberal thought. It doesn’t explain unequal treaties imposed by empires."},
     {t:"Feminist IR; Enloe’s question “where are the women?”", why:"Enloe’s question is central to feminist IR. But this argument is about empire and unequal sovereignty, which the postcolonial lens examines."}]}
  ],
  codex:[
   {id:"ir-theory", title:"IR theory", aka:["International Relations theory","theories of world politics"], tags:["international relations","theory"],
    summary:"A deliberate, testable way of explaining or understanding world politics: a simplified map that tells you which actors and causes to look at.",
    levels:{
     starter:[
      "An IR theory is like a pair of glasses for looking at world politics. Different glasses bring different things into focus: power and threats, trade and rules, ideas and identities, money and inequality, or the people usually left out.",
      "Theories also work like maps. A metro map leaves out streets and parks, and that is why it is useful for finding your train. An IR theory leaves out most details so that it can show the few things it thinks matter most.",
      "Everyone who explains the news already uses some theory, often without noticing. Learning the main IR theories means you can choose your glasses on purpose, see what each pair shows well, and notice what it blurs.",
      {key:"A theory is a deliberate way of looking that can be checked against what actually happens."}
     ],
     builder:[
      "Most theories have three working parts: **assumptions** (starting points, such as “states want to survive”), a **mechanism** (a chain of cause and effect) and **expectations** (what we should see if the theory is right). Expectations are what let evidence count for or against a theory.",
      "Theories do different jobs:",
      {table:[
        ["Job","Question"],
        ["Explaining","What caused this pattern?"],
        ["Understanding","What did it mean to those involved?"],
        ["Judging (normative theory)","What ought to happen?"]
      ]},
      "The main families are realism, liberalism, constructivism, the English School, critical lenses (Marxist, feminist, postcolonial) and the Global IR agenda. Each asks a different first question, from “who has power?” to “whose voice is missing?”.",
      "Robert Cox (1981) warned that “theory is always for someone and for some purpose”, and contrasted **problem-solving theory**, which helps the current order run smoothly, with **critical theory**, which asks how that order arose and whom it serves.",
      "Use any theory with three questions: what does it explain well, what does it leave out, and whose point of view does it start from?",
      "Theories are often grouped by what they treat as the main **level of analysis** (the individual, the state or the international system, introduced in Unit 21). Realists such as Waltz work mainly at the system level; theories of foreign policy work at the state and individual levels. Asking which level an argument uses is a quick way to see what kind of explanation it offers."
     ],
     pro:[
      "IR’s history is often told as a sequence of “great debates”: idealism against realism (1930s–40s), traditionalism against behavioralism (1950s–60s), the inter-paradigm debate (1970s–80s) and positivism against post-positivism (from the late 1980s). Historians of the discipline treat this as a teaching device, not a literal record: Peter Wilson’s 1998 article “The Myth of the ‘First Great Debate’” argued that the interwar “idealists” never formed a coherent school and that the label was largely applied by their critics. Others note that the narrative is centered on Britain and the United States.",
      "There are deep disagreements about what kind of knowledge IR can produce. Martin Hollis and Steve Smith (*Explaining and Understanding International Relations*, 1990) contrasted explanation from the outside, modeled on natural science, with understanding from the inside, reconstructing actors’ meanings. Positivist approaches stress testable hypotheses and general patterns; post-positivist approaches stress that observers are part of the world they study.",
      "Kenneth Waltz distinguished a theory of **international politics**, which explains recurrent outcomes of the system, from a theory of **foreign policy**, which explains particular states’ decisions. Confusing the two is a common source of unfair criticism.",
      "Many scholars now practice what Rudra Sil and Peter Katzenstein (2010) called **analytic eclecticism**: combining mechanisms from several theories to explain a specific problem, rather than defending one paradigm against all others.",
      "A further divide is between **rationalist** theories (neorealism and neoliberal institutionalism), which treat states’ interests as given and ask how they pursue them, and **reflectivist** or constructivist approaches, which ask where interests and identities come from. Robert Keohane drew this distinction in his 1988 presidential address to the International Studies Association. Recognizing it helps explain why scholars sometimes talk past each other: they are answering different questions."
     ]
    },
    related:["realism","liberalism-ir","constructivism","english-school","marxism-ir","feminism-ir","postcolonialism-ir","global-ir","levels-of-analysis"],
    read:[{book:"eirt", where:"Introduction “Getting Started with International Relations Theory”"},{book:"eir", where:"Chapter 4 “International Relations Theory”"}],
    sources:[{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"},{t:"OpenStax Introduction to Political Science, 14.5 The Realist Worldview", url:"https://openstax.org/books/introduction-political-science/pages/14-5-the-realist-worldview"}], checked:"2026-11"},

   {id:"realism", title:"Realism", aka:["political realism","power politics"], tags:["international relations","theory","realism"],
    summary:"The family of theories that sees world politics as a competition for power and security among states in a system with no government above them.",
    levels:{
     starter:[
      "Picture a neighborhood with no police. Even decent neighbors put stronger locks on their doors and watch each other, because no one else will protect them. Realism sees world politics this way: there is no world government, so each state must look after itself.",
      "Realists say states care first about **survival**, rely on their own **power** (especially military power and the wealth behind it) and can never be fully sure what others intend. That makes trust scarce and competition common, even between countries that do not want war.",
      "Realism is not a single theory but a family. Its members agree on these starting points and disagree about why states seek power.",
      {key:"Realism: in a world without a referee, power and security come first."},
      "Realists also point out that states often keep their real plans secret, because revealing them could be used against them, which deepens mistrust."
     ],
     builder:[
      "Realism’s main branches:",
      {table:[
        ["Branch","Why states seek power","Key figure"],
        ["Classical realism","Human nature and the drive for power","Hans Morgenthau (1948)"],
        ["Neorealism (structural)","The anarchic structure of the system","Kenneth Waltz (1979)"],
        ["Offensive realism","Maximum power is the safest position","John Mearsheimer (2001)"],
        ["Neoclassical realism","System pressures filtered through domestic politics","Named by Gideon Rose (1998)"]
      ]},
      "Key concepts include **self-help** (each state relies on itself), the **national interest**, the **balance of power** (states balance against rising threats, by arming or allying) and the **security dilemma** (one state’s defensive steps make others feel less safe, starting a spiral).",
      "Realists claim ancestors in Thucydides’ history of the Peloponnesian War, the Arthashastra attributed to Kautilya, Machiavelli and Hobbes, though none of them used the word and each reading is debated.",
      "A realist explains the 1962 Cuban crisis as a struggle over the nuclear balance, ended by bargaining between two powers that could destroy each other.",
      "Realism does not say states are always at war or that leaders are wicked. It says that in a world without a referee, even cautious, well-meaning governments face pressures to compete, and that ignoring power is dangerous. Many realists therefore recommend restraint, diplomacy and a careful reading of others’ interests, rather than crusades. The naval race between Britain and Germany before 1914 is the textbook illustration of the security dilemma that realists describe."
     ],
     pro:[
      "Defensive realists (Waltz, Robert Jervis, Stephen Van Evera) argue that states seek security rather than maximum power, because expansion provokes balancing; Jervis (1978) showed that the security dilemma eases when defensive and offensive weapons can be distinguished or defense has the advantage. Offensive realists (Mearsheimer) argue that uncertainty about intentions makes regional hegemony the safest goal. Stephen Walt’s balance-of-threat theory (1987) adds geography, offensive capability and perceived intentions to raw power.",
      "Main critiques:",
      {list:[
        "It did not foresee the peaceful end of the Cold War (Gaddis, 1992).",
        "It struggles to explain lasting security communities such as the European Union or ASEAN’s record among its members.",
        "It brackets domestic politics, ideas and identity (neoclassical realism partly answers this).",
        "Feminist critics (Tickner) see a masculine model of the actor; postcolonial critics note its silence on empire.",
        "Assuming threat can be self-fulfilling."
      ]},
      "Realists reply that great-power rivalry, arms races and war keep returning, and that the theory often counsels restraint: Morgenthau opposed the Vietnam War and many realists opposed later wars they judged reckless.",
      "Realism also shapes policy debates directly. Arguments for balancing a rising power, for spheres of influence, or for avoiding wars of choice are often made in realist terms, and realist scholars are frequent public critics of foreign policies they see as overextended. This practical side helps explain why realism remains the lens many students meet first, and the one other theories most often define themselves against."
     ]
    },
    related:["neorealism","hans-morgenthau","kenneth-waltz","anarchy-ir","liberalism-ir","ir-theory"],
    read:[{book:"eirt", where:"Chapter 1 “Realism”"},{book:"ospol", where:"Chapter 14, section 14.5 “The Realist Worldview”"}],
    sources:[{t:"Stanford Encyclopedia of Philosophy: Political Realism in International Relations", url:"https://plato.stanford.edu/entries/realism-intl-relations/"},{t:"OpenStax Introduction to Political Science, 14.5 The Realist Worldview", url:"https://openstax.org/books/introduction-political-science/pages/14-5-the-realist-worldview"}], checked:"2026-11"},

   {id:"neorealism", title:"Neorealism", aka:["structural realism"], tags:["international relations","theory","realism"],
    summary:"Kenneth Waltz’s theory that the anarchic structure of the international system, not human nature, pushes states into similar competitive behavior.",
    levels:{
     starter:[
      "Imagine a game of musical chairs. Kind people and selfish people alike end up rushing for a seat when the music stops, because the rules of the game reward it. Neorealism says world politics is like that: the **structure** of the system shapes behavior more than the personalities of leaders.",
      "The structure Waltz had in mind is simple. There is no government above states (anarchy), every state must look after its own security, and states differ mainly in how much power they have.",
      "So neorealists look less at who is in charge of a country and more at how power is spread across the whole system: one dominant power, two, or several.",
      {key:"Neorealism: the shape of the system pushes states to act alike."},
      "That is why neorealists pay close attention to big shifts, such as the end of the Cold War, when the number of major powers changes."
     ],
     builder:[
      "Kenneth Waltz set out neorealism in *Theory of International Politics* (1979). He defined a political structure by three elements:",
      {ol:[
        "**Ordering principle**: anarchy, not hierarchy.",
        "**Character of the units**: under anarchy, states must all provide their own security, so they become functionally similar (“like units”).",
        "**Distribution of capabilities**: how power is spread among the great powers, which defines polarity."
      ]},
      "Because only the third element changes, neorealism explains big shifts mainly through changes in polarity. Waltz argued that a **bipolar** system, like the Cold War, is more stable than a **multipolar** one, because two superpowers watch each other closely and miscalculation is less likely.",
      "Neorealists expect states to **balance** against concentrations of power and to worry about **relative gains**, which makes cooperation fragile. Waltz was a defensive realist: he thought states seek enough power to be secure, since grabbing too much provokes others to unite.",
      "A helpful way to remember Waltz’s argument is the phrase “like units”. Because no one else will provide their security, states end up doing broadly the same jobs: raising armies, collecting taxes, running diplomacy. What differs is how capable they are. That is why, for neorealists, the number of great powers (polarity) is the most important fact about any international system, and why shifts in polarity are treated as the big turning points of world politics."
     ],
     pro:[
      "Waltz insisted that his was a theory of international politics, explaining recurrent patterns such as balancing and the rarity of lasting hegemony, not a theory of foreign policy that predicts individual decisions. Critics who test it against single decisions are, in his view, testing the wrong thing.",
      "Neorealism drew wide criticism. Richard Ashley (“The Poverty of Neorealism”, 1984) attacked its narrow view of structure. John Ruggie argued that it could not explain the shift from medieval to modern systems because it ignored changes in the character of units. Constructivists, notably Wendt (1992), argued that self-help and power politics are not logically implied by anarchy. After 1989, critics noted the theory had not foreseen a peaceful end of bipolarity.",
      "Within realism, Mearsheimer’s offensive realism (2001) kept the structural starting point but argued that states maximize relative power. Neoclassical realists added domestic factors to explain specific foreign policies.",
      "Waltz also argued, controversially, that the gradual spread of nuclear weapons could strengthen deterrence; Scott Sagan argued the opposite, and their exchange was published as *The Spread of Nuclear Weapons: A Debate* (1995; later editions).",
      "Neorealism’s legacy includes the habit of explaining outcomes through polarity, the concept of balancing as a recurrent system-level pattern, and the relative-gains argument against easy cooperation, developed by Joseph Grieco (1988). Its insistence on parsimony set the standard that later theories had to meet or reject, which is why even its critics usually begin by engaging with Waltz’s structure."
     ]
    },
    related:["realism","kenneth-waltz","levels-of-analysis","anarchy-ir"],
    read:[{book:"eirt", where:"Chapter 1 “Realism”"}],
    sources:[{t:"Stanford Encyclopedia of Philosophy: Political Realism in International Relations", url:"https://plato.stanford.edu/entries/realism-intl-relations/"}], checked:"2026-11"},

   {id:"liberalism-ir", title:"Liberalism (IR theory)", aka:["liberal internationalism","liberal institutionalism"], tags:["international relations","theory","liberalism"],
    summary:"The family of theories holding that interdependence, institutions and domestic politics can make cooperation common and conflict less likely, even without a world government.",
    levels:{
     starter:[
      "Picture neighbors with no police who all draw water from one well. They agree on a schedule, share repairs and keep a notebook of who has paid. No one forces them; the shared well and the habit of meeting make cooperation sensible.",
      "Liberalism in IR says world politics can work like that. There is no world government, but trade, travel and communication tie countries together, international organizations and rules make promises easier to keep, and what happens inside countries, such as elections, shapes how they behave abroad.",
      {warn:"“Liberal” here is a theory of world politics, not a political party or a view on domestic issues."},
      {key:"Liberalism: cooperation is possible, and ties and rules make it easier."},
      "Liberals do not say conflict disappears. They say it can be managed, and that the habits of cooperation can spread over time."
     ],
     builder:[
      "Liberalism has several strands:",
      {table:[
        ["Strand","Main idea","Key work"],
        ["Liberal internationalism","Law, open diplomacy and a league of nations can keep peace","Wilson’s Fourteen Points (1918)"],
        ["Interdependence","Ties between societies raise the costs of conflict","Keohane and Nye (1977)"],
        ["Neoliberal institutionalism","Institutions help self-interested states cooperate","Keohane, *After Hegemony* (1984)"],
        ["Democratic peace","Democracies rarely if ever fight each other","Doyle (1983)"]
      ]},
      "Its roots include Kant’s *Perpetual Peace* (1795) and Norman Angell’s *The Great Illusion* (1910), which argued that conquest no longer paid.",
      "Liberals stress **absolute gains** (is everyone better off?) where realists stress relative gains. They see many actors, including international organizations, NGOs and companies, and they argue that institutions provide information, lower the costs of making deals and build reputations, which lengthens “the shadow of the future”.",
      {warn:"“Neoliberal institutionalism” in IR is a theory of cooperation; it is not the same as “neoliberal” free-market economic policy."},
      "Liberals do not claim that cooperation is easy or automatic. They argue it is possible and often rational, and they study the conditions that make it more likely: repeated dealings, transparent information, institutions that monitor commitments, and domestic politics that reward peace and trade. The long history of bodies such as the Universal Postal Union (1874) shows how ordinary cross-border cooperation can become."
     ],
     pro:[
      "Keohane and Nye’s complex interdependence has three features: multiple channels connecting societies, no fixed hierarchy of issues, and a minor role for military force among the states concerned. They distinguished **sensitivity** from **vulnerability** interdependence, and noted that asymmetric interdependence is a source of power, a point that bridges liberal and realist thinking.",
      "The neoliberal–neorealist debate of the 1980s–90s narrowed the gap: both accepted anarchy and rational states, and argued over whether relative-gains concerns (Grieco, 1988) prevent cooperation. Snidal (1991) showed relative gains matter less with many players. Andrew Moravcsik (1997) set out a “liberal” theory centered on state preferences formed by domestic society.",
      "Critiques: realists (Mearsheimer, “The False Promise of International Institutions”, 1994–95) argue institutions mostly reflect great-power interests; Marxist and postcolonial critics argue that the liberal international order has served rich states and was built while much of the world was colonized; and interdependence can be used as a weapon (sanctions, supply chains) rather than a brake on conflict.",
      "In the 1962 crisis a liberal emphasizes communication channels, the UN’s role and the institutions built afterwards: the hotline and the Partial Test Ban Treaty (1963), and later the Non-Proliferation Treaty (opened for signature 1968).",
      "Liberal ideas strongly shaped the institutions built after 1945, from the United Nations to the Bretton Woods institutions covered in Unit 23. Supporters credit this “liberal international order” with expanding trade and reducing great-power war; critics stress its unequal benefits and the gap between its universal language and its practice. The debate about whether that order is weakening is one of the liveliest in IR today, and different liberal scholars answer it differently."
     ]
    },
    related:["democratic-peace","realism","constructivism","ir-theory","united-nations"],
    read:[{book:"eirt", where:"Chapter 2 “Liberalism”"},{book:"ospol", where:"Chapter 14, section 14.6 “The Liberal and Social Worldview”"}],
    sources:[{t:"OpenStax Introduction to Political Science, 14.6 The Liberal and Social Worldview", url:"https://openstax.org/books/introduction-political-science/pages/14-6-the-liberal-and-social-worldview"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"democratic-peace", title:"The democratic peace", aka:["democratic peace theory","liberal peace"], tags:["international relations","theory","liberalism","evidence"],
    summary:"The finding that established democracies have very rarely, if ever, fought wars against each other, and the debate about why.",
    levels:{
     starter:[
      "The democratic peace is one of the best-known patterns in IR research: **established democracies have very rarely, if ever, gone to war with each other.**",
      "It is a claim about **pairs** of democracies. It does not say democracies are peaceful in general. Democracies have fought many wars against non-democracies.",
      "Researchers offer two main reasons. Democracies may extend their habits of compromise to other democracies they trust. And elected leaders need public support, which makes risky wars harder to start.",
      "Like any pattern, it is argued over: about definitions, about other possible causes, and about how far it really reaches.",
      {key:"Democracies rarely fight each other; why, and how far that holds, is still debated."},
      "It matters because it is one of the few patterns in IR that many scholars, from several theories, accept as real, even while they argue about its causes."
     ],
     builder:[
      "The idea is often traced to Kant’s *Perpetual Peace* (1795). Michael Doyle (1983) linked Kant to modern evidence, and Bruce Russett and others tested it with large data sets. Jack Levy (1988) wrote that the absence of war between democracies “comes as close as anything we have to an empirical law in international relations”.",
      {table:[
        ["Explanation","Mechanism"],
        ["Normative (cultural)","Democracies settle disputes by compromise and extend that norm to other democracies"],
        ["Institutional (structural)","Elections, parliaments and a free press slow decisions and make costly wars politically risky"]
      ]},
      "Distinguish the **dyadic** claim (pairs of democracies rarely fight), which is strongly supported, from the **monadic** claim (democracies are more peaceful in general), which is much weaker and disputed.",
      "Correlation is not causation: alliances, wealth, trade and a shared enemy may also explain peace among democracies.",
      "Researchers test the claim with large data sets that code every pair of countries in each year as democratic or not and record any wars between them. Results depend on how “democracy” and “war” are defined, which is why the definitions are debated so closely. Even skeptics generally accept that wars between stable, well-established democracies have been extremely rare; the argument is mostly about why.",
      "The pattern is about war, usually defined in research as large-scale organized fighting between states; lesser disputes and threats between democracies do occur and are studied separately."
     ],
     pro:[
      "Main critiques:",
      {list:[
        "**Definitions and borderline cases:** the War of 1812, the 1898 Spanish–American War and Finland’s position in the Second World War (Britain declared war on Finland in December 1941) are debated, depending on how “democracy” and “war” are coded.",
        "**Small numbers before the 20th century**, when few democracies existed.",
        "**Common interests:** Farber and Gowa (1995) argued that Cold War alignment explains much of the post-1945 pattern; Christopher Layne (1994) examined near-wars between democracies and argued that power, not shared democracy, kept the peace.",
        "**Covert action:** democracies have secretly helped overthrow elected or parliamentary governments (Iran 1953, Guatemala 1954), which Sebastian Rosato (2003) and others cite against the normative explanation.",
        "**Democratization:** Mansfield and Snyder (1995) found that unstable transitions to democracy can raise the risk of war."
      ]},
      "Related work proposes a **capitalist peace** (economic development and open markets as the deeper cause), a debate that remains open.",
      "The theory has been used in policy arguments, including arguments for promoting democracy abroad. Scholars caution that the research does not show that imposing democracy by force produces peace.",
      "Methodologically, the democratic peace is a good example of how IR research works: a striking pattern is found, competing explanations are proposed, critics test alternative causes, and the original claim is narrowed and refined rather than simply accepted or rejected. It is also a reminder that a statistical regularity does not by itself tell policymakers what to do."
     ]
    },
    related:["liberalism-ir","ir-theory"],
    read:[{book:"eirt", where:"Chapter 2 “Liberalism”"}],
    sources:[{t:"OpenStax Introduction to Political Science, 14.6 The Liberal and Social Worldview", url:"https://openstax.org/books/introduction-political-science/pages/14-6-the-liberal-and-social-worldview"}], checked:"2026-11"},

   {id:"constructivism", title:"Constructivism", aka:["social constructivism (IR)"], tags:["international relations","theory","constructivism"],
    summary:"The approach that sees world politics as shaped by shared ideas, identities and norms, which make interests and power mean what they do.",
    levels:{
     starter:[
      "A raised hand means “a question” in a classroom, “I bid” at an auction and “stop” to traffic. The hand is the same; the shared rules give it meaning.",
      "Constructivism says world politics works like this too. Weapons, money and borders are real, but what they mean depends on shared understandings. A neighbor’s army looks different if you see that neighbor as a friend or as an enemy.",
      "Constructivists study **identities** (who a state thinks it is), **norms** (shared expectations of proper behavior) and how these change over time. Because they are made by people, they can be remade.",
      {key:"Constructivism: shared ideas shape what states want and what they think they can do."},
      "For example, the end of colonial rule was about armies and money, but it also depended on a change in what most people around the world thought was legitimate."
     ],
     builder:[
      "Nicholas Onuf introduced the term to IR in *World of Our Making* (1989). Alexander Wendt’s 1992 article “Anarchy is What States Make of It” argued that self-help is not built into anarchy but grows from how states interact. His *Social Theory of International Politics* (1999) described three cultures of anarchy:",
      {table:[
        ["Culture","Others are…"],
        ["Hobbesian","Enemies"],
        ["Lockean","Rivals who accept each other’s survival"],
        ["Kantian","Friends who settle disputes without war"]
      ]},
      "Martha Finnemore and Kathryn Sikkink (1998) described a **norm life cycle**: emergence (norm entrepreneurs), a tipping point and cascade, then internalization. The end of colonial rule’s legitimacy, marked by UN General Assembly Resolution 1514 (1960), is a classic example.",
      "Constructivists explain regional communities, such as the ASEAN Way of non-interference and consensus (Acharya, 2001), and how states’ interests change when their identities change. Jutta Weldes (1999) applied the lens to the 1962 Cuban crisis.",
      "Constructivism also helps explain change. If interests were fixed by material facts, big shifts in behavior would be hard to account for. Constructivists point to changes in identity and norms, such as former enemies coming to see each other as partners, or colonial rule losing its legitimacy, as causes of lasting change in how states act. That is why many textbooks present it as the lens of change and possibility."
     ],
     pro:[
      "Constructivism is better described as a social ontology or approach than a substantive theory: it says ideas and practices constitute actors and interests, but it does not predict which ideas will prevail. Within it, **conventional** constructivists (Wendt, Katzenstein, Finnemore) accept many mainstream methods and often keep states at the center; **critical** constructivists draw closer to post-structuralism and focus on language and power.",
      "Important contributions include Peter Katzenstein’s edited *The Culture of National Security* (1996), Nina Tannenwald’s work on the nuclear taboo, and Acharya’s “norm localization” (2004), which shows how local actors reshape outside norms instead of simply adopting them.",
      "Critiques: ideas are hard to measure independently of the behavior they are said to cause; explanations can be offered after the fact; mainstream versions underplay material power and coercion; and Wendt’s state-centered version is criticized by critical scholars as too close to the mainstream. Constructivists reply with process tracing, discourse analysis and comparative case studies, and argue that only an ideas-based lens can explain why the same material facts (British versus North Korean nuclear weapons, in Wendt’s 1995 example) produce different reactions.",
      "In the 1962 crisis, a constructivist reading also notes that the event itself changed shared understandings: leaders on both sides spoke afterwards of the need to avoid such confrontations, and the hotline and the Partial Test Ban Treaty (both 1963) can be read as early steps in building new norms of crisis management and restraint. Constructivists therefore see the crisis as both shaped by meanings and productive of new ones."
     ]
    },
    related:["english-school","realism","liberalism-ir","global-ir","ir-theory"],
    read:[{book:"eirt", where:"Chapter 4 “Constructivism”"},{book:"ospol", where:"Chapter 14, section 14.6 “The Liberal and Social Worldview”"}],
    sources:[{t:"OpenStax Introduction to Political Science, 14.6 The Liberal and Social Worldview", url:"https://openstax.org/books/introduction-political-science/pages/14-6-the-liberal-and-social-worldview"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"english-school", title:"The English School", aka:["international society approach"], tags:["international relations","theory","English School"],
    summary:"The approach that explains order among states through an international society: states that see themselves as bound by common rules and share common institutions.",
    levels:{
     starter:[
      "Strangers on a crowded road affect each other: they swerve, brake and honk. Neighbors on a quiet street do more: they follow shared rules, expect others to follow them, and defend them together.",
      "The English School says states can be like either group. When states merely affect each other, they form an **international system**. When they also accept common rules and practices, such as exchanging ambassadors and keeping treaties, they form an **international society**.",
      "This helps explain a puzzle: there is no world government, yet there is a lot of order in world politics.",
      {key:"The English School: anarchy, but a society of states with shared rules."},
      "English School scholars use history, law and philosophy to show how these shared rules grew up and how they are kept, bent or broken."
     ],
     builder:[
      "The approach grew from the British Committee on the Theory of International Politics, founded in 1959; the label “English School” was attached later by a critic, Roy Jones (1981). Its classic text is Hedley Bull’s *The Anarchical Society* (1977).",
      "Bull argued that an international society rests on **institutions** in a broad sense: diplomacy, international law, the balance of power, the special responsibilities of great powers, and even war fought by agreed rules. The 1961 Vienna Convention on Diplomatic Relations, which protects embassies and diplomats, is an everyday example.",
      "Martin Wight described three traditions of thought:",
      {table:[
        ["Tradition","Picture"],
        ["Realist (Hobbes, Machiavelli)","A state of war"],
        ["Rationalist (Grotius)","A society of states"],
        ["Revolutionist (Kant)","A community of humankind"]
      ]},
      "The English School is in the rationalist middle, between realism and cosmopolitan liberalism.",
      "English School writers also distinguish **international society** from **world society**, the wider web of individuals, groups and non-state actors across borders. They tend to use history, law and philosophy rather than statistics, and they study how rules such as sovereignty, non-intervention and the laws of war have developed over centuries. In the 1962 crisis, they would point to the diplomacy and crisis management that kept even bitter rivals inside a shared set of practices.",
      "Its scholars include Martin Wight, Hedley Bull, Adam Watson, R. J. Vincent and, more recently, Barry Buzan, Andrew Hurrell and Tim Dunne."
     ],
     pro:[
      "English School scholars divide into **pluralists**, who want international society to rest on minimal shared rules such as sovereignty and non-intervention (Bull in much of his work, Robert Jackson), and **solidarists**, who argue states can agree on more, including protecting people from mass atrocities (Nicholas Wheeler, *Saving Strangers*, 2000). This debate informs discussion of the Responsibility to Protect.",
      "Bull and Adam Watson’s *The Expansion of International Society* (1984) told how a European society spread worldwide. Critics argue that this narrative looks outward from Europe, treats expansion largely as diffusion rather than conquest, and overlooks long-established non-European orders. Gerrit Gong (1984) documented the “standard of civilization” used to deny equal status to states such as China, Siam and the Ottoman Empire.",
      "Barry Buzan (*From International to World Society?*, 2004) refined the distinction between international society (states) and world society (individuals and non-state actors) and called for more attention to regional international societies.",
      "Other critiques: loose, historical methods; an emphasis on order that can mask inequality; and a state-centered view. Defenders value its historical depth and its middle way between realism and liberalism.",
      "The approach has enjoyed a revival since the 1990s, with new work on regional international societies (for example in East Asia or the Middle East), on the role of great-power management and on how international society responds to new challenges such as climate change. Its emphasis on history makes it a natural partner for Global IR’s call to ground the field in world history rather than in European history alone."
     ]
    },
    related:["constructivism","realism","liberalism-ir","responsibility-to-protect","ir-theory"],
    read:[{book:"eirt", where:"Chapter 3 “The English School”"}],
    sources:[{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"marxism-ir", title:"Marxist lenses in IR", aka:["Marxism (IR)","historical materialism","world-systems analysis"], tags:["international relations","theory","critical","economy"],
    summary:"Lenses that explain world politics through capitalism, class and the global economy, including theories of imperialism, dependency and world-systems.",
    levels:{
     starter:[
      "Think about the chocolate in a store. The cocoa may be grown in one region, processed and branded in another, and most of the profit may end up far from the farms. Marxist lenses ask why the world economy works like this, and who gains.",
      "They build on Karl Marx’s idea that the way a society produces wealth shapes its politics, and that capitalism divides owners from workers. In IR, that division is traced across the whole globe: between rich **core** regions and poorer **periphery** regions, and between classes within every country.",
      {key:"Marxist lenses: follow the money, and ask who gains from the global economy."},
      "These lenses are critical: they ask how the world economy works, and also whom it works for, and how it could be organized differently."
     ],
     builder:[
      "Main strands:",
      {table:[
        ["Strand","Main idea"],
        ["Theories of imperialism","Lenin (1917): capitalist rivalry for markets and colonies drove empire and war"],
        ["Dependency theory","Peripheral economies are kept dependent by how they are tied to the core (Latin American scholars in the 1950s and 1960s)"],
        ["World-systems theory","Wallerstein (1974): a world economy with core, semi-periphery and periphery"],
        ["Gramscian and critical theory","Cox (1981): hegemony rests on consent and ideas as well as force"]
      ]},
      "These lenses explain lasting inequality between regions, the role of companies and finance in world politics, and why some states push for a different economic order. Unit 3 covers dependency and world-systems theory as sociology; IR adds questions about states, war and international institutions.",
      "Robert Cox’s line “theory is always for someone and for some purpose” comes from this tradition and underlies much critical IR.",
      "Marxist lenses also ask who benefits from international institutions and rules. For example, they examine how trade and investment rules, debt arrangements or intellectual property protections may favor countries and companies at the core. In the 1962 crisis, a Marxist reading stresses the conflict between Cuba’s revolutionary government, which nationalized US-owned businesses in 1960, and the United States, which responded with an embargo.",
      "The core–periphery picture shows why inequality between regions can last even without any army being involved, a pattern that realists rarely discuss."
     ],
     pro:[
      "In Cox’s Gramscian framework, world orders combine material capabilities, ideas and institutions; a hegemonic order is one where the dominant state’s interests are widely accepted as universal. Others in this tradition include Stephen Gill and Mark Rupert, and theorists of uneven and combined development such as Justin Rosenberg.",
      "World-systems analysis treats the capitalist world-economy, not the state, as the unit of analysis, and expects states to rise and fall within it. The semi-periphery helps explain how some economies move up or down over time.",
      "Critiques: economic reductionism (politics, nationalism and security have their own logic: workers in 1914 largely supported their nations’ war efforts); difficulty explaining rapid growth in some closely integrated economies, which challenges strong dependency claims; and the collapse of most state-socialist systems by the early 1990s. Defenders reply that inequality between and within countries, and the power of capital, remain central and are neglected by mainstream theories.",
      "Marxist and critical ideas have influenced several other approaches discussed in this unit: postcolonial scholars draw on their analysis of empire and exploitation, feminist political economists study women’s paid and unpaid work in global production, and critical theorists in the Frankfurt School tradition, such as Andrew Linklater, ask how political communities could become more inclusive. Their shared question remains Cox’s: whom does a given order serve?"
     ]
    },
    related:["karl-marx","feminism-ir","postcolonialism-ir","theories-global-inequality","ir-theory"],
    read:[{book:"eirt", where:"Chapter 5 “Marxism” and Chapter 6 “Critical Theory”"},{book:"ospol", where:"Chapter 14, section 14.7 “Critical Worldviews”"}],
    sources:[{t:"OpenStax Introduction to Political Science, 14.7 Critical Worldviews", url:"https://openstax.org/books/introduction-political-science/pages/14-7-critical-worldviews"}], checked:"2026-11"},

   {id:"feminism-ir", title:"Feminist IR", aka:["feminist international relations","gender and IR"], tags:["international relations","theory","critical","gender"],
    summary:"Lenses that ask where women are in world politics and how ideas about gender shape power, security and what counts as serious politics.",
    levels:{
     starter:[
      "Feminist IR begins with a question the political scientist Cynthia Enloe made famous: **where are the women?**",
      "Look at a tourist resort, a banana plantation, an embassy or a military base, and women are there: working, caring, migrating, organizing. The usual story of world politics, told through presidents and generals, leaves most of them out.",
      "Feminist scholars also look at **gender**: how ideas about being “manly” or “womanly” shape what counts as strong or weak, serious or soft. These ideas affect which policies feel acceptable to leaders.",
      {key:"Feminist IR: find the people the usual story leaves out, and see how gender shapes power."},
      "Feminist IR is not one theory. It includes many approaches that share these questions but answer them in different ways."
     ],
     builder:[
      "Key works:",
      {list:[
        "**Cynthia Enloe**, *Bananas, Beaches and Bases* (1989): women’s labor and lives in plantations, tourism, diplomacy, military bases and domestic work; “the personal is international”.",
        "**J. Ann Tickner**, *Gender in International Relations* (1992): security, power and the rational state defined around a masculine ideal; a broader idea of security including freedom from poverty and violence.",
        "**Carol Cohn** (1987): the abstract, sanitized language of nuclear strategists."
      ]},
      "A **gendered lens** is not the same as “adding women”. It asks how masculinity and femininity are used, for example when leaders fear looking “soft”.",
      "Feminist research and activism helped bring about UN Security Council Resolution 1325 on Women, Peace and Security, adopted unanimously on October 31, 2000.",
      "It builds on feminist theory from sociology, including intersectionality: gender combines with class, race and nationality.",
      "Feminist scholars also study how war and conflict affect people differently by gender: who is recruited to fight, who is displaced, who cares for the wounded, who rebuilds afterwards. They ask how peace agreements are negotiated and who is in the room. These questions link feminist IR to research on human security and peacebuilding covered in Unit 24.",
      "Feminist scholars point out that much world politics depends on work that is rarely counted, such as care, cleaning and the support provided by the families of diplomats and soldiers."
     ],
     pro:[
      "Feminist IR includes liberal feminists (equal representation and rights), critical and standpoint feminists (knowledge from women’s experience), post-structural feminists (gender as discourse) and postcolonial feminists. Chandra Talpade Mohanty’s “Under Western Eyes” (1984) criticized Western feminist writing that portrayed women in the Global South as a single victimized group.",
      "A notable exchange followed Robert Keohane’s invitation for feminists to offer testable hypotheses; Tickner’s “You Just Don’t Understand” (1997) argued that the disagreement was about epistemology, not just method. Feminist IR often relies on interviews, ethnography and discourse analysis.",
      "Critiques: some argue gender explains less than power or class; others warn against essentialism, the idea that women are naturally peaceful, which most feminist IR scholars reject; others question whether Resolution 1325’s implementation has matched its promise, a debate within feminism itself.",
      "Applied to the 1962 crisis, a gendered lens notes that the US advisers debating nuclear war were all men, that the language of toughness and resolve shaped acceptable options, and that the civilians who would have borne the cost were not consulted.",
      "Feminist IR has expanded to study masculinities (how ideas of manhood shape militaries and leadership), the global political economy of care work and migration, and the representation of women and gender in foreign policy, including governments that describe their foreign policy as “feminist”. Each of these areas has its own debates about evidence and about how far change in language or representation leads to change in practice."
     ]
    },
    related:["feminist-theory","marxism-ir","postcolonialism-ir","ir-theory"],
    read:[{book:"eirt", where:"Chapter 8 “Feminism”"},{book:"ospol", where:"Chapter 14, section 14.7 “Critical Worldviews”"}],
    sources:[{t:"UN press release SC/6942: Security Council adopts resolution 1325 (31 October 2000)", url:"https://press.un.org/en/2000/20001031.sc6942.doc.html"},{t:"OpenStax Introduction to Political Science, 14.7 Critical Worldviews", url:"https://openstax.org/books/introduction-political-science/pages/14-7-critical-worldviews"}], checked:"2026-11"},

   {id:"postcolonialism-ir", title:"Postcolonialism in IR", aka:["postcolonial theory","decolonial approaches"], tags:["international relations","theory","critical","empire"],
    summary:"Lenses that study the lasting effects of colonial rule on world politics and on how the field of IR itself thinks.",
    levels:{
     starter:[
      "For centuries much of the world was ruled by European empires. Postcolonialism asks what that history left behind: in borders, economies, languages and ideas, and in how people in former colonies are seen and heard.",
      "It also turns the question on IR itself. Many of the field’s favorite concepts, such as sovereignty and the “Westphalian” system, were described as universal while colonized peoples were denied them.",
      "A simple test it offers: when you read about an event, ask whose experience is at the center, and whose voice is missing.",
      {key:"Postcolonialism: empire’s legacy still shapes world politics and the ways we study it."},
      "Postcolonial scholars come from many places and disciplines, including literature, history and philosophy, and they often disagree with each other."
     ],
     builder:[
      "Key thinkers, mostly from outside IR:",
      {list:[
        "**Edward Said**, *Orientalism* (1978): Western knowledge built an image of “the Orient” as exotic, backward and unchanging, bound up with imperial power.",
        "**Frantz Fanon**, *The Wretched of the Earth* (1961): the violence of colonialism and decolonizing minds as well as territories.",
        "**Gayatri Chakravorty Spivak**, “Can the Subaltern Speak?” (1988): whether the most marginalized can be heard when others speak for them.",
        "**Dipesh Chakrabarty**, *Provincializing Europe* (2000): treating Europe as one region among many, not the measure of all."
      ]},
      "In IR, postcolonial scholars criticize **Eurocentrism**, highlight the “standard of civilization” used to exclude non-European states, and study the agency of anti-colonial movements, including the 1955 Bandung Conference of Asian and African states.",
      "Applied to the 1962 crisis, the lens notes that in Cuba it is the October Crisis, that Cuba had lived under a US right to intervene (the Platt Amendment, 1901–1934), and that the deal was made without Cuba.",
      "Postcolonial scholars also look at how the past continues to shape the present: in borders drawn by colonial powers, in economic ties between former colonies and former colonizers, in languages of government and education, and in the ways news and scholarship describe different parts of the world. They ask who is presented as an actor and who as a problem to be managed, which links their work to feminist and Global IR concerns about voice and agency."
     ],
     pro:[
      "Postcolonial IR (associated with scholars such as Sankaran Krishna, Siba Grovogui, Robbie Shilliam and Sheila Nair) argues that race and empire are constitutive of modern international order rather than background. Decolonial approaches, rooted especially in Latin American scholarship (for example Aníbal Quijano and Walter Mignolo), speak of a “coloniality” of power and knowledge that outlasted formal empire.",
      "These scholars also examine the discipline’s own history, including how early 20th-century Western IR writing treated colonial administration and race as central topics.",
      "Critiques: postcolonialism is said to be stronger in critique than in testable explanation; to treat “the West” as monolithic; and to underplay the power and choices of post-independence elites. Some critics also argue it can romanticize pre-colonial orders. Defenders answer that exposing the standpoint of theories is a precondition for better ones, which links postcolonialism to the Global IR agenda.",
      "Postcolonial IR has been influential in debates about humanitarian intervention, development and the “war on terror”, where critics ask whether familiar justifications repeat older imperial patterns of speaking for others. It has also encouraged the discipline to rethink its teaching: reading thinkers from former colonies, studying anti-colonial diplomacy and treating decolonization as one of the central events of the 20th century."
     ]
    },
    related:["global-ir","marxism-ir","feminism-ir","decolonization","ir-theory"],
    read:[{book:"eirt", where:"Chapter 9 “Postcolonialism”"}],
    sources:[{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"global-ir", title:"Global IR", aka:["Global International Relations","non-Western IR theory"], tags:["international relations","theory","Global IR"],
    summary:"An agenda, set out by Amitav Acharya in 2014, for an IR that draws on the histories, ideas and agency of every region, not only the West.",
    levels:{
     starter:[
      "Imagine a cookbook called “World Cooking” in which nearly every recipe comes from one region. It might be a good book, but the title would promise more than it delivers.",
      "Global IR says the study of International Relations has been like that. Most of its famous theories were built from European and North American history. Global IR asks the field to listen to ideas and experiences from Asia, Africa, Latin America, the Middle East, the Pacific and everywhere else, and to treat people there as shapers of world order, not only as places where things happen.",
      "It does not throw away existing theories. It aims to widen them.",
      {key:"Global IR: one field, many voices, grounded in world history."},
      "Its best-known advocate is the scholar Amitav Acharya, who set out its agenda in 2014."
     ],
     builder:[
      "In 2007 Amitav Acharya and Barry Buzan asked “Why is there no non-Western international relations theory?”. In 2014, as the first non-Western scholar elected president of the International Studies Association, Acharya set out a Global IR agenda in his presidential address, published in *International Studies Quarterly*. Its six dimensions:",
      {ol:[
        "Pluralistic universalism.",
        "Grounding in world history.",
        "Adding to, not replacing, existing theories.",
        "Regions and regionalism as central.",
        "Rejecting exceptionalism.",
        "Recognizing many forms of agency."
      ]},
      "Examples of ideas it draws on include South Asian thought (the Arthashastra, Gandhi’s non-violence, non-alignment), recent Chinese theories (tianxia, relational theory, moral realism), Pan-Africanism and ubuntu-inspired thinking, Latin American dependency theory and legal doctrines on intervention, Islamic thought from Ibn Khaldun to siyar, and Pacific ideas such as the “Blue Pacific Continent”. Each tradition is internally diverse.",
      "Global IR also asks practical questions about the field: who writes the textbooks, which languages research is published in, where conferences are held and whose universities can afford to take part. Many of its supporters argue that widening the field depends on these practical changes as much as on new theories. The E-IR theory book itself includes chapters on Asian, Global South and Indigenous perspectives for this reason.",
      "Global IR does not claim that any one region’s ideas are better; it asks that all regions’ histories and thinkers be taken seriously as sources of general theory."
     ],
     pro:[
      "Acharya and Buzan’s *The Making of Global International Relations* (2019) retells the discipline’s history from its origins to its centenary with a global cast. Global IR overlaps with postcolonial critique but is more reformist: it seeks to broaden the mainstream rather than reject it.",
      "Debates:",
      {list:[
        "**National schools:** critics such as William Callahan warn that some theories presented as national or civilizational (for instance readings of tianxia) can serve state agendas and present hierarchy as harmony.",
        "**Essentialism:** labeling ideas “Asian” or “African” risks treating diverse traditions as single blocs.",
        "**Too little or too much:** mainstream skeptics say good theory is universal already; critical scholars say Global IR is too cautious about the power structures of the discipline (publishing, funding, language)."
      ]},
      "Acharya’s earlier work on **norm localization** (2004) is an example of the approach: it shows how Southeast Asian actors adapted outside norms to local beliefs, giving them agency in norm diffusion.",
      "Global IR connects to other parts of this unit in several ways. It shares constructivism’s interest in norms and their localization, the English School’s attention to history and regional international societies, and postcolonialism’s critique of Eurocentrism. Its distinctive contribution is to frame these as a positive program for the whole discipline, inviting scholars everywhere to treat their own region’s history as a source of general theory rather than only as a case to which Western theories are applied."
     ]
    },
    related:["amitav-acharya","postcolonialism-ir","constructivism","ir-theory"],
    read:[{book:"eirt", where:"Chapter 10 “Towards a Global IR?”, Chapter 16 “Asian Perspectives” and Chapter 17 “Global South Perspectives”"}],
    sources:[{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"},{t:"Acharya, “Global International Relations (IR) and Regional Worlds”, International Studies Quarterly (2014)", url:"https://academic.oup.com/isq/article/58/4/647/1801873"}], checked:"2026-11"},

   {id:"hans-morgenthau", title:"Hans Morgenthau", aka:["Hans J. Morgenthau"], tags:["international relations","thinker","realism"],
    summary:"German-born American scholar (1904–1980) whose *Politics Among Nations* (1948) made classical realism the leading approach in post-war IR.",
    levels:{
     starter:[
      "Hans Morgenthau was born in Coburg, Germany, in 1904. A Jewish legal scholar, he left Germany as the Nazis rose to power and, after years in Switzerland and Spain, settled in the United States in 1937. He taught at the University of Chicago from 1943 to 1971.",
      "His big idea: politics among nations is a struggle for power, rooted in human nature, and wise leaders should pursue their country’s real interests with **prudence**, rather than chasing ideological crusades.",
      "His textbook *Politics Among Nations* (1948) shaped how generations of students learned IR.",
      {key:"Morgenthau: interest defined as power, pursued with prudence."},
      "He is often called a founder of modern realism, but he also wrote at length about ethics, democracy and the dangers of nuclear weapons, and he warned leaders against arrogance and crusades."
     ],
     builder:[
      "Key works: *Scientific Man vs. Power Politics* (1946), *Politics Among Nations: The Struggle for Power and Peace* (1948) and *In Defense of the National Interest* (1951).",
      "From the second edition (1954), *Politics Among Nations* opens with six principles of political realism, including that politics is governed by objective laws rooted in human nature, that leaders think and act in terms of **interest defined as power**, and that the moral aspirations of one nation should not be confused with universal moral law.",
      "Concepts associated with him: the **national interest**, the **balance of power** as a source of stability, and diplomacy as the best means of keeping peace.",
      "He was not an advocate of ruthlessness. He was an early, prominent critic of the US war in Vietnam, arguing that it served no vital national interest. IR students today read him for the classical realist tradition and for his warnings against moralistic crusades.",
      "Morgenthau combined realism with a strong sense of moral responsibility. He argued that leaders face tragic choices in which every option has costs, and that pretending otherwise leads to disaster. He also hoped that skillful diplomacy and a stable balance of power could preserve peace, and late in life he worried deeply about nuclear weapons, which he believed made traditional power politics far more dangerous."
     ],
     pro:[
      "Morgenthau’s realism grew from European legal and political thought (including debates with Carl Schmitt) and from his experience of the collapse of the Weimar Republic. *Scientific Man vs. Power Politics* attacked the belief that social science or reason alone could solve political conflict.",
      "Later scholars have challenged the image of Morgenthau as a simple power theorist. Writers such as Richard Ned Lebow and Michael C. Williams present him as a thinker deeply concerned with ethics, the limits of power and the dangers of nuclear weapons.",
      "Critiques: his reliance on “human nature” is hard to test, which motivated Waltz’s structural turn; feminist scholar J. Ann Tickner (1988) reformulated his six principles to show their gendered assumptions; and critics argue that the “national interest” is too vague to guide policy, since leaders define it differently.",
      "He died in New York in 1980. His influence persists in classical and neoclassical realism and in debates about restraint in foreign policy.",
      "His work remains on reading lists worldwide, and it is read in different ways: as a scientific theory of power politics, as a warning against moralism in foreign policy, or as a reflective, almost philosophical account of the limits of politics. Students who read him directly are often surprised by how much he wrote about ethics, democracy and the dangers of unchecked power."
     ]
    },
    related:["realism","kenneth-waltz","ir-theory"],
    read:[{book:"eirt", where:"Chapter 1 “Realism” and Chapter 19 “A Contemporary Perspective on Realism”"}],
    sources:[{t:"Britannica: Hans Morgenthau", url:"https://www.britannica.com/biography/Hans-Morgenthau"},{t:"Stanford Encyclopedia of Philosophy: Political Realism in International Relations", url:"https://plato.stanford.edu/entries/realism-intl-relations/"}], checked:"2026-11"},

   {id:"kenneth-waltz", title:"Kenneth Waltz", aka:["Kenneth N. Waltz"], tags:["international relations","thinker","realism"],
    summary:"American scholar (1924–2013) who sorted the causes of war into three images and founded neorealism with *Theory of International Politics* (1979).",
    levels:{
     starter:[
      "Kenneth Waltz was born in Ann Arbor, Michigan, in 1924 and died in New York in 2013. He served in the US Army, taught at several universities and spent much of his career at the University of California, Berkeley.",
      "His big idea: to understand world politics, look at the **structure** of the international system. Because there is no government above states, all states must look after their own security, and that pushes them into similar behavior whoever leads them.",
      "Students also know him for sorting the causes of war into three “images”: human nature, the type of state and the international system.",
      {key:"Waltz: the system’s structure shapes how states behave."},
      "His approach became known as neorealism or structural realism, and it dominated debates in IR for decades."
     ],
     builder:[
      "Key works:",
      {table:[
        ["Work","Main idea"],
        ["*Man, the State, and War* (1959)","Three images of the causes of war: individual, state, international system"],
        ["*Theory of International Politics* (1979)","Neorealism: structure defined by anarchy, like units and the distribution of capabilities"],
        ["*The Spread of Nuclear Weapons* (with Scott Sagan, 1995)","A debate on whether nuclear spread stabilizes or endangers"]
      ]},
      "Waltz argued that bipolar systems are more stable than multipolar ones, that states balance against concentrations of power, and that states seek security more than maximum power (defensive realism). He served as president of the American Political Science Association in 1987–88.",
      "The three images became the basis of the “levels of analysis” used throughout IR.",
      "Waltz’s three images are still a basic tool for students. Asked why a war happened, you can look at the first image (leaders’ personalities and human nature), the second (the kind of state and its internal politics) and the third (the anarchic international system). Waltz argued that the first two explain particular wars, but the third explains why war remains possible at all: in anarchy, nothing prevents it.",
      "He also argued that theories must simplify: a theory is a picture of a part of the world, mentally formed, that leaves most things out in order to explain the patterns that matter."
     ],
     pro:[
      "Waltz modeled his theory partly on microeconomics: as market structure constrains firms, the international structure constrains states. He insisted it was a theory of international politics, not of foreign policy, and that its explanatory power came from deliberate simplification.",
      "His work prompted the neorealist–neoliberal debate and sharp critiques: Ashley’s “The Poverty of Neorealism” (1984), Ruggie’s argument about change in the character of units, Wendt’s constructivist reply (1992), and the charge that the theory could not anticipate the peaceful end of the Cold War. Waltz later defended his approach in “Structural Realism after the Cold War” (2000).",
      "His argument that the gradual spread of nuclear weapons may strengthen deterrence remains controversial; Sagan’s organizational critique (accidents, military biases) is the classic counterpoint.",
      "Few IR scholars have been as widely cited, criticized and taught.",
      "Waltz’s style of theory building has been as influential as its content. He argued that a theory should be judged by how much it explains with how little, and that theories are inventions, not discoveries, that must be tested against the patterns they claim to explain. Even scholars who reject neorealism often adopt his distinction between theories of the system and theories of foreign policy.",
      "For students, the practical lesson of Waltz’s work is to ask, of any explanation of world politics, which image or level it relies on, and whether a system-level pattern is being mistaken for a single government’s choice."
     ]
    },
    related:["neorealism","realism","levels-of-analysis","hans-morgenthau"],
    read:[{book:"eirt", where:"Chapter 1 “Realism”"}],
    sources:[{t:"Stanford Encyclopedia of Philosophy: Political Realism in International Relations", url:"https://plato.stanford.edu/entries/realism-intl-relations/"},{t:"Britannica: Kenneth N. Waltz", url:"https://www.britannica.com/biography/Kenneth-N-Waltz"}], checked:"2026-11"},

   {id:"amitav-acharya", title:"Amitav Acharya", tags:["international relations","thinker","Global IR","constructivism"],
    summary:"Indian-born scholar of Southeast Asian regionalism and norms, and the leading voice of the Global IR agenda.",
    levels:{
     starter:[
      "Amitav Acharya was born in India. He is a professor of International Relations at American University in Washington, D.C., and has taught and researched in Asia, North America and elsewhere.",
      "His big idea: IR should become a **global** field, drawing on the history, ideas and agency of every region, not only the West. In 2014–15 he served as the first non-Western scholar elected president of the International Studies Association, one of the largest professional bodies for IR scholars, and used the role to launch the Global IR agenda.",
      "He is also known for studying how Southeast Asian states built shared norms through ASEAN.",
      {key:"Acharya: one field, many voices; ideas and agency come from everywhere."},
      "His work links constructivism, regional studies and the history of ideas."
     ],
     builder:[
      "Key works:",
      {table:[
        ["Work","Main idea"],
        ["*Constructing a Security Community in Southeast Asia* (2001)","ASEAN’s norms helped make war among members unlikely"],
        ["“How Ideas Spread: Whose Norms Matter?” (2004)","Norm localization: local actors adapt outside norms"],
        ["“Why is there no non-Western IR theory?” (with Buzan, 2007)","The field had not looked for non-Western ideas"],
        ["“Global International Relations (IR) and Regional Worlds” (2014)","The six-point Global IR agenda"],
        ["*The Making of Global International Relations* (with Buzan, 2019)","A global history of the discipline"]
      ]},
      "His work bridges constructivism (norms, identity), regionalism and the critique of Eurocentrism. Students meet him in debates about ASEAN, norm diffusion and the future of world order.",
      "Acharya’s work on ASEAN shows how a group of states with recent conflicts and very different political systems built shared expectations of non-interference and consensus. He argued that these norms, rather than a balance of power or a strong regional organization, explain much of the region’s peace among members, while acknowledging the limits critics point to.",
      "He has taught at universities in Asia, North America and Europe, and his work on ASEAN norms is widely cited in studies of Southeast Asia.",
      "Students often meet his ideas first through the debate on ASEAN, then through the Global IR agenda that grew out of his work on how ideas spread between regions."
     ],
     pro:[
      "Acharya’s norm localization argument challenged the view that norms diffuse from a Western core to a passive periphery: local actors select, reframe and adapt norms to fit existing beliefs, and sometimes generate norms that spread outward (“norm subsidiarity”).",
      "His Global IR agenda is reformist rather than revolutionary: it aims to broaden existing theories and include regional worlds, while rejecting exceptionalism of every kind, including national schools that claim a country’s tradition is uniquely virtuous.",
      "Critics from the mainstream question whether regional origins matter for theory; critics from postcolonial and decolonial perspectives argue the agenda leaves the discipline’s power structures largely intact. Others debate his security-community reading of ASEAN, pointing to the limits of non-interference.",
      "He has also written on the changing world order, for example in *The End of American World Order*, arguing that a “multiplex” world with many centers of power and ideas is emerging.",
      "Acharya has also argued for recognizing the agency of the Global South in building the post-1945 order, for example the contributions of Asian, African and Latin American states and thinkers to norms of sovereignty, non-intervention, human rights and development. This historical claim, developed in his later work, is central to his case that Global IR is a moral demand and also a more accurate history of world politics."
     ]
    },
    related:["global-ir","constructivism","postcolonialism-ir"],
    read:[{book:"eirt", where:"Chapter 10 “Towards a Global IR?”"}],
    sources:[{t:"SOAS University of London: Professor Amitav Acharya", url:"https://soas.ac.uk/about/amitav-acharya"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"}
  ],
  terms:[
   {id:"ir-theory", term:"IR theory", def:"A deliberate, testable way of explaining or understanding world politics that says which actors and causes matter most.", codex:"ir-theory"},
   {id:"normative-theory", term:"Normative theory", def:"Theory about what ought to be, such as when war is justified or what states owe each other. It is argued with reasons rather than settled by evidence alone.", codex:"ir-theory"},
   {id:"empirical-theory", term:"Empirical theory", def:"Theory about what is: it explains causes and patterns and can be checked against evidence.", codex:"ir-theory"},
   {id:"analytic-eclecticism", term:"Analytic eclecticism", def:"Combining ideas from several theories to explain a specific problem, instead of defending one theory against all others (Sil and Katzenstein, 2010).", codex:"ir-theory"},
   {id:"realism", term:"Realism", def:"A family of IR theories that sees world politics as a competition for power and security among states, with no government above them.", codex:"realism"},
   {id:"classical-realism", term:"Classical realism", def:"Realism that roots power politics in human nature and stresses statecraft and prudence; its central figure is Hans Morgenthau.", codex:"realism"},
   {id:"neorealism", term:"Neorealism", def:"Kenneth Waltz’s structural realism: the anarchic structure of the system, not human nature, pushes states into similar behavior.", codex:"neorealism"},
   {id:"neoclassical-realism", term:"Neoclassical realism", def:"Realism that keeps the international system as the main driver but adds domestic factors, such as leaders’ perceptions, to explain particular foreign policies.", codex:"realism"},
   {id:"defensive-realism", term:"Defensive realism", def:"The realist view that states seek enough power to be secure, because grabbing too much provokes others to balance against them.", codex:"realism"},
   {id:"offensive-realism", term:"Offensive realism", def:"John Mearsheimer’s realist view that states seek as much power as they can get, ideally becoming the strongest power in their region.", codex:"realism"},
   {id:"self-help", term:"Self-help", def:"In realist thought, the situation under anarchy in which each state must ultimately rely on itself for its security.", codex:"realism"},
   {id:"national-interest", term:"National interest", def:"What a state’s leaders see as the country’s basic goals, such as survival, security and prosperity. Realists use it as a guide to foreign policy; critics say it is often vague.", codex:"realism"},
   {id:"balance-of-power", term:"Balance of power", def:"The idea that states counter a rising or threatening power by building up their own strength or forming alliances, so that no one state dominates.", codex:"realism"},
   {id:"bandwagoning", term:"Bandwagoning", def:"Siding with a rising or threatening power instead of balancing against it, to share in its success or avoid its anger.", codex:"realism"},
   {id:"security-dilemma", term:"Security dilemma", def:"The trap in which steps one state takes to feel safer make others feel less safe, so they respond, leaving everyone less secure.", codex:"realism"},
   {id:"relative-gains", term:"Relative gains", def:"How much one side gains compared with another. Realists argue states care about this, which makes cooperation harder.", codex:"liberalism-ir"},
   {id:"absolute-gains", term:"Absolute gains", def:"Whether a side is better off than before, regardless of how much others gain. Liberals argue states often focus on this.", codex:"liberalism-ir"},
   {id:"liberalism-ir", term:"Liberalism (IR)", def:"A family of IR theories holding that interdependence, institutions and domestic politics can make cooperation common and conflict less likely, even without a world government.", codex:"liberalism-ir"},
   {id:"complex-interdependence", term:"Complex interdependence", def:"Keohane and Nye’s ideal type of relations with many channels between societies, no fixed ranking of issues and little role for military force.", codex:"liberalism-ir"},
   {id:"neoliberal-institutionalism", term:"Neoliberal institutionalism", def:"The liberal theory (Keohane, 1984) that international institutions help self-interested states cooperate by providing information and lowering the costs of deals. Not the same as neoliberal economic policy.", codex:"liberalism-ir"},
   {id:"prisoners-dilemma", term:"Prisoner’s dilemma", def:"A game in which each side’s best move on its own leads to an outcome worse for both than if they had cooperated.", codex:"liberalism-ir"},
   {id:"democratic-peace-theory", term:"Democratic peace theory", def:"The finding that established democracies have very rarely, if ever, fought wars against each other, and the explanations offered for it.", codex:"democratic-peace"},
   {id:"constructivism", term:"Constructivism", def:"An approach to IR that sees shared ideas, identities and norms as shaping what states want and how they act.", codex:"constructivism"},
   {id:"identity-ir", term:"Identity (IR)", def:"A state’s or group’s sense of who it is (for example, a neutral country or a regional leader), which constructivists say shapes its interests.", codex:"constructivism"},
   {id:"norm-life-cycle", term:"Norm life cycle", def:"Finnemore and Sikkink’s three stages of a norm: emergence, cascade after a tipping point, and internalization.", codex:"constructivism"},
   {id:"english-school", term:"English School", def:"An approach to IR that explains order among states through an international society of shared rules and institutions.", codex:"english-school"},
   {id:"international-society", term:"International society", def:"In Hedley Bull’s terms, states that see themselves as bound by common rules and share common institutions such as diplomacy and international law.", codex:"english-school"},
   {id:"critical-theory-ir", term:"Critical theory (IR)", def:"Theory that asks how the current world order came about, whose interests it serves and how it could change, as opposed to problem-solving theory.", codex:"marxism-ir"},
   {id:"core-periphery", term:"Core–periphery", def:"The world-systems picture of a rich core that sells high-value goods and a poorer periphery that supplies raw materials and low-wage work. Profits flow to the core.", codex:"marxism-ir"},
   {id:"semi-periphery", term:"Semi-periphery", def:"In world-systems theory, the middle zone of countries with features of both core and periphery.", codex:"marxism-ir"},
   {id:"hegemony", term:"Hegemony", def:"Leadership or dominance that rests on consent and accepted ideas as well as force. In realist use, it often just means one dominant power.", codex:"marxism-ir"},
   {id:"feminist-ir", term:"Feminist IR", def:"Approaches that ask where women are in world politics and how ideas about gender shape power and security.", codex:"feminism-ir"},
   {id:"gendered-lens", term:"Gendered lens", def:"Looking at how ideas about masculinity and femininity shape what counts as strength, security and serious politics, not only where women are.", codex:"feminism-ir"},
   {id:"postcolonialism", term:"Postcolonialism", def:"Approaches that study the lasting effects of colonial rule on world politics and on how IR itself thinks.", codex:"postcolonialism-ir"},
   {id:"orientalism", term:"Orientalism", def:"Edward Said’s term (1978) for a Western style of thought that portrayed “the Orient” as exotic, backward and unchanging, bound up with imperial power.", codex:"postcolonialism-ir"},
   {id:"eurocentrism", term:"Eurocentrism", def:"Treating Europe’s history and experience as the normal or universal pattern for everyone.", codex:"postcolonialism-ir"},
   {id:"global-ir", term:"Global IR", def:"Amitav Acharya’s agenda for an IR that draws on the histories, ideas and agency of every region, not only the West.", codex:"global-ir"},
   {id:"standard-of-civilization", term:"Standard of civilization", def:"A test that European powers used in the 1800s to decide which states counted as full, equal members of international society. States that failed it were given unequal treaties (Gerrit Gong, 1984).", codex:"english-school"}
  ],
  bank:[
   /* ---- e2u22-l1 ---- */
   {id:"e2u22-q01", lesson:"e2u22-l1", level:1, q:"Which is the best description of an IR theory?", options:[
     {t:"A simplified explanation of world politics that evidence can test", ok:true, why:"That is the core idea: a theory selects what matters, proposes how it works and sets out expectations that evidence can test."},
     {t:"A personal opinion about which countries in the world are good or bad", why:"Opinions don’t have to state assumptions or be testable. Theories do, and they are not about which countries are good."},
     {t:"A complete list of every fact about world politics", why:"A theory deliberately leaves things out, like a map. A list of every fact would explain nothing."},
     {t:"A political party’s program for foreign policy", why:"That is an ideology or program. Theories aim to explain or understand, not to win votes."}
   ]},
   {id:"e2u22-q02", lesson:"e2u22-l1", level:2, q:"“Rich countries should cancel the debts of the poorest countries.” What kind of claim is this?", options:[
     {t:"Normative: it says what ought to happen", ok:true, why:"“Should” marks a judgment about what is right. Reasons can support it, but evidence alone can’t settle it."},
     {t:"Explaining: it identifies a cause and an effect", why:"It names no cause or effect; it recommends an action."},
     {t:"Understanding: it reconstructs what an event meant to those involved", why:"It doesn’t describe anyone’s experience or beliefs; it states a view about what should be done."},
     {t:"A statistic that can be checked in a database", why:"No data could prove that something should happen. Data could inform the argument but not settle it."}
   ]},
   {id:"e2u22-q04", lesson:"e2u22-l1", level:2, q:"Which is the best sign of a good IR theory?", options:[
     {t:"It explains a lot with a little and says what would prove it wrong", ok:true, why:"Right. A good theory simplifies on purpose, fits the evidence across many cases and states expectations that evidence could count against."},
     {t:"It includes every factor that could possibly matter", why:"A theory with everything in it would be as complicated as the world and would explain nothing. Good theories leave things out on purpose, like a metro map."},
     {t:"It agrees with the reader’s own political views", why:"Agreement with your views is not a test. Theories are judged by how well they fit the evidence."},
     {t:"No evidence could ever count against it", why:"That is a weakness. A theory that nothing could prove wrong can’t be tested at all."}
   ]},
   {id:"e2u22-q06", lesson:"e2u22-l1", level:3, q:"Mei reads two articles about the same summit. One focuses on which country gained military advantage; the other on how the agreement’s rules will be monitored. What is the best interpretation?", options:[
     {t:"They use different lenses, so each notices different features", ok:true, why:"Right. The lenses are roughly realist and liberal. Different lenses direct attention to different evidence. Reading both gives a fuller picture."},
     {t:"One of the articles must be false", why:"Both can be accurate; they are emphasizing different aspects of one event."},
     {t:"The summit must really have been two separate events on different days", why:"One event can be described in very different ways depending on the lens used."},
     {t:"Theories don’t affect how journalists write", why:"Writers, like everyone, use implicit theories that shape which facts they put first."}
   ]},
   {id:"e2u22-q09", lesson:"e2u22-l1", level:3, q:"Tomás says: “Waltz’s theory failed because it couldn’t predict exactly what one government would decide last week.” What would Waltz reply?", options:[
     {t:"It explains broad patterns, not single decisions", ok:true, why:"Right. His was a theory of international politics explaining broad, recurring patterns, not a theory of foreign policy. Waltz stressed this distinction: his theory explains patterns such as balancing across the system, not one government’s choice."},
     {t:"His theory predicts every decision of every government", why:"Waltz explicitly said it doesn’t; it explains system-wide patterns."},
     {t:"Theories should never be tested against evidence", why:"Waltz thought theories should be tested, but against the kind of outcomes they claim to explain."},
     {t:"Governments’ decisions are entirely random", why:"Waltz didn’t claim randomness; he said other theories, of foreign policy, are needed to explain specific decisions."}
   ]},
   {id:"e2u22-q46", lesson:"e2u22-l1", level:2, q:"A writer explains a conflict only by asking which firms and investors gain money from it. Which family of IR theory is this writer closest to?", options:[
     {t:"Marxist", ok:true, why:"Right. Marxist lenses ask first who gains from the world economy."},
     {t:"Realism", why:"Realism asks first who has power and who fears whom, not who makes money."},
     {t:"Constructivism", why:"Constructivism asks first what ideas, identities and norms make possible."},
     {t:"English School", why:"The English School asks first what shared rules hold states together."}
   ]},
   /* ---- e2u22-l6 ---- */
   {id:"e2u22-q05", lesson:"e2u22-l6", level:1, q:"What did Peter Wilson argue in “The Myth of the ‘First Great Debate’” (1998)?", options:[
     {t:"The “idealists” were not one school; the label came mostly from their critics", ok:true, why:"Right. Wilson showed that the neat idealist–realist debate is a simplification of a more varied history."},
     {t:"Realists lost the first debate to the idealists", why:"Wilson didn’t argue that; he questioned whether the debate, as usually told, happened at all."},
     {t:"The first debate was really about statistics and measurement, not about power at all", why:"That describes the second debate (traditionalists against behavioralists)."},
     {t:"There have never been any disagreements in IR", why:"IR is full of disagreements. Wilson questioned one particular story about them."}
   ]},
   {id:"e2u22-q07", lesson:"e2u22-l6", level:1, q:"In the 1962 crisis, what did the Soviet Union agree to on October 28?", options:[
     {t:"To remove its missiles from Cuba", ok:true, why:"Khrushchev announced the missiles would be removed. In return, the US promised not to invade Cuba and made a private promise about the missiles in Turkey."},
     {t:"To place more missiles in Cuba", why:"The crisis ended with the missiles being withdrawn, not increased."},
     {t:"To join a military alliance with the United States", why:"No alliance was formed. The two remained Cold War rivals."},
     {t:"To hand Cuba to the United Nations", why:"Cuba remained an independent state. The UN played a mediating role only."}
   ]},
   {id:"e2u22-q08", lesson:"e2u22-l6", level:2, q:"Which statement about using IR theories is accurate?", options:[
     {t:"Most scholars use more than one theory", ok:true, why:"Right. They judge each theory by what it explains and what it misses. No theory has won; analysts combine them, an approach called analytic eclecticism."},
     {t:"Being a realist scholar means you personally favor war", why:"Realism explains why conflict happens. Many realists have opposed wars they saw as reckless."},
     {t:"A single case that doesn’t fit proves a theory completely wrong", why:"IR theories describe tendencies. One odd case is a puzzle; many would be a problem."},
     {t:"Theories are just political ideologies with academic names", why:"Theories aim to explain or understand; ideologies are programs for action. A liberal theorist may vote any way."}
   ]},
   {id:"e2u22-q47", lesson:"e2u22-l6", level:1, q:"What did the fund agreed by the ozone treaty’s parties in 1990 do?", options:[
     {t:"It helps pay for developing countries to switch to safer chemicals", ok:true, why:"Right. Along with ten extra years to meet each deadline, the fund helped bring poorer countries into the treaty."},
     {t:"It pays scientists to study the ozone layer over Antarctica", why:"Research mattered, but the fund’s job is to pay for the switch away from ozone-destroying chemicals in developing countries."},
     {t:"It pays rich countries to keep making CFCs", why:"The treaty set out to end CFCs, not to keep them going."},
     {t:"It buys military equipment for the UN", why:"The fund has nothing to do with military equipment."}
   ]},
   {id:"e2u22-q48", lesson:"e2u22-l6", level:1, q:"In the usual “great debates” story, what was the second debate (1950s–1960s) about?", options:[
     {t:"History, law and philosophy against measurement and statistics", ok:true, why:"Right. “Traditional” scholars argued against “behavioralists” who wanted measurement and statistics."},
     {t:"“Idealists” against realists", why:"That is the first debate in the usual story (1930s–1940s)."},
     {t:"Realists, liberals and Marxists over the best picture of the world", why:"That is the inter-paradigm debate of the 1970s–1980s."},
     {t:"Whether IR should study the environment", why:"That isn’t one of the debates in the usual story."}
   ]},
   {id:"e2u22-q49", lesson:"e2u22-l6", level:2, q:"A researcher explains a peace deal using realist ideas about power and constructivist ideas about identity. What is this approach called?", options:[
     {t:"Analytic eclecticism", ok:true, why:"Right. Sil and Katzenstein (2010) used this name for combining ideas from several theories to explain one problem."},
     {t:"Bandwagoning", why:"Bandwagoning is joining a rising power. It is about alliances, not about combining theories."},
     {t:"Norm localization", why:"Norm localization is Acharya’s term for adapting outside norms to local beliefs."},
     {t:"Neoclassical realism", why:"Neoclassical realism adds domestic factors to realism. It doesn’t combine realism with constructivism."}
   ]},
   /* ---- e2u22-l2 ---- */
   {id:"e2u22-q10", lesson:"e2u22-l2", level:1, q:"What do realists mean by self-help?", options:[
     {t:"Under anarchy, each state must in the end rely on itself for its security", ok:true, why:"Right. With no government above states, no one guarantees anyone’s survival."},
     {t:"States should help each other whenever they can", why:"That is closer to a liberal or solidarist hope. Self-help is about relying on yourself."},
     {t:"Citizens should improve themselves and their lives without any help from the government", why:"The term isn’t about personal development; it describes states under anarchy."},
     {t:"International organizations protect weaker states", why:"Realists doubt that institutions can guarantee security; that doubt is the point of self-help."}
   ]},
   {id:"e2u22-q12", lesson:"e2u22-l2", level:1, q:"Which book is the classic text of classical realism?", options:[
     {t:"Hans Morgenthau, *Politics Among Nations* (1948)", ok:true, why:"Right. It set out classical realism, with interest defined as power."},
     {t:"Kenneth Waltz, *Theory of International Politics* (1979)", why:"That founded neorealism, which moved away from human nature toward structure."},
     {t:"Hedley Bull, *The Anarchical Society* (1977)", why:"That is the classic of the English School."},
     {t:"Cynthia Enloe, *Bananas, Beaches and Bases* (1989)", why:"That is a founding text of feminist IR."}
   ]},
   {id:"e2u22-q13", lesson:"e2u22-l2", level:2, q:"How does neorealism mainly differ from classical realism?", options:[
     {t:"It stresses system structure, not human nature", ok:true, why:"Right. It explains power politics through the anarchic structure of the system. Waltz argued that structure pushes states into similar behavior whatever their leaders are like."},
     {t:"It rejects the idea that states care about security", why:"Neorealists put security at the center."},
     {t:"It says international institutions are the main actors", why:"Neorealists keep states at the center and doubt institutions’ independent effect."},
     {t:"It focuses on gender and identity", why:"Those are feminist and constructivist concerns, not neorealist ones."}
   ]},
   {id:"e2u22-q16", lesson:"e2u22-l2", level:2, q:"Realists quote the Athenians in the Melian Dialogue: “the strong do what they can and the weak suffer what they must”. Why do many classicists doubt that Thucydides simply agreed with them?", options:[
     {t:"He also shows Athens’ pride leading it to disaster", ok:true, why:"Right. So he may be warning against this attitude as much as describing it. That is why the realist claim on him is debated."},
     {t:"He never wrote about Athens", why:"His *History of the Peloponnesian War* is about Athens and Sparta."},
     {t:"He called himself a liberal", why:"Neither label existed in his time. The debate is about how to read his history."},
     {t:"The Melian Dialogue was written by Hobbes", why:"Hobbes translated Thucydides into English, but the dialogue is Thucydides’ own."}
   ]},
   {id:"e2u22-q50", lesson:"e2u22-l2", level:2, q:"Two great powers are far ahead of all others. What would Kenneth Waltz call this system, and how did he judge it?", options:[
     {t:"Bipolar, and more stable than a multipolar system", ok:true, why:"Right. Waltz argued that two superpowers watching each other leave less room for mistakes."},
     {t:"Multipolar, and the most stable kind", why:"Multipolar means several great powers of similar size. Waltz thought it was less stable."},
     {t:"Bipolar, and always heading for war", why:"Waltz thought bipolarity was the more stable structure, not a sure road to war."},
     {t:"Anarchic, so polarity doesn’t matter", why:"Every system is anarchic for Waltz; polarity is how power is spread within that anarchy, and he thought it mattered a great deal."}
   ]},
   {id:"e2u22-q51", lesson:"e2u22-l2", level:2, q:"Which advice fits Hans Morgenthau’s idea of prudence?", options:[
     {t:"Weigh an action’s likely results first, and pursue real interests, not crusades", ok:true, why:"Right. Morgenthau called prudence the highest virtue in politics, and he warned against ideological crusades."},
     {t:"Always choose the boldest option to show strength", why:"Boldness for its own sake is the opposite of prudence."},
     {t:"Follow international law whatever the consequences", why:"Morgenthau stressed weighing consequences. He doubted that law alone could keep the peace."},
     {t:"Spread your own political system abroad whenever possible, because it is the best one", why:"Morgenthau warned against trying to remake the world in your own image."}
   ]},
   /* ---- e2u22-l7 ---- */
   {id:"e2u22-q11", lesson:"e2u22-l7", level:2, q:"Which situation is the clearest example of a security dilemma?", options:[
     {t:"Two states with no quarrel each arm for defense, and both end up less safe", ok:true, why:"Right. Each can’t read the other’s weapons. Neither wants conflict, but each defensive step looks like a possible threat to the other, so both arm and both feel less secure."},
     {t:"A state invades its neighbor to seize its oil fields", why:"That is open aggression. The security dilemma is about states that want only safety, yet frighten each other."},
     {t:"Two close allies hold a joint training exercise", why:"Allies don’t read each other’s forces as a threat, so no spiral starts."},
     {t:"A small state joins the alliance of a strong neighbor because it fears a third state", why:"That is bandwagoning, a choice about alliances, not a spiral of mutual arming."}
   ]},
   {id:"e2u22-q14", lesson:"e2u22-l7", level:2, q:"Stephen Walt argued that states balance against threats, not only against raw power. Which of these is NOT one of his four parts of a threat?", options:[
     {t:"How democratic the state’s elections are", ok:true, why:"Right. Walt’s four parts are power, nearness, offensive capability and how hostile the state’s intentions seem. The type of government is not one of them."},
     {t:"How near the state is", why:"Nearness is one of Walt’s four parts: a close power is more threatening than a distant one."},
     {t:"How much offensive capability it has", why:"Offensive capability is one of the four parts: forces that can attack are more threatening."},
     {t:"How hostile its intentions seem", why:"Apparent intentions are one of the four parts: a state that makes claims on its neighbors’ land looks more threatening."}
   ]},
   {id:"e2u22-q15", lesson:"e2u22-l7", level:2, q:"What separates offensive from defensive realism?", options:[
     {t:"They disagree about how much power states seek", ok:true, why:"Right. Offensive realists say states seek as much power as possible; defensive realists say states seek enough power to be secure. Mearsheimer (offensive) and Waltz (defensive) agree on anarchy but disagree about how much power states want."},
     {t:"Offensive realists support war; defensive realists oppose it", why:"These are explanations of behavior, not personal positions on war."},
     {t:"Defensive realists ignore the balance of power", why:"Defensive realists rely heavily on balancing. They say expansion backfires because others balance."},
     {t:"Offensive realism is about domestic politics", why:"Adding domestic politics is the move of neoclassical realism."}
   ]},
   {id:"e2u22-q17", lesson:"e2u22-l7", level:3, q:"A commentator says: “Realism can’t explain why France and Germany, enemies in three wars, now find war between them unthinkable.” Which reply would a realist most likely give?", options:[
     {t:"A shared threat and a US-led alliance pushed them to cooperate", ok:true, why:"Right. Their peace grew while a shared Soviet threat gave them strong reasons to cooperate, so threats and power help explain it too. Realists such as John Mearsheimer have argued that a common threat and the US presence in Europe, not friendship alone, kept the peace. Liberals and constructivists dispute how much this explains, especially since the peace outlasted the Cold War."},
     {t:"France and Germany are secretly preparing to fight each other again", why:"There is no evidence of this, and realists don’t make such claims."},
     {t:"Realism has nothing to say about Europe at all", why:"Realists have written a great deal about Europe’s security, including its peace after 1945."},
     {t:"The two countries no longer have armies", why:"Both still have armed forces. The change is in their relationship, not in disarmament."}
   ]},
   {id:"e2u22-q18", lesson:"e2u22-l7", level:2, q:"An analyst warns: “If our leaders treat every neighbor as a threat, they may create the very threats they fear.” Which critique of realism is this?", options:[
     {t:"Realism can be self-fulfilling", ok:true, why:"Right. Acting as if everyone is an enemy can push others to become enemies. That is one of the critiques the lesson lists."},
     {t:"Realism did not foresee the peaceful end of the Cold War", why:"That is a different critique, about predicting big changes (Gaddis, 1992)."},
     {t:"Realism leaves out what happens inside states", why:"That critique is about elections, ideology and government offices, not about creating threats."},
     {t:"Realism reflects one masculine ideal", why:"That is the feminist critique by scholars such as Tickner. The analyst’s point is about a prophecy that fulfills itself."}
   ]},
   {id:"e2u22-q52", lesson:"e2u22-l7", level:1, q:"According to Robert Jervis (1978), when is the security dilemma milder?", options:[
     {t:"When defensive weapons can be told apart from offensive ones, or defense has the advantage", ok:true, why:"Right. If the other side can see that your weapons can only defend, your build-up frightens it less."},
     {t:"When both sides buy the same long-range missiles", why:"Weapons that can attack are hard to read as defensive, so the dilemma gets worse, not milder."},
     {t:"When there is no communication between the two sides", why:"Less communication makes intentions harder to read, which makes the dilemma worse."},
     {t:"When one side keeps its plans completely secret", why:"Secrecy makes uncertainty worse. Openness and inspections help."}
   ]},
   /* ---- e2u22-l3 ---- */
   {id:"e2u22-q19", lesson:"e2u22-l3", level:1, q:"Which is one of Keohane and Nye’s three features of complex interdependence?", options:[
     {t:"Multiple channels connect societies, not only governments", ok:true, why:"Right. Firms, scientists, officials and activists all link societies directly."},
     {t:"Military security always tops the agenda", why:"The opposite: complex interdependence has no fixed hierarchy of issues."},
     {t:"Force is the main tool between the states involved", why:"The opposite: force plays little role among states in complex interdependence."},
     {t:"A world government enforces agreements", why:"There is no world government; complex interdependence describes relations within anarchy."}
   ]},
   {id:"e2u22-q20", lesson:"e2u22-l3", level:2, q:"Why did Robert Axelrod think repeated dealings help cooperation?", options:[
     {t:"Cheating today can be punished tomorrow", ok:true, why:"Right. When players expect to meet again, they live in “the shadow of the future”. Repetition makes reputations and reciprocity matter, so cooperating can pay."},
     {t:"Repeated dealings remove anarchy", why:"Anarchy remains; repetition changes incentives within it."},
     {t:"Players forget earlier betrayals", why:"The opposite: players must remember who cheated. Only then can they punish cheating, and that is what makes cooperation pay."},
     {t:"Repeated games guarantee equal gains for all players", why:"Repetition doesn’t equalize gains; it makes cooperation more attractive."}
   ]},
   {id:"e2u22-q24", lesson:"e2u22-l3", level:3, q:"Hana works for a ministry whose country imports almost all its energy from one supplier. The supplier cuts deliveries for a month. Her country has no reserves and no other suppliers. In Keohane and Nye’s terms, her country is…", options:[
     {t:"Both highly sensitive and highly vulnerable", ok:true, why:"Right. It is hit quickly and hard (sensitive) and has no easy way to adjust (vulnerable). Unequal dependence like this gives the supplier power."},
     {t:"Sensitive but not vulnerable", why:"With no reserves or alternatives, adjusting is very costly. So it is vulnerable too."},
     {t:"Neither sensitive nor vulnerable", why:"A cut in almost all its energy would hurt quickly and be hard to replace."},
     {t:"Protected by complex interdependence from any harm", why:"Interdependence can be unequal, and the side that depends less can use it to put pressure on the other. It doesn’t guarantee protection."}
   ]},
   {id:"e2u22-q25", lesson:"e2u22-l3", level:1, q:"Which book did Robert Keohane publish in 1984 to set out neoliberal institutionalism?", options:[
     {t:"*After Hegemony*", ok:true, why:"Right. It argued that institutions help states cooperate even without a dominant power."},
     {t:"*Perpetual Peace*", why:"That is Kant’s 1795 essay."},
     {t:"*The Great Illusion*", why:"That is Norman Angell’s 1910 book."},
     {t:"*The Tragedy of Great Power Politics*", why:"That is Mearsheimer’s 2001 book setting out offensive realism."}
   ]},
   {id:"e2u22-q26", lesson:"e2u22-l3", level:2, q:"A news article calls a free-market reform program “neoliberal” and says it is based on Keohane’s neoliberal institutionalism. What is wrong?", options:[
     {t:"It confuses neoliberal economic policy with an IR theory", ok:true, why:"Right. Neoliberal economic policy and neoliberal institutionalism share a word but not a meaning. The IR theory is about cooperation through institutions."},
     {t:"Nothing: they are the same idea", why:"They are different. Textbooks warn about exactly this confusion."},
     {t:"Keohane was a realist, not a liberal", why:"Keohane is the leading figure of neoliberal institutionalism. The problem is the mix-up of terms."},
     {t:"Neoliberal institutionalism is a theory of nuclear weapons", why:"It is a theory of how institutions help cooperation, not of nuclear weapons."}
   ]},
   {id:"e2u22-q53", lesson:"e2u22-l3", level:1, q:"In Stephen Krasner’s 1982 definition, what is an international regime?", options:[
     {t:"The principles, norms, rules and procedures in one issue area", ok:true, why:"Right. The procedures are decision-making procedures. The rules on the ozone layer or on international aviation are examples."},
     {t:"A government that rules over several countries at the same time", why:"In IR, a regime in Krasner’s sense is a set of rules in one issue area, not a government."},
     {t:"A military alliance against a rising power", why:"That is balancing, a realist idea."},
     {t:"The leader of a single country", why:"In everyday speech “regime” can mean a government, but Krasner’s definition is about rules in an issue area."}
   ]},
   /* ---- e2u22-l8 ---- */
   {id:"e2u22-q21", lesson:"e2u22-l8", level:3, q:"Invented figures. A deal raises country P’s income from 100 to 120 and country Q’s from 100 to 160. P’s leaders reject it, saying Q will gain too much. Which concept explains their reasoning?", options:[
     {t:"Relative gains: P gains, but its share of the total falls", ok:true, why:"Right. P’s share of the pair’s combined income falls from 50% to about 43%. 120 ÷ 280 ≈ 43%. Worrying about position compared with a rival is the realist relative-gains concern (Grieco, 1988)."},
     {t:"Absolute gains: P would end up worse off than it was before the deal", why:"P would be better off in absolute terms (120 instead of 100). The objection is about relative position."},
     {t:"The democratic peace", why:"Nothing here concerns democracy or war between democracies."},
     {t:"Complex interdependence", why:"Complex interdependence describes dense, cooperative ties. It doesn’t explain rejecting a deal over relative position."}
   ]},
   {id:"e2u22-q22", lesson:"e2u22-l8", level:1, q:"What does the democratic peace claim?", options:[
     {t:"Established democracies have rarely, if ever, fought each other", ok:true, why:"Right. It is a claim about pairs of democracies."},
     {t:"Democracies never fight any wars", why:"Democracies have fought many wars against non-democracies."},
     {t:"Democracies always win the wars they fight against other kinds of state", why:"That is a separate, debated claim, not the democratic peace."},
     {t:"All countries will become democracies", why:"The democratic peace says nothing about whether every country will become democratic."}
   ]},
   {id:"e2u22-q23", lesson:"e2u22-l8", level:2, q:"Which is a critique of the democratic peace raised by Farber and Gowa (1995)?", options:[
     {t:"A shared Cold War enemy may explain much of the peace", ok:true, why:"Right. They argued shared interests, not democracy itself, may account for the pattern after 1945."},
     {t:"Democracies are more war-prone than all other kinds of state", why:"That isn’t their argument; they questioned the cause of peace among democracies."},
     {t:"There have never been any democracies", why:"Their critique assumes democracies exist; it questions why they don’t fight each other."},
     {t:"Trade always causes wars", why:"That isn’t their argument, and the claim is not supported."}
   ]},
   {id:"e2u22-q27", lesson:"e2u22-l8", level:2, q:"What did Edward Mansfield and Jack Snyder (1995) find about countries in the middle of an unstable change to democracy?", options:[
     {t:"They can be especially likely to go to war", ok:true, why:"Right. This is one of the main critiques of using the democratic peace to justify quick or forced change: the transition itself can be dangerous."},
     {t:"They never go to war with anyone", why:"Their finding was the opposite: such countries can be more war-prone, not less."},
     {t:"They always become stable democracies within a year", why:"Their study was about the risks of unstable transitions, not about how fast they succeed."},
     {t:"They prove that the democratic peace is false", why:"Their finding doesn’t disprove the peace between established democracies. It warns about the period of change."}
   ]},
   {id:"e2u22-q54", lesson:"e2u22-l8", level:2, q:"Why did Duncan Snidal (1991) argue that relative gains matter less when many countries take part in a deal?", options:[
     {t:"With many partners, no single rival gains much compared with you", ok:true, why:"Right. Gains spread across many countries, so it is hard for any one rival to pull ahead because of the deal."},
     {t:"Because many countries create a world government", why:"A large deal doesn’t create a world government. The point is about how gains are spread."},
     {t:"Because big deals never involve security", why:"Some do. Snidal’s point was about the number of partners, not the topic."},
     {t:"Because countries stop caring about gains at all", why:"They still care about gains. The concern about a single rival pulling ahead becomes weaker."}
   ]},
   {id:"e2u22-q55", lesson:"e2u22-l8", level:2, q:"Critics point to the US-backed overthrow of elected or parliamentary governments in Iran (1953) and Guatemala (1954). What do they argue this shows?", options:[
     {t:"The peace between democracies may be narrower than it looks", ok:true, why:"Right. Democracies have used secret operations against elected or parliamentary governments. These were not open wars, so they don’t break the pattern as defined. But critics say they show its limits."},
     {t:"Democracies fight open wars with each other all the time", why:"These were secret operations, not open wars. The critique is about the narrowness of the claim."},
     {t:"Trade always prevents conflict", why:"These cases are about covert action, not trade."},
     {t:"Iran and Guatemala were great powers at the time", why:"They were not. The point concerns how a powerful democracy acted toward weaker governments."}
   ]},
   /* ---- e2u22-l4 ---- */
   {id:"e2u22-q28", lesson:"e2u22-l4", level:1, q:"Who wrote the 1992 article “Anarchy is What States Make of It”?", options:[
     {t:"Alexander Wendt", ok:true, why:"Right. It appeared in *International Organization* and became a founding text of constructivism."},
     {t:"Hedley Bull", why:"Bull wrote *The Anarchical Society* (1977), the English School classic."},
     {t:"Kenneth Waltz", why:"Waltz’s structural view of anarchy is what Wendt was arguing against."},
     {t:"Robert Keohane", why:"Keohane is the leading figure of neoliberal institutionalism."}
   ]},
   {id:"e2u22-q29", lesson:"e2u22-l4", level:2, q:"In Wendt’s three cultures of anarchy, states that compete but accept each other’s right to exist share which culture?", options:[
     {t:"Lockean", ok:true, why:"Right. In a Lockean culture others are rivals, not enemies to be destroyed."},
     {t:"Hobbesian", why:"In a Hobbesian culture others are enemies, and survival is by force."},
     {t:"Kantian", why:"In a Kantian culture others are friends who settle disputes without war."},
     {t:"Westphalian", why:"That isn’t one of Wendt’s three cultures."}
   ]},
   {id:"e2u22-q30", lesson:"e2u22-l4", level:2, q:"A new rule is adopted by dozens of states within a few years, partly so that they don’t look out of step with others. Which stage of the norm life cycle is this?", options:[
     {t:"Cascade", ok:true, why:"Right. After a tipping point, a norm spreads quickly as states adopt it, partly to fit in."},
     {t:"Emergence", why:"Emergence is the first stage, when norm entrepreneurs argue for a new rule. Here many states are already adopting it."},
     {t:"Internalization", why:"Internalization is the last stage, when the norm is taken for granted. Fast adoption to fit in comes before that."},
     {t:"Localization", why:"Localization, Acharya’s term, is about adapting an outside norm to local beliefs. It is not a stage of Finnemore and Sikkink’s cycle."}
   ]},
   {id:"e2u22-q31", lesson:"e2u22-l4", level:3, q:"France and Germany fought three wars between 1870 and 1945. Today both are armed, yet war between them is unthinkable. Which of Wendt’s cultures of anarchy describes their relationship now?", options:[
     {t:"Kantian: they see each other as friends who settle disputes without war", ok:true, why:"Right. The anarchy is the same as before 1945; the shared understanding changed. Wendt used cases like this to argue that some regions have moved toward a Kantian culture."},
     {t:"Hobbesian: each treats the other as an enemy", why:"That describes their relationship in the era of the wars, not today."},
     {t:"Lockean: rivals who accept each other’s right to exist", why:"Lockean rivals still compete and may fight limited wars. War between France and Germany is now unthinkable, which is Kantian."},
     {t:"None: a world government now rules them", why:"There is no world government. All three of Wendt’s cultures are forms of anarchy."}
   ]},
   {id:"e2u22-q35", lesson:"e2u22-l4", level:3, q:"Country Z’s leaders call a rival’s new naval base “a threat”, but call an ally’s very similar base “a guarantee of stability”. Which lens explains the difference most directly?", options:[
     {t:"Constructivism: the same base means different things to friends and rivals", ok:true, why:"Right. The material facts are similar; the meanings differ because of shared identities. Weldes made the same kind of argument about missiles in Cuba and in Turkey."},
     {t:"Complex interdependence: the country trades much more with its ally than with its rival", why:"Nothing here is about trade ties, and the question is why similar bases are read differently."},
     {t:"The prisoner’s dilemma", why:"The dilemma explains why rational actors fail to cooperate. It doesn’t explain why similar facts are seen differently."},
     {t:"World-systems theory", why:"World-systems theory is about core and periphery in the world economy, not about how bases are read."}
   ]},
   {id:"e2u22-q36", lesson:"e2u22-l4", level:1, q:"Which is a common critique of constructivism?", options:[
     {t:"Ideas are hard to measure, and explanations can come after the fact", ok:true, why:"Right. Critics say it’s hard to show ideas caused behavior; constructivists answer with documents, speeches and careful case studies."},
     {t:"It ignores ideas and identity, and it looks only at military and economic power", why:"Ideas and identity are at the center of constructivism."},
     {t:"It says only weapons matter", why:"That is closer to a crude realism; constructivism argues meanings matter."},
     {t:"It denies that states exist", why:"Most constructivists study states closely; they ask how state identities are formed."}
   ]},
   /* ---- e2u22-l9 ---- */
   {id:"e2u22-q32", lesson:"e2u22-l9", level:1, q:"In Hedley Bull’s terms, what turns an international system into an international society?", options:[
     {t:"Shared rules and common institutions", ok:true, why:"Right. States see themselves as bound by common rules. Shared rules and institutions such as diplomacy and international law mark a society."},
     {t:"States trade with each other at all, even a little", why:"Trade can happen within a system. A society needs shared rules and institutions."},
     {t:"One state conquers all the others", why:"That would end the society of states and create an empire."},
     {t:"A world government is created", why:"Bull’s society is anarchical: there is no government above states."}
   ]},
   {id:"e2u22-q33", lesson:"e2u22-l9", level:2, q:"Embassies are protected and diplomats can’t be prosecuted by the host country’s courts, even in tense relationships. For the English School, this shows…", options:[
     {t:"An institution of international society: diplomacy governed by shared rules", ok:true, why:"Right. States keep these rules (set out in the 1961 Vienna Convention) because all want their own diplomats protected."},
     {t:"That a world government enforces diplomatic rules", why:"No world government enforces them; states keep them because of shared interests and expectations."},
     {t:"The security dilemma", why:"The security dilemma concerns arming spirals, not diplomatic rules."},
     {t:"That states have stopped competing", why:"States still compete; the rules let them do so within a society."}
   ]},
   {id:"e2u22-q34", lesson:"e2u22-l9", level:2, q:"Which position is solidarist, within the English School?", options:[
     {t:"States can agree on more than sovereignty, such as stopping atrocities", ok:true, why:"Right. Protecting people from mass atrocities is one example. Solidarists such as Nicholas Wheeler argue for thicker shared values."},
     {t:"International society should rest only on sovereignty and non-intervention", why:"That is the pluralist position."},
     {t:"States always maximize their power", why:"That is offensive realism."},
     {t:"There is no such thing as international society", why:"Both pluralists and solidarists believe in international society. They disagree about how much it shares."}
   ]},
   {id:"e2u22-q56", lesson:"e2u22-l9", level:1, q:"In Martin Wight’s three traditions, which one does the English School place itself in?", options:[
     {t:"The rationalist tradition, linked with Grotius: a society of states", ok:true, why:"Right. It is in the middle, between the realist “state of war” and the revolutionist “community of humankind”."},
     {t:"The realist tradition, linked with Hobbes: a state of war", why:"The English School sees more order than this tradition expects."},
     {t:"The revolutionist tradition, linked with Kant: one community of all humankind", why:"The English School stays with a society of states, not one human community."},
     {t:"None: it rejects all three", why:"Wight himself placed the English School in the middle tradition."}
   ]},
   {id:"e2u22-q57", lesson:"e2u22-l9", level:2, q:"Which of these is NOT one of the institutions of international society that Hedley Bull named?", options:[
     {t:"A world government above states", ok:true, why:"Right. Bull’s society is “anarchical”: it has no government above states. His institutions are diplomacy, international law, the balance of power, great powers’ special responsibilities and war within agreed limits."},
     {t:"Diplomacy", why:"Diplomacy is one of Bull’s five institutions."},
     {t:"International law", why:"International law is one of Bull’s five institutions."},
     {t:"The balance of power", why:"For Bull, a shared interest in stopping any one state from dominating is an institution too."}
   ]},
   {id:"e2u22-q58", lesson:"e2u22-l9", level:3, q:"Which reading of the ozone treaty fits the English School best?", options:[
     {t:"International law at work: a treaty every state joined set binding rules", ok:true, why:"Right. Governments kept the rules and tightened them. International law is one of the core institutions of international society."},
     {t:"Rich countries caused most of the damage, so poorer ones demanded money to help them switch", why:"That is the Marxist reading, about who pays."},
     {t:"Scientists changed what CFCs meant", why:"That is the constructivist reading, about meanings."},
     {t:"The strongest state backed it because its firms had substitutes", why:"That is the realist reading, about the interests of the most powerful."}
   ]},
   /* ---- e2u22-l5 ---- */
   {id:"e2u22-q03", lesson:"e2u22-l5", level:2, q:"What did Robert Cox mean by “theory is always for someone and for some purpose”?", options:[
     {t:"Every theory starts from a point of view and serves some interests", ok:true, why:"Right. This is true even when a theory claims to be neutral. Cox used this to separate problem-solving theory, which takes the order as given, from critical theory, which asks whom the order serves."},
     {t:"Theories should be written only for governments", why:"Cox meant the opposite of a rule like this. He wanted scholars to notice whose interests a theory serves."},
     {t:"Every theory is only a personal opinion, so none of them can ever be tested", why:"Cox did not say theories can’t be tested. He said they are never fully neutral."},
     {t:"Only Marxist theories have a purpose", why:"His point applies to every theory, including critical ones."}
   ]},
   {id:"e2u22-q37", lesson:"e2u22-l5", level:1, q:"In world-systems theory, what typically flows from the periphery to the core?", options:[
     {t:"Raw materials, low-wage labor and profits", ok:true, why:"Right. In Wallerstein’s picture, surplus flows inward to the core."},
     {t:"High-value manufactured goods and technology", why:"Those usually flow outward from the core."},
     {t:"Military protection", why:"World-systems theory is about economic flows, not protection."},
     {t:"Nothing: the zones are unconnected", why:"The whole point is that the zones are tied together in one world economy."}
   ]},
   {id:"e2u22-q38", lesson:"e2u22-l5", level:1, q:"Which question did Cynthia Enloe make central to feminist IR?", options:[
     {t:"Where are the women?", ok:true, why:"Right. Asking it reveals women’s work and lives that the usual story of world politics leaves out."},
     {t:"Who has the most tanks?", why:"That is closer to a narrow realist measure of power."},
     {t:"Which treaty came first?", why:"That is a question of chronology, not Enloe’s feminist lens."},
     {t:"Which theory is the oldest?", why:"Enloe’s question is about whose lives are visible in world politics."}
   ]},
   {id:"e2u22-q41", lesson:"e2u22-l5", level:2, q:"Which statement about feminist IR is accurate?", options:[
     {t:"Most of its scholars deny women are naturally peaceful", ok:true, why:"Right. Most feminist IR scholars reject that stereotype. They study how gender roles are built and used, not fixed natures."},
     {t:"Feminist IR ignores war, security and nuclear strategy", why:"Tickner and Cohn wrote directly about security and nuclear strategy."},
     {t:"Feminist IR only counts women leaders", why:"A gendered lens also looks at ideas, language and unpaid work."},
     {t:"Feminist IR began with Resolution 1325", why:"Enloe (1989) and Tickner (1992) wrote well before the 2000 resolution. Feminist researchers and activists helped bring that resolution about."}
   ]},
   {id:"e2u22-q59", lesson:"e2u22-l5", level:1, q:"What did Lenin argue in *Imperialism, the Highest Stage of Capitalism*?", options:[
     {t:"Rivalry for markets and colonies drove imperial expansion and the First World War", ok:true, why:"Right. The rivals were capitalist powers. Lenin tied empire and war to the needs of capitalism."},
     {t:"Trade between rich countries makes war impossible", why:"That is closer to a misreading of Angell, a liberal. Lenin argued the opposite."},
     {t:"Shared identities and ideas decide whether states become friends or enemies of each other", why:"That is a constructivist idea, Wendt’s."},
     {t:"States form a society bound by shared rules", why:"That is the English School’s idea."}
   ]},
   {id:"e2u22-q60", lesson:"e2u22-l5", level:2, q:"Which fact do critics use to argue that Marxist lenses reduce politics to economics?", options:[
     {t:"In 1914 most workers backed their own nations, not their class", ok:true, why:"Right. If class were everything, workers might have refused to fight each other. National loyalty proved stronger."},
     {t:"Some countries export mostly raw materials", why:"That pattern supports the world-systems picture. It isn’t a critique of it."},
     {t:"Wealth gaps between regions have lasted a long time", why:"Marxist lenses use this as evidence for their view."},
     {t:"Capitalist powers competed for colonies", why:"That is Lenin’s own argument, not a critique of it."}
   ]},
   /* ---- e2u22-l10 ---- */
   {id:"e2u22-q39", lesson:"e2u22-l10", level:2, q:"According to Edward Said, why did Orientalist images of “the East” matter politically?", options:[
     {t:"They helped justify ruling the peoples they described", ok:true, why:"Right. Picturing a people as exotic, backward and unchanging made outside rule look natural, even kind. Said tied this kind of knowledge to imperial power."},
     {t:"They were only art and had no effect on politics", why:"Said’s whole argument is that such images were bound up with power."},
     {t:"They were written mainly by colonized peoples about themselves", why:"Said studied how Western writers, artists and scholars pictured others."},
     {t:"They made trade between East and West fairer", why:"That isn’t Said’s argument. He focused on how knowledge served empire."}
   ]},
   {id:"e2u22-q45", lesson:"e2u22-l10", level:2, q:"Which reading of the ozone treaty is most clearly postcolonial?", options:[
     {t:"Rich countries set the first rules; poorer ones won time and money only by pressing", ok:true, why:"Right. The rich countries had made most CFCs. Asking who wrote the rules, and how formerly colonized countries had to push for fair terms, is the postcolonial move."},
     {t:"The most powerful state backed it because its firms had substitutes", why:"That is a realist reading, focused on the interests of the strongest player."},
     {t:"Yearly reports and meetings made promises easy to check", why:"That is the liberal reading, focused on what institutions do."},
     {t:"Scientists changed what CFCs meant, from wonder chemicals to dangerous pollutants of the sky", why:"That is the constructivist reading, focused on changing meanings."}
   ]},
   {id:"e2u22-q61", lesson:"e2u22-l10", level:1, q:"Who wrote in 1903 that “the problem of the twentieth century is the problem of the color-line”?", options:[
     {t:"W. E. B. Du Bois", ok:true, why:"Right. It appears in *The Souls of Black Folk*. He meant that racial hierarchy shaped the whole world order."},
     {t:"Edward Said", why:"Said wrote *Orientalism* in 1978, long after this sentence."},
     {t:"Woodrow Wilson", why:"Wilson chaired the 1919 committee that set aside the racial equality clause."},
     {t:"Hans Morgenthau", why:"Morgenthau was a classical realist writing from the 1940s."}
   ]},
   {id:"e2u22-q62", lesson:"e2u22-l10", level:2, q:"A poststructural scholar studies a leader’s speech about a rival country. What would she look at most closely?", options:[
     {t:"The words and pairs of opposites that make some actions seem natural", ok:true, why:"Right. Poststructural scholars study discourse: how language frames “us” and “them” and what it makes seem normal."},
     {t:"How many warships each country has", why:"That would be a realist question about the balance of power."},
     {t:"How much the two countries trade", why:"That would be a liberal question about interdependence."},
     {t:"Who profits from the countries’ mines", why:"That would be a Marxist question."}
   ]},
   {id:"e2u22-q63", lesson:"e2u22-l10", level:2, q:"Which is a common critique of postcolonialism in IR?", options:[
     {t:"It is better at criticizing than at offering testable explanations", ok:true, why:"Right. Critics also say it can treat “the West” as one bloc. Defenders reply that seeing whose experience a theory rests on is the first step to better theory."},
     {t:"It pays too much attention to great-power wars and too little to empire", why:"Postcolonialism is criticized for the opposite: it puts empire and the former colonies at the center."},
     {t:"It denies that empires ever existed", why:"Empire is at the center of postcolonial work."},
     {t:"It focuses only on the balance of power", why:"That would describe realism, not postcolonialism."}
   ]},
   {id:"e2u22-q64", lesson:"e2u22-l10", level:2, q:"What did Robert Vitalis show about the early field of IR in the United States?", options:[
     {t:"Much early work openly studied race and “race development”", ok:true, why:"Right. One early journal was called the *Journal of Race Development*. He argues that the field later forgot this history, so its past looked more neutral than it was."},
     {t:"The field began only after 1945", why:"Vitalis traces the field’s US roots to the early 1900s."},
     {t:"Early scholars never wrote about empire", why:"Vitalis shows that empire and race were central topics."},
     {t:"Race played no part in world politics, or in IR’s study of it, before 1950", why:"The 1919 equality clause and Du Bois’s writing show the opposite."}
   ]},
   /* ---- e2u22-l11 ---- */
   {id:"e2u22-q40", lesson:"e2u22-l11", level:3, q:"Sione compares reports of a regional summit. One quotes only foreign ministers of large states; another also quotes Pacific Island leaders and civil society groups, and asks how decisions affect island communities. Which lenses does the second report reflect?", options:[
     {t:"Global IR and postcolonial concerns: it widens whose voices and experiences count", ok:true, why:"Right. Including smaller states and affected communities as actors with their own views is what these lenses ask for."},
     {t:"Offensive realism: it focuses on maximizing power", why:"The second report is about widening voices, not power maximization."},
     {t:"The prisoner’s dilemma", why:"That is a model of cooperation problems, not a choice about whose voices to include."},
     {t:"Neorealism: only great powers matter", why:"The second report does the opposite of focusing only on great powers."}
   ]},
   {id:"e2u22-q42", lesson:"e2u22-l11", level:1, q:"Who set out the Global IR agenda in his 2014 presidential address to the International Studies Association?", options:[
     {t:"Amitav Acharya", ok:true, why:"Right. His address, “Global International Relations (IR) and Regional Worlds”, set out six dimensions of Global IR."},
     {t:"Hedley Bull", why:"Bull was an English School scholar who died in 1985."},
     {t:"Edward Said", why:"Said was a literary scholar. His *Orientalism* influenced postcolonial studies. He died in 2003."},
     {t:"Immanuel Wallerstein", why:"Wallerstein developed world-systems theory."}
   ]},
   {id:"e2u22-q43", lesson:"e2u22-l11", level:2, q:"Which is one of the six dimensions of Acharya’s Global IR agenda?", options:[
     {t:"Rejecting exceptionalism: no culture or country is uniquely special", ok:true, why:"Right. Global IR warns against exceptionalism of every kind, Western or non-Western."},
     {t:"Replacing all existing theories with brand-new ones from outside the West", why:"Global IR aims to add to and widen existing theories, not replace them."},
     {t:"Studying only European history", why:"Global IR asks for grounding in world history."},
     {t:"Treating regions as unimportant", why:"Global IR puts regions and regionalism at the center."}
   ]},
   {id:"e2u22-q44", lesson:"e2u22-l11", level:3, q:"A columnist writes: “Chinese thought teaches that world order should be harmonious, so China’s foreign policy is always peaceful.” What would a careful Global IR scholar say?", options:[
     {t:"Traditions are diverse, and ideas don’t automatically decide policy", ok:true, why:"Right. Critics also warn that “harmony” readings can serve state agendas. Global IR rejects essentialism and exceptionalism, and scholars such as Callahan have criticized uses of tianxia that present hierarchy as harmony."},
     {t:"The columnist is right, because Global IR says each civilization has one view", why:"Global IR says the opposite: traditions are internally diverse."},
     {t:"Chinese thought has nothing to say about world order", why:"Chinese scholars have developed several theories (tianxia, relational theory, moral realism). The problem is the sweeping claim."},
     {t:"Only Western theories can describe Chinese policy", why:"Global IR argues that theories from many traditions can contribute. Chinese traditions are one example."}
   ]},
   {id:"e2u22-q65", lesson:"e2u22-l11", level:2, q:"Which detail would a Global IR reading of the ozone treaty bring forward?", options:[
     {t:"An Egyptian scientist led the UN agency in charge, and developing countries won a fund", ok:true, why:"Right. Mostafa Tolba led the UN Environment Programme, and developing countries won extra time as well as a fund. Global IR asks who else shaped the outcome, beyond the most powerful states."},
     {t:"The most powerful state’s firms had substitutes", why:"That is the realist reading."},
     {t:"Yearly reports made cheating easy to spot", why:"That is the liberal reading."},
     {t:"The words “ozone hole” made the danger easy for ordinary people everywhere to picture and fear", why:"That is a poststructural reading, about language."}
   ]},
   {id:"e2u22-q66", lesson:"e2u22-l11", level:3, q:"Mei wants to explain why two rival states keep building warships. Which plan fits the unit’s advice best?", options:[
     {t:"Start with realism, then ask what other lenses notice and whose voice is missing", ok:true, why:"Right. Realism is strongest on arms races, but good analysts test it and add other lenses where they help."},
     {t:"Use only Global IR, because it has now replaced all the other theories in the unit", why:"Global IR adds to other theories; it doesn’t replace them."},
     {t:"Pick the lens she likes best and ignore the rest", why:"Liking a lens isn’t a test. Match the lens to the question, then check what it misses."},
     {t:"Avoid theory, because the facts speak for themselves", why:"Everyone uses a lens, often without noticing. Choosing one on purpose is better."}
   ]}
  ]
});

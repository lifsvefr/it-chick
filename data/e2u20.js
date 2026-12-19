/* Social Science Primers · Political Science primer Unit 16 (e2u20) · Rights, courts and the rule of law (Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u20", track:"e2", n:16, title:"Rights, courts and the rule of law", icon:"⚖️",
  blurb:"How law limits power, one idea per lesson. Start with the rule of law and its opposite, rule by law. Then meet the kinds of rights, bills of rights, courts and judicial review, and the world’s legal traditions. Work through fair trials, equality law, free expression, privacy, corruption and states of emergency, always comparing several countries without judging them. The last lesson closes the Political Science primer.",
  goals:[
    "Explain the rule of law, tell it apart from rule by law, and describe how indexes try to measure it",
    "Classify rights as civil, political or social, and as negative or positive, and explain how bills of rights state and limit them",
    "Describe what courts do, what makes judges independent, and how strong-form and weak-form judicial review differ",
    "Compare the main legal traditions: common law, civil law, religious law, customary law and mixed systems. Explain precedent",
    "Apply the main tests used for fair trials, discrimination, limits on expression and lawful surveillance to new cases",
    "Describe the tools that hold power to account and read a corruption index with care. Explain the limits placed on states of emergency"
  ],
  read:[
    {book:"ospol", where:"Chapter 4 “Civil Liberties”, Chapter 7 “Civil Rights” and Chapter 11 “Courts and Law”", note:"The free companion textbook for this unit. Its examples are mostly from the United States; the lessons add examples from other regions. Read each section after the matching lesson."},
    {book:"ospol", where:"Chapter 10, section 10.7 “What Are the Purpose and Function of Bureaucracies?”, and Chapter 12 “The Media”, section 12.1 “The Media as a Political Institution: Why Does It Matter?”", note:"Background reading for Lesson 11 on corruption and accountability."}
  ],
  lessons:[
  /* ===================== LESSON 1 · The rule of law and rule by law ===================== */
  {id:"e2u20-l1", title:"The rule of law, and rule by law", minutes:70,
   hook:{q:"A ruler signs a new law. It says that no court may ever hear a case against the ruler. The law was passed by the usual procedure and published. Does this country have the rule of law?", options:["Yes: the rule was made and published in the proper way","Yes, as long as most people support the ruler","No: one person is placed above the law, so the law no longer binds everyone","It is impossible to say without knowing the country’s religion"], answer:2, reveal:"**No.** A law can be passed correctly and still break the rule of law. The rule of law means that everyone, including the people who govern, is bound by the law and can be held to it by independent courts. Here the law is a tool the ruler uses on others, not a limit on the ruler. Political scientists call that **rule by law**. This lesson explains the difference."},
   goals:[
     "Explain what the rule of law means, using the main principles listed by the UN and the World Justice Project",
     "Tell the rule of law apart from rule by law, with an example of each",
     "Compare “thin” and “thick” ideas of the rule of law",
     "Describe how the World Justice Project measures the rule of law, and name two limits of any such index"
   ],
   learn:[
    {h:"Where this unit fits", body:[
      {lead:"This is the last unit of the Political Science primer (Units 13–16 of the Social Science Primers)."},
      "Unit 13 asked what politics, power and [[legitimacy]] are. Unit 14 looked at constitutions and the parts of a government. Unit 15 looked at elections, parties and public opinion. This unit asks a different question: **what stops the people in power from doing whatever they like?**",
      "Much of the answer is law. Law sets limits on power. Courts apply those limits. Rights tell the state what it must not do to people, and sometimes what it must do for them. Other tools, such as audit offices and a free press, help people find out when the limits are broken.",
      "The unit has twelve lessons, one idea each:",
      {ol:[
        "The rule of law, and rule by law (this lesson)",
        "Kinds of rights: civil, political and social",
        "Bills of rights: writing rights down",
        "Courts and judicial independence",
        "Judicial review: strong and weak forms",
        "Legal traditions around the world",
        "Due process and fair trials",
        "Equality and anti-discrimination law",
        "Freedom of expression and its limits",
        "Privacy and surveillance",
        "Corruption and accountability",
        "States of emergency, and a send-off for the primer"
      ]},
      "The lessons compare many countries. Countries make different choices about rights and courts, often for reasons rooted in their history. The aim is to understand those choices, not to rank them."
    ]},
    {h:"What the rule of law means", body:[
      {lead:"Think of a soccer match. The rules are written down before the game starts. A referee applies them to both teams. And the referee isn’t one of the players."},
      "The **[[rule-of-law|rule of law]]** applies the same idea to a whole society. Rules are made in advance and made public. They apply to everyone, including the government. And independent judges, not the people in power, decide whether someone broke them.",
      "There is no single official definition, but the main versions agree on the core. The United Nations describes it as a principle of governance. All persons and bodies, **public and private, including the State itself**, must answer to the law. The laws must be made public, enforced equally and judged independently. The UN lists the principles this requires:",
      {list:[
        "**Supremacy of law:** the law is above every person and office.",
        "**[[equality-before-the-law|Equality before the law]]:** the same rules apply to everyone.",
        "**Accountability to the law:** officials can be made to answer for what they do.",
        "**Fairness in applying the law**, and **avoiding arbitrary decisions**.",
        "**[[separation-of-powers|Separation of powers]]**, so that no one body makes, applies and judges the law alone.",
        "**Legal certainty:** people can know the law and plan their lives around it.",
        "**Participation** in decision-making, and **transparency** in procedures."
      ]},
      "The World Justice Project (WJP) is an independent organization that measures the rule of law. It uses four “universal principles”:",
      {list:[
        "**Accountability:** the government and private actors are accountable under the law.",
        "**Just law:** the law is clear, public and stable, and it is applied evenly.",
        "**Open government:** the way laws are made, applied and enforced is accessible, fair and efficient.",
        "**Accessible and impartial justice:** people can reach the courts. Fair, skilled and independent judges decide cases on time."
      ]},
      "These lists differ in detail, but they share one core idea.",
      {key:"Under the rule of law, the law limits everyone, including the people who make and enforce it."}
    ]},
    {h:"Rule by law: law as a tool of power", body:[
      "Every state has laws. Having laws is not the same as having the rule of law. Political scientists use a second phrase for the difference: **[[rule-by-law|rule by law]]**.",
      "Under rule by law, the people in power use law to govern others, but they don’t accept that law limits them. Laws may be passed in the proper way and printed in an official journal. Courts may hold trials. But the rulers can change the rules at any moment, ignore court rulings they dislike, or write laws that exempt themselves.",
      {fig:'<svg viewBox="0 0 340 380"><defs><marker id="e2u20-l1-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">Rule of law</text><rect class="d-sage" x="70" y="32" width="200" height="40" rx="8" stroke-width="2"/><text x="170" y="57" text-anchor="middle">The law</text><rect class="d-lup" x="20" y="112" width="130" height="40" rx="8" stroke-width="2"/><text x="85" y="137" text-anchor="middle">Rulers</text><rect class="d-lup" x="190" y="112" width="130" height="40" rx="8" stroke-width="2"/><text x="255" y="137" text-anchor="middle">Everyone else</text><path class="d-ink" d="M130 73L95 110" fill="none" stroke-width="2" marker-end="url(#e2u20-l1-a)"/><path class="d-ink" d="M210 73L245 110" fill="none" stroke-width="2" marker-end="url(#e2u20-l1-a)"/><text class="s" x="170" y="172" text-anchor="middle">The law binds both, and courts are independent.</text><line class="d-soft" x1="20" y1="190" x2="320" y2="190" stroke-width="1"/><text x="170" y="216" text-anchor="middle">Rule by law</text><rect class="d-rose" x="70" y="228" width="200" height="40" rx="8" stroke-width="2"/><text x="170" y="253" text-anchor="middle">Rulers</text><rect class="d-gold" x="70" y="290" width="200" height="34" rx="8" stroke-width="2"/><text x="170" y="312" text-anchor="middle">The law (a tool)</text><rect class="d-lup" x="70" y="342" width="200" height="30" rx="8" stroke-width="2"/><text x="170" y="362" text-anchor="middle">Everyone else</text><path class="d-ink" d="M170 269L170 288" fill="none" stroke-width="2" marker-end="url(#e2u20-l1-a)"/><path class="d-ink" d="M170 325L170 340" fill="none" stroke-width="2" marker-end="url(#e2u20-l1-a)"/></svg>', alt:"Two diagrams. Top, rule of law: a box labeled The law has arrows down to two boxes, Rulers and Everyone else. A note says the law binds both and courts are independent. Bottom, rule by law: Rulers at the top, then The law (a tool), then Everyone else. Arrows go down.", cap:"Under the rule of law, the law is above everyone. Under rule by law, the rulers stand above the law and use it on others."},
      "The difference is about **direction**. Under the rule of law, law points in every direction, including upward at the rulers. Under rule by law, it points only downward.",
      "The two ideas are ends of a scale, not two boxes. Most real countries are somewhere between them, and a country can move along the scale. Unit 14 described [[democratic-backsliding|democratic backsliding]], in which elected leaders slowly weaken the courts and other checks. Weakening the rule of law is often part of that process."
    ]},
    {h:"An old idea from many places", body:[
      "The idea that rulers should be bound by law is very old, and it appears in many traditions.",
      {list:[
        "In ancient Greece, Aristotle argued in his *Politics* that it is better for the law to rule than for any single person to rule.",
        "In 1215, English barons made King John accept **Magna Carta**. This charter promised that free men would not be jailed or punished except by lawful judgment or the law of the land. Lesson 7 returns to it.",
        "In classical Islamic political thought, the ruler was expected to govern under the sharia. This is the religious law, as scholars interpret it. The ruler was not supposed to stand above it.",
        "In ancient China, the Legalist thinker Han Fei (3rd century BCE) argued for clear, written laws applied equally to officials and ordinary people. In his scheme, however, the ruler made the laws, and nothing bound the ruler to them. Many scholars therefore describe Legalism as an early theory of rule by law.",
        "In 1885 the British lawyer A. V. Dicey wrote a famous account of the “rule of law”. In his view, no one may be punished except for a clear breach of law, proved in the ordinary courts. Officials must answer to the same courts as everyone else."
      ]},
      "These traditions don’t all mean the same thing. But they share one worry: power without limits is dangerous, even when the person holding it means well."
    ]},
    {h:"Thin and thick ideas of the rule of law", body:[
      "Scholars disagree about how much the rule of law includes. There are two broad views.",
      {table:[["","Thin (formal) view","Thick (substantive) view"],["What it requires","Laws are general, public, clear, stable, not retroactive, and applied as written by independent courts","All of the thin requirements, plus protection of basic rights, and often democracy"],["Example thinker","Lon Fuller, *The Morality of Law* (1964): eight requirements for a working legal system","Tom Bingham, *The Rule of Law* (2010): includes the protection of fundamental human rights"],["Strength","Clear and easy to test; works across many political systems","Matches what many people mean when they use the phrase"],["Criticism","A state could follow the thin rules and still pass cruel laws","It risks making the term mean “everything good”, so it is harder to use"]]},
      "Fuller’s eight requirements make a useful checklist. Laws should be:",
      {list:[
        "**general**: rules for everyone in a group, not orders aimed at one person;",
        "**public**, so people can know them;",
        "**not retroactive**: they don’t punish acts that were legal when done;",
        "**clear**, and **not contradictory**;",
        "**possible to obey**, and **fairly stable**;",
        "**applied as written** by officials."
      ]},
      "Fuller argued that a system that fails these tests completely is not a bad legal system. It is not a legal system at all.",
      {ex:"Imagine an invented country, Norland. In March, the government passes a new rule: anyone who posted criticism of the transport minister **since last January** will be fined. The rule names no general offense. It applies only to criticism of one minister.\n\n**Step 1. Is the rule general?** No. It protects one named official instead of setting a rule for everyone.\n**Step 2. Is it retroactive?** Yes. It punishes posts that were legal when they were written.\n**Step 3. Was it public in advance?** No. People could not know the rule before they acted.\n**Verdict on the thin view:** the rule fails at least three of Fuller’s requirements, even if parliament passed it in the usual way.\n**On the thick view:** it also limits freedom of expression (Lesson 9), so it fails twice.\n\n**Common mistake:** deciding that a rule respects the rule of law because the right body passed it. Procedure matters, but so does what the rule says and how it applies.", label:"Worked example: testing a rule against the checklist"}
    ]},
    {h:"Can you measure the rule of law?", body:[
      "Several organizations try. The best known is the **WJP Rule of Law Index**. Its 2026 edition, published in October 2026, covers 143 countries and jurisdictions. It uses eight factors:",
      {ol:[
        "Constraints on government powers",
        "Absence of corruption",
        "Open government",
        "Fundamental rights",
        "Order and security",
        "Regulatory enforcement",
        "Civil justice",
        "Criminal justice"
      ]},
      "The data come from surveys: more than 215,000 households and about 3,400 legal practitioners and experts for the 2026 edition. The WJP reported that, for the ninth year in a row, more countries declined than improved: about 62% declined and 38% improved.",
      "Indexes like this are useful for comparing countries and seeing trends. Read them with care:",
      {list:[
        "**Definitions shape results.** An index that includes rights and democracy (a thick view) will score some countries lower than a thin index would.",
        "**Surveys measure experience and opinion.** People’s answers depend on what they have lived through, what they expect, and how a question translates.",
        "**A single number hides detail.** A country can have fast, fair commercial courts and weak protection against police abuse.",
        "**Small differences in rank mean little.** Look at scores and their changes over time, as well as places in a table."
      ]},
      {tip:"Any time you see a rule-of-law score, look for three things: who made the index, which factors it includes, and the year of the data."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A country that has many laws has the rule of law.","Every state has laws. The rule of law asks whether the law also binds the rulers, and whether courts are independent."],["If parliament passed it properly, a law respects the rule of law.","A properly passed law can still be secret, retroactive or aimed at one person, and so fail the test."],["The rule of law is a Western invention.","Ideas of rulers bound by law appear in Greek, Islamic, English and other traditions. Each tradition understands it in its own way."],["A rule-of-law index gives an exact measure.","Indexes are estimates. They depend on the definition, the questions and the people surveyed."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["rule-of-law","rule-by-law","equality-before-the-law","accountability","legitimacy","separation-of-powers","rational-legal-authority"]}
    ]}
   ],
   try:[
    {id:"e2u20-l1-x1", after:1, type:"mcq", q:"Which situation shows the rule of law working?", options:[
      {t:"A court orders a minister to pay a fine for breaking a building rule, and the minister pays.", ok:true, why:"Right. The same rule applied to a powerful person, an independent court enforced it, and the minister obeyed. That is the core of the rule of law."},
      {t:"A president announces that police may arrest anyone the president names.", why:"This puts one person’s wishes above the law. Arrests depend on a ruler’s order, not on a general, public rule."},
      {t:"A new tax law is passed but kept secret from the public until after the tax has been collected.", why:"Laws must be public in advance so people can follow them. A secret law fails the test of legal certainty."},
      {t:"Judges are told by the ruling party how to decide important cases.", why:"Independent courts are central to the rule of law. Judges who take orders from a party can’t hold that party to the law."}
    ]},
    {id:"e2u20-l1-x2", after:2, type:"sort", q:"Is each situation closer to the **rule of law** or to **rule by law**?", buckets:["Rule of law","Rule by law"], items:[
      {t:"A leader ignores a supreme court ruling that went against the government.", b:1, why:"Ignoring courts shows that the leader doesn’t accept the law as a limit. Law binds only those below the leader."},
      {t:"A prime minister is questioned in court like any other witness.", b:0, why:"The law applies to the most powerful person in the same way as to others."},
      {t:"A law makes it a crime to criticize the ruling family, but members of the family are immune from all prosecution.", b:1, why:"The law is used to protect the rulers and control others, while the rulers are exempt."},
      {t:"An official who took a bribe is convicted by an independent court.", b:0, why:"Officials answer to the law and to independent judges, like everyone else."},
      {t:"Parliament changes the voting rules a week before an election, to block one rival candidate.", b:1, why:"Rules changed at short notice to target one person are tools of power, not stable general rules."},
      {t:"A citizen wins a case against a government agency that refused a permit without a legal reason.", b:0, why:"The agency had to follow the law, and a court held it to that."}
    ]},
    {id:"e2u20-l1-x3", after:3, type:"match", q:"Match each thinker or document to the idea about law and power.", pairs:[
      ["Aristotle","It is better for the law to rule than any single person","Aristotle argued this in his *Politics*."],
      ["Magna Carta (1215)","No free man punished except by lawful judgment or the law of the land","The charter set limits on the English king."],
      ["Han Fei","Clear laws for officials and people, but the ruler stands above them","Many scholars see this Legalist view as rule by law."],
      ["A. V. Dicey (1885)","Officials answer to the same ordinary courts as everyone else","Dicey’s account shaped British ideas of the rule of law."]
    ]},
    {id:"e2u20-l1-x4", after:4, type:"spot", q:"A government in an invented country publishes this new rule. Tap the parts that break one of Fuller’s requirements for the rule of law.", ask:"breaks a requirement", parts:[
      {t:"The Water Use Act applies to every household and business.", flag:false, why:"This is general: it applies to everyone in a category, not to one named person."},
      " ",
      {t:"It was published in the official journal on 1 May,", flag:false, why:"Publication makes the law public, as Fuller requires."},
      " ",
      {t:"and fines apply to water used since 1 January of last year.", flag:true, why:"This is retroactive. It punishes water use that was legal at the time."},
      " ",
      {t:"Each household must use no more than 50 liters per day.", flag:false, why:"A clear, measurable limit. Whether it is wise is a policy question, but it is clear and possible to obey."},
      " ",
      {t:"Households must also obey any further limits the minister decides privately.", flag:true, why:"Secret, private limits can’t be known in advance, so people can’t obey them. That fails the requirement that law be public."}
    ]},
    {id:"e2u20-l1-x5", after:5, type:"mcq", q:"Country A ranks 40th and Country B ranks 43rd in a rule-of-law index. What is the most careful conclusion?", options:[
      {t:"The two are probably very close; check their scores, the factors and changes over time.", ok:true, why:"Right. A gap of a few places can come from tiny score differences. Scores, factors and trends tell you more than rank."},
      {t:"Country A clearly protects rights better than Country B.", why:"A small rank gap doesn’t show a clear difference, and the overall rank mixes eight factors, not only rights."},
      {t:"Country B’s courts are corrupt.", why:"Nothing in a rank tells you that. Corruption is only one of eight factors, and a rank is not evidence about specific courts."},
      {t:"Indexes are useless, so the ranks should be ignored.", why:"Indexes are useful for broad comparisons and trends. They need careful reading, not dismissal."}
    ]},
    {id:"e2u20-l1-x6", after:4, type:"explain", q:"Explain to a friend the difference between the rule of law and rule by law. Use one example of each.", size:"3–4 sentences", model:"Under the rule of law, the law binds everyone, including the government, and independent courts can hold rulers to it. Under rule by law, rulers use laws to control other people but don’t accept that the law limits them. For example, a court fining a minister who broke a building rule shows the rule of law. A leader who passes a law that gives the leader immunity from prosecution, while jailing critics under other laws, shows rule by law.", points:["Says the rule of law binds the rulers too", "Says rule by law uses law as a tool on others only", "Mentions independent courts or accountability", "Gives an example of each"]}
   ],
   apply:{
    intro:"Look at how the rule of law is described where you live. These tasks are observation only; you don’t need to share your views with anyone.",
    tasks:[
     {t:"Find the rule of law in your constitution", how:[
       "Open constituteproject.org. Find your country’s constitution, or another one if you prefer.",
       "Search the text for “rule of law”, “legality”, “law” and “equal before the law”.",
       "Note where these words appear: in the preamble, in a list of founding values, or in the part on courts.",
       "Note one sentence that says the government itself must follow the law, if you find one."
     ], write:"Country… Where “rule of law” or a similar idea appears… One sentence that binds the government…"},
     {t:"Read one country profile in a rule-of-law index", how:[
       "Open the World Justice Project’s Rule of Law Index website (worldjusticeproject.org).",
       "Choose any one country and open its profile.",
       "Write down the year of the data, its strongest factor and its weakest factor.",
       "Note one question you would want to ask about how the data were collected."
     ], write:"Country… Year… Strongest factor… Weakest factor… My question about the method…"}
    ],
    proof:"Notes on where the rule of law appears in one constitution. One index profile with its year, its strongest and weakest factors, and your question about the method."
   },
   read:[
    {book:"ospol", where:"Chapter 11 “Courts and Law”, section 11.3 “Types of Legal Systems around the World”", note:"Read it after this lesson. Its opening part explains how the rule of law applies in different legal systems; Lesson 6 covers the rest of the section."}
   ]
  },
  /* ===================== LESSON 2 · Kinds of rights ===================== */
  {id:"e2u20-l2", title:"Kinds of rights: civil, political and social", minutes:65,
   hook:{q:"Which of these rights costs the state money to protect?", options:["The right to education","The right to vote","The right to a fair trial","All three of them"], answer:3, reveal:"**All three.** Schools cost money, but so do polling stations, election officials, courts, judges and free interpreters. People sometimes say that some rights only ask the state to “leave people alone”, while others ask it to provide things. In practice, almost every right needs both. This lesson sorts rights into families and shows where the sorting helps and where it misleads."},
   goals:[
     "Explain what a right is, and who holds it and who owes it",
     "Sort rights into civil, political and social families, with examples",
     "Tell civil liberties from civil rights in the sense used by many textbooks",
     "Use the ideas of negative and positive rights, and of the duties to respect, protect and fulfill, and explain their limits"
   ],
   learn:[
    {h:"What is a right?", body:[
      {lead:"Lucía has a right to speak freely. What does that actually mean?"},
      "A right is a **claim that others must respect**. Every right has two sides: a person who **holds** it and someone who **owes** something because of it. If Lucía has a right to free speech, the state owes her a duty: not to punish her for speaking, except within narrow limits set by law.",
      "Rights come from different sources:",
      {list:[
        "**Constitutional rights** are written into a country’s constitution, often in a [[bill-of-rights|bill of rights]] (Lesson 3).",
        "**Legal rights** come from ordinary laws, such as a right to a refund under a consumer law.",
        "**[[human-rights|Human rights]]** are rights every person holds because they are human. International treaties set them out, and states agree to respect them. Units 5–8 introduced them.",
        "**[[natural-rights|Natural rights]]** are a philosophical idea: rights that people hold by nature, before any government exists. John Locke’s rights to life, liberty and property are the best-known example (Unit 13)."
      ]},
      "This lesson is mainly about rights inside states: the rights a constitution or law gives people against their own government. These often overlap with human rights, and many constitutions borrow their wording from human rights treaties."
    ]},
    {h:"Three families of rights", body:[
      "Political scientists often sort rights into three families.",
      {table:[["Family","What it protects","Examples"],["[[civil-liberties|Civil]] rights and liberties","The person’s life, body, mind and private life against abuse","Life; freedom from torture; freedom of thought, religion and speech; privacy; a fair trial"],["[[political-rights|Political rights]]","The person’s share in governing","Voting; standing for office; forming parties; peaceful assembly"],["[[social-rights|Social rights]]","The person’s basic needs and chances in life","Education; health care; housing; work; social security"]]},
      {fig:'<svg viewBox="0 0 340 360"><rect class="d-panel" x="10" y="10" width="320" height="340" rx="12" stroke-width="1"/><text x="170" y="36" text-anchor="middle">Three families of rights</text><rect class="d-sage" x="24" y="52" width="292" height="88" rx="10" stroke-width="2"/><text x="170" y="76" text-anchor="middle">Civil</text><text class="s" x="170" y="98" text-anchor="middle">life, no torture, belief, speech,</text><text class="s" x="170" y="116" text-anchor="middle">privacy, fair trial</text><text class="s" x="170" y="132" text-anchor="middle">ICCPR (1966)</text><rect class="d-lup" x="24" y="150" width="292" height="88" rx="10" stroke-width="2"/><text x="170" y="174" text-anchor="middle">Political</text><text class="s" x="170" y="196" text-anchor="middle">vote, stand for office,</text><text class="s" x="170" y="214" text-anchor="middle">join parties, assemble</text><text class="s" x="170" y="230" text-anchor="middle">ICCPR (1966)</text><rect class="d-gold" x="24" y="248" width="292" height="88" rx="10" stroke-width="2"/><text x="170" y="272" text-anchor="middle">Social (economic and social)</text><text class="s" x="170" y="294" text-anchor="middle">education, health, housing,</text><text class="s" x="170" y="312" text-anchor="middle">work, social security</text><text class="s" x="170" y="328" text-anchor="middle">ICESCR (1966)</text></svg>', alt:"Three stacked boxes. Civil: life, no torture, belief, speech, privacy, fair trial; set out in the ICCPR (1966). Political: vote, stand for office, join parties, assemble; also in the ICCPR. Social (economic and social): education, health, housing, work, social security; set out in the ICESCR (1966).", cap:"The three families and the UN treaties that list them."},
      "The two main UN human rights treaties follow a similar split. Both were adopted in 1966 and came into force in 1976. The **International Covenant on Civil and Political Rights (ICCPR)** covers the first two families. The **International Covenant on Economic, Social and Cultural Rights (ICESCR)** covers the third, together with cultural rights such as taking part in cultural life.",
      "The split has a history. During the Cold War, governments in Western Europe and North America tended to stress civil and political rights. Governments in the Soviet bloc tended to stress social and economic rights. Many newly independent states in Africa and Asia stressed the right to development. The 1993 [[vienna-declaration|Vienna Declaration]] answered this split with a famous phrase: all human rights are “universal, indivisible and interdependent and interrelated”. In other words, no family should come first.",
      "Some scholars add a fourth group: **collective rights** held by peoples or communities, such as self-determination, development or a healthy environment. The scheme of “[[generations-of-rights|generations of rights]]” (Karel Vasak, 1977) calls these the third generation. Critics note that “generations” can wrongly suggest that later rights matter less, or that rights appeared in a neat order."
    ]},
    {h:"Civil liberties and civil rights", body:[
      "Two phrases cause a lot of confusion: **civil liberties** and **civil rights**. In everyday speech they are often used as if they mean the same thing. Many political science textbooks, including the OpenStax book used in this unit, separate them.",
      {table:[["","Civil liberties","Civil rights"],["Main idea","Freedoms the government must not take away","Equal treatment and full membership in society"],["What the state must do","Mostly hold back: not censor, not jail people without a trial","Mostly act: pass and enforce laws against discrimination"],["Examples","Freedom of speech, religion, movement; privacy; rights of people accused of crimes","Equal access to voting, jobs, housing and public places, whatever your race, sex or religion"]]},
      "The OpenStax book has a chapter for each: Chapter 4 “Civil Liberties” and Chapter 7 “Civil Rights”. This US-based usage is common in textbooks. In other countries, and in international law, “civil rights” often means the whole first family in the table above. When you read a text, check which meaning the writer uses.",
      {tip:"A quick test: if the question is “Can the government stop me from doing this?”, it is usually about civil liberties. If it is “Can I be treated worse because of who I am?”, it is usually about civil rights."}
    ]},
    {h:"Negative and positive rights", body:[
      "Another common way to sort rights asks what the right demands from others.",
      {list:[
        "**[[negative-rights|Negative rights]]** mainly ask others, especially the state, **not to interfere**. Freedom from torture and freedom of religion are typical examples.",
        "**[[positive-rights|Positive rights]]** ask the state **to provide or do something**. The rights to education and to social security are typical examples."
      ]},
      "The idea is related to the philosopher Isaiah Berlin’s lecture “Two Concepts of Liberty” (1958). He separated **negative liberty**, freedom from interference by others, from **positive liberty**, the freedom to be in control of your own life. His terms are about liberty, not rights, but writers often connect the two.",
      "The split is useful but rough. Almost every right has both sides. The legal scholars Stephen Holmes and Cass Sunstein wrote *The Cost of Rights* (1999). They argued that even “negative” rights cost money. Courts, police, decent prisons and fair elections all need public budgets.",
      "For this reason, the UN and many scholars describe the state’s duties in three layers. They apply to every right:",
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="22" text-anchor="middle">Three duties for every right</text><text class="s" x="170" y="40" text-anchor="middle">example: the right to food</text><rect class="d-sage" x="20" y="54" width="300" height="68" rx="10" stroke-width="2"/><text x="170" y="78" text-anchor="middle">Respect</text><text class="s" x="170" y="98" text-anchor="middle">The state must not take away</text><text class="s" x="170" y="114" text-anchor="middle">people’s food or land unfairly.</text><rect class="d-lup" x="20" y="134" width="300" height="68" rx="10" stroke-width="2"/><text x="170" y="158" text-anchor="middle">Protect</text><text class="s" x="170" y="178" text-anchor="middle">The state must stop others,</text><text class="s" x="170" y="194" text-anchor="middle">such as companies, from doing so.</text><rect class="d-gold" x="20" y="214" width="300" height="68" rx="10" stroke-width="2"/><text x="170" y="238" text-anchor="middle">Fulfill</text><text class="s" x="170" y="258" text-anchor="middle">The state must help people who</text><text class="s" x="170" y="274" text-anchor="middle">can’t get enough food themselves.</text></svg>', alt:"Three stacked boxes for the right to food. Respect: the state must not take away people’s food or land unfairly. Protect: the state must stop others, such as companies, from doing so. Fulfill: the state must help people who can’t get enough food themselves.", cap:"Respect, protect and fulfill: the three layers of state duties."},
      {ex:"Take the **right to vote** and look at each layer.\n\n**Respect (hold back):** the state must not stop eligible people from voting, for example by closing polling stations in one area only.\n**Protect (stop others):** the state must stop private groups or employers from threatening voters.\n**Fulfill (provide):** the state must run elections: print ballots, train officials, count votes and publish results.\n\n**So is voting a negative or a positive right?** Both. It needs the state to hold back, to protect and to provide.\n\n**Common mistake:** putting political and civil rights in the “negative” box and social rights in the “positive” box. Every right has some of each layer.", label:"Worked example: one right, three duties"}
    ]},
    {h:"When rights collide, and how they are limited", body:[
      "Rights often meet each other. One person’s freedom of speech may harm another person’s reputation or privacy. A religious group’s freedom may clash with another person’s right to equal treatment. A crowd’s right to assemble may block other people’s freedom of movement.",
      "Most legal systems handle this in two ways:",
      {list:[
        "**A few rights are absolute.** They may never be limited. The ban on torture is the clearest example in international law.",
        "**Most rights are qualified.** The state may limit them, but only by law, for a legitimate reason, and no more than necessary. Courts often check this with a test called [[proportionality]]. Lesson 3 shows how it works."
      ]},
      "Countries draw these lines in different places. That is one reason why the lessons on expression (Lesson 9) and privacy (Lesson 10) compare several countries.",
      {key:"Rights are claims against the state, and sometimes against others. Most can be limited, but only by law, for good reasons, and as little as possible."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Social rights are “real” rights; civil rights are only ideals (or the other way around).","Both families appear in binding treaties and in many constitutions. The Vienna Declaration calls them indivisible."],["Negative rights cost the state nothing.","Courts, police and elections cost money. Every right needs some public action."],["Civil liberties and civil rights always mean the same thing.","Many textbooks separate them: liberties limit the state; civil rights require it to secure equal treatment. Usage differs by country."],["If something is a right, it can never be limited.","Only a few rights are absolute. Most can be limited by law, for a legitimate aim, as far as necessary."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["civil-liberties","civil-rights","political-rights","social-rights","negative-rights","positive-rights","human-rights","natural-rights","generations-of-rights","proportionality"]}
    ]}
   ],
   try:[
    {id:"e2u20-l2-x1", after:1, type:"sort", q:"Sort each right into its family.", buckets:["Civil","Political","Social"], items:[
      {t:"Freedom to practice a religion", b:0, why:"It protects a person’s beliefs from state interference: a civil right."},
      {t:"The right to stand as a candidate in elections", b:1, why:"It is about taking part in governing: a political right."},
      {t:"Free primary education", b:2, why:"It is about a basic service the state provides: a social right."},
      {t:"Freedom from torture", b:0, why:"It protects the body and dignity of the person: a civil right."},
      {t:"The right to form a political party", b:1, why:"Parties are how people compete for power: a political right."},
      {t:"Support for people who can’t work because of illness", b:2, why:"This is social security: a social right."},
      {t:"The right to a fair trial", b:0, why:"It protects the person against the state’s power to punish: a civil right."}
    ]},
    {id:"e2u20-l2-x2", after:2, type:"mcq", q:"In the textbook sense, which situation is about **civil rights** rather than civil liberties?", options:[
      {t:"A landlord refuses to rent an apartment to Kwame because of his ethnicity.", ok:true, why:"Right. The issue is unequal treatment because of who he is. Civil rights laws ask the state to prevent this kind of discrimination."},
      {t:"The government bans a newspaper for criticizing the minister.", why:"This is about the state interfering with speech, which is a civil liberty."},
      {t:"Police search Mei’s house without a warrant.", why:"This protects private life from the state. So it is a civil liberty."},
      {t:"A law forbids people from changing their religion.", why:"Freedom of religion limits what the state may do to belief, so this is a civil liberty."}
    ]},
    {id:"e2u20-l2-x3", after:3, type:"match", q:"Match each state action to the layer of duty it shows (right to health).", pairs:[
      ["Respect","The state doesn’t close a community clinic to punish a town that voted against it","Respecting means the state itself doesn’t interfere."],
      ["Protect","The state inspects private factories so they don’t poison drinking water","Protecting means stopping others from harming the right."],
      ["Fulfill","The state pays for vaccines in areas without health services","Fulfilling means providing what people can’t get alone."]
    ]},
    {id:"e2u20-l2-x4", after:3, type:"mcq", q:"Tomás says: “Freedom of speech is a negative right, so it costs the state nothing.” What is the best reply?", options:[
      {t:"Protecting speech needs courts and police who protect speakers, and these cost money.", ok:true, why:"Correct. This is the argument of Holmes and Sunstein: even rights that ask the state to hold back need public institutions to work."},
      {t:"He is right: negative rights never need any state action.", why:"The state must also protect speakers from others and provide courts to hear claims. That takes action and money."},
      {t:"Freedom of speech is actually a social right.", why:"It is a civil right. The point is about cost and duties, not about which family it belongs to."},
      {t:"Only social rights are protected by courts, so protecting free speech costs the state nothing at all.", why:"Courts protect civil rights in many countries; that protection is one of the costs."}
    ]},
    {id:"e2u20-l2-x5", after:4, type:"sort", q:"In international human rights law, is each right **absolute**? Or is it **qualified**, so that the law may limit it?", buckets:["Absolute","Qualified"], items:[
      {t:"Freedom from torture", b:0, why:"The ban on torture has no exceptions, even in war or emergency."},
      {t:"Freedom of expression", b:1, why:"It can be limited by law to protect others’ rights, security or public order, within strict tests."},
      {t:"Freedom of movement", b:1, why:"States may limit movement, for example when a disease is spreading. The limit must be lawful and needed."},
      {t:"Freedom from slavery", b:0, why:"Slavery is banned absolutely."},
      {t:"Freedom of peaceful assembly", b:1, why:"Assemblies can be regulated, for example to keep roads safe, as long as the limits are lawful and necessary."}
    ]},
    {id:"e2u20-l2-x6", after:4, type:"explain", q:"Why do many scholars say the split between “negative” and “positive” rights is too simple? Use one right as an example.", size:"3–4 sentences", model:"The split suggests that some rights only need the state to hold back, while others need it to provide things. In fact almost every right needs both. Take the right to a fair trial: the state must not interfere with judges, but it must also pay for courts, judges and interpreters. That is why the UN describes duties to respect, protect and fulfill for every right.", points:["States the simple version of the split", "Says most rights need both holding back and action", "Gives a specific right as an example", "Mentions respect, protect and fulfill, or the cost of rights"]}
   ],
   apply:{
    intro:"Look at how rights are listed in a real document. This is reading and note-taking only.",
    tasks:[
     {t:"Sort the rights in a constitution", how:[
       "Open constituteproject.org and choose any constitution.",
       "Find the chapter on rights. It may be called “Bill of Rights”, “Fundamental Rights” or “Rights and Duties”.",
       "List eight rights from it.",
       "Label each one civil, political or social, and note any that don’t fit well."
     ], write:"Constitution… Eight rights with labels (C, P or S)… Rights that were hard to sort, and why…"},
     {t:"Find the three duties in one right", how:[
       "Choose one right from your list.",
       "Write one thing the state must **not** do (respect), one way it must stop **others** (protect), and one thing it must **provide** (fulfill)."
     ], write:"Right… Respect… Protect… Fulfill…"}
    ],
    proof:"A list of eight rights from one constitution sorted into three families, with notes on hard cases, and one right broken into the three layers of duty."
   },
   read:[
    {book:"ospol", where:"Chapter 4 “Civil Liberties”, section 4.1 “The Freedom of the Individual”, and Chapter 7 “Civil Rights”, section 7.1 “Civil Rights and Constitutionalism”", note:"Read them after this lesson. Together they show how the textbook separates civil liberties from civil rights."}
   ]
  },
  /* ===================== LESSON 3 · Bills of rights ===================== */
  {id:"e2u20-l3", title:"Bills of rights: writing rights down", minutes:70,
   hook:{q:"India’s constitution asks the state to secure an adequate means of livelihood for citizens and a living wage for workers. Can a person go to court to enforce those promises directly?", options:["Yes, like every other right in the constitution","No: the constitution says those principles can’t be enforced by any court","Only if parliament votes to allow it each year","Only in the Supreme Court, never in lower courts"], answer:1, reveal:"**No.** Those promises are in Part IV of India’s constitution, the “Directive Principles of State Policy”. Article 37 says they “shall not be enforceable by any court”, though the state must apply them when it makes laws. The rights in Part III, by contrast, can be enforced in court. Constitutions write rights down in very different ways. This lesson looks at how."},
   goals:[
     "Describe the main historical bills of rights and the wave of rights chapters after 1945",
     "Tell rights that courts enforce from directive principles. Tell entrenched bills of rights from statutory ones",
     "Apply the steps of a proportionality test to a limit on a right",
     "Present the main arguments for and against a court-enforced bill of rights fairly"
   ],
   learn:[
    {h:"Why write rights down?", body:[
      {lead:"A promise written in a contract is easier to enforce than a promise made in conversation. Rights work in a similar way."},
      "A **[[bill-of-rights|bill of rights]]** is a list of rights, usually in a constitution, that the state must respect. Writing rights down does several things at once:",
      {list:[
        "It makes the rights **public and clear**, so people can know them.",
        "It makes them **harder to remove**, if the constitution is difficult to amend.",
        "It gives **courts a text to apply** when people say the state has broken a right.",
        "It states **shared values**. Many bills of rights are taught in schools and quoted in public debate."
      ]},
      "Writing rights down does not guarantee them. Some states have long lists of rights that are not respected in practice. Other states protect rights well with short lists, or with no national bill of rights at all. The text matters, but so do courts, officials and public attitudes."
    ]},
    {h:"A short history", body:[
      "Early documents limited the power of rulers rather than listing rights for everyone:",
      {list:[
        "**Magna Carta (England, 1215)** limited the king’s power to jail and punish free men.",
        "The **English Bill of Rights (1689)** limited the monarch’s powers and banned “cruel and unusual punishments” and excessive bail.",
        "The **Declaration of the Rights of Man and of the Citizen (France, 1789)** stated that people are born free and equal in rights.",
        "The **US Bill of Rights (1791)** added ten amendments to the US Constitution, protecting speech, religion, the press, fair trials and more."
      ]},
      "These early texts protected mostly men, and often only men with property. Women, enslaved people and colonized peoples were left out. Later struggles widened who counted as a rights holder.",
      "After the Second World War, rights chapters spread around the world. The [[universal-declaration-human-rights|Universal Declaration of Human Rights]] (1948) became a model. Germany’s Basic Law (1949) opens with the words “Human dignity shall be inviolable.” India’s constitution (1950) set out Fundamental Rights. Many newly independent states in Africa and Asia wrote rights chapters into their first constitutions.",
      "A newer wave came after 1990. Colombia’s constitution (1991), South Africa’s (1996) and Kenya’s (2010) all have long bills of rights. They include **social rights**. South Africa’s promises access to housing, health care, food, water and social security. The state must realize these rights step by step (“progressively”), within the resources it has."
    ]},
    {h:"Enforceable rights and directive principles", body:[
      "Not everything in a constitution can be taken to court. Some constitutions split their promises into two kinds.",
      {table:[["","Enforceable rights","Directive principles"],["Can a court enforce them?","Yes. A person can go to court if the state breaks them.","No, or only indirectly. They guide law-making."],["Example","India, Part III “Fundamental Rights”: Article 32 lets people go straight to the Supreme Court to enforce them","India, Part IV “Directive Principles of State Policy”: Article 37 says they are not enforceable by any court"],["Why use them","To give people a direct remedy","To set goals the state must pursue, without courts deciding budgets"]]},
      "Ireland’s constitution (1937) and Nigeria’s (1999) also have directive principles that courts can’t enforce directly. South Africa and Kenya took a different path. Their social rights can be enforced in court. But courts usually ask whether the state acted **reasonably** with the money it has. They rarely order a specific service for each person.",
      "Courts sometimes link the two kinds. India’s Supreme Court has read Article 21, the right to life, broadly. It has used the directive principles to help interpret what that right includes."
    ]},
    {h:"Entrenched and statutory bills of rights", body:[
      "A second difference is **how hard a bill of rights is to change**.",
      {list:[
        "An **entrenched** bill of rights is part of the constitution. To change it, you need a special procedure, such as a large majority in parliament or a vote of the people ([[constitutional-amendment|constitutional amendment]], Unit 14). Germany goes further. Article 79(3) of its Basic Law forbids any change to the principles in Article 1 (human dignity) and Article 20.",
        "A **statutory** bill of rights is an ordinary law. Parliament can change it in the normal way. New Zealand’s Bill of Rights Act 1990 and the United Kingdom’s Human Rights Act 1998 are examples. The UK act brings the rights of the European Convention on Human Rights into UK law."
      ]},
      "Some countries have no national bill of rights. Australia is the best-known example among democracies; its constitution protects only a few rights directly. Three of its states and territories (the Australian Capital Territory, Victoria and Queensland) have passed their own human rights acts. Supporters of this approach argue that parliaments, elections and the common law protect rights well enough. Critics argue that rights are then too easy to remove."
    ]},
    {h:"Limitation clauses and the proportionality test", body:[
      "Most rights can be limited (Lesson 2). A **[[limitation-clause|limitation clause]]** says when. Two examples:",
      {list:[
        "**Canada’s Charter of Rights and Freedoms (1982), section 1**, protects the rights it lists. But it allows “reasonable limits prescribed by law”. The limits must be ones that “can be demonstrably justified in a free and democratic society”.",
        "**South Africa’s constitution, section 36**, allows limits only by a “law of general application”. The limit must be reasonable and justifiable in an open and democratic society. Courts weigh the importance of its purpose, its relation to that purpose, and whether less restrictive means exist."
      ]},
      "Courts in many countries use a similar test, called **[[proportionality]]**. It was developed in German law and spread to Canada, South Africa, India, Israel, the European Court of Human Rights and many others. The steps vary a little, but most versions ask four questions in order:",
      {fig:'<svg viewBox="0 0 340 380"><defs><marker id="e2u20-l3-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">The proportionality test</text><rect class="d-sage" x="20" y="34" width="300" height="58" rx="10" stroke-width="2"/><text x="170" y="58" text-anchor="middle">1. Legitimate aim?</text><text class="s" x="170" y="78" text-anchor="middle">Is the goal important and allowed?</text><rect class="d-lup" x="20" y="116" width="300" height="58" rx="10" stroke-width="2"/><text x="170" y="140" text-anchor="middle">2. Suitable?</text><text class="s" x="170" y="160" text-anchor="middle">Does the limit help reach the goal?</text><rect class="d-gold" x="20" y="198" width="300" height="58" rx="10" stroke-width="2"/><text x="170" y="222" text-anchor="middle">3. Necessary?</text><text class="s" x="170" y="242" text-anchor="middle">Is there a less harmful way?</text><rect class="d-rose" x="20" y="280" width="300" height="58" rx="10" stroke-width="2"/><text x="170" y="304" text-anchor="middle">4. Balanced?</text><text class="s" x="170" y="324" text-anchor="middle">Is the gain worth the harm to the right?</text><path class="d-ink" d="M170 93L170 114" fill="none" stroke-width="2" marker-end="url(#e2u20-l3-a)"/><path class="d-ink" d="M170 175L170 196" fill="none" stroke-width="2" marker-end="url(#e2u20-l3-a)"/><path class="d-ink" d="M170 257L170 278" fill="none" stroke-width="2" marker-end="url(#e2u20-l3-a)"/><text class="s" x="170" y="362" text-anchor="middle">A “no” at any step means the limit fails.</text></svg>', alt:"Four boxes in a column joined by arrows. 1. Legitimate aim: is the goal important and allowed? 2. Suitable: does the limit help reach the goal? 3. Necessary: is there a less harmful way? 4. Balanced: is the gain worth the harm to the right? A note says a no at any step means the limit fails.", cap:"Most courts that use proportionality ask these four questions in order."},
      {ex:"During a disease outbreak, an invented city bans **all** public gatherings of more than ten people for one month. A sports club challenges the ban as a breach of freedom of assembly.\n\n**1. Legitimate aim?** Yes. Protecting public health is a recognized reason to limit assembly.\n**2. Suitable?** Probably yes. Health experts advise that smaller gatherings slow the spread.\n**3. Necessary?** This is the hard step. Could a smaller limit work, such as allowing outdoor gatherings with distance? If the evidence says yes, the total ban may fail here.\n**4. Balanced?** The ban is temporary, which helps. But it stops almost all group activity. A court would weigh the health benefit against that harm.\n\n**Possible outcome:** a court might accept a time limit and a size limit, but ask the city to allow outdoor gatherings.\n\n**Common mistake:** stopping after step 1. A good aim doesn’t justify any means.", label:"Worked example: a proportionality test, step by step"}
    ]},
    {h:"The debate about court-enforced bills of rights", body:[
      "People disagree about whether courts should enforce bills of rights against parliaments. Both sides include serious scholars.",
      {table:[["Arguments for","Arguments against"],["Courts can protect minorities that a majority might ignore.","Unelected judges get the final word on deep moral questions that voters should settle."],["Clear written rights help people know and claim them.","Rights are written in broad words, so judges must make choices that look like politics."],["Judges give reasons in public, so their decisions can be examined.","Parliaments can protect rights too, and are easier for voters to change."]]},
      "The legal philosopher Jeremy Waldron is a well-known critic of giving judges the final word over laws. Many other scholars defend it. They often point to cases where courts protected unpopular groups. Lesson 5 shows how different countries balance courts and parliaments.",
      {key:"A bill of rights lists rights, says how they may be limited, and decides who can enforce them. Countries choose very different mixes."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A long bill of rights means rights are well protected.","Protection depends on courts, officials and practice, not only on the text."],["Every right in a constitution can be enforced in court.","Some constitutions include directive principles that courts can’t enforce directly."],["Democracies all have a national bill of rights.","Some, such as Australia, don’t. Others have one only as an ordinary law."],["If a limit on a right has a good aim, it is lawful.","Under proportionality the limit must also be suitable, necessary and balanced."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["bill-of-rights","limitation-clause","proportionality","social-rights","constitutional-amendment","universal-declaration-human-rights"]}
    ]}
   ],
   try:[
    {id:"e2u20-l3-x1", after:1, type:"order", q:"Put these rights documents in order, from oldest to newest.", items:[
      {t:"Magna Carta, England", why:"1215: it limited the king’s power to jail and punish free men."},
      {t:"English Bill of Rights", why:"1689: it limited the monarch and banned cruel and unusual punishments."},
      {t:"Declaration of the Rights of Man and of the Citizen, France", why:"1789: it declared people born free and equal in rights."},
      {t:"US Bill of Rights", why:"1791: ten amendments added to the US Constitution."},
      {t:"Universal Declaration of Human Rights", why:"1948: adopted by the UN General Assembly, a model for later constitutions."},
      {t:"South Africa’s constitution with its Bill of Rights", why:"1996: a newer constitution that includes social rights."}
    ]},
    {id:"e2u20-l3-x2", after:2, type:"mcq", q:"A constitution says: “The State shall strive to provide clean water to all. These principles shall guide legislation but shall not be enforced by any court.” What kind of provision is this?", options:[
      {t:"A directive principle", ok:true, why:"Right. It sets a goal for law-making but says courts can’t enforce it directly, like Part IV of India’s constitution."},
      {t:"An enforceable social right", why:"An enforceable right lets people go to court. This text says the opposite."},
      {t:"A limitation clause", why:"A limitation clause says when rights may be limited. This text sets a goal."},
      {t:"A statutory bill of rights", why:"A statutory bill of rights is an ordinary law listing rights. This is a single clause in a constitution."}
    ]},
    {id:"e2u20-l3-x3", after:3, type:"sort", q:"Is each bill of rights **entrenched** in a constitution or **statutory** (an ordinary law)?", buckets:["Entrenched","Statutory"], items:[
      {t:"Germany’s Basic Law, Articles 1–19", b:0, why:"They are part of the constitution, and Article 79(3) even forbids changing the dignity principle."},
      {t:"New Zealand’s Bill of Rights Act 1990", b:1, why:"It is an act of parliament that can be changed by the normal procedure."},
      {t:"The United Kingdom’s Human Rights Act 1998", b:1, why:"It is an ordinary act of parliament that brings Convention rights into UK law."},
      {t:"Chapter 2 of South Africa’s constitution", b:0, why:"It is part of the constitution and needs a special majority to amend."},
      {t:"Kenya’s Bill of Rights in its 2010 constitution", b:0, why:"It is Chapter Four of the constitution."}
    ]},
    {id:"e2u20-l3-x4", after:4, type:"order", q:"Put the steps of a proportionality test in the usual order.", items:[
      {t:"Does the limit pursue a legitimate aim?", why:"First, the goal itself must be important and allowed."},
      {t:"Is the limit suitable for reaching that aim?", why:"Second, the limit must actually help reach the goal."},
      {t:"Is the limit necessary, or is there a less harmful way?", why:"Third, the court looks for less restrictive options."},
      {t:"Is the benefit worth the harm to the right?", why:"Last, the court weighs the gain against the cost to the right."}
    ]},
    {id:"e2u20-l3-x5", after:4, type:"mcq", q:"A law bans all street music in a city center to reduce noise at night. A court finds that a ban only after 10 p.m. would reduce night noise just as well. At which proportionality step does the full ban fail?", options:[
      {t:"Legitimate aim", why:"Reducing night noise is a legitimate aim. The problem is the size of the ban."},
      {t:"Necessity", ok:true, why:"Correct. A less harmful measure (a night-only ban) reaches the same aim, so the full ban is not necessary."},
      {t:"Suitability", why:"The full ban does reduce night noise, so it is suitable. It just goes further than needed."},
      {t:"It doesn’t fail, because noise affects many people", why:"Many people being affected supports the aim, but the ban still goes beyond what is needed."}
    ]},
    {id:"e2u20-l3-x6", after:5, type:"explain", q:"Give one argument for and one argument against letting courts enforce a bill of rights against parliament. Present both fairly.", size:"3–4 sentences", model:"Supporters argue that courts can protect minorities and unpopular people whose rights a majority in parliament might ignore. They also note that judges must give public reasons. Critics, such as Jeremy Waldron, argue that broad rights involve deep moral choices that elected bodies, not unelected judges, should make. Both sides want rights protected; they disagree about who should have the final word.", points:["Gives an argument for, such as protecting minorities", "Gives an argument against, such as unelected judges deciding moral questions", "Presents both without taking a side", "Notes the disagreement is about who decides, not whether rights matter"]}
   ],
   apply:{
    intro:"Compare how two constitutions write and limit rights. This is reading only.",
    tasks:[
     {t:"Find a limitation clause", how:[
       "On constituteproject.org, open any constitution and find its rights chapter.",
       "Look for a general limitation clause (often near the start or end of the chapter), or limits written into single rights.",
       "Copy the key words that say when rights may be limited.",
       "Note which steps of the proportionality test, if any, the words reflect."
     ], write:"Constitution… Words that allow limits… Steps of the test that appear…"},
     {t:"Enforceable or directive?", how:[
       "In the same or another constitution, look for a chapter on “directive principles”, “state policy” or “goals”.",
       "Note whether the text says courts can or can’t enforce it.",
       "If there is no such chapter, note whether social rights such as health or housing appear in the main rights chapter."
     ], write:"Constitution… Directive chapter? Yes or no… Can courts enforce it?… Where social rights appear…"}
    ],
    proof:"Notes on one limitation clause and the test it follows. Notes on whether one constitution keeps rights you can take to court apart from goals you can’t."
   },
   read:[
    {book:"ospol", where:"Chapter 4 “Civil Liberties”, section 4.2 “Constitutions and Individual Liberties”", note:"Read it after this lesson. It looks at how constitutions protect liberties, mostly with US examples."}
   ]
  },
  /* ===================== LESSON 4 · Courts and judicial independence ===================== */
  {id:"e2u20-l4", title:"Courts and judicial independence", minutes:70,
   hook:{q:"Germany’s Federal Constitutional Court has 16 judges. How long can each one serve?", options:["For life","Until the next election","One term of 12 years, which can’t be renewed (and not past age 68)","As long as the chancellor wants"], answer:2, reveal:"**One 12-year term, with no second term, and a retirement age of 68.** Half the judges are elected by each chamber of parliament, and each needs a two-thirds majority. A long, single term means judges don’t need to please anyone to keep their job. A two-thirds majority means no single party can choose them alone. These are tools for **judicial independence**, the subject of this lesson."},
   goals:[
     "Describe what courts do and how a typical court hierarchy is organized",
     "Tell criminal cases from civil cases, and name the parties in each",
     "Explain what judicial independence means and list the main safeguards for it",
     "Compare several ways of choosing judges, and recognize common threats to independence"
   ],
   learn:[
    {h:"What courts do", body:[
      {lead:"Two neighbors argue about a fence. A shop owner is accused of stealing. A family says a government office refused their pension unlawfully. Each case ends up in a court."},
      "Courts are the part of the state that **settles legal disputes** by applying the law to facts. Unit 14 called this the judicial branch, next to the [[legislature]] and the [[executive]]. Courts do four main jobs:",
      {list:[
        "**Decide criminal cases.** The state accuses a person of a crime, and the court decides whether the person is guilty and what the penalty should be.",
        "**Settle civil disputes** between people or groups. These include broken deals, debts, accidents and family matters.",
        "**Review government action.** People can challenge decisions by officials. In many countries special administrative courts do this.",
        "**Interpret the law.** When the words of a law are unclear, courts decide what they mean. Their reading then guides future cases."
      ]},
      "Criminal and civil cases work differently.",
      {table:[["","Criminal case","Civil case"],["Who brings it","The state (a prosecutor)","A person or organization (the claimant or plaintiff)"],["The other side","The accused (the defendant)","The defendant"],["Possible outcome","Conviction and a penalty, such as a fine or prison, or acquittal","Payment of money (damages), an order to do or stop something, or a dismissal"],["How sure the court must be","Very sure. Common law systems say “beyond reasonable doubt”.","Less strict. Common law systems say “on the balance of probabilities”, meaning more likely than not."]]},
      "The words in the last row come from common law countries. Civil law systems express the standard differently, but they also require strong proof for a criminal conviction."
    ]},
    {h:"The court hierarchy", body:[
      "Most countries organize courts in levels. A case starts at the bottom. A party who thinks the court made a mistake can usually **appeal** to a higher court.",
      {fig:'<svg viewBox="0 0 340 400"><defs><marker id="e2u20-l4-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">A typical court hierarchy</text><rect class="d-rose" x="90" y="34" width="160" height="58" rx="10" stroke-width="2"/><text x="170" y="58" text-anchor="middle">Highest court</text><text class="s" x="170" y="78" text-anchor="middle">final appeals; key questions</text><rect class="d-lup" x="55" y="134" width="230" height="58" rx="10" stroke-width="2"/><text x="170" y="158" text-anchor="middle">Appeal courts</text><text class="s" x="170" y="178" text-anchor="middle">check lower courts’ decisions</text><rect class="d-sage" x="20" y="234" width="300" height="58" rx="10" stroke-width="2"/><text x="170" y="258" text-anchor="middle">First-instance (trial) courts</text><text class="s" x="170" y="278" text-anchor="middle">hear evidence; most cases end here</text><rect class="d-gold" x="20" y="320" width="300" height="70" rx="10" stroke-width="2"/><text x="170" y="344" text-anchor="middle">Specialized courts</text><text class="s" x="170" y="364" text-anchor="middle">administrative, labor, family, tax…</text><text class="s" x="170" y="380" text-anchor="middle">often with their own appeal routes</text><path class="d-ink" d="M170 232L170 194" fill="none" stroke-width="2" marker-end="url(#e2u20-l4-a)"/><path class="d-ink" d="M170 132L170 94" fill="none" stroke-width="2" marker-end="url(#e2u20-l4-a)"/><text class="s" x="232" y="218" text-anchor="middle">appeal</text><text class="s" x="232" y="118" text-anchor="middle">appeal</text></svg>', alt:"Three levels joined by upward arrows labeled appeal. Bottom: first-instance (trial) courts, which hear evidence and where most cases end. Middle: appeal courts, which check lower courts’ decisions. Top: the highest court, for final appeals and key questions. Below them a box shows specialized courts such as administrative, labor, family and tax courts, often with their own appeal routes.", cap:"Cases move up by appeal. Most never leave the first level."},
      {list:[
        "**First-instance courts** (trial courts) hear witnesses and look at evidence. They decide the facts and apply the law.",
        "**Appeal courts** check whether the lower court made mistakes, mostly about the law. In many common law countries they rarely hear new evidence. In many civil law countries, the first appeal can look at the facts again.",
        "The **highest court**, often called a supreme court or court of cassation, gives final answers on the law for the whole country.",
        "**Specialized courts** handle one area. Germany, for example, has five top federal courts. One hears ordinary civil and criminal cases. One hears cases against public authorities. The other three hear labor, social security and tax cases. Some countries also have a separate [[constitutional-court|constitutional court]] (Lesson 5)."
      ]},
      "Many countries also have courts for local or traditional matters, and some have religious courts for family law (Lesson 6)."
    ]},
    {h:"What judicial independence means", body:[
      "Think again of the soccer referee. If one team paid the referee’s salary and could fire the referee at half-time, nobody would trust the result.",
      "**[[judicial-independence|Judicial independence]]** means that judges decide cases on the law and the facts, without pressure from the government, parties, powerful people or the public. It has two sides:",
      {list:[
        "**Independence of the courts as an institution:** the government can’t close courts, cut their budgets to punish them, or tell them how to decide.",
        "**Independence of each judge:** a judge can’t lose their job, pay or career because of a decision. Even other, more senior judges shouldn’t tell them how to decide a case."
      ]},
      "Independence is closely tied to **impartiality**: a judge must have no personal stake in a case and no bias toward either side. A judge who owns shares in a company should not hear its case. Many systems require such a judge to step aside, which is called **recusal**.",
      "International standards describe the safeguards. In 1985 the UN adopted the **Basic Principles on the Independence of the Judiciary**. The **Bangalore Principles of Judicial Conduct** (2002) list six values for judges. Judges should be independent, fair to both sides, honest and well behaved. They should treat everyone equally, and do their work with skill and care.",
      {table:[["Safeguard","What it protects against"],["Security of tenure: judges can be removed only for serious wrongdoing, by a special process","Firing judges who rule against the government"],["Protected pay: salaries can’t be cut during a judge’s term","Punishing judges through their income"],["Fair, open appointment","Filling courts with loyal supporters"],["Random or rule-based case assignment","Sending sensitive cases to “friendly” judges"],["Enough budget and staff, controlled by the courts or an independent body","Weakening courts by starving them of resources"]]},
      "South Africa’s constitution shows several of these. It says the courts are “independent and subject only to the Constitution and the law”. Its Constitutional Court judges serve a single term that can’t be renewed: 12 years or until age 70 under the constitution, unless an act of parliament extends it. Judges’ salaries may not be reduced."
    ]},
    {h:"How judges are chosen", body:[
      "Countries choose judges in very different ways. Each method tries to balance independence with some link to the public or to elected bodies.",
      {table:[["Method","How it works","Examples"],["Political appointment with confirmation","The head of state or government nominates; a legislature approves","US federal judges: the president picks, the Senate approves, and judges serve “during good behaviour”"],["Election by the legislature with a large majority","Parliament elects judges; a supermajority forces parties to agree","Germany’s Federal Constitutional Court: two-thirds majorities in each chamber"],["Judicial council or commission","An independent body of judges, lawyers and others selects or proposes","South Africa’s Judicial Service Commission; the Judicial Appointments Commission for England and Wales (since 2006); many others"],["Career judiciary","Young lawyers pass exams and training, then rise through the ranks","Common for ordinary courts in France, Germany and many other civil law countries"],["Popular election","Voters elect judges","Many US states; Bolivia’s highest national courts since 2011"]]},
      "Every method has critics. Political appointment can make courts look partisan. Councils can become closed groups that protect themselves. Career systems can reward caution. Elections can push judges to please voters. Most systems mix several methods."
    ]},
    {h:"Threats to independence, and accountability", body:[
      "Governments that want weaker courts rarely abolish them. They more often use legal-looking steps. Political scientists who study [[democratic-backsliding|democratic backsliding]] list common ones:",
      {list:[
        "**Court packing:** adding new seats to a court and filling them with supporters.",
        "**Early retirement:** lowering the retirement age so that sitting judges must leave at once.",
        "**Taking over the appointment body:** changing who serves on the judicial council.",
        "**Limiting what courts may hear**, or ignoring rulings the government dislikes.",
        "**Public attacks** on judges as “enemies” of the people."
      ]},
      "Independence doesn’t mean judges answer to no one. Judges are held accountable in other ways. They must give **written reasons**. Their decisions can be **appealed**. Hearings are usually **public**. And judges who are corrupt can be removed through a fair procedure. The aim is to make judges accountable for **how** they decide, without making them fear **what** they decide.",
      {ex:"An invented country, Valdoria, passes a judicial reform with four parts. Use the safeguards table to judge each part.\n\n**Part A:** Supreme Court seats rise from 9 to 15, and the governing party fills the six new seats at once. **Risk: high.** This is court packing. It changes the court’s majority through appointments by one side.\n**Part B:** All court decisions must be published online within 30 days. **Risk: low.** This increases transparency and helps accountability.\n**Part C:** The justice minister may move any judge to another region without reasons. **Risk: high.** The threat of an unwanted move can pressure judges.\n**Part D:** Cases are assigned to judges by a computer program, with a public log. **Risk: low.** This makes it hard to send cases to chosen judges.\n\n**Overall:** two parts strengthen independence and accountability; two weaken independence. A careful observer reports both, instead of judging the whole reform as good or bad.\n\n**Common mistake:** treating any change to courts as an attack. Some reforms make courts more open and efficient.", label:"Worked example: reading a judicial reform"}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Independent judges answer to no one.","Judges give public reasons, can be appealed, and can be removed for misconduct through fair procedures."],["Courts are weakened mainly by being shut down.","More often, legal-looking steps weaken them. Examples are packing, early retirement, budget cuts or taking over the body that picks judges."],["One way of choosing judges is clearly best.","Each method has strengths and risks; most countries mix them."],["Appeal courts always re-hear the whole case.","Many mainly check for mistakes of law; practice differs between legal traditions."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["judicial-independence","constitutional-court","accountability","legislature","executive","democratic-backsliding"]}
    ]}
   ],
   try:[
    {id:"e2u20-l4-x1", after:0, type:"sort", q:"Is each case a **criminal** case or a **civil** case?", buckets:["Criminal","Civil"], items:[
      {t:"The state prosecutes a driver for causing a death by dangerous driving.", b:0, why:"The state accuses a person of a crime and seeks a penalty."},
      {t:"A tenant sues a landlord for not returning a deposit.", b:1, why:"A private dispute about money between two parties."},
      {t:"A company claims damages from a supplier who delivered late.", b:1, why:"A contract dispute between businesses."},
      {t:"A prosecutor charges an official with taking bribes.", b:0, why:"Bribery is a crime, and the state brings the case."},
      {t:"Two siblings disagree about how to divide an inheritance.", b:1, why:"A family and property dispute between private people."}
    ]},
    {id:"e2u20-l4-x2", after:1, type:"order", q:"Fatima loses a case about her pension in the first-instance court. She thinks the judge misread the law. Put the steps her case could take in order.", items:[
      {t:"The first-instance court hears evidence and decides.", why:"Every case starts at the first level, where facts are found."},
      {t:"Fatima appeals to an appeal court.", why:"A party who thinks the law was misapplied can usually appeal."},
      {t:"The appeal court checks the lower court’s reading of the law.", why:"Appeal courts mainly look for mistakes, especially about the law."},
      {t:"If allowed, a final appeal goes to the highest court.", why:"The highest court gives the final answer, often only on important questions."}
    ]},
    {id:"e2u20-l4-x3", after:2, type:"mcq", q:"A judge in a land case owns a large plot next to the disputed land. What should usually happen?", options:[
      {t:"The judge should step aside (recusal), because of a personal interest in the outcome.", ok:true, why:"Right. Impartiality requires that judges have no personal stake. Stepping aside protects trust in the decision."},
      {t:"The judge should hear the case, since independence means no one can question a judge’s choices.", why:"Independence protects judges from outside pressure. It doesn’t allow them to judge cases in which they have a stake."},
      {t:"The government should choose a new judge for this case.", why:"Letting the government pick a judge for one case threatens independence. Courts usually reassign by their own rules."},
      {t:"The case should be canceled.", why:"The case still needs a decision. Only the judge needs to change."}
    ]},
    {id:"e2u20-l4-x4", after:3, type:"match", q:"Match each method of choosing judges to an example from this lesson.", pairs:[
      ["Political appointment with confirmation","US federal judges: nominated by the president, confirmed by the Senate","The executive picks and the legislature approves."],
      ["Election by legislature with a supermajority","Germany’s Federal Constitutional Court","Two-thirds majorities in both chambers force parties to agree."],
      ["Judicial council or commission","South Africa’s Judicial Service Commission","An independent body selects or proposes candidates."],
      ["Popular election","Judges in many US states","Voters choose judges directly."]
    ]},
    {id:"e2u20-l4-x5", after:4, type:"spot", q:"A news report describes a government’s plan for the courts. Tap the parts that would most threaten judicial independence.", ask:"threatens independence", parts:[
      {t:"The plan lowers judges’ retirement age from 70 to 62, starting next month.", flag:true, why:"This would force many sitting judges out at once, a known way to remove judges without impeaching them."},
      " ",
      {t:"It adds 20 new judges to the busiest trial courts to cut waiting times.", flag:false, why:"More trial judges for heavy caseloads, chosen through the normal process, is not by itself a threat."},
      " ",
      {t:"It lets the justice minister choose which judge hears each corruption case.", flag:true, why:"Choosing judges for specific cases lets the government steer outcomes."},
      " ",
      {t:"It requires every judgment to include written reasons.", flag:false, why:"Written reasons support accountability without pressuring judges."},
      " ",
      {t:"It allows judges’ salaries to be cut if their rulings “harm the economy”.", flag:true, why:"Cutting pay because of rulings punishes judges for their decisions."}
    ]},
    {id:"e2u20-l4-x6", after:4, type:"explain", q:"Explain why judges can be both independent and accountable. Give one example of each.", size:"3–4 sentences", model:"Independence means judges can’t be punished for what they decide, so they can rule against powerful people. Accountability means judges must answer for how they decide. For example, security of tenure and protected pay give independence. Written reasons, public hearings and appeals give accountability. Both together aim at fair decisions that people can trust and check.", points:["Defines independence as freedom from pressure over decisions", "Defines accountability as answering for how decisions are made", "Gives an example of an independence safeguard", "Gives an example of an accountability tool"]}
   ],
   apply:{
    intro:"Learn how courts are organized in one country. This is reading only; you don’t need to attend court or contact anyone.",
    tasks:[
     {t:"Draw a court hierarchy", how:[
       "Find the official website of the judiciary or the highest court in your country (or another country).",
       "Look for a page called “court structure”, “our courts” or “about the judiciary”.",
       "Draw the levels from first-instance courts to the highest court, and add any specialized courts.",
       "Note whether there is a separate constitutional court."
     ], write:"Country… Levels from bottom to top… Specialized courts… Separate constitutional court? …"},
     {t:"How are judges chosen and protected?", how:[
       "On the same site, or in the constitution on constituteproject.org, find how top judges are appointed.",
       "Find how long they serve and how they can be removed.",
       "Note two safeguards for independence from the table in this lesson that you can find in the rules."
     ], write:"Who appoints… Term or retirement age… How judges can be removed… Two safeguards I found…"}
    ],
    proof:"A drawing of one country’s court levels. Notes on how its top judges are chosen, how long they serve and how they can be removed. Two safeguards for independence."
   },
   read:[
    {book:"ospol", where:"Chapter 11 “Courts and Law”, sections 11.1 “What Is the Judiciary?”, 11.2 “How Does the Judiciary Take Action?” and 11.4 “Criminal versus Civil Laws”", note:"Read them after this lesson. They describe court structures and the difference between criminal and civil law."}
   ]
  },
  /* ===================== LESSON 5 · Judicial review ===================== */
  {id:"e2u20-l5", title:"Judicial review: strong and weak forms", minutes:70,
   hook:{q:"In the United Kingdom, a court finds that an act of parliament conflicts with a right in the Human Rights Act 1998. What can the court do?", options:["Strike the act down at once","Send the act to the King for a decision","Declare that the act is incompatible with the right, while the act stays in force","Nothing at all: UK courts can’t look at acts of parliament"], answer:2, reveal:"**It can issue a declaration of incompatibility.** Section 4 of the Human Rights Act says such a declaration “does not affect the validity, continuing operation or enforcement” of the law. Parliament decides whether to change it. In many other countries, courts can strike down a law that breaks the constitution. Both are forms of **judicial review**, one weak and one strong. This lesson compares them."},
   goals:[
     "Explain what judicial review is. Tell the review of government actions from the review of laws",
     "Compare the decentralized (US) and centralized (constitutional court) models",
     "Tell strong-form from weak-form judicial review, with examples from several countries",
     "Present the debate about judicial review fairly"
   ],
   learn:[
    {h:"What judicial review is", body:[
      {lead:"A city council orders a market to close. A stall owner says the council had no legal power to do that. Who decides?"},
      "**[[judicial-review|Judicial review]]** is the power of courts to check whether actions of the state agree with higher law. It has two main targets:",
      {list:[
        "**Review of government actions.** Courts check whether officials, ministers and agencies acted within their legal powers and followed fair procedures. Almost every legal system has some version of this. The market stall case is an example.",
        "**Review of laws.** Courts check whether laws passed by the legislature agree with the [[constitution]]. This is often called **constitutional review**. Countries differ a great deal on this."
      ]},
      "This lesson is mainly about the second kind, because it raises the biggest political questions. If a court can set aside a law, then judges, not only elected legislators, shape what the law is.",
      {key:"Judicial review lets courts check the other branches against higher law. Countries disagree about how far it should go."}
    ]},
    {h:"Two models: decentralized and centralized", body:[
      "**The decentralized model** started in the United States. In *Marbury v. Madison* (1803), the US Supreme Court held that a law conflicting with the Constitution is void. Chief Justice John Marshall wrote that it is “emphatically the province and duty of the judicial department to say what the law is.” The US Constitution doesn’t say this in so many words; the court drew it from the idea of a written, supreme constitution. In this model **any court** may refuse to apply an unconstitutional law in a case before it, and the supreme court has the final word.",
      "**The centralized model** is usually traced to Austria. The legal theorist **Hans Kelsen** helped draft Austria’s constitution of 1920. It gave a special **[[constitutional-court|constitutional court]]** the power to review laws. In this model, ordinary courts can’t set laws aside. If they doubt a law, they send the question to the constitutional court.",
      {fig:'<svg viewBox="0 0 340 420"><defs><marker id="e2u20-l5-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">Decentralized model</text><text class="s" x="170" y="38" text-anchor="middle">(United States)</text><rect class="d-lup" x="95" y="50" width="150" height="40" rx="8" stroke-width="2"/><text x="170" y="75" text-anchor="middle">Supreme court</text><rect class="d-sage" x="20" y="122" width="90" height="40" rx="8" stroke-width="2"/><text x="65" y="147" text-anchor="middle">Court</text><rect class="d-sage" x="125" y="122" width="90" height="40" rx="8" stroke-width="2"/><text x="170" y="147" text-anchor="middle">Court</text><rect class="d-sage" x="230" y="122" width="90" height="40" rx="8" stroke-width="2"/><text x="275" y="147" text-anchor="middle">Court</text><path class="d-ink" d="M65 120L130 92" fill="none" stroke-width="2" marker-end="url(#e2u20-l5-a)"/><path class="d-ink" d="M170 120L170 92" fill="none" stroke-width="2" marker-end="url(#e2u20-l5-a)"/><path class="d-ink" d="M275 120L210 92" fill="none" stroke-width="2" marker-end="url(#e2u20-l5-a)"/><text class="s" x="170" y="184" text-anchor="middle">Every court may refuse to apply</text><text class="s" x="170" y="200" text-anchor="middle">an unconstitutional law.</text><line class="d-soft" x1="20" y1="214" x2="320" y2="214" stroke-width="1"/><text x="170" y="238" text-anchor="middle">Centralized model</text><text class="s" x="170" y="256" text-anchor="middle">(Austria, Germany and many others)</text><rect class="d-rose" x="70" y="268" width="200" height="40" rx="8" stroke-width="2"/><text x="170" y="293" text-anchor="middle">Constitutional court</text><rect class="d-sage" x="20" y="340" width="90" height="40" rx="8" stroke-width="2"/><text x="65" y="365" text-anchor="middle">Court</text><rect class="d-sage" x="125" y="340" width="90" height="40" rx="8" stroke-width="2"/><text x="170" y="365" text-anchor="middle">Court</text><rect class="d-sage" x="230" y="340" width="90" height="40" rx="8" stroke-width="2"/><text x="275" y="365" text-anchor="middle">Court</text><path class="d-ink" d="M65 338L120 310" fill="none" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#e2u20-l5-a)"/><path class="d-ink" d="M170 338L170 310" fill="none" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#e2u20-l5-a)"/><path class="d-ink" d="M275 338L220 310" fill="none" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#e2u20-l5-a)"/><text class="s" x="170" y="402" text-anchor="middle">Courts send doubts to one special court.</text></svg>', alt:"Two diagrams. Top, the decentralized model (United States): three ordinary courts with arrows up to a supreme court. A note says every court may refuse to apply a law that breaks the constitution. Bottom, the centralized model (Austria, Germany and many others): three ordinary courts send dashed arrows to one constitutional court. A note says courts send doubts to one special court.", cap:"In the decentralized model all courts share the power. In the centralized model one special court holds it."},
      "The centralized model spread widely, often after a time of dictatorship or conflict. Germany’s Federal Constitutional Court began work in 1951. South Korea set up its court in 1988. Colombia’s court was created by the 1991 constitution. South Africa’s court first sat in 1995. Many countries in Central and Eastern Europe, Africa and Latin America set up constitutional courts after 1990.",
      "Many countries mix the two models. In Brazil, for example, any judge can refuse to apply an unconstitutional law in a case, and the Supreme Federal Court can also review laws directly."
    ]},
    {h:"Who can ask, and when", body:[
      "Systems also differ in **when** review happens and **who** can ask for it.",
      {table:[["Question","Options","Examples"],["When?","Before a law takes effect (a priori), or after (a posteriori)","France’s Constitutional Council checks many laws before they take effect. Since 2010, a person in a court case can also question a law already in force. France’s top courts check the question first and send serious ones to the council"],["In a real case, or in the abstract?","Concrete review arises from a real dispute; abstract review checks a law without one","Germany allows both: the government or a group of members of parliament can ask for abstract review"],["Can individuals ask directly?","Some systems let people bring rights claims straight to a top court","Germany’s constitutional complaint; India’s Article 32; Colombia’s acción de tutela"]]},
      "Colombia’s **acción de tutela** is a well-known example of easy access. Under Article 86 of its constitution, any person can ask any judge to protect a fundamental right that a public authority has broken or threatened. The judge must decide within **ten days**. Millions of tutela claims have been filed since 1991, many about access to health care.",
      "Easy access brings rights claims to court quickly. It can also flood the courts with cases. Countries weigh these effects differently."
    ]},
    {h:"Strong-form and weak-form review", body:[
      "The legal scholar Mark Tushnet sorted judicial review into two kinds: strong form and weak form.",
      {list:[
        "**[[strong-form-judicial-review|Strong-form review]]:** when the highest court finds a law unconstitutional, the law can no longer be applied. Only a constitutional amendment, or a later change of the court’s own view, can undo that. The United States, Germany, South Africa and many others use this. South Africa’s constitution (section 172) says a court must declare a conflicting law invalid, but it may suspend the declaration to give parliament time to fix the problem.",
        "**[[weak-form-judicial-review|Weak-form review]]:** courts can say a law conflicts with rights, but the legislature keeps the last word."
      ]},
      "Three well-known weak-form designs come from countries with a British legal heritage:",
      {list:[
        "**United Kingdom (Human Rights Act 1998):** courts must read laws in a way compatible with Convention rights where possible. If they can’t, the higher courts may issue a **declaration of incompatibility**. The law stays valid; parliament decides whether to change it.",
        "**New Zealand (Bill of Rights Act 1990):** courts must prefer a meaning consistent with the rights where one is available. They can’t strike down acts of parliament.",
        "**Canada (Charter of Rights and Freedoms, 1982):** courts can strike down laws. But section 33, the **notwithstanding clause**, offers a way around this. Parliament or a provincial legislature can declare that a law works despite certain Charter rights. The declaration ends after **five years** unless it is passed again."
      ]},
      "At the far end are countries with **no review of laws** against a constitution. The Dutch constitution (Article 120), for example, says courts may not review the constitutionality of acts of parliament (though Dutch courts can check laws against certain international treaties). Supporters of this approach stress the authority of elected parliaments. In 2025 the Dutch government proposed partly lifting this ban. A change to the constitution needs two votes in parliament with an election between them, so as of December 2026 the ban still applies.",
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="20" text-anchor="middle">How much power over laws?</text><rect class="d-panel" x="20" y="34" width="300" height="60" rx="10" stroke-width="1"/><text x="170" y="58" text-anchor="middle">No review of laws</text><text class="s" x="170" y="80" text-anchor="middle">e.g. the Netherlands (constitutionality)</text><rect class="d-gold" x="20" y="104" width="300" height="60" rx="10" stroke-width="2"/><text x="170" y="128" text-anchor="middle">Weak form</text><text class="s" x="170" y="150" text-anchor="middle">e.g. United Kingdom, New Zealand</text><rect class="d-sage" x="20" y="174" width="300" height="60" rx="10" stroke-width="2"/><text x="170" y="198" text-anchor="middle">Strong, with legislative override</text><text class="s" x="170" y="220" text-anchor="middle">e.g. Canada (section 33)</text><rect class="d-rose" x="20" y="244" width="300" height="60" rx="10" stroke-width="2"/><text x="170" y="268" text-anchor="middle">Strong form</text><text class="s" x="170" y="290" text-anchor="middle">e.g. United States, Germany, South Africa</text><text class="s" x="170" y="322" text-anchor="middle">Less court power at the top, more at the bottom</text></svg>', alt:"Four boxes from top to bottom. Court power over laws grows as you go down. No review of laws: the Netherlands. Weak form: the UK and New Zealand. Strong, with an override by the legislature: Canada. Strong form: the US, Germany and South Africa.", cap:"A rough scale. Each country’s real system has its own details."}
    ]},
    {h:"One law, three systems", body:[
      {ex:"An invented law says: “No person may hold a public meeting about government policy without a permit from the interior minister, who may refuse without reasons.” A court finds that the law breaks the right to peaceful assembly. What happens next?\n\n**Strong-form system (like South Africa):** the court declares the law invalid. It may suspend the declaration, for example for a year, so parliament can write a fairer permit system. If parliament does nothing, the law falls.\n**Weak-form system (like the United Kingdom):** the court first tries to read the law compatibly, for example by requiring the minister to give reasons. If that is impossible, it issues a declaration of incompatibility. The law stays in force. Parliament debates whether to change it.\n**Strong form with override (like Canada):** the court strikes the law down. The legislature could pass it again with a notwithstanding declaration, which would last five years unless renewed. Such a step would be openly debated, with political costs.\n\n**What stays the same:** in all three, a court publicly explains why the law conflicts with a right. **What changes:** who has the final word.\n\n**Common mistake:** thinking weak-form courts have no effect. Governments often change laws after a declaration, partly because the public sees the court’s reasons.", label:"Worked example: one law, three systems"}
    ]},
    {h:"The debate about judicial review", body:[
      "Judicial review of laws is one of the most debated topics in political science.",
      {list:[
        "**The “counter-majoritarian difficulty”.** The scholar Alexander Bickel (1962) gave the problem this name. When judges who were not elected strike down a law, they overrule the elected majority. Critics such as Jeremy Waldron make a related point. Where elections and parliaments work well, they say, citizens and the people they elect should settle disputes about rights.",
        "**The case for review.** Defenders reply that constitutions are themselves democratic choices, and that courts enforce limits the people set. John Hart Ely (1980) argued that courts should guard the conditions of democracy, such as free speech and fair voting, and protect minorities shut out of politics.",
        "**Dialogue.** Some scholars describe weak-form and override systems as a **dialogue** between courts and legislatures. Courts give reasons, and legislatures respond. Others reply that in practice one side usually has the final word."
      ]},
      "How courts use their power also varies. Political scientists speak of **judicial activism** (courts readily overturning laws or policy) and **judicial restraint** (courts deferring to elected bodies). These labels are often used in political arguments, so check what a writer means by them.",
      {tip:"When you read about a court ruling, ask three questions: Which model does the country use? Is the review strong or weak? Who can respond, and how?"}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["All courts everywhere can strike down laws.","Some can (strong form); some can only declare a conflict (weak form); some can’t review laws against the constitution at all."],["Judicial review was written into the US Constitution.","The US Supreme Court established it in Marbury v. Madison (1803), reasoning from the Constitution."],["Weak-form review has no effect.","Declarations and interpretations often lead legislatures to change laws."],["A constitutional court is just another name for a supreme court.","In the centralized model it is a separate court. Its main job is to answer questions about the constitution."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["judicial-review","constitutional-court","strong-form-judicial-review","weak-form-judicial-review","constitution","separation-of-powers","checks-and-balances"]}
    ]}
   ],
   try:[
    {id:"e2u20-l5-x1", after:0, type:"sort", q:"Is each case about **review of a government action** or **review of a law** against the constitution?", buckets:["Government action","A law"], items:[
      {t:"A court checks whether a tax office followed the right procedure before fining a shop.", b:0, why:"The court checks an official’s action against the law."},
      {t:"A court decides whether a new election law conflicts with the constitution’s right to vote.", b:1, why:"The court tests a law passed by the legislature against the constitution."},
      {t:"A court reviews a minister’s decision to close a hospital without consultation.", b:0, why:"This is about a minister’s decision and the procedure followed."},
      {t:"A top court checks whether a law on surveillance breaks the right to privacy.", b:1, why:"A statute is tested against a constitutional right."}
    ]},
    {id:"e2u20-l5-x2", after:1, type:"mcq", q:"In a country with the **centralized** model, an ordinary judge thinks a law is unconstitutional. What does the judge usually do?", options:[
      {t:"Refers the question to the constitutional court", ok:true, why:"Right. In the centralized model only the constitutional court can set laws aside; ordinary courts send their doubts to it."},
      {t:"Refuses to apply the law and decides the case alone", why:"That describes the decentralized (US) model."},
      {t:"Asks the government whether the law is valid", why:"The government is not the judge of constitutionality. That would break the separation of powers."},
      {t:"Ignores the doubt and applies the law", why:"Judges in this model have a route for their doubts: they refer the question."}
    ]},
    {id:"e2u20-l5-x3", after:3, type:"match", q:"Match each country to its design of judicial review.", pairs:[
      ["United States","Any court may refuse to apply an unconstitutional law (decentralized, strong)","This dates from Marbury v. Madison (1803)."],
      ["Germany","A separate constitutional court with strong powers (centralized)","The Federal Constitutional Court began work in 1951."],
      ["United Kingdom","Courts may declare a law incompatible, but it stays in force","Section 4 of the Human Rights Act 1998 (weak form)."],
      ["Canada","Courts strike laws down, but legislatures can override some rights for five years","Section 33, the notwithstanding clause."]
    ]},
    {id:"e2u20-l5-x4", after:3, type:"number", q:"A provincial legislature in Canada first uses the notwithstanding clause for a law in 2019. It re-enacts the declaration once, as soon as the first one ends. In which year does the second declaration end, unless it is passed again?", answer:2029, tol:0, unit:"(year)", why:"Each declaration lasts five years. First: 2019 + 5 = 2024. Re-enacted in 2024, it lasts until 2024 + 5 = **2029**.", wrongs:[
      {v:2024, tol:0, why:"2024 is when the **first** declaration ends. The question asks about the second one."},
      {v:2034, tol:0, why:"That adds three five-year periods. The law was re-enacted only once."},
      {v:2025, tol:0, why:"The limit is five years, not six."}
    ], hint2:"Each declaration lasts five years from when it takes effect."},
    {id:"e2u20-l5-x5", after:4, type:"mcq", q:"Under the UK Human Rights Act, a court issues a declaration of incompatibility about a law. What happens to the law?", options:[
      {t:"It stays in force until parliament decides to change it.", ok:true, why:"Correct. Section 4(6) says the declaration doesn’t affect the law’s validity or enforcement."},
      {t:"It is void from the date of the declaration.", why:"That would be strong-form review. The UK uses a weak form."},
      {t:"The European Court of Human Rights must approve it before it takes effect.", why:"The declaration is a UK court’s act; no approval from Strasbourg is needed."},
      {t:"It is suspended for one year, then falls.", why:"Suspended invalidity exists in some strong-form systems, such as South Africa’s, not under the UK act."}
    ]},
    {id:"e2u20-l5-x6", after:5, type:"explain", q:"Explain the “counter-majoritarian difficulty” and one reply to it.", size:"3–4 sentences", model:"Alexander Bickel named the counter-majoritarian difficulty. Judicial review lets judges who were not elected overrule laws that elected majorities passed. Critics say this takes deep questions away from voters. One reply is that the constitution itself is a democratic choice, so courts enforce limits the people set. John Hart Ely argued that courts should protect the conditions of democracy and minorities shut out of politics.", points:["Says unelected judges overrule elected majorities", "Names or describes Bickel’s point", "Gives one reply, such as that courts guard minorities and fair voting", "Stays neutral between the sides"]}
   ],
   apply:{
    intro:"Find out how judicial review works in one country, and read one ruling in summary.",
    tasks:[
     {t:"Map your country’s judicial review", how:[
       "On constituteproject.org, open a constitution. Search it for words such as “judicial review” or “constitutional court”.",
       "Note which court can review laws, who can ask it, and what happens if a law is found to conflict.",
       "Place the country on the scale from this lesson: no review, weak form, strong with override, or strong form."
     ], write:"Country… Which court… Who can ask… What happens to a conflicting law… Place on the scale…"},
     {t:"Read one judgment summary", how:[
       "Open the website of a supreme or constitutional court (any country). Many publish short press summaries of judgments.",
       "Choose one recent summary and read it.",
       "Note the law or action reviewed, the right or rule involved, the outcome, and one reason the court gave."
     ], write:"Court and date… What was reviewed… Right or rule… Outcome… One reason given…"}
    ],
    proof:"Notes placing one country on the scale of judicial review, and a summary of one court judgment with its outcome and one reason."
   },
   read:[
    {book:"ospol", where:"Chapter 11 “Courts and Law”, section 11.6 “Judicial Review versus Executive Sovereignty”", note:"Read it after this lesson. It compares countries where courts can check the other branches with those where they can’t."}
   ]
  },
  /* ===================== LESSON 6 · Legal traditions ===================== */
  {id:"e2u20-l6", title:"Legal traditions around the world", minutes:70,
   hook:{q:"Vanuatu, an island country in the Pacific, has a constitution that says something about land that may surprise visitors. What does it say?", options:["All land belongs to the government","All land belongs to the indigenous custom owners and their descendants","Land can be bought by anyone who pays the market price","Land rules are set by the courts of the former colonial powers"], answer:1, reveal:"**All land belongs to the indigenous custom owners and their descendants** (Article 73). The next article says the rules of custom form the basis of land ownership and use. Vanuatu’s constitution also says that customary law continues to have effect as part of the country’s law. Many countries combine several kinds of law like this. This lesson introduces the main legal traditions and how they mix."},
   goals:[
     "Name the five broad types of legal system: common law, civil law, religious law, customary law and mixed systems",
     "Explain precedent and how it works differently in common law and civil law systems",
     "Tell an adversarial trial from an inquisitorial one",
     "Describe how religious and customary law work beside state law in several countries, without judging them"
   ],
   learn:[
    {h:"Five families of legal systems", body:[
      {lead:"Imagine three lawyers, from Nairobi, Lyon and Riyadh, looking at the same contract dispute. Each might start in a different place: a past court decision, a written code, or a religious rule on contracts."},
      "Every country’s law has its own history. Still, scholars group legal systems into broad **families** or **traditions**. The OpenStax textbook names five: civil law, common law, customary law, religious law, and **mixed** (hybrid) systems. Today mixed systems are common.",
      {fig:'<svg viewBox="0 0 340 430"><text x="170" y="20" text-anchor="middle">Legal traditions: main sources</text><rect class="d-sage" x="14" y="34" width="312" height="66" rx="10" stroke-width="2"/><text x="170" y="56" text-anchor="middle">Common law</text><text class="s" x="170" y="76" text-anchor="middle">statutes + precedent (judges’ decisions)</text><text class="s" x="170" y="92" text-anchor="middle">from England; spread with the British Empire</text><rect class="d-lup" x="14" y="110" width="312" height="66" rx="10" stroke-width="2"/><text x="170" y="132" text-anchor="middle">Civil law</text><text class="s" x="170" y="152" text-anchor="middle">written codes, rooted in Roman law</text><text class="s" x="170" y="168" text-anchor="middle">continental Europe, Latin America, East Asia…</text><rect class="d-gold" x="14" y="186" width="312" height="66" rx="10" stroke-width="2"/><text x="170" y="208" text-anchor="middle">Religious law</text><text class="s" x="170" y="228" text-anchor="middle">religious texts and their interpretation</text><text class="s" x="170" y="244" text-anchor="middle">often for family law; sometimes wider</text><rect class="d-rose" x="14" y="262" width="312" height="66" rx="10" stroke-width="2"/><text x="170" y="284" text-anchor="middle">Customary law</text><text class="s" x="170" y="304" text-anchor="middle">a community’s long-accepted practices</text><text class="s" x="170" y="320" text-anchor="middle">land, family, local disputes</text><rect class="d-panel" x="14" y="338" width="312" height="80" rx="10" stroke-width="2"/><text x="170" y="360" text-anchor="middle">Mixed systems</text><text class="s" x="170" y="380" text-anchor="middle">two or more of the above together</text><text class="s" x="170" y="396" text-anchor="middle">e.g. South Africa, Scotland, Louisiana,</text><text class="s" x="170" y="412" text-anchor="middle">Quebec, the Philippines, Sri Lanka</text></svg>', alt:"Five boxes. Common law: laws plus past decisions; it came from England and spread with the British Empire. Civil law: written codes based on Roman law; used in Europe, Latin America, East Asia and more. Religious law: holy texts and how they are read; often for family law, sometimes wider. Customary law: a community’s long-accepted practices; land, family, local disputes. Mixed systems: two or more together, for example South Africa, Scotland, Louisiana, Quebec, the Philippines and Sri Lanka.", cap:"A map in words. Real countries rarely fit one box."},
      "A family is a rough label. Two common law countries can differ more than a common law and a civil law country. Use the families as a starting point, not as fixed boxes."
    ]},
    {h:"The common law tradition", body:[
      "The **[[common-law|common law]]** grew in England after the Norman conquest of 1066. Royal judges traveled the country and decided cases. Over time, their decisions formed a body of law “common” to the whole kingdom.",
      "Its central feature is **[[precedent]]**. A court decision becomes a rule for later similar cases. Lawyers call this **stare decisis**, Latin for “to stand by things decided”. How it works:",
      {list:[
        "A decision of a **higher** court binds the lower courts below it.",
        "Only the same court or a higher court can overturn a precedent.",
        "Decisions from other courts or other countries can be **persuasive**: judges may learn from them but need not follow them."
      ]},
      "Today, most common law is written down in laws passed by parliaments. Judges still matter. They decide what those laws mean, and their readings become precedent.",
      "The common law spread with the British Empire. It is the base of the law in the United States (except Louisiana’s private law) and Canada (except Quebec’s private law). It is also the base in Australia, New Zealand, India, Nigeria, Ghana, Kenya, Malaysia, Singapore and many others.",
      "Common law trials are usually **[[adversarial-system|adversarial]]**. Each side gathers its own evidence, calls witnesses and questions the other side’s witnesses. The judge acts like a referee. In some cases a **jury** of ordinary citizens decides the facts."
    ]},
    {h:"The civil law tradition", body:[
      "The **[[civil-law-system|civil law]]** tradition is the most widespread in the world. It grew from Roman law, collected under the Emperor Justinian in the 6th century CE and studied again in European universities from the 11th century.",
      "Its central feature is the **code**: a long, organized written law that tries to cover a whole field. Two codes were especially influential. France’s **Civil Code** of 1804, often called the Napoleonic Code, spread to much of Europe, Latin America and francophone Africa. Germany’s **Civil Code** (BGB), in force from 1900, influenced Japan, South Korea, Greece and others.",
      "In civil law systems, judges apply the code to the facts. Past decisions are guides, not binding rules in the common law sense. In practice, however, the decisions of top courts carry great weight, and lower courts usually follow them.",
      "Civil law trials are often called **[[inquisitorial-system|inquisitorial]]**. The judge leads the questioning and the gathering of evidence. Lawyers play a smaller role in court than in common law trials.",
      "Civil law countries include France, Germany, Spain, Italy and most of Latin America. Turkey adopted a civil code based on the Swiss one in 1926. Japan and South Korea also follow this tradition. China’s first Civil Code took effect in 2021."
    ]},
    {h:"Religious law", body:[
      "**[[religious-law|Religious law]]** is law based on sacred texts and how scholars interpret them. Several religions have legal traditions. States use them in very different ways.",
      {list:[
        "**Islamic law.** Muslims speak of the **sharia**, God’s law or “the path”, and of **fiqh**, human understanding of it developed by jurists. There are several schools of interpretation. Some states name Islamic law as a main source of legislation in their constitutions. Egypt’s constitution (Article 2), for example, calls the principles of Islamic sharia “the principal source of legislation”. Yet its Civil Code, mainly written by the Egyptian jurist Abd al-Razzaq al-Sanhuri and in force since 1949, joins European civil law with Islamic law, and it shaped later codes in Iraq and other Arab states. Many apply it mainly to family matters, such as marriage, divorce and inheritance, for Muslim citizens. A few apply it much more widely. Malaysia, for example, has Syariah courts for Muslims in family and religious matters, beside its common law courts.",
        "**Jewish law (halakha).** In Israel, rabbinical courts decide marriage and divorce for Jewish citizens, while most other law is secular.",
        "**Hindu and other personal laws.** In India, family law depends partly on religion: there are separate laws for Hindus, Muslims, Christians and Parsis, along with secular options such as the Special Marriage Act. Article 44 of India’s constitution, one of the directive principles (Lesson 3), says the state shall try to secure a uniform civil code. Whether and how to do so is a long-running debate."
      ]},
      "People inside each tradition hold many views about how religious law should relate to state law. When you study this topic, describe what each system does and what its supporters and critics say. Avoid judging a whole tradition by one country’s practice."
    ]},
    {h:"Customary law and mixed systems", body:[
      "**[[customary-law|Customary law]]** grows from a community’s long-standing practices that people accept as binding. It often covers land, family, inheritance and local disputes. Chiefs, elders or community courts often apply it.",
      "Many constitutions recognize it:",
      {list:[
        "**South Africa** (section 211): courts must apply customary law when it fits the case. It is subject to the constitution and to any law that deals with it.",
        "**Vanuatu** (Article 95): customary law is still part of the law of the country. Custom is also the basis of who owns land (Article 74).",
        "Many other countries in Africa and the Pacific give customary law a formal place. So do some countries in the Americas, such as Bolivia and Ecuador, for the law of Indigenous peoples."
      ]},
      "Recognition raises hard questions. What happens when a customary rule conflicts with a right in the constitution, such as equality between women and men? In South Africa, the constitution says customary law is “subject to the Constitution”. In 2004, in the *Bhe* case, the Constitutional Court struck down a customary rule on inheritance. Under that rule, usually only the eldest son or another male relative could inherit, so women were left out. Supporters of customary law also stress that customs change over time, and that communities often update them themselves.",
      "A **mixed system** combines two or more traditions. South Africa joins Roman-Dutch civil law, English common law and customary law. Scotland, Louisiana and Quebec mix civil and common law. The Philippines and Sri Lanka combine several layers. In a wider sense, almost every country is mixed: scholars call the presence of several legal orders in one society **legal pluralism**.",
      {ex:"Ama buys a phone. It stops working after two weeks, and the shop refuses a refund. How would her lawyer prepare in two systems?\n\n**In a common law country:**\n1. Find the consumer law (a statute) that covers faulty goods.\n2. Search for **precedents**: earlier decisions of higher courts on what “faulty” means.\n3. Prepare evidence and witnesses, because in an adversarial trial each side presents its own case.\n4. Argue that the facts match a binding precedent.\n\n**In a civil law country:**\n1. Find the article of the **civil code** (or consumer code) on defects in goods sold.\n2. Read commentaries by legal scholars, which carry weight in civil law systems.\n3. Check how the top court has applied the article. It is not strictly binding, but lower courts usually follow it.\n4. Expect the judge to lead the questioning in court.\n\n**What is the same:** both start from written law, and both care about consistent decisions.\n**Common mistake:** thinking civil law judges ignore past cases, or that common law has no written law.", label:"Worked example: one dispute, two traditions"}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["“Civil law” always means law about private disputes.","It has two meanings: the Roman-based legal tradition, and law on private disputes (as opposed to criminal law). Check the context."],["Common law has no written law.","Most common law today is in statutes. Precedent shapes how they are read."],["Civil law judges never look at past decisions.","Top court decisions guide lower courts strongly, even if they are not formally binding."],["A country belongs to exactly one legal family.","Many systems are mixed, and most societies have more than one source of law."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["common-law","civil-law-system","precedent","adversarial-system","inquisitorial-system","religious-law","customary-law"]}
    ]}
   ],
   try:[
    {id:"e2u20-l6-x1", after:2, type:"sort", q:"Is each feature more typical of the **common law** or the **civil law** tradition?", buckets:["Common law","Civil law"], items:[
      {t:"Precedent from higher courts binds lower courts.", b:0, why:"Binding precedent (stare decisis) is the hallmark of common law."},
      {t:"A long, organized code tries to cover a whole field of law.", b:1, why:"Codes such as the French Civil Code of 1804 are central to civil law."},
      {t:"The judge leads the questioning of witnesses.", b:1, why:"Inquisitorial trials, led by the judge, are typical of civil law systems."},
      {t:"Each side’s lawyer gathers evidence and questions the other side’s witnesses.", b:0, why:"This is the adversarial style typical of common law trials."},
      {t:"It grew from Roman law collected under Justinian.", b:1, why:"Civil law traces its roots to Roman law."},
      {t:"It spread with the British Empire.", b:0, why:"English common law was carried to many colonies."}
    ]},
    {id:"e2u20-l6-x2", after:1, type:"mcq", q:"In a common law country, a regional appeal court made a decision ten years ago. A lower court in the same region now has a similar case. What must the lower court usually do?", options:[
      {t:"Follow the appeal court’s decision, because a higher court’s precedent binds it", ok:true, why:"Right. Under stare decisis, lower courts follow precedents of courts above them."},
      {t:"Ignore it, because decisions older than about five years expire and lose their force", why:"Precedents don’t expire with time. Only the same or a higher court can overturn them."},
      {t:"Overturn it if the judge disagrees", why:"A lower court can’t overturn a higher court’s precedent."},
      {t:"Ask parliament which rule to apply", why:"Parliament can change the law by statute, but courts don’t ask it to decide cases."}
    ]},
    {id:"e2u20-l6-x3", after:4, type:"match", q:"Match each country or place to the feature of its legal system.", pairs:[
      ["Vanuatu","Its constitution says customary law continues to have effect, and custom is the basis of land ownership","Articles 95 and 74 of its constitution."],
      ["Louisiana","A private law based on the civil law tradition, within a common law country","Its law reflects its French and Spanish past."],
      ["Malaysia","Syariah courts for Muslims in family and religious matters, beside common law courts","An example of religious law within a mixed system."],
      ["Turkey","Adopted a civil code based on the Swiss one in 1926","An example of the civil law tradition spreading."]
    ]},
    {id:"e2u20-l6-x4", after:4, type:"mcq", q:"South Africa’s constitution says courts must apply customary law “subject to the Constitution”. What does that mean in practice?", options:[
      {t:"A customary rule that conflicts with a constitutional right, such as equality, can be struck down", ok:true, why:"Correct. In 2004 the Constitutional Court struck down a customary inheritance rule that favored the eldest male heir and excluded women."},
      {t:"Customary law has no legal force at all", why:"It does have force: courts must apply it when it is applicable."},
      {t:"Customary law overrides the constitution in rural areas", why:"The constitution is supreme everywhere; customary law operates within it."},
      {t:"Only chiefs can decide what the constitution means", why:"Courts interpret the constitution. Traditional leaders have roles under customary law."}
    ]},
    {id:"e2u20-l6-x5", after:5, type:"spot", q:"A student writes this paragraph. Tap the claims that are **wrong** according to this lesson.", ask:"is wrong", parts:[
      {t:"The civil law tradition grew from Roman law.", flag:false, why:"Correct: Roman law, collected under Justinian, is its root."},
      " ",
      {t:"In common law countries, all law is made by judges and nothing is written down.", flag:true, why:"Wrong. Most common law today is in statutes; judges interpret them, and precedent shapes how they are read."},
      " ",
      {t:"Many countries mix more than one tradition.", flag:false, why:"Correct: mixed systems are common, and legal pluralism is widespread."},
      " ",
      {t:"Civil law judges never pay attention to earlier court decisions.", flag:true, why:"Wrong. Decisions of top courts guide lower courts strongly in civil law systems, even if not formally binding."},
      " ",
      {t:"Customary law often covers land and family matters.", flag:false, why:"Correct: these are common areas for customary law."}
    ]},
    {id:"e2u20-l6-x6", after:5, type:"explain", q:"Explain what precedent is, and how its role differs between the common law and civil law traditions.", size:"3–4 sentences", model:"Precedent is an earlier court decision that is followed in later similar cases. In common law systems, precedent is binding: lower courts must follow the decisions of higher courts, and only the same or a higher court can overturn them. In civil law systems, judges apply written codes, and past decisions are guides rather than binding rules. In practice, though, top court decisions carry great weight in both traditions.", points:["Defines precedent", "Says it binds lower courts in common law (stare decisis)", "Says codes come first in civil law and decisions guide rather than bind", "Notes that top court decisions matter in practice in both"]}
   ],
   apply:{
    intro:"Find out which traditions shape the law of one country. Describe what you find without judging it.",
    tasks:[
     {t:"Place a country among the legal families", how:[
       "Choose your own country or another.",
       "Open its constitution on constituteproject.org. Search for these words: “custom”, “religion”, “personal law”, “code” and “precedent”.",
       "Note which traditions appear and in which areas of law.",
       "Decide whether you would call it mainly common law, mainly civil law, or mixed, and why."
     ], write:"Country… Traditions found… Areas of law where each applies… My label and reason…"},
     {t:"Notice precedent or code in the news", how:[
       "Find one news report about a court decision from any country.",
       "Look for words like “precedent”, “landmark ruling”, “the code”, “article” or “section”.",
       "Note whether the report treats the decision as setting a rule for future cases."
     ], write:"Report and date… Words about precedent or code… Does it set a rule for the future?…"}
    ],
    proof:"Notes that place one country in a legal family, with your reason. Notes on one news report and its signs of precedent or code."
   },
   read:[
    {book:"ospol", where:"Chapter 11 “Courts and Law”, section 11.3 “Types of Legal Systems around the World”", note:"Read it after this lesson. It describes the same five types of legal system, with a world map."}
   ]
  },
  /* ===================== LESSON 7 · Due process and fair trials ===================== */
  {id:"e2u20-l7", title:"Due process and fair trials", minutes:70,
   hook:{q:"A person charged with a crime doesn’t understand the court’s language. Under the main UN treaty on civil and political rights, what must the court provide?", options:["Nothing: they must bring their own translator","A written summary at the end of the trial","A free interpreter","A delay until they learn the language"], answer:2, reveal:"**A free interpreter.** Article 14 of the International Covenant on Civil and Political Rights lists minimum guarantees for anyone charged with a crime. One is the free help of an interpreter if they can’t understand or speak the language used in court. Others include being presumed innocent and having time to prepare a defense. This lesson goes through these guarantees, step by step."},
   goals:[
     "Explain due process, and tell procedural fairness from the content of a law",
     "List the main rights of a person who is arrested or detained, including habeas corpus",
     "List the main fair trial guarantees in Article 14 of the ICCPR and apply them to a case",
     "Compare juries, mixed panels and professional judges, without ranking them"
   ],
   learn:[
    {h:"What due process means", body:[
      {lead:"Imagine a school that expels a student without telling her what she did wrong or letting her answer. Even if she did break a rule, most people feel something is wrong with how it happened."},
      "**[[due-process|Due process]]** is the principle that the state must follow fair and lawful procedures before it takes away a person’s life, liberty or property. It answers the question: **how** may the state act against a person?",
      "The idea is old. Clause 39 of **Magna Carta (1215)** made a promise about free men. They would not be jailed or punished except by the lawful judgment of their peers or by the law of the land. The phrase “due process of law” appears in an English statute of 1354. The US Constitution uses it in its Fifth and Fourteenth Amendments. India’s constitution (Article 21) says no one may be deprived of life or personal liberty “except according to procedure established by law”.",
      "Two very old principles of fairness appear in many legal systems, often in their Latin form:",
      {list:[
        "**Hear the other side** (*audi alteram partem*): a person must have a fair chance to answer the case against them.",
        "**No one may be a judge in their own case** (*nemo iudex in causa sua*): the person deciding must not have a stake in the outcome (Lesson 4)."
      ]},
      "Due process applies far beyond criminal trials. It also covers decisions by officials, such as refusing a permit, cutting a benefit or deporting a person. In those cases, too, people should usually be told the reasons and be able to respond and appeal."
    ]},
    {h:"Rights at arrest and in detention", body:[
      "The power to arrest and hold people is one of the state’s strongest powers. Article 9 of the **International Covenant on Civil and Political Rights (ICCPR)** sets out the main protections:",
      {list:[
        "No one may be arrested or detained **arbitrarily**, only on grounds and by procedures set by law.",
        "A person who is arrested must be **told the reasons** at once, and told **promptly** of any charges.",
        "A person held on a criminal charge must be brought **promptly before a judge**. They have a right to trial within a reasonable time, or to release.",
        "Anyone detained may ask **a court to decide, without delay, whether the detention is lawful**, and to order release if it is not."
      ]},
      "The last protection has a famous name in common law countries: **[[habeas-corpus|habeas corpus]]**, Latin for “you shall have the body”. A judge orders the jailer to bring the detained person to court and explain the legal basis for holding them. England’s **Habeas Corpus Act of 1679** made the procedure stronger. Many other countries have similar tools. In Latin America, the **amparo** is a court action to protect constitutional rights. India’s constitution (Article 32) lets the Supreme Court issue writs, including habeas corpus.",
      {tip:"The ICCPR doesn’t give an exact number of hours for “promptly”. The UN Human Rights Committee has said that 48 hours is usually enough (General Comment 35, 2014). Longer delays must be very rare and need special reasons. National laws set their own limits."}
    ]},
    {h:"Fair trial guarantees", body:[
      "Article 14 of the ICCPR is the main international statement of fair trial rights. It begins: “All persons shall be equal before the courts and tribunals.” Everyone has a right to a **fair and public hearing** by a **competent, independent and impartial tribunal**. Then it lists guarantees for anyone charged with a crime:",
      {table:[["Guarantee","What it means in practice"],["[[presumption-of-innocence|Presumption of innocence]]","The accused is treated as innocent until guilt is proved. The prosecution must prove the case."],["Told the charge","Promptly, in detail, in a language the person understands"],["Time and facilities to prepare","Enough time and access to the evidence and a lawyer"],["Legal help","A lawyer of their choice, or one paid by the state when justice requires it and they can’t pay"],["Trial without undue delay","Cases must not drag on for years"],["Examine witnesses","The defense can question the prosecution’s witnesses and call its own"],["Free interpreter","If the person can’t understand or speak the court’s language"],["No forced confession","No one can be compelled to testify against themselves or to confess guilt"]]},
      "Article 14 also gives a right to **appeal** a conviction to a higher court. And after a final judgment, no one may be **tried twice** for the same offense.",
      {fig:'<svg viewBox="0 0 340 440"><defs><marker id="e2u20-l7-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">Rights at each step of a criminal case</text><rect class="d-sage" x="14" y="32" width="120" height="56" rx="10" stroke-width="2"/><text x="74" y="65" text-anchor="middle">Arrest</text><text class="s" x="146" y="56">told the reasons;</text><text class="s" x="146" y="74">no arbitrary arrest</text><rect class="d-sage" x="14" y="112" width="120" height="56" rx="10" stroke-width="2"/><text x="74" y="145" text-anchor="middle">Detention</text><text class="s" x="146" y="136">before a judge promptly;</text><text class="s" x="146" y="154">habeas corpus</text><rect class="d-lup" x="14" y="192" width="120" height="56" rx="10" stroke-width="2"/><text x="74" y="225" text-anchor="middle">Charge</text><text class="s" x="146" y="216">told in a language you</text><text class="s" x="146" y="234">understand; a lawyer</text><rect class="d-gold" x="14" y="272" width="120" height="56" rx="10" stroke-width="2"/><text x="74" y="305" text-anchor="middle">Trial</text><text class="s" x="146" y="290">presumed innocent; public,</text><text class="s" x="146" y="308">independent court; question</text><text class="s" x="146" y="326">witnesses; interpreter</text><rect class="d-rose" x="14" y="352" width="120" height="56" rx="10" stroke-width="2"/><text x="74" y="385" text-anchor="middle">Appeal</text><text class="s" x="146" y="376">review by a higher court;</text><text class="s" x="146" y="394">not tried twice</text><path class="d-ink" d="M74 89L74 110" fill="none" stroke-width="2" marker-end="url(#e2u20-l7-a)"/><path class="d-ink" d="M74 169L74 190" fill="none" stroke-width="2" marker-end="url(#e2u20-l7-a)"/><path class="d-ink" d="M74 249L74 270" fill="none" stroke-width="2" marker-end="url(#e2u20-l7-a)"/><path class="d-ink" d="M74 329L74 350" fill="none" stroke-width="2" marker-end="url(#e2u20-l7-a)"/><text class="s" x="170" y="430" text-anchor="middle">Based on ICCPR Articles 9 and 14</text></svg>', alt:"Five boxes in a column with arrows. Arrest: told the reasons; no arbitrary arrest. Detention: before a judge quickly; habeas corpus. Charge: told in a language you understand; a lawyer. Trial: presumed innocent; a public, independent court; question witnesses; an interpreter. Appeal: review by a higher court; not tried twice. Based on ICCPR Articles 9 and 14.", cap:"Different rights protect the person at each stage."},
      {key:"Fair procedure protects the innocent from wrongful punishment. It also makes a guilty verdict more trustworthy."}
    ]},
    {h:"Who decides: juries, mixed panels, professional judges", body:[
      "Countries give ordinary citizens very different roles in criminal trials.",
      {table:[["Model","How it works","Examples"],["Jury","A group of ordinary citizens decides guilt; a professional judge runs the trial and decides the law","England and Wales, the United States, Canada, Australia (for serious crimes)"],["Mixed panel","Professional judges and lay judges (citizens) decide together","Germany’s lay judges (Schöffen); Japan’s lay judge system since 2009"],["Professional judges only","Trained judges decide the facts and the law","Many civil law countries for most cases; India, which phased out criminal jury trials in the 1960s and early 1970s"]]},
      "Each model has supporters. Juries and lay judges bring community values into the courtroom and make the system more open. Professional judges bring training and give written reasons, which helps appeals. Researchers study how each model affects accuracy and public trust, and the results depend on the country and the type of case."
    ]},
    {h:"Fairness in practice", body:[
      "Rights written in law can still fail in practice. Common problems include:",
      {list:[
        "**Long pretrial detention.** People who have not been convicted may wait months or years in jail for trial.",
        "**Delays.** Courts with too few judges build up large backlogs. A saying in many languages holds that justice delayed is justice denied.",
        "**Cost.** Without legal aid, people who can’t pay a lawyer face the state alone.",
        "**Language and literacy.** People who don’t understand the process may not use their rights."
      ]},
      "So studies of fair trials look beyond the text of the law. They look at data such as waiting times and access to legal aid. They also look at the share of prisoners who have not yet been tried.",
      {ex:"Read this invented story and find the breaches of ICCPR Articles 9 and 14.\n\n“Police arrested Rahim at his workplace. They did not say why. He was held for eleven days before a judge saw him. At the trial, which was closed to the public, the charges were read in a language he barely understood. No interpreter was provided. The prosecutor said that Rahim had to prove he was innocent.”\n\n**Step 1. At arrest:** not told the reasons. This breaks Article 9(2).\n**Step 2. In detention:** eleven days before seeing a judge. This is hard to call “promptly” under Article 9(3).\n**Step 3. The hearing:** closed to the public without a stated reason. Article 14(1) requires a public hearing, with narrow exceptions.\n**Step 4. Language:** no interpreter. This breaks Article 14(3).\n**Step 5. Burden of proof:** asking Rahim to prove innocence reverses the presumption of innocence in Article 14(2).\n\n**Common mistake:** asking only whether Rahim is guilty. Due process is about the procedure. A guilty person also has a right to a fair trial.", label:"Worked example: finding fair trial breaches"}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Fair trial rights only help guilty people escape.","They protect innocent people from wrongful conviction and make true convictions more reliable."],["Due process applies only to criminal trials.","It also covers choices by officials. Examples are permits, benefits or being sent out of the country."],["Every country uses juries.","Many use professional judges or mixed panels of judges and citizens."],["If a law is followed, the procedure is fair.","The law itself must provide fair procedures, and practice must match the law."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["due-process","presumption-of-innocence","habeas-corpus","judicial-independence","equality-before-the-law","adversarial-system","inquisitorial-system"]}
    ]}
   ],
   try:[
    {id:"e2u20-l7-x1", after:0, type:"mcq", q:"A city official cancels Lucía’s street-stall license without telling her why and without letting her respond. Which principle of fairness does this most clearly break?", options:[
      {t:"Hear the other side (audi alteram partem)", ok:true, why:"Right. Lucía had no chance to answer before the decision. Due process applies to official decisions, not only trials."},
      {t:"No one may be tried twice for the same offense", why:"That rule is about criminal trials after a final judgment. Here the problem is no hearing at all."},
      {t:"The right to a jury", why:"Licensing decisions don’t involve juries. The issue is the chance to respond."},
      {t:"Nothing, because due process applies only to criminal trials", why:"Due process also covers decisions by officials that affect people’s livelihood."}
    ]},
    {id:"e2u20-l7-x2", after:2, type:"order", q:"Put the stages of a criminal case in order, as in the diagram.", items:[
      {t:"Arrest: the person must be told the reasons.", why:"The case begins when the state takes a person into custody."},
      {t:"Detention: the person must be brought promptly before a judge.", why:"A judge checks the detention soon after arrest."},
      {t:"Charge: the person is told the charge in a language they understand.", why:"The formal accusation follows, so the defense can prepare."},
      {t:"Trial: the person is presumed innocent before an independent court.", why:"The prosecution must prove guilt at a fair, public hearing."},
      {t:"Appeal: a higher court can review a conviction.", why:"After a conviction, Article 14 gives a right to appeal."}
    ]},
    {id:"e2u20-l7-x3", after:2, type:"match", q:"Match each situation to the right that protects the person.", pairs:[
      ["Mateus doesn’t speak the court’s language.","A free interpreter","Article 14(3) of the ICCPR."],
      ["Amara has been held for weeks and wants a judge to check whether it is lawful.","Habeas corpus","A court decides whether the detention is lawful."],
      ["The prosecutor says Kofi must prove he didn’t steal.","Presumption of innocence","The prosecution must prove guilt."],
      ["Police pressure Hana to sign a confession.","No compelled self-incrimination","No one may be forced to testify against themselves or confess."]
    ]},
    {id:"e2u20-l7-x4", after:4, type:"spot", q:"Read this invented news report. Tap the parts that show a breach of fair trial or detention rights.", ask:"is a breach", parts:[
      {t:"The accused was arrested on Monday and told he was suspected of fraud.", flag:false, why:"He was told the reasons, as Article 9 requires."},
      " ",
      {t:"He then waited three years in jail for his trial to start.", flag:true, why:"Years of pretrial detention without trial breaks the right to trial within a reasonable time."},
      " ",
      {t:"His lawyer was allowed to see the evidence before the trial.", flag:false, why:"Access to the evidence supports adequate time and facilities to prepare."},
      " ",
      {t:"The judge refused to let the defense question the main prosecution witness.", flag:true, why:"The defense has a right to examine the witnesses against the accused."},
      " ",
      {t:"The trial was held in public, and journalists attended.", flag:false, why:"A public hearing is one of the guarantees in Article 14."}
    ]},
    {id:"e2u20-l7-x5", after:3, type:"sort", q:"Which model of deciding criminal cases does each description fit?", buckets:["Jury","Mixed panel","Professional judges only"], items:[
      {t:"Twelve citizens decide guilt; the judge explains the law to them.", b:0, why:"Citizens decide the facts while a judge runs the trial: a jury."},
      {t:"Three professional judges and six citizens decide guilt and sentence together.", b:1, why:"Judges and lay citizens deciding together is a mixed panel."},
      {t:"A trained judge hears the evidence and writes a reasoned judgment.", b:2, why:"Only professional judges decide."},
      {t:"Two citizen lay judges sit beside one professional judge and each has a vote.", b:1, why:"This is how lay judges work in Germany, for example."}
    ]},
    {id:"e2u20-l7-x6", after:5, type:"explain", q:"Someone says: “Fair trial rights only protect criminals.” Explain why most legal systems protect them anyway.", size:"3–4 sentences", model:"Fair trial rights apply before anyone knows whether the accused is guilty, so they protect innocent people from being wrongly punished. The presumption of innocence, the right to question witnesses and the right to a lawyer help courts find the truth. When the procedure is fair, a guilty verdict is also more reliable and more widely trusted. And anyone, including the speaker, could one day be wrongly accused.", points:["Says the rights apply before guilt is known", "Says they protect innocent people from wrongful conviction", "Says fair procedure makes verdicts more reliable or trusted", "Gives at least one specific right as an example"]}
   ],
   apply:{
    intro:"Learn how fair trial rights are written and checked in one country. This is reading only; no court visits or contact with anyone needed.",
    tasks:[
     {t:"Find fair trial rights in a constitution", how:[
       "On constituteproject.org, open any constitution. Search for the words “trial”, “arrest” and “innocent”.",
       "List the rights you find.",
       "Tick the ones that match the table in this lesson, and note any extra ones."
     ], write:"Constitution… Rights found… Which match Article 14… Extra rights…"},
     {t:"Look for fair trial data", how:[
       "Search for a recent official report on the courts of one country. A court’s yearly report or a justice ministry report works well.",
       "Look for one number about practice: waiting times, backlogs, legal aid, or the share of prisoners not yet tried.",
       "Note the number, its source and its year, and what it suggests about rights in practice."
     ], write:"Report and year… The number… What it suggests…"}
    ],
    proof:"A list of fair trial rights from one constitution compared with Article 14, and one dated number about how courts work in practice, with its source."
   },
   read:[
    {book:"ospol", where:"Chapter 4 “Civil Liberties”, section 4.5 “The Rights of the Accused”, and Chapter 11 “Courts and Law”, section 11.5 “Due Process and Judicial Fairness”", note:"Read them after this lesson. They add US cases and a wider look at fairness in courts."}
   ]
  },
  /* ===================== LESSON 8 · Equality and anti-discrimination law ===================== */
  {id:"e2u20-l8", title:"Equality and anti-discrimination law", minutes:70,
   hook:{q:"An office job ad says all applicants must be at least 180 cm tall. It doesn’t mention sex or ethnicity. Could this rule still count as discrimination in many countries’ law?", options:["No: the rule treats everyone the same","Only if the employer meant to exclude a group","Yes: a rule that applies to everyone can still put one group at a clear disadvantage without a good reason","Only if a court has already banned height rules"], answer:2, reveal:"**Yes.** Far more women than men, and more people of some ethnic backgrounds, are shorter than 180 cm. An office job doesn’t need height. Many legal systems call this **indirect discrimination**: a neutral-looking rule with an unequal effect and no good reason. This lesson explains how equality law works, and where countries disagree."},
   goals:[
     "Explain equality before the law. Tell formal equality (same rules) from substantive equality (fair results)",
     "Tell direct from indirect discrimination, and apply the usual test for justifying a rule",
     "Explain reasonable accommodation for people with disabilities",
     "Describe affirmative action in several countries and the main arguments on each side, fairly"
   ],
   learn:[
    {h:"Equality before the law", body:[
      {lead:"Two people break the same rule. One is a minister’s cousin; the other is a street vendor. Equality before the law says they must be treated the same way."},
      "**[[equality-before-the-law|Equality before the law]]** means that the same laws apply to everyone, and courts and officials apply them in the same way. Article 26 of the ICCPR goes further: “All persons are equal before the law and are entitled without any discrimination to the equal protection of the law.” It also requires states to forbid discrimination.",
      "Many constitutions say something similar. India’s Article 14 says the state may not deny anyone “equality before the law or the equal protection of the laws”. South Africa’s section 9 forbids unfair discrimination on a long list of grounds.",
      "Equality has two common meanings:",
      {table:[["","Formal equality","Substantive equality"],["Main idea","Treat everyone the same way","Look at real outcomes and remove barriers"],["Question asked","Does the rule treat people identically?","Does the rule leave some groups worse off in practice?"],["Strength","Simple and clear","Notices hidden barriers"],["Criticism","Same treatment can keep old disadvantages in place","Harder to measure; people disagree about which outcomes count"]]},
      "Most modern equality laws use both ideas. The rest of this lesson shows how."
    ]},
    {h:"What anti-discrimination law covers", body:[
      "**[[anti-discrimination-law|Anti-discrimination law]]** forbids treating people worse because of certain traits. The law calls these protected grounds or [[protected-characteristic|protected characteristics]]. The lists differ by country. Common ones are race, sex, religion, disability, age and where you come from. Some lists also include sexual orientation, gender identity, pregnancy, marriage, language or social class.",
      "For example, the United Kingdom’s Equality Act 2010 has a list of nine. They are age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, and sexual orientation. Other countries’ lists are shorter or longer.",
      "These laws usually apply in specific areas of life: work, education, housing, health care, and access to shops and public services. Several UN treaties support them:",
      {list:[
        "a convention against racial discrimination (1965)",
        "a convention on unfair treatment of women (1979, often called CEDAW)",
        "a convention on the rights of disabled people (2006)"
      ]},
      "In Sociology (Units 1–4) you saw [[discrimination]] and prejudice as patterns in society ({{prejudice-discrimination|more here}}). This lesson looks at the laws that try to limit them."
    ]},
    {h:"Direct and indirect discrimination", body:[
      "Equality law usually separates two kinds of discrimination.",
      {list:[
        "**[[direct-discrimination|Direct discrimination]]:** openly treating someone worse because of a protected trait. Example: a landlord who says “No tenants of that religion.”",
        "**[[indirect-discrimination|Indirect discrimination]]:** a rule for everyone that hits one group much harder, without a good reason. Example: the height rule in this lesson’s first question."
      ]},
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="20" text-anchor="middle">Two kinds of discrimination</text><rect class="d-rose" x="14" y="34" width="312" height="118" rx="10" stroke-width="2"/><text x="170" y="58" text-anchor="middle">Direct</text><text class="s" x="170" y="80" text-anchor="middle">The rule or decision names the group:</text><text class="s" x="170" y="98" text-anchor="middle">“no applicants over 50”</text><rect class="d-panel" x="40" y="110" width="120" height="30" rx="6" stroke-width="1"/><text class="s" x="100" y="130" text-anchor="middle">Group A: in</text><rect class="d-panel" x="180" y="110" width="120" height="30" rx="6" stroke-width="1"/><text class="s" x="240" y="130" text-anchor="middle">Group B: out</text><rect class="d-gold" x="14" y="166" width="312" height="150" rx="10" stroke-width="2"/><text x="170" y="190" text-anchor="middle">Indirect</text><text class="s" x="170" y="212" text-anchor="middle">The same rule for everyone…</text><text class="s" x="170" y="230" text-anchor="middle">“must be 180 cm or taller”</text><text class="s" x="170" y="252" text-anchor="middle">…but the effect is unequal:</text><rect class="d-sage" x="40" y="264" width="120" height="38" rx="6" stroke-width="1"/><text class="s" x="100" y="288" text-anchor="middle">most of A pass</text><rect class="d-rose" x="180" y="264" width="120" height="38" rx="6" stroke-width="1"/><text class="s" x="240" y="288" text-anchor="middle">few of B pass</text></svg>', alt:"Two boxes. Direct: the rule names the group, for example no applicants over 50. Group A is in and Group B is out. Indirect: the same rule for everyone, for example must be 180 cm or taller. But the effect is unequal: most of Group A pass and few of Group B pass.", cap:"Direct discrimination is in the rule itself. Indirect discrimination is in the rule’s effect."},
      "Indirect discrimination is not always unlawful. Most legal systems allow a rule with an unequal effect if the employer or authority can **justify** it. The usual test has two parts:",
      {ol:[
        "Does the rule pursue a **legitimate aim**, such as safety or a real need of the job?",
        "Is the rule a **proportionate** way to reach that aim? Could a less harmful rule work?"
      ]},
      "This is the same kind of reasoning as the proportionality test in Lesson 3.",
      {ex:"A delivery company requires drivers to lift 25 kg boxes. Of 200 women who applied, 50 passed the lifting test. Of 300 men, 240 passed.\n\n**Step 1. Compare pass rates.**\nWomen: 50 ÷ 200 = 0.25 = **25%**\nMen: 240 ÷ 300 = 0.80 = **80%**\nThe rule has a clearly unequal effect on women.\n\n**Step 2. Legitimate aim?** Drivers do lift heavy boxes, so worker safety and doing the job are legitimate aims.\n\n**Step 3. Proportionate?** Ask whether a less harmful option exists. If most boxes weigh under 10 kg and carts are available, a 25 kg test goes further than the job needs. If drivers really must lift 25 kg alone every day, the test may be justified.\n\n**Conclusion:** the numbers show unequal impact. Whether it is unlawful depends on the facts about the job.\n\n**Common mistake:** stopping at Step 1. Unequal numbers start the inquiry; they don’t finish it.", label:"Worked example: testing for indirect discrimination"}
    ]},
    {h:"Reasonable accommodation", body:[
      "Sometimes equal treatment means **changing** something for one person. A worker who uses a wheelchair can’t reach a third-floor office without an elevator or a ground-floor desk.",
      "**[[reasonable-accommodation|Reasonable accommodation]]** means making changes that remove such a barrier for a disabled person. The change must not be too heavy a burden. The UN convention on the rights of disabled people (2006) goes further. It says that refusing such a change is itself a kind of discrimination.",
      "Examples include changing working hours, giving a worker software that reads the screen aloud, allowing a support animal, or moving a meeting to a room without steps. What is “reasonable” depends on cost, the size of the employer and the benefit. Courts and equality bodies decide hard cases.",
      "Some countries also require accommodation of religion, for example time off for prayer or religious holidays. Rules on this vary widely."
    ]},
    {h:"Affirmative action: a debated tool", body:[
      "**[[affirmative-action|Affirmative action]]** gives extra help or saved places to groups that have faced unfair treatment. It is also called positive action, or reservations in India. Countries use it in very different ways.",
      {list:[
        "**India:** Article 15(4) of the constitution allows special measures for some groups. They include classes that are behind in social and school terms, and Scheduled Castes and Scheduled Tribes. India reserves a share of places for some of these groups in public universities, government jobs and legislatures.",
        "**Brazil:** a 2012 law (Law 12,711) reserves at least half of the places at federal universities for students who finished high school in public schools. Within that half, there are shares for poorer families and for Black, mixed-race and Indigenous students. Changes in 2016 and 2023 added people with disabilities and *quilombola* students (from communities founded by people who escaped slavery).",
        "**South Africa:** the Employment Equity Act (1998) applies to larger employers. They must plan how to hire and promote more people from groups held back under apartheid.",
        "**Malaysia:** the [[new-economic-policy|New Economic Policy]] began in 1971. Since then, some rules have favored the Malay and other Indigenous groups, who form the majority.",
        "**United States:** in 2023 the Supreme Court ruled on how Harvard and the University of North Carolina chose students. It held that their use of race in admissions was unlawful under the Equal Protection Clause (and, for private Harvard, a federal civil rights law). The ruling still lets applicants write about how race has affected their own lives."
      ]},
      "The debate has serious arguments on each side.",
      {table:[["Arguments for","Arguments against"],["It corrects the effects of past and present discrimination that formal equality leaves in place.","It treats individuals by group membership, which some see as discrimination in itself."],["Diverse classrooms, workplaces and legislatures benefit everyone.","Benefits may go mainly to better-off members of the group."],["Evidence from several countries shows gains in access for target groups.","It may cause resentment, or stigma for people who would have succeeded anyway."]]},
      "Researchers study the effects in each country, and results differ by design and context. When you discuss the topic, attribute views to their holders and look at the specific program, its aims and its evidence.",
      {key:"Equality law forbids open and hidden unfair treatment. Countries disagree most about when unequal treatment can be used to reach equality."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A rule that treats everyone the same can’t discriminate.","It can, if it hits one group much harder without a good reason. This is indirect discrimination."],["Discrimination requires bad intent.","Indirect discrimination is about effect. Intent isn’t needed."],["Any unequal statistics prove unlawful discrimination.","Unequal results start the check. The rule may still be fair if it has a good aim and goes no further than needed."],["Every country lists the same protected grounds.","Lists differ widely between countries."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["equality-before-the-law","anti-discrimination-law","direct-discrimination","indirect-discrimination","reasonable-accommodation","affirmative-action","discrimination","protected-characteristic"]}
    ]}
   ],
   try:[
    {id:"e2u20-l8-x1", after:0, type:"mcq", q:"A town gives the same small grant to every school, rich or poor. Which idea of equality does this follow most clearly?", options:[
      {t:"Formal equality: everyone gets identical treatment", ok:true, why:"Right. The rule treats each school the same. A substantive view would ask whether poorer schools still lag behind."},
      {t:"Substantive equality: it looks at real outcomes for each school", why:"Substantive equality looks at outcomes and might give more to schools with greater needs."},
      {t:"Affirmative action", why:"Affirmative action gives extra help to disadvantaged groups. Here everyone gets the same."},
      {t:"Indirect discrimination", why:"Nothing here shows a disadvantage to a protected group; it is simply equal treatment."}
    ]},
    {id:"e2u20-l8-x2", after:2, type:"sort", q:"Is each situation **direct** or **indirect** discrimination (if not justified)?", buckets:["Direct","Indirect"], items:[
      {t:"A restaurant refuses to serve customers of one nationality.", b:0, why:"The decision openly names a protected group."},
      {t:"A company requires all staff to work Saturdays, which many members of one faith can’t do.", b:1, why:"The rule applies to everyone but hits one religious group hardest."},
      {t:"A job ad says “men only” for a clerical post.", b:0, why:"The rule openly excludes people because of sex."},
      {t:"A school requires fluent speech in the national language for a cleaning job.", b:1, why:"The rule looks neutral. But it hits people from other countries hardest, and the job doesn’t need it."},
      {t:"A landlord refuses to rent to anyone over 60.", b:0, why:"The rule names an age group directly."}
    ]},
    {id:"e2u20-l8-x3", after:2, type:"number", q:"A fire service uses a running test. Of 160 women applicants, 48 pass. Of 240 men, 192 pass. What is the pass rate for women, as a percentage?", answer:30, tol:0.1, unit:"%", why:"48 ÷ 160 = 0.30 = **30%**. For men, 192 ÷ 240 = 80%. The gap shows unequal impact, so the service must show the test is a proportionate way to check a real job need.", wrongs:[
      {v:80, tol:0.1, why:"80% is the men’s pass rate (192 ÷ 240)."},
      {v:20, tol:0.1, why:"20% is 48 ÷ 240: you divided by the number of men instead of women."},
      {v:48, tol:0.1, why:"48 is the number of women who passed, not a percentage. Divide by 160."}
    ], hint2:"Pass rate = number who passed ÷ number who applied × 100."},
    {id:"e2u20-l8-x4", after:3, type:"mcq", q:"Mei is deaf. Her employer runs all staff training as audio-only videos. She asks for captions. What does reasonable accommodation require?", options:[
      {t:"Adding captions or a sign-language interpreter, unless that would be an undue burden", ok:true, why:"Correct. Removing the barrier is usually reasonable; captions are low-cost for most employers."},
      {t:"Nothing, because the same videos are shown to everyone", why:"The same treatment for all keeps Mei out. Under the UN disability convention, refusing such a change is a kind of discrimination."},
      {t:"Excusing Mei from all training", why:"This would exclude her rather than remove the barrier."},
      {t:"Paying Mei less because she needs help", why:"This would be discrimination because of disability."}
    ]},
    {id:"e2u20-l8-x5", after:4, type:"match", q:"Match each country to its approach to affirmative action described in this lesson.", pairs:[
      ["India","Reserved places in public universities, government jobs and legislatures","Allowed by Article 15(4) and related articles."],
      ["Brazil","A 2012 law reserving at least half of federal university places for public-school students","With shares for Black, mixed-race, Indigenous and low-income students."],
      ["South Africa","Employment Equity Act requiring plans to improve representation","Passed in 1998, after apartheid."],
      ["United States","A 2023 Supreme Court ruling against race-conscious university admissions","It concerned Harvard and the University of North Carolina."]
    ]},
    {id:"e2u20-l8-x6", after:4, type:"explain", q:"Present one argument for and one argument against affirmative action, without taking a side.", size:"3–4 sentences", model:"Supporters say affirmative action fixes the effects of past and present unfair treatment. Equal rules alone leave those effects in place, they argue, and mixed groups help everyone. Critics say that judging people by their group is itself unfair. They add that the benefits may go mainly to better-off members of a group. The evidence differs by country and by how a program is designed.", points:["Gives an argument for", "Gives an argument against", "Attributes each view to supporters or critics", "Notes that evidence depends on the program or country"]}
   ],
   apply:{
    intro:"Look at how equality law is written where you live. Don’t share your own experiences of discrimination with anyone unless you choose to.",
    tasks:[
     {t:"List the protected grounds", how:[
       "Find your country’s constitution on constituteproject.org. Or find its main equality law on an official government site.",
       "List the protected grounds it names.",
       "Compare your list with the UK’s nine characteristics in this lesson. Note grounds that appear in one list but not the other."
     ], write:"Law or constitution… Protected grounds… Grounds only in my list… Grounds only in the UK list…"},
     {t:"Spot a possible indirect effect", how:[
       "Think of a neutral-looking rule you know from a workplace, school or public service (a dress code, working hours, a language rule, a fitness test).",
       "Note which group, if any, it might disadvantage more than others.",
       "Write the legitimate aim the rule might serve, and one less harmful option."
     ], write:"Rule… Group that might be affected… Possible aim… Less harmful option…"}
    ],
    proof:"A list of protected grounds from one law, compared with the UK list. One rule that looks neutral, with its possible effects, its aim and a less harmful option."
   },
   read:[
    {book:"ospol", where:"Chapter 7 “Civil Rights”, sections 7.2 “Political Culture and Majority-Minority Relations”, 7.3 “Civil Rights Abuses” and 7.5 “How Do Governments Bring About Civil Rights Change?”", note:"Read them after this lesson. They cover how majorities and minorities relate and how governments change civil rights law."}
   ]
  },
  /* ===================== LESSON 9 · Freedom of expression and its limits ===================== */
  {id:"e2u20-l9", title:"Freedom of expression and its limits", minutes:75,
   hook:{q:"In 2019, the Pew Research Center looked at 198 countries and territories. About how many had laws or policies against blasphemy (insulting God, a religion or sacred things)?", options:["Almost none: fewer than 1 in 20","About 1 in 10","About 4 in 10","Almost all of them"], answer:2, reveal:"**About 4 in 10: 79 of 198 (40%).** They were found in every region: 18 in sub-Saharan Africa, 17 in Asia and the Pacific, 14 in Europe, 12 in the Americas and 18 in the Middle East and North Africa. In the same year, New Zealand and Greece repealed theirs. Countries draw the limits of free expression in very different places. This lesson describes those differences without judging them."},
   goals:[
     "Explain three classic reasons for protecting freedom of expression",
     "Describe what Articles 19 and 20 of the ICCPR allow and require",
     "Compare how several countries limit hate speech, lies about people and blasphemy. Don’t rank them",
     "Apply the six factors of the Rabat Plan of Action to a case of possible incitement"
   ],
   learn:[
    {h:"Why protect expression?", body:[
      {lead:"Kenji writes a blog post saying a new city bus plan is badly designed. Should the city be able to fine him for it?"},
      "**[[freedom-of-expression|Freedom of expression]]** is the right to hold opinions. It is also the right to look for, receive and share facts and ideas in any form: speech, writing, art, the press and the internet. There are three classic reasons for protecting it:",
      {list:[
        "**Finding the truth.** In *On Liberty* (1859), John Stuart Mill argued that silencing an opinion is wrong even if the opinion is false. Open debate tests ideas, and true ideas become clearer when they are challenged.",
        "**Self-government.** Voters can only choose well if they can hear facts and arguments, including criticism of the government. A free press can expose abuse of power (Lesson 11).",
        "**Personal freedom and dignity.** Expressing yourself is part of being a free person: your beliefs, your art, your identity."
      ]},
      "Almost everyone agrees with these reasons in general. Disagreement starts when speech harms others. People can be hurt by threats, by lies about them, and by hatred aimed at their group. The question every legal system must answer is **where to draw the line**."
    ]},
    {h:"The international standard", body:[
      "Article 19 of the ICCPR sets out the right in three parts:",
      {ol:[
        "Everyone has the right to **hold opinions** without interference. This part has no exceptions.",
        "Everyone has the right to express themselves. This includes looking for, receiving and sharing facts and ideas of all kinds, in any media.",
        "This right may be limited, but only by **law** and only where **necessary**. The limit must protect the rights or good name of others, or national security, public order, public health or morals."
      ]},
      "So, under Article 19, a limit must pass three tests: it is set by law, it serves one of the listed aims, and it is necessary. This is similar to the proportionality test in Lesson 3.",
      "Article 20 adds two things that states **must** ban by law. The first is propaganda for war. The second is “advocacy of national, racial or religious hatred that constitutes incitement to discrimination, hostility or violence.” In plain words: calls to hate a group that push people to harm or exclude it.",
      "Article 20 sets a high bar. Offensive or shocking speech is not automatically incitement. To help courts and lawmakers, UN experts agreed the **Rabat Plan of Action** in 2012. It proposes six factors to judge whether speech reaches the level of criminal incitement:",
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="20" text-anchor="middle">Rabat Plan: six factors for incitement</text><rect class="d-sage" x="14" y="34" width="150" height="80" rx="10" stroke-width="2"/><text x="89" y="62" text-anchor="middle">1. Context</text><text class="s" x="89" y="84" text-anchor="middle">tensions, history,</text><text class="s" x="89" y="100" text-anchor="middle">who is at risk</text><rect class="d-sage" x="176" y="34" width="150" height="80" rx="10" stroke-width="2"/><text x="251" y="62" text-anchor="middle">2. Speaker</text><text class="s" x="251" y="84" text-anchor="middle">their position and</text><text class="s" x="251" y="100" text-anchor="middle">influence</text><rect class="d-lup" x="14" y="126" width="150" height="80" rx="10" stroke-width="2"/><text x="89" y="154" text-anchor="middle">3. Intent</text><text class="s" x="89" y="176" text-anchor="middle">meant to stir up</text><text class="s" x="89" y="192" text-anchor="middle">hatred, not careless</text><rect class="d-lup" x="176" y="126" width="150" height="80" rx="10" stroke-width="2"/><text x="251" y="154" text-anchor="middle">4. Content</text><text class="s" x="251" y="176" text-anchor="middle">what was said,</text><text class="s" x="251" y="192" text-anchor="middle">and its form</text><rect class="d-gold" x="14" y="218" width="150" height="80" rx="10" stroke-width="2"/><text x="89" y="246" text-anchor="middle">5. Extent</text><text class="s" x="89" y="268" text-anchor="middle">how public, how far</text><text class="s" x="89" y="284" text-anchor="middle">it spread</text><rect class="d-rose" x="176" y="218" width="150" height="80" rx="10" stroke-width="2"/><text x="251" y="246" text-anchor="middle">6. Likelihood</text><text class="s" x="251" y="268" text-anchor="middle">a real risk of harm</text><text class="s" x="251" y="284" text-anchor="middle">soon</text><text class="s" x="170" y="320" text-anchor="middle">All six are weighed together.</text></svg>', alt:"Six boxes in a grid. 1. Context: tensions, history, who is at risk. 2. Speaker: their position and influence. 3. Intent: meant to stir up hatred, not careless. 4. Content: what was said and its form. 5. Extent: how public, how far it spread. 6. Likelihood: a real risk of harm soon. A note says all six are weighed together.", cap:"The Rabat Plan’s six factors help separate offensive speech from incitement."}
    ]},
    {h:"Common kinds of limits", body:[
      "Almost every country limits some speech. The most common kinds of limit are:",
      {table:[["Kind of limit","What it covers"],["Incitement and threats","Speech meant and likely to cause violence or crime"],["[[hate-speech|Hate speech]]","Speech that attacks or demeans people because of who they are; definitions differ widely"],["[[defamation|Defamation]]","False statements of fact that damage a person’s reputation; civil in some countries, also criminal in others"],["[[blasphemy-law|Blasphemy]]","Speech seen as insulting God, a religion or sacred things"],["Security and secrets","Revealing military or state secrets; supporting terrorism"],["Others","Contempt of court, obscenity, privacy, protecting children, false advertising"]]},
      "Two ideas help to compare limits:",
      {list:[
        "**Prior restraint** stops speech before it happens, for example by requiring approval before publishing. Punishment afterward deals with speech that has already happened. Many legal systems are much more suspicious of prior restraint.",
        "The **chilling effect**: vague or harsh laws can make people stay silent even about lawful topics, because they fear the cost of being wrong."
      ]},
      "The UN Human Rights Committee watches over the ICCPR. In 2011 it said that states should think about taking defamation out of criminal law. It added that prison is never a suitable penalty for it (General Comment 34)."
    ]},
    {h:"How countries draw the line", body:[
      "Democracies draw the line in different places. Each choice reflects history and values. Here are four examples, each with the reasons its supporters give and the main criticism.",
      {list:[
        "**United States.** The First Amendment says Congress shall make no law “abridging the freedom of speech, or of the press”. In *Brandenburg v. Ohio* (1969), the Supreme Court held that advocacy of force or law-breaking is protected unless it is aimed at inciting **imminent** lawless action and is **likely** to produce it. Most hateful speech is therefore protected, though true threats, incitement and defamation are not. Supporters see this as the best defense against government abuse; critics argue it leaves targeted groups unprotected.",
        "**Germany.** Article 5 of the Basic Law protects expression, but says it is limited by general laws, by laws protecting young people, and by “the right to personal honour”. The Criminal Code (section 130) punishes incitement to hatred against groups, and denial of the Holocaust. Supporters link this to Germany’s history and to protecting human dignity (Article 1); critics worry about where such limits stop.",
        "**India.** Article 19(1)(a) of the constitution protects speech. Article 19(2) allows “reasonable restrictions” for listed reasons. The reasons include India’s sovereignty and unity, the security of the state, friendly relations with other countries, and public order. Others are decency or morals, respect for courts, defamation, and stirring up crime. Supporters say these limits help keep peace in a large and diverse country. Critics say broad words such as “public order” can be used against people who criticize the government.",
        "**Kenya.** Article 33 of the 2010 constitution protects expression. Then it says what the right does not cover: propaganda for war, incitement to violence, hate speech, and calls to hatred that harm others. Supporters link these limits to the violence that followed the 2007 election. Critics say “hate speech” is hard to define and can be applied unevenly."
      ]},
      "**Blasphemy laws** show another dividing line. Pew found them in 79 of 198 countries and territories in 2019, in every world region. Penalties ranged from fines to death. Some countries have repealed such laws: New Zealand and Greece in 2019. Ireland removed blasphemy from its constitution by referendum in 2018, and a 2019 act abolished the offense from January 2020. Supporters of these laws argue they protect religious believers and public peace; critics argue that they limit debate and are often used against minorities.",
      {tip:"When you compare countries, describe the rule, the reason its supporters give, and the main criticism. That is how political scientists stay neutral on contested limits."}
    ]},
    {h:"Expression online", body:[
      "Much speech today happens on platforms owned by private companies. Two different kinds of rules apply:",
      {list:[
        "**Company rules** (terms of service). Companies remove posts and close accounts under their own rules. In most countries, a company’s moderation is not state censorship in a legal sense, though it shapes what people can say.",
        "**State laws for platforms.** Some states require platforms to act on illegal content. Germany passed a Network Enforcement Act in 2017; since 2024, EU rules have replaced most of it. The European Union’s Digital Services Act (2022) sets rules for large platforms, including how they handle illegal content and complaints."
      ]},
      "Supporters say such laws make platforms responsible for harm on their services. Critics worry that heavy fines push companies to remove lawful speech to be safe. Rules change quickly, so check the date of any information you read.",
      {ex:"An invented case: after a flood, a local radio host with a large audience says on air: “People from the northern villages caused this. They should be driven out tonight.” That evening, a crowd gathers near a northern village. Apply the six Rabat factors.\n\n**1. Context:** a crisis, raised tensions, and a group that can be blamed. High risk.\n**2. Speaker:** a well-known host with influence over listeners.\n**3. Intent:** “driven out tonight” is a call to action, not a careless remark.\n**4. Content:** it blames a whole group and calls for expulsion.\n**5. Extent:** broadcast widely to a large audience.\n**6. Likelihood:** a crowd gathered the same evening. Harm was likely and soon.\n\n**Conclusion:** all six factors point toward incitement. Many legal systems, including those with very broad speech protection, would treat this as unprotected.\n\n**Compare:** a private blog post that says “I dislike people from the north”, read by a few people, with no call to action. It may be offensive, but most factors point away from incitement.\n\n**Common mistake:** deciding by the content alone. The test looks at the whole situation.", label:"Worked example: applying the Rabat factors"}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Free expression means there can be no limits.","Almost every legal system has some limits; they differ in where and how they are drawn."],["Any offensive speech is hate speech under international law.","Article 20 requires bans only on calls to hatred that push people to harm a group. Offensive speech is often protected."],["Countries that limit hate speech don’t value free expression.","They balance it differently, often for historical reasons."],["A platform removing a post is the same as state censorship.","Usually it is a private company applying its own rules, though state laws can shape those rules."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["freedom-of-expression","hate-speech","defamation","blasphemy-law","proportionality","limitation-clause"]}
    ]}
   ],
   try:[
    {id:"e2u20-l9-x1", after:1, type:"mcq", q:"Under Article 19 of the ICCPR, which part of the right has **no** exceptions?", options:[
      {t:"The right to hold opinions without interference", ok:true, why:"Correct. Article 19(1) protects holding opinions with no exceptions. Limits apply only to expressing them."},
      {t:"The right to publish any information", why:"Publishing is part of expression, which can be limited by law for listed aims."},
      {t:"The right to say anything online", why:"Online expression has the same protection and the same possible limits as offline expression."},
      {t:"The right to protest", why:"Assembly is a separate right in Article 21, and it can be limited."}
    ]},
    {id:"e2u20-l9-x2", after:1, type:"sort", q:"Under Article 19(3), could a state lawfully aim to protect each of these, if the limit is set by law and necessary?", buckets:["A listed aim","Not a listed aim"], items:[
      {t:"Other people’s reputations", b:0, why:"“The rights or reputations of others” is listed."},
      {t:"Public health", b:0, why:"Public health is listed."},
      {t:"The governing party’s popularity", b:1, why:"Protecting a party from criticism is not a listed aim; criticism of government is central to free expression."},
      {t:"National security", b:0, why:"National security is listed, though limits must still be necessary."},
      {t:"A minister’s feelings", b:1, why:"Officials must accept more criticism, not less. Hurt feelings are not a listed aim."},
      {t:"Public order", b:0, why:"Public order is listed."}
    ]},
    {id:"e2u20-l9-x3", after:3, type:"number", q:"Pew found blasphemy laws in 79 of 198 countries and territories in 2019. What percentage is that? Round to the nearest whole number.", answer:40, tol:0.5, unit:"%", why:"79 ÷ 198 = 0.399 → **40%**, or about 4 in 10.", wrongs:[
      {v:79, tol:0.5, why:"79 is the number of countries and territories, not the percentage. Divide by 198."},
      {v:60, tol:0.5, why:"60% is the share **without** blasphemy laws (100 − 40)."},
      {v:2.5, tol:0.5, why:"That is 198 ÷ 79. Divide the part (79) by the whole (198)."}
    ], hint2:"Percentage = part ÷ whole × 100."},
    {id:"e2u20-l9-x4", after:3, type:"match", q:"Match each country to how its law draws the line, as described in this lesson.", pairs:[
      ["United States","Calls to break the law are protected, unless aimed at and likely to cause law-breaking very soon","From *Brandenburg v. Ohio* (1969)."],
      ["Germany","Incitement to hatred against groups and Holocaust denial are crimes","Section 130 of the Criminal Code."],
      ["India","“Reasonable restrictions” for listed interests such as public order and defamation","Article 19(2) of the constitution."],
      ["Kenya","The constitution says expression does not extend to hate speech or incitement to violence","Article 33(2) of the 2010 constitution."]
    ]},
    {id:"e2u20-l9-x5", after:4, type:"mcq", q:"A famous singer with millions of followers posts a joke that many people find offensive about a religion. There is no call to action, and no unrest follows. Using the Rabat factors, what is the best judgment?", options:[
      {t:"It is unlikely to reach the level of incitement: there is no intent to stir up violence and no likely harm", ok:true, why:"Right. The speaker is influential and the reach is wide, but intent and likelihood of harm point away from incitement. Offense alone is not incitement."},
      {t:"It is incitement, because the speaker is famous", why:"Influence is one factor of six. Without intent or likely harm, it doesn’t reach the threshold."},
      {t:"It is incitement, because many people were offended", why:"Offense is not the test. Article 20 is about incitement to discrimination, hostility or violence."},
      {t:"The Rabat factors don’t apply to jokes", why:"The factors apply to any expression; here they point away from incitement."}
    ]},
    {id:"e2u20-l9-x6", after:4, type:"explain", q:"Two democracies treat hate speech very differently. Describe the two approaches and the main reason each side gives, without saying which is better.", size:"3–5 sentences", model:"The United States protects most hateful speech and punishes only incitement to imminent lawless action, true threats and similar cases. Supporters say that giving the government power to decide which ideas are hateful is risky, and that bad ideas are best answered by more speech. Germany makes incitement to hatred against groups and Holocaust denial crimes. Supporters link this to its history and to protecting human dignity. Each approach has critics: one is said to leave groups unprotected, the other to risk limiting debate.", points:["Describes a broad-protection approach (such as the US)", "Describes a stricter approach (such as Germany)", "Gives the main reason supporters of each give", "Doesn’t rank them"]}
   ],
   apply:{
    intro:"Compare how two countries protect and limit expression. This is reading only; you don’t need to post or publish anything.",
    tasks:[
     {t:"Compare two constitutions", how:[
       "On constituteproject.org, open two constitutions from different regions.",
       "Find the article on freedom of expression in each.",
       "Copy the words that allow limits, and list the aims each one names."
     ], write:"Country 1: article… limits and aims… Country 2: article… limits and aims… One difference…"},
     {t:"Read one platform’s rules", how:[
       "Open the public rules of a social media platform you know. They may be called terms of service or community rules.",
       "Find its rule on hateful content or threats.",
       "Note how it defines the problem, and compare it with Article 20 of the ICCPR."
     ], write:"Platform and date… How it defines hateful content… Broader or narrower than Article 20?…"}
    ],
    proof:"Notes that compare the free speech articles of two constitutions. One platform’s rule on hateful posts, compared with Article 20."
   },
   read:[
    {book:"ospol", where:"Chapter 4 “Civil Liberties”, section 4.3 “The Right to Privacy, Self-Determination, and the Freedom of Ideas”", note:"Read it after this lesson. Its part on the freedom of ideas covers speech and religion, mostly with US examples."}
   ]
  },
  /* ===================== LESSON 10 · Privacy and surveillance ===================== */
  {id:"e2u20-l10", title:"Privacy and surveillance", minutes:70,
   hook:{q:"In 1983, West Germany planned a national census with detailed questions. What stopped parts of it?", options:["A computer failure","The census staff went on strike","The Federal Constitutional Court ruled that parts of it broke basic rights","A treaty with neighboring countries"], answer:2, reveal:"**The Federal Constitutional Court.** In its judgment of 15 December 1983, the court said people have a right to decide, in principle, what happens to their personal data. It called this “informational self-determination”. The census went ahead years later with stronger safeguards. The ruling shaped data protection law across Europe. This lesson looks at privacy, surveillance and the tests that courts use to judge them."},
   goals:[
     "Describe the main areas that privacy protects, using Article 17 of the ICCPR",
     "Name landmark privacy decisions and laws from several countries",
     "Tell targeted surveillance from bulk surveillance",
     "Apply the usual tests for lawful surveillance: a clear law, a good aim, need and balance, outside approval, and oversight"
   ],
   learn:[
    {h:"What privacy protects", body:[
      {lead:"Think of the things you would not want a stranger to see: your messages, your health records, your bank details, the inside of your home."},
      "Privacy is the freedom to keep some parts of your life to yourself, and to control who knows what about you. Article 17 of the ICCPR says: “No one shall be subjected to arbitrary or unlawful interference with his privacy, family, home or correspondence.” Everyone has the right to the protection of the law against such interference.",
      "Privacy covers several areas:",
      {list:[
        "**The body:** for example, medical tests or searches of a person.",
        "**The home and family life:** police entering a home, or the state interfering in family choices.",
        "**Communications:** letters, calls, messages and emails.",
        "**Information:** data about you, such as health records, where you go, what you buy and what you do online."
      ]},
      "The [[right-to-privacy|right to privacy]] is qualified, not absolute (Lesson 2). The state may interfere, but only in ways that are lawful and not arbitrary. International Studies, Unit 11, looks at privacy in global human rights politics ({{digital-rights-surveillance}})."
    ]},
    {h:"Landmarks from several countries", body:[
      "Courts and lawmakers in many countries have shaped privacy law.",
      {table:[["Where","Landmark","What it established"],["Germany","Census judgment, Federal Constitutional Court, 15 December 1983","A right to “informational self-determination”. In principle, people decide how their data are used"],["India","*Puttaswamy*, Supreme Court, 24 August 2017","All nine judges agreed that privacy is a basic right in the constitution"],["United States","Fourth Amendment (1791)","Protection against unreasonable searches. A search usually needs a warrant from a judge, based on good grounds"],["European Union","General Data Protection Regulation (GDPR), applied from 25 May 2018","Detailed rules on how organizations may collect and use personal data, with rights for people and large fines"]]},
      "Many other countries have their own data protection laws. Brazil, Kenya, South Africa, India and Japan are some of them. Often an independent body enforces the law. Digital Foundations (Track 1) explains what these laws mean for everyday users ({{data-protection-laws}}). That includes people’s [[data-subject-rights|rights over their data]].",
      {key:"Privacy is about control: who may watch you, enter your space, or use information about you, and under what rules."}
    ]},
    {h:"Surveillance: targeted and bulk", body:[
      "Surveillance means watching or collecting information about people, often in secret. States use it to prevent and solve crimes, to stop terrorism and to protect national security. Companies also collect large amounts of data about their users.",
      "There are two broad kinds of state surveillance:",
      {list:[
        "**Targeted surveillance** focuses on specific people or places linked to a suspected crime or threat. Example: tapping the phone of a suspect after a judge approves it.",
        "**Bulk surveillance**, also called [[mass-surveillance|mass surveillance]], collects data about large numbers of people, most of whom are not suspected of anything. The data are then searched for useful information. Example: collecting the records of all phone calls passing through a country."
      ]},
      "Supporters of broad surveillance powers argue that modern threats move fast and hide in large networks, so states need wide tools. Critics point to four risks:",
      {list:[
        "**Abuse:** data can be used against journalists, opponents or minorities.",
        "**Chilling effects:** people who think they are watched may avoid lawful speech, meetings or searches (Lesson 9).",
        "**Errors:** wrong matches, for example by facial recognition, can lead to wrongful stops or arrests.",
        "**Function creep:** data collected for one purpose are later used for others."
      ]},
      "Most courts accept that some surveillance is needed. The debate is about the rules and safeguards."
    ]},
    {h:"The tests for lawful surveillance", body:[
      "Courts and UN bodies use a set of tests, similar to the proportionality test in Lesson 3. Surveillance that interferes with privacy should pass all of them:",
      {fig:'<svg viewBox="0 0 340 430"><defs><marker id="e2u20-l10-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">Is this surveillance lawful?</text><rect class="d-sage" x="20" y="32" width="300" height="54" rx="10" stroke-width="2"/><text x="170" y="54" text-anchor="middle">1. Legality</text><text class="s" x="170" y="74" text-anchor="middle">a clear, public law allows it</text><rect class="d-sage" x="20" y="102" width="300" height="54" rx="10" stroke-width="2"/><text x="170" y="124" text-anchor="middle">2. Legitimate aim</text><text class="s" x="170" y="144" text-anchor="middle">e.g. serious crime, national security</text><rect class="d-lup" x="20" y="172" width="300" height="54" rx="10" stroke-width="2"/><text x="170" y="194" text-anchor="middle">3. Necessary and proportionate</text><text class="s" x="170" y="214" text-anchor="middle">no less intrusive way; harm fits the aim</text><rect class="d-gold" x="20" y="242" width="300" height="54" rx="10" stroke-width="2"/><text x="170" y="264" text-anchor="middle">4. Independent approval</text><text class="s" x="170" y="284" text-anchor="middle">a judge or independent body signs off</text><rect class="d-rose" x="20" y="312" width="300" height="70" rx="10" stroke-width="2"/><text x="170" y="334" text-anchor="middle">5. Oversight and remedies</text><text class="s" x="170" y="354" text-anchor="middle">reviews, reports, a way to complain;</text><text class="s" x="170" y="370" text-anchor="middle">often notice afterward</text><path class="d-ink" d="M170 87L170 100" fill="none" stroke-width="2" marker-end="url(#e2u20-l10-a)"/><path class="d-ink" d="M170 157L170 170" fill="none" stroke-width="2" marker-end="url(#e2u20-l10-a)"/><path class="d-ink" d="M170 227L170 240" fill="none" stroke-width="2" marker-end="url(#e2u20-l10-a)"/><path class="d-ink" d="M170 297L170 310" fill="none" stroke-width="2" marker-end="url(#e2u20-l10-a)"/><text class="s" x="170" y="410" text-anchor="middle">Failing any step makes it unlawful.</text></svg>', alt:"Five boxes joined by arrows. 1. Legality: a clear, public law allows it. 2. Legitimate aim: for example serious crime or national security. 3. Necessary and proportionate: no less intrusive way, and the harm fits the aim. 4. Independent approval: a judge or independent body signs off. 5. Oversight and remedies: reviews, reports, a way to complain, often notice afterward. A note says failing any step makes it unlawful.", cap:"A checklist used, in different words, by many courts and UN bodies."},
      {list:[
        "**Legality** means more than “some law exists”. The law must be public and clear enough that people can foresee when they might be watched.",
        "**Necessity and proportionality** ask whether a less intrusive method would work, and whether the harm to privacy fits the seriousness of the aim. Reading everyone’s messages to catch minor crimes would fail.",
        "**Independent approval** usually means a judge. Some systems use special commissioners or tribunals.",
        "**Oversight** includes reports to parliament, inspections and courts that can hear complaints."
      ]},
      "Courts apply these tests to bulk powers too. In 2021, the European Court of Human Rights looked at an earlier UK system for collecting messages in bulk. It found that the system did not have enough safeguards. But it also said that bulk collection is not unlawful in itself."
    ]},
    {h:"A case to test", body:[
      {ex:"An invented city plans to put facial recognition cameras in all train stations. The system would compare every passenger’s face with a list of wanted people. The police chief alone decides who goes on the list. Images of everyone would be kept for five years. Apply the five tests.\n\n**1. Legality:** is there a clear, public law? The plan is a police policy only. **Weak.**\n**2. Legitimate aim:** finding wanted people for serious crimes is a legitimate aim. **Passes.**\n**3. Necessary and proportionate:** it scans millions of people who are not suspected of anything. It keeps their images for five years. Could the city keep only the matches and delete the rest at once? Could it limit the list to serious crimes? **Likely fails as designed.**\n**4. Independent approval:** the police chief alone controls the list. **Fails.**\n**5. Oversight:** the plan has no reporting, no audits, and no way to complain. **Fails.**\n\n**A redesign that could pass more tests:** a law passed by an elected body. A list limited to serious crimes and approved by a judge. Instant deletion of images that don’t match. Public yearly reports, and an independent body for complaints.\n\n**Common mistake:** judging only the aim. Most surveillance plans have a good aim. The tests ask about the means and the safeguards.", label:"Worked example: testing a surveillance plan"},
      "Countries reach different answers on cases like this. Some cities and countries have limited police use of facial recognition in public places; others use it widely. Rules change quickly, so check the date of any information you find.",
      {h:"Companies and data"},
      "Privacy rules also apply to companies. Apps, shops and websites collect large amounts of data. Some of it is given freely, such as a name. Some is collected in the background, such as location or which pages you read. Data protection laws like the GDPR set rules for this. Organizations need a legal reason to use personal data. They must collect only what they need, keep it safe, and delete it when it is no longer needed. People have rights to see their data and, in some cases, to have it deleted.",
      "Companies and states are also linked. Police and security agencies can ask companies for data, often with a court order. So the tests for lawful surveillance matter for company data too."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["“If you have nothing to hide, you have nothing to fear.”","Privacy protects against abuse, errors and chilling effects, which can affect people who did nothing wrong."],["Any surveillance allowed by some law is lawful.","The law must be clear and public, and the surveillance must also be necessary, proportionate and overseen."],["Privacy is only about secrets.","It also covers control over data, the home, the body and communications."],["Only states threaten privacy.","Companies also collect large amounts of personal data; data protection laws apply to them too."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["right-to-privacy","mass-surveillance","data-subject-rights","proportionality","judicial-independence"]}
    ]}
   ],
   try:[
    {id:"e2u20-l10-x1", after:0, type:"sort", q:"Which area of privacy does each situation mainly involve?", buckets:["Body","Home and family","Communications","Information"], items:[
      {t:"Police search a person’s pockets at a checkpoint.", b:0, why:"A search of a person concerns bodily privacy."},
      {t:"Officers enter an apartment without a warrant.", b:1, why:"Entering a home concerns the privacy of the home."},
      {t:"An agency reads a person’s emails.", b:2, why:"Emails are correspondence."},
      {t:"A company sells customers’ location history.", b:3, why:"Location data is personal information."},
      {t:"A hospital shares a patient’s test results with an employer.", b:3, why:"Health records are personal information."}
    ]},
    {id:"e2u20-l10-x2", after:1, type:"match", q:"Match each landmark to what it established.", pairs:[
      ["Germany’s census judgment (1983)","A right to informational self-determination","The court said people decide, in principle, about the use of their data."],
      ["India’s *Puttaswamy* decision (2017)","Privacy is a fundamental constitutional right","Nine judges of the Supreme Court agreed."],
      ["The EU’s GDPR (2018)","Detailed rules on using personal data, with rights and large fines","It has applied since 25 May 2018."],
      ["The US Fourth Amendment (1791)","Protection against unreasonable searches and seizures","Searches usually need a warrant."]
    ]},
    {id:"e2u20-l10-x3", after:2, type:"mcq", q:"An agency collects the call records of every phone user in a country and searches them later. What kind of surveillance is this?", options:[
      {t:"Bulk (mass) surveillance", ok:true, why:"Right. It collects data about very large numbers of people, most not suspected of anything."},
      {t:"Targeted surveillance", why:"Targeted surveillance focuses on specific suspects. This covers everyone."},
      {t:"Not surveillance, because only records are collected", why:"Records of who called whom, when and where reveal a lot; collecting them is surveillance."},
      {t:"A census", why:"A census collects data openly for statistics, not secretly for searches."}
    ]},
    {id:"e2u20-l10-x4", after:3, type:"order", q:"Put the five tests for lawful surveillance in the order used in this lesson.", items:[
      {t:"Legality: a clear, public law allows it", why:"First check that a proper law exists."},
      {t:"Legitimate aim: it serves a recognized purpose", why:"Then check the purpose."},
      {t:"Necessary and proportionate: no less intrusive way, and the harm fits the aim", why:"Then check the means against the aim."},
      {t:"Independent approval: a judge or independent body signs off", why:"Then check who authorized it."},
      {t:"Oversight and remedies: reviews and a way to complain", why:"Finally, check the safeguards afterward."}
    ]},
    {id:"e2u20-l10-x5", after:4, type:"spot", q:"Read this invented plan for tracking phones during a disease outbreak. Tap the parts that would likely **fail** the tests for lawful surveillance.", ask:"likely fails", parts:[
      {t:"A new law, debated and published, allows the health ministry to use phone location data.", flag:false, why:"A clear, public law meets the legality test."},
      " ",
      {t:"The purpose is to warn people who were near an infected person.", flag:false, why:"Protecting public health is a legitimate aim."},
      " ",
      {t:"The police may also use the data to investigate any crime.", flag:true, why:"This is function creep: data gathered for health are used for unrelated purposes."},
      " ",
      {t:"The data will be kept with no time limit.", flag:true, why:"Keeping data forever goes beyond what the aim needs, so it is not proportionate."},
      " ",
      {t:"An independent data authority will report to parliament every three months.", flag:false, why:"Regular independent reports are a form of oversight."}
    ]},
    {id:"e2u20-l10-x6", after:4, type:"explain", q:"Someone says: “If you have nothing to hide, you have nothing to fear from surveillance.” Give a fair reply using this lesson.", size:"3–4 sentences", model:"States use surveillance to prevent crime and terrorism, and some of it is lawful and useful. But it can also harm people who did nothing wrong. Data can be misused against journalists or rivals. Wrong matches can lead to wrongful stops. People who feel watched may avoid lawful speech. So most legal systems accept some surveillance but set rules: a clear law, a good aim, need and balance, outside approval and oversight. The question that matters is whether the rules prevent abuse and mistakes.", points:["Names at least one risk for innocent people (abuse, errors, chilling)", "Accepts that some surveillance can be lawful", "Mentions the tests or safeguards", "Avoids taking a political side"]}
   ],
   apply:{
    intro:"Look at privacy rules around you. Don’t share any personal data while doing these tasks.",
    tasks:[
     {t:"Find privacy in a constitution", how:[
       "On constituteproject.org, open any constitution. Search for the words “privacy”, “letters” and “home”.",
       "Copy the article’s main words.",
       "Note any limits it allows, and whether it requires a court order for searches or interception."
     ], write:"Constitution and article… Main words… Limits allowed… Court order required?…"},
     {t:"Read one privacy notice", how:[
       "Choose an app or website you use and open its privacy policy.",
       "Find what data it collects, why, how long it keeps the data, and who it shares the data with.",
       "Note one point that would worry someone who cares about the proportionality test."
     ], write:"App or site… Data collected… Purpose… Time kept… Shared with… One concern…"}
    ],
    proof:"Notes on the privacy article of one constitution. A short summary of one privacy policy, with one concern about balance."
   },
   read:[
    {book:"ospol", where:"Chapter 4 “Civil Liberties”, section 4.3 “The Right to Privacy, Self-Determination, and the Freedom of Ideas”", note:"Read it after this lesson. Its first part covers privacy, mostly with US examples."}
   ]
  },
  /* ===================== LESSON 11 · Corruption and accountability ===================== */
  {id:"e2u20-l11", title:"Corruption and accountability", minutes:70,
   hook:{q:"“Ombudsman”, the name for an official who looks into the public’s complaints about government, is used in many languages. Where does the word come from?", options:["Latin","Swedish","Japanese","Arabic"], answer:1, reveal:"**Swedish.** Sweden’s parliament created its first ombudsman office in 1809 to check that officials obeyed the law. Since then, many countries have created similar offices under many names, such as Public Protector in South Africa or Defensor del Pueblo in Spanish-speaking countries. This lesson looks at corruption and at the tools societies use to hold power to account."},
   goals:[
     "Define corruption and tell its main forms apart",
     "Explain vertical, horizontal and diagonal accountability, with examples of each",
     "Describe what ombudsmen, audit offices, freedom of information laws and a free press do",
     "Explain what the Corruption Perceptions Index measures, what “perceptions” means, and how to read it with care"
   ],
   learn:[
    {h:"What corruption is", body:[
      {lead:"A clerk asks for an extra payment to process a birth certificate. A minister gives a road contract to a cousin’s company. Both are corruption, on very different scales."},
      "Transparency International is a group that works against corruption. It defines **[[corruption]]** as **the abuse of entrusted power for private gain**. “Entrusted” means the power was given to the person to use for others. Instead, they used it for themselves or their friends.",
      {table:[["Form","What it means","Example"],["Bribery","Offering or taking something of value to influence a decision","A payment to pass a driving test"],["Embezzlement","Stealing money one is trusted to manage","An official moves school funds into a private account"],["Nepotism and favoritism","Giving jobs or contracts to family or friends instead of the best candidate","A mayor hires relatives for city posts"],["Extortion","Demanding payment under threat","A police officer demands money to avoid a false fine"],["State capture","Private interests shape laws and rules for their own benefit","A company writes the rules that regulate it"]]},
      "Scholars often separate two scales. **Petty corruption** means small, everyday payments to junior officials. **Grand corruption** means abuse on a large scale by people at the top. Petty corruption affects people’s daily lives. Grand corruption can drain whole budgets.",
      "Corruption harms in several ways. It wastes public money, so roads, schools and clinics get less. It is unfair, because those who pay get better treatment. And it weakens trust in government, and so the [[legitimacy]] of the state. Corruption also breaks the rule of law (Lesson 1): officials place themselves above the rules."
    ]},
    {h:"Accountability: three directions", body:[
      "**[[accountability|Accountability]]** means that people with power must explain their actions. Others can question them and make them face results. Political scientists describe three directions.",
      {fig:'<svg viewBox="0 0 340 400"><defs><marker id="e2u20-l11-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">Three directions of accountability</text><rect class="d-rose" x="100" y="34" width="140" height="50" rx="10" stroke-width="2"/><text x="170" y="56" text-anchor="middle">Government</text><text class="s" x="170" y="74" text-anchor="middle">officials, ministers</text><rect class="d-lup" x="14" y="150" width="120" height="66" rx="10" stroke-width="2"/><text x="74" y="174" text-anchor="middle">Courts, audit</text><text x="74" y="192" text-anchor="middle">office,</text><text x="74" y="208" text-anchor="middle">ombudsman</text><rect class="d-gold" x="206" y="150" width="120" height="66" rx="10" stroke-width="2"/><text x="266" y="174" text-anchor="middle">Free press,</text><text x="266" y="192" text-anchor="middle">civil society</text><rect class="d-sage" x="100" y="292" width="140" height="50" rx="10" stroke-width="2"/><text x="170" y="322" text-anchor="middle">Voters</text><path class="d-ink" d="M134 166L122 84" fill="none" stroke-width="2" marker-end="url(#e2u20-l11-a)"/><path class="d-ink" d="M206 166L218 84" fill="none" stroke-width="2" marker-end="url(#e2u20-l11-a)"/><path class="d-ink" d="M170 290L170 86" fill="none" stroke-width="2" marker-end="url(#e2u20-l11-a)"/><text class="s" x="74" y="236" text-anchor="middle">horizontal</text><text class="s" x="266" y="236" text-anchor="middle">diagonal</text><text class="s" x="178" y="270">vertical (elections)</text><text class="s" x="170" y="372" text-anchor="middle">Each arrow is a way to question</text><text class="s" x="170" y="388" text-anchor="middle">and check those in power.</text></svg>', alt:"Government at the top. An arrow from Voters at the bottom points straight up, labeled vertical (elections). From the left, courts, audit office and ombudsman point at the government, labeled horizontal. From the right, free press and civil society point at it, labeled diagonal.", cap:"Vertical, horizontal and diagonal accountability."},
      {list:[
        "**Vertical accountability** runs from citizens to rulers, mainly through elections (Unit 15). Voters can remove leaders they think are corrupt.",
        "**[[horizontal-accountability|Horizontal accountability]]** means state bodies checking other state bodies. Courts, parliaments, audit offices, ombudsmen and anti-corruption agencies all do this. The scholar Guillermo O’Donnell made the term well known in 1998. It is a way for the state to watch itself.",
        "**Diagonal (or social) accountability** comes from outside the state. It works through public pressure from journalists, citizens’ groups, and people who use information laws."
      ]},
      "The directions support each other. A journalist’s report can lead an audit office to investigate, a court to convict, and voters to decide differently at the next election."
    ]},
    {h:"The tools", body:[
      {list:[
        "**[[ombudsman|Ombudsmen]].** An ombudsman is an independent official who looks into the public’s complaints about government bodies. Sweden created the first one for its parliament in 1809. In South Africa, the **Public Protector** may look into wrong conduct in state affairs. It can report on it and order steps to fix it. Most ombudsmen can’t punish anyone. Their power comes from finding facts and making them public.",
        "**[[supreme-audit-institution|Supreme audit institutions]].** These are a country’s top public auditors, such as an auditor-general, a national audit office or a court of audit. They check whether public money was spent legally and well, and they report to the legislature. South Africa’s Auditor-General is one of the independent institutions named in its constitution. Most such bodies belong to an international organization, INTOSAI.",
        "**Anti-corruption agencies.** Some countries have special bodies to look into corruption. Examples are Hong Kong’s Independent Commission Against Corruption (1974) and Indonesia’s Corruption Eradication Commission (2002). People often ask how free from the government such bodies really are. Some have seen their powers cut back.",
        "**[[freedom-of-information-law|Freedom of information laws]].** These give people the right to ask public bodies for documents, with limited exceptions such as security or privacy. Sweden’s Freedom of the Press Act of 1766 included an early right of public access to official documents. India’s Right to Information Act (2005) is widely used. Kenya’s 2010 constitution (Article 35) gives citizens a right of access to information held by the state.",
        "**Asset declarations.** Many countries require senior officials to declare their income and property, so that sudden unexplained wealth can be noticed.",
        "**A free press and protected whistleblowers.** Journalists expose wrongdoing, and laws can protect workers who report it."
      ]},
      "**[[transparency|Transparency]]**, openness about decisions and spending, links all these tools. People can’t hold power to account for what they can’t see. The **UN Convention against Corruption**, adopted in 2003 and in force since 2005, asks states to use many of these tools."
    ]},
    {h:"Measuring corruption: what “perceptions” means", body:[
      "Corruption is hidden. People who pay or take bribes don’t report it. So it is very hard to count directly. Researchers use three main kinds of evidence:",
      {list:[
        "**Perceptions:** what experts and business people believe about the level of corruption.",
        "**Experience surveys:** asking ordinary people whether they had to pay a bribe in the past year.",
        "**Records:** court cases, audits and investigations. These measure enforcement as much as corruption: more cases may mean more corruption, or better police."
      ]},
      "The best-known measure is Transparency International’s **Corruption Perceptions Index (CPI)**. The CPI 2025 was published on 10 February 2026. It scores 182 countries and territories from **0 (highly corrupt) to 100 (very clean)**. It measures how much corruption people **believe** there is in the **public sector**. Each score combines at least three of 13 data sources. These are surveys and reports by experts and business people, from bodies such as the World Bank and the World Economic Forum. The global average in the 2025 index was 42.",
      "Transparency International itself lists what the CPI does **not** measure. The list includes what ordinary citizens go through, tax fraud, and money laundering. It also leaves out corruption in private companies and in the informal economy.",
      {ex:"An invented country, Merala, appears in four CPI-style sources. After rescaling to 0–100, its scores are 38, 45, 41 and 40.\n\n**Step 1. Add the scores:** 38 + 45 + 41 + 40 = 164\n**Step 2. Divide by the number of sources:** 164 ÷ 4 = **41**\n\nNext year Merala scores 43. Has corruption fallen?\n\n**Step 3. Think about uncertainty.** The sources disagree with each other (38 to 45). A change of 2 points can come from one source changing its survey, not from real change. Transparency International publishes a margin of error for each score and advises checking whether a change is statistically significant.\n**Step 4. Remember what is measured.** A higher score means experts and business people **perceive** less public sector corruption. That may or may not match what ordinary citizens experience.\n\n**Common mistake:** treating a small score change, or a change in rank, as proof that corruption rose or fell.", label:"Worked example: averaging sources and reading a change"},
      {tip:"This unit doesn’t list country scores. If you look them up, write down the year and the source, and look at the score and its margin of error, not only the rank."}
    ]},
    {h:"Debates about corruption", body:[
      "Researchers and practitioners disagree on several points:",
      {list:[
        "**Culture or institutions?** Some explanations stress social norms, such as expectations of gifts or duties to family. Many scholars argue that institutions matter more: when rules, pay and checks change, behavior changes too.",
        "**Which reforms work?** Strong anti-corruption agencies have had success in some places and were captured or weakened in others. Transparency helps most when people can use the information and act on it.",
        "**Measurement bias.** Critics argue that perception indexes may reflect the views of international business more than those of citizens, and that they can shape a country’s reputation for years. Defenders reply that combining many sources reduces bias, and that the index has drawn attention to a hidden problem."
      ]},
      {key:"Corruption is the abuse of entrusted power. Accountability tools work best together: openness lets people see, and institutions let them act."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The CPI counts corrupt acts.","It combines expert and business perceptions of public sector corruption."],["A country missing from the CPI has no corruption.","It is missing because there are not enough data sources, not because it is clean."],["More corruption cases in court always means more corruption.","It may mean better enforcement. Records measure detection as well as wrongdoing."],["Only elections hold leaders to account.","Courts, audit offices, ombudsmen, the press and citizens’ groups also do this, between elections."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["corruption","accountability","horizontal-accountability","ombudsman","supreme-audit-institution","freedom-of-information-law","transparency","legitimacy"]}
    ]}
   ],
   try:[
    {id:"e2u20-l11-x1", after:0, type:"match", q:"Match each case to the form of corruption.", pairs:[
      ["A tax inspector takes cash to ignore unpaid taxes","Bribery","Something of value is exchanged to influence a decision."],
      ["A hospital manager moves medicine money into a private account","Embezzlement","Stealing funds one is trusted to manage."],
      ["A governor gives all senior posts to relatives","Nepotism","Family is favored over the best candidates."],
      ["A mining company drafts the law that sets its own royalties","State capture","Private interests shape the rules themselves."]
    ]},
    {id:"e2u20-l11-x2", after:1, type:"sort", q:"Which direction of accountability does each example show?", buckets:["Vertical","Horizontal","Diagonal"], items:[
      {t:"Voters remove a mayor at the next election.", b:0, why:"Citizens hold rulers to account through elections."},
      {t:"The auditor-general reports that a ministry overspent its budget.", b:1, why:"One state body checks another."},
      {t:"A newspaper publishes leaked contracts.", b:2, why:"Pressure comes from outside the state through public information."},
      {t:"A court convicts a former minister of fraud.", b:1, why:"Courts are state bodies that check other parts of the state."},
      {t:"A citizens’ group uses an information law to publish school spending.", b:2, why:"Civil society uses information to press for answers."}
    ]},
    {id:"e2u20-l11-x3", after:2, type:"mcq", q:"Fatima believes a government office lost her pension file through carelessness and won’t answer her letters. Which body is designed for this kind of complaint?", options:[
      {t:"An ombudsman", ok:true, why:"Right. Ombudsmen investigate complaints from the public about unfair or unlawful treatment by government bodies."},
      {t:"The supreme audit institution", why:"Auditors check public accounts and spending, not individual complaints."},
      {t:"The constitutional court, first of all", why:"A constitutional court answers questions about the constitution. For poor service, an ombudsman is the usual first step."},
      {t:"An anti-corruption agency", why:"Nothing suggests corruption here; it is a complaint about careless administration."}
    ]},
    {id:"e2u20-l11-x4", after:3, type:"number", q:"A country appears in five CPI-style sources, with scores of 52, 47, 55, 50 and 46. What is the simple average?", answer:50, tol:0, unit:"points", why:"52 + 47 + 55 + 50 + 46 = 250. Then 250 ÷ 5 = **50**.", wrongs:[
      {v:250, tol:0, why:"250 is the total. Divide by the number of sources (5)."},
      {v:62.5, tol:0, why:"That divides by 4. There are five sources."},
      {v:9, tol:0, why:"9 is the range (55 − 46), not the average."}
    ], hint2:"Add all the scores, then divide by how many there are."},
    {id:"e2u20-l11-x5", after:3, type:"spot", q:"A news article reports on the CPI. Tap the claims that misread the index.", ask:"misreads the index", parts:[
      {t:"The index scores countries from 0 (highly corrupt) to 100 (very clean).", flag:false, why:"This is the CPI’s scale."},
      " ",
      {t:"Our country’s score rose by one point, which proves bribery has fallen.", flag:true, why:"A one-point change may be within the margin of error, and the CPI measures perceptions, not bribes paid."},
      " ",
      {t:"The index is based on surveys of experts and business people.", flag:false, why:"Its sources are expert and business assessments."},
      " ",
      {t:"A neighboring country isn’t in the index, so it must have no corruption.", flag:true, why:"Countries are left out when there are fewer than three sources, not because they are clean."},
      " ",
      {t:"The index also measures money laundering by private banks.", flag:true, why:"The index makers say it leaves out money laundering. It also leaves out bribes between private firms."}
    ]},
    {id:"e2u20-l11-x6", after:3, type:"explain", q:"Explain to a friend what the “perceptions” in the Corruption Perceptions Index means, and why the index uses perceptions at all.", size:"3–4 sentences", model:"The CPI doesn’t count corrupt acts. It combines surveys and assessments in which experts and business people say how corrupt they believe a country’s public sector is. It uses perceptions because corruption is hidden: people who pay or take bribes don’t report it, and court cases measure enforcement as well as wrongdoing. So the scores are informed estimates, and they may differ from what ordinary citizens experience.", points:["Says it combines views of experts and business people", "Says it doesn’t count corrupt acts directly", "Explains that corruption is hidden, so direct counts are hard", "Notes a limit, such as not reflecting citizens’ experience"]}
   ],
   apply:{
    intro:"Find the accountability tools in one country. These tasks are reading only. Don’t file complaints or requests as part of this exercise.",
    tasks:[
     {t:"Map the accountability bodies", how:[
       "Choose a country. Search for its ombudsman (or similar office), its supreme audit institution, and any anti-corruption agency.",
       "For each, note its official name, who appoints its head, and who it reports to.",
       "Place each one on the diagram from this lesson: horizontal or diagonal."
     ], write:"Country… Ombudsman… Audit body… Anti-corruption agency… Appointed by… Reports to…"},
     {t:"Read one audit or ombudsman report summary", how:[
       "On one of those bodies’ websites, find a recent annual report or press release.",
       "Note one problem it found, the public body involved, and what it recommended.",
       "Note whether the report says if earlier recommendations were followed."
     ], write:"Report and date… Problem found… Body involved… Recommendation… Follow-up…"}
    ],
    proof:"A map of three bodies that check power in one country. Who picks their heads, and who they report to. Notes on one dated report."
   },
   read:[
    {book:"ospol", where:"Chapter 10 “Executives, Cabinets, and Bureaucracies”, section 10.7 “What Are the Purpose and Function of Bureaucracies?”, and Chapter 12 “The Media”, section 12.1 “The Media as a Political Institution: Why Does It Matter?”", note:"Background reading: how bureaucracies are organized and why the press matters for accountability. The book has no section on corruption measures."}
   ]
  },
  /* ===================== LESSON 12 · States of emergency, and a send-off ===================== */
  {id:"e2u20-l12", title:"States of emergency, and a send-off", minutes:75,
   hook:{q:"South Africa’s constitution sets a time limit on a state of emergency. How long can it last before parliament must vote to extend it?", options:["7 days","21 days","6 months","As long as the president decides"], answer:1, reveal:"**21 days.** After that, the National Assembly must vote to extend it, for up to three months at a time. The first extension needs a majority of members; later ones need at least 60%. Each vote needs a public debate, and courts can review the declaration. Many constitutions limit emergency powers like this. This lesson explains why, and then closes the Political Science primer."},
   goals:[
     "Explain why states use emergency powers and what those powers usually include",
     "Describe the limits set by Article 4 of the ICCPR, including rights that can never be suspended",
     "Compare the safeguards in two constitutions and calculate the votes they require",
     "Look back over the Political Science primer and plan where to go next"
   ],
   learn:[
    {h:"Why emergencies need special rules", body:[
      {lead:"A cyclone destroys a coastal city. Roads are blocked, and looting begins. The normal process of passing a law in parliament takes weeks. What should the government be allowed to do tonight?"},
      "Wars, disasters, disease and violent unrest can move faster than normal law-making. So most legal systems allow a **[[state-of-emergency|state of emergency]]**. This is a short-term legal status that gives the government extra powers in a crisis.",
      "Emergency powers often include:",
      {list:[
        "making rules by decree, without a normal vote in parliament;",
        "curfews and limits on movement, travel or gatherings;",
        "using the armed forces to support the police;",
        "taking control of property or supplies;",
        "in some systems, detaining people with fewer checks, or postponing elections."
      ]},
      "The idea is very old. The Roman Republic could appoint a **dictator** in a crisis, but only for a fixed time, usually up to six months. The problem is still the same today. Leaders need enough power to act fast. But they must not keep that power once the crisis ends.",
      "In 1922 the German legal theorist Carl Schmitt wrote that the sovereign is the one “who decides on the exception”. In his view, the person who can declare an emergency holds the real power. Schmitt later supported the Nazi regime, and many scholars study his ideas partly as a warning. Most modern constitutions take the opposite approach: the emergency itself is governed by law."
    ]},
    {h:"The international limits", body:[
      "Article 4 of the ICCPR allows states to **[[derogation|derogate]]** from (temporarily suspend) some of their obligations during an emergency. But it sets strict conditions:",
      {list:[
        "There must be a public emergency that **threatens the life of the nation**, and it must be **officially proclaimed**.",
        "Measures may go only as far as **strictly required** by the situation.",
        "They must not treat people differently only because of race, color, sex, language, religion or social origin. They must also fit the state’s other duties under international law.",
        "The state must **notify** other states through the UN Secretary-General, saying which rights it is suspending and why."
      ]},
      "Some rights may **never** be suspended, even in war. Article 4 lists them:",
      {table:[["Article","Right that can’t be suspended"],["6","The right to life"],["7","Freedom from torture and cruel, inhuman or degrading treatment"],["8 (1, 2)","Freedom from slavery and servitude"],["11","No prison just for failing to pay a contract debt"],["15","No punishment under laws made after the act (no retroactive crimes)"],["16","Recognition as a person before the law"],["18","Freedom of thought, conscience and religion"]]},
      "Experts later wrote more detailed guidance on how to read these limits, such as the **Siracusa Principles** (1984). Regional treaties in Europe and the Americas have similar rules."
    ]},
    {h:"Safeguards in constitutions", body:[
      "Constitutions set their own rules for emergencies. Compare two from Africa:",
      {table:[["Safeguard","South Africa (section 37)","Kenya (Article 58)"],["First period","Up to 21 days","Up to 14 days"],["Each extension","Up to 3 months, by the National Assembly","Up to 2 months, by the National Assembly"],["Votes needed","First: a majority of members. Later: at least 60% of members","First: at least two-thirds of all members. Later: at least three-quarters"],["Court review","Any competent court may decide whether the declaration is valid","The Supreme Court may decide on its validity"]]},
      {fig:'<svg viewBox="0 0 340 360"><text x="170" y="20" text-anchor="middle">How long before parliament must vote?</text><text x="20" y="54">South Africa</text><rect class="d-sage" x="20" y="64" width="84" height="34" rx="6" stroke-width="2"/><text class="s" x="62" y="86" text-anchor="middle">21 days</text><rect class="d-gold" x="108" y="64" width="212" height="34" rx="6" stroke-width="2"/><text class="s" x="214" y="86" text-anchor="middle">then up to 3 months per vote</text><text class="s" x="20" y="122">1st extension: majority of members</text><text class="s" x="20" y="140">later: at least 60% of members</text><line class="d-soft" x1="20" y1="162" x2="320" y2="162" stroke-width="1"/><text x="20" y="194">Kenya</text><rect class="d-sage" x="20" y="204" width="56" height="34" rx="6" stroke-width="2"/><text class="s" x="48" y="226" text-anchor="middle">14 d</text><rect class="d-gold" x="80" y="204" width="200" height="34" rx="6" stroke-width="2"/><text class="s" x="180" y="226" text-anchor="middle">then up to 2 months per vote</text><text class="s" x="20" y="262">1st extension: two-thirds of all members</text><text class="s" x="20" y="280">later: at least three-quarters</text><line class="d-soft" x1="20" y1="300" x2="320" y2="300" stroke-width="1"/><text class="s" x="170" y="326" text-anchor="middle">In both, courts can review the declaration.</text><text class="s" x="170" y="344" text-anchor="middle">Each extension needs a new vote.</text></svg>', alt:"Two timelines. South Africa: a first period of 21 days, then up to 3 months per vote; the first extension needs a majority of members, later ones at least 60%. Kenya: a first period of 14 days, then up to 2 months per vote; the first extension needs two-thirds of all members, later ones at least three-quarters. In both, courts can review the declaration, and each extension needs a new vote.", cap:"Two constitutions that limit emergencies by time, votes and courts."},
      "Notice the design. The first period is short, so the government can act fast. Each extension needs a new vote, so parliament must keep agreeing. Kenya’s later extensions need **larger** majorities, so a long emergency needs support from beyond the governing side. Courts can check whether the emergency is real.",
      {ex:"An invented country, Tarven, copies Kenya’s rules. Its parliament has 240 members. How many votes are needed for each extension?\n\n**First extension:** at least two-thirds of all members.\n240 × 2 ÷ 3 = **160 votes**\n\n**Later extensions:** at least three-quarters of all members.\n240 × 3 ÷ 4 = **180 votes**\n\nSay the governing parties hold 150 seats. They can’t extend the emergency alone, even once. They need 10 more votes for the first extension. They need 30 more for later ones.\n\n**Common mistake:** counting only the members present on the day. These rules say “all members”, so absent members still count in the total. If the result is not a whole number, round **up**. Two-thirds of 250 is 166.67, so 167 votes are needed.", label:"Worked example: counting the votes for an extension"},
      "Other safeguards are common too. Some constitutions forbid changing the constitution or closing parliament during an emergency. Some say emergency rules end by themselves when the emergency ends. And **sunset clauses** make emergency laws expire on a set date."
    ]},
    {h:"When emergencies last", body:[
      "Political scientists worry most about two risks.",
      {list:[
        "**Abuse:** an emergency declared to silence opponents, delay elections or avoid courts. This is one of the tools of [[democratic-backsliding|democratic backsliding]] and of [[rule-by-law|rule by law]].",
        "**Normalization:** emergency powers that become ordinary law. France, for example, was under a state of emergency from November 2015, after terrorist attacks in Paris, until November 2017. When it ended, a new law placed some of its powers in ordinary law. Supporters said this kept needed tools with more safeguards; critics said the exception had become permanent."
      ]},
      "The COVID-19 pandemic from 2020 tested these rules worldwide. Many governments declared emergencies or used special health laws to limit movement and gatherings. Some notified the UN of derogations under Article 4; many others did not. Courts in several countries reviewed the measures, and studies compared how well legislatures kept watch. People still debate which measures were necessary and proportionate.",
      {key:"Emergency powers are a test of the rule of law. The best designs give speed for a short time, then require repeated approval, court review and respect for rights that can never be suspended."}
    ]},
    {h:"A send-off for the Political Science primer", body:[
      "This is the last lesson of the Political Science primer. Thank you for working through it.",
      "Look at how far you have come. In **Unit 13** you asked what politics is. You met power, authority and [[legitimacy]], the state, ideas about society and theories of justice. In **Unit 14** you saw how constitutions divide power. You compared unitary and federal states, parliaments and presidents, and the range from democracy to autocracy. In **Unit 15** you studied elections, parties, polls and protest, and you counted seats with real formulas. In this unit you saw how law limits power. You met rights, courts, legal traditions and fair trials. Then came equality, free speech, privacy, checks on power and emergencies.",
      "You also practiced a way of thinking. Some habits are worth keeping every time you follow politics:",
      {list:[
        "**Ask who holds power, and who checks it.** Look for the courts, auditors, journalists and voters in every story.",
        "**Separate “is” from “ought”.** First describe what is happening; then, separately, judge whether it is good.",
        "**Read the primary text.** A constitution, a judgment or a law is often clearer than a summary of it. Constituteproject.org and courts’ own websites are free.",
        "**Check the date and the source.** Laws, scores and rankings change. Note when and where every number comes from.",
        "**Compare countries.** A rule that seems natural at home may look different next to two other countries’ choices.",
        "**Give every side its strongest case.** Before you disagree with a view, state it the way its supporters would."
      ]},
      "**Where next?** To see these ideas at the global level, go to **International Studies, Units 9–13**. They cover world bodies such as the UN, international law, human rights in world politics, security and peace, and how the world is governed beyond states. Have you done the **Economics primer** yet (Units 9–12 of the Social Science Primers)? It explains the budgets, taxes and markets behind many political choices. And the **Geography and History primers** come next. They will add the places and the past that shape every political system you have studied.",
      "Politics can feel loud and divided. The tools you now have make it possible to follow it calmly: to ask good questions, read the sources, and understand people who see things differently. Keep using them."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["In an emergency, all rights can be suspended.","Some rights, such as freedom from torture and freedom of thought, can never be suspended under Article 4."],["Once declared, an emergency lasts as long as needed.","Many constitutions set short time limits and require new votes to extend it."],["Courts have no role during an emergency.","In many countries, courts can check whether the declaration and the rules made under it are valid."],["Emergency powers always end when the emergency ends.","Some powers move into ordinary law; this is the risk of normalization."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["state-of-emergency","derogation","rule-of-law","rule-by-law","democratic-backsliding","legitimacy"]}
    ]}
   ],
   try:[
    {id:"e2u20-l12-x1", after:0, type:"mcq", q:"What was the main safeguard on the Roman Republic’s dictator?", options:[
      {t:"A fixed time limit, usually up to six months", ok:true, why:"Right. The dictator had wide power, but only for a short, fixed period."},
      {t:"A court that could overturn every decision the dictator made", why:"The safeguard was mainly the time limit, not court review."},
      {t:"An election every week", why:"There were no weekly elections; the limit was time."},
      {t:"There was no limit at all", why:"Roman dictators served for a fixed period, which was the key limit."}
    ]},
    {id:"e2u20-l12-x2", after:1, type:"sort", q:"Under Article 4 of the ICCPR, can each right be suspended in a declared emergency (if strictly required)?", buckets:["Can be suspended","Can never be suspended"], items:[
      {t:"Freedom from torture", b:1, why:"Article 7 is on the list of rights that can never be suspended."},
      {t:"Freedom of movement", b:0, why:"Movement can be limited if strictly required, for example by a curfew."},
      {t:"Freedom of thought, conscience and religion", b:1, why:"Article 18 is on the non-derogable list."},
      {t:"Freedom of peaceful assembly", b:0, why:"Assembly can be limited during an emergency, within strict conditions."},
      {t:"No punishment under laws made after the act", b:1, why:"Article 15 can never be suspended."},
      {t:"The right to life", b:1, why:"Article 6 is non-derogable."}
    ]},
    {id:"e2u20-l12-x3", after:2, type:"number", q:"An invented country copies Kenya’s rule: later extensions of an emergency need at least three-quarters of **all** members. Its parliament has 300 members. How many votes are needed?", answer:225, tol:0, unit:"votes", why:"300 × 3 ÷ 4 = **225 votes**. The rule counts all members, not only those present.", wrongs:[
      {v:200, tol:0, why:"200 is two-thirds of 300. That is the rule for the **first** extension."},
      {v:151, tol:0, why:"151 is a simple majority. Later extensions need three-quarters."},
      {v:75, tol:0, why:"75 is one-quarter of 300: the number who could block, not the number needed."}
    ], hint2:"Multiply the total members by 3, then divide by 4."},
    {id:"e2u20-l12-x4", after:2, type:"match", q:"Match each safeguard to the risk it guards against.", pairs:[
      ["A short first period, such as 14 or 21 days","Leaders keeping power long after the crisis","The government must return to parliament soon."],
      ["Larger majorities for later extensions","One party extending an emergency alone","Broad support is needed for a long emergency."],
      ["Court review of the declaration","An emergency declared without a real crisis","Judges can check whether the conditions are met."],
      ["Rights that can never be suspended","Torture or punishment under new laws during the crisis","Some protections stay in force whatever happens."]
    ]},
    {id:"e2u20-l12-x5", after:3, type:"mcq", q:"A government ends a two-year state of emergency, but on the same day passes an ordinary law that keeps most of its emergency powers. Which risk does this illustrate?", options:[
      {t:"Normalization: emergency powers become part of ordinary law", ok:true, why:"Correct. The exception continues under another name. Supporters and critics may disagree about whether the new safeguards are enough."},
      {t:"Derogation", why:"Derogation means suspending rights while an emergency is in force. Here the emergency has ended."},
      {t:"Judicial review", why:"Judicial review is courts checking laws. Nothing here describes a court."},
      {t:"Prior restraint", why:"Prior restraint is about stopping speech before it is published."}
    ]},
    {id:"e2u20-l12-x6", after:4, type:"explain", q:"Choose two habits from the send-off and explain how you would use them to follow one political news story.", size:"3–5 sentences", model:"I would ask who holds power and who checks it. In a story about a new emergency decree, that means asking whether parliament must approve it and whether courts can review it. I would also read the primary text, such as the decree itself or the constitution’s emergency article on constituteproject.org, instead of relying on a summary. Then I would compare what the decree does with what the constitution allows.", points:["Names two habits from the lesson", "Applies them to a specific kind of story", "Shows a concrete step for each habit", "Stays descriptive rather than taking a political side"]}
   ],
   apply:{
    intro:"Close the primer by reading one more primary text and planning your next steps. This is reading and reflection only.",
    tasks:[
     {t:"Read an emergency clause", how:[
       "On constituteproject.org, open any constitution and search for “emergency”.",
       "Note who declares it, how long it lasts, who must approve extensions and by what majority, and whether courts can review it.",
       "Compare it with South Africa’s and Kenya’s rules in this lesson."
     ], write:"Constitution… Who declares it… How long first… Votes to extend… Can courts check it?… One difference from Kenya or South Africa…"},
     {t:"Plan your next steps", how:[
       "Look back at your notes from Units 13–16.",
       "Write down the three ideas you found most useful, and one question you still have.",
       "Choose your next unit. It could be International Studies, Units 9–13, or the Economics primer. Or wait for the Geography and History primers."
     ], write:"Three useful ideas… One open question… My next unit and why…"}
    ],
    proof:"Notes on one constitution’s emergency rules, compared with South Africa’s and Kenya’s. A short plan with three ideas, one question and your next unit."
   },
   read:[
    {book:"ospol", where:"Chapter 11 “Courts and Law”, section 11.6 “Judicial Review versus Executive Sovereignty”", note:"Background reading: it discusses executive power and how courts can or can’t check it, which is the core issue in emergencies."}
   ]
  }
  ],
  checkpoint:["e2u20-q02","e2u20-q08","e2u20-q14","e2u20-q20","e2u20-q26","e2u20-q32","e2u20-q38","e2u20-q44","e2u20-q50","e2u20-q56","e2u20-q62","e2u20-q68"],
  cpBank:[
   {id:"e2u20-cp01", lesson:"e2u20-l1", level:1, q:"A new rule in an invented country fines people for posts written before the rule existed. Which rule-of-law requirement does it break most clearly?", options:[
     {t:"It must apply to everyone", why:"The rule may apply to everyone. Its problem is about timing."},
     {t:"It must not reach back in time", ok:true, why:"Right. A retroactive rule punishes acts that were legal when done, so no one could obey it."},
     {t:"It must be passed by a large majority", why:"Most laws need only a simple majority. The issue is that the rule reaches back in time."},
     {t:"It must be approved by a judge first", why:"Laws are made by legislatures, not approved in advance by judges."}]},
   {id:"e2u20-cp02", lesson:"e2u20-l2", level:1, q:"Which of these is a **social** right?", options:[
     {t:"Forming or joining a political party of your choice", why:"That is a political right: it concerns taking part in governing."},
     {t:"Freedom of religion", why:"That is a civil right: it protects belief from interference."},
     {t:"Access to basic health care", ok:true, why:"Correct. Health care is a basic need that social rights cover."},
     {t:"A public trial", why:"That is a civil right connected to fair trials."}]},
   {id:"e2u20-cp03", lesson:"e2u20-l6", level:1, q:"In which tradition are lower courts bound to follow the earlier decisions of higher courts?", options:[
     {t:"The civil law tradition", why:"In civil law systems, decisions guide but are rarely formally binding."},
     {t:"Customary law, applied by chiefs and elders in local courts", why:"Customary law rests on community practice, not on a formal system of binding precedent."},
     {t:"Religious law", why:"Religious law rests on sacred texts and their interpretation, not on binding precedent."},
     {t:"The common law tradition", ok:true, why:"Right. Binding precedent (stare decisis) is the hallmark of common law."}]},
   {id:"e2u20-cp04", lesson:"e2u20-l3", level:2, q:"A constitution says a right “may be limited only by a law of general application, to the extent reasonable and justifiable in an open and democratic society”. What is this?", options:[
     {t:"A limitation clause", ok:true, why:"Correct. It sets the conditions under which rights may be limited, like South Africa’s section 36."},
     {t:"A directive principle", why:"A directive principle sets a goal that courts can’t enforce. This clause sets conditions for limits."},
     {t:"A notwithstanding clause", why:"A notwithstanding clause lets a legislature override rights. This clause restricts limits instead."},
     {t:"A declaration of incompatibility", why:"That is a court’s statement under the UK Human Rights Act, not a clause in a constitution."}]},
   {id:"e2u20-cp05", lesson:"e2u20-l4", level:2, q:"A government proposes that the justice minister may reduce the salary of any judge whose rulings “damage national interests”. Which safeguard of independence would this remove?", options:[
     {t:"Assigning cases to judges at random or by fixed rules", why:"Case assignment is about who hears which case. This proposal targets pay."},
     {t:"Written reasons for judgments", why:"Written reasons support accountability; the proposal targets judges’ pay."},
     {t:"Protected pay for judges", ok:true, why:"Right. Pay that can be cut because of rulings lets the government punish judges for what they decide."},
     {t:"The right to appeal", why:"Appeals are for parties, not a safeguard of judges’ pay."}]},
   {id:"e2u20-cp06", lesson:"e2u20-l5", level:2, q:"In Country A, any judge may refuse to apply a law that breaks the constitution. In Country B, judges must send such doubts to one special court. Which pairing is right?", options:[
     {t:"A is weak-form; B is strong-form", why:"The difference described is about who reviews, not about strength."},
     {t:"A is decentralized; B is centralized", ok:true, why:"Correct. In the decentralized model all courts share the power; in the centralized model one constitutional court holds it."},
     {t:"A is centralized; B is decentralized", why:"This reverses the two models."},
     {t:"Neither has judicial review, because judges only apply laws", why:"Both review laws; they just organize it differently."}]},
   {id:"e2u20-cp07", lesson:"e2u20-l7", level:2, q:"Tomás is held by police for nine days. No judge has seen him, and his lawyer’s request for a hearing on the detention is ignored. Which protection is most directly denied?", options:[
     {t:"The right not to be tried twice for the same offense after a final judgment", why:"He hasn’t been tried at all. The issue is detention without a judge."},
     {t:"Freedom of expression", why:"Nothing here concerns speech."},
     {t:"The right to an interpreter", why:"Nothing suggests a language problem."},
     {t:"Habeas corpus: a quick court ruling on the detention", ok:true, why:"Right. ICCPR Article 9 requires prompt access to a judge and a court ruling on lawfulness."}]},
   {id:"e2u20-cp08", lesson:"e2u20-l8", level:2, q:"A bank requires all branch staff to have no gaps in their work history. Many women who took time off for childcare are rejected. The rule doesn’t mention sex. What should be checked next?", options:[
     {t:"Nothing, because the rule is neutral", why:"Neutral words can still have an unequal effect: that is indirect discrimination."},
     {t:"Whether the rule has a fair aim and goes no further than needed", ok:true, why:"Correct. The unequal effect starts the inquiry; justification decides it."},
     {t:"Whether the managers who wrote the rule personally dislike women", why:"Indirect discrimination doesn’t require bad intent."},
     {t:"Whether the bank used affirmative action", why:"Affirmative action helps groups; this rule may disadvantage one."}]},
   {id:"e2u20-cp09", lesson:"e2u20-l9", level:3, q:"A government bans a satirical cartoon of the president, saying it “insults the nation”. Using Article 19(3) and what you learned about the rule of law, what is the strongest concern?", options:[
     {t:"Cartoons are not expression, so Article 19 doesn’t apply", why:"Article 19 covers expression in any form, including art."},
     {t:"Article 20 requires such bans", why:"Article 20 is about war propaganda and calls to hatred. It doesn’t cover jokes about leaders."},
     {t:"Shielding a leader from mockery is not a listed aim; it looks like rule by law", ok:true, why:"Right. This combines Article 19(3)’s listed aims with Lesson 1’s point that rule by law protects rulers."},
     {t:"The ban is acceptable because the president was elected by a majority of voters", why:"Being elected doesn’t remove the limits on restricting speech."}]},
   {id:"e2u20-cp10", lesson:"e2u20-l10", level:3, q:"A new law lets police read any phone messages without a judge if they think it “useful”. The law is public. Which combination of tests is it most likely to fail?", options:[
     {t:"Legality only", why:"The law is public, so legality is partly met. The bigger failures are elsewhere."},
     {t:"Necessity, and independent approval", ok:true, why:"Correct. “Useful” is far below “necessary”, and no judge or independent body approves anything."},
     {t:"None of them, because the law was published and anyone can read it", why:"A public law is only the first test. The means and safeguards must also pass."},
     {t:"Legitimate aim only", why:"Police work can serve legitimate aims. The problem is the means and the missing approval."}]},
   {id:"e2u20-cp11", lesson:"e2u20-l11", level:3, q:"A country’s corruption-perception score rose by 2 points this year, while the share of citizens who said they paid a bribe stayed the same. What is the most careful reading?", options:[
     {t:"Corruption has clearly fallen", why:"A 2-point change may be within the margin of error, and citizens’ experience didn’t change."},
     {t:"The experience survey must be wrong", why:"Different measures capture different things; neither is automatically wrong."},
     {t:"The perception score is meaningless and should simply be ignored from now on", why:"Perception indexes are useful. But they need careful reading, next to other evidence."},
     {t:"There is little evidence of a real change yet", ok:true, why:"Right. Perceptions and experience measure different things, and small changes need caution."}]},
   {id:"e2u20-cp12", lesson:"e2u20-l12", level:3, q:"During an emergency, a government issues a decree that allows detention without any court review and bans one religious minority from praying in public. Under ICCPR Article 4 and this unit’s ideas about courts, which problems stand out?", options:[
     {t:"None, because a declared emergency allows the government to take any measure it wants", why:"Under Article 4, measures must be strictly required and must not discriminate. Some rights can never be suspended."},
     {t:"Only that the decree was not published in a newspaper", why:"Publication matters, but the bigger problems are the missing court check and the targeting of one religion."},
     {t:"No court review, and unequal treatment of one religion", ok:true, why:"Correct. Freedom of religion (Article 18) can never be suspended. Measures must not discriminate. And courts check emergencies."},
     {t:"Only that the minority might protest", why:"The legal problems are in the decree itself, not in any reaction to it."}]}
  ],
  codex:[
   {id:"rule-of-law-concept", title:"The rule of law", aka:["rule of law","rule by law","legality"], tags:["political science","law","rights"],
    summary:"The principle that everyone, including the government, is bound by public, clear laws applied by independent courts, and how it differs from rule by law.",
    levels:{
     starter:[
      "The **[[rule-of-law|rule of law]]** means that the law is above everyone. Rulers and officials must obey the same rules as everyone else. The rules are made in advance and made public. Independent judges decide whether someone broke them.",
      "Think of a soccer match. The rules are written before the game. A referee applies them to both teams. The referee is not one of the players, and no player can change the rules during the game.",
      "The opposite idea is **[[rule-by-law|rule by law]]**. Here the people in power use laws to control others, but they don’t accept that the law limits them. They can change rules at any time or ignore courts.",
      {key:"Under the rule of law, the law binds the rulers too. Under rule by law, it binds only those below them."}
     ],
     builder:[
      "The UN describes the rule of law as a principle of governance. All persons and bodies, public and private, including the state itself, must answer to laws that are made public, enforced equally and judged independently. It lists principles such as supremacy of law, [[equality-before-the-law|equality before the law]], accountability, fairness, [[separation-of-powers|separation of powers]], legal certainty, avoiding arbitrary decisions, participation and transparency.",
      "The World Justice Project (WJP) uses four universal principles: accountability, just law, open government, and accessible and impartial justice.",
      {h:"Thin and thick views"},
      "A **thin** (formal) view asks about the form of law. Lon Fuller’s *The Morality of Law* (1964) gave eight requirements: laws should be general, public, not retroactive, clear, not contradictory, possible to obey, fairly stable, and applied as written. A **thick** (substantive) view adds the protection of basic rights and often democracy. Tom Bingham’s *The Rule of Law* (2010) is a well-known thick account.",
      "The thin view is easier to test, but a state could follow it and still pass cruel laws. The thick view matches what many people mean, but it risks making the term mean “everything good”."
     ],
     pro:[
      {h:"Measuring it"},
      "The **WJP Rule of Law Index** is the best-known measure. Its 2026 edition, published in October 2026, covers 143 countries and jurisdictions. It uses eight factors: constraints on government powers, absence of corruption, open government, fundamental rights, order and security, regulatory enforcement, civil justice and criminal justice. Data for the 2026 edition came from more than 215,000 household surveys and about 3,400 surveys of legal practitioners and experts. The WJP reported that declines outnumbered improvements for the ninth year in a row, with about 62% of countries declining.",
      "Read such indexes with care. A thick definition will lower some countries’ scores compared with a thin one. Survey answers depend on experience, expectations and translation. One overall score can hide strong and weak areas. Small rank differences often mean little; scores and their changes tell more.",
      {h:"History and debate"},
      "Ideas of rulers bound by law appear in Aristotle’s *Politics*, Magna Carta (1215), classical Islamic political thought, and A. V. Dicey’s 1885 account of English law. Han Fei’s Legalism, in ancient China, called for clear laws applied to officials and people, but kept the ruler above them; many scholars treat it as an early theory of rule by law.",
      "Political scientists link the weakening of the rule of law to [[democratic-backsliding|democratic backsliding]]: courts packed, rulings ignored, laws aimed at opponents. Because the line between rule of law and rule by law is a scale, analysts look at practice, not only at the text of laws."
     ]
    },
    related:["courts-judicial-review","corruption-accountability","emergency-powers","international-law"],
    read:[{book:"ospol", where:"Chapter 11 “Courts and Law”, section 11.3 “Types of Legal Systems around the World”"}],
    sources:[{t:"United Nations and the Rule of Law: What is the rule of law?", url:"https://www.un.org/ruleoflaw/what-is-the-rule-of-law/"},{t:"World Justice Project: What is the rule of law?", url:"https://worldjusticeproject.org/about-us/overview/what-rule-law"},{t:"World Justice Project: Rule of Law Index", url:"https://worldjusticeproject.org/rule-of-law-index/"}],
    checked:"2026-12"},
   {id:"rights-categories", title:"Kinds of rights and bills of rights", aka:["civil liberties","civil rights","social rights","bill of rights","limitation clause"], tags:["political science","rights","constitutions"],
    summary:"How rights are sorted (civil, political, social; negative and positive), how bills of rights write them down, and how limitation clauses and the proportionality test decide when they may be limited.",
    levels:{
     starter:[
      "A right is a claim that others must respect. Rights are often sorted into three families:",
      {list:[
        "**Civil rights and liberties** protect the person: life, freedom from torture, belief, speech, privacy and a fair trial.",
        "**[[political-rights|Political rights]]** let people take part in governing: voting, standing for office and joining parties.",
        "**[[social-rights|Social rights]]** cover basic needs: education, health care, housing and social security."
      ]},
      "A **[[bill-of-rights|bill of rights]]** is a list of rights, usually in a constitution, that the state must respect. Most rights can be limited, but only by law, for a good reason, and no more than needed.",
      {key:"Rights tell the state what it must not do to people, and sometimes what it must do for them."}
     ],
     builder:[
      "Two UN treaties of 1966, in force since 1976, follow the families: the ICCPR (civil and political) and the ICESCR (economic, social and cultural). The 1993 Vienna Declaration calls all rights “universal, indivisible and interdependent and interrelated”.",
      "Many textbooks separate **[[civil-liberties|civil liberties]]** (freedoms the state must not take away) from **[[civil-rights|civil rights]]** (equal treatment that the state must secure). Usage differs between countries.",
      "**[[negative-rights|Negative rights]]** ask the state to hold back; **[[positive-rights|positive rights]]** ask it to provide. Holmes and Sunstein’s *The Cost of Rights* (1999) argued that all rights cost money. The UN therefore describes three duties for every right: respect, protect and fulfill.",
      {h:"Writing rights down"},
      "Bills of rights may be **entrenched** in a constitution (Germany, South Africa, Kenya) or **statutory**, an ordinary law (New Zealand’s Bill of Rights Act 1990, the UK’s Human Rights Act 1998). Some constitutions put social goals in **directive principles** that courts can’t enforce directly: India’s Article 37 says its Part IV principles “shall not be enforceable by any court”."
     ],
     pro:[
      {h:"Limitation clauses and proportionality"},
      "A **[[limitation-clause|limitation clause]]** says when rights may be limited. Canada’s Charter (1982), section 1, allows “reasonable limits prescribed by law as can be demonstrably justified in a free and democratic society”. South Africa’s section 36 allows limits only by a law of general application, if reasonable and justifiable in an open and democratic society, considering the purpose, the extent of the limit and less restrictive means.",
      "Courts in many countries apply **[[proportionality]]**, a test that grew in German law: a legitimate aim, a suitable means, necessity (no less harmful way) and balance between benefit and harm. A “no” at any step means the limit fails.",
      {h:"Social rights in court"},
      "South Africa’s sections 26 and 27 give rights of access to housing, health care, food, water and social security, to be realized “progressively” within available resources. Courts usually ask whether the state’s measures are reasonable, rather than ordering a service for each person. Kenya’s Article 43 lists similar rights.",
      {h:"The debate"},
      "Supporters of court-enforced bills of rights stress the protection of minorities and public reasons. Critics such as Jeremy Waldron argue that elected bodies should settle deep disagreements about rights. Both sides want rights protected; they disagree about who should have the last word."
     ]
    },
    related:["courts-judicial-review","equality-discrimination-law","free-expression-limits","human-rights-regime","economic-social-cultural-rights"],
    read:[{book:"ospol", where:"Chapter 4 “Civil Liberties”, sections 4.1 “The Freedom of the Individual” and 4.2 “Constitutions and Individual Liberties”"}],
    sources:[{t:"OHCHR: International Covenant on Civil and Political Rights", url:"https://www.ohchr.org/en/instruments-mechanisms/instruments/international-covenant-civil-and-political-rights"},{t:"Constitute Project: South Africa’s Constitution of 1996 (with amendments through 2012)", url:"https://www.constituteproject.org/constitution/South_Africa_2012"},{t:"Constitute Project: Canada’s Constitution of 1867 (with amendments through 2011)", url:"https://www.constituteproject.org/constitution/Canada_2011"}],
    checked:"2026-12"},
   {id:"courts-judicial-review", title:"Courts, judicial independence and judicial review", aka:["judicial review","constitutional court","judicial independence","due process","fair trial"], tags:["political science","courts","constitutions"],
    summary:"What courts do, how judges are kept independent, how courts review laws in strong and weak forms, and the fair trial guarantees of due process.",
    levels:{
     starter:[
      "Courts settle legal disputes. They decide criminal cases, settle civil disputes, check government actions and interpret the law.",
      "**[[judicial-independence|Judicial independence]]** means judges decide on the law and the facts, without pressure from governments or powerful people. Like a referee, a judge must not depend on one side.",
      "**[[judicial-review|Judicial review]]** lets courts check whether laws and government actions agree with the constitution. In some countries courts can strike down a law. In others they can only say it conflicts with rights, and parliament decides.",
      "**[[due-process|Due process]]** means the state must follow fair procedures before it punishes anyone or takes away their liberty or property.",
      {key:"Courts can only check power if they are independent, and their own power is limited by fair procedure."}
     ],
     builder:[
      {h:"Independence"},
      "Safeguards include security of tenure, protected pay, fair appointment, rule-based case assignment and adequate budgets. South Africa’s constitution gives Constitutional Court judges one non-renewable 12-year term (or until 70), which an act of parliament may extend. Germany’s Federal Constitutional Court, which began work on 7 September 1951, has 16 judges elected by two-thirds majorities in the Bundestag and the Bundesrat, for one 12-year term, with a retirement age of 68. Common threats include court packing, forced early retirement and capture of appointment bodies.",
      {h:"Two models of review"},
      "In the **decentralized** model (United States, from *Marbury v. Madison*, 1803), any court may refuse to apply an unconstitutional law. In the **centralized** model, designed with Hans Kelsen for Austria’s 1920 constitution, a special **[[constitutional-court|constitutional court]]** reviews laws, and other courts refer questions to it. Many countries mix the two.",
      {h:"Fair trials"},
      "ICCPR Article 9 protects against arbitrary arrest and gives the right to challenge detention before a court ([[habeas-corpus|habeas corpus]]). Article 14 guarantees a fair, public hearing by an independent tribunal, the [[presumption-of-innocence|presumption of innocence]], a free interpreter, legal help, the right to examine witnesses and protection from forced confession."
     ],
     pro:[
      {h:"Strong and weak forms"},
      "Mark Tushnet’s distinction: in **[[strong-form-judicial-review|strong-form review]]** (US, Germany, South Africa), a ruling that a law is unconstitutional has effect. South Africa’s section 172 lets courts suspend a declaration of invalidity so parliament can fix the law. In **[[weak-form-judicial-review|weak-form review]]**, the legislature keeps the last word. Under the UK Human Rights Act 1998, section 4(6), a declaration of incompatibility “does not affect the validity, continuing operation or enforcement” of the law. Canada’s Charter allows strong review, but section 33 lets legislatures override certain rights for five-year periods.",
      {h:"Access"},
      "Systems differ in who may ask and when: France’s Constitutional Council reviews many laws before they take effect; Germany allows abstract review and individual constitutional complaints; Colombia’s acción de tutela (Article 86) lets anyone ask any judge to protect a fundamental right, with a decision within ten days.",
      {h:"Debate"},
      "Alexander Bickel (1962) named the “counter-majoritarian difficulty”. Jeremy Waldron argues against strong review in working democracies. John Hart Ely (1980) defended review that protects the conditions of democracy and excluded minorities. Dialogue theories see weak-form and override systems as exchanges between courts and legislatures."
     ]
    },
    related:["rule-of-law-concept","rights-categories","legal-traditions","emergency-powers","international-courts"],
    read:[{book:"ospol", where:"Chapter 11 “Courts and Law”, sections 11.1, 11.2, 11.5 and 11.6"}],
    sources:[{t:"UK legislation: Human Rights Act 1998, section 4", url:"https://www.legislation.gov.uk/ukpga/1998/42/section/4"},{t:"Federal Constitutional Court of Germany: Frequently asked questions", url:"https://www.bundesverfassungsgericht.de/EN/TheFederalConstitutionalCourt/FrequentlyAskedQuestions/frequentlyaskedquestions_node.html"},{t:"Constitutional Court of Austria: 100 years of the Constitutional Court", url:"https://www.vfgh.gv.at/medien/100_Jahre_deutschoesterreichischer_Verfassungsgericht.en.php"}],
    checked:"2026-12"},
   {id:"legal-traditions", title:"Legal traditions of the world", aka:["legal families","common law","civil law","customary law","religious law","mixed legal systems"], tags:["political science","law","comparative"],
    summary:"The five broad types of legal system (common law, civil law, religious law, customary law and mixed systems), how precedent and codes work, and how traditions combine.",
    levels:{
     starter:[
      "Scholars group the world’s legal systems into broad families:",
      {list:[
        "**[[common-law|Common law]]**, from England, where past court decisions ([[precedent]]) guide later cases.",
        "**[[civil-law-system|Civil law]]**, rooted in Roman law, built on long written codes.",
        "**[[religious-law|Religious law]]**, based on sacred texts and how scholars read them.",
        "**[[customary-law|Customary law]]**, based on a community’s accepted practices.",
        "**Mixed systems**, which combine two or more of these."
      ]},
      "Real countries rarely fit one box. Many are mixed.",
      {key:"Legal families are a starting map, not fixed boxes."}
     ],
     builder:[
      {h:"Common law"},
      "It grew from the decisions of royal judges in England after 1066. Under **stare decisis**, lower courts follow the precedents of higher courts, and only the same or a higher court can overturn one. Most common law today is in statutes, which judges interpret. Trials are usually **[[adversarial-system|adversarial]]**. It spread with the British Empire.",
      {h:"Civil law"},
      "It grew from Roman law, collected under Justinian in the 6th century CE. Codes such as France’s Civil Code (1804) and Germany’s BGB (in force 1900) spread widely. Past decisions guide but rarely bind formally, though top courts carry great weight. Trials are often **[[inquisitorial-system|inquisitorial]]**, with judges leading the questioning. China’s first Civil Code took effect in 2021.",
      {h:"Two meanings of “civil law”"},
      "The phrase can mean the Roman-based tradition, or law on private disputes as opposed to criminal law. Check the context."
     ],
     pro:[
      {h:"Religious and customary law"},
      "Many states apply religious law in some areas, often family law: Malaysia’s Syariah courts for Muslims, Israel’s rabbinical courts for Jewish marriage and divorce, and India’s religion-based personal laws. India’s Article 44, a directive principle, asks the state to try to secure a uniform civil code, a long-running debate. When describing Islamic law, scholars separate the sharia (God’s law, the path) from fiqh (human legal understanding), which has several schools.",
      "Constitutions often recognize custom. South Africa’s section 211(3) says courts must apply customary law when applicable, subject to the constitution and relevant legislation. In 2004 (*Bhe*) its Constitutional Court struck down the customary rule of male primogeniture in inheritance. Vanuatu’s constitution says customary law continues to have effect (Article 95) and that custom is the basis of land ownership (Article 74).",
      {h:"Mixed systems and legal pluralism"},
      "South Africa combines Roman-Dutch civil law, English common law and customary law. Scotland, Louisiana and Quebec mix civil and common law; the Philippines and Sri Lanka have several layers. **Legal pluralism** describes the coexistence of several legal orders in one society. Comparative lawyers note convergence: civil law courts rely on case law, and common law systems rely on codified statutes."
     ]
    },
    related:["courts-judicial-review","rule-of-law-concept","rights-categories","religion"],
    read:[{book:"ospol", where:"Chapter 11 “Courts and Law”, section 11.3 “Types of Legal Systems around the World”"}],
    sources:[{t:"OpenStax: Introduction to Political Science (Chapter 11, “Courts and Law”)", url:"https://openstax.org/details/books/introduction-political-science"},{t:"Constitute Project: Vanuatu’s Constitution of 1980 (rev. 1983)", url:"https://www.constituteproject.org/constitution/Vanuatu_1983"},{t:"Constitute Project: South Africa’s Constitution of 1996 (with amendments through 2012)", url:"https://www.constituteproject.org/constitution/South_Africa_2012"}],
    checked:"2026-12"},
   {id:"equality-discrimination-law", title:"Equality and anti-discrimination law", aka:["equality before the law","direct discrimination","indirect discrimination","reasonable accommodation","affirmative action"], tags:["political science","rights","equality"],
    summary:"Equality before the law, formal and substantive equality, direct and indirect discrimination, reasonable accommodation, and the debate about affirmative action in several countries.",
    levels:{
     starter:[
      "**[[equality-before-the-law|Equality before the law]]** means the same laws apply to everyone in the same way. Article 26 of the ICCPR adds that everyone is entitled to the equal protection of the law, without discrimination.",
      "**[[anti-discrimination-law|Anti-discrimination law]]** forbids treating people worse because of protected traits such as race, sex, religion, disability or age. The lists differ by country.",
      "There are two main kinds of discrimination. **[[direct-discrimination|Direct]]** discrimination names the group: “no tenants of that religion”. **[[indirect-discrimination|Indirect]]** discrimination is a rule for everyone that hits one group much harder without a good reason, such as a height rule for an office job.",
      {key:"Equality law looks at both what a rule says and what it does."}
     ],
     builder:[
      {h:"Formal and substantive equality"},
      "Formal equality treats everyone the same way. Substantive equality looks at real outcomes and hidden barriers. Most modern laws use both.",
      {h:"Justifying a rule"},
      "A rule with an unequal effect may still be lawful if it pursues a legitimate aim and is a proportionate way to reach it. The first step is often to compare pass rates. For example, if 25% of women and 80% of men pass a lifting test, the test has an unequal effect; whether it is lawful depends on whether the job really needs it.",
      {h:"Reasonable accommodation"},
      "**[[reasonable-accommodation|Reasonable accommodation]]** means changes that remove a barrier for a disabled person, unless they are an undue burden. The UN Convention on the Rights of Persons with Disabilities (2006) treats refusing it as discrimination. Other key treaties are the conventions on racial discrimination (1965) and discrimination against women (1979).",
      "Protected lists vary. The UK Equality Act 2010 names nine characteristics: age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, and sexual orientation."
     ],
     pro:[
      {h:"Affirmative action around the world"},
      "**[[affirmative-action|Affirmative action]]** takes many forms. India’s constitution (Article 15(4)) allows special provisions for socially and educationally backward classes, Scheduled Castes and Scheduled Tribes, with reservations in education, public jobs and legislatures. Brazil’s 2012 quota law (Law 12,711) reserves at least half of federal university places for public-school students, with sub-quotas by income, race, disability and quilombola status (the last two added in 2016 and 2023). South Africa’s Employment Equity Act (1998) requires larger employers to plan for fairer representation. Malaysia’s policies since the New Economic Policy (1971) favor the bumiputera majority in some areas. In 2023 the US Supreme Court held that the race-conscious admissions programs of Harvard and the University of North Carolina were unlawful under the Equal Protection Clause and federal civil rights law.",
      {h:"Arguments"},
      "Supporters argue it corrects the effects of past and present discrimination and that diversity benefits institutions. Critics argue that classifying individuals by group is itself unfair, and that benefits may go to better-off group members. Evidence differs by program design and country, so careful analysis looks at a specific program’s aims and results.",
      {h:"Enforcement"},
      "Courts, equality bodies and human rights commissions enforce these laws. Researchers use statistics and testing studies, such as sending matched job applications that differ only in a name, to detect discrimination."
     ]
    },
    related:["rights-categories","prejudice-discrimination","minority-and-indigenous-rights","courts-judicial-review"],
    read:[{book:"ospol", where:"Chapter 7 “Civil Rights”, sections 7.2, 7.3 and 7.5"}],
    sources:[{t:"OHCHR: International Covenant on Civil and Political Rights (Article 26)", url:"https://www.ohchr.org/en/instruments-mechanisms/instruments/international-covenant-civil-and-political-rights"},{t:"Constitute Project: India’s Constitution of 1949 (with amendments through 2016)", url:"https://www.constituteproject.org/constitution/India_2016"}],
    checked:"2026-12"},
   {id:"free-expression-limits", title:"Freedom of expression and its limits", aka:["free speech","hate speech","blasphemy laws","defamation","Rabat Plan of Action"], tags:["political science","rights","media"],
    summary:"Why free expression is protected, what ICCPR Articles 19 and 20 allow and require, how countries differ on hate speech, defamation and blasphemy, and the Rabat Plan’s six-factor test for incitement.",
    levels:{
     starter:[
      "**[[freedom-of-expression|Freedom of expression]]** is the right to hold opinions and to look for, receive and share information and ideas. Three classic reasons support it: debate helps find the truth (John Stuart Mill, *On Liberty*, 1859), voters need information to govern themselves, and self-expression is part of personal freedom.",
      "Almost every legal system limits some speech, such as threats, incitement to violence, and false statements that damage a person’s reputation ([[defamation]]). Countries differ most on [[hate-speech|hate speech]] and [[blasphemy-law|blasphemy]].",
      {key:"The question is not whether speech has limits, but where the line is drawn and who draws it."}
     ],
     builder:[
      {h:"The international standard"},
      "ICCPR Article 19 protects holding opinions with no exceptions. Expression may be limited only by law and where necessary to respect the rights or reputations of others, or to protect national security, public order, public health or morals. Article 20 requires states to ban propaganda for war and advocacy of national, racial or religious hatred that constitutes incitement to discrimination, hostility or violence.",
      "The UN Human Rights Committee’s General Comment 34 (2011) says states should consider decriminalizing defamation and that prison is never an appropriate penalty for it.",
      {h:"The Rabat Plan of Action (2012)"},
      "It offers six factors for judging whether speech reaches the threshold of criminal incitement: context, speaker, intent, content, extent of the expression, and likelihood of harm. Offensive speech alone does not meet the threshold.",
      {h:"Two ideas"},
      "**Prior restraint** stops speech before it happens; many systems treat it with special suspicion. A **chilling effect** occurs when vague or harsh laws make people stay silent about lawful topics."
     ],
     pro:[
      {h:"How countries differ (described, not ranked)"},
      {list:[
        "**United States:** under *Brandenburg v. Ohio* (1969), advocacy is protected unless directed to inciting imminent lawless action and likely to produce it. Most hateful speech is protected; true threats, incitement and defamation are not.",
        "**Germany:** Basic Law Article 5(2) limits expression by general laws, youth protection and the right to personal honor; the Criminal Code (section 130) punishes incitement to hatred and Holocaust denial.",
        "**India:** Article 19(2) allows reasonable restrictions for listed interests, including public order, decency or morality, contempt of court, defamation and incitement to an offense.",
        "**Kenya:** Article 33(2) of the 2010 constitution excludes propaganda for war, incitement to violence, hate speech and certain advocacy of hatred from protection."
      ]},
      "**Blasphemy laws:** the Pew Research Center found them in 79 of 198 countries and territories (40%) in 2019, in every region, with 18 of 20 countries in the Middle East and North Africa. New Zealand and Greece repealed theirs in 2019; Ireland removed blasphemy from its constitution by referendum in 2018, and a 2019 act abolished the offense from January 2020.",
      "**Online:** platforms apply their own rules, and some states regulate platforms, such as Germany’s Network Enforcement Act (2017) and the EU’s Digital Services Act (2022). Supporters stress responsibility for harm; critics warn of over-removal of lawful speech. Rules change fast: always check dates."
     ]
    },
    related:["rights-categories","press-freedom-indices","digital-rights-surveillance","courts-judicial-review"],
    read:[{book:"ospol", where:"Chapter 4 “Civil Liberties”, section 4.3 “The Right to Privacy, Self-Determination, and the Freedom of Ideas”"}],
    sources:[{t:"Pew Research Center: Four-in-ten countries and territories worldwide had blasphemy laws in 2019 (2022)", url:"https://www.pewresearch.org/short-reads/2022/01/25/four-in-ten-countries-and-territories-worldwide-had-blasphemy-laws-in-2019-2/"},{t:"UNHCR Information Integrity Toolkit: Special considerations for hate speech (Rabat Plan six-part test)", url:"https://www.unhcr.org/handbooks/informationintegrity/node/922"},{t:"Constitute Project: Kenya’s Constitution of 2010", url:"https://www.constituteproject.org/constitution/Kenya_2010"}],
    checked:"2026-12"},
   {id:"corruption-accountability", title:"Corruption and accountability", aka:["Corruption Perceptions Index","ombudsman","audit office","freedom of information","horizontal accountability"], tags:["political science","governance","measurement"],
    summary:"What corruption is, the three directions of accountability, the tools that check power (ombudsmen, audit offices, information laws, a free press), and how to read the Corruption Perceptions Index.",
    levels:{
     starter:[
      "Transparency International defines **[[corruption]]** as the abuse of entrusted power for private gain. Forms include bribery, embezzlement, nepotism, extortion and state capture. **Petty** corruption is small and everyday; **grand** corruption happens at the top.",
      "**[[accountability|Accountability]]** means those with power must explain their actions to others who can question them and impose consequences. Voters, courts, auditors, ombudsmen and journalists all play a part.",
      "Corruption is hidden, so it is hard to measure. The best-known index measures **perceptions**: what experts and business people believe.",
      {key:"People can only hold power to account for what they can see: transparency comes first."}
     ],
     builder:[
      {h:"Three directions"},
      "**Vertical** accountability runs from voters to rulers through elections. **[[horizontal-accountability|Horizontal]]** accountability, a term made well known by Guillermo O’Donnell (1998), is state bodies checking each other: courts, legislatures, audit offices, ombudsmen, anti-corruption agencies. **Diagonal** (social) accountability comes from the press and civil society.",
      {h:"Tools"},
      {list:[
        "**[[ombudsman|Ombudsmen]]:** Sweden created the first parliamentary ombudsman in 1809. South Africa’s Public Protector can investigate improper conduct in state affairs and take remedial action.",
        "**[[supreme-audit-institution|Supreme audit institutions]]:** auditors-general and courts of audit check public spending and report to legislatures.",
        "**[[freedom-of-information-law|Freedom of information laws]]:** Sweden’s 1766 Freedom of the Press Act included early public access to documents; India’s Right to Information Act dates from 2005; Kenya’s constitution (Article 35) gives a right of access to state information.",
        "**Anti-corruption agencies, asset declarations, a free press and whistleblower protection.**"
      ]},
      "The UN Convention against Corruption was adopted on 31 October 2003 and entered into force on 14 December 2005."
     ],
     pro:[
      {h:"Reading the Corruption Perceptions Index"},
      "The CPI 2025, published on 10 February 2026, scores 182 countries and territories from 0 (highly corrupt) to 100 (very clean); its global average was 42. It measures perceived public sector corruption. Each score combines at least three of 13 data sources: expert and business surveys and assessments from institutions such as the World Bank and the World Economic Forum. Countries with fewer than three sources are left out, which doesn’t mean they are corruption-free.",
      "By Transparency International’s own account, the CPI doesn’t measure citizens’ direct experience, tax fraud, illicit financial flows, enablers such as lawyers and accountants, money laundering, private sector corruption or informal economies.",
      "Each score has a margin of error; small changes may not be statistically significant. Rank changes can reflect other countries’ movements. Complement the CPI with experience surveys (asking people whether they paid a bribe) and with records, remembering that court cases measure enforcement as well as wrongdoing.",
      {h:"Debates"},
      "Scholars debate culture versus institutions as causes, which reforms work, and whether perception indexes reflect international business views more than citizens’ experience. Defenders reply that combining sources reduces bias and draws attention to a hidden problem."
     ]
    },
    related:["rule-of-law-concept","courts-judicial-review","press-freedom-indices","free-expression-limits"],
    read:[{book:"ospol", where:"Chapter 10, section 10.7 “What Are the Purpose and Function of Bureaucracies?”"}],
    sources:[{t:"Transparency International: Corruption Perceptions Index 2025", url:"https://www.transparency.org/en/cpi/2025"},{t:"Transparency International: The ABCs of the CPI: how the scores are calculated", url:"https://www.transparency.org/en/news/how-cpi-scores-are-calculated"},{t:"The Parliamentary Ombudsmen (Sweden): History", url:"https://www.jo.se/en/about-jo/history/"}],
    checked:"2026-12"},
   {id:"emergency-powers", title:"States of emergency and their limits", aka:["state of emergency","derogation","non-derogable rights","emergency powers","sunset clause"], tags:["political science","constitutions","rights"],
    summary:"Why states use emergency powers, the limits in ICCPR Article 4 (including rights that can never be suspended), constitutional safeguards in South Africa and Kenya, and the risks of abuse and normalization.",
    levels:{
     starter:[
      "A **[[state-of-emergency|state of emergency]]** is a short-term legal status that gives a government extra powers during a crisis such as a war, disaster or epidemic. Powers may include decrees, curfews and limits on movement or gatherings.",
      "The risk is that leaders keep the extra power after the crisis. So most constitutions set limits: short time periods, votes in parliament to extend, review by courts, and rights that can never be suspended.",
      "The Roman Republic faced the same problem. It could appoint a dictator in a crisis, but only for a fixed time, usually up to six months.",
      {key:"Good emergency rules give speed for a short time, then require repeated approval."}
     ],
     builder:[
      {h:"ICCPR Article 4"},
      "States may **[[derogation|derogate]]** from some obligations only in a public emergency that threatens the life of the nation and is officially proclaimed; only as far as strictly required; without discrimination solely on grounds such as race, sex or religion; and after notifying other states through the UN Secretary-General.",
      "Some rights can never be suspended: life (Article 6), freedom from torture (7), freedom from slavery and servitude (8, paragraphs 1 and 2), no imprisonment for contract debt (11), no retroactive criminal law (15), recognition as a person before the law (16), and freedom of thought, conscience and religion (18). The Siracusa Principles (1984) give further guidance.",
      {h:"Two constitutions"},
      {table:[["","South Africa (s. 37)","Kenya (Art. 58)"],["First period","21 days","14 days"],["Each extension","Up to 3 months","Up to 2 months"],["Votes","First: majority of members; later: 60%","First: two-thirds of all members; later: three-quarters"],["Courts","Any competent court may decide validity","The Supreme Court may decide validity"]]}
     ],
     pro:[
      {h:"Theory"},
      "Carl Schmitt wrote in 1922 that the sovereign is the one who decides on the exception. Schmitt later supported the Nazi regime, and his account is often read as a warning. Most constitutional designs since 1945 try to bring the emergency under law: time limits, parliamentary votes with rising thresholds, judicial review, non-derogable rights, bans on amending the constitution or dissolving parliament during emergencies, and sunset clauses.",
      "South Africa’s section 37 also requires a public debate for each extension, allows derogation only as strictly required, and sets detention safeguards, including court review within ten days.",
      {h:"Risks"},
      "Political scientists worry about **abuse** (emergencies declared to silence opponents or delay elections, a tool of [[democratic-backsliding|democratic backsliding]]) and **normalization** (emergency powers moving into ordinary law). France’s state of emergency lasted from November 2015 to November 2017; a new law then placed some of its powers in ordinary law, which supporters saw as safeguarded continuity and critics as a permanent exception.",
      "During the COVID-19 pandemic from 2020, many governments used emergency or special health powers. Some notified derogations under Article 4; many did not. Courts and legislatures reviewed measures with very different intensity, and debate continues about which were necessary and proportionate."
     ]
    },
    related:["rule-of-law-concept","courts-judicial-review","rights-categories","regime-types"],
    read:[{book:"ospol", where:"Chapter 11 “Courts and Law”, section 11.6 “Judicial Review versus Executive Sovereignty”"}],
    sources:[{t:"OHCHR: International Covenant on Civil and Political Rights (Article 4)", url:"https://www.ohchr.org/en/instruments-mechanisms/instruments/international-covenant-civil-and-political-rights"},{t:"Constitute Project: South Africa’s Constitution of 1996 (section 37)", url:"https://www.constituteproject.org/constitution/South_Africa_2012"},{t:"Constitute Project: Kenya’s Constitution of 2010 (Article 58)", url:"https://www.constituteproject.org/constitution/Kenya_2010"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"rule-of-law", term:"Rule of law", def:"The principle that everyone, including the government, is bound by laws that are public, clear and applied equally by independent courts.", codex:"rule-of-law-concept"},
   {id:"rule-by-law", term:"Rule by law", def:"Using law as a tool to govern others while the people in power don’t accept that the law limits them.", codex:"rule-of-law-concept"},
   {id:"equality-before-the-law", term:"Equality before the law", def:"The principle that the same laws apply to everyone in the same way, whatever their rank, wealth or group.", codex:"rule-of-law-concept"},
   {id:"accountability", term:"Accountability", def:"Having to explain and justify your decisions to others who can question you and impose consequences, such as voters, courts or a legislature.", codex:"corruption-accountability"},
   {id:"civil-liberties", term:"Civil liberties", def:"Freedoms that protect individuals from the state, such as freedom of speech, religion and movement. In US usage, they limit what government may do.", codex:"rights-categories"},
   {id:"civil-rights", term:"Civil rights", def:"Rights to equal treatment and to take part fully in society without discrimination. In US usage, they require government to act to ensure equality.", codex:"rights-categories"},
   {id:"political-rights", term:"Political rights", def:"Rights to take part in governing, such as voting, standing for office, and joining parties and peaceful assemblies.", codex:"rights-categories"},
   {id:"social-rights", term:"Social rights", def:"Rights to basic goods and services, such as education, health care, housing and social security. Also called economic and social rights.", codex:"rights-categories"},
   {id:"negative-rights", term:"Negative rights", def:"Rights that mainly require others, especially the state, not to interfere, such as freedom from torture or freedom of speech.", codex:"rights-categories"},
   {id:"positive-rights", term:"Positive rights", def:"Rights that require the state to provide something or act, such as education or a fair trial with a free interpreter.", codex:"rights-categories"},
   {id:"bill-of-rights", term:"Bill of rights", def:"A list of rights written into a constitution or a law, which the state must respect. Courts often enforce it.", codex:"rights-categories"},
   {id:"limitation-clause", term:"Limitation clause", def:"A part of a bill of rights that says when and how the state may limit a right, for example only by law and only as far as is reasonable.", codex:"rights-categories"},
   {id:"proportionality", term:"Proportionality (test)", def:"A test courts use to judge limits on rights: the limit must have a legitimate aim, be suitable and necessary for it, and not harm the right more than the aim is worth.", codex:"rights-categories"},
   {id:"judicial-independence", term:"Judicial independence", def:"Judges’ freedom to decide cases on the law and facts, without pressure from governments, parties or other powerful actors.", codex:"courts-judicial-review"},
   {id:"judicial-review", term:"Judicial review", def:"The power of courts to check whether laws or government actions agree with the constitution or other higher law.", codex:"courts-judicial-review"},
   {id:"constitutional-court", term:"Constitutional court", def:"A special court whose main job is to decide constitutional questions, such as whether a law agrees with the constitution.", codex:"courts-judicial-review"},
   {id:"strong-form-judicial-review", term:"Strong-form judicial review", def:"Judicial review in which a court’s ruling that a law is unconstitutional has effect: the law can no longer be applied unless the constitution is changed.", codex:"courts-judicial-review"},
   {id:"weak-form-judicial-review", term:"Weak-form judicial review", def:"Judicial review in which courts can say a law conflicts with rights, but the legislature keeps the final word.", codex:"courts-judicial-review"},
   {id:"common-law", term:"Common law", def:"A legal tradition from England in which judges’ past decisions (precedent) are an important source of law alongside statutes.", codex:"legal-traditions"},
   {id:"civil-law-system", term:"Civil law system", def:"A legal tradition, rooted in Roman law, built on comprehensive written codes. Judges apply the codes, and past decisions guide but rarely bind.", codex:"legal-traditions"},
   {id:"precedent", term:"Precedent", def:"A past court decision that courts follow in later similar cases. Following precedent is called stare decisis.", codex:"legal-traditions"},
   {id:"religious-law", term:"Religious law", def:"Law based on religious texts and their interpretation, such as Islamic law or Jewish law. Many states apply it in some areas, often family law.", codex:"legal-traditions"},
   {id:"customary-law", term:"Customary law", def:"Rules that grow from a community’s long-standing practices and are accepted as binding, often applied by local or traditional authorities.", codex:"legal-traditions"},
   {id:"adversarial-system", term:"Adversarial system", def:"A trial system in which each side gathers and presents its own evidence and a neutral judge (and sometimes a jury) decides. Typical of common law countries.", codex:"legal-traditions"},
   {id:"inquisitorial-system", term:"Inquisitorial system", def:"A trial system in which judges lead the investigation and questioning. Typical of civil law countries.", codex:"legal-traditions"},
   {id:"due-process", term:"Due process", def:"The principle that the state must follow fair, lawful procedures before it takes away a person’s life, liberty or property.", codex:"courts-judicial-review"},
   {id:"presumption-of-innocence", term:"Presumption of innocence", def:"The rule that a person charged with a crime is treated as innocent until the prosecution proves guilt by law.", codex:"courts-judicial-review"},
   {id:"habeas-corpus", term:"Habeas corpus", def:"A court order requiring that a detained person be brought before a judge, who decides whether the detention is lawful.", codex:"courts-judicial-review"},
   {id:"anti-discrimination-law", term:"Anti-discrimination law", def:"Laws that forbid treating people worse because of protected characteristics such as race, sex, religion, disability or age.", codex:"equality-discrimination-law"},
   {id:"direct-discrimination", term:"Direct discrimination", def:"Treating someone worse openly because of a protected characteristic, for example refusing to hire someone because of their religion.", codex:"equality-discrimination-law"},
   {id:"indirect-discrimination", term:"Indirect discrimination", def:"A rule that applies to everyone but puts one group at a particular disadvantage, without a good reason that justifies it.", codex:"equality-discrimination-law"},
   {id:"reasonable-accommodation", term:"Reasonable accommodation", def:"A change that removes a barrier for a person with a disability, as long as it doesn’t create an undue burden. Required by the UN disability convention (2006).", codex:"equality-discrimination-law"},
   {id:"affirmative-action", term:"Affirmative action", def:"Measures that give extra help or reserved places to groups that have faced discrimination. Also called positive action or reservations. Countries debate when it is fair.", codex:"equality-discrimination-law"},
   {id:"freedom-of-expression", term:"Freedom of expression", def:"The right to hold opinions and to seek, receive and share information and ideas by any means. Most legal systems allow some limits.", codex:"free-expression-limits"},
   {id:"hate-speech", term:"Hate speech", def:"Expression that attacks or demeans people because of who they are, such as their religion, ethnicity or nationality. Legal definitions differ widely.", codex:"free-expression-limits"},
   {id:"blasphemy-law", term:"Blasphemy law", def:"A law that punishes speech or acts seen as insulting God, a religion or sacred things. Some countries have such laws; others have repealed them.", codex:"free-expression-limits"},
   {id:"corruption", term:"Corruption", def:"The abuse of entrusted power for private gain, such as bribery, embezzlement or favoring relatives.", codex:"corruption-accountability"},
   {id:"ombudsman", term:"Ombudsman", def:"An independent official who investigates complaints from the public about government bodies and reports on unfair or unlawful treatment.", codex:"corruption-accountability"},
   {id:"transparency", term:"Transparency (in government)", def:"Openness about what public bodies decide, why, and how they spend money, so that people can check their work.", codex:"corruption-accountability"},
   {id:"freedom-of-information-law", term:"Freedom of information law", def:"A law that gives people the right to ask for documents held by public bodies, with limited exceptions. Also called right-to-information or access-to-information law.", codex:"corruption-accountability"},
   {id:"supreme-audit-institution", term:"Supreme audit institution", def:"A country’s top public auditor, such as an auditor-general or court of audit, which checks how public money is spent.", codex:"corruption-accountability"},
   {id:"horizontal-accountability", term:"Horizontal accountability", def:"Checks that state bodies place on each other, such as courts, audit offices and legislatures. Vertical accountability runs from voters to officials.", codex:"corruption-accountability"},
   {id:"state-of-emergency", term:"State of emergency", def:"A temporary legal status, declared in a crisis, that gives the government extra powers and may allow some rights to be limited.", codex:"emergency-powers"},
   {id:"derogation", term:"Derogation", def:"Officially suspending some treaty or constitutional rights during a declared emergency, as far as is strictly needed. Some rights can never be suspended.", codex:"emergency-powers"}
  ],
  bank:[
   /* ---- Lesson 1 (e2u20-l1) ---- */
   {id:"e2u20-q01", lesson:"e2u20-l1", level:1, q:"Which statement best describes the rule of law?", options:[
     {t:"Everyone, including the government, is bound by public laws applied by independent courts", ok:true, why:"Correct. The core idea is that the law limits the rulers as well as everyone else, and that independent courts apply it."},
     {t:"A country has a large number of written laws", why:"Every state has laws. The question is whether the law also binds those in power."},
     {t:"The police enforce the law strictly", why:"Strict enforcement against ordinary people can happen under rule by law too. The rule of law also requires that rulers be bound."},
     {t:"The majority of voters decide every legal question", why:"Majority rule is part of democracy. The rule of law can even protect a person against the majority."}]},
   {id:"e2u20-q02", lesson:"e2u20-l1", level:1, q:"What does “rule by law” mean?", options:[
     {t:"Governing by law in general, which is the same as the rule of law", why:"The two phrases are used to mark a difference, not as synonyms."},
     {t:"A system in which judges make all the laws", why:"That describes neither idea. Rule by law is about rulers using law as a tool."},
     {t:"Rulers use law on others but are not limited by it", ok:true, why:"Right. Law points only downward. The rulers stay above it."},
     {t:"Government by religious leaders", why:"Rule by law can happen under any kind of ruler. It is about the direction of the law, not who rules."}]},
   {id:"e2u20-q03", lesson:"e2u20-l1", level:2, q:"Which requirement from Lon Fuller’s list does a law break if it punishes people for something that was legal when they did it?", options:[
     {t:"Generality", why:"Generality means the law applies to everyone in a category, not to one person. The problem here is timing."},
     {t:"Clarity", why:"The law might be perfectly clear. The problem is that it reaches back in time."},
     {t:"Possible to obey", why:"Close, but Fuller lists retroactivity as its own requirement. The problem is that the law punishes past acts."},
     {t:"Not retroactive", ok:true, why:"Correct. A retroactive law punishes past acts that were legal, so people could not have known to avoid them."}]},
   {id:"e2u20-q04", lesson:"e2u20-l1", level:2, q:"What is the main difference between “thin” and “thick” views of the rule of law?", options:[
     {t:"The thin view applies only to small countries", why:"Size has nothing to do with it. The difference is about how much the idea includes."},
     {t:"The thick view adds the protection of basic rights, and often democracy, to the formal requirements", ok:true, why:"Right. The thin view asks about the form of law: public, clear, stable, general. The thick view also asks about its content."},
     {t:"The thin view rejects independent courts", why:"Both views require courts that apply the law impartially."},
     {t:"The thick view says laws do not need to be public", why:"The thick view includes all the thin requirements, publicity among them."}]},
   {id:"e2u20-q05", lesson:"e2u20-l1", level:3, q:"In an invented country, a court rules that the president’s new decree is unlawful. The president says the court is “out of touch” but withdraws the decree. What does this show?", options:[
     {t:"The rule of law is collapsing, because the president publicly criticized the court’s judges", why:"Criticizing a ruling is allowed in many systems. What matters most is that the president obeyed it."},
     {t:"The rule of law worked: the court checked the president, and the president complied", ok:true, why:"Correct. The president disliked the ruling but accepted the court’s authority. That compliance is the central test."},
     {t:"Rule by law, because the decree was written down", why:"Writing a decree down doesn’t make it rule by law. Here the law limited the ruler, which is the opposite."},
     {t:"Nothing, because courts never decide questions about presidents", why:"In many countries courts can review decrees and other government actions. This court did."}]},
   {id:"e2u20-q06", lesson:"e2u20-l1", level:3, q:"Ayesha reads that her country fell two places in a rule-of-law index this year. What should she check first?", options:[
     {t:"Whether a journalist she trusts agrees with the index’s ranking of her country", why:"Opinions help, but she should first understand what the index measured and how the score changed."},
     {t:"Nothing: two places proves the courts got worse", why:"A small rank change can come from tiny score changes, or from other countries moving. It proves little by itself."},
     {t:"How many laws her parliament passed this year", why:"The number of laws isn’t one of the index’s factors, and more laws don’t mean more rule of law."},
     {t:"The score change, which factors moved, and how the data were collected", ok:true, why:"Right. Scores and factors show what changed, and the method shows how far to trust it. Rank alone hides that."}]},
   /* ---- Lesson 2 (e2u20-l2) ---- */
   {id:"e2u20-q07", lesson:"e2u20-l2", level:1, q:"Which treaty sets out rights such as education, health and social security?", options:[
     {t:"The International Covenant on Civil and Political Rights (ICCPR, 1966)", why:"That treaty covers civil and political rights such as speech, a fair trial and voting."},
     {t:"The International Covenant on Economic, Social and Cultural Rights", ok:true, why:"Correct. The ICESCR (1966, in force 1976) covers social rights such as education, health and social security."},
     {t:"Magna Carta", why:"Magna Carta (1215) limited an English king’s power. It doesn’t list social rights."},
     {t:"The Vienna Declaration and Programme of Action (1993)", why:"The 1993 Vienna Declaration says all rights are indivisible, but it is not the treaty that lists social rights."}]},
   {id:"e2u20-q08", lesson:"e2u20-l2", level:1, q:"What does the Vienna Declaration (1993) say about the families of human rights?", options:[
     {t:"Civil and political rights come first, and social rights follow when money allows", why:"The declaration rejected any ranking between the families."},
     {t:"Social rights matter more in poorer countries", why:"The declaration did not rank rights by a country’s wealth."},
     {t:"They are universal, indivisible, interdependent and interrelated", ok:true, why:"Right. The phrase answers the Cold War split by saying no family should come first."},
     {t:"Only collective rights are universal", why:"The declaration says all human rights are universal."}]},
   {id:"e2u20-q09", lesson:"e2u20-l2", level:2, q:"Which right is the clearest example of a **political** right?", options:[
     {t:"Freedom of religion", why:"Religion concerns belief and conscience: a civil right."},
     {t:"The right to housing", why:"Housing is a basic need the state helps secure: a social right."},
     {t:"Freedom from torture", why:"This protects the body and dignity: a civil right, and an absolute one."},
     {t:"The right to vote in elections", ok:true, why:"Correct. Voting is the central way people share in governing."}]},
   {id:"e2u20-q10", lesson:"e2u20-l2", level:2, q:"A government takes land for a dam and pays nothing to the farmers who farmed it. Which state duty under the right to food does this most directly break?", options:[
     {t:"The duty to respect", ok:true, why:"Correct. The state itself interfered with people’s means of feeding themselves. Respecting means not doing that."},
     {t:"The duty to protect", why:"Protecting is about stopping other actors, such as companies. Here the state acted itself."},
     {t:"The duty to fulfill", why:"Fulfilling is about providing for people who can’t provide for themselves. The first problem here is that the state took something away."},
     {t:"No duty, because food is not a human right", why:"The right to food is in the ICESCR. States that join it accept duties to respect, protect and fulfill it."}]},
   {id:"e2u20-q11", lesson:"e2u20-l2", level:3, q:"Priya argues: “Our constitution should protect only negative rights, because positive rights cost money.” What is the strongest objection based on this lesson?", options:[
     {t:"Negative rights are illegal under international law", why:"Negative rights are central to international law. The objection is about cost, not legality."},
     {t:"Positive rights cost nothing if a court orders them", why:"Court orders don’t make services free. Someone still pays."},
     {t:"Negative rights also cost money, because courts, police and elections need public budgets", ok:true, why:"Right. If cost were the test, almost every right would fail. That is the point made by Holmes and Sunstein."},
     {t:"Every constitution in the world includes positive rights", why:"Many constitutions include them, but not all do. This is not the strongest objection."}]},
   {id:"e2u20-q12", lesson:"e2u20-l2", level:3, q:"A city bans all street protests near a hospital, citing patients’ need for quiet. Protesters say their right to assembly is broken. How would most legal systems approach this?", options:[
     {t:"Assembly is absolute, so any ban is unlawful", why:"Assembly is a qualified right. It can be limited, within strict tests."},
     {t:"The city may do anything it likes near a hospital, because patients’ health always wins over protest", why:"Limits must still be lawful, have a legitimate aim and go no further than needed."},
     {t:"Ask whether the limit is set by law, has a legitimate aim and is no wider than necessary", ok:true, why:"Correct. That is the usual test for qualified rights. A total ban might fail if a smaller limit would protect patients."},
     {t:"Only the protesters’ political party can decide", why:"Courts or other independent bodies decide whether a limit on rights is lawful."}]},
   /* ---- Lesson 3 (e2u20-l3) ---- */
   {id:"e2u20-q13", lesson:"e2u20-l3", level:1, q:"What is a bill of rights?", options:[
     {t:"A bill that parliament is still debating", why:"In this phrase, “bill” means a formal list. A bill of rights is usually part of a constitution or an act already in force."},
     {t:"A list of rights, usually in a constitution, that the state must respect", ok:true, why:"Correct. Many bills of rights also say how rights may be limited and who enforces them."},
     {t:"A list of fees that courts charge", why:"Court fees have nothing to do with it."},
     {t:"A treaty between two countries", why:"Treaties are agreements between states. A bill of rights is part of one state’s law."}]},
   {id:"e2u20-q14", lesson:"e2u20-l3", level:1, q:"Which describes a **statutory** bill of rights?", options:[
     {t:"It is part of the constitution and very hard to change, even by a large majority", why:"That describes an entrenched bill of rights."},
     {t:"It is an ordinary law that parliament can change in the normal way", ok:true, why:"Right. New Zealand’s Bill of Rights Act 1990 and the UK’s Human Rights Act 1998 are examples."},
     {t:"It is a list of rights made by judges", why:"Judges interpret bills of rights; they don’t enact statutory ones."},
     {t:"It is a UN treaty", why:"UN treaties bind states in international law. A statutory bill of rights is part of national law."}]},
   {id:"e2u20-q15", lesson:"e2u20-l3", level:2, q:"Why do some constitutions put social goals in “directive principles” that courts can’t enforce?", options:[
     {t:"Because the goals are considered unimportant", why:"The goals are often seen as very important. The question is who should decide how to reach them."},
     {t:"Because courts are not allowed to read the constitution", why:"Courts read and apply the whole constitution. Directive principles just don’t create a direct court remedy."},
     {t:"To set goals the state must pursue, while leaving spending choices to elected bodies", ok:true, why:"Correct. Directive principles guide law-making without asking judges to decide budgets."},
     {t:"Because international law forbids courts from enforcing social rights such as housing or health", why:"International law doesn’t forbid them. South Africa and Kenya, for example, have enforceable social rights."}]},
   {id:"e2u20-q16", lesson:"e2u20-l3", level:2, q:"Germany’s Basic Law, Article 79(3), forbids amendments that affect the principles of human dignity in Article 1. What does this show?", options:[
     {t:"Some parts of a constitution can be made unchangeable by normal amendment", ok:true, why:"Right. This “eternity clause” shows the strongest form of entrenchment."},
     {t:"Germany has a statutory bill of rights that parliament can change by a normal vote", why:"Germany’s rights are entrenched in the constitution, the opposite of statutory."},
     {t:"Germany has no limits on any rights", why:"Many rights in the Basic Law can be limited by law. Article 79(3) is about amendments."},
     {t:"Courts can’t enforce human dignity", why:"Germany’s Federal Constitutional Court enforces the Basic Law, including Article 1."}]},
   {id:"e2u20-q17", lesson:"e2u20-l3", level:3, q:"A government limits newspaper reporting on a trial to protect a child witness. It bans all reporting for ten years, although naming the child is already illegal. Which step of the proportionality test is the government most likely to fail?", options:[
     {t:"Legitimate aim, because protecting a witness is never a good enough reason to limit the press", why:"Protecting a child witness is a widely accepted aim. The problem is elsewhere."},
     {t:"Suitability, because banning reporting can’t protect anyone", why:"A ban would protect the child, so it is suitable. It just goes too far."},
     {t:"Necessity, because the rule against naming the child already protects the child", ok:true, why:"Correct. A less harmful measure exists, so a ten-year total ban is not necessary."},
     {t:"None, because press freedom can never be limited", why:"Press freedom is a qualified right. It can be limited, but only in a proportionate way."}]},
   {id:"e2u20-q18", lesson:"e2u20-l3", level:3, q:"Two friends argue. Ana says courts should strike down laws that break rights. Dmitri says elected parliaments should have the final word. Which statement describes the debate fairly?", options:[
     {t:"Ana wants rights protected, and Dmitri doesn’t care whether rights are protected at all", why:"Critics of strong courts usually care about rights. They disagree about who should decide."},
     {t:"Dmitri is right, because judges are always biased", why:"That is not a fair summary. Both sides have serious arguments."},
     {t:"Ana is right, because parliaments never protect rights", why:"Parliaments often protect rights. The debate is about the final word."},
     {t:"Both want rights protected; they disagree about who should decide hard cases", ok:true, why:"Right. That is the core of the debate between supporters of strong courts and critics such as Waldron."}]},
   /* ---- Lesson 4 (e2u20-l4) ---- */
   {id:"e2u20-q19", lesson:"e2u20-l4", level:1, q:"In a criminal case, who usually brings the case?", options:[
     {t:"The victim’s family, always", why:"In most systems the state prosecutes crimes. Some systems let victims take part, but the state leads."},
     {t:"The state, through a prosecutor", ok:true, why:"Correct. Crimes are treated as wrongs against society, so the state brings the case."},
     {t:"The judge", why:"The judge decides the case. Bringing it is the prosecutor’s job."},
     {t:"Any member of the public who wants to", why:"Criminal cases are normally brought by a public prosecutor."}]},
   {id:"e2u20-q20", lesson:"e2u20-l4", level:1, q:"What is judicial independence?", options:[
     {t:"Judges never have to explain their decisions", why:"Independent judges usually must give reasons. Independence is about freedom from pressure."},
     {t:"Judges can make any law they like", why:"Judges apply and interpret the law; independence doesn’t let them ignore it."},
     {t:"Judges decide cases on law and facts, free from pressure by the government or others", ok:true, why:"Right. That freedom lets courts rule against the powerful when the law requires it."},
     {t:"Courts pay for themselves without public money", why:"Courts are publicly funded in most countries. Independence is about who can influence decisions."}]},
   {id:"e2u20-q21", lesson:"e2u20-l4", level:2, q:"Why do some countries require a two-thirds majority in parliament to choose top judges?", options:[
     {t:"To make the process faster", why:"A supermajority usually makes it slower, not faster."},
     {t:"So that no single party can choose judges alone, and parties must agree", ok:true, why:"Correct. A two-thirds rule pushes rival parties to agree on judges acceptable to both."},
     {t:"So that judges can be removed more easily", why:"The rule is about appointment, and it makes capture harder, not easier."},
     {t:"Because judges must belong to two parties", why:"Judges are not required to belong to any party."}]},
   {id:"e2u20-q22", lesson:"e2u20-l4", level:2, q:"Which reform would most likely **strengthen** judicial independence?", options:[
     {t:"Letting the government transfer judges without giving reasons", why:"This lets the government pressure judges with unwanted moves."},
     {t:"Lowering the retirement age so most senior judges leave this year", why:"This removes sitting judges at once, a known way to weaken courts."},
     {t:"Assigning cases to judges by a transparent, rule-based system", ok:true, why:"Right. Rule-based assignment stops anyone from choosing a friendly judge for a case."},
     {t:"Linking judges’ pay to how often they rule for the government", why:"This would punish or reward judges for their decisions."}]},
   {id:"e2u20-q23", lesson:"e2u20-l4", level:3, q:"In an invented country, the government adds four seats to a seven-judge supreme court and fills them all in one week, just before a major case. What is the best description?", options:[
     {t:"Court packing, which can change the court’s majority", ok:true, why:"Correct. Adding seats and filling them quickly with chosen judges can change the outcome of cases."},
     {t:"A normal increase in court staff to reduce waiting times", why:"Adding top-court seats just before a major case, all chosen by the government, points to packing, not workload."},
     {t:"Recusal", why:"Recusal is a judge stepping aside from a case. This is about adding judges."},
     {t:"An appeal", why:"An appeal is when a party asks a higher court to review a decision."}]},
   {id:"e2u20-q24", lesson:"e2u20-l4", level:3, q:"Kenji says: “If judges are independent, nobody can hold them to account.” Which reply is most accurate?", options:[
     {t:"He is right: judges answer to no one", why:"Judges answer through reasons, appeals, public hearings and fair removal procedures."},
     {t:"He is wrong, because judges are elected everywhere", why:"Judges are elected only in some places. Accountability works in other ways too."},
     {t:"He is wrong, because the government can fire judges whose rulings it thinks are bad for the country", why:"If the government could fire judges for their rulings, they would not be independent."},
     {t:"Judges answer for how they decide (reasons, appeals, hearings), but not for what they decide", ok:true, why:"Right. Independence and accountability work together when they target different things."}]},
   /* ---- Lesson 5 (e2u20-l5) ---- */
   {id:"e2u20-q25", lesson:"e2u20-l5", level:1, q:"Which case established judicial review of laws in the United States?", options:[
     {t:"*Marbury v. Madison* (1803)", ok:true, why:"Correct. The Supreme Court held that a law conflicting with the Constitution is void."},
     {t:"Magna Carta (1215)", why:"Magna Carta is an English charter that limited the king, centuries earlier."},
     {t:"The Human Rights Act (1998)", why:"That is a UK law, which created a weak form of review."},
     {t:"The US Constitution’s first article", why:"The Constitution doesn’t state judicial review in so many words; the court drew it from the Constitution in 1803."}]},
   {id:"e2u20-q26", lesson:"e2u20-l5", level:1, q:"Whose ideas shaped the centralized model of constitutional courts?", options:[
     {t:"John Marshall", why:"Marshall wrote *Marbury v. Madison*, the basis of the decentralized US model."},
     {t:"Alexander Bickel", why:"Bickel named the counter-majoritarian difficulty; he did not design courts."},
     {t:"Hans Kelsen", ok:true, why:"Right. Kelsen helped draft Austria’s 1920 constitution, which gave a special constitutional court the power to review laws."},
     {t:"A. V. Dicey", why:"Dicey wrote about the rule of law in Britain, where courts did not review acts of parliament."}]},
   {id:"e2u20-q27", lesson:"e2u20-l5", level:2, q:"What makes judicial review “weak-form”?", options:[
     {t:"Courts can only review government actions, never laws", why:"Weak-form courts do review laws; they just don’t have the final word."},
     {t:"Courts can say a law conflicts with rights, but the legislature keeps the last word", ok:true, why:"Correct. The UK’s declarations of incompatibility are the standard example."},
     {t:"Judges serve short terms", why:"The length of judges’ terms is a separate question from the strength of review."},
     {t:"Only lower courts can review laws", why:"In weak-form systems it is usually the higher courts that can issue declarations."}]},
   {id:"e2u20-q28", lesson:"e2u20-l5", level:2, q:"What is Colombia’s acción de tutela?", options:[
     {t:"A tax on court cases", why:"It is a legal action, not a tax."},
     {t:"A way for parliament to override court rulings", why:"That describes Canada’s notwithstanding clause, not the tutela."},
     {t:"A review of laws before they take effect", why:"That describes a priori review, as in France. The tutela protects individuals’ rights in concrete situations."},
     {t:"A quick action anyone can bring before any judge to protect a fundamental right, decided within ten days", ok:true, why:"Right. Article 86 of the 1991 constitution created it, and it is widely used."}]},
   {id:"e2u20-q29", lesson:"e2u20-l5", level:3, q:"In an invented country, the constitutional court strikes down a law on how prisoners vote and gives parliament 12 months to pass a new one. Which design does this match most closely?", options:[
     {t:"Weak form, like the UK", why:"In the UK the law would stay valid after a declaration. Here the court struck it down."},
     {t:"Strong form with suspended invalidity, like South Africa’s section 172", ok:true, why:"Correct. The court invalidates the law but delays the effect so parliament can fix it."},
     {t:"No judicial review, like the Netherlands, where courts may not test laws against the constitution", why:"Here a court reviewed a law and set it aside, so review exists."},
     {t:"A notwithstanding override", why:"An override is used by the legislature against a ruling; here the court is acting."}]},
   {id:"e2u20-q30", lesson:"e2u20-l5", level:3, q:"A newspaper says: “Judges blocked the will of the people again.” A second says: “Judges protected a minority from the majority.” Both describe the same ruling. What explains the difference?", options:[
     {t:"One newspaper must be reporting false facts", why:"Both could report the facts accurately. They frame the ruling through different sides of a real debate."},
     {t:"The ruling must have been weak-form review", why:"Either framing could apply to strong or weak review. The difference is in the argument, not the design."},
     {t:"Each shows one side of a real debate: judges overrule majorities, but can also protect minorities", ok:true, why:"Right. Bickel and Waldron stress the first concern; Ely and others stress the second."},
     {t:"Judicial review always protects minorities, so the first newspaper is simply wrong about the ruling", why:"Whether a ruling protects minorities depends on the case. Both views are part of a serious debate."}]},
   /* ---- Lesson 6 (e2u20-l6) ---- */
   {id:"e2u20-q31", lesson:"e2u20-l6", level:1, q:"What is the central feature of the civil law tradition?", options:[
     {t:"Binding precedent from higher courts", why:"That is the hallmark of the common law tradition."},
     {t:"Juries that decide the facts", why:"Juries are more typical of some common law countries."},
     {t:"Long, organized written codes, rooted in Roman law", ok:true, why:"Correct. Codes such as France’s Civil Code of 1804 and Germany’s BGB are central."},
     {t:"Rules based only on religious texts", why:"That describes religious law, a different tradition."}]},
   {id:"e2u20-q32", lesson:"e2u20-l6", level:1, q:"What does “stare decisis” mean?", options:[
     {t:"Standing by things decided: following precedent", ok:true, why:"Right. It is the common law principle that courts follow earlier decisions."},
     {t:"The judge leads the questioning", why:"That describes an inquisitorial trial."},
     {t:"Customary law applies to land", why:"That is a feature of customary law, not the meaning of stare decisis."},
     {t:"A law can’t punish past acts", why:"That is the rule against retroactive laws (Lesson 1)."}]},
   {id:"e2u20-q33", lesson:"e2u20-l6", level:2, q:"Which word has two different meanings in law, so you must check the context?", options:[
     {t:"Precedent", why:"Precedent has one main meaning: an earlier decision followed in later cases."},
     {t:"Code", why:"In this lesson “code” means a written body of law. The confusing word is another one."},
     {t:"Civil", ok:true, why:"Correct. “Civil law” can mean the Roman-based tradition, or law about private disputes as opposed to criminal law."},
     {t:"Custom", why:"Custom refers to accepted community practice. The word with two legal meanings is “civil”."}]},
   {id:"e2u20-q34", lesson:"e2u20-l6", level:2, q:"Why is South Africa described as a mixed legal system?", options:[
     {t:"Because it has no written constitution", why:"South Africa has a written constitution (1996)."},
     {t:"Because it combines Roman-Dutch civil law, English common law and customary law", ok:true, why:"Right. Several traditions apply side by side, all subject to the constitution."},
     {t:"Because its judges are partly elected by voters and partly appointed by the president", why:"How judges are chosen doesn’t make a system mixed."},
     {t:"Because it uses only religious law", why:"South Africa’s system is not based on religious law."}]},
   {id:"e2u20-q35", lesson:"e2u20-l6", level:3, q:"Sione, a lawyer in a civil law country, prepares a case. Which step is most typical of his tradition?", options:[
     {t:"Searching for a binding precedent from a lower court in another region", why:"Lower-court decisions from elsewhere are not binding in either tradition."},
     {t:"Planning to cross-examine the other side’s witnesses at length, since the judge will stay silent", why:"In inquisitorial trials the judge leads the questioning; lawyers play a smaller role."},
     {t:"Finding the relevant article of the code and how the top court has applied it", ok:true, why:"Correct. The code comes first, and top court decisions guide how it is read."},
     {t:"Asking a jury to decide the facts", why:"Juries are rare in most civil law systems."}]},
   {id:"e2u20-q36", lesson:"e2u20-l6", level:3, q:"A student says: “In that country, family law follows religious law, so the whole country is ruled by religious law.” What is the best response?", options:[
     {t:"That is correct, because family law is the most important area of any country’s legal system", why:"Family law is one area. Other areas may follow civil or common law."},
     {t:"Many states use religious law only in some areas, such as family law; check which ones", ok:true, why:"Right. India, Israel and Malaysia, for example, use religious law mainly for family matters beside secular law."},
     {t:"That is impossible, because no state uses religious law", why:"Several states use religious law in some areas."},
     {t:"Religious law and state law can never exist in one country", why:"They often coexist; this is part of legal pluralism."}]},
   /* ---- Lesson 7 (e2u20-l7) ---- */
   {id:"e2u20-q37", lesson:"e2u20-l7", level:1, q:"What does habeas corpus allow?", options:[
     {t:"A detained person can ask a court to decide whether the detention is lawful", ok:true, why:"Correct. The judge orders the jailer to explain the legal basis for holding the person."},
     {t:"Police can hold people without charge for as long as an investigation needs", why:"Habeas corpus protects against that kind of detention."},
     {t:"A person can be tried twice for the same crime", why:"Fair trial rules protect people from being tried twice; habeas corpus is about detention."},
     {t:"Parliament can override a court decision", why:"That describes an override such as Canada’s notwithstanding clause."}]},
   {id:"e2u20-q38", lesson:"e2u20-l7", level:1, q:"What does the presumption of innocence mean?", options:[
     {t:"The accused must prove they did nothing wrong", why:"That reverses the rule. The prosecution must prove guilt."},
     {t:"Nobody can ever be convicted", why:"People can be convicted when guilt is proved by law."},
     {t:"The accused is treated as innocent until the prosecution proves guilt", ok:true, why:"Right. It is in Article 14(2) of the ICCPR."},
     {t:"Judges must be innocent of all crimes", why:"The rule is about the accused, not the judges."}]},
   {id:"e2u20-q39", lesson:"e2u20-l7", level:2, q:"Which phrase from an old principle of fairness means “hear the other side”?", options:[
     {t:"Stare decisis", why:"That means following precedent."},
     {t:"Nemo iudex in causa sua", why:"That means no one may judge their own case."},
     {t:"Habeas corpus", why:"That is the court order about detention."},
     {t:"Audi alteram partem", ok:true, why:"Correct. A person must have a fair chance to answer the case against them."}]},
   {id:"e2u20-q40", lesson:"e2u20-l7", level:2, q:"In which model do trained judges and ordinary people decide a crime case side by side?", options:[
     {t:"A jury", why:"In a jury trial, citizens decide guilt and a judge runs the trial; they don’t vote together."},
     {t:"A mixed panel", ok:true, why:"Right. Germany’s lay judges and Japan’s lay judge system are examples."},
     {t:"An appeal court", why:"Appeal courts are usually made up of professional judges only."},
     {t:"An inquisitorial investigation by police", why:"Police don’t decide guilt in any of these models."}]},
   {id:"e2u20-q41", lesson:"e2u20-l7", level:3, q:"Oluwaseun is charged with theft. The court gives his lawyer the evidence only on the morning of the trial. Which guarantee is most at risk?", options:[
     {t:"The right to a public hearing", why:"Nothing suggests the hearing is closed."},
     {t:"The right to an interpreter", why:"Nothing suggests a language problem."},
     {t:"Adequate time and facilities to prepare a defense", ok:true, why:"Correct. Seeing the evidence only on the day of trial leaves no real time to prepare."},
     {t:"Protection from being tried twice", why:"This is his first trial for the offense."}]},
   {id:"e2u20-q42", lesson:"e2u20-l7", level:3, q:"A country’s law lists all the fair trial rights, but half of its prisoners have waited over a year without trial. What is the best conclusion?", options:[
     {t:"Fair trial rights are fully respected, because every one of them is written in the country’s law", why:"The text is good, but practice also matters. Long waits suggest a problem."},
     {t:"Rights in practice fall short of rights on paper, especially trial within a reasonable time", ok:true, why:"Right. That is why studies look at data like pretrial detention, not only at the law."},
     {t:"The prisoners must all be guilty", why:"They haven’t been tried, so they are presumed innocent."},
     {t:"Waiting time has nothing to do with fair trials", why:"Trial without undue delay is one of the Article 14 guarantees."}]},
   /* ---- Lesson 8 (e2u20-l8) ---- */
   {id:"e2u20-q43", lesson:"e2u20-l8", level:1, q:"What is indirect discrimination?", options:[
     {t:"Openly refusing someone because of their religion", why:"That is direct discrimination."},
     {t:"A rule that applies to everyone but puts one group at a particular disadvantage without good reason", ok:true, why:"Correct. The unfairness is in the rule’s effect, not in its words."},
     {t:"Discrimination that happens in another country", why:"“Indirect” is about how the rule works, not where."},
     {t:"Any rule an employer makes", why:"Most rules are fair. This kind of unfair treatment needs an unequal effect and no good reason."}]},
   {id:"e2u20-q44", lesson:"e2u20-l8", level:1, q:"Which UN treaty treats the refusal of reasonable accommodation as discrimination?", options:[
     {t:"The Convention on the Rights of Persons with Disabilities (2006)", ok:true, why:"Right. Under this treaty, refusing such a change is unfair treatment of disabled people."},
     {t:"The Convention on the Elimination of All Forms of Racial Discrimination (1965)", why:"That treaty is about race. The rule on changes for disabled people comes from the 2006 convention."},
     {t:"Magna Carta", why:"Magna Carta is a 1215 English charter, not a UN treaty."},
     {t:"The International Covenant on Economic, Social and Cultural Rights", why:"It covers social rights in general. The rule on changes for disabled people is in the 2006 convention."}]},
   {id:"e2u20-q45", lesson:"e2u20-l8", level:2, q:"What does “substantive equality” focus on?", options:[
     {t:"Treating everyone in exactly the same way", why:"That is formal equality."},
     {t:"Only the words of the law", why:"Substantive equality looks beyond the words to real effects."},
     {t:"Giving every group identical incomes", why:"It looks at barriers and outcomes, but doesn’t require identical incomes."},
     {t:"Real outcomes, and removing barriers that leave some groups worse off in practice", ok:true, why:"Correct. It asks how rules work in real life."}]},
   {id:"e2u20-q46", lesson:"e2u20-l8", level:2, q:"A rule has an unequal effect on one group. When can it still be lawful in most systems?", options:[
     {t:"Never: any unequal effect is unlawful", why:"Most systems allow justified rules. Unequal effect starts the inquiry."},
     {t:"When it serves a legitimate aim and is a proportionate way to reach it", ok:true, why:"Right. If no less harmful rule would work as well, the rule may be justified."},
     {t:"When the employer didn’t mean to discriminate and wrote the rule for other reasons", why:"Intent doesn’t decide indirect discrimination; effect and justification do."},
     {t:"When most workers support the rule", why:"Popularity doesn’t justify discrimination."}]},
   {id:"e2u20-q47", lesson:"e2u20-l8", level:3, q:"A call center requires staff to work only night shifts. Many parents of young children, most of them women, can’t apply. The center could easily offer day shifts too. What is the best analysis?", options:[
     {t:"No discrimination, because the rule doesn’t mention sex and applies to every worker", why:"Indirect discrimination doesn’t need to mention a group."},
     {t:"Direct discrimination, because it names women", why:"The rule doesn’t name women; the effect falls on them."},
     {t:"Likely indirect discrimination: it hits women harder, and a milder option exists", ok:true, why:"Correct. The easy alternative suggests the rule is not proportionate."},
     {t:"Affirmative action", why:"Affirmative action helps disadvantaged groups. This rule harms one."}]},
   {id:"e2u20-q48", lesson:"e2u20-l8", level:3, q:"Two students debate university quotas. Which statement presents the debate fairly?", options:[
     {t:"Quotas are always unfair, so the debate is over", why:"This takes a side and ignores serious arguments for quotas."},
     {t:"Quotas fix all inequality in every country, so critics of quotas have no serious case", why:"This takes a side and ignores serious arguments against quotas."},
     {t:"Every country has banned quotas", why:"Many countries use them, including India and Brazil."},
     {t:"Supporters say quotas fix past unfairness; critics say they judge people by group", ok:true, why:"Right. This attributes each view to its holders without taking a side. Evidence on specific programs can then be compared."}]},
   /* ---- Lesson 9 (e2u20-l9) ---- */
   {id:"e2u20-q49", lesson:"e2u20-l9", level:1, q:"Which thinker argued in *On Liberty* (1859) that silencing even a false opinion is wrong, because open debate tests ideas?", options:[
     {t:"Hans Kelsen", why:"Kelsen is linked to constitutional courts (Lesson 5)."},
     {t:"John Stuart Mill", ok:true, why:"Correct. Mill’s argument from truth is one of the classic reasons for free expression."},
     {t:"A. V. Dicey", why:"Dicey wrote about the rule of law (Lesson 1)."},
     {t:"Isaiah Berlin", why:"Berlin wrote about two concepts of liberty in 1958 (Lesson 2)."}]},
   {id:"e2u20-q50", lesson:"e2u20-l9", level:1, q:"What does Article 20 of the ICCPR require states to ban by law?", options:[
     {t:"All speech that offends any religion or the beliefs of its followers, even without a call to harm", why:"Article 20 targets incitement, not offense in general."},
     {t:"Criticism of the government", why:"Criticism of government is protected expression."},
     {t:"Propaganda for war, and calls to hatred that push people to harm or exclude a group", ok:true, why:"Right. The bar is high: incitement, not merely offensive speech."},
     {t:"All false statements", why:"Article 20 doesn’t ban false statements in general."}]},
   {id:"e2u20-q51", lesson:"e2u20-l9", level:2, q:"What is a “chilling effect”?", options:[
     {t:"People stay silent even on lawful topics because vague or harsh laws scare them", ok:true, why:"Correct. This is one reason courts look closely at how speech laws are written."},
     {t:"Speech that makes listeners feel cold and unfriendly toward a whole group of people", why:"The phrase describes self-censorship caused by laws, not the effect of speech on listeners."},
     {t:"A rule that stops speech before it is published", why:"That is prior restraint, a related but different idea."},
     {t:"A court order to remove a post", why:"Removal orders may cause chilling effects, but the term refers to the wider silencing."}]},
   {id:"e2u20-q52", lesson:"e2u20-l9", level:2, q:"In General Comment 34 (2011), what did the UN Human Rights Committee say states should do about defamation?", options:[
     {t:"Make it punishable by long prison terms, so that people think before they speak", why:"The committee said prison is never a suitable penalty for defamation."},
     {t:"Ban all reporting about public figures", why:"Public figures should accept more criticism, not less."},
     {t:"Think about taking it out of criminal law. Prison is never a fit penalty", ok:true, why:"Right. Civil remedies can still protect reputations."},
     {t:"Leave it entirely to social media companies", why:"The committee addressed states’ laws, not company rules."}]},
   {id:"e2u20-q53", lesson:"e2u20-l9", level:3, q:"A new law in an invented country bans “any statement that harms national dignity”, with prison terms. Critics say it will be used against journalists. Which concern from this lesson fits best?", options:[
     {t:"The law is too narrow to be useful", why:"The problem is the opposite: the wording is very broad."},
     {t:"Vague wording and harsh penalties can chill speech, and the aim may not be a listed one", ok:true, why:"Correct. “National dignity” is vague and not clearly one of Article 19(3)’s aims."},
     {t:"The law is required by Article 20, which asks states to ban speech that harms national pride", why:"Article 20 asks for bans on war propaganda and on calls to hatred. It doesn’t ask for bans on criticism."},
     {t:"Laws can never limit expression", why:"Laws can limit expression, but only by clear law, for listed aims, and as far as necessary."}]},
   {id:"e2u20-q54", lesson:"e2u20-l9", level:3, q:"A student writes: “Country X limits hate speech, so it doesn’t believe in free speech.” How should a political scientist respond?", options:[
     {t:"Agree, because any limit means rejecting free speech", why:"Almost every legal system has limits. Having them doesn’t mean rejecting the right."},
     {t:"Say Country X is right and the student is wrong", why:"That takes a side. The neutral approach describes the balance and its reasons."},
     {t:"Say only the United States protects free speech", why:"Many countries protect free speech strongly while drawing lines differently."},
     {t:"Explain how Country X weighs speech against other values. Give its reasons and the main criticisms", ok:true, why:"Right. Describing the rule, its supporters’ reasons and its critics is the neutral way to compare."}]},
   /* ---- Lesson 10 (e2u20-l10) ---- */
   {id:"e2u20-q55", lesson:"e2u20-l10", level:1, q:"Which article of the ICCPR protects privacy, family, home and correspondence?", options:[
     {t:"Article 9", why:"Article 9 protects liberty and security of the person (arrest and detention)."},
     {t:"Article 14", why:"Article 14 covers fair trials."},
     {t:"Article 17", ok:true, why:"Correct. It forbids unlawful or arbitrary interference with privacy, family, home or correspondence."},
     {t:"Article 19", why:"Article 19 covers freedom of expression."}]},
   {id:"e2u20-q56", lesson:"e2u20-l10", level:1, q:"What did India’s Supreme Court decide in *Puttaswamy* (2017)?", options:[
     {t:"Privacy is a fundamental right protected by the constitution", ok:true, why:"Right. Nine judges agreed on this."},
     {t:"Privacy is not a right in India", why:"The court decided the opposite."},
     {t:"All surveillance is banned", why:"The court recognized privacy as a right; limits are still possible under the usual tests."},
     {t:"Only companies may collect personal data", why:"The case was about the constitutional right to privacy, not a rule for companies."}]},
   {id:"e2u20-q57", lesson:"e2u20-l10", level:2, q:"Which example is **targeted** surveillance?", options:[
     {t:"Recording every car license plate on every road", why:"This covers everyone: bulk surveillance."},
     {t:"Tapping one suspect’s phone after a judge approves it", ok:true, why:"Correct. It focuses on a specific person linked to a suspected crime."},
     {t:"Collecting all the internet traffic that crosses a border", why:"This is bulk collection, searched later."},
     {t:"Keeping images of every passenger in a station", why:"This covers everyone who passes, so it is bulk."}]},
   {id:"e2u20-q58", lesson:"e2u20-l10", level:2, q:"What is “function creep”?", options:[
     {t:"A slow computer system", why:"The term is about how data are used, not about speed."},
     {t:"A court slowly approving a warrant", why:"The term refers to the use of data, not court timing."},
     {t:"People slowly getting used to cameras", why:"That may happen, but function creep means something more specific."},
     {t:"Data collected for one purpose being used later for other purposes", ok:true, why:"Right. For example, health data later used for unrelated police work."}]},
   {id:"e2u20-q59", lesson:"e2u20-l10", level:3, q:"A secret government rule, never published, allows officials to read any citizen’s messages. Which test fails first?", options:[
     {t:"Legality: the rule is secret, so people can’t foresee when they might be watched", ok:true, why:"Correct. A law must be public and clear before any other test even starts."},
     {t:"Legitimate aim, because governments never have good reasons", why:"Governments can have legitimate aims, such as fighting serious crime. The first failure here is legality."},
     {t:"Oversight is the only problem, because the other four tests are all clearly passed", why:"Oversight is also missing, but the secret rule fails the very first test."},
     {t:"None, because governments can always read messages", why:"Under Article 17, interference must be lawful and not arbitrary."}]},
   {id:"e2u20-q60", lesson:"e2u20-l10", level:3, q:"A city wants cameras that recognize faces near schools to find missing children. It will delete non-matching images at once, a judge approves the list, and an independent body reports yearly. What is the most careful assessment?", options:[
     {t:"It is automatically unlawful, because facial recognition near schools is banned in every country", why:"Rules differ by country; this design should be judged with the tests."},
     {t:"It needs no checks, because the aim is good", why:"A good aim is only one test. Means and safeguards matter too."},
     {t:"It has several safeguards. Still to check: is there a clear law, and is it really needed?", ok:true, why:"Right. Deletion, judicial approval and reports help. Legality and necessity must still be checked."},
     {t:"It is lawful only if every parent agrees", why:"The legal tests don’t require unanimous consent; they require law, aim, necessity and safeguards."}]},
   /* ---- Lesson 11 (e2u20-l11) ---- */
   {id:"e2u20-q61", lesson:"e2u20-l11", level:1, q:"How does Transparency International define corruption?", options:[
     {t:"Any act that breaks a law", why:"Many illegal acts are not corruption. The definition is about misusing power that was given in trust."},
     {t:"The abuse of entrusted power for private gain", ok:true, why:"Correct. Power given for others is used for oneself or one’s friends."},
     {t:"Any gift between two people", why:"Gifts are not corruption unless they buy the misuse of entrusted power."},
     {t:"Losing an election", why:"Losing an election has nothing to do with corruption."}]},
   {id:"e2u20-q62", lesson:"e2u20-l11", level:1, q:"What does a supreme audit institution do?", options:[
     {t:"Hears criminal trials of officials", why:"Courts do that. Auditors check accounts and spending."},
     {t:"Runs elections", why:"Election commissions run elections."},
     {t:"Checks whether public money was spent lawfully and well", ok:true, why:"Right. Auditors-general and courts of audit are examples."},
     {t:"Writes the national budget each year and sends it to the legislature for approval", why:"The government usually writes the budget, and parliament approves it. Auditors check the spending afterward."}]},
   {id:"e2u20-q63", lesson:"e2u20-l11", level:2, q:"Which is an example of **horizontal** accountability?", options:[
     {t:"Citizens vote a government out of office after a corruption scandal", why:"That is vertical accountability."},
     {t:"A blogger criticizes a minister", why:"That is diagonal (social) accountability."},
     {t:"A company changes its prices", why:"This is not about holding public power to account."},
     {t:"A parliamentary committee questions a minister about missing funds", ok:true, why:"Correct. One state body (the legislature) checks another (the executive)."}]},
   {id:"e2u20-q64", lesson:"e2u20-l11", level:2, q:"Why does the CPI measure perceptions instead of counting corrupt acts?", options:[
     {t:"Because corruption is hidden, so direct counts are very hard to get", ok:true, why:"Right. People don’t report bribes, and court records measure enforcement too."},
     {t:"Because perceptions are always more accurate than any facts about crime", why:"Perceptions are estimates; they are used because direct facts are hard to get."},
     {t:"Because the law forbids counting crimes", why:"No such law exists. The difficulty is practical."},
     {t:"Because only business people can be corrupt", why:"Business people are survey respondents, not the only possible wrongdoers."}]},
   {id:"e2u20-q65", lesson:"e2u20-l11", level:3, q:"After a new anti-corruption agency starts work, the number of corruption convictions in a country triples. What is the most careful reading?", options:[
     {t:"Corruption has tripled, because each conviction shows a corrupt act that was not there before", why:"More convictions may mean better detection, not more wrongdoing."},
     {t:"The rise may show better enforcement; other evidence, such as experience surveys, is needed", ok:true, why:"Correct. Records measure detection as well as wrongdoing."},
     {t:"Corruption has ended", why:"Convictions show enforcement; they don’t show that corruption is gone."},
     {t:"The agency must be corrupt", why:"Nothing in the facts suggests that."}]},
   {id:"e2u20-q66", lesson:"e2u20-l11", level:3, q:"Amara reads a local health budget released under an information law and finds that a clinic was paid for but never built. She shares it with a journalist, who publishes a story. The audit office then investigates. What does this chain show?", options:[
     {t:"Only vertical accountability at work", why:"No election is involved; the chain uses diagonal and horizontal tools."},
     {t:"That information laws are useless", why:"The information law started the whole chain."},
     {t:"Diagonal and horizontal accountability supporting each other, made possible by transparency", ok:true, why:"Right. Open information enabled the press (diagonal) and then the audit office (horizontal)."},
     {t:"State capture", why:"State capture is when private interests shape the rules. This is accountability for possible fraud."}]},
   /* ---- Lesson 12 (e2u20-l12) ---- */
   {id:"e2u20-q67", lesson:"e2u20-l12", level:1, q:"Under Article 4 of the ICCPR, what must a state do when it suspends rights in an emergency?", options:[
     {t:"Nothing: emergencies have no rules", why:"Article 4 sets strict conditions."},
     {t:"Ask every citizen for permission", why:"No such rule exists; the conditions concern the emergency and notification."},
     {t:"Close all courts", why:"Closing courts is not required and would cause serious concern."},
     {t:"Declare it in public, and tell other states through the UN’s top official", ok:true, why:"Correct. It must also go only as far as strictly required and must not suspend non-derogable rights."}]},
   {id:"e2u20-q68", lesson:"e2u20-l12", level:1, q:"Which right can **never** be suspended under Article 4?", options:[
     {t:"Freedom of movement", why:"Movement can be limited in an emergency if strictly required."},
     {t:"Freedom from torture", ok:true, why:"Right. Article 7 is on the non-derogable list."},
     {t:"Freedom of assembly", why:"Assembly can be limited during an emergency."},
     {t:"The right to vote on a fixed date", why:"Elections are not on the non-derogable list, though delays raise serious concerns."}]},
   {id:"e2u20-q69", lesson:"e2u20-l12", level:2, q:"Kenya needs a bigger vote in parliament for later extensions of an emergency. Why?", options:[
     {t:"So that a long emergency needs support from beyond the governing side", ok:true, why:"Correct. The longer the emergency, the broader the agreement needed."},
     {t:"To make the first declaration harder", why:"The first period is short and easier to start; it is the later extensions that get harder."},
     {t:"Because courts can’t review emergencies", why:"Kenya’s Supreme Court can review the declaration."},
     {t:"To allow the president to rule without parliament once the first period is over", why:"The rule does the opposite: it ties extensions to parliament."}]},
   {id:"e2u20-q70", lesson:"e2u20-l12", level:2, q:"What is a “sunset clause”?", options:[
     {t:"A rule that parliament meets only in the evening during a state of emergency", why:"The name is a metaphor for an ending, not about time of day."},
     {t:"A rule that suspends torture bans", why:"Torture bans can never be suspended."},
     {t:"A rule that makes a law expire on a set date unless it is renewed", ok:true, why:"Right. It is a common safeguard for emergency laws."},
     {t:"A court order to end an emergency", why:"Courts can review emergencies, but a sunset clause is written into the law itself."}]},
   {id:"e2u20-q71", lesson:"e2u20-l12", level:3, q:"An invented country’s parliament has 180 members. Its rule says an emergency extension needs “at least two-thirds of all members”. On the day of the vote, 150 members are present and 110 vote yes. Is the extension approved?", options:[
     {t:"Yes, because 110 is more than two-thirds of the 150 members present", why:"The rule counts all members (180), not those present."},
     {t:"No, because two-thirds of 180 is 120, and only 110 voted yes", ok:true, why:"Correct. 180 × 2 ÷ 3 = 120 votes are needed."},
     {t:"Yes, because a simple majority is enough", why:"The rule requires two-thirds, not a simple majority."},
     {t:"No, because all 180 members must vote yes", why:"Two-thirds is needed, not unanimity."}]},
   {id:"e2u20-q72", lesson:"e2u20-l12", level:3, q:"During an epidemic, a government bans all gatherings, sets no end date, and says courts may not review the ban. Using this unit, which concerns are strongest?", options:[
     {t:"None, because health emergencies allow anything", why:"Even in emergencies, rules must be strictly required, limited in time and open to checks by courts."},
     {t:"Only that the ban hurts businesses", why:"Economic effects matter, but the main legal concerns are time limits and review."},
     {t:"No time limit and no court review, which weaken the main safeguards against abuse and normalization", ok:true, why:"Right. Time limits and review are central safeguards; their absence is the main concern."},
     {t:"That freedom of assembly can never be limited", why:"Assembly can be limited in an emergency if strictly required. The problem is the missing safeguards."}]}
  ]
});

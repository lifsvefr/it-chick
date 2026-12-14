/* Social Science Primers · Sociology Unit 3 · Inequality and difference (redone Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u3", track:"e2", n:3, title:"Inequality and difference", icon:"⚖️",
  blurb:"How societies decide who counts as deviant, how they rank people by wealth, class and country, and how race, ethnicity, gender and sexuality shape life chances. Twelve lessons, each built around one idea, with worked examples, practice in your notes app and the Formula Lab practice sheet, and theories presented with their critiques.",
  goals:[
    "Explain why deviance is socially defined, compare theories of rule-breaking, and read crime statistics critically",
    "Tell income from wealth, compare caste and class systems, and describe social mobility",
    "Measure global inequality with income groups, the HDI and poverty lines, and compare three theories of why it exists",
    "Explain race as a social category with real effects, and tell prejudice, discrimination and institutional racism apart",
    "Tell sex, gender, gender identity and sexual orientation apart, and use evidence to describe gender inequality"
  ],
  read:[
    {book:"soc", where:"Chapter 7, “Deviance, Crime, and Social Control”", note:"The LibreTexts mirror numbers sections one higher than OpenStax because it counts the chapter introduction as section 1 (for example, OpenStax 7.1 is LibreTexts 7.2). These lessons use the OpenStax numbers."},
    {book:"soc", where:"Chapter 9, “Social Stratification in the United States”", note:"US examples; the lessons apply the concepts worldwide."},
    {book:"soc", where:"Chapter 10, “Global Inequality”", note:"The book’s poverty line ($1.90 a day) and income thresholds are out of date. Lesson 7 gives the current World Bank figures."},
    {book:"soc", where:"Chapter 11, “Race and Ethnicity”"},
    {book:"soc", where:"Chapter 12, “Gender, Sex, and Sexuality”"}
  ],
  lessons:[
  /* ===================== LESSON 1 · What counts as deviance ===================== */
  {id:"e2u3-l1", title:"What counts as deviance", minutes:95,
   hook:{q:"A man talks loudly on his phone. Is that deviant?", options:["Yes, always: it is rude","No, never: it breaks no law","It depends on where he is and who is around","Only if the police are called"], answer:2, reveal:"**It depends.** On a busy street, nobody notices. In a library or at a funeral, people stare. Sociologists say that [[deviance]] is not a quality of the act itself. It depends on the norms of the place, the time and the people watching. This lesson shows how to tell deviance from crime, and how groups keep people in line."},
   goals:[
     "Explain why the same act can be deviant in one setting and normal in another",
     "Tell deviance from crime",
     "Sort sanctions into formal or informal, positive or negative",
     "Describe how a norm changed over time and who changed it"
   ],
   learn:[
    {h:"One act, different reactions", body:[
      {lead:"Every group has rules about how to behave. Most of them are never written down."},
      "Sociologists call these rules [[norm|norms]]. Unit 2 showed three kinds. **[[folkway|Folkways]]** are everyday customs, such as speaking quietly in a library. **[[more|Mores]]** are rules with moral weight, such as not stealing. **Laws** are norms written down and enforced by the state.",
      "**[[deviance|Deviance]]** is breaking a norm. It can be small, like wearing pajamas to a job interview. It can be serious, like stealing from a neighbor. The textbook uses William Graham Sumner’s three kinds of norm (1906) to show this range.",
      "Deviance is **relative**. The same act can be normal in one setting and deviant in another. Three things change the reaction:",
      {list:[
        "**The place.** Eating with your hands is polite in many homes in South Asia and East Africa. In a formal restaurant in Paris, it would draw looks.",
        "**The time.** Tattoos were once a mark of outsiders in many countries. Today many teachers and doctors have them.",
        "**The audience.** Swearing among close friends may be fine. The same words in a job interview are not."
      ]},
      {ex:"Lucía makes a loud phone call three times in one day.\n\n• On a busy street: nobody reacts. Not deviant here.\n• In a library: people stare and someone says “shh”. Deviant here.\n• At a funeral: relatives look shocked. Strongly deviant here.\n\nThe act is the same. The norms of each place are different.", label:"Worked example: one act, three places"},
      "Deviant doesn’t mean bad. People who broke the norms of their time have sometimes changed society for the better. Women who first wore trousers in public, for example, were seen as deviant.",
      {h:"Your turn 1"},
      "Open your notes app. For each act, write **deviant** or **not deviant** in that setting, and name the norm involved. The answers are at the start of the next part.",
      {ol:[
        "Wearing a swimsuit on a beach",
        "Wearing the same swimsuit in an office",
        "Arriving 30 minutes late to a job interview",
        "Arriving 30 minutes late to a relaxed party with friends"
      ]}
    ]},
    {h:"Deviance and crime", body:[
      "**Answer to Your turn 1.** (1) Not deviant: a swimsuit is normal on a beach. (2) Deviant: it breaks a folkway about office dress. (3) Deviant in most places: being on time for an interview is a strong norm. (4) Often not deviant: in many groups, arriving a little late to a party is normal. Norms about time differ between cultures, so your answers to 3 and 4 may differ.",
      "A **[[crime]]** is a narrower kind of deviance. It breaks a formal law, and the state can punish it with a fine, a criminal record or prison.",
      "So every crime is deviance, but most deviance is not crime. Breaking a folkway, like talking in a library, is deviant but legal.",
      {table:[
        ["Example","Deviant?","A crime?"],
        ["Pushing to the front of a line","Yes","No, in most countries"],
        ["Shoplifting","Yes","Yes"],
        ["Wearing pajamas to a job interview","Yes","No"],
        ["Driving a little over the speed limit on an empty road","Often not, to many drivers","Yes"]
      ]},
      "The last row shows something useful. Some acts break the law, but many people don’t react to them as deviant. The law and the everyday reaction don’t always agree.",
      {key:"Deviance is breaking a norm. Crime is breaking a law. Every crime breaks a norm, but most broken norms are not crimes."}
    ]},
    {h:"Social control and sanctions", body:[
      "Groups keep people in line through **[[social-control|social control]]**: the ways a group encourages people to follow its norms.",
      "The main tool is a **[[sanction]]**, a reaction that rewards or punishes behavior. Ask two questions about any sanction:",
      {ol:[
        "Is it a reward or a punishment? A reward is **positive**. A punishment is **negative**.",
        "Is there an official rule and an official body behind it? If yes, it is **formal**. If it comes from people in everyday life, it is **informal**."
      ]},
      {fig:'<svg viewBox="0 0 340 262"><text x="143" y="24" text-anchor="middle">Positive</text><text class="s" x="143" y="38" text-anchor="middle">(a reward)</text><text x="275" y="24" text-anchor="middle">Negative</text><text class="s" x="275" y="38" text-anchor="middle">(a punishment)</text><text x="40" y="100" text-anchor="middle">Formal</text><text class="s" x="40" y="116" text-anchor="middle">official</text><text x="40" y="206" text-anchor="middle">Informal</text><text class="s" x="40" y="222" text-anchor="middle">everyday</text><rect class="d-sage" x="82" y="48" width="122" height="100" rx="10" stroke-width="2"/><text class="s" x="143" y="84" text-anchor="middle">a prize</text><text class="s" x="143" y="102" text-anchor="middle">a promotion</text><text class="s" x="143" y="120" text-anchor="middle">a scholarship</text><rect class="d-rose" x="212" y="48" width="122" height="100" rx="10" stroke-width="2"/><text class="s" x="273" y="84" text-anchor="middle">a fine</text><text class="s" x="273" y="102" text-anchor="middle">a ban</text><text class="s" x="273" y="120" text-anchor="middle">a written warning</text><rect class="d-lup" x="82" y="156" width="122" height="100" rx="10" stroke-width="2"/><text class="s" x="143" y="192" text-anchor="middle">a smile</text><text class="s" x="143" y="210" text-anchor="middle">thanks</text><text class="s" x="143" y="228" text-anchor="middle">applause</text><rect class="d-gold" x="212" y="156" width="122" height="100" rx="10" stroke-width="2"/><text class="s" x="273" y="192" text-anchor="middle">a frown</text><text class="s" x="273" y="210" text-anchor="middle">teasing</text><text class="s" x="273" y="228" text-anchor="middle">a stare</text></svg>', alt:"A two-by-two grid. Columns: positive (a reward) and negative (a punishment). Rows: formal (official) and informal (everyday). Formal positive: a prize, a promotion, a scholarship. Formal negative: a fine, a ban, a written warning. Informal positive: a smile, thanks, applause. Informal negative: a frown, teasing, a stare.", cap:"Two questions place any sanction in one of four boxes."},
      {ex:"Mei’s first week in a new office:\n\n• Her manager praises her report in a team meeting. Positive, informal (no official procedure).\n• She gets a parking fine from the city. Negative, formal.\n• A colleague sighs when Mei takes the last coffee. Negative, informal.\n• The company gives her a certificate for finishing safety training. Positive, formal.", label:"Worked example: four sanctions in one week"},
      "Most social control is informal. We follow most norms because of looks, jokes and praise, not because of fines. Many norms are also **internalized**: we follow them even when nobody is watching, because we have learned to feel they are right.",
      {h:"Your turn 2"},
      "In your notes app, classify each reaction at a football match as positive or negative, and formal or informal. The answers come after the next heading.",
      {ol:[
        "The referee shows a player a yellow card.",
        "Fans boo the same player.",
        "The league later fines the player’s club.",
        "A teammate hugs the player who scored.",
        "The league names the scorer “player of the month”."
      ]}
    ]},
    {h:"How norms change", body:[
      "**Answer to Your turn 2.** (1) Negative, formal: the referee applies official rules. (2) Negative, informal. (3) Negative, formal. (4) Positive, informal. (5) Positive, formal: an official body gives the award under its rules.",
      "Norms are not fixed. What one generation sees as deviant, the next may accept, and the reverse also happens.",
      {list:[
        "**Smoking indoors** was normal in restaurants in many countries for most of the twentieth century. Ireland banned smoking in workplaces, including bars, in 2004, and many countries followed. Today lighting a cigarette in a restaurant would be deviant and, in many places, a crime.",
        "**Phones at the dinner table** were unknown thirty years ago. Families now argue about new norms for them.",
        "**Men caring for babies** in public was unusual in many societies a few generations ago. It is now common in many places."
      ]},
      "Who moves the line? Sometimes laws change first and habits follow. Sometimes habits change first and laws follow later. The sociologist Howard Becker (1963) used the term **moral entrepreneurs** for people and groups who campaign to create a new rule, such as a health campaign against smoking.",
      {h:"Your turn 3"},
      "Write 3 to 5 sentences in your notes app about one norm that has changed in your society. If you can’t think of one, use smoking indoors. A model answer follows in the next part.",
      {list:[
        "Name the norm and the behavior.",
        "Say whether it was deviant before and accepted now, or the reverse.",
        "Give one sanction people used, then or now.",
        "Say who or what helped change it (a law, a campaign, new technology, a new generation)."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model; yours will differ).** In many countries, smoking inside restaurants used to be normal. Today it is deviant, and often illegal. Before, a non-smoker who complained might get an annoyed look, an informal sanction. Now a restaurant can get a formal fine if customers smoke. Health campaigns and research on second-hand smoke helped change the norm, and new laws made it formal.",
      {list:[
        "**“Deviant means bad.”** Deviant means breaking a norm. Some deviance is harmful, some is harmless, and some later improves society.",
        "**“Deviance and crime are the same.”** Crime is only the part of deviance that breaks a law.",
        "**“Social control means the police.”** Police are formal control. Most control is informal: looks, jokes, praise and our own conscience.",
        "**“Some people are just deviant.”** Sociologists look at the norm and the reaction as well as the person. The same act can be deviant in one setting and normal in another."
      ]},
      {tip:"The next three lessons ask why people break norms, what happens when they are labeled, and how crime is counted."}
    ]}
   ],
   try:[
    {id:"e2u3-l1-x7", after:0, type:"mcq", q:"In one country, a man wearing a sarong to an office is unremarkable; in another, the same outfit draws stares and a word from a manager. What does this best show?", options:[
      {t:"Deviance depends on the norms of a society and setting.", ok:true, why:"Right. Deviance doesn’t lie in the act itself. The act is identical; the norms and the audience differ, so the reaction differs. That is what sociologists mean by deviance being relative."},
      {t:"Wearing a sarong to an office is a crime in the second country.", why:"Nothing suggests a law is broken. A stare and a word from a manager are sanctions for breaking an informal workplace norm, and deviance is much wider than crime."},
      {t:"People in the second country are less tolerant by nature.", why:"Sociology looks for social explanations. The reaction comes from learned norms about office dress, not from people’s nature."},
      {t:"Deviance only exists where there are formal sanctions.", why:"The stares are informal sanctions, and the manager’s word may be too. Most deviance is controlled informally."}
    ]},
    {id:"e2u3-l1-x9", after:1, type:"sort", q:"Is each act deviant but legal in most countries, or a crime as well?", buckets:["Deviant, but not a crime","Deviant and a crime"], items:[
      {t:"Talking through a whole film in a cinema", b:0, why:"It breaks a folkway and draws angry looks, but no law forbids it."},
      {t:"Taking money from a colleague’s wallet", b:1, why:"Theft breaks a formal law that the state can punish, so it is a crime as well as deviant."},
      {t:"Refusing to shake hands when someone offers", b:0, why:"In many places this breaks a courtesy norm. It is not against the law."},
      {t:"Selling fake medicine online", b:1, why:"This is fraud and can harm health. Laws in almost every country forbid it."},
      {t:"Wearing a heavy winter coat to a summer wedding", b:0, why:"Guests may stare, which is an informal sanction. No law is broken."},
      {t:"Driving after drinking a lot of alcohol", b:1, why:"Drunk driving breaks traffic laws and is punished by the state."}
    ], why:"Crime is the part of deviance that breaks a formal law. Most deviance is handled informally."},
    {id:"e2u3-l1-x1", after:2, type:"sort", q:"Sort each sanction into the right box.", buckets:["Positive and informal","Positive and formal","Negative and informal","Negative and formal"], items:[
      {t:"Lucía’s classmates applaud after her presentation.", b:0, why:"Applause is a reward (positive) given in everyday interaction. No official rule is behind it (informal)."},
      {t:"Oluwaseun receives a community award from the city council.", b:1, why:"An award from an official body, following its procedures, is a formal reward."},
      {t:"Fatima’s aunt frowns when Fatima checks her phone during a family meal.", b:2, why:"A frown is disapproval (negative) in face-to-face interaction (informal)."},
      {t:"A football club bans a fan from its stadium for throwing objects.", b:3, why:"A ban issued by an organization under its official rules is a formal punishment."},
      {t:"Mei’s manager writes a formal warning into her personnel file.", b:3, why:"It is recorded under the employer’s official procedures, so it is formal. It punishes, so it is negative."},
      {t:"Sione’s friends tease him for wearing the “wrong” team shirt.", b:2, why:"Teasing is an informal punishment for breaking the group’s expectations."},
      {t:"Ana gets a scholarship for her exam results.", b:1, why:"A scholarship is an official reward given under set rules."},
      {t:"A stranger smiles and nods when Kenji gives up his seat.", b:0, why:"A smile is an informal reward for following a courtesy norm."}
    ], why:"Two questions sort any sanction: Is it a reward or a punishment? Is there an official rule and an official body behind it?"},
    {id:"e2u3-l1-x10", after:3, type:"mcq", q:"In one country, a health group campaigns for years against smoking in bars. A law then bans it, and within ten years most people see smoking in a bar as unacceptable. What does this show?", options:[
      {t:"Norms can change, and campaigns and laws can move the line of what counts as deviant.", ok:true, why:"Right. The same act moved from normal to deviant. The campaigners acted as what Becker called moral entrepreneurs, and the law turned the new norm into a formal rule."},
      {t:"Smoking in bars was always deviant; the law only made it visible.", why:"For many years smoking in bars was normal and drew no sanctions. The reaction changed over time, which is the point."},
      {t:"Only formal sanctions can change behavior.", why:"The law mattered, but so did changing attitudes. People’s informal reactions changed too, and most social control is informal."},
      {t:"Deviance is decided by biology, not by society.", why:"Nothing biological changed. The norm and the reaction changed, which is a social process."}
    ]}
   ],
   apply:{intro:"Look at deviance and social control in your own surroundings. Observe behavior in public, but never record, photograph or follow anyone, and never break a rule yourself to see what happens.", tasks:[
     {t:"Notice sanctions in one everyday setting", how:["Choose somewhere public and ordinary, such as a bus, a café, a library, a park or a line in a shop, and watch for a short while.","Note small moments when someone breaks an unwritten rule (pushing in, talking loudly, blocking a doorway) and how others react.","Classify each reaction you see as positive or negative, formal or informal.","Note any signs of internalized control, such as people following a rule when nobody is watching."], write:"Where and when, each norm broken or followed, the reaction, and which of the four sanction types it was…"},
     {t:"Ask someone older about a norm that changed", how:["If someone older is happy to talk, ask them about something that was deviant when they were young and is accepted now, or the reverse. They can skip any question.","Ask how people reacted at the time, and what changed.","Compare their story with your own Your turn 3 answer."], write:"The norm, how reactions changed, and what they think caused the change…"}
   ], proof:"Notes classifying at least five sanctions you observed, and one norm that changed, with what changed it."},
   read:[
     {book:"soc", where:"Chapter 7, Section 7.1 “Deviance and Control”", note:"On the LibreTexts mirror this is numbered 7.2."}
   ]
  },
  /* ===================== LESSON 2 · Why people break rules: three lenses ===================== */
  {id:"e2u3-l6", title:"Why people break rules: three lenses", minutes:85,
   hook:{q:"Most people never commit a serious crime. Which question might a sociologist ask about that?", options:["Why do some people break rules?","Why do most people follow them?","Who decides what the rules are?","All three are real questions that different theories ask"], answer:3, reveal:"**All three.** Each one leads to a different theory. Some theories ask what pushes people to break rules. Others ask what holds most people back. Others ask who makes the rules and who gets punished. This lesson uses the three lenses from Unit 1 to explain rule-breaking."},
   goals:[
     "Explain deviance with functionalist ideas: Durkheim, Merton’s strain theory and social disorganization",
     "Explain how conflict theory asks who makes and enforces the rules",
     "Explain differential association and control theory",
     "Apply all three lenses to one case, and give one limit of each"
   ],
   learn:[
    {h:"Three questions about one act", body:[
      {lead:"Unit 1 introduced three lenses. Each one asks a different question about rule-breaking."},
      {table:[
        ["Lens","Its question about deviance"],
        ["{{functionalism|Functionalist}}","What does deviance do for society, and what pushes people into it?"],
        ["{{conflict-theory|Conflict}}","Who makes the rules, and who gets punished?"],
        ["{{symbolic-interactionism|Interactionist}}","How do people learn rule-breaking in everyday life?"]
      ]},
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="110" y="122" width="120" height="56" rx="12" stroke-width="2"/><text x="170" y="146" text-anchor="middle">One act:</text><text x="170" y="164" text-anchor="middle">shoplifting</text><rect class="d-sage" x="8" y="8" width="150" height="86" rx="10" stroke-width="2"/><text x="83" y="30" text-anchor="middle">Functionalist</text><text class="s" x="83" y="50" text-anchor="middle">goals and means;</text><text class="s" x="83" y="66" text-anchor="middle">what deviance does</text><text class="s" x="83" y="82" text-anchor="middle">for society</text><rect class="d-gold" x="182" y="8" width="150" height="86" rx="10" stroke-width="2"/><text x="257" y="30" text-anchor="middle">Conflict</text><text class="s" x="257" y="50" text-anchor="middle">who writes the</text><text class="s" x="257" y="66" text-anchor="middle">rules, who is</text><text class="s" x="257" y="82" text-anchor="middle">punished</text><rect class="d-lup" x="95" y="206" width="150" height="86" rx="10" stroke-width="2"/><text x="170" y="228" text-anchor="middle">Interactionist</text><text class="s" x="170" y="248" text-anchor="middle">friends who teach it;</text><text class="s" x="170" y="264" text-anchor="middle">bonds that hold</text><text class="s" x="170" y="280" text-anchor="middle">people back</text><path class="d-ink" d="M110 96 L140 120 M230 96 L200 120 M170 180 L170 204" stroke-width="2"/></svg>', alt:"In the center, one act: shoplifting. Three boxes connect to it. Functionalist: goals and means, and what deviance does for society. Conflict: who writes the rules and who is punished. Interactionist: friends who teach it, and bonds that hold people back.", cap:"Three lenses, one act. Each lens sees a different part of the story."},
      "No lens is the only right one. Each shows part of the picture, so sociologists often use more than one."
    ]},
    {h:"Functionalist ideas: Durkheim and Merton", body:[
      "Émile Durkheim argued that some deviance is **normal**: every society has it. He also said it can be useful. When a rule-breaker is punished, everyone sees where the line is. Shared anger can bring a community together. And some deviance shows that a rule is unfair, which can lead to change.",
      "Durkheim also described **[[anomie]]**: a state where society’s norms no longer guide people. It is most likely during fast change, such as a sudden economic crisis.",
      "Robert Merton (1938) built on this idea in his **[[strain-theory|strain theory]]**. A society tells everyone to aim for the same goal, such as money and success. But it doesn’t give everyone the same legal means to reach it, such as good schools and jobs. The gap creates strain. Merton described five ways people respond:",
      {table:[
        ["Response","Accepts the goal?","Accepts the legal means?"],
        ["Conformity","Yes","Yes"],
        ["Innovation","Yes","No: uses illegal means"],
        ["Ritualism","No: has given up","Yes: follows the rules closely"],
        ["Retreatism","No","No: withdraws"],
        ["Rebellion","Replaces it with new goals","Replaces them with new means"]
      ]}
    ]},
    {h:"Merton’s responses in practice", body:[
      "Two responses are easy to mix up, because both reject the goal and the means. **Retreatism** stops there: the person drops out and builds nothing new. **Rebellion** goes further: the person sets **new** goals and new ways to reach them, and often works to get others to follow.",
      {ex:"In an invented country, everyone is told that a good life means owning a home.\n\n• Ines saves part of her pay every month. Goal yes, means yes: conformity.\n• Kofi sells fake designer bags to raise a deposit fast. Goal yes, means no: innovation.\n• Ravi no longer believes he will ever own a home, but he never misses a shift. Ritualism.", label:"Worked example: one goal, three responses"},
      {h:"Your turn 1"},
      "In your notes app, name Merton’s response for each person. The goal in their society is a well-paid career. The answers are at the start of the next part.",
      {ol:[
        "Aiko gives up on a career and moves to a remote cabin, living outside mainstream society.",
        "Musa studies at night school to qualify as an accountant.",
        "Elena forges a university degree to get a better job.",
        "Joon helps start a movement for a four-day week and shared ownership of businesses."
      ]}
    ]},
    {h:"Where you live: social disorganization", body:[
      "**Answer to Your turn 1.** (1) Aiko: retreatism, rejecting both goal and means. (2) Musa: conformity. (3) Elena: innovation, accepting the goal but using illegal means. (4) Joon: rebellion, replacing the goals and means with new ones.",
      "Researchers in Chicago in the 1920s and 1930s noticed something. Crime stayed high in certain neighborhoods even when the people living there changed. So they studied the neighborhood as well as the people.",
      "**[[social-disorganization|Social disorganization theory]]** says crime is more likely where poverty and frequent moving weaken ties between neighbors. People don’t know each other, so informal control is weak. Nobody tells the teenagers on the corner to go home.",
      {ex:"Two invented neighborhoods have the same average income.\n\n• In Greenfield, most families have lived there for 15 years. Neighbors know each other’s children.\n• In Riverside, half the residents move every two years. Few people know their neighbors.\n\nThe theory predicts more crime in Riverside, because fewer people can use informal sanctions.", label:"Worked example: same income, different ties"},
      "A common critique is that the theory can make poor areas sound like the problem. The same researchers stressed conditions, such as poverty and poor housing, not the character of residents."
    ]},
    {h:"Conflict ideas: who makes the rules", body:[
      "Conflict theorists start with power. Following Karl Marx, the nineteenth-century German thinker who saw society as a struggle between owners and workers, they argue that laws tend to protect the people who own the most. C. Wright Mills (1956) described a **[[power-elite|power elite]]**: a small group of leaders in business, government and the military who can shape the rules.",
      "In this view, there is a second question besides “Why do people break laws?” It is: “Whose acts become crimes, and whose crimes are punished hardest?”",
      "Edwin Sutherland introduced the term **[[white-collar-crime|white-collar crime]]** in 1939. It means crime by people in business or professional roles, such as fraud, tax evasion or illegal pollution. It can cost huge sums, yet it is often punished less harshly than street crime.",
      {h:"Your turn 2"},
      "Read two views. Then write in your notes app: which view uses the conflict lens, and what evidence could help decide between them? The answer comes after the next heading.",
      {ex:"View A: “Company crime is punished less because business leaders help write the laws and can pay for the best lawyers.”\n\nView B: “Company crime is punished less because it is complex. The harm is spread over many people, and it is hard to prove who knew what.”", label:"Your turn 2: two views"}
    ]},
    {h:"Interactionist ideas: learning and bonds", body:[
      "**Answer to Your turn 2.** View A uses the conflict lens: it points to power and money. View B gives a practical, legal explanation. Both could be partly true. Useful evidence would compare sentences for cases with similar harm and similarly strong evidence. Records of who lobbied for a law would also help.",
      "Interactionists look at everyday life. Edwin Sutherland’s **[[differential-association|differential association]]** theory says people learn deviance the same way they learn anything else: from the people close to them. They learn the methods and the attitudes, such as “nobody gets hurt”.",
      "Travis Hirschi’s **[[control-theory|control theory]]** (1969) turns the question around. He asked why most people **don’t** break rules. His answer: social bonds hold them back. He named four:",
      {list:[
        "**Attachment**: caring about what family, friends or teachers think.",
        "**Commitment**: having something to lose, such as a job or study plans.",
        "**Involvement**: being busy with ordinary activities, such as sport or work.",
        "**Belief**: thinking the rules are right."
      ]},
      "The textbook files control theory under symbolic interactionism. Other books put it elsewhere. Focus on its question: what holds people back?",
      {h:"Your turn 3"},
      "Apply all three lenses to one case. In your notes app, write 3 to 5 sentences. A model answer follows.",
      {ex:"Graffiti appears on trains in a city. Most of it is done by young people from two low-income districts. Fines for graffiti are high. Fines for companies that break safety rules on the same trains are low.", label:"Your turn 3: the case"},
      {list:[
        "One sentence uses a functionalist idea (strain, or what deviance does for society).",
        "One sentence uses a conflict idea (who makes the rules, who is punished).",
        "One sentence uses an interactionist idea (learning from friends, or bonds).",
        "Every sentence is about this case, not a general definition."
      ]}
    ]},
    {h:"What each lens misses", body:[
      "**Answer to Your turn 3 (a model; yours can differ).** A functionalist might say young people in poor districts want respect but have few legal ways to get it, so strain pushes some toward graffiti. A conflict theorist would ask why graffiti fines are high while company safety fines are low, and who benefits from that difference. An interactionist would look at how young people learn graffiti from friends, and whether they have strong bonds to school or work that would hold them back.",
      "Each lens has limits:",
      {list:[
        "**Functionalism** says little about who defines deviance in the first place.",
        "**Conflict theory** can underplay laws that protect everyone, such as laws against assault.",
        "**Interactionist theories** explain small groups well, but say less about the wider economy."
      ]},
      {key:"Strain asks what pushes people. Conflict asks who makes the rules. Learning and bonds ask what people learn and what holds them back."}
    ]}
   ],
   try:[
    {id:"e2u3-l1-x2", after:2, type:"match", q:"Match each person to Merton’s adaptation. Assume each society holds up financial success as the main goal.", pairs:[
      ["Amara studies at night, works two jobs and saves steadily, hoping to buy a home.","Conformity","She accepts both the goal (financial success) and the approved means (work, study, saving)."],
      ["Dmitri wants to be rich and runs an online investment scam.","Innovation","He accepts the goal but uses illegitimate means to reach it."],
      ["Hana has stopped hoping for a promotion but still follows every procedure exactly.","Ritualism","She has given up on the goal while sticking rigidly to the approved means."],
      ["Tomás leaves his job and home and lives withdrawn from mainstream society, chasing neither money nor a career.","Retreatism","He has rejected both the goal and the approved means."],
      ["Priya joins a movement that wants to replace a profit-based economy with a cooperative one.","Rebellion","She rejects the existing goals and means and works to replace them with new ones."]
    ], why:"Merton’s question is always the same: does the person accept society’s goals, and do they accept the approved ways of reaching them?"},
    {id:"e2u3-l6-x2", after:3, type:"mcq", q:"In an invented town, crime is highest in the district where rents are lowest and people move most often. When families there change, crime stays high. Which theory fits this pattern best?", options:[
      {t:"Social disorganization theory", ok:true, why:"Right. Crime stays with the place, not with the people. The theory explains this through weak ties between neighbors, which make informal control harder."},
      {t:"Differential association", why:"That theory is about learning from close friends. It doesn’t explain why crime stays high when the residents change."},
      {t:"Merton’s ritualism", why:"Ritualism is a response to strain: giving up the goal but following the rules. It says nothing about districts."},
      {t:"The power elite", why:"Mills’s idea is about who shapes the rules at the top of society, not about crime in one district."}
    ]},
    {id:"e2u3-l6-x3", after:4, type:"mcq", q:"Two invented cases: a shop worker steals 500 dollars from the till and goes to prison. A company underpays its workers by 500,000 dollars in total and pays a fine. Which lens asks most directly why the two cases are treated so differently?", options:[
      {t:"Conflict theory", ok:true, why:"Right. Conflict theorists ask whose acts become crimes and whose crimes are punished hardest. This is the white-collar crime question Sutherland raised."},
      {t:"Control theory", why:"Control theory asks why people follow rules. It doesn’t focus on unequal punishment."},
      {t:"Strain theory", why:"Strain theory explains why people might break rules to reach a goal. It doesn’t ask why punishments differ."},
      {t:"Differential association", why:"That theory explains how deviance is learned, not how the justice system treats different groups."}
    ]},
    {id:"e2u3-l6-x1", after:5, type:"mcq", q:"Which question is Hirschi’s control theory built around?", options:[
      {t:"Why do most people follow the rules?", ok:true, why:"Right. Hirschi turned the usual question around. His answer is social bonds: attachment, commitment, involvement and belief."},
      {t:"Why do societies promote goals that not everyone can reach?", why:"That is Merton’s strain theory, a functionalist idea."},
      {t:"Who writes the laws, and whose interests do they protect?", why:"That is the conflict lens."},
      {t:"How does crime spread when neighbors move away often?", why:"That is social disorganization theory, from the Chicago school."}
    ]}
   ],
   apply:{intro:"Use the three lenses on something you can find in the news or in your own town.", tasks:[
     {t:"Three lenses on one news story", how:["Find a short news story about a crime or a rule being broken. Choose one about an act, not about a named private person’s life.","Write one sentence about it from each lens: functionalist, conflict and interactionist.","Note which lens seems most useful for this story, and why."], write:"The story (in one line), a functionalist sentence, a conflict sentence, an interactionist sentence, and which lens helps most…"},
     {t:"Your own bonds", how:["Think about one rule you have never broken, even when you could have.","Which of Hirschi’s four bonds hold you back: attachment, commitment, involvement or belief?","These notes are private."], write:"The rule, and which bonds hold you back…"}
   ], proof:"One news story explained with all three lenses, and a private note on your own bonds."},
   read:[
     {book:"soc", where:"Chapter 7, Section 7.2 “Theoretical Perspectives on Deviance and Crime”", note:"On the LibreTexts mirror this is numbered 7.3. Labeling theory, in the same section, is the next lesson."}
   ]
  },
  /* ===================== LESSON 3 · Labels and stigma ===================== */
  {id:"e2u3-l7", title:"Labels and stigma", minutes:85,
   hook:{q:"Two teenagers do the same thing: they spray their names on a wall once. One is told off in private by a neighbor. The other is arrested, named in the local news and suspended from school. Could the reaction change what happens next?", options:["No: what matters is the act","Yes: the reaction can shape how others treat them and how they see themselves","Only if the second teenager is guilty","Only for adults, not teenagers"], answer:1, reveal:"**Yes, according to labeling theory.** The act was the same. The reaction was very different. Labeling theorists argue that a strong public label can change how others treat a person, and then how that person sees themselves. This lesson follows that process step by step, and asks what it means when the label comes from a computer score."},
   goals:[
     "Explain labeling theory and the difference between primary and secondary deviance",
     "Explain stigma and master status with an example",
     "Describe how a risk score or a crime map can work like a label",
     "Give one strength and one limit of labeling theory"
   ],
   learn:[
    {h:"The reaction matters", body:[
      {lead:"The last lesson asked why people break rules. Labeling theory asks a different question: what happens after others react?"},
      "**[[labeling-theory|Labeling theory]]** is an interactionist idea. It says the reaction to an act, and the name people give it, can matter more than the act itself. Howard Becker (1963) put it this way: deviant behavior is “behavior that people so label”.",
      "Many people break small rules at some point. Most are never caught, and nothing changes. A few are caught and publicly named. Labeling theory asks whether that name changes their path.",
      {ex:"Ana and Bea, both 16, take a lipstick from a shop without paying.\n\n• Ana is not caught. She feels guilty and never does it again.\n• Bea is caught. The shop calls the police, her school hears about it, and classmates call her “the thief”.\n\nSame act. Labeling theory predicts that Bea’s path is now more likely to include more rule-breaking, because of the reaction.", label:"Worked example: same act, different reaction"}
    ]},
    {h:"Primary and secondary deviance", body:[
      "Edwin Lemert (1951) split deviance into two kinds:",
      {list:[
        "**[[primary-deviance|Primary deviance]]**: a rule-breaking act that doesn’t change how the person sees themselves or how others treat them. Ana’s theft is primary deviance.",
        "**[[secondary-deviance|Secondary deviance]]**: deviance that follows when a label sticks and the person begins to see themselves through it. “I’m the thief anyway, so why not?”"
      ]},
      {fig:'<svg viewBox="0 0 340 406"><defs><marker id="e2u3-l1-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-sage" x="8" y="8" width="216" height="52" rx="10" stroke-width="2"/><text x="116" y="30" text-anchor="middle">1 Primary deviance</text><text class="s" x="116" y="49" text-anchor="middle">one act, self-image unchanged</text><path class="d-ink" d="M116 62 L116 84" stroke-width="2" marker-end="url(#e2u3-l1-a)"/><rect class="d-gold" x="8" y="86" width="216" height="52" rx="10" stroke-width="2"/><text x="116" y="108" text-anchor="middle">2 Others react</text><text class="s" x="116" y="127" text-anchor="middle">a label: “troublemaker”</text><path class="d-ink" d="M116 140 L116 162" stroke-width="2" marker-end="url(#e2u3-l1-a)"/><rect class="d-rose" x="8" y="164" width="216" height="52" rx="10" stroke-width="2"/><text x="116" y="186" text-anchor="middle">3 Stigma</text><text class="s" x="116" y="205" text-anchor="middle">fewer chances, new company</text><path class="d-ink" d="M116 218 L116 240" stroke-width="2" marker-end="url(#e2u3-l1-a)"/><rect class="d-lup" x="8" y="242" width="216" height="52" rx="10" stroke-width="2"/><text x="116" y="264" text-anchor="middle">4 Self-concept shifts</text><text class="s" x="116" y="283" text-anchor="middle">“maybe that is who I am”</text><path class="d-ink" d="M116 296 L116 318" stroke-width="2" marker-end="url(#e2u3-l1-a)"/><rect class="d-rose" x="8" y="320" width="216" height="52" rx="10" stroke-width="2"/><text x="116" y="342" text-anchor="middle">5 Secondary deviance</text><text class="s" x="116" y="361" text-anchor="middle">acts that fit the label</text><path class="d-ink" d="M226 346 L252 346 L252 112 L228 112" fill="none" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#e2u3-l1-a)"/><text class="s" x="260" y="214">the</text><text class="s" x="260" y="230">label is</text><text class="s" x="260" y="246">confirmed</text><text class="s" x="170" y="396" text-anchor="middle">the loop can be broken at any step</text></svg>', alt:"Five boxes stacked top to bottom. Primary deviance leads others to react with a label. The label brings stigma and fewer opportunities. The person’s self-concept shifts, and secondary deviance follows. A dashed arrow runs from secondary deviance back up to the label, which it seems to confirm.", cap:"Labeling theory: a reaction to one act can start a loop that produces more of the behavior it condemns."},
      {h:"Your turn 1"},
      "Read Chen’s story. In your notes app, write the step numbers that show (a) primary deviance, (b) the label, (c) closed doors and new company, and (d) secondary deviance. The answers are at the start of the next part.",
      {ol:[
        "At 15, Chen sprays a tag on a wall once.",
        "He still sees himself as an ordinary student.",
        "A teacher calls him “the vandal” in front of the class.",
        "Parents of his friends stop inviting him home.",
        "He starts spending time with older boys who also tag walls.",
        "He thinks “I’m the vandal anyway” and tags walls every week."
      ]}
    ]},
    {h:"Stigma and master status", body:[
      "**Answer to Your turn 1.** (a) Steps 1 and 2: one act, self-image unchanged. (b) Step 3. (c) Steps 4 and 5: some doors close and new company opens. (d) Step 6: he accepts the label, and more deviance follows.",
      "Erving Goffman (1963) called a mark of disgrace a **[[stigma]]**. A stigma spoils a person’s identity in others’ eyes. A criminal record is a strong stigma. So is a label such as “addict”.",
      "A stigma can become a **[[master-status|master status]]**, a term from Unit 2. That is a status that overshadows all the others. Someone may be a parent, a skilled welder and a good neighbor. Once they are known as an “ex-prisoner”, many people see only that.",
      {ex:"Marta left prison two years ago. She has applied for 40 jobs. Each form asks: “Do you have a criminal record?” She answers honestly and gets no interviews.\n\nHer record has become a master status. Employers see “ex-prisoner” before “experienced cook”. Labeling theorists worry that this makes it harder to live without crime.", label:"Worked example: a record as master status"},
      "Some governments limit when employers can ask about criminal records. Researchers still debate how well these rules work, and what side effects they have.",
      {h:"Your turn 2"},
      "Labels shape how we see people. In your notes app, rewrite each phrase so that it describes a person first and an act or a situation second. The answers come after the next heading.",
      {ol:[
        "“an ex-con”",
        "“a junkie”",
        "“a juvenile delinquent”",
        "“a thief” (about someone who stole once, years ago)"
      ]}
    ]},
    {h:"Labels from data: risk scores", body:[
      "**Answer to Your turn 2 (wording can vary).** (1) “a person who has been in prison” or “a person returning from prison”. (2) “a person who uses drugs” or “a person with a drug use disorder”. (3) “a young person who has broken the law”. (4) “a person who stole something once”. Each version keeps the person first, so the act doesn’t become their whole identity.",
      "Today some labels come from data. Two examples:",
      {list:[
        "**Risk assessment tools** give a person a score for how likely they are to be arrested again. Some courts use them when they decide on bail or sentences.",
        "**[[predictive-policing|Predictive policing]]** uses past crime records to decide where police should patrol."
      ]},
      "Supporters say these tools can be more consistent than human judgment, which also has biases. Critics worry that a tool can turn old patterns into new labels. This is a form of [[algorithmic-bias|algorithmic bias]].",
      {ex:"1. Police have patrolled District A more than District B for years.\n2. More patrols find more offenses, so records show more crime in A.\n3. A program trained on those records sends even more patrols to A.\n4. The new patrols find more offenses in A, and the records look like proof.\n\nResearchers have shown this kind of loop with computer simulations. The records can grow even if real crime in A and B is the same.", label:"Worked example: a feedback loop"},
      "There is also a debate about what “fair” means. In 2016 the news organization ProPublica studied one risk tool used in a Florida county. It found that Black defendants who were **not** arrested again had been wrongly scored “high risk” about twice as often as white defendants. The tool’s maker replied that its scores were equally accurate for both groups. Later research showed that when two groups have different arrest rates, a score usually can’t meet both kinds of fairness at the same time.",
      {h:"Your turn 3"},
      "In your notes app, write 3 to 5 sentences: how could a risk score work like a label? A model answer follows.",
      {list:[
        "Say what the score does (it names a person or a place as “high risk”).",
        "Connect it to labeling theory: how others may treat the person or place.",
        "Mention the data the score was built from.",
        "Give one argument on the other side."
      ]}
    ]},
    {h:"What labeling theory can and can’t explain", body:[
      "**Answer to Your turn 3 (a model; yours will differ).** A risk score gives a person a public label, such as “high risk”. Judges, police or employers may then treat that person with more suspicion, which can close doors, as labeling theory predicts. If the score was built from records shaped by where police patrolled, it may carry old patterns into new decisions. On the other side, supporters say a clear score can be more consistent than one judge’s opinion.",
      "Labeling theory has support. A large review of studies (Petrosino and colleagues, 2010) found that sending young people formally through the justice system, instead of releasing them or diverting them to a program, didn’t reduce later offending. On most measures, it seemed to increase it.",
      "It also has limits:",
      {list:[
        "It doesn’t explain **why the first act happened**. For that, you need theories from the last lesson.",
        "Some people who are labeled stop breaking rules. A label doesn’t decide everything.",
        "Some acts cause serious harm whatever the reaction. Victims’ experience is real; it is more than a label."
      ]},
      {key:"Labeling theory: a public label can close doors and change self-image, which can lead to more of the behavior it condemns. It explains what happens after the first act, not why the first act happened."}
    ]}
   ],
   try:[
    {id:"e2u3-l1-x4", after:1, type:"order", q:"Put the labeling process in order, from the first act to secondary deviance.", items:[
      {t:"A young person breaks a rule once (primary deviance).", why:"Everything starts with an act that, on its own, hasn’t changed how the person sees themselves."},
      {t:"Others react and apply a label such as “troublemaker”.", why:"Labeling theory says the reaction, not the act, is the turning point."},
      {t:"The label brings stigma: some doors close and some people keep their distance.", why:"Stigma follows the label and changes the person’s opportunities and company."},
      {t:"The person begins to accept the label as part of who they are.", why:"The self-concept shifts in response to how others treat them."},
      {t:"Further rule-breaking follows that fits the new identity (secondary deviance).", why:"Secondary deviance comes last. It follows from the adopted identity, which seems to confirm the original label."}
    ]},
    {id:"e2u3-l1-x3", after:1, type:"sort", q:"A teenager is caught shoplifting. Which theoretical lens does each explanation come from?", buckets:["Functionalist","Conflict","Interactionist"], items:[
      {t:"The shop’s public prosecution reminds the whole community where the line is.", b:0, why:"Showing everyone the limits of acceptable behavior is one of Durkheim’s functions of deviance."},
      {t:"She learned it from friends who treat shoplifting as a harmless game.", b:2, why:"Learning deviance from close friends and family is Sutherland’s differential association. It is an interactionist theory."},
      {t:"Shoplifting by poor teenagers is policed more heavily than tax evasion by wealthy people.", b:1, why:"Asking who is policed and who benefits is the conflict lens."},
      {t:"She wants the same brands everyone is told to own but can’t afford them.", b:0, why:"A gap between society’s goals and the means to reach them is Merton’s strain theory, part of the functionalist family."},
      {t:"After being called “a thief” at school, she starts to see herself as one.", b:2, why:"A label that changes self-concept is labeling theory (secondary deviance). It is an interactionist idea."},
      {t:"Laws protecting property were written mainly by and for those who own the most property.", b:1, why:"Linking law to the interests of the powerful is the conflict perspective."}
    ], why:"The same act can be explained at three levels. One is society’s needs (functionalist). Another is power and inequality (conflict). The third is everyday learning and labels (interactionist)."},
    {id:"e2u3-l7-x1", after:2, type:"mcq", q:"Dmitri is a nurse, a father and a keen chess player. Ten years ago he was convicted of a minor offense. At a new job, a colleague finds out, and soon everyone refers to him as “the one with a record”. Which concept fits best?", options:[
      {t:"His record has become a master status.", ok:true, why:"Right. One status, the record, overshadows his other statuses as nurse, father and chess player. Goffman would also call the record a stigma."},
      {t:"This is primary deviance.", why:"Primary deviance is a rule-breaking act that leaves self-image unchanged. Here the question is about how others see him, not about an act."},
      {t:"This is a formal positive sanction.", why:"Nothing here is a reward, and the colleagues’ talk is informal."},
      {t:"This is strain theory.", why:"Strain theory explains rule-breaking through a gap between goals and means. It doesn’t describe how a label takes over someone’s identity."}
    ]},
    {id:"e2u3-l7-x2", after:3, type:"mcq", q:"A city sends more police patrols to the areas with the most recorded crime. A year later, recorded crime has risen in those areas and fallen elsewhere. What is the most careful conclusion?", options:[
      {t:"Part of the change may come from where police looked, so records alone can’t show it.", ok:true, why:"Right. The records can’t show on their own whether real crime changed. More patrols find more offenses. This is the feedback loop: the records can confirm where police already were, as well as where crime is."},
      {t:"Crime moved into those areas from the rest of the city, and the new records prove it.", why:"The records count offenses that police found or were told about. Sending more police somewhere changes what is found."},
      {t:"The patrols failed, because crime went up.", why:"Recorded crime may rise simply because more offenses are found. That doesn’t show real crime rose."},
      {t:"Records are useless, so nothing can be learned.", why:"Too strong. Records are useful when they are checked against other sources, such as victim surveys."}
    ]},
    {id:"e2u3-l1-x8", after:4, type:"explain", q:"A 14-year-old is caught shoplifting once. Using labeling theory, explain how this could lead to more deviance, and why the reaction may matter more than the first act.", size:"3–4 sentences", model:"Labeling theory, from Edwin Lemert, separates primary from secondary deviance. The first theft may be primary deviance: the teenager still sees themselves as an ordinary student. Then the school, police or neighbors may label them a ‘thief’. Others may treat them with suspicion and close doors, and the teenager may start to see themselves that way. That is secondary deviance. The label can become a master status that overshadows everything else. So the reaction can start a loop that produces more of the behavior it condemns.", points:["Describes the first act as primary deviance that leaves self-image unchanged", "Explains how a label changes how others treat the person", "Explains how the label can change the person’s self-image (secondary deviance)", "Mentions master status or the loop that produces more deviance"]}
   ],
   apply:{intro:"Look at how labels work around you. Describe patterns, not individual people, and keep personal notes private.", tasks:[
     {t:"Notice labels in the news", how:["Read three news stories about crime or courts.","Write down every label used for the people involved: “thug”, “offender”, “mother of two”, “ex-convict” and so on.","For each label, ask: does it put the act first or the person first?"], write:"The labels you found, where, and whether each puts the person or the act first…"},
     {t:"Find one rule about criminal records", how:["Search for the rules in your country about when an old criminal record can be seen by employers. Try your government’s justice ministry website, with words such as “criminal record” and “employment”.","Note how long a record stays visible, and whether it depends on the offense.","Write one sentence on how labeling theory would judge the rule."], write:"The rule, its source, how long records stay visible, and what labeling theory would say…"}
   ], proof:"A short list of labels from the news, sorted into person-first and act-first, and notes on one rule about criminal records."},
   read:[
     {book:"soc", where:"Chapter 7, Section 7.2 “Theoretical Perspectives on Deviance and Crime”", note:"The parts on labeling theory and on primary and secondary deviance. On the LibreTexts mirror this is numbered 7.3."}
   ]
  },
  /* ===================== LESSON 4 · Reading crime statistics ===================== */
  {id:"e2u3-l8", title:"Reading crime statistics", minutes:85,
   hook:{q:"Which usually counts more crime: police records, or surveys that ask people what has happened to them?", options:["Police records, since police see the most crime","Victim surveys","They almost always match","Neither counts everyday crimes such as theft"], answer:1, reveal:"**Victim surveys**, usually. Many victims never report a crime, out of fear, shame or distrust of police. So police records miss a hidden share: the [[dark-figure-of-crime|dark figure of crime]]. This lesson shows where crime numbers come from, how to turn counts into rates, and what to check before you believe a crime headline."},
   goals:[
     "Explain the difference between police-recorded crime and victim surveys, and what each misses",
     "Calculate a crime rate per 100,000 people and compare places of different sizes",
     "Explain how a change in recording or reporting can move the numbers",
     "Check a crime headline for its claim and its evidence"
   ],
   learn:[
    {h:"Two ways to count crime", body:[
      {lead:"Crime numbers come from two main kinds of source. They count different things."},
      "**Police-recorded crime** counts offenses that were reported to the police, or found by them, and written down. In the United States, the FBI now collects these figures through its National Incident-Based Reporting System (NIBRS).",
      "A **[[victim-survey|victim survey]]** asks a large sample of people what has happened to them in the past year, whether or not they told the police. Examples are the US National Crime Victimization Survey and the Crime Survey for England and Wales.",
      "Victim surveys usually find more crime than police records. Many victims never report a crime: they think it is too minor, they fear revenge, or they don’t trust the police. The crime that happens but never appears in police records is the **[[dark-figure-of-crime|dark figure of crime]]**.",
      {fig:'<svg viewBox="0 0 340 280"><path class="d-panel" d="M8 8 L196 8 L176 72 L28 72 Z" stroke-width="2"/><text x="102" y="35" text-anchor="middle">All offenses</text><text x="102" y="53" text-anchor="middle">that happen</text><path class="d-gold" d="M28 80 L176 80 L156 144 L48 144 Z" stroke-width="2"/><text x="102" y="107" text-anchor="middle">Reported or</text><text x="102" y="125" text-anchor="middle">discovered</text><path class="d-lup" d="M48 152 L156 152 L138 216 L66 216 Z" stroke-width="2"/><text x="102" y="179" text-anchor="middle">Recorded</text><text x="102" y="197" text-anchor="middle">by police</text><path class="d-rose" d="M66 224 L138 224 L124 270 L80 270 Z" stroke-width="2"/><path class="d-ink" d="M118 247 L200 247" stroke-width="1" stroke-dasharray="3 3"/><text class="s" x="206" y="251">Solved or charged</text><text class="s" x="206" y="28">Victim surveys</text><text class="s" x="206" y="44">try to measure</text><text class="s" x="206" y="60">this level</text><text class="s" x="206" y="96">Dark figure:</text><text class="s" x="206" y="112">the gap between</text><text class="s" x="206" y="128">top and recorded</text><text class="s" x="206" y="144">levels</text><text class="s" x="206" y="180">Police statistics</text><text class="s" x="206" y="196">count this level</text></svg>', alt:"A funnel on the left, notes on the right. At the top, all offenses that happen (victim surveys try to measure this level). Below it, a narrower band of offenses reported or discovered; the dark figure is the gap between the top and recorded levels. Then a narrower band recorded by police, the level police statistics count. At the bottom, the smallest band, offenses solved or charged.", cap:"The crime funnel: each stage is smaller than the one above. A change at any stage changes the numbers you read."},
      "Neither source is complete. Victim surveys miss crimes with no direct victim to ask, such as drug offenses. They miss murders, crimes against businesses, and people who don’t live in ordinary homes, such as people in care homes or without a home. So researchers compare both sources.",
      {table:[
        ["","Police-recorded crime","Victim survey"],
        ["Counts","Crimes reported and written down","Crimes people say happened to them"],
        ["Misses","Crimes never reported","Murder, drug offenses, crimes against businesses"],
        ["Can change when","Police change how they record","The survey changes its questions"]
      ]}
    ]},
    {h:"Counts and rates", body:[
      "A **count** is a total: 450 thefts. A count alone can’t tell you whether a place is safe, because big places have more of everything.",
      "A **[[crime-rate|crime rate]]** divides the count by the population. Then it multiplies by a round number, such as 1,000 or 100,000, so the result is easy to read.",
      {ex:"Rate per 100,000 = count ÷ population × 100,000\n\nTown A: 450 thefts, 30,000 people\n450 ÷ 30,000 × 100,000 = 1,500 per 100,000\n\nCity B: 2,000 thefts, 400,000 people\n2,000 ÷ 400,000 × 100,000 = 500 per 100,000\n\nCity B has more thefts. Town A has the higher rate.", label:"Worked example: a count and a rate", mono:true},
      {h:"Your turn 1"},
      "Work out two robbery rates. Riverside has 360 robberies and 120,000 people. Hillview has 150 robberies and 25,000 people. Riverside’s rate goes in cell A1, and Hillview’s in A2.",
      "In your notes app, write both rates and which town has the higher rate. The answer is at the start of the next part.",
      "Open the practice sheet with the button under these steps. Use your browser’s Back button to return here. On the sheet:",
      {ol:[
        "Tap **Clear the sheet**. If it changes to “Tap again to clear”, tap it again.",
        "Tap A1, type `=360/120000*100000` and tap **Enter**.",
        "Tap A2, type `=150/25000*100000` and tap **Enter**."
      ]},
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"When the counting changes", body:[
      "**Answer to Your turn 1.** Riverside: **300** per 100,000. Hillview: **600** per 100,000. Hillview has fewer robberies but twice the rate.",
      "Recorded crime can rise or fall when crime itself doesn’t change. Three common reasons:",
      {list:[
        "**Recording rules change.** In England and Wales, a 2014 inspection found that police were not recording many reported crimes. Police improved their recording. The Office for National Statistics linked much of a later rise in recorded sexual offenses and less serious violence to this change. The victim survey didn’t show the same rise.",
        "**Reporting becomes easier or more accepted.** A new online form, or more trust in the police, can raise recorded crime.",
        "**Definitions differ.** Countries define offenses such as burglary or assault differently. Treat comparisons between countries with care."
      ]},
      {h:"Your turn 2"},
      "Read this invented table for one country. In your notes app, answer the three questions. The answers come after the next heading.",
      {table:[
        ["Year","Police-recorded thefts","Survey estimate of thefts"],
        ["2022","40,000","400,000"],
        ["2023","44,000","390,000"],
        ["2024","52,000","385,000"],
        ["2025","55,000","380,000"]
      ]},
      {ol:[
        "By what percentage did recorded thefts rise from 2022 to 2025?",
        "What happened to the survey estimate over the same years?",
        "Which is more likely: more theft, or more reporting and recording?"
      ]},
      "For question 1, use a calculator: divide the rise by the 2022 figure, then multiply by 100."
    ]},
    {h:"Reading a crime headline", body:[
      "**Answer to Your turn 2.** (1) (55,000 − 40,000) ÷ 40,000 = 0.375, a **37.5%** rise. (2) The survey estimate fell slowly, by 5% (400,000 to 380,000). (3) More reporting and recording is more likely. The survey, which doesn’t depend on reporting, shows no rise. A good next step would be to check whether reporting became easier, for example through an online form.",
      "Before you believe a crime headline, ask five questions:",
      {ol:[
        "Is it a **count** or a **rate**?",
        "Is it **police-recorded** or from a **victim survey**?",
        "What **period** does it cover, and compared with what?",
        "Did the **way of counting** change?",
        "If someone is blamed, what **evidence** links them to the change?"
      ]},
      {ex:"Headline: “Burglaries up 25% in Northport!”\n\n1. Count or rate? A count: 800 to 1,000.\n2. Source? Police records.\n3. Period? One year.\n4. Counting change? The article doesn’t say. Check the police notes.\n5. Blame? None.\n\nVerdict: a real rise in recorded burglaries. We don’t yet know if burglary itself rose, or if the town’s population grew.", label:"Worked example: five questions"},
      {h:"Your turn 3"},
      "For each sentence below, write in your notes app: **supported** or **not supported** by the evidence given, and why. The answers follow.",
      {ex:"(1) Recorded assaults in Eastvale rose from 300 to 330 last year.\n(2) The town’s population grew from 60,000 to 66,000.\n(3) This proves Eastvale has become more violent.\n(4) The rise is caused by young people.", label:"Your turn 3: a short news report"}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3.** (1) Supported: a plain description of a count. (2) Supported: useful context. (3) Not supported: the rate stayed the same, 500 per 100,000 in both years (300 ÷ 60,000 and 330 ÷ 66,000). (4) Not supported: no evidence about who committed the assaults is given.",
      {list:[
        "**“More crimes means a more dangerous place.”** Compare rates, not counts.",
        "**“Police figures show all crime.”** They show crime that is reported and recorded. The dark figure is missing.",
        "**“A rise in recorded crime means crime rose.”** It may mean more reporting or better recording. Check a victim survey.",
        "**“Crime figures from two countries can be compared directly.”** Definitions and recording rules differ."
      ]},
      {key:"Count or rate? Recorded or survey? Same way of counting? Evidence for any blame? Ask these before you trust a crime number."}
    ]}
   ],
   try:[
    {id:"e2u3-l8-x1", after:0, type:"mcq", q:"Which of these would a national victim survey of households be **least** able to measure?", options:[
      {t:"Murders", ok:true, why:"Right. A victim survey asks people what happened to them. A murder victim can’t answer, so surveys rely on police and health records for murder."},
      {t:"Thefts that were never reported to the police", why:"Victim surveys are designed to catch these. That is their main strength."},
      {t:"Burglaries of people’s homes", why:"Households can report burglaries in a survey, whether or not they told the police."},
      {t:"Assaults that the victim was too afraid to report", why:"A confidential survey can capture these. They are part of the dark figure that police records miss."}
    ]},
    {id:"e2u3-l1-x5", after:1, type:"number", q:"A city of 240,000 people recorded 1,800 burglaries last year. What is the burglary rate **per 100,000 people**? Type the number only: the unit is already beside the box.", answer:750, tol:0.5, unit:"per 100,000", why:"Rate = count ÷ population × 100,000 = 1,800 ÷ 240,000 × 100,000 = 0.0075 × 100,000 = **750 per 100,000**. Rates let you compare places of different sizes.", wrongs:[
      {v:7.5, tol:0.05, why:"That’s the rate **per 1,000** people (0.0075 × 1,000). The question asks per 100,000, so multiply by 100,000 instead."},
      {v:0.75, tol:0.005, why:"That’s the rate per 100 people (a percentage). Multiply 0.0075 by 100,000, not by 100."},
      {v:0.0075, tol:0.0001, why:"You divided correctly but stopped there. That’s burglaries per person. Multiply by 100,000 to get the rate per 100,000."},
      {v:133.33, tol:0.5, why:"You divided the population by the count (240,000 ÷ 1,800). Divide the count by the population, then multiply by 100,000."}
    ], hint2:"Divide burglaries by population, then multiply by 100,000."},
    {id:"e2u3-l8-x2", after:2, type:"number", q:"Recorded frauds in a city rose from 2,400 one year to 3,000 the next, the year an online reporting form started. By what percentage did **recorded** frauds rise?", answer:25, tol:0.1, unit:"%", why:"(3,000 − 2,400) ÷ 2,400 = 600 ÷ 2,400 = 0.25 = **25%**. Remember that this is a rise in recorded frauds. The new online form may explain part or all of it.", wrongs:[
      {v:20, tol:0.1, why:"You divided by the new figure (600 ÷ 3,000). A percentage change divides by the starting value: 600 ÷ 2,400."},
      {v:600, tol:0.5, why:"That is the rise in the count. Divide it by the starting count to get a percentage."},
      {v:125, tol:0.1, why:"That is the new figure as a percentage of the old one (3,000 ÷ 2,400). The rise is 125% − 100% = 25%."}
    ], hint2:"Subtract the old count from the new one, then divide by the old count."},
    {id:"e2u3-l1-x6", after:3, type:"spot", q:"A local news story reports on crime figures. Tap every claim that is **not supported** by the evidence given.", ask:"is an unsupported or misleading claim", parts:[
      "“",
      {t:"Police in Port Ellis recorded 6,000 offenses this year, up from 5,000 last year.", flag:false, why:"This is a plain description of the recorded counts. Reporting it is fine."},
      " ",
      {t:"That 20% jump proves residents are now more likely to be victims of crime.", flag:true, why:"Counts aren’t rates. With the population growing from 50,000 to 62,500, the recorded rate actually **fell**, from 100 to 96 offenses per 1,000 residents."},
      " ",
      {t:"The town’s population grew from 50,000 to 62,500 over the same period.", flag:false, why:"Useful context. It’s exactly what you need to turn counts into rates."},
      " ",
      {t:"Police also launched an online form that makes reporting minor thefts easier.", flag:false, why:"A relevant fact, fairly reported. It’s a reason for caution: easier reporting can raise recorded crime even if real crime doesn’t change."},
      " ",
      {t:"Because recorded crime always matches real crime, no other data is needed.", flag:true, why:"Recorded crime only includes offenses that are reported and recorded. The dark figure of crime means victim surveys are needed to check trends."},
      " ",
      {t:"The regional victim survey will be published next month.", flag:false, why:"Victim surveys capture crimes not reported to police. Mentioning it is sound."},
      " ",
      {t:"The mayor says newcomers must be to blame for the rise.", flag:true, why:"Nothing in the figures shows who committed any offense, and the rate fell. Blaming a group without evidence is scapegoating, not analysis."},
      "”"
    ], why:"Good crime reporting gives rates, says what was counted, and notes changes in how it was counted."}
   ],
   apply:{intro:"Look at real crime figures from your own country, or any country you are interested in.", tasks:[
     {t:"Read one official crime statistic properly", how:["Find a crime figure from your country’s national statistics office or justice ministry (search for “crime statistics” with your country’s name).","Note whether it comes from police records or a victim survey.","Check whether it’s a count or a rate, and what period it covers.","Look for a note about changes in recording rules or definitions."], write:"The figure, its source, count or rate, police-recorded or survey, and one reason it might not show the full picture…"},
     {t:"Check one crime headline", how:["Find a recent news story with a crime number in it.","Answer the five questions from this lesson.","Write a one-line verdict: what the number shows, and what it doesn’t."], write:"The headline, your answers to the five questions, and your verdict…"}
   ], proof:"One official crime statistic with its source, type and a limitation, and one headline checked with the five questions."},
   read:[
     {book:"soc", where:"Chapter 7, Section 7.3 “Crime and the Law”", note:"On the LibreTexts mirror this is numbered 7.4. Its figures are about the United States."}
   ]
  },
  /* ===================== LESSON 5 · Income, wealth and class ===================== */
  {id:"e2u3-l2", title:"Income, wealth and class", minutes:85,
   hook:{q:"Two neighbors each earn 3,000 a month. One owns her apartment outright. The other owes more than everything he owns. Are they equally well off?", options:["Yes: they earn the same","No: earning and owning are different things","Only if they spend the same","It can’t be measured"], answer:1, reveal:"**No.** They have the same [[income]] but very different [[wealth]]. Wealth protects people when they lose a job or fall ill, and it can be passed on to children. This lesson starts with that difference. Then it shows how societies sort people into layers, and how open those layers are."},
   goals:[
     "Define social stratification, and tell income from wealth",
     "Calculate wealth (net worth) from assets and debts",
     "Compare caste systems, class systems and the ideal of meritocracy",
     "Explain social class, status consistency and conspicuous consumption"
   ],
   learn:[
    {h:"Layers that outlast people", body:[
      {lead:"Every society ranks people in some way. Sociologists call the system of ranking social stratification."},
      "**[[stratification|Social stratification]]** is a society’s ranking of people into layers, based on things such as wealth, income, education, occupation and power. The word comes from geology, where rocks lie in layers called strata.",
      "The textbook stresses four points about it:",
      {list:[
        "It belongs to **society**, not to individuals. The layers exist before you are born.",
        "It tends to **last across generations**: children often stay near their parents’ layer.",
        "It is found **everywhere**, but its form varies from place to place.",
        "It comes with **beliefs** that explain or justify it, such as “people get what they deserve”."
      ]},
      "The examples in the textbook come from the United States. The ideas work anywhere, and this lesson uses examples from several regions."
    ]},
    {h:"Income and wealth", body:[
      "**[[income|Income]]** is money coming in over a period of time: wages, a pension, rent from a tenant, interest. Think of water flowing from a tap.",
      "**[[wealth|Wealth]]** is the value of everything you own, minus everything you owe, at one moment. It is also called **net worth**. Think of the water already in the bath.",
      {ex:"Amara’s household owns:\napartment 180,000 · savings 8,000 · car 12,000\nAssets: 180,000 + 8,000 + 12,000 = 200,000\n\nIt owes:\nmortgage 150,000 · student loan 20,000\nDebts: 150,000 + 20,000 = 170,000\n\nWealth = assets − debts = 200,000 − 170,000 = 30,000\n\nAmara’s salary of 40,000 a year is income. It is not part of the calculation.", label:"Worked example: net worth", mono:true},
      "Wealth can be **negative**: someone who owes more than they own has negative net worth. Many young people with student loans start adult life this way.",
      "Wealth divides people more deeply than income. It cushions shocks, it can earn more income, and it can be inherited. An OECD study (2018) looked at a range of rich countries. On average, the richest 10% of households held **52%** of all household wealth. The least wealthy 60% held a little over 12%. Wealth was about twice as concentrated as income.",
      {h:"Your turn 1"},
      "Work out the wealth of two invented people in your notes app. The answers are at the start of the next part.",
      {ol:[
        "Tomás has savings of 4,000 and a motorbike worth 3,000. He owes 6,500 on a credit card. He earns 2,000 a month.",
        "Hana owns a laptop worth 1,000 and has savings of 2,000. She owes 9,000 on a student loan."
      ]}
    ]},
    {h:"Closed and open systems", body:[
      "**Answer to Your turn 1.** (1) Tomás: 4,000 + 3,000 − 6,500 = **500**. His monthly pay is income, so leave it out. (2) Hana: 1,000 + 2,000 − 9,000 = **−6,000**. She has negative wealth.",
      "Stratification systems differ in how **open** they are: can people move between layers?",
      {list:[
        "A **[[caste-system|caste system]]** is closed. Your position is fixed at birth. People marry within their own group, and occupations often follow the group. Rules about ritual **purity**, for example about who may share food or water, have often limited contact between groups.",
        "A **[[class-system|class system]]** is more open. Position depends on both birth and achievement. People can move up or down, and can marry across groups.",
        "A **[[meritocracy]]** would rank people only by their effort and talent. Michael Young made the word popular in a 1958 satire that warned against such a society. No real society is a pure meritocracy."
      ]},
      {fig:'<svg viewBox="0 0 340 506"><defs><marker id="e2u3-l2-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="22" text-anchor="middle">Class system: a ladder</text><path class="d-ink" d="M110 36 L110 226 M210 36 L210 226" stroke-width="3"/><path class="d-ink" d="M110 56 L210 56 M110 96 L210 96 M110 136 L210 136 M110 176 L210 176 M110 216 L210 216" stroke-width="2"/><text class="s" x="222" y="60">upper</text><text class="s" x="222" y="100">upper-middle</text><text class="s" x="222" y="140">middle</text><text class="s" x="222" y="180">working</text><text class="s" x="222" y="220">poor</text><circle class="d-sage" cx="160" cy="164" r="9" stroke-width="2"/><path class="d-ink" d="M160 152 L160 104" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#e2u3-l2-a)"/><text class="s" x="56" y="120" text-anchor="middle">people</text><text class="s" x="56" y="136" text-anchor="middle">can climb</text><text class="s" x="56" y="152" text-anchor="middle">or slip</text><text x="170" y="266" text-anchor="middle">Caste system: sealed blocks</text><rect class="d-gold" x="50" y="280" width="240" height="44" stroke-width="3"/><text class="s" x="170" y="307" text-anchor="middle">born here, stay here</text><rect class="d-lup" x="50" y="330" width="240" height="44" stroke-width="3"/><text class="s" x="170" y="357" text-anchor="middle">marry within the block</text><rect class="d-sage" x="50" y="380" width="240" height="44" stroke-width="3"/><text class="s" x="170" y="407" text-anchor="middle">occupation by birth</text><rect class="d-rose" x="50" y="430" width="240" height="44" stroke-width="3"/><text class="s" x="170" y="457" text-anchor="middle">status passed to children</text><text class="s" x="170" y="496" text-anchor="middle">thick walls: little or no movement</text></svg>', alt:"Top: a ladder with rungs labeled upper, upper-middle, middle, working and poor, with a person moving up a rung. Bottom: four stacked sealed blocks with thick walls, labeled born here stay here, marry within the block, occupation by birth, status passed to children.", cap:"Open and closed systems. Real societies fall somewhere between the two."},
    ]},
    {h:"Caste-like systems today", body:[
      "Caste-like systems have existed in many places. Apartheid South Africa ranked people by law, using racial categories. In feudal Japan, some groups were treated as outcastes from birth. Their descendants (often called buraku people) still face discrimination in some areas.",
      {ex:"The textbook says India’s caste system has been “officially dismantled”. More precisely, India’s 1950 Constitution abolished “untouchability” and banned caste discrimination. It did not abolish caste itself. Caste still shapes many marriages and social networks, and caste discrimination continues. The state lists Scheduled Castes and other groups for reserved places in education, government jobs and legislatures.", label:"Textbook check: caste in India today"},
      {h:"Your turn 2"},
      "Place each invented society on a scale from **closed** to **open**. Write one reason for each in your notes app. The answers come after the next heading.",
      {ol:[
        "In Society P, your family’s group decides your job. Marrying outside the group is forbidden.",
        "In Society Q, about a third of adults are in a different class from their parents. Children of rich families are still more likely to be rich.",
        "In Society R, your exam results at 18 decide your job. But only families who can pay for tutoring get high results."
      ]}
    ]},
    {h:"Class, status and taste", body:[
      "**Answer to Your turn 2.** P is closed, like a caste system: birth decides job and marriage. Q is fairly open, a class system, though family background still matters. R looks like a meritocracy, but it isn’t one: money buys the results, so birth still matters a lot. Most real societies are somewhere between P and Q.",
      "A **[[social-class|social class]]** is a group of people with similar income, wealth, education and occupation. People in the same class tend to share **life chances**: how long they live, what schooling they get, what work they find.",
      "**[[status-consistency|Status consistency]]** is how evenly a person ranks on different measures. A rich, highly educated lawyer has high consistency. Low consistency is common in some situations.",
      {ex:"Lina trained as an engineer in her home country. After moving abroad, she drives a taxi while her qualifications are checked.\n\nEducation: high. Occupation: lower. Income: lower.\n\nShe has low status consistency. Many migrants are in this position for a time.", label:"Worked example: low status consistency"},
      "Class also shows in everyday choices. Thorstein Veblen (1899) wrote about **[[conspicuous-consumption|conspicuous consumption]]**: buying things that others can see, mainly to show status. A large logo, an expensive car parked where everyone can see it, or a holiday photo posted online can all signal class.",
      {h:"Your turn 3"},
      "Write 3 to 5 sentences about an invented person with low status consistency. A model answer follows.",
      {list:[
        "Give the person’s education, occupation and income.",
        "Say which measures are high and which are low.",
        "Use the term status consistency correctly.",
        "Suggest one social reason for the mismatch (a reason in society, not a personal one)."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model; yours will differ).** Diego has a law degree, so he ranks high on education. He works in a call center and earns a low income, so he ranks lower on occupation and income. This mismatch is low status consistency. One social reason may be that there are far fewer legal jobs than law graduates in his region.",
      {list:[
        "**“Income and wealth are the same.”** Income is a flow; wealth is a stock. Two people with the same pay can have very different wealth.",
        "**“A high salary means you are wealthy.”** Not if you owe more than you own.",
        "**“Caste only exists in one country.”** Caste-like systems have existed in many regions. In India, caste discrimination is illegal but continues.",
        "**“My country is a meritocracy.”** No real society ranks people purely on merit. Family wealth, schooling and contacts matter everywhere."
      ]},
      {key:"Income flows in; wealth is what you hold. Stratification systems range from closed (caste) to open (class), and none is a pure meritocracy."}
    ]}
   ],
   try:[
    {id:"e2u3-l2-x6", after:1, type:"mcq", q:"Which of these are examples of **wealth** rather than income? Choose all that apply.", options:[
      {t:"A plot of farmland inherited from a grandparent", ok:true, why:"Land is an asset someone owns: part of wealth."},
      {t:"Shares in a company", ok:true, why:"Shares are owned assets, so they count toward wealth (the dividends they pay are income)."},
      {t:"A monthly pension payment", why:"A payment that arrives over time is income, a flow."},
      {t:"Savings in a bank account", ok:true, why:"Money held now is part of wealth (the interest it earns is income)."},
      {t:"An hourly wage", why:"Wages are income: money coming in for work."}
    ], why:"Income is a flow over time; wealth is the net value of what you own at one moment."},
    {id:"e2u3-l2-x2", after:1, type:"number", q:"Kenji owns a house worth 250,000, savings of 15,000 and a car worth 10,000. He owes 190,000 on his mortgage and 25,000 on a business loan. His salary is 48,000 a year. What is his **wealth** (net worth)?", answer:60000, tol:1, unit:"", why:"Wealth = assets − debts. Assets: 250,000 + 15,000 + 10,000 = 275,000. Debts: 190,000 + 25,000 = 215,000. Wealth = 275,000 − 215,000 = **60,000**. His salary is income, a separate measure, so it isn’t part of the calculation.", wrongs:[
      {v:275000, tol:1, why:"That’s his total assets. Wealth is net worth: subtract what he owes (215,000)."},
      {v:108000, tol:1, why:"You added his salary (48,000). Salary is income, a flow, not something he owns. Leave it out."},
      {v:85000, tol:1, why:"You subtracted only the mortgage. Subtract the business loan too."},
      {v:490000, tol:1, why:"You added the debts to the assets. Debts reduce wealth, so subtract them: 275,000 − 215,000."}
    ], hint2:"Add everything he owns, then subtract everything he owes. Leave the salary out."},
    {id:"e2u3-l2-x1", after:3, type:"sort", q:"Does each feature belong to a caste system or a class system?", buckets:["Caste system","Class system"], items:[
      {t:"Your position is fixed at birth and lasts for life.", b:0, why:"A closed system, where position comes from birth (ascribed status), is the defining feature of caste."},
      {t:"Marrying someone from a different group is possible and fairly common.", b:1, why:"Marrying outside your own group is possible in class systems; caste systems require marriage within the group."},
      {t:"Your occupation is expected to follow your family’s hereditary group.", b:0, why:"Linking occupation to birth group is a caste feature."},
      {t:"A child of factory workers can become a lawyer, though it may be harder for her.", b:1, why:"Movement between layers is possible in a class system, even if unequal."},
      {t:"Rules about purity limit contact between groups.", b:0, why:"Ideas of ritual purity have been used to justify caste boundaries."},
      {t:"Position depends partly on education and achievement.", b:1, why:"Class systems mix status you are born into (ascribed) with status you earn (achieved)."}
    ], why:"The key question is openness: can people move between layers, and marry between them?"},
    {id:"e2u3-l2-x4", after:4, type:"mcq", q:"Priya has a master’s degree, works as a delivery rider and earns a low income. Which concept best describes her position?", options:[
      {t:"Low status consistency: she ranks high on education but low on occupation and income.", ok:true, why:"Right. Status consistency asks whether a person ranks at a similar level across factors. Hers are mismatched."},
      {t:"Downward intergenerational mobility.", why:"That would compare her to her parents. Nothing here tells us about them."},
      {t:"A caste system.", why:"Nothing suggests her position is fixed at birth. A mismatch between education and job is a class-system phenomenon."},
      {t:"Conspicuous consumption.", why:"That means buying visible goods to show status, which isn’t described here."}
    ]}
   ],
   apply:{intro:"Apply these ideas to your own world. Keep personal and family details private: these notes are for you.", tasks:[
     {t:"Income or wealth? A quick sort", how:["List ten money-related things for an imagined household. Examples are a salary, a pension, a phone, a loan, savings, an apartment the household owns or a car.","Mark each as income, an asset (part of wealth) or a debt.","Work out a rough net worth for the household. You don’t need to use your own real figures."], write:"Your list, sorted into income, assets and debts, and a rough net worth…"},
     {t:"Spot class markers around you", how:["Look through some adverts, social media posts or shop websites, and notice signals of class or status: brands, accents, schools, holidays, ways of dressing. Add any you notice in everyday speech over the next few days.","For each, note whether it signals money, education or something else.","Be respectful: describe signals, not individual people."], write:"Five or more class markers, where you saw them, and what each signals…"}
   ], proof:"A sorted income–wealth list with a rough net worth, and five class markers you noticed."},
   read:[
     {book:"soc", where:"Chapter 9, Section 9.1 “What Is Social Stratification?”", note:"On the LibreTexts mirror this is numbered 9.2."}
   ]
  },
  /* ===================== LESSON 6 · Social mobility, and why inequality exists ===================== */
  {id:"e2u3-l9", title:"Social mobility, and why inequality exists", minutes:90,
   hook:{q:"“Meritocracy”, a society that rewards people purely on merit, sounds like an ideal. How did the word first become popular?", options:["Through a 1958 satire warning against it","Through a government plan for fairer schools","Through a famous speech praising business success","Through an ancient Greek book on politics"], answer:0, reveal:"Through **a 1958 satire** by Michael Young, who used it to warn against such a society. Young worried that people at the top would believe they fully deserved their place. This lesson looks at how much people really move between layers, and at the debate about whether inequality is useful."},
   goals:[
     "Identify intergenerational, intragenerational and structural mobility in real situations",
     "Read a simple mobility table and say what it shows",
     "Compare the Davis–Moore hypothesis with Tumin’s reply",
     "Compare Marx’s and Weber’s views of class"
   ],
   learn:[
    {h:"Moving up, moving down", body:[
      {lead:"In a class system, people can move between layers. Sociologists call this social mobility."},
      "**[[social-mobility|Social mobility]]** is movement up or down between positions in a stratification system. Sociologists usually measure it with occupation, income or education. There are two main ways to compare:",
      {list:[
        "**[[intergenerational-mobility|Intergenerational mobility]]** compares parents and their children. A child of farmers who becomes a teacher has moved up between generations.",
        "**[[intragenerational-mobility|Intragenerational mobility]]** is change within one person’s life. A hotel cleaner who becomes the hotel’s manager 20 years later has moved up within one life."
      ]},
      "Mobility can also be **downward**. A miner who loses his job at 50 and takes lower-paid work has moved down within his life.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u3-l9-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-sage" x="8" y="8" width="196" height="56" rx="10" stroke-width="2"/><text x="106" y="31" text-anchor="middle">Grandparents</text><text class="s" x="106" y="50" text-anchor="middle">rice farmers</text><path class="d-ink" d="M106 66 L106 100" stroke-width="2" marker-end="url(#e2u3-l9-a)"/><rect class="d-gold" x="8" y="104" width="196" height="56" rx="10" stroke-width="2"/><text x="106" y="127" text-anchor="middle">Parents</text><text class="s" x="106" y="146" text-anchor="middle">factory workers</text><path class="d-ink" d="M106 162 L106 196" stroke-width="2" marker-end="url(#e2u3-l9-a)"/><rect class="d-lup" x="8" y="200" width="196" height="92" rx="10" stroke-width="2"/><text x="106" y="222" text-anchor="middle">Mei</text><text class="s" x="106" y="242" text-anchor="middle">clerk at 20</text><path class="d-ink" d="M106 248 L106 266" stroke-width="2" marker-end="url(#e2u3-l9-a)"/><text class="s" x="106" y="282" text-anchor="middle">manager at 45</text><text class="s" x="214" y="80">intergenerational</text><text class="s" x="214" y="96">(parents → child)</text><text class="s" x="214" y="176">intergenerational</text><text class="s" x="214" y="192">(parents → child)</text><text class="s" x="214" y="252">intragenerational</text><text class="s" x="214" y="268">(within one life)</text></svg>', alt:"Three stacked boxes. Grandparents were rice farmers. An arrow labeled intergenerational leads to parents, factory workers. Another intergenerational arrow leads to Mei, who was a clerk at 20 and a manager at 45; the arrow inside her box is labeled intragenerational, within one life.", cap:"Mei’s family over three generations. Factories opening and farms using machines also moved many families at once: structural mobility."},
      {ex:"Mei’s grandparents grew rice. Her parents worked in a factory. Mei started as a clerk and became a manager.\n\n• From her grandparents to her parents: upward intergenerational mobility.\n• From her parents to Mei: upward intergenerational mobility.\n• Mei, from clerk to manager: upward intragenerational mobility.", label:"Worked example: one family, three generations"}
    ]},
    {h:"When the economy moves", body:[
      "Sometimes many people move at once, because the economy itself changes. This is **[[structural-mobility|structural mobility]]**.",
      {list:[
        "When a country industrializes, millions of farm families move into factory and office work. Many of them move up, because new jobs appear.",
        "When mines or factories close, whole towns can move down at the same time."
      ]},
      "Structural mobility matters for how we read success stories. If the number of office jobs doubles, many people move up. That says more about the economy than about each person’s effort.",
      {h:"Your turn 1"},
      "Label each case in your notes app: intergenerational or intragenerational, up or down. Add “structural” if a change in the economy moved many people at once. The answers are at the start of the next part.",
      {ol:[
        "Sione’s mother cleaned offices. Sione is now a nurse.",
        "Ana was a bank clerk for 20 years. When most local branches closed, she took a lower-paid job in a shop.",
        "Dmitri started as a junior cook and now owns a restaurant.",
        "In one region, a car factory opens and thousands of farm workers’ children get factory jobs."
      ]}
    ]},
    {h:"How much mobility is there?", body:[
      "**Answer to Your turn 1.** (1) Intergenerational, up. (2) Intragenerational, down, and structural: branch closures moved many workers at once. (3) Intragenerational, up. (4) Intergenerational, up, and structural.",
      "One family’s story can’t tell us how common mobility is. Researchers use data on whole populations.",
      "The OECD’s report *A Broken Social Elevator?* (2018) found low mobility between generations in many countries. It spoke of **sticky floors**, where children of poor families tend to stay low, and **sticky ceilings**, where children of rich families tend to stay high. It estimated that, on average across OECD countries, it could take about **4.5 generations** for the descendants of a low-income family to reach average income.",
      "More unequal countries tend to have less mobility between generations. The economist Alan Krueger called this pattern the **Great Gatsby curve** (2012). It is a correlation. It doesn’t show which one causes the other.",
      {h:"Your turn 2"},
      "Read this invented table. Each row follows 100 children whose parents were in the **poorest fifth** of their country. In your notes app, answer the questions. The answers come after the next heading.",
      {table:[
        ["Country","Still in poorest fifth as adults","Reached richest fifth as adults"],
        ["Country P","35 of 100","8 of 100"],
        ["Country Q","26 of 100","13 of 100"]
      ]},
      {ol:[
        "Which country has more mobility for these children?",
        "If family background made no difference at all, how many of the 100 would you expect to reach the richest fifth?",
        "What does that tell you about both countries?"
      ]}
    ]},
    {h:"Is inequality useful? Davis–Moore and Tumin", body:[
      "**Answer to Your turn 2.** (1) Country Q: fewer children stay at the bottom, and more reach the top. (2) **20 of 100**, because the richest fifth is 20% of people. (3) In both countries, children from poor families are less likely than that to reach the top, so family background still matters. Q is closer to equal chances than P.",
      "Why does inequality exist at all? Two functionalist sociologists, Kingsley Davis and Wilbert Moore, gave one answer in 1945. It is known as the **[[davis-moore|Davis–Moore hypothesis]]**.",
      {list:[
        "Some jobs are more important to society, and some need rare talent or long training.",
        "To attract people to those jobs, society must offer higher rewards.",
        "So, in this view, inequality helps fill the most important roles."
      ]},
      "Melvin Tumin replied in 1953. Two of his main points:",
      {list:[
        "It is hard to measure how important a job is. High pay doesn’t prove importance.",
        "Stratification can **block** talent. A gifted child from a poor family may not afford long training."
      ]},
      "Later critics, and the textbook, add a third point: the hypothesis ignores inequalities of gender and race, which also shape pay.",
      "Both views are still debated. Some economists stress the role of incentives. Many sociologists stress inherited advantage."
    ]},
    {h:"Marx and Weber", body:[
      "Karl Marx saw class through ownership. Capitalism has two main classes. The **[[bourgeoisie]]** own the **[[means-of-production|means of production]]**: factories, land, machines and money for investment. The **[[proletariat]]** own none of these, so they must sell their labor to live.",
      "Marx argued that owners profit from workers’ labor. He predicted that workers would one day become aware of their shared interests (class consciousness) and overturn the system. Critics point out that a large middle class grew instead. Supporters reply that owning capital still shapes life chances.",
      "Max Weber thought one ladder was too simple. In *Economy and Society* (published in 1922, after his death), he separated three dimensions:",
      {table:[
        ["Weber’s dimension","What it means","Example"],
        ["Class","Economic position","A wealthy business owner"],
        ["Status","Social honor or respect","A respected but poorly paid religious leader"],
        ["Party","Power to influence decisions","A village elder whose opinion decides local matters"]
      ]},
      "Most sociologists today use several measures of position for this reason.",
      {h:"Your turn 3"},
      "Compare two views. In your notes app, write 3 to 5 sentences on why a bank executive earns far more than a nurse. A model answer follows.",
      {list:[
        "Give the Davis–Moore explanation.",
        "Give Tumin’s reply, or a conflict view such as Marx’s.",
        "Present both fairly, without saying which is right.",
        "Name one kind of evidence that could help test them."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model; yours will differ).** Davis and Moore would say the executive’s job needs rare skills and carries great responsibility, so high pay is needed to attract good people. Tumin would ask whether the job is really more important than nursing, and point out that who can reach such jobs depends partly on family money and contacts. A conflict theorist would add that executives are close to owners of capital and can shape their own pay. Evidence could include whether jobs with similar training and importance are paid differently, for example by gender.",
      {list:[
        "**“One person’s rise proves anyone can make it.”** Mobility is measured across whole populations.",
        "**“Moving up always means personal effort.”** Much mobility is structural.",
        "**“High pay proves a job is important.”** That uses the result to prove the cause. Tumin made this point.",
        "**“Marx and Weber agreed.”** Marx centered ownership. Weber added status and power as separate dimensions."
      ]},
      {key:"Mobility can be between generations, within one life, or structural. Davis–Moore says inequality fills vital roles; Tumin says it also blocks talent."}
    ]}
   ],
   try:[
    {id:"e2u3-l2-x3", after:1, type:"match", q:"Match each situation to the type of social mobility it shows best.", pairs:[
      ["Oluwaseun’s parents were market traders; he is now a software engineer.","Intergenerational mobility","The comparison is between generations: parents’ position versus the child’s."],
      ["Ana started as a cleaner at a hotel and, over 20 years, became its general manager.","Intragenerational mobility","The change happens within one person’s working life."],
      ["When a country industrializes fast, millions of rural families move into factory and office work.","Structural mobility","Whole groups move because the structure of the economy changed, not because of individual effort alone."],
      ["After the mine closes, a skilled miner in his fifties ends up in lower-paid, insecure work.","Downward intragenerational mobility","He moves down within his own lifetime. (The mine closure also has a structural cause, which is worth noticing.)"]
    ]},
    {id:"e2u3-l2-x7", after:2, type:"spot", q:"A magazine column argues about fairness. Tap every claim that is **not supported** or doesn’t follow from the evidence.", ask:"is an unsupported or faulty claim", parts:[
      {t:"Our new chief executive grew up in a poor neighborhood and worked her way to the top.", flag:false, why:"A factual story about one person. Nothing wrong with reporting it."},
      " ",
      {t:"Her story proves our country is a meritocracy where anyone can succeed.", flag:true, why:"One case can’t show what is typical. Mobility is measured across whole populations, and no society is a pure meritocracy."},
      " ",
      {t:"Over the last 40 years, the share of office jobs in the economy has roughly doubled.", flag:false, why:"A relevant structural fact (assume it’s from official statistics). It actually points to structural mobility."},
      " ",
      {t:"So everyone who moved into office work did it purely through personal effort.", flag:true, why:"Suppose the number of office jobs doubles. Many people then move up because the structure changed. That is structural mobility, not effort alone."},
      " ",
      {t:"Official data show children of high earners are far more likely to become high earners themselves.", flag:false, why:"This is a fair statement of intergenerational evidence. It is the kind of data that mobility research uses."},
      " ",
      {t:"That just shows talent is inherited, so no other explanation is needed.", flag:true, why:"Parents also pass on wealth, schooling, contacts and expectations. Jumping to one cause ignores the rest."}
    ]},
    {id:"e2u3-l2-x5", after:4, type:"sort", q:"Which thinker’s view does each statement express?", buckets:["Davis and Moore","Marx","Weber"], items:[
      {t:"Surgeons must be paid more, or too few people would endure the long training.", b:0, why:"Higher rewards for roles that matter most and are hard to fill is the Davis–Moore hypothesis."},
      {t:"Owners profit from the labor of workers who own nothing but their ability to work.", b:1, why:"The split between owners of the means of production and workers is Marx’s core idea."},
      {t:"A poorly paid religious leader can still have great social honor.", b:2, why:"Separating status (honor) from class (economic position) is Weber’s contribution."},
      {t:"Inequality motivates people to fill the most important positions.", b:0, why:"This is the functional argument that stratification benefits society."},
      {t:"Power, wealth and prestige are three different dimensions of ranking.", b:2, why:"Class, status and party are Weber’s three dimensions."},
      {t:"Workers will one day become conscious of their shared interests and change the system.", b:1, why:"Class consciousness leading to change is Marx’s prediction."}
    ]},
    {id:"e2u3-l2-x8", after:5, type:"explain", q:"A surgeon earns many times more than a care worker. Explain how Davis and Moore’s functionalist argument would justify this difference, and how Melvin Tumin replied.", size:"3–4 sentences", model:"Kingsley Davis and Wilbert Moore (1945), in a functionalist argument, said that jobs which are important and need rare talent and long training must pay more. Otherwise not enough people would take them on, so inequality helps fill vital roles such as surgery. Melvin Tumin (1953) replied that stratification itself blocks talented people from poorer backgrounds, who may not afford the long training, so rewards don’t simply follow talent. He also argued that it is hard to measure how important a job is, so high pay doesn’t prove importance.", points:["States that Davis and Moore link high pay to important jobs needing rare talent and long training", "Identifies it as a functionalist argument that inequality fills vital roles", "Gives Tumin’s point that stratification blocks talented people from poorer backgrounds", "Mentions Tumin’s point that a job’s importance is hard to measure"]}
   ],
   apply:{intro:"Apply mobility ideas to your own world. Keep personal and family details private.", tasks:[
     {t:"Map a family across generations", how:["Ask an older relative or family friend who is happy to talk. They can skip any question. Or use what you already know about your own family.","Note the main occupation and education of three generations if you can.","Mark each change as upward, downward or stable, and as intergenerational or intragenerational.","Ask what changed in the economy at the time: new industries, closures, migration, more schooling. That’s the structural part."], write:"Three generations, their work and schooling, the type of mobility, and the structural changes behind it…"},
     {t:"Weber’s three dimensions around you", how:["Think of three people in public life or in your community (no private details needed).","For each, note whether they rank high or low on class (money), status (respect) and party (power).","Find one person who ranks very differently on the three."], write:"Three people, their rank on class, status and party, and the most mixed case…"}
   ], proof:"A three-generation mobility map with the type of each change, and three people placed on Weber’s three dimensions."},
   read:[
     {book:"soc", where:"Chapter 9, Section 9.2 “Social Stratification and Mobility in the United States” and Section 9.4 “Theoretical Perspectives on Social Stratification”", note:"LibreTexts numbers these 9.3 and 9.5. The book doesn’t cover Weber’s class, status and party; see the Codex entry on social stratification."}
   ]
  },
  /* ===================== LESSON 7 · Measuring global inequality ===================== */
  {id:"e2u3-l3", title:"Measuring global inequality", minutes:85,
   hook:{q:"Two countries have about the same average income per person. Could people in one still live much longer and get far more schooling?", options:["No: income decides health and schooling","Yes: countries with similar incomes can differ a lot","Only if one country is much bigger","Only if both are rich countries"], answer:1, reveal:"**Yes.** That’s why the [[human-development-index|Human Development Index]] adds a long and healthy life and knowledge to income. This lesson shows the main ways to measure inequality between countries, and how poverty is measured. Each measure shows something, and each one hides something."},
   goals:[
     "Explain global stratification and why the country you are born in matters so much",
     "Place a country in a World Bank income group, and say what the HDI adds",
     "Tell absolute poverty from relative poverty, and apply the international poverty line",
     "Say who is most likely to be poor, and describe poor people with respect"
   ],
   learn:[
    {h:"Where you are born", body:[
      {lead:"Lessons 5 and 6 looked at layers inside one society. This lesson zooms out to the whole world."},
      "**[[global-stratification|Global stratification]]** is the unequal spread of wealth, power and opportunity **between** countries, alongside the inequality **within** each one. The country where you are born shapes how long you are likely to live, how much schooling you get and what work you find.",
      "Older labels split the world into a First World (rich, capitalist), a Second World (communist) and a Third World (the rest). These were Cold War labels and are now out of date. Today you will also see **Global North** and **Global South**. These describe economic position more than geography: Australia is usually counted in the Global North.",
      "This lesson uses two official measures: income groups and the Human Development Index. Then it looks at poverty lines."
    ]},
    {h:"Income groups", body:[
      "The World Bank sorts countries by **[[gni-per-capita|GNI per capita]]**. GNI (gross national income) is the total income earned by a country’s residents in a year. Per capita means per person: GNI divided by the population.",
      "It puts every country into one of four groups. The thresholds change every 1 July. These are the groups for the World Bank’s fiscal year 2027, which started on 1 July 2026. They are based on 2025 GNI per capita in US dollars.",
      {table:[
        ["Income group","GNI per capita (US$)"],
        ["Low income","1,175 or less"],
        ["Lower-middle income","1,176 to 4,635"],
        ["Upper-middle income","4,636 to 14,375"],
        ["High income","more than 14,375"]
      ]},
      {fig:'<svg viewBox="0 0 340 280"><text class="s" x="170" y="16" text-anchor="middle">GNI per person, US$ (from 1 July 2026)</text><rect class="d-gold" x="20" y="28" width="60" height="58" stroke-width="2"/><rect class="d-lup" x="20" y="90" width="60" height="58" stroke-width="2"/><rect class="d-sage" x="20" y="152" width="60" height="58" stroke-width="2"/><rect class="d-rose" x="20" y="214" width="60" height="58" stroke-width="2"/><text x="94" y="54">High</text><text class="s" x="94" y="72">more than 14,375</text><text x="94" y="116">Upper-middle</text><text class="s" x="94" y="134">4,636 to 14,375</text><text x="94" y="178">Lower-middle</text><text class="s" x="94" y="196">1,176 to 4,635</text><text x="94" y="240">Low</text><text class="s" x="94" y="258">1,175 or less</text></svg>', alt:"Four stacked blocks, from top to bottom. High income: more than 14,375 US dollars of GNI per person. Upper-middle: 4,636 to 14,375. Lower-middle: 1,176 to 4,635. Low: 1,175 or less.", cap:"The World Bank’s four income groups for fiscal year 2027. The blocks are not drawn to scale."},
      "GNI per capita is an **average**. It can rise while many people stay poor, because it says nothing about how income is shared. It also says nothing about health or schooling.",
      {h:"Your turn 1"},
      "Use the table to place each invented country in an income group. Write your answers in your notes app. The answers are at the start of the next part.",
      {ol:[
        "Country A: GNI per capita of US$980",
        "Country B: US$4,700",
        "Country C: US$14,000",
        "Country D: US$15,200"
      ]}
    ]},
    {h:"More than money: the HDI", body:[
      "**Answer to Your turn 1.** A: low income. B: upper-middle income (just above 4,635). C: upper-middle income. D: high income.",
      "The UN Development Programme (UNDP) publishes the **[[human-development-index|Human Development Index (HDI)]]**. It combines three things into one number between 0 and 1:",
      {list:[
        "**A long and healthy life**, measured by life expectancy at birth.",
        "**Knowledge**, measured by expected years of schooling for children and average years of schooling for adults.",
        "**A decent standard of living**, measured by GNI per capita, adjusted for local prices."
      ]},
      "UNDP puts countries into four groups: very high (0.800 and above), high (0.700 to 0.799), medium (0.550 to 0.699) and low (below 0.550)."
    ]},
    {h:"Same income, different lives", body:[
      {ex:"Two invented countries have the same income per person, about 6,000 dollars (adjusted for prices).\n\n• Country E: life expectancy 76 years. Children can expect 14 years of school; adults have 10 on average. HDI about 0.73 (high).\n• Country F: life expectancy 62 years. Children can expect 10 years of school; adults have 5 on average. HDI about 0.56 (medium).\n\nSame income, different lives. Public health and schools can make the difference.", label:"Worked example: same income, different HDI"},
      "The HDI also has limits. It is an average too, so it hides inequality inside a country. It doesn’t measure unpaid work, freedom or safety."
    ]},
    {h:"Poverty lines", body:[
      "There are two main ways to define poverty:",
      {list:[
        "**[[absolute-poverty|Absolute poverty]]** means lacking basic needs such as enough food, clean water and shelter. It uses a fixed line. The World Bank calls the lowest line **extreme poverty**.",
        "**[[relative-poverty|Relative poverty]]** means having much less than most people in your own society. The line moves with the society’s living standards. The EU uses 60% of the national median income; many OECD figures use 50%."
      ]},
      "The World Bank’s **[[international-poverty-line|international poverty line]]** is **$3.00 per person per day**, since June 2025. It is in **[[purchasing-power-parity|PPP]]** dollars from 2021. PPP (purchasing power parity) adjusts money for what it can buy locally. So $3.00 PPP means the amount of local money that buys what $3.00 bought in the United States in 2021. It is not $3.00 at the exchange rate.",
      "In October 2026 the World Bank estimated that about **811 million** people, roughly one person in ten, live below this line. It also uses higher lines of $4.20 and $8.30 a day, which match typical poverty lines in lower-middle and upper-middle income countries.",
      {ex:"A family of 5 lives on 435 PPP dollars a month (use 30 days).\n\nPer day for the family: 435 ÷ 30 = 14.50\nPer person per day: 14.50 ÷ 5 = 2.90\n\n2.90 is below 3.00, so each person counts as living in extreme poverty.", label:"Worked example: applying the line", mono:true},
      {h:"Your turn 2"},
      "A household of 4 people lives on 390 PPP dollars a month. Cell A1 will show its amount per person per day (390 ÷ 30 days ÷ 4 people). In another country the median income is 1,800 a month. Cell A2 will show a relative poverty line of 60% of that median.",
      "In your notes app, write (1) the household’s amount per person per day, and which of the three World Bank lines it is above or below, and (2) the relative poverty line. Work them out on the sheet first. The answers come after the next heading.",
      "Open the practice sheet with the button under these steps. Use your browser’s Back button to return here. On the sheet:",
      {ol:[
        "Tap **Clear the sheet**. If it changes to “Tap again to clear”, tap it again.",
        "Tap A1, type `=390/30/4` and tap **Enter**.",
        "Tap A2, type `=1800*0.6` and tap **Enter**."
      ]},
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Who is poor?", body:[
      "**Answer to Your turn 2.** (1) 390 ÷ 30 ÷ 4 = **3.25** PPP dollars per person per day. That is above the $3.00 extreme poverty line, but below the $4.20 and $8.30 lines. (2) 1,800 × 0.6 = **1,080** a month. A household below that counts as being in relative poverty.",
      "Poverty is not shared evenly. The textbook highlights three patterns:",
      {list:[
        "**The [[feminization-of-poverty|feminization of poverty]]**: Diana Pearce (1978) used this term for the pattern that women are more likely than men to be poor in many societies. Unpaid care work and lower pay are part of the reason.",
        "**The [[informal-economy|informal economy]]**: much work, especially in poorer countries, has no contract, no sick pay and no pension.",
        "**Debt bondage**: in the worst cases, people are forced to work to pay off a debt that never ends. It is a form of modern slavery."
      ]},
      "Describe poor people with respect. People in poverty save, migrate, start businesses and organize. Describing whole regions only through suffering is inaccurate.",
      {h:"Your turn 3"},
      "Read this invented country profile. Then write 3 to 5 sentences in your notes app: what does its income group show, and what does it hide? A model answer follows.",
      {table:[
        ["Measure","Country G"],
        ["GNI per capita","US$5,200 (upper-middle income)"],
        ["HDI","0.66 (medium)"],
        ["People below $4.20 a day","18%"],
        ["Girls finishing secondary school","48%"]
      ]},
      {list:[
        "Name the income group and what it is based on.",
        "Use at least two other figures from the table.",
        "Say what the average hides.",
        "Keep a respectful tone about the people of Country G."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model; yours will differ).** Country G is upper-middle income, based on its average GNI per person of US$5,200. But its HDI is only medium, so health or schooling lag behind its income. Almost one person in five lives on less than $4.20 a day, which the average hides. Fewer than half of girls finish secondary school, so the gains are not shared evenly.",
      {list:[
        "**“A richer country has no poverty.”** Income groups use averages. Many people can be poor in a middle-income country.",
        "**“$3.00 a day means $3.00 at the exchange rate.”** The line is in PPP dollars, adjusted for local prices.",
        "**“Poverty means the same thing everywhere.”** Absolute lines are fixed; relative lines move with each society.",
        "**“Third World is the correct term.”** It is a Cold War label. Use income groups, or Global South with care."
      ]},
      {key:"Income groups show average income. The HDI adds health and schooling. Poverty lines count people. Each measure hides something, so use more than one."}
    ]}
   ],
   try:[
    {id:"e2u3-l3-x4", after:1, type:"mcq", q:"In the World Bank classification for fiscal year 2027, a country’s GNI per capita is US$3,900. Which group is it in?", options:[
      {t:"Lower-middle income", ok:true, why:"Right. Lower-middle income runs from $1,176 to $4,635, and $3,900 is in that range."},
      {t:"Low income", why:"Low income is $1,175 or less. $3,900 is well above that."},
      {t:"Upper-middle income", why:"Upper-middle income starts at $4,636. $3,900 is below it."},
      {t:"It can’t be classified without its HDI.", why:"The World Bank groups are based on GNI per capita alone. HDI is a separate UNDP measure."}
    ]},
    {id:"e2u3-l3-x3", after:4, type:"sort", q:"Is each statement about absolute poverty or relative poverty?", buckets:["Absolute (extreme) poverty","Relative poverty"], items:[
      {t:"Living below $3.00 a day in 2021 PPP dollars.", b:0, why:"A single fixed international line is the World Bank’s measure of extreme (absolute) poverty."},
      {t:"Having less than 60% of the national median household income.", b:1, why:"The line is set by the society’s own middle income, so it’s relative."},
      {t:"Not having enough food to stay healthy, wherever you live.", b:0, why:"Lacking basic necessities for survival is absolute poverty."},
      {t:"A child who can’t afford the school trip all her classmates go on.", b:1, why:"She is excluded from what is normal in her society: a mark of relative poverty."},
      {t:"The poverty line rises as the society becomes richer.", b:1, why:"Relative lines move with typical living standards."},
      {t:"The same line is used to compare all countries of the world.", b:0, why:"A fixed, worldwide line is the absolute approach."}
    ]},
    {id:"e2u3-l3-x2", after:4, type:"number", q:"Sione’s household of 6 people lives on the equivalent of 495 PPP dollars a month (use 30 days). How much is that **per person per day**, in PPP dollars?", answer:2.75, tol:0.01, unit:"PPP $ per person per day", why:"Per day for the household: 495 ÷ 30 = 16.50. Per person: 16.50 ÷ 6 = **2.75**. That is below the $3.00 international poverty line, so each member counts as living in extreme poverty.", wrongs:[
      {v:16.5, tol:0.01, why:"That’s the whole household’s income per day. Poverty lines are per person, so divide by 6."},
      {v:82.5, tol:0.01, why:"That’s per person per month (495 ÷ 6). Divide by 30 as well to get a daily figure."},
      {v:0.36, tol:0.01, why:"You divided the number of people by the daily household income. Divide the income by the people: 16.50 ÷ 6."}
    ], hint2:"Divide the monthly amount by 30, then by the number of people."},
    {id:"e2u3-l3-x7", after:6, type:"spot", q:"A short news item reports on a country’s economy. Tap every claim that is **not supported** or is misleading.", ask:"is an unsupported or misleading claim", parts:[
      {t:"The country’s GNI per capita rose by 8% last year, according to the national statistics office.", flag:false, why:"A clear figure with a source. Fine to report."},
      " ",
      {t:"So every family in the country is now 8% better off.", flag:true, why:"GNI per capita is an average. It can rise while many households stay the same or get poorer."},
      " ",
      {t:"The World Bank moved it from low income to lower-middle income this July.", flag:false, why:"A factual report of the annual reclassification, which happens every 1 July."},
      " ",
      {t:"That means extreme poverty there has ended.", flag:true, why:"Income groups are about average income. A lower-middle-income country can still have many people below the $3.00 line."},
      " ",
      {t:"Its HDI is 0.58, in the medium human development group.", flag:false, why:"0.550–0.699 is UNDP’s medium group, so this is consistent."},
      " ",
      {t:"At $3 a day converted at today’s exchange rate, few people there are poor.", flag:true, why:"The international poverty line is in PPP dollars, not market exchange rates. Using exchange rates gives the wrong picture."}
    ]}
   ],
   apply:{intro:"Use official sources to look at your own country, or any country that interests you, in global perspective. Thresholds change every July, so note the date of each figure.", tasks:[
     {t:"Place one country in the global picture", how:["Find the country’s current World Bank income group (search “World Bank country and lending groups”).","Find its HDI value and group on the UNDP Human Development Reports website (hdr.undp.org).","Compare the two. Does the HDI tell a different story from income?","Note one thing neither measure shows, such as inequality inside the country or unpaid work."], write:"Country, income group, HDI value and group, what differs, and what both miss…"},
     {t:"Find your country’s poverty line", how:["Search your national statistics office for its official poverty measure.","Note whether it is absolute or relative, and how it is defined (for example, “60% of median household income”).","Compare it with the World Bank’s $3.00, $4.20 and $8.30 lines."], write:"The national definition, absolute or relative, and how it compares with the international lines…"}
   ], proof:"Notes placing one country by income group and HDI, and a comparison of a national poverty line with the international lines."},
   read:[
     {book:"soc", where:"Chapter 10, Section 10.1 “Global Stratification and Classification” and Section 10.2 “Global Wealth and Poverty”", note:"LibreTexts numbers these 10.2 and 10.3. The book’s $1.90 poverty line and its income thresholds are out of date; use the figures in this lesson."},
     {book:"soc", where:"Chapter 9, Section 9.3 “Global Stratification and Inequality”", note:"A short bridge from national to global stratification."}
   ]
  },
  /* ===================== LESSON 8 · Why are some countries richer? Three theories ===================== */
  {id:"e2u3-l10", title:"Why are some countries richer? Three theories", minutes:85,
   hook:{q:"A country grows excellent coffee but stays poor. Which explanation would most economists and sociologists accept on its own?", options:["Its people don’t work hard enough","Its climate is the only reason","No single explanation; several theories each explain part of it","Coffee is always unprofitable"], answer:2, reveal:"**No single explanation.** Sociologists use three main theories of global inequality. One looks inside the country. Two look at its ties with richer countries. Each explains part of the picture, and each has been criticized. This lesson compares them on the same case."},
   goals:[
     "Explain modernization, dependency and world-systems theories in your own words",
     "Calculate who keeps how much value along a simple supply chain",
     "Give the main critique of each theory",
     "Compare two theories on one case, fairly"
   ],
   learn:[
    {h:"Three answers to one question", body:[
      {lead:"Why are some countries rich and others poor? Lesson 7 showed how to measure the gap. This lesson asks what explains it."},
      {table:[
        ["Theory","Where it looks for causes","Its advice, in short"],
        ["Modernization","Inside the country: technology, institutions, values","Industrialize and modernize"],
        ["Dependency","Ties to rich countries: colonial history, trade, debt","Reduce dependence on rich countries"],
        ["World-systems","One world economy with unequal zones","Countries can move up, but the system stays unequal"]
      ]},
      "The textbook covers the first two in Section 10.3, and world-systems in 10.1. All three began in the twentieth century, and each grew partly as a reply to the one before."
    ]},
    {h:"Modernization theory", body:[
      "**[[modernization-theory|Modernization theory]]** says poorer countries can develop by following the path that richer countries took. That means investing in industry and technology, building modern institutions, and changing attitudes to saving and innovation.",
      "The best-known version is Walt Rostow’s *The Stages of Economic Growth* (1960). He described five stages:",
      {ol:[
        "Traditional society: mostly farming, limited technology.",
        "Preconditions for take-off: trade, banks, roads and schools grow.",
        "Take-off: a few leading industries grow fast.",
        "Drive to maturity: growth spreads across the economy.",
        "Age of high mass consumption: most people can afford consumer goods."
      ]},
      "Critics call the theory **ethnocentric**: it treats Western countries as the model for everyone. It also assumes all countries start from the same place, and it says little about colonial history.",
      {h:"Your turn 1"},
      "Read the case. In your notes app, write two sentences: how would modernization theory explain the problem, and what would it recommend? The answer is at the start of the next part.",
      {ex:"Valdora (an invented country) earns most of its export income from raw cocoa beans. Most farms are small and use few machines. There are few factories, and most chocolate is made abroad.", label:"Your turn 1: the case"}
    ]},
    {h:"Dependency theory", body:[
      "**Answer to Your turn 1 (wording can vary).** Modernization theory would say Valdora is at an early stage, with too little investment, technology and industry. It would recommend investing in machines, schools and factories, for example to make chocolate at home, so the economy can “take off”.",
      "**[[dependency-theory|Dependency theory]]** grew in Latin America in the 1950s and 1960s, with economists and sociologists such as Raúl Prebisch, Andre Gunder Frank and Fernando Henrique Cardoso. It turns the question around. Poor countries are not simply “behind”. In this view, they were **made** poor, and are kept poor, by their ties to rich countries.",
      {list:[
        "**Colonial history**: many economies were set up to export raw materials to the colonial power.",
        "**Trade**: Prebisch argued that prices of raw materials tend to fall compared with prices of manufactured goods. Exporters of raw materials then have to sell more to buy the same imports.",
        "**Debt and investment**: profits and interest flow out to rich countries."
      ]},
      "The main critique: some countries grew rich **through** close ties with rich countries. South Korea and Taiwan grew fast by exporting to rich markets. China’s rise since the 1980s came with deep involvement in world trade. Dependency theory struggles to explain these cases."
    ]},
    {h:"World-systems theory", body:[
      "Immanuel Wallerstein began developing **[[world-systems-theory|world-systems theory]]** in 1974. He saw one capitalist world economy, divided into three zones:",
      {list:[
        "The **core**: industrialized, high-wage countries that control finance and technology.",
        "The **semi-periphery**: countries in between, exploited by the core but able to exploit the periphery.",
        "The **periphery**: countries that supply raw materials and cheap labor, with little control over prices."
      ]},
      {fig:'<svg viewBox="0 0 340 288"><defs><marker id="e2u3-l3-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-gold" x="104" y="8" width="132" height="64" rx="12" stroke-width="2"/><text x="170" y="30" text-anchor="middle">Core</text><text class="s" x="170" y="47" text-anchor="middle">high-wage,</text><text class="s" x="170" y="62" text-anchor="middle">high-tech</text><rect class="d-lup" x="104" y="112" width="132" height="64" rx="12" stroke-width="2"/><text x="170" y="138" text-anchor="middle">Semi-periphery</text><text class="s" x="170" y="157" text-anchor="middle">some of each</text><rect class="d-sage" x="104" y="216" width="132" height="64" rx="12" stroke-width="2"/><text x="170" y="238" text-anchor="middle">Periphery</text><text class="s" x="170" y="255" text-anchor="middle">raw materials,</text><text class="s" x="170" y="270" text-anchor="middle">low wages</text><path class="d-ink" d="M170 214 L170 182" stroke-width="2" marker-end="url(#e2u3-l3-a)"/><path class="d-ink" d="M170 110 L170 78" stroke-width="2" marker-end="url(#e2u3-l3-a)"/><path class="d-ink" d="M102 248 L88 248 L88 40 L101 40" fill="none" stroke-width="2" marker-end="url(#e2u3-l3-a)"/><text class="s" x="80" y="120" text-anchor="end">cheap raw</text><text class="s" x="80" y="136" text-anchor="end">materials,</text><text class="s" x="80" y="152" text-anchor="end">labor,</text><text class="s" x="80" y="168" text-anchor="end">profits</text><path class="d-ink" d="M238 40 L252 40 L252 248 L239 248" fill="none" stroke-width="2" marker-end="url(#e2u3-l3-a)"/><text class="s" x="260" y="112">high-value</text><text class="s" x="260" y="128">goods,</text><text class="s" x="260" y="144">loans,</text><text class="s" x="260" y="160">investment,</text><text class="s" x="260" y="176">control</text></svg>', alt:"Three stacked boxes: core at the top, semi-periphery in the middle, periphery at the bottom, with small arrows pointing up between them. An arrow on the left carries cheap raw materials, labor and profits up from the periphery to the core. An arrow on the right carries high-value goods, loans, investment and control down from the core to the periphery.", cap:"World-systems theory: one world economy, in which value flows unequally between positions."},
      "Unlike classic dependency theory, it expects that countries **can** change position. A periphery country can rise to the semi-periphery, and a core country can decline. But the system as a whole stays unequal.",
      "The main critique: it looks so closely at the world economy that culture, local politics and people’s own choices fade from view. Critics also say it is hard to test, because placing a country in a zone is partly a judgment.",
      {h:"Your turn 2"},
      "Here is an invented breakdown of where the money goes when a bag of coffee sells for 10.00 in a rich country. Cell A1 will show the grower’s share as a percentage of the price. Cell A2 will show the share kept by roasting and the shop together.",
      {table:[
        ["Step (and where it happens)","Share of 10.00"],
        ["Growing the beans (periphery country)","0.90"],
        ["Export and shipping (both)","0.70"],
        ["Roasting and the brand (core country)","3.40"],
        ["The shop (core country)","3.80"],
        ["Taxes (core country)","1.20"]
      ]},
      "In your notes app, write: (1) the grower’s share as a percentage, (2) the share kept by roasting and the shop together, (3) what this suggests in world-systems terms. The answers come after the next heading.",
      "Open the practice sheet with the button under these steps. Use your browser’s Back button to return here. On the sheet:",
      {ol:[
        "Tap **Clear the sheet**. If it changes to “Tap again to clear”, tap it again.",
        "Tap A1, type `=0.9/10*100` and tap **Enter**.",
        "Tap A2, type `=(3.4+3.8)/10*100` and tap **Enter**."
      ]},
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Weighing the evidence", body:[
      "**Answer to Your turn 2.** (1) A1 shows **9**: the grower gets 9% of the price. (2) A2 shows **72**: roasting and the shop keep 72%. (3) Most of the value is added and kept in the core, where the brand, the roasting and the sale happen. The periphery supplies the raw material and keeps a small share. These numbers are invented, but real studies of coffee find a similar pattern.",
      "So which theory is right? Most researchers today combine them:",
      {list:[
        "**Modernization** ideas help explain why investment in schools, health and infrastructure matters.",
        "**Dependency** ideas help explain why raw-material exporters can stay stuck, and why colonial history still matters.",
        "**World-systems** ideas help explain why some countries rise while the system stays unequal."
      ]},
      "The East Asian cases also show that the **state** can matter. South Korea’s government guided investment strongly while it exported to rich markets. That fits neither the pure modernization story nor the pure dependency story.",
      {h:"Your turn 3"},
      "Compare two views. Write 3 to 5 sentences in your notes app comparing what dependency theory and world-systems theory say about Valdora’s **future**. A model answer follows.",
      {list:[
        "Give the dependency view.",
        "Give the world-systems view.",
        "Give one critique of each.",
        "Present both fairly, without saying which is right."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model; yours will differ).** Dependency theory would say Valdora will stay poor while it depends on selling raw cocoa to rich countries, so it should reduce that dependence. Critics reply that some countries, such as South Korea, grew rich through close trade with rich countries. World-systems theory would place Valdora in the periphery, but it expects that Valdora could rise toward the semi-periphery, for example by making chocolate itself. Critics say world-systems theory looks so closely at the world economy that local politics and culture fade from view.",
      {list:[
        "**“Poor countries are just behind.”** That is one theory’s view. Others point to unequal ties with rich countries.",
        "**“Trade always helps” or “trade always harms.”** The evidence is mixed. It depends on what a country sells and how its government acts.",
        "**“Countries are stuck in their zone forever.”** World-systems theory expects movement between zones.",
        "**“One theory explains everything.”** Most researchers combine them."
      ]},
      {key:"Modernization looks inside a country; dependency looks at its ties with rich countries; world-systems looks at the whole world economy."}
    ]}
   ],
   try:[
    {id:"e2u3-l3-x1", after:1, type:"order", q:"Put Rostow’s stages of economic growth in order, from first to last.", items:[
      {t:"Traditional society", why:"Rostow starts with mostly farm-based economies with limited technology."},
      {t:"Preconditions for take-off", why:"Next, trade, infrastructure, banking and education begin to grow."},
      {t:"Take-off", why:"Rapid growth in a few leading industries comes third."},
      {t:"Drive to maturity", why:"Growth then spreads across the whole economy."},
      {t:"Age of high mass consumption", why:"The final stage: most people can afford consumer goods."}
    ], why:"Critics note that this ladder assumes every country follows the same path that Western countries took."},
    {id:"e2u3-l3-x6", after:3, type:"sort", q:"Which theory would most likely offer each explanation of a country’s poverty?", buckets:["Modernization","Dependency","World-systems"], items:[
      {t:"It needs more investment, technology and modern institutions to reach take-off.", b:0, why:"Industrializing by adopting new institutions and technology is the modernization recipe."},
      {t:"Colonial rule set it up to export cheap raw materials, and the pattern never ended.", b:1, why:"Poverty caused by unfair ties to rich countries is the dependency argument."},
      {t:"It is in the periphery of a single global economy but could move to the semi-periphery.", b:2, why:"Core, semi-periphery and periphery, with movement possible, is Wallerstein’s world-systems model."},
      {t:"Traditional attitudes to saving and innovation slow its growth.", b:0, why:"Stressing cultural attitudes as a barrier is typical of modernization theory."},
      {t:"Foreign debt and trade rules keep profits flowing out to rich nations.", b:1, why:"Outflows of wealth to rich countries through debt and trade are central to dependency theory."},
      {t:"Some middle-ranking countries both exploit poorer ones and are exploited by richer ones.", b:2, why:"That in-between role describes the semi-periphery, a world-systems idea."}
    ]},
    {id:"e2u3-l3-x5", after:4, type:"match", q:"Match each theory to the critique most often made of it.", pairs:[
      ["Modernization theory","It treats Western countries as the model and ignores colonial history.","Critics call it ethnocentric because it assumes every country should follow the Western path from the same starting point."],
      ["Dependency theory","It struggles to explain countries that grew rich through world trade.","Countries such as South Korea rose through deep involvement with rich economies, which is hard to square with dependency’s predictions."],
      ["World-systems theory","It focuses so much on the world economy that culture and local choices fade from view.","Its strength (seeing the whole system) is also its weakness: it can underplay politics, culture and agency."],
      ["Using GNI per capita alone","It hides inequality inside the country and ignores health and education.","An average income says nothing about how income is shared or how long and well people live; the HDI was designed partly to answer this."]
    ]},
    {id:"e2u3-l3-x8", after:5, type:"explain", q:"A country earns most of its export income from raw coffee beans and stays poor. Explain how modernization theory and dependency theory would each explain this, and give the main critique of each.", size:"4 sentences", model:"Modernization theory would say the country can develop by changing cultural values and industrializing. For example, it could build factories to process its own coffee. Critics call this ethnocentric. It treats Western countries as the model and assumes every country starts with the same resources. Dependency theory would say rich core nations keep the country dependent through colonial history, loans and trade, so the profits from coffee flow out. Its main critique is that it struggles to explain countries such as China that have risen through world trade.", points:["Gives the modernization explanation (values and industrialization)", "Gives its critique (ethnocentric, unequal starting resources)", "Gives the dependency explanation (core nations keep periphery nations dependent; profits flow out)", "Gives its critique (countries that rose through trade)"]}
   ],
   apply:{intro:"Look at how one real country fits into the world economy. Use official or well-known statistical sources.", tasks:[
     {t:"What does one country export?", how:["Choose a country. Search for its main exports on the World Bank’s WITS site (wits.worldbank.org) or its national statistics office.","Note its top three exports, and whether they are raw materials or manufactured goods.","Write which zone of the world system you think it is in, and one reason."], write:"The country, its top exports, raw or manufactured, your zone and one reason…"},
     {t:"Two theories, one country", how:["Use the same country.","Write two sentences on how modernization theory would explain its position, and two on how dependency theory would.","Note one fact that each theory explains well."], write:"Modernization view, dependency view, and one fact each explains…"}
   ], proof:"Notes on one country’s exports and its likely world-systems zone, and a short fair comparison of two theories for that country."},
   read:[
     {book:"soc", where:"Chapter 10, Section 10.3 “Theoretical Perspectives on Global Stratification”", note:"LibreTexts numbers this 10.4. World-systems theory is in Section 10.1 (LibreTexts 10.2)."}
   ]
  },
  /* ===================== LESSON 9 · Race and ethnicity as social categories ===================== */
  {id:"e2u3-l4", title:"Race and ethnicity as social categories", minutes:85,
   hook:{q:"Roughly how much of their DNA do any two people share, wherever their families come from?", options:["About 50%","About 75%","About 90%","About 99.9%"], answer:3, reveal:"About **99.9%**, and there is more genetic variation within self-identified racial groups than between them. That is one reason sociologists see [[race]] as a social construction. Races are categories that societies create and give meaning to, and those categories still have very real effects. This lesson explains how the categories work, what makes a group a minority group, and the range of relations between groups."},
   goals:[
     "Explain why race is a social construction, and why it still has real effects",
     "Tell race from ethnicity, and compare how two countries count them",
     "Tell a minority group in the sociological sense from a smaller group",
     "Name the main patterns of relations between groups, with examples from several regions"
   ],
   learn:[
    {h:"Categories societies make", body:[
      {lead:"Most people learn racial categories as if they were facts of nature. Sociologists see them differently."},
      "**[[race|Race]]** is a way of grouping people, usually by visible features such as skin color or hair. Sociologists call it a **[[social-construction|social construction]]**: societies create the categories and give them meaning. The categories don’t match human biology well.",
      {list:[
        "Any two people share about 99.9% of their DNA.",
        "There is more genetic variation **within** self-identified racial groups than **between** them (US National Human Genome Research Institute).",
        "Human traits such as skin color change gradually across the map. There are no clear borders between “races”."
      ]},
      "In 2019 the American Association of Physical Anthropologists (now called the American Association of Biological Anthropologists) said that race does not accurately describe human biological variation. It also said that race and racism are real, and have real effects on people’s lives and health.",
      "That is the key point. A category can be made by society and still be **real in its effects**. Unit 2’s **[[thomas-theorem|Thomas theorem]]** says: if people define situations as real, they are real in their consequences. People and institutions act on racial categories. That shapes where people live, how they are treated and what they own.",
      {ex:"A man with one Black parent and one white parent might be called “Black” in the United States, “pardo” (mixed) in Brazil and “mixed” in the United Kingdom.\n\nHis DNA is the same in all three places. The category changes because each society draws the lines differently.", label:"Worked example: one person, three countries"}
    ]},
    {h:"Race and ethnicity", body:[
      "**[[ethnicity|Ethnicity]]** is based on shared **culture**: language, religion, customs, ancestry and a sense of common history. Kurds, Basques and Hakka are ethnic groups. Race is about how a society reads physical features; ethnicity is about culture.",
      "Use the names people use for themselves. Terms change over time, and a term that is respectful in one country may not be in another.",
      "Countries count race and ethnicity in very different ways. That itself shows the categories are social decisions.",
      {table:[
        ["Country","What its census asks"],
        ["Brazil","“Color or race”: white, black, brown (pardo), yellow, Indigenous"],
        ["England and Wales","“Ethnic group”: five main groups (Asian, Black, Mixed, White, Other), each with options and a box to write your own"],
        ["United States","Race, from a list (you can choose more than one); Hispanic origin was a separate question in the 2020 census"],
        ["France","No question on race or ethnicity; it asks about nationality and country of birth"]
      ]},
      "US census categories have changed many times since the first census in 1790.",
      {h:"Your turn 1"},
      "Use the table. In your notes app, answer the three questions. The answers are at the start of the next part.",
      {ol:[
        "Which census uses the word “color”?",
        "Which country’s census doesn’t ask about race or ethnicity at all?",
        "What do the differences between the four countries suggest about racial categories?"
      ]}
    ]},
    {h:"Minority and dominant groups", body:[
      "**Answer to Your turn 1.** (1) Brazil. (2) France. (3) Each society draws its own lines and chooses its own names. If race were a clear biological fact, the categories would be the same everywhere.",
      "In everyday speech, a minority is a smaller group. In sociology, the word means something different. Louis Wirth (1945) defined a **[[minority-group|minority group]]** as a group singled out for unequal treatment, with less power. Size doesn’t decide it.",
      "The **[[dominant-group|dominant group]]** is the group that holds more power and privilege. Under apartheid in South Africa, Black South Africans were the majority of the population but a minority group in this sense. A smaller white population held power.",
      "Charles Wagley and Marvin Harris (1958) listed five features that minority groups often share:",
      {list:[
        "They face **unequal treatment**.",
        "They have **physical or cultural traits** that others notice.",
        "Membership is **involuntary**: people are born into it.",
        "Members are **aware** of their lower position.",
        "Members often **marry within the group**."
      ]},
      {h:"Your turn 2"},
      "Read the invented case. In your notes app, name the minority group and the dominant group, and give two features from Wagley and Harris’s list that the case shows. The answers come after the next heading.",
      {ex:"In the invented country of Merin, the Toli people are 55% of the population. Most Toli speak their own language at home. The Vara people are 45%. Only Vara may own land in the capital, and almost all judges and ministers are Vara. Toli children are born Toli and can’t change it, and they learn early that some jobs are “not for them”.", label:"Your turn 2: the case"}
    ]},
    {h:"Patterns of relations between groups", body:[
      "**Answer to Your turn 2.** The Toli are the minority group, even though they are the larger group: they have less power and face unequal treatment. The Vara are the dominant group. Features shown: unequal treatment (land and top jobs), involuntary membership (born Toli), a visible cultural trait (their language), and awareness of their lower position (some jobs are “not for them”).",
      "Relations between groups can take many forms. The textbook arranges them from most equal to most destructive:",
      {fig:'<svg viewBox="0 0 340 392"><defs><marker id="e2u3-l4-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M40 30 L40 340" stroke-width="3" marker-end="url(#e2u3-l4-a)"/><path class="d-ink" d="M40 340 L40 30" stroke-width="3" marker-end="url(#e2u3-l4-a)"/><circle class="d-sage" cx="40" cy="60" r="10" stroke-width="2"/><text x="60" y="65">Pluralism</text><circle class="d-sage" cx="40" cy="110" r="10" stroke-width="2"/><text x="60" y="115">Amalgamation</text><circle class="d-lup" cx="40" cy="160" r="10" stroke-width="2"/><text x="60" y="165">Assimilation</text><circle class="d-gold" cx="40" cy="210" r="10" stroke-width="2"/><text x="60" y="215">Segregation</text><circle class="d-rose" cx="40" cy="260" r="10" stroke-width="2"/><text x="60" y="265">Expulsion</text><circle class="d-rose" cx="40" cy="310" r="10" stroke-width="2"/><text x="60" y="315">Genocide</text><text class="s" x="60" y="81">groups keep identity, equal standing</text><text class="s" x="60" y="181">voluntary or forced</text><text class="s" x="60" y="331">group removed or destroyed</text><text class="s" x="170" y="366" text-anchor="middle">Real societies often show</text><text class="s" x="170" y="382" text-anchor="middle">several patterns at once.</text></svg>', alt:"A vertical line with six points. At the top is pluralism, where groups keep their identity with equal standing. Next come amalgamation, assimilation (voluntary or forced), segregation and expulsion. At the bottom is genocide, where a group is removed or destroyed.", cap:"Patterns of intergroup relations. The order is a rough guide, not a fixed scale: assimilation, for example, can be chosen or imposed."},
    ]},
    {h:"The six patterns, one by one", body:[
      "Here is what each pattern means, from the top of the diagram to the bottom:",
      {list:[
        "**[[pluralism|Pluralism]]**: groups keep their own identities with equal standing (often called the “salad bowl”).",
        "**[[amalgamation|Amalgamation]]**: groups blend into a new shared group (the “melting pot”).",
        "**[[assimilation|Assimilation]]**: a minority takes on the dominant culture. It can be chosen or forced.",
        "**[[segregation|Segregation]]**: groups are kept apart, by law (*de jure*) or in practice (*de facto*).",
        "**[[expulsion|Expulsion]]**: a group is forced out of an area or country.",
        "**[[genocide|Genocide]]**: the deliberate attempt to destroy a group, in whole or in part."
      ]},
      "These are categories for analysis, not stages that every society passes through. Real societies often show several patterns at the same time.",
      {h:"Your turn 3"},
      "Name the pattern each case shows best. Write your answers in your notes app. The answers follow.",
      {ol:[
        "In Belgium, Dutch-, French- and German-speaking communities each have official status and run their own schools.",
        "Until the 1960s, laws in the southern United States required Black and white children to go to separate schools.",
        "In 1994, hundreds of thousands of people, most of them Tutsi, were killed in Rwanda in about 100 days.",
        "In Mexico, Indigenous and Spanish-descended people intermarried over centuries. Leaders later promoted a shared mestizo (mixed) national identity."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3.** (1) Pluralism. (2) Segregation, *de jure* (by law). (3) Genocide: the 1994 genocide against the Tutsi. (4) Amalgamation. Historians note that the mestizo idea also pushed some Indigenous groups to give up their languages, so it has elements of assimilation too.",
      {list:[
        "**“Socially constructed means not real.”** The categories are made by societies, and their effects are real.",
        "**“Race and ethnicity are the same.”** Race is about how physical features are read; ethnicity is about shared culture.",
        "**“A minority is a smaller group.”** In sociology, it is about power and unequal treatment, not size.",
        "**“Every society moves through the patterns in order.”** They are categories, not a timeline."
      ]},
      {key:"Race is a social category with real effects. Ethnicity is shared culture. A minority group is defined by less power, not by smaller numbers."}
    ]}
   ],
   try:[
    {id:"e2u3-l4-x4", after:1, type:"mcq", q:"Which statements fit the sociological view of race as a social construction? Choose all that apply.", options:[
      {t:"The same person can be classified into different races in different countries.", ok:true, why:"Because categories are drawn by societies, they differ from place to place."},
      {t:"Census race categories have changed over time.", ok:true, why:"Changes in official categories show that the lines are social decisions."},
      {t:"Because race is socially constructed, it has no effects on people’s lives.", why:"Socially constructed doesn’t mean unreal. Race shapes treatment, wealth and health; biological anthropologists stress that race and racism have real effects, including on health."},
      {t:"There is more genetic variation within self-identified racial groups than between them.", ok:true, why:"The NHGRI states this, which is why race doesn’t map neatly onto biology."},
      {t:"Racial categories are fixed by clear genetic boundaries.", why:"Human variation mostly changes little by little across geography. There are no clear genetic boundaries that match social race categories."}
    ]},
    {id:"e2u3-l4-x3", after:2, type:"mcq", q:"In a country, people of group A make up 70% of the population. Group B is 30% of the population. But group B holds most land, high office and wealth, and laws favor group B. In sociological terms, which is the minority group?", options:[
      {t:"Group A, because it has less power and faces unequal treatment.", ok:true, why:"Right. A minority group in sociology is defined by subordination, not size. Black South Africans under apartheid are the classic example."},
      {t:"Group B, because it is smaller.", why:"Size alone doesn’t decide it. Group B is the dominant group because it holds power and privilege."},
      {t:"Neither, because minority status needs a group to be under 50%.", why:"Wirth’s definition is about differential and unequal treatment, not percentages."},
      {t:"Both, because each is a minority of the world’s population.", why:"The concept is about power relations inside a society, not global head counts."}
    ]},
    {id:"e2u3-l4-x2", after:4, type:"match", q:"Match each pattern of intergroup relations to an example.", pairs:[
      ["Pluralism","A country recognizes four official languages, and the groups keep their distinct cultures with equal standing.","Distinct identities kept with equal standing is pluralism, the “salad bowl”."],
      ["Forced assimilation","Children are taken to boarding schools and punished for speaking their own language.","Making a group abandon its culture for the dominant one, by force, is forced assimilation."],
      ["De jure segregation","Laws decide which residential areas each racial category may live in.","Separation enforced by law is de jure segregation, as under apartheid."],
      ["Expulsion","A government orders a whole ethnic group to leave the country within 90 days.","Forcing a group out of a territory is expulsion, as in Uganda in 1972."],
      ["Amalgamation","Over generations, groups intermarry and a new shared national identity forms.","Blending into a new group, the “melting pot”, is amalgamation."]
    ]}
   ],
   apply:{intro:"Look at how race and ethnicity are defined where you live. Be respectful: describe categories and patterns, not individual people.", tasks:[
     {t:"How does your country count people?", how:["Find the latest census or national survey questionnaire from your national statistics office.","Copy the exact words of any question on race, ethnicity, ancestry, language, religion or Indigenous identity. If there is none, note that.","Compare it with one of the countries in this lesson’s table.","Note what each set of categories suggests about how that society understands difference."], write:"Your country’s question and categories, the comparison country’s, and what the differences show…"},
     {t:"One pattern, one place", how:["Choose one country or region you are interested in.","Find one example of a pattern from this lesson there, past or present, using an encyclopedia or a museum website.","Write which pattern it shows, and whether other patterns appear at the same time."], write:"The place, the example, the pattern, and any other patterns…"}
   ], proof:"Notes comparing two countries’ census categories, and one example of a pattern of intergroup relations."},
   read:[
     {book:"soc", where:"Chapter 11, Section 11.1 “Racial, Ethnic, and Minority Groups” and Section 11.4 “Intergroup Relationships”", note:"LibreTexts numbers these 11.2 and 11.5. Section 11.5 covers groups in the United States in detail."}
   ]
  },
  /* ===================== LESSON 10 · Prejudice, discrimination and racism ===================== */
  {id:"e2u3-l11", title:"Prejudice, discrimination and racism", minutes:85,
   hook:{q:"A city rule says only people who have lived there for ten years can apply for public housing. Nobody who wrote the rule disliked newcomers. Can the rule still treat recent migrants unequally?", options:["No: without bad intentions there is no unequal treatment","Yes: a rule can have unequal effects even if nobody intends them","Only if the managers are prejudiced","Only if the rule is illegal"], answer:1, reveal:"**Yes.** Most recent migrants haven’t lived there for ten years, so the rule shuts them out, whatever anyone feels. Sociologists separate beliefs, attitudes, actions and rules. Each one needs a different response. This lesson keeps them apart, shows how researchers test for discrimination, and compares theories that explain it."},
   goals:[
     "Tell stereotypes, prejudice, discrimination and racism apart",
     "Explain institutional racism with an example, and tell it from individual prejudice",
     "Read the result of a field experiment and say what it does and doesn’t show",
     "Explain racial and ethnic inequality with three lenses, intersectionality and Du Bois’s double consciousness"
   ],
   learn:[
    {h:"Belief, attitude, action, system", body:[
      {lead:"Four words are often mixed up. Sociologists keep them apart."},
      {table:[
        ["Term","What it is","Example"],
        ["[[stereotype|Stereotype]]","A belief: an oversimplified idea about a group","“People from that region are lazy.”"],
        ["[[prejudice|Prejudice]]","An attitude: a feeling about a group, often formed without real knowledge","Feeling uneasy around people of one religion"],
        ["[[discrimination|Discrimination]]","An action: treating people unequally because of their group","Not renting an apartment to someone because of their name"],
        ["[[racism|Racism]]","Prejudice and discrimination based on the belief that some races are better, used to justify inequality","A policy that ranks citizens by race"]
      ]},
      "They don’t always go together. A person can hold a stereotype and never act on it. A rule can discriminate when nobody involved feels any prejudice.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u3-l11-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-sage" x="40" y="8" width="260" height="56" rx="10" stroke-width="2"/><text x="170" y="31" text-anchor="middle">Stereotype: a belief</text><text class="s" x="170" y="50" text-anchor="middle">in someone’s head</text><path class="d-ink" d="M170 66 L170 80" stroke-width="2" marker-end="url(#e2u3-l11-a)"/><rect class="d-lup" x="40" y="82" width="260" height="56" rx="10" stroke-width="2"/><text x="170" y="105" text-anchor="middle">Prejudice: an attitude</text><text class="s" x="170" y="124" text-anchor="middle">a feeling about a group</text><path class="d-ink" d="M170 140 L170 154" stroke-width="2" marker-end="url(#e2u3-l11-a)"/><rect class="d-gold" x="40" y="156" width="260" height="56" rx="10" stroke-width="2"/><text x="170" y="179" text-anchor="middle">Discrimination: an action</text><text class="s" x="170" y="198" text-anchor="middle">one person treats others unequally</text><path class="d-ink" d="M170 214 L170 228" stroke-width="2" marker-end="url(#e2u3-l11-a)"/><rect class="d-rose" x="40" y="230" width="260" height="62" rx="10" stroke-width="2"/><text x="170" y="253" text-anchor="middle">Institutional racism: a system</text><text class="s" x="170" y="274" text-anchor="middle">rules and routines with unequal effects</text></svg>', alt:"Four stacked boxes linked by arrows. Stereotype: a belief in someone’s head. Prejudice: an attitude, a feeling about a group. Discrimination: an action, one person treats others unequally. Institutional racism: a system, rules and routines with unequal effects.", cap:"From a belief to a system. The arrows show a common path, but each level can exist without the others."},
      {h:"Your turn 1"},
      "In your notes app, label each example: stereotype, prejudice, discrimination or a rule with unequal effects. The answers are at the start of the next part.",
      {ol:[
        "A shop guard follows only customers of one ethnic group around the store.",
        "Thinking that all older people are bad with technology.",
        "A club requires a reference from two existing members, and almost all members are from one group.",
        "Feeling annoyed whenever you hear a particular accent."
      ]}
    ]},
    {h:"Racism in rules and routines", body:[
      "**Answer to Your turn 1.** (1) Discrimination: an action. (2) A stereotype: a belief. (3) A rule with unequal effects: newcomers from other groups can rarely get references. (4) Prejudice: an attitude.",
      "Racism can be **individual**, such as one landlord refusing a tenant. It can also be built into institutions. Stokely Carmichael and Charles Hamilton used the term **[[institutional-racism|institutional racism]]** in their book *Black Power* (1967). It is also called systemic or structural racism. It means rules and routines that put racial or ethnic groups at a disadvantage, even when no individual intends harm.",
      {ex:"In the 1930s, a US government agency drew maps for mortgage lending. Many neighborhoods where Black and immigrant families lived were marked in red as “hazardous”. Banks often refused loans there.\n\nFamilies in those areas found it harder to buy homes, and homes are the main source of wealth for many families. The maps stopped being used long ago. Researchers still find differences in home values and wealth in many of those areas today.", label:"Worked example: redlining"},
      "Two more terms:",
      {list:[
        "**[[implicit-bias|Implicit bias]]**: linking a group with a stereotype without being aware of it. Researchers agree that people can hold such links. They disagree about how well the best-known test, the Implicit Association Test, predicts what a person will actually do.",
        "**[[colorism|Colorism]]**: unequal treatment based on skin tone, often within the same ethnic group. Researchers have described it in many regions, including South Asia, Latin America, East Asia and the United States."
      ]},
      "How much of today’s inequality institutional racism explains is debated. Some researchers find that past and present rules still explain large gaps, as in the redlining studies. Others give more weight to class, family wealth, schooling or choices, and warn against calling every gap racism. Both sides agree on the test: look for evidence about how a specific rule works, and whom it affects."
    ]},
    {h:"Testing for discrimination", body:[
      "How can researchers tell whether discrimination happens, and not some other difference? One strong method is the **[[field-experiment|field experiment]]**, also called a correspondence or audit study.",
      "Researchers send pairs of job applications to real job adverts. The two applications are the same in every way except one: a name that signals a different ethnic group. If one name gets fewer replies, the name is the only explanation left.",
      {ex:"A US study by Marianne Bertrand and Sendhil Mullainathan (2004) sent about 5,000 résumés to job adverts in Boston and Chicago.\n\n• Résumés with names common among white Americans got a callback about 9.7% of the time.\n• The same résumés with names common among Black Americans got a callback about 6.5% of the time.\n\nThe first group got about 50% more callbacks for the same résumé.", label:"Worked example: a famous field experiment"},
    ]},
    {h:"What field experiments show, and don’t show", body:[
      "A 2019 review looked at about 100 field experiments in nine countries in Europe and North America. It found hiring discrimination against non-white groups in all nine. The size of the gap differed a lot between countries.",
      "These studies show discrimination **at the first step**: being invited to an interview. They don’t show what happens at later steps, and they don’t show that every employer discriminates.",
      {h:"Your turn 2"},
      "Read an invented result: Group A sent 1,000 applications and got 96 callbacks. Group B sent 1,000 identical applications and got 64. Cells A1 and A2 will show each group’s callback rate as a percentage. Cell A3 will show how many times as many callbacks Group A got.",
      "In your notes app, write the callback rate for each group, and how many times as many callbacks Group A got. Then write one thing the result does **not** show. The answers come after the next heading.",
      "Open the practice sheet with the button under these steps. Use your browser’s Back button to return here. On the sheet:",
      {ol:[
        "Tap **Clear the sheet**. If it changes to “Tap again to clear”, tap it again.",
        "Tap A1, type `=96/1000*100` and tap **Enter**.",
        "Tap A2, type `=64/1000*100` and tap **Enter**.",
        "Tap A3, type `=96/64` and tap **Enter**."
      ]},
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Explaining racial and ethnic inequality", body:[
      "**Answer to Your turn 2.** A1: **9.6%** for Group A. A2: **6.4%** for Group B. A3: **1.5**, so Group A got 1.5 times as many callbacks (50% more) for the same applications. It does not show whether the gap continues at the interview or in pay, or that every employer discriminated.",
      "The three lenses explain inequality between groups in different ways:",
      {list:[
        "**Functionalist**: prejudice can strengthen loyalty inside a group, but it wastes the talent of people who are shut out, which harms the whole society.",
        "**Conflict**: dominant groups gain from inequality, for example from cheap labor or less competition for jobs, and use power to keep it.",
        "**Interactionist**: race gains its meaning in everyday interaction. Herbert Blumer (1958) argued that prejudice is about a group’s sense of its position compared with other groups."
      ]},
      "**Intersection theory** adds that race, class and gender combine. Kimberlé Crenshaw coined the word **[[intersectionality]]** in 1989, and Patricia Hill Collins developed the idea in 1990. A Black woman’s experience of work can’t be understood by looking at race and gender one at a time. The textbook gives intersection theory its own heading. If you have to place it under one of the three lenses, it is closest to **conflict** theory, because it studies how several systems of power overlap.",
      "What reduces prejudice? Gordon Allport’s **contact hypothesis** (1954) says contact between groups can reduce prejudice when people have equal status and shared goals. Many later studies support it, under those conditions.",
    ]},
    {h:"Du Bois and double consciousness", body:[
      "W. E. B. Du Bois (1868–1963) did some of the first careful studies of race. *The Philadelphia Negro* (1899) used a house-to-house survey to show that problems in a Black neighborhood came from social conditions, not biology. In *The Souls of Black Folk* (1903) he described **[[double-consciousness|double consciousness]]**: “always looking at one’s self through the eyes of others”. See the Codex page {{w-e-b-du-bois|W. E. B. Du Bois}}.",
      {h:"Your turn 3"},
      "Read the case, then write 3 to 5 sentences in your notes app. A model answer follows.",
      {ex:"In an invented town, people from the Ama minority make up 20% of adults but only 3% of town council employees.", label:"Your turn 3: the case"},
      {list:[
        "Suggest one possible cause at the level of a belief or attitude.",
        "Suggest one possible cause at the level of an action.",
        "Suggest one possible cause at the level of a rule or routine.",
        "Name one kind of evidence that would help tell the causes apart."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model; yours will differ).** Some managers may hold stereotypes about Ama applicants, which is a belief. A manager might then reject Ama applicants with good records, which is discrimination. A rule could also have unequal effects, for example if jobs are advertised only through word of mouth among current staff. A field experiment with matched applications would show whether the name alone changes the result. Data on who applies, and how jobs are advertised, would test the rule.",
      {list:[
        "**“Racism needs bad intentions.”** Institutional racism is about effects built into rules and routines.",
        "**“Prejudice and discrimination are the same.”** One is an attitude, the other an action.",
        "**“A field experiment proves every employer discriminates.”** It shows an average gap among the employers studied, at one step.",
        "**“Positive stereotypes are harmless.”** They still judge individuals by their group, and can hide real needs."
      ]},
      {key:"Belief, attitude, action and system are different. Each needs a different kind of evidence and a different response."}
    ]}
   ],
   try:[
    {id:"e2u3-l4-x1", after:1, type:"sort", q:"Classify each example.", buckets:["Stereotype (a belief)","Prejudice (an attitude)","Discrimination (an action)","Institutional racism (a system)"], items:[
      {t:"Believing that everyone from a certain country is good at math.", b:0, why:"A too-simple generalization about a whole group is a stereotype, even if it sounds positive."},
      {t:"Feeling suspicious of a new colleague because of his ethnic background.", b:1, why:"A negative feeling toward someone because of their group is prejudice. No action has been taken yet."},
      {t:"A manager who never shortlists applicants with foreign-sounding names.", b:2, why:"Treating people unequally because of their group is discrimination."},
      {t:"A bank policy refusing loans in neighborhoods where most residents are from one ethnic group.", b:3, why:"A rule built into an organization’s routine, with unequal racial effects, is institutional racism."},
      {t:"Assuming an older woman in a headscarf can’t speak the local language.", b:0, why:"Applying a generalization about a group to an individual is a stereotype at work."},
      {t:"A school entrance exam held only in the dominant group’s language, in a region where many children from an ethnic minority speak another.", b:3, why:"A routine rule that puts an ethnic group at a disadvantage in a systematic way, whatever anyone intends, is institutional. Institutional racism covers racial and ethnic groups."},
      {t:"A landlord telling a caller the apartment is taken after hearing his accent.", b:2, why:"Acting to deny someone housing because of their group is discrimination."},
      {t:"Disliking a neighboring ethnic group without ever having met its members.", b:1, why:"An attitude formed before experience is the root meaning of prejudice (pre-judging)."}
    ], why:"Belief, attitude, action and system are four different things, and each needs a different response."},
    {id:"e2u3-l4-x6", after:3, type:"spot", q:"A blog post summarizes a hiring study. Tap every claim that **doesn’t follow** from the study described.", ask:"doesn’t follow from the study", parts:[
      {t:"Researchers sent 2,400 résumés to real job adverts in three cities.", flag:false, why:"A clear description of the study design. Fine."},
      " ",
      {t:"Each pair of résumés was identical except for the applicant’s name, which signaled ethnicity.", flag:false, why:"This is what makes a field experiment powerful: the name is the only difference."},
      " ",
      {t:"Applicants with names common in one ethnic minority received fewer callbacks.", flag:false, why:"A reasonable summary of the result."},
      " ",
      {t:"This proves every employer in the country is racist.", flag:true, why:"An overgeneralization. The study shows an average gap among employers in three cities; it can’t label every employer in the country."},
      " ",
      {t:"It also shows that the minority applicants had weaker skills.", flag:true, why:"This contradicts the design: the résumés were identical, so skills were held equal. That’s exactly why the gap points to discrimination."},
      " ",
      {t:"The gap is evidence of discrimination at the first step of hiring.", flag:false, why:"That’s what the study measures: who gets invited. It says less about later steps such as interviews or pay."}
    ], why:"Field experiments are strong because they hold everything equal except the group signal. But their results apply only to the setting studied."},
    {id:"e2u3-l4-x5", after:4, type:"sort", q:"Which perspective does each explanation of ethnic inequality come from?", buckets:["Functionalist","Conflict","Interactionist"], items:[
      {t:"Excluding a group wastes its talent, which harms the whole society.", b:0, why:"Pointing to a dysfunction for society as a whole is a functionalist argument."},
      {t:"Employers gain when workers are divided along ethnic lines and can’t organize together.", b:1, why:"Asking who gains from division is the conflict lens."},
      {t:"A child learns what her skin color “means” from how teachers and classmates react to her.", b:2, why:"Meaning created through everyday interaction is the interactionist focus."},
      {t:"Shared hostility to an out-group strengthens loyalty inside the in-group.", b:0, why:"Seeing what prejudice does to maintain group solidarity is functionalist."},
      {t:"Race, class and gender combine to shape a Black working-class woman’s experience at work.", b:1, why:"Intersection theory focuses on overlapping systems of power. As the lesson said, of these three lenses it is closest to conflict theory, even though the textbook gives it its own heading."},
      {t:"Racial symbols, more than race itself, shape how people treat each other.", b:2, why:"The focus on symbols and meanings is interactionist."}
    ]},
    {id:"e2u3-l4-x7", after:6, type:"explain", q:"A friend says, ‘If race isn’t biological, it can’t really matter.’ Explain why sociologists say race is socially constructed and also has real effects.", size:"3–4 sentences", model:"Sociologists call race a social construction because societies create the categories, usually from visible features, and give them meaning. The categories aren’t biological boxes. Any two people share about 99.9% of their DNA. There is more variation within groups than between them. The categories also differ between countries and change over time. But constructed doesn’t mean unreal. People and institutions act on these categories. So race shapes real outcomes through prejudice, discrimination and systemic racism. These can produce unequal effects even when no one intends harm.", points:["Explains that societies create racial categories and give them meaning", "Gives evidence that the categories aren’t biological, such as shared DNA or differences between countries", "Explains that people and institutions act on the categories", "Names a real effect, such as discrimination or systemic racism"]}
   ],
   apply:{intro:"Look at how groups are shown and treated around you. Describe patterns, not individual people. Some notes are private.", tasks:[
     {t:"Who appears, in which roles?", how:["Choose one hour of television, a set of 20 adverts, or a news website’s front page.","For each person shown in a main role, note the role (expert, criminal, victim, hero, background). Note their ethnic or racial presentation only where the content clearly signals it.","Count the patterns. Are some groups mostly in certain roles?","Remember the limits. You are studying how people are shown, not guessing anyone’s real identity."], write:"The source, a simple tally of roles by group, and the patterns you noticed…"},
     {t:"Reflect on double consciousness (private)", how:["Think of a setting where you felt seen through someone else’s assumptions: being a newcomer, a migrant, or the only one of your background in a room. If you’d rather not use your own life, use a published memoir, essay or interview instead.","Write how it felt (or how the writer describes it) to be seen through others’ eyes.","Connect it to Du Bois’s idea, and note how it differs from the experience he described."], write:"The setting, the experience, and how it connects to (and differs from) Du Bois’s double consciousness…"}
   ], proof:"A tally of media roles with the patterns you noticed, and a short private reflection linked to double consciousness."},
   read:[
     {book:"soc", where:"Chapter 11, Section 11.2 “Theoretical Perspectives on Race and Ethnicity” and Section 11.3 “Prejudice, Discrimination, and Racism”", note:"LibreTexts numbers these 11.3 and 11.4."},
     {book:"soc", where:"Chapter 1, Section 1.2 “The History of Sociology” (the part on W. E. B. Du Bois)"}
   ]
  },
  /* ===================== LESSON 11 · Sex, gender and sexuality ===================== */
  {id:"e2u3-l5", title:"Sex, gender and sexuality", minutes:85,
   hook:{q:"George Murdock, an anthropologist, compared cultures around the world. What did he find about how they divide work between women and men?", options:["Every society assigns the same tasks to the same gender","Every society divides work by gender, but the tasks vary","Most societies don’t divide work by gender at all","Only farming societies divide work by gender"], answer:1, reveal:"Every society divides work by gender, but **which tasks go to whom varies** from place to place. That variety is a clue that [[gender-role|gender roles]] are shaped by society, not fixed by biology alone. This lesson separates [[sex]], [[gender]], gender identity and sexual orientation. Knowing one of them doesn’t tell you the others."},
   goals:[
     "Tell sex, gender, gender identity, gender expression and sexual orientation apart",
     "Use current, respectful terms, and follow what people call themselves",
     "Explain heteronormativity and the sexual double standard",
     "Use evidence from different societies to show that gender roles vary"
   ],
   learn:[
    {h:"Four separate things", body:[
      {lead:"In everyday speech, “sex” and “gender” are often used as if they meant the same thing. Sociologists separate them."},
      "**[[sex|Sex]]** means physical characteristics: chromosomes, hormones and reproductive anatomy. Doctors usually assign a sex at birth, based on how the body looks.",
      "Some people are **[[intersex]]**: born with sex characteristics that don’t fit typical definitions of female or male. This is about bodies. It is not the same as being transgender.",
      "**[[gender|Gender]]** means the roles, behaviors and expectations that a society links to being a woman, a man or another gender. It is learned, and it varies between societies and over time.",
      {fig:'<svg viewBox="0 0 340 332"><rect class="d-sage" x="8" y="8" width="158" height="84" rx="10" stroke-width="2"/><text x="87" y="30" text-anchor="middle">Sex</text><text class="s" x="87" y="50" text-anchor="middle">body: chromosomes,</text><text class="s" x="87" y="66" text-anchor="middle">hormones, anatomy</text><rect class="d-lup" x="174" y="8" width="158" height="84" rx="10" stroke-width="2"/><text x="253" y="30" text-anchor="middle">Gender identity</text><text class="s" x="253" y="50" text-anchor="middle">inner sense of being a</text><text class="s" x="253" y="66" text-anchor="middle">woman, man, or</text><text class="s" x="253" y="82" text-anchor="middle">another gender</text><rect class="d-gold" x="8" y="216" width="158" height="84" rx="10" stroke-width="2"/><text x="87" y="238" text-anchor="middle">Gender expression</text><text class="s" x="87" y="258" text-anchor="middle">outward presentation:</text><text class="s" x="87" y="274" text-anchor="middle">clothes, hair, voice</text><rect class="d-rose" x="174" y="216" width="158" height="84" rx="10" stroke-width="2"/><text x="253" y="238" text-anchor="middle">Sexual orientation</text><text class="s" x="253" y="258" text-anchor="middle">who a person is</text><text class="s" x="253" y="274" text-anchor="middle">attracted to</text><path class="d-ink" d="M122 92 L132 116 M218 92 L208 116 M122 216 L132 192 M218 216 L208 192" stroke-width="2"/><circle class="d-panel" cx="170" cy="154" r="54" stroke-width="2"/><text x="170" y="150" text-anchor="middle">a person</text><text class="s" x="170" y="168" text-anchor="middle">four dimensions</text><text class="s" x="170" y="322" text-anchor="middle">separate dimensions</text></svg>', alt:"A person in the center is linked to four separate boxes in a two-by-two grid. The boxes are: sex (body: chromosomes, hormones, anatomy), gender identity (inner sense of gender), gender expression (outward presentation) and sexual orientation (who a person is attracted to).", cap:"Four separate dimensions. Knowing one doesn’t tell you the others."},
      "The diagram shows four separate dimensions. A person’s place on one doesn’t tell you their place on the others. This lesson takes them one at a time.",
      {tip:"Terms in this area keep changing. Follow what people call themselves, and check a current style guide, such as the APA’s guide to bias-free language."}
    ]},
    {h:"Identity and expression", body:[
      "**[[gender-identity|Gender identity]]** is a person’s deeply held inner sense of their own gender.",
      {list:[
        "**[[cisgender|Cisgender]]** describes a person whose gender identity matches the sex they were assigned at birth.",
        "**[[transgender|Transgender]]** describes a person whose gender identity differs from the sex they were assigned at birth.",
        "**[[nonbinary|Nonbinary]]** describes a person whose gender identity is not only woman or man."
      ]},
      "**[[gender-expression|Gender expression]]** is how a person shows gender on the outside: clothes, hair, voice, ways of moving. Expression and identity don’t always match what others expect. A man with long hair and nail polish is still a man, if that is his identity.",
      {ex:"Kenji was assigned male at birth and knows himself to be a man: he is cisgender.\nHe often wears bright makeup on stage: that is gender expression.\nNeither fact tells you who Kenji is attracted to.", label:"Worked example: keeping dimensions apart"},
      "Respect matters here. Use the name and pronouns a person uses. Never reveal someone’s gender identity or sexual orientation without their permission (“outing” them).",
      {h:"Your turn 1"},
      "For each statement, write which dimension it is about: sex, gender identity, gender expression or sexual orientation. The answers are at the start of the next part.",
      {ol:[
        "Amara wears suits and keeps her hair very short.",
        "Tomás was born with an extra X chromosome.",
        "Lucía is attracted to women.",
        "Sam was assigned female at birth and knows himself to be a man."
      ]}
    ]},
    {h:"Sexual orientation", body:[
      "**Answer to Your turn 1.** (1) Gender expression. (2) Sex: chromosomes are a physical characteristic. (3) Sexual orientation. (4) Gender identity: Sam is a transgender man.",
      "**[[sexual-orientation|Sexual orientation]]** is a person’s emotional and sexual attraction to others, and the identity that may go with it, such as heterosexual, gay, lesbian or bisexual. It is separate from gender identity. A transgender person can have any orientation.",
      "Sociologists study attitudes to sexuality, which vary a lot between countries and over time:",
      {list:[
        "**[[heteronormativity|Heteronormativity]]** is the assumption that heterosexuality is the normal or default orientation. A form that only asks for a “husband’s name” is an example.",
        "The **[[sexual-double-standard|sexual double standard]]** judges the same sexual behavior differently for women and men. Ira Reiss described it in 1960.",
        "**Queer theory** questions the idea that gender and sexuality fall into fixed, separate boxes."
      ]},
      "Medical views have changed too. In 1990 the World Health Assembly approved a new disease classification (ICD-10) that no longer listed homosexuality as a disorder. In 2019, ICD-11 moved “gender incongruence” out of the chapter on mental disorders.",
      "Laws about same-sex relationships and legal gender differ widely between countries, and they are debated in many places. Research can inform those debates, but it can’t settle questions of values on its own.",
      {h:"Your turn 2"},
      "Style guides recommend some terms and advise against others. In your notes app, rewrite each phrase using a current term from this lesson. The answers come after the next heading.",
      {ol:[
        "“her sexual preference”",
        "“a transgendered person”",
        "“born a man” (about a transgender woman)",
        "“a normal couple” (meaning a man and a woman)"
      ]}
    ]},
    {h:"Gender across societies", body:[
      "**Answer to Your turn 2 (wording can vary).** (1) “her sexual orientation”: “preference” suggests a simple choice. (2) “a transgender person”: transgender is an adjective, like “tall”. (3) “assigned male at birth”. (4) “a heterosexual couple” or “a different-sex couple”: “normal” is heteronormative.",
      "These are the terms that major style guides recommend today. Some of them, especially (3), are disputed in public debate, and some writers prefer other wording. In this course, the aim is to know the recommended terms and the reasons given for them.",
      "**[[gender-role|Gender roles]]** are the tasks and behaviors a society expects from people of each gender. If gender roles came only from biology, they would be the same everywhere. They are not.",
      {list:[
        "Murdock found that every society divides some work by gender, but the tasks given to women and men vary from one society to another.",
        "In Samoa, **fa’afafine** are recognized as a third gender with a long history in Samoan culture.",
        "Courts in Nepal (2007) and India (2014) recognized a legal third gender."
      ]},
      "Gender roles also change over time within one society. In many countries, more women now study medicine and law than a few generations ago, and more men stay at home with young children.",
      {h:"Your turn 3"},
      "Write 3 to 5 sentences in your notes app: what does the variation in gender roles across societies suggest? A model answer follows.",
      {list:[
        "Use the terms gender and gender roles correctly.",
        "Give at least two examples from this lesson or from your own knowledge.",
        "Say what the variation suggests about where gender roles come from.",
        "Don’t claim that biology plays no part at all; say what the evidence shows."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model; yours will differ).** Gender roles are the tasks and behaviors a society expects from each gender. Murdock found that all societies divide some work by gender, but the tasks differ from place to place. Some societies, such as Samoa, recognize more than two genders. This variation suggests that gender roles are shaped mainly by society and culture. Biology affects bodies, but it doesn’t decide who cooks or who leads.",
      {list:[
        "**“Sex and gender are the same thing.”** Sex is about bodies; gender is social.",
        "**“Intersex and transgender mean the same.”** Intersex is about sex characteristics; transgender is about gender identity.",
        "**“You can tell someone’s orientation from how they dress.”** Expression and orientation are separate.",
        "**“Gender roles are natural, so they are the same everywhere.”** They vary between societies and change over time."
      ]},
      {key:"Sex, gender identity, gender expression and sexual orientation are separate. Gender roles vary between societies, which shows that society shapes them."}
    ]}
   ],
   try:[
    {id:"e2u3-l5-x8", after:1, type:"mcq", q:"Which statement is accurate?", options:[
      {t:"Knowing that someone is transgender tells you nothing about who they are attracted to.", ok:true, why:"Right. Gender identity and sexual orientation are separate. A transgender person can be heterosexual, gay, bisexual or have another orientation."},
      {t:"Intersex is another word for transgender.", why:"Intersex is about sex characteristics such as chromosomes or anatomy. Transgender is about gender identity. They are different."},
      {t:"Gender expression always shows a person’s gender identity.", why:"Expression is outward style. A woman with short hair and a suit is still a woman. Expression doesn’t tell you identity."},
      {t:"A cisgender person’s identity differs from the sex they were assigned at birth.", why:"That describes a transgender person. Cisgender means the identity matches the sex assigned at birth."}
    ]},
    {id:"e2u3-l5-x1", after:2, type:"sort", q:"Which dimension does each statement describe?", buckets:["Sex","Gender roles","Gender identity","Sexual orientation"], items:[
      {t:"Ana was born with XX chromosomes.", b:0, why:"Chromosomes are a biological characteristic: sex."},
      {t:"In Dmitri’s family, men are expected to handle money and women to host guests.", b:1, why:"Expectations about who does what are gender roles."},
      {t:"Sione knows he is a man, though he was assigned female at birth.", b:2, why:"A deeply held inner sense of one’s own gender is gender identity."},
      {t:"Priya is attracted to people of more than one gender.", b:3, why:"Who someone is attracted to is sexual orientation."},
      {t:"Some people are born with reproductive anatomy that doesn’t fit typical male or female definitions.", b:0, why:"This describes intersex variation, which is about sex characteristics, not identity."},
      {t:"A society expects girls to be quiet and boys to be bold.", b:1, why:"Behavior a society expects by gender is a gender role."},
      {t:"Hana describes herself as nonbinary.", b:2, why:"Nonbinary is a gender identity."},
      {t:"Kenji has been in relationships with men only, and identifies as gay.", b:3, why:"This describes sexual orientation."}
    ], why:"The four dimensions are separate: knowing one doesn’t tell you the others."},
    {id:"e2u3-l5-x9", after:2, type:"mcq", q:"A school’s online form asks parents for “Mother’s name” and “Father’s name”, and both boxes must be filled in. A family with two fathers can’t submit it. Which concept best describes the problem?", options:[
      {t:"Heteronormativity", ok:true, why:"Right. The form assumes every family has one mother and one father, treating different-sex couples as the only normal family form."},
      {t:"The sexual double standard", why:"That judges the same sexual behavior differently for women and men. The form is about who counts as a family."},
      {t:"Gender expression", why:"Gender expression is how a person presents themselves. The problem here is the form’s assumption."},
      {t:"Intersex", why:"Intersex is about sex characteristics. Nothing in the case is about bodies."}
    ]},
    {id:"e2u3-l5-x10", after:3, type:"mcq", q:"In Society X, weaving is women’s work and men may not weave. In Society Y, weaving is men’s work. In Society Z, anyone may weave. What do comparisons like this suggest?", options:[
      {t:"Gender roles are shaped largely by society, since the same task is assigned differently.", ok:true, why:"Right. If biology alone decided who weaves, the pattern would be the same everywhere. Murdock’s comparisons found this kind of variation."},
      {t:"Weaving is naturally women’s work, and Societies Y and Z have simply misunderstood human nature.", why:"Nothing in the evidence shows that one pattern is natural. The variation points to social causes."},
      {t:"Societies that divide work by gender are always unequal in pay.", why:"The case says nothing about pay. It shows only that the division of tasks varies."},
      {t:"Gender roles are the same as sexual orientation.", why:"Gender roles are expected tasks and behaviors. Orientation is about attraction."}
    ]}
   ],
   apply:{intro:"Look at how gender and sexuality are shown and talked about around you. Keep notes about general patterns, not about identifiable people.", tasks:[
     {t:"Gender in a toy or clothing aisle", how:["Visit a shop (or a shop’s website) that sells children’s toys or clothes.","Note how products are grouped, the colors, the words on packaging (“brave”, “pretty”, “builder”), and who appears in the pictures.","List what each kind of product teaches about gender roles.","Note any products that break the pattern."], write:"The shop, how products were grouped, words and images used, and what they teach…"},
     {t:"Check the words on one form", how:["Find any official or online form you use: a school, a clinic, a gym, a website sign-up.","Note how it asks about sex, gender, title or family members.","Write which assumptions it makes, and one change that would make it fit more people."], write:"The form, its questions, the assumptions, and one possible change…"}
   ], proof:"Notes on how one set of products teaches gender roles, and one form checked for its assumptions."},
   read:[
     {book:"soc", where:"Chapter 12, Section 12.1 “Sex, Gender, Identity, and Expression” and Section 12.3 “Sexuality”", note:"LibreTexts numbers these 12.2 and 12.4."}
   ]
  },
  /* ===================== LESSON 12 · Gender and inequality ===================== */
  {id:"e2u3-l12", title:"Gender and inequality", minutes:90,
   hook:{q:"A company pays women and men exactly the same for each job. Can it still have a gender pay gap?", options:["No: equal pay for each job means no gap","Yes, if women and men mostly do different jobs or work at different levels","Only if the company breaks the law","Only in countries without equal pay laws"], answer:1, reveal:"**Yes.** If most senior, higher-paid jobs are held by men, the company’s average pay for men is higher, even with equal pay for each job. The **gender pay gap** and **unequal pay for the same work** are different things. This lesson shows how gender is learned, how the pay gap is measured, and how theories explain gender inequality."},
   goals:[
     "Explain how gender is learned (gender socialization) and done in everyday life",
     "Calculate a gender pay gap and say what it does and doesn’t measure",
     "Read time-use figures and describe the unpaid care gap",
     "Compare functionalist, conflict, feminist, interactionist and intersectional explanations"
   ],
   learn:[
    {h:"Learning and doing gender", body:[
      {lead:"Lesson 11 showed that gender roles vary between societies. So how does each person learn the roles of their own society?"},
      "**[[gender-socialization|Gender socialization]]** is how people learn their society’s gender roles. Unit 2 introduced the main [[agent-of-socialization|agents of socialization]]. For gender, the textbook stresses four: family, school, peers and media.",
      {list:[
        "**Family**: which chores girls and boys are given, which toys they get.",
        "**School**: which subjects teachers expect each gender to like.",
        "**Peers**: teasing a child who “acts like a girl” or “acts like a boy”.",
        "**Media**: who is shown as a leader, a scientist, a carer."
      ]},
      "Candace West and Don Zimmerman (1987) added that gender is something we **do** as well as something we have. **[[doing-gender|Doing gender]]** means acting in everyday interaction while knowing we will be judged against what is expected of our gender.",
      {ex:"Two 12-year-olds lead their class projects in the same way: they give out tasks and check that everyone finishes.\n\n• The teacher calls Tomás “a natural leader”.\n• The teacher calls Hana “bossy”.\n\nThe behavior was the same. The teacher judged it against different expectations for each gender. That judgment is an informal sanction, and it teaches both children what each gender “should” do.", label:"Worked example: doing gender at school"},
      {h:"Your turn 1"},
      "Read the scene. In your notes app, name (a) the agent of socialization, (b) the sanction or sanctions and their type, and (c) the gender expectation being taught. The answers are at the start of the next part.",
      {ex:"Mia, 9, wants to join the football team at school. Her grandmother says, “Football is for boys. Wouldn’t you rather dance?” and buys her dance shoes instead of football boots.", label:"Your turn 1: the scene"}
    ]},
    {h:"Measuring the pay gap", body:[
      "**Answer to Your turn 1.** (a) The family (her grandmother). (b) Two sanctions: discouraging words (negative and informal), and the dance shoes, a reward for the “right” choice (positive and informal). If you named one of them, that is a good start. (c) That football is for boys and dancing is for girls.",
      "The **[[gender-pay-gap|gender pay gap]]** usually compares the **median** earnings of all working women and all working men. It is written as a share of men’s earnings:",
      {ex:"Pay gap = (men’s median − women’s median) ÷ men’s median × 100\n\nMen: 2,500 a month. Women: 2,100 a month.\n(2,500 − 2,100) ÷ 2,500 × 100\n= 400 ÷ 2,500 × 100\n= 16%", label:"Worked example: a pay gap", mono:true},
      "This raw gap compares all women with all men, across all jobs. It is **not** the same as paying a woman less than a man for the same job. That is a different measure, and it is illegal in many countries.",
      {fig:'<svg viewBox="0 0 340 226"><text class="s" x="170" y="18" text-anchor="middle">Median monthly pay (illustration)</text><rect class="d-lup" x="20" y="30" width="300" height="36" rx="6" stroke-width="2"/><text x="170" y="53" text-anchor="middle">Men: 2,500</text><rect class="d-sage" x="20" y="76" width="252" height="36" rx="6" stroke-width="2"/><text x="146" y="99" text-anchor="middle">Women: 2,100</text><rect class="d-rose" x="272" y="76" width="48" height="36" rx="6" stroke-width="2"/><text class="s" x="296" y="99" text-anchor="middle">16%</text><text x="20" y="146">The 16% gap has two parts:</text><text class="s" x="28" y="170">• differences in jobs, hours, experience</text><text class="s" x="28" y="192">• an unexplained part, which can</text><text class="s" x="40" y="210">include discrimination</text></svg>', alt:"Two horizontal bars. Men’s median pay is 2,500 and fills the whole width. Women’s median pay is 2,100; the missing part, marked 16%, is the gap. Below: the 16% gap has two parts, differences in jobs, hours and experience, and an unexplained part, which can include discrimination.", cap:"The raw pay gap, and the two kinds of reasons researchers look for. Invented numbers."},
      {h:"Your turn 2"},
      "In an invented country, men’s median monthly pay is 3,000 and women’s is 2,610. Men’s pay goes in cell A1, women’s in A2, and the pay gap formula in A3.",
      "In your notes app, write the pay gap, and one thing it doesn’t tell you. The answer comes after the next heading.",
      "Open the practice sheet with the button under these steps. Use your browser’s Back button to return here. On the sheet:",
      {ol:[
        "Tap **Clear the sheet**. If it changes to “Tap again to clear”, tap it again.",
        "Tap A1, type `3000` and tap **Enter**.",
        "Tap A2, type `2610` and tap **Enter**.",
        "Tap A3, type `=(A1-A2)/A1*100` and tap **Enter**."
      ]},
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Why gaps appear", body:[
      "**Answer to Your turn 2.** A3 shows **13**: a 13% gap ((3,000 − 2,610) ÷ 3,000 × 100). It doesn’t tell you whether women are paid less for the same job, or which jobs and hours women and men work.",
      "Researchers usually find several reasons for a raw gap:",
      {list:[
        "**[[occupational-segregation|Occupational segregation]]**: women and men are spread unevenly across jobs. Jobs done mostly by women, such as care work, tend to pay less.",
        "**The [[glass-ceiling|glass ceiling]]**: an invisible barrier that keeps women out of the top, best-paid positions.",
        "**Hours and care**: women more often cut paid hours to care for children or relatives. Studies in many countries find that women’s earnings fall after a first child, while men’s mostly don’t.",
        "**An unexplained part**: after all these are counted, a part of the gap usually remains. It can include discrimination."
      ]},
      "Some of the “explained” reasons are social too. Who does the care work, and which jobs pay well, both depend on gender norms.",
      "Global figures, each from its own source:",
      {list:[
        "The World Economic Forum’s *Global Gender Gap Report 2026* says the gap is about 69% closed across the economies it covers. Education and health are near parity. Political power is far behind, at about 22%.",
        "Women held about 27.5% of seats in national parliaments on 1 January 2026 (Inter-Parliamentary Union).",
        "For each dollar of labor income men earn worldwide, women earn about 51 cents (ILO, 2023)."
      ]},
      {h:"Your turn 3"},
      "Read this invented time-use table for one country. In your notes app, answer the questions. The answers come after the next heading.",
      {table:[
        ["Hours per day","Women","Men"],
        ["Paid work","3.5","6.0"],
        ["Unpaid care and housework","4.5","1.5"]
      ]},
      {ol:[
        "How many times as many hours of unpaid work do women do as men?",
        "Who works more hours in total, paid and unpaid together?",
        "Why might a pay gap appear even if every employer pays equally per hour?"
      ]}
    ]},
    {h:"Explaining gender inequality", body:[
      "**Answer to Your turn 3.** (1) 4.5 ÷ 1.5 = **3** times as many. (2) Women: 3.5 + 4.5 = 8 hours. Men: 6.0 + 1.5 = 7.5 hours. Women work slightly more in total. (3) Women spend fewer hours in paid work, so their monthly earnings are lower even with equal pay per hour. Worldwide, UN Women (2024) reports that women and girls spend more than 2.5 times as many hours a day on unpaid care work as men.",
      "**[[patriarchy|Patriarchy]]** is a social system in which men hold more power and men’s work is valued more. **[[sexism|Sexism]]** is prejudice and discrimination based on sex or gender.",
      "Theories explain gender inequality in different ways:",
      {table:[
        ["Perspective","Its explanation"],
        ["Functionalist","Talcott Parsons (1955) said separate roles, earning and caring, help families run smoothly. Critics say this treats one family form as natural and ignores power."],
        ["Conflict","Friedrich Engels compared women’s position in the family to workers’ position under owners. Critics say gender inequality is older and wider than any one economy, so class alone can’t explain it."],
        ["Feminist","Patriarchal norms define care as women’s duty and value it less. Feminists differ: some focus on equal rights, others on patriarchy or on capitalism. Critics say it can underplay women’s own choices and the many differences between women."],
        ["Interactionist","Gender is made and remade in everyday interaction (doing gender). Critics say it explains small encounters better than laws and pay."],
        ["Intersectional","Gender combines with race, class and migration status to shape experience. Critics say the many combinations can make findings hard to test."]
      ]},
    ]},
    {h:"Intersectionality in a court case", body:[
      "Kimberlé Crenshaw developed **[[intersectionality]]** in 1989 partly from a US court case. A company hired white women for office jobs and Black men for factory jobs, but almost no Black women. A court looked at sex discrimination and race discrimination separately, and found neither. Crenshaw argued that this missed the discrimination Black women faced."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The pay gap means women get less for the same job.”** The raw gap compares all women with all men. Unequal pay for the same job is a different measure.",
        "**“If part of the gap is explained, there is no discrimination.”** An unexplained part usually remains, and the explained parts can reflect unequal norms.",
        "**“Women naturally prefer care work.”** Time-use data show what people do, not why. Socialization, costs of childcare and job structures all play a part.",
        "**“Gender inequality only affects women.”** Gender norms affect men too. In most countries men live shorter lives and die by suicide at higher rates than women."
      ]},
      {key:"Gender is learned and done. The raw pay gap has several causes, some explained and some not. Theories differ on why the pattern lasts."}
    ]}
   ],
   try:[
    {id:"e2u3-l5-x4", after:0, type:"mcq", q:"At a meeting, Oluwaseun (a man) and Lucía (a woman) make the same firm point. Colleagues later call him “decisive” and her “aggressive”. Which concept best explains this?", options:[
      {t:"Doing gender: the same act is judged against gender expectations.", ok:true, why:"Right. Behavior is judged against expectations for each gender, so the same act draws different reactions. West and Zimmerman stress accountability: people’s actions are assessed against gender expectations, and breaking them brings informal sanctions."},
      {t:"Gender socialization in the family: they were raised differently.", why:"Socialization may shape how people judge others, but nothing here is about how Oluwaseun and Lucía were raised. The point is that the same act was judged differently."},
      {t:"Biological sex makes women more aggressive than men.", why:"The behavior was identical; only the label changed. That points to social expectations, not biology."},
      {t:"The glass ceiling.", why:"The glass ceiling is a barrier to top positions. This case is about how one act is judged in a meeting."}
    ]},
    {id:"e2u3-l5-x2", after:1, type:"number", q:"In one country, women’s median monthly earnings are 3,060 and men’s are 3,600. What is the gender pay gap, as a **percentage of men’s earnings**?", answer:15, tol:0.1, unit:"%", why:"Difference: 3,600 − 3,060 = 540. Gap: 540 ÷ 3,600 = 0.15 = **15%**. Pay gaps are conventionally expressed relative to men’s earnings.", wrongs:[
      {v:17.65, tol:0.1, why:"You divided by women’s earnings (540 ÷ 3,060). The convention is to divide by men’s: 540 ÷ 3,600."},
      {v:85, tol:0.1, why:"That’s women’s earnings as a share of men’s (3,060 ÷ 3,600). The gap is what’s left: 100 − 85 = 15."},
      {v:540, tol:0.5, why:"That’s the difference in money. Divide by men’s earnings to turn it into a percentage."}
    ], hint2:"Find the difference, divide by men’s earnings, then multiply by 100."},
    {id:"e2u3-l5-x5", after:2, type:"spot", q:"A news summary discusses the gender pay gap. Tap every claim that is **not supported** or goes beyond the evidence.", ask:"is unsupported or goes beyond the evidence", parts:[
      {t:"Official statistics show women’s median hourly pay is 12% below men’s.", flag:false, why:"A clear statistic with a source type. Fine."},
      " ",
      {t:"So women are paid 12% less than men for doing exactly the same job.", flag:true, why:"The raw gap compares all women with all men across different jobs, hours and experience. It is not the same measure as unequal pay for identical work."},
      " ",
      {t:"Part of the gap reflects differences in occupation and hours.", flag:false, why:"Researchers do find this; it’s a fair summary."},
      " ",
      {t:"So none of the gap could involve discrimination.", flag:true, why:"Explained factors don’t rule out discrimination. Researchers usually find a part that stays unexplained. Occupation and hours can themselves reflect unequal norms."},
      " ",
      {t:"UN Women reports that women spend more than 2.5 times as many hours on unpaid care as men.", flag:false, why:"An accurate figure from an authoritative source, relevant to hours in paid work."},
      " ",
      {t:"That proves women naturally prefer caring to paid work.", flag:true, why:"A time-use statistic shows what people do, not why. It can’t show a natural preference; socialization, norms, costs of childcare and job structures all play a part."}
    ]},
    {id:"e2u3-l5-x3", after:3, type:"match", q:"Match each perspective to its explanation of why women do more unpaid care work.", pairs:[
      ["Functionalist","Dividing roles into earning and caring helps the family run smoothly.","Explaining a pattern by the job it does for family stability is functionalist (Parsons’s instrumental and expressive roles)."],
      ["Conflict","Women’s economic dependence on men, like workers’ dependence on owners, leaves them doing the unpaid work.","Comparing gender to the power relation between owners and workers, as Engels did, is the conflict view."],
      ["Feminist","Patriarchal norms define care as women’s duty and undervalue it.","Feminist theory centers gender inequality and how norms value women’s work less."],
      ["Interactionist","Each time a couple divides chores, they reinforce what “a wife” and “a husband” do.","Gender that is produced in everyday interaction is the interactionist idea of doing gender."],
      ["Intersectional","A migrant care worker and the professional she works for experience care work very differently.","Looking at how gender combines with class, migration and race is intersectional."]
    ]},
    {id:"e2u3-l5-x6", after:4, type:"mcq", q:"A company says it doesn’t discriminate. It employs many women (mostly white) in offices and many Black workers (mostly men) on the factory floor. But it has almost no Black women anywhere. Which concept best explains why looking at race and gender separately misses the problem?", options:[
      {t:"Intersectionality", ok:true, why:"Right. This is close to the case Crenshaw analyzed in 1989: checking for sex discrimination and race discrimination one at a time hides discrimination against Black women."},
      {t:"Status consistency", why:"That compares a person’s rank across education, job and income. It doesn’t address overlapping forms of discrimination."},
      {t:"Occupational segregation", why:"Occupational segregation explains why women and men work in different jobs. On its own it doesn’t explain why Black women are missing from both kinds of job."},
      {t:"Amalgamation", why:"That describes groups blending into a new group, not discrimination at the meeting point of race and gender."}
    ]},
    {id:"e2u3-l5-x7", after:5, type:"explain", q:"Arjun picks up his children from school every day. Neighbors praise him for ‘helping out’, while mothers who do the same get no comment. Explain this using West and Zimmerman’s idea of ‘doing gender’.", size:"3–4 sentences", model:"West and Zimmerman (1987) argued that gender isn’t only something we have. It is something we do in everyday interaction, knowing we will be judged against expectations for our gender. Arjun and the mothers do the same task, but onlookers judge it by different expectations. Childcare is expected of mothers, so it goes unnoticed. From a father, it counts as extra. Through small judgments like these, people learn what is expected of each gender. Those expectations are kept going in daily life.", points:["Says gender is something people do in interaction, not only have", "Explains that people are judged against expectations for their gender", "Applies this to Arjun and the mothers", "Explains how such judgments keep gender expectations going"]}
   ],
   apply:{intro:"Look at how gender is organized around you. Keep notes about general patterns, not about identifiable people. Keep personal reflections private.", tasks:[
     {t:"Who does what at home? A time-use sketch", how:["Do this for your own household only, with the agreement of the people you live with. List the regular unpaid tasks for one week: cooking, cleaning, laundry, care for children or older relatives, repairs and paperwork.","Estimate who does each and roughly how long it takes.","Compare your pattern with the UN Women finding on unpaid care. Is your household similar or different, and why?","Keep these notes private."], write:"Tasks, who does them, rough hours, and how it compares with the global pattern…"},
     {t:"Find one statistic, properly sourced", how:["Visit the WEF Global Gender Gap Report, the IPU’s data on women in parliament, or your national statistics office.","Find one figure about gender for your country: parliament share, pay gap, labor force participation or time use.","Write down the exact figure, the source, the year and what was measured.","Note one thing the figure can’t tell you."], write:"The figure, source, year, what it measures, and one limitation…"}
   ], proof:"A private time-use sketch compared with the UN Women finding, and one sourced gender statistic with its year and a limitation."},
   read:[
     {book:"soc", where:"Chapter 12, Section 12.2 “Gender and Gender Inequality”", note:"LibreTexts numbers this 12.3. The book’s pay and politics figures are older US data; use this lesson’s international sources for current figures."}
   ]
  }
  ],
  checkpoint:["e2u3-q02","e2u3-q05","e2u3-q08","e2u3-q11","e2u3-q14","e2u3-q17","e2u3-q21","e2u3-q24","e2u3-q30","e2u3-q33","e2u3-q38","e2u3-q42"],
  cpBank:[
   {id:"e2u3-cp01", lesson:"e2u3-l1", level:1, q:"Which of these would be **deviant but not a crime** in most countries?", options:[
     {t:"Taking money from the till at work", why:"This breaks a formal law the state can punish (theft), so it is a crime as well as deviant."},
     {t:"Driving to work without a license", why:"Driving without a license breaks a law and can be punished by the state, so it is a crime."},
     {t:"Wearing pajamas to a job interview", ok:true, why:"Right. It breaks a strong informal norm and would draw stares, but no law forbids it. Deviance is wider than crime."},
     {t:"Selling fake concert tickets online", why:"Selling fake tickets is fraud, a formal law the state can punish. That makes it a crime."}]},
   {id:"e2u3-cp02", lesson:"e2u3-l2", level:1, q:"Rafael buys an expensive watch with a large, visible logo, mainly so that colleagues and clients will notice it. Which concept fits best?", options:[
     {t:"Status consistency", why:"Status consistency is how evenly a person ranks across education, occupation and income. It is not about buying goods to be seen."},
     {t:"Intragenerational mobility", why:"Intragenerational mobility is moving up or down within one lifetime. Buying a watch doesn’t change Rafael’s class position."},
     {t:"Meritocracy", why:"A meritocracy is a hypothetical system that rewards people purely on merit. It has nothing to do with showing off purchases."},
     {t:"Conspicuous consumption", ok:true, why:"Yes. Buying visible goods to signal status is conspicuous consumption, a term coined by Thorstein Veblen."}]},
   {id:"e2u3-cp03", lesson:"e2u3-l11", level:1, q:"A landlord refuses to rent an apartment to a couple because of their ethnic background. Which term names what the landlord **did**?", options:[
     {t:"Discrimination", ok:true, why:"Correct. Discrimination is an action: treating people unequally because of their group. Refusing to rent is an action."},
     {t:"A stereotype", why:"A stereotype is an oversimplified belief about a group. The landlord may hold one, but refusing to rent is an action."},
     {t:"Prejudice", why:"Prejudice is an attitude. The question asks about what the landlord did, which is an action: discrimination."},
     {t:"Double consciousness", why:"Double consciousness, Du Bois’s idea, describes how people facing racism see themselves through others’ eyes. It doesn’t describe the landlord’s act."}]},
   {id:"e2u3-cp04", lesson:"e2u3-l6", level:2, q:"Asked why she has never shoplifted, Rosa says: “My parents would be so disappointed. I’m busy with football training most evenings. And I want to become a nurse, so I can’t get a record.” Which theory does her answer fit best?", options:[
     {t:"Strain theory", why:"Strain theory explains deviance when goals are promoted but legitimate means are blocked. Rosa is explaining why she conforms."},
     {t:"Differential association", why:"Differential association says deviance is learned from close associates. Rosa talks about her bonds, not about who taught her what."},
     {t:"Control theory", ok:true, why:"Right. Hirschi asked why most people conform. Rosa names attachment (parents), involvement (training) and commitment (her career plans)."},
     {t:"Labeling theory", why:"Labeling theory explains how a label can lead to secondary deviance. No one has labeled Rosa, and she isn’t deviant."}]},
   {id:"e2u3-cp05", lesson:"e2u3-l3", level:2, q:"Leila’s family can afford food, housing and heating. But they have far less than most families in their city, and the children miss the school trips most classmates go on. Which kind of poverty does this describe?", options:[
     {t:"Extreme (absolute) poverty", why:"Extreme poverty means lacking basics such as food, clean water and shelter. Leila’s family has these basics."},
     {t:"Relative poverty", ok:true, why:"Yes. Having much less than most people in your own society, so you can’t join in ordinary activities, is relative poverty."},
     {t:"Subjective poverty", why:"Subjective poverty is about whether people *feel* their income meets their needs. The description compares the family with others instead."},
     {t:"Debt bondage", why:"Debt bondage is being forced to work to pay off a debt, one of the worst consequences of poverty. Nothing here suggests it."}]},
   {id:"e2u3-cp06", lesson:"e2u3-l10", level:2, q:"Country Z exports raw cocoa beans, relies on cheap labor and has little control over world prices. It imports chocolate made in industrialized countries. In Wallerstein’s world-systems approach, Country Z is part of…", options:[
     {t:"the core", why:"Core countries are industrialized, high-wage and dominant. Country Z exports raw materials and has little control over prices."},
     {t:"the semi-periphery", why:"Semi-periphery countries are exploited by the core but can exploit the periphery. Nothing suggests Country Z exploits anyone."},
     {t:"the Second World", why:"First, Second and Third World are outdated Cold War labels, not part of Wallerstein’s approach."},
     {t:"the periphery", ok:true, why:"Correct. Supplying raw materials and cheap labor with little control over prices is the mark of the periphery."}]},
   {id:"e2u3-cp07", lesson:"e2u3-l4", level:2, q:"In a city, no law separates ethnic groups. But housing is divided by income and ethnicity, so most schools end up with students mainly from one group. Which pattern is this?", options:[
     {t:"*De jure* segregation", why:"*De jure* segregation is separation by law. The question says no law separates the groups."},
     {t:"Pluralism", why:"Pluralism means groups keep their identities with equal standing. Here groups are separated by unequal housing, not side by side as equals."},
     {t:"*De facto* segregation", ok:true, why:"Right. Separation that happens in practice, through housing and income, without a law requiring it, is *de facto* segregation."},
     {t:"Assimilation", why:"Assimilation means a minority takes on the dominant culture. This describes groups being kept apart, not blended in."}]},
   {id:"e2u3-cp08", lesson:"e2u3-l5", level:2, q:"Kai identifies as a man and is attracted to women. He often wears nail polish and long, decorated hair. The nail polish and hairstyle are part of his…", options:[
     {t:"gender identity", why:"Gender identity is a person’s deeply held sense of their own gender. Kai’s identity is a man; his style is how he presents himself."},
     {t:"sexual orientation", why:"Sexual orientation is who someone is attracted to. Kai’s appearance tells you nothing about that."},
     {t:"sex", why:"Sex refers to physical differences such as anatomy and chromosomes. Nail polish and hairstyle are social choices."},
     {t:"gender expression", ok:true, why:"Yes. Gender expression is outward presentation, such as clothes and hair. Knowing it doesn’t tell you a person’s identity or orientation."}]},
   {id:"e2u3-cp09", lesson:"e2u3-l8", level:3, q:"Police in a city patrol Neighborhood A, where most residents belong to an ethnic minority, far more often than Neighborhood B. Recorded drug offenses are higher in A. Which conclusion is most careful?", options:[
     {t:"Residents of A commit more drug offenses, and the police records prove it", why:"Police records count crimes known to police. More patrols find more offenses, so the records may reflect where police look."},
     {t:"Recorded figures partly reflect where police look. A routine with unequal effects can be systemic even if no one intends harm", ok:true, why:"Right. Recorded crime depends on policing (the dark figure is larger where police look less). Systemic racism is about unequal effects built into routines, not only intentions."},
     {t:"The officers must be personally prejudiced, since that is the only way such a gap can appear", why:"Systemic racism can produce unequal effects without individual prejudice. And the data alone can’t show what officers feel."},
     {t:"Recorded crime figures are useless, so nothing can be learned about either area", why:"This goes too far. Recorded figures have limits, so researchers compare them with other sources, such as victim surveys."}]},
   {id:"e2u3-cp10", lesson:"e2u3-l10", level:3, q:"Over 30 years, a country moves from exporting raw rubber to assembling cars and electronics for export. Millions of farmers’ children take factory and office jobs. Which pair of ideas describes this best?", options:[
     {t:"Individual intragenerational mobility; a move from the core into the periphery", why:"The change affects whole groups because the economy changed, which is structural. And industrializing moves a country away from the periphery, not into it."},
     {t:"Structural mobility; a move from the semi-periphery into the periphery", why:"Structural mobility fits, but the direction is wrong. Moving from raw materials to manufacturing means rising out of the periphery."},
     {t:"Downward mobility; a sign that industrialization has failed", why:"Farmers’ children moving into factory and office jobs is mostly upward movement, and it reflects growth, not failure."},
     {t:"Structural mobility; a move from the periphery toward the semi-periphery", ok:true, why:"Yes. Whole groups moved because the economy changed (structural mobility). And countries can change position in the world system, here from raw materials toward manufacturing."}]},
   {id:"e2u3-cp11", lesson:"e2u3-l12", level:3, q:"Ji-woo, a 12-year-old boy, joins a ballet class. Classmates tease him and say ballet is “for girls”. Within a month he quits, and the teasing stops. Which pair of ideas fits best?", options:[
     {t:"An informal negative sanction. Peers act as an agent of gender socialization.", ok:true, why:"Right. Teasing is an unofficial punishment (informal, negative). The classmates are teaching gender expectations, and peers are one of the four main agents of gender socialization."},
     {t:"A formal negative sanction; the glass ceiling", why:"Teasing has no official rule or body behind it, so it is informal. The glass ceiling is a barrier to top jobs, not playground pressure."},
     {t:"A positive informal sanction; doing gender", why:"Teasing is a punishment, not a reward, so it is negative. (Doing gender is related, but this option gets the sanction wrong.)"},
     {t:"Secondary deviance; patriarchy", why:"Secondary deviance means a label sticks and the person continues the deviance. Ji-woo stopped, so the label did not lead to more deviance."}]},
   {id:"e2u3-cp12", lesson:"e2u3-l9", level:3, q:"In Country Q, primary teachers are mostly women and engineers mostly men. Both jobs need four years’ training, are called vital and are short of staff. Engineers earn far more. What does this suggest about Davis–Moore?", options:[
     {t:"It supports the hypothesis: engineering must be the more important job, since it pays more", why:"This uses pay to prove importance. The scenario says both jobs are seen as vital, need the same training and lack staff, so Davis–Moore’s factors can’t explain the gap."},
     {t:"It shows a meritocracy at work: the engineers have simply shown more merit", why:"No real society is a meritocracy; the unit treats it as a hypothetical system. Similar training and importance with unequal pay points to social factors such as gender."},
     {t:"It challenges the hypothesis: pay doesn’t just follow importance, and gender can shape it", ok:true, why:"Yes. Davis–Moore says vital jobs needing long training pay more, but these two jobs match on both. The gap fits Tumin’s point that pay doesn’t prove importance, and the later criticism that the hypothesis ignores inequalities such as gender."},
     {t:"It is irrelevant: the pay gap must come from a difference in training", why:"The scenario says both jobs need the same four years of training. The unit also shows that female-dominated work, such as care work, tends to pay less."}]}
  ],
  codex:[
   {id:"deviance", title:"Deviance", aka:["norm violation","deviant behavior","relativity of deviance"], tags:["sociology","deviance"],
    summary:"Breaking social norms, and why what counts as deviant depends on place, time and audience.",
    levels:{
     starter:[
      "Deviance means breaking a social norm: an unwritten or written rule about how people are expected to behave. It can be tiny (wearing pajamas to a supermarket) or serious (assault).",
      "The surprising part is that deviance isn’t built into acts. Think of a goal in football: kicking a ball into a net only “counts” because of the rules of the game. Shouting is deviant in a library and expected at a concert. Smoking indoors was ordinary in many countries a few decades ago and is banned in many today.",
      "Deviance isn’t always bad. People who broke unjust rules, such as segregation laws, were deviant in their time and are often admired now.",
      {key:"Deviance = an act + a norm + an audience that reacts. Change any of them and the label can change."}
     ],
     builder:[
      "The OpenStax textbook quotes William Graham Sumner (1906): deviance is a violation of established contextual, cultural or social norms, whether folkways, mores or codified law. Howard Becker (1963) added that whether an act is labeled deviant depends on location, audience and who commits it.",
      {table:[
        ["Term","Meaning","Example"],
        ["Deviance","Any norm violation","Talking loudly on a quiet train"],
        ["Crime","Violating a formal law, punishable by the state","Theft"],
        ["Positive deviance","Breaking a norm in a way that benefits others","Refusing to join routine bribery"]
      ]},
      "Crime is a subset of deviance. Some crimes are barely seen as deviant (minor traffic offenses in some places); much deviance is not criminal.",
      "Deviance is studied with three classic lenses (see {{theories-of-deviance}}): what deviance does for society, who gets to define it, and how people learn it and get labeled. Societies respond through {{social-control}}: sanctions, formal and informal.",
      "Why it matters: debates about what should be banned, tolerated or encouraged are debates about where to draw the line of deviance. Knowing that lines are social helps you ask who drew them and why.",
      "Definitions shift over time in both directions. Over the 20th and 21st centuries many countries decriminalized acts once treated as crimes, such as same-sex relationships, while creating new offenses or stronger norms against behavior that was once widely tolerated, such as drink-driving or online harassment. Each shift came from changes in values, evidence, campaigning and law."
     ],
     pro:[
      "Sociologists distinguish **normative** definitions (deviance as violating norms) from **reactivist** definitions (deviance as whatever an audience labels deviant). Labeling theory takes the reactivist line; most textbooks combine both.",
      "Durkheim’s argument that crime is **normal**, present in every society and even a sign of its health, is often misread as approval. His point was functional: a society with no deviance at all would need to be so uniform that it could not change.",
      "Researchers also study **moral panics** (a term popularized by Stanley Cohen’s study of youth subcultures in 1960s Britain): episodes when a group or behavior is framed as a threat out of proportion to the evidence, leading to new rules or crackdowns. They show how deviance can be produced by media and political attention.",
      "Edge cases matter: the same act can be lawful in one jurisdiction and criminal next door, or legal but deviant (heavy gambling where it is legal). International comparisons therefore need care about both legal and cultural definitions.",
      {tip:"When you meet any claim that something is “deviant” or “normal”, ask: according to which norm, in which setting, and who is reacting?"},
      "A related research tradition studies how behaviors become recognized **social problems** through claims-making: activists, professionals, media and officials define a condition as harmful and demand action. Researchers examine who makes the claims, with what evidence, and whose definitions win. This constructionist approach doesn’t deny that harms are real; it studies how they come to public attention."
     ]
    },
    related:["theories-of-deviance","labeling-theory","social-control","crime-statistics","norms"],
    read:[{book:"soc", where:"Chapter 7, Section 7.1 “Deviance and Control”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, Chapter 7 summary", url:"https://openstax.org/books/introduction-sociology-3e/pages/7-section-summary"},{t:"Introductory Sociology 3e (LibreTexts mirror): Deviance and Control", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/07%3A_Deviance_Crime_and_Social_Control/7.02%3A_Deviance_and_Control"}], checked:"2026-11"},

   {id:"theories-of-deviance", title:"Theories of deviance and crime", aka:["strain theory","anomie","differential association","control theory","social disorganization"], tags:["sociology","deviance","theory"],
    summary:"Functionalist, conflict and interactionist explanations of why deviance happens and who defines it.",
    levels:{
     starter:[
      "Why do people break rules? Sociologists have three families of answers, each asking a different question.",
      {list:[
        "**Functionalist**: what does deviance do for society, and what social pressures produce it? Example: people who are taught to want wealth but have no legitimate way to get it may turn to crime.",
        "**Conflict**: who makes the rules, and whose interests do they protect? Example: why is shoplifting often punished more harshly than large-scale tax evasion?",
        "**Interactionist**: how do people learn deviance, and how do labels shape them? Example: a teenager who mixes with friends who shoplift learns that it’s “no big deal”."
      ]},
      "None of these is the single right answer. Like three lamps lighting a room from different angles, they show different sides of the same act."
     ],
     builder:[
      {table:[
        ["Theory","Thinker(s)","Core idea"],
        ["Functions of deviance","Émile Durkheim (1890s)","Deviance clarifies norms, unites people and can drive change"],
        ["Strain theory","Robert Merton (1938)","A gap between cultural goals and legitimate means produces conformity, innovation, ritualism, retreatism or rebellion"],
        ["Social disorganization","Chicago school (1920s–30s)","Weak community ties and turnover raise crime"],
        ["Control theory","Travis Hirschi (1969)","Bonds of attachment, commitment, involvement and belief keep people from deviance"],
        ["Conflict / power elite","Marx; C. Wright Mills (1956)","Laws and enforcement reflect the interests of the powerful"],
        ["Differential association","Edwin Sutherland (1939)","Deviance is learned from close associates"],
        ["Labeling","Edwin Lemert (1951), Howard Becker (1963)","Reactions and labels can turn a single act into a deviant identity"]
      ]},
      "Using them together: a young person’s car theft may reflect strain (wanting status goods), weak bonds (few attachments), learning (friends who steal), a label that sticks after the first arrest, and an enforcement system that patrols poorer areas more. Each theory points to a different response: opportunities, community ties, mentoring, diversion from the courts, or fairer policing.",
      "Choose the lens by the question. To explain why rates differ between neighborhoods or groups, start with strain or social disorganization. To explain why some harmful acts are criminalized and others are not, use conflict theory. To explain one person’s pathway into or out of deviance, use differential association, control theory or labeling."
     ],
     pro:[
      {h:"Main critiques"},
      {list:[
        "**Strain theory** assumes a shared set of goals across society and was first applied mainly to poorer people’s crime. Later “general strain theory” (Robert Agnew) broadened the sources of strain to include negative relationships and stress.",
        "**Social disorganization** risks blaming communities for problems imposed from outside, such as disinvestment; newer work on “collective efficacy” focuses on neighbors’ willingness to act together.",
        "**Control theory** explains conformity well but says less about elite or corporate crime, where offenders are often highly bonded.",
        "**Conflict theory** can be hard to test and overlooks laws that protect everyone.",
        "**Differential association** struggles with lone offenders and with why the first people in a network started.",
        "**Labeling** explains secondary deviance but not primary deviance."
      ]},
      "Feminist criminologists have added that classic theories were built largely from studies of men, and ask why women offend less and how victimization (for example, domestic abuse) is gendered. Intersectional approaches study how race, class and gender combine in both offending and enforcement.",
      "The textbook also covers Sykes and Matza’s **techniques of neutralization** (1957): denial of responsibility, denial of injury, denial of the victim, condemnation of the condemners, and appeal to higher loyalties.",
      "Longitudinal studies that follow the same people for decades consistently find an **age–crime curve**: offending rises in adolescence, peaks in the late teens or early twenties, and falls as people take on work, relationships and other bonds. Research on **desistance** (how people stop offending) draws on control theory (new bonds) and labeling theory (the chance to adopt a non-deviant identity)."
     ]
    },
    related:["deviance","labeling-theory","social-control","functionalism","conflict-theory","symbolic-interactionism","emile-durkheim"],
    read:[{book:"soc", where:"Chapter 7, Section 7.2 “Theoretical Perspectives on Deviance and Crime”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 7.2 Theoretical Perspectives on Deviance and Crime", url:"https://openstax.org/books/introduction-sociology-3e/pages/7-2-theoretical-perspectives-on-deviance-and-crime"}], checked:"2026-11"},

   {id:"labeling-theory", title:"Labeling theory and stigma", aka:["labeling theory","primary deviance","secondary deviance","stigma","master status"], tags:["sociology","deviance","interactionism"],
    summary:"How reactions to a rule-breaking act can create a deviant identity, and how stigma works.",
    levels:{
     starter:[
      "Labeling theory says that what matters most is not the rule-breaking act but how people **react** to it.",
      "Imagine two children who each break a window once. One is told off and forgiven. The other is called “a vandal” by teachers and neighbors, and other parents keep their children away. The second child may start to believe the label, and may find that the only people who accept him are others already in trouble. Over time, the label can produce more of the behavior it describes.",
      "Edwin Lemert called the first act **primary deviance** and the behavior that grows from an accepted label **secondary deviance**. Erving Goffman’s word for the discrediting mark a label leaves is **stigma**.",
      {key:"A label can become a self-fulfilling prophecy."}
     ],
     builder:[
      {ol:[
        "**Primary deviance**: a norm violation that doesn’t change the person’s self-image or relationships.",
        "**Reaction and labeling**: others, including authorities, publicly define the person as deviant.",
        "**Stigma and exclusion**: the label closes doors (jobs, friendships) and opens others (deviant groups).",
        "**Identity change**: the person comes to see themselves through the label.",
        "**Secondary deviance**: further deviance organized around the new identity."
      ]},
      "A label can become a **master status**, overriding every other identity: someone becomes “an ex-prisoner” before they are a parent, a cook or a neighbor.",
      "Goffman’s *Stigma* (1963) described how people manage spoiled identities: concealing (passing), disclosing selectively, or rejecting the label and organizing with others who share it.",
      "Labeling ideas influenced policies such as **diverting** young first-time offenders away from courts, sealing or expunging old records, and avoiding stigmatizing language (“a person with a conviction” rather than “a criminal”).",
      "Labels work outside crime too. In schools, teachers’ expectations can shape students’ progress: Robert Rosenthal and Lenore Jacobson’s *Pygmalion in the Classroom* (1968) reported such effects, though later studies found them to be smaller and less consistent than first claimed.",
      "Labels can also be resisted or reclaimed. Groups sometimes take a word once used as an insult and turn it into a source of pride and collective organization, as some disability rights and LGBTQ+ movements have done."
     ],
     pro:[
      "Howard Becker’s *Outsiders* (1963) put the case strongly: deviance is not a quality of the act but a consequence of others applying rules and sanctions. He also studied **moral entrepreneurs**, people who campaign to create and enforce new rules.",
      "**Critiques.** Labeling theory doesn’t explain why primary deviance happens. It can understate the harm done to victims and the choices offenders make. Evidence is mixed: some studies find formal labeling (arrest, conviction) increases later offending, while others find little effect; outcomes depend on context and on whether the label is accompanied by support or exclusion.",
      "John Braithwaite’s **reintegrative shaming** (1989) offered a refinement: shaming that condemns the act while reaccepting the person reduces reoffending, while stigmatizing shaming that casts the person out increases it. This idea underlies many restorative justice programs.",
      "Stigma research now extends far beyond crime, to mental illness, disability, HIV, poverty and unemployment, using Goffman’s framework.",
      "Testing labeling theory is difficult because the people who are formally labeled (arrested, convicted, excluded from school) may already differ from those who aren’t. Researchers therefore look for situations where labeling is partly a matter of chance, for example cases assigned to stricter or more lenient judges, and compare later outcomes. Results vary by country, offense and age, which is why the theory is now treated as one influence among several."
     ]
    },
    related:["deviance","theories-of-deviance","social-control","status-roles"],
    read:[{book:"soc", where:"Chapter 7, Section 7.2 “Theoretical Perspectives on Deviance and Crime” (Symbolic Interactionism)"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 7.2 Theoretical Perspectives on Deviance and Crime", url:"https://openstax.org/books/introduction-sociology-3e/pages/7-2-theoretical-perspectives-on-deviance-and-crime"}], checked:"2026-11"},

   {id:"social-control", title:"Social control and sanctions", aka:["sanctions","formal social control","informal social control","criminal justice system"], tags:["sociology","deviance"],
    summary:"How groups encourage conformity through rewards and punishments, from a frown to a prison sentence.",
    levels:{
     starter:[
      "Every group, from a family to a country, has ways of keeping people in line with its norms. Sociologists call this **social control**.",
      "The tools are **sanctions**: rewards for following norms (positive sanctions) and punishments for breaking them (negative sanctions). Some are **informal**, like a smile, a thank-you, a stare or gossip. Others are **formal**, written and official, like a promotion, a fine or a prison sentence.",
      "Most social control is informal. You probably don’t wait in line because of the law; you wait in line because others would glare at you if you didn’t. Over time we also **internalize** norms: we feel guilty or proud even when nobody is watching.",
      {key:"Rewards and punishments, informal and formal: four boxes that cover nearly every way groups shape behavior."}
     ],
     builder:[
      {table:[
        ["","Informal","Formal"],
        ["Positive","Thanks, praise, a pat on the back","A medal, a promotion, a scholarship"],
        ["Negative","An angry comment, being left out","A fine, a suspension, a prison sentence"]
      ]},
      "Formal social control is carried out by institutions with written rules: schools, employers, sports bodies, professional associations and the state. For crime, most countries have three linked parts: **policing**, **courts** and **corrections** (prisons, probation and community sentences), though their organization differs. The textbook describes the US system, where there is no single national police force and federal and state courts run in parallel.",
      "Informal and formal control work together. A workplace’s formal anti-harassment policy matters, but so do whether colleagues laugh at or challenge a sexist joke.",
      "The goal of social control is **social order**: predictable patterns that let people coordinate their lives. Sociologists also ask whose order is being kept, and whether controls are applied equally.",
      "Social control now operates online as well. Platform rules, content removal and account bans are formal sanctions written in terms of service; likes, ratings, public criticism and “pile-ons” are informal ones. The same four-box framework still applies, though online sanctions can reach far more people and last longer than a frown in a street."
     ],
     pro:[
      "Michel Foucault’s *Discipline and Punish* (1975) argued that modern societies shifted from public, bodily punishment toward **surveillance** and self-discipline, using the image of the panopticon, a prison where inmates can always be watched and so learn to watch themselves. Researchers apply the idea to workplaces, schools and digital platforms.",
      "Research on **procedural justice** (Tom Tyler and others) finds that people comply with laws more when they see authorities as fair and respectful, not only when penalties are severe.",
      "Studies of deterrence generally find that the **certainty** of being caught matters more than the severity of punishment, though measuring this is hard.",
      "Social control can also be **informal but organized**: community justice, religious courts or customary law in many societies operate alongside state law. Comparing them helps separate the functions of social control from the particular forms one country uses.",
      "Durkheim, in *The Division of Labor in Society* (1893), linked types of law to types of solidarity. Small, similar communities tend toward **repressive** law that punishes to express shared outrage; complex societies with a detailed division of labor rely more on **restitutive** law that aims to restore relationships and repair harm, as in contract and civil law.",
      "**Restorative justice** programs, used in many countries, bring together offenders, victims and communities to repair harm. They draw on informal control and the idea of reintegration rather than exclusion."
     ]
    },
    related:["deviance","labeling-theory","norms","theories-of-deviance"],
    read:[{book:"soc", where:"Chapter 7, Section 7.1 “Deviance and Control” and Section 7.3 “Crime and the Law”"}],
    sources:[{t:"Introductory Sociology 3e (LibreTexts mirror): Deviance and Control", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/07%3A_Deviance_Crime_and_Social_Control/7.02%3A_Deviance_and_Control"},{t:"Introductory Sociology 3e (LibreTexts mirror): Crime and the Law", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/07%3A_Deviance_Crime_and_Social_Control/7.04%3A_Crime_and_the_Law"}], checked:"2026-11"},

   {id:"crime-statistics", title:"Reading crime statistics", aka:["dark figure of crime","victimization survey","police recorded crime","crime rate"], tags:["sociology","deviance","data"],
    summary:"What crime figures measure, why recorded crime differs from crime that happens, and how to compare fairly.",
    levels:{
     starter:[
      "Crime figures look simple but measure something specific. Most come from one of two sources:",
      {list:[
        "**Police-recorded crime**: offenses reported to or found by the police and written down.",
        "**Victim surveys**: large samples of people asked what happened to them, whether or not they told the police."
      ]},
      "Many crimes are never reported: victims may be afraid, ashamed, distrustful, or think it’s not worth it. The unrecorded part is called the **dark figure of crime**.",
      "Also check whether a number is a **count** or a **rate**. A big city will always have more burglaries than a village. A rate, such as burglaries per 100,000 people, lets you compare.",
      {key:"Before you trust a crime number, ask: who counted, how, and per how many people?"}
     ],
     builder:[
      {table:[
        ["Source","Strengths","Blind spots"],
        ["Police-recorded crime","Covers serious crimes like homicide; local detail","Misses unreported crime; changes when recording rules or police activity change"],
        ["Victimization surveys","Capture unreported crime; good for long-term trends","Usually miss people not living in households, businesses, and crimes with no individual victim"]
      ]},
      "Examples: the United States uses the FBI’s Uniform Crime Reporting program (now collected through the National Incident-Based Reporting System) alongside the National Crime Victimization Survey. England and Wales use police-recorded crime alongside the Crime Survey for England and Wales.",
      "The UK Office for National Statistics explains why the two can move in different directions. After a 2014 inspection found many reported crimes weren’t being recorded, police improved their recording, which is thought to account for much of a later rise in recorded sexual offenses and less serious violence, while the survey didn’t show the same rise.",
      {ex:"Rate = count ÷ population × 100,000.\n1,800 burglaries ÷ 240,000 people × 100,000 = 750 per 100,000.", label:"Worked example"},
      "Comparing countries is especially hard: legal definitions, recording rules and willingness to report all differ.",
      "A quick checklist for any crime figure:",
      {ol:["Which source: police records, a victim survey, or court data?","Is it a count or a rate, and per how many people?","What period does it cover, and is one year being compared with another unusual year?","Did definitions, laws or recording rules change?","Does another source tell the same story?"]}
     ],
     pro:[
      "Things that change recorded crime without changing real crime: new offenses being created, changes in counting rules, easier reporting (online forms), targeted policing (more patrols find more drug offenses), and campaigns that encourage reporting of under-reported crimes such as domestic abuse. A rise in recorded domestic abuse can be good news if it reflects greater trust in reporting.",
      "Arrest and conviction data measure the actions of the justice system as much as offending. Conflict theorists stress that differences in policing intensity between neighborhoods and groups can produce differences in recorded offending.",
      "Survey data have their own limits: sampling error, memory errors, and reluctance to disclose sensitive crimes in an interview. Statisticians therefore treat the two sources as complementary.",
      "Public perception of crime often diverges from both: the textbook notes that US crime rates fell from the early 1990s while many people believed crime was rising, a gap often linked to media coverage.",
      "Choose the right denominator. Residential burglary per 1,000 households, vehicle theft per 1,000 vehicles, or offenses in a city center that receives many daily visitors may all need something other than resident population. Small numbers also fluctuate: a town with two homicides one year and four the next has “doubled” its homicides, but that change may be chance. Analysts often use several years together or confidence intervals for surveys."
     ]
    },
    related:["deviance","social-control","correlation-causation","secondary-data"],
    read:[{book:"soc", where:"Chapter 7, Section 7.3 “Crime and the Law” (Crime Statistics)"}],
    sources:[{t:"ONS: Why do the two data sources show differing trends?", url:"https://www.ons.gov.uk/peoplepopulationandcommunity/crimeandjustice/methodologies/methodologicalnotewhydothetwodatasourcesshowdifferingtrends"},{t:"Introductory Sociology 3e (LibreTexts mirror): Crime and the Law", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/07%3A_Deviance_Crime_and_Social_Control/7.04%3A_Crime_and_the_Law"}], checked:"2026-11"},

   {id:"social-stratification", title:"Social stratification", aka:["stratification","inequality","Davis–Moore hypothesis","class, status and party"], tags:["sociology","inequality"],
    summary:"How societies rank people into layers, and the main theories of why they do.",
    levels:{
     starter:[
      "Social stratification is a society’s ranking of people into layers, based on things like wealth, income, education, occupation, family background and power. The word comes from geology: rock laid down in strata.",
      "Stratification belongs to **society**, not to individuals. A child is born into a layer before doing anything at all. Layers tend to last across generations, every society has some form of them, and each society has beliefs that make its ranking seem fair.",
      "Two key resources are **income** (money coming in, like water from a tap) and **wealth** (what you own minus what you owe, like the water already in the bath).",
      {key:"Stratification is about unequal access to resources and opportunities, organized by society."},
      "Sociologists often use Weber’s phrase **life chances** for what stratification shapes: the odds of good health, education, safety and a long life."
     ],
     builder:[
      {table:[
        ["Theory","Claim","Main critique"],
        ["Davis–Moore (1945)","Unequal rewards attract talented people to important roles","Tumin (1953): importance is hard to measure; stratification blocks talent. Later critics: ignores race and gender"],
        ["Marx","Classes are defined by ownership of the means of production; owners exploit workers","Doesn’t capture a large middle class; Marxist states had their own hierarchies"],
        ["Weber","Three separate dimensions: class (economic), status (honor), party (power)","More descriptive than explanatory; harder to test as one theory"],
        ["Symbolic interactionism","Class shows in everyday encounters and status symbols","Micro focus; says less about structures"]
      ]},
      "Weber’s view, from *Economy and Society* (published 1922, after his death), is why most researchers measure position with several indicators: income, wealth, education and occupation together. It also explains **status inconsistency**, such as a respected religious leader with little money.",
      "Systems of stratification differ in openness, from closed **caste** systems to more open **class** systems (see {{class-caste}}). Movement between layers is **social mobility** (see {{social-mobility}}).",
      "Stratification also shapes health. The World Health Organization’s Commission on Social Determinants of Health (2008) described a **social gradient**: health tends to improve step by step at each level of the social ladder, not only between the poorest and everyone else. That pattern is one of the strongest pieces of evidence that position in a stratification system has real effects on bodies and lives."
     ],
     pro:[
      "Modern class schemes include the European Socio-economic Classification (based on employment relations) and Erik Olin Wright’s neo-Marxist scheme (ownership, authority and expertise). Pierre Bourdieu added **cultural capital** (knowledge, tastes and credentials) and **social capital** (networks) to economic capital, explaining how advantage passes between generations without obvious money transfers.",
      "Functionalist and conflict views can be partly reconciled: some inequality may motivate effort, while large and inherited inequality blocks opportunity. Empirical questions (how much inequality, of what kind, with what effects) are tested with data on mobility, health and wellbeing.",
      "Thorstein Veblen’s **conspicuous consumption** (1899) remains useful for status display, now including social media.",
      {warn:"Avoid treating stratification as a single ladder. Gender, race and ethnicity, caste, migration status, disability and region each create their own hierarchies, and they intersect."},
      "Measuring a person’s position usually means combining indicators: occupation, education, income and wealth. Each choice matters. Occupation-based schemes compare well across countries but miss wealth; income measures are sensitive to temporary changes; wealth data are scarce and often miss the very top. Researchers therefore test whether conclusions hold under more than one measure, and look at households as well as individuals, since resources are often shared.",
      "Comparative research also asks how much stratification varies with policy: taxes, transfers, public services and labor-market institutions all change how unequal final living standards are."
     ]
    },
    related:["class-caste","social-mobility","measuring-inequality","global-stratification","karl-marx","max-weber"],
    read:[{book:"soc", where:"Chapter 9, Section 9.1 “What Is Social Stratification?” and Section 9.4 “Theoretical Perspectives on Social Stratification”"}],
    sources:[{t:"Introductory Sociology 3e (LibreTexts mirror): Theoretical Perspectives on Social Stratification", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/09%3A_Social_Stratification_in_the_United_States/9.05%3A_Theoretical_Perspectives_on_Social_Stratification"},{t:"OECD (2018): Inequalities in household wealth across OECD countries", url:"https://www.oecd.org/en/publications/inequalities-in-household-wealth-across-oecd-countries_7e1bf673-en.html"}], checked:"2026-11"},

   {id:"class-caste", title:"Caste, class and meritocracy", aka:["caste system","class system","meritocracy","social class","status consistency"], tags:["sociology","inequality"],
    summary:"Closed and open stratification systems, social class, and why meritocracy is an ideal rather than a reality.",
    levels:{
     starter:[
      "Stratification systems differ mainly in how **open** they are.",
      {list:[
        "A **caste system** is closed. You are born into a group, usually marry within it, often inherit its occupation, and stay there for life.",
        "A **class system** is open, at least in principle. Your position depends partly on birth and partly on what you achieve, and you can move.",
        "A **meritocracy** would be a system where position depends only on effort and talent. It’s an ideal: no real society works purely that way."
      ]},
      "Think of a ladder (class) versus a set of sealed boxes stacked on top of each other (caste).",
      {key:"Most real societies are class systems with some caste-like features, and none are pure meritocracies."},
      "Even in open systems, where you start still makes a big difference to where you end up."
     ],
     builder:[
      "India historically had a rigid caste system. Its Constitution abolished “untouchability” in 1950, but the textbook notes that caste remains embedded in society, especially in rural areas. Other caste-like systems include apartheid South Africa’s legal racial categories and the hereditary outcaste status in feudal Japan, whose descendants have faced discrimination long after it was abolished.",
      "**Social class** groups people with similar income, wealth, education and occupation. Labels and boundaries vary by country; the textbook uses upper, middle and lower classes, with subdivisions. Classes tend to share **class traits** (markers): tastes, speech and habits.",
      "**Status consistency** is how evenly a person ranks across those factors. A migrant doctor driving a taxi has low status consistency; so does a wealthy business owner who left school early.",
      "The word **meritocracy** was popularized by, and is usually credited to, Michael Young’s 1958 satire *The Rise of the Meritocracy*, though Alan Fox used it in 1956. Young’s book warned that a society convinced its rankings were deserved might treat those at the bottom harshly.",
      "Class categories are not fixed. In Britain, a large online survey run with the BBC led sociologists in 2013 to propose seven classes, from an “elite” to a “precariat”, using economic, social and cultural resources together. Other countries have developed their own schemes, reflecting their own labor markets and histories."
     ],
     pro:[
      "Caste-based discrimination is studied as discrimination based on **work and descent**, a framing used in UN human rights work, and it affects communities in South Asia and in diasporas. Debates continue over how caste should be covered by anti-discrimination law in countries with South Asian communities.",
      "Class systems contain ascribed elements: inherited wealth, citizenship, and the cultural and social capital families pass on. Sociologists debate whether credentials and test scores, often presented as merit, partly reproduce class advantage (Bourdieu’s argument) or open real paths for mobility; evidence supports some of each depending on the country and institution.",
      "Status inconsistency has been linked in research to political dissatisfaction and to support for social change, though findings vary.",
      {tip:"When a society calls itself meritocratic, look at the evidence on intergenerational mobility before accepting the claim."},
      "Caste and class interact. In India, research finds that caste still correlates with occupation, education and wealth, while constitutional reservations (quotas) for Scheduled Castes and Scheduled Tribes in education, public employment and legislatures have widened access for many. How well such policies work, and for whom, is a major research and political question in India.",
      "Similar debates surround affirmative action and quotas for other groups in other countries."
     ]
    },
    related:["social-stratification","social-mobility","race-ethnicity"],
    read:[{book:"soc", where:"Chapter 9, Section 9.1 “What Is Social Stratification?” and Section 9.2 “Social Stratification and Mobility in the United States”"}],
    sources:[{t:"Introductory Sociology 3e (LibreTexts mirror): What Is Social Stratification?", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/09%3A_Social_Stratification_in_the_United_States/9.02%3A_What_Is_Social_Stratification"}], checked:"2026-11"},

   {id:"social-mobility", title:"Social mobility", aka:["upward mobility","downward mobility","intergenerational mobility","intragenerational mobility","structural mobility"], tags:["sociology","inequality"],
    summary:"Movement up or down a stratification system, between generations, within a life, and through changes in society itself.",
    levels:{
     starter:[
      "Social mobility is movement between positions in society. It can be **upward** (a better position) or **downward**.",
      {list:[
        "**Intergenerational**: comparing parents and children. A farmer’s daughter becomes an accountant.",
        "**Intragenerational**: within one person’s life. A salesclerk becomes a manager, or a manager loses her job and takes lower-paid work.",
        "**Structural**: whole groups move because society changes. When factories open, millions move from farm work to industrial work."
      ]},
      "A family story of moving up is real, but it doesn’t tell you how common that was. Mobility is measured across whole populations.",
      {key:"Ask whether people moved because they climbed, or because the ladder itself changed."},
      "Mobility matters because it tells us whether a society’s inequalities are passed down automatically, or whether people from any background have a real chance to change their position."
     ],
     builder:[
      "Researchers distinguish **absolute** mobility (how many people end up better off than their parents, which rises when the economy grows) from **relative** mobility (whether children from poor and rich families have similar chances of reaching any given position). A country can have high absolute mobility through growth while relative chances stay unequal.",
      "The OECD’s 2018 report *A Broken Social Elevator? How to Promote Social Mobility* found that mobility from parents to children is low across earnings, education, occupation and health in many countries, with **sticky floors** at the bottom and **sticky ceilings** at the top.",
      "Across countries, higher income inequality tends to go with lower intergenerational mobility. The pattern is nicknamed the **Great Gatsby curve**. It is a correlation, so it doesn’t show by itself which causes which.",
      "Structural mobility examples: rapid industrialization in South Korea and China moved huge numbers of people out of farming; deindustrialization in parts of Europe and North America moved some towns down together.",
      "Mobility can also be **horizontal**: changing jobs or places without changing rank, such as moving from one clerical job to another, or migrating to a new country while keeping a similar occupation.",
      "Mobility can be measured for occupation, education, income or wealth, and the answers differ."
     ],
     pro:[
      "Intergenerational mobility is often measured by the **intergenerational earnings elasticity** (how much of a parent’s income advantage, in percentage terms, carries to the child) or by **rank–rank** correlations and transition matrices (the chance that a child born in the bottom fifth reaches the top fifth). Each measure has strengths and data demands; long-run administrative data have transformed the field.",
      "Educational mobility has risen in many countries as schooling expanded, yet the **value** of credentials can fall as they become common (credential inflation), so occupational and income mobility may not follow.",
      "Mobility differs by gender, race, migration status and region; national averages can hide very different chances within a country.",
      {warn:"Be careful with “rags to riches” examples in media: they are newsworthy because they are rare."},
      "Policies studied for their effects on mobility include early childhood education, school funding and admissions rules, access to higher education, housing and neighborhood policies, and taxes on inheritance. Findings differ between countries and are debated, partly because effects take a generation to appear.",
      "Fear of downward mobility, for oneself or one’s children, is also studied as a driver of political attitudes and of intensive investment in children’s education.",
      "Mobility studies of women were long neglected because early research classified families by the father’s occupation only."
     ]
    },
    related:["social-stratification","class-caste","measuring-inequality"],
    read:[{book:"soc", where:"Chapter 9, Section 9.2 “Social Stratification and Mobility in the United States” (Social Mobility)"}],
    sources:[{t:"OECD (2018): A Broken Social Elevator? How to Promote Social Mobility", url:"https://www.oecd.org/en/publications/broken-elevator-how-to-promote-social-mobility_9789264301085-en.html"},{t:"Introductory Sociology 3e (LibreTexts mirror): Social Stratification and Mobility in the United States", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/09%3A_Social_Stratification_in_the_United_States/9.03%3A_Social_Stratification_and_Mobility_in_the_United_States"}], checked:"2026-11"},

   {id:"measuring-inequality", title:"Measuring inequality", aka:["Gini coefficient","Lorenz curve","income share","wealth share","poverty line"], tags:["sociology","inequality","data"],
    summary:"Income and wealth, the Gini coefficient, top shares, and absolute and relative poverty lines.",
    levels:{
     starter:[
      "To say a society is “very unequal”, you need a measurement. The most common ones are:",
      {list:[
        "**Shares**: what share of all income or wealth goes to the top 10% (or the bottom 50%).",
        "The **Gini coefficient**: a single number from 0 (everyone has exactly the same) to 1 (one person has everything). Sometimes shown from 0 to 100.",
        "**Poverty lines**: how many people fall below a set income."
      ]},
      "Always check whether a figure is about **income** (money coming in) or **wealth** (what people own, minus debts). Wealth is usually far more unequal.",
      {key:"Inequality numbers depend on what is measured (income or wealth), for whom (people or households), and when."},
      "Different measures can tell different stories, so good reports say exactly which one they used."
     ],
     builder:[
      "The **Lorenz curve** plots the cumulative share of income held by the poorest x% of people. With perfect equality it is a straight diagonal line; the more it sags below the line, the more unequal the society. The Gini coefficient is the area between the line of equality and the curve, divided by the whole area under the line of equality.",
      "An OECD study (2018) found that across the OECD countries it covered, the wealthiest 10% of households held on average **52%** of total household wealth, while the least wealthy 60% held a little over 12%, and wealth concentration was about **twice** the level of income inequality.",
      {table:[
        ["Poverty measure","Line","Example"],
        ["Absolute (extreme)","Fixed: $3.00 a day in 2021 PPP dollars (World Bank, from June 2025)","Global extreme poverty counts"],
        ["Relative","A share of the national median income","EU: below 60% of median; OECD often uses 50%"],
        ["Multidimensional","Several deprivations at once","Health, schooling and living standards together"]
      ]},
      "Different measures can rank countries differently, so researchers often report several.",
      {ex:"Five households earn 10, 10, 20, 20 and 40 (total 100).\nThe top fifth (one household) has 40 ÷ 100 = 40% of all income.\nThe bottom two-fifths (two households) have 20 ÷ 100 = 20%.\nSo the richest fifth has twice as much as the poorest two-fifths combined.",label:"Worked example: income shares"}
     ],
     pro:[
      "The Gini is most sensitive to changes in the middle of the distribution. The **Palma ratio** (the top 10%’s income share divided by the bottom 40%’s) focuses on the extremes, where most change in inequality tends to happen.",
      "Choices that change results: before or after taxes and transfers; per person or per household (with an **equivalence scale** adjusting for household size); survey data (which often miss the very richest) or tax data (which capture top incomes better).",
      "PPP conversions are revised when new price surveys come in. That is why the World Bank’s line moved from $1.90 (2011 prices) to $2.15 (2017 prices) to $3.00 (2021 prices): the updates reflect new price data and the poverty lines of the poorest countries, not simply inflation.",
      {warn:"Never compare a Gini for income with a Gini for wealth, or a household figure with a per-person figure, as if they measured the same thing."},
      "Relative poverty lines are usually based on **equivalized** household income: income adjusted for household size and composition, so a single adult and a family of five can be compared. Changing the equivalence scale, or the cut-off (50% or 60% of the median), changes who is counted as poor, which is why official definitions should always be quoted with the figure."
     ]
    },
    related:["social-stratification","global-stratification","social-mobility"],
    sources:[{t:"OECD (2018): Inequalities in household wealth across OECD countries", url:"https://www.oecd.org/en/publications/inequalities-in-household-wealth-across-oecd-countries_7e1bf673-en.html"},{t:"World Bank: June 2025 update to global poverty lines", url:"https://www.worldbank.org/en/news/factsheet/2025/06/05/june-2025-update-to-global-poverty-lines"}], checked:"2026-11"},
   {id:"global-stratification", title:"Global stratification and how it is measured", aka:["World Bank income groups","Human Development Index","HDI","international poverty line","Global North and South"], tags:["sociology","inequality","global"],
    summary:"Inequality between countries, the World Bank income groups, the HDI and the $3.00 international poverty line.",
    levels:{
     starter:[
      "Global stratification is inequality **between** countries, alongside inequality **within** them. For most people, the country they are born in shapes their life chances more than almost anything else: how long they live, whether they finish school, and how well their work is protected.",
      "Three common tools:",
      {list:[
        "**World Bank income groups**: low, lower-middle, upper-middle and high income, based on average income per person.",
        "The **Human Development Index (HDI)**: combines life expectancy, schooling and income.",
        "The **international poverty line**: $3.00 per person per day (in 2021 PPP dollars) since June 2025."
      ]},
      "Old labels like “Third World” come from the Cold War and are outdated; many researchers now say Global North and Global South, or use income groups.",
      {key:"Check the year of any classification. Thresholds and lines are updated."}
     ],
     builder:[
      {table:[
        ["World Bank group (FY2027, from 1 July 2026)","GNI per capita, Atlas method (2025 data)"],
        ["Low income","US$1,175 or less"],
        ["Lower-middle income","US$1,176 to 4,635"],
        ["Upper-middle income","US$4,636 to 14,375"],
        ["High income","Above US$14,375"]
      ]},
      "The World Bank updates the groups every 1 July using the previous year’s income. The textbook’s thresholds come from 2019 data, so they are out of date.",
      "UNDP’s HDI uses life expectancy at birth, expected and mean years of schooling, and GNI per capita (PPP). Its groups are very high (0.800 and above), high (0.700–0.799), medium (0.550–0.699) and low (below 0.550).",
      "The World Bank’s June 2025 update set the extreme poverty line at **$3.00** a day (2021 PPP), replacing $2.15 (2017 PPP), with higher lines of **$4.20** and **$8.30** for lower-middle and upper-middle-income countries. It estimated about **838 million** people lived in extreme poverty in 2022 using the new line. The World Bank’s *Poverty, Prosperity, and Planet Report 2026* (October 2026) put the number at about **811 million** in 2026, roughly one person in ten, and warned that without stronger growth the number could be higher in 2030 than it is today.",
      "The labels “Global North” and “Global South” are about economic and political position more than geography, and they hide great diversity: the “South” includes both very rich and very poor countries. Income groups are more precise but say nothing about how income is shared."
     ],
     pro:[
      "**Atlas method** GNI uses exchange rates smoothed over three years to reduce swings, while PPP-based figures adjust for price levels. The two can rank countries differently, so income groups (Atlas) and HDI (PPP income) are not directly interchangeable.",
      "The HDI is the **geometric mean** of three dimension indices, so a very low score on one dimension can’t be fully offset by a high score on another. UNDP also publishes an inequality-adjusted HDI, a gender development index and a multidimensional poverty index, which address some of the HDI’s blind spots.",
      "Limits shared by these measures: national averages hide inequality inside countries; unpaid work and environmental damage are largely invisible; data for fragile or conflict-affected countries are often older and less reliable.",
      "Between-country and within-country inequality can move in opposite directions: strong growth in large, populous countries can narrow gaps between countries even while inequality inside many countries rises. Global inequality researchers therefore look at the whole world’s distribution of individuals as well as at country averages.",
      "UNDP and the Oxford Poverty and Human Development Initiative publish a global **Multidimensional Poverty Index**, which counts overlapping deprivations in health, education and living standards at the household level. UNDP also experiments with a planetary pressures-adjusted HDI that accounts for carbon emissions and material use, reflecting debates about whether development measures should include environmental costs."
     ]
    },
    related:["measuring-inequality","theories-global-inequality","social-stratification","work-globalization"],
    read:[{book:"soc", where:"Chapter 10, Section 10.1 “Global Stratification and Classification” and Section 10.2 “Global Wealth and Poverty”"}],
    sources:[{t:"World Bank: More and better jobs key to putting poverty reduction back on track (26 October 2026)", url:"https://www.worldbank.org/en/news/press-release/2026/10/26/more-and-better-jobs-key-to-putting-poverty-reduction-back-on-track"},{t:"World Bank: Country and lending groups (current thresholds)", url:"https://datahelpdesk.worldbank.org/knowledgebase/articles/906519-world-bank-country-and-lending-groups"},{t:"World Bank: June 2025 update to global poverty lines", url:"https://www.worldbank.org/en/news/factsheet/2025/06/05/june-2025-update-to-global-poverty-lines"},{t:"UNDP Human Development Report 2025: Technical notes", url:"https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Technical_Notes.pdf"}], checked:"2026-11"},

   {id:"theories-global-inequality", title:"Theories of global inequality", aka:["modernization theory","dependency theory","world-systems theory","Rostow","Wallerstein","core and periphery"], tags:["sociology","global","theory"],
    summary:"Modernization, dependency and world-systems explanations of why some countries are richer, with their critiques.",
    levels:{
     starter:[
      "Why are some countries rich and others poor? Three classic theories give different answers.",
      {list:[
        "**Modernization theory**: poorer countries are at an earlier stage. With investment, industry, technology and new institutions they can follow the path richer countries took.",
        "**Dependency theory**: poorer countries were made poor. Colonialism and unequal trade set them up to send cheap raw materials to rich countries, and that pattern continues.",
        "**World-systems theory**: there is one world economy with a **core**, a **semi-periphery** and a **periphery**. Value flows toward the core, but countries can change position."
      ]},
      "Think of a race. Modernization says some runners started late. Dependency says some runners were tied together, with the rich ones pulling the others back. World-systems says the whole track is tilted.",
      {key:"Each theory points to different causes and different remedies, and many researchers combine them."}
     ],
     builder:[
      {table:[
        ["Theory","Key thinkers","Main critique"],
        ["Modernization","Walt Rostow, *The Stages of Economic Growth* (1960)","Ethnocentric; assumes one path from equal starting points; ignores colonial history"],
        ["Dependency","Raúl Prebisch, Andre Gunder Frank, Fernando Henrique Cardoso (1950s–60s)","Can’t easily explain countries that grew rapidly through world trade (South Korea, Taiwan, China)"],
        ["World-systems","Immanuel Wallerstein (from 1974)","So focused on the world economy that culture, politics and agency fade; positions are hard to define precisely"]
      ]},
      "Rostow’s five stages: traditional society, preconditions for take-off, take-off, drive to maturity, and the age of high mass consumption.",
      "Dependency theory described how former colonies often specialized in exporting a few raw materials whose prices fell relative to manufactured imports. Frank called the result “the development of underdevelopment”.",
      "World-systems theory treats the semi-periphery as both exploited and exploiting, and expects movement: countries can rise or decline.",
      "Applying the theories to one case shows their differences. Take a country that exports mainly raw coffee beans. Modernization asks what investment and institutions would let it industrialize and process its own coffee. Dependency asks how colonial history and trade rules locked it into exporting a cheap raw crop. World-systems asks where in the global chain the profits from a cup of coffee are captured, and whether the country can move up that chain."
     ],
     pro:[
      "The textbook also uses a **symbolic interactionist** lens on global inequality through Leslie Chang’s *Factory Girls* (2008), which follows young migrant women working in factories in Dongguan, China, showing how people experience global production in daily life.",
      "Later work moved beyond the three classics: the **developmental state** literature studied how governments in East Asia directed industrialization; **institutional** approaches stress property rights, governance and state capacity; **global value chain** research traces where value is captured along a product’s journey; and **post-development** critics question whether “development” as defined by rich countries is the right goal at all.",
      "Each theory has a policy echo: modernization fed aid and investment programs; dependency ideas (and Prebisch’s structuralism before them) fed import-substituting industrialization in Latin America in the mid-20th century, with mixed results; world-systems and value-chain thinking inform debates on trade rules, debt and corporate responsibility.",
      {tip:"For any country, test each theory against its actual history: colonial past, trade structure, state policies and position in production chains."},
      "Empirical tests of all three theories are hard because countries differ in so many ways at once. Researchers use comparative historical case studies, cross-national statistics and trade data, and increasingly firm-level supply-chain data. Most now accept that internal factors (institutions, policies, conflict) and external ones (colonial legacies, trade, finance) both matter."
     ]
    },
    related:["global-stratification","conflict-theory","work-globalization"],
    read:[{book:"soc", where:"Chapter 10, Section 10.3 “Theoretical Perspectives on Global Stratification” and Section 10.1 (world-systems approach)"}],
    sources:[{t:"Introductory Sociology 3e (LibreTexts mirror): Theoretical Perspectives on Global Stratification", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/10%3A_Global_Inequality/10.04%3A_Theoretical_Perspectives_on_Global_Stratification"},{t:"Introductory Sociology 3e (LibreTexts mirror): Global Stratification and Classification", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/10%3A_Global_Inequality/10.02%3A_Global_Stratification_and_Classification"}], checked:"2026-11"},

   {id:"race-ethnicity", title:"Race and ethnicity", aka:["social construction of race","minority group","dominant group","ethnic group"], tags:["sociology","race","ethnicity"],
    summary:"Why race is a social construction with real effects, how ethnicity differs, and what “minority group” means in sociology.",
    levels:{
     starter:[
      "**Race** is a way of grouping people, usually by visible features such as skin color, that societies create and give meaning to. Biologists and sociologists agree that racial categories don’t match how human genetic variation actually works: humans share about 99.9% of their DNA, and traits change gradually across geography.",
      "But race is still **real in its effects**. Being classified into a racial group has shaped where people could live, work or vote, and still affects treatment and health.",
      "**Ethnicity** is about shared culture: language, religion, customs, ancestry and history. Everyone has an ethnicity.",
      "In sociology, a **minority group** is a group with less power, not necessarily fewer people.",
      {key:"Race: socially constructed, socially real. Ethnicity: shared culture. Minority: less power."}
     ],
     builder:[
      "The American Association of Biological Anthropologists’ 2019 statement says race does not provide an accurate representation of human biological variation, and also that race is real, as is racism, and both have real biological consequences. The US National Human Genome Research Institute describes race as a social construct and notes more genetic variation within self-identified racial groups than between them.",
      "Countries draw racial and ethnic categories differently. Brazil’s census uses color categories (*branca*, *preta*, *parda*, *amarela*, *indígena*); the UK census asks about ethnic group; the US census has changed its race categories many times since 1790.",
      "Louis Wirth (1945) defined a minority group as one singled out for differential and unequal treatment because of physical or cultural characteristics. Wagley and Harris (1958) listed five characteristics: unequal treatment, distinguishing traits, involuntary membership, awareness of subordination and a high rate of in-group marriage.",
      "The **dominant group** holds more power and privilege. Under apartheid, Black South Africans were the majority in numbers but a minority group in power.",
      "Indigenous peoples are a further important category. The UN Declaration on the Rights of Indigenous Peoples (2007) stresses self-identification and collective rights, and many Indigenous groups describe themselves as nations or peoples rather than as ethnic minorities."
     ],
     pro:[
      "Social construction operates through **racialization**: the process by which groups come to be seen in racial terms. Groups have been racialized and de-racialized over time; for example, some European immigrant groups in the United States were once treated as racially distinct and later absorbed into the category “white”.",
      "Population genetics does find ancestry-related patterns, which matter in medicine for some conditions. The scientific consensus is that these patterns are continuous and don’t correspond to the social categories used in censuses, so race is a poor proxy for genetic ancestry.",
      "Ethnicity can be **symbolic** (Herbert Gans’s term for occasional, voluntary displays of heritage) or central to daily life, and identities can be **situational**, shifting with context.",
      {tip:"Use the specific names people use for themselves, and check current style guidance such as the APA’s bias-free language guidelines. Capitalization and preferred terms are still evolving."},
      "Measurement choices matter. Censuses may use **self-identification** (Brazil’s census uses self-declared color or race) or, in some surveys, observer classification, and the two can differ. Since 2000 the US census has let people choose more than one race, and the 2001 census in England and Wales introduced “Mixed” categories, reflecting growing recognition of multiple identities. Changes in categories mean that apparent population changes over time can partly reflect changes in how people are counted."
     ]
    },
    related:["prejudice-discrimination","intergroup-relations","w-e-b-du-bois","social-construction-of-reality"],
    read:[{book:"soc", where:"Chapter 11, Section 11.1 “Racial, Ethnic, and Minority Groups”"}],
    sources:[{t:"AABA Statement on Race and Racism (2019)", url:"https://bioanth.org/about/aaba-statement-on-race-racism/"},{t:"NHGRI Talking Glossary: Race", url:"https://www.genome.gov/genetics-glossary/race"},{t:"Introductory Sociology 3e (LibreTexts mirror): Racial, Ethnic, and Minority Groups", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/11%3A_Race_and_Ethnicity/11.02%3A_Racial_Ethnic_and_Minority_Groups"}], checked:"2026-11"},

   {id:"prejudice-discrimination", title:"Prejudice, discrimination and racism", aka:["stereotype","implicit bias","institutional racism","systemic racism","colorism"], tags:["sociology","race","ethnicity"],
    summary:"Beliefs, attitudes, actions and systems: four different things that are often confused.",
    levels:{
     starter:[
      {list:[
        "A **stereotype** is an oversimplified belief about a group (“they’re all lazy”, or even “they’re all good at math”).",
        "**Prejudice** is an attitude or feeling about a group, often formed before any real experience: literally, pre-judging.",
        "**Discrimination** is an action: treating people unequally because of their group.",
        "**Racism** combines prejudice and discrimination with the belief that some races are superior, and uses it to justify inequality."
      ]},
      "Racism can be **individual** (one person’s actions) or **institutional** (rules and routines that disadvantage a group, even when no one means them to).",
      {key:"Belief, attitude, action, system. Each needs a different fix."},
      "Each one can exist without the others: a person can hold a stereotype without disliking anyone, or follow an unfair rule without holding any prejudice."
     ],
     builder:[
      "Prejudice and discrimination don’t always go together. A prejudiced person may not act on it, and someone with no personal prejudice can discriminate by applying an unfair rule.",
      "**Implicit bias** is linking stereotypes to groups without conscious awareness, which can lead to unfair actions. **Colorism** is prejudice based on skin tone, often within one group.",
      "**Institutional racism** was named by Stokely Carmichael and Charles Hamilton in *Black Power* (1967). The textbook also calls it systemic or structural racism. Examples include US **redlining** (refusing mortgages in neighborhoods where minority families lived) and apartheid laws on residence and work.",
      "Researchers measure discrimination with **field experiments**: matched applications that differ only in a name signaling ethnicity. Such studies in many countries have found unequal callback rates for jobs and housing.",
      "Gordon Allport’s **contact hypothesis** (1954) holds that contact between groups reduces prejudice when they have equal status, common goals, cooperation and institutional support.",
      "International law addresses discrimination too. The UN’s International Convention on the Elimination of All Forms of Racial Discrimination (1965) commits states to prohibit racial discrimination and covers distinctions based on race, color, descent, or national or ethnic origin.",
      "Laws alone don’t end discrimination, but they change what is acceptable and give people a way to challenge it."
     ],
     pro:[
      "Robert Merton (1949) showed that prejudice and discrimination can combine in four ways: an unprejudiced non-discriminator, an unprejudiced discriminator (who goes along with others), a prejudiced non-discriminator (held back by law or norms) and a prejudiced discriminator. The typology shows why changing laws and norms can reduce discrimination even before attitudes change.",
      "Measuring implicit bias with reaction-time tests is debated: such tests reveal associations at the group level, but how well individual scores predict behavior is contested. Field experiments, by contrast, measure behavior directly.",
      "Institutional racism is identified by examining **processes and outcomes**: who is stopped, hired, lent to or admitted, and through which rules. Disparities alone don’t prove discrimination, so researchers try to rule out other explanations, but they also study how apparently neutral factors (such as neighborhood, past convictions or inherited wealth) can carry past discrimination forward.",
      "**Antiracism**, in the textbook’s description, focuses on actions and policies that change these processes.",
      "Researchers also study everyday forms of bias, sometimes called **microaggressions**: brief, often unintended slights or assumptions (such as repeatedly asking someone born locally where they are “really” from). Debate continues about how to define and measure them, but studies link frequent experiences of discrimination to stress and poorer health."
     ]
    },
    related:["race-ethnicity","intergroup-relations","w-e-b-du-bois"],
    read:[{book:"soc", where:"Chapter 11, Section 11.3 “Prejudice, Discrimination, and Racism”"}],
    sources:[{t:"Introductory Sociology 3e (LibreTexts mirror): Prejudice, Discrimination, and Racism", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/11%3A_Race_and_Ethnicity/11.04%3A_Prejudice_Discrimination_and_Racism"},{t:"OpenStax Introduction to Sociology 3e, Chapter 11 summary", url:"https://openstax.org/books/introduction-sociology-3e/pages/11-section-summary"}], checked:"2026-11"},

   {id:"intergroup-relations", title:"Intergroup relations", aka:["pluralism","assimilation","amalgamation","segregation","expulsion","genocide"], tags:["sociology","race","ethnicity"],
    summary:"The range of ways groups relate within a society, from pluralism to genocide, with examples from several regions.",
    levels:{
     starter:[
      "When different groups share a society, their relationships can take many forms:",
      {list:[
        "**Pluralism**: groups keep their own identities with equal standing (a salad bowl).",
        "**Amalgamation**: groups blend into a new shared group (a melting pot).",
        "**Assimilation**: a minority group takes on the dominant culture and loses its own. It can be chosen or forced.",
        "**Segregation**: groups are kept physically apart, by law or in practice.",
        "**Expulsion**: a group is forced to leave.",
        "**Genocide**: the deliberate attempt to destroy a group."
      ]},
      {key:"These are patterns, not stages. Real societies often show several at once."},
      "Thinking of them as a range helps you compare very different situations around the world, from language policy in a multilingual country to the most extreme crimes in history."
     ],
     builder:[
      {table:[
        ["Pattern","Examples"],
        ["Pluralism","Switzerland’s four national languages; Singapore’s four official languages"],
        ["Amalgamation","Ideas of *mestizaje* (mixing) in national identity in parts of Latin America"],
        ["Assimilation (forced)","Canada’s residential schools; Australia’s Stolen Generations"],
        ["Segregation (de jure)","Apartheid South Africa, 1948–1994; US segregation laws until the 1950s–60s"],
        ["Expulsion","The Trail of Tears (1830s); the expulsion of Asians from Uganda (1972)"],
        ["Genocide","The Holocaust; the 1994 genocide against the Tutsi in Rwanda; Srebrenica (1995)"]
      ]},
      "**De jure** segregation is required by law; **de facto** segregation happens without laws, through housing markets, income and choices shaped by history. Residential segregation is found in cities on every continent.",
      "Assimilation looks very different when chosen (a migrant family adopting a new language over generations) and when forced (children removed from families and forbidden their language). Canada’s Truth and Reconciliation Commission described its residential school system as cultural genocide.",
      "Several patterns can exist in one country at the same time: official pluralism in language policy, voluntary assimilation among some migrant families, and de facto segregation in housing, for example. Groups may also want different things: some seek recognition as distinct peoples, others full integration.",
      "Researchers also study how groups recover after conflict, through truth commissions, reparations, education and power-sharing arrangements."
     ],
     pro:[
      "Classic US assimilation theory (Robert Park’s race relations cycle in the 1920s) predicted a one-way path from contact to assimilation. Later research proposed **segmented assimilation** (Alejandro Portes and Min Zhou): children of migrants may assimilate upward, downward, or keep strong ethnic ties as a resource, depending on context.",
      "**Multiculturalism** policies (Canada adopted an official policy in 1971) aim at a form of pluralism; debates continue in many countries about how to balance shared civic identity and group recognition. Sociology describes these approaches and their effects; which is best is a political question.",
      "The legal definition of genocide in the 1948 UN Genocide Convention requires intent to destroy, in whole or in part, a national, ethnical, racial or religious group. Whether particular events meet that definition is decided by courts and debated by historians.",
      {warn:"Use care and accuracy with these examples. Survivors and descendants are part of today’s societies, and terms such as genocide have specific legal meanings."},
      "Migration research shows that how newcomers are received (government policy, labor markets, and the existing ethnic community) strongly shapes which pattern emerges, more than the newcomers’ own preferences alone.",
      "Pluralist arrangements can include federalism, protected language rights or guaranteed representation for groups; each brings its own debates."
     ]
    },
    related:["race-ethnicity","prejudice-discrimination","w-e-b-du-bois"],
    read:[{book:"soc", where:"Chapter 11, Section 11.4 “Intergroup Relationships”"}],
    sources:[{t:"Introductory Sociology 3e (LibreTexts mirror): Intergroup Relationships", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/11%3A_Race_and_Ethnicity/11.05%3A_Intergroup_Relationships"}], checked:"2026-11"},

   {id:"sex-gender", title:"Sex, gender and gender identity", aka:["gender roles","gender identity","gender expression","intersex","transgender","doing gender"], tags:["sociology","gender"],
    summary:"The difference between sex and gender, gender identity and expression, and how gender is learned and done.",
    levels:{
     starter:[
      "**Sex** refers to bodies: chromosomes, hormones and anatomy. **Gender** refers to the roles, behaviors and expectations a society links to being a woman or a man.",
      "The World Health Organization describes gender as the characteristics of women, men, girls and boys that are socially constructed, and notes that gender varies from society to society and can change over time.",
      {list:[
        "**Gender identity**: a person’s deeply held sense of their own gender.",
        "**Gender expression**: how someone presents gender outwardly.",
        "**Cisgender**: gender identity matches the sex assigned at birth. **Transgender**: it differs. **Nonbinary**: not exclusively woman or man.",
        "**Intersex**: born with sex characteristics that don’t fit typical definitions of female or male."
      ]},
      {key:"Bodies, identities, expression and attraction are separate dimensions."}
     ],
     builder:[
      "**Gender roles** vary: George Murdock’s cross-cultural survey (1954) found every society divided some work by gender, but which tasks went to whom varied. Some societies recognize more than two genders, such as *fa’afafine* in Samoa, and courts in Nepal (2007) and India (2014) recognized a legal third gender.",
      "**Gender socialization** happens through family, school, peers and media: toys, chores, praise, teasing and images.",
      "**Doing gender** (Candace West and Don Zimmerman, 1987) means gender is an ongoing accomplishment in interaction. People know they will be held **accountable** to gender expectations, which is why the same behavior can be praised in one person and criticized in another.",
      "The textbook notes that in 2019 the WHO renamed “gender identity disorder” as “gender incongruence” and moved it out of the mental disorders category to sexual health (in ICD-11), and that not all transgender people experience gender dysphoria.",
      "Gender expectations change. In many countries fathers now do far more hands-on childcare than their grandfathers did, women have entered occupations once closed to them, and laws that once barred married women from some jobs have been repealed. These shifts show gender roles responding to economic change, education, law and social movements.",
      "Researchers also study how gender shapes **interaction**: who speaks and is interrupted in meetings, who is asked to take notes, whose expertise is assumed."
     ],
     pro:[
      "Judith Butler’s *Gender Trouble* (1990) described gender as **performative**: identities are produced through repeated acts rather than expressing a fixed inner essence. West and Zimmerman’s interactionist account and Butler’s philosophical one overlap but come from different traditions.",
      "R. W. Connell’s concept of **hegemonic masculinity** describes the culturally dominant form of masculinity in a setting and how it ranks other masculinities and femininities below it.",
      "Terminology and legal recognition vary and change quickly. Good practice in research and writing: ask people how they identify; use the terms they use; avoid assuming identity from appearance; and keep gender identity, expression and sexual orientation distinct.",
      {warn:"Public debates on gender policy involve both evidence and values. Sociology can describe social patterns and test claims, but it can’t by itself settle questions of what laws should be."},
      "Sociologists distinguish **gender as structure** from gender as identity or interaction. Barbara Risman, for example, describes gender as a social structure operating at three levels: individual (identities, dispositions), interactional (expectations in encounters) and institutional (rules, laws, organizations). Change at one level doesn’t automatically produce change at the others, which helps explain why some inequalities persist after laws change.",
      "Research on gender is now global: studies from Africa, Asia, Latin America and the Pacific challenge models built mainly on Western cases."
     ]
    },
    related:["gender-stratification","sexuality","socialization","feminist-theory"],
    read:[{book:"soc", where:"Chapter 12, Section 12.1 “Sex, Gender, Identity, and Expression” and Section 12.2 “Gender and Gender Inequality”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 12.1 Sex, Gender, Identity, and Expression", url:"https://openstax.org/books/introduction-sociology-3e/pages/12-1-sex-gender-identity-and-expression"},{t:"World Health Organization: Gender and health", url:"https://www.who.int/health-topics/gender"}], checked:"2026-11"},

   {id:"gender-stratification", title:"Gender stratification", aka:["gender gap","gender pay gap","glass ceiling","unpaid care work","patriarchy","women in parliament"], tags:["sociology","gender","inequality"],
    summary:"How access to work, pay, care and power is organized by gender, with current sourced figures.",
    levels:{
     starter:[
      "Gender stratification is how access to resources, power and respect is organized by gender. A society where men hold most power and men’s contributions are valued more is called **patriarchal**.",
      "Current figures from international sources:",
      {list:[
        "The World Economic Forum’s *Global Gender Gap Report 2026* says the global gap is **69.2%** closed and parity is about **120 years** away.",
        "Women held **27.5%** of national parliamentary seats on 1 January 2026 (Inter-Parliamentary Union).",
        "Women and girls spend **more than 2.5 times** as many hours a day on unpaid care work as men (UN Women, 2024)."
      ]},
      {key:"Gaps are smallest in education and health and largest in political power."},
      "Gender stratification isn’t only about women: expectations about masculinity shape men’s lives and health too."
     ],
     builder:[
      {table:[
        ["WEF 2026 subindex","Share of gap closed"],
        ["Educational attainment","96.9%"],
        ["Health and survival","96.2%"],
        ["Economic participation and opportunity","61.7%"],
        ["Political empowerment","22.1%"]
      ]},
      "The ILO (2023) estimated that for each dollar of labor income men earn worldwide, women earn 51 cents, driven both by lower employment among women and lower average earnings for those employed.",
      "The **raw pay gap** compares median earnings of all women and all men: (men’s − women’s) ÷ men’s. It differs from **unequal pay for equal work**. Part of the raw gap reflects occupation, hours and experience, but those factors are shaped by norms (care work is lower-paid; women do more unpaid care), and an “unexplained” part often remains.",
      "Other patterns: **occupational segregation**, the **glass ceiling**, and earnings drops for mothers that many studies find are not matched for fathers. Some countries use quotas; Rwanda has had a majority of women in its lower house since 2008.",
      "Political representation varies widely between countries. Some use legal or party **quotas** for candidates or seats; research finds these can raise women’s representation quickly, though effects depend on how they are designed and enforced. Rwanda’s majority of women in its lower house shows how far quotas and post-conflict institution-building can change representation."
     ],
     pro:[
      "Decomposition methods (such as Oaxaca–Blinder) split a pay gap into a part explained by measured characteristics and an unexplained remainder. The unexplained part is not automatically discrimination (some factors are unmeasured), and the explained part is not automatically fair (if women are steered into lower-paid jobs).",
      "Time-use surveys are the main source on unpaid work; definitions (whether supervision of children counts, for example) affect the results.",
      "Gender norms also have costs for men: in most countries men have lower life expectancy and higher suicide rates, and in many countries boys now leave education with lower qualifications than girls. Analyses that ignore these patterns, or that treat them as canceling out women’s disadvantages, both miss the point that gender norms shape everyone.",
      {tip:"Always cite gender statistics with source and year: the WEF index, IPU data and ILO estimates are updated regularly."},
      "The ILO’s labor-income measure combines several gaps at once: whether people are employed, how many hours they work and what they earn per hour. That makes it a good summary of economic inequality but means it can’t, on its own, tell you which part comes from which cause. For that, researchers turn to separate statistics on employment, hours and hourly pay."
     ]
    },
    related:["sex-gender","sexuality","social-stratification","feminist-theory"],
    read:[{book:"soc", where:"Chapter 12, Section 12.2 “Gender and Gender Inequality”"}],
    sources:[{t:"World Economic Forum: Global Gender Gap Report 2026 (digest)", url:"https://www.weforum.org/publications/global-gender-gap-report-2026/digest/"},{t:"IPU: Women’s representation in parliament sees sluggish gains (March 2026)", url:"https://www.ipu.org/news/press-releases/2026-03/womens-representation-in-parliament-sees-sluggish-gains"},{t:"ILO: Employment-related gender gaps greater than previously thought (2023)", url:"https://www.ilo.org/global/about-the-ilo/newsroom/news/WCMS_869930/lang--en/index.htm"},{t:"UN Women: Care, a critical investment for gender equality (October 2024)", url:"https://www.unwomen.org/en/news-stories/statement/2024/10/care-a-critical-investment-for-gender-equality-and-the-rights-of-women-and-girls"}], checked:"2026-11"},

   {id:"sexuality", title:"Sexuality and sexual orientation", aka:["sexual orientation","heteronormativity","queer theory","sexual double standard"], tags:["sociology","gender","sexuality"],
    summary:"How sociologists study sexual attitudes and practices, sexual orientation, and the main perspectives.",
    levels:{
     starter:[
      "Sociologists study **sexuality** as attitudes and practices, not biology. These vary widely between societies and over time.",
      "**Sexual orientation** is about who a person is emotionally and sexually attracted to. Terms include heterosexual, gay, lesbian, bisexual, asexual and pansexual; people may use other words for themselves. The American Psychological Association recommends saying “sexual orientation”, not “sexual preference”, and notes that orientation itself is not a choice.",
      "**Heteronormativity** is the assumption that heterosexuality is the default.",
      {key:"Orientation is a separate dimension from gender identity. Use the words people use for themselves."},
      "Sociologists study how societies regulate sexuality through laws, religion, schooling, media and family expectations, and how these rules change over time.",
      "Sexual orientation and gender identity are separate: a transgender person can have any orientation, as can a cisgender person."
     ],
     builder:[
      "Attitudes and laws vary greatly. In 1990 the World Health Organization removed homosexuality from its classification of diseases. Today some countries recognize same-sex marriage while others criminalize same-sex relationships.",
      {table:[
        ["Perspective","Focus"],
        ["Functionalist","Regulating sexuality as a function of the family (Talcott Parsons)"],
        ["Conflict","Power: who sets sexual norms and whose interests they serve"],
        ["Interactionist","Meanings and labels attached to sexuality and orientation"],
        ["Queer theory","Questioning fixed categories and how “normal” is defined"]
      ]},
      "Ira Reiss (1960) described a **sexual double standard**: judging the same sexual behavior differently for women and men.",
      "The textbook reports CDC findings that young people facing high levels of social rejection because of their sexual orientation are at much higher risk of depression and suicide attempts, one reason researchers study acceptance and stigma.",
      "Social attitudes toward sexuality have shifted rapidly in some countries and much less in others, and they differ within countries by age, religion and region. Surveys such as the World Values Survey track these attitudes across many countries over decades.",
      "**Sex education** is an example of how societies regulate sexuality: the textbook describes debates in the United States between abstinence-only and comprehensive programs.",
      "Research ethics matter especially here: privacy and safety come first when people share information about their sexuality."
     ],
     pro:[
      "Survey measurement is tricky: identity, attraction and behavior are distinct and don’t always align, and willingness to disclose depends on how safe people feel. Estimates of the share of people in sexual minorities therefore vary with question wording and social climate.",
      "Research on **minority stress** links stigma, discrimination and concealment to health differences among sexual and gender minorities, which is why legal and social climates are studied as health factors.",
      "Queer theory, drawing on Michel Foucault’s *History of Sexuality* and Judith Butler, examines how categories of sexuality were historically produced, for instance how “homosexual” emerged as a type of person in 19th-century medicine.",
      {warn:"Keep research findings separate from political advocacy. Describing laws and their measured effects is research; deciding what laws should be is a matter of values and politics."},
      "Functionalist approaches emphasize the family’s role in regulating sexuality and reproduction; critics respond that they treat one family form as the norm. Conflict and feminist approaches examine how control over sexuality has been tied to power, property and inheritance, and how double standards control women’s sexuality more than men’s.",
      "Comparative studies link more accepting legal and social climates with better measured health and wellbeing among sexual minorities, though causation is debated."
     ]
    },
    related:["sex-gender","gender-stratification","feminist-theory"],
    read:[{book:"soc", where:"Chapter 12, Section 12.3 “Sexuality” and Section 12.1 (terms for sexual orientation)"}],
    sources:[{t:"APA Style: Sexual orientation (bias-free language)", url:"https://apastyle.apa.org/style-grammar-guidelines/bias-free-language/sexual-orientation"},{t:"Introductory Sociology 3e (LibreTexts mirror): Sexuality", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/12%3A_Gender_Sex_and_Sexuality/12.04%3A_Sexuality"}], checked:"2026-11"},

   {id:"w-e-b-du-bois", title:"W. E. B. Du Bois", aka:["Du Bois","double consciousness","The Philadelphia Negro","The Souls of Black Folk","color line"], tags:["sociology","thinker","race"],
    summary:"Pioneer of empirical sociology and of the sociology of race; author of The Philadelphia Negro and The Souls of Black Folk.",
    levels:{
     starter:[
      "William Edward Burghardt Du Bois (1868–1963) was an American sociologist, historian and civil rights leader. Born in Great Barrington, Massachusetts, he earned a PhD from Harvard in 1895, the first African American to do so.",
      "His big idea was that racial inequality comes from **social conditions**, not from biology, and that this could be shown with careful evidence. His study *The Philadelphia Negro* (1899) used thousands of house-to-house interviews to document the lives of Black residents of one city.",
      "In *The Souls of Black Folk* (1903) he described **double consciousness**: “this sense of always looking at one’s self through the eyes of others”. He also wrote that “the problem of the Twentieth Century is the problem of the color-line.”",
      {key:"Du Bois combined rigorous research with a lifelong fight for equality."}
     ],
     builder:[
      {table:[
        ["Year","Work or role"],
        ["1897","“Strivings of the Negro People” in *The Atlantic Monthly*, first use of double consciousness"],
        ["1899","*The Philadelphia Negro*"],
        ["1903","*The Souls of Black Folk*"],
        ["1905","Leads the Niagara Movement for full civil rights"],
        ["1909–1910","Helps found the NAACP; edits its magazine *The Crisis* from 1910"],
        ["1935","*Black Reconstruction in America*"]
      ]},
      "At Atlanta University he directed a long series of empirical studies of Black life in the US South. The textbook credits him with pioneering rigorous empirical methods in sociology and offering evidence against the pseudoscience of biological racism.",
      "Sociologists use his ideas today in research on race and identity, in studies of how marginalized groups experience being judged through dominant eyes, and as an early model of community-based, data-driven research.",
      "*The Philadelphia Negro* combined house-to-house interviews, census data, maps and historical analysis of Philadelphia’s Seventh Ward. Du Bois documented employment, housing, health, family life and community institutions, and argued that problems such as unemployment and poor health reflected discrimination and economic exclusion. It is now regarded as one of the first major empirical community studies in American sociology.",
      "In *Souls* he also used the image of the **veil**: a barrier separating Black and white Americans that let Black Americans see white society while remaining unseen and misjudged by it."
     ],
     pro:[
      "For decades mainstream (white-led) American sociology marginalized Du Bois’s work, and histories of the discipline credited the Chicago school with methods he had used earlier. Since the 2000s scholars have argued for recognizing him, and the Atlanta studies, as foundational.",
      "Debates and critiques: his 1903 essay on the “Talented Tenth” argued that an educated Black elite should lead, which critics saw as elitist (he later revised his view). Scholars debate how central double consciousness was to his thought: it appears mainly in the 1897 article and *Souls*. The historian Darlene Clark Hine argued that it overlooked Black women’s experience, a gap later addressed by Black feminist and intersectional thought.",
      "A Pan-Africanist from the 1900 Pan-African Conference in London onward, in later life he turned increasingly toward socialism, which made him a target during the US anti-communist era. He moved to Ghana in 1961, became a Ghanaian citizen in 1963, and died there in 1963.",
      "His legacy spans sociology, history, political thought and the civil rights movement.",
      "Sociologist Aldon Morris argued in *The Scholar Denied* (2015) that Du Bois and his Atlanta colleagues built one of the first scientific schools of sociology in the United States, and that racism explains why this was overlooked.",
      "He also helped organize several Pan-African Congresses in the early twentieth century."
     ]
    },
    related:["race-ethnicity","prejudice-discrimination","founders-of-sociology","harriet-martineau"],
    read:[{book:"soc", where:"Chapter 1, Section 1.2 “The History of Sociology” (W. E. B. Du Bois)"}],
    sources:[{t:"Stanford Encyclopedia of Philosophy: Double Consciousness", url:"https://plato.stanford.edu/archives/spr2022/entries/double-consciousness/"},{t:"Documenting the American South (UNC): W. E. B. Du Bois biography", url:"https://www.docsouth.unc.edu/church/duboissouls/bio.html"},{t:"Introductory Sociology 3e (LibreTexts mirror): The History of Sociology", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.03%3A_The_History_of_Sociology"}], checked:"2026-11"},

   {id:"harriet-martineau", title:"Harriet Martineau", aka:["Martineau","Society in America","How to Observe Morals and Manners","translator of Comte"], tags:["sociology","thinker","gender"],
    summary:"English writer and early social theorist who studied institutions, slavery and women’s position, and brought Comte’s sociology to English readers.",
    levels:{
     starter:[
      "Harriet Martineau (1802–1876) was an English writer, born in Norwich, often called one of the first women sociologists. She was deaf from her youth and earned her living by writing.",
      "Her big idea was that you can study a society **systematically**: look at its institutions (religion, family, government, work) and compare what it claims to believe with how it actually treats people.",
      "After traveling in the United States (1834–1836), she wrote *Society in America* (1837), criticizing slavery and the denial of rights to women in a nation that claimed all are created equal. She also translated and condensed Auguste Comte’s work on positive philosophy into English (1853), introducing sociology to many English-speaking readers.",
      {key:"Martineau compared a society’s ideals with its practices, a core move of sociology ever since."}
     ],
     builder:[
      {table:[
        ["Year","Work"],
        ["1832–1834","Stories explaining political economy to general readers, later known as *Illustrations of Political Economy*"],
        ["1837","*Society in America*"],
        ["1838","*How to Observe Morals and Manners*, and *Retrospect of Western Travel*"],
        ["1853","*The Positive Philosophy of Auguste Comte*, her two-volume translation and condensation"]
      ]},
      "*How to Observe Morals and Manners* is an early book on social research method. It warns travelers against generalizing from a few individuals and tells them to study institutions and records (religion, domestic life, ideas of liberty, progress) as evidence of a society’s morals.",
      "The textbook highlights her systematic international comparisons of social institutions and her analysis of economics, class, religion, suicide, government and women’s rights. She was an abolitionist and a campaigner for women’s education and rights.",
      "Sociologists today cite her as an early practitioner of comparative, institution-focused research and of what we would now call the gap between stated values and real practice.",
      "In *Society in America* she tested the country against its own founding principles. She noted that a nation which declared all people equal held millions in slavery and denied women political rights, and she criticized conditions for workers. Her method of judging a society by its own stated ideals remains a standard move in sociology."
     ],
     pro:[
      "Martineau was widely read in her time as a journalist and popular writer, but, like many women intellectuals, she was largely left out of the discipline’s founding story. Feminist sociologists from the 1970s onward argued for including her among the founders, alongside Comte, Marx, Durkheim and Weber.",
      "**Critiques.** Her early stories popularized the free-market political economy of her day, including ideas critics saw as harsh toward the poor. By modern standards her travel-based method was unsystematic: she relied on her own observations and contacts rather than sampling. Some scholars also caution against presenting her mainly as Comte’s translator, which can overshadow her own work.",
      "Her legacy includes attention to women’s position as a measure of a society’s progress, comparative method, and writing for a broad public, which is often cited as an early form of public sociology.",
      "Her work also reached beyond the study of single nations: she wrote on Ireland, on Egypt and the Middle East after traveling there, and on British rule in India, though her views on empire reflected many assumptions of her time and are read critically today.",
      "Modern scholars especially value *How to Observe Morals and Manners* for its attention to the observer’s own biases: she argued that observers need sympathy and must guard against judging other societies by their own customs, an early statement of the problem of ethnocentrism."
     ]
    },
    related:["founders-of-sociology","gender-stratification","w-e-b-du-bois"],
    read:[{book:"soc", where:"Chapter 1, Section 1.2 “The History of Sociology” (Harriet Martineau)"}],
    sources:[{t:"Introductory Sociology 3e (LibreTexts mirror): The History of Sociology", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.03%3A_The_History_of_Sociology"},{t:"Project Gutenberg: How to Observe: Morals and Manners (1838)", url:"https://gutenberg.org/cache/epub/33944/pg33944-images.html"},{t:"Encyclopedia.com: Harriet Martineau", url:"https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/harriet-martineau"}], checked:"2026-11"}
  ],
  terms:[
   {id:"deviance", term:"Deviance", def:"Breaking a social norm, from a minor custom to a law. What counts as deviant depends on the society, the setting and the audience.", codex:"deviance"},
   {id:"crime", term:"Crime", def:"Behavior that breaks a formal law and can be punished by the state. Crime is one part of deviance.", codex:"deviance"},
   {id:"social-control", term:"Social control", def:"The ways a group regulates and enforces its norms. It uses rewards and punishments, both informal (a smile, a stare) and formal (a fine, a prize).", codex:"social-control"},
   {id:"anomie", term:"Anomie", def:"Durkheim’s word for normlessness: a state where society’s rules no longer guide people, often during rapid change.", codex:"theories-of-deviance"},
   {id:"strain-theory", term:"Strain theory", def:"Robert Merton’s theory (1938) that deviance arises when society promotes goals, like wealth, but blocks the legitimate means to reach them.", codex:"theories-of-deviance"},
   {id:"social-disorganization", term:"Social disorganization theory", def:"The Chicago school idea that crime is more likely where poverty and population turnover weaken community ties and informal control.", codex:"theories-of-deviance"},
   {id:"control-theory", term:"Control theory", def:"Travis Hirschi’s theory (1969) that bonds of attachment, commitment, involvement and belief keep people from deviance.", codex:"theories-of-deviance"},
   {id:"white-collar-crime", term:"White-collar crime", def:"Crime committed by people in business or professional settings, such as fraud, embezzlement or illegal pollution by companies (corporate crime).", codex:"theories-of-deviance"},
   {id:"differential-association", term:"Differential association", def:"Edwin Sutherland’s theory that deviance is learned from close associates who model it and pass on attitudes that favor it.", codex:"theories-of-deviance"},
   {id:"labeling-theory", term:"Labeling theory", def:"The idea that reactions to an act, and the labels people attach, shape deviance more than the act itself, and can create a deviant identity.", codex:"labeling-theory"},
   {id:"primary-deviance", term:"Primary deviance", def:"A rule-breaking act that doesn’t change how the person sees themselves or how others treat them (Edwin Lemert).", codex:"labeling-theory"},
   {id:"secondary-deviance", term:"Secondary deviance", def:"Deviance that follows when a label sticks and the person adopts a deviant identity (Edwin Lemert).", codex:"labeling-theory"},
   {id:"stigma", term:"Stigma", def:"A mark of disgrace that discredits a person in others’ eyes and spoils their social identity (Erving Goffman, 1963).", codex:"labeling-theory"},
   {id:"dark-figure-of-crime", term:"Dark figure of crime", def:"Crime that happens but is never reported or recorded, so it doesn’t appear in police statistics.", codex:"crime-statistics"},
   {id:"stratification", term:"Social stratification", def:"A society’s ranking of people into layers based on factors like wealth, income, education, occupation and power.", codex:"social-stratification"},
   {id:"income", term:"Income", def:"Money received over a period of time, such as wages, salary, pensions, rent or dividends. A flow, like water from a tap.", codex:"social-stratification"},
   {id:"wealth", term:"Wealth", def:"The net value of everything someone owns minus what they owe. A stock, like the water already in a bath.", codex:"social-stratification"},
   {id:"caste-system", term:"Caste system", def:"A closed stratification system in which position is fixed at birth, marriage is within the group and occupation is often inherited.", codex:"class-caste"},
   {id:"class-system", term:"Class system", def:"A more open stratification system where position depends on both birth and achievement, and movement between layers is possible.", codex:"class-caste"},
   {id:"meritocracy", term:"Meritocracy", def:"A hypothetical system where position depends only on personal effort and merit. No real society is a pure meritocracy.", codex:"class-caste"},
   {id:"social-class", term:"Social class", def:"A group of people with similar wealth, income, education and occupation, who tend to share life chances and lifestyles.", codex:"class-caste"},
   {id:"status-consistency", term:"Status consistency", def:"How evenly a person ranks across factors like education, occupation and income. A migrant doctor driving a taxi has low status consistency.", codex:"class-caste"},
   {id:"conspicuous-consumption", term:"Conspicuous consumption", def:"Buying and displaying goods to signal social status (Thorstein Veblen, 1899).", codex:"social-stratification"},
   {id:"social-mobility", term:"Social mobility", def:"Movement of people up or down between positions in a stratification system.", codex:"social-mobility"},
   {id:"intergenerational-mobility", term:"Intergenerational mobility", def:"A change in social position between generations, for example between parents and their children.", codex:"social-mobility"},
   {id:"intragenerational-mobility", term:"Intragenerational mobility", def:"A change in social position within one person’s lifetime.", codex:"social-mobility"},
   {id:"structural-mobility", term:"Structural mobility", def:"Movement of whole groups up or down because society itself changes, such as industrialization creating new kinds of jobs.", codex:"social-mobility"},
   {id:"davis-moore", term:"Davis–Moore hypothesis", def:"Kingsley Davis and Wilbert Moore’s functionalist argument (1945) that unequal rewards are needed to attract talented people to the most important roles.", codex:"social-stratification"},
   {id:"bourgeoisie", term:"Bourgeoisie", def:"In Marx’s theory, the class that owns the means of production: factories, land and capital.", codex:"social-stratification"},
   {id:"proletariat", term:"Proletariat", def:"In Marx’s theory, the working class, who own no means of production and must sell their labor to live.", codex:"social-stratification"},
   {id:"gini-coefficient", term:"Gini coefficient", def:"A measure of inequality from 0 (everyone has the same) to 1 (one person has everything), often shown as 0–100.", codex:"measuring-inequality"},
   {id:"global-stratification", term:"Global stratification", def:"The unequal distribution of wealth, power and opportunity between nations and among people across the world.", codex:"global-stratification"},
   {id:"human-development-index", term:"Human Development Index (HDI)", def:"UNDP’s summary measure combining life expectancy, education and income per person into a number between 0 and 1.", codex:"global-stratification"},
   {id:"international-poverty-line", term:"International poverty line", def:"The World Bank’s line for extreme poverty: $3.00 per person per day in 2021 PPP dollars since June 2025.", codex:"global-stratification"},
   {id:"purchasing-power-parity", term:"Purchasing power parity (PPP)", def:"An adjustment that converts money between countries according to what it can buy locally, not market exchange rates.", codex:"measuring-inequality"},
   {id:"absolute-poverty", term:"Absolute poverty", def:"Lacking basic necessities such as enough food, clean water and shelter, measured against a fixed line. The World Bank calls this extreme poverty.", codex:"measuring-inequality"},
   {id:"relative-poverty", term:"Relative poverty", def:"Having much less than most people in your own society, measured against a line that moves with that society’s living standards.", codex:"measuring-inequality"},
   {id:"modernization-theory", term:"Modernization theory", def:"The theory that poorer countries can develop by industrializing and adopting the institutions, technology and attitudes of richer ones.", codex:"theories-global-inequality"},
   {id:"dependency-theory", term:"Dependency theory", def:"The theory that poorer countries were made and kept poor by exploitative ties to rich countries, rooted in colonialism.", codex:"theories-global-inequality"},
   {id:"world-systems-theory", term:"World-systems theory", def:"Immanuel Wallerstein’s view of one capitalist world economy divided into core, semi-peripheral and peripheral countries.", codex:"theories-global-inequality"},
   {id:"race", term:"Race", def:"A socially constructed way of grouping people, usually by perceived physical features. It has real social consequences but doesn’t match human biological variation.", codex:"race-ethnicity"},
   {id:"ethnicity", term:"Ethnicity", def:"Shared culture, such as language, religion, customs, ancestry and a sense of common history.", codex:"race-ethnicity"},
   {id:"minority-group", term:"Minority group", def:"In sociology, a group singled out for unequal treatment and with less power, whatever its size (Louis Wirth, 1945).", codex:"race-ethnicity"},
   {id:"dominant-group", term:"Dominant group", def:"The group in a society that holds more power and privilege, whether or not it is the numerical majority.", codex:"race-ethnicity"},
   {id:"stereotype", term:"Stereotype", def:"An oversimplified generalization about a group of people, applied to individuals.", codex:"prejudice-discrimination"},
   {id:"prejudice", term:"Prejudice", def:"Beliefs, feelings and attitudes about a group, often negative and formed without real knowledge: literally, pre-judging.", codex:"prejudice-discrimination"},
   {id:"discrimination", term:"Discrimination", def:"Actions that treat people unequally because of the group they belong to.", codex:"prejudice-discrimination"},
   {id:"racism", term:"Racism", def:"Prejudice and discrimination based on the belief that some races are superior to others, used to justify inequality.", codex:"prejudice-discrimination"},
   {id:"implicit-bias", term:"Implicit bias", def:"Associating stereotypes or attitudes with groups without conscious awareness, which can affect behavior.", codex:"prejudice-discrimination"},
   {id:"institutional-racism", term:"Institutional racism", def:"Racism built into the rules, routines and structures of institutions, which disadvantages racial groups even without individual intent. Also called systemic or structural racism.", codex:"prejudice-discrimination"},
   {id:"pluralism", term:"Pluralism", def:"A pattern in which groups keep their distinct identities while having equal standing (the “salad bowl”).", codex:"intergroup-relations"},
   {id:"amalgamation", term:"Amalgamation", def:"A pattern in which groups blend to form a new, shared group (the “melting pot”).", codex:"intergroup-relations"},
   {id:"assimilation", term:"Assimilation", def:"A process in which a minority group gives up its own identity and takes on the dominant culture’s. It can be voluntary or forced.", codex:"intergroup-relations"},
   {id:"segregation", term:"Segregation", def:"The physical separation of groups, especially in housing and schooling, either by law (de jure) or in practice (de facto).", codex:"intergroup-relations"},
   {id:"expulsion", term:"Expulsion", def:"When a dominant group forces a subordinate group to leave an area or country.", codex:"intergroup-relations"},
   {id:"genocide", term:"Genocide", def:"The deliberate attempt to destroy, in whole or in part, a national, ethnic, racial or religious group.", codex:"intergroup-relations"},
   {id:"double-consciousness", term:"Double consciousness", def:"W. E. B. Du Bois’s term (1897, 1903) for “always looking at one’s self through the eyes of others”, a divided sense of identity under racism.", codex:"w-e-b-du-bois"},
   {id:"sex", term:"Sex", def:"Biological and physiological characteristics, such as chromosomes, hormones and anatomy, used to classify bodies as female, male or intersex.", codex:"sex-gender"},
   {id:"intersex", term:"Intersex", def:"A general term for people born with sex characteristics (chromosomes, hormones or anatomy) that don’t fit typical definitions of female or male.", codex:"sex-gender"},
   {id:"gender", term:"Gender", def:"The socially constructed roles, behaviors and expectations a society links to being a woman, a man or another gender. It varies across societies and over time.", codex:"sex-gender"},
   {id:"gender-identity", term:"Gender identity", def:"A person’s deeply held internal sense of their own gender, which may or may not match the sex assigned at birth.", codex:"sex-gender"},
   {id:"gender-expression", term:"Gender expression", def:"How a person presents gender outwardly, through clothing, hair, voice and behavior.", codex:"sex-gender"},
   {id:"cisgender", term:"Cisgender", def:"Describes a person whose gender identity matches the sex they were assigned at birth.", codex:"sex-gender"},
   {id:"transgender", term:"Transgender", def:"Describes a person whose gender identity differs from the sex they were assigned at birth. It says nothing about sexual orientation.", codex:"sex-gender"},
   {id:"nonbinary", term:"Nonbinary", def:"Describes a person whose gender identity is not exclusively woman or man.", codex:"sex-gender"},
   {id:"gender-role", term:"Gender role", def:"The set of behaviors and tasks a society expects from people of a particular gender.", codex:"sex-gender"},
   {id:"gender-socialization", term:"Gender socialization", def:"How people learn their society’s gender roles, mainly through family, school, peers and media.", codex:"sex-gender"},
   {id:"doing-gender", term:"Doing gender", def:"West and Zimmerman’s idea (1987) that gender is something people continually do in everyday interaction, knowing they will be judged against gender expectations.", codex:"sex-gender"},
   {id:"sexual-orientation", term:"Sexual orientation", def:"A person’s emotional and sexual attraction to others, and the identity that may go with it. Separate from gender identity.", codex:"sexuality"},
   {id:"heteronormativity", term:"Heteronormativity", def:"The assumption that heterosexuality is the normal or default orientation.", codex:"sexuality"},
   {id:"patriarchy", term:"Patriarchy", def:"A social system in which men hold more power and men’s contributions are valued more than women’s.", codex:"gender-stratification"},
   {id:"sexism", term:"Sexism", def:"Prejudice and discrimination based on sex or gender, especially beliefs that one sex is superior.", codex:"gender-stratification"},
   {id:"glass-ceiling", term:"Glass ceiling", def:"An invisible barrier that keeps women (and other groups) out of the highest positions in organizations.", codex:"gender-stratification"},
   {id:"victim-survey", term:"Victim survey", def:"A survey that asks a large sample of people which crimes have happened to them, whether or not they told the police. It catches much crime that police records miss.", codex:"crime-statistics"},
   {id:"crime-rate", term:"Crime rate", def:"The number of crimes divided by the population, usually multiplied by 1,000 or 100,000. Rates let you compare places of different sizes.", codex:"crime-statistics"},
   {id:"power-elite", term:"Power elite", def:"C. Wright Mills’s term (1956) for a small group of leaders in business, government and the military who can shape a society’s rules.", codex:"theories-of-deviance"},
   {id:"predictive-policing", term:"Predictive policing", def:"Using past crime records and computer programs to decide where police should patrol or whom they should watch. Critics warn it can repeat old patterns in the records.", codex:"crime-statistics"},
   {id:"gni-per-capita", term:"GNI per capita", def:"Gross national income (the total income earned by a country’s residents in a year) divided by the population. The World Bank uses it to sort countries into income groups.", codex:"global-stratification"},
   {id:"feminization-of-poverty", term:"Feminization of poverty", def:"Diana Pearce’s term (1978) for the pattern that women are more likely than men to be poor in many societies.", codex:"global-stratification"},
   {id:"means-of-production", term:"Means of production", def:"In Marx’s theory, the things used to produce goods and wealth: land, factories, machines and money for investment.", codex:"social-stratification"},
   {id:"field-experiment", term:"Field experiment (hiring)", def:"A study that sends matched job applications to real employers, the same except for one detail such as a name that signals ethnicity. A gap in replies points to discrimination.", codex:"prejudice-discrimination"},
   {id:"colorism", term:"Colorism", def:"Unequal treatment based on skin tone, often within the same ethnic group.", codex:"prejudice-discrimination"},
   {id:"gender-pay-gap", term:"Gender pay gap", def:"The difference between men’s and women’s median earnings, usually given as a percentage of men’s. It compares all working women with all working men, not pay for the same job.", codex:"gender-stratification"},
   {id:"occupational-segregation", term:"Occupational segregation", def:"The uneven spread of women and men (or other groups) across different jobs, so that some jobs are done mostly by one group.", codex:"gender-stratification"},
   {id:"sexual-double-standard", term:"Sexual double standard", def:"Judging the same sexual behavior differently for women and men (Ira Reiss, 1960).", codex:"sexuality"}
  ],
  bank:[
   /* ---- What counts as deviance (e2u3-l1) ---- */
   {id:"e2u3-q01", lesson:"e2u3-l1", level:1, q:"How do sociologists define deviance?", options:[
     {t:"Breaking a social norm, from customs to laws", ok:true, why:"Deviance covers any norm violation, from small customs to laws."},
     {t:"Breaking a criminal law", why:"That’s crime, which is only one part of deviance."},
     {t:"Behavior that harms other people or their property", why:"Some deviance harms no one, and some harmful acts are seen as normal. The definition is about norms, not harm."},
     {t:"Behavior caused by mental illness", why:"Deviance is a social definition. It has nothing to do with diagnosing individuals."}
   ]},
   {id:"e2u3-q02", lesson:"e2u3-l1", level:2, q:"Mei’s office expects formal suits; at her friend’s tech start-up, a suit would draw jokes. What does this best illustrate?", options:[
     {t:"Deviance is relative to the setting.", ok:true, why:"The same act is judged differently in different settings. Identical behavior is deviant in one place and conforming in another because the norms differ."},
     {t:"Suits are deviant in every workplace.", why:"In Mei’s office a suit is the norm, so it isn’t deviant there."},
     {t:"Jokes are a formal sanction.", why:"Jokes are informal: there’s no official rule or body behind them."},
     {t:"This is secondary deviance.", why:"Secondary deviance involves a label changing someone’s identity, which isn’t described."}
   ]},
   {id:"e2u3-q03", lesson:"e2u3-l1", level:1, q:"Which of these is a **formal negative** sanction?", options:[
     {t:"A fine for dropping litter", ok:true, why:"It’s a punishment (negative) given under an official rule by an official body (formal)."},
     {t:"Friends rolling their eyes at a bad joke", why:"That’s informal: no official rule or body is involved."},
     {t:"An employee-of-the-month award", why:"That’s formal but positive: a reward."},
     {t:"A neighbor thanking you for help", why:"That’s an informal positive sanction."}
   ]},
   {id:"e2u3-q46", lesson:"e2u3-l1", level:2, q:"Late at night, with no cars, people or cameras around, Hana waits for the green light before crossing an empty street. What does this best show?", options:[
     {t:"Internalized social control", ok:true, why:"Right. She follows the norm even when no one is watching. Many norms are learned so well that people follow them without any sanction nearby."},
     {t:"A formal negative sanction", why:"No one punishes her. A sanction is a reaction from others or an official body."},
     {t:"Deviance", why:"She is following the rule, not breaking it."},
     {t:"An informal positive sanction", why:"No one rewards her. She acts on her own sense of the rule."}
   ]},
   {id:"e2u3-q47", lesson:"e2u3-l1", level:3, q:"A campaign group works for years to make phone use while cycling illegal. A law is passed, and people start to frown at cyclists who use phones. What does this show about deviance?", options:[
     {t:"Groups can move the line between normal and deviant.", ok:true, why:"Right. Social processes set that line. The campaigners acted as what Becker called moral entrepreneurs. A new law and new informal reactions changed what counts as deviant."},
     {t:"Phone use while cycling was always a crime.", why:"It became a crime only when the law was passed."},
     {t:"Only formal sanctions, such as laws and fines, matter in social control.", why:"The frowns are informal sanctions. Both kinds are at work here."},
     {t:"Deviance is a fixed quality of certain acts.", why:"The same act moved from accepted to deviant. That shows deviance is relative."}
   ]},
   {id:"e2u3-q48", lesson:"e2u3-l1", level:1, q:"Which statement about deviance is accurate?", options:[
     {t:"An act can be deviant without being harmful or illegal.", ok:true, why:"Right. Wearing pajamas to a job interview harms no one and breaks no law, but it breaks a norm."},
     {t:"Every deviant act is a crime.", why:"Crime is only the part of deviance that breaks a formal law."},
     {t:"Deviance means the same thing in every society.", why:"Deviance depends on the norms of the place, the time and the audience."},
     {t:"Deviant always means morally bad.", why:"Deviant means breaking a norm. Some deviance later improves society."}
   ]},
   /* ---- Three lenses (e2u3-l6) ---- */
   {id:"e2u3-q04", lesson:"e2u3-l6", level:2, q:"A group rejects the goal of getting rich and sets a new goal: a fair, shared life. Its members found a village where land is shared and decisions are made together, and they invite others to copy their model. Which of Merton’s responses is this?", options:[
     {t:"Rebellion", ok:true, why:"Right. Rebellion rejects society’s goals and means and replaces them with new ones: shared land instead of private wealth."},
     {t:"Retreatism", why:"Retreatists reject goals and means and simply drop out, building nothing new. This group sets new goals, creates new ways to reach them and asks others to join."},
     {t:"Innovation", why:"Innovation accepts the goal of wealth but uses illegal means. This group rejects the goal itself."},
     {t:"Ritualism", why:"Ritualists give up the goal but keep following the usual rules. This group replaces the rules too."}
   ]},
   {id:"e2u3-q07", lesson:"e2u3-l6", level:1, q:"Which theory says people learn deviance from the people they spend time with?", options:[
     {t:"Differential association (Sutherland)", ok:true, why:"Sutherland argued deviance is learned in close groups, like any other behavior."},
     {t:"Strain theory (Merton)", why:"Strain theory is about gaps between goals and means."},
     {t:"Control theory (Hirschi)", why:"Control theory is about social bonds that keep people from deviance."},
     {t:"The Davis–Moore hypothesis", why:"That’s a theory of stratification, not deviance."}
   ]},
   {id:"e2u3-q08", lesson:"e2u3-l6", level:3, q:"A company’s directors knowingly dump toxic waste and receive a regulatory fine. A teenager who steals a phone receives a criminal record. Which perspective most directly asks why these are treated so differently?", options:[
     {t:"Conflict theory", ok:true, why:"Conflict theorists look at how power shapes which harms are made crimes and how hard they are punished."},
     {t:"Functionalism", why:"Functionalists ask what deviance does for society. They do not mainly ask why the powerful are treated differently."},
     {t:"Differential association", why:"That explains how deviance is learned, not how enforcement differs by power."},
     {t:"Control theory", why:"Control theory explains conformity through bonds. It doesn’t focus on unequal enforcement."}
   ]},
   {id:"e2u3-q49", lesson:"e2u3-l6", level:1, q:"What did Durkheim mean by anomie?", options:[
     {t:"A state where shared norms no longer guide people, often in fast change", ok:true, why:"Right. Durkheim linked anomie to periods such as sudden economic crises, when the usual rules stop working."},
     {t:"A label that changes a person’s self-image", why:"That is labeling theory and secondary deviance."},
     {t:"Learning crime from close friends", why:"That is Sutherland’s differential association."},
     {t:"A small, powerful group that controls the rules everyone else in society must follow", why:"That is close to Mills’s idea of the power elite."}
   ]},
   {id:"e2u3-q50", lesson:"e2u3-l6", level:2, q:"A city helps residents of a high-crime district set up neighborhood groups, festivals and a youth sports club, so that neighbors get to know each other. Which theory would most expect this to reduce crime?", options:[
     {t:"Social disorganization theory", ok:true, why:"Right. It links crime to weak ties between neighbors. Stronger ties make informal social control easier."},
     {t:"Merton’s strain theory", why:"Strain theory would focus on the gap between goals and legal means, such as jobs and schooling."},
     {t:"Conflict theory", why:"Conflict theory would ask who makes the rules and who is punished, not how well neighbors know each other."},
     {t:"Labeling theory", why:"Labeling theory looks at the effects of labels after an act, not at ties between neighbors."}
   ]},
   {id:"e2u3-q51", lesson:"e2u3-l6", level:2, q:"Which of these is an example of white-collar crime?", options:[
     {t:"An accountant changes a company’s records to hide money taken from clients", ok:true, why:"Right. Fraud committed by someone in a business or professional role is white-collar crime, a term Sutherland introduced in 1939."},
     {t:"A teenager takes a bicycle from outside a shop", why:"That is a street crime (theft), not a crime done through a business or professional role."},
     {t:"Two strangers fight outside a bar", why:"Assault is a street crime."},
     {t:"A person sprays large, colorful graffiti on the side of a commuter train late at night", why:"Vandalism is a street crime."}
   ]},
   /* ---- Labels and stigma (e2u3-l7) ---- */
   {id:"e2u3-q06", lesson:"e2u3-l7", level:2, q:"At 19, Ravi is convicted of a minor theft. Afterwards, employers turn him down and old friends avoid him. He starts spending time with others who steal, begins to think “I’m a criminal now”, and steals again. According to labeling theory, his later thefts are best described as:", options:[
     {t:"Secondary deviance", ok:true, why:"Right. The label stuck, doors closed and his self-image changed. Deviance that follows from an accepted label is secondary deviance."},
     {t:"Primary deviance", why:"Primary deviance was the first theft, before the label changed how he saw himself."},
     {t:"Anomie", why:"Anomie is a society-wide lack of guiding norms, not one person’s response to a label."},
     {t:"Ritualism", why:"Ritualism is Merton’s term for giving up goals but keeping the rules. Ravi is breaking rules."}
   ]},
   {id:"e2u3-q52", lesson:"e2u3-l7", level:1, q:"Who introduced the terms primary deviance and secondary deviance?", options:[
     {t:"Edwin Lemert", ok:true, why:"Right. Lemert (1951) separated a first act that leaves self-image unchanged from deviance that follows an accepted label."},
     {t:"Robert Merton", why:"Merton developed strain theory and its five responses."},
     {t:"Travis Hirschi", why:"Hirschi developed control theory and its four social bonds."},
     {t:"Thorstein Veblen", why:"Veblen wrote about conspicuous consumption."}
   ]},
   {id:"e2u3-q53", lesson:"e2u3-l7", level:2, q:"In a small town, everyone knows that Ana spent a year in a psychiatric hospital long ago. People still lower their voices around her, and some won’t hire her. Which concept, from Erving Goffman, fits best?", options:[
     {t:"Stigma", ok:true, why:"Right. Goffman (1963) used stigma for a mark that spoils a person’s identity in others’ eyes. Ana’s past is treated that way."},
     {t:"Anomie", why:"Anomie is a society-wide lack of guiding norms, not how one person is treated."},
     {t:"Status consistency", why:"Status consistency compares a person’s ranks on education, occupation and income."},
     {t:"Conspicuous consumption", why:"That is buying visible goods to show status."}
   ]},
   {id:"e2u3-q54", lesson:"e2u3-l7", level:3, q:"A crime-mapping program sends more patrols to areas with more recorded offenses. Recorded offenses then rise in those areas. A critic says the program may be confirming itself. What is the critic’s reasoning?", options:[
     {t:"More patrols find more offenses, so records grow where police look, whatever real crime does.", ok:true, why:"Right. This is the feedback loop. The records reflect police attention as well as crime."},
     {t:"Computer programs can’t count, so the records are wrong.", why:"The counting may be accurate. The problem is what gets counted: offenses that police find."},
     {t:"Crime always rises where police patrol.", why:"Real crime may rise, fall or stay the same. Recorded crime can rise because more is found."},
     {t:"The program should use only victim surveys, because they count every crime that happens in an area.", why:"Victim surveys help, but they aren’t complete either. They miss some crimes, such as murder."}
   ]},
   {id:"e2u3-q55", lesson:"e2u3-l7", level:3, q:"Which question does labeling theory find hardest to answer?", options:[
     {t:"Why did the first rule-breaking act happen?", ok:true, why:"Right. Labeling theory explains what happens after others react. For the first act, sociologists use other theories, such as strain or control theory."},
     {t:"How can a public label change the way others treat someone?", why:"That is exactly what labeling theory explains."},
     {t:"Why might a label lead to more deviance?", why:"This is the theory’s main idea: secondary deviance."},
     {t:"How can a label become a master status?", why:"Labeling theorists use this idea often."}
   ]},
   {id:"e2u3-q56", lesson:"e2u3-l7", level:3, q:"A risk score is equally accurate for two groups, yet people in one group who don’t reoffend are wrongly scored “high risk” more often. Researchers say this can happen when the groups have different arrest rates. What does this show?", options:[
     {t:"Different definitions of a fair score can conflict, so choosing one involves values.", ok:true, why:"Right. This is the debate after ProPublica’s 2016 study: the tool’s maker and its critics were using different definitions of fairness."},
     {t:"The score must have been calculated wrongly, because a fair score can’t treat groups differently.", why:"The math can be correct. The conflict comes from the definitions of fairness, not from an error."},
     {t:"Risk scores are always fairer than human judges.", why:"That doesn’t follow. Supporters argue scores are more consistent, but the case shows a fairness problem."},
     {t:"Arrest rates don’t affect risk scores.", why:"Scores are often built from arrest records, so arrest rates matter a lot."}
   ]},
   /* ---- Crime statistics (e2u3-l8) ---- */
   {id:"e2u3-q05", lesson:"e2u3-l8", level:3, q:"A town’s recorded sexual offenses doubled in two years, but the national victim survey shows no rise. Police had also changed how they record reports. What is the most reasonable conclusion?", options:[
     {t:"The rise may mostly reflect changes in reporting or recording.", ok:true, why:"The figures can’t be read as a doubling of offenses. When recording practice changes and the survey shows no rise, recorded crime is measuring counting as much as crime. The UK ONS reported exactly this kind of effect."},
     {t:"Sexual offenses definitely doubled; the survey must be wrong.", why:"Victim surveys capture unreported crime, so a mismatch is a reason for caution, not for dismissing the survey."},
     {t:"Recorded crime and surveys always agree, so there must be a calculation error.", why:"They often diverge because they measure different things in different ways."},
     {t:"The rise proves the police are failing.", why:"Better recording or more willingness to report can raise figures. It may even reflect improvement."}
   ]},
   {id:"e2u3-q09", lesson:"e2u3-l8", level:2, q:"Town A has 300 robberies and 150,000 people; Town B has 120 robberies and 40,000 people. Which statement is correct?", options:[
     {t:"Town B has the higher rate: 300 per 100,000, against 200 in Town A.", ok:true, why:"A: 300 ÷ 150,000 × 100,000 = 200. B: 120 ÷ 40,000 × 100,000 = 300. B has fewer robberies but a higher rate."},
     {t:"Town A has the higher rate because it has more robberies.", why:"More robberies in a bigger town doesn’t mean a higher rate. Compare per 100,000 people."},
     {t:"The rates are equal.", why:"Work them out: 200 per 100,000 for A and 300 for B."},
     {t:"Rates can’t be compared between towns of different sizes.", why:"That’s exactly what rates are for."}
   ]},
   {id:"e2u3-q57", lesson:"e2u3-l8", level:1, q:"What is the “dark figure of crime”?", options:[
     {t:"Crime that happens but never appears in police records", ok:true, why:"Right. It includes crimes victims never report and crimes police never record."},
     {t:"Crime committed at night", why:"The name has nothing to do with time of day."},
     {t:"Crime that is solved", why:"Solved crime is the smallest part of the funnel, not the hidden part."},
     {t:"Crime against businesses only", why:"The dark figure includes all kinds of unreported crime."}
   ]},
   {id:"e2u3-q58", lesson:"e2u3-l8", level:2, q:"Why do researchers compare police-recorded crime with victim surveys instead of using only one?", options:[
     {t:"Each source misses things the other catches.", ok:true, why:"Right. Police records miss unreported crime. Surveys miss crimes such as murder and crimes against businesses. Together they give a fuller picture."},
     {t:"Victim surveys are always exact, so they check police mistakes.", why:"Surveys are samples and have their own errors and gaps."},
     {t:"Police records include every crime, so surveys aren’t needed.", why:"Police records miss crimes that are never reported or recorded."},
     {t:"The law requires them to use two sources.", why:"It is a matter of good method, not a legal rule."}
   ]},
   {id:"e2u3-q59", lesson:"e2u3-l8", level:3, q:"A website ranks countries by their recorded rate of sexual offenses. Country A’s rate is three times Country B’s. What is the most careful conclusion?", options:[
     {t:"Laws, reporting and recording may differ, so A isn’t necessarily more dangerous.", ok:true, why:"Right. The figures alone don’t show that A is more dangerous. Countries define offenses differently, and reporting depends on trust in police. Where reporting is easier, recorded rates can be higher."},
     {t:"Country A is three times as dangerous as Country B, because the rates come from official records.", why:"That reads recorded crime as real crime and ignores differences in definitions and reporting."},
     {t:"Country B’s police must be hiding crimes.", why:"Nothing in the figures shows this. Many factors affect recorded rates."},
     {t:"Rates can never be compared between places.", why:"Rates are designed for comparison. The caution is about definitions and reporting."}
   ]},
   {id:"e2u3-q60", lesson:"e2u3-l8", level:2, q:"A town of 50,000 people recorded 75 car thefts last year. What is the rate per 100,000 people?", options:[
     {t:"150", ok:true, why:"75 ÷ 50,000 × 100,000 = 150 per 100,000."},
     {t:"1.5", why:"That is the rate per 1,000 people. Multiply by 100,000, not 1,000."},
     {t:"75", why:"75 is the count. A rate divides by the population first."},
     {t:"667", why:"That divides the population by the count. Divide the count by the population."}
   ]},
   /* ---- Income, wealth and class (e2u3-l2) ---- */
   {id:"e2u3-q10", lesson:"e2u3-l2", level:1, q:"What is the difference between income and wealth?", options:[
     {t:"Income is money coming in; wealth is assets minus debts.", ok:true, why:"Income is money coming in over time (a flow); wealth is the net value of what you own minus what you owe at one moment (a stock)."},
     {t:"They are the same thing measured in different currencies.", why:"They measure different things: flow versus stock."},
     {t:"Income includes property; wealth includes only wages.", why:"It’s the other way round: property is part of wealth; wages are income."},
     {t:"Wealth is income after tax.", why:"Income after tax is still income. Wealth is assets minus debts."}
   ]},
   {id:"e2u3-q11", lesson:"e2u3-l2", level:2, q:"Dr Fatima trained as a surgeon abroad and now works as a hospital porter while her qualifications are assessed. Which concept fits best?", options:[
     {t:"Low status consistency", ok:true, why:"Her education ranks high while her occupation and income rank low: an inconsistent status."},
     {t:"A caste system", why:"Nothing suggests her position is fixed by birth."},
     {t:"Upward intergenerational mobility", why:"That compares generations; this is about the mismatch in her own current position."},
     {t:"The Davis–Moore hypothesis", why:"That’s a theory of why roles are rewarded, not a description of her situation."}
   ]},
   {id:"e2u3-q12", lesson:"e2u3-l2", level:1, q:"Which feature is typical of a caste system?", options:[
     {t:"Position fixed at birth, marrying within the group", ok:true, why:"A closed position set at birth, and marriage only within the group, are the core features of caste."},
     {t:"Movement up the ranks through education and hard work", why:"That describes a class system’s openness."},
     {t:"Rewards based purely on merit", why:"That describes the ideal of meritocracy."},
     {t:"Marriage across groups is common", why:"Marrying across groups is a class-system feature."}
   ]},
   {id:"e2u3-q18", lesson:"e2u3-l2", level:1, q:"An OECD study (2018) compared income and wealth inequality. What did it find?", options:[
     {t:"Wealth was about twice as concentrated as income.", ok:true, why:"The top 10% held on average 52% of household wealth. These are the study’s findings for the OECD countries it covered."},
     {t:"Income was more unequal than wealth in most countries.", why:"It found the opposite: wealth is far more concentrated."},
     {t:"Wealth and income were equally unequal.", why:"Wealth concentration was about twice the level of income inequality."},
     {t:"The bottom 60% held most of the wealth.", why:"The least wealthy 60% held a little over 12%."}
   ]},
   {id:"e2u3-q61", lesson:"e2u3-l2", level:2, q:"Leila owns a car worth 15,000 and has savings of 30,000. She owes 52,000 on loans. She earns 4,000 a month. What is her wealth?", options:[
     {t:"−7,000", ok:true, why:"Assets 15,000 + 30,000 = 45,000. Debts 52,000. Wealth = 45,000 − 52,000 = −7,000. Her monthly pay is income, so it isn’t included."},
     {t:"45,000", why:"That is her assets only. Subtract what she owes."},
     {t:"−3,000", why:"You added her monthly pay. Pay is income, not something she owns."},
     {t:"97,000", why:"You added the debts to the assets. Debts reduce wealth."}
   ]},
   {id:"e2u3-q62", lesson:"e2u3-l2", level:1, q:"Who made the word “meritocracy” popular, and how?", options:[
     {t:"Michael Young, in a 1958 satire that warned against such a society", ok:true, why:"Right. Young imagined a society where people at the top believed they fully deserved their place, and he saw dangers in it."},
     {t:"Karl Marx, in a plan for a workers’ state", why:"Marx wrote about class and ownership, not meritocracy."},
     {t:"Kingsley Davis and Wilbert Moore, in their 1945 article", why:"Their article is about why unequal rewards might be useful, not the origin of the word."},
     {t:"Max Weber, in Economy and Society", why:"Weber wrote about class, status and party."}
   ]},
   /* ---- Mobility and theories (e2u3-l9) ---- */
   {id:"e2u3-q13", lesson:"e2u3-l9", level:2, q:"Over ten years, machines replace most jobs in a region’s textile factories. Thousands of workers move into lower-paid, insecure work. What kind of mobility is this mainly?", options:[
     {t:"Downward structural mobility", ok:true, why:"Right. Whole groups moved down because the economy changed, not because of each person’s choices."},
     {t:"Upward intergenerational mobility", why:"The workers moved down, and the change happened within their own working lives, not between generations."},
     {t:"Low status consistency", why:"Status consistency compares one person’s ranks on different measures. The case is about many people moving down together."},
     {t:"Proof that the region is a meritocracy", why:"The workers lost jobs because machines replaced them. That says nothing about rewards following merit."}
   ]},
   {id:"e2u3-q14", lesson:"e2u3-l9", level:3, q:"A football star earns 200 times as much as a nurse. A commentator says: “That proves football matters more to society.” Which reply reflects Tumin’s critique of the Davis–Moore hypothesis?", options:[
     {t:"High pay doesn’t prove importance; markets, power and access also shape pay.", ok:true, why:"Right. Pay also depends on who can reach the role. Tumin argued that importance is hard to measure, so using pay to prove importance is circular. He also said stratification shapes who gets the chance to train."},
     {t:"Nurses should be paid exactly as much as football stars.", why:"Tumin’s critique explains how stratification works. It isn’t a pay recommendation."},
     {t:"The commentator is right: in every society, rewards always follow a job’s importance.", why:"That is close to the Davis–Moore view that Tumin criticized."},
     {t:"Pay is decided only by government.", why:"Tumin’s point is about how stratification works, not about who sets pay."}
   ]},
   {id:"e2u3-q15", lesson:"e2u3-l9", level:1, q:"In Marx’s theory, the bourgeoisie are:", options:[
     {t:"Those who own the means of production", ok:true, why:"Marx defined classes by their relationship to production; owners are the bourgeoisie."},
     {t:"Workers who sell their labor", why:"That’s the proletariat."},
     {t:"Government officials", why:"Marx’s classes are defined by ownership, not office."},
     {t:"People with high social honor", why:"Social honor is Weber’s ‘status’, a separate dimension."}
   ]},
   {id:"e2u3-q16", lesson:"e2u3-l9", level:2, q:"A village elder has little money but great respect and influence in community decisions. Which thinker’s framework best captures this?", options:[
     {t:"Weber: class, status and party are separate dimensions", ok:true, why:"Low class (economic position) can coexist with high status (honor) and party (power)."},
     {t:"Marx: bourgeoisie and proletariat", why:"A two-class model based on ownership can’t capture honor and influence without wealth."},
     {t:"Davis–Moore: rewards follow importance", why:"Her rewards aren’t monetary, so the hypothesis doesn’t explain her standing well."},
     {t:"Merton: strain theory", why:"Strain theory is about deviance, not dimensions of rank."}
   ]},
   {id:"e2u3-q17", lesson:"e2u3-l9", level:3, q:"Amara’s grandparents were street vendors; her parents were teachers; Amara is a doctor. A newspaper says this proves “anyone can make it” in her country. What’s the strongest critique?", options:[
     {t:"One family’s story can’t show how common mobility is.", ok:true, why:"Mobility must be measured across the whole population. Individual stories are real but can be exceptional. To know the rates of mobility, and whether chances differ by family background, you need data on the whole population."},
     {t:"Her family experienced downward mobility.", why:"Each generation moved up, so this is upward intergenerational mobility."},
     {t:"Her story shows a caste system at work.", why:"Each generation changed position, which a caste system wouldn’t allow. The question is how typical her story is."},
     {t:"Mobility between generations isn’t possible in class systems.", why:"Class systems allow mobility; the question is how much and for whom."}
   ]},
   {id:"e2u3-q63", lesson:"e2u3-l9", level:3, q:"Across countries, those with more income inequality tend to have less mobility between generations (the “Great Gatsby curve”). What can you conclude from this pattern alone?", options:[
     {t:"They go together, but the pattern alone doesn’t show which causes which.", ok:true, why:"Right. It is a correlation. Inequality might reduce mobility, low mobility might raise inequality, or other factors might affect both."},
     {t:"Inequality definitely causes low mobility.", why:"A correlation across countries can’t show cause on its own."},
     {t:"Mobility is the same in all countries.", why:"The curve shows that mobility differs between countries."},
     {t:"Low mobility only happens in rich countries, where inequality is highest.", why:"The pattern covers countries at many income levels."}
   ]},
   /* ---- Measuring global inequality (e2u3-l3) ---- */
   {id:"e2u3-q19", lesson:"e2u3-l3", level:1, q:"Since June 2025, what is the World Bank’s international (extreme) poverty line?", options:[
     {t:"$3.00 per person per day, in 2021 PPP dollars", ok:true, why:"The June 2025 update set the line at $3.00 using 2021 purchasing power parities."},
     {t:"$1.90 per person per day", why:"That’s an older line (2011 prices), still printed in the textbook."},
     {t:"$2.15 per person per day", why:"That was the line based on 2017 prices; it was replaced in 2025."},
     {t:"$3.00 per household per day at market exchange rates", why:"The line is per person, and in PPP dollars, not exchange rates."}
   ]},
   {id:"e2u3-q20", lesson:"e2u3-l3", level:1, q:"The Human Development Index combines which dimensions?", options:[
     {t:"A long and healthy life, knowledge, and a decent standard of living", ok:true, why:"UNDP measures these with life expectancy, years of schooling and GNI per capita."},
     {t:"Income, wealth and the Gini coefficient", why:"The HDI doesn’t include wealth or inequality measures directly."},
     {t:"Military power, trade and population", why:"None of these are HDI dimensions."},
     {t:"Happiness, freedom and trust", why:"Those appear in other indices, not the HDI."}
   ]},
   {id:"e2u3-q21", lesson:"e2u3-l3", level:2, q:"Using the World Bank thresholds in force from 1 July 2026, a country with GNI per capita of US$12,000 is:", options:[
     {t:"Upper-middle income", ok:true, why:"Upper-middle runs from $4,636 to $14,375."},
     {t:"High income", why:"High income starts above $14,375."},
     {t:"Lower-middle income", why:"Lower-middle tops out at $4,635."},
     {t:"Low income", why:"Low income is $1,175 or less."}
   ]},
   {id:"e2u3-q22", lesson:"e2u3-l3", level:2, q:"Tomás lives in a high-income country. His income is well above $8.30 a day but below 60% of his country’s median, and he can’t afford things most people there consider normal. He is experiencing:", options:[
     {t:"Relative poverty", ok:true, why:"He has much less than most people in his own society: relative poverty."},
     {t:"Absolute (extreme) poverty", why:"He is far above the fixed international line for extreme poverty."},
     {t:"Structural mobility", why:"That’s about whole groups moving between classes."},
     {t:"Status consistency", why:"That concerns how evenly someone ranks across factors, not poverty."}
   ]},
   {id:"e2u3-q26", lesson:"e2u3-l3", level:2, q:"Why does the World Bank express its poverty line in PPP dollars?", options:[
     {t:"To reflect what money buys in each country", ok:true, why:"PPP converts according to local prices, so $3.00 means the same purchasing power everywhere."},
     {t:"Because all countries use US dollars", why:"They don’t; PPP is a conversion method for comparing local currencies."},
     {t:"So that the line never has to be updated", why:"The line is updated when new price data arrive, as it was in 2025. PPP is about comparing what money buys."},
     {t:"Because exchange rates are always equal to PPP", why:"They often differ a lot, which is why PPP is needed."}
   ]},
   {id:"e2u3-q27", lesson:"e2u3-l3", level:3, q:"Over 20 years, a country’s GNI per capita doubled, but the number of people living below $3.00 a day barely changed. Which explanation is most plausible?", options:[
     {t:"Most of the growth went to households that were already better off.", ok:true, why:"Right. GNI per capita is an average. It can rise a lot while the poorest households gain little."},
     {t:"GNI per capita can’t rise unless poverty falls.", why:"It can. An average says nothing about how income is shared."},
     {t:"The country must have moved down to a lower income group.", why:"A higher GNI per capita moves a country up, not down."},
     {t:"The $3.00 line ignores growth because it uses market exchange rates.", why:"The line uses PPP dollars, not exchange rates. The issue is how growth was shared."}
   ]},
   /* ---- Theories of global inequality (e2u3-l10) ---- */
   {id:"e2u3-q23", lesson:"e2u3-l10", level:1, q:"Which theory argues that poorer countries were made poor by colonialism and unequal ties to rich countries?", options:[
     {t:"Dependency theory", ok:true, why:"Dependency theorists such as Frank argued that rich countries created underdevelopment and keep it going."},
     {t:"Modernization theory", why:"Modernization theory says poorer countries are at an earlier stage and can catch up."},
     {t:"Labeling theory", why:"That’s a theory of deviance."},
     {t:"The Davis–Moore hypothesis", why:"That’s a functionalist theory of stratification within societies."}
   ]},
   {id:"e2u3-q24", lesson:"e2u3-l10", level:3, q:"An analyst says: “South Korea grew rich through deep involvement in world trade with rich countries.” Which theory does this fact challenge most?", options:[
     {t:"Dependency theory, which links rich-country ties to poverty", ok:true, why:"Dependency theory predicts that close ties to rich countries keep poorer countries poor. Successful growth through trade with the core is hard to square with classic dependency predictions."},
     {t:"Modernization theory, which predicts countries can industrialize", why:"Industrialization and growth are broadly what modernization theory predicts."},
     {t:"World-systems theory, which says no country can change position", why:"World-systems theory expects that countries can move between positions."},
     {t:"Conflict theory of deviance", why:"That’s about crime and power, not national development."}
   ]},
   {id:"e2u3-q25", lesson:"e2u3-l10", level:1, q:"In world-systems theory, which countries are both exploited by the core and able to exploit the periphery?", options:[
     {t:"Semi-peripheral countries", ok:true, why:"Wallerstein’s semi-periphery is in between, playing both roles."},
     {t:"Core countries", why:"Core countries dominate the system rather than being exploited."},
     {t:"Peripheral countries", why:"Peripheral countries have little power to exploit others."},
     {t:"Second World countries", why:"That’s a Cold War label, not a world-systems category."}
   ]},
   {id:"e2u3-q64", lesson:"e2u3-l10", level:1, q:"What would modernization theory recommend for a poor, mostly farming country?", options:[
     {t:"Invest in industry, technology and schools to reach take-off", ok:true, why:"Right. It would also build modern institutions. Modernization theory says poorer countries can develop by following the path of richer ones."},
     {t:"Cut trade links with rich countries", why:"Reducing dependence on rich countries is closer to dependency theory’s advice."},
     {t:"Accept a permanent place in the periphery and keep exporting raw crops", why:"No theory in this lesson recommends that, and world-systems theory expects movement between zones."},
     {t:"Return to a traditional economy", why:"Modernization theory sees traditional society as the first stage to move beyond."}
   ]},
   {id:"e2u3-q65", lesson:"e2u3-l10", level:2, q:"Raúl Prebisch argued that prices of raw materials tend to fall compared with prices of manufactured goods. What does this mean for a country that exports coffee and imports machines?", options:[
     {t:"Over time it must sell more coffee to buy the same number of machines.", ok:true, why:"Right. This is the worsening terms of trade that dependency theorists stressed."},
     {t:"It will get richer automatically, because it can export more and more coffee.", why:"If coffee prices fall compared with machines, exporting more may only keep it in place."},
     {t:"Machine prices will fall faster than coffee prices.", why:"That is the opposite of Prebisch’s argument."},
     {t:"It will become a core country.", why:"Exporting raw materials is a feature of the periphery in world-systems terms."}
   ]},
   {id:"e2u3-q66", lesson:"e2u3-l10", level:3, q:"Country K buys advanced machinery and software from rich countries, assembles electronics with mid-level wages, and buys cheap raw materials from poorer countries. In world-systems terms, Country K is most likely in:", options:[
     {t:"The semi-periphery", ok:true, why:"Right. It depends on the core for technology but can buy cheaply from the periphery: the in-between position."},
     {t:"The core", why:"Core countries control advanced technology and finance. Country K buys these from others."},
     {t:"The periphery", why:"Periphery countries mainly supply raw materials and cheap labor. Country K manufactures and buys raw materials from others."},
     {t:"The Third World", why:"That is a Cold War label, not a world-systems category."}
   ]},
   /* ---- Race and ethnicity (e2u3-l4) ---- */
   {id:"e2u3-q28", lesson:"e2u3-l4", level:1, q:"What do sociologists mean when they say race is a social construction?", options:[
     {t:"Societies create the categories, which have real effects.", ok:true, why:"Racial categories vary across places and times. They are social decisions, not natural boundaries, yet they shape people’s lives."},
     {t:"Race has no effect on people’s lives.", why:"Socially constructed doesn’t mean unreal; race shapes treatment, wealth and health."},
     {t:"Racial categories are fixed by genetics.", why:"Human genetic variation is mostly gradual and greater within groups than between them."},
     {t:"Race and ethnicity mean exactly the same thing in every society.", why:"Ethnicity is about shared culture. Race is about visible physical difference that is given meaning."}
   ]},
   {id:"e2u3-q29", lesson:"e2u3-l4", level:1, q:"Which is an example of ethnicity rather than race?", options:[
     {t:"Identifying as Kurdish through shared culture", ok:true, why:"Ethnicity is based on shared culture and history, such as language and customs."},
     {t:"Being classified by skin color on an official form", why:"Classification by perceived physical features is a racial category."},
     {t:"Having a particular blood type", why:"That’s a biological trait, not an ethnic identity."},
     {t:"Being a citizen of a country", why:"Citizenship is a legal status; many ethnic groups can share one nationality."}
   ]},
   {id:"e2u3-q32", lesson:"e2u3-l4", level:2, q:"In a city, migrant workers make up 55% of residents. They can’t vote in city elections, and many jobs are closed to them. In sociological terms, the migrant workers are:", options:[
     {t:"A minority group, because they have less power and face unequal treatment", ok:true, why:"Right. In sociology, a minority group is defined by less power and unequal treatment, not by size."},
     {t:"The dominant group, because they are the majority", why:"Being the larger group doesn’t bring power. The residents who can vote and get any job hold more power."},
     {t:"Neither, because a minority must be under 50%", why:"Wirth’s definition is about unequal treatment, not percentages."},
     {t:"An example of amalgamation", why:"Amalgamation means groups blending into a new group. Here one group is kept out of rights and jobs."}
   ]},
   {id:"e2u3-q33", lesson:"e2u3-l4", level:3, q:"Over three generations, a migrant family stops speaking its original language at home and adopts the customs of the majority, by choice. Separately, another state takes Indigenous children to boarding schools and forbids their languages. What do the two cases share, and how do they differ?", options:[
     {t:"Both are assimilation; the first is voluntary and the second is forced.", ok:true, why:"Both involve taking on the dominant culture; consent is the main difference."},
     {t:"Both are pluralism.", why:"Pluralism means keeping distinct identities with equal standing, which is lost in both cases."},
     {t:"The first is amalgamation, and the second is pluralism, because both groups still exist.", why:"Neither label fits. No new blended group forms in the first, and the second destroys a group’s language instead of respecting it."},
     {t:"Both are expulsion.", why:"No one is forced to leave a territory."}
   ]},
   {id:"e2u3-q67", lesson:"e2u3-l4", level:2, q:"Researchers find that in one city, people who are seen as belonging to a certain racial group are refused apartments more often, though the group has no biological basis. Which idea explains why the category still has real effects?", options:[
     {t:"The Thomas theorem", ok:true, why:"Right. If people define a situation as real, it is real in its consequences. Landlords act on the category, so it shapes real outcomes, even though it is socially constructed."},
     {t:"Amalgamation", why:"Amalgamation is groups blending into a new group. It doesn’t explain why a constructed category has effects."},
     {t:"The contact hypothesis", why:"The contact hypothesis is about how contact can reduce prejudice."},
     {t:"Status consistency", why:"Status consistency compares one person’s ranks across measures."}
   ]},
   {id:"e2u3-q68", lesson:"e2u3-l4", level:1, q:"Which of these is one of Wagley and Harris’s features of a minority group?", options:[
     {t:"Membership is involuntary: people are born into the group", ok:true, why:"Right. The other features are unequal treatment, visible physical or cultural traits, awareness of subordination and marrying within the group."},
     {t:"The group must be less than half of the population", why:"Size is not one of the features. Minority status is about power."},
     {t:"The group must be recent migrants", why:"Many minority groups have lived in a place for centuries, or were there first."},
     {t:"The group must share one religion", why:"Shared religion can be part of ethnicity, but it is not a defining feature of a minority group."}
   ]},
   /* ---- Prejudice, discrimination and racism (e2u3-l11) ---- */
   {id:"e2u3-q30", lesson:"e2u3-l11", level:2, q:"A hiring manager doesn’t dislike any group but follows a company rule to reject applicants without a local school certificate, which excludes most migrants. Which concept fits best?", options:[
     {t:"Institutional discrimination", ok:true, why:"A routine rule has unequal effects, regardless of personal feelings. The disadvantage comes from the rule, not from individual prejudice."},
     {t:"Individual prejudice against migrants", why:"Prejudice is an attitude; the manager has none here."},
     {t:"A stereotype", why:"No generalized belief about a group is being applied."},
     {t:"Pluralism", why:"Pluralism is a pattern of equal standing between groups, the opposite of this situation."}
   ]},
   {id:"e2u3-q31", lesson:"e2u3-l11", level:1, q:"What is the difference between prejudice and discrimination?", options:[
     {t:"Prejudice is an attitude; discrimination is an action.", ok:true, why:"Feeling or believing something about a group is prejudice. Treating people unequally is discrimination."},
     {t:"Prejudice is illegal; discrimination is legal.", why:"Laws usually target discriminatory actions, not attitudes."},
     {t:"They are the same thing.", why:"They often go together but can occur separately."},
     {t:"Discrimination is a belief; prejudice is a law.", why:"Neither is right: prejudice is an attitude, discrimination an action."}
   ]},
   {id:"e2u3-q34", lesson:"e2u3-l11", level:1, q:"Du Bois’s idea of double consciousness describes:", options:[
     {t:"Seeing oneself through others’ eyes under racism", ok:true, why:"“Always looking at one’s self through the eyes of others” creates a divided sense of identity. These are Du Bois’s own words from 1897 and The Souls of Black Folk (1903)."},
     {t:"Speaking two languages fluently", why:"Bilingualism isn’t what Du Bois meant."},
     {t:"Feeling loyal to two countries at the same time", why:"That describes dual or transnational ties. Du Bois meant seeing oneself through the eyes of a society that looks down on you."},
     {t:"Being aware of two theoretical perspectives at once", why:"Double consciousness is about identity under racism, not theory."}
   ]},
   {id:"e2u3-q35", lesson:"e2u3-l11", level:3, q:"A field experiment sends matched applications to 500 restaurant jobs in one city. Applications with names common in one ethnic minority get fewer callbacks. Which conclusion goes too far?", options:[
     {t:"Every employer in the country discriminates in hiring.", ok:true, why:"Right, this goes too far. The study shows an average gap among 500 employers in one city and one industry. It can’t label every employer in the country."},
     {t:"There is evidence of discrimination at the callback stage among these employers.", why:"This is a fair conclusion. Matched applications make the name the only difference."},
     {t:"The study says little about pay after people are hired.", why:"This is a fair limit. The method measures callbacks, not later steps."},
     {t:"Similar studies in other cities and industries would show how far the result applies.", why:"This is a sensible next step, not an overreach."}
   ]},
   {id:"e2u3-q36", lesson:"e2u3-l11", level:3, q:"Which explanation of ethnic inequality comes from the conflict perspective?", options:[
     {t:"Dominant groups gain from it and use power to keep it.", ok:true, why:"Dominant groups benefit from keeping others in low-paid work and protect their advantage through law and custom. Asking who gains from inequality and how power keeps it in place is the conflict lens."},
     {t:"Prejudice strengthens loyalty inside the in-group.", why:"That’s a functionalist observation about what prejudice does for a group."},
     {t:"People learn what race ‘means’ from everyday interactions.", why:"That’s interactionist."},
     {t:"Inequality is a natural result of biological difference.", why:"Sociologists reject this; race isn’t a biological category."}
   ]},
   {id:"e2u3-q69", lesson:"e2u3-l11", level:1, q:"What is colorism?", options:[
     {t:"Unequal treatment based on skin tone, often within the same ethnic group", ok:true, why:"Right. Researchers have described colorism in many regions, including South Asia, Latin America, East Asia and the United States."},
     {t:"A census question about color", why:"Some censuses ask about color, but colorism is a form of unequal treatment."},
     {t:"Preferring bright colors in clothing", why:"That is a matter of taste, not a sociological term."},
     {t:"Treating every group the same", why:"Colorism is the opposite: unequal treatment."}
   ]},
   /* ---- Sex, gender and sexuality (e2u3-l5) ---- */
   {id:"e2u3-q37", lesson:"e2u3-l5", level:1, q:"What is the difference between sex and gender in sociology?", options:[
     {t:"Sex is biological; gender is socially constructed.", ok:true, why:"Sex refers to biological characteristics. Gender refers to socially constructed roles, behaviors and expectations. This is the textbook’s and the WHO’s distinction."},
     {t:"They mean the same thing.", why:"Sociologists separate them because they have different causes and vary differently."},
     {t:"Gender refers to chromosomes; sex refers to clothing.", why:"That reverses and distorts the definitions."},
     {t:"Sex is about attraction; gender about bodies.", why:"Attraction is sexual orientation; bodies relate to sex."}
   ]},
   {id:"e2u3-q38", lesson:"e2u3-l5", level:2, q:"Lucía was assigned female at birth and knows herself to be a woman. She is attracted to women. Which description is accurate?", options:[
     {t:"She is cisgender; orientation is a separate dimension.", ok:true, why:"Her identity matches her assigned sex (cisgender); who she is attracted to is her orientation, whatever word she uses for it (lesbian, gay, bisexual or another). The two dimensions are separate."},
     {t:"She is transgender because she is attracted to women.", why:"Transgender is about gender identity, not attraction."},
     {t:"Her gender identity is lesbian.", why:"Lesbian describes sexual orientation, not gender identity."},
     {t:"She is intersex.", why:"Intersex refers to sex characteristics, which aren’t described here."}
   ]},
   {id:"e2u3-q70", lesson:"e2u3-l5", level:1, q:"How is being intersex different from being transgender?", options:[
     {t:"Intersex is about sex characteristics; transgender is about gender identity.", ok:true, why:"Right. An intersex person is born with sex characteristics that don’t fit typical definitions. A transgender person’s gender identity differs from the sex assigned at birth."},
     {t:"They mean the same thing.", why:"They describe different dimensions: bodies and identity."},
     {t:"Intersex is a sexual orientation.", why:"Orientation is about attraction. Intersex is about sex characteristics."},
     {t:"Transgender is about chromosomes and hormones; intersex is about a person’s identity.", why:"That reverses the two."}
   ]},
   {id:"e2u3-q71", lesson:"e2u3-l5", level:2, q:"A doctor asks every adult woman patient, “Do you have a husband?” Which concept describes the assumption behind the question?", options:[
     {t:"Heteronormativity", ok:true, why:"Right. The question assumes that a woman’s partner will be a man, treating heterosexuality as the default."},
     {t:"Gender expression", why:"Gender expression is how a person presents themselves. The issue is the doctor’s assumption."},
     {t:"Intersex", why:"Intersex is about sex characteristics. Nothing here is about bodies."},
     {t:"The glass ceiling", why:"The glass ceiling is a barrier to top jobs."}
   ]},
   {id:"e2u3-q72", lesson:"e2u3-l5", level:2, q:"Two classmates, one woman and one man, both have several short relationships in a year. Others praise him and gossip harshly about her. Which concept fits?", options:[
     {t:"The sexual double standard", ok:true, why:"Right. The same behavior is judged differently for women and men. Ira Reiss described this in 1960."},
     {t:"Status consistency", why:"Status consistency compares a person’s ranks on education, occupation and income."},
     {t:"Gender identity", why:"Gender identity is a person’s inner sense of their gender. The case is about how others judge behavior."},
     {t:"Structural mobility", why:"Structural mobility is about whole groups moving between classes."}
   ]},
   {id:"e2u3-q73", lesson:"e2u3-l5", level:3, q:"Samoa recognizes fa’afafine as a third gender, and courts in Nepal and India have recognized a legal third gender. What do such cases suggest?", options:[
     {t:"Gender categories are shaped by society and can differ between places.", ok:true, why:"Right. Different societies draw gender categories in different ways, which points to social as well as biological influences."},
     {t:"Biology plays no part in sex characteristics.", why:"Sex characteristics are biological. The cases are about how societies organize gender."},
     {t:"Every society in the world recognizes exactly three genders in its laws.", why:"Most societies recognize two in law. The point is that the number varies."},
     {t:"Gender and sexual orientation are the same thing.", why:"They are separate dimensions. The cases are about gender categories."}
   ]},
   /* ---- Gender and inequality (e2u3-l12) ---- */
   {id:"e2u3-q39", lesson:"e2u3-l12", level:1, q:"According to the WEF Global Gender Gap Report 2026, where is the global gender gap largest?", options:[
     {t:"Political empowerment (about 22% closed)", ok:true, why:"Political empowerment has by far the lowest score of the four subindexes."},
     {t:"Educational attainment", why:"Education is close to parity, at about 97% closed."},
     {t:"Health and survival", why:"Health and survival is about 96% closed."},
     {t:"Economic participation", why:"It’s a large gap (about 62% closed) but smaller than politics."}
   ]},
   {id:"e2u3-q40", lesson:"e2u3-l12", level:2, q:"Men’s median monthly pay is 2,000 and women’s is 1,640. What is the gender pay gap as a percentage of men’s pay?", options:[
     {t:"18%", ok:true, why:"(2,000 − 1,640) ÷ 2,000 = 360 ÷ 2,000 = 0.18 = 18%."},
     {t:"About 22%", why:"That divides by women’s pay (360 ÷ 1,640). The usual measure divides by men’s pay."},
     {t:"82%", why:"That is women’s pay as a share of men’s. The gap is 100 − 82 = 18."},
     {t:"360%", why:"360 is the money difference, not a percentage."}
   ]},
   {id:"e2u3-q41", lesson:"e2u3-l12", level:1, q:"Who introduced the concept of “doing gender”?", options:[
     {t:"Candace West and Don Zimmerman (1987)", ok:true, why:"Their article argued gender is accomplished in everyday interaction."},
     {t:"Kimberlé Crenshaw (1989)", why:"Crenshaw introduced intersectionality."},
     {t:"Kingsley Davis and Wilbert Moore (1945)", why:"They wrote about stratification."},
     {t:"Edwin Lemert (1951)", why:"Lemert distinguished primary and secondary deviance."}
   ]},
   {id:"e2u3-q42", lesson:"e2u3-l12", level:3, q:"A study finds that a company pays men and women the same for each job, yet its overall median pay gap is 20%. What is the most likely explanation?", options:[
     {t:"Women and men are concentrated in different jobs and levels.", ok:true, why:"For example, there may be fewer women in senior, higher-paid roles. A raw gap can come from occupational segregation and the glass ceiling even when equal pay for equal work is respected."},
     {t:"The figures must be wrong, because equal pay for each job means no overall gap.", why:"The two measures are different; equal pay per job can coexist with a raw gap."},
     {t:"Women are paid less for doing identical jobs.", why:"The study found equal pay for each job, so that’s ruled out here."},
     {t:"The company must be breaking equal pay law.", why:"Equal pay law is about pay for the same or equal work, and the study found that was met. The gap comes from who holds which jobs."}
   ]},
   {id:"e2u3-q43", lesson:"e2u3-l12", level:2, q:"A researcher finds that older women from ethnic minorities earn less than both older white women and younger minority women. Adding up the separate age, gender and ethnicity gaps doesn’t explain the difference. Which concept is she using?", options:[
     {t:"Intersectionality", ok:true, why:"Right. She looks at how age, gender and ethnicity combine, instead of studying each one alone."},
     {t:"Structural mobility", why:"That is about whole groups moving between classes as the economy changes."},
     {t:"Amalgamation", why:"That is groups blending into a new group."},
     {t:"Primary deviance", why:"That is a term from labeling theory about a first rule-breaking act."}
   ]},
   {id:"e2u3-q44", lesson:"e2u3-l12", level:1, q:"According to UN Women, how does the time women and girls spend on unpaid care work compare with men’s?", options:[
     {t:"More than 2.5 times as many hours a day", ok:true, why:"UN Women (2024) reports women and girls spend more than 2.5 times as many hours a day on unpaid care."},
     {t:"About the same", why:"The global data show a large gap."},
     {t:"Half as much", why:"It’s the other way round."},
     {t:"About 1.2 times as much", why:"The gap is far larger: more than 2.5 times as many hours."}
   ]},
   {id:"e2u3-q45", lesson:"e2u3-l12", level:3, q:"Which explanation of the gender division of labor reflects the functionalist perspective? What is its main critique?", options:[
     {t:"Separate roles help families function; critics say this ignores inequality.", ok:true, why:"Critics also say it treats one family form as natural. Parsons’s instrumental (earning) and expressive (caring) roles are the classic functionalist view. It is criticized for ignoring power and change."},
     {t:"Men benefit from women’s unpaid labor; critics say it’s too focused on biology.", why:"That’s a conflict view, and the critique doesn’t fit it."},
     {t:"Gender is done in everyday interaction; critics say it’s a macro theory.", why:"That’s interactionist and it’s a micro theory, so the critique is reversed."},
     {t:"Race, class and gender combine; critics say it ignores gender.", why:"That’s intersectionality, which centers gender along with other positions."}
   ]}
  ]
});

/* Social Science Primers · International Relations Unit 23 · Cooperation, law and the global economy */
ICA.addUnit({
  id:"e2u23", track:"e2", n:23, title:"Cooperation, law and the global economy", icon:"🤝",
  blurb:"How states cooperate without a world government. You will meet the United Nations, regional organizations, international law and its courts, human rights and the responsibility to protect. Then you will look at the rules and arguments behind trade, money and development.",
  goals:[
    "Explain what the United Nations is and is not, how its main organs work, and why the Security Council veto is debated",
    "Compare regional groups such as the EU, the African Union, ASEAN, Mercosur and the Pacific Islands Forum, and say why they differ",
    "Name the sources of international law, tell treaties from custom, and explain why states usually comply without a world police",
    "Tell the two world courts apart, and describe human rights and the responsibility to protect fairly",
    "Explain comparative advantage, tariffs and the WTO, exchange rates, the IMF and the World Bank, and debt crises",
    "Compare three views of who gains from the world economy, and read development and aid figures with care"
  ],
  read:[
    {book:"eir", where:"Chapter 5 “International Law” (Knut Traisbach), Chapter 6 “International Organisations” (Shazelina Z. Abidin), Chapter 8 “Global Political Economy” (Günter Walzenbach), Chapter 10 “Global Poverty and Wealth” (James Arvanitakis & David J. Hornsby) and Chapter 11 “Protecting People” (Alex J. Bellamy)", note:"Short chapters that assume some background. Read each one after the matching lesson: the lessons build the basics first. The reading is extra."},
    {book:"ospol", where:"Chapter 15 “International Law and International Organizations” and Chapter 16 “International Political Economy”", note:"A gentler textbook treatment with many examples. Section numbers are given in each lesson."}
  ],
  lessons:[
  /* ===================== LESSON 1 · The UN: a club with a rulebook ===================== */
  {id:"e2u23-l1", title:"The United Nations: a club with a rulebook", minutes:85,
   hook:{q:"The United Nations began in 1945 with 51 member states. About how many does it have today?", options:["About 110","About 150","193","About 250"], answer:2, reveal:"**193.** Most of today’s members were colonies, or parts of other states, in 1945. South Sudan became the 193rd member in 2011. A state joins when the Security Council recommends it and the General Assembly agrees by a two-thirds vote. This lesson explains what the UN is, what its rulebook says, and what its main parts do."},
   goals:[
     "Explain why the UN was created and why it is not a world government",
     "Use the three principles of Article 2 of the UN Charter to judge simple cases",
     "Name the six main organs and say what each one does",
     "Tell a binding decision from a recommendation, and work out a General Assembly vote"
   ],
   learn:[
    {h:"A club with a rulebook", body:[
      {lead:"Picture a residents’ association for a huge apartment building. Every apartment is independent, and nobody is the landlord. But the residents have signed a shared rulebook, meet in one hall and run some shared services."},
      "That is roughly what the **[[united-nations|United Nations]]** (UN) is. It is an [[intergovernmental-organization|intergovernmental organization]]: its members are [[state|states]], not people. Its rulebook is the **[[un-charter|UN Charter]]**, a treaty signed in San Francisco on **June 26, 1945**. A treaty is a written agreement between states that binds them under international law (Lesson 5 explains treaties). The Charter came into force on **October 24, 1945**, now celebrated as United Nations Day.",
      "The UN was built after the Second World War, and after a failure. The **League of Nations** (founded in 1920) had not stopped aggression in the 1930s. Japan invaded Manchuria in 1931, and Italy invaded Ethiopia in 1935. The United States never joined the League, and several powers left it. The UN’s designers wanted an organization that the great powers would join and stay in.",
      "Article 1 of the Charter lists the UN’s purposes:",
      {list:[
        "keep international peace and security;",
        "build friendly relations based on equal rights and the [[self-determination]] of peoples;",
        "cooperate on economic, social and humanitarian problems, and promote human rights."
      ]}
    ]},
    {h:"Three principles in Article 2", body:[
      "Article 2 sets the rules that members promise to follow. Three of them matter most for this unit.",
      {list:[
        "**Sovereign equality** (2.1): every member is legally equal, whatever its size. This builds on the idea of [[sovereignty]] from Unit 21: each state has the final say over its own territory.",
        "**No threat or use of force** against another state’s territory or independence (2.4). The Charter names two exceptions. One is self-defense against an armed attack (Article 51). The other is force that the Security Council authorizes.",
        "**Non-intervention** (2.7): the UN may not interfere in a state’s own internal business. The exception is action ordered by the Security Council."
      ]},
      {key:"The UN is not a world government. It has no army of its own, it can’t tax anyone, and it can only do what its member states allow. In the language of {{anarchy-ir}}, it works inside anarchy rather than ending it."},
      {h:"Your turn 1"},
      "Use Article 2 and its two exceptions. In your notes, write **allowed** or **not allowed** for each invented case, with the reason. The answers are at the start of the next part.",
      {ol:[
        "Country A’s army is attacked across the border, and A fights back to defend itself.",
        "Country B sends troops into its neighbor because the neighbor insulted B’s leader.",
        "The Security Council authorizes force to stop an invasion, and Country C sends planes.",
        "Country D invades its neighbor to collect an unpaid debt."
      ]}
    ]},
    {h:"The six main organs", body:[
      "**Answers to Your turn 1.** (1) Allowed: self-defense against an armed attack (Article 51). (2) Not allowed: an insult is not an armed attack. (3) Allowed: force authorized by the Security Council. (4) Not allowed: using force to collect a debt is exactly what Article 2.4 bans.",
      "The Charter (Article 7) sets up six main bodies, called **principal organs**. Five are in New York. The court is in The Hague, in the Netherlands.",
      {fig:'<svg viewBox="0 0 340 352"><rect class="d-panel" x="10" y="8" width="320" height="40" rx="8" stroke-width="2"/><text x="170" y="26" text-anchor="middle">UN Charter (1945)</text><text class="s" x="170" y="41" text-anchor="middle">sets up all six organs (Article 7)</text><rect class="d-lup" x="10" y="64" width="155" height="76" rx="8" stroke-width="2"/><text x="87" y="88" text-anchor="middle">General Assembly</text><text class="s" x="87" y="106" text-anchor="middle">all 193 members</text><text class="s" x="87" y="122" text-anchor="middle">one state, one vote</text><rect class="d-rose" x="175" y="64" width="155" height="76" rx="8" stroke-width="2"/><text x="252" y="88" text-anchor="middle">Security Council</text><text class="s" x="252" y="106" text-anchor="middle">15 members, 5 permanent</text><text class="s" x="252" y="122" text-anchor="middle">decisions can bind all</text><rect class="d-gold" x="10" y="154" width="155" height="76" rx="8" stroke-width="2"/><text x="87" y="178" text-anchor="middle">Secretariat</text><text class="s" x="87" y="196" text-anchor="middle">international staff, led</text><text class="s" x="87" y="212" text-anchor="middle">by the Secretary-General</text><rect class="d-sage" x="175" y="154" width="155" height="76" rx="8" stroke-width="2"/><text x="252" y="178" text-anchor="middle">ECOSOC</text><text class="s" x="252" y="196" text-anchor="middle">54 members: economic</text><text class="s" x="252" y="212" text-anchor="middle">and social cooperation</text><rect class="d-soft" x="10" y="244" width="155" height="76" rx="8" stroke-width="2"/><text x="87" y="268" text-anchor="middle">Court of Justice</text><text class="s" x="87" y="286" text-anchor="middle">15 judges, The Hague</text><text class="s" x="87" y="302" text-anchor="middle">disputes between states</text><rect class="d-ink" x="175" y="244" width="155" height="76" rx="8" stroke-width="1.5" stroke-dasharray="5 4" fill="none"/><text x="252" y="268" text-anchor="middle">Trusteeship Council</text><text class="s" x="252" y="286" text-anchor="middle">oversaw trust territories</text><text class="s" x="252" y="302" text-anchor="middle">suspended since 1994</text><text class="s" x="170" y="342" text-anchor="middle">Dashed: still in the Charter, no longer active.</text></svg>', alt:"The UN Charter at the top sets up six organs. The General Assembly has all 193 members, one vote each. The Security Council has 15 members, 5 of them permanent, and its decisions can bind all. The Secretariat is led by the Secretary-General. ECOSOC has 54 members. The International Court of Justice has 15 judges in The Hague. The Trusteeship Council is shown dashed because it suspended work in 1994.", cap:"The UN’s six principal organs. Only the Security Council can make decisions that bind every member."}
    ]},
    {h:"What each organ does", body:[
      {table:[
        ["Organ","Who sits on it","What it does"],
        ["[[general-assembly|General Assembly]]","All 193 members, one vote each","Debates, recommends, approves the budget and elects members of other organs"],
        ["[[security-council|Security Council]]","15 members: 5 permanent, 10 elected for two years","In charge of peace and security; can order sanctions or allow force. Any one of the 5 permanent members can block a decision with a **veto** (Lesson 2)"],
        ["Secretariat","International staff","Runs the UN day to day; led by the [[un-secretary-general|Secretary-General]]"],
        ["Economic and Social Council (ECOSOC)","54 members elected by the Assembly","Coordinates economic, social and environmental work"],
        ["[[international-court-of-justice|International Court of Justice]] (ICJ)","15 judges elected for nine years","Settles legal disputes between states; gives advisory opinions"],
        ["Trusteeship Council","The five permanent Council members","Supervised territories on the way to self-rule; suspended in 1994"]
      ]}
    ]},
    {h:"The Court and the Trusteeship Council", body:[
      "The ICJ’s **judgments** bind the states in the case. Its **advisory opinions** answer legal questions from UN bodies. They are not binding as such, but they carry great legal weight. Lesson 6 looks at the Court more closely.",
      "The Trusteeship Council oversaw “trust territories” such as Tanganyika, Togoland and Western Samoa as they moved toward self-rule. When Palau, the last one, became independent in 1994, the council suspended its work. Its story is part of {{decolonization}}."
    ]},
    {h:"The General Assembly: one state, one vote", body:[
      "The General Assembly is the most representative body. Tuvalu’s vote counts the same as India’s. But most of its resolutions are **recommendations**. They can carry great political weight, and some have shaped international law, but they do not bind states.",
      "The exception is the UN’s own business, such as the budget. Members must pay what the Assembly decides (Article 17).",
      "How many votes does a resolution need? Under Article 18, “important questions” need **two-thirds of the members present and voting**. Examples are recommendations on peace and security, elections to other organs and the budget. Other questions need a simple majority. A state that **abstains** (is present but votes neither yes nor no) does not count as “voting”. Many resolutions pass without any vote, by consensus.",
      {ex:"A resolution on an important question gets 120 yes votes, 30 no votes and 40 abstentions.\nThe states “present and voting” are 120 + 30 = 150. The abstentions are left out.\nTwo-thirds of 150 is 100. It got 120 yes votes, so it passes.\nShare of yes votes: 120 ÷ 150 × 100 = 80%.", label:"Example: an Assembly vote (invented figures)"},
      {h:"Your turn 2"},
      "Another invented resolution on an important question gets **141** yes votes, **7** no votes and **32** abstentions. Work out the share of yes votes among those voting. Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=141+7` and tap **Enter**. Expected: **148**. In A2 type `=141/A1*100`. Round to one decimal place. Always start with `=`. Tap **Back to the lesson** to return. Then write in your notes: does it pass, and does it bind the states? The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: a General Assembly vote (practice sheet)"}
    ]},
    {h:"The Secretariat and the wider UN family", body:[
      "**Answer to Your turn 2.** A2 shows **95.27…**, about **95.3%**. That is more than two-thirds (about 66.7%), so it passes. It is still a recommendation: it does not legally bind the states.",
      "The **Secretariat** is the UN’s staff. The [[un-secretary-general|Secretary-General]] leads it. The General Assembly appoints the Secretary-General when the Security Council recommends someone (Article 97). By custom, a term lasts five years. The job carries moral authority. Under Article 99, the Secretary-General can bring any threat to peace to the Security Council’s attention. But the Secretary-General can’t command states.",
      "“The UN” often means the whole **UN system**, which is much bigger than the six organs:",
      {list:[
        "**Funds and programs** set up by the UN itself. Examples are UNICEF (for children), the UN Development Programme (UNDP), the World Food Programme (WFP) and the UN refugee agency (UNHCR).",
        "**[[specialized-agency|Specialized agencies]]**: separate organizations with their own members, budgets and governing bodies, linked to the UN by agreements. Examples are WHO (health), the ILO (work) and UNESCO (education, science and culture). The [[imf|IMF]] and the [[world-bank|World Bank]] are agencies too (Lesson 10)."
      ]},
      "Some agencies are older than the UN. The International Telecommunication Union (ITU) dates from 1865, and the Universal Postal Union (UPU) from 1874. They touch daily life in small ways. A postcard crosses borders under UPU rules. Phones and satellites share radio frequencies coordinated through the ITU.",
      {tip:"When a news story says “the UN said…”, ask which part of the UN. Was it the Secretary-General, the Security Council, the General Assembly, an agency like WHO, or an independent expert? They have very different powers."},
      {h:"Your turn 3"},
      "Read four invented headlines. In your notes, write which part of the UN acted, and whether the decision **binds** states or is **advice or a recommendation**. The answers are at the start of the next part.",
      {ol:[
        "“UN health body issues new guidance on a virus.”",
        "“UN Council orders arms embargo on Country X under Chapter VII.”",
        "“UN members vote 150–10 to call for a ceasefire.”",
        "“UN chief warns Council of growing threat in region.”"
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answers to Your turn 3.** (1) WHO, a specialized agency: advice. (2) The Security Council: binding (Lesson 2 explains Chapter VII). (3) The General Assembly: a recommendation. (4) The Secretary-General, using Article 99: a warning, not a decision.",
      {list:[
        "“**The UN ordered…**” Usually only the Security Council can order. The Assembly and the agencies recommend, advise or help.",
        "“**The Secretary-General runs the world.**” The Secretary-General runs the UN’s staff and has moral authority. But the Secretary-General can’t give orders to states.",
        "“**The UN failed, so it is useless.**” Its failures are real and well documented (Lesson 8). But some of its bodies also do work that rarely makes headlines, from vaccine programs to air safety rules. A fair judgment asks: which body, at what task, compared with what?"
      ]},
      {key:"Realists see the UN as a stage where great powers act. {{liberalism-ir|Liberals}} see an institution that makes cooperation cheaper. {{constructivism|Constructivists}} see a place where norms such as self-determination spread. Each lens, from Unit 22, notices something real."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["united-nations","un-charter","general-assembly","security-council"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["un-secretary-general","specialized-agency","international-court-of-justice","advisory-opinion"]}
    ]}
   ],
   try:[
    {id:"e2u23-l1-x1", after:1, type:"mcq", q:"Article 2 of the Charter bans the threat or use of force against other states. Which situation does the Charter itself accept as an exception?", options:[
      {t:"A state defends itself against an armed attack, or uses force authorized by the Security Council", ok:true, why:"Right. Article 51 keeps the right of self-defense against an armed attack, and Chapter VII lets the Security Council authorize force. Those are the two exceptions the Charter names."},
      {t:"A state uses force because the General Assembly passed a resolution that criticizes its neighbor", why:"General Assembly resolutions are recommendations. The Charter gives the Assembly no power to authorize force against a state."},
      {t:"A state using force to collect an unpaid debt from another state", why:"Using force to collect debts is exactly the kind of force Article 2.4 forbids; it is not an exception."},
      {t:"Any state using force as long as it informs the Secretary-General first", why:"Telling the Secretary-General doesn’t make force lawful. The Secretary-General has no power to allow force at all."}
    ]},
    {id:"e2u23-l1-x2", after:3, type:"match", q:"Match each UN organ with what it does.", pairs:[
      ["General Assembly","Every member has one vote; it debates, recommends and approves the budget","All 193 members sit in the Assembly with equal votes, and most of its resolutions are recommendations."],
      ["Security Council","Can make decisions that bind every member on peace and security","Under Article 25, members agree to carry out the Council’s decisions."],
      ["Secretariat","International staff who run the UN day to day","Led by the Secretary-General, the Secretariat is the UN’s administration."],
      ["International Court of Justice","Settles legal disputes between states","The ICJ in The Hague hears cases between states, not individuals."],
      ["Trusteeship Council","Supervised territories moving toward self-rule, now suspended","It suspended work in 1994 when Palau, the last trust territory, became independent."]
    ]},
    {id:"e2u23-l1-x9", after:5, type:"number", q:"An invented General Assembly resolution on an important question gets 90 yes votes, 50 no votes and 50 abstentions. What percentage of the members present and voting said yes? Round to one decimal place.", answer:64.3, tol:0.1, unit:"%", why:"Abstentions don’t count as voting, so those voting are 90 + 50 = 140. Then 90 ÷ 140 × 100 = **64.3%**. That is less than two-thirds (66.7%), so the resolution **fails**, even though more states voted yes than no.", wrongs:[
      {v:47.4, tol:0.1, why:"That divides by 190, which counts the abstentions. Under Article 18, abstaining states are not “present and voting”, so divide by 90 + 50 = 140."},
      {v:35.7, tol:0.1, why:"That is the share of **no** votes (50 ÷ 140). The question asks for the yes share: 90 ÷ 140."},
      {v:180, tol:0.5, why:"That divides 90 by 50. The yes share is yes votes divided by everyone voting: 90 ÷ (90 + 50) × 100."}
    ], hint2:"Add the yes and no votes to find who is voting. Then divide the yes votes by that number and multiply by 100."},
    {id:"e2u23-l1-x10", after:6, type:"sort", q:"Who does each job in the UN system?", buckets:["Secretary-General","General Assembly","A specialized agency"], items:[
      {t:"Warns the Security Council about a growing threat to peace", b:0, why:"Article 99 lets the Secretary-General bring threats to the Council’s attention."},
      {t:"Leads the UN’s international staff", b:0, why:"The Secretary-General is the UN’s chief administrative officer."},
      {t:"Approves the budget and decides each member’s share", b:1, why:"Budget decisions are the Assembly’s, and they bind members (Article 17)."},
      {t:"Appoints a new Secretary-General after the Council recommends one", b:1, why:"Article 97: the Assembly appoints on the Council’s recommendation."},
      {t:"Sets international rules for sending letters and parcels", b:2, why:"The Universal Postal Union, a specialized agency, does this."},
      {t:"Gives health guidance to governments about a new virus", b:2, why:"The World Health Organization is a specialized agency with its own members and budget."}
    ]},
    {id:"e2u23-l1-x8", after:7, type:"explain", q:"A headline calls the UN ‘a world government that failed’. Explain why the UN is not a world government, using what the Charter lets it do and not do.", size:"4–5 sentences", model:"The UN is an intergovernmental organization. Its members are sovereign states, bound by the Charter, a treaty. It has no army of its own. It can’t tax anyone, and it can only do what its members allow. Most General Assembly resolutions are recommendations. Article 2(7) bars the UN from interfering in matters essentially within a state’s domestic jurisdiction. Only the Security Council can take binding decisions on peace and security. Any of its five permanent members can block them with a veto. So the UN works inside anarchy rather than abolishing it.", points:["Says the UN’s members are sovereign states bound by a treaty", "Notes it has no army of its own and can’t tax", "Explains that most General Assembly resolutions are recommendations", "Explains that only the Security Council can bind, subject to the veto"]}
   ],
   apply:{intro:"Look at the UN as it really works, using its free public websites. No account is needed.", tasks:[
     {t:"Find three UN bodies in your everyday life", how:["Think about something you used this week: a letter or parcel, a flight, a phone call, food labels, a vaccine record.","Search for which UN agency sets or coordinates international standards for it. Examples: ITU, UPU, ICAO (flights), WHO, FAO (food).","Check on the agency’s own website what it does and who its members are."], write:"Three things you used, the agency linked to each, and what the agency does (in your own words)…"},
     {t:"Check one “the UN said” news story", how:["Find a recent news story that says “the UN” did or said something.","Work out which part of the UN it was. Was it the Secretary-General, the Security Council, the General Assembly, an agency, or an independent expert?","Decide whether it was a binding decision, a recommendation, advice or a warning."], write:"The story… Which part of the UN… Binding, recommendation, advice or warning… How I could tell…"}
   ], proof:"Three UN agencies linked to your daily life. One news story where you named the part of the UN that acted and said whether its decision binds."},
   read:[
     {book:"eir", where:"Chapter 6 “International Organisations” (Shazelina Z. Abidin)", note:"Read it after Lesson 2: it adds why states create international organizations and how much independence they have."},
     {book:"ospol", where:"Section 15.1 “The Problem of Global Governance” and Section 15.3 “The United Nations and Global Intergovernmental Organizations (IGOs)”", note:"A gentle overview of the UN’s structure with more examples."}
   ]
  },
  /* ===================== LESSON 2 · The Security Council, the veto and reform ===================== */
  {id:"e2u23-l6", title:"The Security Council, the veto and UN reform", minutes:85,
   hook:{q:"The UN Charter still names five permanent members of the Security Council. Two of the names in that text no longer match the governments that hold the seats. Which two?", options:["The “Republic of China” and the “Union of Soviet Socialist Republics”","France and the United Kingdom","The United States and India","None: the text is updated every time a government changes"], answer:0, reveal:"**The Republic of China and the USSR.** Article 23 still uses the names of 1945. It was amended in 1965 to add seats, but the names were never updated. In 1971 a General Assembly resolution gave China’s seat to the People’s Republic of China. In 1991 Russia took over the Soviet Union’s seat. Changing the Charter is very hard, which is one reason the United Nations still looks a lot like the world of 1945. This lesson explains how the Council works and why people argue about reforming it."},
   goals:[
     "Work out whether a Security Council resolution passes",
     "Tell Chapter VI action from Chapter VII action",
     "Present the arguments for and against the veto fairly",
     "Calculate a member’s share of the UN budget, and describe the main reform positions"
   ],
   learn:[
    {h:"The Council’s special power", body:[
      {lead:"In Lesson 1 most UN bodies could only recommend. One body is different."},
      "The [[security-council|Security Council]] has the main responsibility for international peace and security. Under Article 25 of the Charter, members agree to “accept and carry out” its decisions. No other UN body has that power over peace and war.",
      "Its **five permanent members** (often called the **P5**) are China, France, Russia, the United Kingdom and the United States. They were the main winning powers of 1945. The General Assembly elects the other **ten** members for two-year terms. The seats are shared out by region:",
      {table:[
        ["Region","Elected seats"],
        ["Africa","3"],
        ["Asia-Pacific","2"],
        ["Eastern Europe","1"],
        ["Latin America and the Caribbean","2"],
        ["Western Europe and other states","2"]
      ]},
      "The Council grew from 11 to 15 members in 1965. This is its only enlargement so far."
    ]},
    {h:"Counting a vote", body:[
      "Article 27 sets the voting rule. A **procedural** decision, such as setting the agenda, needs nine “yes” votes. Every other decision needs **nine “yes” votes and no “no” vote from any permanent member**. A “no” from one of the five is the [[veto]].",
      "Since the Council’s early years, a permanent member that **abstains** has not been treated as vetoing. The ICJ accepted this practice in 1971.",
      {ex:"A draft resolution gets 13 votes in favor, 1 against and 1 abstention.\n1. If the “no” came from an elected member: 13 is at least 9, and no permanent member voted no. So it passes.\n2. If the “no” came from a permanent member: that is a veto. So it fails, even with 13 in favor.\n3. If instead 8 vote yes and 7 abstain: it fails. It never reached nine yes votes.", label:"Example: counting a vote"},
      {h:"Your turn 1"},
      "Build a small vote counter. Open the practice sheet. Tap **Clear the sheet** first, then tap it again to confirm. In A1 to A5, type the votes of the five permanent members, tapping **Enter** after each one: `Y`, `Y`, `A`, `Y`, `Y` (Y means yes, N means no and A means abstain). In A6, type the number of elected members voting yes: `6`. Then type these three formulas:",
      {ex:"A7: =COUNTIF(A1:A5,\"Y\")+A6\nA8: =COUNTIF(A1:A5,\"N\")\nA9: =IF(AND(A7>=9,A8=0),\"passes\",\"fails\")", label:"Type these formulas", mono:true},
      "A7 counts all the yes votes. A8 counts the permanent members’ no votes. A9 applies Article 27. Expected: A7 **10**, A8 **0**, A9 **passes**. Now change A3 from `A` to `N`. Write in your notes what A9 shows, and why. Then change A3 back to `A`, and change A6 to `4`. Write what A9 shows now. Tap **Back to the lesson** to return. The answers are at the start of the next part.",
      {lab:"practice", t:"Your turn 1: a Security Council vote counter (practice sheet)"}
    ]},
    {h:"What the Council can do", body:[
      "**Answer to Your turn 1.** With A3 = N, A9 shows **fails**: one permanent “no” is a veto, even with 10 yes votes. With A3 = A and A6 = 4, A7 shows 8 and A9 shows **fails**: there are no vetoes, but only 8 yes votes.",
      "The Charter gives the Council two main sets of tools.",
      {list:[
        "**Chapter VI**: encourage peaceful settlement. For example, the Council can call for talks, investigate a dispute or send a mediator. These are recommendations.",
        "**Chapter VII**: first, the Council decides that there is a threat to the peace (Article 39). Then it can order measures without force, such as [[sanctions]], arms embargoes or travel bans (Article 41). Or it can authorize the use of force (Article 42). Chapter VII decisions bind every member."
      ]},
      "The Council also sets up peace operations, which you will meet in Unit 24 as {{peacekeeping}}. The soldiers wear blue helmets, but they belong to national armies lent to the UN. The Charter planned agreements that would give the Council its own forces (Article 43), but they were never made.",
      {h:"Your turn 2"},
      "In your notes, write **Chapter VI** or **Chapter VII** for each invented Council action. The answers are at the start of the next part.",
      {ol:[
        "The Council asks two governments to start talks and offers a mediator.",
        "The Council decides a war is a threat to the peace and bans all arms sales to both sides.",
        "The Council freezes the bank accounts of leaders who organized attacks on civilians.",
        "The Council sends a team to find the facts about a border dispute."
      ]}
    ]},
    {h:"Why the veto exists, and why it is debated", body:[
      "**Answers to Your turn 2.** (1) Chapter VI: peaceful settlement. (2) Chapter VII: a threat to the peace and an arms embargo. (3) Chapter VII: sanctions under Article 41. (4) Chapter VI: investigating a dispute.",
      "The founders’ bargain was simple. The great powers would only join an organization that could not act against their vital interests. A {{realism|realist}} reads this as power written into law. **Defenders** add that the veto keeps the strongest states inside the system instead of walking out, as several did from the League. It also stops the Council from ordering action that a great power would fight.",
      "**Critics** say the veto lets a permanent member block action on a crisis even when it, or an ally, is involved. They add that permanent membership is frozen in the shape of 1945. Counting vetoes understates their effect. The threat of a veto often stops a draft from ever reaching a vote, which some call the “hidden veto”.",
      "The General Assembly has tried workarounds. The 1950 [[uniting-for-peace|“Uniting for Peace”]] resolution says the Assembly can **recommend** collective action when a veto leaves the Council stuck. Since a 2022 resolution, the Assembly also meets automatically to debate any veto. The state that used the veto is invited to explain itself.",
      {h:"Your turn 3"},
      "Write 3 to 5 sentences in your notes that present **both** views of the veto fairly. Don’t say which side is right. Check your writing against this list:",
      {list:[
        "It gives one reason the founders created the veto.",
        "It gives one argument that defenders make today.",
        "It gives one argument that critics make.",
        "It names one workaround the General Assembly has tried."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Who pays, and how much", body:[
      "**Model answer to Your turn 3.** The founders gave the five great powers of 1945 a veto because they would only join if the UN could not act against them. Defenders say the veto keeps the strongest states inside the system and stops the Council from ordering action a great power would fight. Critics say it lets a permanent member block action on crises that involve it or its allies. They also say the permanent seats reflect 1945, not today. Since 2022 the General Assembly meets to debate every veto.",
      "The UN has several pots of money. The **regular budget** pays for the Secretariat and core work. Each member pays a share set by the General Assembly every three years, called the **scale of assessments**. It is based mainly on each country’s share of world income, with adjustments for poorer countries.",
      {table:[
        ["Rule in the 2025–2027 scale","Share of the regular budget"],
        ["Highest share allowed (the ceiling), paid by the United States","22%"],
        ["China","20.004%"],
        ["Japan","6.930%"],
        ["Least developed countries pay no more than","0.01%"],
        ["Lowest share anyone pays (the floor)","0.001%"]
      ]},
      {ex:"Imagine the regular budget for a year is US$3,000 million (invented figure).\nThe US share: 22% of 3,000 = 0.22 × 3,000 = US$660 million.\nThe floor: 0.001% of 3,000 = 0.00001 × 3,000 = US$0.03 million, or US$30,000.", label:"Example: assessed shares"}
    ]},
    {h:"Voluntary money and influence", body:[
      "Peacekeeping has a separate, larger budget. Much of the rest of the UN system runs on **voluntary contributions**, often earmarked (set aside) by donors for particular projects. This gives big donors extra influence over priorities. When large contributors pay late or cut voluntary funding, programs shrink. In 2025, during a serious cash shortage, the Secretary-General launched a reform and cost-cutting effort called **UN80**, after the UN’s 80th anniversary.",
      {warn:"Assessed shares follow ability to pay. They don’t buy votes. In the General Assembly, the state paying 22% and the state paying 0.001% each have one vote."}
    ]},
    {h:"Reform: a club that kept growing", body:[
      "The UN of 1945 had 51 members, mostly from Europe and the Americas. As colonies won independence, membership grew fast. Seventeen new states joined in 1960 alone, most of them African.",
      {fig:'<svg viewBox="0 0 340 372"><text x="170" y="20" text-anchor="middle">UN member states</text><g class="s"><text x="12" y="49">1945</text><text x="12" y="83">1955</text><text x="12" y="117">1960</text><text x="12" y="151">1970</text><text x="12" y="185">1980</text><text x="12" y="219">1990</text><text x="12" y="253">2000</text><text x="12" y="287">2011</text></g><g class="d-lup" stroke-width="1.5"><rect x="56" y="34" width="61" height="20" rx="3"/><rect x="56" y="68" width="91" height="20" rx="3"/><rect x="56" y="102" width="118" height="20" rx="3"/><rect x="56" y="136" width="151" height="20" rx="3"/><rect x="56" y="170" width="184" height="20" rx="3"/><rect x="56" y="204" width="190" height="20" rx="3"/><rect x="56" y="238" width="225" height="20" rx="3"/><rect x="56" y="272" width="230" height="20" rx="3"/></g><text x="123" y="49">51</text><text x="153" y="83">76</text><text x="180" y="117">99</text><text x="213" y="151">127</text><text x="246" y="185">154</text><text x="252" y="219">159</text><text x="287" y="253">189</text><text x="292" y="287">193</text><text class="s" x="170" y="322" text-anchor="middle">Big jumps: decolonization (1955–1980) and new</text><text class="s" x="170" y="338" text-anchor="middle">states after the Cold War (1990s). South Sudan</text><text class="s" x="170" y="354" text-anchor="middle">became the 193rd member in 2011.</text></svg>', alt:"Bar chart of UN membership: 51 in 1945, 76 in 1955, 99 in 1960, 127 in 1970, 154 in 1980, 159 in 1990, 189 in 2000 and 193 in 2011.", cap:"Source: United Nations, “Growth in United Nations membership”. Most of today’s members were colonies or parts of other states in 1945."},
      "The General Assembly changed with its members. Newly independent states formed groups such as the Group of 77 (founded in 1964), which pushed decolonization and development up the agenda. The Security Council changed much less. Africa, with 54 UN members, has no permanent seat.",
      {h:"The main reform positions"},
      {list:[
        "The **G4** (Brazil, Germany, India and Japan) seek permanent seats for themselves. They also support new permanent seats for Africa.",
        "**Uniting for Consensus**, a group that includes Italy, Pakistan, Argentina, Mexico and the Republic of Korea, opposes new permanent seats. It prefers more elected seats, some with longer terms.",
        "The **African Union’s common position** (the 2005 Ezulwini Consensus) asks for two permanent African seats with all the rights of current members, including the veto while it exists. It also asks for more elected seats for Africa."
      ]},
      "Any change needs a Charter amendment. That takes a two-thirds vote in the General Assembly. Then two-thirds of members must ratify it (formally approve it at home), **including all five permanent members** (Article 108). So each of the five can block reform. This is one reason talks have continued for decades without agreement.",
      {key:"The Security Council is the only UN body that can bind every member, and five states can block it. Supporters see a price worth paying to keep great powers inside; critics see a system frozen in 1945."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["security-council","veto","sanctions","uniting-for-peace"]}
    ]}
   ],
   try:[
    {id:"e2u23-l1-x3", after:1, type:"mcq", q:"A draft Security Council resolution gets 12 votes in favor. One permanent member votes against, and two elected members abstain. What happens?", options:[
      {t:"It fails, because a permanent member voted no", ok:true, why:"Correct. A substantive resolution needs nine yes votes and no “no” vote from a permanent member. The permanent member’s no vote is a veto."},
      {t:"It passes, because 12 is more than the nine votes needed", why:"Nine votes are necessary but not enough: a “no” from any of the five permanent members blocks the resolution."},
      {t:"It passes, because only abstentions by permanent members count as vetoes", why:"It’s the other way around. By long practice a permanent member’s abstention does not block a resolution; its “no” vote does."},
      {t:"It goes to the General Assembly, which decides automatically", why:"Since 2022 the Assembly meets to debate a veto, but it doesn’t take over the decision. It can only recommend."}
    ]},
    {id:"e2u23-l1-x4", after:2, type:"sort", q:"Sort each item: does it legally bind the states concerned, or is it a recommendation or opinion?", buckets:["Legally binding","Recommendation or opinion"], items:[
      {t:"A Security Council decision under Chapter VII imposing an arms embargo", b:0, why:"Chapter VII decisions bind all members under Article 25."},
      {t:"A General Assembly resolution calling on states to protect migrant workers", b:1, why:"On matters like this the Assembly makes recommendations. They carry political weight but don’t bind."},
      {t:"The General Assembly’s decision on how much each member pays to the regular budget", b:0, why:"Budget matters are the exception. Article 17 says members must pay what the Assembly shares out among them."},
      {t:"A judgment of the International Court of Justice in a case between two states", b:0, why:"A judgment binds the parties to that case (Article 94 of the Charter, Article 59 of the Court’s Statute)."},
      {t:"An advisory opinion of the International Court of Justice", b:1, why:"Advisory opinions are not binding as such, though they are treated as authoritative statements of the law."},
      {t:"A Secretary-General’s report recommending more aid for a region", b:1, why:"The Secretary-General can advise and warn, but has no power to bind states."}
    ]},
    {id:"e2u23-l1-x6", after:3, type:"spot", q:"A student wrote this news summary. Tap the claims that get the UN wrong.", ask:"gets the UN wrong", parts:[
      "“The UN, ",
      {t:"which acts as the world’s government,", flag:true, why:"The UN is an organization of sovereign states with no power to tax, legislate for or command them. It is not a world government."},
      " has ",
      {t:"193 member states.", flag:false, why:"Correct: South Sudan became the 193rd member in 2011."},
      " Yesterday ",
      {t:"the General Assembly ordered both countries to withdraw their troops,", flag:true, why:"The Assembly can call on or recommend; it can’t order. Binding orders on peace and security come from the Security Council."},
      " and ",
      {t:"the Secretary-General vetoed a rival proposal.", flag:true, why:"The Secretary-General has no vote and no veto. Only the five permanent members of the Security Council have a veto."},
      " Earlier, a Security Council resolution ",
      {t:"passed with nine votes in favor while two permanent members abstained.", flag:false, why:"This can be right: nine yes votes is enough, and by long practice an abstention by a permanent member isn’t a veto."},
      " The Council’s ",
      {t:"five permanent members are China, France, Russia, the United Kingdom and the United States.", flag:false, why:"Correct. These are the P5."},
      "”"
    ]},
    {id:"e2u23-l1-x5", after:4, type:"number", q:"Imagine (invented figures) that the UN regular budget for a year is US$3,200 million. A country’s assessed share is 0.5%. How much does it owe, in millions of US dollars?", answer:16, tol:0.01, unit:"million US$", why:"0.5% means 0.5 ÷ 100 = 0.005. Then 0.005 × 3,200 million = 16 million US dollars.", wrongs:[
      {v:1600, tol:0.5, why:"That multiplies by 0.5 instead of 0.5%. A percentage must be divided by 100 first: 0.5% = 0.005."},
      {v:160, tol:0.5, why:"That uses 5% (0.05) instead of 0.5% (0.005). Check the decimal point."},
      {v:1.6, tol:0.01, why:"That uses 0.05% (0.0005). 0.5% is ten times larger: 0.005 × 3,200 = 16."}
    ], hint2:"Turn the percentage into a decimal by dividing by 100, then multiply by the budget."},
    {id:"e2u23-l1-x7", after:6, type:"order", q:"Put these events in the order they happened.", items:[
      {t:"The League of Nations is founded", why:"1920, after the First World War."},
      {t:"The UN Charter is signed in San Francisco", why:"June 26, 1945."},
      {t:"The Charter enters into force", why:"October 24, 1945, once enough states, including the five permanent members, had ratified it."},
      {t:"The Security Council grows from 11 to 15 members", why:"1965, the Council’s only enlargement so far."},
      {t:"The Trusteeship Council suspends its work", why:"1994, after Palau, the last trust territory, became independent."},
      {t:"South Sudan becomes the 193rd member", why:"2011, the most recent new member."}
    ]}
   ],
   apply:{intro:"Watch the Council at work, and compare views on reform. The UN’s press and meetings pages are free and need no account.", tasks:[
     {t:"Read one Security Council meeting record", how:["Open the UN’s press site (press.un.org) and choose coverage of “Security Council” meetings. Or search the web for “Security Council meetings coverage” plus this month.","Pick one meeting that ended in a vote.","Note the vote: how many in favor, against and abstaining, and whether any permanent member voted no.","Read one or two statements: what reasons did states give for their vote?"], write:"Meeting date and topic… The vote count… Passed or failed, and why… One reason a state gave…"},
     {t:"Compare two views of reform", how:["Search for short official statements on Security Council reform from two countries or groups. For example, try the G4, Uniting for Consensus or the African Union.","Note what each one wants: new permanent seats, more elected seats, changes to the veto.","Note the reasons each gives. Don’t decide who is right; describe the arguments."], write:"Group 1: what it wants and why… Group 2: what it wants and why… What they agree on…"}
   ], proof:"Notes on one real Council vote and the reasons states gave. A neutral summary of two reform positions."},
   read:[
     {book:"ospol", where:"Section 15.3 “The United Nations and Global Intergovernmental Organizations (IGOs)”", note:"For more on the Security Council, its powers and the veto."}
   ]
  },
  /* ===================== LESSON 3 · Why neighbors organize, and how deeply ===================== */
  {id:"e2u23-l2", title:"Regional organizations: why neighbors organize, and how deeply", minutes:85,
   hook:{q:"How many official languages does the European Union work in?", options:["2: English and French","6, the same as the UN","24","1: English"], answer:2, reveal:"**24.** EU laws are published in all of them. Anyone can write to the EU institutions in any of the 24 and get a reply in the same language. That shows how much the EU’s members have built together: shared laws must be readable by everyone they bind. Other regional organizations chose much lighter designs. This lesson explains the choices."},
   goals:[
     "Give the main reasons states form regional organizations",
     "Tell intergovernmental from supranational designs",
     "Place free trade areas, customs unions, common markets and monetary unions on a ladder, and explain rules of origin",
     "Describe how the EU pooled sovereignty, and compare two explanations of why"
   ],
   learn:[
    {h:"Why neighbors organize", body:[
      {lead:"Think of the households on one street. They can’t vote on each other’s lives, but they share a road, drains and a noise problem. Together they also have a louder voice at the town council."},
      "States feel the same pull toward their neighbors. [[regionalism|Regionalism]] means states in one part of the world building shared organizations and rules. The usual reasons are:",
      {list:[
        "**Trade**: a bigger market for local firms, and cheaper goods when border taxes fall.",
        "**Peace among neighbors**: many regional bodies began as ways to stop old rivals fighting.",
        "**A louder voice**: small and middle-sized states bargain better together, at the UN, at trade talks or with great powers.",
        "**Shared problems**: rivers, fisheries, migration, disease and disasters cross borders.",
        "**Identity**: a sense of being “African”, “Southeast Asian” or “Pacific” that leaders want to express."
      ]},
      "The UN Charter welcomes this. Chapter VIII encourages “regional arrangements” to settle local disputes peacefully. But it keeps the Security Council in charge of any use of force.",
      {h:"Your turn 1"},
      "Here are five invented news items. In your notes, write the main reason for regional cooperation that each one shows: trade, peace, voice, shared problems or identity. The answers are at the start of the next part.",
      {ol:[
        "Four river states agree to share data on floods.",
        "A regional group speaks with one voice at a world trade meeting.",
        "Two old rivals open their border and remove taxes on each other’s goods.",
        "Leaders launch a regional youth festival “to celebrate who we are”.",
        "A regional body sends mediators when fighting breaks out between two members."
      ]}
    ]},
    {h:"Who has the final say?", body:[
      "**Answers to Your turn 1.** (1) Shared problems. (2) A louder voice. (3) Trade (and also peace between old rivals). (4) Identity. (5) Peace among neighbors.",
      "The most important question about any regional organization is **who has the final say**.",
      {list:[
        "**[[intergovernmentalism|Intergovernmental]]** bodies keep decisions in the hands of member governments, often by **consensus** (everyone must agree), so each member can block a decision. States cooperate but give up little [[sovereignty]].",
        "**[[supranationalism|Supranational]]** bodies have institutions above the states. These can make, enforce or interpret rules that bind members, sometimes by majority vote. Members **pool sovereignty**: they share some decisions that they used to make alone."
      ]},
      "Most organizations mix the two. The European Union is the most supranational. Most others are mainly intergovernmental.",
      {h:"Your turn 2"},
      "Read this invented organization. In your notes, write whether each feature is **intergovernmental** or **supranational**, and then say which design the organization mainly has. The answer is at the start of the next part.",
      {ex:"The Riverland Union\n1. Leaders meet twice a year and decide by consensus.\n2. A small secretariat books rooms and writes reports.\n3. A Riverland Court can rule that a member broke the union’s fishing rules, and its rulings bind.\n4. Any member can leave with six months’ notice.", label:"Your turn 2: an invented organization"}
    ]},
    {h:"A ladder of economic integration", body:[
      "**Answer to Your turn 2.** (1) Intergovernmental: consensus lets each government block. (2) Intergovernmental: the secretariat serves governments and makes no rules. (3) Supranational: a court above the states with binding rulings. (4) Intergovernmental: states keep control of membership. So the Riverland Union is **mainly intergovernmental**, with one supranational part, the court.",
      "Economists describe steps of economic integration. Each step adds a layer of shared rules on top of the one before. A **tariff** is a tax on imported goods (Lesson 9 says more).",
      {fig:'<svg viewBox="0 0 340 384"><defs><marker id="e2u23-l2-a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><path class="d-ink" d="M22 352 L22 30" stroke-width="2" marker-end="url(#e2u23-l2-a)"/><text class="s" x="14" y="20">more pooling</text><rect class="d-sage" x="40" y="286" width="290" height="66" rx="8" stroke-width="2"/><text x="52" y="306">1 Free trade area</text><text class="s" x="52" y="324">no tariffs between members; each</text><text class="s" x="52" y="340">keeps its own tariffs on outsiders</text><rect class="d-gold" x="40" y="208" width="290" height="66" rx="8" stroke-width="2"/><text x="52" y="228">2 Customs union</text><text class="s" x="52" y="246">+ one common tariff on goods from</text><text class="s" x="52" y="262">outside (Mercosur aims for this)</text><rect class="d-lup" x="40" y="130" width="290" height="66" rx="8" stroke-width="2"/><text x="52" y="150">3 Common market</text><text class="s" x="52" y="168">+ free movement of services, money</text><text class="s" x="52" y="184">and people (the EU single market)</text><rect class="d-rose" x="40" y="52" width="290" height="66" rx="8" stroke-width="2"/><text x="52" y="72">4 Economic and monetary union</text><text class="s" x="52" y="90">+ a shared currency and central bank</text><text class="s" x="52" y="106">(the euro area, inside the EU)</text><text class="s" x="185" y="374" text-anchor="middle">Real organizations rarely fit one step exactly.</text></svg>', alt:"A ladder of four steps, from bottom to top. Free trade area: no tariffs between members, and each keeps its own outside tariffs. Customs union: adds a common outside tariff, as Mercosur aims for. Common market: adds free movement of services, money and people, as in the EU single market. Economic and monetary union: adds a shared currency and central bank, as in the euro area.", cap:"Each step up means members share more decisions. Examples of free trade areas include the ASEAN Free Trade Area and the African Continental Free Trade Area."}
    ]},
    {h:"Why climb past step 1?", body:[
      "In a [[free-trade-area|free trade area]], each member keeps its own tariff on goods from outside. So an importer can bring goods in through the member with the lowest outside tariff, then move them on to the others tax-free. Members stop this with **[[rules-of-origin|rules of origin]]**: rules that decide where a product was really made, so only goods made inside the area travel tax-free.",
      "A [[customs-union|customs union]] solves the problem another way. Members agree on one common tariff on goods from outside, so every door costs the same. But then they must negotiate trade deals with outsiders together. A [[common-market|common market]] adds free movement of services, money and people. A [[monetary-union|monetary union]] adds a shared currency.",
      {tip:"The steps describe economics, not success. A free trade area that works well is not a “failed” common market. Members choose the depth they want."},
      {h:"Your turn 3"},
      "Invented figures. Countries P and Q have a free trade area but no rules of origin. P charges a 4% tariff on car parts from outside; Q charges 12%. An importer wants to sell US$10,000 of foreign car parts in Q. How much tariff does it save by bringing them in through P? Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. In A1 type `=10000*12/100` and tap **Enter**. In A2 type `=10000*4/100`. In A3 type `=A1-A2`. Always start with `=`. Tap **Back to the lesson** to return. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 3: the cheapest door (practice sheet)"}
    ]},
    {h:"The European Union: pooling sovereignty", body:[
      "**Answer to Your turn 3.** A1 shows **1200** (the tariff through Q), A2 shows **400** (through P), and A3 shows **800**. The importer saves **US$800** by using P’s door. That lost tax is why free trade areas need rules of origin, and why some members move up to a customs union.",
      "Europe’s project began with coal and steel, the raw materials of war. On May 9, 1950, the French foreign minister Robert Schuman proposed putting French and German coal and steel under a shared authority. The aim was to make war between them “materially impossible”. In 1951 six states (Belgium, France, West Germany, Italy, Luxembourg and the Netherlands) created the European Coal and Steel Community.",
      {list:[
        "**1957**: the Treaties of Rome create the European Economic Community.",
        "**1979**: the first direct elections to the European Parliament.",
        "**1992**: the Maastricht Treaty creates the [[european-union|European Union]] (in force in 1993).",
        "**1999–2002**: the euro is introduced. Bulgaria became the 21st member to use it in January 2026.",
        "**2020**: the United Kingdom leaves. The EU now has **27** members."
      ]},
      "The EU has institutions with real power above its members:",
      {list:[
        "The **European Commission** proposes laws and checks that members follow them.",
        "Two bodies usually make laws together. One is the **Council of the EU**, made up of ministers from each government. The other is the **European Parliament**, which voters elect.",
        "The **Court of Justice of the EU** has ruled since the 1960s that EU law comes first. Where EU law and national law clash, in the areas the treaties cover, EU law wins."
      ]}
    ]},
    {h:"Why did Europe go so far?", body:[
      "Scholars still argue about **why** Europe integrated so far. Two classic answers:",
      {list:[
        "**[[neofunctionalism|Neofunctionalists]]** follow Ernst Haas’s *The Uniting of Europe* (1958). They stress **spillover**: cooperation in one sector creates pressure to cooperate in the next. Shared rules on coal and steel, in their view, led to shared rules on transport, competition and, later, money.",
        "**Intergovernmentalists** reply that governments stayed in charge. In their view, governments pooled power only when it served their national interests, and they bargained hard over every step."
      ]},
      "Both sides use evidence. Neofunctionalists point to the Commission and the Court pushing integration forward. Intergovernmentalists point to the long, tough bargaining over each new treaty, and to moments when governments refused to go further."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "“**Regional organizations replace states.**” Even in the EU, states remain UN members, keep their own armies and decide on treaty changes.",
        "“**A group that decides by consensus can’t get anything done.**” Consensus slows decisions down. But decisions may last longer, because nobody lost a vote.",
        "“**Deeper is always better.**” Each step means giving up some control. Members choose the depth that suits them."
      ]},
      {key:"Regional organizations answer one question in different ways: how much will we decide together, and how much stays at home? The EU went furthest, pooling sovereignty in shared institutions."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["regionalism","intergovernmentalism","supranationalism","free-trade-area","customs-union"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["common-market","monetary-union","neofunctionalism","european-union"]}
    ]}
   ],
   try:[
    {id:"e2u23-l2-x1", after:1, type:"sort", q:"Sort each feature. Is it typical of an intergovernmental design or a supranational one?", buckets:["Intergovernmental","Supranational"], items:[
      {t:"Decisions are taken only when every member agrees", b:0, why:"Consensus gives each government a veto, so states keep control. This is the intergovernmental model."},
      {t:"A regional court whose rulings override conflicting national law", b:1, why:"A court above national law is a classic supranational institution, as with the EU’s Court of Justice."},
      {t:"A directly elected regional parliament that helps make binding laws", b:1, why:"Voters choose members who help make laws above the national level. That is above the states."},
      {t:"Leaders meet once a year and issue a joint statement", b:0, why:"Summits and declarations keep decisions with governments. Nothing binds members against their will."},
      {t:"A regional commission that proposes laws and checks members obey them", b:1, why:"A body that can act against a member’s wishes stands above the states, like the European Commission."},
      {t:"A small secretariat that organizes meetings but cannot make rules", b:0, why:"A secretariat that serves governments and makes no rules leaves governments in charge, like ASEAN’s."}
    ]},
    {id:"e2u23-l2-x2", after:2, type:"order", q:"Put the steps of economic integration in order, from least to most pooling.", items:[
      {t:"Free trade area: no tariffs between members", why:"The first step: members drop tariffs on each other but keep their own outside tariffs."},
      {t:"Customs union: plus a common tariff on outsiders", why:"Adds one shared tariff wall, so members must also negotiate with outsiders together."},
      {t:"Common market: plus free movement of services, money and people", why:"Adds the free movement of the means of production, not just goods."},
      {t:"Economic and monetary union: plus a shared currency", why:"The deepest step: a common currency and central bank, as in the euro area."}
    ]},
    {id:"e2u23-l2-x4", after:3, type:"mcq", q:"Countries P and Q remove all tariffs on each other’s goods. P charges 5% on imported bicycles from outside; Q charges 30%. Importers start shipping foreign bicycles into P and then trucking them to Q. What is going on, and what is a standard fix?", options:[
      {t:"P and Q are a free trade area; rules of origin would stop it", ok:true, why:"Right. In a free trade area each member keeps its own outside tariffs, so goods enter through the cheapest door. Rules of origin limit tariff-free trade to goods really made inside; a common outside tariff (a customs union) would also remove the gap."},
      {t:"P and Q are a monetary union; they should drop their shared currency", why:"Nothing here involves a shared currency. The problem is different outside tariffs."},
      {t:"P and Q are a customs union; they should raise tariffs on each other", why:"A customs union would already have a common outside tariff, so the gap couldn’t exist."},
      {t:"This is normal free trade and can’t be prevented", why:"It can be managed: that is exactly what rules of origin are for."}
    ]},
    {id:"e2u23-l2-x8", after:4, type:"mcq", q:"Countries in one group share a single currency, and one central bank sets a single interest rate for all of them. Which step of the ladder have they reached?", options:[
      {t:"Economic and monetary union", ok:true, why:"Right. A shared currency and a shared central bank are the top step, as in the euro area."},
      {t:"A free trade area", why:"A free trade area only removes tariffs between members. Each keeps its own currency."},
      {t:"A customs union", why:"A customs union adds a common outside tariff, but not a shared currency."},
      {t:"A common market", why:"A common market frees the movement of goods, services, money and people. A shared currency is one step further."}
    ]},
    {id:"e2u23-l2-x9", after:5, type:"explain", q:"In the 1990s most EU members agreed to share one currency, the euro. Explain how a neofunctionalist and an intergovernmentalist would each explain this decision.", size:"3–5 sentences", model:"A neofunctionalist would point to spillover. After members built a single market, differences between their currencies made trade costly and uncertain. That created pressure for the next step, a shared currency, and EU institutions pushed for it. An intergovernmentalist would say the governments stayed in charge. Each one agreed to the euro only because it served its own national interests, and they bargained hard over the rules. Both views agree that the euro deepened pooled sovereignty.", points:["Describes the neofunctionalist idea of spillover from one area to the next", "Applies spillover to the single market and the currency", "Gives the other view: governments stayed in charge and chose what suited them", "Keeps the two explanations separate and fair"]}
   ],
   apply:{intro:"Look at regional cooperation from where you are. Official sites are free to read and need no account.", tasks:[
     {t:"Map your country’s regional memberships", how:["Search for your country’s foreign ministry page that lists the regional organizations it belongs to. Or look at the member lists on the organizations’ own sites.","Pick two of them.","For each, note when it was founded, how many members it has, and whether it works mainly by consensus or has institutions that can bind members.","Place each one on the ladder of economic integration, if it has a trade side."], write:"Organization 1: founded, members, design, step on the ladder… Organization 2: the same…"},
     {t:"Read the Schuman Declaration", how:["Search for “Schuman Declaration May 9, 1950, full text” on the EU’s own website (european-union.europa.eu).","It is about one page. Read it once for the main idea.","Find the sentence that says war should become “materially impossible”. Then find one sentence about the shared authority."], write:"The main aim in my words… The sentence about war… What the shared authority would do…"}
   ], proof:"Notes that describe two regional organizations your country belongs to, their design and their step on the ladder. The aims of the Schuman Declaration in your own words."},
   read:[
     {book:"ospol", where:"Section 15.4 “How Do Regional IGOs Contribute to Global Governance?”", note:"Read it after this lesson and the next one, for more on the EU, the AU and ASEAN."},
     {book:"eir", where:"Chapter 6 “International Organisations” (Shazelina Z. Abidin)", note:"Its discussion of how much independence international organizations have applies to regional bodies too."}
   ]
  },
  /* ===================== LESSON 4 · Regional organizations around the world ===================== */
  {id:"e2u23-l7", title:"Regional organizations around the world", minutes:85,
   hook:{q:"In July 2025 the International Court of Justice gave a unanimous opinion on states’ duties to protect the climate. Which countries led the push to ask the Court?", options:["The European Union’s largest economies","Pacific island states, led by Vanuatu","The five permanent members of the Security Council","Oil-exporting states of the Gulf"], answer:1, reveal:"**Pacific island states, led by Vanuatu.** Small states working together through their regional networks persuaded the UN General Assembly to ask the Court for an advisory opinion. Regional groups can give small members a much louder voice. This lesson looks at regional organizations in Africa, Southeast Asia, South America and the Pacific, and asks why they look so different from the EU."},
   goals:[
     "Describe how the AU, ASEAN, Mercosur and the Pacific Islands Forum began, what they aim for and how they decide",
     "Read a short table comparing regional organizations",
     "Explain why regional organizations differ, using history, power, economics and ideas",
     "Avoid judging every region by the EU’s yardstick"
   ],
   learn:[
    {h:"The African Union: from non-interference to non-indifference", body:[
      {lead:"In Lesson 3 the EU pooled sovereignty. Many other regions chose to guard it. Their history explains a lot."},
      "The **Organisation of African Unity (OAU)** was founded in Addis Ababa on May 25, 1963, by 32 independent African states. The date is still marked as Africa Day. Its great causes were ending colonial rule and apartheid. Having just won sovereignty, members guarded it closely. The OAU kept a strict rule of [[non-interference]] in each other’s internal affairs.",
      "That rule was tested by the tragedies of the 1990s, above all the 1994 genocide against the Tutsi in Rwanda (Lesson 8). African leaders replaced the OAU with the [[african-union|African Union (AU)]]. Its founding treaty, the Constitutive Act, was adopted in Lomé in 2000, and the AU was launched in Durban in 2002. It has **55** member states.",
      {list:[
        "Article 4(h) gives the Union the **right to intervene** in a member state, by decision of its Assembly of leaders, in grave circumstances: war crimes, genocide and crimes against humanity. It was one of the first treaty texts of its kind.",
        "Governments that take power by breaking the constitution, for example in a military takeover, can’t take part in the AU. Several have been suspended in recent years.",
        "A Peace and Security Council (working since 2004) manages crises and can send missions.",
        "The **African Continental Free Trade Area** (agreement signed in 2018, trading since 2021) aims to join most of the continent into one market. In 2023 the AU became a permanent member of the G20."
      ]},
      "The shift is often summed up as a move from **non-interference** to **non-indifference**. How far practice matches the text is debated. Interventions under Article 4(h) have been rare, and the AU often depends on outside funding for its peace operations."
    ]},
    {h:"ASEAN: the “ASEAN Way”", body:[
      "The [[asean|Association of Southeast Asian Nations (ASEAN)]] was founded by the Bangkok Declaration of **August 8, 1967**. Its founders were Indonesia, Malaysia, the Philippines, Singapore and Thailand. The region was tense: Indonesia and Malaysia had just ended an armed confrontation, and war was raging in Vietnam. ASEAN grew to ten members by 1999. **Timor-Leste became the eleventh in October 2025.**",
      "ASEAN is known for the **“ASEAN Way”**. Members talk in private, decide by consensus and keep diplomacy informal. They also avoid interfering in each other’s internal affairs. ASEAN has a secretariat in Jakarta, but no court or commission above the states.",
      "**Critics** say consensus lets one member block action, and that non-interference has meant silence about human rights abuses. **Supporters** point out that no two ASEAN members have fought a full-scale war against each other since 1967. There has been deadly border fighting, though, for example between Cambodia and Thailand in 2008–2011 and again in 2025. Supporters also note that ASEAN brings great powers to its own meetings on its own terms. Amitav Acharya, whom you met in Unit 22 ({{global-ir}}), argues that ASEAN built a regional community through shared norms rather than strong institutions.",
      "The rules can bend. After the 2021 military takeover in Myanmar, ASEAN agreed on a “Five-Point Consensus” on ending the violence. From late 2021 it invited only a non-political representative of Myanmar to its summits. It kept that limit at its 2026 summits, after Myanmar’s elections. In November 2026, leaders said they might restore Myanmar’s full place step by step, but only if it makes real progress on the Five-Point Consensus. That was an unusual step for an organization built on non-interference.",
      {h:"Your turn 1"},
      "Compare the AU and ASEAN in your notes. For each one, write one or two words for: (a) how it began, (b) its rule on interfering in members, and (c) one thing it does when a government takes power by force. The answer is at the start of the next part."
    ]},
    {h:"Mercosur and the Pacific Islands Forum", body:[
      "**Answer to Your turn 1.** AU: (a) replaced the OAU in 2002, after the 1990s tragedies; (b) a treaty right to intervene over grave crimes; (c) suspends the government. ASEAN: (a) founded by five states in 1967, in a tense region; (b) non-interference, the “ASEAN Way”; (c) after Myanmar’s 2021 takeover, invited only a non-political representative to its summits.",
      {h:"Mercosur"},
      "[[mercosur|Mercosur]] (Mercosul in Portuguese, the “Southern Common Market”) was created by the Treaty of Asunción on March 26, 1991. Its founders were Argentina, Brazil, Paraguay and Uruguay. It grew out of a reconciliation between Argentina and Brazil, long-time rivals, after both returned to civilian rule in the 1980s. It is a customs union with a common external tariff, though with many exceptions. Bolivia became a full member in 2024. Venezuela has been suspended since 2016, and indefinitely since 2017 under the bloc’s democracy clause. Chile, Colombia and several other states are associate members.",
      {h:"The Pacific Islands Forum"},
      "The [[pacific-islands-forum|Pacific Islands Forum]] began in 1971 as the South Pacific Forum and took its current name in 2000. It has **18 members**: Australia, New Zealand, island countries from Fiji to Tuvalu, and the French territories of New Caledonia and French Polynesia. Most members are small states spread across a huge ocean. So the Forum focuses on what they share: fisheries, the ocean and, in the past, nuclear testing (the 1985 Treaty of Rarotonga created a nuclear-free zone). Above all, it focuses on **climate change**, which its 2018 Boe Declaration calls the single greatest threat to the region. Its leaders also speak of a shared identity as the **“Blue Pacific”**: many islands joined, not divided, by one ocean. Their long-term plan is called the 2050 Strategy for the Blue Pacific Continent (2022).",
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="20" text-anchor="middle">Full members, 2026</text><g class="s"><text x="12" y="54">AU</text><text x="12" y="94">EU</text><text x="12" y="134">PIF</text><text x="12" y="174">ASEAN</text><text x="12" y="214">Mercosur</text></g><g class="d-lup" stroke-width="1.5"><rect x="80" y="38" width="200" height="24" rx="3"/><rect x="80" y="78" width="98" height="24" rx="3"/><rect x="80" y="118" width="65" height="24" rx="3"/><rect x="80" y="158" width="40" height="24" rx="3"/><rect x="80" y="198" width="22" height="24" rx="3"/></g><text x="286" y="55">55</text><text x="184" y="95">27</text><text x="151" y="135">18</text><text x="126" y="175">11</text><text x="108" y="215">6</text><text class="s" x="170" y="256" text-anchor="middle">Mercosur: 6 full members, one of them</text><text class="s" x="170" y="274" text-anchor="middle">(Venezuela) suspended. More members does</text><text class="s" x="170" y="292" text-anchor="middle">not mean deeper integration.</text></svg>', alt:"Bar chart of full members in 2026. African Union: 55. European Union: 27. Pacific Islands Forum: 18. ASEAN: 11. Mercosur: 6, with Venezuela suspended.", cap:"Size and depth are different things. The EU has half the AU’s members but pools far more sovereignty."},
      {h:"Your turn 2"},
      "Read this short table. In your notes, answer: (a) Which organization was founded as the Cold War was ending (1989–1991)? (b) Which three decide mainly by consensus? (c) Which one has the most supranational institutions? The answers are at the start of the next part.",
      {table:[
        ["Organization","Founded","Decides mainly by"],
        ["EU (roots)","1951","Shared institutions; often majority votes"],
        ["ASEAN","1967","Consensus"],
        ["Pacific Islands Forum","1971","Consensus among leaders"],
        ["Mercosur","1991","Consensus among governments"]
      ]}
    ]},
    {h:"Many more regional bodies", body:[
      "**Answers to Your turn 2.** (a) Mercosur, in March 1991 (the Soviet Union ended in December 1991, so it was founded as the Cold War was ending). (b) ASEAN, the Pacific Islands Forum and Mercosur. (c) The EU.",
      "There are many more regional organizations. Here are a few:",
      {table:[
        ["Organization","Founded","Main focus"],
        ["League of Arab States","1945","Political coordination among Arab states"],
        ["Organization of American States","1948","Democracy, rights and security in the Americas"],
        ["Caribbean Community (CARICOM)","1973","Economic integration of Caribbean states"],
        ["ECOWAS (West Africa)","1975","Economic integration; also mediation and security"],
        ["SAARC (South Asia)","1985","Regional cooperation, often stalled by rivalries"]
      ]}
    ]},
    {h:"Leaving, and working with the UN", body:[
      "Membership can shrink as well as grow. Mali, Burkina Faso and Niger left ECOWAS in January 2025. They left after a dispute over the bloc’s response to military takeovers in all three, and they had already formed their own Alliance of Sahel States. The United Kingdom left the EU in 2020.",
      "Regional bodies also work with the UN. Under Chapter VIII the UN often works alongside them. One example is the joint African Union–UN mission in Darfur, Sudan, from 2007."
    ]},
    {h:"Why they differ", body:[
      "Why is the EU so supranational and ASEAN so careful about sovereignty? Each lens from Unit 22 points to different causes.",
      {table:[
        ["Factor","What it suggests"],
        ["History","States that won freedom from colonial rule more recently tend to guard sovereignty closely (the OAU, ASEAN). Western Europe’s states pooled sovereignty after two terrible wars among themselves."],
        ["Power","A {{realism|realist}} notes that the US backed European unity during the Cold War. A regional leader also shapes each body, such as France and Germany together, Brazil, Indonesia or Australia."],
        ["Economics","A {{liberalism-ir|liberal}} notes that where neighbors already trade a lot with each other, deeper rules pay off more."],
        ["Ideas and identity","A {{constructivism|constructivist}} notes that shared habits and ideas, such as consensus or “ever closer union”, become part of how members see themselves."]
      ]}
    ]},
    {h:"Your turn: the Pacific and Europe", body:[
      {h:"Your turn 3"},
      "Why does the Pacific Islands Forum put climate change first, when the EU’s founders put coal and steel first? Write 3 to 5 sentences in your notes. Check your writing against this list:",
      {list:[
        "It uses at least two factors from the table, such as history and ideas.",
        "It gives one fact about the Pacific Forum’s members (for example, small states spread across a huge ocean).",
        "It gives one fact about Europe in 1950.",
        "It does not say that one region is more advanced than the other."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Model answer to Your turn 3.** History matters: Europe in 1950 had just come through two world wars, so its founders tied together the coal and steel used for war. Most Pacific Forum members are small island states spread across a huge ocean. For them, rising seas and stronger storms are the biggest danger, which the 2018 Boe Declaration says. Ideas matter too: Pacific leaders speak of a shared “Blue Pacific” identity built around the ocean. Each region put first the threat its members felt most.",
      {list:[
        "“**Every region is trying to become the EU.**” Many members deliberately prefer looser designs. Judging other regions by the EU’s yardstick is a form of [[eurocentrism|Eurocentrism]] that {{global-ir|Global IR}} scholars criticize.",
        "“**Regional bodies never deal with members’ internal politics.**” The AU suspends governments after coups, and Mercosur has a democracy clause.",
        "“**Small members have no influence.**” Pacific states, working together, got the General Assembly to ask the ICJ for its climate opinion."
      ]},
      {key:"Regional organizations reflect their regions: their history, power balance, economies and ideas. Judge each one against its own aims, not against the EU."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["african-union","asean","mercosur","pacific-islands-forum","non-interference"]}
    ]}
   ],
   try:[
    {id:"e2u23-l7-x1", after:4, type:"mcq", q:"The African Union suspends governments that take power in a coup, and Mercosur suspended Venezuela under its democracy clause. What do these examples show?", options:[
      {t:"Regional bodies sometimes take positions on members’ internal politics", ok:true, why:"Right. Both rules limit the old idea that a member’s internal politics is nobody else’s business. Members accepted these rules in their founding agreements."},
      {t:"The AU and Mercosur have become supranational like the EU", why:"Suspension rules don’t put a body above its members. Both are still run mainly by governments, with no bodies that make binding laws."},
      {t:"Regional bodies can remove a member’s government by force whenever they like", why:"Suspension means a government can’t take part in the body’s activities. It is not the use of force, and the AU’s right to intervene needs a decision of its Assembly in grave cases."},
      {t:"Non-interference has been abolished everywhere", why:"ASEAN still stresses non-interference, and even the AU uses its rules rarely. The picture is mixed."}
    ]},
    {id:"e2u23-l2-x3", after:4, type:"match", q:"Match each organization with a feature that belongs to it.", pairs:[
      ["European Union","A court whose rulings on EU law take precedence over national law","The Court of Justice of the EU has held since the 1960s that EU law prevails where the treaties apply."],
      ["African Union","A treaty right to intervene in a member state over genocide, war crimes and crimes against humanity","Article 4(h) of the AU’s Constitutive Act, adopted in 2000."],
      ["ASEAN","Consensus, quiet diplomacy and non-interference, known as its “Way”","The “ASEAN Way” has guided the association since 1967."],
      ["Mercosur","A customs union with a common external tariff","Created in 1991, it applies a common outside tariff, with exceptions."],
      ["Pacific Islands Forum","Declares climate change the single greatest threat to its region","Its 2018 Boe Declaration says so."]
    ]},
    {id:"e2u23-l2-x6", after:4, type:"spot", q:"Tap the claims in this summary that are wrong.", ask:"is wrong", parts:[
      "“",
      {t:"ASEAN was founded in 1967 by five states", flag:false, why:"Correct. Five states signed the Bangkok Declaration in 1967. They were Indonesia, Malaysia, the Philippines, Singapore and Thailand."},
      " and ",
      {t:"now has a shared currency like the euro.", flag:true, why:"ASEAN has no shared currency. Its members keep their own currencies."},
      " ",
      {t:"The African Union replaced the Organisation of African Unity in 2002.", flag:false, why:"Correct: the AU was launched in Durban in 2002."},
      " ",
      {t:"Mercosur is a military alliance of South American states.", flag:true, why:"Mercosur is a trade bloc, a customs union, not a military alliance."},
      " ",
      {t:"The EU has 27 members.", flag:false, why:"Correct since the United Kingdom left in 2020."},
      " ",
      {t:"All regional organizations are slowly turning into copies of the EU.", flag:true, why:"Many members choose to keep looser designs on purpose. Not every region follows the same path."},
      "”"
    ]},
    {id:"e2u23-l2-x5", after:5, type:"mcq", q:"For decades ASEAN members avoided criticizing each other in public and built habits of consultation. Four scholars explain why members still haven’t gone to war with each other. Which explanation is constructivist?", options:[
      {t:"Shared norms of consultation and restraint have become part of how members see themselves and each other", ok:true, why:"Correct. Constructivists explain behavior through norms and identity: what states come to believe is appropriate."},
      {t:"No member is strong enough to defeat the others, and outside powers balance each other", why:"That explanation rests on the distribution of power: a realist argument."},
      {t:"Members trade so much with each other that war would be too costly", why:"Interdependence raising the cost of war is a classic liberal argument."},
      {t:"Ruling elites cooperate to protect their shared class interests and foreign investment", why:"This explains cooperation through class and through who owns money and businesses. That is a Marxist or critical argument."}
    ]},
    {id:"e2u23-l2-x7", after:7, type:"explain", q:"Explain why the EU is far more supranational than ASEAN. Use at least two of history, power and ideas. Do not treat the EU as the model every region should follow.", size:"4–5 sentences", model:"The EU has institutions with real power above its members, such as the European Commission. Its rules bind member states, so members pool sovereignty. ASEAN follows the ‘ASEAN Way’: consultation, consensus and non-interference, with no supranational body. History helps explain the gap. Western Europe’s states pooled sovereignty after two terrible wars among themselves. Many ASEAN members had recently won independence, often after colonial rule, and guard sovereignty closely. Power mattered too: the US backed European unity during the Cold War. Judging other regions by the EU’s standard is a form of Eurocentrism. Many members prefer looser designs.", points:["Explains the difference between supranational and intergovernmental designs", "Gives a historical reason for the difference", "Gives a second reason, about power or ideas", "Says the EU is not the model every region should follow"]}
   ],
   apply:{intro:"Read regional organizations in their own words. Official sites are free to read and need no account.", tasks:[
     {t:"Read a founding text", how:["Choose one short founding text. One choice is the ASEAN Declaration (1967, about two pages). Another is Articles 3 and 4 of the African Union’s founding Act (2000).","List the aims it states.","Find one sentence about sovereignty or interference. What does it promise?"], write:"Document… Three aims it lists… The sentence about sovereignty, in my own words…"},
     {t:"Follow one regional summit", how:["Pick a regional organization in a region you care about, such as ASEAN, the AU, Mercosur, CARICOM or the Pacific Islands Forum. Search for its most recent summit.","Read the official statement or a news report about it.","Note one decision, and whether it binds members or only states an aim."], write:"Organization and date… One decision… Binding or an aim, and how I could tell…"}
   ], proof:"The stated aims of one founding document and its line on sovereignty. One decision from a recent regional summit, with your judgment on whether it binds."},
   read:[
     {book:"ospol", where:"Section 15.4 “How Do Regional IGOs Contribute to Global Governance?”", note:"More on the EU, the AU and ASEAN."}
   ]
  },
  /* ===================== LESSON 5 · International law: where the rules come from ===================== */
  {id:"e2u23-l3", title:"International law: where the rules come from", minutes:85,
   hook:{q:"States sign agreements called “conventions”, “covenants”, “protocols” and “statutes”. Is an agreement with one of those names a treaty?", options:["No: only a document called a “treaty” is a treaty","Yes, if states agree in writing to be bound by it under international law: the name doesn’t decide","Only if the UN Secretary-General wrote it","Only if every state in the world signs it"], answer:1, reveal:"**Yes: the name doesn’t decide.** A treaty is any written agreement between states that they intend to be bound by under international law. The UN Charter, the Convention on the Rights of the Child and the Rome Statute are all treaties. This lesson explains where the rules between states come from, and how a treaty is made."},
   goals:[
     "Explain how international law differs from the law inside a country",
     "Name the sources in Article 38 of the ICJ Statute, and tell treaties from customary law",
     "Decide whether a state is bound by a treaty",
     "Put the steps of a treaty’s life cycle in order, and read a treaty’s status"
   ],
   learn:[
    {h:"Law without a world police", body:[
      {lead:"Imagine fishing villages sharing one lake. There is no police force on the water, but over the years the villages have agreed on net sizes and fishing seasons. Most villages keep to them, because they want the others to keep to them too."},
      "That is the basic situation of [[international-law|international law]]: the rules that bind states in their dealings with each other. More and more, they also bind international organizations and individuals. Inside a country, [[law]] is made by a legislature, applied by courts and enforced by police. Between states, none of those exist in the same form.",
      {table:[
        ["","Inside a country","Between states"],
        ["Who makes the rules?","A parliament or other law-maker","Mostly the states themselves, by agreement and practice"],
        ["Must you go to court?","Yes, if someone sues you","Only if the state has agreed to the court"],
        ["Who enforces?","Police, courts, prisons","Other states, international bodies and the costs of breaking rules"]
      ]},
      "Because states are [[sovereignty|sovereign]], the starting point is **consent**. A state is generally bound by rules it has accepted, either in writing or by how it acts. This is why some people ask whether international law is “really law”. Most international lawyers answer yes. The rules exist, states argue in their terms, courts apply them, and breaking them has costs. What is different is how they are made and enforced.",
      {tip:"This unit is about **public international law**, the law between states. **Private international law** deals with everyday cases between people or firms in different countries. An example is deciding which country’s courts hear a dispute over a sale."}
    ]},
    {h:"Treaties", body:[
      "The standard list of sources is in Article 38(1) of the Statute of the International Court of Justice, a treaty attached to the UN Charter. It tells the Court to apply three sources, with two helpers:",
      {fig:'<svg viewBox="0 0 340 352"><text x="170" y="20" text-anchor="middle">Article 38(1), ICJ Statute</text><rect class="d-lup" x="10" y="34" width="320" height="60" rx="8" stroke-width="2"/><text x="22" y="56">(a) Treaties</text><text class="s" x="22" y="76">written agreements between states</text><rect class="d-gold" x="10" y="104" width="320" height="60" rx="8" stroke-width="2"/><text x="22" y="126">(b) Customary law</text><text class="s" x="22" y="146">general practice plus belief it is required</text><rect class="d-sage" x="10" y="174" width="320" height="60" rx="8" stroke-width="2"/><text x="22" y="196">(c) General principles of law</text><text class="s" x="22" y="216">shared by legal systems, such as good faith</text><rect class="d-ink" x="10" y="254" width="320" height="60" rx="8" stroke-width="1.5" stroke-dasharray="5 4" fill="none"/><text x="22" y="276">(d) Helpers, not sources</text><text class="s" x="22" y="296">court decisions, writings of top scholars</text><text class="s" x="170" y="340" text-anchor="middle">Solid: sources of law. Dashed: ways to identify it.</text></svg>', alt:"Article 38(1) of the ICJ Statute lists the sources. (a) Treaties: written agreements between states. (b) Customary law: general practice plus the belief that it is required. (c) General principles of law shared by legal systems, such as good faith. Shown dashed: (d) court decisions and the writings of leading scholars, as extra (subsidiary) means of identifying the law.", cap:"Article 38(1) lists three sources and two “subsidiary means” for working out what the law is."},
      "A [[treaty]] is a written agreement between states (or international organizations) under international law. Treaties have many names. A treaty may be called a convention, a covenant, a protocol, a charter, an agreement or a statute.",
      "Two rules matter most:",
      {list:[
        "**A treaty binds only its parties**, the states that have agreed to be bound. A state that never joined is not bound by the treaty itself.",
        "**Treaties must be kept in good faith.** Lawyers call this *pacta sunt servanda* (Latin for “agreements must be kept”). The 1969 Vienna Convention on the Law of Treaties writes it down."
      ]},
      {h:"Your turn 1"},
      "Invented facts. The Lake Treaty bans very small fishing nets. Arland and Belmar joined it. Corva signed it but never ratified it (approved it at home). Dunia never signed. In your notes, write whether each state is **bound by the treaty** or **not bound**, and why. The answers are at the start of the next part."
    ]},
    {h:"Customary law", body:[
      "**Answers to Your turn 1.** Arland and Belmar: bound, because they are parties. Corva: not bound yet; signing is usually only a step (the last part of this lesson explains). Dunia: not bound by the treaty, because it never agreed. (Dunia could still be bound by the same rule if it becomes custom, as this part explains.)",
      "[[customary-international-law|Customary international law]] is unwritten law that grows from what states do. It needs **two** ingredients:",
      {ol:[
        "a general and consistent **state practice**: many states act the same way, over time;",
        "**[[opinio-juris|opinio juris]]** (Latin for “opinion of law”): states act that way because they believe the law requires it. They don’t do it just to be polite or because it is easy."
      ]},
      "Custom binds all states, not only those that helped form it (with narrow exceptions).",
      {ex:"For centuries, states treated foreign ambassadors as immune from arrest, and they did so because they believed they had to. That was customary law long before the 1961 Vienna Convention on Diplomatic Relations wrote it down.\nBy contrast, ships dipping their flags to salute each other is a courtesy. States do it, but nobody thinks it is legally required, so it is not custom.", label:"Example: custom or courtesy?"},
      {h:"Your turn 2"},
      "In your notes, write **custom**, **courtesy** or **not clear** for each invented practice, with the reason. The answers are at the start of the next part.",
      {ol:[
        "For 80 years, almost all states have let foreign ships pass peacefully through their coastal waters, and they say they must allow it.",
        "Leaders usually send flowers when another country celebrates its national day. Nobody says it is required.",
        "Almost all states have stopped testing nuclear weapons, but several say they are free to test again."
      ]}
    ]},
    {h:"General principles, helpers and a few rules above the rest", body:[
      "**Answers to Your turn 2.** (1) Custom: general practice plus the belief that it is required. (2) Courtesy: practice, but no belief in a legal duty. (3) Not clearly custom: the practice is widespread, but several states deny it is a legal duty, so opinio juris is in doubt.",
      "[[general-principles-of-law|General principles of law]] fill gaps with principles found across the world’s legal systems. Examples are good faith, or the idea that nobody may profit from their own wrongdoing. Article 38 calls them principles “recognized by civilized nations”. That phrase comes from 1920, and many lawyers now see it as an embarrassing leftover from the colonial era.",
      "**Court decisions** and the **writings of leading scholars** are not sources themselves. They help identify what the law is.",
      {h:"A few rules above the rest"},
      "A few norms are so basic that no treaty may override them. They are called [[jus-cogens|jus cogens]] (“peremptory”, which means they allow no exceptions), and Article 53 of the Vienna Convention defines them. The UN’s International Law Commission has listed widely recognized examples. They include the bans on aggression, [[genocide]], crimes against humanity, slavery, torture, and racial discrimination and apartheid. The list also includes basic rules of the [[international-humanitarian-law|law of war]] and the right of peoples to [[self-determination]]."
    ]},
    {h:"A treaty’s life cycle", body:[
      "Treaties are made in steps. The steps matter, because a state that has only signed is usually not yet bound.",
      {fig:'<svg viewBox="0 0 340 404"><defs><marker id="e2u23-l3-a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><g stroke-width="2"><rect class="d-soft" x="30" y="8" width="280" height="54" rx="8"/><rect class="d-lup" x="30" y="86" width="280" height="54" rx="8"/><rect class="d-gold" x="30" y="164" width="280" height="54" rx="8"/><rect class="d-sage" x="30" y="242" width="280" height="54" rx="8"/><rect class="d-rose" x="30" y="320" width="280" height="54" rx="8"/></g><g class="d-ink" stroke-width="2"><path d="M170 62 L170 82" marker-end="url(#e2u23-l3-a)"/><path d="M170 140 L170 160" marker-end="url(#e2u23-l3-a)"/><path d="M170 218 L170 238" marker-end="url(#e2u23-l3-a)"/><path d="M170 296 L170 316" marker-end="url(#e2u23-l3-a)"/></g><text x="170" y="30" text-anchor="middle">1 Negotiate</text><text class="s" x="170" y="50" text-anchor="middle">diplomats agree on a text</text><text x="170" y="108" text-anchor="middle">2 Adopt and sign</text><text class="s" x="170" y="128" text-anchor="middle">“we intend to join”: not yet bound</text><text x="170" y="186" text-anchor="middle">3 Ratify</text><text class="s" x="170" y="206" text-anchor="middle">approved at home, then deposited</text><text x="170" y="264" text-anchor="middle">4 Enter into force</text><text class="s" x="170" y="284" text-anchor="middle">once enough states have ratified</text><text x="170" y="342" text-anchor="middle">5 Implement and review</text><text class="s" x="170" y="362" text-anchor="middle">laws changed, reports, meetings</text><text class="s" x="170" y="394" text-anchor="middle">A state may also join later by accession.</text></svg>', alt:"Five steps from top to bottom. Negotiate a text. Adopt and sign (a sign of intention to join, not yet bound). Ratify (approved at home and deposited). Enter into force once enough states have ratified. Implement and review. States may also join later by accession.", cap:"The treaty life cycle. Each country decides how it ratifies. It may use a vote in parliament, an order by the president or a vote by the people."}
    ]},
    {h:"Signing, ratifying and entering into force", body:[
      {list:[
        "**Signing** usually shows an intention to join. Under Article 18 of the Vienna Convention, a state that has signed should not act to defeat the treaty’s main purpose, until it makes clear it will not join. But it is not yet bound by the treaty’s rules.",
        "**[[ratification|Ratification]]** is the formal act of agreeing to be bound, after the country’s own approval process. The state then deposits its ratification with a depositary, often the UN Secretary-General. A state that joins a treaty without signing it first does so by **accession**.",
        "**Entry into force** often waits for a threshold. The [[paris-agreement|Paris climate agreement]] (December 2015) needed at least 55 parties covering at least 55% of world greenhouse gas emissions. It entered into force on November 4, 2016.",
        "States can sometimes add **reservations**: they opt out of particular clauses, if the treaty allows it. They can also **withdraw** under the treaty’s own rules."
      ]}
    ]},
    {h:"Your turn: is the River Treaty in force?", body:[
      {h:"Your turn 3"},
      "Invented figures, and a different treaty with different states. The **River Treaty** enters into force when **at least four** states that together catch **at least 60%** of the river’s fish have ratified it. Read the table.",
      {table:[
        ["State","Share of the catch","Status"],
        ["Galen","25%","Ratified"],
        ["Hollin","20%","Signed only"],
        ["Istra","15%","Ratified"],
        ["Jorra","10%","Ratified"],
        ["Kesh","8%","Ratified"],
        ["Lumo","22%","Not signed"]
      ]}
    ]},
    {h:"Your turn 3: work it out", body:[
      "Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. In A1, add up the shares of the states that have **ratified**: type `=25+15+10+8` and tap **Enter**. In A2, see what happens if Hollin ratifies: type `=A1+20`. Always start with `=`. Tap **Back to the lesson** to return. In your notes, write whether the treaty is in force now, and whether it would be after Hollin ratifies. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 3: is the treaty in force? (practice sheet)"}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3.** A1 shows **58**: four states have ratified, but they catch only 58%, less than 60%. So the treaty is **not yet in force**. A2 shows **78**: if Hollin ratifies, five states with 78% have ratified, so it **enters into force**. Hollin’s signature alone did not count.",
      {list:[
        "“**Signing a treaty binds a state.**” Usually only ratification or accession does.",
        "“**A treaty binds everyone once it is in force.**” It binds its parties. Only custom binds all states.",
        "“**General Assembly resolutions are international law.**” Mostly they are recommendations, though they can be evidence of what states believe the law is.",
        "“**If it isn’t written down, it isn’t law.**” Customary law is unwritten and still binds."
      ]},
      {key:"International law is made mainly by states, through treaties they join and customs they accept as law. Consent is the starting point, and a few basic norms stand above any treaty."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["international-law","treaty","customary-international-law","opinio-juris"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["general-principles-of-law","jus-cogens","ratification"]}
    ]}
   ],
   try:[
    {id:"e2u23-l3-x2", after:2, type:"mcq", q:"For decades, nearly every state has sent condolence messages when another country’s head of state dies. No government thinks it is legally required. Is this customary international law?", options:[
      {t:"No: there is practice but no opinio juris, so it is a courtesy, not custom", ok:true, why:"Correct. Custom needs both general practice and the belief that the practice is legally required. Without that belief, it is international courtesy (comity)."},
      {t:"Yes: anything nearly every state does for decades becomes custom", why:"Practice alone isn’t enough. States must also act out of a sense of legal obligation."},
      {t:"Yes, but only for states that have signed a treaty on it", why:"Custom is unwritten and doesn’t depend on signing anything. The issue here is the missing belief in obligation."},
      {t:"No, because custom can only come from the General Assembly", why:"Custom comes from what states do and believe, not from Assembly votes."}
    ]},
    {id:"e2u23-l3-x1", after:3, type:"sort", q:"Sort each item by the category of Article 38(1) it belongs to.", buckets:["Treaty","Customary law","General principle","Helps identify the law"], items:[
      {t:"The Vienna Convention on Diplomatic Relations (1961)", b:0, why:"A written agreement between states: a treaty."},
      {t:"For centuries, states treated envoys as immune from arrest because they believed they had to", b:1, why:"A general practice, plus the belief that the law requires it (opinio juris), makes customary law."},
      {t:"Good faith, a principle found in legal systems all over the world", b:2, why:"Principles shared across legal systems are general principles of law."},
      {t:"An earlier ICJ judgment that a lawyer cites to show what the rule is", b:3, why:"Judicial decisions are subsidiary means: they help identify the law but are not a source themselves."},
      {t:"A respected book on the law of the sea by a leading scholar", b:3, why:"Writings of highly qualified scholars are also subsidiary means."},
      {t:"The UN Convention on the Law of the Sea (1982)", b:0, why:"Another written agreement: a treaty, binding on its parties."}
    ]},
    {id:"e2u23-l3-x3", after:4, type:"order", q:"Put the steps of a multilateral treaty’s life cycle in order.", items:[
      {t:"Diplomats negotiate the text", why:"Everything starts with agreeing what the treaty will say."},
      {t:"The text is adopted and states sign it", why:"Signing shows an intention to join; it usually doesn’t yet bind."},
      {t:"Each state approves it through its own procedure and deposits its ratification", why:"Ratification is the formal consent to be bound."},
      {t:"Enough ratifications arrive and the treaty enters into force", why:"Many treaties set a threshold, such as a minimum number of parties."},
      {t:"Parties change their laws, report and meet to review it", why:"Implementation and review keep the treaty working after it is in force."}
    ]},
    {id:"e2u23-l3-x4", after:5, type:"mcq", q:"Country K signed a treaty two years ago but its parliament has not ratified it. Which statement is most accurate?", options:[
      {t:"K isn’t bound yet, but shouldn’t undermine the treaty", ok:true, why:"Correct. Signature usually expresses intent only. Article 18 of the Vienna Convention adds a limited duty: while K hasn’t made clear it won’t join, it should not act to defeat the treaty’s main purpose."},
      {t:"K is fully bound, because signing is the same as ratifying", why:"For most treaties, signature is subject to ratification. Only ratification, accession or a similar act binds."},
      {t:"K can be taken to the ICJ for not ratifying", why:"There is no duty to ratify a treaty one has signed."},
      {t:"The treaty is invalid for everyone until K ratifies", why:"A treaty’s entry into force depends on its own threshold, not on any single signatory."}
    ]},
    {id:"e2u23-l3-x9", after:8, type:"explain", q:"Dunia never joined the Lake Treaty. Years later, almost every lake state follows the treaty’s ban on small nets and says the ban is now required by law. Explain whether Dunia could be bound by the ban, and why.", size:"3–5 sentences", model:"Dunia is not bound by the treaty itself, because a treaty binds only its parties and Dunia never agreed. But the same rule can also become customary international law. Custom needs a general and consistent state practice and opinio juris, the belief that the practice is legally required. Here almost every state follows the ban and says it is required, so both parts seem to be there. Custom binds all states, so Dunia could be bound by the ban as custom, even without joining the treaty.", points:["Says a treaty binds only its parties, so Dunia isn’t bound by the treaty itself", "Names the two parts of custom: state practice and opinio juris", "Applies both parts to the facts", "Concludes that Dunia could be bound through custom"]}
   ],
   apply:{intro:"Read the law itself. The UN’s treaty website is free and needs no account.", tasks:[
     {t:"Look up one treaty’s status", how:["Open the UN Treaty Collection (treaties.un.org) and choose “Status of Treaties”, or search the web for the treaty’s name plus “status”.","Pick a treaty from this unit, such as the Convention on the Rights of the Child or the Paris Agreement.","Find your country (or any country) in the list: did it sign, ratify or accede, and when? Did it make reservations?"], write:"Treaty… Country… Date signed… Date it joined… Any opt-outs… What the difference means…"}
   ], proof:"Notes on one treaty’s signature and ratification record for one country, and what each step means."},
   read:[
     {book:"ospol", where:"Section 15.2 “International Law”", note:"A short, clear account of treaties and custom."},
     {book:"eir", where:"Chapter 5 “International Law” (Knut Traisbach)", note:"Read it after Lesson 6: it adds the debate about whether international law limits powerful states."}
   ]
  },
  /* ===================== LESSON 6 · Making the rules stick: compliance and courts ===================== */
  {id:"e2u23-l8", title:"Making the rules stick: compliance and the courts", minutes:85,
   hook:{q:"Louis Henkin, a leading 20th-century scholar of international law, wrote one sentence about how often states obey it. People still quote it. What did it say?", options:["Almost all nations observe almost all principles of international law and almost all of their obligations almost all of the time","International law is not really law, because nobody can enforce it","States obey international law only when a great power is watching","International law is whatever the strongest state says it is"], answer:0, reveal:"**“Almost all nations observe almost all principles of international law and almost all of their obligations almost all of the time.”** It comes from his book *How Nations Behave* (first published in 1968). It is an observation, not a measurement, and critics point out that the rules broken can be the most important ones. But it captures something easy to miss. Violations make headlines, while everyday compliance (on mail, flights, borders, embassies, the sea) goes unnoticed. This lesson asks why states mostly follow the rules, and what courts can do when they don’t."},
   goals:[
     "Give five reasons states usually comply without a world police",
     "Describe how rule-breaking is answered, and how each IR lens sees compliance",
     "Tell the International Court of Justice from the International Criminal Court: who each one judges and how",
     "Find the claim and the evidence in an argument about the ICC"
   ],
   learn:[
    {h:"Why states mostly comply", body:[
      {lead:"If nobody can arrest a state, why do states mostly follow the rules? Several reasons work together."},
      {list:[
        "**[[reciprocity|Reciprocity]]**: states treat others as they are treated. A state that mistreats foreign diplomats can expect its own diplomats to be mistreated.",
        "**Coordination and self-interest**: many rules, like air traffic or postal standards, make life easier for everyone. Breaking them would hurt the breaker.",
        "**Reputation**: a state known for breaking promises finds it harder to make deals.",
        "**Domestic law**: many countries build treaty rules into their own law, so their own courts and officials apply them.",
        "**Habit and identity**: officials are trained in the rules and see following them as what a respectable state does."
      ]},
      {h:"Your turn 1"},
      "In your notes, write the main reason for compliance that each invented case shows. The answers are at the start of the next part.",
      {ol:[
        "A country’s top court tells a ministry to follow a treaty that parliament made part of national law.",
        "Pilots everywhere use the same English radio phrases, because mix-ups would be dangerous for everyone.",
        "A government keeps a costly trade promise because it wants partners to trust it in next year’s talks.",
        "After State A expels two of State B’s diplomats, B expels two of A’s."
      ]}
    ]},
    {h:"When rules are broken", body:[
      "**Answers to Your turn 1.** (1) Domestic law. (2) Coordination and self-interest. (3) Reputation. (4) Reciprocity.",
      "When rules are broken, there are responses. They include protests, cases in court, [[countermeasures]], [[sanctions]] and, in the gravest cases, Security Council action. **Countermeasures** are steps a wronged state takes to push the wrongdoer to comply. They would normally be unlawful, but are allowed if they are in proportion and can be reversed. How do they differ from reciprocity? Reciprocity is the **reason**: states expect to be treated as they treat others. A countermeasure is a **tool**: a specific step that a wronged state takes until the other side complies. In world trade, for example, a state that wins a case may raise tariffs on the loser if the loser does not change its policy (Lesson 9).",
      "So no single authority enforces the law. Each state does its own part. Enforcement is also slow and uneven, especially against powerful states.",
      {h:"Through the lenses"},
      {table:[
        ["Lens","How it sees international law"],
        ["{{realism|Realism}}","Law mirrors power. States obey when it suits them and break it when vital interests are at stake."],
        ["{{liberalism-ir|Liberal institutionalism}}","Law and institutions reduce uncertainty and make cooperation cheaper, so states have good reasons to keep them."],
        ["{{constructivism|Constructivism}}","Legal norms shape what states see as legitimate and who they think they are."],
        ["Critical and postcolonial views","Much international law was made when most of the world was colonized, and it is enforced selectively. Scholars of **Third World Approaches to International Law** (TWAIL), such as Antony Anghie, trace these roots. They also show how newer states used law to win independence and rights."]
      ]},
      {h:"Your turn 2"},
      "Read two invented quotes. In your notes, write which lens each one uses, and one piece of evidence that each speaker could point to. You can use the speaker’s own example, or the hook at the start of this lesson. The next part tells the full story of the 1986 case. The answers are at the start of the next part.",
      {ex:"Speaker 1: “The ICJ ruled against a superpower in 1986, and the superpower ignored the ruling. Law bends to power.”\nSpeaker 2: “Even governments that break the rules deny they are breaking them. They argue in legal terms because they want to be seen as lawful.”", label:"Your turn 2: two views"}
    ]},
    {h:"Two courts in The Hague", body:[
      "**Answers to Your turn 2.** Speaker 1: **realism**; evidence: the Nicaragua case below, where the United States did not comply. Speaker 2: **constructivism**; evidence: Henkin’s point that states argue in the law’s terms, or states that deny breaking rules rather than reject the rules.",
      "The two best-known international courts are often confused, partly because both are in The Hague. The main question is **who is on trial**.",
      {fig:'<svg viewBox="0 0 340 340"><rect class="d-lup" x="8" y="8" width="158" height="322" rx="10" stroke-width="2"/><rect class="d-rose" x="174" y="8" width="158" height="322" rx="10" stroke-width="2"/><text x="87" y="34" text-anchor="middle">ICJ</text><text class="s" x="87" y="52" text-anchor="middle">Court of Justice</text><text x="253" y="34" text-anchor="middle">ICC</text><text class="s" x="253" y="52" text-anchor="middle">Criminal Court</text><g class="s"><text x="20" y="84">Judges: states</text><text x="20" y="102">State v. state</text><text x="20" y="134">Part of the UN</text><text x="20" y="152">(set up 1945)</text><text x="20" y="184">Needs both states’</text><text x="20" y="202">consent</text><text x="20" y="234">No prisons:</text><text x="20" y="252">rulings, not</text><text x="20" y="270">sentences</text><text x="20" y="302">Also: advisory</text><text x="20" y="320">opinions</text><text x="186" y="84">Judges: people</text><text x="186" y="102">Prosecutor v. person</text><text x="186" y="134">Independent of the</text><text x="186" y="152">UN (Rome Statute)</text><text x="186" y="184">Four gravest crimes</text><text x="186" y="202">(such as genocide)</text><text x="186" y="234">Can imprison, but</text><text x="186" y="252">relies on states</text><text x="186" y="270">to make arrests</text><text x="186" y="302">Last resort after</text><text x="186" y="320">national courts</text></g></svg>', alt:"Two columns. ICJ: judges states, state against state. Part of the UN since 1945. Needs both states’ consent. Gives rulings, not sentences. Also gives advisory opinions. ICC: judges individuals, with a prosecutor against a person. Independent of the UN under the Rome Statute. Covers the four gravest crimes. Can imprison but relies on states to arrest. Acts only as a last resort after national courts.", cap:"Same city, different jobs: the ICJ settles disputes between states; the ICC tries individuals."},
      {h:"The International Court of Justice (ICJ)"},
      "The [[international-court-of-justice|ICJ]] is the UN’s main court. Its 15 judges come from different regions and legal traditions. The General Assembly and the Security Council, voting separately, elect them for nine years. Only **states** can be parties to its cases, and only if they have **consented**. They can consent by a special agreement for one case, by a treaty clause that sends disputes to the Court, or by a declaration accepting the Court in advance. UN bodies can also ask it for an [[advisory-opinion|advisory opinion]].",
      {list:[
        "**Cameroon v. Nigeria (2002)**: the Court ruled on a long-disputed land and sea border, including the Bakassi peninsula. Under an agreement mediated by the UN in 2006, Nigeria handed the area over, a process completed in 2008.",
        "**Nicaragua v. United States (1986)**: the Court found that US support for armed rebels in Nicaragua broke international law. The United States disputed the Court’s jurisdiction (its right to hear the case), left the main phase of the case and did not comply. This shows the limits of a court without enforcement.",
        "**Climate change (2025)**: the General Assembly asked for an advisory opinion. The Court gave a unanimous opinion on states’ legal duties to protect the climate system."
      ]}
    ]},
    {h:"The International Criminal Court (ICC)", body:[
      "The [[international-criminal-court|ICC]] was created by the **Rome Statute**, adopted on July 17, 1998, which entered into force on July 1, 2002. It is a separate treaty organization, not part of the UN. It tries **individuals**, including heads of state, for four crimes: [[genocide|genocide]], [[crimes-against-humanity|crimes against humanity]], [[war-crimes|war crimes]] and the crime of aggression.",
      {list:[
        "**[[complementarity|Complementarity]]**: the ICC acts only when national courts are unwilling or unable to genuinely investigate and prosecute. It is a court of last resort.",
        "**Jurisdiction**: it can act over crimes committed on the territory of a state party, or by a state party’s national. It can also act when the Security Council refers a situation to it, or when a non-member accepts its jurisdiction.",
        "**Membership**: 125 states were parties at the time of writing (late 2026). Several major powers are not, including China, India, Russia and the United States. Five states (Burkina Faso, Chad, Mali, Niger and Venezuela) sent the UN formal notice in June and July 2026 that they would leave. A withdrawal takes effect one year after the UN receives the notice, so these five stay parties until mid-2027. Hungary had also given notice, in 2025, but in 2026 its new government canceled it before it took effect.",
        "**Enforcement**: it has no police. Arrests depend on states’ cooperation."
      ]}
    ]},
    {h:"A debated court", body:[
      "Before the ICC existed, the Security Council set up two temporary courts. One was for the former Yugoslavia (1993), the other for Rwanda (1994).",
      "The AU and others criticized the ICC’s early focus on African situations. Defenders note that the African governments concerned referred several of those cases to the Court themselves, and that it has since opened investigations on other continents. Critics also point to long, costly trials and to warrants that are not carried out. Supporters point to convictions, for example for using child soldiers.",
      {h:"Your turn 3"},
      "Read this invented opinion. In your notes, write (a) the main **claim**, (b) the **evidence** the writer gives, and (c) one fact from this lesson that the writer leaves out. The answers are at the start of the next part.",
      {ex:"“The ICC is unfair to Africa. For its first ten years, almost all its cases came from African countries. That proves the Court picks on African leaders.”", label:"Your turn 3: an opinion"}
    ]},
    {h:"Common misconceptions", body:[
      "**Answers to Your turn 3.** (a) Claim: the ICC is unfair to Africa and picks on African leaders. (b) Evidence: in its first ten years, almost all its cases came from African countries. (c) Left out: several of those cases were referred by the African governments themselves, and the Court has since opened investigations on other continents. The evidence is real, but it doesn’t prove the claim on its own.",
      {list:[
        "“**The ICJ tries war criminals.**” No: it hears cases between states. Individuals are tried by the ICC, special tribunals or national courts.",
        "“**The ICC is the UN’s court.**” It is an independent treaty body, though the Security Council can refer situations to it.",
        "“**International law is useless because the powerful sometimes break it.**” Breaking the rules has costs, and most rules are kept most of the time. But enforcement against the powerful is weak."
      ]},
      {key:"States mostly comply because of reciprocity, self-interest, reputation, domestic law and habit. Courts help, but only with consent (the ICJ) or as a last resort that depends on states (the ICC)."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["reciprocity","international-court-of-justice","advisory-opinion","international-criminal-court"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["complementarity","crimes-against-humanity","war-crimes"]}
    ]}
   ],
   try:[
    {id:"e2u23-l3-x7", after:0, type:"mcq", q:"Rules for sending mail between countries are almost never broken, even by states that break other rules. What best explains this?", options:[
      {t:"The rules solve a coordination problem that benefits every state", ok:true, why:"Right. Every state gains from following the rules and would lose by breaking them. When a rule makes life easier for everyone and costs little, self-interest and reciprocity keep states in line without any police."},
      {t:"A world police force inspects every post office", why:"There is no such force. Compliance here comes from shared benefit."},
      {t:"The Security Council has imposed sanctions to enforce postal rules", why:"The Council deals with threats to peace and security, not mail."},
      {t:"Postal rules are jus cogens norms that no state may break", why:"Jus cogens covers a small set of fundamental norms such as the ban on genocide. Postal rules are ordinary treaty rules."}
    ]},
    {id:"e2u23-l3-x8", after:1, type:"explain", q:"No world police can arrest a state. Explain why states still follow international law most of the time, and how a realist would qualify your answer.", size:"4–5 sentences", model:"Several reasons work together. Reciprocity: a state that mistreats foreign diplomats can expect its own diplomats to be mistreated. Self-interest: many rules, such as air traffic or postal standards, simply make life easier. Reputation: a state known for breaking promises finds it harder to make deals. Many countries also build treaty rules into their own law, and officials come to see following them as what a respectable state does. A realist would add that law mirrors power: states obey when it suits them and may break it when vital interests are at stake.", points:["Gives one reason for compliance, such as reciprocity", "Gives a second reason, such as self-interest or reputation", "Gives a further reason, such as domestic law or habit and identity", "Adds the realist view that states may break law when vital interests are at stake"]},
    {id:"e2u23-l8-x1", after:3, type:"mcq", q:"State A wants to take State B to the ICJ over a fishing dispute. B has never accepted the Court’s jurisdiction, has no treaty that sends such disputes to the Court, and refuses to agree to this case. What happens?", options:[
      {t:"The Court can’t hear the case unless B consents", ok:true, why:"Right. The ICJ hears cases only with the consent of the states involved, given by special agreement, a treaty clause or an advance declaration."},
      {t:"The Court hears it anyway, because all UN members must accept it", why:"UN members are parties to the Court’s Statute, but that doesn’t mean they accept every case. Consent is still needed."},
      {t:"The Security Council orders B to appear", why:"The Council doesn’t decide who appears before the ICJ. Consent is the basis of the Court’s jurisdiction."},
      {t:"The ICC takes the case instead", why:"The ICC tries individuals for international crimes. It doesn’t hear disputes between states."}
    ]},
    {id:"e2u23-l3-x5", after:5, type:"match", q:"Which body would normally deal with each situation?", pairs:[
      ["Two states disagree about where their sea border lies, and both accept the Court","International Court of Justice (a contentious case)","Disputes between consenting states are the ICJ’s core job."],
      ["The General Assembly wants the law on states’ climate obligations clarified","International Court of Justice (an advisory opinion)","UN organs can ask for advisory opinions. The Assembly did exactly this, and the Court answered in 2025."],
      ["A militia commander is accused of recruiting children under 15 as fighters, and no national court will act","International Criminal Court","It tries individuals for war crimes when national courts are unwilling or unable."],
      ["A war crimes suspect is being genuinely prosecuted by their own country’s courts","National courts, with the ICC standing back","Complementarity: a genuine national case keeps the ICC out."]
    ]},
    {id:"e2u23-l3-x6", after:5, type:"spot", q:"Tap the mistakes in this opinion piece.", ask:"is a mistake", parts:[
      "“",
      {t:"The International Criminal Court, the UN’s own court,", flag:true, why:"The ICC is an independent treaty body created by the Rome Statute, not a UN organ. The ICJ is the UN’s principal court."},
      " ",
      {t:"was created by the Rome Statute", flag:false, why:"Correct: adopted in 1998, in force since 2002."},
      " and ",
      {t:"can try anyone in the world for any crime.", flag:true, why:"It covers only four crimes, and only where it has jurisdiction. That means crimes on a member’s land or by a member’s citizens, or cases the Security Council sends it."},
      " ",
      {t:"It steps in only when national courts are unwilling or unable to act.", flag:false, why:"Correct: this is the principle of complementarity."},
      " Meanwhile ",
      {t:"the International Court of Justice sends convicted leaders to prison.", flag:true, why:"The ICJ judges disputes between states. It has no criminal jurisdiction over people."},
      " ",
      {t:"Its judgments bind the states that are parties to a case.", flag:false, why:"Correct: under the Charter and the Court’s Statute, parties must comply, even if enforcement is weak."},
      "”"
    ]}
   ],
   apply:{intro:"Read real cases and real news. The ICJ’s website is free and needs no account.", tasks:[
     {t:"Read the summary of one ICJ case", how:["Open the ICJ website (icj-cij.org) and choose “Cases”.","Pick one finished case and open the press release or summary of the judgment or opinion.","Note who the parties were, what they disagreed about, what the Court decided, and how the Court got jurisdiction."], write:"Case name… Parties… The question… The decision… How the states consented…"},
     {t:"Spot international law in a news story", how:["Find one news story that mentions international law, a treaty or a court.","Note which source of law it relies on (a treaty, custom, a court ruling) and which body is involved.","Check whether the story confuses the ICJ and the ICC, or treats a recommendation as binding."], write:"The story… The law it mentions… The body involved… Anything it got wrong or left unclear…"}
   ], proof:"One ICJ case summary in your own words, including how the Court got jurisdiction. One news story checked for legal accuracy."},
   read:[
     {book:"eir", where:"Chapter 5 “International Law” (Knut Traisbach)", note:"Read it after this lesson: it adds the debate about whether international law limits powerful states."},
     {book:"ospol", where:"Section 15.2 “International Law”", note:"A short account of the two courts."}
   ]
  },
  /* ===================== LESSON 7 · Human rights ===================== */
  {id:"e2u23-l4", title:"Human rights: from a declaration to treaties and courts", minutes:85,
   hook:{q:"The first draft of Article 1 of the Universal Declaration of Human Rights began “All men are born free and equal”. One delegate is widely credited with getting it changed to “All human beings”. Who?", options:["Eleanor Roosevelt of the United States","Hansa Mehta of India","René Cassin of France","Charles Malik of Lebanon"], answer:1, reveal:"**Hansa Mehta**, an Indian reformer and campaigner for women’s rights, is widely credited with the change. Eleanor Roosevelt chaired the drafting committee, and Cassin and Malik were key drafters too. People from many traditions shaped the Declaration, including P. C. Chang of China. This lesson follows human rights from that declaration to today’s treaties, UN bodies and regional courts."},
   goals:[
     "Explain what human rights are, and the three duties states have",
     "Describe the Universal Declaration and the core human rights treaties",
     "Explain how the UN watches states, and present the universality debate fairly",
     "Compare the regional systems of Europe, the Americas and Africa, and what exists in Asia"
   ],
   learn:[
    {h:"Rights you carry everywhere", body:[
      {lead:"Most rules belong to a place: the rules of a club, a school or a country. Human rights are meant to be different. They are rights you have because you are human, wherever you are and whoever governs you."},
      "Before 1945, how a government treated its own people was mostly seen as its own business, part of its [[sovereignty]]. The Holocaust and other atrocities of the Second World War changed that. The UN Charter made promoting “respect for human rights and for fundamental freedoms for all without distinction as to race, sex, language, or religion” one of the UN’s purposes.",
      "[[human-rights|Human rights]] in international law are rights that every person holds. States have three kinds of duty:",
      {list:[
        "**Respect**: the state itself must not violate rights. For example, police must not torture suspects.",
        "**Protect**: the state must stop others from violating rights. For example, police must stop a mob attacking someone.",
        "**Fulfill**: the state must take steps so people can enjoy rights. For example, it builds schools so children can be educated."
      ]},
      {key:"Human rights law is unusual international law. States make it, but it protects people, often against their own state."},
      {h:"Your turn 1"},
      "In your notes, write which duty (respect, protect or fulfill) each invented case is about. The answers are at the start of the next part.",
      {ol:[
        "A government trains midwives so that women in remote villages can get safe care when giving birth.",
        "A court orders police to stop arresting journalists for their reports.",
        "Labor inspectors close a factory where a private owner keeps workers locked in."
      ]}
    ]},
    {h:"The Universal Declaration (1948)", body:[
      "**Answers to Your turn 1.** (1) Fulfill: the state takes steps so people can enjoy the right to health. (2) Respect: the state’s own police must stop violating free expression. (3) Protect: the state stops a private person violating workers’ rights.",
      "The UN’s Commission on Human Rights, chaired by Eleanor Roosevelt, drafted the [[universal-declaration-human-rights|Universal Declaration of Human Rights (UDHR)]]. Its drafters included P. C. Chang of China, Charles Malik of Lebanon, René Cassin of France, Hansa Mehta of India and John Humphrey of Canada, who prepared the first draft.",
      "The General Assembly adopted it in Paris on **December 10, 1948**, now Human Rights Day. The UN then had 58 members. The vote was 48 in favor, none against and 8 abstentions; two members did not vote. The abstainers were six communist states of Eastern Europe, including the USSR and Yugoslavia, plus Saudi Arabia and South Africa. Its 30 articles cover two broad families of rights:",
      {table:[
        ["Civil and political rights","Economic, social and cultural rights"],
        ["Life, liberty and security of person","Social security"],
        ["Freedom from torture and slavery","Work, fair pay and rest"],
        ["Fair trial and equality before the law","An adequate standard of living, including food and housing"],
        ["Freedom of thought, religion, expression and assembly","Education"],
        ["Taking part in government, through free elections","Taking part in cultural life"]
      ]},
      "The UDHR is a **declaration**, not a treaty, so it was not legally binding when adopted. It has since inspired dozens of national constitutions. Many international lawyers think that some of its provisions, such as the ban on torture, have become [[customary-international-law|customary law]] (Lesson 5).",
      {h:"Your turn 2"},
      "How much support did the Declaration have? Work it out two ways. Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. In A1 type `=48/58*100` and tap **Enter** (yes votes as a share of all members). In A2 type `=48/(48+0)*100` (yes votes as a share of those who voted yes or no). Round to one decimal place. Always start with `=`. Tap **Back to the lesson** to return. In your notes, write both results and one sentence on why they differ. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: support for the Declaration (practice sheet)"}
    ]},
    {h:"From declaration to treaties", body:[
      "**Answer to Your turn 2.** A1 shows **82.8%**: 48 of all 58 members voted yes. A2 shows **100%**: nobody voted against. They differ because the first counts abstentions and absent members, and the second leaves them out. Both are true; a careful writer says which one they use.",
      "Turning the Declaration into binding law took two treaties, adopted in 1966 and in force in 1976. They are the **International Covenant on Civil and Political Rights** (ICCPR) and the **International Covenant on Economic, Social and Cultural Rights** (ICESCR). With the UDHR they form the “International Bill of Human Rights”. Other core treaties followed:",
      {table:[
        ["Treaty (common short name)","Adopted"],
        ["Elimination of Racial Discrimination (ICERD)","1965"],
        ["Civil and Political Rights (ICCPR); Economic, Social and Cultural Rights (ICESCR)","1966"],
        ["Elimination of Discrimination against Women (CEDAW)","1979"],
        ["Against Torture (CAT)","1984"],
        ["Rights of the Child (CRC)","1989"],
        ["Rights of Migrant Workers and their Families","1990"],
        ["Rights of Persons with Disabilities; Protection from Enforced Disappearance","2006"]
      ]},
      "The Convention on the Rights of the Child is the most widely ratified human rights treaty. Every UN member is a party except the United States, which has signed it but not ratified it."
    ]},
    {h:"How the UN watches, and a real debate", body:[
      "The UN can’t force states to respect rights. It watches, reports and asks questions:",
      {list:[
        "**[[treaty-body|Treaty bodies]]**: each core treaty has a committee of independent experts. States send it regular reports, and the committee questions them and makes recommendations. Some committees also hear complaints from individuals, if the state has accepted that procedure.",
        "**The [[human-rights-council|Human Rights Council]]**: 47 states elected by the General Assembly. It was created in 2006 to replace the Commission on Human Rights. Through the [[universal-periodic-review|Universal Periodic Review]], other states examine every UN member’s record every few years.",
        "**Independent experts**, called special rapporteurs, investigate themes or countries. The **Office of the High Commissioner for Human Rights** (created in 1993) supports the whole system."
      ]},
      {h:"Universal or relative?"},
      "In 1993, a meeting of Asian governments issued the **Bangkok Declaration**. It accepted universal rights, but it stressed national and regional differences. It also warned against using rights to interfere in states’ affairs. A few months later, the UN’s World Conference in Vienna declared that all human rights are “universal, indivisible and interdependent and interrelated”.",
      "Supporters of universality stress that people of many cultures drafted the Declaration. They add that rights protect individuals against those in power, wherever they live. Critics, including some postcolonial scholars, ask whose values and priorities dominate. They point out that powerful states criticize others more readily than themselves. Scholars from every region take both points seriously.",
      {h:"Your turn 3"},
      "Write 3 to 5 sentences in your notes that present both sides of the 1993 debate. Don’t say which side is right. Check your writing against this list:",
      {list:[
        "It says what the Bangkok Declaration stressed.",
        "It says what the Vienna conference declared.",
        "It gives one argument from supporters of universality.",
        "It gives one concern raised by critics."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Regional systems", body:[
      "**Model answer to Your turn 3.** In 1993 the Bangkok Declaration accepted that rights are universal. But it stressed national and regional differences, and warned against using rights to interfere. The Vienna conference said all rights are universal and depend on each other. Supporters of universality say people of many cultures drafted the Declaration, and that rights protect individuals everywhere. Critics ask whose priorities dominate, and note that powerful states criticize others more than themselves.",
      "Some regions have built their own systems, often stronger than the UN’s because they include courts.",
      {table:[
        ["Region","Main treaty","Court or body"],
        ["Europe (46 states of the Council of Europe, a separate body from the EU)","European Convention on Human Rights, 1950","European Court of Human Rights, Strasbourg; binding judgments; individuals can apply"],
        ["The Americas (Organization of American States)","American Convention on Human Rights, 1969 (in force 1978)","Inter-American Commission (Washington) and Inter-American Court (San José, Costa Rica)"],
        ["Africa (African Union)","African Charter on Human and Peoples’ Rights, 1981 (in force 1986)","African Commission (Banjul) and African Court (Arusha, Tanzania); the Court began in 2004"],
        ["Southeast Asia (ASEAN)","ASEAN Human Rights Declaration, 2012","An intergovernmental commission (since 2009); no court"]
      ]},
      "The African Charter is distinctive. Alongside individual rights, it includes **peoples’ rights**, such as self-determination and development. It also includes **duties** of individuals toward family and community. Asia and the Pacific have no region-wide human rights court. The Arab League adopted an Arab Charter on Human Rights in 2004.",
      {fig:'<svg viewBox="0 0 340 372"><defs><marker id="e2u23-l4-a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><g stroke-width="2"><rect class="d-soft" x="40" y="8" width="260" height="52" rx="8"/><rect class="d-lup" x="40" y="86" width="260" height="52" rx="8"/><rect class="d-gold" x="8" y="172" width="156" height="66" rx="8"/><rect class="d-gold" x="176" y="172" width="156" height="66" rx="8"/><rect class="d-sage" x="40" y="272" width="260" height="52" rx="8"/></g><g class="d-ink" stroke-width="2" fill="none"><path d="M170 60 L170 82" marker-end="url(#e2u23-l4-a)"/><path d="M140 138 L96 168" marker-end="url(#e2u23-l4-a)"/><path d="M200 138 L244 168" marker-end="url(#e2u23-l4-a)"/><path d="M86 238 L130 268" marker-end="url(#e2u23-l4-a)"/><path d="M254 238 L210 268" marker-end="url(#e2u23-l4-a)"/></g><text x="170" y="30" text-anchor="middle">A person’s rights are violated</text><text class="s" x="170" y="48" text-anchor="middle">by their own state’s officials</text><text x="170" y="108" text-anchor="middle">National courts first</text><text class="s" x="170" y="126" text-anchor="middle">“exhaust domestic remedies”</text><text x="86" y="196" text-anchor="middle">Regional court</text><text class="s" x="86" y="214" text-anchor="middle">if the state accepts it:</text><text class="s" x="86" y="230" text-anchor="middle">a binding judgment</text><text x="254" y="196" text-anchor="middle">UN treaty body</text><text class="s" x="254" y="214" text-anchor="middle">if the state accepts it:</text><text class="s" x="254" y="230" text-anchor="middle">“views”, not binding</text><text x="170" y="294" text-anchor="middle">The state is asked to act</text><text class="s" x="170" y="312" text-anchor="middle">pay, change a law, reopen a case</text><text class="s" x="170" y="348" text-anchor="middle">Follow-up is monitored, but nobody</text><text class="s" x="170" y="364" text-anchor="middle">can force a state to comply.</text></svg>', alt:"A flow chart. A person’s rights are violated by their state. They go to national courts first. Then, if the state has accepted it, they go to a regional court (binding judgment) or a UN treaty body (non-binding views). The state is asked to act, such as paying compensation, changing a law or reopening a case. Follow-up is monitored, but compliance can’t be forced.", cap:"How an individual complaint usually travels. International bodies are a backstop, not a first stop."},
      "Before a person can go to an international body, they must normally **exhaust domestic remedies**: use the courts in their own country first. National courts get the first chance to put things right.",
      {h:"Common misconceptions"},
      {list:[
        "“**The UDHR is a binding treaty.**” It is a declaration. The binding obligations are in the Covenants and other treaties, and in custom.",
        "“**Human rights are a purely Western idea.**” The drafters came from many traditions and regions. Newly independent states pushed hard for the treaty against racial discrimination and for the right of peoples to self-determination in both Covenants. The debate about whose priorities dominate is real, but the simple claim is inaccurate.",
        "“**The Council of Europe is part of the EU.**” It is a separate, larger organization of 46 states."
      ]}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["human-rights","universal-declaration-human-rights","treaty-body","human-rights-council","universal-periodic-review"]}
    ]}
   ],
   try:[
    {id:"e2u23-l4-x2", after:1, type:"sort", q:"Sort each right into the family it belongs to.", buckets:["Civil and political","Economic, social and cultural"], items:[
      {t:"Freedom of expression", b:0, why:"A classic civil and political right, in the ICCPR."},
      {t:"A fair trial before an independent court", b:0, why:"Due process is a civil and political right."},
      {t:"Voting in genuine periodic elections", b:0, why:"Political participation is in the ICCPR."},
      {t:"Free primary education", b:1, why:"Education is an economic, social and cultural right, in the ICESCR."},
      {t:"Safe and healthy working conditions", b:1, why:"Rights at work belong to the ICESCR."},
      {t:"The highest attainable standard of health", b:1, why:"The right to health is in the ICESCR."}
    ]},
    {id:"e2u23-l4-x1", after:3, type:"order", q:"Put these milestones of the human rights system in order.", items:[
      {t:"The UN Charter names human rights among the UN’s purposes", why:"1945: the starting point."},
      {t:"The General Assembly adopts the Universal Declaration", why:"December 10, 1948, in Paris."},
      {t:"The two International Covenants are adopted", why:"1966; they entered into force in 1976."},
      {t:"The Convention on the Elimination of Discrimination against Women is adopted", why:"1979."},
      {t:"The Convention on the Rights of the Child is adopted", why:"1989; it became the most widely ratified human rights treaty."},
      {t:"The Human Rights Council replaces the Commission on Human Rights", why:"2006."}
    ]},
    {id:"e2u23-l4-x9", after:3, type:"mcq", q:"An expert committee meets in Geneva. It reads a state’s report on how it treats children, asks the state’s officials hard questions and then publishes recommendations. Which part of the UN system is this?", options:[
      {t:"A treaty body, here for the Convention on the Rights of the Child", ok:true, why:"Right. Each core treaty has a committee of independent experts that reviews state reports and makes recommendations."},
      {t:"The Universal Periodic Review", why:"In the UPR, other **states** review a country’s whole record. Here independent experts review one treaty."},
      {t:"The Security Council acting under Chapter VII", why:"The Security Council deals with peace and security, and it is made of states, not independent experts."},
      {t:"The International Criminal Court", why:"The ICC tries individuals for international crimes. It doesn’t review state reports."}
    ]},
    {id:"e2u23-l4-x3", after:4, type:"mcq", q:"Ana lives in a member state of the Council of Europe. She believes her trial was unfair and wants to take her case to the European Court of Human Rights. What must she normally do first?", options:[
      {t:"Take her case through the available courts in her own country", ok:true, why:"Correct. International bodies normally require “exhaustion of domestic remedies”: national courts get the first chance to put things right."},
      {t:"Ask the UN Security Council to refer her case", why:"The Security Council deals with peace and security. Individuals apply to the European Court directly."},
      {t:"Persuade another state to sue her government at the ICJ for her", why:"Individuals can apply to the European Court themselves; the ICJ isn’t a human rights court for individuals."},
      {t:"Get her government’s permission to apply", why:"The whole point of the system is that individuals can complain against their state; no permission is needed."}
    ]},
    {id:"e2u23-l4-x4", after:4, type:"match", q:"Match each regional system with its feature.", pairs:[
      ["Europe","A court in Strasbourg whose judgments bind the 46 member states of the Council of Europe","The European Court of Human Rights applies the 1950 Convention."],
      ["The Americas","A commission in Washington and a court in San José","The Inter-American Commission and Court apply the American Convention."],
      ["Africa","A charter that adds peoples’ rights and individual duties","The African Charter on Human and Peoples’ Rights (1981) is distinctive in this."],
      ["Southeast Asia","A declaration and an intergovernmental commission, but no court","ASEAN adopted a Human Rights Declaration in 2012; its commission dates from 2009."]
    ]}
   ],
   apply:{intro:"Read human rights texts and records directly. They are free and need no account.", tasks:[
     {t:"Read the UDHR and pick three articles", how:["Open the Universal Declaration on the UN’s website (un.org). It is available in hundreds of languages, so choose one you read comfortably.","Read all 30 articles. They are short.","Pick three articles that matter most to your daily life, and one you hadn’t heard of before."], write:"Three articles and why they matter to me… One that surprised me…"},
     {t:"Look at one country’s Universal Periodic Review", how:["Open the UN human rights office site (ohchr.org) and find “Universal Periodic Review”, then the page for any country.","Read the summary of recommendations other states made.","Note which recommendations the state accepted or only noted, and which states made them."], write:"Country… Three recommendations… Accepted or noted… Patterns I see…"}
   ], proof:"Notes on three UDHR articles in your own words, and on one country’s UPR recommendations."},
   read:[
     {book:"ospol", where:"Section 15.2 “International Law” and Section 15.5 “Non-state Actors: Nongovernmental Organizations (NGOs)”", note:"For how human rights NGOs watch states and push for change."}
   ]
  },
  /* ===================== LESSON 8 · The responsibility to protect ===================== */
  {id:"e2u23-l9", title:"When states fail: the responsibility to protect", minutes:80,
   hook:{q:"*Content note: this lesson discusses genocide and mass killing. It describes them briefly and factually.* In April 1994, as mass killing spread in Rwanda, a small UN peacekeeping force was already in the country. What did the Security Council do with it?", options:["Sent thousands more troops at once","Cut it sharply, to a few hundred","Handed it to the African Union","Gave it new orders to stop the killing by force"], answer:1, reveal:"**It cut it sharply.** On April 21, 1994, the Council voted to reduce the force to about 270 people. Over about 100 days, hundreds of thousands of people were murdered. A UN-commissioned independent inquiry later described a failure of the whole UN system. This lesson asks the hard question that followed: what should the world do when a government fails to protect its people, or turns on them?"},
   goals:[
     "Explain the hard question that Rwanda, Srebrenica and Kosovo raised about sovereignty",
     "Explain where the responsibility to protect came from and the four crimes it covers",
     "Sort actions into R2P’s three pillars",
     "Describe R2P in practice, and the debates about it, fairly"
   ],
   learn:[
    {h:"When the state is the threat", body:[
      {lead:"Human rights treaties assume a government that is willing to protect its people. What if the government itself is the threat, or cannot stop the killing?"},
      "In **Rwanda**, over about 100 days from April 1994, hundreds of thousands of people were murdered. Most of them were Tutsi. Moderate Hutu and others who opposed the killing were also murdered. The UN now calls it the 1994 genocide against the Tutsi in Rwanda. As the hook showed, the Security Council cut its small peacekeeping force instead of reinforcing it.",
      "In **Srebrenica**, in Bosnia and Herzegovina, in July 1995, more than 8,000 Bosniak men and boys were killed. Bosnian Serb forces had overrun a town that the UN had declared a “safe area”. International courts later ruled that this was [[genocide]].",
      "Both cases showed the same problem. The UN and its members had information and some presence, but they did not act in time."
    ]},
    {h:"Kosovo and Annan’s question", body:[
      "In 1999, NATO bombed Yugoslavia for 78 days. The reason was the treatment of Kosovo’s Albanian population. It did this **without** Security Council authorization, which Russia and China were expected to block. This was a case of [[humanitarian-intervention|humanitarian intervention]]: using force in another state, without its consent, to stop mass atrocities.",
      "Opinions split sharply. Some called it a necessary rescue. Others called it an illegal use of force that broke the Charter. An independent international commission on Kosovo called it “illegal but legitimate”.",
      "In 2000, Secretary-General Kofi Annan put the problem to the world. Suppose using force to stop mass killing is an unacceptable attack on sovereignty, he said. Then how should the world respond to a Rwanda or a Srebrenica?",
      {h:"Your turn 1"},
      "In your notes, write one sentence for each view of Kosovo: (a) “a necessary rescue” and (b) “an illegal use of force”. For each, name what that view stresses most. The answer is at the start of the next part."
    ]},
    {h:"Sovereignty as responsibility", body:[
      "**Answer to Your turn 1** (your wording can differ). (a) Supporters said force was needed to stop mass killing when the Security Council was blocked; they stress **protecting people**. (b) Critics said the Charter allows force only in self-defense or with Council authorization; they stress **the rules on force** and the risk that powerful states use “rescue” as an excuse.",
      "One answer came from the International Commission on Intervention and State Sovereignty. Canada set it up, and Gareth Evans of Australia and Mohamed Sahnoun of Algeria co-chaired it. Its 2001 report was called *The Responsibility to Protect*. It built on an idea developed by the Sudanese diplomat Francis Deng and colleagues: **sovereignty as responsibility**. Sovereignty, they argued, protects a state from outside interference, but it also carries a duty to protect the state’s own people. The African Union had already written a right to intervene into its founding Act in 2000 (Lesson 4).",
      "At the **2005 World Summit**, world leaders endorsed a version of the [[responsibility-to-protect|responsibility to protect]] (R2P) in paragraphs 138 and 139 of the Outcome Document. It covers four things only:",
      {list:[
        "**[[genocide|Genocide]]**: acts meant to destroy a national, ethnic, racial or religious group.",
        "**[[war-crimes|War crimes]]**: serious breaches of the laws of war, such as attacking civilians.",
        "**[[ethnic-cleansing|Ethnic cleansing]]**: forcing a group out of an area by violence and terror.",
        "**[[crimes-against-humanity|Crimes against humanity]]**: serious acts such as murder or torture, as part of a large or planned attack on civilians."
      ]}
    ]},
    {h:"Three pillars", body:[
      "In 2009 Secretary-General Ban Ki-moon described R2P as three pillars:",
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-panel" x="10" y="8" width="320" height="58" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Protect people from four crimes</text><text class="s" x="170" y="52" text-anchor="middle">genocide, war crimes, ethnic cleansing, CAH</text><g stroke-width="2"><rect class="d-lup" x="10" y="80" width="98" height="200" rx="8"/><rect class="d-gold" x="116" y="80" width="94" height="200" rx="8"/><rect class="d-rose" x="218" y="80" width="112" height="200" rx="8"/></g><text x="59" y="106" text-anchor="middle">Pillar 1</text><text x="163" y="106" text-anchor="middle">Pillar 2</text><text x="274" y="106" text-anchor="middle">Pillar 3</text><g class="s" text-anchor="middle"><text x="59" y="136">Each state</text><text x="59" y="154">protects its</text><text x="59" y="172">own people</text><text x="163" y="136">Others help</text><text x="163" y="154">states do this:</text><text x="163" y="172">advice,</text><text x="163" y="190">training, aid</text><text x="274" y="136">If a state is</text><text x="274" y="154">manifestly</text><text x="274" y="172">failing: timely,</text><text x="274" y="190">decisive action</text><text x="274" y="208">through the UN,</text><text x="274" y="226">force only with</text><text x="274" y="244">Security</text><text x="274" y="262">Council approval</text></g><text class="s" x="170" y="306" text-anchor="middle">CAH means crimes against humanity.</text><text class="s" x="170" y="322" text-anchor="middle">Most R2P work is prevention (pillars 1 and 2).</text></svg>', alt:"A roof labeled ‘protect people from four crimes: genocide, war crimes, ethnic cleansing, crimes against humanity’ rests on three pillars. Pillar 1: each state protects its own people. Pillar 2: others help states do this through advice, training and aid. Pillar 3: if a state is manifestly failing, timely and decisive collective action through the UN, with force only with Security Council approval.", cap:"The three pillars of R2P, as set out in the Secretary-General’s 2009 report."},
      "“Manifestly failing” means clearly failing, for everyone to see. Pillar 3 starts with peaceful tools: diplomacy, mediation, sanctions and referral to the ICC. Force comes last.",
      {warn:"R2P is a political commitment, not a new legal right to invade. Using force still requires the Security Council under the Charter. Military action is a last resort within pillar 3, which also includes diplomacy and sanctions."},
      {h:"Your turn 2"},
      "In your notes, write the pillar (1, 2 or 3) for each invented action. The answers are at the start of the next part.",
      {ol:[
        "A government sets up a commission to stop hate speech against a minority before elections.",
        "A regional bank funds a judges’ training program that a government asked for.",
        "The Security Council asks the ICC to look into mass killing after the government ignored warnings.",
        "Mediators sent by the UN hold talks with a government whose forces are attacking villages, after it refused offers of help."
      ]}
    ]},
    {h:"R2P in practice", body:[
      "**Answers to Your turn 2.** (1) Pillar 1: the state protects its own people. (2) Pillar 2: help that the state asked for. (3) Pillar 3: a collective response through the UN, without force. (4) Pillar 3: the state is failing and refused help, so this is a collective response, using diplomacy first.",
      {list:[
        "**Kenya, 2008**: deadly violence followed an election. Mediation led by Kofi Annan, on behalf of the AU, helped broker a power-sharing deal. It is often cited as R2P working through diplomacy.",
        "**Libya, 2011**: Security Council Resolution 1973 authorized “all necessary measures” to protect civilians. Ten members voted for it, and five abstained: Brazil, China, Germany, India and Russia. A NATO-led air campaign followed, and the government fell. Critics argued the mission went beyond protecting civilians to changing the government. Brazil then proposed a related idea, “responsibility while protecting”, calling for stricter rules on how such mandates are carried out.",
        "**Since then**, Security Council divisions, including vetoes, have blocked strong collective action in several crises. Supporters and critics both describe R2P as applied unevenly."
      ]},
      {h:"Your turn 3"},
      "Use the vote rule from Lesson 2 on Resolution 1973: 10 yes, 0 no, 5 abstentions (two of them permanent members, China and Russia). In your notes, answer: (a) Did it pass, and why? (b) What is the smallest number of “yes” members who could have switched to abstaining and made it fail? (c) What could one permanent member have done to block it alone? The answers are at the start of the next part."
    ]},
    {h:"Through the lenses", body:[
      "**Answers to Your turn 3.** (a) It passed: 10 yes votes is at least nine, and no permanent member voted no. Abstentions are not vetoes. (b) **Two**: with 8 yes votes it would have failed. (c) Voted no: one permanent “no” is a veto.",
      "A {{realism|realist}} expects R2P to be used when it suits powerful states and ignored when it doesn’t. A {{constructivism|constructivist}} notes that a new norm has changed the language of debate. Governments now argue about how, not whether, mass atrocities concern everyone. {{postcolonialism-ir|Postcolonial}} critics hear echoes of the colonial “civilizing mission” in intervention by powerful states. Many African and Asian supporters stress pillar 2 and prevention.",
      {h:"Common misconceptions"},
      {list:[
        "“**R2P lets any country invade another to stop abuses.**” It works within the Charter, and force needs Security Council authorization.",
        "“**R2P means military intervention.**” Most of it is prevention and help (pillars 1 and 2), and pillar 3 starts with peaceful tools.",
        "“**NATO used R2P in Kosovo.**” R2P did not exist yet in 1999. The Kosovo debate helped inspire it."
      ]},
      {key:"R2P recasts sovereignty as responsibility. States must protect their people from four crimes, others should help, and the UN should respond when a state clearly fails. But it creates no new right to use force."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["responsibility-to-protect","humanitarian-intervention","genocide","ethnic-cleansing","crimes-against-humanity","war-crimes"]}
    ]}
   ],
   try:[
    {id:"e2u23-l4-x5", after:3, type:"sort", q:"Under R2P, which pillar does each action belong to?", buckets:["Pillar 1: the state’s own duty","Pillar 2: helping states","Pillar 3: collective response"], items:[
      {t:"A government passes laws against hate speech that incites violence and trains police to protect minorities", b:0, why:"A state protecting its own population is pillar one."},
      {t:"Neighboring states fund an early-warning system that a country asked for", b:1, why:"Outside help for a state that wants to protect its people is pillar two."},
      {t:"A UN team advises a government on preventing violence before an election", b:1, why:"Assistance and capacity-building are pillar two."},
      {t:"The Security Council imposes targeted sanctions on leaders organizing mass killings", b:2, why:"When a state is manifestly failing, collective measures through the UN are pillar three."},
      {t:"The Security Council authorizes force to protect civilians from imminent massacre", b:2, why:"The last-resort part of pillar three, which needs Council authorization."}
    ]},
    {id:"e2u23-l9-x1", after:4, type:"order", q:"Put these events in the order they happened.", items:[
      {t:"Genocide against the Tutsi in Rwanda", why:"1994, over about 100 days from April."},
      {t:"Killings at Srebrenica, a UN “safe area”", why:"July 1995."},
      {t:"NATO bombs Yugoslavia over Kosovo without Council authorization", why:"1999."},
      {t:"The African Union’s founding Act gives it a right to intervene over grave crimes", why:"Adopted in 2000."},
      {t:"World leaders endorse the responsibility to protect", why:"The 2005 World Summit, paragraphs 138 and 139."},
      {t:"The Security Council authorizes “all necessary measures” in Libya", why:"Resolution 1973, March 2011."}
    ]},
    {id:"e2u23-l4-x6", after:4, type:"spot", q:"Tap the claims in this column that are inaccurate.", ask:"is inaccurate", parts:[
      "“",
      {t:"The responsibility to protect gives any state the right to invade a country to stop abuses.", flag:true, why:"R2P works within the Charter: force needs Security Council authorization, and it covers only four crimes."},
      " ",
      {t:"World leaders endorsed it at the 2005 World Summit.", flag:false, why:"Correct: paragraphs 138 and 139 of the Outcome Document."},
      " ",
      {t:"It covers genocide, war crimes, ethnic cleansing and crimes against humanity.", flag:false, why:"Correct: those are its four crimes."},
      " Like ",
      {t:"the Universal Declaration of Human Rights, a binding treaty,", flag:true, why:"The UDHR is a declaration adopted by the General Assembly, not a treaty, though parts may now be customary law."},
      " R2P reflects a changed view of sovereignty. In Libya in 2011 ",
      {t:"the Security Council authorized measures to protect civilians.", flag:false, why:"Correct: Resolution 1973."},
      " ",
      {t:"Since then, R2P has been applied consistently in every crisis.", flag:true, why:"Supporters and critics agree it has been applied unevenly. Council divisions have blocked action in several crises."},
      "”"
    ]},
    {id:"e2u23-l4-x7", after:5, type:"mcq", q:"An analyst says: “Since R2P, even governments accused of atrocities argue that they are protecting civilians, not that atrocities are their own business.” Which lens is she using?", options:[
      {t:"Constructivism: a new norm has changed what states must say", ok:true, why:"Right. States must now speak in a certain way to be seen as legitimate. Constructivists study how norms change the language and expectations of states, even when behavior lags behind."},
      {t:"Realism: power alone decides what states say", why:"A realist would stress interests and power, not the spread of a norm changing how states justify themselves."},
      {t:"Liberalism: trade and institutions make cooperation cheaper", why:"Liberals stress interdependence and institutions. The analyst’s point is about a norm changing how states justify themselves."},
      {t:"Neofunctionalism: cooperation spills over from one sector to others", why:"Neofunctionalism explains regional integration, not the spread of human rights norms."}
    ]},
    {id:"e2u23-l4-x8", after:5, type:"explain", q:"In 2000 Kofi Annan asked how the world should respond to a Rwanda or a Srebrenica, if humanitarian intervention is an unacceptable attack on sovereignty. Explain how the responsibility to protect (R2P) tries to answer him. Explain why it is not a right to invade.", size:"4–5 sentences", model:"R2P builds on the idea of sovereignty as responsibility. Sovereignty is both a shield and a duty to protect one’s people. Endorsed in 2005, it covers four crimes: genocide, war crimes, ethnic cleansing and crimes against humanity. It has three pillars. Each state protects its own people. Others help states do this. If a state is manifestly failing, there should be timely, collective action through the UN. But R2P is a political commitment, not a new legal right. Force still needs Security Council approval and is a last resort. Supporters and critics both say it has been applied unevenly.", points:["Explains sovereignty as responsibility", "Names the four crimes or the three pillars", "Explains that collective action comes when a state manifestly fails", "Explains that force still needs Security Council approval, so it is not a right to invade"]}
   ],
   apply:{intro:"Compare real positions on R2P. UN meeting records are free and need no account.", tasks:[
     {t:"Compare two views of R2P", how:["Find two short statements on R2P from different governments or regional groups. One source is a General Assembly debate on R2P (search “General Assembly debate responsibility to protect statement”).","Note what each one stresses: prevention, sovereignty, Council action, or the risks of misuse.","Summarize both fairly, without deciding which is right."], write:"Statement 1: who and main points… Statement 2: who and main points… Where they agree…"}
   ], proof:"A balanced summary of two governments’ or groups’ views on R2P."},
   read:[
     {book:"eir", where:"Chapter 11 “Protecting People” (Alex J. Bellamy)", note:"Read it after this lesson. Written by a leading R2P scholar, it adds detail on how the norm developed and where it has struggled."}
   ]
  },
  /* ===================== LESSON 9 · Trade ===================== */
  {id:"e2u23-l5", title:"Trade: why countries trade, and the rules they made", minutes:90,
   hook:{q:"A country puts a 20% tariff on imported shoes. Who actually hands the tariff money to that country’s government?", options:["The government of the country that exported the shoes","The foreign factory that made them","The business in the importing country that brings the shoes in","Nobody: tariffs are only paperwork"], answer:2, reveal:"**The importing business** pays the tariff to its own country’s customs service. Who ends up bearing the cost is a separate question. Importers may pass it on to shoppers as higher prices, or foreign makers may cut their prices to stay competitive. Studies of the 2018–2019 US–China tariff increases found that most of the cost was passed on to buyers in the importing country. This lesson looks at why countries trade, why they sometimes protect themselves, and the rules they made."},
   goals:[
     "Explain comparative advantage with opportunity cost, and its limits",
     "Name the tools of protectionism, calculate a tariff, and compare the arguments for and against",
     "Explain what GATT and the WTO do, including most-favored-nation and national treatment",
     "Apply the WTO’s two non-discrimination rules to simple cases"
   ],
   learn:[
    {h:"Where politics meets money", body:[
      {lead:"Look at a phone. Its design, chips, screen, battery, minerals and assembly may come from a dozen countries. The parts move under trade rules, are priced in currencies and are taxed at borders. Every step involves political decisions."},
      "[[international-political-economy|International political economy]] (IPE) studies how politics and economics shape each other across borders. Who sets the rules of trade and money? Who gains and who loses? How does wealth turn into power, and power into wealth? It connects with [[globalization]], which you met in sociology.",
      "The last four lessons cover these questions. This lesson is about trade and its rules. Lesson 10 covers money and debt, Lesson 11 three views of who gains, and Lesson 12 development and aid."
    ]},
    {h:"Why trade? Comparative advantage", body:[
      "Adam Smith (*The Wealth of Nations*, 1776) argued that countries gain by specializing in what they make most efficiently and trading for the rest. David Ricardo (*On the Principles of Political Economy and Taxation*, 1817) made a more surprising point. Trade can benefit both sides **even if one country is better at making everything**.",
      "The idea that matters is **[[opportunity-cost|opportunity cost]]**: what you give up to make something. Picture a skilled lawyer who also types faster than her assistant. She still pays the assistant to type, because every hour she spends typing is an hour of legal work lost.",
      {fig:'<svg viewBox="0 0 340 318"><text x="170" y="20" text-anchor="middle">One worker, one day (invented figures)</text><rect class="d-lup" x="8" y="34" width="158" height="190" rx="10" stroke-width="2"/><rect class="d-gold" x="174" y="34" width="158" height="190" rx="10" stroke-width="2"/><text x="87" y="58" text-anchor="middle">Coralia</text><text x="253" y="58" text-anchor="middle">Montaña</text><g class="s" text-anchor="middle"><text x="87" y="84">6 sacks of rice</text><text x="87" y="102">or 2 radios</text><text x="253" y="84">1 sack of rice</text><text x="253" y="102">or 1 radio</text><text x="87" y="138">1 radio costs</text><text x="87" y="156">3 sacks of rice</text><text x="253" y="138">1 radio costs</text><text x="253" y="156">1 sack of rice</text><text x="87" y="192">cheaper at: rice</text><text x="253" y="192">cheaper at: radios</text></g><path class="d-ink" d="M20 120 L154 120 M186 120 L320 120 M20 174 L154 174 M186 174 L320 174" stroke-width="1"/><rect class="d-sage" x="8" y="236" width="324" height="74" rx="10" stroke-width="2"/><text x="170" y="258" text-anchor="middle">Trade at 2 sacks of rice per radio:</text><text class="s" x="170" y="278" text-anchor="middle">Coralia gets a radio for 2 sacks, not 3.</text><text class="s" x="170" y="296" text-anchor="middle">Montaña gets 2 sacks for a radio costing it 1.</text></svg>', alt:"Coralia: one worker-day makes 6 sacks of rice or 2 radios, so 1 radio costs 3 sacks of rice; it is relatively cheaper at rice. Montaña: one worker-day makes 1 sack or 1 radio, so 1 radio costs 1 sack; it is relatively cheaper at radios. Trading at 2 sacks per radio, Coralia gets a radio for 2 sacks instead of 3, and Montaña gets 2 sacks for a radio that cost it 1.", cap:"Coralia is better at both goods (absolute advantage), but each country has a comparative advantage in one."},
      "Coralia is more productive at both goods: it has an [[absolute-advantage|absolute advantage]]. But for Coralia a radio costs 3 sacks of rice, while for Montaña it costs only 1. So Montaña has the [[comparative-advantage|comparative advantage]] in radios, and Coralia in rice. Suppose each specializes and they trade at any price between 1 and 3 sacks per radio. Then **both** end up with more than they could make alone.",
      {h:"Your turn 1"},
      "Invented figures. In Kalo, one worker-day makes 8 fish or 4 baskets. In Tumi, one worker-day makes 3 fish or 3 baskets. Work out what one basket costs each country in fish, and what one fish costs in baskets. Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Type these, tapping **Enter** after each: in A1 `=8/4` (Kalo: fish per basket), in A2 `=3/3` (Tumi: fish per basket), in A3 `=4/8` (Kalo: baskets per fish), in A4 `=3/3` (Tumi: baskets per fish). Always start with `=`. Tap **Back to the lesson** to return. In your notes, write which country has the comparative advantage in baskets, and which in fish. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 1: opportunity costs (practice sheet)"}
    ]},
    {h:"What the model leaves out", body:[
      "**Answer to Your turn 1.** A1 = **2** and A2 = **1**: a basket costs Kalo 2 fish but Tumi only 1, so **Tumi** has the comparative advantage in baskets. A3 = **0.5** and A4 = **1**: a fish costs Kalo half a basket but Tumi a whole one, so **Kalo** has it in fish. Kalo is better at both (absolute advantage), but both gain by specializing.",
      "The model is powerful, but simple. Economists and critics point to what it leaves out:",
      {list:[
        "**Gains for a country are not gains for everyone.** Rice farmers in Montaña and radio workers in Coralia may lose their jobs, even if each country as a whole gains. Whether the winners help the losers is a political choice.",
        "**Adjustment is slow.** The model assumes workers can move easily between industries. Real economies adjust slowly and painfully, and some regions are hit hard.",
        "**Comparative advantage can change.** A country that specializes in raw materials today may want to build industries tomorrow. That is the starting point for the critics in Lesson 11."
      ]}
    ]},
    {h:"Protectionism and tariffs", body:[
      "[[protectionism|Protectionism]] means policies that shield domestic producers from foreign competition. The main tools are:",
      {list:[
        "**[[tariff|Tariffs]]**: taxes on imports, usually a percentage of the goods’ value.",
        "**[[quota|Quotas]]**: limits on how much of a good can be imported.",
        "**[[subsidy|Subsidies]]**: government money that helps domestic producers, such as grants, tax breaks or cheap loans.",
        "**Rules and standards** that make imports harder. They may or may not be justified by safety or health."
      ]},
      {ex:"A shop imports jackets valued at US$40 each. The tariff is 25%.\nTariff per jacket = 25% × 40 = 0.25 × 40 = US$10, paid by the importer to its own customs service.\nIf the importer passes the whole cost on, each jacket now costs the store US$50 before it adds its own profit.", label:"Example: a tariff (invented figures)"},
      {table:[
        ["Arguments for protection","Arguments against"],
        ["**Infant industries** need time to grow before they face world competition (Alexander Hamilton, 1791; Friedrich List, 1841)","Consumers, and firms that use imports, pay higher prices"],
        ["Some industries matter for national security","Other countries retaliate, so exporters lose markets"],
        ["Protects jobs and communities from sudden shocks","Protected firms may stay inefficient"],
        ["A bargaining chip in negotiations","Can spiral into trade wars that hurt everyone"]
      ]},
      "The classic warning is the 1930s. The United States raised many tariffs in the Smoot–Hawley Act of 1930. Other countries retaliated, and world trade fell steeply during the Great Depression. Economists still debate how much the tariffs deepened the Depression. But the episode shaped the drive after 1945 to cut trade barriers through shared rules.",
      {h:"Your turn 2"},
      "Read two invented statements about a new tariff on imported steel. In your notes, write which arguments from the table each speaker uses, and one thing each speaker leaves out. The answer is at the start of the next part.",
      {ex:"Steelworkers’ union: “The tariff saves 4,000 jobs in our towns, and a country at war needs its own steel.”\nCar maker: “Our steel now costs more, so our cars cost more. And our partners have already put tariffs on our cars in return.”", label:"Your turn 2: two views of a steel tariff"}
    ]},
    {h:"Rules for trade: from GATT to the WTO", body:[
      "**Answer to Your turn 2.** The union uses **protecting jobs and communities** and **national security**; it leaves out higher costs for firms that use steel, and the risk of retaliation. The car maker uses **higher prices** for users of imports and **retaliation**; it leaves out the jobs in steel towns. Each speaker sees one side of the same policy.",
      "In 1947, 23 countries signed the **[[gatt|General Agreement on Tariffs and Trade (GATT)]]**. Over eight rounds of talks, its members cut tariffs on manufactured goods sharply. The last round, the Uruguay Round, created the [[world-trade-organization|World Trade Organization (WTO)]], which opened on **January 1, 1995**. It had 166 members at the time of writing; the newest, Comoros and Timor-Leste, joined in 2024.",
      "Two rules of **non-discrimination** are at its heart:",
      {list:[
        "**[[most-favoured-nation|Most-favored-nation]] (MFN) treatment**: a lower tariff given to one member must be given to all members. There are agreed exceptions, such as free trade areas and customs unions (Lesson 3), and special preferences for developing countries.",
        "**[[national-treatment|National treatment]]**: imported goods that are already inside a country must be treated like local goods. This covers things like taxes and safety rules."
      ]},
      "Two more features matter. **Decisions are by consensus**, so new agreements are hard to reach. The Doha Round, launched in 2001 with a focus on development, stalled for years, largely over agriculture. And there is **dispute settlement**: members bring complaints, panels rule, and the winner may retaliate if the loser doesn’t comply. The WTO’s Appellate Body hears appeals. But since December 2019 it has been unable to take new appeals, because the appointment of its members has been blocked; this was still the case at the time of writing. Some members use an interim appeal arrangement instead.",
      "Developing countries have used WTO rules to challenge rich countries’ farm subsidies. They have also criticized the rules on patents for medicines. In 2001 WTO ministers declared that patent rules should not stop members from protecting public health, including access to medicines.",
      {h:"Your turn 3"},
      "Invented cases. Countries A and B are WTO members. In your notes, write whether each case is **allowed** or **breaks a rule** (MFN or national treatment), and why. The answers are at the start of the next part.",
      {ol:[
        "A cuts its tariff on wine from B to 2%, but keeps 10% for wine from all other members. A and B have no trade agreement.",
        "A and B form a free trade area and remove all tariffs on each other’s goods.",
        "A charges a 10% sales tax on imported milk but only 5% on local milk."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answers to Your turn 3.** (1) Breaks **MFN**: the lower tariff must go to all members, unless there is an agreed exception. (2) **Allowed**: free trade areas are an agreed exception to MFN. (3) Breaks **national treatment**: once inside, imported milk must be taxed like local milk.",
      {list:[
        "“**Trade is a contest where one side’s gain is the other’s loss.**” Comparative advantage shows that both countries can gain. But particular groups inside each country can lose.",
        "“**Foreign exporters pay tariffs.**” Importers pay them. The cost is then shared in ways that depend on the market.",
        "“**The WTO forces countries to remove all tariffs.**” Members agree on maximum tariff levels, and many tariffs remain. The WTO’s main rules are about non-discrimination and keeping promises."
      ]},
      {key:"Countries trade because specializing by comparative advantage can make both sides better off. But some groups lose, so trade is always political, and states built shared rules (GATT, then the WTO) to keep it open and fair."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["international-political-economy","opportunity-cost","absolute-advantage","comparative-advantage","protectionism","tariff"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["quota","subsidy","gatt","world-trade-organization","most-favoured-nation","national-treatment"]}
    ]}
   ],
   try:[
    {id:"e2u23-l5-x1", after:1, type:"number", q:"Using the invented figures from the lesson: in Coralia one worker-day makes 6 sacks of rice or 2 radios. How many sacks of rice does Coralia give up to make one radio?", answer:3, tol:0, unit:"sacks", why:"One day makes 6 sacks or 2 radios, so 2 radios cost 6 sacks: 1 radio costs 6 ÷ 2 = 3 sacks of rice. That is Coralia’s opportunity cost of a radio.", wrongs:[
      {v:0.33, tol:0.01, why:"That is the cost of one sack of rice measured in radios (2 ÷ 6 = 1/3 radio). The question asks for the cost of one radio in sacks: 6 ÷ 2."},
      {v:6, tol:0, why:"6 sacks is what Coralia gives up for 2 radios, not one. Divide by 2."},
      {v:2, tol:0, why:"2 is the number of radios a day makes, not the rice given up per radio."}
    ], hint2:"Divide the rice a worker could make (6) by the radios the same worker could make instead (2)."},
    {id:"e2u23-l5-x2", after:1, type:"mcq", q:"In the same example, Montaña makes 1 sack of rice or 1 radio a day. Which country has the comparative advantage in radios?", options:[
      {t:"Montaña, because a radio costs it only 1 sack of rice, compared with 3 for Coralia", ok:true, why:"Correct. Comparative advantage is about the lower opportunity cost, not about being more productive."},
      {t:"Coralia, because it makes more radios per worker", why:"That is absolute advantage. Coralia gives up more rice for each radio (3 sacks), so its comparative advantage is in rice."},
      {t:"Neither: Coralia is better at everything, so trade can’t help", why:"This is the misconception Ricardo overturned. Different opportunity costs mean both can gain."},
      {t:"Both equally, since each makes radios", why:"Their opportunity costs differ (1 sack against 3). So only one has the comparative advantage in radios."}
    ]},
    {id:"e2u23-l5-x8", after:2, type:"explain", q:"Use opportunity cost to explain why a country that is better at making everything can still gain from trade. Also explain why some people in that country may still lose.", size:"4–5 sentences", model:"Comparative advantage, from David Ricardo, rests on opportunity cost: what you give up to make something. A country may have an absolute advantage, making both goods more efficiently, like a lawyer who types faster than her assistant. But every hour she spends typing is an hour of legal work lost, so she gains by hiring the assistant. In the same way, each country gains by specializing in the good it gives up least to make and trading for the rest, and so does its partner. But gains for a country are not gains for everyone: workers in the shrinking industry may lose their jobs.", points:["Defines opportunity cost", "Tells absolute advantage from comparative advantage", "Explains that both countries can gain by specializing and trading", "Notes that some groups inside a country can lose"]},
    {id:"e2u23-l5-x3", after:3, type:"number", q:"A café imports coffee machines valued at US$600 each. The tariff is 15%. How much tariff does the café pay on one machine, in US dollars? (Invented figures.)", answer:90, tol:0.01, unit:"US$", why:"15% = 0.15. 0.15 × 600 = US$90, paid by the importer (the café) to its own customs service.", wrongs:[
      {v:690, tol:0.5, why:"US$690 is the machine plus the tariff. The question asks only for the tariff."},
      {v:15, tol:0.01, why:"15 is the tariff rate in percent, not the amount. Multiply 0.15 by 600."},
      {v:40, tol:0.01, why:"That divides 600 by 15. A 15% tariff means multiplying by 0.15."},
      {v:9, tol:0.01, why:"That uses 1.5% (0.015). Check the decimal point: 15% = 0.15."}
    ], hint2:"Change 15% into a decimal and multiply by the value of the machine."},
    {id:"e2u23-l5-x9", after:3, type:"sort", q:"Which tool of protectionism is each invented policy?", buckets:["Tariff","Quota","Subsidy"], items:[
      {t:"No more than 50,000 tons of sugar may be imported this year", b:1, why:"A limit on the amount of imports is a quota."},
      {t:"Imported bicycles pay a tax of 12% of their value at the border", b:0, why:"A tax on imports at the border is a tariff."},
      {t:"The government pays local rice farmers $100 for every ton they grow", b:2, why:"Government money that helps domestic producers is a subsidy."},
      {t:"Only 2,000 foreign cars may enter the country each month", b:1, why:"A fixed limit on how many can come in is a quota."},
      {t:"A state-owned bank gives the national airline cheap loans that private lenders wouldn’t", b:2, why:"Help from public money that lowers a domestic firm’s costs is a subsidy."}
    ]},
    {id:"e2u23-l5-x10", after:4, type:"mcq", q:"Country A, a WTO member, requires imported toys to pass a safety test that local toys don’t need, although both kinds are made to the same standard. Which WTO rule is A most likely breaking?", options:[
      {t:"National treatment", ok:true, why:"Right. Once imported goods are inside, they must be treated like local goods. A test only for imports treats them worse."},
      {t:"Most-favored-nation treatment", why:"MFN is about treating all members’ goods equally with each other at the border. Here the problem is imports versus local goods."},
      {t:"Rules of origin", why:"Rules of origin decide where a product was made, for tariff purposes. They are not about safety tests inside the country."},
      {t:"Consensus decision-making", why:"Consensus is how WTO members make decisions together. It isn’t a rule about how a member treats imports."}
    ]}
   ],
   apply:{intro:"Look at trade rules from where you are. The WTO’s website is free and needs no account.", tasks:[
     {t:"Look up your country’s tariffs", how:["Search for “WTO tariff profiles” plus your country’s name (or any country), or open the WTO website (wto.org) and look for “Tariff and trade data”.","Find the simple average tariff on farm goods and on other goods.","Find one product group with a high tariff, and think of one reason a government might protect it."], write:"Country… Average tariff on farm goods… On other goods… One high-tariff group… A possible reason…"},
     {t:"Read a trade story through both sides", how:["Find one news story about a tariff, a quota or a trade dispute.","List who says they gain and who says they lose.","Note which arguments from this lesson each side uses."], write:"The story… Who gains, and their argument… Who loses, and their argument…"}
   ], proof:"One country’s average tariffs and one protected product group. One trade story with the winners’ and losers’ arguments listed."},
   read:[
     {book:"ospol", where:"Chapter 16, Sections 16.1 “The Origins of International Political Economy” and 16.2 “The Advent of the Liberal Economy”", note:"A gentle history of the ideas in this lesson."},
     {book:"eir", where:"Chapter 8 “Global Political Economy” (Günter Walzenbach)", note:"Read it after Lesson 10."}
   ]
  },
  /* ===================== LESSON 10 · Money and finance ===================== */
  {id:"e2u23-l10", title:"Money across borders: the IMF, the World Bank and debt crises", minutes:85,
   hook:{q:"In August 1971 the United States stopped doing something that had held the world’s money system together since the 1940s. What?", options:["Exchanging US dollars held by other governments for gold, at a fixed price","Printing new dollar notes","Paying its share of the UN budget","Trading with Europe"], answer:0, reveal:"**It stopped exchanging dollars for gold.** Under the system agreed at Bretton Woods in 1944, other governments could swap dollars for gold at US$35 an ounce, and other currencies were fixed to the dollar. When the US ended the gold link, the fixed system broke down, and by 1973 the major currencies “floated”. This lesson explains how money moves between countries, and what the IMF and the World Bank do when things go wrong."},
   goals:[
     "Explain what an exchange rate is, and calculate how a falling currency changes import prices",
     "Describe the Bretton Woods system and how it ended",
     "Tell the IMF from the World Bank, and explain how their votes work",
     "Present both sides of the debate on loan conditions and on debt relief"
   ],
   learn:[
    {h:"Why money needs rules too", body:[
      {lead:"Trade needs money. A firm that buys goods from another country usually has to pay in that country’s currency, or in US dollars."},
      "An **exchange rate** is the price of one currency in another. For example, if one US dollar buys 4 units of a country’s currency, the exchange rate is 4 to 1. When a currency **falls** (it takes more of it to buy a dollar), imports get more expensive at home, and the country’s exports get cheaper abroad.",
      "A country also needs foreign money to pay for imports and to repay debts. It earns foreign money from exports, from tourists, from money that migrants send home, and from foreign investment. A country’s **balance of payments** is its record of all the money coming in from abroad and going out. If a country runs short of foreign money, it may be unable to pay for food, fuel or medicine imports. That is a **balance-of-payments crisis**.",
      {h:"Your turn 1"},
      "Invented figures. A hospital in Country A buys a machine priced at US$200. At first, 1 US dollar buys 4 crowns (A’s currency). Then the crown falls to 5 per dollar. Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. In A1 type `=200*4` and tap **Enter** (the cost in crowns before). In A2 type `=200*5` (after). In A3 type `=(A2-A1)/A1*100` (the rise in percent). Always start with `=`. Tap **Back to the lesson** to return. The answer is at the start of the next part."
      ,{lab:"practice", t:"Your turn 1: a falling currency (practice sheet)"}
    ]},
    {h:"From Bretton Woods to floating", body:[
      "**Answer to Your turn 1.** A1 = **800** crowns, A2 = **1,000** crowns, A3 = **25**. The same machine now costs 25% more in crowns, though its dollar price did not change. That is why a falling currency can hurt a country that imports essentials.",
      "In July 1944, before the Second World War had ended, delegates from 44 Allied countries met at Bretton Woods, in the United States. They wanted to avoid a repeat of the 1930s, when currency chaos and trade barriers had deepened the Great Depression. John Maynard Keynes of Britain and Harry Dexter White of the United States were the main architects.",
      "The **[[bretton-woods|Bretton Woods]]** system had **fixed exchange rates**. Other currencies were fixed to the US dollar, and the dollar could be exchanged for gold at US$35 an ounce. In August 1971 the United States ended that gold link, and by 1973 the major currencies were **[[floating-exchange-rate|floating]]**: their prices were set by markets. Many smaller countries still fix their currency to a bigger one.",
      {fig:'<svg viewBox="0 0 340 392"><text x="170" y="20" text-anchor="middle">Money across borders: key dates</text><path class="d-ink" d="M60 36 L60 372" stroke-width="2"/><g class="d-lup" stroke-width="2"><circle cx="60" cy="50" r="6"/><circle cx="60" cy="92" r="6"/><circle cx="60" cy="134" r="6"/><circle cx="60" cy="176" r="6"/><circle cx="60" cy="218" r="6"/><circle cx="60" cy="260" r="6"/><circle cx="60" cy="302" r="6"/><circle cx="60" cy="344" r="6"/></g><g class="s"><text x="10" y="55">1944</text><text x="10" y="97">1971</text><text x="10" y="139">1973</text><text x="10" y="181">1982</text><text x="10" y="223">1996</text><text x="10" y="265">1997</text><text x="10" y="307">2008</text><text x="10" y="349">2020</text></g><text x="76" y="55">Bretton Woods: IMF, World Bank</text><text x="76" y="97">US ends the dollar–gold link</text><text x="76" y="139">Major currencies float</text><text x="76" y="181">Debt crisis starts in Mexico</text><text x="76" y="223">HIPC debt relief begins</text><text x="76" y="265">Asian financial crisis</text><text x="76" y="307">Global financial crisis</text><text x="76" y="349">G20 Common Framework</text></svg>', alt:"A timeline of key dates. In 1944, Bretton Woods creates the IMF and the World Bank. In 1971, the US ends the link between the dollar and gold. In 1973, major currencies float. In 1982, a debt crisis starts in Mexico. In 1996, debt relief for the poorest begins. In 1997, a financial crisis hits Asia. In 2008, a global financial crisis begins. In 2020, the G20 agrees on a new plan for debt.", cap:"The rules for money changed many times after 1944. The institutions created then are still at the center."}
    ]},
    {h:"The IMF and the World Bank", body:[
      "Bretton Woods created two institutions. Both are owned by their member countries, and both have their headquarters in Washington, D.C.",
      {table:[
        ["","International Monetary Fund (IMF)","World Bank"],
        ["Main job","Watches the world economy, gives advice, and lends to countries that run short of foreign money","Lends and gives grants for long-term development: roads, power, schools, health"],
        ["Time frame","Mostly short-term crises","Mostly long-term projects and policies"],
        ["Members","191 at the time of writing","Almost every country"]
      ]},
      "The [[world-bank|World Bank]] first paid for Europe’s rebuilding after the war. Its International Development Association (IDA, 1960) gives the poorest countries grants and very cheap loans. The [[imf|IMF]] lent to members short of foreign money from its early years. After fixed rates ended in 1973, its main jobs became watching members’ economies and lending in crises."
    ]},
    {h:"Votes follow money", body:[
      "At both the IMF and the World Bank, a member’s voting power depends mainly on its financial contribution. The United States holds just over 16% of the votes at the IMF. The most important IMF decisions need 85% of the votes, so the US can block them alone. By tradition, a European leads the IMF and an American leads the World Bank. Many [[global-south|Global South]] governments want a larger say.",
      {h:"Your turn 2"},
      "Invented figures. An institution needs **85%** of votes for big decisions. Member R has 16% of the votes. Members S, T and U have 6%, 5% and 5%. Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. In A1 type `=100-16` and tap **Enter** (the most votes left without R). In A2 type `=100-(6+5+5)` (the most votes left without S, T and U together). Always start with `=`. Tap **Back to the lesson** to return. In your notes, write who can block a big decision. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: who can block? (practice sheet)"}
    ]},
    {h:"Loans with conditions", body:[
      "**Answer to Your turn 2.** A1 = **84** and A2 = **84**. Both are below 85, so **R alone** can block a big decision, and so can **S, T and U together**. Small members can block only by joining forces.",
      "IMF and World Bank loans usually come with **[[conditionality|conditions]]**: the borrowing government agrees to change some policies. In the 1980s and 1990s, **[[structural-adjustment|structural adjustment]]** programs required cutting government budgets, selling state firms and opening markets. The economist John Williamson named a list of such policies the **[[washington-consensus|Washington Consensus]]** in 1989, and the name was later used for the whole package.",
      "The debate continues:",
      {list:[
        "**Critics** say the conditions were one-size-fits-all, cut health and education spending and deepened some crises. Many made this argument during the 1997–98 Asian financial crisis.",
        "**Defenders** reply that countries came to the Fund already in crisis, and that lenders need to know they will be repaid. They add that the institutions have changed, for example by protecting social spending in newer programs."
      ]}
    ]},
    {h:"When countries can’t repay: debt crises and relief", body:[
      "Governments borrow to build roads, schools and power plants. Debt owed by a national government is called **[[sovereign-debt|sovereign debt]]**. When interest rates rise, or a currency falls, the debt can become impossible to repay. In 1982 Mexico said it could not pay, and a **debt crisis** spread across Latin America and beyond. The 1980s became known there as a “lost decade”.",
      "Two schemes brought [[debt-relief|debt relief]]: the Heavily Indebted Poor Countries initiative (HIPC, 1996, widened in 1999 after pressure from the Jubilee 2000 campaign) and the Multilateral Debt Relief Initiative (2005). Together they canceled much of the debt of the poorest countries.",
      "Finance can also spread crises fast. The 2008 global financial crisis began in US housing loans and spread through banks worldwide. In 2020 the G20 created a **Common Framework** to help poor countries restructure their debts. Today lenders include China, private bondholders, Western governments and the Bretton Woods institutions, so agreements can be slow. Newer lenders, such as the Asian Infrastructure Investment Bank and the BRICS countries’ New Development Bank, began work in the mid-2010s."
    ]},
    {h:"Your turn: both sides of loan conditions", body:[
      {h:"Your turn 3"},
      "Write 3 to 5 sentences in your notes about IMF loan conditions, presenting **both** sides fairly. Check your writing against this list:",
      {list:[
        "It says what conditionality means.",
        "It gives one criticism and one example of when it was made.",
        "It gives one reply from defenders.",
        "It doesn’t say which side is right."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Model answer to Your turn 3.** IMF loans usually come with conditions: the government agrees to change some policies, such as cutting its budget. Critics say these conditions were one-size-fits-all and cut health and education spending, a charge many made during the 1997–98 Asian crisis. Defenders reply that countries arrive already in crisis and lenders need to be repaid. They add that newer programs protect social spending.",
      {list:[
        "“**The IMF and the World Bank are the same.**” The Fund deals mainly with financial stability and short-term crises. The Bank deals with long-term development.",
        "“**Every member has an equal vote at the IMF.**” Votes follow financial contributions, unlike the UN General Assembly’s one state, one vote.",
        "“**A falling currency is always bad.**” It makes imports more expensive, but it also makes exports cheaper abroad, which can help exporters."
      ]},
      {key:"Money crosses borders through exchange rates and debts. The IMF handles crises and the World Bank funds development, both with votes that follow money, and both are debated."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["bretton-woods","floating-exchange-rate","imf","world-bank","conditionality"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["structural-adjustment","washington-consensus","sovereign-debt","debt-relief"]}
    ]}
   ],
   try:[
    {id:"e2u23-l10-x1", after:0, type:"number", q:"Invented figures. A pharmacy imports a box of medicine priced at US$50. The exchange rate moves from 10 to 12 local units per US dollar. By how many local units does the price of one box rise?", answer:100, tol:0.01, unit:"local units", why:"Before: 50 × 10 = 500 local units. After: 50 × 12 = 600. The rise is 600 − 500 = **100** local units (a 20% rise), though the dollar price did not change.", wrongs:[
      {v:2, tol:0.01, why:"2 is the change in the exchange rate (12 − 10). Multiply each rate by the US$50 price first."},
      {v:600, tol:0.5, why:"600 is the new price. The question asks how much it **rose**: 600 − 500."},
      {v:20, tol:0.01, why:"20 is the rise in **percent**. The question asks for the rise in local units: 600 − 500 = 100."}
    ], hint2:"Work out the price in local units before (50 × 10) and after (50 × 12), then subtract."},
    {id:"e2u23-l10-x3", after:0, type:"mcq", q:"A country’s currency falls sharply against the US dollar. Which group is most likely to gain?", options:[
      {t:"Firms that sell their goods abroad", ok:true, why:"Right. Their goods are now cheaper for foreign buyers, so they may sell more."},
      {t:"Families who buy imported food and fuel", why:"Imports now cost more in the local currency, so these families pay more."},
      {t:"A government with large debts in US dollars", why:"It now needs more local currency to repay each dollar, so its debt is harder to pay."},
      {t:"Students paying fees at a university abroad", why:"Fees in foreign currency now cost more in their own currency."}
    ]},
    {id:"e2u23-l10-x4", after:2, type:"sort", q:"Which institution would you most likely turn to in each invented case?", buckets:["IMF","World Bank"], items:[
      {t:"A government can’t pay for fuel imports and needs a loan this month", b:0, why:"Short-term balance-of-payments crises are the IMF’s core lending job."},
      {t:"A poor country wants a grant to build rural clinics over ten years", b:1, why:"Long-term development projects, with grants for the poorest through IDA, are the World Bank’s job."},
      {t:"Finance ministers want an outside check on risks in their economy", b:0, why:"Watching members’ economies and giving advice (surveillance) is an IMF job."},
      {t:"A country needs a 25-year loan to build a power plant", b:1, why:"Long-term infrastructure finance is World Bank work."}
    ]},
    {id:"e2u23-l10-x2", after:5, type:"order", q:"Put these events in the order they happened.", items:[
      {t:"The Bretton Woods conference creates the IMF and the World Bank", why:"July 1944."},
      {t:"The United States ends the dollar’s link to gold", why:"August 1971."},
      {t:"Mexico says it can’t pay its debts, and a debt crisis spreads", why:"1982."},
      {t:"The Heavily Indebted Poor Countries initiative begins", why:"1996."},
      {t:"The global financial crisis spreads from US housing loans", why:"2008."},
      {t:"The G20 creates the Common Framework for debt", why:"2020."}
    ]},
    {id:"e2u23-l10-x5", after:5, type:"explain", q:"A government borrowed US dollars when 1 dollar cost 4 units of its currency. Now 1 dollar costs 6 units. Explain why its debt has become harder to repay, and describe one way the poorest countries have received help with debts.", size:"3–5 sentences", model:"The government collects taxes in its own currency but must repay in dollars. Each dollar of debt used to cost 4 units and now costs 6, so the same debt costs 50% more in local money. That leaves less for schools, clinics and other spending, and the country may be unable to pay. For the poorest countries, schemes such as HIPC (1996) and the Multilateral Debt Relief Initiative (2005) canceled much of their debt. Since 2020 the G20’s Common Framework has tried to bring different lenders together to restructure debts.", points:["Explains that the debt is in dollars but income is in local currency", "Uses the numbers to show the debt now costs more (4 to 6 units, or 50% more)", "Says why this matters for the country", "Names one form of debt relief, such as HIPC, MDRI or the Common Framework"]}
   ],
   apply:{intro:"Look at real money data. These sites are free and need no account.", tasks:[
     {t:"Track one exchange rate", how:["Search for your currency (or any currency) against the US dollar, for example on your central bank’s website.","Note the rate today and one year ago.","Work out the change in percent: (new − old) ÷ old × 100. If your currency is the dollar, use the euro instead."], write:"Currency… Rate a year ago… Rate today… Change in percent… Who gains and who loses from this change…"},
     {t:"Read one IMF country page", how:["Open the IMF website (imf.org) and search for a country.","Find whether it has a current IMF program or loan, and the latest press release about it.","Note one condition or policy promise, if there is one."], write:"Country… Program or no program… One condition or promise… What the government says about it…"}
   ], proof:"One exchange rate with its yearly change worked out. Notes on one country’s relationship with the IMF."},
   read:[
     {book:"ospol", where:"Section 16.3 “The Bretton Woods Institutions”", note:"A clear history of the IMF and World Bank."},
     {book:"eir", where:"Chapter 8 “Global Political Economy” (Günter Walzenbach)", note:"It adds how global finance changed after the Cold War."}
   ]
  },
  /* ===================== LESSON 11 · Three views of the world economy ===================== */
  {id:"e2u23-l11", title:"Who gains? Three views of the world economy", minutes:85,
   hook:{q:"In 1950 the Argentine economist Raúl Prebisch argued that countries exporting raw materials, such as coffee and copper, would tend to fall behind. What was his main reason?", options:["Prices of raw materials tend to fall over time compared with prices of manufactured goods","Raw materials would run out by the year 2000","Rich countries had banned raw-material imports","Raw materials are too heavy to ship far"], answer:0, reveal:"**Prices of raw materials tend to fall over time compared with prices of manufactured goods.** So, he argued, a coffee exporter must sell more and more coffee to buy the same machine. The economist Hans Singer made a similar argument the same year. Their idea became one of three classic ways of seeing the world economy. This lesson compares all three."},
   goals:[
     "Describe the mercantilist, liberal and structuralist views and their cousins in IR theory",
     "Calculate a trade balance and a simple terms-of-trade index",
     "Explain import substitution, UNCTAD and the New International Economic Order",
     "Read one economic policy through two views fairly"
   ],
   learn:[
    {h:"One event, three readings", body:[
      {lead:"In Unit 22 you saw one crisis through several IR lenses. Economists and political scientists do the same with the world economy."},
      "International political economy has three classic views. Each is a lens, and each notices something real:",
      {table:[
        ["View","Core belief","Cousin in IR theory"],
        ["[[mercantilism|Mercantilism]], or economic nationalism","Wealth is a source of power; the state should build national industry and guard its economic independence","{{realism|Realism}}"],
        ["[[economic-liberalism|Economic liberalism]]","Open markets and specialization make everyone richer; institutions help states cooperate","{{liberalism-ir|Liberalism}}"],
        ["[[structuralism|Structuralism]]","The world economy is built so that rich “core” countries gain at the expense of poorer ones","{{marxism-ir|Marxist and critical theory}}"]
      ]},
      {fig:'<svg viewBox="0 0 340 384"><rect class="d-panel" x="10" y="8" width="320" height="60" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Event: a country raises tariffs on</text><text x="170" y="52" text-anchor="middle">imported cars to build its own industry</text><rect class="d-rose" x="10" y="84" width="320" height="86" rx="8" stroke-width="2"/><text x="22" y="106">Mercantilist</text><text class="s" x="22" y="126">Good: a national car industry brings</text><text class="s" x="22" y="142">jobs, skills and independence, as many</text><text class="s" x="22" y="158">rich countries did on their way up.</text><rect class="d-lup" x="10" y="182" width="320" height="86" rx="8" stroke-width="2"/><text x="22" y="204">Liberal</text><text class="s" x="22" y="224">Costly: drivers pay more, partners may</text><text class="s" x="22" y="240">retaliate, and resources go where the</text><text class="s" x="22" y="256">country has no comparative advantage.</text><rect class="d-sage" x="10" y="280" width="320" height="96" rx="8" stroke-width="2"/><text x="22" y="302">Structuralist</text><text class="s" x="22" y="322">Understandable: without industry the</text><text class="s" x="22" y="338">country stays a raw-material exporter,</text><text class="s" x="22" y="354">and global rules now make it harder for</text><text class="s" x="22" y="370">late developers to protect industries.</text></svg>', alt:"One event, a country raising tariffs on imported cars to build its own industry, seen three ways. Mercantilist: good, it brings jobs, skills and independence as rich countries did. Liberal: costly, drivers pay more, partners may retaliate, and resources go where the country has no comparative advantage. Structuralist: understandable, without industry the country stays a raw-material exporter, and global rules make it harder for late developers.", cap:"Same tariff, three readings."}
    ]},
    {h:"Mercantilism: wealth as power", body:[
      "Mercantilism is the oldest view. From the 1500s to the 1700s, European states tried to export more than they imported and to pile up gold and silver, because wealth paid for armies and fleets.",
      "Later thinkers gave it a development argument. Alexander Hamilton, the first US Treasury Secretary, wrote his *Report on Manufactures* in 1791. The German economist Friedrich List wrote *The National System of Political Economy* in 1841. Both argued for protecting **[[infant-industry|infant industries]]**: new industries that need time and protection to grow before they can compete with established foreign firms.",
      "Today the view is often called **economic nationalism**. It appears in debates about industrial policy (government help for chosen industries), safe supply chains and economic sanctions. Arguments like these have grown since the 2008 financial crisis and the trade tensions of recent years. They have returned even in countries long known for open trade.",
      "A **trade balance** is a country’s exports minus its imports. If exports are bigger, it has a **trade surplus**; if imports are bigger, a **trade deficit**. Mercantilists treat a surplus as a sign of strength.",
      {h:"Your turn 1"},
      "Invented figures, in billions of US dollars. Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Work out each trade balance: in A1 type `=120-100` (Arland: exports 120, imports 100) and tap **Enter**; in A2 type `=80-95` (Belmar: exports 80, imports 95); in A3 type `=60-60` (Corva). Always start with `=`. Tap **Back to the lesson** to return. In your notes, write which country a mercantilist would praise, and one reason a liberal might not worry about Belmar’s result. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 1: three trade balances (practice sheet)"}
    ]},
    {h:"Economic liberalism: shared gains", body:[
      "**Answer to Your turn 1.** A1 = **20** (a surplus), A2 = **−15** (a deficit), A3 = **0** (balanced). A mercantilist would praise **Arland**. A liberal might say Belmar’s deficit is not a problem in itself: for example, it may be importing machines that will raise its future output, and its consumers get cheaper goods.",
      "Economic liberalism follows Adam Smith and David Ricardo (Lesson 9). On this view, trade is not a contest: specializing by comparative advantage makes both sides richer. Liberals also value shared institutions, such as the WTO and the IMF, because they lower the cost of cooperating. This links to liberal institutionalism in IR.",
      "Liberals often point to East Asia. Several economies there, such as the Republic of Korea and Taiwan, grew fast after the 1960s by selling to world markets. Liberals say openness and exports drove this growth, and that many protected industries elsewhere stayed weak. Others reply that these governments also guided and protected chosen industries for years. The evidence is debated, and many economists now say that context and policy design matter."
    ]},
    {h:"Structuralism: core and periphery", body:[
      "Structuralism has strong Latin American roots. In Unit 3 you met [[dependency-theory|dependency theory]] and [[world-systems-theory|world-systems theory]]: rich **core** countries and poorer **periphery** countries, linked in ways that keep the periphery poor. Structuralism in political economy uses the same picture.",
      "Raúl Prebisch was working at the UN’s Economic Commission for Latin America when, in 1950, he and Hans Singer made their famous argument. It is about the **[[terms-of-trade|terms of trade]]**: how many imports a country can buy with its exports. If coffee prices fall while machine prices rise, a coffee exporter can buy fewer machines with the same coffee. Its terms of trade get worse.",
      "Their ideas shaped policy:",
      {list:[
        "**[[import-substitution|Import substitution]]**: protecting new domestic industries so a country makes goods it used to import. It was widely used in Latin America and elsewhere from the 1950s to the 1970s.",
        "**UNCTAD**, the UN Conference on Trade and Development, began in 1964. Prebisch was its first head. It gave developing countries a place to discuss trade.",
        "The **[[new-international-economic-order|New International Economic Order]]** (1974): a General Assembly declaration. Developing countries pushed it. It called for fairer rules on trade, prices of raw materials, money and technology."
      ]},
      {h:"Your turn 2"},
      "Invented figures. Between two years, a coffee exporter’s export price index fell from 100 to 80, and the price index of the machines it imports rose from 100 to 125. A terms-of-trade index is export prices ÷ import prices × 100. Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. In A1 type `=80/125*100` and tap **Enter**. Always start with `=`. Tap **Back to the lesson** to return. In your notes, write the result and what it means for buying machines. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: a terms-of-trade index (practice sheet)"}
    ]},
    {h:"Weighing the views", body:[
      "**Answer to Your turn 2.** A1 = **64**. The index fell from 100 to 64, so the same amount of coffee now buys about **36% fewer** machines. This is the kind of change Prebisch and Singer warned about.",
      "The economist Ha-Joon Chang wrote *Kicking Away the Ladder* (2002). He argued that today’s rich countries, such as Britain and the United States, protected their own industries while they were growing. In his view, they then wrote global rules that stop poorer countries from doing the same. Liberal economists reply that many protected industries failed, and that openness worked better in several cases.",
      "In practice, most governments mix the three views. A government may keep open trade in most goods while protecting a few industries it sees as strategic. A useful habit is to ask, for any economic news story, which view the writer assumes.",
      {h:"Your turn 3"},
      "Read this invented story. Then write 3 to 5 sentences in your notes reading it through **two** views. Don’t say which view is right.",
      {ex:"Country Z produces a metal used in batteries. It bans exports of the raw metal, so companies must build factories in Z to process it before selling it abroad.", label:"Your turn 3: an invented news story"},
      "Check your writing against this list:",
      {list:[
        "It names the two views it uses.",
        "It says how each view would judge the ban, with one reason each.",
        "It uses at least one term from this lesson (such as infant industry, terms of trade or comparative advantage).",
        "It stays neutral."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Model answer to Your turn 3** (one possible answer). A mercantilist or structuralist would welcome the ban. It helps Z move from exporting a raw material to processing it, building skills and an industry, and it may protect Z from worsening terms of trade. A liberal would worry that buyers abroad will pay more and may retaliate. A liberal would also worry that Z is pushing investment into processing even if that is not its comparative advantage.",
      {list:[
        "“**Mercantilism is just history.**” Its ideas return in debates about industrial policy, supply chains and sanctions.",
        "“**Liberals think governments should do nothing.**” Economic liberals support shared rules and institutions; they mostly oppose barriers to trade.",
        "“**Structuralists oppose all trade.**” They argue about the terms and rules of trade, and many supported trade among developing countries."
      ]},
      {key:"The same policy can look wise, wasteful or understandable, depending on your view: national strength, shared gains, or a structure that favors some countries over others."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["mercantilism","infant-industry","economic-liberalism","structuralism"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["terms-of-trade","import-substitution","new-international-economic-order"]}
    ]}
   ],
   try:[
    {id:"e2u23-l11-x1", after:1, type:"mcq", q:"A minister says: “Our trade surplus grew again this year. That proves our nation is getting stronger.” Which view is the minister using?", options:[
      {t:"Mercantilism: a surplus is a sign of national power", ok:true, why:"Right. Treating a surplus as national strength is the classic mercantilist idea."},
      {t:"Economic liberalism: both sides gain from trade", why:"Liberals see trade as shared gains and don’t treat a surplus as proof of strength."},
      {t:"Structuralism: the core gains at the periphery’s expense", why:"Structuralists look at a country’s place in the world economy, core or periphery. They don’t treat a surplus as proof of strength."},
      {t:"Comparative advantage: specialize in the lowest opportunity cost", why:"Comparative advantage is the liberal case for specialization. It says nothing about a surplus proving strength."}
    ]},
    {id:"e2u23-l5-x5", after:4, type:"sort", q:"Which IPE view does each statement express?", buckets:["Mercantilist","Liberal","Structuralist"], items:[
      {t:"“We must make our own steel. A country that can’t is at the mercy of others in a crisis.”", b:0, why:"National strength and independence first: economic nationalism."},
      {t:"“Lower tariffs on both sides would let each country do what it does best, and both would be richer.”", b:1, why:"Mutual gains from specialization and open markets: the liberal view."},
      {t:"“Countries that export only coffee and copper stay poor because the system rewards those who make the machines.”", b:2, why:"A structure that favors the industrial core over the countries that export raw materials is structuralism."},
      {t:"“Shared trade rules and a neutral dispute system make cooperation easier for everyone.”", b:1, why:"Institutions that reduce uncertainty and enable cooperation are a liberal theme."},
      {t:"“Rich countries protected their industries while growing, then wrote rules stopping others from doing the same.”", b:2, why:"This argument, made by Ha-Joon Chang and others, highlights how global rules can lock in an unequal structure."},
      {t:"“A trade surplus is a sign of national power, so we should export more than we import.”", b:0, why:"Treating a surplus as strength is a classic mercantilist idea."}
    ]},
    {id:"e2u23-l11-x2", after:3, type:"mcq", q:"In the 1960s a country puts high tariffs on imported refrigerators and gives cheap loans to local firms, so that refrigerators are made at home instead. What is this strategy called?", options:[
      {t:"Import substitution", ok:true, why:"Right. Protecting new domestic industries so the country makes goods it used to import is import substitution."},
      {t:"Comparative advantage", why:"Comparative advantage is the liberal case for specializing and trading, not for making imports at home."},
      {t:"Structural adjustment", why:"Structural adjustment (Lesson 10) went the other way: cutting budgets and opening markets."},
      {t:"Most-favored-nation treatment", why:"MFN is a WTO rule about treating all members equally at the border, not a development strategy."}
    ]},
    {id:"e2u23-l11-x3", after:4, type:"match", q:"Match each thinker with the argument linked to them.", pairs:[
      ["Friedrich List (1841)","New industries need protection before they can compete","List, like Hamilton before him, argued for infant-industry protection."],
      ["David Ricardo (1817)","Both countries can gain from trade, even if one is better at everything","Ricardo’s comparative advantage is the core of the liberal case."],
      ["Raúl Prebisch and Hans Singer (1950)","Raw-material exporters face falling terms of trade","Their argument is a founding idea of structuralism."],
      ["Ha-Joon Chang (2002)","Rich countries protected their industries, then wrote rules stopping others from doing so","His *Kicking Away the Ladder* makes this argument."]
    ]},
    {id:"e2u23-l11-x4", after:4, type:"explain", q:"A government protects a new electric-car industry with tariffs for ten years. Explain how a mercantilist and a liberal would each judge this policy, using one idea from this lesson for each.", size:"3–5 sentences", model:"A mercantilist would support it as infant-industry protection. Like Hamilton and List argued, a new industry may need time behind tariffs to grow strong enough to compete, and it brings jobs, skills and independence. A liberal would worry about the costs. Buyers pay more for cars, partners may retaliate, and money goes into an industry where the country may not have a comparative advantage. The liberal would also ask whether the protection will really end after ten years.", points:["Gives the mercantilist judgment, using infant-industry protection", "Gives the liberal judgment, using costs, retaliation or comparative advantage", "Keeps the two views separate", "Stays neutral"]}
   ],
   apply:{intro:"Read the news through the three views. Any news site will do.", tasks:[
     {t:"One story, three readings", how:["Find one news story about a tariff, a trade deal, an export ban or industrial policy.","Write one sentence each on how a mercantilist, a liberal and a structuralist would read it.","Note whose voices the story includes. Look for governments, businesses, workers, and people in the countries affected."], write:"The story… How a mercantilist reads it… How a liberal reads it… How a structuralist reads it… Whose voices are in it, and whose are missing…"}
   ], proof:"One economic news story read through all three views, with notes on whose voices it includes."},
   read:[
     {book:"ospol", where:"Section 16.1 “The Origins of International Political Economy”", note:"A gentle introduction to the three views."},
     {book:"eir", where:"Chapter 8 “Global Political Economy” (Günter Walzenbach)", note:"It places the views in recent debates."}
   ]
  },
  /* ===================== LESSON 12 · Development, global goals and aid ===================== */
  {id:"e2u23-l12", title:"Development, global goals and aid", minutes:80,
   hook:{q:"In 1970 the UN asked rich countries to give 0.7% of their national income as aid each year. In 2025, how many members of the OECD’s aid committee met that target?", options:["None","Four","About half","All of them"], answer:1, reveal:"**Four**, according to the OECD’s first figures for 2025: Norway, Luxembourg, Sweden and Denmark. Aid from the committee’s members fell sharply that year. This lesson asks what “development” means, how the world measures progress toward its global goals, and how to read aid figures with care."},
   goals:[
     "Explain two ways of defining development",
     "Describe the Millennium Development Goals and the Sustainable Development Goals",
     "Read SDG progress figures with care and turn percentages into counts",
     "Calculate aid as a share of national income, and present the aid debate fairly"
   ],
   learn:[
    {h:"What counts as development?", body:[
      {lead:"Two countries can have the same average income, yet people in one live longer and learn more. Which one is more “developed”?"},
      "For a long time, development meant rising income per person. The economist Amartya Sen (*Development as Freedom*, 1999) argued that it means expanding people’s real freedoms: being healthy, educated and able to shape their own lives. His work, with Mahbub ul Haq’s, lies behind the [[human-development-index|Human Development Index]], which you met in Unit 3. It combines health, education and income.",
      "Others ask further questions. Can growth continue within the planet’s limits? Why do measures like GDP leave out unpaid care work, mostly done by women? Who decides what counts as “developed”? These debates shape the global goals below."
    ]},
    {h:"From the MDGs to the SDGs", body:[
      "In 2000 the UN agreed eight [[millennium-development-goals|Millennium Development Goals]] (MDGs) for 2015. They focused on poor countries: halving extreme poverty, schooling for all children, child and maternal health, and more.",
      "On **September 25, 2015**, every UN member adopted the [[sustainable-development-goals|Sustainable Development Goals]] (SDGs): **17 goals and 169 targets** for 2030. They run from ending poverty and hunger to clean energy and climate action, with the promise to “leave no one behind”. Unlike the MDGs, the SDGs apply to **every** country, rich and poor. They are a political commitment, not a treaty.",
      "Each year the UN checks progress. Its *Sustainable Development Goals Report 2026* (July 2026) looked at the **139** targets with enough data to judge. It found that **36%** were on track or making moderate progress, **49%** were moving too slowly, and **15%** had gone backwards from their 2015 starting point.",
      {h:"Your turn 1"},
      "Turn those percentages into numbers of targets. Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. In A1 type `=139*36/100` and tap **Enter**. In A2 type `=139*49/100`. In A3 type `=139*15/100`. Round each to a whole number. Always start with `=`. Tap **Back to the lesson** to return. Then check in your notes that the three whole numbers add up to 139. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 1: SDG targets as numbers (practice sheet)"}
    ]},
    {h:"Reading progress figures with care", body:[
      "**Answer to Your turn 1.** A1 = 50.04, about **50** targets on track or moderate. A2 = 68.11, about **68** too slow. A3 = 20.85, about **21** gone backwards. 50 + 68 + 21 = **139**.",
      {fig:'<svg viewBox="0 0 340 200"><text x="170" y="20" text-anchor="middle">139 SDG targets with data (2026 report)</text><rect class="d-sage" x="20" y="40" width="108" height="44" stroke-width="2"/><rect class="d-gold" x="128" y="40" width="147" height="44" stroke-width="2"/><rect class="d-rose" x="275" y="40" width="45" height="44" stroke-width="2"/><text x="74" y="67" text-anchor="middle">36%</text><text x="201" y="67" text-anchor="middle">49%</text><text x="297" y="67" text-anchor="middle">15%</text><g class="s"><rect class="d-sage" x="20" y="108" width="14" height="14"/><text x="42" y="120">On track or moderate progress (about 50)</text><rect class="d-gold" x="20" y="134" width="14" height="14"/><text x="42" y="146">Moving too slowly (about 68)</text><rect class="d-rose" x="20" y="160" width="14" height="14"/><text x="42" y="172">Gone backwards since 2015 (about 21)</text><text x="20" y="194">30 of the 169 targets lacked enough data.</text></g></svg>', alt:"A bar in three parts for the 139 SDG targets with data in the 2026 report. On track or making moderate progress: 36%, about 50 targets. Moving too slowly: 49%, about 68. Gone backwards since 2015: 15%, about 21. Another 30 of the 169 targets lacked enough data.", cap:"Source: UN, The Sustainable Development Goals Report 2026."},
      "Global figures like these are useful, but read them carefully:",
      {list:[
        "**What is being counted?** These are percentages of **targets**, not of people or countries.",
        "**What is left out?** Only 139 of the 169 targets had enough data. The other 30 are not in the figures at all.",
        "**Is it a first estimate?** Many figures are **preliminary**: early numbers that are revised later.",
        "**Are prices adjusted?** Money figures “in **real terms**” are adjusted for changes in prices and exchange rates, so years can be compared fairly."
      ]}
    ]},
    {h:"Aid: what counts, and how much", body:[
      "[[official-development-assistance|Official development assistance]] (ODA) is government aid that aims to promote the development and welfare of developing countries. It is given as grants or cheap loans. The OECD’s Development Assistance Committee (DAC), a group of mostly rich donor countries, defines it and publishes the figures.",
      "In 1970 the UN General Assembly set a target for rich countries to give **0.7%** of their **[[gni|gross national income]]** (GNI) as aid. GNI is the total income earned by a country’s people and firms in a year.",
      "According to the OECD’s preliminary figures for 2025, aid from DAC members fell by **23.1%** in real terms to **US$174.3 billion**. That was the largest one-year drop on record. It was about **0.26%** of their combined GNI. Four countries met the 0.7% target: Norway, Luxembourg, Sweden and Denmark.",
      {ex:"A donor’s GNI is US$600 billion and it gives US$3 billion in aid.\nShare: 3 ÷ 600 × 100 = 0.5% of GNI.\nThe 0.7% target would be 600 × 0.7 ÷ 100 = US$4.2 billion.\nSo it would need 4.2 − 3 = US$1.2 billion more.", label:"Example: aid as a share of income (invented figures)"},
      {h:"Your turn 2"},
      "Invented figures. A donor’s GNI is **US$820 billion**, and it gives **US$3.1 billion** in aid. Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. In A1 type `=3.1/820*100` and tap **Enter** (aid as a percent of GNI). In A2 type `=820*0.7/100` (the 0.7% target in billions). In A3 type `=A2-3.1` (how much more it would need). Round each result to two decimal places. Always start with `=`. Tap **Back to the lesson** to return. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: aid as a share of income (practice sheet)"}
    ]},
    {h:"Does aid work?", body:[
      "**Answer to Your turn 2.** A1 = 0.378…, about **0.38%** of GNI. A2 = **5.74**: the target would be US$5.74 billion. A3 = **2.64**: the donor would need about US$2.64 billion more.",
      "Whether aid works is debated:",
      {list:[
        "Some economists argue for **more and better-targeted aid**. They point to strong results from specific programs, such as vaccines or bed nets that prevent malaria.",
        "Others, including critics from countries that receive aid, argue that aid can **weaken accountability**: governments may answer to donors instead of their own citizens. It can also crowd out local businesses and initiative.",
        "Most agree that **quality matters as much as quantity**, and that results depend on the place, the sector and how aid is delivered."
      ]},
      "Aid is only one source of money for development. Governments’ own tax revenues are usually the largest. Money sent home by migrant workers, called [[remittances]], is now larger than official aid for many low- and middle-income countries. Lending by China and other countries outside the DAC, and cooperation among developing countries (“South–South cooperation”), have also grown.",
      {h:"Your turn 3"},
      "Write 3 to 5 sentences in your notes presenting two views of aid fairly. Check your writing against this list:",
      {list:[
        "It gives one argument for more aid, with an example.",
        "It gives one concern about aid.",
        "It mentions at least one other source of money for development.",
        "It doesn’t say which side is right."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Model answer to Your turn 3.** Supporters of aid argue that well-targeted programs, such as vaccines, save many lives, so donors should give more. Critics, including some in countries that receive aid, worry that it can make governments answer to donors instead of their own citizens. Most agree that how aid is delivered matters as much as how much is given. Aid is also only one source of money: taxes and remittances are often larger.",
      {list:[
        "“**Rich countries give a big share of their income in aid.**” On average it was about 0.26% of GNI in 2025, far below the 0.7% target.",
        "“**The SDGs are only for poor countries.**” They apply to every country.",
        "“**36% of the world has reached the SDGs.**” The figure is about targets with data, not about people."
      ]},
      {key:"Development can mean higher incomes or wider freedoms. The world agreed shared goals for 2030, but progress is uneven, aid is falling, and reading the figures well means asking what is counted and what is left out."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["human-development-index","millennium-development-goals","sustainable-development-goals","official-development-assistance"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["gdp","gni","remittances"]}
    ]}
   ],
   try:[
    {id:"e2u23-l5-x7", after:2, type:"mcq", q:"The UN’s 2026 report found that 36% of the 139 assessable SDG targets were on track or making moderate progress, and 15% had gone backwards. Which conclusion does that support?", options:[
      {t:"About a third are progressing well enough; most are not", ok:true, why:"Correct. 36% on track or moderate leaves 64% moving too slowly or going backwards."},
      {t:"36% of the world’s people have reached the goals", why:"The figures are about targets, not people."},
      {t:"All 169 targets were measured, and most of them have been met", why:"Only 139 of 169 could be assessed, and only 36% were on track or making moderate progress; 15% had gone backwards."},
      {t:"The SDGs have been abandoned", why:"Slow progress isn’t abandonment: the goals remain the agreed framework to 2030."}
    ]},
    {id:"e2u23-l5-x6", after:3, type:"spot", q:"Tap the mistakes in this explainer.", ask:"is a mistake", parts:[
      "“",
      {t:"The Sustainable Development Goals, 17 goals adopted in 2015,", flag:false, why:"Correct: adopted on September 25, 2015."},
      " ",
      {t:"apply only to poor countries.", flag:true, why:"The SDGs are universal: they apply to every country. That was a key difference from the MDGs."},
      " ",
      {t:"In 1970 the UN set a target for rich countries to give 0.7% of their national income in aid,", flag:false, why:"Correct: a General Assembly resolution of 1970."},
      " ",
      {t:"and most of them now meet it.", flag:true, why:"Only a handful do: four OECD donors met it in 2025 according to preliminary OECD data."},
      " ",
      {t:"The Bretton Woods conference of 1944 created the WTO.", flag:true, why:"Bretton Woods created the IMF and the World Bank. The WTO began in 1995, growing out of GATT (1947)."},
      " ",
      {t:"IMF loans usually come with policy conditions.", flag:false, why:"Correct: this is called conditionality."},
      "”"
    ]},
    {id:"e2u23-l5-x4", after:3, type:"match", q:"Match each institution with its main job.", pairs:[
      ["International Monetary Fund","Lends to countries that can’t pay for imports or defend their currency, and watches the world economy","The IMF deals with financial stability and balance-of-payments crises."],
      ["World Bank","Finances long-term development projects, with grants and cheap loans for the poorest","The Bank, through the IBRD and IDA, focuses on development."],
      ["World Trade Organization","Sets trade rules and settles trade disputes between members","The WTO, since 1995, runs the rules that began with GATT."],
      ["UNCTAD","A UN body on trade and development created in 1964 to voice developing countries’ concerns","Raúl Prebisch was its first Secretary-General."],
      ["OECD Development Assistance Committee","Defines what counts as official development assistance and reports donors’ figures","Its definition and data are the standard source for aid statistics."]
    ]},
    {id:"e2u23-l12-x1", after:3, type:"number", q:"Invented figures. A donor’s gross national income is US$400 billion. How much aid, in billions of US dollars, would it need to give to meet the 0.7% target exactly?", answer:2.8, tol:0.01, unit:"billion US$", why:"0.7% = 0.7 ÷ 100 = 0.007. Then 0.007 × 400 = **US$2.8 billion**.", wrongs:[
      {v:280, tol:0.5, why:"That multiplies by 0.7 instead of 0.7%. Divide 0.7 by 100 first: 0.007 × 400 = 2.8."},
      {v:28, tol:0.05, why:"That uses 7% (0.07). The target is 0.7%, ten times smaller: 0.007 × 400 = 2.8."},
      {v:0.28, tol:0.005, why:"That uses 0.07% (0.0007). 0.7% is 0.007, so 0.007 × 400 = 2.8."}
    ], hint2:"Turn 0.7% into a decimal by dividing by 100, then multiply by the GNI."},
    {id:"e2u23-l12-x2", after:4, type:"explain", q:"A news headline says: “Aid hits a record low.” Using this lesson, explain what you would check before accepting the headline, and why remittances and taxes matter to the story.", size:"3–5 sentences", model:"I would check whether the figure is in real terms, adjusted for prices and exchange rates, so that years can be compared fairly. I would check whether it is preliminary, because early figures are revised. I would also check what is being measured: the total in dollars, or aid as a share of donors’ GNI, which was about 0.26% in 2025. Finally, aid is only one source of development money. Taxes and remittances are often larger, so a fall in aid matters most in countries that depend on it heavily.", points:["Checks whether the figure is in real terms", "Checks whether it is preliminary", "Checks what is measured: the total or the share of GNI", "Says aid is one source among others, such as taxes and remittances"]}
   ],
   apply:{intro:"Read real development data. These sites are free and need no account.", tasks:[
     {t:"Read one SDG with data", how:["Open the UN SDG site (sdgs.un.org) or the UN statistics SDG report pages (unstats.un.org/sdgs).","Choose one goal that interests you.","Find one indicator for your region or country and its trend over time.","Note the source and year of the figure."], write:"Goal… Indicator… Value and year… Trend… Source…"},
     {t:"Check one donor’s aid", how:["Search for “OECD ODA” plus a donor country’s name, or open the OECD’s official development assistance page (oecd.org).","Find its latest aid as a share of GNI.","Compare it with the 0.7% target, and note whether the figure is preliminary."], write:"Donor… Aid as % of GNI… Year… Preliminary or final… Above or below 0.7%…"}
   ], proof:"One SDG indicator with its source and year. One donor’s aid share compared with the 0.7% target."},
   read:[
     {book:"eir", where:"Chapter 10 “Global Poverty and Wealth” (James Arvanitakis & David J. Hornsby)", note:"Read it after this lesson: it adds the debates about measuring poverty."},
     {book:"ospol", where:"Section 16.6 “Considering Poverty, Inequality, and the Environmental Crisis”", note:"A gentle overview of poverty and development."}
   ]
  }
  ],
  checkpoint:["e2u23-q04","e2u23-q02","e2u23-q12","e2u23-q15","e2u23-q20","e2u23-q23","e2u23-q31","e2u23-q36","e2u23-q38","e2u23-q62","e2u23-q40","e2u23-q44"],
  cpBank:[
   {id:"e2u23-cp01", lesson:"e2u23-l8", level:1, q:"A former defense minister is accused of crimes against humanity. Her country’s courts are unwilling to investigate. Her country is a party to the Rome Statute. Which court could try her?", options:[
     {t:"The International Court of Justice", why:"The ICJ hears cases between states only. It does not try individuals."},
     {t:"The UN Security Council", why:"The Security Council is a political body, not a court. It can refer situations to the ICC but doesn’t hold trials."},
     {t:"The International Criminal Court", ok:true, why:"Correct. The ICC tries individuals, including senior officials, for crimes against humanity. National courts may be unwilling to act. Then complementarity allows the ICC to act."},
     {t:"The Human Rights Council", why:"The Human Rights Council is made up of states and reviews records. It cannot try or sentence anyone."}]},
   {id:"e2u23-cp02", lesson:"e2u23-l5", level:1, q:"WTO member A cuts its tariff on rice from member B to 5%. A and B are not in a free trade area. Under the most-favored-nation rule, what must A do?", options:[
     {t:"Nothing more: the cut applies only to B", why:"That is exactly what the most-favored-nation rule forbids. A lower tariff given to one member must be given to all."},
     {t:"Offer the same 5% tariff on rice to all WTO members", ok:true, why:"Right. Non-discrimination means a lower tariff for one member goes to every member, with exceptions such as free trade areas."},
     {t:"Raise its tariffs on all other goods from B to balance the cut", why:"The rule doesn’t require raising tariffs. It requires extending the lower tariff to everyone."},
     {t:"Treat imported rice better than local rice", why:"National treatment means imports, once inside, are treated like local goods, not better. And the question is about the tariff itself."}]},
   {id:"e2u23-cp03", lesson:"e2u23-l4", level:1, q:"A private group threatens to attack a journalist, and the police step in to stop them. Which of the state’s human rights duties is it carrying out?", options:[
     {t:"Respect", why:"The duty to respect means the state itself must not violate rights. Here the threat comes from a private group."},
     {t:"Fulfill", why:"The duty to fulfill means taking steps so people can enjoy rights, like building schools. Stopping an attack by others is a different duty."},
     {t:"Complementarity", why:"Complementarity is the ICC’s rule of acting only when national courts won’t. It isn’t a human rights duty of states."},
     {t:"Protect", ok:true, why:"Yes. The duty to protect means stopping others from violating people’s rights, as the police do here."}]},
   {id:"e2u23-cp04", lesson:"e2u23-l6", level:2, q:"Four drafts go to the Security Council. Which vote result means the draft **fails**?", options:[
     {t:"9 yes, 4 no from elected members, 2 abstentions", why:"This passes. It has the nine yes votes needed, and “no” votes from elected members are not vetoes."},
     {t:"10 yes, no votes against, 5 abstentions including three permanent members", why:"This passes. Since the Council’s early years, a permanent member’s abstention has not been treated as a veto."},
     {t:"14 yes and 1 no from an elected member", why:"This passes easily. Only a “no” from one of the five permanent members blocks a resolution; the Council doesn’t need unanimity."},
     {t:"11 yes, 1 no from a permanent member, 3 abstentions", ok:true, why:"Correct. A substantive decision needs nine yes votes and no “no” from any permanent member. One permanent “no” is a veto, however many yes votes there are."}]},
   {id:"e2u23-cp05", lesson:"e2u23-l2", level:2, q:"A historian argues that European governments stayed in charge throughout and pooled power only when it served their own national interests. Which explanation of European integration is this?", options:[
     {t:"Neofunctionalism", why:"Neofunctionalists stress spillover. Cooperation in one sector creates pressure in the next, sometimes beyond what governments planned."},
     {t:"Intergovernmentalism", ok:true, why:"Right. Intergovernmentalists say governments stayed in control. They pooled sovereignty only when it suited their national interests."},
     {t:"Structuralism", why:"Structuralism is an IPE view that the world economy favors rich core countries. It isn’t an explanation of why Europe integrated."},
     {t:"The responsibility to protect", why:"R2P is about protecting people from mass atrocities. It has nothing to do with explaining European integration."}]},
   {id:"e2u23-cp06", lesson:"e2u23-l3", level:2, q:"Many states sign a treaty banning a certain type of fishing net. Country Z never signs or joins it, and the rule has not become customary law. Is Z bound by the treaty?", options:[
     {t:"Yes, because a treaty binds every state once enough states join", why:"A treaty binds only its parties. Entry into force makes it binding on those who joined, not on everyone."},
     {t:"Yes, because any treaty adopted at the UN binds all members", why:"Being adopted at the UN doesn’t make a treaty bind non-parties. Consent is the starting point of international law."},
     {t:"Only if the International Court of Justice orders it to be", why:"The ICJ applies the law; it can’t make a non-party a party. And it hears cases only with the states’ consent."},
     {t:"No: a treaty binds only its parties, and Z has not consented", ok:true, why:"Correct. States are generally bound by rules they have accepted. A treaty binds its parties; only custom binds all states."}]},
   {id:"e2u23-cp07", lesson:"e2u23-l4", level:2, q:"A rural community argues that a mining project violates its collective right to development. Which regional human rights treaty is distinctive in naming such **peoples’ rights**?", options:[
     {t:"The African Charter on Human and Peoples’ Rights", ok:true, why:"Yes. Besides the rights of each person, the African Charter names rights of whole peoples, such as development. It also names each person’s duties to family and community."},
     {t:"The European Convention on Human Rights", why:"The European Convention focuses on individual civil and political rights, enforced by the Court in Strasbourg. Peoples’ rights are the African Charter’s distinctive feature."},
     {t:"The ASEAN Human Rights Declaration", why:"ASEAN has a declaration and a commission, but no court, and peoples’ rights are not its distinctive feature."},
     {t:"The American Convention on Human Rights", why:"The American Convention set up the Inter-American system. But the treaty known for naming peoples’ rights is the African Charter."}]},
   {id:"e2u23-cp08", lesson:"e2u23-l5", level:2, q:"Invented figures. In Aldo, one worker-day makes 4 cheeses or 2 bikes. In Brin, one worker-day makes 1 cheese or 1 bike. Which statement about comparative advantage is correct?", options:[
     {t:"Aldo has it in both goods, because it is more productive at both", why:"Being more productive at both is absolute advantage. Comparative advantage depends on opportunity cost, which differs between the goods."},
     {t:"Aldo has it in bikes and Brin in cheese", why:"This is reversed. A bike costs Aldo 2 cheeses but costs Brin only 1, so Brin has the comparative advantage in bikes."},
     {t:"Brin has it in bikes and Aldo in cheese", ok:true, why:"Correct. A bike costs Brin 1 cheese but Aldo 2, so Brin should make bikes. A cheese costs Aldo half a bike but Brin a whole one, so Aldo should make cheese."},
     {t:"Neither: trade can’t help when one country is better at everything", why:"Ricardo’s point is the opposite: both can gain from trade even when one country is better at making everything."}]},
   {id:"e2u23-cp09", lesson:"e2u23-l9", level:3, q:"Evidence of mass atrocities in a country grows. A draft Security Council resolution authorizing force to protect civilians gets 12 yes votes, but one permanent member votes no. A minister says: “R2P lets us send troops anyway.” What is the best response?", options:[
     {t:"The resolution passed with 12 votes, so force is authorized", why:"A “no” from a permanent member is a veto. The resolution failed, however many yes votes it had."},
     {t:"R2P lets any state intervene by force once atrocities are proven", why:"R2P is a political commitment, not a new legal right to invade. Force still needs Security Council authorization."},
     {t:"After a veto, the General Assembly can order force that binds all members", why:"Under “Uniting for Peace” the Assembly can only recommend collective action. Its resolutions on such matters don’t bind states."},
     {t:"The veto blocked the resolution. R2P doesn’t override the Charter. But diplomacy, sanctions and Assembly debate remain possible", ok:true, why:"Right. The vote failed because of the veto. R2P works within the Charter, and its third pillar also includes peaceful tools, not only force."}]},
   {id:"e2u23-cp10", lesson:"e2u23-l7", level:3, q:"Which statement about the African Union’s founding Act and the responsibility to protect is correct?", options:[
     {t:"The AU copied R2P into its Act after world leaders endorsed it in 2005", why:"The order is reversed. The AU’s Constitutive Act was adopted in 2000, five years before the 2005 World Summit."},
     {t:"The AU wrote a right to intervene over grave crimes into its treaty in 2000, before world leaders endorsed R2P in 2005", ok:true, why:"Correct. Article 4(h) allows the AU, by decision of its Assembly, to intervene over war crimes, genocide and crimes against humanity. This is a shift from non-interference to non-indifference."},
     {t:"The AU Act keeps the OAU’s strict rule of non-interference, so it rejects R2P’s ideas", why:"The AU replaced the OAU partly to move away from strict non-interference after the tragedies of the 1990s."},
     {t:"Article 4(h) lets any single member state invade a neighbor on its own decision", why:"Intervention under Article 4(h) needs a decision of the AU Assembly. It is not a right for one state acting alone."}]},
   {id:"e2u23-cp11", lesson:"e2u23-l8", level:3, q:"Country P wins a WTO case showing that Country Q’s subsidies break the rules. Q does not change its policy, so P raises tariffs on some of Q’s goods, as the rules allow. What does this show about how international rules are enforced?", options:[
     {t:"The WTO has its own police force that fines countries", why:"No international body has a police force. Enforcement depends on states themselves."},
     {t:"Enforcement is decentralized. The wronged state itself takes permitted steps to push the other to comply", ok:true, why:"Right. In the WTO the winner may retaliate if the loser doesn’t comply, and in international law generally wronged states use countermeasures. There is no world police."},
     {t:"The International Criminal Court will now prosecute Q’s trade minister", why:"The ICC tries individuals for genocide, crimes against humanity, war crimes and aggression. It does not try trade disputes."},
     {t:"P’s tariffs are illegal unless the Security Council authorizes them", why:"The Security Council deals with threats to peace. WTO retaliation after a ruling is allowed under the trade rules themselves."}]},
   {id:"e2u23-cp12", lesson:"e2u23-l10", level:3, q:"A small state notices that in the UN General Assembly its vote counts the same as the largest economy’s, but at the IMF its voice is tiny. What explains the difference?", options:[
     {t:"The Assembly gives each sovereign state one vote. IMF votes follow financial contributions", ok:true, why:"Correct. The principle of sovereign equality gives every member one vote in the Assembly. At the IMF, voting power depends on each member’s financial contribution, so large contributors have far more say."},
     {t:"Both bodies use one state, one vote; the small state is mistaken", why:"The IMF doesn’t use one state, one vote. Voting power there depends on each member’s financial contribution."},
     {t:"In both bodies votes follow payments, so its UN budget share of 0.001% gives it a tiny Assembly vote", why:"UN budget shares follow ability to pay but don’t buy votes. In the Assembly every member has exactly one vote."},
     {t:"The IMF gives the Security Council’s five permanent members a veto", why:"The P5 veto belongs to the Security Council only. At the IMF, voting power comes from financial contributions."}]}
  ],
  codex:[
   {id:"united-nations", title:"The United Nations", aka:["UN","UN Charter","UN system"], tags:["international relations","international organizations"],
    summary:"The organization of almost every state, founded in 1945 to keep the peace and encourage cooperation. It works through six principal organs and a large family of agencies.",
    levels:{
     starter:[
      "The United Nations is an organization whose members are countries: 193 of them. It was created at the end of the Second World War, when its founding treaty, the UN Charter, was signed in San Francisco on June 26, 1945. The Charter came into force on October 24, 1945.",
      "Think of it as a shared meeting hall plus a rulebook. Every member has a seat in the General Assembly. A smaller Security Council deals with threats to peace. A staff led by the Secretary-General runs the organization, and many agencies, such as the World Health Organization and UNICEF, do practical work around the world.",
      {key:"The UN is not a world government. It can only do what its member states agree to let it do."},
      "Its main jobs are keeping peace, protecting human rights, helping development and coordinating action on shared problems such as disease, refugees and climate."
     ],
     builder:[
      "The Charter sets out the UN’s purposes (Article 1) and principles (Article 2): sovereign equality of members, peaceful settlement of disputes, a ban on the threat or use of force against other states (with exceptions for self-defense and Security Council action) and non-intervention in matters essentially within a state’s domestic jurisdiction.",
      {table:[
        ["Organ","Main role"],
        ["General Assembly","All members, one vote each; recommendations, budget, elections"],
        ["Security Council","15 members; binding decisions on peace and security"],
        ["Secretariat","Staff led by the Secretary-General"],
        ["ECOSOC","54 members; economic and social coordination"],
        ["International Court of Justice","Disputes between states; advisory opinions"],
        ["Trusteeship Council","Supervised trust territories; suspended in 1994"]
      ]},
      "Beyond these are funds and programs (UNICEF, UNDP, WFP, UNHCR) and specialized agencies with their own members and budgets (WHO, ILO, FAO, UNESCO, the IMF and World Bank, among others).",
      "Membership grew from 51 in 1945 to 193 by 2011, mostly through decolonization. The regular budget is shared by a scale of assessments based on ability to pay; for 2025–2027 the highest share is 22% and the lowest 0.001%. Peacekeeping has its own budget, and much of the system depends on voluntary contributions.",
      "In the General Assembly, “important questions”, such as recommendations on peace and security, elections to the Councils and budget questions, need a two-thirds majority of members present and voting (Article 18); others need a simple majority. Many resolutions are adopted by consensus without a vote. The Secretary-General can bring to the Security Council’s attention any matter that may threaten peace (Article 99), and also offers “good offices”: quiet mediation between parties."
     ],
     pro:[
      "Three debates recur. **Effectiveness**: the UN is criticized for failures such as Rwanda (1994) and Srebrenica (1995) and for Security Council paralysis, while defenders point to largely invisible successes in health, aviation, refugee protection and standard-setting. **Representation**: the Security Council reflects 1945, and reform requires a Charter amendment ratified by two-thirds of members including all five permanent members (Article 108). **Money**: dependence on a few large contributors and on earmarked voluntary funding shapes priorities; in 2025 the Secretary-General launched the UN80 reform initiative amid a cash shortage.",
      "Theories read the UN differently. Realists see a forum that reflects great-power interests, with the veto as power written into law. Liberal institutionalists see an institution that lowers the cost of cooperation and provides information. Constructivists see an arena where norms such as self-determination, human rights and the responsibility to protect are defined and spread. The English School sees the UN as a central institution of international society.",
      "Legal details matter when reading the news. General Assembly resolutions are generally recommendations, although budget decisions bind and some resolutions are cited as evidence of customary law. Security Council decisions bind under Article 25, but the Council also adopts non-binding statements and recommendations. The Secretary-General is appointed by the Assembly on the Council’s recommendation (Article 97), by practice for five-year terms."
     ]
    },
    related:["un-security-council","international-law","international-courts","regional-organizations","decolonization","peacekeeping"],
    read:[{book:"ospol", where:"Section 15.3 “The United Nations and Global Intergovernmental Organizations (IGOs)”"},{book:"eir", where:"Chapter 6 “International Organisations”"}],
    sources:[{t:"United Nations: UN Charter (full text)", url:"https://www.un.org/en/about-us/un-charter/full-text"},{t:"United Nations: Growth in United Nations membership", url:"https://www.un.org/en/about-us/growth-in-un-membership"}],
    checked:"2026-11"},

   {id:"un-security-council", title:"The UN Security Council and the veto", aka:["Security Council","P5","veto"], tags:["international relations","united nations"],
    summary:"The 15-member UN body with primary responsibility for peace and security, whose decisions bind all members and whose five permanent members hold a veto.",
    levels:{
     starter:[
      "The Security Council is the part of the UN that deals with wars and threats to peace. It has 15 members. Five are permanent: China, France, Russia, the United Kingdom and the United States. The other ten are elected for two years at a time.",
      "Its decisions are special: all UN members have agreed to carry them out. It can order sanctions, such as bans on selling weapons to a country, and it can authorize the use of force.",
      "Each permanent member has a **veto**: if one of them votes no, a decision fails, even if every other member votes yes. The veto was the price of getting the great powers of 1945 to join.",
      {key:"Nine yes votes, and no “no” from any permanent member: that is what a Security Council decision needs."}
     ],
     builder:[
      "Under Article 27 of the Charter, procedural matters need nine affirmative votes; all other matters need nine affirmative votes “including the concurring votes of the permanent members”. Since the early years, a permanent member’s abstention has not been treated as a veto, a practice the International Court of Justice accepted in 1971.",
      "Elected seats are shared by region: three for Africa, two for Asia-Pacific, one for Eastern Europe, two for Latin America and the Caribbean, and two for Western Europe and other states. Retiring members can’t be re-elected immediately. The Council grew from 11 to 15 members in 1965.",
      {list:[
        "**Chapter VI**: peaceful settlement, such as calling for talks, mediation or an investigation.",
        "**Chapter VII**: determining a threat to the peace (Article 39), measures without force such as sanctions (Article 41), and authorizing force (Article 42).",
        "Creating peace operations and, in 1993 and 1994, international criminal tribunals for the former Yugoslavia and Rwanda; referring situations to the ICC."
      ]},
      "The Charter text still names the “Republic of China” and the “Union of Soviet Socialist Republics”. General Assembly resolution 2758 (1971) gave China’s seat to the People’s Republic of China, and Russia took over the Soviet seat in 1991.",
      "The Council can meet at any time, and its presidency rotates monthly among members in English alphabetical order. Besides binding resolutions, it issues presidential statements and press statements, which signal its views but are weaker tools. Its agenda has widened from wars between states to civil wars, terrorism, the protection of civilians, and women, peace and security (Resolution 1325, 2000)."
     ],
     pro:[
      "Workarounds to deadlock: the 1950 **Uniting for Peace** resolution lets the General Assembly recommend collective measures when the Council fails because of a veto; a 2022 Assembly resolution requires the Assembly to meet and debate whenever a veto is cast. Proposals for permanent members to refrain voluntarily from vetoing in mass-atrocity situations (a French–Mexican initiative and a code of conduct backed by many states) have wide support but are not binding.",
      "Sanctions have shifted since the 1990s from comprehensive embargoes, whose humanitarian costs were heavily criticized, toward **targeted** measures such as asset freezes and travel bans on named individuals and entities, monitored by committees and expert panels.",
      "Reform positions: the G4 (Brazil, Germany, India, Japan) seek permanent seats; Uniting for Consensus opposes new permanent seats and prefers more elected or longer-term seats; the African Union’s Ezulwini Consensus (2005) asks for two permanent African seats with full prerogatives, including the veto while it exists, and more elected seats. Intergovernmental negotiations have run in the General Assembly since 2009 without agreement. Realists expect any change to follow shifts in power; others stress legitimacy: a Council seen as unrepresentative may find its decisions less respected.",
      "The pattern of vetoes has shifted over time: the Soviet Union cast most of them in the early decades, the United States many from the 1970s onward, and Russia and China more often in recent years. Counting vetoes understates their effect, because the threat of a veto often stops drafts from ever being put to a vote, sometimes called the “hidden veto”."
     ]
    },
    related:["united-nations","international-law","responsibility-to-protect","peacekeeping"],
    read:[{book:"ospol", where:"Section 15.3 “The United Nations and Global Intergovernmental Organizations (IGOs)”"}],
    sources:[{t:"United Nations: UN Charter, Chapter V (The Security Council)", url:"https://www.un.org/en/about-us/un-charter/chapter-5"}],
    checked:"2026-11"},

   {id:"regional-organizations", title:"Regional organizations", aka:["regionalism","regional IGOs","regional integration"], tags:["international relations","international organizations"],
    summary:"Organizations of states in one region, from consensus-based forums to the supranational EU, built for trade, peace, voice and shared problems.",
    levels:{
     starter:[
      "A regional organization is a club of neighboring states. Examples include the European Union, the African Union, the Association of Southeast Asian Nations (ASEAN), Mercosur in South America and the Pacific Islands Forum.",
      "Neighbors organize for several reasons: to trade more easily, to keep peace among themselves, to have a louder voice in the world and to tackle problems that cross borders, such as rivers, fishing or disease.",
      "They are built very differently. Some, like ASEAN, are forums where governments decide everything together by consensus. The EU has its own institutions, such as a court and a parliament, that can make rules members must follow.",
      {key:"The key question about any regional organization is who has the final say: the member governments, or shared institutions above them."}
     ],
     builder:[
      {table:[
        ["Organization","Founded","Design in brief"],
        ["European Union (27 members)","1951 roots; EU from 1993","Supranational: Commission, Parliament, Court of Justice; single market; euro for most members"],
        ["African Union (55 members)","OAU 1963; AU 2002","Mainly intergovernmental; right to intervene over atrocity crimes; suspends members after coups"],
        ["ASEAN (11 members)","1967","Intergovernmental; consensus and non-interference (“the ASEAN Way”)"],
        ["Mercosur","1991","Customs union with a common external tariff (with exceptions)"],
        ["Pacific Islands Forum (18 members)","1971","Intergovernmental; ocean, fisheries and climate as priorities"]
      ]},
      "Economic integration is often described in steps: a free trade area (no internal tariffs), a customs union (plus a common outside tariff), a common market (plus free movement of services, capital and people), and economic and monetary union (plus a shared currency).",
      "Chapter VIII of the UN Charter encourages regional arrangements to settle local disputes, while enforcement action needs Security Council authorization.",
      "Regional bodies matter for security too. The AU’s Peace and Security Council and ECOWAS have deployed missions; the Organization of American States and the EU send election observers; ASEAN hosts forums such as the ASEAN Regional Forum and the East Asia Summit, where great powers meet on ASEAN’s terms (“ASEAN centrality”). In trade, the African Continental Free Trade Area (trading since 2021) covers most of Africa, and Mercosur negotiates with outsiders as a bloc. Under Chapter VIII the UN often works alongside regional bodies, as in the joint AU–UN mission in Darfur from 2007."
     ],
     pro:[
      "Theories of integration: **neofunctionalism** (Ernst Haas, *The Uniting of Europe*, 1958) emphasizes spillover from one sector to another and the role of supranational actors; **intergovernmentalism** holds that governments remain in control and pool sovereignty only where it serves national interests. Constructivist accounts, such as Amitav Acharya’s work on ASEAN, stress shared norms and identity in building regional communities without strong institutions.",
      "Why designs differ: recent experience of colonial rule makes many governments protective of sovereignty; the distribution of power within a region shapes who leads; deep existing trade makes binding rules more valuable; and norms such as consensus or “ever closer union” become part of members’ identities.",
      "Membership and rules change. Timor-Leste joined ASEAN in October 2025, Bolivia became a full Mercosur member in 2024, the United Kingdom left the EU in 2020, and Mali, Burkina Faso and Niger left ECOWAS in January 2025. Democracy clauses (Mercosur’s, the AU’s rules on unconstitutional changes of government) show regional bodies taking positions on members’ internal politics. A common analytical error is to treat the EU as the yardstick for all regionalism; Global IR scholars argue that each region should be studied on its own terms.",
      "Overlapping memberships complicate the picture: many African states belong to several regional economic communities at once, each with its own trade rules. This is an example of what the economist Jagdish Bhagwati called the “spaghetti bowl” of overlapping trade agreements."
     ]
    },
    related:["united-nations","global-trade","global-ir","sovereignty"],
    read:[{book:"ospol", where:"Section 15.4 “How Do Regional IGOs Contribute to Global Governance?”"}],
    sources:[{t:"ASEAN: About ASEAN", url:"https://asean.org/about-asean"},{t:"African Union: Member States", url:"https://au.int/en/member_states/countryprofiles2"},{t:"MERCOSUR: Mercosur countries", url:"https://www.mercosur.int/en/about-mercosur/mercosur-countries"}],
    checked:"2026-11"},

   {id:"international-law", title:"International law", aka:["public international law","law of nations","treaties and custom"], tags:["international relations","law"],
    summary:"The rules that bind states and other international actors, made mainly by treaties and custom, and enforced without a world police.",
    levels:{
     starter:[
      "International law is the set of rules that countries have agreed to follow in their dealings with each other: how ambassadors are treated, where borders at sea lie, how prisoners of war must be treated, how planes cross borders.",
      "Unlike the law inside a country, there is no world parliament, no court everyone must attend and no world police. Most rules are made by states themselves, either by signing written agreements (treaties) or by long practice that they accept as binding (custom).",
      "Why follow rules nobody can enforce? Mostly because following them pays: a country that mistreats foreign diplomats can expect its own diplomats to be mistreated, and one that breaks promises finds it hard to make deals.",
      {key:"International law rests on consent and reciprocity: states mostly keep the rules because they want others to keep them too."}
     ],
     builder:[
      "Article 38(1) of the ICJ Statute lists the sources: (a) international conventions (treaties); (b) international custom, “as evidence of a general practice accepted as law”; (c) general principles of law; and (d), as subsidiary means, judicial decisions and the teachings of the most highly qualified scholars.",
      {list:[
        "**Treaties** bind their parties. The Vienna Convention on the Law of Treaties (1969) sets the rules, including *pacta sunt servanda*: treaties must be performed in good faith.",
        "**Customary law** needs state practice plus *opinio juris* (the belief that the practice is legally required). It binds states generally.",
        "**Jus cogens** norms, such as the bans on genocide, slavery, torture and aggression, cannot be overridden by any treaty (Vienna Convention, Article 53)."
      ]},
      "A treaty goes through these steps: negotiation, adoption and signature, ratification (or accession), entry into force, and implementation. Signature usually does not bind, though a signatory should not defeat the treaty’s object and purpose (Article 18).",
      "Enforcement is decentralized: reciprocity, reputation, domestic courts applying treaty rules, countermeasures, sanctions and, in the gravest cases, Security Council action.",
      "Key branches include the law of the sea (the 1982 UN Convention on the Law of the Sea sets territorial seas of up to 12 nautical miles and exclusive economic zones of up to 200), diplomatic law, international humanitarian law (the 1949 Geneva Conventions), human rights law, trade law, environmental law and international criminal law. Each country’s constitution decides how treaties take effect at home: in some, ratified treaties apply directly in national courts; in others, a law must first turn them into domestic law."
     ],
     pro:[
      "Debates over compliance divide along theoretical lines. Realists argue law reflects power and constrains strong states little when vital interests are at stake. Liberal institutionalists argue legal rules reduce transaction costs and increase transparency. Constructivists and many legal scholars stress legitimacy and internalization: officials come to treat rules as part of what their state is. Louis Henkin’s observation that “almost all nations observe almost all principles of international law and almost all of their obligations almost all of the time” (*How Nations Behave*) is often quoted, and as often criticized for downplaying the importance of the violations that do occur.",
      "Third World Approaches to International Law (TWAIL), associated with scholars such as Antony Anghie (*Imperialism, Sovereignty and the Making of International Law*, 2004), argue that the discipline took shape through colonial encounters and that its application remains selective, while recognizing that newer states used law, such as the right to self-determination and the law of the sea, to advance their interests. The phrase “civilized nations” in Article 38(1)(c), inherited from the 1920 Statute of the Permanent Court, is widely regarded as anachronistic.",
      "Soft law (declarations, guidelines, codes of conduct) is not formally binding but can shape behavior and later harden into treaty or custom. General Assembly resolutions can be evidence of opinio juris when adopted with wide support and consistent practice."
     ]
    },
    related:["international-courts","human-rights-regime","united-nations","un-security-council"],
    read:[{book:"eir", where:"Chapter 5 “International Law”"},{book:"ospol", where:"Section 15.2 “International Law”"}],
    sources:[{t:"International Court of Justice: Statute of the Court", url:"https://www.icj-cij.org/statute"},{t:"OpenStax Introduction to Political Science, 15.2 International Law", url:"https://openstax.org/books/introduction-political-science/pages/15-2-international-law"}],
    checked:"2026-11"},

   {id:"human-rights-regime", title:"The international human rights system", aka:["human rights regime","UDHR","human rights treaties"], tags:["international relations","human rights","law"],
    summary:"The declarations, treaties, UN bodies and regional courts that set out and monitor the rights every person holds.",
    levels:{
     starter:[
      "Human rights are rights every person has simply by being human: to life, to be free from torture, to a fair trial, to speak freely, to education, to health and more.",
      "Before 1945, how a government treated its own people was mostly seen as its own business. After the horrors of the Second World War, the new United Nations made human rights an international concern.",
      "The founding text is the Universal Declaration of Human Rights, adopted by the UN General Assembly in Paris on December 10, 1948. It has been translated into more than 500 languages. It is a declaration, not a treaty, but later treaties turned its ideas into binding law.",
      {key:"States make human rights law, and human rights law protects people, often against their own state."}
     ],
     builder:[
      "The two Covenants (on civil and political rights, and on economic, social and cultural rights) were adopted in 1966 and entered into force in 1976. With the UDHR they form the International Bill of Human Rights. Further core treaties cover racial discrimination (1965), discrimination against women (1979), torture (1984), children (1989), migrant workers (1990), persons with disabilities (2006) and enforced disappearance (2006).",
      {list:[
        "**Treaty bodies**: expert committees review state reports and, where states accept it, individual complaints.",
        "**Human Rights Council** (2006, 47 members): debates, resolutions and the Universal Periodic Review of every UN member.",
        "**Special procedures**: independent rapporteurs on themes and countries.",
        "**OHCHR**: the UN human rights office, created in 1993."
      ]},
      "Regional systems: the European Court of Human Rights (Strasbourg), the Inter-American Commission and Court (Washington, San José), and the African Commission and Court on Human and Peoples’ Rights (Banjul, Arusha). ASEAN has a declaration (2012) and a commission (2009) but no court. Individuals usually must exhaust national remedies first.",
      "Much of the daily work is done closer to home. National human rights institutions (independent commissions or ombudspersons set up by states, guided by the UN’s 1993 Paris Principles) and NGOs, from international groups to local associations, document abuses, help victims bring cases and press governments to report honestly to treaty bodies. Reporting, review and public pressure, sometimes called “naming and shaming”, are the system’s main tools, because UN bodies can’t enforce their recommendations."
     ],
     pro:[
      "Duties are often described as respect, protect and fulfill. Civil and political rights are typically framed as immediate obligations; economic, social and cultural rights as obligations of progressive realization, subject to available resources, though with immediate core obligations such as non-discrimination.",
      "The universality debate: the 1993 Bangkok Declaration by Asian governments stressed national and regional particularities; the Vienna Declaration of the same year affirmed that rights are “universal, indivisible and interdependent and interrelated”. Scholars from every region contribute to both sides: some emphasize that the UDHR’s drafters came from diverse traditions and that rights protect the weak; others highlight selective criticism by powerful states and ask whose priorities dominate.",
      "Effectiveness research is mixed: ratification alone does not reliably change behavior, but treaties appear to matter more where domestic courts, civil society and democratic institutions can use them. Regional courts issue binding judgments, yet implementation can take years, and states have sometimes withdrawn from individual-petition procedures.",
      "The system keeps evolving. In 2022 the General Assembly recognized a human right to a clean, healthy and sustainable environment (a non-binding resolution), and the UN Guiding Principles on Business and Human Rights, endorsed by the Human Rights Council in 2011, set out what states and companies are expected to do. Debates continue about rights online, privacy and surveillance."
     ]
    },
    related:["responsibility-to-protect","international-law","international-courts","united-nations"],
    read:[{book:"ospol", where:"Section 15.2 “International Law”"}],
    sources:[{t:"United Nations: Universal Declaration of Human Rights", url:"https://www.un.org/en/about-us/universal-declaration-of-human-rights"},{t:"OHCHR: Universal Periodic Review", url:"https://www.ohchr.org/en/hr-bodies/upr/upr-home"}],
    checked:"2026-11"},

   {id:"international-courts", title:"International courts: the ICJ and the ICC", aka:["ICJ","ICC","World Court","Hague courts"], tags:["international relations","law"],
    summary:"The International Court of Justice settles disputes between states; the International Criminal Court tries individuals for the gravest crimes.",
    levels:{
     starter:[
      "Two famous international courts are in The Hague, in the Netherlands, and they are easy to confuse.",
      "The **International Court of Justice (ICJ)** is the UN’s court. It settles legal disputes between **countries**, for example over a border, and gives advice on legal questions when UN bodies ask.",
      "The **International Criminal Court (ICC)** tries **people**, including leaders, accused of genocide, war crimes, crimes against humanity and aggression. It was created by a treaty, the Rome Statute, and is not part of the UN.",
      {key:"ICJ: state against state. ICC: prosecutor against a person."},
      "Neither court has its own police. The ICJ relies on states to respect its rulings, and the ICC relies on states to arrest suspects and hand them over. Both still matter: the ICJ helps states settle disputes peacefully, and the ICC exists so that people accused of the worst crimes cannot count on escaping justice."
     ],
     builder:[
      {table:[
        ["","ICJ","ICC"],
        ["Created","1945, by the UN Charter","Rome Statute adopted 1998, in force 2002"],
        ["Judges","15, nine-year terms","18, nine-year terms"],
        ["Who is judged","States","Individuals"],
        ["Jurisdiction","Only with the states’ consent","Crimes on member territory or by member nationals, Security Council referrals, or accepted jurisdiction"],
        ["Outcome","Binding judgment for the parties; advisory opinions","Conviction and prison sentence, or acquittal"]
      ]},
      "ICJ consent can come from a special agreement, a treaty clause or a declaration accepting jurisdiction in advance. Cases range from boundaries (Cameroon v. Nigeria, 2002) to the use of force (Nicaragua v. United States, 1986); its 2025 advisory opinion on climate change was unanimous.",
      "The ICC works by **complementarity**: it acts only when national courts are unwilling or unable genuinely to prosecute. 125 states were parties at the time of writing (late 2026); China, India, Russia and the United States are not. It depends on states to arrest suspects.",
      "Inside the ICC, an independent Prosecutor investigates; Pre-Trial Chambers decide whether to issue arrest warrants and confirm charges; Trial and Appeals Chambers hear cases. Victims can take part and may receive reparations, supported by a Trust Fund for Victims. The Assembly of States Parties elects the judges and the Prosecutor and approves the budget. The ICJ, for its part, has decided many land and maritime disputes from every region, and compliance can come years later, as when Nigeria completed the handover of the Bakassi peninsula in 2008."
     ],
     pro:[
      "Compliance with ICJ judgments is fairly high when both parties consented to the case, and weaker when jurisdiction was contested. Under Article 94 of the Charter, a party may take non-compliance to the Security Council, where a veto can block action, as happened after the Nicaragua judgment.",
      "The ICC has faced sustained criticism: its early cases were concentrated in Africa, prompting AU objections, though several of those situations were referred by the governments concerned; its trials are long and costly; and its arrest warrants depend on cooperation from states that may have political reasons not to cooperate. Supporters point to convictions for crimes such as using child soldiers and destroying cultural heritage, and to investigations on several continents. Burundi (2017) and the Philippines (2019) withdrew. In June and July 2026, Burkina Faso, Chad, Mali, Niger and Venezuela gave the UN formal notice of withdrawal; under Article 127 of the Rome Statute, a withdrawal takes effect one year after the UN receives the notice, so theirs take effect in mid-2027. Hungary gave notice in 2025, but in May 2026 its new government canceled it before it took effect. The Court can still deal with crimes committed while a state was a party.",
      "Other bodies fill gaps: ad hoc tribunals (Yugoslavia 1993, Rwanda 1994), hybrid courts mixing national and international judges (for example in Sierra Leone and Cambodia), regional human rights courts, the International Tribunal for the Law of the Sea, WTO dispute panels and arbitration. National courts also try international crimes, sometimes under universal jurisdiction."
     ]
    },
    related:["international-law","human-rights-regime","responsibility-to-protect","united-nations"],
    read:[{book:"ospol", where:"Section 15.2 “International Law”"}],
    sources:[{t:"International Court of Justice: Statute of the Court", url:"https://www.icj-cij.org/statute"},{t:"International Criminal Court: About the Court", url:"https://www.icc-cpi.int/about/the-court"},{t:"ICC Assembly of States Parties: The States Parties to the Rome Statute", url:"https://asp.icc-cpi.int/states-parties"}],
    checked:"2026-12"},

   {id:"responsibility-to-protect", title:"The responsibility to protect (R2P)", aka:["R2P","RtoP","sovereignty as responsibility"], tags:["international relations","human rights","security"],
    summary:"The 2005 commitment that states must protect their people from four mass-atrocity crimes, and that others should help. When a state manifestly fails, the international community should act through the UN.",
    levels:{
     starter:[
      "The responsibility to protect, often written R2P, is an answer to a hard question: what should the world do when a government fails to protect its own people from mass killing, or carries it out itself?",
      "The idea grew from the failures of the 1990s, especially the 1994 genocide against the Tutsi in Rwanda and the 1995 killings at Srebrenica, when the UN and its members did not stop atrocities.",
      "R2P says that sovereignty is both a shield and a responsibility. Every state must protect its people from genocide, war crimes, ethnic cleansing and crimes against humanity. Other countries should help. If a state clearly fails, the international community should respond through the UN, peacefully if possible.",
      {key:"R2P is a political commitment, not a license to invade: force still needs Security Council approval."}
     ],
     builder:[
      "The International Commission on Intervention and State Sovereignty (2001), co-chaired by Gareth Evans and Mohamed Sahnoun, developed the idea, building on Francis Deng’s concept of “sovereignty as responsibility”. The African Union’s Constitutive Act (2000) had already given the AU a right to intervene over war crimes, genocide and crimes against humanity.",
      "World leaders endorsed R2P in paragraphs 138–139 of the 2005 World Summit Outcome Document, limited to four crimes and with collective action through the Security Council “on a case-by-case basis”. In 2009 Secretary-General Ban Ki-moon set out three pillars:",
      {ol:[
        "Each state’s responsibility to protect its population.",
        "International assistance to help states meet that responsibility.",
        "Timely and decisive collective response when a state is manifestly failing, using diplomatic, humanitarian and other peaceful means first, and force only under the Charter."
      ]},
      "Cases often discussed include Kenya (mediation in 2008), Côte d’Ivoire and Libya (force authorized by the Council in 2011), and crises where Council divisions blocked action.",
      "Prevention tools include early warning (the UN Office on Genocide Prevention and the Responsibility to Protect publishes a Framework of Analysis for Atrocity Crimes), mediation, human rights monitoring, targeted sanctions and referrals to the ICC. The General Assembly holds regular debates on R2P, and many states have appointed national focal points to coordinate their own prevention work."
     ],
     pro:[
      "Libya is the main controversy. Resolution 1973 (10 votes in favor, 5 abstentions) authorized “all necessary measures” to protect civilians; critics, including several abstaining states, argued the NATO-led operation became regime change, damaging trust in later R2P debates. Brazil’s “responsibility while protecting” proposal sought stricter criteria and accountability for those carrying out mandates.",
      "Theoretical readings differ. Constructivists treat R2P as a norm that changed the terms of debate even where behavior lags. Realists see selective application shaped by interests. Postcolonial critics see risks of renewed paternalism by powerful states; many Global South scholars and governments instead emphasize pillars one and two and the AU’s doctrine of non-indifference, arguing that prevention, not intervention, is the heart of R2P.",
      "Legally, R2P created no new exception to the ban on force: lawful force still requires self-defense or Security Council authorization. Debate continues about whether “humanitarian intervention” without authorization, as in Kosovo in 1999, could ever be lawful; most states and scholars say no under current law.",
      "Measuring success is hard: atrocities that are prevented leave no headlines, while failures are highly visible. Researchers therefore study near-misses and cases where early diplomacy, the presence of peacekeepers or the threat of prosecution may have changed leaders’ calculations, and debate how much credit any international action deserves."
     ]
    },
    related:["human-rights-regime","un-security-council","international-courts","peacekeeping"],
    read:[{book:"eir", where:"Chapter 11 “Protecting People”"}],
    sources:[{t:"UN Office on Genocide Prevention and the Responsibility to Protect: About R2P", url:"https://www.un.org/en/genocide-prevention/responsibility-protect/about"}],
    checked:"2026-11"},

   {id:"international-political-economy", title:"International political economy", aka:["IPE","global political economy","mercantilism, liberalism and structuralism"], tags:["international relations","economics"],
    summary:"The study of how politics and economics shape each other across borders, usually through mercantilist, liberal and structuralist lenses.",
    levels:{
     starter:[
      "International political economy (IPE) asks how money and power interact between countries. Who writes the rules of trade? Why do some countries get rich and others stay poor? Who rescues a country that can’t pay its debts, and on what terms?",
      "Everyday life is full of IPE: the price of fuel, the parts in a phone, a tax on imported cars, a loan to a government in crisis.",
      "There are three classic ways to see it. **Mercantilists** say wealth is power, so the state should build up national industry. **Liberals** say open trade lets everyone gain. **Structuralists** say the system is set up so that rich countries gain at poorer countries’ expense.",
      {key:"Economic questions between states are always also political questions: who gains, who decides, who pays."}
     ],
     builder:[
      {table:[
        ["View","Key ideas","Associated thinkers"],
        ["Mercantilism, or economic nationalism","Trade surpluses, national industry, infant-industry protection","Alexander Hamilton (1791), Friedrich List (1841)"],
        ["Economic liberalism","Specialization, comparative advantage, open markets, institutions","Adam Smith (1776), David Ricardo (1817)"],
        ["Structuralism","Core and periphery, unequal exchange, dependency","Raúl Prebisch and Hans Singer (1950), dependency and world-systems theorists"]
      ]},
      "Each view has a cousin in IR theory: mercantilism with realism, economic liberalism with liberalism, structuralism with Marxist and critical theory.",
      "Key institutions: the WTO (trade rules), the IMF (financial stability) and the World Bank (development), plus regional development banks, UNCTAD and groupings such as the G20.",
      "Three questions organize much of the field. **Trade**: who gains from opening markets and who should be protected (see {{global-trade}}). **Money and finance**: how exchange rates, capital flows and debt crises are managed, and by whom (see {{bretton-woods-institutions}}). **Development**: why income and wellbeing differ so much between countries, and what policies or rules could change that (see {{development-ir}}). [[multinational-corporation|Multinational corporations]], central banks, credit-rating agencies and investors are major actors in all three. Most real governments mix the three views, for example combining open trade in some sectors with protection or industrial policy in others. A useful habit is to ask, for any economic news story, which view the writer assumes."
     ],
     pro:[
      "The terms are slippery. In IR, “neoliberal” usually means [[neoliberal-institutionalism|neoliberal institutionalism]] (Keohane and others), a theory about cooperation; in economics and public debate, “neoliberalism” usually means market-oriented policies such as privatization and deregulation. Similarly, “structuralism” covers several related traditions, from Latin American structuralist economics to Marxist and world-systems analysis.",
      "Modern IPE also studies hegemonic stability (the idea that an open world economy needs a leading power to underpin it), the politics of global finance and currencies, the developmental state (Chalmers Johnson’s 1982 study of Japan and later work on the Republic of Korea), global value chains, and the power of multinational corporations. Feminist IPE examines unpaid and care work and the gendered effects of trade and austerity.",
      "Ha-Joon Chang’s *Kicking Away the Ladder* (2002) argues that today’s rich countries used protection while industrializing and now urge others not to; liberal economists reply that many protected industries failed and that export-oriented openness worked better in East Asia. The evidence is debated, and many economists now take a middle position that context and policy design matter.",
      "Since the 2008 global financial crisis and the trade tensions of the late 2010s and 2020s, debates over industrial policy, supply-chain security and economic sanctions have revived arguments that sound mercantilist, even in countries long associated with economic liberalism."
     ]
    },
    related:["global-trade","bretton-woods-institutions","development-ir","marxism-ir","theories-global-inequality"],
    read:[{book:"ospol", where:"Section 16.1 “The Origins of International Political Economy”"},{book:"eir", where:"Chapter 8 “Global Political Economy”"}],
    sources:[{t:"OpenStax Introduction to Political Science, 16.1 The Origins of International Political Economy", url:"https://openstax.org/books/introduction-political-science/pages/16-1-the-origins-of-international-political-economy"}],
    checked:"2026-11"},

   {id:"bretton-woods-institutions", title:"The Bretton Woods institutions: IMF and World Bank", aka:["IMF","World Bank","Bretton Woods"], tags:["international relations","economics"],
    summary:"The International Monetary Fund and the World Bank, created at Bretton Woods in 1944 to stabilize money and finance reconstruction and development.",
    levels:{
     starter:[
      "In July 1944, before the Second World War had ended, delegates from 44 Allied countries met at Bretton Woods in the United States. They wanted to avoid a repeat of the 1930s, when currency chaos and trade barriers deepened the Great Depression.",
      "They created two institutions. The **International Monetary Fund (IMF)** helps keep the world’s money system stable and lends to countries in financial trouble. The **World Bank** lends money and gives grants for development: roads, schools, power, health.",
      "Both are owned by their member countries, but voting depends on how much each country contributes, so richer countries have more say.",
      {key:"IMF: short-term crises and financial stability. World Bank: long-term development."},
      "Both have their headquarters in Washington, D.C., and almost every country is a member. They are part of the wider UN family as specialized agencies, but they run independently, with their own boards and voting rules."
     ],
     builder:[
      "Under the original Bretton Woods system, currencies were pegged to the US dollar, and the dollar was convertible into gold at US$35 an ounce. The United States ended convertibility in August 1971 and major currencies floated from 1973. The IMF shifted to surveillance of members’ economies, advice and crisis lending.",
      {list:[
        "**IMF**: it has 191 members and is funded mainly by quotas that reflect members’ economic size. It lends with **conditionality** (policy conditions).",
        "**World Bank Group**: the IBRD lends to middle-income countries. The International Development Association (1960) offers grants and very cheap loans to the poorest.",
        "**Governance**: the United States holds just over 16% of IMF votes. Key decisions need 85%, so the US has a blocking vote. By convention a European heads the IMF and an American heads the World Bank."
      ]},
      "In the 1980s and 1990s, **structural adjustment** loans required budget cuts, privatization and trade liberalization, the “Washington Consensus” named by John Williamson in 1989.",
      "The IMF also creates Special Drawing Rights (SDRs), a reserve asset based on a basket of major currencies; in 2021 it made its largest-ever allocation, worth about US$650 billion, to help members through the COVID-19 crisis. The World Bank Group also includes the International Finance Corporation, which invests in private firms. The Bank tracks extreme poverty using the [[international-poverty-line|international poverty line]] you met in Unit 3."
     ],
     pro:[
      "Critics argue that conditionality imposed one-size-fits-all policies, cut social spending and worsened crises, a charge widely debated after the 1997–98 Asian financial crisis; that governance under-represents emerging and developing economies; and that leadership conventions lack legitimacy. Defenders reply that countries arrive in crisis, that lenders need assurance of repayment, and that the institutions have changed: more emphasis on social spending floors, debt relief for the poorest (HIPC from 1996, the Multilateral Debt Relief Initiative from 2005) and quota reforms, though reform has been slow.",
      "New institutions reflect shifting power: the Asian Infrastructure Investment Bank and the New Development Bank of the BRICS began work in the mid-2010s, and China became a major bilateral lender. Debt restructurings now involve many kinds of creditors, which the G20’s Common Framework (2020) tries to coordinate.",
      "Each theory reads them differently. Liberals see the institutions as public goods that reduce instability. Realists see them as tools of their most powerful members. Structuralists see them as enforcers of a core-periphery order.",
      "Quota reviews periodically realign shares with economic weight. A 2010 reform that raised emerging economies’ shares took effect only in 2016, after long delays in approval by the United States Congress, and critics note that shares still lag behind some economies’ weight in the world economy."
     ]
    },
    related:["international-political-economy","global-trade","development-ir"],
    read:[{book:"ospol", where:"Section 16.3 “The Bretton Woods Institutions”"}],
    sources:[{t:"IMF: What is the IMF?", url:"https://www.imf.org/en/About/Factsheets/IMF-at-a-Glance"},{t:"OpenStax Introduction to Political Science, 16.3 The Bretton Woods Institutions", url:"https://openstax.org/books/introduction-political-science/pages/16-3-the-bretton-woods-institutions"}],
    checked:"2026-11"},

   {id:"global-trade", title:"Global trade and the WTO", aka:["free trade","comparative advantage","protectionism","tariffs","WTO","GATT"], tags:["international relations","economics"],
    summary:"Why countries trade, why they sometimes protect themselves, and how GATT and the WTO set shared trade rules.",
    levels:{
     starter:[
      "Countries trade because no country can make everything well and cheaply. David Ricardo showed in 1817 that two countries can both gain from trade even if one is better at making everything, as long as each specializes in what it gives up least to make. This is **comparative advantage**.",
      "Sometimes governments protect local producers with **tariffs** (taxes on imports), quotas or subsidies. The importing business pays the tariff to its own government, and the cost is often passed on to buyers.",
      "Since 1995, the **World Trade Organization (WTO)** has run the main global trade rules. Its 166 members (at the time of writing) account for most of world trade.",
      {key:"Trade can make countries better off overall, but some groups inside each country can lose, which is why trade is political."}
     ],
     builder:[
      {ex:"Invented example: one worker-day makes 6 sacks of rice or 2 radios in Coralia, and 1 sack or 1 radio in Montaña. A radio costs Coralia 3 sacks and Montaña 1. Montaña has the comparative advantage in radios, Coralia in rice. At a trade price between 1 and 3 sacks per radio, both gain.", label:"Comparative advantage"},
      "Arguments for protection include infant industries, national security, cushioning communities against shocks and bargaining leverage. Arguments against include higher prices, retaliation, inefficiency and trade wars, as in the 1930s after the US Smoot–Hawley tariffs.",
      {list:[
        "**GATT** (1947, 23 countries; in force 1948) cut tariffs through eight rounds.",
        "**WTO** (from January 1, 1995): its core rules are most-favored-nation treatment, national treatment, decisions by consensus and binding dispute settlement.",
        "**Exceptions** include free trade areas and customs unions, preferences for developing countries, and exceptions for security and health."
      ]},
      "Much of today’s trade runs through **global value chains**: a product is designed in one country, its parts are made in several others and it is assembled somewhere else, so one phone crosses many borders. That is why tariffs on parts can raise costs for a country’s own manufacturers. Services (tourism, transport, finance, software) and digital trade are a growing share. Alongside the WTO, hundreds of regional and bilateral agreements set trade rules, some reaching far beyond tariffs into investment, labor and environmental standards."
     ],
     pro:[
      "The Doha Development Round (2001) stalled, largely over agriculture, and the WTO’s negotiating function has since produced narrower deals. Since December 2019 the Appellate Body has been unable to hear appeals because appointments have been blocked, so a panel ruling can be appealed “into the void”; some members use the Multi-Party Interim Appeal Arbitration Arrangement (MPIA) instead.",
      "Distribution matters: the Stolper–Samuelson theorem predicts that trade raises returns to a country’s abundant factor and lowers them for its scarce factor, and research on import competition has found concentrated local job losses in affected regions. Economists debate how large and lasting such effects are and what policies (retraining, regional support, social insurance) best address them.",
      "Tariff incidence depends on market conditions; studies of the 2018–2019 US–China tariff rounds found that most of the cost was passed through to buyers in the importing country. Intellectual-property rules (the TRIPS agreement) remain contested; the 2001 Doha Declaration affirmed that they should not prevent members from protecting public health.",
      "Joining the WTO means negotiating accession terms with existing members, which can take many years; Comoros and Timor-Leste joined in 2024. Developing countries receive “special and differential treatment”, such as longer transition periods, although members largely designate themselves as developing, which is itself disputed."
     ]
    },
    related:["international-political-economy","bretton-woods-institutions","regional-organizations","development-ir"],
    read:[{book:"ospol", where:"Section 16.2 “The Advent of the Liberal Economy”"},{book:"eir", where:"Chapter 8 “Global Political Economy”"}],
    sources:[{t:"WTO: What is the WTO?", url:"https://www.wto.org/english/thewto_e/whatis_e/whatis_e.htm"}],
    checked:"2026-11"},

   {id:"development-ir", title:"Development, aid and the SDGs", aka:["international development","SDGs","foreign aid","ODA","debt relief"], tags:["international relations","development","economics"],
    summary:"How the world defines and pursues development: the Sustainable Development Goals, official aid, debt and the debates about what works.",
    levels:{
     starter:[
      "“Development” is about people living longer, healthier and freer lives with enough income to meet their needs. For a long time it was measured mainly by income per person; today measures such as the Human Development Index also count health and education.",
      "In 2015 every UN member adopted the **Sustainable Development Goals**: 17 goals and 169 targets for 2030, from ending poverty and hunger to clean energy and climate action. They apply to all countries, rich and poor.",
      "Rich countries give **aid** (officially, “official development assistance”). In 1970 they were asked to give 0.7% of their national income; only a few do. Many poor countries also struggle with **debt**, which can absorb money needed for schools and clinics.",
      {key:"Development is unequal and contested: people disagree about what it means, who should pay and what works."}
     ],
     builder:[
      "The Millennium Development Goals (2000–2015) had eight goals focused on poor countries. The SDGs (adopted September 25, 2015) are broader and universal, with the pledge to “leave no one behind”. The UN’s *Sustainable Development Goals Report 2026* found that of 139 targets with enough data, 36% were on track or making moderate progress, 49% were moving too slowly, and 15% had fallen below their 2015 baseline.",
      "The OECD’s Development Assistance Committee defines ODA as government aid that promotes and specifically targets the economic development and welfare of developing countries. Its preliminary 2025 figures show US$174.3 billion, down 23.1% in real terms from 2024 (the largest annual drop on record), about 0.26% of members’ combined GNI; Norway, Luxembourg, Sweden and Denmark met 0.7%.",
      "Debt relief came through the Heavily Indebted Poor Countries initiative (1996), the Multilateral Debt Relief Initiative (2005), and the G20 Common Framework (2020). Remittances from migrant workers now exceed aid for many low- and middle-income countries.",
      "Development finance comes from many sources besides aid: governments’ own tax revenues (usually the largest), private investment, remittances, development-bank loans and philanthropy. The 2015 Addis Ababa Action Agenda set out how to finance the SDGs, and the fourth UN conference on financing for development met in Seville, Spain, in 2025."
     ],
     pro:[
      "Theories of development connect directly to sociology’s theories of global inequality: [[modernization-theory|modernization theory]] (stages of growth), [[dependency-theory|dependency theory]] (underdevelopment produced by unequal ties to the core), [[world-systems-theory|world-systems theory]] (core, semi-periphery, periphery). Amartya Sen’s capability approach (*Development as Freedom*, 1999) underpins human development measures.",
      "Aid effectiveness is contested: some economists argue for scaled-up, well-targeted aid; others, including critics from aid-receiving countries, argue aid can weaken accountability or distort markets. Evidence suggests effects depend heavily on context, sector and delivery; randomized evaluations have shown strong results for some specific interventions while leaving broader questions open. South–South cooperation and lending by China and other non-DAC providers have diversified development finance.",
      "Read the figures carefully. ODA numbers are reported in real terms (adjusted for prices and exchange rates), preliminary figures are revised, and in-donor refugee costs and debt relief can count as ODA, which affects comparisons. SDG progress reports cover only targets with enough trend data.",
      "Critical, feminist and postcolonial scholars add further questions: whether growth-centered development fits within planetary limits (the “degrowth” and “post-development” debates), how unpaid care work, mostly done by women, is left out of GDP and many development measures, and who gets to define what counts as “developed”."
     ]
    },
    related:["international-political-economy","bretton-woods-institutions","global-stratification","theories-global-inequality","measuring-inequality"],
    read:[{book:"eir", where:"Chapter 10 “Global Poverty and Wealth”"},{book:"ospol", where:"Section 16.6 “Considering Poverty, Inequality, and the Environmental Crisis”"}],
    sources:[{t:"UN Statistics Division: The Sustainable Development Goals Report 2026 (press release)", url:"https://unstats.un.org/sdgs/files/report/2026/SDG_Report_2026_Press_Release_EN.pdf"},{t:"OECD: International aid fell sharply in 2025 (April 2026)", url:"https://www.oecd.org/en/about/news/press-releases/2026/04/international-aid-fell-sharply-in-2025-says-oecd.html"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"united-nations", term:"United Nations (UN)", def:"The intergovernmental organization of 193 member states, founded in 1945 to maintain peace and security and promote cooperation and human rights.", codex:"united-nations"},
   {id:"un-charter", term:"UN Charter", def:"The treaty that founded the United Nations, signed on June 26, 1945, and in force since October 24, 1945. It sets out the UN’s purposes, principles and organs.", codex:"united-nations"},
   {id:"general-assembly", term:"General Assembly", def:"The UN body where all 193 members sit with one vote each. Most of its resolutions are recommendations, but its budget decisions bind members.", codex:"united-nations"},
   {id:"security-council", term:"Security Council", def:"The 15-member UN body with primary responsibility for international peace and security; its decisions bind all members.", codex:"un-security-council"},
   {id:"veto", term:"veto", def:"The power of each of the Security Council’s five permanent members to block a non-procedural decision by voting against it. An abstention is not a veto.", codex:"un-security-council"},
   {id:"un-secretary-general", term:"UN Secretary-General", def:"The UN’s chief administrative officer, appointed by the General Assembly on the Security Council’s recommendation, usually for five-year terms.", codex:"united-nations"},
   {id:"specialized-agency", term:"specialized agency", def:"A separate international organization with its own members, budget and governing body, linked to the UN by agreement. Examples are WHO, the ILO and the IMF.", codex:"united-nations"},
   {id:"uniting-for-peace", term:"Uniting for Peace", def:"A 1950 General Assembly resolution. It says the Assembly can recommend collective measures when a veto stops the Security Council from acting on a threat to peace.", codex:"un-security-council"},
   {id:"sanctions", term:"sanctions (international)", def:"Measures short of force, such as trade bans, arms embargoes, asset freezes or travel bans, used to pressure a state, group or person. The Security Council can make them binding under Article 41 of the Charter.", codex:"un-security-council"},
   {id:"regionalism", term:"regionalism", def:"States in one part of the world building shared organizations and rules, for trade, security, a louder voice or common problems.", codex:"regional-organizations"},
   {id:"intergovernmentalism", term:"intergovernmental (design)", def:"An organization in which member governments keep the final say, often deciding by consensus, so each can block decisions. Also a theory that governments stay in control of integration.", codex:"regional-organizations"},
   {id:"supranationalism", term:"supranational (design)", def:"An organization with institutions above its member states that can make, enforce or interpret binding rules, so members pool some sovereignty.", codex:"regional-organizations"},
   {id:"free-trade-area", term:"free trade area", def:"A group of countries that remove tariffs on each other’s goods. Each keeps its own tariffs on outsiders, usually with rules of origin.", codex:"regional-organizations"},
   {id:"customs-union", term:"customs union", def:"A free trade area whose members also apply one common tariff to goods from outside.", codex:"regional-organizations"},
   {id:"neofunctionalism", term:"neofunctionalism", def:"A theory of regional integration (Ernst Haas, 1958) holding that cooperation in one sector spills over into pressure for cooperation in others.", codex:"regional-organizations"},
   {id:"european-union", term:"European Union (EU)", def:"A union of 27 European states, created by the Maastricht Treaty (in force 1993), with supranational institutions, a single market and, for most members, the euro.", codex:"regional-organizations"},
   {id:"african-union", term:"African Union (AU)", def:"The organization of 55 African member states, launched in 2002 to replace the Organisation of African Unity (1963).", codex:"regional-organizations"},
   {id:"asean", term:"ASEAN", def:"The Association of Southeast Asian Nations, founded in 1967 by five states, with eleven members since Timor-Leste joined in October 2025. It is known for consensus and non-interference.", codex:"regional-organizations"},
   {id:"mercosur", term:"Mercosur", def:"The Southern Common Market, founded in 1991 by Argentina, Brazil, Paraguay and Uruguay: a customs union with a common external tariff.", codex:"regional-organizations"},
   {id:"pacific-islands-forum", term:"Pacific Islands Forum", def:"An intergovernmental organization of 18 Pacific countries and territories, founded in 1971 as the South Pacific Forum, focused on the ocean, fisheries and climate change.", codex:"regional-organizations"},
   {id:"non-interference", term:"non-interference", def:"The principle that states should not intervene in each other’s internal affairs; central to the UN Charter (Article 2.7) and to ASEAN.", codex:"regional-organizations"},
   {id:"international-law", term:"international law", def:"The rules that bind states and other international actors in their relations, made mainly by treaties and custom.", codex:"international-law"},
   {id:"treaty", term:"treaty", def:"A written agreement between states (or international organizations) governed by international law; also called a convention, covenant, protocol or charter. It binds only its parties.", codex:"international-law"},
   {id:"ratification", term:"ratification", def:"A state’s formal act of consenting to be bound by a treaty, usually after approval at home. Signing alone usually does not bind.", codex:"international-law"},
   {id:"customary-international-law", term:"customary international law", def:"Unwritten international law formed by general state practice that states follow because they believe it is legally required (opinio juris).", codex:"international-law"},
   {id:"opinio-juris", term:"opinio juris", def:"Latin for “opinion of law”: the belief that a practice is legally required. With state practice, it is needed to form customary law.", codex:"international-law"},
   {id:"general-principles-of-law", term:"general principles of law", def:"Principles found across the world’s legal systems, such as good faith, that international courts use to fill gaps. They are one of the sources in Article 38 of the ICJ Statute.", codex:"international-law"},
   {id:"jus-cogens", term:"jus cogens", def:"Peremptory norms of international law, such as the bans on genocide, slavery, torture and aggression, which no treaty may override.", codex:"international-law"},
   {id:"international-court-of-justice", term:"International Court of Justice (ICJ)", def:"The UN’s principal court, in The Hague. Its 15 judges settle legal disputes between consenting states and give advisory opinions.", codex:"international-courts"},
   {id:"advisory-opinion", term:"advisory opinion", def:"An ICJ answer to a legal question asked by an authorized UN body. Not binding as such, but treated as an authoritative statement of the law.", codex:"international-courts"},
   {id:"international-criminal-court", term:"International Criminal Court (ICC)", def:"A permanent court in The Hague, created by the Rome Statute (1998, in force 2002). It tries individuals for genocide, crimes against humanity, war crimes and aggression.", codex:"international-courts"},
   {id:"complementarity", term:"complementarity", def:"The rule that the ICC acts only when national courts are unwilling or unable to genuinely investigate or prosecute a case.", codex:"international-courts"},
   {id:"crimes-against-humanity", term:"crimes against humanity", def:"Serious acts such as murder, enslavement, torture or persecution committed as part of a widespread or systematic attack on a civilian population.", codex:"international-courts"},
   {id:"war-crimes", term:"war crimes", def:"Serious violations of the laws of armed conflict, such as deliberately attacking civilians or mistreating prisoners.", codex:"international-courts"},
   {id:"human-rights", term:"human rights", def:"Rights every person holds simply by being human, which states must respect, protect and fulfill.", codex:"human-rights-regime"},
   {id:"universal-declaration-human-rights", term:"Universal Declaration of Human Rights (UDHR)", def:"The declaration of 30 articles adopted by the UN General Assembly in Paris on December 10, 1948. It is not a treaty, but it is the foundation of later human rights law.", codex:"human-rights-regime"},
   {id:"treaty-body", term:"treaty body", def:"A committee of independent experts that monitors how states carry out a UN human rights treaty, reviewing reports and sometimes individual complaints.", codex:"human-rights-regime"},
   {id:"human-rights-council", term:"Human Rights Council", def:"The UN body of 47 elected states, created in 2006, that debates human rights and runs the Universal Periodic Review.", codex:"human-rights-regime"},
   {id:"universal-periodic-review", term:"Universal Periodic Review", def:"A process in which other states review every UN member’s human rights record every few years. They make recommendations, which the state accepts or notes.", codex:"human-rights-regime"},
   {id:"responsibility-to-protect", term:"responsibility to protect (R2P)", def:"The 2005 commitment that each state must protect its people from genocide, war crimes, ethnic cleansing and crimes against humanity. Others should help, and if a state manifestly fails, there should be collective action through the UN.", codex:"responsibility-to-protect"},
   {id:"international-political-economy", term:"international political economy (IPE)", def:"The study of how politics and economics shape each other across borders: trade, money, finance, development and who gains or loses.", codex:"international-political-economy"},
   {id:"mercantilism", term:"mercantilism", def:"The view that wealth is a source of national power, so the state should build domestic industry, protect it and seek trade surpluses. Today it is often called economic nationalism.", codex:"international-political-economy"},
   {id:"economic-liberalism", term:"economic liberalism", def:"The view that open markets, specialization and trade make all participants richer, with institutions helping states cooperate.", codex:"international-political-economy"},
   {id:"structuralism", term:"structuralism (in IPE)", def:"A family of views, including Marxist, dependency and world-systems approaches. They hold that the world economy is structured to benefit rich core countries at the expense of the periphery.", codex:"international-political-economy"},
   {id:"import-substitution", term:"import substitution", def:"A development strategy of protecting new domestic industries so a country makes goods it used to import. It was widely used in Latin America and elsewhere, especially from the 1950s to the 1970s.", codex:"international-political-economy"},
   {id:"new-international-economic-order", term:"New International Economic Order (NIEO)", def:"A 1974 UN General Assembly declaration, pushed by developing countries, calling for fairer rules on trade, commodities, finance and technology.", codex:"international-political-economy"},
   {id:"absolute-advantage", term:"absolute advantage", def:"Being able to make more of a good than another producer with the same resources.", codex:"global-trade"},
   {id:"comparative-advantage", term:"comparative advantage", def:"Being able to make a good at a lower opportunity cost than another producer. Trade based on it can benefit both sides (David Ricardo, 1817).", codex:"global-trade"},
   {id:"free-trade", term:"free trade", def:"Trade between countries without tariffs, quotas or other barriers set by governments.", codex:"global-trade"},
   {id:"protectionism", term:"protectionism", def:"Government policies that shield domestic producers from foreign competition, such as tariffs, quotas and subsidies.", codex:"global-trade"},
   {id:"tariff", term:"tariff", def:"A tax on imported goods, usually a percentage of their value, paid by the importer to its own country’s customs service.", codex:"global-trade"},
   {id:"most-favoured-nation", term:"most-favored-nation (MFN) treatment", def:"The WTO rule that a trade advantage given to one member must be given to all members, with agreed exceptions.", codex:"global-trade"},
   {id:"world-trade-organization", term:"World Trade Organization (WTO)", def:"The organization, established on January 1, 1995, that runs global trade rules and settles trade disputes among its 166 members.", codex:"global-trade"},
   {id:"bretton-woods", term:"Bretton Woods", def:"The 1944 conference of 44 Allied countries that created the IMF and the World Bank. It also set up a system of fixed exchange rates tied to the US dollar and gold, which ended in 1971–1973.", codex:"bretton-woods-institutions"},
   {id:"imf", term:"International Monetary Fund (IMF)", def:"A Bretton Woods institution of 191 members that monitors the world economy, advises governments and lends to countries in balance-of-payments trouble.", codex:"bretton-woods-institutions"},
   {id:"world-bank", term:"World Bank", def:"A Bretton Woods institution that finances development with loans, and with grants and very cheap loans for the poorest countries.", codex:"bretton-woods-institutions"},
   {id:"conditionality", term:"conditionality", def:"The policy conditions attached to loans from the IMF, the World Bank or other lenders.", codex:"bretton-woods-institutions"},
   {id:"structural-adjustment", term:"structural adjustment", def:"IMF and World Bank lending programs of the 1980s and 1990s that required budget cuts, privatization and market opening.", codex:"bretton-woods-institutions"},
   {id:"washington-consensus", term:"Washington Consensus", def:"John Williamson’s 1989 name for a package of market-oriented policies promoted by Washington-based institutions, later a label for structural adjustment in general.", codex:"bretton-woods-institutions"},
   {id:"millennium-development-goals", term:"Millennium Development Goals (MDGs)", def:"Eight UN development goals for 2000–2015, focused on developing countries; replaced by the SDGs.", codex:"development-ir"},
   {id:"sustainable-development-goals", term:"Sustainable Development Goals (SDGs)", def:"The 17 goals and 169 targets for 2030 adopted by all UN members on September 25, 2015, applying to every country.", codex:"development-ir"},
   {id:"official-development-assistance", term:"official development assistance (ODA)", def:"Government aid that promotes and specifically targets the economic development and welfare of developing countries, as defined by the OECD’s Development Assistance Committee.", codex:"development-ir"},
   {id:"common-market", term:"common market", def:"A customs union that also lets services, money and people move freely between its members, like the EU’s single market.", codex:"regional-organizations"},
   {id:"monetary-union", term:"monetary union", def:"A group of countries that share one currency and one central bank, such as the euro area. It is the deepest step of economic integration.", codex:"regional-organizations"},
   {id:"reciprocity", term:"reciprocity (between states)", def:"Treating other states as they treat you. A state that keeps a rule can expect others to keep it, and one that breaks it can expect the same treatment back.", codex:"international-law"},
   {id:"ethnic-cleansing", term:"ethnic cleansing", def:"Forcing a group of people out of an area because of their ethnicity or religion, by violence and terror. It is one of the four situations covered by the responsibility to protect.", codex:"responsibility-to-protect"},
   {id:"quota", term:"quota (trade)", def:"A limit on how much of a good may be imported in a period, such as 50,000 tons of sugar a year.", codex:"global-trade"},
   {id:"subsidy", term:"subsidy", def:"Government money or cheap loans that help domestic producers, for example payments to farmers for each ton they grow.", codex:"global-trade"},
   {id:"national-treatment", term:"national treatment", def:"The WTO rule that imported goods, once inside a country, must be treated like local goods, for example in taxes and safety rules.", codex:"global-trade"},
   {id:"infant-industry", term:"infant industry", def:"A new industry that, some argue, needs protection from foreign competition until it can compete. Alexander Hamilton (1791) and Friedrich List (1841) made this case.", codex:"international-political-economy"},
   {id:"debt-relief", term:"debt relief", def:"Canceling or restructuring a country’s debts, for example through the HIPC initiative (1996), the Multilateral Debt Relief Initiative (2005) or the G20 Common Framework (2020).", codex:"development-ir"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"e2u23-q01", lesson:"e2u23-l1", level:1, q:"When did the UN Charter enter into force?", options:[
     {t:"October 24, 1945", ok:true, why:"Correct. It was signed on June 26, 1945, and entered into force on October 24, now United Nations Day."},
     {t:"June 26, 1945", why:"That is when it was signed in San Francisco. It entered into force once enough states had ratified it."},
     {t:"1920", why:"1920 is when the League of Nations, the UN’s predecessor, was founded."},
     {t:"December 10, 1948", why:"That is the day, three years later, when the General Assembly adopted the Universal Declaration of Human Rights."}
   ]},
   {id:"e2u23-q02", lesson:"e2u23-l6", level:2, q:"A draft Security Council resolution gets 8 votes in favor, none against and 7 abstentions, including all five permanent members. What happens?", options:[
     {t:"It fails, because it has fewer than nine yes votes", ok:true, why:"Correct. A decision needs nine yes votes and no permanent “no”. There is no veto here, but 8 yes votes are not enough."},
     {t:"It passes, because no permanent member voted no", why:"There is no veto, but the nine yes votes are also needed. With 8, it fails."},
     {t:"It fails, because five permanent abstentions count as five vetoes", why:"By long practice an abstention is not a veto. It fails only because it has 8 yes votes, not 9."},
     {t:"It passes, because more members voted yes than no", why:"The Council doesn’t use a simple majority of those voting. Article 27 requires nine yes votes."}
   ]},
   {id:"e2u23-q03", lesson:"e2u23-l1", level:1, q:"Which UN organ includes all 193 members, each with one vote?", options:[
     {t:"The General Assembly", ok:true, why:"Correct. Every member, large or small, has one vote there."},
     {t:"The Security Council", why:"The Council has only 15 members."},
     {t:"The Economic and Social Council", why:"ECOSOC has 54 members elected by the Assembly."},
     {t:"The Secretariat", why:"The Secretariat is the UN’s staff, not a body of member states."}
   ]},
   {id:"e2u23-q04", lesson:"e2u23-l1", level:2, q:"Kenji reads a headline: “UN demands ceasefire”. The article says the General Assembly passed the resolution by a large majority. What is the most accurate reading?", options:[
     {t:"A recommendation with political weight, not a legal order", ok:true, why:"Correct. It doesn’t legally bind the states involved. On peace and security, Assembly resolutions are recommendations; only the Security Council can bind all members."},
     {t:"The states involved are legally required to stop fighting immediately", why:"That would need a binding Security Council decision. The Assembly recommends."},
     {t:"UN troops will now enforce the ceasefire", why:"The Assembly cannot order enforcement, and the UN has no standing army of its own."},
     {t:"The resolution is meaningless because the Assembly has no power at all", why:"Assembly resolutions can matter a great deal politically. Sometimes they matter legally too, as evidence of states’ views."}
   ]},
   {id:"e2u23-q05", lesson:"e2u23-l6", level:3, q:"Which explanation for giving the five permanent members a veto fits the history of the UN’s founding best?", options:[
     {t:"The great powers would only join if it couldn’t act against them", ok:true, why:"Correct. The great powers of 1945 wanted protection for their vital interests, and the League had failed partly because major powers stayed out or left. The veto was a bargain to keep the strongest states inside, a point realists stress."},
     {t:"The five were the only states that had paid their UN dues in full", why:"Budget payments have nothing to do with the veto; assessments don’t buy votes."},
     {t:"The five were chosen by a vote of all the world’s peoples", why:"There was no such vote; the five were the main Allied powers of the Second World War."},
     {t:"The veto was added in 1965 when the Council was enlarged", why:"The veto was in the Charter from 1945; the 1965 change only added elected seats."}
   ]},
   {id:"e2u23-q06", lesson:"e2u23-l1", level:1, q:"What happened to the Trusteeship Council?", options:[
     {t:"It suspended work in 1994, its job done", ok:true, why:"Correct. Palau, the last trust territory, became independent in 1994. Its job of supervising territories on the way to self-rule was finished."},
     {t:"It became the Human Rights Council", why:"The Human Rights Council replaced the Commission on Human Rights in 2006."},
     {t:"It merged with the Security Council in 1965", why:"The 1965 change enlarged the Security Council; it didn’t merge any organs."},
     {t:"It still governs about a dozen territories", why:"No trust territories remain."}
   ]},
   {id:"e2u23-q07", lesson:"e2u23-l1", level:1, q:"Which statement about the UN’s specialized agencies, such as WHO and the ILO, is accurate?", options:[
     {t:"They are separate bodies linked to the UN by agreements", ok:true, why:"Correct. They have their own members, budgets and governing bodies. That is what makes them “specialized agencies” rather than parts of the Secretariat."},
     {t:"They are departments of the Security Council", why:"They are independent organizations, not parts of the Council."},
     {t:"All of them were created after 1945", why:"Some are older: the ITU dates from 1865, the UPU from 1874 and the ILO from 1919."},
     {t:"They can impose binding sanctions on states that break rules", why:"Binding sanctions on peace and security come from the Security Council."}
   ]},
   {id:"e2u23-q08", lesson:"e2u23-l6", level:3, q:"Fatima argues that adding new permanent seats to the Security Council will be very hard. Which fact supports her argument most directly?", options:[
     {t:"Amendments need ratification by all five permanent members", ok:true, why:"Correct. A Charter amendment must be ratified by two-thirds of members, including all five. Under Article 108 each of the five can block any amendment, including one that changes the Council."},
     {t:"The General Assembly has 193 members", why:"Size alone doesn’t explain the difficulty; the ratification rule does."},
     {t:"The Secretary-General is appointed for five-year terms", why:"The Secretary-General’s term has nothing to do with Charter amendments."},
     {t:"The UN’s regular budget is shared by a scale of assessments", why:"Budget rules don’t govern Council reform."}
   ]},
   {id:"e2u23-q09", lesson:"e2u23-l6", level:2, q:"Sione’s country pays the minimum share of the UN regular budget, 0.001%. What does that mean for its voice in the General Assembly?", options:[
     {t:"It still has one vote, exactly like the country paying 22%", ok:true, why:"Correct. Sovereign equality means one state, one vote, whatever a member pays."},
     {t:"Its vote counts for 0.001% of a full vote", why:"Votes aren’t weighted by payments in the Assembly. (They are at the IMF, which is a different organization.)"},
     {t:"It cannot vote until it pays more", why:"Paying the assessed share keeps full voting rights; only serious arrears can suspend an Assembly vote (Article 19)."},
     {t:"It can only vote on budget questions", why:"Every member votes on every Assembly question."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"e2u23-q10", lesson:"e2u23-l2", level:1, q:"Which feature makes a regional organization supranational?", options:[
     {t:"Institutions above the states that can make binding rules", ok:true, why:"Correct. These institutions make or enforce rules binding on members. Pooling sovereignty in shared institutions is what “supranational” means."},
     {t:"Annual summits where leaders issue joint statements and plans", why:"Summits keep decisions with governments: an intergovernmental feature."},
     {t:"Decisions taken only by consensus", why:"Consensus gives each member a veto, the opposite of supranational design."},
     {t:"A secretariat that organizes meetings", why:"Almost every organization has one. A secretariat that makes no rules is not above the states."}
   ]},
   {id:"e2u23-q11", lesson:"e2u23-l7", level:1, q:"How was ASEAN founded?", options:[
     {t:"By the Bangkok Declaration of 1967, signed by five states", ok:true, why:"Correct: August 8, 1967, signed by Indonesia, Malaysia, the Philippines, Singapore and Thailand."},
     {t:"By a treaty of all ten Southeast Asian states, signed in 1999", why:"1999 is when ASEAN reached ten members, with Cambodia joining."},
     {t:"By the UN Security Council in 1945", why:"ASEAN was created by its member states, not by the UN."},
     {t:"As part of the European Union’s expansion", why:"ASEAN is a separate Southeast Asian organization with no link to the EU’s membership."}
   ]},
   {id:"e2u23-q12", lesson:"e2u23-l2", level:2, q:"Four countries agree to remove tariffs on each other’s goods and to charge the same tariff on all goods from outside. What have they created?", options:[
     {t:"A customs union", ok:true, why:"Correct. Free internal trade plus a common external tariff is a customs union."},
     {t:"A free trade area", why:"In a free trade area each member keeps its own outside tariffs."},
     {t:"A monetary union", why:"Nothing here involves a shared currency."},
     {t:"A military alliance", why:"Trade rules don’t create mutual defense commitments."}
   ]},
   {id:"e2u23-q13", lesson:"e2u23-l7", level:1, q:"What is distinctive about Article 4(h) of the African Union’s Constitutive Act?", options:[
     {t:"It lets the Union intervene in a member over mass atrocities", ok:true, why:"Correct. The grounds are war crimes, genocide and crimes against humanity. Adopted in 2000, it marked a move from non-interference toward non-indifference."},
     {t:"It creates a single African currency", why:"There is no single AU currency."},
     {t:"It bans members from ever suspending another member government", why:"In fact the AU suspends governments that take power unconstitutionally."},
     {t:"It makes the AU part of the United Nations", why:"The AU is a separate regional organization."}
   ]},
   {id:"e2u23-q14", lesson:"e2u23-l2", level:3, q:"A scholar argues: “Once European countries shared rules on coal and steel, they found they also needed shared rules on transport, competition and money.” Which theory is this?", options:[
     {t:"Neofunctionalism: cooperation spills over from one sector to the next", ok:true, why:"Correct. Spillover is the core idea of Ernst Haas’s neofunctionalism."},
     {t:"Intergovernmentalism: governments only pool power when it serves national interests", why:"Intergovernmentalists stress governments’ choices, not automatic spillover."},
     {t:"Realism: European states united only to balance a rival power", why:"That is a power-based explanation. The scholar describes cooperation in one area creating pressure in the next: spillover."},
     {t:"Supranationalism: institutions stand above the states", why:"Supranationalism describes a design, not a theory of why integration happened."}
   ]},
   {id:"e2u23-q15", lesson:"e2u23-l7", level:3, q:"Priya writes: “ASEAN is a failure because it still has no parliament or court like the EU.” What is the strongest criticism of her argument?", options:[
     {t:"It judges ASEAN by an EU yardstick it never chose", ok:true, why:"Correct. ASEAN’s members deliberately chose a consensus design for their own reasons. Regional organizations should be judged against their own aims; treating the EU as the model is a Eurocentric assumption."},
     {t:"ASEAN does have a directly elected parliament", why:"It doesn’t. The problem with the argument is its yardstick, not its facts."},
     {t:"The EU has no court either", why:"The EU has the Court of Justice of the EU."},
     {t:"ASEAN’s secretariat already makes binding laws for members", why:"ASEAN’s secretariat organizes meetings and makes no binding laws. The problem with the argument is its yardstick."}
   ]},
   {id:"e2u23-q16", lesson:"e2u23-l7", level:1, q:"What does the Pacific Islands Forum’s 2018 Boe Declaration call the single greatest threat to the region?", options:[
     {t:"Climate change", ok:true, why:"Correct. For low-lying island states, rising seas and stronger storms threaten livelihoods and security."},
     {t:"Trade tariffs", why:"Trade matters, but the Boe Declaration names climate change as the greatest threat."},
     {t:"Cyber attacks", why:"Cybersecurity is mentioned in regional security work. But climate change is named as the greatest threat."},
     {t:"Piracy", why:"Not the threat the declaration singles out."}
   ]},
   {id:"e2u23-q17", lesson:"e2u23-l7", level:1, q:"Which description of Mercosur is accurate?", options:[
     {t:"A South American customs union founded in 1991", ok:true, why:"Correct. It was founded by the Treaty of Asunción. Argentina, Brazil, Paraguay and Uruguay founded it; Bolivia joined as a full member in 2024."},
     {t:"A military alliance formed during the Cold War", why:"Mercosur is a trade bloc founded after the Cold War."},
     {t:"A currency union using one South American currency", why:"Mercosur members keep their own currencies."},
     {t:"The trade arm of the Organization of American States", why:"Mercosur is a separate organization."}
   ]},
   {id:"e2u23-q18", lesson:"e2u23-l7", level:2, q:"Tomás is updating an old textbook that says “ASEAN has ten members”. What should the update say?", options:[
     {t:"ASEAN has eleven members since Timor-Leste joined in October 2025", ok:true, why:"Correct. Timor-Leste was admitted as the eleventh member at the October 2025 summit."},
     {t:"ASEAN has five members, its founders", why:"ASEAN grew from five founders to ten by 1999, then eleven."},
     {t:"ASEAN has 27 members", why:"27 is the EU’s membership."},
     {t:"ASEAN has 55 members", why:"55 is the African Union’s membership."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"e2u23-q19", lesson:"e2u23-l3", level:1, q:"What two elements does customary international law require?", options:[
     {t:"General state practice and opinio juris", ok:true, why:"Correct. Opinio juris is the belief that the practice is legally required. Without the belief in legal obligation, a practice is only courtesy."},
     {t:"A signed treaty and a Security Council vote", why:"Custom is unwritten and needs neither."},
     {t:"An ICJ judgment and a General Assembly resolution", why:"These can be evidence of custom, but custom comes from practice plus opinio juris."},
     {t:"Ratification by all five permanent members", why:"Ratification belongs to treaties, not custom."}
   ]},
   {id:"e2u23-q20", lesson:"e2u23-l3", level:2, q:"Country M ratified a treaty ten years ago. A new government says: “We never agreed to this treaty, so we aren’t bound by it.” What is the most accurate response?", options:[
     {t:"M is still bound; to leave, it must withdraw under the treaty’s own rules", ok:true, why:"Correct. The state, not the government of the day, consented by ratifying. Treaties must be kept in good faith (pacta sunt servanda), and leaving needs a lawful withdrawal."},
     {t:"M is right: a new government may ignore its predecessors’ treaties", why:"Treaties bind the state. A change of government doesn’t cancel its obligations."},
     {t:"M is bound only if the ICJ orders it to be", why:"Ratification already binds M. The ICJ applies the law; it doesn’t make treaties binding."},
     {t:"M is bound forever and can never leave", why:"Many treaties allow withdrawal under their own rules. Until M withdraws lawfully, though, it is bound."}
   ]},
   {id:"e2u23-q21", lesson:"e2u23-l3", level:1, q:"Which of these is a jus cogens norm that no treaty can override?", options:[
     {t:"The ban on torture", ok:true, why:"Correct. It is among the peremptory norms widely recognized, with the bans on genocide, slavery and aggression."},
     {t:"The rule that states pay UN dues on time", why:"That is an ordinary Charter obligation, not a peremptory norm."},
     {t:"A trade agreement’s tariff schedule", why:"Treaty tariff rules can be changed by agreement; jus cogens cannot."},
     {t:"The custom of saluting foreign ships", why:"That is a courtesy, not even a legal rule."}
   ]},
   {id:"e2u23-q22", lesson:"e2u23-l8", level:1, q:"Who can be a party to a contentious case at the International Court of Justice?", options:[
     {t:"Only states", ok:true, why:"Correct. Individuals, companies and NGOs can’t bring or face cases there."},
     {t:"Any individual whose rights were violated", why:"Individuals go to regional human rights courts or UN treaty bodies, not the ICJ."},
     {t:"Individuals accused of war crimes", why:"They are tried by the ICC, special tribunals or national courts."},
     {t:"Multinational companies", why:"Companies can’t be parties at the ICJ; their home state might bring a claim on their behalf."}
   ]},
   {id:"e2u23-q23", lesson:"e2u23-l8", level:3, q:"A militia leader from a Rome Statute state party is accused of war crimes. Her own country’s courts have opened a genuine, well-run prosecution. What does this mean for the ICC?", options:[
     {t:"The ICC should not take the case, because of complementarity", ok:true, why:"Correct. The ICC is a court of last resort and steps back when national courts genuinely act."},
     {t:"The ICC must take over, because international courts always come first", why:"It’s the reverse: national courts have the first responsibility."},
     {t:"The ICJ will try her instead", why:"The ICJ hears cases between states, not criminal cases against people."},
     {t:"Nobody can try her, because she is a national of a state party", why:"Being from a state party is what gives the ICC potential jurisdiction; here the national court is acting."}
   ]},
   {id:"e2u23-q24", lesson:"e2u23-l3", level:2, q:"The Paris climate agreement was adopted in December 2015 but entered into force only on November 4, 2016. Why the gap?", options:[
     {t:"Enough parties, covering enough global emissions, had to ratify or join first", ok:true, why:"Correct. It needed at least 55 parties covering at least 55% of global emissions. Many treaties set a threshold before they enter into force."},
     {t:"The Security Council had to approve it first, as it must for every major treaty on climate", why:"Treaties don’t need Council approval to enter into force."},
     {t:"All UN members had to ratify it first", why:"The threshold was 55 parties and 55% of emissions, not every member."},
     {t:"The ICJ had to declare it valid", why:"Courts don’t approve treaties before they enter into force."}
   ]},
   {id:"e2u23-q25", lesson:"e2u23-l8", level:2, q:"Which statement best expresses a realist view of international law?", options:[
     {t:"States follow it when it suits them; the powerful break it", ok:true, why:"Correct. Powerful states break it when vital interests are at stake. Realists see law as reflecting the distribution of power."},
     {t:"Legal rules reduce uncertainty, so states have good reasons to keep them", why:"That is the liberal institutionalist view."},
     {t:"Legal norms shape what states see as legitimate and who they think they are", why:"That is a constructivist view."},
     {t:"International law grew out of colonial encounters and is applied selectively", why:"That is the TWAIL and postcolonial critique."}
   ]},
   {id:"e2u23-q26", lesson:"e2u23-l8", level:2, q:"After State B harasses State A’s diplomats, State A restricts B’s diplomats in the same way until the harassment stops. Which mechanism of compliance is this?", options:[
     {t:"Reciprocity", ok:true, why:"Correct. Each state treats the other as it is treated, which gives both a reason to keep the rules."},
     {t:"Jus cogens", why:"Jus cogens is a category of fundamental norms, not a way of enforcing them."},
     {t:"Complementarity", why:"Complementarity governs when the ICC acts."},
     {t:"An advisory opinion", why:"Advisory opinions come from the ICJ, at the request of UN bodies."}
   ]},
   {id:"e2u23-q27", lesson:"e2u23-l8", level:3, q:"Which claim would a scholar in the Third World Approaches to International Law (TWAIL) movement most likely make?", options:[
     {t:"International law took shape under colonialism", ok:true, why:"Correct. It is often enforced selectively, though newer states have also used it to win rights. TWAIL scholars such as Antony Anghie study these colonial roots and the uses of law by formerly colonized states."},
     {t:"International law is a neutral science untouched by history", why:"TWAIL argues precisely the opposite."},
     {t:"Only great powers should make international law", why:"TWAIL criticizes great-power dominance of law-making."},
     {t:"Customary law has no role today", why:"TWAIL doesn’t claim custom is irrelevant; it examines whose practice formed it."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"e2u23-q28", lesson:"e2u23-l4", level:1, q:"Who adopted the Universal Declaration of Human Rights, and when?", options:[
     {t:"The General Assembly, in Paris, on December 10, 1948", ok:true, why:"Correct: the UN General Assembly adopted it with 48 votes in favor, none against, 8 abstentions."},
     {t:"The Security Council, in New York, in 1945", why:"1945 is the Charter; the Security Council didn’t adopt the UDHR."},
     {t:"The Council of Europe, in Strasbourg, in November 1950", why:"In 1950 the Council of Europe adopted the European Convention on Human Rights."},
     {t:"The International Court of Justice, in 1966", why:"1966 is when the two Covenants were adopted; courts don’t adopt declarations."}
   ]},
   {id:"e2u23-q29", lesson:"e2u23-l4", level:1, q:"What is the legal status of the Universal Declaration of Human Rights?", options:[
     {t:"A declaration, not a treaty", ok:true, why:"Correct. Binding obligations come from later treaties and, for some rights, customary law. Its ideas were made binding in the Covenants and other treaties."},
     {t:"A treaty ratified by every state", why:"It was never a treaty open to ratification."},
     {t:"A Security Council resolution binding all members", why:"It was adopted by the General Assembly."},
     {t:"A judgment of the ICJ", why:"The ICJ didn’t create it."}
   ]},
   {id:"e2u23-q30", lesson:"e2u23-l4", level:1, q:"Which process reviews the human rights record of every UN member state?", options:[
     {t:"The Universal Periodic Review of the Human Rights Council", ok:true, why:"Correct. Every member is reviewed by other states every few years."},
     {t:"The Security Council’s annual human rights vote", why:"There is no such vote."},
     {t:"The ICC’s annual audit of states", why:"The ICC tries individuals; it doesn’t review states’ records."},
     {t:"The World Bank’s country reports", why:"The World Bank reports on development, not a review of human rights records."}
   ]},
   {id:"e2u23-q31", lesson:"e2u23-l4", level:3, q:"Which statement describes the 1993 debate about universal human rights fairly?", options:[
     {t:"Bangkok stressed context and Vienna universality; both have support", ok:true, why:"Correct. The Bangkok Declaration stressed regional differences and non-interference. The Vienna Declaration called all rights universal, indivisible and interdependent. Scholars from many regions argue both sides. This answer presents both positions and who held them, without taking sides."},
     {t:"Asian states rejected human rights entirely in 1993", why:"This goes too far. The Bangkok Declaration accepted universal rights, but stressed local context."},
     {t:"The Vienna conference proved that human rights are only a Western idea", why:"The conference said rights are universal. The claim also ignores the many drafters from outside the West."},
     {t:"The debate ended in 1993 and nobody discusses it now", why:"It remains an active discussion in scholarship and diplomacy."}
   ]},
   {id:"e2u23-q32", lesson:"e2u23-l9", level:1, q:"Which four crimes does the responsibility to protect cover?", options:[
     {t:"Genocide, war crimes, ethnic cleansing and crimes against humanity", ok:true, why:"Correct, as set out in paragraphs 138–139 of the 2005 World Summit Outcome."},
     {t:"Genocide, terrorism, corruption and piracy", why:"R2P is limited to mass-atrocity crimes. Terrorism, corruption and piracy aren’t among them."},
     {t:"Any human rights violation", why:"R2P was deliberately limited to four crimes."},
     {t:"Aggression, drug trafficking, cybercrime and large-scale financial fraud", why:"None of these is part of R2P’s scope."}
   ]},
   {id:"e2u23-q33", lesson:"e2u23-l9", level:2, q:"A government ignores repeated warnings while its forces attack villages. The Security Council sends a mediator and threatens targeted sanctions on the leaders responsible. Under R2P, which pillar is this?", options:[
     {t:"Pillar three, using peaceful tools first", ok:true, why:"Correct. The state is clearly failing, so this is a collective response through the UN. Pillar three starts with diplomacy and sanctions; force is a last resort."},
     {t:"Pillar two: helping a state that asked for help", why:"Pillar two is help a state wants. This government ignored warnings and is itself the threat."},
     {t:"Pillar one: the state protecting its own people", why:"Pillar one is the state’s own duty. Here the state’s forces are attacking villages."},
     {t:"It isn’t R2P, because no force is used", why:"Most R2P action is not military. Mediation and sanctions are part of pillar three."}
   ]},
   {id:"e2u23-q34", lesson:"e2u23-l9", level:3, q:"Why is Libya in 2011 a turning point in debates about R2P?", options:[
     {t:"Critics said a civilian-protection mandate became regime change", ok:true, why:"Correct. The Council authorized measures to protect civilians, but critics argued the operation went on to change the regime, which made several states wary of later R2P mandates. Resolution 1973 passed with five abstentions, and the debate about how it was carried out still shapes R2P discussions."},
     {t:"It was the first time R2P was used without any Security Council vote", why:"Resolution 1973 was a Council decision."},
     {t:"All five permanent members voted against it", why:"No permanent member voted against; China and Russia abstained."},
     {t:"It ended all debate about R2P", why:"It intensified the debate."}
   ]},
   {id:"e2u23-q35", lesson:"e2u23-l4", level:1, q:"Which region has no region-wide human rights court?", options:[
     {t:"Asia and the Pacific", ok:true, why:"Correct. ASEAN has a declaration and a commission, but there is no region-wide court in Asia or the Pacific."},
     {t:"Europe", why:"Europe has the European Court of Human Rights in Strasbourg."},
     {t:"The Americas", why:"The Americas have the Inter-American Court in San José."},
     {t:"Africa", why:"Africa has the African Court on Human and Peoples’ Rights in Arusha."}
   ]},
   {id:"e2u23-q36", lesson:"e2u23-l9", level:3, q:"Mei reads a blog claiming “NATO used the responsibility to protect to justify bombing Kosovo in 1999.” What is wrong with this?", options:[
     {t:"R2P did not exist yet; it was endorsed in 2005", ok:true, why:"Correct. The commission’s report came in 2001 and leaders endorsed R2P in 2005; the Kosovo debate helped inspire it. The controversy over action without Council authorization was one reason the R2P idea was developed."},
     {t:"Nothing: R2P was agreed in 1945", why:"R2P dates from 2001–2005, not the Charter."},
     {t:"Kosovo was authorized by the Security Council under R2P", why:"There was no Council authorization, which is why the action was so debated."},
     {t:"NATO is part of the UN, so it didn’t need justification", why:"NATO is a separate alliance, and any use of force needs a legal basis."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"e2u23-q37", lesson:"e2u23-l5", level:1, q:"What does comparative advantage depend on?", options:[
     {t:"Which producer has the lower opportunity cost", ok:true, why:"Correct. Even a less productive country can have a comparative advantage."},
     {t:"Which producer makes more of the good per worker", why:"That is absolute advantage."},
     {t:"Which country pays lower wages", why:"Wages affect costs, but comparative advantage depends on opportunity cost: what each country gives up to make the good."},
     {t:"Which country has more WTO votes", why:"WTO decisions are by consensus; votes don’t define comparative advantage."}
   ]},
   {id:"e2u23-q38", lesson:"e2u23-l5", level:2, q:"Amara’s store paid US$30 in tariff on an imported bicycle valued at US$200. What was the tariff rate? (Invented figures.)", options:[
     {t:"15%", ok:true, why:"Correct: 30 ÷ 200 = 0.15, and 0.15 × 100 = 15%."},
     {t:"30%", why:"30 is the tariff in dollars, not the rate. Divide it by the value: 30 ÷ 200."},
     {t:"6.7%", why:"That divides 200 by 30 and then by 100. The rate is tariff ÷ value: 30 ÷ 200 = 15%."},
     {t:"0.15%", why:"0.15 is the decimal. Multiply by 100 to get the percentage: 15%."}
   ]},
   {id:"e2u23-q39", lesson:"e2u23-l5", level:1, q:"When did the World Trade Organization begin, and what did it grow out of?", options:[
     {t:"1995, growing out of the GATT", ok:true, why:"Correct. It began on January 1, 1995, growing out of the GATT of 1947. The Uruguay Round of GATT talks created the WTO."},
     {t:"1944, at the Bretton Woods conference", why:"Bretton Woods created the IMF and the World Bank."},
     {t:"1957, with the Treaties of Rome", why:"The Treaties of Rome created the European Economic Community."},
     {t:"2015, with the SDGs", why:"The SDGs are development goals, not the WTO."}
   ]},
   {id:"e2u23-q40", lesson:"e2u23-l11", level:3, q:"An economist argues: “The prices of coffee and copper tend to fall over time compared with the prices of machines. So countries that export raw materials keep falling behind.” Which perspective, and whose idea, is this?", options:[
     {t:"Structuralism: the Prebisch–Singer argument from 1950", ok:true, why:"Correct. Raúl Prebisch and Hans Singer argued that the terms of trade move against raw-material exporters."},
     {t:"Liberalism: Ricardo’s comparative advantage", why:"Ricardo argued that both sides gain from specialization. This argument says that specializing in raw materials is a trap."},
     {t:"Mercantilism: Alexander Hamilton’s report on manufactures", why:"Hamilton argued for protecting infant industry. But the terms-of-trade argument is Prebisch and Singer’s."},
     {t:"Neofunctionalism: Ernst Haas", why:"Haas studied European integration, not commodity prices."}
   ]},
   {id:"e2u23-q41", lesson:"e2u23-l10", level:1, q:"Which institutions were created at the Bretton Woods conference in 1944?", options:[
     {t:"The International Monetary Fund and the World Bank", ok:true, why:"Correct. They are still called the Bretton Woods institutions."},
     {t:"The UN and the Security Council", why:"The UN was founded by the Charter in 1945."},
     {t:"The WTO and UNCTAD", why:"UNCTAD began in 1964 and the WTO in 1995."},
     {t:"The European Union and the euro", why:"These came much later, from European treaties."}
   ]},
   {id:"e2u23-q42", lesson:"e2u23-l10", level:2, q:"A country’s currency is collapsing and it can’t pay for essential imports. It asks for a short-term loan and is told the loan comes with policy conditions. Which institution is it most likely dealing with?", options:[
     {t:"The International Monetary Fund", ok:true, why:"Correct. Balance-of-payments crises are the IMF’s core lending role, and its loans carry conditionality."},
     {t:"The World Trade Organization", why:"The WTO sets trade rules; it doesn’t lend money."},
     {t:"The International Court of Justice", why:"The ICJ settles legal disputes; it has no money to lend."},
     {t:"The Human Rights Council", why:"The Council deals with human rights, not loans."}
   ]},
   {id:"e2u23-q43", lesson:"e2u23-l12", level:1, q:"Which statement about the Sustainable Development Goals is accurate?", options:[
     {t:"There are 17 goals for every country", ok:true, why:"Correct. The 17 goals have 169 targets for 2030. They were adopted by all UN members on September 25, 2015."},
     {t:"There are 8 goals, for poor countries only", why:"That describes the Millennium Development Goals (2000–2015)."},
     {t:"They are a binding treaty enforced by the ICJ", why:"The SDGs are a political commitment adopted by the General Assembly, not a treaty."},
     {t:"They were achieved in 2015", why:"2015 is when they were adopted; their deadline is 2030."}
   ]},
   {id:"e2u23-q44", lesson:"e2u23-l12", level:2, q:"Invented figures: a donor country’s gross national income is US$500 billion and it gives US$2 billion in official aid. What share of GNI is that, compared with the UN’s 0.7% target?", options:[
     {t:"0.4%, below the 0.7% target", ok:true, why:"Correct: 2 ÷ 500 = 0.004 = 0.4%."},
     {t:"4%, well above the target", why:"2 ÷ 500 is 0.004, which is 0.4%, not 4%."},
     {t:"0.04%, far below the target", why:"That is ten times too small: 0.004 × 100 = 0.4%."},
     {t:"2.5%, above the target", why:"The share is aid ÷ GNI: 2 ÷ 500 = 0.004, which is 0.4%, not 2.5%."}
   ]},
   {id:"e2u23-q45", lesson:"e2u23-l12", level:3, q:"The OECD reports that aid fell by 23.1% “in real terms” in 2025 (preliminary data). What does “in real terms” mean, and why does “preliminary” matter?", options:[
     {t:"It is adjusted for prices, and preliminary figures may change", ok:true, why:"Correct. The figure is adjusted for price changes and exchange rates. Real terms compare like with like over time; preliminary data are first estimates."},
     {t:"It counts only aid that really arrived, and preliminary means final", why:"“Real terms” is about adjusting for prices, and preliminary means not final."},
     {t:"It is the figure in US dollars of the day, with no adjustment", why:"That would be “nominal” or “current” terms."},
     {t:"It includes private charity, and preliminary means estimated by journalists", why:"ODA is government aid, and preliminary figures come from the OECD itself."}
   ]},
   /* ---- Added in the December 2026 redo ---- */
   {id:"e2u23-q46", lesson:"e2u23-l1", level:2, q:"Lucía reads that the General Assembly adopted a resolution “by consensus”. What does that mean?", options:[
     {t:"It was adopted without a vote, because no member asked for one", ok:true, why:"Correct. Many Assembly resolutions pass by consensus: no state objects strongly enough to call a vote."},
     {t:"Every member voted yes in a recorded vote", why:"A unanimous recorded vote is different. Consensus means no vote was taken."},
     {t:"It now binds every member as law", why:"Consensus is about how it was adopted. Most Assembly resolutions are still only recommendations."},
     {t:"The Security Council approved it first", why:"Assembly resolutions don’t need Council approval."}
   ]},
   {id:"e2u23-q47", lesson:"e2u23-l6", level:1, q:"Which chapter of the UN Charter lets the Security Council order sanctions and authorize force?", options:[
     {t:"Chapter VII", ok:true, why:"Correct. Chapter VII covers threats to the peace (Article 39), measures without force such as sanctions (Article 41) and force (Article 42)."},
     {t:"Chapter VI", why:"Chapter VI is about peaceful settlement: talks, mediation and investigation."},
     {t:"Chapter VIII", why:"Chapter VIII is about regional arrangements."},
     {t:"Article 2.7", why:"Article 2.7 says the UN must not interfere in a state’s own business. It names Chapter VII as the exception."}
   ]},
   {id:"e2u23-q48", lesson:"e2u23-l6", level:3, q:"Hana says: “Permanent members cast only a few vetoes a year now, so the veto hardly matters.” What is the strongest reply?", options:[
     {t:"The threat of a veto often stops drafts from reaching a vote at all", ok:true, why:"Correct. This is sometimes called the “hidden veto”. Counting vetoes cast understates their effect."},
     {t:"The veto was abolished in 2022", why:"It wasn’t. Since 2022 the General Assembly meets to debate each veto, but the veto itself remains."},
     {t:"Elected members also have a veto, so there are more than it seems", why:"Only the five permanent members have a veto."},
     {t:"Vetoes are recorded only in secret", why:"Vetoes are cast in public votes. The point is that threats can stop drafts before any vote."}
   ]},
   {id:"e2u23-q49", lesson:"e2u23-l2", level:1, q:"What does it mean when members of an organization “pool sovereignty”?", options:[
     {t:"They share some decisions they used to make alone", ok:true, why:"Correct. Shared institutions take some decisions that members once made on their own."},
     {t:"They give up being states", why:"Members remain sovereign states; they share some decisions, not their statehood."},
     {t:"They merge their armies into one", why:"Pooling usually covers rules and policies, such as trade. Armies usually stay national."},
     {t:"They decide everything by consensus", why:"Consensus lets each government block a decision. That keeps power at home, so it isn’t pooling."}
   ]},
   {id:"e2u23-q50", lesson:"e2u23-l2", level:2, q:"Dmitri’s country moves from a free trade area into a customs union with its neighbors. What can it no longer do on its own?", options:[
     {t:"Set its own tariffs on goods from outside the union", ok:true, why:"Correct. A customs union has one common outside tariff, so members also negotiate with outsiders together."},
     {t:"Trade with its neighbors without tariffs", why:"It can still do that: tariff-free trade inside is kept from the free trade area."},
     {t:"Keep its own currency", why:"A shared currency comes with a monetary union, two steps higher."},
     {t:"Hold its own elections", why:"Trade agreements don’t affect national elections."}
   ]},
   {id:"e2u23-q51", lesson:"e2u23-l2", level:1, q:"How did the path to today’s European Union begin?", options:[
     {t:"With a 1950 plan to pool French and German coal and steel", ok:true, why:"Correct. The plan put them under a shared authority. The Schuman Declaration led to the European Coal and Steel Community of six states in 1951."},
     {t:"With the euro in 1999", why:"The euro came almost 50 years later."},
     {t:"With the Maastricht Treaty in 1992", why:"Maastricht created the EU’s current form, but the path began in 1950–1951."},
     {t:"With a UN Security Council resolution on Europe’s future in 1945", why:"European integration was created by European states’ own treaties."}
   ]},
   {id:"e2u23-q52", lesson:"e2u23-l3", level:2, q:"A treaty says it will enter into force after 30 ratifications. So far 45 states have signed it and 29 have ratified it. Is it in force?", options:[
     {t:"No: it needs 30 ratifications, and signatures don’t count toward that", ok:true, why:"Correct. Entry into force depends on the treaty’s own threshold, here 30 ratifications."},
     {t:"Yes: 45 signatures are more than 30", why:"Signing usually shows intent only. The threshold counts ratifications."},
     {t:"Yes, for the 29 states that ratified it", why:"Until the threshold is reached, the treaty isn’t in force for anyone."},
     {t:"Only if the General Assembly approves it", why:"Entry into force follows the treaty’s own rules, not an Assembly vote."}
   ]},
   {id:"e2u23-q53", lesson:"e2u23-l3", level:1, q:"What does the rule *pacta sunt servanda* say?", options:[
     {t:"Treaties must be kept in good faith", ok:true, why:"Correct. It is Latin for “agreements must be kept”, and the Vienna Convention on the Law of Treaties writes it down."},
     {t:"Treaties bind every state in the world", why:"Treaties bind only their parties."},
     {t:"Custom always comes before treaties", why:"The rule is about keeping treaties, not about ranking sources."},
     {t:"Treaties can be broken if a new government disagrees", why:"That is exactly what the rule forbids."}
   ]},
   {id:"e2u23-q54", lesson:"e2u23-l8", level:2, q:"State A breaks a trade promise it made to State B. B then suspends a similar benefit it owed to A, and says it will restore it once A complies. What is B using?", options:[
     {t:"A countermeasure", ok:true, why:"Correct. A countermeasure is a step a wronged state takes to push the wrongdoer to comply, in proportion and reversible."},
     {t:"Complementarity", why:"Complementarity is about when the ICC acts, not about states answering each other."},
     {t:"An advisory opinion", why:"Advisory opinions come from the ICJ at the request of UN bodies."},
     {t:"Jus cogens", why:"Jus cogens is a category of basic norms, not a way of answering a breach."}
   ]},
   {id:"e2u23-q55", lesson:"e2u23-l4", level:1, q:"With the Universal Declaration, which two treaties make up the “International Bill of Human Rights”?", options:[
     {t:"The two 1966 Covenants: on civil and political rights, and on economic, social and cultural rights", ok:true, why:"Correct. They were adopted in 1966 and entered into force in 1976."},
     {t:"The UN Charter and the Rome Statute", why:"The Charter founded the UN and the Rome Statute the ICC. Neither is part of the Bill."},
     {t:"The European Convention and the African Charter", why:"Those are regional treaties, not the UN’s International Bill."},
     {t:"The Convention on the Rights of the Child and the Vienna Convention", why:"The CRC is a core treaty, but not one of the two Covenants. The Vienna Convention is about treaties in general."}
   ]},
   {id:"e2u23-q56", lesson:"e2u23-l9", level:1, q:"The 2001 commission proposed the responsibility to protect. Which older idea did it build on?", options:[
     {t:"Sovereignty as responsibility: a state has a duty to protect its people", ok:true, why:"Correct. Francis Deng and colleagues developed this idea, and the commission built R2P on it."},
     {t:"Sovereignty as absolute: no outsider may ever comment", why:"That is the view R2P tried to move beyond."},
     {t:"Comparative advantage", why:"That is a trade idea from David Ricardo."},
     {t:"Spillover from one sector to another", why:"That is neofunctionalism, a theory of regional integration."}
   ]},
   {id:"e2u23-q57", lesson:"e2u23-l9", level:2, q:"Why did NATO’s 1999 bombing over Kosovo cause such sharp debate?", options:[
     {t:"It used force to stop abuses without Security Council authorization", ok:true, why:"Correct. Supporters called it a necessary rescue; critics called it an illegal use of force. A commission called it “illegal but legitimate”."},
     {t:"It was authorized under R2P, which critics opposed", why:"R2P did not exist yet. It was endorsed in 2005."},
     {t:"The Security Council had voted for it unanimously", why:"There was no Council authorization, which is why it was debated."},
     {t:"It was carried out by the African Union", why:"It was a NATO operation."}
   ]},
   {id:"e2u23-q58", lesson:"e2u23-l5", level:1, q:"What does the WTO’s national treatment rule require?", options:[
     {t:"Once imported goods are inside a country, they are treated like local goods", ok:true, why:"Correct. For example, imports can’t face higher sales taxes than the same local goods."},
     {t:"Every member’s goods get the same tariff at the border", why:"That is most-favored-nation treatment."},
     {t:"Every country must make its own products", why:"That would be the opposite of trade rules. National treatment is about equal treatment inside."},
     {t:"Imports must be treated better than local goods", why:"Equal, not better, treatment is required."}
   ]},
   {id:"e2u23-q59", lesson:"e2u23-l5", level:3, q:"A union says a tariff on imported tires saved 1,000 jobs. An economist says the same tariff made tires more expensive for drivers and trucking firms. Which statement fits the lesson best?", options:[
     {t:"Both can be true: protection helps some groups and costs others", ok:true, why:"Correct. Gains for protected workers and costs for buyers can happen at once. That is why trade policy is political."},
     {t:"Only the union can be right, because jobs matter most", why:"The lesson doesn’t rank the groups. It shows that a tariff has winners and losers."},
     {t:"Only the economist can be right, because tariffs never save jobs", why:"Protection can save some jobs in the protected industry, at a cost to others."},
     {t:"Neither: tariffs have no effect on prices or jobs", why:"Tariffs usually raise prices for buyers and can shield producers."}
   ]},
   {id:"e2u23-q60", lesson:"e2u23-l5", level:2, q:"Why has the WTO’s Appellate Body been unable to hear new appeals since December 2019?", options:[
     {t:"The appointment of its members has been blocked", ok:true, why:"Correct. Without members, it can’t hear appeals. Some members use an interim appeal arrangement instead."},
     {t:"The WTO closed in 2019", why:"The WTO still exists, with 166 members at the time of writing."},
     {t:"The ICJ took over trade appeals", why:"The ICJ doesn’t hear WTO appeals."},
     {t:"Members voted to end all trade disputes", why:"Disputes continue. The problem is the blocked appointments."}
   ]},
   {id:"e2u23-q61", lesson:"e2u23-l10", level:1, q:"How were exchange rates set under the Bretton Woods system?", options:[
     {t:"Currencies were fixed to the US dollar, which could be exchanged for gold", ok:true, why:"Correct. The rate was US$35 an ounce. The system lasted until the US ended the gold link in 1971; by 1973 major currencies floated."},
     {t:"Markets set all exchange rates freely every day, just as they do for most currencies now", why:"That describes floating rates, after 1973."},
     {t:"Every country used one world currency", why:"There was no world currency; national currencies were fixed to the dollar."},
     {t:"The WTO set the rates each year", why:"The WTO began in 1995 and doesn’t set exchange rates."}
   ]},
   {id:"e2u23-q62", lesson:"e2u23-l10", level:2, q:"Tomás reads that a country is in a “balance-of-payments crisis”. What does that most likely mean?", options:[
     {t:"It is running short of foreign money to pay for imports and debts", ok:true, why:"Correct. This is the kind of crisis in which countries often turn to the IMF."},
     {t:"Its government budget has a small deficit", why:"A budget deficit is about the government’s own spending and taxes, not foreign money."},
     {t:"Its exports are growing faster than its imports", why:"That would bring in more foreign money, the opposite of a crisis."},
     {t:"It owes money to its own citizens", why:"The crisis is about money owed to, or needed from, the rest of the world."}
   ]},
   {id:"e2u23-q63", lesson:"e2u23-l10", level:3, q:"Mei says IMF votes are unfair: every country should have one vote, as in the UN General Assembly. Tomás says the countries that provide the money should have more say. Which statement describes this debate fairly?", options:[
     {t:"IMF votes follow contributions; some defend this, others want more say for the Global South", ok:true, why:"Correct. This states the rule and both positions without taking sides."},
     {t:"Mei is wrong, because the IMF already uses one state, one vote", why:"The IMF doesn’t. Voting power follows contributions."},
     {t:"Tomás is wrong, because contributions have nothing at all to do with how IMF votes are shared", why:"They do: voting power depends mainly on contributions."},
     {t:"The debate ended when the US gave up its votes", why:"The US still holds just over 16% of the votes."}
   ]},
   {id:"e2u23-q64", lesson:"e2u23-l10", level:2, q:"What was the “Washington Consensus”?", options:[
     {t:"John Williamson’s 1989 name for a list of pro-market policies", ok:true, why:"Correct. The name was later used for the whole loan package. It included budget discipline, privatization and opening markets."},
     {t:"An agreement among all UN members on aid levels, signed in Washington", why:"The 0.7% aid target comes from a 1970 vote in the General Assembly, not from this list."},
     {t:"The 1944 agreement that created the IMF", why:"That was the Bretton Woods conference."},
     {t:"A decision by the Security Council on debt", why:"The Security Council deals with peace and war, not lists of economic policies."}
   ]},
   {id:"e2u23-q65", lesson:"e2u23-l11", level:1, q:"What is infant-industry protection?", options:[
     {t:"Shielding a new industry from foreign competition until it can compete", ok:true, why:"Correct. Hamilton (1791) and List (1841) argued for it."},
     {t:"Rules that protect children working in factories", why:"Child labor rules matter, but “infant industry” means a young industry."},
     {t:"Aid given to the poorest countries", why:"That is official development assistance."},
     {t:"A WTO rule that bans all tariffs on new products", why:"No such rule exists; infant-industry protection usually uses tariffs."}
   ]},
   {id:"e2u23-q66", lesson:"e2u23-l11", level:1, q:"What did the 1974 New International Economic Order call for?", options:[
     {t:"Fairer rules for poorer countries on trade, raw materials, money and technology", ok:true, why:"Correct. Developing countries pushed this General Assembly declaration."},
     {t:"The end of the IMF and the World Bank", why:"It called for changing the rules, not for closing these institutions."},
     {t:"A single world currency", why:"That was not part of the declaration."},
     {t:"Free trade with no exceptions for developing countries", why:"It asked for better terms for developing countries, not the removal of special treatment."}
   ]},
   {id:"e2u23-q67", lesson:"e2u23-l11", level:2, q:"A country’s export prices rise by 10%, while the prices of what it imports stay the same. What happens to its terms of trade?", options:[
     {t:"They improve: its exports now buy more imports", ok:true, why:"Correct. The index (export prices ÷ import prices × 100) rises from 100 to 110."},
     {t:"They get worse", why:"They get worse when export prices fall compared with import prices. Here the opposite happened."},
     {t:"They stay the same, because import prices didn’t change", why:"The terms of trade compare the two prices, so a rise in export prices alone changes them."},
     {t:"They can’t be measured without GDP figures", why:"The index needs only export and import prices."}
   ]},
   {id:"e2u23-q68", lesson:"e2u23-l11", level:1, q:"Which pairing of an IPE view with its cousin in IR theory is correct?", options:[
     {t:"Mercantilism and realism", ok:true, why:"Correct. Both put state power and national interest first."},
     {t:"Economic liberalism and realism", why:"Economic liberalism’s cousin is liberalism in IR."},
     {t:"Structuralism and liberalism", why:"Structuralism’s cousins are Marxist and critical theories."},
     {t:"Mercantilism and constructivism", why:"Mercantilism’s cousin is realism, because both stress power."}
   ]},
   {id:"e2u23-q69", lesson:"e2u23-l11", level:3, q:"A writer argues that the Republic of Korea grew fast because its government guided and protected chosen industries for years, not only because it opened to world markets. How does this argument fit the debate?", options:[
     {t:"It challenges a purely liberal account and supports infant-industry protection", ok:true, why:"Correct. Liberals stress openness and exports; this writer stresses state guidance and infant-industry protection. The evidence is debated."},
     {t:"It proves that open trade always fails", why:"The argument is that both openness and guidance mattered, not that trade fails."},
     {t:"It is a structuralist claim that the rich core always exploits the poor periphery", why:"It is about a government’s strategy for growth, closer to the mercantilist and infant-industry view."},
     {t:"It shows that comparative advantage can never change", why:"It suggests the opposite: policy can help a country build new advantages."}
   ]},
   {id:"e2u23-q70", lesson:"e2u23-l12", level:1, q:"According to Amartya Sen, what does development mean?", options:[
     {t:"Expanding people’s real freedoms to live the lives they value", ok:true, why:"Correct. Examples are being healthy, being educated and being able to shape your own life. His *Development as Freedom* (1999) lies behind human development measures."},
     {t:"Only rising income per person", why:"Sen argued that income is a means, not the whole of development."},
     {t:"Building as many factories, roads and power plants as possible, as fast as possible", why:"That is closer to a narrow industrial view, not Sen’s."},
     {t:"Receiving more foreign aid", why:"Aid is one tool; Sen defined development by people’s freedoms."}
   ]},
   {id:"e2u23-q71", lesson:"e2u23-l12", level:2, q:"The UN’s 2026 SDG report judged 139 of the 169 targets. Why not all of them?", options:[
     {t:"The other targets didn’t have enough data to judge progress", ok:true, why:"Correct. Progress reports cover only targets with enough trend data, which is one reason to read them carefully."},
     {t:"The other 30 targets had already been met", why:"Missing from the assessment means missing data, not success."},
     {t:"Rich countries refused to report", why:"The reason given is lack of trend data, not refusal by one group."},
     {t:"The SDGs have only 139 targets", why:"There are 169 targets in total."}
   ]},
   {id:"e2u23-q72", lesson:"e2u23-l12", level:2, q:"Fatima’s family abroad sends money home every month. For many low- and middle-income countries, how does this kind of money compare with official aid?", options:[
     {t:"Remittances are larger than official aid", ok:true, why:"Correct. Money sent home by migrant workers now exceeds official aid for many low- and middle-income countries."},
     {t:"Remittances are always tiny compared with aid", why:"For many countries, the reverse is true."},
     {t:"Remittances count as official aid", why:"Official aid comes from governments. Remittances are private money sent by migrants."},
     {t:"Remittances are banned by the WTO", why:"No such ban exists."}
   ]}
  ]
});

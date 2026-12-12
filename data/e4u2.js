/* International Studies · Unit 2 · IR theory in depth (redone Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e4u2", track:"e4", n:2, title:"IR theory in depth", icon:"🧭",
  blurb:"Twelve lessons that go inside the main theories of International Relations. Read the realists, liberals, constructivists and the English School closely, then the critical approaches from Marx to green theory, and theories from Asia. Each lesson names the key works, says who disagrees, and gives you cases to work through. The last lesson runs one crisis through every lens and shows how to build a theoretical framework for your own research.",
  goals:[
    "Tell apart classical, structural, offensive, defensive and neoclassical realism, and use the security dilemma, balance of threat and hedging on cases",
    "Explain the liberal family: interdependence, institutions, the democratic peace and liberal order, with the main critiques of each",
    "Use Wendt, norm dynamics, securitization and the English School to analyze real cases, and say where each struggles",
    "Describe Marxist, Critical Theory, post-structuralist, feminist, postcolonial and green approaches, and the debates between them",
    "Discuss Global IR and theories from Asia fairly, and build a theoretical framework that your research actually uses"
  ],
  read:[
    {book:"eirt", where:"Part One, Chapters 1–10 (Realism to “Towards a Global IR?”) and Part Two, Chapters 11 “Green Theory”, 14 “Securitisation Theory”, 16 “Asian Perspectives”, 17 “Global South Perspectives”, 19 “A Contemporary Perspective on Realism” and 20 “The ‘Isms’ Are Evil. All Hail the ‘Isms’!”", note:"Short chapters, each with a case. Each lesson points to the chapters it uses. Part One covers the main theories; the Part Two chapters add securitization, green theory and voices from Asia and the Global South."},
    {book:"eir", where:"Chapter 4 “International Relations Theory” (Dana Gold and Stephen McGlinchey)", note:"A short review of the whole field, useful before a seminar."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Realism’s foundations ===================== */
  {id:"e4u2-l1", title:"Realism’s foundations: Carr, Morgenthau and Waltz", minutes:85,
   hook:{q:"E. H. Carr’s *The Twenty Years’ Crisis* (1939) attacked “utopian” hopes for peace through law and the League of Nations. What did he also say about pure realism?", options:["It is the only scientific way to study politics","It is sterile: sound thought needs hopes and facts","It proves morality has no place in foreign policy","It shows great-power war can never be prevented"], answer:1, reveal:"**It is sterile.** For Carr, realism corrects wishful thinking, but alone it gives people nothing to work toward. Founding texts are often more two-sided than their reputations. This lesson reads three founders of realism closely: Carr, Morgenthau and Waltz."},
   goals:[
     "Explain what realists share and what they argue about",
     "Summarize what Carr and Morgenthau argued, beyond the slogans",
     "Explain Waltz’s idea of structure and the mechanism behind it",
     "Sort explanations of war into Waltz’s three images",
     "State three classic critiques of Waltz and his reply"
   ],
   learn:[
    {h:"A family of theories", body:[
      {lead:"Realism is often summed up as “power politics”. In a graduate seminar, it is a family of theories that argue with each other."},
      "All realists start from [[anarchy]]: there is no government above states. Nobody can call the police on another country. So, realists say, each state must rely on itself for its safety. They call this [[self-help]]. From there they look at [[power]] and how it is spread among states.",
      "Two words help you read realist work. **Parsimony** means explaining a lot with a few simple assumptions. Realists value it highly. A [[research-program-ir|research program]] is a term from the philosopher of science Imre Lakatos. It means a family of theories that share a **hard core** of assumptions and argue about everything else.",
      "Realism’s hard core has three parts. Groups, today mostly states, are the main actors. They act in their own interest. And power is central to what happens between them. Realists disagree about what drives states and how much power they want:",
      {table:[
        ["Branch","What drives states"],
        ["Classical realism","Human nature and the skill of leaders"],
        ["Structural realism","The anarchic system itself"],
        ["Defensive realism","Security: enough power, not the most"],
        ["Offensive realism","As much power as possible"],
        ["Neoclassical realism","The system, filtered through politics at home"]
      ]},
      {h:"Your turn 1"},
      "In your notes, mark each claim **core** (all realists accept it) or **argued** (realists disagree about it). The answers are at the start of the next part.",
      {ol:[
        "There is no government above states.",
        "States should try to get as much power as they can.",
        "Power matters for how states behave toward each other.",
        "Elections and parties inside a country shape how it responds to threats."
      ]}
    ]},
    {h:"Carr: against utopianism, and against pure realism", body:[
      "**Answer to Your turn 1.** (1) Core: anarchy is the shared starting point. (2) Argued: offensive realists say yes, defensive realists say no. (3) Core. (4) Argued: neoclassical realists add politics at home; structural realists leave it out.",
      "{{e-h-carr|E. H. Carr}} was a British diplomat who became a professor. He wrote *The Twenty Years’ Crisis, 1919–1939* (1939) as the peace after the First World War collapsed. He called the hopeful thinking of the 1920s [[utopianism-ir|utopianism]]: thinking that starts from how the world ought to be. Its believers hoped that law, public opinion and the League of Nations would keep the peace.",
      "His sharpest target was the [[harmony-of-interests|harmony of interests]]. This is the claim that peace and free trade serve every country equally. Carr argued that the claim suited the **satisfied powers**, the countries that gained most from the existing order. In his account, they presented their own interest in keeping things as they were as a morality for everyone. So any country that challenged the order looked like an enemy of peace.",
      "Carr named three kinds of power:",
      {list:[
        "**Military power**: armies, navies and weapons.",
        "**Economic power**: wealth, trade and loans.",
        "**Power over opinion**: propaganda and persuasion, for example through newspapers and radio."
      ]},
      "Yet Carr also called pure realism “sterile”. In his view, a politics of power alone gives people no goal and no reason to act. Sound thought, he argued, combines hopes with hard facts. Many scholars now read him as a critic of both one-sided positions, not as a simple power theorist.",
      {h:"Your turn 2"},
      "In your notes, write which of Carr’s three kinds of power each invented example shows. The answers are at the start of the next part.",
      {ol:[
        "A government pays for a TV channel that broadcasts its view of the news in ten languages.",
        "A rich state lends money to a neighbor, on condition that the neighbor votes with it at the UN.",
        "A state builds a naval base close to a busy shipping route."
      ]}
    ]},
    {h:"Morgenthau: power, prudence and tragedy", body:[
      "**Answer to Your turn 2.** (1) Power over opinion: it shapes what people believe. (2) Economic power: the loan is the tool. (3) Military power.",
      "{{hans-morgenthau|Hans Morgenthau}} left Germany in the 1930s and became the best-known realist in the United States. In *Scientific Man vs. Power Politics* (1946) he argued that reason and science cannot remove the human drive for power. He used the Latin phrase *animus dominandi*, the desire to dominate.",
      "His textbook *Politics Among Nations* (1948) became the classic of [[classical-realism|classical realism]]. From its second edition (1954) it opened with six principles. The best known says that statesmen think and act in terms of **interest defined as power**. Another says that **prudence**, weighing the results of each action, is the highest virtue in politics.",
      "Two later readings matter in seminars. J. Ann Tickner (1988), a feminist scholar, rewrote the six principles. She added power as the ability to act **together**, alongside power over others. Richard Ned Lebow (*The Tragic Vision of Politics*, 2003) and Michael Williams (2005) offer another reading. They present classical realism as an ethical tradition about the limits of power.",
      {ex:"Morgenthau publicly opposed the growing US war in Vietnam in the 1960s. He argued that it did not serve the US national interest and that US power could not shape the outcome there. Here a leading realist used realist ideas to argue **against** a war. This is one reason Lebow and Williams read classical realism as a warning against reckless power, not a call for it.", label:"Worked example: a realist against a war"},
      {key:"Classical realists warned against two dangers at once: naive idealism and reckless power politics."}
    ]},
    {h:"Waltz: structure, not human nature", body:[
      "{{kenneth-waltz|Kenneth Waltz}} changed the question. In *Man, the State and War* (1959) he sorted explanations of war into three **images**, or levels:",
      {list:[
        "**First image**: individuals. War comes from human nature or from particular leaders.",
        "**Second image**: states. War comes from the kind of state, for example its government or economy.",
        "**Third image**: the system. War comes from anarchy itself: nothing stops it."
      ]},
      "In *Theory of International Politics* (1979) he built a theory on the third image. This is [[neorealism|structural realism]], also called neorealism. Waltz defined the system’s **structure** by three things. Its ordering principle is anarchy. Its units, the states, all perform the same basic tasks. And it has a distribution of capabilities among the great powers, called [[polarity]].",
      "The deeper point is his **mechanism**: the process that produces the result. States compete, so they copy what works, such as a successful new weapon. States that fail to adapt fall behind. Over time, **balances of power** form again and again as an outcome, even if no state sets out to create one.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e4u2-l1-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="20" y="8" width="300" height="70" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Structure</text><text class="s" x="170" y="50" text-anchor="middle">anarchy · similar units ·</text><text class="s" x="170" y="66" text-anchor="middle">how capabilities are spread</text><path class="d-ink" d="M170 80 L170 104" stroke-width="2" marker-end="url(#e4u2-l1-a)"/><rect class="d-gold" x="20" y="106" width="300" height="70" rx="8" stroke-width="2"/><text x="170" y="130" text-anchor="middle">Mechanism</text><text class="s" x="170" y="148" text-anchor="middle">competition: states copy what works;</text><text class="s" x="170" y="164" text-anchor="middle">those that don’t fall behind</text><path class="d-ink" d="M170 178 L170 202" stroke-width="2" marker-end="url(#e4u2-l1-a)"/><rect class="d-sage" x="20" y="204" width="300" height="70" rx="8" stroke-width="2"/><text x="170" y="228" text-anchor="middle">Outcome</text><text class="s" x="170" y="246" text-anchor="middle">balances of power form again,</text><text class="s" x="170" y="262" text-anchor="middle">even if no one plans them</text><text class="s" x="170" y="294" text-anchor="middle">A theory of patterns, not of one choice</text></svg>', alt:"Three stacked boxes joined by downward arrows. Structure: anarchy, similar units and how capabilities are spread. Mechanism: competition, in which states copy what works and those that don’t fall behind. Outcome: balances of power form again, even if no one plans them. A note says this is a theory of patterns, not of one choice.", cap:"Waltz’s structural theory (1979), from structure to outcome."},
      "Waltz insisted that this is a theory of international politics, not of **foreign policy**: one government’s choices. He made the point in an article titled “International Politics Is Not Foreign Policy” (1996). His theory explains patterns that recur, not why one leader chose one action.",
      {h:"Your turn 3"},
      "In your notes, label each invented explanation of a war **first**, **second** or **third image**. The answers are at the start of the next part.",
      {ol:[
        "“The war started because the president was proud and reckless.”",
        "“The war started because nothing above the two states could stop it, and each feared the other would strike first.”",
        "“The war started because the country’s military leaders controlled the government and gained from conflict.”"
      ]}
    ]},
    {h:"Three classic critiques, and Waltz’s reply", body:[
      "**Answer to Your turn 3.** (1) First image: an individual leader. (2) Third image: anarchy and fear in the system. (3) Second image: how the state is governed.",
      "Waltz’s theory became the main target of the field for twenty years. Three critiques come up in almost every seminar:",
      {list:[
        "**It cannot explain big change.** John Ruggie (1983) pointed to the shift from medieval Europe, with overlapping rulers, to modern sovereign states. In his view, Waltz’s structure has no way to explain this, the largest change in the system’s history.",
        "**It freezes history.** Richard Ashley’s “The Poverty of Neorealism” (1984) charged that it treats the state and anarchy as fixed facts, when people made them and could change them.",
        "**States don’t always balance.** The historian Paul Schroeder (1994) studied European states from 1648 to 1945. He found that they often hid from threats, joined the stronger side, or tried to rise above rivalry, instead of balancing."
      ]},
      "Waltz and his defenders replied that a theory explains broad tendencies. A few exceptions do not refute it, just as one cold day does not disprove summer.",
      {ex:"**Claim:** states in Europe often did not balance against threats. **Evidence:** cases from three centuries of European diplomacy in which states hid, joined the stronger side or worked to transcend rivalry. **What it challenges:** Waltz’s expectation that balances form again and again. **The reply to test:** are these cases exceptions to a strong tendency, or so common that the tendency is weak? A seminar answer weighs both.", label:"Worked example: reading a critique as claim and evidence"},
      "Two common mistakes:",
      {list:[
        "**“Realists think war is good.”** They explain why wars happen. Carr, Morgenthau and Waltz all warned against reckless wars.",
        "**“Waltz explains every foreign policy decision.”** He said the opposite. His theory explains patterns in the system."
      ]},
      {key:"Realism is best read as a family of claims that disagree with each other. Carr and Morgenthau start from people and leaders; Waltz starts from the system."}
    ]},
    {h:"Key terms", body:[
      {terms:["research-program-ir","utopianism-ir","harmony-of-interests","classical-realism","neorealism","polarity"]}
    ]}
   ],
   try:[
    {id:"e4u2-l1-x1", after:1, type:"mcq", q:"A dominant state’s leader says: “The current order and free trade benefit everyone equally, so any country that challenges them is an enemy of peace.” Which of E. H. Carr’s ideas fits a critique of this statement best?", options:[
      {t:"The harmony of interests", ok:true, why:"Carr argued that the claim of a natural harmony of interests suited the powers that gained from the existing order. It made challengers look immoral, while presenting the satisfied powers’ interest as a good for all."},
      {t:"Power over opinion", why:"Power over opinion is one of Carr’s three kinds of power: propaganda and persuasion. The leader’s claim is about who gains from an order and how that is hidden, which is the harmony of interests."},
      {t:"Parsimony", why:"Parsimony means explaining a lot with few assumptions. It is a feature of theories, not a critique of what a leader says."},
      {t:"Pure realism is sterile", why:"That is Carr’s warning about realism without goals. The leader’s claim is a liberal-sounding defense of the status quo, which Carr attacked with the harmony of interests."}
    ]},
    {id:"e4u2-l1-x9", after:3, type:"mcq", q:"In Waltz’s structural theory, why do balances of power form again and again?", options:[
      {t:"Competition makes states copy what works or fall behind", ok:true, why:"This is Waltz’s mechanism. Balances are an outcome of competition in an anarchic system. No state has to plan them."},
      {t:"Leaders are born with a strong desire to dominate others", why:"That is Morgenthau’s *animus dominandi*, a first-image idea. Waltz built his theory on the system, not on human nature."},
      {t:"A world government divides power fairly", why:"There is no world government. That is what anarchy means."},
      {t:"Democracies agree to share power equally", why:"Waltz’s theory doesn’t depend on the kind of government. All states face the same anarchic system."}
    ]},
    {id:"e4u2-l1-x10", after:3, type:"sort", q:"Does each claim fit classical realism (Carr, Morgenthau) or Waltz’s structural realism better?", buckets:["Classical realism","Structural realism"], items:[
      {t:"The human desire to dominate drives politics among nations.", b:0, why:"Morgenthau’s *animus dominandi* roots power politics in human nature."},
      {t:"Prudence, weighing the results of each action, is the highest political virtue.", b:0, why:"This is one of Morgenthau’s six principles."},
      {t:"The anarchic system pushes states into similar behavior, whatever their leaders are like.", b:1, why:"This is Waltz’s third-image argument."},
      {t:"The theory explains recurring patterns, not one government’s choice.", b:1, why:"Waltz insisted on this in “International Politics Is Not Foreign Policy” (1996)."},
      {t:"Power over opinion is a kind of power alongside military and economic power.", b:0, why:"Carr named these three kinds of power in 1939."}
    ]},
    {id:"e4u2-l1-x11", after:4, type:"match", q:"Match each critic of Waltz to the critique.", pairs:[
      ["John Ruggie (1983)","His structure can’t explain the shift from medieval rule to sovereign states","Ruggie argued that the biggest change in the system’s history is outside the theory."],
      ["Richard Ashley (1984)","It treats the state and anarchy as fixed facts and freezes history","“The Poverty of Neorealism” made this charge."],
      ["Paul Schroeder (1994)","European states often hid or joined the stronger side instead of balancing","Schroeder was a historian of European diplomacy."]
    ]},
    {id:"e4u2-l1-x12", after:4, type:"explain", q:"Explain why E. H. Carr attacked the “utopians” of the 1920s, and why he also called pure realism “sterile”.", size:"3–4 sentences", hint:"One danger ignores power; the other has nothing to aim for.", model:"Carr argued that the hopes of the 1920s, that law, public opinion and the League would keep the peace, ignored power. He also argued that the harmony of interests suited the satisfied powers, which presented their own interest in the existing order as a morality for everyone. But he called pure realism sterile because power alone gives people no goal and no reason to act. So, for Carr, sound political thought combines hopes with hard facts.", points:["Says the utopians ignored power", "Explains the harmony of interests as serving the satisfied powers", "Explains why pure realism is sterile: no goal to aim for", "Concludes that Carr wanted hopes and hard facts combined"]}
   ],
   apply:{intro:"Try the founders’ ideas on real material. There are no right conclusions, only clear reasoning with evidence.", tasks:[
    {t:"Three images in the news", how:["Find one news analysis or opinion article that explains a current conflict or crisis.","List each reason it gives, and label it first image (a leader), second image (the kind of state) or third image (the system).","Note which image the writer relies on most."], write:"The article… Reasons and their images… The image it relies on most…"},
    {t:"Read a founding text", how:["Read the opening pages of Chapter 1 “Realism” or Chapter 19 “A Contemporary Perspective on Realism” in the E-IR theory book.","Write down one idea that matches the slogan “power politics” and one that complicates it."], write:"Matches the slogan… Complicates it…"},
    {t:"Seminar question", how:["Is Carr better read as a realist or as a critic of both realism and utopianism? Write a paragraph with your claim, one piece of evidence, one counter-argument and your reply."], write:"My claim… Evidence… Counter-argument… My reply…"}
   ], proof:"Notes on one article sorted by image, one idea from a founding text, and a seminar paragraph on Carr."},
   read:[
    {book:"eirt", where:"Chapter 1 “Realism” (Sandrina Antunes and Isabel Camisão) and Chapter 19 “A Contemporary Perspective on Realism” (Felix Rösch and Richard Ned Lebow)", note:"Chapter 19 develops the ethical reading of classical realism in this lesson."},
    {book:"eir", where:"Chapter 4 “International Relations Theory” (Dana Gold and Stephen McGlinchey)", note:"A short refresher on where realism fits among the other theories."}
   ]
  },
  /* ===================== LESSON 2 · Offensive and defensive realism ===================== */
  {id:"e4u2-l6", title:"How much power is enough? Offensive and defensive realism", minutes:90,
   hook:{q:"John Mearsheimer argues that no state can become the dominant power of the whole world. What reason does he give?", options:["International law forbids it","Nuclear weapons make all states equal","Oceans make moving armies very hard","Rich countries always lose interest in power"], answer:2, reveal:"**Oceans.** Mearsheimer calls it the “stopping power of water”: it is very hard to send land armies across the sea, so a great power can at best dominate its own region. This lesson follows the argument between offensive and defensive realists, and the trap they both study: the security dilemma."},
   goals:[
     "Explain how Mearsheimer gets from five assumptions to power maximization",
     "Name his strategies: regional hegemony, buck-passing and offshore balancing",
     "Explain why defensive realists think expansion usually backfires",
     "Tell the spiral model from the deterrence model, and say what each advises",
     "Use the offense–defense balance to place a case in Jervis’s four worlds"
   ],
   learn:[
    {h:"Offensive realism: as much power as possible", body:[
      {lead:"Offensive and defensive realists share a starting point. They reach opposite advice."},
      "{{john-mearsheimer|John Mearsheimer}} set out [[offensive-realism|offensive realism]] in *The Tragedy of Great Power Politics* (2001; updated 2014). It rests on five assumptions:",
      {ol:["Great powers are the main actors, in an anarchic system.","All have some military power to attack.","None can be certain of the others’ intentions.","Survival is their main goal.","They are rational: they think about how to survive."]},
      "From these he concludes that great powers try to maximize **relative power**: their power compared with others. If you can never be sure what others intend, the safest course is to be stronger than they are.",
      "He then argues that no state can dominate the whole world, because of the “stopping power of water”. So the best goal is [[regional-hegemony|regional hegemony]]: being the only great power in your own region. A regional hegemon then works to stop a rival from becoming one elsewhere.",
      "Two more strategies follow. A worried state often prefers [[buck-passing]]: letting another state carry the cost of standing up to a threat. And a distant great power can act as an [[offshore-balancing|offshore balancer]]. It keeps its forces at home while local states contain a rising power, and steps in only if they fail.",
      {h:"Your turn 1"},
      "In your notes, name Mearsheimer’s strategy in each invented case. The answers are at the start of the next part.",
      {ol:[
        "Great power Westmark keeps its army at home while three states near a rising power hold it back. It plans to send forces only if they fail.",
        "Small state Lindor watches a rising neighbor but hopes that another neighbor, Varna, will spend the money to stand up to it.",
        "Great power Ostra works for decades to make sure no other great power exists in its continent."
      ]}
    ]},
    {h:"Defensive realism: why expansion backfires", body:[
      "**Answer to Your turn 1.** (1) Offshore balancing: Westmark steps in only if local states fail. (2) Buck-passing: Lindor lets Varna carry the cost. (3) Regional hegemony.",
      "[[defensive-realism|Defensive realists]] such as Robert Jervis, Jack Snyder, Stephen Van Evera and Charles Glaser start from the same anarchy. But they ask how **other states react**. When one state grows too strong or grabs land, the others usually unite against it. So expansion tends to backfire. A wise state seeks **enough** power to be safe, not the most.",
      "Then why do great powers overexpand so often? In *Myths of Empire* (1991), Snyder blamed politics at home. Groups inside a country, such as the military or certain industries, gain from expansion. They spread **strategic myths**, for example that “the best defense is a good offense”, to win support.",
      {table:[
        ["","Offensive realism","Defensive realism"],
        ["States seek","As much power as possible","Enough power to be safe"],
        ["Expansion","Sensible when it can succeed","Usually backfires"],
        ["Key text","Mearsheimer (2001)","Snyder (1991); Glaser (2010)"]
      ]},
      {ex:"How will China’s rise affect peace? Mearsheimer’s 2014 edition, in a chapter titled “Can China Rise Peacefully?”, expects intense security competition with the United States. Glaser (*Foreign Affairs*, 2011), a defensive realist, argued that conflict is not inevitable if both sides manage their fears carefully. A scholar from another tradition, Alastair Iain Johnston (2003), questioned whether China was trying to overturn the existing order at all. As of 2026 this remains an open debate among scholars.", label:"Worked example: one question, several answers"}
    ]},
    {h:"The security dilemma, closely", body:[
      "John Herz named the [[security-dilemma|security dilemma]] in 1950 (see {{security-dilemma}}). Steps one state takes to make itself safer make others feel less safe. They respond, and in the end everyone is less secure. The historian Herbert Butterfield described the same trap in 1951 as “Hobbesian fear”.",
      "Robert Jervis took the idea further. In *Perception and Misperception in International Politics* (1976) he set two models side by side:",
      {list:[
        "In the [[spiral-model|spiral model]], the rival is mainly **insecure**. Threats make it more afraid and more dangerous. **Reassurance** helps: talks, limits on weapons, small concessions.",
        "In the **deterrence model**, the rival is **aggressive**. Concessions invite more demands. **Firmness** helps: clear warnings and strong defenses."
      ]},
      "The advice is opposite, and getting it wrong is costly either way. The classic warnings are 1914, when many historians see a spiral that no one controlled, and Munich in 1938, when concessions failed to stop Hitler’s Germany.",
      {h:"Your turn 2"},
      "Invented case: Port State has doubled its navy in five years. Its leaders say the ships protect trade routes. In your notes, write (a) what the spiral model advises its neighbor to do, and the risk if that reading is wrong; (b) what the deterrence model advises, and the risk if that reading is wrong. The answers are at the start of the next part."
    ]},
    {h:"Offense, defense and Jervis’s four worlds", body:[
      "**Answer to Your turn 2.** (a) Spiral model: reassure Port State, for example with talks or limits on both navies. If Port State is in fact aggressive, it may take reassurance as weakness and demand more. (b) Deterrence model: stand firm, for example with a stronger navy or an alliance. If Port State is in fact only insecure, firmness feeds the spiral and makes it more afraid.",
      "In “Cooperation Under the Security Dilemma” (1978), Jervis asked two more questions. Does attack or defense have the military advantage at this time? That is the [[offense-defense-balance|offense–defense balance]]. And can forces for attack be told apart from forces for defense? Scholars call this **distinguishability**. Together the answers give four worlds:",
      {fig:'<svg viewBox="0 0 340 330"><text x="210" y="18" text-anchor="middle">Can attack and defense</text><text x="210" y="35" text-anchor="middle">forces be told apart?</text><text class="s" x="140" y="56" text-anchor="middle">No</text><text class="s" x="268" y="56" text-anchor="middle">Yes</text><text class="s" x="34" y="120" text-anchor="middle">Attack</text><text class="s" x="34" y="135" text-anchor="middle">has the</text><text class="s" x="34" y="150" text-anchor="middle">edge</text><text class="s" x="34" y="230" text-anchor="middle">Defense</text><text class="s" x="34" y="245" text-anchor="middle">has the</text><text class="s" x="34" y="260" text-anchor="middle">edge</text><rect class="d-rose" x="76" y="66" width="128" height="120" rx="8" stroke-width="2"/><text x="140" y="104" text-anchor="middle">Doubly</text><text x="140" y="122" text-anchor="middle">dangerous</text><text class="s" x="140" y="144" text-anchor="middle">strongest</text><text class="s" x="140" y="159" text-anchor="middle">dilemma</text><rect class="d-gold" x="208" y="66" width="128" height="120" rx="8" stroke-width="2"/><text x="272" y="104" text-anchor="middle">No dilemma,</text><text x="272" y="122" text-anchor="middle">but risky</text><text class="s" x="272" y="144" text-anchor="middle">aggressors show,</text><text class="s" x="272" y="159" text-anchor="middle">but are strong</text><rect class="d-gold" x="76" y="192" width="128" height="120" rx="8" stroke-width="2"/><text x="140" y="230" text-anchor="middle">Dilemma, but</text><text x="140" y="248" text-anchor="middle">manageable</text><text class="s" x="140" y="270" text-anchor="middle">defense is</text><text class="s" x="140" y="285" text-anchor="middle">cheap enough</text><rect class="d-sage" x="208" y="192" width="128" height="120" rx="8" stroke-width="2"/><text x="272" y="230" text-anchor="middle">Doubly</text><text x="272" y="248" text-anchor="middle">stable</text><text class="s" x="272" y="270" text-anchor="middle">safe without</text><text class="s" x="272" y="285" text-anchor="middle">threatening</text></svg>', alt:"A two-by-two grid. Columns ask whether attack and defense forces can be told apart: no or yes. Rows ask whether attack or defense has the edge. Attack edge and not distinguishable: doubly dangerous, the strongest dilemma. Attack edge and distinguishable: no dilemma, but risky, because aggressors show themselves but are strong. Defense edge and not distinguishable: a dilemma, but manageable. Defense edge and distinguishable: doubly stable, states can be safe without threatening others.", cap:"Jervis’s four worlds (1978). Arms control often tries to move states toward “doubly stable”."},
      "Arms control often tries to move rivals toward the doubly stable world. For example, it may limit the weapons best suited to attack and leave defensive ones.",
      {h:"Your turn 3"},
      "Invented case: two neighbors each buy fast tanks and long-range missiles. Military experts agree that a surprise attack would win a war quickly. In your notes, answer Jervis’s two questions, then name the world. The answer is at the start of the next part."
    ]},
    {h:"Cases from Asia, and easing the dilemma", body:[
      "**Answer to Your turn 3.** Attack has the edge, because a surprise attack would win quickly. The forces can’t be told apart, because fast tanks and long-range missiles can serve attack as well as defense. So this is the **doubly dangerous** world, the strongest form of the dilemma.",
      "Thomas Christensen (1999) applied these ideas to East Asia. He argued that history and geography led Chinese leaders to read even defensive steps in the US–Japan alliance as threatening.",
      "South Asia offers a nuclear case that scholars still debate. India tested nuclear weapons on 11 and 13 May 1998, and Pakistan on 28 and 30 May 1998. Scott Sagan and Kenneth Waltz had already set out the two sides in *The Spread of Nuclear Weapons: A Debate* (1995). Waltz argued that nuclear weapons make rivals more careful. Sagan argued that they add new risks of accidents and miscalculation.",
      "Ken Booth and Nicholas Wheeler (*The Security Dilemma*, 2008) split the dilemma into two parts. The **dilemma of interpretation** asks: what does the other side intend? The **dilemma of response** asks: what should we do about it? They argue that trust can be built over time, so the dilemma can be eased as well as managed.",
      {key:"Offensive realists say fear makes power-seeking wise. Defensive realists say it makes power-seeking dangerous, and the security dilemma shows why."}
    ]},
    {h:"Key terms (1 of 2)", body:[
      {terms:["offensive-realism","regional-hegemony","buck-passing","offshore-balancing"]}
    ]},
    {h:"Key terms (2 of 2)", body:[
      {terms:["defensive-realism","security-dilemma","spiral-model","offense-defense-balance"]}
    ]}
   ],
   try:[
    {id:"e4u2-l1-x2", after:1, type:"sort", q:"Which branch of realism does each claim belong to?", buckets:["Offensive realism","Defensive realism"], items:[
      {t:"A great power that can become the dominant power in its own region should try to do so.", b:0, why:"Regional hegemony as the safest position is Mearsheimer’s central claim."},
      {t:"Expansion usually provokes others to unite against you, so restraint is wiser.", b:1, why:"This is the defensive realist core: grabbing power is self-defeating."},
      {t:"When great powers overexpand, groups at home and the strategic myths they spread are usually to blame.", b:1, why:"Jack Snyder’s *Myths of Empire* (1991) made this defensive realist argument."},
      {t:"A distant great power should let local states balance first and step in only if they fail.", b:0, why:"Offshore balancing, with buck-passing, is part of Mearsheimer’s offensive realism."},
      {t:"Since intentions can never be known for certain, maximizing relative power is the safest bet.", b:0, why:"Both branches note uncertainty, but drawing the conclusion “maximize power” is offensive realism."}
    ]},
    {id:"e4u2-l1-x8", after:1, type:"explain", q:"Offensive and defensive realists share the same starting assumptions, yet reach opposite advice for a great power. Explain how each gets from those assumptions to its conclusion, and how Jack Snyder explains why great powers overexpand anyway.", size:"3–5 sentences", hint:"One branch reasons from uncertainty about intentions; the other from how other states react.", model:"Both start from anarchy, uncertainty about others’ intentions and survival as the main goal. Mearsheimer reasons that no state can be sure what others intend, so the safest course is to maximize relative power. Oceans make global hegemony impossible, so great powers seek regional hegemony and try to stop rivals gaining it elsewhere. Defensive realists reason from how others react: expansion usually backfires because others unite against it, so a state should seek enough power, not the most. Snyder explains overexpansion by groups at home that gain from it and the strategic myths they spread.", points:["Names the shared assumptions, such as anarchy, uncertainty about intentions and survival", "Explains Mearsheimer’s reasoning: maximize relative power and seek regional hegemony", "Explains the defensive realists’ reasoning: expansion backfires because others unite against it", "Gives Snyder’s explanation of overexpansion: groups at home and strategic myths"]},
    {id:"e4u2-l1-x4", after:2, type:"mcq", q:"An analyst is convinced that a rival government is building up its army mainly because it feels insecure. Which policy does Jervis’s spiral model suggest, and what is its risk?", options:[
      {t:"Reassurance; but if the rival is aggressive, it may invite more demands", ok:true, why:"The spiral model treats insecurity as the problem, so it suggests reassurance and arms-control offers. Jervis stressed that misjudging which model fits is costly either way."},
      {t:"Firm deterrence and clear threats; if the analyst is wrong, nothing is lost", why:"That is the deterrence model’s advice, and it also has a cost: against an insecure rival, threats feed the spiral."},
      {t:"Doing nothing, because the security dilemma solves itself", why:"Neither model says the dilemma solves itself; both ask what policy reduces danger."},
      {t:"Seeking regional hegemony to remove the threat for good", why:"That is offensive realist advice, not the spiral model’s."}
    ]},
    {id:"e4u2-l1-x3", after:3, type:"mcq", q:"Two neighbors both build their forces around fixed coastal guns and short-range air defenses that cannot be used to invade, and defending is far cheaper than attacking. Which of Jervis’s four worlds are they in?", options:[
      {t:"Doubly stable: defense has the edge, and forces look defensive", ok:true, why:"Each can be safe without threatening the other, so the security dilemma has little bite."},
      {t:"Doubly dangerous: the strongest and most unstable form of the dilemma", why:"That world needs an attack advantage and forces that can’t be told apart; here both conditions point the other way."},
      {t:"No dilemma, but risky, because attack has the edge", why:"Here defense, not attack, has the edge."},
      {t:"A dilemma, but manageable, because forces look alike", why:"These forces are easy to tell apart: coastal guns and short-range air defenses can’t invade."}
    ]},
    {id:"e4u2-l6-x1", after:4, type:"mcq", q:"An official says: “We know our neighbor is building submarines. Our real problem is that we can’t tell whether they are for defending its coast or for attacking our shipping.” In Booth and Wheeler’s terms, which part of the security dilemma is she describing?", options:[
      {t:"The dilemma of interpretation", ok:true, why:"She is unsure what the other side intends. Booth and Wheeler call this the dilemma of interpretation. The dilemma of response comes next: what to do about it."},
      {t:"The dilemma of response", why:"The dilemma of response is about choosing what to do. She hasn’t reached that step: she is still trying to read the neighbor’s intentions."},
      {t:"Buck-passing", why:"Buck-passing means letting another state carry the cost of balancing. Nothing in her statement is about another state."},
      {t:"Regional hegemony", why:"Regional hegemony is Mearsheimer’s goal of being the only great power in a region. Her statement is about reading a neighbor’s intentions."}
    ]}
   ],
   apply:{intro:"Use the realist tools on public material. Keep your notes private; the aim is clear reasoning.", tasks:[
    {t:"Spiral or deterrence?", how:["Pick a news report about two rival states’ military moves.","Write one paragraph reading it through the spiral model and one through the deterrence model.","Note what evidence (statements, budgets, deployments, history) would help decide which reading fits better."], write:"The case… The spiral reading… The deterrence reading… Evidence that would decide…"},
    {t:"Seminar question", how:["Is Mearsheimer’s offensive realism a theory of foreign policy or of international politics, and does the difference matter? Write a paragraph with your claim, one piece of evidence, one counter-argument and your reply."], write:"My claim… Evidence… Counter-argument… My reply…"}
   ], proof:"Two readings of one rivalry, with the evidence that would decide between them, and a seminar paragraph."},
   read:[
    {book:"eirt", where:"Chapter 1 “Realism” (Sandrina Antunes and Isabel Camisão)", note:"Reread it for the branches of realism and its case."}
   ]
  },
  /* ===================== LESSON 3 · Alliances, rising powers and realism’s critics ===================== */
  {id:"e4u2-l7", title:"Alliances, rising powers and realism’s critics", minutes:90,
   hook:{q:"Graham Allison studied 16 cases over 500 years in which a rising power challenged a ruling one. In how many did he find war?", options:["All 16","12","8","2"], answer:1, reveal:"**12 of 16.** Allison called the danger “Thucydides’s Trap”, after the ancient Greek historian. Critics debate which cases belong on the list. This lesson looks at how states choose allies, why some respond slowly to threats, what happens when power shifts, and what critics say about realism."},
   goals:[
     "Use Walt’s four sources of threat to explain an alliance choice",
     "Tell balancing, bandwagoning for profit and hedging apart",
     "Explain how neoclassical realism adds politics at home",
     "Work out and question a case count such as Allison’s",
     "State the critique that realism has lost its distinct core, and the realist reply"
   ],
   learn:[
    {h:"Balance of threat", body:[
      {lead:"If states balanced against power alone, they would always ally against the strongest state. They often don’t."},
      "States can respond to a rising power in two main ways. **Balancing** means standing up to it, by building your own strength or forming alliances. [[bandwagoning|Bandwagoning]] means joining it, to share in its success or avoid its anger.",
      "Stephen Walt studied alliances in the Middle East from 1955 to 1979 in *The Origins of Alliances* (1987). He found that states balance more often than they bandwagon. He also found that they balance against **threats**, not against power alone. In his [[balance-of-threat|balance of threat]] theory, a threat has four sources:",
      {list:[
        "**Aggregate power**: population, economy and military strength together.",
        "**Nearness**: a power close by is more dangerous than one far away.",
        "**Offensive capability**: forces built for attack, such as landing ships.",
        "**Perceived intentions**: whether its leaders seem hostile."
      ]},
      {h:"Your turn 1"},
      "Read this invented table. Then write in your notes which state Coastland is more likely to balance against, and which sources of threat decide it. The answer is at the start of the next part.",
      {table:[
        ["Source of threat","Northland","Southmark"],
        ["Aggregate power","Very large","Medium"],
        ["Nearness","Far away","Shares a border"],
        ["Offensive capability","Mostly defensive","Many landing ships"],
        ["Intentions","Friendly statements","Claims Coastland’s islands"]
      ]}
    ]},
    {h:"Bandwagoning for profit, and hedging", body:[
      "**Answer to Your turn 1.** Southmark. Northland has more aggregate power, so a pure balance-of-power reading would point to Northland. But Southmark is near, has offensive capability and shows hostile intentions. Three of Walt’s four sources point to Southmark.",
      "Randall Schweller’s “Bandwagoning for Profit” (1994) replied that many states join the stronger side to **gain**, not out of fear. In his view, **satisfied** states want to keep the order as it is, so they resist a rising power. **Revisionist** states, which want to change the order, may see a rising power as a chance to gain.",
      "Asia-Pacific scholars added a third option. Kuik Cheng-Chwee (2008) described [[strategic-hedging|hedging]] by Malaysia and Singapore toward China. In his account, they combined engagement for economic gain with insurance, such as defense ties with other powers. The aim was not to bet everything on one outcome. Seminars still argue whether hedging is a new category or a mix of balancing and bandwagoning.",
      {h:"Your turn 2"},
      "Invented case: small state Palmera faces a fast-rising neighbor. In your notes, label each policy **balancing**, **bandwagoning** or **hedging**. The answers are at the start of the next part.",
      {ol:[
        "Palmera signs a defense treaty with two other worried neighbors.",
        "Palmera joins the neighbor’s new alliance, hoping for a share of the trade it controls.",
        "Palmera signs a large trade deal with the neighbor and, the same year, holds naval exercises with a distant great power."
      ]}
    ]},
    {h:"Neoclassical realism: the system, filtered at home", body:[
      "**Answer to Your turn 2.** (1) Balancing: an alliance against the rising power. (2) Bandwagoning, and for profit, in Schweller’s sense. (3) Hedging: engagement plus insurance.",
      "Gideon Rose named [[neoclassical-realism|neoclassical realism]] in 1998. The system sets the pressures on a state. But politics at home works like a **transmission belt** that shapes the response. Norrin Ripsman, Jeffrey Taliaferro and Steven Lobell (2016) group these factors into four kinds: leaders’ images of the world, **strategic culture** (shared beliefs about the use of force), relations between the state and society, and domestic institutions.",
      "Two examples show how this works:",
      {list:[
        "Fareed Zakaria (*From Wealth to Power*, 1998) asked why the United States grew its influence abroad slowly after 1865, although it was already rich. His answer: the federal government could not yet draw on the country’s wealth. **National power** was great, but **state power** was weak.",
        "Randall Schweller (*Unanswered Threats*, 2006) explained why some states **underbalance**: they respond weakly to a clear threat. In his account, divided elites can block the taxes or alliances that balancing needs."
      ]},
      {tip:"Waltz said his theory explains patterns in the system, not one government’s choices. Neoclassical realists keep his system and add the inside of the state, so that they can explain particular foreign policies."}
    ]},
    {h:"Power shifts and Thucydides’s Trap", body:[
      "A related group of theories studies **power shifts**. A. F. K. Organski’s [[power-transition-theory|power transition theory]] (1958) and Robert Gilpin’s *War and Change in World Politics* (1981) argue that danger peaks when a rising power nears a declining leader.",
      "Graham Allison popularized the idea as [[thucydides-trap|“Thucydides’s Trap”]] in *Destined for War* (2017). His team listed 16 cases over 500 years in which a rising power challenged a ruling one. They counted 12 that ended in war.",
      "A count like this depends on **coding**: the rules for which cases go on the list and what counts as war. Critics question how Allison chose and coded the cases. For example, some ask whether a long rivalry should count as one case or several.",
      {h:"Your turn 3"},
      "Work out the share yourself. Open the Formula Lab practice sheet and tap **Clear the sheet** (if your sheet already has data, tap it again to confirm). Tap A1, type `16` and tap **Enter**. In A2 type `12`. In A3 type `=A2/A1*100`. Expected: **75**, so 75% of the cases ended in war. Now suppose a critic argues that two of the war cases were miscoded and should leave the list. In A4 type `=(A2-2)/(A1-2)*100`. Round to one decimal place. Use your browser’s Back button to return. The answer and what it means are at the start of the next part.",
      {lab:"practice", t:"Your turn 3: how coding changes a share (practice sheet)"}
    ]},
    {h:"Is realism still distinct? The critics", body:[
      "**Answer to Your turn 3.** A4 shows 71.42857…, so **71.4%** to one decimal place: 10 wars in 14 cases. The share falls only a little, but a short list is sensitive to every coding choice. Read such numbers with care.",
      "Two critiques of realism as a whole come up often. Jeffrey Legro and Andrew Moravcsik asked “Is Anybody Still a Realist?” (1999). They argued that realists had added so many factors from inside states, such as ideas and domestic groups, that realism lost what made it different from other theories.",
      "John Vasquez (1997) called the realist program “degenerating”. In Lakatos’s terms, this means it saves itself after each failed prediction by adding a new idea, instead of predicting new facts.",
      "Realists reply that the system still sets the limits within which the other factors work. They add that wars and great-power rivalries keep returning.",
      {ex:"Invented case: Coastland faces a fast-growing neighbor, Highland. “Realism predicts Coastland will balance” means little until you say which realism.\n• Offensive realism: Coastland balances hard, or passes the buck to a stronger state.\n• Defensive realism: it balances only as much as it needs to and looks for reassurance.\n• Balance of threat: it depends on Highland’s nearness, offensive forces and stated intentions, not its size alone.\n• Neoclassical realism: it depends on whether Coastland’s divided elites can agree and raise the money.", label:"Worked example: deriving expectations from the realisms (1 of 2)"}
    ]},
    {h:"From expectations to evidence", body:[
      {ex:"Next, turn each expectation into something you can observe: defense budgets, new alliances, troop positions, official statements, votes in parliament. Then name an observation that would separate the branches. For example: “Balance of threat: Coastland balances only after Highland moves offensive forces to the border. Evidence: deployment data, and Coastland’s defense reports before and after.”\n**Common mistake:** writing “realism explains Coastland’s balancing” after the event. If some branch can explain every outcome, the claim can’t be tested. That is Vasquez’s complaint.", label:"Worked example: deriving expectations from the realisms (2 of 2)"},
      {key:"Realism is most useful as a set of rival claims that can be tested against each other, not as one view that explains everything."}
    ]},
    {h:"Key terms", body:[
      {terms:["balance-of-threat","bandwagoning","strategic-hedging","neoclassical-realism","power-transition-theory","thucydides-trap"]}
    ]}
   ],
   try:[
    {id:"e4u2-l7-x2", after:1, type:"mcq", q:"In Schweller’s “Bandwagoning for Profit” (1994), which kind of state is most likely to join a rising power to gain from it?", options:[
      {t:"A revisionist state that wants to change the existing order", ok:true, why:"Schweller argued that revisionist states may see a rising power as an opportunity, while satisfied states resist it."},
      {t:"A satisfied state that wants to keep the existing order as it is", why:"Satisfied states have most to lose from a rising challenger, so Schweller expects them to resist it."},
      {t:"Any state that feels very afraid", why:"Schweller’s point was that bandwagoning is often about gain, not fear."},
      {t:"Only great powers far from the region", why:"Schweller’s argument is about the goals of states, not their distance or size."}
    ]},
    {id:"e4u2-l7-x3", after:2, type:"mcq", q:"Why can neoclassical realism explain one government’s slow response to a threat, when Waltz’s theory says it can’t?", options:[
      {t:"It adds factors inside the state, such as divided elites", ok:true, why:"Neoclassical realists keep Waltz’s system but add transmission belts at home. That lets them explain particular foreign policies, such as underbalancing."},
      {t:"It drops anarchy and the international system altogether", why:"It keeps the system as the main source of pressure. It adds politics at home; it doesn’t remove the system."},
      {t:"It says human nature alone decides foreign policy", why:"That is closer to classical realism. Neoclassical realism looks at institutions, elites and leaders’ images inside a state."},
      {t:"It assumes all states respond to threats in the same way", why:"The opposite: it explains why states facing the same pressure respond differently."}
    ]},
    {id:"e4u2-l1-x5", after:3, type:"match", q:"Match each scholar to the claim they are known for.", pairs:[
      ["Stephen Walt (1987)","States balance against threats: power, nearness, offensive capability and intentions","Walt’s balance of threat refined the balance of power."],
      ["Randall Schweller (1994)","Revisionist states often bandwagon for profit, not out of fear","“Bandwagoning for Profit” brought revisionist motives back in."],
      ["Kuik Cheng-Chwee (2008)","Smaller states can hedge, mixing engagement with insurance","Kuik studied Malaysia’s and Singapore’s responses to a rising China."],
      ["Gideon Rose (1998)","Named neoclassical realism: system pressures filtered through politics at home","His review article in *World Politics* gave the branch its name."],
      ["Graham Allison (2017)","Counted 12 wars in 16 cases of a rising power challenging a ruling one","*Destined for War* popularized “Thucydides’s Trap”."]
    ]},
    {id:"e4u2-l7-x1", after:3, type:"number", q:"In Allison’s list of 16 cases, 4 ended without war. What percentage of the cases ended without war?", answer:25, tol:0, unit:"%", why:"4 ÷ 16 × 100 = 25. So 25% ended without war, and 75% (12 of 16) ended in war.", wrongs:[{v:75, why:"75% is the share that ended **in** war (12 of 16). The question asks about the cases that ended without war."},{v:4, why:"4 is the number of cases, not the percentage. Divide 4 by 16 and multiply by 100."},{v:0.25, why:"0.25 is the share as a decimal. Multiply by 100 to get a percentage: 25%."}]},
    {id:"e4u2-l1-x6", after:4, type:"mcq", q:"A scholar explains a war by the ruling party’s ideology, a coalition of groups at home and popular nationalism, and calls the explanation realist. Which critique would Legro and Moravcsik (1999) make?", options:[
      {t:"Realism that absorbs all these loses its distinct core", ok:true, why:"If realism absorbs ideology, domestic coalitions and nationalism, it loses what made it different from other theories. That was the argument of “Is Anybody Still a Realist?”."},
      {t:"Realism should never use evidence from inside states", why:"Neoclassical realists do use domestic factors; the critique is about whether these become the main explanation."},
      {t:"Wars can only be explained by human nature", why:"That is closer to early classical realism, and it is not Legro and Moravcsik’s point."},
      {t:"Realism is true by definition, so the explanation must be right", why:"A critique asks whether an explanation fits the theory’s claims, not whether the theory is true by definition."}
    ]},
    {id:"e4u2-l1-x7", after:4, type:"spot", q:"A classmate’s seminar notes on realism. Tap the claims that are wrong.", ask:"wrong", parts:[
      {t:"Herz named the security dilemma in 1950.", flag:false, why:"Accurate: John Herz, “Idealist Internationalism and the Security Dilemma”, *World Politics*, 1950."}," ",
      {t:"Waltz argued that human nature is the root cause of war between states.", flag:true, why:"That is classical realism. Waltz’s structural theory explains recurring patterns by the anarchic system, not human nature."}," ",
      {t:"Mearsheimer thinks global hegemony is out of reach, so great powers aim at regional hegemony.", flag:false, why:"Accurate: the “stopping power of water” is his reason."}," ",
      {t:"Neoclassical realism ignores politics at home.", flag:true, why:"The opposite: it adds domestic factors as “transmission belts” between system pressures and policy."}," ",
      {t:"Allison found that every case of a rising power challenging a ruling one ended in war.", flag:true, why:"He counted 12 wars in 16 cases; four ended without war."}," ",
      {t:"Carr warned against pure realism as well as utopianism.", flag:false, why:"Accurate: he called pure realism sterile."}
    ]}
   ],
   apply:{intro:"Use these tools on public sources. There are no right conclusions, only clear reasoning with evidence.", tasks:[
    {t:"Balancing, bandwagoning or hedging?", how:["Find one recent official statement (a speech, a defense report or a joint statement) in which a government describes a partnership with a larger power.","List the words that suggest balancing (deterrence, unity against a threat), bandwagoning (joining the stronger side for gain or safety) or hedging (keeping options open).","Use Walt’s four sources of threat: which ones does the statement point to?"], write:"The statement and source… Words that suggest each option… Walt’s four sources… My reading, and what would change my mind…"},
    {t:"Seminar questions", how:["Does neoclassical realism rescue realism or, as Legro and Moravcsik argued, dissolve it?","Is hedging a new strategy or a new word for an old mix?","Pick one and write a paragraph: your claim, one piece of evidence, one counter-argument and your reply."], write:"My question… Claim… Evidence… Counter-argument… Reply…"}
   ], proof:"One real statement classified with Walt’s four sources, and a seminar paragraph."},
   read:[
    {book:"eirt", where:"Chapter 1 “Realism” (Sandrina Antunes and Isabel Camisão)", note:"Read it for its case and its section on realism’s critics."}
   ]
  },
  /* ===================== LESSON 4 · Liberalism: interdependence and institutions ===================== */
  {id:"e4u2-l2", title:"Liberalism: interdependence and institutions", minutes:90,
   hook:{q:"In 1945 the economist Albert Hirschman wrote about trade between a large country and a small one. What did he argue?", options:["Trade always makes both sides equally peaceful","The large country can gain influence over the small one","Small countries should never trade with large ones","Trade has no effect on politics"], answer:1, reveal:"**The large country can gain influence.** Hirschman showed that ties between economies are rarely equal, and the side that needs the trade less can use it as a tool. This lesson goes inside the liberal family: interdependence, and the institutions that help states cooperate."},
   goals:[
     "Tell apart the commercial, republican, institutional and preference-based strands of liberalism",
     "Use the two-level game to explain a negotiator’s position",
     "Calculate trade shares and explain how unequal interdependence creates power",
     "Explain weaponized interdependence: the panopticon and chokepoint effects",
     "Define an international regime and explain why institutions can last after hegemony"
   ],
   learn:[
    {h:"Liberalism is a family too", body:[
      {lead:"Like realism, liberalism is a family of rival theories. Its members share one starting point: cooperation between states is possible, and what happens inside and between societies shapes how states act."},
      "Scholars usually separate four strands, because each makes its own claim that can be tested:",
      {table:[
        ["Strand","Core claim"],
        ["Commercial","Trade and investment raise the cost of conflict"],
        ["Republican","Governments at home shape foreign policy"],
        ["Institutional","Rules and organizations help states cooperate"],
        ["Preference-based","What groups in society want drives states"]
      ]},
      "Andrew Moravcsik’s “Taking Preferences Seriously” (1997) set out the last strand. In his theory, a state represents groups inside it, such as businesses, unions and voters. Their **preferences**, meaning what they want, decide what the state wants. For Moravcsik, what states want matters more than how much power they have. The article itself names three variants of liberal theory: ideational, commercial and republican. In his view, they are all versions of one preference-based theory, so the strands in the table overlap.",
      "Robert Putnam (1988) described a [[two-level-game|two-level game]]. A negotiator bargains with foreign governments at one level. At the other level, any deal must win approval at home, from a parliament or voters. A negotiator can even use limits at home to win concessions abroad: “My parliament will never accept that.”",
      {h:"Your turn 1"},
      "Invented case: at climate talks, Minister Okafor tells the other side: “My coalition partners will leave the government if I accept a coal ban before 2040.” In your notes, write (a) the two levels she is bargaining at, and (b) how her statement could help her get a better deal. The answer is at the start of the next part."
    ]},
    {h:"Interdependence cuts both ways", body:[
      "**Answer to Your turn 1.** (a) Level one: the other governments at the talks. Level two: her coalition partners at home. (b) By showing that her hands are tied at home, she can push the others to offer more, for example a later date or help with the cost.",
      "Robert Keohane and Joseph Nye (1977) described [[complex-interdependence|complex interdependence]]: relations with many channels between societies, no fixed ranking of issues, and little role for military force. They separated two kinds of dependence. **Sensitivity** is how quickly and how much one country is affected by changes in another. **Vulnerability** is how costly it would be to break the tie and find other options.",
      "Interdependence is a source of **power** as well as restraint. Albert Hirschman made this case in 1945. A large economy can gain influence over small partners that depend on it more than it depends on them.",
      {h:"Your turn 2"},
      "See Hirschman’s point with numbers. Invented case: small Country S exports goods worth 50 billion dollars a year, and 30 billion of that goes to big Country B. Country B exports 1,500 billion dollars a year, and 30 billion of that goes to S. It is the same trade flow, seen from both sides.",
      "Open the Formula Lab practice sheet and tap **Clear the sheet** (if your sheet already has data, tap it again to confirm). In A1 type `30` and tap **Enter**. In A2 type `50`. In A3 type `=A1/A2*100`. Expected: **60**. In B1 type `30`. In B2 type `1500`. In B3 type `=B1/B2*100`. Expected: **2**. Use your browser’s Back button to return. In your notes, write one sentence on which country has more power over the other, and why. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: the same trade from both sides (practice sheet)"}
    ]},
    {h:"Weaponized interdependence", body:[
      "**Answer to Your turn 2.** B has more power over S. Trade with B is 60% of S’s exports, but trade with S is only 2% of B’s. If the trade stopped, S would lose far more. B could use that threat to get its way.",
      "Henry Farrell and Abraham Newman updated the idea for a world of networks in “Weaponized Interdependence” (2019). Global finance, data and supply chains run through a few **hubs**, such as a payment-messaging network or a key factory. A state with legal control over a hub gains two powers. In [[weaponized-interdependence|weaponized interdependence]], they are:",
      {list:[
        "**The panopticon effect**: it can watch the traffic that passes through the hub.",
        "**The chokepoint effect**: it can cut others off from the hub."
      ]},
      {ex:"In the 2000s, observers described relations between China and Japan as “politically cold, economically hot” (in Japanese, 政冷経熱, *seirei keinetsu*). There were disputes over history and territory, alongside booming trade and investment. A commercial liberal reads the booming trade as a brake on conflict. A reader of Hirschman or of Farrell and Newman asks whether dependence could become a tool of pressure. The phrase shows why seminars argue over whether trade restrains or empowers.", label:"Worked example: cold politics, hot economics"}
    ]},
    {h:"Regimes: rules in one area", body:[
      "Stephen Krasner gave the classic definition in 1982. An [[international-regime|international regime]] is a set of “principles, norms, rules, and decision-making procedures around which actors’ expectations converge in a given area”. In plain words, it is the shared rules that states expect each other to follow in one issue area. Civil aviation, fisheries and the ozone layer each have one, whether or not one organization runs it.",
      "The four parts go from general to specific:",
      {list:[
        "A **principle** is a belief about facts and causes, such as “these chemicals damage the ozone layer”.",
        "A **norm** is a standard of behavior: what states ought to do.",
        "A **rule** says exactly what is required or forbidden.",
        "A **decision-making procedure** says how the group makes and changes choices."
      ]},
      {h:"Your turn 3"},
      "These four statements describe the ozone regime built around the Montreal Protocol (1987). In your notes, label each one **principle**, **norm**, **rule** or **procedure**. The answers are at the start of the next part.",
      {ol:[
        "Developed countries had to end production of the main CFC chemicals by 1 January 1996.",
        "If the parties cannot reach consensus on adjusting the controls, a two-thirds majority can decide, if it includes majorities of both developed and developing parties.",
        "Certain human-made chemicals destroy the ozone layer, which protects life from harmful sunlight.",
        "States should cut and finally end their use of chemicals that harm the ozone layer."
      ]}
    ]},
    {h:"After hegemony: why institutions last", body:[
      "**Answer to Your turn 3.** (1) Rule: an exact requirement with a date. (2) Procedure: how decisions are made. (3) Principle: a belief about cause and effect. (4) Norm: a standard of what states ought to do.",
      "[[hegemonic-stability-theory|Hegemonic stability theory]] held that an open world economy needs one dominant power, a **hegemon**, willing to keep it stable. It built on Charles Kindleberger’s history of the 1930s (1973), and Robert Gilpin developed it. If the theory is right, the decline of US dominance in the 1970s should have brought collapse.",
      "{{robert-keohane|Robert Keohane}}’s *After Hegemony* (1984) argued that institutions **persist** after hegemony. They keep doing useful work: they provide information, lower the costs of making deals and link issues together. This lengthens what Robert Axelrod called the [[shadow-of-the-future|shadow of the future]]: the expectation of meeting again, which makes cooperating now worthwhile (see {{neoliberal-institutionalism}}).",
      "This started the **neo-neo debate** between neorealists and neoliberal institutionalists. Both sides accepted anarchy and rational states. They argued about [[relative-gains|relative gains]]: realists said states worry about who gains more, which makes cooperation hard. Mearsheimer’s “The False Promise of International Institutions” (1994/95) said institutions mostly reflect great-power interests. Keohane and Lisa Martin replied (1995) that states would hardly invest so much in institutions if they made no difference.",
      {ex:"After the 1997–98 Asian financial crisis, the ASEAN+3 finance ministers launched the Chiang Mai Initiative in May 2000. ASEAN+3 meant the then ten ASEAN members plus China, Japan and South Korea. The initiative is a network of currency swap agreements: members promise to lend each other foreign currency in a crisis. An institutionalist sees a regime built to lower the costs of cooperation. A realist asks whose money and whose rules it rests on.", label:"Worked example: a regime born from a crisis"},
      {key:"Liberals see ties and rules as ways to make cooperation possible. Hirschman and Farrell and Newman show that the same ties can also be tools of power."}
    ]},
    {h:"Key terms", body:[
      {terms:["two-level-game","complex-interdependence","weaponized-interdependence","international-regime","hegemonic-stability-theory","shadow-of-the-future"]}
    ]}
   ],
   try:[
    {id:"e4u2-l2-x1", after:0, type:"sort", q:"Which strand of liberalism does each claim come from?", buckets:["Commercial","Republican","Institutional"], items:[
      {t:"Rising trade between two rivals raises the cost of any war between them.", b:0, why:"Trade ties are the commercial strand’s core mechanism."},
      {t:"Leaders who must face voters and parliaments find costly wars harder to start.", b:1, why:"Governments at home shaping foreign policy is the republican strand."},
      {t:"A monitoring body that publishes who keeps the rules makes cheating less tempting.", b:2, why:"Rules and organizations that help states cooperate are the institutional strand."},
      {t:"A standing forum lowers the cost of negotiating each new deal.", b:2, why:"A body that makes cooperation easier belongs to the institutional strand."},
      {t:"Firms with investments abroad lobby their governments against conflict with host countries.", b:0, why:"Economic ties creating interests in peace is commercial liberalism."}
    ]},
    {id:"e4u2-l2-x2", after:2, type:"mcq", q:"A state whose banks run a payment-messaging network used worldwide threatens to cut a rival’s banks off from it. Which idea fits best?", options:[
      {t:"Weaponized interdependence: control of a hub creates a chokepoint", ok:true, why:"Farrell and Newman (2019) showed how control over hubs in global networks becomes a tool of pressure."},
      {t:"Complex interdependence shows that force has no role, so the threat cannot matter", why:"Keohane and Nye described an ideal type, and this is economic, not military, pressure. Interdependence can be used as power."},
      {t:"The shadow of the future makes the threat impossible", why:"The shadow of the future is about expecting to meet again. It doesn’t stop a state from using a hub as a weapon."},
      {t:"Hegemonic stability theory says only the hegemon may join networks", why:"The theory is about who keeps an open economy stable, not who may join networks."}
    ]},
    {id:"e4u2-l2-x8", after:2, type:"explain", q:"A small country sends most of its exports to one large neighbor. Its banks make payments through a messaging network based in a third country that buys little from it. Explain how a commercial liberal would read these ties. Then explain the two different ways, from Hirschman and from Farrell and Newman, in which they could be used against the small country.", size:"3–5 sentences", hint:"One kind of power comes from who depends more; the other from who controls the hub.", model:"A commercial liberal sees the heavy trade as a brake on conflict, because a quarrel would cost both sides too much. But interdependence is also a source of power. Hirschman’s point is about unequal dependence: the small country needs its neighbor’s market more than the neighbor needs its goods, so the neighbor gains influence. Farrell and Newman’s point is about networks: the third country controls the hub the banks use, so it can watch their payments (the panopticon effect) or cut them off (the chokepoint effect), even though it buys little from them. The same ties can restrain conflict or become tools of pressure.", points:["Explains the commercial liberal view that trade raises the cost of conflict", "Applies Hirschman: the neighbor gains influence because the small country depends on it more", "Applies Farrell and Newman: control of the hub lets the third country watch or cut off payments", "Notes that the third country’s power comes from the hub, not from trade volume", "Concludes that the same ties can restrain conflict or give power"]},
    {id:"e4u2-l2-x3", after:3, type:"mcq", q:"Using Krasner’s definition, which of these is best described as an international regime?", options:[
      {t:"Shared rules on ozone-harming chemicals", ok:true, why:"Many states follow the same principles, norms, rules and decision procedures here, built around the Montreal Protocol. A regime is that set in one issue area."},
      {t:"A single joint statement after a two-day summit", why:"One statement may add to a regime, but on its own it isn’t a set of shared expectations and procedures."},
      {t:"One country’s export-control law", why:"A national law is domestic; a regime is shared among states."},
      {t:"A company’s internal code of conduct", why:"A private code may matter, but it isn’t a set of rules around which states’ expectations meet."}
    ]},
    {id:"e4u2-l2-x4", after:4, type:"mcq", q:"In the 1970s many expected the post-war economic institutions to weaken as US dominance declined. What was Keohane’s answer in *After Hegemony* (1984)?", options:[
      {t:"Institutions can persist without a hegemon", ok:true, why:"They keep providing information and lowering the costs of cooperation. Once built, institutions are cheaper to keep than to rebuild, so states keep them for their own reasons."},
      {t:"Institutions would collapse, just as hegemonic stability theory predicted", why:"That was the expectation Keohane challenged."},
      {t:"A new hegemon would quickly replace the United States", why:"Keohane’s argument didn’t depend on a new hegemon; it explained cooperation “after hegemony”."},
      {t:"Institutions only matter between democracies", why:"Keohane’s argument is about rational states in general, not the kind of government."}
    ]}
   ],
   apply:{intro:"Look for liberal mechanisms, and their limits, in public sources. No accounts or purchases are needed.", tasks:[
    {t:"Anatomy of a regime", how:["Choose one issue area: civil aviation, ocean fisheries in your region, postal services or the ozone layer.","Using the official website of the main treaty or organization, find one principle, one norm, one rule and one decision-making procedure.","Note what happens when a state breaks the rules."], write:"Issue area and source… Principle… Norm… Rule… Procedure… What happens to rule-breakers…"},
    {t:"Follow one chokepoint", how:["Pick an everyday product (a phone, a medicine, a bag of rice).","Note one stage of its production or payment that runs through few countries or firms.","Ask who could use that hub to put pressure on others, and who would be vulnerable."], write:"The product… The hub… Who could apply pressure… Who is vulnerable…"},
    {t:"Seminar question", how:["Can institutions be independent of the powers that created them? Write a paragraph with your claim, one piece of evidence, one counter-argument and your reply."], write:"My claim… Evidence… Counter-argument… My reply…"}
   ], proof:"Notes on one regime’s four parts, one chokepoint, and a seminar paragraph."},
   read:[
    {book:"eirt", where:"Chapter 2 “Liberalism” (Jeffrey W. Meiser)", note:"Read it for the strands of liberalism and its case on US–Mexico relations."},
    {book:"eir", where:"Chapter 4 “International Relations Theory” (Dana Gold and Stephen McGlinchey)", note:"A short refresher on liberalism alongside the other theories."}
   ]
  },
  /* ===================== LESSON 5 · The democratic peace and the liberal order ===================== */
  {id:"e4u2-l8", title:"The democratic peace and the liberal order", minutes:90,
   hook:{q:"The democratic peace goes back to Kant’s *Perpetual Peace* (1795). When did the first statistical study claim that states with elected governments don’t fight each other?", options:["1795, in Kant’s essay","1964, in a small sociology journal","1983, in Michael Doyle’s article","1993, in Bruce Russett’s book"], answer:1, reveal:"**1964.** Dean Babst published it in *The Wisconsin Sociologist*. The idea took off in IR only two decades later. This lesson follows the democratic peace from its claims to its critics, then looks at the debate over the liberal international order."},
   goals:[
     "Tell the dyadic claim from the monadic claim, and say which evidence bears on each",
     "Explain the norms and institutions explanations, and the Kantian tripod",
     "Match five lines of criticism to their authors",
     "Test the dyadic claim on a hard case step by step",
     "Explain Ikenberry’s account of liberal order and the main critiques of it"
   ],
   learn:[
    {h:"Two claims, not one", body:[
      {lead:"“Democracies are peaceful” sounds like one claim. Researchers split it into two, and the evidence for each is very different."},
      "The [[dyadic-monadic|dyadic]] claim is about **pairs** of states: democracies very rarely fight each other. The **monadic** claim is about single states: democracies are more peaceful in general. Evidence for the dyadic claim is strong. Evidence for the monadic claim is weaker and disputed, because democracies have fought many wars against non-democracies.",
      "Michael Doyle made the classic argument in “Kant, Liberal Legacies, and Foreign Affairs” (1983) and “Liberalism and World Politics” (1986). He argued that liberal states have formed a **separate peace** among themselves since the late 1700s. He also warned of **liberal imprudence**: crusades and aggression by liberal states toward non-liberal ones.",
      {h:"Your turn 1"},
      "In your notes, write **dyadic** or **monadic** for the claim each piece of evidence speaks to. The answers are at the start of the next part.",
      {ol:[
        "Two neighboring democracies have settled every border quarrel for a century without war.",
        "A democracy has fought three wars against non-democratic states in fifty years.",
        "A study finds that democracies start wars, of any kind, less often than other states."
      ]}
    ]},
    {h:"Why might democracies not fight each other?", body:[
      "**Answer to Your turn 1.** (1) Dyadic: a pair of democracies. (2) Monadic: it is evidence against the claim that democracies are more peaceful in general, and says nothing about pairs. (3) Monadic: it is about democracies in general.",
      "Zeev Maoz and Bruce Russett (1993) tested two explanations. In the **norms** explanation, democracies settle quarrels at home by compromise, and they expect other democracies to do the same abroad. In the **institutions** explanation, leaders who face elections, parliaments and a free press find a costly war hard to start. Maoz and Russett found support for both, and more for the norms account.",
      "Russett and John Oneal’s *Triangulating Peace* (2001) widened the claim into a “Kantian peace” with three legs:",
      {fig:'<svg viewBox="0 0 340 300"><polygon class="d-soft" points="170,52 50,236 290,236" fill="none" stroke-width="2"/><rect class="d-lup" x="95" y="12" width="150" height="54" rx="8" stroke-width="2"/><text x="170" y="36" text-anchor="middle">Democracy</text><text class="s" x="170" y="55" text-anchor="middle">shared norms, voters</text><rect class="d-gold" x="6" y="210" width="150" height="54" rx="8" stroke-width="2"/><text x="81" y="234" text-anchor="middle">Interdependence</text><text class="s" x="81" y="253" text-anchor="middle">trade and investment</text><rect class="d-sage" x="184" y="210" width="150" height="54" rx="8" stroke-width="2"/><text x="259" y="234" text-anchor="middle">International</text><text class="s" x="259" y="253" text-anchor="middle">organizations</text><text x="170" y="150" text-anchor="middle">Less likely</text><text x="170" y="168" text-anchor="middle">to fight</text><text class="s" x="170" y="290" text-anchor="middle">Russett and Oneal: each leg adds to peace.</text></svg>', alt:"A triangle with three corners: democracy (shared norms and voters), interdependence (trade and investment) and international organizations. In the middle: less likely to fight. A note says Russett and Oneal argued each leg adds to peace.", cap:"The “Kantian tripod” of *Triangulating Peace* (2001), named after Kant’s three conditions for peace."},
      "John Owen (1994) added a twist. In his view, the peace holds only when democracies **see** each other as liberal. How each side sees the other matters as much as how it is governed."
    ]},
    {h:"Five lines of criticism", body:[
      "Five critiques come up in almost every seminar:",
      {ol:[
        "**Near misses.** Christopher Layne’s “Kant or Cant” (1994) studied crises between democracies, such as Britain and France at Fashoda in 1898. He argued that power and interest, not shared democracy, decided how they ended.",
        "**Chance.** David Spiro (1994) argued that democracies were few for most of history. So peace between them may not be statistically significant.",
        "**Weak causal logic.** Sebastian Rosato (2003) argued that the proposed mechanisms, such as trust between democracies and accountable leaders, don’t hold up when examined case by case.",
        "**Other causes.** Erik Gartzke’s [[capitalist-peace|capitalist peace]] (2007) argued that market economies and shared interests explain much of the pattern.",
        "**Transitions.** Edward Mansfield and Jack Snyder (*Electing to Fight*, 2005) found that states partway through a change to democracy can be especially likely to go to war."
      ]},
      {h:"Your turn 2"},
      "Read this summary of Layne’s case. In your notes, write (a) his claim in one sentence and (b) the evidence he uses. The answer is at the start of the next part.",
      {ex:"In 1898 British and French forces met at Fashoda, on the Nile. Both countries had elected parliaments. Layne found that British leaders and newspapers did not treat France as a fellow democracy they could trust. Britain threatened war, and France backed down because its navy was weaker and it feared Germany. Layne concluded that power and national interest, not shared democracy, kept the peace.", label:"Your turn 2: Layne on Fashoda"}
    ]},
    {h:"A hard case: Kargil, 1999", body:[
      "**Answer to Your turn 2.** (a) Claim: peace between democracies in crises comes from power and national interest, not from shared democracy. (b) Evidence: in the Fashoda crisis, Britain did not treat France as a trusted fellow democracy, and France backed down because of its weaker navy and its fear of Germany.",
      "Hard cases test the definitions. The Kargil conflict of 1999 between India and Pakistan is often discussed. Here is how to test it step by step.",
      {ex:"**Step 1. Is it a war on the theory’s own terms?** Many studies use a threshold of 1,000 battle deaths. The fighting lasted from May to July 1999, and most accounts put the dead at several hundred soldiers on each side. So the case is near the line. Record which dataset you use and how it codes the conflict.\n**Step 2. Were both states democracies at the time?** India was. Pakistan had an elected prime minister, Nawaz Sharif. But on 12 October 1999 General Pervez Musharraf seized power. A dataset that records each country once a year may code Pakistan’s 1999 as military rule, though an elected government held office during the fighting.", label:"Worked example: testing the dyadic claim (1 of 2)"},
      {ex:"**Step 3. Does the mechanism fit?** Rosato and Owen ask whether the theory’s causal story holds. Did elected leaders control the decision? Many accounts say the army planned the operation. They also say Sharif accepted a US call to pull back, against the wishes of many in Pakistan’s army.\n**Result:** “Kargil is a hard case, not a clear refutation. Whether it counts depends on the death threshold and on how a dataset dates Pakistan’s change of regime. The more telling point is that the army, not the elected government, appears to have driven the decision, so the democratic mechanism was weak.”\n**Common mistake:** treating one case as proof either way without checking the coding rules.", label:"Worked example: testing the dyadic claim (2 of 2)"},
      {h:"Your turn 3"},
      "Now use the same three steps on another hard case. Britain declared war on Finland in December 1941, during the Second World War, because Finland was fighting alongside Germany against the Soviet Union. Both Britain and Finland had elected parliaments. There was almost no direct fighting between British and Finnish forces. In your notes, write 3–5 sentences: does this case count against the dyadic claim? Use this checklist:",
      {list:["Step 1: is it a war on the theory’s terms?","Step 2: were both sides democracies?","Step 3: did the democratic mechanism have a chance to work, and why or why not?","A conclusion that keeps coding and mechanism apart"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Liberal order: Ikenberry and his critics", body:[
      "**Answer to Your turn 3 (a model).** On paper this is a war between two democracies, since war was formally declared. But with almost no fighting, it falls far below a 1,000-battle-death threshold, so most datasets would not count it as a war between them. Both states were democracies. The decision came from a wider world war and Britain’s alliance with the Soviet Union, not from a direct quarrel between the two. So it is a weak test: it shows how much the result depends on coding rules, and it doesn’t clearly count against the dyadic claim.",
      "G. John Ikenberry’s *After Victory* (2001) compared the peace settlements after 1815, 1919, 1945 and the end of the Cold War. In his account, winners that bind themselves through institutions, practicing **strategic restraint**, make their power less threatening. Such orders last longer. *Liberal Leviathan* (2011) called the order the United States led after 1945 both liberal and **hierarchical**. It argued that the order’s troubles were a crisis of authority, not of its principles.",
      "Asia complicates the story. Victor Cha (2009/10) explained why US alliances in East Asia took a **hub-and-spokes** form: separate two-country alliances, not one multilateral alliance like NATO. In his account, it was partly a “powerplay” to restrain allies as well as to deter enemies.",
      "Critics come from several directions. Mearsheimer’s “Bound to Fail” (2019) argued that the liberal order of the 1990s overreached. Amitav Acharya’s *The End of American World Order* (2014) argued that the order was never as global as claimed, and that a **multiplex** world of many actors and ideas is emerging. Marxist and postcolonial critics note that the order existed alongside empire, coups and unequal economic rules. Defenders reply that its institutions spread because many states besides the United States gained from them. As of 2026, how to describe the order and its future is an open scholarly debate.",
      {key:"Each liberal strand makes its own testable claim. A critique of one, such as the democratic peace, is not a critique of all."}
    ]},
    {h:"Key terms", body:[
      {terms:["dyadic-monadic","capitalist-peace"]}
    ]}
   ],
   try:[
    {id:"e4u2-l2-x6", after:0, type:"mcq", q:"Kenji points out that democracies have fought many wars against non-democracies. Which claim does this evidence challenge?", options:[
      {t:"The monadic claim that democracies are more peaceful in general", ok:true, why:"Wars between democracies and non-democracies are evidence against the monadic claim, not the dyadic one."},
      {t:"The dyadic claim that democracies rarely or never fight each other", why:"The dyadic claim is only about pairs of democracies, so these wars don’t count against it."},
      {t:"Hegemonic stability theory", why:"That theory is about who keeps the world economy stable, not about the kind of government and war."},
      {t:"Complex interdependence", why:"Kenji’s point concerns the kind of government and war, not interdependence."}
    ]},
    {id:"e4u2-l8-x1", after:1, type:"mcq", q:"A researcher finds that two democracies in a crisis stepped back mainly because each leader feared losing the next election if the country went to war. Which explanation does this evidence support most?", options:[
      {t:"The institutions explanation: elections make costly wars hard to start", ok:true, why:"Fear of voters is a constraint from democratic institutions. Maoz and Russett tested this against the norms explanation."},
      {t:"The norms explanation: democracies expect each other to settle by compromise", why:"The norms account rests on shared habits of compromise. Here the leaders acted from fear of the voters, which is an institutional constraint."},
      {t:"Gartzke’s capitalist peace", why:"Gartzke points to markets and shared interests. This evidence is about elections."},
      {t:"Layne’s claim that power decided the crisis", why:"Layne points to the military balance and national interest. This evidence is about voters."}
    ]},
    {id:"e4u2-l2-x5", after:2, type:"match", q:"Match each critic of the democratic peace with their argument.", pairs:[
      ["Christopher Layne (1994)","Crises between democracies such as Fashoda (1898) were settled by power and interest","“Kant or Cant” used near-war crises between democracies."],
      ["David Spiro (1994)","With so few democracies, the peace may be due to chance","He questioned the pattern’s statistical significance."],
      ["Sebastian Rosato (2003)","The proposed causal mechanisms don’t hold up case by case","“The Flawed Logic of Democratic Peace Theory” targeted the mechanisms."],
      ["Erik Gartzke (2007)","Market economies and shared interests explain much of the pattern","He called this the capitalist peace."],
      ["Mansfield and Snyder (2005)","States partway through a change to democracy can be especially war-prone","*Electing to Fight* studied democratizing states."]
    ]},
    {id:"e4u2-l2-x7", after:4, type:"spot", q:"A student summary of the debate on liberal order. Tap the claims that are wrong.", ask:"wrong", parts:[
      {t:"Ikenberry argues that winners who bind themselves through institutions make their power less threatening.", flag:false, why:"Accurate: this is the core of *After Victory* (2001)."}," ",
      {t:"In *Liberal Leviathan* he describes the post-1945 order as free of any hierarchy.", flag:true, why:"He calls it liberal **and hierarchical**: built around US leadership."}," ",
      {t:"US alliances in East Asia mostly took a hub-and-spokes form.", flag:false, why:"Accurate: separate two-country alliances, which Victor Cha explained partly as a way to restrain allies."}," ",
      {t:"Acharya argues a multiplex world of many actors and ideas is emerging.", flag:false, why:"Accurate: this is the argument of *The End of American World Order* (2014)."}," ",
      {t:"All critics agree the order benefited every state equally.", flag:true, why:"Many critics argue the opposite: that it existed alongside empire, coups and unequal economic rules."}," ",
      {t:"Mearsheimer argued that the liberal order was bound to fail.", flag:false, why:"Accurate: “Bound to Fail” (2019)."}
    ]}
   ],
   apply:{intro:"Test liberal claims against real cases. Encyclopedias and library history books are enough.", tasks:[
    {t:"Test one hard case", how:["Pick one case often debated in the democratic peace literature: Fashoda (1898), Finland and Britain in 1941, or Kargil (1999).","Using an encyclopedia or a history book, note how democratic each side was and whether the clash counts as a war.","Write which critic from this lesson your case would help, and why."], write:"The case… How democratic was each side?… War or not?… Which critic it helps…"},
    {t:"Seminar questions", how:["Is the democratic peace an empirical law, a statistical accident, or a norm that holds while people believe in it?","Did the liberal international order shape East Asia, or did East Asia’s hub-and-spokes system shape a different kind of order?","Pick one and write a paragraph: your claim, one piece of evidence, one counter-argument and your reply."], write:"My question… Claim… Evidence… Counter-argument… Reply…"}
   ], proof:"Notes on one tested hard case, and a seminar paragraph."},
   read:[
    {book:"eirt", where:"Chapter 2 “Liberalism” (Jeffrey W. Meiser)", note:"Reread its sections on the democratic peace and liberal order."}
   ]
  },
  /* ===================== LESSON 6 · Constructivism in depth ===================== */
  {id:"e4u2-l3", title:"Constructivism in depth: Wendt and the logics of action", minutes:85,
   hook:{q:"Alexander Wendt’s famous 1992 article has a title that finishes the sentence “Anarchy is what … make of it”. Which word completes it?", options:["great powers","states","scholars","markets"], answer:1, reveal:"**States.** “Anarchy Is What States Make of It” argued that anarchy alone doesn’t decide how states treat each other. What states come to expect of each other does. The title became the best-known slogan of constructivism. This lesson goes beyond the slogan: how constructivism entered the field, what Wendt argued step by step, and how to test it against rival theories."},
   goals:[
     "Retell the “great debates” story behind constructivism, with the reasons historians question it",
     "Explain Wendt’s three cultures of anarchy and his three degrees of internalization",
     "State two critiques of Wendt",
     "Tell conventional from critical constructivism",
     "Use the logics of consequences, appropriateness and arguing to explain choices"
   ],
   learn:[
    {h:"How constructivism arrived: a contested story", body:[
      {lead:"Textbooks often say constructivism arrived as a “middle ground” in a debate. The story is useful, and contested."},
      "By the late 1980s, neorealists and neoliberal institutionalists agreed on a lot. Both assumed anarchy and rational states with fixed interests. Ole Wæver (1996) called this the **neo-neo synthesis**.",
      "In 1988 Robert Keohane gave the presidential address to the International Studies Association. He contrasted these **rationalist** approaches with what he called **reflective** ones, now usually called reflectivist. Reflective approaches ask where interests and identities come from in the first place. Yosef Lapid (1989) called the new clash IR’s “third debate”. Emanuel Adler’s “Seizing the Middle Ground” (1997) placed {{constructivism}} between the rationalists and the most radical critics."
    ]},
    {h:"A story to read with care", body:[
      "Historians of the field warn against treating this as literal history. Peter Wilson (1998) showed that the interwar “idealists” never formed one school. Brian Schmidt (1998) found a continuous conversation about anarchy and sovereignty since the 1800s, not a neat series of debates. And the story is set almost entirely in Britain and the United States.",
      {key:"Use the “great debates” as a map of arguments, not as a record of what happened, and ask who drew the map."}
    ]},
    {h:"Wendt: anarchy is what states make of it", body:[
      "{{alexander-wendt|Alexander Wendt}} built his argument in steps. In 1987 he took up the [[agent-structure-problem|agent–structure problem]]: how do actors, such as states, and the structure around them, such as the international system, shape each other?",
      "His 1992 article argued that [[self-help]] is an **institution**, not a fact of anarchy. In other words, it is a pattern that states create and keep going through what they do. Imagine two states meeting for the first time. On Wendt’s account, whether they become rivals or partners depends on how each reads the other’s first moves. Those readings then become shared expectations.",
      "In *Social Theory of International Politics* (1999) he described three [[cultures-of-anarchy|cultures of anarchy]]. Each is a different set of shared expectations:",
      {list:[
        "**Hobbesian**: states see each other as **enemies** that may try to destroy them.",
        "**Lockean**: states see each other as **rivals**. They compete, even fight, but accept each other’s right to exist.",
        "**Kantian**: states see each other as **friends**. They settle quarrels without war and help each other against threats."
      ]},
      {h:"Your turn 1"},
      "In your notes, name the culture of anarchy that each invented relationship shows. The answers are at the start of the next part.",
      {ol:[
        "Two states have argued over fishing rights for decades and sometimes seize each other’s boats. Neither questions the other’s independence.",
        "Two states have no army on their shared border and would never consider war with each other.",
        "Each state’s leaders say the other wants to wipe it off the map, and each plans for a war of survival."
      ]}
    ]},
    {h:"Three degrees of internalization", body:[
      "**Answer to Your turn 1.** (1) Lockean: rivals who accept each other’s existence. (2) Kantian: friends. (3) Hobbesian: enemies.",
      "Wendt crossed the three cultures with three **degrees of internalization**: the reasons actors follow a culture’s rules.",
      {table:[
        ["Degree","Why actors follow the rules","Everyday picture"],
        ["First","Force: they are made to","Paying a fine only because a guard is watching"],
        ["Second","Price: it serves their interest","Paying because cheating isn’t worth it"],
        ["Third","Legitimacy: they accept the rules as right","Paying because that is what decent people do"]
      ]},
      "This matters for change. In Wendt’s terms, a Kantian culture held only by force is fragile: when the force goes, so does the friendship. A Hobbesian culture held by legitimacy, where enemies believe enmity is natural, is very hard to change."
    ]},
    {h:"Two critics of Wendt", body:[
      "Critics pushed from both sides. Dale Copeland (2000), a realist, argued that states still cannot know each other’s **future** intentions. A friendly neighbor today might have different leaders in twenty years, so realist fears remain. Maja Zehfuss (2002) argued from the other side. In her view, Wendt treats the state’s identity as fixed too early and stays too close to the rationalists he criticized.",
      {h:"Your turn 2"},
      "Invented case: two states have been friends for fifty years, with no army on their border. In your notes, write one sentence on how Wendt would explain why this peace lasts, and one sentence on Copeland’s reply. The answer is at the start of the next part."
    ]},
    {h:"Two kinds of constructivism, three logics of action", body:[
      "**Answer to Your turn 2.** Wendt: the two states hold a Kantian culture at the third degree; they accept peace as right, so it lasts even without force or calculation. Copeland: neither can know who will lead the other in the future, so each still has reason to worry about the other’s intentions.",
      "Ted Hopf (1998) separated two kinds of constructivism. **Conventional** constructivism studies how identities and norms cause behavior. **Critical** constructivism asks how identities are produced in the first place, and whose power they serve.",
      "James March and Johan Olsen (1998) contrasted two [[logics-of-action|logics of action]]:",
      {list:[
        "The **logic of consequences**: choosing the option with the best expected results.",
        "The **logic of appropriateness**: doing what is expected of someone in your role or identity."
      ]},
      "Thomas Risse (2000) added a third, the **logic of arguing**. Sometimes actors change their minds because they are persuaded by reasons in a real debate.",
      {ex:"Why did Japan keep its military role so limited for decades after 1945? Peter Katzenstein (1996) and Thomas Berger (1998) pointed to **antimilitarist norms**. These grew out of defeat and became part of the national identity. Jennifer Lind (“Pacifism or Passing the Buck?”, 2004) offered a realist answer. Japan, she argued, **passed the buck** to its US ally when it could, and built up its own forces when the US commitment seemed weaker.", label:"Worked example: one policy, two explanations"},
      {h:"Your turn 3"},
      "In your notes, write one piece of evidence that would support the norms account, and one that would support Lind’s account. The answers are at the start of the next part."
    ]},
    {h:"Testing rival explanations", body:[
      "**Answer to Your turn 3 (a model).** Norms: Japan’s restraint stayed the same whether the US commitment looked strong or weak, and public debate used words of shame or identity, not cost. Lind: Japan’s defense effort rose when the US commitment looked weaker and fell when it looked stronger.",
      "This is how seminars use constructivism. A rival theory makes a different prediction about the same evidence, and the evidence can favor one side. Constructivism is not a claim that ideas are always kind or that material power doesn’t matter. Hostile ideas are ideas too, and constructivists study how they are made and kept."
    ]},
    {h:"Three common mistakes", body:[
      {list:[
        "**“Constructivism means anything goes.”** Shared expectations are hard to change once they are held at the third degree.",
        "**“Constructivists ignore power.”** Critical constructivists put power at the center: whose identities win, and why.",
        "**“Constructivism is a theory of world politics.”** It is better called an approach. It says ideas matter, but not which ideas or what they will lead to. Wendt’s cultures of anarchy are one theory built with it."
      ]},
      {key:"Constructivism asks how shared expectations make and change what states do. It is strongest when it states what evidence would show it wrong."}
    ]},
    {h:"Key terms", body:[
      {terms:["agent-structure-problem","self-help","cultures-of-anarchy","logics-of-action","constructivism"]}
    ]}
   ],
   try:[
    {id:"e4u2-l3-x1", after:3, type:"mcq", q:"In Wendt’s terms, a state respects a neighbor’s borders only because it calculates that invading would cost more than it gains. Which degree of internalization is this?", options:[
      {t:"The second degree: price", ok:true, why:"The state follows the rule because it serves its self-interest, after weighing costs and benefits. It is not forced, and it doesn’t accept the rule as right."},
      {t:"The first degree: force", why:"Force means the state is made to comply, for example by an occupying army. Here it chooses after a calculation."},
      {t:"The third degree: legitimacy", why:"Legitimacy would mean the state accepts the rule as right in itself, whatever the cost calculation."},
      {t:"None: Wendt says only material power matters", why:"Wendt argued the opposite: shared ideas shape what material power means."}
    ]},
    {id:"e4u2-l3-x8", after:3, type:"explain", q:"Wendt says a friendly Kantian culture of anarchy held only by force is fragile, while a hostile Hobbesian culture held by legitimacy is very hard to change. Explain why, using his degrees of internalization.", size:"3–4 sentences", hint:"Think of the three reasons someone might pay a fine.", model:"Wendt argues that self-help isn’t a fact of anarchy but an institution: it depends on how states read each other and what they come to expect. Each culture of anarchy can be held at three degrees. At the first, actors follow the rules because they are forced to; at the second, because it pays; at the third, because they accept the rules as right. Rules held only by force collapse when the force goes, so a Kantian culture held that way is fragile. But enemies who believe enmity is natural and right will keep the rivalry going even when nobody forces them.", points:["Says self-help is an institution, not a fact of anarchy", "Describes the three degrees: force, self-interest and legitimacy", "Explains why rules held by force break when the force goes", "Explains why rules accepted as right last, even hostile ones"]},
    {id:"e4u2-l3-x2", after:5, type:"sort", q:"Which logic of action best describes each choice?", buckets:["Logic of consequences","Logic of appropriateness","Logic of arguing"], items:[
      {t:"A minister supports a trade deal after models show it will add jobs.", b:0, why:"Choosing by expected results is the logic of consequences."},
      {t:"A diplomat attends a ceremony because that is what an ambassador does.", b:1, why:"Doing what one’s role requires is the logic of appropriateness."},
      {t:"After long debate with experts, a delegation changes its view on what a treaty should require.", b:2, why:"Being persuaded by reasons is Risse’s logic of arguing."},
      {t:"A new member state adopts the organization’s customs because members are expected to.", b:1, why:"Following what fits one’s identity as a member is appropriateness."},
      {t:"A government delays a decision until it can see what rivals do, to keep its options open.", b:0, why:"Strategic calculation of outcomes is the logic of consequences."}
    ]},
    {id:"e4u2-l3-x7", after:6, type:"mcq", q:"A researcher finds that Japan increased its defense efforts in periods when US commitment seemed weaker, and relied on the alliance when it seemed strong. Whose argument does this evidence most directly support?", options:[
      {t:"Jennifer Lind’s realist buck-passing account (2004)", ok:true, why:"Lind argued that Japan’s restraint tracked the reliability of its ally, as buck-passing predicts."},
      {t:"Katzenstein’s antimilitarist-norms account (1996)", why:"A norms account expects restraint to last whatever the ally does; this evidence points to calculation."},
      {t:"Copeland’s argument about states’ future intentions (2000)", why:"Copeland’s point is that states can’t know each other’s future intentions. It isn’t an account of Japan’s defense policy."},
      {t:"Wendt’s idea that self-help is an institution", why:"That idea is about how anarchy gets its meaning. The evidence here tracks an ally’s reliability, which is Lind’s buck-passing argument."}
    ]}
   ],
   apply:{intro:"Look for shared expectations at work, using public sources only.", tasks:[
    {t:"A culture of anarchy in the news", how:["Choose two states whose relations are often in the news.","Collect three phrases their leaders use about each other.","Decide which culture of anarchy the phrases suggest, and at which degree it seems to be held."], write:"The two states… Three phrases… Culture and degree… What would change my mind…"},
    {t:"Seminar question", how:["Is constructivism a theory, an approach or a method? Write a paragraph with your claim, one piece of evidence, one counter-argument and your reply."], write:"My claim… Evidence… Counter-argument… My reply…"}
   ], proof:"Notes reading one relationship as a culture of anarchy, and a seminar paragraph."},
   read:[
    {book:"eirt", where:"Chapter 4 “Constructivism” (Sarina Theys)", note:"Read it for the branches of constructivism and its case."}
   ]
  },
  /* ===================== LESSON 7 · Norms and securitization ===================== */
  {id:"e4u2-l9", title:"Norms and securitization: how ideas change what states do", minutes:90,
   hook:{q:"In 1997 well over a hundred states signed a treaty in Ottawa banning anti-personnel landmines. What happened to the campaign of non-governmental groups behind it?", options:["The UN closed it down the next year","It shared that year’s Nobel Peace Prize","It became a new UN agency for demining","It was banned from the signing ceremony"], answer:1, reveal:"**It shared the 1997 Nobel Peace Prize**, with its coordinator, Jody Williams. Campaigners without armies had changed what states saw as acceptable. Norms can also weaken: five European states left the treaty in 2025–26. This lesson follows how norms spread and fade, and how an issue becomes “security”."},
   goals:[
     "Trace a norm through Finnemore and Sikkink’s life cycle, with the mechanism at each stage",
     "Work out what share of states has joined a treaty, and what that does and doesn’t show",
     "Explain the boomerang pattern and norm localization",
     "Break a securitizing move into its parts",
     "State the main critiques of securitization theory, and what desecuritization means"
   ],
   learn:[
    {h:"The life cycle of a norm", body:[
      {lead:"A [[norm]] is a shared expectation about how actors should behave. Martha Finnemore and Kathryn Sikkink asked how new norms spread among states."},
      "Their article “International Norm Dynamics and Political Change” (1998) set out a [[norm-life-cycle|norm life cycle]] with three stages (see {{norm-dynamics}}). Each stage has its own mechanism:",
      {list:[
        "**Emergence.** [[norm-entrepreneur|Norm entrepreneurs]], people or groups who campaign for a new standard, persuade others. An early example is Henry Dunant. After seeing the wounded at the battle of Solferino in 1859, he campaigned for what became the Red Cross.",
        "**Tipping point and cascade.** Once a critical mass of states accepts the norm, others follow quickly. They do so for legitimacy, to fit in and to be respected. Finnemore and Sikkink suggested the tipping point rarely comes before about **one third** of states adopt the norm.",
        "**Internalization.** The norm becomes taken for granted, through law, professions and habit. Breaking it becomes hard even to imagine."
      ]},
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="e4u2-l9-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="20" y="8" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="31" text-anchor="middle">1 Emergence</text><text class="s" x="170" y="50" text-anchor="middle">entrepreneurs persuade</text><path class="d-ink" d="M170 66 L170 88" stroke-width="2" marker-end="url(#e4u2-l9-a)"/><text class="s" x="182" y="82">tipping point (about ⅓ of states)</text><rect class="d-gold" x="20" y="92" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="115" text-anchor="middle">2 Cascade</text><text class="s" x="170" y="134" text-anchor="middle">states follow for legitimacy and esteem</text><path class="d-ink" d="M170 150 L170 172" stroke-width="2" marker-end="url(#e4u2-l9-a)"/><rect class="d-sage" x="20" y="176" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="199" text-anchor="middle">3 Internalization</text><text class="s" x="170" y="218" text-anchor="middle">taken for granted: law, habit</text></svg>', alt:"Three stacked boxes joined by arrows. 1: emergence, where entrepreneurs persuade. An arrow marked tipping point, about one third of states, leads to 2: cascade, where states follow for legitimacy and esteem. An arrow leads to 3: internalization, where the norm is taken for granted through law and habit.", cap:"Finnemore and Sikkink’s norm life cycle (1998)."},
      {h:"Your turn 1"},
      "The UN has 193 member states. Open the Formula Lab practice sheet and tap **Clear the sheet** (if your sheet already has data, tap it again to confirm). In A1 type `193` and tap **Enter**. In A2 type `=A1/3`. Round the result to a whole number. In A3 type `112`, the number of states parties to the Convention on Cluster Munitions reported in September 2026. In A4 type `=A3/A1*100`. Round to one decimal place. Use your browser’s Back button to return. The answers are at the start of the next part.",
      {lab:"practice", t:"Your turn 1: a tipping point and a treaty’s reach (practice sheet)"}
    ]},
    {h:"A norm traced: cluster munitions", body:[
      "**Answer to Your turn 1.** A2 shows 64.333…, so about **64 states** is one third of the UN’s members. A4 shows 58.031…, so **58.0%**: the cluster munitions treaty passed a one-third tipping point long ago. But a count of states can’t show internalization. That needs evidence of behavior, as the case below shows.",
      {ex:"**The norm:** cluster munitions should be banned. These weapons scatter many small bomblets, and the ones that fail to explode can kill civilians years later.\n**The entrepreneurs:** non-governmental groups in the Cluster Munition Coalition, and a group of states led by Norway, which hosted talks outside the UN known as the Oslo Process.\n**The tipping point:** the Convention on Cluster Munitions was adopted in Dublin on 30 May 2008. It was opened for signature in Oslo on 3 December 2008 and entered into force on 1 August 2010.", label:"Worked example: cluster munitions (1 of 2)"},
      {ex:"**The cascade and its limits:** in September 2026, Human Rights Watch reported 112 states parties. But major producers and users, including the United States, Russia and China, had not joined.\n**Signs of weakening:** Lithuania’s withdrawal took effect in March 2025, the first by a state party. It cited its security after Russia’s full-scale invasion of Ukraine.\n**Result:** the norm passed emergence and a tipping point quickly. But its cascade stopped short of the major military powers, and it now faces its first withdrawal. It is written into law but still contested in practice.\n**Common mistake:** treating a treaty as proof of internalization. Internalization means taken-for-granted behavior, which you must show separately.", label:"Worked example: cluster munitions (2 of 2)"},
      "The landmine ban shows the same pattern. Government support grew quickly in 1996–97, and the treaty opened for signature in Ottawa that December. But Estonia, Latvia, Lithuania, Finland and Poland announced in 2025 that they would leave, citing the threat from Russia. Their withdrawals took effect between December 2025 and early 2026.",
      {h:"Your turn 2"},
      "In your notes, write 3–5 sentences: is the ban on anti-personnel landmines internalized today? Use this checklist:",
      {list:["Name the stage you think the norm has reached","Give one piece of evidence for that stage","Give one piece of evidence against it","Keep treaty counts and actual behavior apart"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Norms across borders: the boomerang pattern", body:[
      "**Answer to Your turn 2 (a model).** The landmine ban passed a tipping point and cascaded fast in the late 1990s, and most states have joined the treaty. That is evidence for a strong norm. But the 2025–26 withdrawals show that some states no longer take it for granted when they feel threatened. Several major military powers never joined. So the norm is widely accepted in law but not fully internalized in behavior.",
      "Margaret Keck and Kathryn Sikkink’s *Activists Beyond Borders* (1998) described the [[boomerang-pattern|boomerang pattern]]:",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e4u2-l3-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-rose" x="6" y="30" width="146" height="56" rx="8" stroke-width="2"/><text x="79" y="54" text-anchor="middle">State A</text><text class="s" x="79" y="73" text-anchor="middle">ignores or blocks</text><rect class="d-lup" x="188" y="30" width="146" height="56" rx="8" stroke-width="2"/><text x="261" y="54" text-anchor="middle">Other states</text><text class="s" x="261" y="73" text-anchor="middle">and IGOs</text><rect class="d-gold" x="6" y="200" width="146" height="56" rx="8" stroke-width="2"/><text x="79" y="224" text-anchor="middle">Groups in A</text><text class="s" x="79" y="243" text-anchor="middle">raise a claim</text><rect class="d-sage" x="188" y="200" width="146" height="56" rx="8" stroke-width="2"/><text x="261" y="224" text-anchor="middle">Allies abroad</text><text class="s" x="261" y="243" text-anchor="middle">NGO networks</text><path class="d-ink" d="M79 198 L79 90" stroke-width="2" stroke-dasharray="5 4"/><text x="79" y="150" text-anchor="middle">✕</text><text class="s" x="96" y="170">blocked</text><path class="d-ink" d="M154 228 L186 228" stroke-width="2" marker-end="url(#e4u2-l3-a)"/><text class="s" x="170" y="280" text-anchor="middle">1 reach out</text><path class="d-ink" d="M261 198 L261 90" stroke-width="2" marker-end="url(#e4u2-l3-a)"/><text class="s" x="268" y="150">2 lobby</text><path class="d-ink" d="M186 58 L154 58" stroke-width="2" marker-end="url(#e4u2-l3-a)"/><text class="s" x="170" y="18" text-anchor="middle">3 pressure on A</text></svg>', alt:"Four boxes. Bottom left: groups in State A raise a claim, but their path to State A, top left, is blocked. They reach out to allies abroad, bottom right, such as NGO networks, which lobby other states and intergovernmental organizations (IGOs), top right, which put pressure on State A.", cap:"The boomerang pattern (Keck and Sikkink, 1998): blocked at home, activists go abroad so that pressure comes back from outside. IGOs are intergovernmental organizations, such as UN bodies."},
      "Thomas Risse, Stephen Ropp and Kathryn Sikkink (1999) described a five-phase “spiral model” of human-rights change. It runs from repression and denial, through tactical concessions, to behavior that follows the rules. Don’t confuse it with Jervis’s spiral model of the security dilemma."
    ]},
    {h:"Localization: norms reshaped at home", body:[
      "Amitav Acharya (2004) showed [[norm-localization|norm localization]]: local actors reshaping an outside norm to fit local beliefs. In the 1990s, ASEAN members turned the European idea of “common security” into the looser “cooperative security” of the ASEAN Regional Forum. In 1998 they also rejected a proposal for “flexible engagement”, which would have loosened their rule of non-interference.",
      "Critics note that early norm research mostly studied norms its authors liked. Later work also studies contested and weakening norms, like the two weapons bans above."
    ]},
    {h:"Securitization: making something a security issue", body:[
      "The Copenhagen School of Barry Buzan, Ole Wæver and others asked a different question: how does an issue become a matter of “security”? Their answer is [[securitization]] (see {{securitization-theory}}). It works like this:",
      {list:[
        "A **securitizing actor**, such as a government, makes a claim.",
        "The claim presents a [[referent-object|referent object]], the thing to be protected, as facing a threat to its survival.",
        "This claim is a [[securitizing-move|securitizing move]]. It is only a move until an **audience**, such as parliament or the public, accepts it.",
        "If the audience accepts it, **extraordinary measures** follow: steps that normal politics would not allow."
      ]}
    ]},
    {h:"Sectors, and a case from the Pacific", body:[
      "Buzan, Wæver and Jaap de Wilde (1998) added **sectors**, each with typical referent objects:",
      {table:[
        ["Sector","Typical referent object"],
        ["Military","The state and its territory"],
        ["Political","Sovereignty, a government’s right to rule"],
        ["Economic","A national economy, firms, livelihoods"],
        ["Societal","A shared identity: nation, religion, language"],
        ["Environmental","Ecosystems, the climate, species"]
      ]},
      {ex:"In the Boe Declaration of September 2018, Pacific Islands Forum leaders, meeting in Nauru, affirmed that climate change remains the single greatest threat to the livelihoods, security and wellbeing of Pacific peoples. In securitization terms, the actors are the leaders. The referent object is Pacific peoples’ livelihoods and wellbeing. The audience includes the Forum’s members and the wider world. Whether the audience accepted the move, and what measures followed, are questions a researcher would study.", label:"Worked example: a securitizing move from the Pacific"}
    ]},
    {h:"Practice: a drought speech", body:[
      {h:"Your turn 3"},
      "Invented case: a water minister tells parliament, “The drought threatens the very survival of our farming communities. I ask for powers to take water from cities without the usual hearings.” In your notes, name the securitizing actor, the referent object, the audience, the extraordinary measure, and the sector. The answers are at the start of the next part."
    ]},
    {h:"Critiques, and desecuritization", body:[
      "**Answer to Your turn 3.** Actor: the water minister. Referent object: the farming communities. Audience: parliament (and the public). Extraordinary measure: taking water without the usual hearings. Sector: economic, because livelihoods are at stake; some would also say environmental.",
      "Later scholars changed or challenged the model:",
      {list:[
        "The [[paris-school|Paris School]] (Didier Bigo and others) looks less at speeches and more at the everyday **practices** of security professionals, such as border agencies.",
        "Thierry Balzacq (2005) stressed the audience and the context as well as the words.",
        "Claire Wilkinson (2007) asked whether a model built on European democracies works in places such as Kyrgyzstan.",
        "Lene Hansen (2000) showed that a model centered on speech leaves out people who cannot safely speak about their insecurity."
      ]}
    ]},
    {h:"Should analysts securitize?", body:[
      "There is also a question of values. Should analysts ever recommend securitizing an issue? Wæver argued that [[desecuritization]], moving an issue back into ordinary politics, is often better. Emergency politics can silence debate. In Asia, scholars used the framework widely for “non-traditional security”, such as disease and migration (Caballero-Anthony, Emmers and Acharya, eds, 2006).",
      {key:"Norm research asks how standards of behavior spread and weaken. Securitization asks how an issue is lifted out of normal politics. Both study ideas that change what states do."}
    ]},
    {h:"Key terms (1 of 2)", body:[
      {terms:["norm-life-cycle","norm-entrepreneur","boomerang-pattern","norm-localization"]}
    ]},
    {h:"Key terms (2 of 2)", body:[
      {terms:["securitization","securitizing-move","referent-object","desecuritization"]}
    ]}
   ],
   try:[
    {id:"e4u2-l3-x3", after:0, type:"order", q:"Put Finnemore and Sikkink’s norm life cycle in order, with the mechanism at each step.", items:[
      {t:"Norm entrepreneurs persuade others that a new standard is right", why:"Emergence comes first, driven by persuasion."},
      {t:"A critical mass of states adopts the norm (they suggested rarely before about a third)", why:"The tipping point separates emergence from cascade."},
      {t:"Other states follow for legitimacy, to fit in and to be respected", why:"The cascade works through socialization."},
      {t:"The norm becomes taken for granted through law, professions and habit", why:"Internalization is the final stage: breaking the norm becomes hard even to imagine."}
    ]},
    {id:"e4u2-l9-x1", after:1, type:"mcq", q:"A report says: “120 states have now joined the treaty, so the norm is internalized.” What is the main problem with this conclusion?", options:[
      {t:"A treaty shows acceptance in law; internalization must be shown in behavior", ok:true, why:"A count of states parties can show a cascade. Internalization is about behavior that states no longer question, which needs separate evidence."},
      {t:"120 states is still below the one-third tipping point for norms", why:"One third of the UN’s 193 members is about 64 states, so 120 is well above it."},
      {t:"Treaties have nothing to do with norms, so the count is irrelevant", why:"Treaties often write norms into law. The problem is treating the treaty count as proof of the last stage."},
      {t:"Only great powers can internalize a norm fully, so smaller states don’t count", why:"Any state can internalize a norm. The problem is the kind of evidence used."}
    ]},
    {id:"e4u2-l3-x4", after:3, type:"mcq", q:"Hana’s community group cannot get its government to respond to a claim about forced evictions. It contacts international NGOs, which persuade foreign governments and a UN body to raise the issue with Hana’s government. What is this?", options:[
      {t:"The boomerang pattern", ok:true, why:"Blocked at home, activists go abroad so that pressure returns from outside (Keck and Sikkink, 1998)."},
      {t:"Norm localization", why:"Localization means local actors reshaping an outside norm to fit local beliefs, not routing pressure through foreign allies."},
      {t:"A norm cascade", why:"A cascade is many states adopting a norm after a tipping point. Here one group routes pressure through allies abroad."},
      {t:"Internalization", why:"Internalization is when a norm is taken for granted. Hana’s government is ignoring the claim, the opposite."}
    ]},
    {id:"e4u2-l3-x5", after:4, type:"match", q:"A government declares that a fast-spreading disease threatens “the survival of our nation” and asks parliament for emergency powers. Match each securitization term to its part of the case.", pairs:[
      ["Securitizing actor","The government making the declaration","The actor who frames the issue as a threat to survival."],
      ["Referent object","The nation said to be threatened","What is claimed to need protecting."],
      ["Securitizing move","The declaration before anyone accepts it","Until the audience accepts it, it is only a move."],
      ["Audience","Parliament and the public","Securitization succeeds only if the audience accepts the claim."],
      ["Extraordinary measures","The emergency powers requested","Measures that would not be accepted in normal politics."]
    ]}
   ],
   apply:{intro:"Look for norms and securitizing moves at work, using public sources only.", tasks:[
    {t:"Trace a norm", how:["Choose a norm: the ban on landmines, the ban on child soldiers, women’s right to vote, or controls on plastic pollution.","Using official sources (treaty sites, UN pages), note who the norm entrepreneurs were, roughly when a tipping point came, and how far the norm is internalized today.","Note any sign of localization or contestation."], write:"The norm… Entrepreneurs… Tipping point… Cascade… Internalized or contested today…"},
    {t:"Spot a securitizing move", how:["Find one speech or official statement that calls an issue a threat to survival or to the nation.","Identify the actor, the referent object, the audience and the measures requested.","Look for signs of whether the audience accepted it."], write:"The statement… Actor… Referent object… Audience… Measures… Accepted or not…"},
    {t:"Seminar question", how:["Does securitization theory work well beyond the European democracies where it was developed? Write a paragraph with your claim, one piece of evidence, one counter-argument and your reply."], write:"My claim… Evidence… Counter-argument… My reply…"}
   ], proof:"One norm traced through its stages, one securitizing move broken into parts, and a seminar paragraph."},
   read:[
    {book:"eirt", where:"Chapter 14 “Securitisation Theory” (Clara Eroukhmanoff)", note:"A worked example of securitization with the theory’s critiques."},
    {book:"eirt", where:"Chapter 4 “Constructivism” (Sarina Theys)", note:"Reread its section on norms."}
   ]
  },
  /* ===================== LESSON 8 · The English School in depth ===================== */
  {id:"e4u2-l10", title:"The English School in depth", minutes:85,
   hook:{q:"Hedley Bull’s best-known book is titled *The Anarchical Society* (1977). Why did many readers find the title surprising?", options:["Bull thought states had no rules at all","It pairs two ideas that seem opposite","It was about a club of anarchist writers","Bull argued that a world government already existed"], answer:1, reveal:"**It pairs two ideas that seem opposite:** no government above states, yet a society among them. Bull agreed that no government stands above states. But he argued that states still form a **society**: they share rules and institutions, such as diplomacy and international law, and mostly keep them. This middle position is the heart of the English School. This lesson reads it closely, along with its internal debate and its critics."},
   goals:[
     "Name the goals and the five institutions of Bull’s international society",
     "Tell an international system, an international society and a world society apart",
     "Sort examples into primary and secondary institutions",
     "Set out the pluralist and solidarist positions on intervention fairly",
     "Explain Bull’s “revolt against the West” and how critics read the expansion story"
   ],
   learn:[
    {h:"Order without a government", body:[
      {lead:"Realists see anarchy and expect competition. Liberals see interdependence and expect cooperation. The English School sees something in between: a society of states."},
      "The name comes from a group of scholars who worked in Britain from the 1950s on, though many were not English. Its best-known book is {{hedley-bull|Hedley Bull}}’s *The Anarchical Society* (1977). In Bull’s account, an [[international-society|international society]] exists when states see themselves as bound by common rules and share common institutions.",
      "Bull argued that international society serves some basic goals. It preserves the society of states itself and the independence of each state. It keeps peace as the normal condition. And, like all social life, it limits violence, makes promises count and keeps possessions stable.",
      "For Bull, five **institutions** keep this order going. Here “institution” means a lasting practice, not an organization with a building:",
      {list:[
        "**The balance of power**: no state becomes strong enough to dominate the rest.",
        "**International law**: rules states accept as binding.",
        "**Diplomacy**: ambassadors, talks and messages between states.",
        "**War**: in Bull’s view, war fought under shared limits can also uphold order, for example to restore a balance.",
        "**The great powers**: they manage the system, for example by keeping their quarrels in check."
      ]},
      {h:"Your turn 1"},
      "In your notes, write which of Bull’s five institutions each invented news item shows. The answers are at the start of the next part.",
      {ol:[
        "Two countries exchange ambassadors again after ten years.",
        "A court ruling on a sea border is accepted by both states.",
        "The three strongest states agree on a hotline to avoid accidental clashes.",
        "Several small states build up their forces together so that a rising state can’t dominate them."
      ]}
    ]},
    {h:"System, society, world society", body:[
      "**Answer to Your turn 1.** (1) Diplomacy. (2) International law. (3) The great powers managing the system. (4) The balance of power.",
      "Barry Buzan’s *From International to World Society?* (2004) sharpened two ideas. The first is a **triad**, three levels of social life between and across states:",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-lup" x="20" y="8" width="300" height="66" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">International system</text><text class="s" x="170" y="52" text-anchor="middle">states in contact; they must</text><text class="s" x="170" y="66" text-anchor="middle">take each other into account</text><rect class="d-gold" x="20" y="88" width="300" height="66" rx="8" stroke-width="2"/><text x="170" y="112" text-anchor="middle">International society</text><text class="s" x="170" y="132" text-anchor="middle">states share rules and</text><text class="s" x="170" y="146" text-anchor="middle">institutions, and mostly keep them</text><rect class="d-sage" x="20" y="168" width="300" height="66" rx="8" stroke-width="2"/><text x="170" y="192" text-anchor="middle">World society</text><text class="s" x="170" y="212" text-anchor="middle">people and groups across borders</text><text class="s" x="170" y="226" text-anchor="middle">share identities and rules</text></svg>', alt:"Three stacked boxes. International system: states in contact that must take each other into account. International society: states share rules and institutions and mostly keep them. World society: people and groups across borders share identities and rules.", cap:"The English School’s three levels, as Buzan (2004) set them out."},
      "A [[world-society|world society]] goes beyond states. It means shared identities and rules among people and non-state groups across the world, such as a global human-rights movement."
    ]},
    {h:"Primary and secondary institutions", body:[
      "Buzan’s second idea separates two kinds of institution. [[primary-institutions|Primary institutions]] are deep practices that grew over time, such as sovereignty, territoriality, diplomacy and, Buzan argued, the market and nationalism. **Secondary institutions** are organizations that states design, such as the UN or the World Trade Organization. Secondary institutions rest on primary ones: the UN could not exist without sovereignty and diplomacy.",
      {h:"Your turn 2"},
      "In your notes, label each item **primary** or **secondary** in Buzan’s sense. The answers are at the start of the next part.",
      {ol:["Sovereignty","The World Health Organization","Diplomacy","The ASEAN Secretariat","Territoriality, the idea that states rule fixed areas of land"]}
    ]},
    {h:"Pluralists and solidarists", body:[
      "**Answer to Your turn 2.** Primary: (1) sovereignty, (3) diplomacy and (5) territoriality. Secondary: (2) the WHO and (4) the ASEAN Secretariat, organizations that states set up.",
      "The English School’s biggest internal debate is between [[solidarism|pluralists and solidarists]]. It goes back to Bull’s essay on the “Grotian conception” of international society (1966).",
      {table:[
        ["","Pluralists","Solidarists"],
        ["Starting point","States disagree deeply about values","States can share some values"],
        ["What holds order together","Sovereignty, non-intervention","Shared values, including human rights"],
        ["On humanitarian intervention","Risky: power can hide behind it","Can be justified to stop atrocities"]
      ]},
      "A leading pluralist work is Robert Jackson’s *The Global Covenant* (2000). A leading solidarist work is Nicholas Wheeler’s *Saving Strangers* (2000)."
    ]},
    {h:"Two answers to one crisis", body:[
      "Both sides want order and both care about people. They disagree about what protects people best: firm rules of non-intervention, or a willingness to act together when a government commits atrocities against its own people. Real debates at the UN often follow this line.",
      {h:"Your turn 3"},
      "Invented case: a government is attacking villages in one of its own regions. Several states propose sending troops to protect civilians, without that government’s consent. In your notes, write one sentence a pluralist would say, and one sentence a solidarist would say. The answer is at the start of the next part."
    ]},
    {h:"Expansion, revolt and East Asia", body:[
      "**Answer to Your turn 3 (a model).** Pluralist: “Sending troops without consent breaks sovereignty, and powerful states could use humanitarian reasons as cover for their own interests.” Solidarist: “When a government attacks its own people, the society of states shares a duty to protect them, even without that government’s consent.”",
      "Bull and Adam Watson edited *The Expansion of International Society* (1984). It told how a European society of states spread across the world. In it, Bull’s chapter on the **revolt against the West** described five struggles by non-Western peoples:",
      {list:["For equal sovereignty, against unequal treaties","Against colonial rule","For racial equality","For economic justice","For cultural liberation"]},
      "Critics, including many postcolonial scholars, reply that “expansion” is a polite word for conquest. They add that Asian, African and American peoples had their own international orders before Europe arrived. In East Asia, one such order was the [[tribute-system|tribute system]] around imperial China.",
      "Shogo Suzuki’s *Civilization and Empire* (2009) showed how China and Japan met European international society in the 1800s. Japan worked to be recognized as “civilized” on European terms. Suzuki argues that this also meant learning to act as an imperial power, which Japan then did in Korea and Taiwan. The English School today increasingly studies orders before and beyond Europe.",
      {key:"The English School asks which shared rules and institutions make states a society, and who was left out when that society was built."}
    ]},
    {h:"Key terms", body:[
      {terms:["international-society","world-society","primary-institutions","solidarism","tribute-system"]}
    ]}
   ],
   try:[
    {id:"e4u2-l10-x1", after:0, type:"mcq", q:"Which of these is **not** one of Bull’s five institutions of international society?", options:[
      {t:"A world government", ok:true, why:"There is no world government: that is what makes the society “anarchical”. Bull’s five institutions are the balance of power, international law, diplomacy, war and the great powers."},
      {t:"Diplomacy", why:"Diplomacy is one of Bull’s five institutions."},
      {t:"The great powers", why:"For Bull, the great powers managing the system is one of the five institutions."},
      {t:"War", why:"Bull counted war, fought under shared limits, as an institution that can uphold order."}
    ]},
    {id:"e4u2-l10-x2", after:2, type:"mcq", q:"A study shows that people in many countries now see themselves as members of one global movement for animal welfare, with shared rules they try to make governments follow. Which level of Buzan’s triad does this evidence speak to?", options:[
      {t:"World society", ok:true, why:"Shared identities and rules among people and groups across borders, beyond states, are what Buzan calls world society."},
      {t:"International system", why:"An international system is about states in contact. This evidence is about people and groups."},
      {t:"International society", why:"International society is a society of states. This movement is made up of people and non-state groups."},
      {t:"A secondary institution", why:"Secondary institutions are organizations that states design, such as the UN. A movement of people isn’t one."}
    ]},
    {id:"e4u2-l3-x6", after:3, type:"sort", q:"Is each argument pluralist or solidarist, in English School terms?", buckets:["Pluralist","Solidarist"], items:[
      {t:"States disagree deeply about values, so international society should rest on sovereignty and non-intervention.", b:0, why:"Coexistence despite different values is the pluralist core."},
      {t:"States can agree on enough shared values to act together against mass atrocities.", b:1, why:"Shared values justifying common action is solidarism (Wheeler)."},
      {t:"Humanitarian intervention risks becoming a cover for powerful states’ interests.", b:0, why:"A classic pluralist warning, made by Bull among others."},
      {t:"Individuals, as well as states, have rights that international society should protect.", b:1, why:"Solidarists give individuals a central place."},
      {t:"Order among states with different cultures is an achievement worth protecting in itself.", b:0, why:"Pluralists such as Jackson stress the value of coexistence."}
    ]},
    {id:"e4u2-l10-x3", after:5, type:"match", q:"Match each scholar to the work or idea.", pairs:[
      ["Hedley Bull","*The Anarchical Society* (1977): states form a society without a government","Bull’s book is the English School’s best-known statement."],
      ["Barry Buzan","Primary and secondary institutions, and the triad of system, society and world society","*From International to World Society?* (2004)."],
      ["Nicholas Wheeler","*Saving Strangers* (2000): shared values can justify humanitarian action","Wheeler is the best-known solidarist."],
      ["Robert Jackson","*The Global Covenant* (2000): coexistence among states with different values","Jackson is a leading pluralist."],
      ["Shogo Suzuki","*Civilization and Empire* (2009): Japan sought recognition as “civilized” and learned to act as an empire","Suzuki studied how China and Japan met European international society."]
    ]}
   ],
   apply:{intro:"Look for shared rules and institutions in the news, using public sources only.", tasks:[
    {t:"Primary institutions in the news", how:["Read one week of international news from any outlet.","Note every sign of a primary institution at work: diplomacy (ambassadors, summits), international law, great powers managing a problem, sovereignty claims and the market."], write:"Diplomacy… Law… Great powers… Sovereignty… Market… What this suggests about international society…"},
    {t:"Seminar question", how:["Is the English School’s “expansion” story a history of a society or of an empire? Write a paragraph with your claim, one piece of evidence, one counter-argument and your reply."], write:"My claim… Evidence… Counter-argument… My reply…"}
   ], proof:"A week’s list of primary institutions at work, and a seminar paragraph."},
   read:[
    {book:"eirt", where:"Chapter 3 “The English School” (Yannis A. Stivachtis)", note:"Read it for the pluralist–solidarist debate and its case."}
   ]
  },
  /* ===================== LESSON 9 · Theory and power ===================== */
  {id:"e4u2-l4", title:"Theory and power: Marxism, Critical Theory and post-structuralism", minutes:90,
   hook:{q:"Robert Cox wrote: “Theory is always for someone and for some purpose.” Before he became a full-time professor in the 1970s, where had he worked for about twenty-five years?", options:["At a large investment bank on Wall Street","At the International Labour Organization","In a national foreign intelligence service","As a war reporter for a major newspaper"], answer:1, reveal:"**At the International Labour Organization**, a UN agency in Geneva, from 1947 until the early 1970s. He saw from the inside whose interests shape an international organization. This lesson covers three approaches that ask how power shapes the world and how we know it: historical materialism, Critical Theory and post-structuralism."},
   goals:[
     "Say what makes an approach “critical”, in both senses of the word",
     "Explain uneven and combined development with an example",
     "Use Cox’s problem-solving and critical questions on one set of rules",
     "Explain what post-structuralists mean by discourse, and read two headlines with it",
     "State the main criticisms of these approaches"
   ],
   learn:[
    {h:"What makes an approach critical?", body:[
      {lead:"A doctor treating a patient asks how to make the body work again. A public-health researcher also asks why so many people in one district fall ill. Critical approaches ask the second kind of question about world order."},
      "In seminars, “critical” has two senses. With a small c, **critical approaches** share three habits: they ask **how** the current order came about, **whom** it serves and **how** it could be different. With a capital C, **Critical Theory** is one tradition, from a group of German thinkers called the Frankfurt School to Robert Cox.",
      "Six critical approaches are common in IR. This lesson covers the first, second and last. The next lesson covers the other three.",
      {table:[
        ["Approach","Starts from"],
        ["Historical materialism","Capitalism and class shape world politics"],
        ["Critical Theory","Theory serves interests; the aim is freedom"],
        ["Feminist IR","Gender shapes power, security and knowledge"],
        ["Postcolonial IR","Empire and race shaped the system and the field"],
        ["Green theory","The planet’s limits, and who bears ecological harm"],
        ["Post-structuralism","Language makes identities and dangers"]
      ]},
      "They often disagree with each other, which is part of what makes seminars lively."
    ]},
    {h:"Historical materialism after world-systems", body:[
      "Historical materialism is the Marxist approach: it explains politics through how a society produces things and who owns the means of production. In IR it is best known through [[world-systems-theory|world-systems theory]], Immanuel Wallerstein’s picture of one capitalist world economy with a rich core and a poorer periphery. Two later moves matter.",
      "First, Justin Rosenberg’s *The Empire of Civil Society* (1994) argued that realism mistakes features of capitalist modern times for timeless laws. One such feature, in his view, is the separation of politics from economics. Benno Teschke’s *The Myth of 1648* (2003) argued that the Peace of Westphalia did not create the modern state system. In his account, dynastic states kept fighting over territory until capitalism changed them.",
      "Second, [[uneven-and-combined-development|uneven and combined development]] is an idea from the Russian revolutionary Leon Trotsky. Rosenberg revived it (2006), as did Alexander Anievas and Kerem Nişancıoğlu (*How the West Came to Rule*, 2015). Societies develop at different speeds: that is the **uneven** part. They also constantly affect each other, so latecomers **combine** borrowed new technologies with older social forms.",
      {ex:"After 1868, Meiji Japan adopted railways, factories, a telegraph network and a modern army within a generation, directed by the state. Older social hierarchies and ways of life continued alongside them. In this reading, Japan did not repeat Britain’s slow path. It combined the newest borrowed forms with older ones, because it developed in a world where others had moved first.", label:"Worked example: a case read as uneven and combined development"},
      "Critics say historical materialism still risks reducing politics to economics. Some postcolonial scholars say it keeps Europe at the center of the story."
    ]},
    {h:"Cox: theory is for someone", body:[
      "Max Horkheimer’s essay “Traditional and Critical Theory” (1937) argued that social theory is part of the society it studies. So, he argued, theory should aim to change that society as well as describe it. {{robert-cox|Robert Cox}} brought this idea to IR in “Social Forces, States and World Orders” (1981).",
      "Cox separated two kinds of theory. [[problem-solving-theory-ir|Problem-solving theory]] takes the world as given and helps it run more smoothly. **Critical theory** asks how the order arose and how it might change. Cox did not call problem-solving theory useless. He said it hides its own assumptions.",
      "His framework links three kinds of force that shape each other:",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e4u2-l4-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="95" y="10" width="150" height="56" rx="8" stroke-width="2"/><text x="170" y="34" text-anchor="middle">Ideas</text><text class="s" x="170" y="53" text-anchor="middle">shared meanings</text><rect class="d-gold" x="6" y="170" width="150" height="56" rx="8" stroke-width="2"/><text x="81" y="194" text-anchor="middle">Material</text><text class="s" x="81" y="213" text-anchor="middle">capabilities</text><rect class="d-sage" x="184" y="170" width="150" height="56" rx="8" stroke-width="2"/><text x="259" y="194" text-anchor="middle">Institutions</text><text class="s" x="259" y="213" text-anchor="middle">rules, organizations</text><path class="d-ink" d="M128 70 L90 166" stroke-width="2" marker-start="url(#e4u2-l4-a)" marker-end="url(#e4u2-l4-a)"/><path class="d-ink" d="M212 70 L250 166" stroke-width="2" marker-start="url(#e4u2-l4-a)" marker-end="url(#e4u2-l4-a)"/><path class="d-ink" d="M160 198 L180 198" stroke-width="2" marker-start="url(#e4u2-l4-a)" marker-end="url(#e4u2-l4-a)"/><text class="s" x="170" y="252" text-anchor="middle">These forces work in three spheres:</text><text class="s" x="170" y="270" text-anchor="middle">social forces (production), forms of state</text><text class="s" x="170" y="288" text-anchor="middle">and world orders.</text></svg>', alt:"Three boxes joined by two-way arrows: ideas (shared meanings) at the top, material capabilities at bottom left and institutions (rules and organizations) at bottom right. A note says these forces work in three spheres: social forces rooted in production, forms of state, and world orders.", cap:"Cox’s framework (1981): no force is automatically the master of the others."},
      "Drawing on the Italian Marxist Antonio Gramsci, Cox used [[hegemony]] in a special sense: an order in which the dominant group’s ideas look like common sense. A [[historic-bloc|historic bloc]] is the alliance of social groups, ideas and institutions that holds such an order together. Andrew Linklater (1998) and Ken Booth (1991) made [[emancipation-ir|emancipation]], freeing people from oppressive limits such as war and poverty, the goal of critical work.",
      {h:"Your turn 1"},
      "In your notes, rewrite each problem-solving question as a critical question about the same topic. The answers are at the start of the next part.",
      {ol:["How can the UN refugee agency process asylum claims faster?","How can a development bank make its loans reach more people?"]}
    ]},
    {h:"Cox’s two questions: patents and medicines", body:[
      "**Answer to Your turn 1 (models).** (1) Why do so many people have to cross borders to seek safety, and who decided the rules for who counts as a refugee? (2) Why do some countries mostly borrow and others mostly lend, and whose interests shape the bank’s conditions?",
      {ex:"**The rules:** the World Trade Organization’s agreement on patents and other intellectual property, called TRIPS (1994).\n**Problem-solving question:** how can patent rules work so that poorer countries still get affordable medicines? Answers include compulsory licenses and the Doha Declaration on TRIPS and Public Health (2001).\n**Critical question:** how did global patent rules come about, and whom do they serve? Susan Sell (*Private Power, Public Law*, 2003) traced TRIPS to a committee of twelve US corporations, including drug, entertainment and computer firms. In her account, their preferences became international law.", label:"Worked example: patents and medicines (1 of 2)"},
      {ex:"**Cox’s three forces:** material capabilities are the firms’ patents and markets. Ideas include the belief that strong patents drive new inventions. Institutions are the WTO and its system for settling disputes.\n**How the order might change:** in June 2022, WTO members adopted a decision easing the rules for producing COVID-19 vaccines. Some campaign groups, such as Amnesty International, said it did far too little. Members later could not agree to extend it to tests and treatments.\n**Common mistake:** thinking “critical” means “negative”. Critical theory asks how an order came about and how it could change. It can use the same evidence as problem-solvers.", label:"Worked example: patents and medicines (2 of 2)"},
      {h:"Your turn 2"},
      "Invented summary: in the 1990s, many governments opened their countries to free flows of money across borders. In your notes, sort these four items into Cox’s three forces (material capabilities, ideas, institutions). The answers are at the start of the next part.",
      {ol:["Large banks with money to invest abroad","The belief that open capital markets bring growth","IMF loan conditions that asked countries to open their markets","The wealth of the countries where those banks were based"]}
    ]},
    {h:"Post-structuralism: how words make dangers", body:[
      "**Answer to Your turn 2.** Material capabilities: (1) the banks’ money and (4) the countries’ wealth. Ideas: (2) the belief in open capital markets. Institutions: (3) the IMF’s loan conditions.",
      "[[poststructuralism|Post-structuralism]] studies how [[discourse]] makes identities, dangers and even “the international” (see {{poststructuralism}}). Discourse here means the system of language and practice through which people come to know the world and act in it. It decides what seems normal, possible or dangerous.",
      "Four works are central:",
      {list:[
        "Richard Ashley’s “The Poverty of Neorealism” (1984) attacked realism’s claim to timeless truth.",
        "R. B. J. Walker’s *Inside/Outside* (1993) argued that the line between order inside states and anarchy outside them is a political construction, not a fact of nature.",
        "David Campbell’s *Writing Security* (1992) argued that US foreign policy helped produce American identity, by naming what was dangerous and foreign.",
        "Lene Hansen’s *Security as Practice* (2006) turned this into a method of discourse analysis, using Western debates on the Bosnian war."
      ]}
    ]},
    {h:"Practice: two headlines", body:[
      {h:"Your turn 3"},
      "Two invented headlines report the same event. In your notes, write what each one makes seem normal or dangerous. The answer is at the start of the next part.",
      {ex:"A: “Thousands of migrants flood across the border”\nB: “Thousands of families seek safety at the border”", label:"Your turn 3: two headlines", mono:true}
    ]},
    {h:"Critiques, and how these approaches differ", body:[
      "**Answer to Your turn 3 (a model).** Headline A uses a word for a natural disaster, “flood”. It makes the people seem like a danger to be stopped and makes tough measures seem normal. Headline B uses “families” and “safety”. It makes the people seem vulnerable and makes help seem normal. Neither is neutral: each frames the same facts.",
      "Each approach has its critics:",
      {list:[
        "**Historical materialism**: critics say it can reduce politics to economics and keep Europe at the center.",
        "**Critical Theory**: critics ask who decides what counts as emancipation. They also say it is clearer about what it opposes than about what it proposes.",
        "**Post-structuralism**: Keohane (1988) and others asked for a research program with testable claims. Others charge it with relativism, the view that no claim is truer than another. Post-structuralists reply that they study how truths are produced and whom they serve, not whether anything is true."
      ]},
      "The three approaches also differ from each other. Historical materialists start from production and class. Critical theorists start from the interests that theory serves. Post-structuralists start from language. A Marxist may find post-structuralism too focused on words; a post-structuralist may find Marxism too sure of its own categories.",
      {key:"These approaches share the question “for whom?”. They disagree about what matters most: class and production, the interests behind theory, or the language that makes dangers."}
    ]},
    {h:"Key terms (1 of 2)", body:[
      {terms:["world-systems-theory","uneven-and-combined-development","problem-solving-theory-ir","hegemony"]}
    ]},
    {h:"Key terms (2 of 2)", body:[
      {terms:["historic-bloc","emancipation-ir","poststructuralism","discourse"]}
    ]}
   ],
   try:[
    {id:"e4u2-l4-x3", after:1, type:"mcq", q:"A late-industrializing state imports railways, telegraphs and a modern army within a generation, while older social hierarchies remain powerful. Which concept fits best?", options:[
      {t:"Uneven and combined development", ok:true, why:"Societies develop at different speeds, and latecomers combine borrowed new forms with older ones."},
      {t:"World-systems theory’s core", why:"The core is the rich center of the world economy. The case is about how a latecomer mixes new and old forms."},
      {t:"Teschke’s argument about the Peace of Westphalia", why:"Teschke argued that Westphalia didn’t create the modern state system. The case is about how a latecomer mixes new and old forms."},
      {t:"Rosenberg’s critique of realism’s “timeless laws”", why:"That 1994 critique says realism mistakes features of capitalist modern times for laws. The case asks about how a latecomer develops."}
    ]},
    {id:"e4u2-l4-x2", after:2, type:"sort", q:"Is each research question closer to Cox’s problem-solving theory or to critical theory?", buckets:["Problem-solving","Critical"], items:[
      {t:"How can a trade organization settle disputes faster?", b:0, why:"It takes the institution as given and asks how to make it work better."},
      {t:"Whose interests shaped the rules the trade organization enforces?", b:1, why:"It asks how the order arose and whom it serves."},
      {t:"Which aid delivery method reaches the most people per dollar?", b:0, why:"It makes the existing system work better."},
      {t:"Why do some countries mostly give aid and others mostly receive it?", b:1, why:"It questions the structure that produces the pattern."},
      {t:"How did the idea that markets should be left alone come to look like common sense?", b:1, why:"Asking how ideas became hegemonic is classic Coxian critical theory."}
    ]},
    {id:"e4u2-l4-x8", after:3, type:"explain", q:"A friend says “critical theory just means criticizing everything.” Explain what Robert Cox meant by “theory is always for someone and for some purpose”. Use his distinction between problem-solving and critical theory, and the lesson’s doctor and public-health comparison.", size:"3–5 sentences", hint:"The doctor and the public-health researcher ask different questions about the same illness.", model:"Cox meant that no theory is neutral. Each starts from a point of view and serves some interests, often by taking the current order for granted. Problem-solving theory is like a doctor treating one patient: it takes the world as given and asks how to make it run more smoothly. Critical theory is like the public-health researcher who asks why so many people in one district fall ill: it asks how the order arose, whom it serves and how it might change. Cox didn’t call problem-solving theory useless; it is useful within its limits, but it hides its own assumptions. So “critical” means questioning an order rather than being negative.", points:["Explains that, for Cox, no theory is neutral", "Defines problem-solving theory as taking the order as given and making it work, like the doctor", "Defines critical theory as asking how the order arose, whom it serves and how it could change", "Notes that Cox saw problem-solving theory as useful but hiding its assumptions", "Corrects the idea that “critical” means “negative”"]},
    {id:"e4u2-l4-x7", after:4, type:"mcq", q:"Which statement fits David Campbell’s argument in *Writing Security* (1992)?", options:[
      {t:"US foreign policy helped produce American identity", ok:true, why:"It did so by naming what was dangerous and foreign. For Campbell, identity isn’t fixed before policy; it is written through the dangers a state names."},
      {t:"US foreign policy is best explained by the distribution of capabilities", why:"That is a structural realist claim, which Campbell rejected."},
      {t:"Security threats are objective facts that discourse cannot affect", why:"Post-structuralists argue that how threats are known depends on discourse."},
      {t:"Democracies never construct enemies", why:"Campbell’s case was a democracy constructing dangers."}
    ]},
    {id:"e4u2-l4-x1", after:6, type:"mcq", q:"Tomás says: “The critical approaches are basically one school: they all agree with each other and only attack realism.” What is the best reply?", options:[
      {t:"They share key questions but often disagree among themselves", ok:true, why:"They share questions about how the order arose and whom it serves. But a Marxist and a post-structuralist start from different places, production and language, and criticize each other."},
      {t:"He is right: they form a single school with one leader and one method", why:"There is no single school; “critical” covers several traditions with different starting points."},
      {t:"They have nothing in common at all", why:"They share the habit of asking how the order arose, whom it serves and how it could change."},
      {t:"They all reject the study of the economy", why:"Historical materialists put the economy at the center."}
    ]}
   ],
   apply:{intro:"Ask “for whom?” of real texts. Public sources only; no one is observed or recorded.", tasks:[
    {t:"Who is this report for?", how:["Find a short policy report from a think tank or international organization.","Note the problem it sets out to solve and the solutions it considers.","Ask Cox’s question: what does it take as given? Who funds the organization, and whose interests might its framing serve?"], write:"The report… Problem and solutions… What it takes as given… Funding and possible interests…"},
    {t:"Trace a discourse", how:["Collect five phrases that news outlets in two different countries use about one region or group of countries.","Note what identity each phrase suggests, and what it makes seem normal or dangerous."], write:"Phrases from outlet 1… from outlet 2… What identities and dangers they construct…"},
    {t:"Seminar question", how:["Is critical theory a theory of IR, or a theory about IR theories? Write a paragraph with your claim, one piece of evidence, one counter-argument and your reply."], write:"My claim… Evidence… Counter-argument… My reply…"}
   ], proof:"Notes on one report’s framing and funding, a small discourse comparison, and a seminar paragraph."},
   read:[
    {book:"eirt", where:"Chapters 5 “Marxism” (Maïa Pal), 6 “Critical Theory” (Marcos Farias Ferreira) and 7 “Poststructuralism” (Aishling Mc Morrow)", note:"Read them for each approach’s history and recent cases."}
   ]
  },
  /* ===================== LESSON 10 · Gender, race, empire and the planet ===================== */
  {id:"e4u2-l11", title:"Gender, race, empire and the planet: feminist, postcolonial and green IR", minutes:90,
   hook:{q:"In 1989 Cynthia Enloe published a book asking “Where are the women?” in international politics. Its title names three places where she looked. What were they?", options:["Banks, borders and boardrooms","Bananas, beaches and bases","Parliaments, palaces and ports","Farms, factories and families"], answer:1, reveal:"**Bananas, Beaches and Bases.** Enloe looked at women working on banana plantations, in tourism and around military bases. She argued that world politics depends on such work, though most textbooks ignored it. Her motto became “the personal is international”. This lesson covers three approaches that ask who is left out of the usual story: feminist, postcolonial and green IR."},
   goals:[
     "Tell apart liberal, standpoint and post-structural feminist questions",
     "Describe two feminist research designs from the Asia-Pacific",
     "Explain the global color line and Vitalis’s claim about early US IR, with its evidence",
     "Explain Eckersley’s green state and the debate around it",
     "Compare the main question and a main critique of each approach"
   ],
   learn:[
    {h:"Feminist IR: several traditions", body:[
      {lead:"Feminist IR began by asking where women were in world politics. It soon asked a bigger question: how ideas about [[gender]] shape power, war and knowledge itself."},
      "Feminist IR has several traditions:",
      {list:[
        "**Liberal** feminists ask about women’s inclusion and rights. For example: how many women sit at a peace table?",
        "[[feminist-standpoint|Standpoint]] feminists argue that starting from women’s lives shows features of power that the powerful miss.",
        "**Post-structural** and **postcolonial** feminists study how gender categories themselves are made. They warn against speaking for all women, as if women everywhere had the same experience."
      ]},
      {h:"Your turn 1"},
      "In your notes, label each invented research question **liberal**, **standpoint** or **post-structural** feminist. The answers are at the start of the next part.",
      {ol:[
        "What share of negotiators at peace talks since 1990 were women?",
        "What do women who run food stalls at a guarded border crossing know about how the security policy really works?",
        "How do official speeches use the word “protect” to make some people seem strong and others seem helpless?"
      ]}
    ]},
    {h:"Key moves in the debate", body:[
      "**Answer to Your turn 1.** (1) Liberal: inclusion, measured by numbers. (2) Standpoint: what women’s lives show. (3) Post-structural: how gender categories are made in language.",
      {list:[
        "J. Ann Tickner (1988) rewrote Morgenthau’s six principles of realism from a feminist standpoint.",
        "Jean Bethke Elshtain’s *Women and War* (1987) studied two paired myths: men as “just warriors” and women as “beautiful souls” who need protecting.",
        "Robert Keohane (1989) invited feminists to offer testable research programs. Tickner’s reply, “You Just Don’t Understand” (1997), argued that the two sides were asking different kinds of questions.",
        "Christine Sylvester (1994) brought postmodern feminism into IR theory.",
        "Valerie Hudson and co-authors (*Sex and World Peace*, 2012) used large datasets to argue that the security of women is closely linked to the security of states."
      ]}
    ]},
    {h:"An alliance seen from below", body:[
      {ex:"Katharine Moon’s *Sex Among Allies* (1997) studied women who worked in the sex industry near US military bases in South Korea. She showed how alliance politics between two governments shaped these women’s lives. She also showed that the alliance depended on them: the two governments managed their work as part of keeping US troops content. This is Enloe’s “the personal is international” used as a research design.", label:"Worked example: an alliance seen from below"}
    ]},
    {h:"One peace accord, two questions", body:[
      {ex:"In 2014 the Philippine government and the Moro Islamic Liberation Front signed the Comprehensive Agreement on the Bangsamoro, a peace accord for parts of Mindanao. The government’s chief negotiator, Miriam Coronel-Ferrer, is widely described as the first woman chief negotiator to sign a final peace accord with an armed group. A liberal feminist might ask how her presence changed the talks. A standpoint feminist might ask which women’s experiences of the conflict the agreement reflected.", label:"Worked example: one peace accord, two feminist questions"},
      "Critics say gender explains less about war than power or class. Feminists reply that leaving gender out is itself a choice, and one that hides evidence."
    ]},
    {h:"Postcolonial and race-critical IR", body:[
      "{{w-e-b-du-bois|W. E. B. Du Bois}}, the African American scholar, wrote in *The Souls of Black Folk* (1903) that “the problem of the Twentieth Century is the problem of the color-line”. In “The African Roots of War” (1915) he linked the First World War to European rivalry over Africa. Together these give the idea of a [[global-colour-line|global color line]]: racial hierarchy as a structure of world politics.",
      "Later scholars built on this. Siba Grovogui’s *Sovereigns, Quasi Sovereigns, and Africans* (1996) showed how international law handled African self-determination on unequal terms. Sankaran Krishna (2001) wrote of the field’s “amnesia” about race. Dipesh Chakrabarty’s *Provincializing Europe* (2000) asked how to use European ideas without treating Europe as the model for everyone. And the [[subaltern]], those with the least power and voice, remain a central concern. The term comes from Gramsci, and the postcolonial scholar Gayatri Spivak made it widely known.",
      {h:"Your turn 2"},
      "Read this summary. In your notes, write (a) Vitalis’s claim and (b) two pieces of evidence he gives. The answer is at the start of the next part.",
      {ex:"Robert Vitalis’s *White World Order, Black Power Politics* (2015) argues that early US IR was openly about “race development”: how white powers should rule other peoples. He points out that the journal now called *Foreign Affairs* descends from the *Journal of Race Development*, founded in 1910. He also shows that Black scholars at Howard University, including Alain Locke, Ralph Bunche, Rayford Logan and Merze Tate, offered critiques of this view that the field later forgot.", label:"Your turn 2: Vitalis"}
    ]},
    {h:"Debates on the left", body:[
      "**Answer to Your turn 2.** (a) Claim: early US IR was openly concerned with race and the rule of white powers over other peoples, and the field later forgot this. (b) Evidence: *Foreign Affairs* descends from the *Journal of Race Development* (1910), and the Howard scholars’ critiques were later forgotten.",
      "The critical approaches argue with each other too. Vivek Chibber’s *Postcolonial Theory and the Specter of Capital* (2013) argued from a Marxist position. In his view, postcolonial theory overstates cultural differences between East and West and neglects capitalism, which shapes both. Postcolonial scholars replied that his reading of their work was too narrow.",
      "Others criticize some postcolonial work for treating “the West” as one bloc, when Western states and thinkers have disagreed sharply among themselves. Postcolonial scholars reply that they study a shared history of empire, not a single Western mind."
    ]},
    {h:"Green theory", body:[
      "Green theory asks what world politics looks like if the planet’s limits are taken seriously (see {{green-theory-ir}}). Robyn Eckersley’s *The Green State* (2004) argued that states, though part of the problem, can be reformed into [[green-state|green states]]. Such states would practice **ecological democracy**: giving a voice to everyone affected by environmental harm, including people abroad and future generations.",
      "More radical green thinkers question economic growth and even the sovereign state itself. They argue that problems such as climate change cross every border, so a system of separate states can’t solve them.",
      "Pacific voices bring the stakes home. For low-lying atoll states, rising seas raise questions about territory and even statehood. In 2023, Pacific Islands Forum leaders adopted a declaration on the continuity of statehood in the face of climate-related sea-level rise. It says a state continues to exist even if its land is lost. Critics call green theory utopian, or say it underrates what states can achieve through ordinary cooperation.",
      {h:"Your turn 3"},
      "Invented case: Atoll State’s land may be under water within a century. It asks other states to agree that its sea zones and its statehood will continue anyway. In your notes, write 3–5 sentences comparing how a green theorist and a realist would read this request. Use this checklist:",
      {list:["What the green theorist sees (who bears the harm, and who caused it)","What the green theorist proposes","What the realist sees (power and interest)","What the realist expects other states to do","One sentence on what each reading misses"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Comparing the approaches", body:[
      "**Answer to Your turn 3 (a model).** A green theorist sees a small state bearing harm it did little to cause, and asks for a voice for those affected, as Eckersley’s ecological democracy would. She would support the request as a matter of justice. A realist sees a weak state with little power, and expects other states to agree only if it costs them little or serves their interests, such as access to fishing. The green reading may underrate how much interests drive the response; the realist reading may miss the role that shared rules and fairness claims play in diplomacy.",
      {table:[
        ["Approach","Main question","A main critique"],
        ["Feminist","How does gender shape power and knowledge?","Gender explains less than power or class"],
        ["Postcolonial","How did empire and race shape the system?","It treats “the West” as one bloc"],
        ["Green","Who bears ecological harm, and what can states do?","It is utopian"]
      ]},
      {key:"Feminist, postcolonial and green approaches each ask who is missing from the usual story of world politics, and what changes when they are put back in."}
    ]},
    {h:"Key terms", body:[
      {terms:["gender","feminist-standpoint","global-colour-line","subaltern","green-state"]}
    ]}
   ],
   try:[
    {id:"e4u2-l4-x4", after:2, type:"match", q:"Match each feminist scholar to the work or argument.", pairs:[
      ["J. Ann Tickner (1988)","Rewrote Morgenthau’s six principles from a feminist standpoint","Her article in *Millennium* engaged classical realism directly."],
      ["Jean Bethke Elshtain (1987)","Men as “just warriors”, women as “beautiful souls” in *Women and War*","She showed how war stories rely on paired gender myths."],
      ["Katharine Moon (1997)","Alliance politics and the lives of women near US bases in South Korea","*Sex Among Allies* linked intimate lives to alliance politics."],
      ["Valerie Hudson and co-authors (2012)","The security of women is closely linked to the security of states","*Sex and World Peace* used large datasets."],
      ["Christine Sylvester (1994)","Brought postmodern feminism into IR theory","*Feminist Theory and International Relations in a Postmodern Era*."]
    ]},
    {id:"e4u2-l4-x5", after:5, type:"spot", q:"Notes on postcolonial and race-critical IR. Tap the claims that are wrong.", ask:"wrong", parts:[
      {t:"Du Bois wrote in 1903 that the problem of the twentieth century is the problem of the color-line.", flag:false, why:"Accurate: *The Souls of Black Folk* (1903)."}," ",
      {t:"Vitalis traced *Foreign Affairs* back to the *Journal of Race Development*.", flag:false, why:"Accurate: his 2015 book makes this point about early US IR."}," ",
      {t:"Postcolonial scholars agree that sovereignty was granted to all peoples equally from 1648.", flag:true, why:"The opposite: they stress that sovereignty was long denied to colonized peoples."}," ",
      {t:"Chibber’s 2013 book defends postcolonial theory against Marxist critics.", flag:true, why:"Chibber criticizes postcolonial theory from a Marxist position."}," ",
      {t:"Grovogui studied how international law treated African self-determination.", flag:false, why:"Accurate: *Sovereigns, Quasi Sovereigns, and Africans* (1996)."}
    ]},
    {id:"e4u2-l4-x6", after:6, type:"mcq", q:"Which claim best summarizes Robyn Eckersley’s argument in *The Green State* (2004)?", options:[
      {t:"States can be reformed to practice ecological democracy", ok:true, why:"Such a state would give a voice to those affected by environmental harm, including people abroad and future generations. Eckersley argued for changing the state rather than abolishing it."},
      {t:"States should be abolished at once and replaced by local communities", why:"Some radical greens argue something like this, but Eckersley’s point was that states can be reformed."},
      {t:"Environmental problems are best left to markets alone", why:"That isn’t a green theory position."},
      {t:"Only great powers matter for environmental politics", why:"Eckersley stressed giving a voice to those affected by harm, wherever they are."}
    ]},
    {id:"e4u2-l11-x1", after:7, type:"sort", q:"Which approach would most likely ask each research question?", buckets:["Feminist","Postcolonial","Green"], items:[
      {t:"Who does the unpaid care work that keeps a military base running?", b:0, why:"Asking about gendered work that world politics depends on is Enloe’s feminist question."},
      {t:"How did colonial borders drawn in Europe shape today’s conflicts in Africa?", b:1, why:"The legacy of empire is the postcolonial focus."},
      {t:"Should future generations have a voice in decisions about fossil fuels?", b:2, why:"Giving a voice to all those affected by environmental harm is Eckersley’s ecological democracy."},
      {t:"Why did early international law treat some peoples as not ready for sovereignty?", b:1, why:"Unequal sovereignty under empire is a central postcolonial question (Grovogui)."},
      {t:"How do war stories rely on images of brave men and women who need protecting?", b:0, why:"This is Elshtain’s “just warriors” and “beautiful souls”."}
    ]}
   ],
   apply:{intro:"Ask who is missing from the story. Public sources only; no one is observed or recorded.", tasks:[
    {t:"Read a summit for gender", how:["Look at the official photos and list of participants from one recent summit or peace negotiation.","Note who is present, in which roles, and who is absent.","Write which feminist tradition (liberal, standpoint, post-structural) would ask which question about what you found."], write:"The event… Who is present and in which roles… Who is absent… Questions each tradition would ask…"},
    {t:"Meet one idea", how:["Read Chapter 8 “Feminism”, 9 “Postcolonialism” or 11 “Green Theory” in the E-IR theory book.","Choose one concept it introduces that this lesson didn’t.","Write what it explains well, and one question a skeptic might ask."], write:"The concept and chapter… What it explains well… A skeptic’s question…"},
    {t:"Seminar question", how:["Do feminist and Marxist approaches complement or compete with each other? Write a paragraph with your claim, one piece of evidence, one counter-argument and your reply."], write:"My claim… Evidence… Counter-argument… My reply…"}
   ], proof:"Notes on one event read for gender, one new concept from a chapter, and a seminar paragraph."},
   read:[
    {book:"eirt", where:"Chapters 8 “Feminism” (Sarah Smith) and 9 “Postcolonialism” (Sheila Nair)", note:"Read them for each approach’s history and recent cases."},
    {book:"eirt", where:"Chapter 11 “Green Theory” (Hugh C. Dyer)", note:"A short introduction to green theory in IR."}
   ]
  },
  /* ===================== LESSON 11 · Global IR and theorizing from Asia ===================== */
  {id:"e4u2-l5", title:"Global IR and theorizing from Asia", minutes:90,
   hook:{q:"Some Chinese scholars have revived the ancient concept of *tianxia* (天下) as a possible basis for world order. What does *tianxia* literally mean?", options:["The Middle Kingdom","All under heaven","The mandate of heaven","Great harmony"], answer:1, reveal:"**All under heaven.** The term goes back about three thousand years, to the Zhou dynasty. The philosopher Zhao Tingyang revived it, most fully in a 2005 book. For him it is an idea of world order that starts from the whole world rather than from separate states. Supporters and critics argue strongly over it. This lesson sets out both sides, along with other theories from Asia, and asks why so much IR theory came from so few places."},
   goals:[
     "Explain Acharya and Buzan’s question about non-Western IR theory, and their answers",
     "State three critiques of the Global IR agenda",
     "Describe tianxia, moral realism and relational theory accurately, with the main critiques",
     "Weigh the two sides of the ASEAN Way debate using one event",
     "Apply Ayoob’s subaltern realism to a case"
   ],
   learn:[
    {h:"Why is there no non-Western IR theory?", body:[
      {lead:"In 2007 two scholars asked a question that sounded almost rude, and a whole research agenda grew from it."},
      "Amitav Acharya and Barry Buzan edited a special issue of the journal *International Relations of the Asia-Pacific* (2007). Their opening article asked: “Why is there no non-Western international relations theory?” Scholars in the issue wrote on China, India, Japan and Southeast Asia.",
      "Their answer was **not** that other regions lacked ideas. In a 2017 follow-up, they summed up the reasons for Western dominance:",
      {list:[
        "**A first-mover advantage**: Western scholars built the field first.",
        "**Training**: many non-Western scholars were trained in the United States and learned its theories.",
        "**Gramscian hegemony**: Western theory came to be accepted as simply “theory”, so ideas from elsewhere were not counted as theory at all.",
        "**Practical barriers**: scarce resources, few places to publish, language, and in some countries official disapproval of theoretical work."
      ]},
      "Arlene Tickner and Ole Wæver (2009) mapped how IR is actually taught and practiced around the world. They found the field more varied, and more unequal, than its textbooks suggest.",
      {h:"Your turn 1"},
      "A student writes: “There is little non-Western IR theory because thinkers outside the West had no ideas about world order.” In your notes, write two sentences: how Acharya and Buzan would reply, and one reason from their list that fits better. The answer is at the start of the next part."
    ]},
    {h:"Global IR and its critics", body:[
      "**Answer to Your turn 1 (a model).** Acharya and Buzan would reply that such ideas existed but were overlooked or not recognized as theory. A better reason is Gramscian hegemony: Western theory was accepted as “theory” itself, so other ideas weren’t counted. (First-mover advantage, training or practical barriers also fit.)",
      "Acharya’s 2014 agenda for [[global-ir|Global IR]] calls for an IR that draws on the histories, ideas and agency of every region (see {{global-ir}}). Acharya and Buzan’s *The Making of Global International Relations* (2019) retold the field’s first century as a global story. In their account, ideas about world order grew in many places. Britain and the United States after 1919 were only part of the story.",
      "Three critiques matter in seminars:",
      {list:[
        "**Difference hides in sameness.** Pinar Bilgin (2008) borrowed a phrase from the postcolonial theorist Homi Bhabha. She argued that much non-Western thought is “almost the same but not quite” as Western thought. Long, unequal contact has produced ideas that look borrowed but differ in unexpected ways. So a search only for something completely different misses where the difference lies.",
        "**Too polite about power.** Some critical scholars say Global IR doesn’t challenge the inequalities inside the field strongly enough.",
        "**National schools.** Efforts to build theory from one country’s history can become [[national-schools-ir|national schools]] that serve a government’s foreign policy. Acharya himself warns against this."
      ]},
      "Some mainstream scholars reply that good theory is already universal, so there is no need for regional labels."
    ]},
    {h:"Theorizing from China: three projects and their critics", body:[
      "Three projects are discussed most often (see {{chinese-ir-theory}}):",
      {list:[
        "**[[tianxia-system|Tianxia]].** Zhao Tingyang (*Tianxia tixi*, 2005; in English *All under Heaven*, 2021) argues that a world order should start from the whole world and include everyone, rather than from competing sovereign states.",
        "**[[moral-realism|Moral realism]].** Yan Xuetong (2011, 2019) draws on Chinese thinkers from before 221 BCE. He argues that the quality of a rising power’s political leadership, and its moral standing, decide whether it can overtake a leading power.",
        "**[[relational-theory|Relational theory]].** Qin Yaqing (2018) argues that actors are always actors-in-relations: relationships, not separate units, are the starting point."
      ]},
      "The critics matter just as much. William Callahan (2008) argued that tianxia’s inclusive language can make a hierarchical order, centered on one power, sound harmonious. Others note that relational ideas are also found outside China: Patrick Jackson and Daniel Nexon (1999) made a similar move in Western IR. Supporters reply that every theory, Western ones included, grows from a particular history. For them, that is a reason for more theories, not fewer.",
      "A related debate concerns East Asian history. David Kang (2003, 2010) studied the historical [[tribute-system|tribute system]] around China. He argued that it produced a stable **hierarchy** with less war than European anarchy. Acharya (2003) replied that this history was more varied, and that Southeast Asian states will not accept a new hierarchy.",
      {h:"Your turn 2"},
      "In your notes, write one piece of historical evidence that would support Kang, and one that would support Acharya. The answers are at the start of the next part."
    ]},
    {h:"The ASEAN Way: community or process?", body:[
      "**Answer to Your turn 2 (a model).** Kang: long periods in which states that accepted the tribute system fought few wars with China or each other. Acharya: wars, rebellions or long-running resistance to China in parts of Southeast Asia, or states that took part in tribute for trade while acting independently.",
      "The [[asean-way|ASEAN Way]] is ASEAN’s style of diplomacy. It means non-interference and peaceful settlement of disputes, written into the 1976 Treaty of Amity and Cooperation, plus decision by consensus and quiet, informal talks. Acharya (*Constructing a Security Community in Southeast Asia*, 2001) argued that these shared norms built a security community. David Martin Jones and Michael Smith (“Making Process, Not Progress”, 2007) argued that ASEAN produces meetings rather than results, and that its unity is overstated.",
      {ex:"**What each side expects:** Acharya: shared habits of consultation should let members agree on wording even on hard issues. Jones and Smith: unity should fail when interests clash.\n**The facts:** on 13 July 2012, ASEAN’s foreign ministers in Phnom Penh ended their annual meeting without a joint statement, for the first time in the group’s 45 years. The Philippines wanted the statement to mention its standoff with China at Scarborough Shoal. Cambodia, in the chair, said the statement could not become “hostage” to that dispute.", label:"Worked example: one meeting, two sides (1 of 2)"}
    ]},
    {h:"Reading the Phnom Penh meeting", body:[
      {ex:"**Reading the evidence:** for Jones and Smith, consensus broke down over a security issue involving an outside power. For Acharya, the failure was treated as a shocking breach, which shows how strong the expectation of consensus had become.\n**Result:** “The meeting supports the view that ASEAN unity is fragile when great-power interests divide members. But the shock it caused shows how firmly members expected consensus, which fits Acharya’s claim that the norm is real. A study would compare many contested meetings, not one.”\n**Common mistake:** treating one dramatic failure, or one success, as proof.", label:"Worked example: one meeting, two sides (2 of 2)"}
    ]},
    {h:"Subaltern realism and other voices", body:[
      "Other voices from Asia matter too. Mohammed Ayoob’s [[subaltern-realism|subaltern realism]] (2002) argued that for many postcolonial states, the main threats come from inside: weak institutions, armed groups and contested borders left by empire. So, in his view, a realism built for great powers misreads them. Indonesia’s “free and active” foreign policy, set out by Mohammad Hatta in a 1948 speech, is an early Asian statement of the thinking behind [[non-aligned-movement|non-alignment]].",
      {h:"Your turn 3"},
      "Invented case: Riverland became independent in 1960. It has never been invaded, but it faces two armed groups in its border regions and a government that struggles to collect taxes. A great-power realist sees “no threat”. In your notes, write 2–3 sentences reading Riverland’s security through Ayoob’s subaltern realism. The answer is at the start of the next part."
    ]},
    {h:"Using voices from many regions fairly", body:[
      "**Answer to Your turn 3 (a model).** For Ayoob, Riverland’s main security problem is inside: armed groups and a weak state that can’t collect taxes. A realism built for great powers looks only at threats from other states, so it misses this. Building a stronger state at home would be Riverland’s first security goal.",
      "Three habits help you use these debates fairly in a seminar or a research paper:",
      {list:[
        "**Attribute every claim.** Write “Kang argues…”, not “East Asia was peaceful…”.",
        "**Give each idea its critics**, whatever its region. Tianxia has Callahan; the democratic peace has Layne and Rosato.",
        "**Separate scholarship from official positions.** A theory written in one country does not speak for its government, and a government’s use of a theory doesn’t make it right or wrong."
      ]},
      {key:"Global IR widens whose ideas and histories count. Like any theory, each new idea needs its evidence and its critics."}
    ]},
    {h:"Key terms (1 of 2)", body:[
      {terms:["global-ir","national-schools-ir","tianxia-system","moral-realism"]}
    ]},
    {h:"Key terms (2 of 2)", body:[
      {terms:["relational-theory","tribute-system","asean-way","subaltern-realism"]}
    ]}
   ],
   try:[
    {id:"e4u2-l5-x1", after:0, type:"mcq", q:"Which explanation for the lack of non-Western IR theory did Acharya and Buzan **reject**?", options:[
      {t:"That non-Western societies had no ideas about international order", ok:true, why:"They stressed that such ideas exist but were overlooked, under-resourced or not recognized as “theory”."},
      {t:"That Western theory enjoyed a first-mover advantage", why:"They accepted this as one of the reasons for Western dominance."},
      {t:"That many non-Western scholars were trained in the United States", why:"They listed this as a reason, not something they rejected."},
      {t:"That scarce resources and few publishing outlets held scholars back", why:"These were among the barriers they described."}
    ]},
    {id:"e4u2-l5-x8", after:0, type:"explain", q:"Acharya and Buzan asked “Why is there no non-Western IR theory?” Explain why their answer was not that other regions lacked ideas, and how the reasons they gave for Western dominance support that answer.", size:"3–4 sentences", hint:"Think about how the field grew, and who had the resources to publish.", model:"Acharya and Buzan argued that Western dominance came from how the field developed, not from a lack of ideas elsewhere. Western scholars had a first-mover advantage, and many non-Western scholars were trained in the United States. There was also Gramscian hegemony: Western theory came to be accepted as simply “theory”, so ideas from elsewhere were not counted as theory at all. Practical barriers added to this, such as scarce resources, few publishing outlets, language and, in some countries, official disapproval of theoretical work.", points:["Says they did not blame a lack of ideas in other regions", "Explains first-mover advantage or training in the United States", "Explains Gramscian hegemony: Western theory accepted as just “theory”", "Names a practical barrier, such as resources, publishing outlets or language"]},
    {id:"e4u2-l5-x7", after:1, type:"mcq", q:"Pinar Bilgin (2008) said non-Western thought about world politics is often “almost the same but not quite” as Western thought. What was her point?", options:[
      {t:"Similar-looking thought can hide real differences", ok:true, why:"Long, unequal contact with the West has produced thought that looks similar but differs in unexpected ways, so searching only for something completely different misses it."},
      {t:"Non-Western thought is a poor copy that adds nothing", why:"That isn’t her claim; she argued the difference is subtle, not absent or worthless."},
      {t:"Only Western theory can be called theory", why:"Bilgin was questioning that kind of boundary, not defending it."},
      {t:"Non-Western thought is completely different from Western thought", why:"Her phrase says the opposite: almost the same, but not quite."}
    ]},
    {id:"e4u2-l5-x3", after:2, type:"mcq", q:"What was William Callahan’s main criticism of tianxia theory (2008)?", options:[
      {t:"It can make a hierarchical order sound harmless", ok:true, why:"His title asked whether tianxia is “post-hegemonic or a new hegemony”."},
      {t:"It is a Western idea in Chinese clothing", why:"Callahan didn’t argue that; tianxia is an ancient Chinese concept."},
      {t:"It is the same as relational theory", why:"Relational theory is Qin Yaqing’s separate project. Callahan’s point was about hierarchy and power."},
      {t:"It ignores the role that morality plays in politics", why:"Tianxia theory puts great weight on moral order; the critique concerned hierarchy."}
    ]},
    {id:"e4u2-l5-x2", after:5, type:"match", q:"Match each idea to the scholar most associated with it.", pairs:[
      ["Tianxia as a world order starting from the whole world","Zhao Tingyang","*Tianxia tixi* (2005); English edition 2021."],
      ["Moral realism: leadership and moral standing decide power shifts","Yan Xuetong","*Leadership and the Rise of Great Powers* (2019)."],
      ["Actors are always actors-in-relations","Qin Yaqing","*A Relational Theory of World Politics* (2018)."],
      ["Postcolonial states’ main threats come from inside","Mohammed Ayoob","Subaltern realism (2002)."],
      ["Historical East Asia was a stable hierarchy around China","David Kang","“Getting Asia Wrong” (2003); *East Asia Before the West* (2010)."],
      ["ASEAN produces process, not progress","Jones and Smith","Their 2007 article in *International Security*."]
    ]}
   ],
   apply:{intro:"Bring in voices from more regions. Public sources only.", tasks:[
    {t:"Meet one idea from another tradition", how:["Read Chapter 16 “Asian Perspectives” or Chapter 17 “Global South Perspectives” in the E-IR theory book.","Choose one concept or thinker it introduces.","Write what the idea explains well, and one question a skeptic might ask."], write:"The idea and its source… What it explains well… A skeptic’s question… How a supporter might reply…"},
    {t:"Seminar questions", how:["Is Global IR a new theory, a widening of the conversation, or a critique of the field?","Can tianxia or relational theory explain cases outside East Asia?","Pick one and write a paragraph: your claim, one piece of evidence, one counter-argument and your reply."], write:"My question… Claim… Evidence… Counter-argument… Reply…"}
   ], proof:"Notes on one idea from another tradition, and a seminar paragraph."},
   read:[
    {book:"eirt", where:"Chapter 10 “Towards a Global IR?” (Amitav Acharya), Chapter 16 “Asian Perspectives” (Pichamon Yeophantong) and Chapter 17 “Global South Perspectives” (Lina Benabdallah, Victor Adetula and Carlos Murillo-Zamora)", note:"Acharya’s own short case for Global IR, then two chapters of ideas from Asia, Africa and Latin America."}
   ]
  },
  /* ===================== LESSON 12 · Theory at work ===================== */
  {id:"e4u2-l12", title:"Theory at work: one crisis, many lenses, and a theoretical framework", minutes:90,
   hook:{q:"During the Asian financial crisis, one country proposed an “Asian Monetary Fund” in September 1997 to help the region. The idea was shelved. Which country proposed it?", options:["China","Japan","South Korea","Indonesia"], answer:1, reveal:"**Japan.** The United States and the IMF opposed the plan, and China gave it no clear support, so it was shelved. Each theory in this unit reads that moment differently: as power politics, as institution-building, as a clash of ideas, or as a question of whose interests the rules served. This lesson runs one crisis through every lens, then shows how to turn theories into a framework for your own research."},
   goals:[
     "Read a timeline of the 1997–98 Asian financial crisis and work with its dates",
     "Say what each lens sees in the crisis, and what it misses",
     "Explain what a theoretical framework is and the four rules for building one",
     "Draft a framework: rival theories, expectations, indicators and scope",
     "Recognize theory used as decoration, and the two opposite warnings about paradigms"
   ],
   learn:[
    {h:"The 1997–98 crisis in brief", body:[
      {lead:"A good way to see what theories do is to give them all the same case."},
      "In the 1990s, money flowed fast into fast-growing Southeast and East Asian economies. Much of it was short-term lending that could leave just as fast. In 1997 it did.",
      {table:[
        ["Date","Event"],
        ["2 July 1997","Thailand lets its currency, the baht, float; it falls sharply"],
        ["Second half of 1997","IMF-led rescue packages for Thailand, Indonesia and South Korea, with tough conditions"],
        ["September 1997","Japan proposes an Asian Monetary Fund; it is shelved"],
        ["May 1998","Indonesia’s President Suharto resigns"],
        ["September 1998","Malaysia brings in controls on money leaving the country"],
        ["May 2000","ASEAN+3 finance ministers launch the Chiang Mai Initiative"]
      ]},
      {h:"Your turn 1"},
      "Use the table. In your notes, answer: (a) How many months passed between the baht float and Suharto’s resignation? (b) Which event on the list is an example of the region building its own institution? The answers are at the start of the next part."
    ]},
    {h:"Six lenses on one crisis", body:[
      "**Answer to Your turn 1.** (a) **10 months**: from July 1997 to May 1998. (b) The Chiang Mai Initiative (May 2000), a network of currency swaps among the ASEAN+3 countries. The Asian Monetary Fund would also have been one, but it was shelved.",
      "Each lens in this unit asks a different question about the same events:",
      {table:[
        ["Lens","What it sees","What it misses"],
        ["Realism","US influence through the IMF; Japan’s regional bid blocked","Why the region then built new cooperation"],
        ["Liberal institutionalism","Panic spreading through ties; the Chiang Mai Initiative as a new regime","The power behind the IMF’s conditions"],
        ["Constructivism","The “Asian miracle” relabeled “crony capitalism”; in Korea, still the “IMF crisis”","The material force of money leaving"]
      ]}
    ]},
    {h:"Three more lenses", body:[
      {table:[
        ["Lens","What it sees","What it misses"],
        ["Critical and Marxist","A “Wall Street–Treasury–IMF complex” (Wade and Veneroso, 1998); who paid for cuts","Mistakes in domestic policy"],
        ["Feminist","Who absorbed the costs in households and informal work","The international bargaining"],
        ["Postcolonial and Global IR","Memories of outside control; regional action such as Malaysia’s controls","Divisions within the region"]
      ]},
      "Even critics who were not radical joined in. The trade economist Jagdish Bhagwati (“The Capital Myth”, 1998) attacked the push for free flows of money across borders. Economists still debate whether the IMF’s conditions and Malaysia’s controls helped or hurt. The point is not to crown a winner, but to see that each lens asks a different question."
    ]},
    {h:"Practice: compare two lenses", body:[
      {h:"Your turn 2"},
      "In your notes, write 3–5 sentences comparing what realism and constructivism each see and miss in the crisis. Use this checklist:",
      {list:["One thing realism sees","One thing constructivism sees","One thing each misses","A closing sentence on why using both helps"]},
      "A model answer is at the start of the next part."
    ]},
    {h:"What a theoretical framework is", body:[
      "**Answer to Your turn 2 (a model).** Realism sees power at work: the United States, through the IMF, blocked Japan’s Asian Monetary Fund. Constructivism sees a battle of ideas: the same economies went from “miracle” to “crony capitalism” in months, and Koreans still call it the “IMF crisis”. Realism misses why the region then built new cooperation through ASEAN+3; constructivism can underrate the hard force of money leaving the region. Using both shows the power behind the crisis and the meanings people gave it.",
      "A dissertation or research paper in IR usually needs a [[theoretical-framework|theoretical framework]] (see {{theoretical-framework}}). It names the theories that guide the study, says what they lead you to expect, and says how you will observe their concepts. It is the bridge between the theories in this unit and your own evidence.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e4u2-l5-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="20" y="8" width="300" height="50" rx="8" stroke-width="2"/><text x="170" y="29" text-anchor="middle">1 A puzzle</text><text class="s" x="170" y="47" text-anchor="middle">Why did ASEAN+3 build a swap network?</text><path class="d-ink" d="M170 60 L170 74" stroke-width="2" marker-end="url(#e4u2-l5-a)"/><rect class="d-gold" x="20" y="76" width="300" height="50" rx="8" stroke-width="2"/><text x="170" y="97" text-anchor="middle">2 Rival theories</text><text class="s" x="170" y="115" text-anchor="middle">institutionalism vs realism vs identity</text><path class="d-ink" d="M170 128 L170 142" stroke-width="2" marker-end="url(#e4u2-l5-a)"/><rect class="d-sage" x="20" y="144" width="300" height="50" rx="8" stroke-width="2"/><text x="170" y="165" text-anchor="middle">3 Expectations</text><text class="s" x="170" y="183" text-anchor="middle">what we should see if each is right</text><path class="d-ink" d="M170 196 L170 210" stroke-width="2" marker-end="url(#e4u2-l5-a)"/><rect class="d-rose" x="20" y="212" width="300" height="50" rx="8" stroke-width="2"/><text x="170" y="233" text-anchor="middle">4 Concepts to indicators</text><text class="s" x="170" y="251" text-anchor="middle">e.g. “identity”: words in joint statements</text><path class="d-ink" d="M170 264 L170 278" stroke-width="2" marker-end="url(#e4u2-l5-a)"/><rect class="d-lup" x="20" y="280" width="300" height="44" rx="8" stroke-width="2"/><text x="170" y="307" text-anchor="middle">5 Evidence, then revise</text></svg>', alt:"Five stacked boxes with arrows. 1: a puzzle, for example why ASEAN+3 built a swap network. 2: rival theories, such as institutionalism, realism and identity. 3: expectations, meaning what we should see if each is right. 4: concepts turned into indicators, for example identity measured through words in joint statements. 5: evidence, then revise.", cap:"A framework turns theory into things you can look for. Rival theories make the test fair."}
    ]},
    {h:"Four rules for a framework", body:[
      {ol:[
        "**Choose for the puzzle**, not for fashion. A theory earns its place if it explains your puzzle and a rival would explain it differently.",
        "**State expectations.** What should you observe if the theory is right, and what would count against it?",
        "**Operationalize.** Turn each concept into an **indicator**, something you can observe. State your [[scope-conditions|scope conditions]]: where and when the argument is meant to hold.",
        "**Return to theory in the conclusion.** What did your case show about the theories?"
      ]},
      "[[middle-range-theory|Middle-range theories]], about one mechanism or one kind of case, are often more useful here than whole families of theory. “States that depend on one export market avoid quarrels with that market” is easier to test than “liberalism”."
    ]},
    {h:"Building a framework: a worked example", body:[
      {ex:"**The puzzle:** Solomon Islands (16 September 2019) and Kiribati (20 September 2019) switched diplomatic recognition from Taipei to Beijing in the same week. Why did they switch, while Pacific neighbors such as Tuvalu, Palau and the Marshall Islands kept their ties at the time?\n**Rival theories:** (a) an inducement account: small states follow the larger offer of aid, trade and investment. (b) A domestic-politics account, in the spirit of neoclassical realism: switches depend on governing coalitions and who gains at home. (c) A constructivist account: switches depend on how leaders frame China and Taiwan in debates about development and sovereignty.", label:"Worked example: a framework from a puzzle (1 of 2)"},
      {ex:"**Expectations:** (a) switches follow concrete offers, whatever the debate at home. (b) Switches follow elections or coalition changes and are contested at home. (c) Officials’ language changes before the decision.\n**Indicators:** aid pledges and their timing, election dates, cabinet decisions and debates in parliament, and the words used in speeches and official reports.\n**Scope:** small Pacific states that recognized Taipei in the 2010s.\n**Return to theory:** the conclusion will say which expectations held, where, and why, comparing the two states that switched with three that didn’t.\n**Common mistake:** a framework chapter that describes realism and constructivism in general and is never used again.", label:"Worked example: a framework from a puzzle (2 of 2)"},
      {h:"Your turn 3"},
      "Puzzle: why did the ASEAN+3 countries build the Chiang Mai Initiative after the 1997–98 crisis? In your notes, write: two rival theories from this unit, what each expects you to find, and one indicator for each. A model answer is at the start of the next part."
    ]},
    {h:"Theory as decoration, and two opposite warnings", body:[
      "**Answer to Your turn 3 (a model).** Institutionalism expects the countries to build rules that lower the cost of helping each other in the next crisis. Indicator: the swap rules themselves, and officials’ statements about reducing future risk. Realism expects the design to reflect who holds the money and power: the largest contributors should control the rules. Indicator: each country’s share of the funds and its voting weight. (A constructivist could instead expect new talk of an “East Asian” identity, measured through the words in joint statements.)",
      "The warning sign of **theory as decoration** is a framework chapter that the rest of the work never uses again. The theories are described, but they don’t shape what is observed or how the findings are read.",
      "Seminars also discuss two opposite warnings. John Mearsheimer and Stephen Walt (“Leaving Theory Behind”, 2013) argued that IR had drifted into simple hypothesis testing without serious theory. David Lake (“Why ‘isms’ Are Evil”, 2011) argued that loyalty to big families of theory, the “isms”, had become a barrier to good research.",
      "Many scholars now pair a clear framework with [[analytic-eclecticism|analytic eclecticism]]: borrowing mechanisms from several theories to explain one problem, and saying so openly. This unit’s twelve lessons are a toolkit for exactly that.",
      {key:"A good framework is a promise you keep. It tells the reader what you will look for, and the rest of the work looks for it."}
    ]},
    {h:"Key terms", body:[
      {terms:["theoretical-framework","middle-range-theory","scope-conditions","analytic-eclecticism"]}
    ]}
   ],
   try:[
    {id:"e4u2-l5-x4", after:2, type:"sort", q:"Which lens is each reading of the 1997–98 Asian financial crisis using?", buckets:["Realism","Liberal institutionalism","Constructivism","Critical / Marxist"], items:[
      {t:"The United States used its weight in the IMF to block Japan’s proposed Asian Monetary Fund.", b:0, why:"Great-power influence and blocked regional leadership is a realist reading."},
      {t:"The Chiang Mai Initiative created swap rules that lower the cost of helping each other next time.", b:1, why:"Institutions lowering the costs of cooperation is institutionalism."},
      {t:"Talk of an “Asian miracle” turned quickly into talk of “crony capitalism”.", b:2, why:"How meanings and labels changed is a constructivist focus."},
      {t:"A “Wall Street–Treasury–IMF complex” pushed open capital markets that served financial interests.", b:3, why:"Wade and Veneroso’s argument is about whose economic interests the rules served."},
      {t:"In South Korea the crisis is still widely called the “IMF crisis”.", b:2, why:"The name carries a shared memory and meaning, which constructivists study."},
      {t:"Each government judged the crisis by whether it left it stronger or weaker than its regional rivals.", b:0, why:"Concern with relative position among rivals is a realist reading."}
    ]},
    {id:"e4u2-l5-x5", after:5, type:"order", q:"Put the steps of building a theoretical framework in order.", items:[
      {t:"Pose a puzzle", why:"A puzzle (something surprising that needs explaining) comes first."},
      {t:"Choose rival theories that would explain it differently", why:"Rivals make the test fair."},
      {t:"State what each theory expects you to observe", why:"Expectations make evidence able to count."},
      {t:"Turn concepts into indicators and state scope conditions", why:"Operationalization makes the expectations checkable."},
      {t:"Gather and weigh the evidence", why:"Only now can the evidence speak."},
      {t:"Return to the theories in the conclusion", why:"A research project should say what its case shows about theory."}
    ]},
    {id:"e4u2-l12-x1", after:5, type:"mcq", q:"Ana is studying why some small states switch diplomatic recognition. Which is a middle-range theory she could test?", options:[
      {t:"Small states switch when a rival offers more aid before an election", ok:true, why:"This names one mechanism for one kind of case, which makes it testable. That is what middle-range theory means."},
      {t:"Liberalism, as a whole family of theories, explains all of world politics", why:"This names a whole family of theories, not one mechanism. It is too broad to test directly."},
      {t:"Small states always do what the great powers want them to do", why:"This is a sweeping claim about all cases, not a specific mechanism, and it is easy to show wrong with one case."},
      {t:"Every state is different, so no pattern can be found", why:"This rules out theory altogether, so it gives nothing to test."}
    ]},
    {id:"e4u2-l5-x6", after:7, type:"spot", q:"From a draft research proposal. Tap the signs of theory used as decoration or poor framework practice.", ask:"poor practice", parts:[
      {t:"This study uses constructivism because it is the most popular approach today.", flag:true, why:"Popularity is not a reason. A theory should be chosen because it explains the puzzle better than a rival would."}," ",
      {t:"Chapter 2 sets out what realist and institutionalist accounts would each expect us to find.", flag:false, why:"Good practice: rival expectations make the test fair."}," ",
      {t:"“Regional identity” is measured through the wording of joint statements over twenty years.", flag:false, why:"Good practice: a concept turned into an observable indicator."}," ",
      {t:"The theory chapter is not referred to again after Chapter 2.", flag:true, why:"This is the classic sign of theory as decoration."}," ",
      {t:"Evidence that fits neither theory will be left out to keep the argument clear.", flag:true, why:"Awkward evidence must be reported; it may show the framework’s limits."}," ",
      {t:"The argument is limited to Southeast Asian states after 1997.", flag:false, why:"Good practice: stating scope conditions."}
    ]}
   ],
   apply:{intro:"Practice the craft of a framework on events you choose.", tasks:[
    {t:"Run one event through two lenses", how:["Choose a settled historical event from any region (a treaty, a crisis or the founding of an organization).","Write a short paragraph for each of two lenses from this unit: what it sees and what it misses."], write:"The event… Lens 1 sees… misses… Lens 2 sees… misses…"},
    {t:"Draft a framework paragraph", how:["Write a puzzle you might study.","Name two rival theories and what each would expect you to find.","Turn one key concept into an indicator, and state your scope conditions."], write:"Puzzle… Theory A expects… Theory B expects… Concept and indicator… Scope conditions…"},
    {t:"Seminar question", how:["When does a theoretical framework help a research project, and when does it get in the way? Write a paragraph with your claim, one piece of evidence, one counter-argument and your reply."], write:"My claim… Evidence… Counter-argument… My reply…"}
   ], proof:"One event read through two lenses, a draft framework paragraph and a seminar paragraph."},
   read:[
    {book:"eirt", where:"Chapter 20 “The ‘Isms’ Are Evil. All Hail the ‘Isms’!” (Alex Prichard)", note:"A lively take on whether families of theory help or hinder research, useful before writing a framework."}
   ]
  }
  ],
  checkpoint:["e4u2-q02","e4u2-q05","e4u2-q09","e4u2-q15","e4u2-q11","e4u2-q20","e4u2-q23","e4u2-q26","e4u2-q28","e4u2-q31","e4u2-q38","e4u2-q45"],
  cpBank:[
   {id:"e4u2-cp01", lesson:"e4u2-l7", level:2, q:"Country Y is weaker overall than Country X. But Y borders small State Z, has tanks built for invasion, and its leaders threaten Z. Z allies with distant X against Y. Which theory explains Z’s choice best?", options:[
     {t:"Balance of power: states ally against whichever state is strongest overall", why:"A pure balance-of-power reading would expect Z to balance against X, the strongest state. Z does the opposite, so power alone doesn’t explain it."},
     {t:"Bandwagoning for profit: Z joins the stronger side to share in its gains", why:"Schweller’s bandwagoning is about joining a rising side for gain. Z is acting out of fear of a nearby threat, not hoping for spoils."},
     {t:"Walt’s balance of threat: Y is near, has offensive forces and shows hostile intent", ok:true, why:"Walt argued states balance against threats, made of power, geographic nearness, offensive capability and perceived intentions. Y scores high on three of the four."},
     {t:"Offshore balancing: Z waits for a distant great power to step in and contain Y alone", why:"Offshore balancing is a strategy for the distant great power, which steps in only when needed. Z is actively forming an alliance."}]},
   {id:"e4u2-cp02", lesson:"e4u2-l7", level:2, q:"A state’s leaders agree that a neighbor is rising fast and is a threat. But rival elite factions block new taxes, so defense spending barely grows. Which approach explains this best?", options:[
     {t:"Neoclassical realism, as in Schweller’s account of underbalancing by divided elites", ok:true, why:"Neoclassical realism says system pressures pass through domestic “transmission belts”. Schweller’s *Unanswered Threats* explains why divided elites can make a state underbalance."},
     {t:"Structural realism, because Waltz’s theory predicts each government’s budget choices", why:"Waltz insisted his theory explains recurring patterns in the system, not one government’s foreign policy. Domestic splits are outside it."},
     {t:"Offensive realism, because Mearsheimer says states always maximize relative power", why:"Offensive realism would expect a threatened state to seek more power. It doesn’t explain why domestic politics held this state back."},
     {t:"Neoliberal institutionalism, because institutions persist after hegemony", why:"Keohane’s argument is about why international institutions survive, not about domestic quarrels over defense taxes."}]},
   {id:"e4u2-cp03", lesson:"e4u2-l2", level:1, q:"At trade talks, a negotiator tells the other side: “I could accept this deal, but my parliament will never ratify it, so you must offer more.” Which idea describes her position?", options:[
     {t:"Krasner’s definition of an international regime", why:"A regime is a set of principles, norms, rules and procedures in an issue area. The quote is about bargaining with two audiences at once."},
     {t:"Jervis’s spiral model", why:"The spiral model is about insecure rivals whose threats make each other more afraid. It says nothing about legislatures ratifying deals."},
     {t:"The shadow of the future", why:"The shadow of the future is the expectation of repeated dealings that makes cooperation pay. The negotiator is pointing to domestic limits, not future rounds."},
     {t:"Putnam’s two-level game", ok:true, why:"Putnam showed that negotiators bargain at once with foreign governments and with their own legislatures and voters, and can use limits at home to win concessions abroad."}]},
   {id:"e4u2-cp04", lesson:"e4u2-l2", level:2, q:"Small Country S sends 60% of its exports to Big Country B. B sends only 2% of its exports to S. A commercial liberal says the trade restrains both sides equally. Which reply best uses Hirschman (1945)?", options:[
     {t:"Agreed: trade raises the cost of conflict for both, so the restraint is equal", why:"This ignores the imbalance. Hirschman’s point was that dependence is rarely equal, and the less dependent side gains power."},
     {t:"B gains influence over S, because S depends on B far more than B depends on S", ok:true, why:"Hirschman argued that a large economy can gain influence over small partners that depend on it more than it depends on them. Interdependence is a source of power as well as restraint."},
     {t:"B can watch S’s data through a network hub, the “panopticon” effect", why:"The panopticon effect, from Farrell and Newman, is about controlling a network hub. This case is about the share of trade, not hubs or data."},
     {t:"The trade itself is a regime that binds both sides to the same rules", why:"A trade flow is not a regime. A regime needs shared principles, norms, rules and procedures, and it would not remove the imbalance anyway."}]},
   {id:"e4u2-cp05", lesson:"e4u2-l8", level:2, q:"Two elected governments avoid war in a crisis. Newspapers in both countries called the other side “a fellow free nation we cannot fight”. Which argument puts this evidence at its center?", options:[
     {t:"Layne’s “Kant or Cant”: power and national interest, not democracy, decided the crisis", why:"Layne would look at the military balance and national interests, not at how each side described the other."},
     {t:"Owen: the peace holds when democracies perceive each other as liberal", ok:true, why:"Owen added a constructivist twist to the democratic peace: what matters is whether each side sees the other as liberal, which is exactly what the newspapers show."},
     {t:"Gartzke’s capitalist peace: market economies explain the pattern", why:"Gartzke points to markets and shared interests. The evidence here is about perceptions of each other as free nations, not economics."},
     {t:"Spiro’s argument that peace between democracies may be due to chance", why:"Spiro made a statistical point about small numbers. He would not explain one crisis by what newspapers wrote."}]},
   {id:"e4u2-cp06", lesson:"e4u2-l3", level:3, q:"Two newly independent neighbors each read the other’s first border patrols as hostile and arm in response. Within a few years both treat rivalry as normal. Which pair of readings fits best?", options:[
     {t:"Jervis’s deterrence model fits, since both are aggressive; Wendt would agree that anarchy made rivalry unavoidable", why:"Nothing shows either side was aggressive, and Wendt argued the opposite: self-help is an institution that actors create, not a fact of anarchy."},
     {t:"Both would say the rivalry is now permanent, because shared expectations can never change", why:"Wendt’s whole point is that cultures of anarchy can change, although one held by legitimacy is very hard to shift. Jervis also says reassurance can help in a spiral."},
     {t:"Mearsheimer’s offensive realism fits best, and Wendt is a classic source for that theory", why:"Wendt is a constructivist critic of structural realism, not a source for offensive realism."},
     {t:"Jervis sees a spiral of insecurity; Wendt adds that their readings built the rivalry", ok:true, why:"This combines Lesson 2 and Lesson 6: insecure states made each other more afraid (a spiral), and, as Wendt argued, their readings of first moves became shared expectations of rivalry."}]},
   {id:"e4u2-cp07", lesson:"e4u2-l9", level:1, q:"A minister says foreign streaming services threaten “the very survival of our national language” and asks for emergency powers to block them. In Buzan, Wæver and de Wilde’s terms, which sector is this?", options:[
     {t:"The societal sector, with the national language as referent object", ok:true, why:"The societal sector’s typical referent object is a collective identity such as a nation, religion or language."},
     {t:"The military sector, with the state’s territory as referent object", why:"Nothing here threatens borders or territory. The claimed threat is to a language, a collective identity."},
     {t:"The economic sector, with the streaming firms as referent object", why:"The firms are presented as the threat, not as the thing to protect. The referent object is the language."},
     {t:"The environmental sector, with ecosystems as referent object", why:"The environmental sector covers ecosystems, climate and species. A language belongs to the societal sector."}]},
   {id:"e4u2-cp08", lesson:"e4u2-l10", level:3, q:"Diego describes the 1955 Bandung Conference as part of Bull’s “revolt against the West”. Which point would a postcolonial critic most likely add?", options:[
     {t:"That Bandung shows Asian and African states fully accepted the old standard of civilization", why:"The revolt Bull described was a struggle against unequal sovereignty and racial hierarchy, so this misreads both Bull and Bandung."},
     {t:"That racial equality was never among the revolt’s demands", why:"Racial equality was one of Bull’s five struggles, and race is central to postcolonial and race-critical IR, from Du Bois’s color line onwards."},
     {t:"That “expansion” is a polite word for conquest of peoples with their own orders", ok:true, why:"This links Lesson 8 and Lesson 10: postcolonial critics accept that a revolt happened but challenge the English School’s story of a peaceful “expansion”."},
     {t:"That the revolt was only about class, so race and empire do not matter", why:"That is closer to a Marxist critique like Chibber’s, and even he does not say empire is irrelevant. Postcolonial scholars put empire and race at the center."}]},
   {id:"e4u2-cp09", lesson:"e4u2-l11", level:1, q:"Marisol interviews women who trade food at a heavily guarded border crossing. She argues that their daily experience shows how the security policy really works, in ways officials miss. Which feminist tradition is this?", options:[
     {t:"Liberal feminism", why:"Liberal feminists ask about women’s inclusion and rights, such as how many women sit in decision-making roles. Marisol’s claim is about what women’s lives reveal."},
     {t:"Standpoint feminism", ok:true, why:"Standpoint feminists argue that the view from women’s lives reveals what the powerful miss."},
     {t:"Post-structural feminism", why:"Post-structural feminists study how gender categories themselves are made in discourse, not mainly what one group’s experience reveals."},
     {t:"Postcolonial feminism", why:"In the lesson, postcolonial feminists, like post-structural ones, study how gender categories are made. Marisol’s claim is about what women’s own lives reveal."}]},
   {id:"e4u2-cp10", lesson:"e4u2-l4", level:3, q:"Scholar 1 says an open world economy needs one dominant power willing to stabilize it. Scholar 2 says an order lasts when the dominant group’s ideas seem like common sense to ministries, firms and organizations. Which matching is right?", options:[
     {t:"1 is Cox’s Gramscian hegemony; 2 is hegemonic stability theory", why:"This reverses them. Cox’s hegemony is about ideas becoming common sense; hegemonic stability theory is about one stabilizing power."},
     {t:"Both describe Waltz’s idea of polarity", why:"Polarity is the distribution of capabilities among great powers. Neither statement is about counting poles."},
     {t:"1 is Keohane’s *After Hegemony*; 2 is Mearsheimer’s regional hegemony", why:"Keohane argued that institutions can persist without a hegemon, and Mearsheimer’s regional hegemony is about military dominance, not ideas."},
     {t:"1 is hegemonic stability theory; 2 is Cox’s Gramscian hegemony", ok:true, why:"This links Lesson 4 and Lesson 9. The same word means a stabilizing state in one theory and an order of ideas and social forces in the other."}]},
   {id:"e4u2-cp11", lesson:"e4u2-l5", level:2, q:"Wei argues: “East Asia’s future order will be a stable hierarchy around China, because the old tribute system brought less war than European anarchy.” Whose argument is closest, and who replied?", options:[
     {t:"Kang’s; Acharya replied that the history was more varied and Southeast Asia rejects a new hierarchy", ok:true, why:"Kang argued the tribute system produced a stable hierarchy with less war; Acharya’s “Will Asia’s Past Be Its Future?” pushed back."},
     {t:"Acharya’s; Kang replied that Southeast Asian states will reject any revived hierarchy around China", why:"This reverses the two scholars. Kang made the hierarchy argument and Acharya criticized it."},
     {t:"Qin Yaqing’s relational theory; Jackson and Nexon replied that it was wrong", why:"Qin’s theory is about actors-in-relations, not the tribute system. Jackson and Nexon are cited as making a similar relational move, not as rebutting him."},
     {t:"Mearsheimer’s offshore balancing; Glaser replied that conflict with a rising China is not inevitable", why:"Offshore balancing is about a distant power containing a rising one. Wei’s argument rests on East Asian historical hierarchy."}]},
   {id:"e4u2-cp12", lesson:"e4u2-l12", level:3, q:"Mina’s dissertation asks why some Southeast Asian states balance against a rising power while others hedge. Which framework plan best follows the unit?", options:[
     {t:"Choose offensive realism because it is the most famous theory, then describe the cases", why:"A theory should be chosen for the puzzle, not for fame. One theory also can’t easily explain why states respond differently."},
     {t:"Summarize every IR paradigm in the theory chapter to show breadth, and let the cases speak", why:"This is theory as decoration: a framework chapter that the cases never use. It also states no expectations."},
     {t:"Test Walt’s balance of threat against Kuik’s hedging, with expectations, scope and a return at the end", ok:true, why:"This combines Lesson 3’s theories with Lesson 12’s steps: choose for the puzzle, state expectations, operationalize with scope conditions, and return to theory at the end."},
     {t:"Avoid stating predictions, because expectations would bias the research", why:"The lesson asks you to state what you should observe if a theory is right and what would count against it. That makes the test honest, not biased."}]},
  ],
  codex:[
   {id:"e-h-carr", title:"E. H. Carr", aka:["Edward Hallett Carr"], tags:["international relations","thinker","realism"],
    summary:"British diplomat, historian and IR scholar (1892–1982) whose *The Twenty Years’ Crisis* (1939) attacked interwar “utopianism” while warning that pure realism is sterile.",
    levels:{
     starter:[
      "Edward Hallett Carr was a British diplomat who became one of the founders of the academic study of international politics. He joined the Foreign Office in 1916, was part of the British delegation at the Paris Peace Conference in 1919, and left the diplomatic service in 1936 for the Woodrow Wilson Chair of International Politics at Aberystwyth, in Wales.",
      "His most famous book, *The Twenty Years’ Crisis, 1919–1939*, came out in 1939 as war returned to Europe. It argued that the hopes of the 1920s, that law, public opinion and the League of Nations could keep the peace, had ignored power.",
      {key:"Carr: hopes for peace that ignore power fail, but power without a goal is sterile."},
      "He is often remembered as a hard-headed realist, but he also insisted that politics needs ideals to aim for. Later he became a historian of Soviet Russia and wrote *What Is History?* (1961), still widely read."
     ],
     builder:[
      "**Key ideas in *The Twenty Years’ Crisis*:**",
      {list:[
        "**Utopianism versus realism.** Utopians start from how the world ought to be; realists from how it is. Each corrects the other.",
        "**The harmony of interests.** The liberal claim that peace and free trade serve everyone equally suited the satisfied powers, which presented their own interest in the status quo as a universal morality.",
        "**Three kinds of power**: military, economic and power over opinion (propaganda and persuasion).",
        "**Pure realism is sterile**: it offers no reason to act and no goal, so sound political thought must combine utopia and reality."
      ]},
      "Other works include *Conditions of the Peace* (1942), *Nationalism and After* (1945) and a fourteen-volume history of Soviet Russia. In IR courses he is read as a founder of classical realism and as a critic of the interwar settlement.",
      "Students use Carr to analyze how powerful states describe international orders: who calls the current rules “neutral”, and who benefits from that description."
     ],
     pro:[
      "Carr is a contested figure. Some scholars read him as a realist in the Morgenthau mold; others, as a critical thinker whose analysis of the harmony of interests anticipates Robert Cox’s question of whom theory serves. His view that morality and power are intertwined has been read as relativist by some critics.",
      "His politics are part of the debate. He favored economic planning, took a positive though not uncritical view of the Soviet economy, and supported appeasement in the late 1930s, not out of admiration for Nazism but partly because he believed Germany had been treated harshly at Versailles; events soon proved him wrong about Germany. For the second edition (1946) he changed or deleted a few passages, and scholars still debate how far he distanced himself from his 1939 position.",
      "He was also skeptical of nationalism and of self-determination as a basis for world order, views shaped by his work on minority questions at the Peace Conference.",
      "Historians of the discipline note that the “idealists” he attacked were a varied group, partly constructed by his polemic (see Peter Wilson’s 1998 critique of the “first great debate”). Reading Carr closely is therefore also a lesson in how the field tells its own history."
     ]
    },
    related:["realism","hans-morgenthau","john-mearsheimer","robert-cox"],
    read:[{book:"eirt", where:"Chapter 1 “Realism” and Chapter 19 “A Contemporary Perspective on Realism”"}],
    sources:[{t:"Chatham House: E. H. Carr and nationalism between the wars (2021)", url:"https://www.chathamhouse.org/2021/03/e-h-carr-and-nationalism-between-wars"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"john-mearsheimer", title:"John Mearsheimer", aka:["John J. Mearsheimer"], tags:["international relations","thinker","realism"],
    summary:"American political scientist at the University of Chicago and the leading voice of offensive realism, set out in *The Tragedy of Great Power Politics* (2001; updated 2014).",
    levels:{
     starter:[
      "John Mearsheimer is an American political scientist. He graduated from the US Military Academy at West Point in 1970, served five years as an officer in the US Air Force, earned his PhD at Cornell University in 1980 and has taught at the University of Chicago since 1982.",
      "His big idea, **offensive realism**, says that in a world with no government above states, great powers can never be sure what others intend, so the safest course is to be as powerful as possible, ideally the dominant power in your own region.",
      {key:"Mearsheimer: great powers seek as much relative power as they can get, because that is the surest way to survive."},
      "He is one of the most widely read and widely debated IR scholars, in universities and in public."
     ],
     builder:[
      "*The Tragedy of Great Power Politics* (2001) starts from five assumptions: great powers are the main actors in an anarchic system; all have some offensive capability; none can be certain of others’ intentions; survival is their primary goal; and they are rational. From these he derives power maximization.",
      "Key concepts: **regional hegemony** (global hegemony is blocked by the “stopping power of water”); **buck-passing** (getting another state to do the balancing); and **offshore balancing** (a distant great power stepping in only when local states cannot contain a rising power).",
      "Other works: *Conventional Deterrence* (1983); “The False Promise of International Institutions” (1994/95), which argued institutions mostly reflect great-power interests; *The Israel Lobby and U.S. Foreign Policy* (with Stephen Walt, 2007); *Why Leaders Lie* (2011); *The Great Delusion* (2018); and *How States Think* (with Sebastian Rosato, 2023).",
      "The 2014 edition of *Tragedy* added a chapter, “Can China Rise Peacefully?”, which expects intense security competition between China and the United States."
     ],
     pro:[
      "Critics raise several points. Defensive realists argue that power maximization is self-defeating because it provokes balancing; liberals argue that institutions and interdependence change incentives; constructivists argue that his assumptions about uncertainty overlook shared identities. Historians debate his reading of cases such as Wilhelmine Germany and Imperial Japan.",
      "His “Bound to Fail” (2019) argued that the liberal international order of the 1990s overreached. His public interventions on current US foreign policy and on current wars have been sharply criticized by some and welcomed by others; a seminar should separate the theory, which can be tested, from any one policy argument.",
      "Methodologically, he and Walt criticized the field in “Leaving Theory Behind” (2013) for drifting into simplistic hypothesis testing. Read him alongside Waltz to see how two structural realists draw opposite conclusions about how much power states should seek."
     ]
    },
    related:["realism","neorealism","kenneth-waltz","security-dilemma","e-h-carr"],
    read:[{book:"eirt", where:"Chapter 1 “Realism”"}],
    sources:[{t:"John J. Mearsheimer: Biography (official site)", url:"https://mearsheimer.com/biography"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"security-dilemma", title:"Security dilemma", aka:["spiral model","offense–defense balance"], tags:["international relations","theory","realism","security"],
    summary:"The trap in which steps one state takes to make itself safer make others feel less safe, so that everyone ends up less secure. Herz, Butterfield and Jervis developed the idea.",
    levels:{
     starter:[
      "Imagine two neighbors who each buy a bigger guard dog to feel safe. Each sees the other’s new dog and worries. Soon both have several dogs, both feel less safe, and neither ever meant harm. That is the security dilemma.",
      "In world politics, a state that builds up its army or forms an alliance for **defense** may look **threatening** to its neighbor, which responds in kind. The spiral can lead to arms races and even war, although no one planned it.",
      {key:"The security dilemma: defense by one can look like threat to another."},
      "John Herz named it in 1950. It is one of the most useful ideas for reading news about military build-ups, because it reminds you to ask how each move looks from the other side."
     ],
     builder:[
      "**Origins.** John Herz, “Idealist Internationalism and the Security Dilemma” (*World Politics*, 1950); Herbert Butterfield’s *History and Human Relations* (1951) called the same trap “Hobbesian fear”.",
      "**Spiral and deterrence models.** Robert Jervis (*Perception and Misperception in International Politics*, 1976) contrasted the spiral model (the rival is insecure; reassure it) with the deterrence model (the rival is aggressive; stand firm). Misjudging which applies is costly either way.",
      "**Offense–defense balance.** Jervis’s “Cooperation Under the Security Dilemma” (1978) asked two questions: does attack or defense have the advantage, and can offensive and defensive forces be told apart?",
      {table:[
        ["","Not distinguishable","Distinguishable"],
        ["Attack has the edge","Doubly dangerous","No dilemma, but risky"],
        ["Defense has the edge","Dilemma, but manageable","Doubly stable"]
      ]},
      "Arms control often aims to push rivals toward the doubly stable corner."
     ],
     pro:[
      "Later work refined the concept. Charles Glaser (“The Security Dilemma Revisited”, 1997; *Rational Theory of International Politics*, 2010) built a rationalist account in which signaling benign intentions is possible but costly. Ken Booth and Nicholas Wheeler (*The Security Dilemma*, 2008) separated a **dilemma of interpretation** (what are their intentions?) from a **dilemma of response** (what should we do?) and argued that trust can be built.",
      "Critics note that offense–defense balances are hard to measure, and that leaders often misjudge them: before 1914 many believed attack had the advantage. Constructivists add that whether a build-up is read as threatening depends on identity: the same weapons mean different things between friends and rivals.",
      "Applications in Asia include Thomas Christensen’s analysis of China and the US–Japan alliance (1999) and debates after the 1998 Indian and Pakistani nuclear tests, often framed by Scott Sagan and Kenneth Waltz’s *The Spread of Nuclear Weapons: A Debate* (1995)."
     ]
    },
    related:["realism","neorealism","john-mearsheimer","alexander-wendt"],
    read:[{book:"eirt", where:"Chapter 1 “Realism”"}],
    sources:[{t:"Jervis, “Cooperation under the Security Dilemma”, World Politics 30(2), 1978 (Cambridge Core)", url:"https://www.cambridge.org/core/product/C8907431CCEFEFE762BFCA32F091C526"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"robert-keohane", title:"Robert Keohane", aka:["Robert O. Keohane"], tags:["international relations","thinker","liberalism"],
    summary:"American political scientist, Princeton professor emeritus, co-author of *Power and Interdependence* (1977) and author of *After Hegemony* (1984), the founding text of neoliberal institutionalism.",
    levels:{
     starter:[
      "Robert Keohane is an American political scientist, now professor of international affairs emeritus at Princeton University. Over a long career he has asked one main question: how can states cooperate when there is no world government to enforce their deals?",
      "His answer is that **institutions**, such as international organizations and shared rules, make promises easier to keep. They share information, lower the cost of making deals and let states build reputations.",
      {key:"Keohane: institutions help self-interested states cooperate, even without a dominant power to hold things together."},
      "With Joseph Nye he also described **complex interdependence**, a world of many connections in which military force matters less on some issues."
     ],
     builder:[
      "**Key works:** *Power and Interdependence* (with Joseph Nye, 1977); *After Hegemony: Cooperation and Discord in the World Political Economy* (1984); *International Institutions and State Power* (1989); *Ideas and Foreign Policy* (edited with Judith Goldstein, 1993); and *Designing Social Inquiry* (with Gary King and Sidney Verba, 1994), a widely used methods book.",
      "*After Hegemony* answered hegemonic stability theory: institutions created under US leadership could persist as US dominance declined, because they keep serving states’ interests. This founded **neoliberal institutionalism** and the neo-neo debate with neorealists.",
      "In his 1988 presidential address to the International Studies Association he contrasted **rationalist** and **reflective** (now usually called reflectivist) approaches, a distinction still used to map the field.",
      "Students use his ideas to explain why states create and keep institutions, from trade bodies to regional swap networks."
     ],
     pro:[
      "Critics: realists such as Mearsheimer argue that institutions reflect power and have little independent effect; Keohane and Lisa Martin replied in 1995. Constructivists argue that his rationalism takes interests as given, and feminist scholars engaged him directly: his 1989 article invited feminists to offer testable research programs, and J. Ann Tickner’s 1997 reply argued that the two sides were asking different questions.",
      "His later work turned to legitimacy and climate governance; with David Victor (2011) he described climate governance as a “regime complex” of loosely linked institutions rather than one regime.",
      "Keohane is a good example of a scholar whose work bridges theory and method: the same author who set out institutionalism helped write one of the field’s most debated methods books, which Unit 3 of this track touches on."
     ]
    },
    related:["neoliberal-institutionalism","liberalism-ir","joseph-nye","john-mearsheimer"],
    read:[{book:"eirt", where:"Chapter 2 “Liberalism”"}],
    sources:[{t:"Princeton SPIA: Robert O. Keohane (faculty page)", url:"https://spia.princeton.edu/faculty/rkeohane"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"neoliberal-institutionalism", title:"Neoliberal institutionalism and regime theory", aka:["institutionalism","regime theory"], tags:["international relations","theory","liberalism"],
    summary:"The liberal theory that international institutions and regimes help rational, self-interested states cooperate under anarchy. They do so by providing information, lowering transaction costs and lengthening the shadow of the future.",
    levels:{
     starter:[
      "Think of a shared kitchen in a student house. Without rules, dishes pile up and everyone blames everyone else. A rota on the fridge, a group chat and a small fund for cleaning supplies change things: people can see who has done their share, and cheating gets noticed.",
      "Neoliberal institutionalism says international **institutions** work like that rota. Even without a world government, rules and organizations help states cooperate, because they make behavior visible and make deals cheaper to reach and keep.",
      {key:"Institutions do not force states to cooperate; they make cooperation easier for states that already have reasons to want it."},
      "The word “neoliberal” here has nothing to do with “neoliberal” economic policy; it simply marks a newer version of liberal IR theory."
     ],
     builder:[
      "**Regimes.** Stephen Krasner (1982/1983) defined an international regime as “principles, norms, rules, and decision-making procedures around which actors’ expectations converge in a given area”.",
      "**After hegemony.** Hegemonic stability theory (Kindleberger 1973; Gilpin) held that an open world economy needs a dominant stabilizer. Keohane’s *After Hegemony* (1984) argued that institutions persist after hegemony because they keep providing information, reducing transaction costs and linking issues, which lengthens the **shadow of the future** (Axelrod, 1984).",
      "**Rational design.** Koremenos, Lipson and Snidal (2001) asked why institutions differ in membership, scope, centralization, control and flexibility, and linked each to the cooperation problem being solved.",
      "**Example.** After the 1997–98 Asian financial crisis, ASEAN+3 finance ministers launched the Chiang Mai Initiative (May 2000), a swap network meant to help members in a future crisis; Japan’s 1997 proposal for an Asian Monetary Fund had been shelved after US and IMF opposition and without clear Chinese support."
     ],
     pro:[
      "**The neo-neo debate.** Neorealists and neoliberal institutionalists share rationalist assumptions (anarchy, unitary rational states) but disagree on relative gains and the independent effect of institutions (Baldwin, ed., *Neorealism and Neoliberalism*, 1993). Joseph Grieco (1988) stressed relative gains; Duncan Snidal (1991) showed they matter less with many players. Mearsheimer (1994/95) called institutions a “false promise”; Keohane and Martin (1995) replied that states’ heavy investment in institutions would make little sense if they had no effect.",
      "**Critiques from outside rationalism.** Constructivists argue that institutions also shape identities and interests, not only incentives. Critical scholars ask whose interests institutional rules embed.",
      "**Newer work** studies regime complexes (overlapping institutions on one issue), forum shopping and the legitimacy of institutions, and the effects of withdrawals by powerful members, a topic to check as of the date you write, because memberships change."
     ]
    },
    related:["robert-keohane","liberalism-ir","bretton-woods-institutions","regional-organizations"],
    read:[{book:"eirt", where:"Chapter 2 “Liberalism”"}],
    sources:[{t:"Masahiro Kawai, “From the Chiang Mai Initiative to an Asian Monetary Fund” (Asian Development Bank Institute, 2010)", url:"https://aric.adb.org/grs/papers/Kawai%205.pdf"},{t:"Princeton SPIA: Robert O. Keohane (faculty page)", url:"https://spia.princeton.edu/faculty/rkeohane"},{t:"Britannica: Pakistan, continuing challenges (Kargil, 1999; coup of 12 October 1999)", url:"https://www.britannica.com/place/Pakistan/Continuing-challenges-conflict-a-stalled-economy-and-nuclear-tests"}], checked:"2026-11"},

   {id:"alexander-wendt", title:"Alexander Wendt", tags:["international relations","thinker","constructivism"],
    summary:"Constructivist scholar (born 1958) best known for “Anarchy is What States Make of It” (1992) and *Social Theory of International Politics* (1999).",
    levels:{
     starter:[
      "Alexander Wendt is a political scientist, long based in the United States, who made constructivism one of IR’s main approaches. His 1992 article’s title became a slogan: “Anarchy is What States Make of It”.",
      "His big idea: the lack of a world government does not by itself make states rivals. Whether states treat each other as enemies, rivals or friends depends on **shared ideas** built up through how they interact.",
      {key:"Wendt: anarchy has no fixed logic; states make it Hobbesian, Lockean or Kantian through their shared understandings."},
      "He illustrated the point in 1995: a few North Korean nuclear weapons worry US governments far more than many British ones, because Britain is seen as a friend."
     ],
     builder:[
      "**Key works:** “The Agent-Structure Problem in International Relations Theory” (*International Organization*, 1987); “Anarchy is What States Make of It: The Social Construction of Power Politics” (*International Organization*, 1992); “Constructing International Politics” (*International Security*, 1995); *Social Theory of International Politics* (1999); “Why a World State is Inevitable” (2003); *Quantum Mind and Social Science* (2015).",
      "*Social Theory* crosses three **cultures of anarchy** (Hobbesian: enemies; Lockean: rivals; Kantian: friends) with three **degrees of internalization**: rules followed because of force, because of self-interest (price), or because they are accepted as legitimate.",
      "His position is often described as a “via media” (middle way): scientific (he defends scientific realism, the view that unobservable things such as social structures can be real) yet attentive to ideas."
     ],
     pro:[
      "Critics come from both sides. Rationalists and realists, such as Dale Copeland (2000), argue that uncertainty about **future** intentions keeps realist fears alive whatever today’s culture. Critical and post-structuralist scholars, such as Maja Zehfuss (2002), argue that Wendt treats the state as a pre-given “person” with a core identity, and so stays too close to rationalism.",
      "His “thin” constructivism focuses on states and the system; conventional constructivists (Katzenstein) and critical constructivists (Hopf’s distinction, 1998) took the approach in different directions.",
      "His later work on a world state and on quantum theory and social science is debated even among admirers. In seminars, Wendt is most useful as a precise statement of how ideas and material forces combine, which other approaches can then challenge."
     ]
    },
    related:["constructivism","norm-dynamics","security-dilemma","hedley-bull"],
    read:[{book:"eirt", where:"Chapter 4 “Constructivism”"}],
    sources:[{t:"Wendt, “Anarchy is What States Make of It”, International Organization 46(2), 1992 (DOI)", url:"https://doi.org/10.1017/S0020818300027764"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"norm-dynamics", title:"Norm dynamics", aka:["norm life cycle","norm diffusion","norm localization"], tags:["international relations","theory","constructivism"],
    summary:"How international norms emerge, spread, are localized and become taken for granted, or are contested. It covers Finnemore and Sikkink’s life cycle, the boomerang and spiral models, and Acharya’s localization.",
    levels:{
     starter:[
      "Not long ago, smoking indoors in restaurants was normal in many countries. Then campaigners argued against it, some places changed their rules, others followed, and today in many countries lighting a cigarette at a restaurant table would shock people. That is a norm changing.",
      "International norms change the same way: ideas about what states may and may not do, such as banning landmines or ending colonial rule. Constructivists study how a few campaigners start the change, how it spreads, and how it becomes so normal that no one questions it.",
      {key:"Norms spread through persuasion, peer pressure and habit, not only through force."},
      "Norms do not only travel from powerful countries to others: local actors reshape them to fit their own beliefs."
     ],
     builder:[
      "**The life cycle** (Finnemore and Sikkink, *International Organization*, 1998): emergence, driven by norm entrepreneurs’ persuasion; a tipping point, which they suggested rarely comes before about a third of states adopt the norm; a cascade, driven by socialization (legitimacy, conformity, esteem); and internalization, through professions, law and habit. Examples: women’s suffrage, the Red Cross, the 1997 landmines ban.",
      "**The boomerang pattern** (Keck and Sikkink, *Activists Beyond Borders*, 1998): blocked at home, activists work with foreign NGOs, states and IGOs, which pressure their government from outside.",
      "**The spiral model** of human rights change (Risse, Ropp and Sikkink, 1999): repression, denial, tactical concessions, prescriptive status, rule-consistent behavior.",
      "**Localization** (Acharya, *International Organization*, 2004): local actors reshape outside norms to fit local beliefs, as ASEAN did with ideas of common security."
     ],
     pro:[
      "Critiques and newer work: early norm research tended to study norms its authors approved of, giving it a progressive bias; later work studies norm contestation, regression and “bad” norms. Scholars also ask whether norms cause behavior or are invoked after the fact, which raises measurement problems (speeches versus practice).",
      "Antje Wiener and others stress that norms are always interpreted and contested in use. Postcolonial scholars point out that many “international” norms, such as self-determination or racial equality, were pushed by actors in the Global South against resistance from powerful states, which reverses the usual picture of norms spreading outwards from the West.",
      "For a dissertation, norm dynamics offers clear stages to operationalize (adoption counts, treaty ratifications, official language), but a researcher must also show the mechanism, not just the timing."
     ]
    },
    related:["constructivism","alexander-wendt","securitization-theory","global-ir"],
    read:[{book:"eirt", where:"Chapter 4 “Constructivism”"}],
    sources:[{t:"Finnemore and Sikkink, “International Norm Dynamics and Political Change”, International Organization 52(4), 1998 (DOI)", url:"https://doi.org/10.1162/002081898550789"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"},{t:"Convention on Cluster Munitions: Basic background information (updated April 2026)", url:"https://www.clusterconvention.org/wp-content/uploads/2026/04/Convention-on-Cluster-Munitions-Basic-Background-Information.pdf"},{t:"UN Treaty Collection: depositary notification C.N.347.2024 (Lithuania, withdrawal)", url:"https://treaties.un.org/doc/Publication/CN/2024/CN.347.2024-Eng.pdf"}], checked:"2026-11"},

   {id:"securitization-theory", title:"Securitization theory", aka:["Copenhagen School","securitization"], tags:["international relations","theory","security"],
    summary:"The Copenhagen School theory that an issue becomes a security issue when an actor presents it as an existential threat and an audience accepts extraordinary measures. It was extended by the Paris School and its critics.",
    levels:{
     starter:[
      "Some problems are handled through ordinary politics: debates, budgets, compromise. Others are treated as emergencies, where normal rules are set aside. Securitization theory asks how an issue moves from the first group to the second.",
      "Its answer: someone with authority declares that something we value is under **existential threat**, and if the public or other key audience accepts this, extraordinary measures (emergency powers, secrecy, force) become acceptable.",
      {key:"Security is partly something that is said and accepted, not only something that is out there."},
      "The idea comes from scholars once based in Copenhagen, especially Barry Buzan and Ole Wæver."
     ],
     builder:[
      "**Core texts:** Ole Wæver, “Securitization and Desecuritization” (1995); Buzan, Wæver and de Wilde, *Security: A New Framework for Analysis* (1998).",
      "**Parts of the model:** a securitizing actor; a referent object said to be threatened; a securitizing move (the claim); an audience that accepts or rejects it; and extraordinary measures. Facilitating conditions include the speaker’s authority and features of the threat itself.",
      "**Sectors:** military, political, economic, societal (collective identity) and environmental, each with typical referent objects.",
      "**Desecuritization:** Wæver argued that it is often better to return issues to normal politics.",
      "**Example:** in the 2018 Boe Declaration, Pacific Islands Forum leaders affirmed that climate change remains the single greatest threat to the livelihoods, security and wellbeing of Pacific peoples and adopted an expanded concept of security."
     ],
     pro:[
      "**Extensions:** the Paris School (Didier Bigo) studies the routine practices of security professionals rather than speeches; Thierry Balzacq (2005) stressed audience and context. Buzan and Wæver’s *Regions and Powers* (2003) linked securitization to regional security complexes.",
      "**Critiques:** Lene Hansen (2000) showed that a speech-centered model silences those who cannot speak publicly; Claire Wilkinson (2007) asked whether a model built on European democracies travels to non-democratic or non-Western settings; others ask what counts as audience acceptance and whether analysts are themselves securitizing when they label threats.",
      "**In Asia,** scholars applied it to non-traditional security such as disease, drugs and migration (Caballero-Anthony, Emmers and Acharya, eds, *Non-Traditional Security in Asia*, 2006). In a research project, the theory gives clear parts to look for in documents, but you must decide in advance what evidence will count as acceptance."
     ]
    },
    related:["security-studies","norm-dynamics","human-security","climate-politics"],
    read:[{book:"eirt", where:"Chapter 14 “Securitisation Theory”"}],
    sources:[{t:"RNZ: Pacific leaders endorse new security deal (Boe Declaration, 6 September 2018)", url:"https://www.rnz.co.nz/international/pacific-news/365842/pacific-leaders-endorse-new-security-deal"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"hedley-bull", title:"Hedley Bull", tags:["international relations","thinker","english school"],
    summary:"Australian scholar (1932–1985) whose *The Anarchical Society* (1977) is the classic statement of the English School’s idea of an international society of states.",
    levels:{
     starter:[
      "Hedley Bull was born in Sydney in 1932 and died in Oxford in 1985. He taught at the London School of Economics, directed the British Foreign Office’s arms control and disarmament research unit, was a professor at the Australian National University in Canberra, and from 1977 held the Montague Burton Chair of International Relations at Oxford.",
      "His big question: how is there so much **order** among states when there is no world government? His answer: states form a **society**, bound by shared rules and institutions such as diplomacy and international law.",
      {key:"Bull: anarchy, yes; but an anarchical **society**, not chaos."}
     ],
     builder:[
      "**Key works:** *The Control of the Arms Race* (1961); “The Grotian Conception of International Society” (1966), which framed the pluralist–solidarist debate; *The Anarchical Society: A Study of Order in World Politics* (1977); and *The Expansion of International Society* (edited with Adam Watson, 1984).",
      "**Key ideas:** international system versus international society; the goals of international society (preserving the society of states, the independence of states, peace as the normal condition, plus limits on violence, keeping promises and stable possession); and its five institutions: the balance of power, international law, diplomacy, war and the great powers.",
      "In *The Expansion of International Society* he described the **revolt against the West**: struggles for equal sovereignty, against colonial rule, for racial equality, for economic justice and for cultural liberation."
     ],
     pro:[
      "Bull is usually read as a pluralist who worried that intervention in the name of shared values could undermine order, though his later writing, including lectures on justice in international relations (1984), showed growing sympathy for solidarist concerns.",
      "Critiques: the English School’s methods are loose and historical; its picture of “expansion” looks out from Europe and treats conquest as the spread of a society; and it can present an unequal order as a society of equals. Later English School scholars (Buzan’s 2004 work on primary institutions and world society; Suzuki on China and Japan, 2009) responded by studying non-European orders and the hierarchy within international society.",
      "Bull also debated method: in 1966 he defended a “classical approach” based on history, law and philosophy against the behavioralist push for measurement."
     ]
    },
    related:["english-school","alexander-wendt","robert-cox"],
    read:[{book:"eirt", where:"Chapter 3 “The English School”"}],
    sources:[{t:"Encyclopaedia Britannica: Hedley Bull", url:"https://www.britannica.com/biography/Hedley-Bull"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"robert-cox", title:"Robert W. Cox", aka:["Robert Cox"], tags:["international relations","thinker","critical theory"],
    summary:"Canadian scholar (1926–2018) who worked at the International Labour Organization before founding a Gramscian Critical Theory of IR: “Theory is always for someone and for some purpose.”",
    levels:{
     starter:[
      "Robert W. Cox was born in Montreal in 1926 and died in 2018. From 1947 he worked for about twenty-five years at the International Labour Organization in Geneva, including as director of its International Institute for Labour Studies. He then taught at Columbia University and, from 1977, at York University in Toronto.",
      "His big idea: every theory starts from somewhere and serves someone. Theories that take the world as it is help keep it running; **critical** theories ask how the world came to be this way and how it might change.",
      {key:"Cox: “Theory is always for someone and for some purpose.”"}
     ],
     builder:[
      "**Key works:** “Social Forces, States and World Orders: Beyond International Relations Theory” (*Millennium*, 1981); “Gramsci, Hegemony and International Relations: An Essay in Method” (1983); *Production, Power, and World Order* (1987).",
      "**Problem-solving versus critical theory.** Problem-solving theory takes existing institutions and power relations as the given framework; critical theory stands back and asks how they arose and could be transformed.",
      "**The framework:** three kinds of force (ideas, material capabilities, institutions) interact in three spheres (social forces arising from production, forms of state, world orders).",
      "**From Gramsci:** hegemony as an order in which the dominant group’s ideas appear as common sense, held together by a historic bloc of social forces."
     ],
     pro:[
      "Cox’s work founded the “neo-Gramscian” school of international political economy, developed by scholars such as Stephen Gill. It shaped critical security studies and debates about the spread of market-oriented policy after the 1970s.",
      "Critiques: the approach is clearer about what it opposes than what it proposes; its concept of hegemony can seem to explain everything and so nothing; and empirical tests are hard to design. Some critics also ask whether the problem-solving versus critical distinction is too sharp, since much research does both.",
      "In seminars, Cox’s line is often quoted without its context. He did not dismiss problem-solving theory; he valued its precision within limits and warned only against forgetting its assumptions."
     ]
    },
    related:["marxism-ir","e-h-carr","poststructuralism","green-theory-ir"],
    read:[{book:"eirt", where:"Chapter 6 “Critical Theory”"}],
    sources:[{t:"Cox, “Social Forces, States and World Orders”, Millennium 10(2), 1981 (DOI)", url:"https://doi.org/10.1177/03058298810100020501"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"},{t:"Susan K. Sell, Private Power, Public Law (Cambridge University Press, 2003), introduction", url:"https://assets.cambridge.org/97805218/19145/sample/9780521819145ws.pdf"},{t:"World Trade Organization: TRIPS and pharmaceutical patents (Doha Declaration; 2022 ministerial decision)", url:"https://www.wto.org/english/tratop_e/trips_e/pharmpatent_e.htm"}], checked:"2026-11"},

   {id:"poststructuralism", title:"Post-structuralism in IR", aka:["poststructuralism"], tags:["international relations","theory","critical"],
    summary:"An approach that studies how discourse makes identities, dangers and the very idea of “the international”, associated with Ashley, Walker, Campbell and Hansen.",
    levels:{
     starter:[
      "Think about the words a family uses for its neighbors: “the noisy ones”, “the new people”, “the nice couple”. Those words do not just describe; they shape how the family behaves toward them, and how it sees itself.",
      "Post-structuralism in IR studies the language and practices (the **discourse**) through which states and peoples come to see some others as friends, strangers or dangers. It asks how those ways of seeing were made, and what they make possible or impossible.",
      {key:"Post-structuralists ask how “truths” about world politics are produced, and whom they serve."}
     ],
     builder:[
      "**Key works:** Richard Ashley, “The Poverty of Neorealism” (1984); James Der Derian and Michael Shapiro, eds, *International/Intertextual Relations* (1989); David Campbell, *Writing Security* (1992), on how US foreign policy wrote American identity through dangers; R. B. J. Walker, *Inside/Outside* (1993), on the line between order inside states and anarchy outside; Lene Hansen, *Security as Practice* (2006), a method of discourse analysis applied to Western debates on the Bosnian war.",
      "Influences come from philosophers such as Michel Foucault (power and knowledge) and Jacques Derrida (how meanings rest on oppositions such as inside/outside or civilized/barbaric)."
     ],
     pro:[
      "Critiques: Keohane (1988) asked “reflective” scholars to build research programs with testable claims; others charge relativism or say the approach has little to say about what should be done. Replies: post-structuralists study how claims to truth are produced, not whether anything is true, and their method (genealogy, discourse analysis) can be rigorous and transparent.",
      "The approach overlaps with critical constructivism, feminist and postcolonial work, and with securitization theory, which owes something to speech-act philosophy.",
      "For a dissertation, Hansen’s work shows how to choose texts, map identity constructions and compare discourses systematically; Unit 3 of this track covers discourse analysis as a method."
     ]
    },
    related:["robert-cox","securitization-theory","feminism-ir","postcolonialism-ir"],
    read:[{book:"eirt", where:"Chapter 7 “Poststructuralism”"}],
    sources:[{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"green-theory-ir", title:"Green theory in IR", aka:["green political theory","ecological IR"], tags:["international relations","theory","environment"],
    summary:"Approaches that put the planet’s limits and ecological justice at the center of world politics. They range from reforming the state into a “green state” to questioning growth and sovereignty.",
    levels:{
     starter:[
      "Most IR theories treat the natural world as a backdrop. Green theory makes it the main stage: a world of states competing for growth runs up against limits of climate, oceans and soils that ignore borders.",
      "It asks who causes environmental harm, who suffers it, and whether today’s system of sovereign states can deal with problems that cross every border and affect future generations.",
      {key:"Green theory asks whether the states system can live within the planet’s limits, and on whose terms."}
     ],
     builder:[
      "**Key work:** Robyn Eckersley, *The Green State: Rethinking Democracy and Sovereignty* (2004), which argues that states can be reformed into green states practicing **ecological democracy**: giving voice to those affected by environmental harm, including people abroad and future generations.",
      "More radical green thinkers question economic growth itself and favor decentralized communities; others study global environmental governance and its inequalities.",
      "**Pacific example:** low-lying atoll states face questions about territory and statehood as seas rise. On 9 November 2023 Pacific Islands Forum leaders adopted a declaration that their members’ statehood and sovereignty will continue despite climate-related sea-level rise."
     ],
     pro:[
      "Debates: can ecological problems be solved through ordinary cooperation (liberal institutionalism), or do they require transforming the state and the economy (green theory)? Critics call radical green positions utopian; greens reply that the costs of inaction fall unevenly, often on those least responsible.",
      "Green theory overlaps with postcolonial work on environmental injustice, with feminist work on care and social reproduction, and with Indigenous perspectives that challenge the separation of humans and nature.",
      "In a dissertation, green theory can frame questions such as who sets the rules of climate finance, or how small island states use legal and diplomatic tools; it needs, like any framework, clear expectations and indicators."
     ]
    },
    related:["climate-politics","robert-cox","securitization-theory"],
    read:[{book:"eirt", where:"Chapter 11 “Green Theory”"}],
    sources:[{t:"New Zealand Ministry of Foreign Affairs and Trade: Pacific Islands Forum Declaration on Statehood and Sea-Level Rise", url:"https://www.mfat.govt.nz/br/media-and-resources/pacific-islands-forum-declaration-on-statehood-and-sea-level-rise"},{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"}], checked:"2026-11"},

   {id:"chinese-ir-theory", title:"Chinese IR theory: tianxia, moral realism and relational theory", aka:["Chinese School of IR","tianxia"], tags:["international relations","theory","global ir","asia"],
    summary:"Three influential projects by Chinese scholars (Zhao Tingyang’s tianxia, Yan Xuetong’s moral realism and Qin Yaqing’s relational theory) and the debate they have provoked.",
    levels:{
     starter:[
      "Since the 2000s, scholars in China have tried to build IR theories from Chinese history and philosophy, not only from European experience. Three projects are discussed most.",
      "**Tianxia** (“all under heaven”) imagines a world order that starts from the whole world rather than separate states. **Moral realism** says that a rising power’s leadership and moral standing decide whether it can lead. **Relational theory** says that actors are defined by their relationships.",
      {key:"These theories add new questions to IR; critics ask whether some of them also serve a state’s ambitions."}
     ],
     builder:[
      "**Tianxia:** Zhao Tingyang, *Tianxia tixi* (2005); English edition *All under Heaven: The Tianxia System for a Possible World Order* (University of California Press, 2021, translated by Joseph E. Harroff). Zhao proposes an inclusive world order in which no one is an outsider.",
      "**Moral realism:** Yan Xuetong, *Ancient Chinese Thought, Modern Chinese Power* (2011) and *Leadership and the Rise of Great Powers* (2019), drawing on pre-Qin thinkers to argue that political leadership, including moral credibility, explains why some rising powers overtake leading ones.",
      "**Relational theory:** Qin Yaqing, *A Relational Theory of World Politics* (2018): actors are actors-in-relations, and the *zhongyong* dialectic treats opposites as complementary.",
      "These belong to a wider debate on Global IR (Acharya and Buzan, 2007; Qin’s 2007 article “Why is there no Chinese international relations theory?”)."
     ],
     pro:[
      "Critiques: William Callahan (2008) argued that tianxia’s inclusive language can mask a hierarchical, China-centered order. Others note that relational thinking also exists in Western IR (Jackson and Nexon, 1999), so “Chinese” labels can overstate difference; and some warn that “national schools” may align with official foreign-policy narratives. Defenders reply that all theories grow from particular histories and that Western IR has long presented its own as universal.",
      "A related historical debate concerns East Asia’s tribute system: David Kang (2003, 2010) saw a stable hierarchy; Acharya (2003) and others question both the history and its lessons for today.",
      "In a seminar, treat each project as an argument with evidence and critics, not as a statement of what “China thinks”: Chinese IR scholarship itself is diverse and argumentative."
     ]
    },
    related:["global-ir","amitav-acharya","theoretical-framework"],
    read:[{book:"eirt", where:"Chapter 16 “Asian Perspectives”"}],
    sources:[{t:"MCLC Resource Center (Ohio State University): review of Zhao Tingyang, All under Heaven (2021)", url:"https://u.osu.edu/mclc/?p=52058"},{t:"Acharya and Buzan, “Why is there no non-Western IR theory? Ten years on” (2017), LSE Research Online", url:"https://researchonline.lse.ac.uk/id/eprint/85924/1/Acharya_Buzan_Why%20is%20there%20no%20non-Western%20International.pdf"}], checked:"2026-11"},

   {id:"theoretical-framework", title:"Theoretical framework (in research)", aka:["conceptual framework","analytical framework"], tags:["international relations","research","theory"],
    summary:"The part of a dissertation or research paper that says which theories guide the research, what they lead you to expect, and how their concepts will be observed. That way, evidence can speak to theory.",
    levels:{
     starter:[
      "A theoretical framework is like the brief you give a detective. It says what kind of case this is, which suspects to consider, and what clues would point to each one. Without it, you collect facts but cannot tell which ones matter.",
      "In an IR dissertation or research paper, the framework names the theory or theories you use, explains why they suit your question, and says what you expect to find if each is right.",
      {key:"A good framework tells the reader what you will look for, and the rest of the work looks for it."}
     ],
     builder:[
      "**Steps:** (1) start from a puzzle; (2) choose theories that would explain it, ideally rivals; (3) state their expectations, sometimes as hypotheses; (4) operationalize: turn each concept into indicators you can observe; (5) state **scope conditions** (where and when the argument is meant to hold); (6) after the evidence, return to theory in the conclusion.",
      "**Middle-range theories** (Robert Merton’s term) about a specific mechanism are often more useful than whole paradigms.",
      "**Warning signs of theory as decoration:** a framework chosen because it is fashionable; a theory chapter never mentioned again; concepts never defined in observable terms; awkward evidence dropped without comment."
     ],
     pro:[
      "Debates about theory’s role: Mearsheimer and Walt (“Leaving Theory Behind”, *European Journal of International Relations*, 2013) criticized simplistic hypothesis testing without serious theory, in a special issue asking about “the end of International Relations theory?” (Dunne, Hansen and Wight, 2013). David Lake (“Why ‘isms’ Are Evil”, 2011) argued that paradigm loyalty blocks progress; Sil and Katzenstein (2010) defend analytic eclecticism.",
      "Interpretive studies use frameworks differently: instead of hypotheses, they set out sensitizing concepts and a clear account of how texts or interviews will be read. Either way, transparency is the test: a reader should be able to see how the framework shaped what you looked at.",
      "Unit 3 of this track covers research design, case selection and methods in detail."
     ]
    },
    related:["ir-theory","chinese-ir-theory","neoliberal-institutionalism"],
    read:[{book:"eirt", where:"Chapter 20 “The ‘Isms’ Are Evil. All Hail the ‘Isms’!”"}],
    sources:[{t:"E-International Relations: International Relations Theory (open textbook)", url:"https://www.e-ir.org/p/international-relations-theory"},{t:"Associated Press via Washington Times: Taiwan says Solomon Islands switches recognition to China (16 September 2019)", url:"https://www.washingtontimes.com/news/2019/sep/16/taiwan-says-solomon-islands-switches-recognition-t/"},{t:"Al Jazeera: ASEAN talks fail over South China Sea dispute (13 July 2012)", url:"https://www.aljazeera.com/news/2012/7/13/asean-talks-fail-over-south-china-sea-dispute"}], checked:"2026-11"}
  ],
  terms:[
   {id:"research-program-ir", term:"Research program (Lakatos)", def:"Imre Lakatos’s term for a family of theories that share a hard core of assumptions and argue about the rest. Realism is often described this way."},
   {id:"harmony-of-interests", term:"Harmony of interests", def:"The claim that peace and free trade serve every country equally. E. H. Carr argued that it suited the satisfied powers, which presented their own interest as everyone’s.", codex:"e-h-carr"},
   {id:"weaponized-interdependence", term:"Weaponized interdependence", def:"Farrell and Newman’s idea (2019) that a state controlling a hub in a global network, such as a payment system, can watch the traffic (panopticon effect) or cut others off (chokepoint effect).", codex:"neoliberal-institutionalism"},
   {id:"agent-structure-problem", term:"Agent–structure problem", def:"The question of how actors, such as states, and the structure around them, such as the international system, shape each other. Wendt took it up in 1987.", codex:"alexander-wendt"},
   {id:"utopianism-ir", term:"Utopianism (Carr)", def:"E. H. Carr’s label (1939) for thinking that starts from how the world ought to be, such as hopes for peace through law and the League alone. Carr argued that sound thought combines it with realism.", codex:"e-h-carr"},
   {id:"regional-hegemony", term:"Regional hegemony", def:"Being the only great power in one’s own region. Mearsheimer argues it is the best position a great power can realistically achieve.", codex:"john-mearsheimer"},
   {id:"buck-passing", term:"Buck-passing", def:"Getting another state to bear the cost of balancing against a threatening power, instead of balancing yourself.", codex:"john-mearsheimer"},
   {id:"offshore-balancing", term:"Offshore balancing", def:"A strategy in which a distant great power lets local states contain a rising power and intervenes only if they cannot.", codex:"john-mearsheimer"},
   {id:"spiral-model", term:"Spiral model (Jervis)", def:"Robert Jervis’s model (1976) in which a rival is mainly insecure, so threats feed a spiral of hostility and reassurance helps. Contrasted with the deterrence model.", codex:"security-dilemma"},
   {id:"offense-defense-balance", term:"Offense–defense balance", def:"Whether attacking or defending has the military advantage at a given time; with distinguishability, it sets how sharp the security dilemma is (Jervis, 1978).", codex:"security-dilemma"},
   {id:"balance-of-threat", term:"Balance of threat", def:"Stephen Walt’s theory (1987) that states balance against threats, made up of aggregate power, nearness, offensive capability and perceived intentions, not against power alone.", codex:"realism"},
   {id:"strategic-hedging", term:"Hedging (strategic)", def:"Combining engagement with a rising power with insurance against it, such as defense ties with others, to avoid betting on one outcome (Kuik, 2008).", codex:"realism"},
   {id:"thucydides-trap", term:"Thucydides’s Trap", def:"Graham Allison’s term (2017) for the danger of war when a rising power challenges a ruling one; his case count and coding are debated.", codex:"realism"},
   {id:"international-regime", term:"International regime", def:"The principles, norms, rules and decision-making procedures around which states’ expectations converge in one issue area (Krasner, 1982).", codex:"neoliberal-institutionalism"},
   {id:"hegemonic-stability-theory", term:"Hegemonic stability theory", def:"The theory that an open, stable world economy needs one dominant power willing and able to uphold it (Kindleberger, Gilpin; named by Keohane).", codex:"neoliberal-institutionalism"},
   {id:"shadow-of-the-future", term:"Shadow of the future", def:"Robert Axelrod’s phrase (1984) for the expectation of meeting again, which makes cooperating now more worthwhile; institutions lengthen it.", codex:"neoliberal-institutionalism"},
   {id:"dyadic-monadic", term:"Dyadic and monadic claims", def:"A dyadic claim is about pairs of states (democracies rarely fight each other); a monadic claim is about single states (democracies are more peaceful in general).", codex:"democratic-peace"},
   {id:"capitalist-peace", term:"Capitalist peace", def:"Erik Gartzke’s argument (2007) that market economies and shared interests, more than democracy, explain peace between developed states.", codex:"democratic-peace"},
   {id:"cultures-of-anarchy", term:"Cultures of anarchy", def:"Wendt’s three shared understandings of anarchy: Hobbesian (enemies), Lockean (rivals) and Kantian (friends), each held by force, interest or legitimacy.", codex:"alexander-wendt"},
   {id:"logics-of-action", term:"Logics of action", def:"Ways of explaining choices: the logic of consequences (best expected results), the logic of appropriateness (what one’s role requires) and the logic of arguing (being persuaded).", codex:"constructivism"},
   {id:"norm-entrepreneur", term:"Norm entrepreneur", def:"A person or group that campaigns for a new standard of behavior, such as Henry Dunant for the Red Cross or the landmine ban campaigners.", codex:"norm-dynamics"},
   {id:"boomerang-pattern", term:"Boomerang pattern", def:"When activists blocked at home work with foreign allies, who pressure their government from outside (Keck and Sikkink, 1998).", codex:"norm-dynamics"},
   {id:"norm-localization", term:"Norm localization", def:"Local actors reshaping an outside norm to fit local beliefs and practices, as Acharya (2004) showed in Southeast Asia.", codex:"norm-dynamics"},
   {id:"securitizing-move", term:"Securitizing move", def:"A claim that something is existentially threatened and needs extraordinary measures; it becomes securitization only if an audience accepts it.", codex:"securitization-theory"},
   {id:"referent-object", term:"Referent object", def:"In securitization theory, the thing said to be threatened and in need of protection: a state, an economy, an identity, an ecosystem.", codex:"securitization-theory"},
   {id:"desecuritization", term:"Desecuritization", def:"Moving an issue out of emergency mode and back into ordinary political debate; Wæver argued this is often preferable.", codex:"securitization-theory"},
   {id:"world-society", term:"World society", def:"In the English School, shared identities, rules and institutions among people and non-state groups across the world, beyond states.", codex:"english-school"},
   {id:"primary-institutions", term:"Primary institutions", def:"Deep, evolved practices of international society such as sovereignty, diplomacy and international law, as opposed to secondary institutions like the UN (Buzan, 2004).", codex:"english-school"},
   {id:"solidarism", term:"Pluralism and solidarism (English School)", def:"Pluralists hold that international society should rest on coexistence and non-intervention; solidarists that shared values, such as protecting people from atrocities, can justify common action.", codex:"english-school"},
   {id:"uneven-and-combined-development", term:"Uneven and combined development", def:"The idea, from Trotsky and revived in IR, that societies develop at different speeds and affect each other. So latecomers combine borrowed new forms with older ones.", codex:"marxism-ir"},
   {id:"problem-solving-theory-ir", term:"Problem-solving theory", def:"In Robert Cox’s terms (1981), theory that takes the existing order as given and helps it work smoothly. Critical theory, by contrast, asks how the order arose and could change.", codex:"robert-cox"},
   {id:"historic-bloc", term:"Historic bloc", def:"Gramsci’s term, used by Cox, for the alliance of social forces, ideas and institutions that holds a hegemonic order together.", codex:"robert-cox"},
   {id:"emancipation-ir", term:"Emancipation (critical IR)", def:"Freeing people from oppressive constraints such as war, poverty or domination; the goal of Critical Theory and the Welsh School of security studies.", codex:"robert-cox"},
   {id:"feminist-standpoint", term:"Feminist standpoint", def:"The argument that starting from women’s lives and experience reveals features of power and politics that the powerful overlook.", codex:"feminism-ir"},
   {id:"global-colour-line", term:"Global color line", def:"W. E. B. Du Bois’s idea that racial hierarchy structured world politics, from his 1903 “problem of the color-line” to his 1915 essay on the African roots of war.", codex:"postcolonialism-ir"},
   {id:"subaltern", term:"Subaltern", def:"Those with the least power and voice in a society, especially under colonial rule; a term from Gramsci used by postcolonial scholars such as Spivak.", codex:"postcolonialism-ir"},
   {id:"green-state", term:"Green state", def:"Robyn Eckersley’s term (2004) for a state reformed to practice ecological democracy, giving voice to all those affected by environmental harm.", codex:"green-theory-ir"},
   {id:"poststructuralism", term:"Post-structuralism", def:"An approach that studies how language and practice (discourse) produce identities, dangers and claims to truth in world politics.", codex:"poststructuralism"},
   {id:"discourse", term:"Discourse", def:"A system of language and practice through which people come to know and act on the world. Studying it shows what it makes seem normal, possible or dangerous.", codex:"poststructuralism"},
   {id:"national-schools-ir", term:"National schools of IR", def:"Efforts to build IR theory from one country’s history and thought, such as a “Chinese School”; critics warn they can serve official foreign-policy narratives.", codex:"chinese-ir-theory"},
   {id:"tianxia-system", term:"Tianxia (all under heaven)", def:"An ancient Chinese concept revived by Zhao Tingyang (2005) as a world order that starts from the whole world and includes everyone. Critics say it can mask hierarchy.", codex:"chinese-ir-theory"},
   {id:"moral-realism", term:"Moral realism (Yan Xuetong)", def:"Yan Xuetong’s theory that a rising power’s political leadership and moral credibility decide whether it can overtake a leading power.", codex:"chinese-ir-theory"},
   {id:"relational-theory", term:"Relational theory (Qin Yaqing)", def:"Qin Yaqing’s theory (2018) that actors are always actors-in-relations, so relationships, not separate units, are the starting point of analysis.", codex:"chinese-ir-theory"},
   {id:"asean-way", term:"ASEAN Way", def:"ASEAN’s style of diplomacy: non-interference, peaceful settlement, consensus and informal, quiet talks. Scholars debate whether it builds community or blocks results.", codex:"regional-organizations"},
   {id:"subaltern-realism", term:"Subaltern realism", def:"Mohammed Ayoob’s argument (2002) that many postcolonial states’ main security threats come from weak state-building at home, which mainstream realism misses.", codex:"global-ir"},
   {id:"theoretical-framework", term:"Theoretical framework", def:"The part of a dissertation or research paper that names the guiding theories, states what they lead you to expect, and says how their concepts will be observed.", codex:"theoretical-framework"},
   {id:"middle-range-theory", term:"Middle-range theory", def:"Robert Merton’s term for theory about a specific mechanism or kind of case, between grand theories and simple description.", codex:"theoretical-framework"}
  ],
  bank:[
   /* ---- l1 ---- */
   {id:"e4u2-q01", lesson:"e4u2-l1", level:1, q:"Which three kinds of power did E. H. Carr distinguish in *The Twenty Years’ Crisis*?", options:[
     {t:"Military, economic and power over opinion", ok:true, why:"Carr added “power over opinion”, propaganda and persuasion, to the material forms."},
     {t:"Wealth, population and territory", why:"These are sources of strength, but Carr’s three kinds were military, economic and power over opinion."},
     {t:"Land power, sea power and air power", why:"These are kinds of military power, not Carr’s three categories."},
     {t:"The power of leaders, of parties and of voters", why:"These are actors inside a state. Carr’s categories were military power, economic power and power over opinion."}
   ]},
   {id:"e4u2-q02", lesson:"e4u2-l1", level:2, q:"Priya writes: “Realists such as Carr simply defended power politics and rejected all ideals.” What is the most accurate correction?", options:[
     {t:"Carr attacked utopianism but also called pure realism sterile", ok:true, why:"He argued that sound thought combines utopia and reality, so he is better read as a critic of both one-sided positions."},
     {t:"Carr was actually a liberal who supported the League without reservation", why:"Carr sharply criticized interwar liberal hopes; he was not their defender."},
     {t:"Carr wrote nothing about ideals at all", why:"He wrote at length about the relation between morality and power."},
     {t:"Carr argued that power over opinion does not exist", why:"The opposite: he named it as one of three kinds of power."}
   ]},
   {id:"e4u2-q46", lesson:"e4u2-l1", level:2, q:"How do Richard Ned Lebow and Michael Williams read classical realists such as Morgenthau?", options:[
     {t:"As an ethical tradition that warns about the limits of power", ok:true, why:"They present classical realism as concerned with ethics and tragedy, not as a simple celebration of power."},
     {t:"As scientists who proved that the system alone causes every war", why:"That is closer to Waltz’s structural approach, which Lebow and Williams did not use to describe Morgenthau."},
     {t:"As supporters of any war that increases national power", why:"The opposite: Morgenthau opposed the US war in Vietnam, and Lebow and Williams stress prudence and limits."},
     {t:"As utopians who ignored power", why:"Classical realists put power at the center; they also warned against using it recklessly."}
   ]},
   {id:"e4u2-q47", lesson:"e4u2-l1", level:3, q:"A student uses Waltz’s *Theory of International Politics* to predict exactly which of two new prime ministers will send troops abroad. What would Waltz say?", options:[
     {t:"It explains system patterns, not one government’s choice", ok:true, why:"Waltz insisted that “International Politics Is Not Foreign Policy”: his theory explains recurring outcomes, such as balances, not particular choices."},
     {t:"That is exactly what his theory is designed to predict", why:"Waltz said the opposite. Predicting one leader’s choice needs other theories."},
     {t:"Only human nature, the first image, can answer the question", why:"Waltz moved away from human nature (the first image) toward the system (the third image)."},
     {t:"The answer depends on Carr’s harmony of interests", why:"The harmony of interests is Carr’s critique of satisfied powers, not part of Waltz’s theory."}
   ]},
   {id:"e4u2-q48", lesson:"e4u2-l1", level:3, q:"A historian shows how medieval Europe, where several rulers could claim the same land, changed into a system of sovereign states. Which critic of Waltz would use this evidence most directly?", options:[
     {t:"John Ruggie, who said Waltz’s structure can’t explain it", ok:true, why:"Ruggie (1983) pointed to the shift from medieval rule to sovereign states as the biggest change in the system’s history, and one outside Waltz’s idea of structure."},
     {t:"Paul Schroeder, who argued that states often didn’t balance", why:"Schroeder’s evidence was about how states responded to threats from 1648 to 1945, not about the change from medieval rule."},
     {t:"E. H. Carr, who criticized the harmony of interests", why:"Carr wrote in 1939, long before Waltz, and his target was interwar utopianism."},
     {t:"Hans Morgenthau, who stressed the desire to dominate", why:"Morgenthau was a classical realist, not a critic of Waltz’s structure."}
   ]},
   {id:"e4u2-q49", lesson:"e4u2-l1", level:1, q:"Imre Lakatos’s idea of a research program helps describe realism. What is a research program?", options:[
     {t:"A family of theories sharing a hard core of assumptions", ok:true, why:"Realists share a core (anarchy, self-interested groups, the centrality of power) and argue about what drives states and how much power they want."},
     {t:"A single theory that all realists agree on in every detail", why:"Realists disagree a great deal; a research program allows rival theories inside it."},
     {t:"A government plan for funding university research", why:"In Lakatos’s sense, it is a family of theories, not a funding plan."},
     {t:"A list of predictions that can never be tested", why:"A healthy research program makes predictions that can be tested."}
   ]},
   /* ---- l6 ---- */
   {id:"e4u2-q03", lesson:"e4u2-l6", level:1, q:"According to Mearsheimer, why is global hegemony practically impossible?", options:[
     {t:"The “stopping power of water”", ok:true, why:"Oceans make it very hard to project land power across them. That is why he argues great powers aim at regional hegemony."},
     {t:"International law forbids it", why:"Mearsheimer does not think law restrains great powers this way."},
     {t:"Democracies never seek power", why:"His theory is about great powers in general, whatever their regime type."},
     {t:"Nuclear weapons make all states equal", why:"He does not argue this; the reason he gives is geographical."}
   ]},
   {id:"e4u2-q04", lesson:"e4u2-l6", level:2, q:"Country A watches a rising neighbor but hopes that Country B, which is closer, will build up its army and form alliances to contain it. In Mearsheimer’s terms, what is A doing?", options:[
     {t:"Buck-passing", ok:true, why:"A is trying to get another state to carry the cost of standing up to the threat."},
     {t:"Offshore balancing", why:"Offshore balancing is a strategy for a distant great power that steps in only if local states fail. A is simply hoping B will do the work."},
     {t:"Seeking regional hegemony", why:"Regional hegemony means becoming the only great power in your region. A is avoiding the cost of balancing, not seeking dominance."},
     {t:"Maximizing relative power", why:"Maximizing relative power would mean building up A’s own strength. A is leaving that to B."}
   ]},
   {id:"e4u2-q05", lesson:"e4u2-l6", level:3, q:"Two rival states’ main weapons can be used equally for attack or defense, and attacking is cheaper than defending. A third state’s weapons are clearly defensive. Which pair is in the most dangerous of Jervis’s four worlds?", options:[
     {t:"The two rivals: attack has the edge and their forces cannot be told apart", ok:true, why:"Jervis called this combination doubly dangerous."},
     {t:"The third state and either rival, because defensive weapons provoke attack", why:"Clearly defensive forces ease the dilemma; they do not create the worst case."},
     {t:"None: the security dilemma only exists between democracies", why:"The dilemma applies to any states under anarchy, whatever their regime."},
     {t:"All three equally, because weapons do not matter", why:"Jervis’s whole point is that the kind of weapons and the offense–defense balance matter."}
   ]},
   {id:"e4u2-q50", lesson:"e4u2-l6", level:2, q:"Munich 1938 is often cited as a classic warning. In Jervis’s terms, what does it warn against?", options:[
     {t:"Reassuring an aggressive rival, so concessions invite more demands", ok:true, why:"At Munich, concessions failed to stop an aggressive state. That is the risk the deterrence model warns about."},
     {t:"Using firm deterrence against a rival that is in fact only insecure", why:"That is the risk of the deterrence model, and the warning usually linked to 1914, not Munich."},
     {t:"Seeking regional hegemony before a rival does", why:"Munich is about how to respond to a rival, not about seeking hegemony."},
     {t:"Letting defense have the edge in the arms race", why:"The offense–defense balance isn’t the lesson usually drawn from Munich."}
   ]},
   {id:"e4u2-q51", lesson:"e4u2-l6", level:2, q:"In *Myths of Empire* (1991), how did Jack Snyder explain why great powers overexpand, when defensive realism says expansion backfires?", options:[
     {t:"Groups at home spread strategic myths that favor expansion", ok:true, why:"Snyder blamed domestic coalitions and myths such as “the best defense is a good offense”, not the system."},
     {t:"The system rewards expansion, so it is always the wise choice", why:"That is closer to offensive realism. Snyder, a defensive realist, thought expansion usually backfires."},
     {t:"Oceans make expansion easy", why:"Mearsheimer argued the opposite: water stops land armies."},
     {t:"Great powers never overexpand", why:"Snyder’s book starts from the fact that they often do."}
   ]},
   {id:"e4u2-q52", lesson:"e4u2-l6", level:3, q:"After the 1998 nuclear tests in South Asia, scholars returned to the Sagan–Waltz debate. What did each side argue?", options:[
     {t:"Waltz: they make rivals careful. Sagan: they add risks of accidents", ok:true, why:"This is the debate set out in *The Spread of Nuclear Weapons: A Debate* (1995)."},
     {t:"Waltz: nuclear weapons cause more wars. Sagan: they guarantee peace", why:"This reverses their positions."},
     {t:"Both argued that nuclear weapons have no effect on rivals", why:"Both thought nuclear weapons matter a great deal; they disagreed about whether they make rivals safer."},
     {t:"Both argued that the tests were an example of buck-passing", why:"Buck-passing means letting another state carry the cost of balancing. Neither framed the tests that way."}
   ]},
   /* ---- l7 ---- */
   {id:"e4u2-q06", lesson:"e4u2-l7", level:2, q:"Which statement best describes Walt’s balance of threat theory?", options:[
     {t:"States balance against threats, which include more than power", ok:true, why:"Threat combines aggregate power, nearness, offensive capability and perceived intentions. *The Origins of Alliances* (1987) refined the balance of power this way."},
     {t:"States always join the strongest power", why:"That is bandwagoning, which Walt found less common than balancing."},
     {t:"States balance only against the richest state in the whole system", why:"Wealth is part of aggregate power, but Walt added nearness, offensive capability and intentions."},
     {t:"Alliances depend only on shared ideology", why:"Walt considered ideology but found threat more important."}
   ]},
   {id:"e4u2-q07", lesson:"e4u2-l7", level:3, q:"A small Southeast Asian state expands trade with a rising power while also holding regular military exercises with a distant great power. Which concept describes this best?", options:[
     {t:"Hedging: engagement plus insurance", ok:true, why:"Kuik Cheng-Chwee (2008) described this mix in Malaysia’s and Singapore’s policies."},
     {t:"Pure bandwagoning with the rising power for gain", why:"The military exercises with another power are insurance, not bandwagoning."},
     {t:"Pure balancing to contain the rising power", why:"The expanding trade is engagement, which pure balancing would not include."},
     {t:"Offshore balancing", why:"Offshore balancing is a strategy for a distant great power, not for a small state in the region."}
   ]},
   {id:"e4u2-q08", lesson:"e4u2-l7", level:2, q:"Fareed Zakaria’s *From Wealth to Power* (1998) explained the slow growth of US influence abroad after 1865 mainly by…", options:[
     {t:"Weak state power despite great national power", ok:true, why:"The federal government could not yet draw on the nation’s wealth. This is a classic neoclassical realist argument with a domestic “transmission belt”."},
     {t:"Buck-passing to European powers", why:"Zakaria’s argument is about the state’s capacity to use the country’s wealth, not about passing the cost to others."},
     {t:"A lack of economic resources in the young country", why:"The US was already very rich; his point is that the state could not yet use that wealth."},
     {t:"The stopping power of water alone", why:"That is Mearsheimer’s idea, not Zakaria’s explanation."}
   ]},
   {id:"e4u2-q09", lesson:"e4u2-l7", level:3, q:"After each failed prediction, a group of theorists adds a new idea that explains the failure, but the new ideas never predict anything new. What would John Vasquez (1997) call this?", options:[
     {t:"A degenerating research program", ok:true, why:"In Lakatos’s terms, a program degenerates when it saves itself with new ideas after the fact instead of predicting new facts. Vasquez made this charge against realism."},
     {t:"A gain in parsimony", why:"Parsimony means explaining a lot with few assumptions. Adding an idea after every failure is the opposite."},
     {t:"A progressive research program", why:"In Lakatos’s terms, a progressive program predicts new facts that are later confirmed. Here the new ideas predict nothing new."},
     {t:"Thucydides’s Trap", why:"Thucydides’s Trap is Allison’s term for danger during power shifts, not a judgment about theories."}
   ]},
   {id:"e4u2-q53", lesson:"e4u2-l7", level:3, q:"A critic says Allison’s “12 wars in 16 cases” is less solid than it looks. Which point best supports the critic?", options:[
     {t:"On a short list, each coding choice moves the share a lot", ok:true, why:"On a short list, removing or recoding even two cases moves the percentage. The coding rules decide the number."},
     {t:"Percentages can never be used in IR", why:"Percentages are often useful; the issue is how the cases behind them were chosen and coded."},
     {t:"Rising powers never challenge ruling ones", why:"That denies the question itself. The critique is about how the cases are counted."},
     {t:"All 16 cases really ended in war, so the true share is 100%", why:"Allison found that four cases ended without war."}
   ]},
   {id:"e4u2-q54", lesson:"e4u2-l7", level:2, q:"A country’s leaders and public share a long-held belief that using force abroad is wrong. Facing a new threat, the country relies on diplomacy and spends little on defense. Which neoclassical realist “transmission belt” fits best?", options:[
     {t:"Strategic culture", ok:true, why:"Strategic culture means shared beliefs about the use of force. Ripsman, Taliaferro and Lobell list it as one of the domestic factors that shape a response."},
     {t:"The distribution of capabilities", why:"That is part of the system’s structure, not a factor inside the state."},
     {t:"Offshore balancing", why:"Offshore balancing is a strategy for a distant great power, not a domestic factor."},
     {t:"Balance of threat", why:"Balance of threat is about which state is seen as a threat. The case is about a belief inside the country that shapes its response."}
   ]},
   /* ---- l2 ---- */
   {id:"e4u2-q12", lesson:"e4u2-l2", level:1, q:"In Krasner’s definition, an international regime is…", options:[
     {t:"Principles, norms, rules and procedures in one issue area", ok:true, why:"They are the principles, norms, rules and decision-making procedures around which actors’ expectations converge. A regime can exist with or without a single organization running it."},
     {t:"A government that rules several countries at the same time", why:"That would be an empire or federation, not a regime in this sense."},
     {t:"A military alliance with a joint command", why:"An alliance may be part of a security regime, but the definition is broader."},
     {t:"Any single treaty, however small", why:"A treaty can be part of a regime; the regime is the wider set of converging expectations."}
   ]},
   {id:"e4u2-q13", lesson:"e4u2-l2", level:3, q:"The most powerful founder of a trade body loses interest in it. But members keep using the body, because it publishes reliable data on who breaks the rules and makes each new deal cheaper to agree. Which argument does this support?", options:[
     {t:"Keohane’s *After Hegemony*: institutions can last after the hegemon declines", ok:true, why:"Keohane argued that institutions persist because they keep providing information and lowering the costs of deals."},
     {t:"Hegemonic stability theory: without a dominant power the body should collapse", why:"This evidence goes against that expectation: the body survives without its most powerful founder."},
     {t:"Mearsheimer’s “False Promise”: institutions only reflect great-power interests", why:"Here the body keeps working after the great power loses interest, which is hard for Mearsheimer’s view to explain."},
     {t:"Putnam’s two-level game", why:"The two-level game is about negotiators facing approval at home. The evidence here is about why an institution survives."}
   ]},
   {id:"e4u2-q15", lesson:"e4u2-l2", level:3, q:"A state whose firms dominate a key semiconductor technology restricts exports of it to a rival. Which idea best explains how this gives the state power over its rival?", options:[
     {t:"Weaponized interdependence", ok:true, why:"Control of a hub in a global network creates a chokepoint. Farrell and Newman (2019) showed how network hubs become tools of pressure."},
     {t:"Putnam’s two-level game", why:"The two-level game concerns negotiators and approval at home, not power from controlling a hub."},
     {t:"The shadow of the future in repeated trade", why:"That concerns expectations of repeated cooperation, not power from controlling a hub."},
     {t:"Hegemonic stability theory", why:"That theory is about a dominant power keeping the world economy stable, not about using a hub as a weapon."}
   ]},
   {id:"e4u2-q55", lesson:"e4u2-l2", level:2, q:"In Moravcsik’s preference-based liberalism, what decides what a state wants?", options:[
     {t:"The preferences of groups inside the society", ok:true, why:"For Moravcsik, a state represents groups at home, and their ideas, economic interests and institutions shape its preferences."},
     {t:"Only its position in the distribution of power", why:"That is closer to structural realism. Moravcsik argued that what states want matters more than how much power they have."},
     {t:"A world government’s instructions", why:"There is no world government."},
     {t:"The hegemon’s wishes", why:"Moravcsik’s theory starts from society inside each state, not from a dominant power."}
   ]},
   {id:"e4u2-q56", lesson:"e4u2-l2", level:3, q:"Country P sends 45% of its exports to Country Q. Country Q sends 3% of its exports to P. Using Hirschman (1945), which conclusion fits best?", options:[
     {t:"Q has more influence, because P depends on the trade far more than Q does", ok:true, why:"The same trade flow is 45% of P’s exports but only 3% of Q’s. Stopping it would hurt P much more, so Q gains influence."},
     {t:"P has more influence, because it sends more of its exports", why:"Sending a large share of exports to one partner makes P more dependent, not more powerful."},
     {t:"The trade restrains both sides equally", why:"Hirschman’s point is that dependence is rarely equal, and here it clearly isn’t."},
     {t:"Neither side has influence, because trade has no effect on politics", why:"Hirschman showed that trade can be a tool of influence."}
   ]},
   {id:"e4u2-q57", lesson:"e4u2-l2", level:2, q:"In the neo-neo debate, why did neorealists think cooperation is harder than institutionalists said?", options:[
     {t:"States worry about who gains more from a deal", ok:true, why:"If a partner gains more, it may become a threat later, so states may refuse deals that leave everyone better off."},
     {t:"States never care about gains at all", why:"Both sides agreed states care about gains; they disagreed about relative and absolute gains."},
     {t:"Institutions are forbidden under anarchy", why:"Institutions exist under anarchy; the debate was about how much they matter."},
     {t:"Neorealists rejected the idea of rational states", why:"Both sides accepted rational states. That is why the debate was called neo-neo."}
   ]},
   /* ---- l8 ---- */
   {id:"e4u2-q10", lesson:"e4u2-l8", level:1, q:"Who first published a statistical study claiming that states with elected governments do not fight each other?", options:[
     {t:"Dean Babst, in 1964", ok:true, why:"His article appeared in *The Wisconsin Sociologist*."},
     {t:"Immanuel Kant, in 1795", why:"Kant made a philosophical argument; he did not publish statistics."},
     {t:"Michael Doyle, in 1983", why:"Doyle’s famous articles came about two decades after Babst."},
     {t:"Woodrow Wilson, in 1918", why:"Wilson’s Fourteen Points were a policy speech, not a statistical study."}
   ]},
   {id:"e4u2-q11", lesson:"e4u2-l8", level:2, q:"Which finding would most weaken the **dyadic** democratic peace claim?", options:[
     {t:"Many clear wars between two well-established democracies", ok:true, why:"The dyadic claim is about pairs of democracies. Wars between them are the evidence that would count against it."},
     {t:"Many wars between democracies and non-democracies", why:"That evidence bears on the monadic claim, that democracies are more peaceful in general. It says nothing about pairs of democracies."},
     {t:"Democracies trade a great deal with each other", why:"Heavy trade is part of the commercial strand and Russett and Oneal’s tripod. It doesn’t weaken the dyadic claim."},
     {t:"Some democracies keep large armies", why:"Having an army isn’t fighting a war. The dyadic claim is about wars between democracies."}
   ]},
   {id:"e4u2-q14", lesson:"e4u2-l8", level:3, q:"Lucía argues that peace among rich democracies is really due to their market economies and shared interests, not their democratic institutions. Whose argument is closest to hers?", options:[
     {t:"Erik Gartzke’s capitalist peace (2007)", ok:true, why:"Gartzke argued that economic development and shared interests explain much of the pattern."},
     {t:"Michael Doyle’s liberal separate peace", why:"Doyle stressed liberal states, including their political institutions."},
     {t:"Mansfield and Snyder on democratizing states", why:"Their argument is about states partway through a change to democracy being war-prone."},
     {t:"John Owen on how democracies perceive each other", why:"Owen’s argument is about perceptions of each other as liberal, not about market economies."}
   ]},
   {id:"e4u2-q16", lesson:"e4u2-l8", level:1, q:"Which three “legs” did Russett and Oneal’s *Triangulating Peace* (2001) link to peace?", options:[
     {t:"Democracy, interdependence and international organizations", ok:true, why:"They called it a Kantian peace after Kant’s three conditions."},
     {t:"Nuclear deterrence, military alliances and arms races", why:"These are realist themes, not the three Kantian legs."},
     {t:"Shared religion, shared language and shared culture", why:"These are not the variables in their study."},
     {t:"Hegemony, international regimes and economic sanctions", why:"These are not the three legs they named."}
   ]},
   {id:"e4u2-q17", lesson:"e4u2-l8", level:2, q:"In *Liberal Leviathan* (2011), how did Ikenberry describe the post-1945 US-led order?", options:[
     {t:"Liberal and hierarchical", ok:true, why:"He saw its troubles as a crisis of authority rather than of its principles, and argued that the order’s liberal features could outlast changes in US leadership."},
     {t:"A system of equal states with no leader", why:"He stressed US leadership and hierarchy."},
     {t:"A purely realist balance of power", why:"He emphasized institutions and rules as well as power."},
     {t:"A failure from the start", why:"That is closer to his critics, not to Ikenberry."}
   ]},
   {id:"e4u2-q18", lesson:"e4u2-l8", level:3, q:"Mei notes that after 1945 the United States built a multilateral alliance in Europe but separate two-country alliances in East Asia. Which argument explains the Asian pattern partly as a way to restrain allies?", options:[
     {t:"Victor Cha’s “powerplay” account", ok:true, why:"Cha argued that two-country ties gave Washington more control over allies as well as deterring enemies."},
     {t:"Waltz’s idea of polarity", why:"Polarity is about how power is spread among great powers, not the form of US alliances in Asia."},
     {t:"Keohane’s *After Hegemony*", why:"Keohane explained why institutions last after hegemony, not why US alliances in Asia were bilateral."},
     {t:"Gartzke’s capitalist peace argument", why:"That concerns peace between market economies."}
   ]},
   /* ---- l3 ---- */
   {id:"e4u2-q19", lesson:"e4u2-l3", level:1, q:"Who distinguished “rationalist” from “reflective” (now usually called reflectivist) approaches in a 1988 presidential address to the International Studies Association?", options:[
     {t:"Robert Keohane", ok:true, why:"The distinction is still used to map the field."},
     {t:"Alexander Wendt", why:"Wendt’s key article came in 1992, and he didn’t give that address."},
     {t:"John Mearsheimer", why:"Mearsheimer is an offensive realist and didn’t give that address."},
     {t:"Kenneth Waltz", why:"Waltz was a structural realist, not the author of this distinction."}
   ]},
   {id:"e4u2-q20", lesson:"e4u2-l3", level:2, q:"Two states have been close partners for decades. Each treats the other’s security as its own concern, and its leaders would feel shame at breaking a promise to the other. In Wendt’s terms, which culture and degree is this?", options:[
     {t:"A Kantian culture held at the third degree, by legitimacy", ok:true, why:"They are friends (Kantian), and they keep the rules because they accept them as right (third degree), not because of force or price."},
     {t:"A Lockean culture held at the second degree, by price", why:"Lockean rivals accept each other’s existence but compete. These states act as friends, and shame points to legitimacy, not a cost calculation."},
     {t:"A Hobbesian culture held by force", why:"Hobbesian states see each other as enemies. These states are close partners."},
     {t:"No culture at all: Wendt says only material power matters", why:"Wendt argued that shared ideas give power its meaning."}
   ]},
   {id:"e4u2-q21", lesson:"e4u2-l3", level:1, q:"Which describes the logic of appropriateness (March and Olsen)?", options:[
     {t:"Actors do what is expected of someone in their role or identity", ok:true, why:"It is contrasted with the logic of consequences."},
     {t:"Actors choose whatever gives the best expected outcome", why:"That is the logic of consequences."},
     {t:"Actors change their minds through reasoned debate", why:"That is Risse’s logic of arguing."},
     {t:"Actors always follow the most powerful state", why:"That is not a logic of action in March and Olsen’s sense."}
   ]},
   {id:"e4u2-q58", lesson:"e4u2-l3", level:1, q:"What is the agent–structure problem that Wendt took up in 1987?", options:[
     {t:"How actors and the system around them shape each other", ok:true, why:"Wendt asked how agents and structures make each other, rather than assuming one simply causes the other."},
     {t:"How governments choose agents for a spy service", why:"In IR, “agent” here means any actor, such as a state, not a spy."},
     {t:"Whether government buildings affect how diplomacy works", why:"“Structure” here means the international system, not buildings."},
     {t:"Why great powers always maximize power", why:"That is offensive realism’s claim, not the agent–structure problem."}
   ]},
   {id:"e4u2-q59", lesson:"e4u2-l3", level:2, q:"Dale Copeland (2000) criticized Wendt from a realist position. What was his main point?", options:[
     {t:"States can’t know each other’s future intentions", ok:true, why:"A friendly neighbor today might have different leaders later, so uncertainty about the future keeps fear alive."},
     {t:"Wendt stays too close to the rationalists", why:"That is Maja Zehfuss’s critique, from the other side."},
     {t:"Cultures of anarchy can never change", why:"Copeland’s point is about uncertainty, not about cultures being fixed."},
     {t:"Shared ideas matter even more than Wendt said they do", why:"Copeland argued that material uncertainty matters more than Wendt allowed."}
   ]},
   {id:"e4u2-q60", lesson:"e4u2-l3", level:2, q:"Ted Hopf (1998) separated conventional and critical constructivism. Which question is typical of **critical** constructivism?", options:[
     {t:"How was this national identity produced, and whose power does it serve?", ok:true, why:"Critical constructivists ask how identities are made and whom they serve."},
     {t:"Does this norm cause states to change their behavior over time, and how much?", why:"Asking how norms and identities cause behavior is the conventional constructivist question."},
     {t:"Which state has the most military power in the region?", why:"That is a realist question about capabilities."},
     {t:"How can trade rules lower transaction costs?", why:"That is an institutionalist question."}
   ]},
   /* ---- l9 ---- */
   {id:"e4u2-q22", lesson:"e4u2-l9", level:2, q:"Finnemore and Sikkink suggested that a norm’s tipping point rarely comes before roughly what share of states has adopted it?", options:[
     {t:"About one third", ok:true, why:"They drew this from earlier empirical studies of norm adoption."},
     {t:"Nearly all states", why:"By then the cascade would be over; the tipping point comes much earlier."},
     {t:"One or two states", why:"Early adopters are norm leaders; the tipping point needs a critical mass."},
     {t:"Exactly half", why:"They did not set the threshold at half."}
   ]},
   {id:"e4u2-q23", lesson:"e4u2-l9", level:3, q:"In the boomerang pattern, why do activists route their pressure through allies abroad?", options:[
     {t:"Because the path to their own government is blocked", ok:true, why:"Keck and Sikkink’s point is that activists go abroad when their own government ignores or blocks them, so that pressure comes back from outside."},
     {t:"Because foreign allies always share their culture", why:"Allies abroad are useful because they can pressure the government, not because they share a culture."},
     {t:"Because a norm must be localized before it can spread", why:"Localization is a different process: reshaping an outside norm to fit local beliefs."},
     {t:"Because their government has already internalized the norm", why:"If the norm were internalized, the government would already act on it, and activists wouldn’t need outside pressure."}
   ]},
   {id:"e4u2-q24", lesson:"e4u2-l9", level:2, q:"Acharya (2004) showed that in the 1990s ASEAN members reshaped the idea of “common security” into the looser “cooperative security” of the ASEAN Regional Forum. What is this an example of?", options:[
     {t:"Norm localization", ok:true, why:"Local actors adapted an outside norm to fit their own beliefs and practices."},
     {t:"A norm cascade driven by Western pressure", why:"Acharya’s point was that local agency, not outside pressure, shaped the result."},
     {t:"Securitization", why:"Securitization concerns framing threats as existential."},
     {t:"Buck-passing", why:"Buck-passing is a realist idea about balancing."}
   ]},
   {id:"e4u2-q25", lesson:"e4u2-l9", level:2, q:"Which critique of securitization theory did Lene Hansen (2000) make?", options:[
     {t:"A speech-centered model silences those who cannot speak out", ok:true, why:"Some people cannot speak publicly about their insecurity. She called this “security as silence”: some insecurity, often gendered, cannot be voiced, or grows worse if it is."},
     {t:"Security can never be studied through language", why:"Hansen herself developed discourse methods for security studies."},
     {t:"Only military threats count as security", why:"She did not argue this; the Copenhagen School itself has five sectors."},
     {t:"Securitization only happens in authoritarian states, not democracies", why:"That is not her argument."}
   ]},
   {id:"e4u2-q61", lesson:"e4u2-l9", level:2, q:"In securitization theory, when does a securitizing move become securitization?", options:[
     {t:"When an audience accepts the claim", ok:true, why:"Until the audience accepts it, the claim is only a move. Once it is accepted, extraordinary measures can follow."},
     {t:"As soon as a minister says the word “threat”", why:"Saying “threat” makes a move at most. Acceptance by an audience is what counts."},
     {t:"Only when a war begins", why:"Securitization can happen in any sector, such as the economy or the environment, without war."},
     {t:"When the issue is moved back into ordinary politics", why:"That is desecuritization, the opposite process."}
   ]},
   {id:"e4u2-q62", lesson:"e4u2-l9", level:2, q:"Why did Ole Wæver argue that desecuritization is often better than securitization?", options:[
     {t:"Because emergency politics can silence debate", ok:true, why:"Moving an issue back into normal politics keeps it open to debate and the usual checks."},
     {t:"Because security issues are never real", why:"Wæver didn’t say threats aren’t real; he worried about what emergency measures do to politics."},
     {t:"Because only military issues can be securitized", why:"The Copenhagen School says many sectors can be securitized."},
     {t:"Because audiences always reject securitizing moves", why:"Audiences often accept them; that is why the choice matters."}
   ]},
   /* ---- l10 ---- */
   {id:"e4u2-q26", lesson:"e4u2-l10", level:3, q:"A diplomat argues that humanitarian intervention must never override sovereignty, because states disagree about values and intervention can hide self-interest. Whose English School work is closest to this view?", options:[
     {t:"Robert Jackson’s *The Global Covenant* (2000)", ok:true, why:"Jackson is a leading pluralist: he defends coexistence among states with different values."},
     {t:"Nicholas Wheeler’s *Saving Strangers* (2000)", why:"Wheeler is a solidarist: he argues that shared values can justify humanitarian action."},
     {t:"Barry Buzan on world society", why:"Buzan’s world society is about shared identities among people across borders, not a defense of non-intervention."},
     {t:"Shogo Suzuki’s *Civilization and Empire* (2009)", why:"Suzuki studied how China and Japan met European international society, not the intervention debate."}
   ]},
   {id:"e4u2-q27", lesson:"e4u2-l10", level:2, q:"In Buzan’s English School terms, what is the difference between primary and secondary institutions?", options:[
     {t:"Primary ones are evolved practices; secondary ones are bodies like the UN", ok:true, why:"Primary institutions are deep evolved practices such as sovereignty and diplomacy; secondary ones are organizations such as the UN, and they rest on primary ones."},
     {t:"Primary institutions are older organizations; secondary ones are newer", why:"The distinction is between kinds of institution, not their age."},
     {t:"Primary institutions belong to great powers; secondary ones to small states", why:"The distinction has nothing to do with the size of states."},
     {t:"There is no difference; the terms are synonyms", why:"Buzan drew the distinction deliberately."}
   ]},
   {id:"e4u2-q63", lesson:"e4u2-l10", level:2, q:"Why did Hedley Bull count war among the institutions of international society?", options:[
     {t:"Because war under shared limits can uphold order", ok:true, why:"For example, war can restore a balance of power. For Bull, an institution is a lasting practice. Limited war, under shared rules, has helped keep the society of states going."},
     {t:"Because he believed war was good in itself", why:"Bull saw limiting violence as a basic goal. He counted war as an institution only when fought under shared limits."},
     {t:"Because the UN runs all wars", why:"“Institution” in Bull’s sense means a practice, not an organization, and the UN doesn’t run wars."},
     {t:"Because war removes the need for diplomacy between states", why:"Bull listed both war and diplomacy as institutions that work together."}
   ]},
   {id:"e4u2-q64", lesson:"e4u2-l10", level:1, q:"In Bull’s account, which of these is one of the basic goals of all social life that international society also serves?", options:[
     {t:"Making promises count", ok:true, why:"Bull listed limiting violence, keeping promises and stable possession as goals of all social life."},
     {t:"Making one state the ruler of all others", why:"Bull’s goals include keeping states independent, the opposite."},
     {t:"Ending all trade between states", why:"Trade isn’t among Bull’s basic goals, and ending it isn’t one."},
     {t:"Abolishing diplomacy", why:"Diplomacy is one of Bull’s institutions."}
   ]},
   {id:"e4u2-q65", lesson:"e4u2-l10", level:2, q:"Which of these was **not** one of the five struggles in Bull’s “revolt against the West”?", options:[
     {t:"A struggle to restore European empires", ok:true, why:"The revolt was against colonial rule, not for restoring empires."},
     {t:"The struggle for racial equality", why:"Racial equality was one of the five struggles."},
     {t:"The struggle for economic justice", why:"Economic justice was one of the five struggles."},
     {t:"The struggle for equal sovereignty", why:"Equal sovereignty, against unequal treaties, was one of the five struggles."}
   ]},
   {id:"e4u2-q66", lesson:"e4u2-l10", level:3, q:"What does Shogo Suzuki’s *Civilization and Empire* (2009) add to the English School story of expansion?", options:[
     {t:"Japan learned to act as an empire to be seen as “civilized”", ok:true, why:"Suzuki showed that seeking recognition as “civilized” on European terms included imitating European empire."},
     {t:"Japan refused all contact with European states", why:"Suzuki studied how Japan actively sought recognition from European international society."},
     {t:"The expansion was peaceful and equal for everyone", why:"Suzuki’s account stresses hierarchy and empire."},
     {t:"China joined European international society before Europe existed", why:"That makes no sense in time. Suzuki studied the 1800s."}
   ]},
   /* ---- l4 ---- */
   {id:"e4u2-q28", lesson:"e4u2-l4", level:2, q:"Kenji’s research asks: “How can the UN refugee agency cut the time it takes to decide asylum claims?” In Cox’s terms, what kind of question is this?", options:[
     {t:"A problem-solving question: it takes the system as given", ok:true, why:"Cox didn’t dismiss such work; he said it should be aware of its assumptions."},
     {t:"A critical question about whose interests built the order", why:"A critical question would ask why so many people must seek asylum, or who wrote the rules for who counts as a refugee."},
     {t:"A post-structuralist question about discourse", why:"Nothing here concerns how language makes identities or dangers."},
     {t:"A historical materialist question about class", why:"The question is about speeding up a process, not about production or class."}
   ]},
   {id:"e4u2-q29", lesson:"e4u2-l4", level:1, q:"In Cox’s framework (1981), which three kinds of force interact?", options:[
     {t:"Ideas, material capabilities and institutions", ok:true, why:"They interact in social forces, forms of state and world orders."},
     {t:"Land, labor and capital in production", why:"These are classical economic factors, not Cox’s three forces."},
     {t:"Individuals, states and the international system", why:"These are the levels of analysis, not Cox’s forces."},
     {t:"Military, economic and opinion power", why:"Those are Carr’s three kinds of power."}
   ]},
   {id:"e4u2-q30", lesson:"e4u2-l4", level:1, q:"What did Justin Rosenberg’s *The Empire of Civil Society* (1994) argue about realism?", options:[
     {t:"It mistakes features of capitalist modernity for timeless laws", ok:true, why:"One such feature is the separation of politics from economics. Rosenberg offered a historical materialist critique of realism."},
     {t:"It is the only properly scientific theory of international relations", why:"Rosenberg was a critic of realism, not its defender."},
     {t:"It should focus more on human nature", why:"His critique pointed to social structure and history, not human nature."},
     {t:"It explains the democratic peace", why:"That is not his argument."}
   ]},
   {id:"e4u2-q35", lesson:"e4u2-l4", level:2, q:"Which claim fits R. B. J. Walker’s *Inside/Outside* (1993)?", options:[
     {t:"The line between inside order and outside anarchy is constructed", ok:true, why:"For Walker it is a political construction, not a natural fact. He is a key post-structuralist thinker in IR."},
     {t:"Anarchy outside states is a timeless fact of nature, not a choice", why:"Walker challenged exactly this assumption."},
     {t:"States should merge into a world government at once", why:"Walker’s book is a critique of how IR thinks, not a blueprint."},
     {t:"Domestic politics never affects foreign policy", why:"That is not his argument."}
   ]},
   {id:"e4u2-q67", lesson:"e4u2-l4", level:2, q:"In Cox’s terms, what is a historic bloc?", options:[
     {t:"The alliance of groups, ideas and institutions behind an order", ok:true, why:"Cox took the term from Gramsci to explain how an order rests on consent as well as force."},
     {t:"A group of neighboring countries in one region of the world", why:"In Cox’s sense it is an alliance of social forces, ideas and institutions, not a regional group of states."},
     {t:"A period of history in which nothing changes", why:"A historic bloc can change; Cox studied how orders rise and fall."},
     {t:"A military alliance against a rising power", why:"That is balancing, a realist idea."}
   ]},
   {id:"e4u2-q68", lesson:"e4u2-l4", level:3, q:"What did Benno Teschke argue in *The Myth of 1648* (2003)?", options:[
     {t:"Westphalia didn’t create the modern state system", ok:true, why:"In his account, dynastic states kept fighting over territory until capitalism changed them. Teschke offered a historical materialist account that challenges the usual story of 1648."},
     {t:"Westphalia created a world government", why:"No one argues this; the debate is about whether it created modern sovereign states."},
     {t:"Capitalism had nothing to do with the modern state", why:"Teschke argued the opposite: capitalism helped make modern states."},
     {t:"1648 marks the start of the democratic peace", why:"Teschke’s argument isn’t about the democratic peace."}
   ]},
   /* ---- l11 ---- */
   {id:"e4u2-q31", lesson:"e4u2-l11", level:3, q:"A scholar studies how women working near foreign military bases were affected by agreements between two allied governments, and how those agreements depended on their work. Which tradition and work does this most resemble?", options:[
     {t:"Feminist IR, as in Moon’s *Sex Among Allies* (1997)", ok:true, why:"Moon linked intimate lives and alliance politics in US–South Korean relations."},
     {t:"Offensive realism, as in Mearsheimer (2001)", why:"Mearsheimer’s theory doesn’t study individuals’ lives near bases."},
     {t:"Regime theory, as in Krasner (1982)", why:"Regime theory studies rules in issue areas, not gendered lives."},
     {t:"Critical Theory, as in Cox (1981)", why:"Cox studied social forces and world orders. Studying women’s lives to show how an alliance works is Moon’s feminist design."}
   ]},
   {id:"e4u2-q32", lesson:"e4u2-l11", level:2, q:"What did Robert Vitalis argue in *White World Order, Black Power Politics* (2015)?", options:[
     {t:"Early US IR was openly concerned with “race development”", ok:true, why:"He also showed that the critiques of Black scholars at Howard University were later forgotten, and traced *Foreign Affairs* back to the *Journal of Race Development*."},
     {t:"Race has never really mattered in world politics or in IR", why:"His book argues the opposite."},
     {t:"IR began only after 1945", why:"Vitalis studied the field’s earlier history."},
     {t:"Realism began at Howard University", why:"That is not his claim; the Howard scholars were critics of the field’s racial assumptions."}
   ]},
   {id:"e4u2-q33", lesson:"e4u2-l11", level:2, q:"Which best describes Vivek Chibber’s *Postcolonial Theory and the Specter of Capital* (2013)?", options:[
     {t:"A Marxist critique of postcolonial theory", ok:true, why:"Chibber argues that postcolonial theory overstates cultural difference and neglects capitalism. It shows that critical approaches argue with each other."},
     {t:"A defense of postcolonial theory against Marxists", why:"Chibber wrote from a Marxist position against postcolonial theory."},
     {t:"A realist account of decolonization", why:"Chibber is not a realist."},
     {t:"A study of the democratic peace", why:"The book is about social theory and capitalism."}
   ]},
   {id:"e4u2-q34", lesson:"e4u2-l11", level:3, q:"Sione, writing on a low-lying Pacific atoll state, asks whether sovereign states can protect people from harms they did not cause and that cross every border. Which approach is he drawing on most directly?", options:[
     {t:"Green theory, such as Eckersley’s green state", ok:true, why:"Eckersley argues for a green state practicing ecological democracy; green theory puts ecological limits and justice at the center."},
     {t:"Offensive realism, as in Mearsheimer’s great-power theory", why:"Offensive realism focuses on great-power competition, not ecological justice."},
     {t:"Hegemonic stability theory", why:"That concerns stabilizing the world economy."},
     {t:"Balance of threat", why:"That concerns alliance choices."}
   ]},
   {id:"e4u2-q36", lesson:"e4u2-l11", level:1, q:"Which idea is associated with W. E. B. Du Bois’s writing on world politics?", options:[
     {t:"The global color line", ok:true, why:"Racial hierarchy structured world politics, and European rivalry over Africa lay behind the First World War. See *The Souls of Black Folk* (1903) and “The African Roots of War” (1915)."},
     {t:"The stopping power of water", why:"That is Mearsheimer’s idea."},
     {t:"The harmony of interests", why:"Carr criticized that idea; it is not Du Bois’s."},
     {t:"Cultures of anarchy", why:"That is Wendt’s idea."}
   ]},
   {id:"e4u2-q69", lesson:"e4u2-l11", level:2, q:"A war film shows soldiers as brave protectors and the women at home only as people who need protecting. Which feminist argument does this illustrate?", options:[
     {t:"Elshtain’s paired myths of “just warriors” and “beautiful souls”", ok:true, why:"Elshtain’s *Women and War* (1987) studied how war stories rely on these paired images."},
     {t:"Hudson’s finding that women’s security is linked to states’ security", why:"Hudson used large datasets about states. The film is about images of men and women in war stories."},
     {t:"Tickner’s reply to Keohane, “You Just Don’t Understand”", why:"That reply was about different kinds of research questions, not war films."},
     {t:"Du Bois’s global color line", why:"The color line is about racial hierarchy, not gender images in war stories."}
   ]},
   /* ---- l5 ---- */
   {id:"e4u2-q37", lesson:"e4u2-l5", level:1, q:"Where did Acharya and Buzan’s 2007 question “Why is there no non-Western international relations theory?” appear?", options:[
     {t:"In a special issue of *International Relations of the Asia-Pacific*", ok:true, why:"The issue included essays on China, India, Japan and Southeast Asia."},
     {t:"In the closing chapter of Waltz’s *Theory of International Politics*", why:"Waltz’s book was published in 1979 and did not ask this question."},
     {t:"In a special issue of *Review of International Studies*", why:"It appeared in *International Relations of the Asia-Pacific*, a journal focused on the region."},
     {t:"In a special issue of *International Security*", why:"It appeared in *International Relations of the Asia-Pacific*, not in this journal."}
   ]},
   {id:"e4u2-q38", lesson:"e4u2-l5", level:2, q:"In one country, a government discouraged university research that questioned its official foreign policy, so few scholars wrote theory. Which of Acharya and Buzan’s reasons for Western dominance does this example fit?", options:[
     {t:"Practical barriers, such as official disapproval", ok:true, why:"Acharya and Buzan listed official disapproval, along with scarce resources, few outlets and language, among the practical barriers."},
     {t:"A first-mover advantage enjoyed by Western scholars", why:"First-mover advantage is about Western scholars building the field first. The example is about a barrier at home."},
     {t:"Training of scholars in the United States", why:"The example says nothing about where scholars were trained."},
     {t:"Gramscian hegemony of Western theory", why:"Gramscian hegemony is about Western theory being accepted as simply “theory”. The example is about a government discouraging research."}
   ]},
   {id:"e4u2-q39", lesson:"e4u2-l5", level:2, q:"A speech describes a future regional order as “one family under heaven in which everyone is included”, led by the largest state. Which question would a critic following William Callahan most likely ask?", options:[
     {t:"Does the inclusive language hide a hierarchy around one power?", ok:true, why:"Callahan (2008) argued that tianxia’s harmonious language can make a hierarchical order sound harmless."},
     {t:"Is the idea too new to have any roots in history?", why:"Tianxia is an ancient concept; Callahan’s point concerns how it is used today."},
     {t:"Does the speech ignore morality?", why:"Tianxia puts great weight on moral order. Callahan’s concern was hierarchy and power."},
     {t:"Is this just Wallerstein’s world-systems theory under another name?", why:"World-systems theory is about core and periphery in the capitalist economy. Callahan’s concern was hierarchy hidden by harmony."}
   ]},
   {id:"e4u2-q40", lesson:"e4u2-l5", level:1, q:"Which scholar is associated with a relational theory of world politics built on the idea that actors are always actors-in-relations?", options:[
     {t:"Qin Yaqing", ok:true, why:"*A Relational Theory of World Politics* (2018)."},
     {t:"Yan Xuetong", why:"Yan is associated with moral realism."},
     {t:"Zhao Tingyang", why:"Zhao is associated with tianxia."},
     {t:"David Kang", why:"Kang is known for work on historical East Asian hierarchy."}
   ]},
   {id:"e4u2-q41", lesson:"e4u2-l5", level:3, q:"Ana argues that a postcolonial state’s main security problem is armed groups and weak institutions at home, not rival great powers, so mainstream realism misreads it. Whose argument is she closest to?", options:[
     {t:"Mohammed Ayoob’s subaltern realism", ok:true, why:"Ayoob (2002) put state-building at home at the center."},
     {t:"Mearsheimer’s offensive realism", why:"Offensive realism focuses on great powers."},
     {t:"Keohane’s institutionalism", why:"Institutionalism is about cooperation through institutions."},
     {t:"Campbell’s *Writing Security*", why:"Campbell studied US identity and discourse."}
   ]},
   {id:"e4u2-q43", lesson:"e4u2-l5", level:2, q:"What do Jones and Smith (2007) argue about ASEAN?", options:[
     {t:"It produces process rather than progress", ok:true, why:"They point to many meetings, limited results and overstated unity. Their article challenged constructivist accounts of an ASEAN security community."},
     {t:"It has become a supranational union like the EU", why:"Neither they nor most scholars describe ASEAN this way."},
     {t:"It proves the democratic peace", why:"ASEAN includes many non-democracies; this is not their argument."},
     {t:"It was founded to balance Japan", why:"That is not their argument."}
   ]},
   /* ---- l12 ---- */
   {id:"e4u2-q42", lesson:"e4u2-l12", level:3, q:"Analyzing the 1997–98 crisis, Dmitri argues: “The IMF’s spending cuts made workers pay for the crisis, while foreign lenders got their money back.” Which reading is this?", options:[
     {t:"A critical or Marxist reading about who paid and who gained", ok:true, why:"Asking which class bore the costs and whose interests the rules protected is the critical and Marxist question."},
     {t:"A constructivist reading about the labels and identities in the crisis", why:"Dmitri’s point is about who paid and who gained, not about meanings or identity."},
     {t:"An English School reading about diplomacy", why:"Nothing here is about the shared institutions of a society of states."},
     {t:"A democratic peace reading", why:"The democratic peace concerns war between democracies."}
   ]},
   {id:"e4u2-q44", lesson:"e4u2-l12", level:2, q:"In a research project, what does it mean to operationalize a concept such as “regional identity”?", options:[
     {t:"To make it observable, for example in joint statements’ wording", ok:true, why:"Indicators let evidence speak to the concept."},
     {t:"To decide in advance that the theory is correct", why:"That would defeat the purpose of testing it."},
     {t:"To define it with a dictionary quotation only", why:"A dictionary definition does not say how you will observe the concept."},
     {t:"To leave it undefined so that each reader can interpret it freely", why:"Undefined concepts make a framework impossible to check."}
   ]},
   {id:"e4u2-q45", lesson:"e4u2-l12", level:3, q:"Oluwaseun’s research proposal lists six theories in its framework section, describes each one in general, and states no expectations for any of them. What is the main problem?", options:[
     {t:"Theory as decoration: the theories aren’t turned into anything the study will look for", ok:true, why:"A framework should choose theories for the puzzle and state what each expects. A list of descriptions guides nothing."},
     {t:"Six theories is too few for a serious study", why:"More theories wouldn’t help. The problem is that none of them is turned into expectations."},
     {t:"A framework should never mention more than one theory", why:"Rival theories make a test fair. The problem is that these theories are described, not used."},
     {t:"Expectations would bias the research, so leaving them out is good practice", why:"The opposite: stating expectations, and what would count against them, makes the test honest."}
   ]},
   {id:"e4u2-q70", lesson:"e4u2-l12", level:2, q:"In the lesson’s comparison of lenses on the 1997–98 crisis, what is the main thing the realist lens misses?", options:[
     {t:"Why the region then built new cooperation", ok:true, why:"Realism explains the power behind the IMF and the blocked Asian Monetary Fund, but it struggles to explain the new regional cooperation that followed."},
     {t:"US influence through the IMF", why:"That is what realism sees best, not what it misses."},
     {t:"Japan’s proposal being blocked", why:"Realism reads the blocked Asian Monetary Fund as power politics. It sees this."},
     {t:"The role of power among states in the crisis", why:"Power among states is realism’s main focus."}
   ]},
   {id:"e4u2-q71", lesson:"e4u2-l12", level:3, q:"Mearsheimer and Walt (2013) and David Lake (2011) gave opposite warnings about theory. Which pair is right?", options:[
     {t:"Mearsheimer and Walt wanted more theory; Lake wanted less loyalty to “isms”", ok:true, why:"“Leaving Theory Behind” wanted more theory; “Why ‘isms’ Are Evil” wanted less loyalty to big families of theory."},
     {t:"Mearsheimer and Walt called the “isms” evil; Lake wanted more grand theory", why:"This reverses the two warnings."},
     {t:"Both argued that theory should be dropped from research", why:"Neither argued that. They disagreed about what kind of theory helps."},
     {t:"Both argued that every study must use all theories at once", why:"Neither said this. Using every theory at once would make a framework impossible to test."}
   ]},
   {id:"e4u2-q72", lesson:"e4u2-l12", level:2, q:"A research proposal says: “The argument applies to small island states in the Pacific between 2010 and 2025.” What is this sentence doing?", options:[
     {t:"Stating scope conditions", ok:true, why:"Scope conditions say where and when the argument is meant to hold. They keep a study from claiming too much."},
     {t:"Operationalizing a concept", why:"Operationalizing means turning a concept into an indicator. This sentence sets the cases the argument covers."},
     {t:"Choosing rival theories", why:"No theory is named here."},
     {t:"Using theory as decoration", why:"Stating scope is good practice, not decoration."}
   ]}
  ]
});

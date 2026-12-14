/* Articulation · Unit 11 · Argument, discussion and debate */
ICA.addUnit({
  id:"a1u11", track:"a1", n:11, title:"Argument, discussion and debate", icon:"🗣️",
  blurb:"How to talk with people who disagree with you, so that the talk gets somewhere. You learn the difference between an argument and a quarrel, the hidden link in every argument (the warrant), how common fallacies sound in real speech, and the questions that test a claim. Then you practice disagreeing politely and firmly, joining and leading a discussion, real debate formats, rebuttal, and changing your mind well. The unit ends with a recorded mini-debate, and you record one short opinion at the start and again at the end.",
  goals:[
    "Tell an argument apart from a quarrel, and turn a quarrel back into an argument",
    "Find the warrant that links a reason to a claim, and add a qualifier, backing and a rebuttal when you need them",
    "Recognize common fallacies as people really say them, and answer them with a question instead of a label",
    "Ask critical questions that test a claim without attacking the person",
    "Disagree politely and firmly in different settings and cultures, without stereotypes",
    "Join, build on and lead a discussion so that more people speak and the group reaches a clear outcome",
    "Take part in a structured debate, give a fair rebuttal, and change your mind in public when the evidence calls for it"
  ],
  read:[
    {book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Sections 7.2 to 7.4", note:"Claims, support and the warrant; Toulmin’s model; a list of common fallacies; and how to respond to opposing arguments."},
    {book:"eps", where:"Chapter 14 “Logical Reasoning”, Section 14.4 “Logical Fallacies”", note:"Short definitions and examples of eighteen fallacies, from false analogy to guilt by association."}
  ],
  checkpoint:["a1u11-q02","a1u11-q08","a1u11-q14","a1u11-q20","a1u11-q26","a1u11-q32","a1u11-q38","a1u11-q44","a1u11-q50","a1u11-q56","a1u11-q62","a1u11-q65"],
  lessons:[
  /* ===================== LESSON 1 · Arguments, not quarrels ===================== */
  {id:"a1u11-l1", title:"Arguments, not quarrels", minutes:60,
   hook:{q:"In a 1998 study, students tried a well-known logic puzzle. Some worked alone. Others worked in groups of five or six and talked it through. About how many got it right?", options:["About 10% alone and about 10% in groups","About 9% alone and about 75% in groups","About 40% alone and about 20% in groups, because groups follow the loudest person","About 75% alone and about 9% in groups"], answer:1,
     reveal:"**About 9% alone, and 75% of the groups.** David Moshman and Molly Geil found that groups who discussed their reasons did far better than people working alone. Disagreeing can help people find a better answer, but only when they exchange reasons. This lesson shows the difference between an argument, which can help, and a quarrel, which usually doesn’t."},
   goals:[
     "Record a short opinion to compare with at the end of the unit",
     "Tell an argument apart from a quarrel",
     "Notice the signs that a discussion is turning into a quarrel",
     "Use a few simple moves to turn a quarrel back into an argument"
   ],
   learn:[
    {h:"Your starting recording", body:[
      {lead:"This unit is about two-sided talk: arguing, discussing and debating with people who see things differently."},
      "Before you learn anything new, record how you give an opinion today. You will do the same task in lesson 11 and compare the two takes. Read the card, then record once, without practicing first.",
      {lab:"speak", task:"a1u11-l1-s0", t:"Starting recording: the newsletter question", prompt:"Give your view on the question on the card in about 90 seconds. Say which side you take, give a reason with evidence from the card and say why it supports your side, then state the strongest point on the other side fairly and answer it calmly. Do it once, without practicing first.", seconds:90, textLabel:"The question and the facts", text:"**The question (an invented case):** should the Maple Street Community Center replace its printed monthly newsletter with an email newsletter?\n\n**Facts both sides agree on**\n\n- The printed newsletter costs about $540 a month to print and deliver: about $6,500 a year.\n\n- An email newsletter service would cost about $30 a month.\n\n- In a survey of 300 members, 58% said they read the printed newsletter most months.\n\n- 71% of members have an email address on file with the center.\n\n- About one member in four is over 70. Some older members have said they don’t use email.\n\n- Volunteers deliver the printed copies. Some say it is how they meet their neighbors.\n\n- The email version could link straight to class sign-ups.\n\n**Your task (about 90 seconds):** say which side you take, give at least one reason with evidence from this card, say why that evidence supports your side, and answer the strongest point on the other side.", rubric:["I said which side I take in my first two sentences","I gave at least one reason with evidence from the card","I said why the evidence supports my side","I stated the other side’s strongest point fairly","I answered it calmly, without attacking anyone","The talk took about 90 seconds (75 to 105)"]},
      "Play your take once. Check off only the points you can really hear. Then keep it and leave it: you will need it in lesson 11."
    ]},
    {h:"Two meanings of “argument”", body:[
      {lead:"In everyday English, “We had an argument” usually means a fight. In this unit, an argument means something else."},
      "An **argument** in this unit is a claim with reasons: “We should move the meeting to Tuesday, because three people are away on Mondays.” A discussion is full of arguments in this sense. People give reasons, test them and look for the better answer.",
      "A **quarrel** is a fight with words. The goal is to win, to hurt or to let off steam. Reasons don’t matter much, and the question gets lost.",
      {table:[["","Argument","Quarrel"],["Main goal","Find the better answer","Win, or hit back"],["What people attack","Reasons and evidence","The other person"],["What people ask","“Why do you think so?”","“Why are you always like this?”"],["How it ends","A clearer view, even if people still disagree","Someone feels hurt, and nothing is decided"]]}
    ]},
    {h:"Six kinds of dialogue", body:[
      "The philosophers Douglas Walton and Erik Krabbe (1995) described six main kinds of dialogue. Each has a different goal. Three are useful here:",
      {list:["A [[persuasion-dialogue|persuasion dialogue]] starts with a difference of opinion. Each side tries to show that its view is better, and the shared goal is to settle the difference with reasons.","A **deliberation** starts with a practical problem: “What should we do?” The goal is a decision that people can act on.","An [[eristic-dialogue|eristic dialogue]], or quarrel, starts with conflict too. In Walton’s later description, each person’s goal is to hit out at the other. At best, it lets out feelings and shows that there is a deeper conflict."]},
      "The other three are inquiry (proving or disproving an idea), information-seeking (asking for facts) and negotiation (making a deal). Real conversations often move from one kind to another. Trouble starts when a persuasion dialogue slides into a quarrel and nobody notices.",
      {tip:"A quarrel can still tell you something useful: there is a deeper problem. But it rarely solves the problem that started it."}
    ]},
    {h:"Why arguing well helps", body:[
      "Moshman and Geil (1998) gave 143 university students a well-known logic test, the Wason selection task. It shows four cards and asks which cards you must turn over to check a rule. Most people choose the wrong cards.",
      "Working alone, only 9% chose the right cards. In groups of five or six who discussed the task, 75% of the groups got it right. The authors concluded that the groups did better because members reasoned together, not because they simply copied one person or gave in to pressure.",
      "This is one study, and the puzzle has a single right answer, unlike most questions people disagree about. But it shows the idea behind this unit: [[collaborative-reasoning|reasoning together]] can find answers that each person alone would miss. That only happens when people give reasons and listen to them.",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-soft" x="95" y="8" width="150" height="44" rx="10" stroke-width="2"/><text x="170" y="35" text-anchor="middle">A disagreement</text><path class="d-ink" d="M150 52 L85 92" stroke-width="2" fill="none"/><path class="d-ink" d="M190 52 L255 92" stroke-width="2" fill="none"/><rect class="d-sage" x="8" y="92" width="156" height="150" rx="10" stroke-width="2"/><text x="86" y="116" text-anchor="middle">Argument</text><text class="s" x="86" y="142" text-anchor="middle">about the question</text><text class="s" x="86" y="164" text-anchor="middle">reasons are tested</text><text class="s" x="86" y="186" text-anchor="middle">people ask “why?”</text><text class="s" x="86" y="214" text-anchor="middle">ends: a clearer view</text><rect class="d-rose" x="176" y="92" width="156" height="150" rx="10" stroke-width="2"/><text x="254" y="116" text-anchor="middle">Quarrel</text><text class="s" x="254" y="142" text-anchor="middle">about the person</text><text class="s" x="254" y="164" text-anchor="middle">points are scored</text><text class="s" x="254" y="186" text-anchor="middle">people say “always”</text><text class="s" x="254" y="214" text-anchor="middle">ends: someone hurt</text></svg>', alt:"A box labeled a disagreement splits into two boxes. Argument: about the question, reasons are tested, people ask why, ends with a clearer view. Quarrel: about the person, points are scored, people say always, ends with someone hurt.", cap:"The same disagreement can go two ways. The words people use show which way it is going."}
    ]},
    {h:"Signs of a quarrel", body:[
      "A discussion doesn’t become a quarrel all at once. Listen for these signs, in other people and in yourself:",
      {list:["**Labels for the person:** “That’s such a lazy idea.” “You’re being ridiculous.”","**“Always” and “never”:** “You never listen.” “You always do this.”","**Old cases:** “And another thing: last year you…”","**Scorekeeping:** “Ha, so you admit it!”","**No questions:** nobody asks “Why do you think so?” any more.","**Louder and faster:** people talk over each other, and the pauses disappear."]},
      "Unit 7 (“Difficult conversations”) covers what to do when feelings run high. This unit stays with the argument itself: how to keep the talk about the question."
    ]},
    {h:"Your turn 1: argument or quarrel?", body:[
      {h:"Your turn 1"},
      "Two neighbors, Rosa and Malik, talk about a shared garden. In your notes, mark each line **A** (argument: about the question, with a reason) or **Q** (quarrel: about the person, or scoring points).",
      {ol:["Rosa: “I think we should plant vegetables instead of flowers, because we’d use the space all year.”","Malik: “You always want to change everything.”","Rosa: “And you never help with the weeding anyway.”","Malik: “Vegetables need more water. Our tap is at the far end, so it would mean carrying cans every evening.”","Rosa: “Ha! So you admit you’re too lazy to carry water.”","Malik: “What if we tried vegetables in one bed this year and compared?”"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:["A: a claim (plant vegetables) and a reason (use the space all year).","Q: “always” and a judgment of Malik, with no reason about the garden.","Q: an old complaint that changes the topic.","A: a reason against, with a fact (where the tap is).","Q: scorekeeping and a label (“lazy”).","A: a practical proposal that tests the question."]},
      "Notice that lines 4 and 6 bring the talk back to the garden. One calm reason can turn a quarrel back into an argument."
    ]},
    {h:"Turning a quarrel back", body:[
      {lead:"You can’t control the other person. You can control your next sentence."},
      "These moves often bring a discussion back to the question:",
      {ol:["**Name the question.** “Can we go back to what we’re deciding? It’s whether to move the meeting.”","**Separate the point from the person.** “I’m not saying you’re careless. I’m saying the deadline is too close.”","**Ask for the reason.** “What makes you think Monday is better?”","**Give your reason, once, calmly.** “For me the problem is that three people are away on Mondays.”","**Agree on what would settle it.** “If we checked the calendar for the next month, would that help?”","**Pause if you need to.** “I’d like to think about this. Can we come back to it tomorrow?”"]},
      {tip:"Asking “Why do you think so?” is the single fastest move. It is hard to stay in a quarrel when someone is asking for your reasons."}
    ]},
    {h:"Worked example: the meeting day, as a quarrel", body:[
      "Two colleagues, Amira and Tomasz, disagree about the team’s weekly meeting. Here is the first version.",
      {ex:"Amira: “We should move the meeting to Tuesday.”\nTomasz: “Here we go again. You always want to change things that work.”\nAmira: “They don’t work. You just don’t notice, because you never come prepared anyway.”\nTomasz: “Oh, that’s rich, coming from you.”\nAmira: “Fine. Forget it.”", label:"Version 1: a quarrel"},
      "After five lines, nobody knows why Amira wants Tuesday or why Tomasz likes Monday. Both feel attacked, and nothing is decided."
    ]},
    {h:"Worked example: the meeting day, as an argument", body:[
      "Here is the same disagreement again. This time, Amira gives a reason and Tomasz asks for one.",
      {ex:"Amira: “I think we should move the meeting to Tuesday. Three people are away most Mondays, so we often decide things without them.”\nTomasz: “I see that. What worries me is the Wednesday report. If we meet on Tuesday, we have one day less to act on what we decide.”\nAmira: “That’s fair. How often do we act on the meeting before Wednesday?”\nTomasz: “Most weeks, I think. But I’m not sure.”\nAmira: “Could we check the last month’s notes and decide on Friday?”", label:"Version 2: an argument"},
      "They still disagree. But each now knows the other’s reason, and they have agreed what would settle it. That is what a good argument looks like in real life."
    ]},
    {h:"Your turn 2: rewrite the quarrel lines", body:[
      {h:"Your turn 2"},
      "Rewrite each quarrel line as an argument line. Keep the speaker’s side, but make it about the question, with a reason or a question.",
      {ol:["“That’s a ridiculous idea. Only someone who never cooks would suggest it.” (About moving the office kitchen.)","“You always side with the manager.” (About a new vacation rule.)","“Whatever. You’ve obviously made up your mind.” (About which phone plan the family should choose.)"]},
      "Model rewrites are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model rewrites for Your turn 2.** Yours will be different. Check that each one is about the question and gives a reason or asks for one.",
      {ol:["“I’m not sure about moving the kitchen. The new room has no window, and people cook fish at lunch. How would we deal with the smell?”","“I see the rule differently. If we have to book vacation three months ahead, people with children can’t plan around school dates. What problem is the rule trying to solve?”","“It sounds as if you prefer the cheaper plan. Can you tell me why? For me, the data limit is the main problem, because two of us stream music every day.”"]}
    ]},
    {h:"Your turn 3: bring it back", body:[
      {h:"Your turn 3"},
      "Read the card. Then answer out loud, as if the other person has just said it to you.",
      {lab:"speak", task:"a1u11-l1-s1", t:"Your turn 3: bring it back to the question", prompt:"Answer the line on the card in about 45 seconds. Name the question you are deciding, separate the point from the person, ask for the other person’s reason, give your own reason once, and suggest what would settle it.", seconds:45, textLabel:"Your card", text:"**The situation:** your sports club is deciding whether to move Saturday training from 9 a.m. to 7 a.m. in summer. You prefer 9 a.m., because several members come by bus and the first bus arrives at 8:15.\n\n**The other person says:** “Oh, of course you’re against it. You’re against everything new.”\n\n**Your answer (about 45 seconds):** name the question, separate the point from the person, ask for their reason, give your reason once, and suggest what would settle it.", rubric:["I named the question we are deciding","I separated the point from the person, without a label or a counterattack","I asked for the other person’s reason","I gave my own reason once, with the bus fact","I suggested what would settle it","The answer took about 45 seconds"], model:"I don’t think I’m against everything new. Can we go back to the question: what time works best for summer training?"},
      "Play it back. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“I don’t think I’m against everything new, but let’s leave that aside. Can we go back to the question: what time works best for summer training? I’d really like to hear your reason for seven. Is it the heat? For me, the problem is the bus. The first one gets here at a quarter past eight, so at seven, several members couldn’t come at all. Could we ask everyone how they travel and what time they could make, and decide at the next meeting?”", label:"Model answer (about 45 seconds)"},
      "Your words will be different. Check your take against the rubric. The hardest part is usually the first sentence: not hitting back. If you hit back, try again and start with “Let’s leave that aside.”"
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Answering a label with a label","Set it aside: “Let’s leave that aside. The question is…”"],["Repeating your view louder","Give your reason once, calmly, and ask for theirs"],["Bringing up old cases","Stay with this question, today"],["Trying to win every point","Aim for a clearer view, even if you still disagree"],["Thinking all disagreement is bad","A good argument often finds a better answer"]]}
    ]},
    {h:"Key words", body:[
      {terms:["persuasion-dialogue","eristic-dialogue","collaborative-reasoning"]}
    ]}
   ],
   try:[
    {id:"a1u11-l1-x1", after:1, type:"sort", q:"Is each line part of an argument (in this unit’s sense) or a quarrel?", buckets:["Argument","Quarrel"], items:[
      {t:"“We should book the bigger room, because twelve people have signed up.”", b:0, why:"It is a claim with a reason about the question."},
      {t:"“Only an idiot would book that room.”", b:1, why:"It is a label for the person, with no reason."},
      {t:"“What makes you think the small room is enough?”", b:0, why:"Asking for a reason keeps the talk on the question."},
      {t:"“You never think before you book things.”", b:1, why:"It uses “never” and judges the person."},
      {t:"“The bigger room costs $40 more. Is the budget OK with that?”", b:0, why:"It gives a fact and asks a question about the decision."},
      {t:"“Ha, so you admit you got it wrong last time!”", b:1, why:"It keeps score and brings up an old case."}]},
    {id:"a1u11-l1-x2", after:2, type:"match", q:"Match each situation with the kind of dialogue it starts, in Walton and Krabbe’s terms.", pairs:[
      ["Two friends disagree about whether a film is worth seeing","Persuasion dialogue","There is a difference of opinion, and each side gives reasons."],
      ["A family has to choose where to go on vacation","Deliberation","It starts with a practical problem: what should we do?"],
      ["Two drivers shout insults after a minor accident","Eristic dialogue (quarrel)","The goal is to hit out, not to settle anything."],
      ["A buyer and a seller agree on a price for a used bike","Negotiation","They make a deal, rather than prove who is right."]]},
    {id:"a1u11-l1-x3", after:3, type:"mcq", q:"In Moshman and Geil’s study, why did the authors think the groups did so much better than individuals?", options:[
      {t:"The groups had more time", why:"The study’s explanation was about how the groups reasoned, not time."},
      {t:"Members reasoned together about the task", ok:true, why:"The authors credited collaborative reasoning, not copying or peer pressure."},
      {t:"Each group followed its most confident member", why:"The authors argued that the result was not simply imitation of one person."},
      {t:"The groups had already seen the answer", why:"Nothing in the study suggests this."}]},
    {id:"a1u11-l1-x4", after:3, type:"mcq", q:"What is a fair limit on what the 1998 study shows?", options:[
      {t:"It shows that groups always beat individuals", why:"One study of one puzzle can’t show this."},
      {t:"It used a puzzle with one right answer, unlike most real disagreements", ok:true, why:"Many real questions have no single right answer, so the result may not carry over directly."},
      {t:"It shows that arguing makes people unhappy", why:"The study measured answers, not feelings."},
      {t:"It shows that reasoning alone never works", why:"Some individuals got it right."}]},
    {id:"a1u11-l1-x5", after:4, type:"spot", q:"Tap the signs that this discussion is turning into a quarrel.", ask:"is a sign of a quarrel", parts:[
      {t:"“I think the bus is cheaper than a taxi.”", flag:false, why:"This is a claim about the question, so it is fine."},
      " ",{t:"“You never think about money.”", flag:true, why:"It uses “never” and judges the person."},
      " ",{t:"“How much is the taxi, roughly?”", flag:false, why:"This question keeps the talk on the facts."},
      " ",{t:"“And last summer you made us miss the train.”", flag:true, why:"It brings up an old case and changes the topic."},
      " ",{t:"“Ha! You admit it!”", flag:true, why:"This is scorekeeping."}]},
    {id:"a1u11-l1-x6", after:7, type:"mcq", q:"Your colleague says, “That’s typical of you. You just want to make more work for everyone.” What is the best first sentence of your answer?", options:[
      {t:"“Well, it’s typical of you to complain.”", why:"Answering a label with a label turns it into a quarrel."},
      {t:"“Let’s leave that aside. The question is whether we need the extra check.”", ok:true, why:"It sets the label aside and names the question."},
      {t:"“Fine, do whatever you want.”", why:"This ends the talk without settling anything."},
      {t:"“I don’t want more work for anyone, I promise.”", why:"Defending yourself keeps the focus on you, not the question."}]},
    {id:"a1u11-l1-x7", after:7, type:"order", q:"Put these moves in a sensible order for bringing a quarrel back to the question.", items:[
      {t:"Name the question you are deciding", why:"Everyone needs to know what the talk is about."},
      {t:"Ask for the other person’s reason", why:"It shows you are listening and stops the scorekeeping."},
      {t:"Give your own reason, once", why:"After you have heard theirs, add yours calmly."},
      {t:"Agree on what would settle it", why:"This turns the disagreement into a next step."}]},
    {id:"a1u11-l1-x8", after:9, type:"mcq", q:"In version 2 of the meeting example, Amira and Tomasz still disagree at the end. Why is it still a good argument?", options:[
      {t:"Because Amira won", why:"Nobody won. They agreed how to decide."},
      {t:"Because each knows the other’s reason and they agreed what would settle it", ok:true, why:"A clearer view and a next step are what a good argument gives, even without agreement."},
      {t:"Because Tomasz gave in", why:"Tomasz kept his concern."},
      {t:"Because they were both polite, even though they ignored each other’s points", why:"They didn’t ignore each other. Each answered the other’s reason."}]}
   ],
   apply:{intro:"Notice one disagreement this week, at work, at home or online, and try one move from this lesson. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Keep one disagreement an argument", how:[
       "Choose a small, real disagreement: where to eat, how to split a task, which date to choose.",
       "Listen for the signs of a quarrel: labels, “always” and “never”, old cases, scorekeeping.",
       "Try at least one move: name the question, ask “Why do you think so?”, or suggest what would settle it.",
       "Afterward, write a few words about how it went. Don’t write names or private details."],
      write:"The question (a short label)… A sign of a quarrel I noticed… The move I tried… What happened next…"}],
    proof:"A starting recording, and one real disagreement in which you tried to keep the talk about the question."},
   read:[{book:"commprac", where:"Chapter 17 “Conflict”, Section 17.2 “A Definition of Conflict, and Why It’s Healthy”", note:"The four parts of a conflict, and why conflict between reasonable people is normal."}]
  },
  /* ===================== LESSON 2 · The hidden link: Toulmin's warrant ===================== */
  {id:"a1u11-l2", title:"The hidden link: claim, reason and warrant", minutes:65,
   hook:{q:"“Kenji will be late today. The trains are on strike.” Most listeners accept this at once. What did they assume without hearing it?", options:["That Kenji is often late","That Kenji usually travels by train","That train strikes are against the law","Nothing: every part of the argument was said"], answer:1,
     reveal:"**That Kenji usually travels by train.** If he cycles to work, the strike doesn’t matter. Behind this is a general link between the reason and the claim: people who travel by train are delayed by a train strike. The philosopher Stephen Toulmin called this kind of unspoken link the **warrant**. This lesson shows how to find it, say it when it matters, and use it to understand why people disagree."},
   goals:[
     "Name the six parts of Toulmin’s model",
     "Find the warrant that links a reason to a claim",
     "See when two people agree on the facts but disagree on the warrant",
     "Say an argument out loud with a qualifier, the warrant and an “unless”"
   ],
   learn:[
    {h:"Beyond claim and reason", body:[
      {lead:"Unit 10 (“Persuasion and rhetoric”) showed how to build a case from a claim, reasons and evidence, and how to tell a [[claim-of-fact|claim of fact]] from a [[claim-of-policy|claim of policy]]. This lesson looks at the link between a reason and a claim."},
      "A claim and a reason are not enough by themselves. “Hockey is the best sport. Oranges are in season right now.” Both sentences may be true, but nothing connects them. The textbook *Communication in Practice* (Jeremy Rose) uses this example: for an argument to work, there must be a thread between the reason and the claim, even if nobody says it.",
      "In 1958, the British philosopher Stephen Toulmin published *The Uses of Argument*. He wanted a model of how people really argue in law, science and daily life, not only in formal logic. He called that thread the **warrant**."
    ]},
    {h:"Toulmin’s six parts", body:[
      "The [[toulmin-model|Toulmin model]] has six parts. Toulmin’s own example was about a man named Harry.",
      {table:[["Part (what it does)","Toulmin’s example"],["Claim (what you want accepted)","Harry is a British subject"],["Grounds or data (the facts)","Harry was born in Bermuda"],["Warrant (the link)","A person born in Bermuda will generally be British"],["Backing (support for the warrant)","The laws on nationality"],["Qualifier (how sure)","Presumably"],["Rebuttal (the “unless”)","Unless both his parents were foreigners, or he has become an American citizen"]]},
      "In speech, the parts are often joined by small words: the grounds, **so** (qualifier) the claim, **since** the warrant, **on account of** the backing, **unless** the rebuttal."
    ]},
    {h:"The warrant: the invisible bridge", body:[
      "The [[warrant]] is the general idea that lets you move from the grounds to the claim. In the Kenji example, the warrant is “People who travel by train are delayed by a train strike.”",
      "Warrants are usually not said out loud. Saying everything would make speech slow and strange: nobody says, “Being fast is good in a sport. Hockey is fast. Therefore hockey is good.” The ancient Greeks had a word for an argument with an unstated part: an [[enthymeme]]. The listener fills in the missing piece.",
      "Rose points out a risk in this. When listeners fill in the warrant themselves, they often don’t notice it, so they don’t question it. That makes hidden warrants powerful, and sometimes misleading.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="a11w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-soft" x="8" y="10" width="140" height="58" rx="10" stroke-width="2"/><text x="78" y="34" text-anchor="middle">Grounds</text><text class="s" x="78" y="54" text-anchor="middle">born in Bermuda</text><rect class="d-sage" x="192" y="10" width="140" height="58" rx="10" stroke-width="2"/><text x="262" y="34" text-anchor="middle">Claim</text><text class="s" x="262" y="54" text-anchor="middle">a British subject</text><path class="d-ink" d="M148 39 L190 39" stroke-width="2" fill="none" marker-end="url(#a11w)"/><text class="s" x="170" y="88" text-anchor="middle">so, presumably</text><path class="d-ink" d="M170 96 L170 120" stroke-width="2" fill="none" stroke-dasharray="4 4"/><rect class="d-gold" x="60" y="122" width="220" height="58" rx="10" stroke-width="2"/><text x="170" y="146" text-anchor="middle">Warrant (since…)</text><text class="s" x="170" y="166" text-anchor="middle">born there → usually British</text><path class="d-ink" d="M170 180 L170 210" stroke-width="2" fill="none"/><rect class="d-panel" x="60" y="212" width="220" height="40" rx="10" stroke-width="2"/><text x="170" y="237" text-anchor="middle">Backing: nationality laws</text><rect class="d-rose" x="192" y="262" width="140" height="34" rx="10" stroke-width="2"/><text x="262" y="284" text-anchor="middle">Unless…</text><path class="d-ink" d="M300 262 L300 70" stroke-width="2" fill="none" stroke-dasharray="4 4"/></svg>', alt:"A diagram of Toulmin’s model. Grounds, born in Bermuda, has an arrow to the claim, a British subject, labeled so, presumably. A dashed line from the arrow goes down to the warrant, born there means usually British, which rests on the backing, nationality laws. A box labeled unless is linked to the claim by a dashed line.", cap:"The warrant holds up the step from grounds to claim. The backing holds up the warrant. The “unless” names when the claim fails."}
    ]},
    {h:"Same facts, different warrants", body:[
      {lead:"Many disagreements are not about facts at all. They are about warrants."},
      "A town has made one shopping street car-free on Saturdays. Two residents agree on the facts: there are 20 fewer parking spaces on that street on Saturdays.",
      {ex:"Olu: “There are 20 fewer parking spaces, so the change is bad for the stores.”\n(Warrant: stores depend mainly on customers who drive and park nearby.)\n\nSigrid: “There are 20 fewer parking spaces, so the change is good for the stores.”\n(Warrant: a street with fewer cars is more pleasant, so people walk there and stay longer.)", label:"One fact, two warrants"},
      "If Olu and Sigrid argue about the number of spaces, they will get nowhere: they agree on it. The useful question is about the warrants. Who are the stores’ customers, and how do they arrive? That question has an answer that someone could check.",
      {tip:"When a disagreement goes around in circles, ask: “We agree on the facts, I think. Is the difference what we think they mean?”"}
    ]},
    {h:"Your turn 1: find the warrant", body:[
      {h:"Your turn 1"},
      "For each argument, write the unstated warrant in one sentence: the general idea that links the reason to the claim.",
      {ol:["“We should hire Bongani. He has ten years’ experience.”","“Don’t eat at that restaurant. It’s always empty.”","“This phone must be good. It’s the most expensive one.”","“We should start the meeting without Elena. She’s ten minutes late.”","“The new rule is fair. Everyone voted on it.”"]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model answers for Your turn 1.** Your wording can be different.",
      {ol:["More years of experience make someone better at the job.","A restaurant that few people choose is probably not good.","A higher price means higher quality.","After ten minutes, waiting costs the group more than starting without someone.","A rule that everyone voted on is fair."]},
      "Now look at each warrant and ask: is it always true? Experience doesn’t always mean skill. An empty restaurant may be new, or it may be 3 p.m. Price and quality are often not linked. Once a warrant is said out loud, it is much easier to question."
    ]},
    {h:"Qualifier, backing and “unless” in speech", body:[
      "The other three parts make an argument more honest and harder to knock down.",
      {list:["A [[qualifier]] says how sure you are, or where the claim holds: “probably”, “in most cases”, “for a team of our size”. “Everyone hates long meetings” falls with one person who likes them. “Most of our team finds the Monday meeting too long” is much harder to disprove.","[[backing|Backing]] supports the warrant when listeners may not accept it: “We’ve used this rule for all our opening hours for two years.”","Toulmin’s **rebuttal** names the conditions in which the claim would not hold: “unless the early customers are regulars who would stop coming on other days too.”"]},
      "Today, many textbooks also use the word [[rebuttal]] for your answer to the other side’s argument. Lesson 9 covers that kind of rebuttal.",
      {warn:"A qualifier is not weakness. A claim that is as strong as your evidence, and no stronger, is easier for listeners to accept."}
    ]},
    {h:"Worked example: the café’s Sunday hours", body:[
      "Joon-ho manages a small café. He wants to open an hour later on Sundays. Here is his argument, part by part, and then as he says it to the owner.",
      {table:[["Part","Joon-ho’s argument"],["Claim","We should open at 8 instead of 7 on Sundays"],["Grounds","Over the last ten Sundays, sales between 7 and 8 averaged $35; staff for that hour cost $60"],["Warrant","An hour that costs more than it earns should be cut"],["Backing","That’s the rule we already use for weekday evenings"],["Qualifier","Probably"],["Rebuttal (unless)","Unless the early customers are regulars who would stop coming on other days too"]]},
      {ex:"“I think we should probably open at eight on Sundays instead of seven. Over the last ten Sundays, that first hour brought in about thirty-five dollars, and the staff for it cost sixty. We already close weekday evenings when an hour costs more than it earns, so this is the same rule. The one thing that would change my mind is if those early customers are regulars who’d stop coming on other days too. Could we ask them before we decide?”", label:"Joon-ho, out loud (about 35 seconds)"}
    ]},
    {h:"When to say the warrant", body:[
      "You don’t need all six parts every time. Say the warrant out loud when:",
      {list:["the listener may not share it (“For me, the main thing is safety, not speed”);","two people agree on the facts but still disagree;","you are not sure the warrant is true, and want it tested;","the argument is important, and a hidden assumption could cost a lot."]},
      "Useful phrases: “The reason this matters is…”, “Behind this is a simple idea: …”, “That matters because…”, “I’m assuming that… Is that fair?”",
      {tip:"“I’m assuming that…” is one of the most useful phrases in a discussion. It invites people to check your warrant instead of attacking your claim."}
    ]},
    {h:"Your turn 2: build the full argument", body:[
      {h:"Your turn 2"},
      "A book club meets every month. Members are deciding whether to meet every six weeks instead. In your notes, write an argument for **either side** with all six parts: claim, grounds, warrant, backing, qualifier and an “unless”.",
      {list:["Facts you can use: last year, on average 9 of the 14 members came to each meeting. In a quick poll, 8 members said they don’t finish the book in four weeks. Meetings with fewer than 6 people often end early. Some members joined mainly for the regular evening out."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Claim: we should meet every six weeks.\nGrounds: 8 of 14 members say they don’t finish the book in four weeks.\nWarrant: a book club works best when most people have read the book.\nBacking: our best meetings last year were the ones where nearly everyone had finished it.\nQualifier: for a group like ours, probably.\nUnless: unless fewer people come when meetings are less frequent, because some joined for the regular evening out.", label:"Model answer (six-week side)"},
      "Someone on the other side could use the same facts with a different warrant: “A club works best when people meet often enough to stay connected.” Neither warrant is silly. Naming them shows what the club is really deciding."
    ]},
    {h:"Your turn 3: say it with the link", body:[
      {h:"Your turn 3"},
      "Now say an argument out loud, with the warrant spoken, not hidden.",
      {lab:"speak", task:"a1u11-l2-s1", t:"Your turn 3: an argument with its warrant", prompt:"In about 60 seconds, argue for one side of the book club question on the card. Give your claim with a qualifier, your grounds from the card, the warrant said out loud, and one “unless”. End by inviting the group to check your warrant.", seconds:60, textLabel:"Your card", text:"**The question:** should the book club meet every six weeks instead of every month?\n\n**Facts:** 14 members. Last year, on average 9 came to each meeting. In a quick poll, 8 said they don’t finish the book in four weeks. Meetings with fewer than 6 people often end early. Some members joined mainly for the regular evening out.\n\n**Your task (about 60 seconds):** give your claim with a qualifier, then your grounds. Say the warrant out loud (“That matters because…”), and give one “unless”. Then invite the group to check your warrant (“I’m assuming that… Is that fair?”).", rubric:["I gave a claim with a qualifier","I used at least one fact from the card as grounds","I said the warrant out loud","I gave one “unless”","I invited the group to check my warrant","The argument took about 60 seconds"], model:"I think we should probably keep meeting every month. Nine of us come on average, which is a healthy group."},
      "Play it back. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“I think we should probably keep meeting every month. On average, nine of us come, which is a healthy group, and the meetings only fizzle out when we drop below six. That matters because, for me, a club like ours works best when we meet often enough to stay in touch. Some people joined mainly for the regular evening out, and every six weeks feels like a long gap. I know eight of you said you don’t finish the book in four weeks. So I’d say: unless most of you would actually stop coming because of that, monthly is better. I’m assuming that staying connected matters more than finishing every book. Is that fair for most of you?”", label:"Model answer (about 60 seconds, monthly side)"},
      "Your side and your words may be different. Check that a listener could hear the warrant, as well as the claim and the facts."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Arguing about facts you already agree on","Ask whether the difference is in the warrant"],["Leaving an important warrant hidden","Say it: “That matters because…”"],["Claiming more than the evidence shows","Add a qualifier: “probably”, “in most cases”"],["Treating a qualifier as weakness","A claim as strong as the evidence is easier to accept"],["Never saying what would change your mind","Add one “unless”"]]}
    ]},
    {h:"Key words", body:[
      {terms:["toulmin-model","grounds","warrant","backing","qualifier","enthymeme"]}
    ]}
   ],
   try:[
    {id:"a1u11-l2-x1", after:1, type:"match", q:"Match each part of Toulmin’s model with what it does.", pairs:[
      ["Claim","What you want people to accept","It is the conclusion of the argument."],
      ["Grounds","The facts you start from","Grounds are also called data: the evidence you point to."],
      ["Warrant","The general rule linking the facts to the claim","It lets you move from grounds to claim."],
      ["Qualifier","How sure you are","It uses words such as “probably” or “in most cases”."],
      ["Rebuttal (Toulmin’s sense)","When the claim would not hold","It is the “unless” part."]]},
    {id:"a1u11-l2-x2", after:2, type:"mcq", q:"“Let’s take the umbrella. The sky is getting dark.” What is the warrant?", options:[
      {t:"We should take the umbrella", why:"That is the claim."},
      {t:"The sky is getting dark", why:"That is the grounds."},
      {t:"Dark skies often mean rain", ok:true, why:"This general idea links the dark sky to taking the umbrella."},
      {t:"The word “probably”, if it were said", why:"That would be a qualifier, and no qualifier is said here."}]},
    {id:"a1u11-l2-x3", after:2, type:"mcq", q:"Why can an unstated warrant be powerful, according to Rose?", options:[
      {t:"Listeners fill it in themselves, so they often don’t question it", ok:true, why:"A warrant you supplied yourself rarely feels like something to check."},
      {t:"Unstated warrants are always true", why:"Many are not, which is why they are worth finding."},
      {t:"It makes the speech sound more serious", why:"Leaving the warrant out makes speech shorter, not more serious."},
      {t:"Listeners can’t understand an argument without one", why:"They understand it; they just supply the warrant themselves."}]},
    {id:"a1u11-l2-x4", after:3, type:"mcq", q:"Two parents agree that their son spends three hours a day gaming. One says, “So he needs less screen time.” The other says, “So he has found a hobby he loves.” What is the most useful next question?", options:[
      {t:"“Can we first check whether it’s really three hours, or more like two and a half?”", why:"They already agree on the facts."},
      {t:"“What do we each think those three hours mean for him?”", ok:true, why:"The disagreement is in the warrants, so that is where to look."},
      {t:"“Who is the better parent?”", why:"That turns an argument into a quarrel."},
      {t:"“Can we just stop talking about it?”", why:"It ends the talk without settling anything."}]},
    {id:"a1u11-l2-x5", after:6, type:"sort", q:"Is each sentence a qualifier or a warrant?", buckets:["Qualifier","Warrant"], items:[
      {t:"“…in most cases…”", b:0, why:"It limits how strongly the claim is made."},
      {t:"“…people learn better when they practice a little every day…”", b:1, why:"It is a general idea that could link grounds to a claim."},
      {t:"“…for a small team like ours…”", b:0, why:"It limits where the claim holds."},
      {t:"“…a cheaper option is better if the quality is the same…”", b:1, why:"It is a general rule that links facts to a choice."},
      {t:"“…probably…”", b:0, why:"It says how sure the speaker is."}]},
    {id:"a1u11-l2-x6", after:6, type:"mcq", q:"Which claim is hardest to disprove?", options:[
      {t:"“Everyone hates the new app.”", why:"One person who likes it disproves this."},
      {t:"“Most people in our office find the new app slower.”", ok:true, why:"The qualifier “most” and the limit “in our office” make it a claim one counterexample can’t knock down."},
      {t:"“The new app is a total disaster for everyone.”", why:"It is very strong, and easy to disprove."},
      {t:"“Nobody can use the new app.”", why:"One person using it disproves this."}]},
    {id:"a1u11-l2-x7", after:7, type:"order", q:"Put Joon-ho’s spoken argument in the order he said it.", items:[
      {t:"Claim with a qualifier: probably open at eight", why:"He starts with what he wants, and how sure he is."},
      {t:"Grounds: $35 in sales, $60 in staff costs", why:"Then he gives the facts."},
      {t:"Warrant and backing: the same rule as weekday evenings", why:"Then he gives the link, and why it is accepted."},
      {t:"Unless: regulars who might stop coming", why:"Then he says what would change his mind."},
      {t:"A next step: ask the customers", why:"He ends with a way to check."}]},
    {id:"a1u11-l2-x8", after:8, type:"mcq", q:"When is it most useful to say the warrant out loud?", options:[
      {t:"In every sentence, so that nothing in the argument is ever hidden from anyone", why:"That makes speech slow and strange."},
      {t:"When people agree on the facts but still disagree", ok:true, why:"Then the difference is probably in the warrant, so naming it helps."},
      {t:"Only in formal debates", why:"It helps in everyday disagreements too."},
      {t:"Never, because listeners prefer to fill it in", why:"Hidden warrants can mislead; saying them invites a fair check."}]}
   ],
   apply:{intro:"Listen for one warrant this week, in a meeting, a conversation, a news interview or an ad. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Find and say a warrant", how:[
       "Notice one argument someone makes: a claim with a reason.",
       "Write down the warrant that links them, in one sentence.",
       "Ask yourself whether it is always true. If not, think of one “unless”.",
       "In one discussion of your own, say a warrant out loud: “I’m assuming that… Is that fair?” Don’t write names or private details in your notes."],
      write:"The claim… The reason… The hidden warrant… Is it always true? An “unless”… What happened when I said a warrant out loud…"}],
    proof:"One warrant you found in someone else’s argument, and one you said out loud in your own."},
   read:[{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.2 “The Parts of an Argument”", note:"Claim and support, the warrant, and Toulmin’s model compared with a simple list of benefits."}]
  },
  /* ===================== LESSON 3 · Fallacies as they sound in real speech ===================== */
  {id:"a1u11-l3", title:"Fallacies as they sound in real speech", minutes:65,
   hook:{q:"Lin says, “I think we should cut the meeting from an hour to forty minutes.” Pablo answers, “So you’re saying meetings are a waste of time and we should never talk to each other?” What is Pablo most likely doing?", options:["Summarizing Lin’s view fairly","Making Lin’s view more extreme than it is","Asking a neutral question to understand Lin better","Agreeing with Lin in a friendly way"], answer:1,
     reveal:"**He is making Lin’s view more extreme than it is.** Lin asked for a shorter meeting, not no meetings. This move is called a **straw man**, and it is one of the most common fallacies in everyday talk. Fallacies rarely come with a label. This lesson shows how ten common ones sound, and how to answer each with a question instead of an accusation."},
   goals:[
     "Recognize ten common fallacies in the way people really say them",
     "Know that not every case is a fallacy, and why",
     "Answer a fallacy with a calm question that brings the talk back to the point",
     "Notice fallacies in your own speech"
   ],
   learn:[
    {h:"What a fallacy is", body:[
      {lead:"A fallacy is a mistake in reasoning that can still sound convincing."},
      "*Communication in Practice* describes [[logical-fallacy|fallacies]] as flawed arguments that sound logical to some people. That is why they work, and why it helps to know them. The public-speaking textbook *Exploring Public Speaking* lists eighteen. Many have Latin names, such as *ad hominem*, but you don’t need the names to spot them in conversation.",
      "In real speech, fallacies are short and fast. They often come in the middle of a heated moment, from people who mean well. This lesson groups ten common ones by how they sound."
    ]},
    {h:"Five that change the subject", body:[
      "These five move the talk away from the question: to the other person, to another topic, or to what other people do.",
      {table:[["Fallacy","How it often sounds","The problem"],["[[straw-man|Straw man]]","“So you’re saying we should just…”","Attacks an extreme version of the view, not the real one"],["[[ad-hominem|Ad hominem]] (attack on the person)","“Well, you would say that.” “Who are you to talk?”","Attacks the speaker instead of the point"],["[[red-herring|Red herring]]","“But what about…?” (another topic)","Changes the subject to avoid the question"],["[[bandwagon-fallacy|Bandwagon]]","“Everyone’s doing it.”","Popular is not the same as right"],["[[appeal-to-tradition|Appeal to tradition]]","“We’ve always done it this way.”","Old is not the same as good, or bad"]]},
      "“What about…?” is sometimes called whataboutism when it answers a criticism with a different criticism (“What about your team’s mistakes?”). The other mistake may be real, but it doesn’t answer the first point."
    ]},
    {h:"Five that bend cause and choice", body:[
      "These five make the link between reasons and claim look stronger than it is.",
      {table:[["Fallacy","How it often sounds","The problem"],["[[false-dilemma|False dilemma]] (either-or)","“Either we do this, or we lose everything.”","Hides the other options"],["[[slippery-slope|Slippery slope]]","“If we allow this, next they’ll…”","Assumes a chain of bad steps with no evidence for each one"],["[[post-hoc-fallacy|False cause (post hoc)]]","“Since the new manager came, sales fell.”","After is not the same as because"],["[[hasty-generalization|Hasty generalization]]","“My cousin tried it, and it didn’t work.”","One or two cases are taken as the rule"],["Misused authority","“A famous actor says this diet works.”","The person is not an expert on this question"]]},
      "Misused authority is the one with no short name here. Lesson 4 shows how to test any appeal to an expert with six questions."
    ]},
    {h:"Not every case is a fallacy", body:[
      {lead:"A fallacy is a matter of degree, not a yes-or-no label."},
      "Rose warns that there is no clear dividing line between a good argument and a fallacy. The same words can be reasonable in one case and a fallacy in another:",
      {list:["**A slope can be real.** “If we skip the safety check once, people will start skipping it.” This is reasonable if there is evidence that each step is likely.","**Experts can be right to cite.** Quoting a doctor about medicine is not a fallacy. Quoting a doctor about tax law may be.","**Character can matter.** If someone has lied about this exact topic before, their trustworthiness is a fair question. Attacking their clothes or accent is not.","**Examples help.** “My cousin tried it” is a fine example. It becomes a fallacy only when it is used as proof of a general rule."]},
      "There is also a trap on the other side: the [[fallacy-fallacy]]. An argument with a fallacy in it can still have a true conclusion. If someone argues badly for vaccination, vaccination doesn’t become a bad idea. Only the argument is weak."
    ]},
    {h:"Your turn 1: name the fallacy", body:[
      {h:"Your turn 1"},
      "A school parents’ group discusses a new rule: phones stay in lockers during lessons. In your notes, name the fallacy in each line, or write **none** if the line is reasonable.",
      {ol:["“If we ban phones in class, next they’ll ban them at lunch, then on the bus, and kids won’t have phones at all.”","“Either we ban phones completely, or the kids will never learn anything.”","“Of course you want a ban. You don’t even have a smartphone.”","“My daughter’s school banned phones, and her grades went up. So bans work.”","“I’ve read two studies on phone bans with mixed results. It may depend on how the rule is enforced. Could we look at them together?”","“Every school near here has a ban, so we should have one too.”"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:["Slippery slope: a chain of steps, with no evidence that each one will happen.","False dilemma: there are options between a complete ban and no rule.","Ad hominem: it attacks the speaker’s phone, not the reason for the ban.","Hasty generalization or false cause (either answer is fine): it rests on one school, and the grades may have risen for other reasons.","None: it reports evidence carefully, adds a qualifier (“may depend”) and invites the group to check.","Bandwagon: what nearby schools do is not, by itself, a reason."]},
      "Notice that the same topic produced five different fallacies. Fallacies come from heat and haste, not from one side."
    ]},
    {h:"Answer with a question, not a label", body:[
      {lead:"Saying “That’s a straw man!” in a meeting usually makes things worse."},
      "A label sounds like scoring a point. It can turn an argument into a quarrel (lesson 1). A calm question does the same work and keeps the talk going:",
      {table:[["When you hear…","Try asking…"],["A straw man","“That’s not quite what I said. Can I put it another way?”"],["An attack on the person","“Maybe. But is the point itself right or wrong?”"],["“What about…?”","“That’s worth discussing too. Can we finish this one first?”"],["Either-or","“Are those the only two options?”"],["A slippery slope","“What makes the next step likely?”"],["“Everyone’s doing it”","“It’s popular, yes. Is it right for us?”"],["“We’ve always done it”","“What did the old way do well? Has anything changed?”"],["“Since X, Y happened”","“Could something else explain it?”"],["One example as proof","“How many cases is that based on?”"],["A famous name","“Is that person an expert on this?”"]]}
    ]},
    {h:"Why questions work better", body:[
      "A question gives the other person a way to fix the argument without losing face. “Are those the only two options?” lets them say, “Well, no, we could also…”. A label (“false dilemma!”) makes them defend themselves instead.",
      {fig:'<svg viewBox="0 0 340 236"><defs><marker id="a11f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-soft" x="70" y="8" width="200" height="44" rx="10" stroke-width="2"/><text x="170" y="35" text-anchor="middle">“Either we… or…”</text><path class="d-ink" d="M130 52 L80 88" stroke-width="2" fill="none" marker-end="url(#a11f)"/><path class="d-ink" d="M210 52 L260 88" stroke-width="2" fill="none" marker-end="url(#a11f)"/><rect class="d-rose" x="8" y="90" width="156" height="52" rx="10" stroke-width="2"/><text x="86" y="112" text-anchor="middle">“False dilemma!”</text><text class="s" x="86" y="130" text-anchor="middle">a label</text><rect class="d-sage" x="176" y="90" width="156" height="52" rx="10" stroke-width="2"/><text x="254" y="112" text-anchor="middle">“Only two options?”</text><text class="s" x="254" y="130" text-anchor="middle">a question</text><path class="d-ink" d="M86 142 L86 172" stroke-width="2" fill="none" marker-end="url(#a11f)"/><path class="d-ink" d="M254 142 L254 172" stroke-width="2" fill="none" marker-end="url(#a11f)"/><rect class="d-panel" x="8" y="174" width="156" height="54" rx="10" stroke-width="2"/><text x="86" y="197" text-anchor="middle">They defend</text><text class="s" x="86" y="216" text-anchor="middle">the talk is about them</text><rect class="d-panel" x="176" y="174" width="156" height="54" rx="10" stroke-width="2"/><text x="254" y="197" text-anchor="middle">They add options</text><text class="s" x="254" y="216" text-anchor="middle">the talk goes on</text></svg>', alt:"An either-or statement leads to two replies. A label, false dilemma, leads to the other person defending themselves, and the talk becomes about them. A question, only two options, leads to them adding options, and the talk goes on.", cap:"The label and the question point at the same problem. Only the question lets the other person fix it."},
      {tip:"Use the name of a fallacy in your head, to notice it. Use a question out loud, to answer it."}
    ]},
    {h:"Worked example: the residents’ meeting", body:[
      "A residents’ group is discussing whether to add speed bumps on their street. Ikaika is chairing.",
      {ex:"Daniela: “Anyone who drives fast on this street is a selfish idiot.”\nIkaika: “I hear that people feel strongly. Can we stay with the street, not the drivers? The question is whether speed bumps would help.”\nMarcus: “If we put in speed bumps, next it’ll be cameras, then fines for everything.”\nIkaika: “What makes the next step likely? As far as I know, cameras would need a separate decision by the city.”\nAyesha: “Either we put in bumps, or someone will get hurt.”\nIkaika: “Are those the only two options? Someone mentioned a 20 mph sign and a painted crossing. Could we compare all three?”", label:"Ikaika answers three fallacies with questions"},
      "Ikaika never names a fallacy. Each answer is a question or a calm correction, and each one brings the talk back to the decision."
    ]},
    {h:"Your turn 2: write the question", body:[
      {h:"Your turn 2"},
      "Write one calm question or reply for each line. Keep it short, and bring the talk back to the point.",
      {ol:["“So you’re saying we should spend all our money on the website and forget the store?” (You said: spend a bit more on the website.)","“Since we moved to the new office, everyone’s been sick more.”","“That idea came from the marketing team, so it’s probably nonsense.”","“Don’t talk to me about wasting paper. What about all the plastic cups in the kitchen?”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model replies for Your turn 2.** Yours will be different. Check that each is a question or a calm correction, with no label.",
      {ol:["“Not quite. I mean a bit more on the website, maybe a tenth of the budget. The store stays the main thing.”","“Could something else explain it? It’s also been flu season. Do we know if other offices had the same?”","“Maybe. But let’s look at the idea itself. What would it cost, and what would it change?”","“The cups are a fair point. Can we come back to them after we finish the paper question?”"]}
    ]},
    {h:"Your turn 3: three lines, three questions", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u11-l3-s1", t:"Your turn 3: answer three fallacies", prompt:"You are chairing a short club meeting. Answer the three lines on the card, one after another, in about 60 seconds in all. For each, use a calm question or correction, don’t name the fallacy, and bring the talk back to the decision. End by saying what the group will decide next.", seconds:60, textLabel:"Your card", text:"**The decision:** your hiking club is deciding whether to make one walk a month an easy, short walk for beginners.\n\n**Line 1 (Kwame):** “So you want to turn us into a club for people who can’t walk?”\n\n**Line 2 (Freya):** “Every other club in town does beginner walks, so we should too.”\n\n**Line 3 (Matías):** “Either we keep the long walks, or the club dies.”\n\n**Your task (about 60 seconds):** answer each line in turn with a calm question or correction. Don’t name any fallacy. Then say what the group will decide next.", rubric:["I answered the straw man with a calm correction of what was proposed","I asked whether being popular makes it right for us","I asked whether there are only two options","I didn’t name any fallacy or attack anyone","I ended by saying what the group will decide next","The whole answer took about 60 seconds"], model:"Not quite, Kwame. The idea is one easy walk a month, and the long walks stay as they are."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Not quite, Kwame. The idea is one easy walk a month. The long walks stay exactly as they are.\nFreya, you’re right that other clubs do it, and that’s worth knowing. But is it right for us, with our members and our routes? Do we know if anyone has asked for it?\nMatías, are those really the only two options? We could keep every long walk exactly as it is, add one short one, and see who comes.\nSo here’s what I suggest: we try one beginner walk next month, count who comes, and decide at the June meeting whether to keep it.”", label:"Model answer (about 60 seconds)"},
      "Your words will be different. If you named a fallacy (“That’s a straw man”), try the take again with a question instead, and listen to how the tone changes."
    ]},
    {h:"Your own fallacies", body:[
      "Everyone uses fallacies, especially when tired, rushed or upset. Listen to your own speech for these warning words:",
      {list:["**“So you’re saying…”** Are you about to make their view more extreme? Try: “Do you mean…?”","**“Either… or…”** Are there really only two options?","**“Always”, “never”, “everyone”.** Would a qualifier be more honest?","**“What about…?”** Are you answering the point, or changing the subject?"]},
      "Unit 10 (“Persuasion and rhetoric”) shows [[false-urgency|false urgency]], [[loaded-language|loaded language]] and other pressure tactics that persuaders use on purpose. Most fallacies in daily life are not on purpose. That is one more reason to answer them kindly."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Shouting the name of a fallacy","Ask a calm question that points at the problem"],["Calling every slope or expert a fallacy","Check whether each step, or the expertise, is real"],["Thinking a bad argument proves the opposite","The conclusion may still be true; only the argument is weak"],["Spotting fallacies only in others","Listen for “So you’re saying…” and “Either… or…” in your own speech"]]}
    ]},
    {h:"Key words: changing the subject", body:[
      {terms:["logical-fallacy","straw-man","ad-hominem","red-herring","bandwagon-fallacy","appeal-to-tradition"]}
    ]},
    {h:"Key words: cause and choice", body:[
      {terms:["false-dilemma","slippery-slope","post-hoc-fallacy","hasty-generalization","fallacy-fallacy"]}
    ]}
   ],
   try:[
    {id:"a1u11-l3-x1", after:1, type:"match", q:"Match each line with the fallacy it shows.", pairs:[
      ["“So you’re saying we should never use cars again?”","Straw man","It turns a modest view into an extreme one."],
      ["“Well, you’re not a parent, so what would you know?”","Attack on the person","It attacks the speaker, not the point."],
      ["“Everyone’s switching to this app.”","Bandwagon","Popularity is offered as the reason."],
      ["“We’ve always printed the reports.”","Appeal to tradition","Habit is offered as the only reason."]]},
    {id:"a1u11-l3-x2", after:2, type:"match", q:"Match each line with the fallacy it shows.", pairs:[
      ["“Either we hire two people, or the project fails.”","False dilemma","It hides options in between."],
      ["“If we let one person work from home, soon nobody will come in.”","Slippery slope","It claims a chain of steps with no evidence for each one."],
      ["“I wore my lucky shirt and we won.”","False cause (post hoc)","After is not the same as because."],
      ["“My neighbor’s electric car broke down, so electric cars are unreliable.”","Hasty generalization","One case is taken as the rule."]]},
    {id:"a1u11-l3-x3", after:3, type:"mcq", q:"Which line is a reasonable argument, not a fallacy?", options:[
      {t:"“A famous singer says this vitamin cures colds, and she has millions of followers.”", why:"The singer is not an expert on medicine."},
      {t:"“Our safety officer says the ladder is unsafe, so let’s not use it.”", ok:true, why:"Citing someone who is an expert on this exact question is reasonable."},
      {t:"“You can’t trust her view on the budget. Look at her shoes.”", why:"Her shoes have nothing to do with the budget."},
      {t:"“Everyone on the internet says it’s fine.”", why:"Popularity is not evidence."}]},
    {id:"a1u11-l3-x4", after:3, type:"mcq", q:"Sam argues for recycling, but his only reason is “Everyone does it.” What follows?", options:[
      {t:"Recycling must be a bad idea", why:"This is the fallacy fallacy: a weak argument doesn’t make the conclusion false."},
      {t:"Sam’s argument is weak, but recycling may still be a good idea", ok:true, why:"A fallacy weakens the argument, not necessarily the conclusion."},
      {t:"Sam’s argument is strong, because many people agree", why:"Popularity alone is a bandwagon fallacy."},
      {t:"Nobody can say anything about recycling now", why:"Better arguments for or against are still possible."}]},
    {id:"a1u11-l3-x5", after:6, type:"mcq", q:"A colleague says, “Either we work this weekend, or we miss the deadline.” What is the best reply?", options:[
      {t:"“That’s a false dilemma.”", why:"A label can make the colleague defensive."},
      {t:"“Are those the only two options? Could we ask for two more days?”", ok:true, why:"A question that offers other options keeps the talk going."},
      {t:"“You always panic about deadlines.”", why:"This is an attack on the person."},
      {t:"“Fine, I’ll come in on Saturday and Sunday and get it done, whatever it takes.”", why:"It accepts the either-or without checking it."}]},
    {id:"a1u11-l3-x6", after:6, type:"sort", q:"Is each reply a calm question or correction, or a label or attack?", buckets:["Calm question or correction","Label or attack"], items:[
      {t:"“Could something else explain it?”", b:0, why:"It invites other causes without blaming anyone."},
      {t:"“That’s textbook post hoc.”", b:1, why:"A label scores a point and makes the other person defend themselves."},
      {t:"“That’s not quite what I said. Can I put it another way?”", b:0, why:"It is a calm correction of a straw man."},
      {t:"“Typical. You twist everything.”", b:1, why:"It is an attack on the person."},
      {t:"“How many cases is that based on?”", b:0, why:"It is a question about the evidence."}]},
    {id:"a1u11-l3-x7", after:8, type:"mcq", q:"In the residents’ meeting, how does Ikaika answer “If we put in speed bumps, next it’ll be cameras”?", options:[
      {t:"He calls it a slippery slope", why:"He never names a fallacy."},
      {t:"He asks what makes the next step likely, and adds a fact", ok:true, why:"He asks a question and adds a fact about how cameras would be decided."},
      {t:"He agrees and drops the speed bumps", why:"He keeps the question open."},
      {t:"He tells Marcus he is being silly", why:"That would be an attack on the person."}]},
    {id:"a1u11-l3-x8", after:13, type:"spot", q:"Tap the phrases that are warning signs of a fallacy in your own speech.", ask:"is a warning sign", parts:[
      {t:"“So you’re saying…”", flag:true, why:"You may be about to make their view more extreme. Try “Do you mean…?”"},
      " ",{t:"“Do you mean…?”", flag:false, why:"This is a fair check of what they said."},
      " ",{t:"“Either… or…”", flag:true, why:"Check whether there are really only two options."},
      " ",{t:"“In most cases…”", flag:false, why:"This is a qualifier, which is often more honest."},
      " ",{t:"“Everyone knows…”", flag:true, why:"This is a warning sign of the bandwagon fallacy."},
      " ",{t:"“What makes you think so?”", flag:false, why:"This question asks for reasons."}]}
   ],
   apply:{intro:"Listen for fallacies this week, in conversations, meetings, ads or interviews, and answer one with a question. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Hear one, answer one", how:[
       "Listen for the ten fallacies in this lesson. Note the words you heard, not the person.",
       "Think of the calm question you could ask.",
       "In one real conversation, answer a fallacy with a question instead of a label.",
       "Also notice one time you used a warning phrase yourself (“So you’re saying…”, “Either… or…”). Don’t write names or private details."],
      write:"A fallacy I heard (the words)… What kind it was… The question I could ask… One warning phrase I used myself…"}],
    proof:"A short list of fallacies you heard in real speech, and one you answered with a question."},
   read:[{book:"eps", where:"Chapter 14 “Logical Reasoning”, Section 14.4 “Logical Fallacies”", note:"Short definitions and everyday examples of eighteen fallacies."},{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.3 “Logic”", note:"What logic is, and a list of common fallacies with the warning that the line between good arguments and fallacies is not always sharp."}]
  },
  /* ===================== LESSON 4 · Critical questions ===================== */
  {id:"a1u11-l4", title:"Critical questions", minutes:60,
   hook:{q:"A guest on a radio show, introduced as “a leading expert”, says a new sleep supplement is safe for children. Which question should you ask first?", options:["Is the guest well known?","Is the guest an expert in this field?","Does the guest sound confident and well prepared?","Did the host agree?"], answer:1,
     reveal:"**Is the guest an expert in this field?** A leading expert on economics is not an expert on children’s medicine. The philosopher Douglas Walton listed six questions that test any argument from an expert, and this is one of them. This lesson shows how to ask questions like these out loud, so they test the argument without attacking the person."},
   goals:[
     "Use Walton’s six critical questions for an argument from an expert",
     "Ask fitting questions about arguments from examples, causes, results and comparisons",
     "Know who should provide the evidence for a claim",
     "Ask critical questions in a curious tone, not a hostile one"
   ],
   learn:[
    {h:"Questions that test an argument", body:[
      {lead:"Unit 2 (“Listening well”) showed how to listen critically: notice the claim, the evidence and what is missing. This lesson is about the next step: asking out loud."},
      "The Canadian philosopher Douglas Walton studied the patterns people use when they argue in everyday life. He called them [[argument-scheme|argument schemes]]. “An expert says so, so it is probably true” is one. “It happened in these cases, so it usually happens” is another.",
      "Each scheme comes with [[critical-question|critical questions]]: the questions a fair listener should ask about that kind of argument. If a question has a good answer, the argument gets stronger. If it has no answer, the argument gets weaker. It doesn’t automatically become wrong."
    ]},
    {h:"Six questions for an expert", body:[
      "An [[expert-opinion-argument|argument from expert opinion]] says: this person is an expert, they say X, so X is probably true. In his 1997 book on this argument, Walton gave six basic critical questions.",
      {table:[["Question","What it checks","Out loud"],["Expertise","How strong is this person as an expert?","“What is her background?”"],["Field","Is the person an expert in this area?","“Is he a doctor, or an economist?”"],["Opinion","What did the expert actually say?","“What were her exact words?”"],["Trustworthiness","Is the person reliable on this?","“Does he gain anything if we believe it?”"],["Consistency","Do other experts agree?","“What do other specialists say?”"],["Backup evidence","Is the opinion based on evidence?","“What is it based on?”"]]},
      "The questions don’t say “Experts are wrong.” They check whether this appeal to an expert is a good one."
    ]},
    {h:"Questions for four other patterns", body:[
      "Here are plain questions for four other common patterns, built on the same idea. Walton’s own lists are longer.",
      {table:[["Pattern","Sounds like","Ask"],["From examples","“It worked for three friends, so it works.”","“How many cases? Are they typical?”"],["From cause","“Since we changed X, Y went up.”","“Could something else explain it?”"],["From results","“If we do this, prices will fall.”","“How likely is that? What else might happen?”"],["From comparison","“It worked in the next town, so it will work here.”","“How are the two places different?”"]]},
      "One question works for nearly every pattern: **“What would change your mind?”** If the answer is “nothing”, you are no longer in an argument about evidence."
    ]},
    {h:"Find the pattern, then the questions", body:[
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="a11q" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-soft" x="60" y="8" width="220" height="44" rx="10" stroke-width="2"/><text x="170" y="35" text-anchor="middle">A claim with a reason</text><path class="d-ink" d="M170 52 L170 76" stroke-width="2" fill="none" marker-end="url(#a11q)"/><rect class="d-gold" x="60" y="78" width="220" height="44" rx="10" stroke-width="2"/><text x="170" y="105" text-anchor="middle">Which pattern is it?</text><path class="d-ink" d="M170 122 L170 144" stroke-width="2" fill="none" marker-end="url(#a11q)"/><rect class="d-panel" x="8" y="146" width="104" height="40" rx="8" stroke-width="2"/><text x="60" y="171" text-anchor="middle">Expert</text><rect class="d-panel" x="118" y="146" width="104" height="40" rx="8" stroke-width="2"/><text x="170" y="171" text-anchor="middle">Examples</text><rect class="d-panel" x="228" y="146" width="104" height="40" rx="8" stroke-width="2"/><text x="280" y="171" text-anchor="middle">Cause</text><rect class="d-panel" x="60" y="192" width="104" height="40" rx="8" stroke-width="2"/><text x="112" y="217" text-anchor="middle">Results</text><rect class="d-panel" x="176" y="192" width="104" height="40" rx="8" stroke-width="2"/><text x="228" y="217" text-anchor="middle">Comparison</text><path class="d-ink" d="M170 232 L170 252" stroke-width="2" fill="none" marker-end="url(#a11q)"/><rect class="d-sage" x="40" y="254" width="260" height="42" rx="10" stroke-width="2"/><text x="170" y="280" text-anchor="middle">Ask that pattern’s questions</text></svg>', alt:"A flow from top to bottom: a claim with a reason; which pattern is it; five boxes for expert, examples, cause, results and comparison; then ask that pattern’s questions.", cap:"First notice what kind of reason it is. The right questions follow from that."},
      "You don’t need to remember every list. Notice the kind of reason, and ask the question that fits it. For an expert, remember that Unit 10 showed how easily [[authority-principle|authority]] can be faked with titles and confident talk."
    ]},
    {h:"Who has to show it?", body:[
      "In most discussions, the person who makes a claim is expected to support it. This is the [[burden-of-proof|burden of proof]].",
      "*Communication in Practice* gives an everyday case. Your roommate says you leave dirty dishes in the sink. You answer, “Name one time I did that.” You have put the burden on them to prove it, instead of showing that it never happens. That can be fair or unfair, depending on the claim.",
      "Some people go one step further: “You can’t prove it’s false, so it must be true.” This is called an appeal to ignorance. A lack of proof against something is not proof for it.",
      {tip:"A polite way to ask for support: “That’s interesting. What makes you confident about it?”"}
    ]},
    {h:"Your turn 1: pattern and questions", body:[
      {h:"Your turn 1"},
      "For each argument, write the pattern (expert, examples, cause, results or comparison) and two critical questions you could ask.",
      {ol:["“A famous chef says cast-iron pans are the healthiest. So we should switch.”","“Since the library started opening on Sundays, more teenagers use it.”","“If we raise the club fee by $5, half the members will leave.”","“The four-day week worked at my sister’s company, so it would work here.”"]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model answers for Your turn 1.** Other good questions are possible.",
      {ol:["Expert. “Is a chef an expert on health, or on cooking?” “What is the claim based on?”","Cause. “Could something else explain it, like exams or a new program?” “Did the rise start before or after Sunday opening?”","Results. “How likely is that? Has anyone asked members?” “What happened the last time the fee went up?”","Comparison. “How is her company different from ours: size, type of work, customers?” “What does ‘worked’ mean there?”"]},
      "If you asked “What would change your mind?”, that is also a good answer for every item."
    ]},
    {h:"Curious, not hostile", body:[
      {lead:"The same question can sound like interest or like an attack."},
      "Critical questions test an argument. They don’t have to test the person. Tone, wording and timing make the difference.",
      {table:[["Hostile","Curious"],["“Where did you even get that?”","“That’s interesting. Where did you read it?”"],["“That’s not evidence.”","“What else is it based on?”"],["“You’re just guessing.”","“How sure are you, roughly?”"],["“Prove it.”","“What would help us check it?”"]]},
      {list:["**Ask one question at a time.** Five questions in a row feels like a cross-examination.","**Ask about the claim, not the motive.** “What is it based on?” not “Why are you pushing this?”","**Accept “I don’t know”.** It is an honest answer. Suggest a way to find out.","**Ask yourself first.** Before you speak, ask your own argument the same questions."]}
    ]},
    {h:"Worked example: the standing desks", body:[
      "At a team meeting, Valentina proposes buying standing desks for everyone. Hamid isn’t sure. Watch how he asks.",
      {ex:"Valentina: “We should get standing desks for the whole team. A health expert in a video said sitting is the new smoking.”\nHamid: “I like the idea of moving more. Can I ask about the video? What’s the expert’s background?”\nValentina: “I think he’s a fitness coach.”\nHamid: “OK. And did he say what it’s based on?”\nValentina: “Not really. I can look for studies.”\nHamid: “That would help. Maybe we could also try two desks for a month and see if people use them. What would make you think it isn’t worth it for everyone?”\nValentina: “If most people stopped standing after a week, I suppose.”", label:"Critical questions, asked with curiosity"},
      "Hamid asked about expertise, field and backup evidence, plus “What would change your mind?” He never said “That’s not evidence.” Valentina left with a way to check her idea, not a feeling of defeat."
    ]},
    {h:"Your turn 2: make it curious", body:[
      {h:"Your turn 2"},
      "Rewrite each hostile question so that it asks the same thing with curiosity.",
      {ol:["“Says who?”","“That’s just one example. So what?”","“You don’t actually know that, do you?”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model rewrites for Your turn 2.**",
      {ol:["“Where does that come from? I’d like to read it.”","“That’s a helpful example. Do we know if it’s typical?”","“How sure are you, roughly? Is there a way we could check?”"]},
      "Each rewrite asks the same critical question: who said it, how many cases, how sure. Only the tone changed."
    ]},
    {h:"Your turn 3: ask out loud", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u11-l4-s1", t:"Your turn 3: three critical questions", prompt:"Answer your neighbor on the card in about 45 seconds. Start with something you can agree with, then ask three critical questions, one at a time and in a curious tone: one about the expert, one about another explanation, and “What would change your mind?” or a question like it.", seconds:45, textLabel:"Your card", text:"**Your neighbor says:** “We should stop using the building’s shared laundry room and all buy our own machines. A man on a home-improvement show said shared machines are full of bacteria. And since we started sharing, my son has had more colds.”\n\n**Your task (about 45 seconds):** agree with something first. Then ask three questions, one at a time: one about the expert, one about another possible explanation, and “What would change your mind?” (or similar). Keep the tone curious.", rubric:["I started with something I could agree with","I asked about the expert’s field or what the claim is based on","I asked whether something else could explain the colds","I asked what would change their mind, or a question like it","My questions sounded curious, not hostile, and came one at a time","The answer took about 45 seconds"], model:"I can see why you’d worry about bacteria, especially with your son. Can I ask about the show?"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“I can see why you’d worry about bacteria, especially with your son sick so often. Can I ask about the show? Was the man a doctor or scientist, or more of a home-improvement expert? … And the colds: could something else explain them? It’s been winter, and kids pass colds around at school. … I’m not against looking into it. What would make you feel the shared room is clean enough? If it’s cleaning, maybe we could ask the building to clean the machines every week.”", label:"Model answer (about 45 seconds; the dots are pauses for an answer)"},
      "Your words will be different. Listen to your take for tone: would you feel attacked if someone asked you these questions this way?"
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Asking five questions in a row","One at a time, with time to answer"],["Treating every expert as suspect","Check field, evidence and agreement among experts"],["Asking about motives","Ask about the claim and its support"],["Deciding an argument is wrong because one question has no answer","It is weaker, not necessarily wrong"],["Never asking your own argument the questions","Test your own reasons first"]]}
    ]},
    {h:"Key words", body:[
      {terms:["argument-scheme","critical-question","expert-opinion-argument","burden-of-proof"]}
    ]}
   ],
   try:[
    {id:"a1u11-l4-x1", after:1, type:"match", q:"Match each of Walton’s questions for an expert with what it checks.", pairs:[
      ["Field","Is the person an expert in this area?","An expert in one field may not be one in another."],
      ["Consistency","Do other experts agree?","One expert against many is a warning sign."],
      ["Backup evidence","Is the opinion based on evidence?","Expertise should rest on something checkable."],
      ["Trustworthiness","Is the person reliable on this?","For example, do they gain something if we believe them?"]]},
    {id:"a1u11-l4-x2", after:1, type:"mcq", q:"A famous soccer player says a brand of insurance is the best value. Which critical question matters most?", options:[
      {t:"Is he good at soccer?", why:"His skill at soccer is not in question."},
      {t:"Is he an expert on insurance, and does he gain if we believe him?", ok:true, why:"It checks field and trustworthiness: he may be paid to say it, and he is not an insurance expert."},
      {t:"Is he famous in other countries too?", why:"Fame is not expertise."},
      {t:"Did he say it on television?", why:"Where it was said matters less than who said it and why."}]},
    {id:"a1u11-l4-x3", after:2, type:"match", q:"Match each argument with the question that fits its pattern.", pairs:[
      ["“Three of my friends lost weight on this diet.”","How many cases? Are they typical?","Arguments from examples need enough typical cases."],
      ["“Since the new road opened, the stores have lost customers.”","Could something else explain it?","Arguments from cause need other causes ruled out."],
      ["“If we open late, we’ll attract more students.”","How likely is that? What else might happen?","Arguments from results need likely results."],
      ["“The bike-share program worked in a city twice our size.”","How are the two places different?","Comparisons need relevant similarities."]]},
    {id:"a1u11-l4-x4", after:2, type:"mcq", q:"Someone answers “What would change your mind?” with “Nothing could.” What does that tell you?", options:[
      {t:"They have the strongest possible argument", why:"An answer of “nothing” says nothing about the strength of the argument."},
      {t:"The discussion is no longer about evidence", ok:true, why:"If no evidence could matter, more evidence won’t help. It may be time to discuss values, or to stop."},
      {t:"They must be lying about their view", why:"They may hold the view sincerely."},
      {t:"You should repeat your best point louder and faster until they listen", why:"That doesn’t help, and it may start a quarrel."}]},
    {id:"a1u11-l4-x5", after:4, type:"mcq", q:"“Nobody has ever proved that this herbal tea doesn’t help memory, so it must help.” What is wrong?", options:[
      {t:"Nothing: it hasn’t been disproved", why:"A lack of proof against is not proof for."},
      {t:"It treats a lack of disproof as proof", ok:true, why:"This is an appeal to ignorance. The person who claims the tea helps should support it."},
      {t:"Herbal tea is always useless, so the claim must be false", why:"That is a different claim, and nobody has shown it."},
      {t:"It uses an expert badly", why:"No expert is mentioned."}]},
    {id:"a1u11-l4-x6", after:7, type:"sort", q:"Does each question sound curious or hostile?", buckets:["Curious","Hostile"], items:[
      {t:"“That’s interesting. Where did you read it?”", b:0, why:"It asks for the source with interest."},
      {t:"“Says who?”", b:1, why:"It is short and challenging, so it sounds like an attack."},
      {t:"“How sure are you, roughly?”", b:0, why:"It invites an honest answer about certainty."},
      {t:"“Why are you even pushing this?”", b:1, why:"It questions the motive, not the claim."},
      {t:"“What would help us check it?”", b:0, why:"It offers a shared next step."}]},
    {id:"a1u11-l4-x7", after:8, type:"mcq", q:"In the standing desk example, which question did Hamid ask that works for nearly any argument?", options:[
      {t:"“What’s the expert’s background?”", why:"That one fits arguments from experts."},
      {t:"“What would make you think it isn’t worth it?”", ok:true, why:"It is a version of “What would change your mind?”, which fits nearly every pattern."},
      {t:"“Did he say what it’s based on?”", why:"It is a good question, but it is about backup evidence for this expert."},
      {t:"“Can I ask about the video that you watched before the meeting?”", why:"It opens the topic; it doesn’t test the argument by itself."}]},
    {id:"a1u11-l4-x8", after:8, type:"mcq", q:"Your colleague can’t answer one of your critical questions. What is the fairest conclusion?", options:[
      {t:"The argument is now weaker, and it may be worth finding out more", ok:true, why:"An unanswered question weakens an argument; it doesn’t prove it wrong."},
      {t:"The argument is wrong", why:"Unanswered is not the same as false."},
      {t:"You have won the discussion, so you can move straight on to your idea", why:"Discussions aren’t won by one unanswered question."},
      {t:"You should not have asked", why:"Asking was fair, if it was asked with curiosity."}]}
   ],
   apply:{intro:"Ask one critical question out loud this week, in a meeting, a class, a store or a family conversation. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"One curious critical question", how:[
       "Notice an argument someone makes. What pattern is it: expert, examples, cause, results or comparison?",
       "Choose one question that fits the pattern.",
       "Ask it out loud, in a curious tone, and listen to the answer.",
       "Afterward, note what happened. Did the argument get stronger or weaker? Don’t write names or private details."],
      write:"The argument (a short label)… The pattern… The question I asked… The answer… Stronger or weaker?"}],
    proof:"One real argument you tested with a critical question, asked with curiosity."},
   read:[{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.3 “Logic”", note:"Includes the appeal to ignorance and the burden of proof, with the dirty-dishes example."}]
  },
  /* ===================== LESSON 5 · Disagreeing politely and firmly ===================== */
  {id:"a1u11-l5", title:"Disagreeing politely and firmly", minutes:65,
   hook:{q:"In a meeting, a colleague says, “That’s an interesting idea. Perhaps we could also look at other options.” What does she mean?", options:["She agrees and wants to start at once","She probably has doubts","She hasn’t heard the idea","She is changing the subject"], answer:1,
     reveal:"**She probably has doubts, but you can’t tell how strong they are from the words alone.** In some groups, this is a mild comment. In others, it is a clear “no”. People and workplaces differ a lot in how openly they disagree. This lesson shows how to disagree so that people hear both your respect and your view, and how to adjust without falling back on stereotypes."},
   goals:[
     "Disagree in a way that is both polite and clear",
     "Choose words from softer to stronger to fit the situation",
     "Adjust how you disagree in different groups and cultures, without stereotypes",
     "Stay firm when someone pushes back without a new reason"
   ],
   learn:[
    {h:"Polite and firm are not opposites", body:[
      {lead:"Polite is about how you say it. Firm is about whether your view is still clear at the end."},
      "Many people think they must choose: be polite and hide their view, or be clear and sound rude. You can do both. Soften the delivery, and keep the content clear.",
      {table:[["Too soft","Polite and firm","Too hard"],["“Oh, sure, whatever you think is best…”","“I see why you like it. I see it differently, because the cost doubles in winter.”","“That’s a terrible idea.”"],["The view disappears","The view is clear, and so is the respect","The respect disappears"]]}
    ]},
    {h:"Four parts of a good disagreement", body:[
      {ol:["**Show you heard.** Say back the other view, or agree with the part you can: “You’re right that the old system is slow.” This is [[partial-agreement|partial agreement]].","**Signal the disagreement clearly.** “I see it differently.” “I’m not sure I agree.” Don’t hide it in a long story.","**Give your reason.** One reason, with the warrant if it helps (lesson 2).","**Invite a reply.** “What am I missing?” “How do you see that part?”"]},
      {ex:"“You’re right that the old booking system is slow. I see the new one differently, though. It charges per booking, so in our busy months it would cost about twice as much. Have I got the pricing right?”", label:"All four parts, in about 20 seconds"},
      "Unit 7 (“Difficult conversations”) covered [[i-statement|“I” statements]] for personal conflicts. Here the focus is on ideas: you disagree with a plan or a claim, not with a person’s behavior."
    ]},
    {h:"From softer to stronger", body:[
      "English has many ways to signal disagreement. They go from very soft to very strong. Choose the strength that fits the topic, the people and how much it matters.",
      {fig:'<svg viewBox="0 0 340 280"><defs><marker id="a11s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><path class="d-ink" d="M22 262 L22 22" stroke-width="2" fill="none" marker-end="url(#a11s)"/><text class="s" x="34" y="18">stronger</text><text class="s" x="34" y="274">softer</text><rect class="d-rose" x="44" y="28" width="288" height="36" rx="8" stroke-width="2"/><text x="188" y="51" text-anchor="middle">“I strongly disagree.”</text><rect class="d-gold" x="44" y="72" width="288" height="36" rx="8" stroke-width="2"/><text x="188" y="95" text-anchor="middle">“I disagree, because…”</text><rect class="d-soft" x="44" y="116" width="288" height="36" rx="8" stroke-width="2"/><text x="188" y="139" text-anchor="middle">“I see it differently.”</text><rect class="d-sage" x="44" y="160" width="288" height="36" rx="8" stroke-width="2"/><text x="188" y="183" text-anchor="middle">“I’m not sure that’s right.”</text><rect class="d-panel" x="44" y="204" width="288" height="36" rx="8" stroke-width="2"/><text x="188" y="227" text-anchor="middle">“I wonder if we could…”</text></svg>', alt:"A vertical scale from softer at the bottom to stronger at the top: I wonder if we could; I’m not sure that’s right; I see it differently; I disagree, because; I strongly disagree.", cap:"Each step up is clearer and stronger. The middle steps fit most everyday disagreements."},
      "Softening words like “perhaps”, “a bit” and “I wonder” are called [[softening]]. They make a disagreement easier to hear. Too many of them can hide it completely."
    ]},
    {h:"Your turn 1: too soft, too hard", body:[
      {h:"Your turn 1"},
      "In your notes, mark each line **S** (too soft: the view disappears), **H** (too hard: the respect disappears) or **PF** (polite and firm). Then rewrite one S line and one H line as polite and firm.",
      {ol:["“Um, I don’t know, maybe, it’s probably fine, sorry.”","“That makes no sense at all.”","“I see why the early start appeals. I’m not sure it works for parents, though, because the school opens at eight. Could we try both times?”","“Obviously that won’t work.”","“Whatever you all think. I’m easy.”"]},
      "Answers and models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** 1: S. 2: H. 3: PF. 4: H. 5: S (if you really have a view).",
      {ex:"Line 1 rewritten: “I’m not sure it’s fine. The room only holds twenty, and thirty have signed up. Could we look for a bigger one?”\nLine 2 rewritten: “I’m having trouble following the logic. If we cut the price, how do we cover the extra delivery cost?”", label:"Model rewrites"},
      "Notice that both rewrites keep a clear view and add a reason and a question."
    ]},
    {h:"Disagreeing across cultures", body:[
      {lead:"Groups differ a lot in how openly people disagree."},
      "The business researcher Erin Meyer, in her book *The Culture Map* (2014), places cultures on a [[confrontation-scale|scale]] from more open to confrontation to more careful to avoid it. In some groups, open disagreement in a meeting is normal and even a sign of interest. In others, it can damage relationships, especially with someone more senior.",
      "Meyer stresses that positions are relative. The same group can seem very direct to one visitor and quite indirect to another, depending on what each visitor is used to.",
      "In an INSEAD article, her advice for mixed groups includes:",
      {list:["**Separate the idea from the person.** In some groups, people can attack an idea and stay friends. Make that clear: “I like working with you, and I disagree with this plan.” This is [[idea-person-separation]].","**Prepare before the meeting.** Where open disagreement is uncomfortable, talk to people one to one first, or ask for written comments.","**Adjust strong words.** “Totally” and “absolutely” can sound much stronger to some listeners than you mean. “Partly” or “in some ways” may fit better.","**Explain your intent.** If you are playing [[devils-advocate|devil’s advocate]], say so: “Let me argue the other side for a minute, to test it.”"]}
    ]},
    {h:"Without stereotypes", body:[
      "Knowing that groups differ is useful. Assuming that every person from a place will behave one way is not.",
      "In *Communication in Practice*, Jeremy Rose describes a 1983 study by Indrei Ratiu of managers who worked well internationally. These managers did use ideas about cultures, but “self-consciously and tentatively”. One described himself as “forever testing”. Rose’s advice: treat a cultural pattern as a first guess, and drop it as soon as the person in front of you shows something different.",
      {list:["**Watch first.** How do people in this group disagree with each other? With the leader?","**Ask.** “How do people here usually raise concerns?” is a normal question in a new team.","**Remember other differences.** Age, role, field, personality and the topic often matter as much as where someone grew up.","**Explain yourself.** “I tend to say what I think quite directly. Please tell me if it comes across too strongly.”"]},
      "Unit 6 (“Conversation”) and Unit 8 of the World Englishes track (“English as a shared language”) cover more about adjusting to other speakers."
    ]},
    {h:"Staying firm", body:[
      {lead:"Polite doesn’t mean giving up when someone pushes."},
      "Sometimes the other person repeats their view more loudly, or with more pressure, but with no new reason. Then you don’t have to change your view.",
      {list:["**Acknowledge, then repeat:** “I hear you. I still think the cost is too high, for the reason I gave.”","**Ask for the new reason:** “Is there something I haven’t considered? I’m open to it.”","**Don’t apologize for having a view:** “Sorry, sorry, it’s just me” makes it easy to ignore you.","**Disagree with seniors carefully, not silently:** ask if you can raise a concern, bring facts, and offer to talk after the meeting."]},
      "Firm is not the same as stubborn. If someone gives a new, good reason, changing your mind is a strength. Lesson 10 is about doing that well."
    ]},
    {h:"Worked example: Nomvula and the deadline", body:[
      "Nomvula is a project coordinator. Her manager, Mr. Larsen, wants to move a product launch two weeks earlier. Nomvula thinks the testing won’t be finished.",
      {ex:"Too soft: “Oh… OK. I mean, it might be a bit tight, but I’m sure it’ll be fine. Sorry.”\n\nToo hard: “That’s impossible. You obviously don’t know how long testing takes.”", label:"Two versions that don’t work"},
      {ex:"“I can see why an earlier launch is attractive, with the trade show that week. I’m worried about the testing, though. We have three weeks of tests left, and moving the date would leave one. If we launch with untested features, support calls could go up. Could we launch the tested parts early and the rest on the original date?”", label:"Polite and firm"},
      "She acknowledges his reason, states her concern clearly, gives a fact and a likely result, and offers another option. She doesn’t say “impossible” and she doesn’t say sorry."
    ]},
    {h:"Your turn 2: write it two ways", body:[
      {h:"Your turn 2"},
      "Your volunteer group wants to move all its communication to a new chat app. You think some older members won’t use it.",
      {ol:["Write a polite and firm disagreement to say in the meeting, using the four parts.","Now imagine the group avoids open disagreement in meetings. Write how you would raise the same concern in a different way."]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. In the meeting: “I agree the email list is messy. I’m not sure about moving everything to the app, though. At least five of our regular volunteers don’t use smartphones, so they’d stop hearing about shifts. Could we keep a short weekly email for them as well?”\n\n2. Another way: send the organizer a short message before the meeting: “I like the idea of the app. One thing I wondered about: five of our regulars don’t use smartphones. Could we discuss how to keep them informed?” Or, in the meeting, ask a question instead of stating a view: “How would members without smartphones hear about shifts?”", label:"Model answers"},
      "Both versions are firm: the concern is clear. The second only changes when and how it is raised."
    ]},
    {h:"Your turn 3: disagree out loud", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u11-l5-s1", t:"Your turn 3: polite and firm", prompt:"Disagree with the proposal on the card in about 45 seconds. Show you heard the other view, signal the disagreement clearly with a middle-strength phrase, give one reason with a fact from the card, and invite a reply. Then the organizer pushes back with no new reason: answer in one or two sentences, staying polite and firm.", seconds:45, textLabel:"Your card", text:"**The proposal:** the organizer of your neighborhood festival wants to stop selling food from local families’ stalls and hire one catering company instead, because “it’s simpler”.\n\n**Facts:** last year, 12 family stalls sold food. They raised about $2,000 for the festival fund. The caterer would charge $1,500. Some visitors say the family stalls are the best part.\n\n**Then the organizer says:** “Look, I’ve decided. It’s simpler.”\n\n**Your task (about 45 seconds):** show that you heard the other view, signal your disagreement clearly, give one reason with a fact, and invite a reply. Then answer the push-back, politely and firmly.", rubric:["I showed I heard the reason for the proposal","I signaled my disagreement clearly, not too softly and not too hard","I gave one reason with a fact from the card","I invited a reply","When pushed, I stayed polite and kept my view, without apologizing for it","The whole answer took about 45 seconds"], model:"I understand wanting it simpler; the festival is a lot of work. I see this one differently, though."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“I understand wanting it simpler; the festival is a lot of work. I see this one differently, though. Last year the family stalls raised about two thousand dollars for the fund, and the caterer would cost us fifteen hundred. That’s a big change for the budget. How do you see that part?\n\n(The organizer: ‘Look, I’ve decided. It’s simpler.’)\n\nI hear you, and I know it’s your call. I still think we’d lose money and something people love. Could we at least ask the families before it’s final?”", label:"Model answer (about 45 seconds)"},
      "Your words will be different. Listen to the second part especially: did your voice stay calm? Did your view stay clear?"
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Hiding the disagreement in a long story","Signal it clearly in one sentence"],["Apologizing for having a view","State it calmly, with a reason"],["Using one style everywhere","Watch, ask, and adjust when and how you raise it"],["Treating a cultural pattern as a rule for every person","Use it as a first guess, then watch this person"],["Giving in to pressure without a new reason","Acknowledge, then repeat your reason"]]}
    ]},
    {h:"Key words", body:[
      {terms:["partial-agreement","confrontation-scale","idea-person-separation","devils-advocate","softening"]}
    ]}
   ],
   try:[
    {id:"a1u11-l5-x1", after:0, type:"sort", q:"Is each reply too soft, too hard, or polite and firm?", buckets:["Too soft","Polite and firm","Too hard"], items:[
      {t:"“Sure, whatever you think.”", b:0, why:"If you have a view, it disappears."},
      {t:"“I see why you like it. I see it differently, because it doubles the cost.”", b:1, why:"It shows respect and a clear view, with a reason."},
      {t:"“That’s the worst idea I’ve heard all year.”", b:2, why:"The respect disappears."},
      {t:"“I’m not sure that works for the night shift. Could we check with them?”", b:1, why:"It states a clear concern softly, with a next step."},
      {t:"“Sorry, sorry, it’s probably just me being silly.”", b:0, why:"The apology hides the view."}]},
    {id:"a1u11-l5-x2", after:1, type:"order", q:"Put the four parts of a good disagreement in order.", items:[
      {t:"Show you heard the other view", why:"People listen better once they feel heard."},
      {t:"Signal the disagreement clearly", why:"Then say that you see it differently."},
      {t:"Give your reason", why:"The reason is what can be discussed."},
      {t:"Invite a reply", why:"It keeps the talk two-sided."}]},
    {id:"a1u11-l5-x3", after:2, type:"mcq", q:"Which phrase is in the middle of the scale: clear, but not very strong?", options:[
      {t:"“I strongly disagree.”", why:"This is at the strong end."},
      {t:"“I see it differently.”", ok:true, why:"It is clear that you disagree, without sounding harsh."},
      {t:"“I wonder if, perhaps, maybe, we could possibly think about it.”", why:"It has so much softening that the disagreement may disappear."},
      {t:"“That’s wrong.”", why:"It is strong and blunt, with no softening."}]},
    {id:"a1u11-l5-x4", after:5, type:"mcq", q:"According to Erin Meyer, what is true about how directly groups disagree?", options:[
      {t:"Every country has one fixed style that all its people follow", why:"Meyer describes tendencies, and she stresses that positions are relative."},
      {t:"Positions are relative: a group can seem direct to one visitor and indirect to another", ok:true, why:"It depends on what each visitor is used to."},
      {t:"Open disagreement is rude everywhere", why:"In some groups it is normal and even a sign of interest."},
      {t:"Disagreement style only depends on a person’s personality, and culture plays no part in it", why:"Meyer describes real differences between groups, alongside individual ones."}]},
    {id:"a1u11-l5-x5", after:6, type:"mcq", q:"You join a new team from another country. How should you use what you have read about disagreement in that country?", options:[
      {t:"As a rule: everyone there will behave that way", why:"That is a stereotype, and it will often be wrong."},
      {t:"As a first guess that you keep testing", ok:true, why:"Ratiu’s best international managers used ideas about cultures in this careful way. One said he was “forever testing”."},
      {t:"Not at all: culture never makes a difference to how people disagree", why:"Groups do differ; the question is how to use that knowledge."},
      {t:"As a reason to avoid disagreeing with anyone on the team at all", why:"Silence isn’t the answer; adjusting how and when you raise things is."}]},
    {id:"a1u11-l5-x6", after:6, type:"mcq", q:"In a mixed group, you want to argue against an idea you actually like, to test it. What should you do?", options:[
      {t:"Just argue hard against it and see what happens", why:"People may think you really oppose it, or that you are attacking them."},
      {t:"Say first that you are playing devil’s advocate", ok:true, why:"Explaining your intent helps people hear the challenge as a test, not an attack."},
      {t:"Say nothing, to keep the peace", why:"Then the idea goes untested."},
      {t:"Argue against it later, privately, with each person one at a time", why:"It may help in some groups, but it doesn’t test the idea together."}]},
    {id:"a1u11-l5-x7", after:7, type:"mcq", q:"A colleague repeats, more loudly, “We just need to do it my way,” with no new reason. What is a polite and firm reply?", options:[
      {t:"“OK, sorry, you’re right.”", why:"No new reason was given, so there is no reason to give up your view."},
      {t:"“I hear you. I still think it’s too risky. Have I missed something?”", ok:true, why:"It acknowledges the other view, repeats yours calmly, and stays open to a real new reason."},
      {t:"“Shouting doesn’t make you right.”", why:"True, perhaps, but it turns the talk to the person."},
      {t:"Say nothing now, then quietly do it your own way later", why:"That avoids the disagreement instead of handling it."}]},
    {id:"a1u11-l5-x8", after:8, type:"spot", q:"Tap the parts of Nomvula’s polite and firm version that do these jobs: acknowledge, give a fact, offer another option.", ask:"does one of those jobs", parts:[
      {t:"“I can see why an earlier launch is attractive.", flag:true, why:"She acknowledges his reason."},
      " ",{t:"I’m worried about the testing, though.", flag:false, why:"This signals her concern clearly. It isn’t one of the three jobs asked for here."},
      " ",{t:"We have three weeks of tests left, and moving the date would leave one.", flag:true, why:"This is a fact that supports her concern."},
      " ",{t:"If we launch with untested features, support calls could go up.", flag:false, why:"This is a likely result. It is useful, but it isn’t one of the three jobs."},
      " ",{t:"Could we launch the tested parts early and the rest on the original date?”", flag:true, why:"She offers another option."}]}
   ],
   apply:{intro:"Disagree once this week, politely and firmly, about something small: a plan, a time, a choice. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"One polite, firm disagreement", how:[
       "Choose a small disagreement where your view matters a little.",
       "Before you speak, notice how people in this group usually disagree.",
       "Use the four parts: heard, clear signal, reason, invite.",
       "If someone pushes back with no new reason, acknowledge and repeat. Afterward, make a note. Don’t write names or private details."],
      write:"The situation (short label)… How this group usually disagrees… What I said… How it was received… What I’d adjust next time…"}],
    proof:"One real disagreement in which your respect and your view were both clear."},
   read:[{book:"commprac", where:"Chapter 15 “Intercultural Communication”, Sections 15.3 “How To Use Stereotypes” and 15.4 “Differences in Language: Directness vs. Indirectness”", note:"Why cultural patterns are a first guess, not a rule, and how direct and indirect styles differ."}]
  },
  /* ===================== LESSON 6 · Joining a discussion ===================== */
  {id:"a1u11-l6", title:"Joining a discussion", minutes:55,
   hook:{q:"One afternoon, a family drives to another town for dinner: a round trip of about 170 kilometers (106 miles). Back home, they find out that none of them wanted to go. Why did they go?", options:["One person insisted, and the others gave in","Each thought the others wanted to go","They had already booked and paid for the meal","They wanted to see the town"], answer:1,
     reveal:"**Each thought the others wanted to go.** The management professor Jerry Harvey told this story about himself, his wife and her parents, and called it the **Abilene paradox**, after the town they drove to. A group can agree to something nobody wants, because everyone stays quiet. In a discussion, your silence is usually heard as agreement. This lesson shows how to join in: when to come in, what kinds of contribution help, and how to keep it short."},
   goals:[
     "Explain why silence in a discussion is often taken as agreement",
     "Use five discussion moves: build, disagree, ask, connect and summarize",
     "Come in at a good moment, link your point to the last one, and hand the turn back",
     "Adjust if you tend to speak too little or too much"
   ],
   learn:[
    {h:"Why join in", body:[
      {lead:"A discussion is a group trying to think together. It works only if the thoughts are said out loud."},
      "In *Communication in Practice*, Jeremy Rose uses Jerry Harvey’s story to show how groups go wrong. Everyone assumes they know what the others want, and nobody says what they want. The group then acts on an agreement that doesn’t exist.",
      "That is why joining in matters, even when you aren’t sure. A doubt, a question or a fact you have can change what the group decides.",
      "This lesson is about discussions of ideas and decisions: a team meeting, a class, a book club, a community group. Academic Language, Unit 4 (“Listening and speaking for study”), covers seminars, and Unit 6 (“Conversation”) covers joining a social group conversation."
    ]},
    {h:"Five discussion moves", body:[
      "Most useful contributions are one of five [[discussion-move|discussion moves]].",
      {table:[["Move","What it does","Sounds like"],["Build","Agrees and adds something new","“Building on what Ana said, …”"],["Disagree","Gives a different view, with a reason","“I see that part differently, because…”"],["Ask","Clarifies or tests a point","“When you say ‘cheaper’, do you mean per month?”"],["Connect","Links two points that were made","“That fits with Ravi’s point about time.”"],["Summarize","Pulls the talk together","“So far we have two options: …”"]]},
      "[[building-on|Building on]] is the most common, and often the most useful. “I agree” on its own adds nothing new. “I agree, and the same thing happened at the other branch” moves the discussion forward."
    ]},
    {h:"Getting in", body:[
      "Coming in well has five small steps.",
      {fig:'<svg viewBox="0 0 340 286"><defs><marker id="a11j" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-soft" x="40" y="6" width="260" height="44" rx="10" stroke-width="2"/><text x="170" y="33" text-anchor="middle">1 Listen for a pause</text><path class="d-ink" d="M170 50 L170 62" stroke-width="2" fill="none" marker-end="url(#a11j)"/><rect class="d-gold" x="40" y="64" width="260" height="44" rx="10" stroke-width="2"/><text x="170" y="91" text-anchor="middle">2 Signal: “Can I add…?”</text><path class="d-ink" d="M170 108 L170 120" stroke-width="2" fill="none" marker-end="url(#a11j)"/><rect class="d-sage" x="40" y="122" width="260" height="44" rx="10" stroke-width="2"/><text x="170" y="149" text-anchor="middle">3 Link to the last point</text><path class="d-ink" d="M170 166 L170 178" stroke-width="2" fill="none" marker-end="url(#a11j)"/><rect class="d-rose" x="40" y="180" width="260" height="44" rx="10" stroke-width="2"/><text x="170" y="207" text-anchor="middle">4 One point, one reason</text><path class="d-ink" d="M170 224 L170 236" stroke-width="2" fill="none" marker-end="url(#a11j)"/><rect class="d-panel" x="40" y="238" width="260" height="44" rx="10" stroke-width="2"/><text x="170" y="265" text-anchor="middle">5 Hand the turn back</text></svg>', alt:"Five steps from top to bottom: listen for a pause; signal, can I add; link to the last point; one point, one reason; hand the turn back.", cap:"Getting in, making a point and getting out. The whole contribution often takes 20 to 40 seconds."},
      {list:["**Listen for a pause.** The end of a sentence or a point is a [[transition-point|transition point]]: a natural place to come in.","**Signal.** “Can I add something?” or a small hand gesture. Online, use the raise-hand button or say your name.","**Link.** Connect to what was just said, so people can follow: “On the cost question…”","**One point, one reason.** Then stop. A second point can wait.","**Hand back.** “What do others think?” or just a falling voice and a pause."]}
    ]},
    {h:"Your turn 1: label the moves", body:[
      {h:"Your turn 1"},
      "A community garden group is discussing whether to buy a shared tool shed. In your notes, label each line **B** (build), **D** (disagree), **A** (ask), **C** (connect) or **S** (summarize).",
      {ol:["Haruto: “When you say a big shed, how big do you mean?”","Precious: “I agree we need one, and the hardware store gives a discount to community groups.”","Javier: “I’m not sure we need a new one. The old shed just needs a new lock.”","Ines: “That fits with what Precious said: if there’s a discount, a new lock and repairs might be cheap too.”","Haruto: “So we have two options: repair the old shed or buy a new one with the discount.”"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:["A: Haruto asks what “big” means.","B: Precious agrees and adds the discount.","D: Javier gives a different view, with a reason.","C: Ines links Javier’s repair idea with Precious’s discount.","S: Haruto pulls the options together."]},
      "A good discussion uses all five. If yours has only building and agreeing, nobody is testing the ideas. If it has only disagreeing, nobody is building anything."
    ]},
    {h:"If you tend to stay quiet", body:[
      "Many people find it hard to come in, especially in a second language, a new group or a fast discussion. Some things that help:",
      {list:["**Prepare one point before you arrive.** Write it as a short note.","**Speak early.** It is often easier before the discussion speeds up and positions harden.","**Start with a question.** It is a low-risk way in, and a good question is a real contribution.","**Use a short signal.** “Can I come in here?” is enough. You don’t need to wait for a perfect gap.","**If you are cut off,** say calmly: “Sorry, can I just finish this point?”"]},
      {tip:"A short, clear contribution in simple English is better than a perfect one that you never say."}
    ]},
    {h:"If you tend to speak a lot", body:[
      "Some people find it easy to speak, and may speak far more than others without noticing.",
      {list:["**Count your turns.** If you have spoken three times and someone else hasn’t spoken at all, wait.","**Ask before adding.** “Can I add one thing, or should we hear from others first?”","**Make room.** “Freya, you mentioned this earlier. What do you think?”","**Let a pause be a pause.** Silence after a question is often someone thinking."]},
      "Unit 6 (“Conversation”) covered interruptions and overlaps in social talk. In a discussion with a decision at the end, balance matters even more, because ideas that are never said can’t be weighed."
    ]},
    {h:"Worked example: the class trip", body:[
      "A parents’ committee is choosing a class trip: a science museum or a farm. Wei Ling hasn’t spoken yet.",
      {ex:"Ryan: “…so the museum is closer, and the kids will love the space room.”\n(pause)\nWei Ling: “Can I add something? On the distance question: the farm is farther, but the farm sends its own bus, so the cost is about the same. Has anyone checked the museum’s group prices? … What do others think?”", label:"Wei Ling comes in"},
      "Wei Ling waited for a pause, signaled, linked to the last point (“On the distance question”), made one point with a fact, asked one question and handed back. It took about 20 seconds."
    ]},
    {h:"Online discussions", body:[
      "On calls, getting in is harder: you can’t see small signals, and short delays make people start at the same moment. Unit 2 (“Listening well”) called this [[talk-over]].",
      {list:["Use the raise-hand button, or type “I’d like to add something” in the chat.","Start with your name in a large group: “It’s Diego here. Building on that…”","Keep contributions shorter than in person. Pause a little longer before you start.","If two people start together, offer: “Go ahead, I’ll come after you.”"]}
    ]},
    {h:"Your turn 2: write three contributions", body:[
      {h:"Your turn 2"},
      "A team is discussing whether to move its monthly social event from Friday evening to a Wednesday lunchtime. So far, Kalani has said: “Friday evenings are relaxed, and people can stay as long as they want.”",
      "Write three short contributions you could make: one **build**, one **disagree** and one **ask**. Link each one to what Kalani said.",
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Build: “Building on that, Friday also means nobody has to rush back to their desk.”\nDisagree: “I see the Friday point. But parents with young children often can’t stay in the evening, so a lunchtime would include more people.”\nAsk: “Kalani, do you know how many people came to the last Friday event?”", label:"Model contributions"},
      "Each one links to Kalani (“building on that”, “the Friday point”, using her name) and makes one point. Yours will be different."
    ]},
    {h:"Your turn 3: come in", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u11-l6-s1", t:"Your turn 3: join the discussion", prompt:"Join the discussion on the card in about 30 seconds. Signal that you want to come in, link to the last point, make one point with one reason, and hand the turn back.", seconds:30, textLabel:"Your card", text:"**The discussion:** a language school is deciding whether evening classes should move online for the winter.\n\n**Akua:** “Online would save people the trip in the cold and dark.”\n\n**Stefan:** “But speaking practice is much harder on a screen.”\n\n**Noor:** “We could ask the students what they prefer.”\n\n(pause)\n\n**Your task (about 30 seconds):** signal that you want to come in, and link to Noor’s point (or another one). Make one point with one reason, then hand the turn back.", rubric:["I signaled before coming in","I linked my point to what someone had just said","I made one point with one reason","I handed the turn back","I kept it to about 30 seconds"], model:"Can I add something? Building on Noor’s idea, we could ask the students and also offer a mix."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Can I add something? Building on Noor’s idea of asking the students: we could also offer a mix. Speaking classes could stay in the building, as Stefan said, and grammar and reading could go online. That way people only make the trip once a week, and Noor’s survey could ask about that too. What do the rest of you think?”", label:"Model answer (about 30 seconds)"},
      "Your point will be different. Check the shape: signal, link, one point with a reason, hand back."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Staying silent and agreeing later in private","Say a doubt or a question during the discussion"],["Waiting for a perfect gap","Use a short signal at a transition point"],["Making three points at once","One point, one reason, then stop"],["Starting a new topic without a link","Link to what was just said"],["Saying “I agree” and nothing else","Build: agree, then add something new"]]}
    ]},
    {h:"Key words", body:[
      {terms:["discussion-move","building-on","transition-point","talk-over"]}
    ]}
   ],
   try:[
    {id:"a1u11-l6-x1", after:0, type:"mcq", q:"What is the main lesson of the Abilene paradox for someone in a discussion?", options:[
      {t:"Never travel with your family on a hot day", why:"The story is about how groups decide, not about travel."},
      {t:"Silence is often taken as agreement, so say your doubts", ok:true, why:"The family went because nobody said what they really wanted."},
      {t:"The leader should always decide alone, without asking", why:"The problem was silence, not asking."},
      {t:"Agreement is always a bad sign in a group, so be suspicious of it", why:"Real agreement is fine. The problem is agreement that nobody actually holds."}]},
    {id:"a1u11-l6-x2", after:1, type:"match", q:"Match each contribution with its move.", pairs:[
      ["“I agree, and the same happened at the other branch.”","Build","It agrees and adds something new."],
      ["“When you say ‘soon’, do you mean this month?”","Ask","It clarifies a point."],
      ["“That fits with Mei’s point about parking.”","Connect","It links two points."],
      ["“So far we have three options.”","Summarize","It pulls the talk together."],
      ["“I see that differently, because the bus stops at six.”","Disagree","It gives a different view, with a reason."]]},
    {id:"a1u11-l6-x3", after:2, type:"order", q:"Put the steps for coming into a discussion in order.", items:[
      {t:"Listen for a pause", why:"A transition point is the natural place to come in."},
      {t:"Signal that you want to speak", why:"For example: “Can I add something?”"},
      {t:"Link to the last point", why:"This lets others follow your point."},
      {t:"Make one point with one reason", why:"This is the heart of the contribution."},
      {t:"Hand the turn back", why:"It keeps the discussion open."}]},
    {id:"a1u11-l6-x4", after:2, type:"mcq", q:"Which opening links best to the discussion?", options:[
      {t:"“So, totally different topic, but…”", why:"It may be needed sometimes, but it doesn’t link."},
      {t:"“On Kemal’s point about the cost, …”", ok:true, why:"It names the last point, so listeners can follow."},
      {t:"“Anyway, I’ve been thinking about lots of different things this week, and…”", why:"It doesn’t connect to anything said."},
      {t:"“Um.”", why:"It is a sound, not a link to anything said."}]},
    {id:"a1u11-l6-x5", after:6, type:"mcq", q:"Dmitri has already spoken four times. Aisha hasn’t spoken. What should Dmitri do?", options:[
      {t:"Keep going: he has the most ideas", why:"Ideas that are never said can’t be weighed."},
      {t:"Wait, or invite her: “Aisha, what do you think?”", ok:true, why:"Making room helps the group hear more views."},
      {t:"Leave the meeting so others can talk", why:"He can stay and still make room."},
      {t:"Say nothing for the rest of the meeting", why:"An important point should still be said, after others have had a turn."}]},
    {id:"a1u11-l6-x6", after:6, type:"sort", q:"Does each tip help someone who tends to stay quiet, or someone who tends to speak a lot?", buckets:["Stays quiet","Speaks a lot"], items:[
      {t:"Prepare one point before you arrive", b:0, why:"It makes coming in easier."},
      {t:"Count your turns", b:1, why:"It shows when you have spoken much more than others."},
      {t:"Start with a question", b:0, why:"It is a low-risk way in."},
      {t:"Let a pause be a pause", b:1, why:"Others may be thinking."},
      {t:"Speak early", b:0, why:"It is easier before the discussion speeds up."}]},
    {id:"a1u11-l6-x7", after:7, type:"spot", q:"Tap the parts of Wei Ling’s contribution that link, ask and hand back.", ask:"links, asks or hands back", parts:[
      {t:"“Can I add something?", flag:false, why:"This is the signal, not a link, a question about content or a hand-back."},
      " ",{t:"On the distance question:", flag:true, why:"This links to what Ryan just said."},
      " ",{t:"the farm sends its own bus.", flag:false, why:"This is her point, a fact. It isn’t a link."},
      " ",{t:"Has anyone checked the museum’s prices?", flag:true, why:"This question tests the comparison."},
      " ",{t:"What do others think?”", flag:true, why:"She hands the turn back."}]},
    {id:"a1u11-l6-x8", after:8, type:"mcq", q:"On a video call, you and a colleague start speaking at the same moment. What is a good thing to say?", options:[
      {t:"Keep talking, louder", why:"Both of you will be hard to hear."},
      {t:"“Go ahead, I’ll come after you.”", ok:true, why:"It solves the overlap quickly and keeps your place."},
      {t:"Stop and say nothing for the rest of the call", why:"Your point is lost."},
      {t:"Turn your camera off to show that you are giving the other person the turn", why:"Nobody will understand what that means."}]}
   ],
   apply:{intro:"Join one real discussion this week with at least one clear contribution. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"One contribution, well made", how:[
       "Before a meeting, class or group chat, prepare one point in a short note.",
       "Come in at a pause, with a signal and a link to what was just said.",
       "Make one point with one reason, then hand back.",
       "Afterward, note which move you used and how people responded. Don’t write names or private details."],
      write:"The discussion (short label)… My prepared point… The move I used (build, disagree, ask, connect, summarize)… My link… What happened…"}],
    proof:"One real contribution to a discussion, with a link, one point and a hand-back."},
   read:[{book:"commprac", where:"Chapter 16 “Group Communication & Decision-Making”, Section 16.5 “When Decision-Making Goes Wrong”", note:"The Abilene paradox and other ways groups end up with decisions that nobody wanted."}]
  },
  /* ===================== LESSON 7 · Leading a discussion ===================== */
  {id:"a1u11-l7", title:"Leading a discussion", minutes:65,
   hook:{q:"In a 2010 study, 699 people worked in small groups on many different tasks. Which of these was linked with how well a group did overall?", options:["The average intelligence of the members","The intelligence of the smartest member","How evenly members took turns speaking","How long the members had known each other"], answer:2,
     reveal:"**How evenly the members took turns.** Anita Williams Woolley and her colleagues found that a group’s overall performance was not strongly linked to its members’ average or highest intelligence. It was linked to members’ social sensitivity, to how evenly they took turns in conversation, and to the share of women in the group. Later studies have questioned how general the effect is, but a leader can always work on balance. This lesson shows how to lead a discussion so that more people speak, ideas get tested, and the group ends with a clear outcome."},
   goals:[
     "Describe what a discussion leader does, and what they don’t do",
     "Write an opening question that starts a real discussion",
     "Use rounds, invitations and a parking lot to keep the talk balanced and on track",
     "Close with a summary, a decision or next step, and who does what"
   ],
   learn:[
    {h:"What a discussion leader does", body:[
      {lead:"Leading a discussion is not the same as having the answer."},
      "A [[facilitator|discussion leader, or facilitator]], looks after the process: the question, the time, who speaks, and the ending. The group looks after the content. If the leader talks most of the time, it is a talk, not a discussion.",
      {table:[["The leader’s job","Not the leader’s job"],["A clear question and a time limit","Giving their own view first"],["Making sure every voice is heard","Answering every point"],["Testing ideas with questions","Deciding alone and announcing it"],["A clear ending: decision or next step","Letting it stop when time runs out"]]},
      "You may lead a book club, a class, a team meeting or a community group. Chairing formal meetings comes later, in Unit 13 (“Speaking at work and online”). This lesson covers any discussion where people need to think together."
    ]},
    {h:"An opening question that works", body:[
      "The opening question shapes everything after it. A good one is open, specific and real: people can’t answer it with yes or no, it is about something concrete, and the leader doesn’t already know the answer.",
      {table:[["Weak","Stronger"],["“Any thoughts?”","“What is the biggest problem with how we book rooms now?”"],["“Did everyone like the book?”","“Which character’s choice surprised you most, and why?”"],["“Should we change the schedule?”","“What would a better schedule need to do for you?”"],["“Isn’t the new system great?”","“What has worked with the new system, and what hasn’t?”"]]},
      "The last weak question is a leading question: it tells people which answer you want. Ask it that way and the doubts stay hidden."
    ]},
    {h:"Opening the discussion", body:[
      "In the first minute, say three things: the purpose, the time and what will happen at the end. Then set one or two [[ground-rules|ground rules]], ask the question and wait.",
      {ex:"“Thanks for coming. We have thirty minutes to decide how to share the new storage room. By the end, I’d like us to agree on one plan to try for a month. Two quick rules: one person at a time, and we criticize ideas, not people. Here’s the question: what does each of us need the room for? Let’s go around once, one sentence each, and then open it up. Who’d like to start?”", label:"An opening (about 35 seconds)"},
      "Going around once, with one short answer each, is a [[round-robin]]. It gets every voice into the room early, before the confident speakers take over. Then pause. Unit 5 (“Body, face and space”) explained [[wait-time|wait time]]: give people a few seconds to think before you fill the silence."
    ]},
    {h:"The shape of a discussion", body:[
      {fig:'<svg viewBox="0 0 340 290"><path class="d-soft" d="M170 10 L320 120 L170 230 L20 120 Z" stroke-width="2"/><text x="170" y="52" text-anchor="middle">Open</text><text class="s" x="170" y="72" text-anchor="middle">question, purpose, time</text><text x="98" y="108" text-anchor="middle">Go wide</text><text class="s" x="98" y="126" text-anchor="middle">every view</text><text x="242" y="108" text-anchor="middle">Test</text><text class="s" x="242" y="126" text-anchor="middle">questions</text><text x="170" y="158" text-anchor="middle">Narrow</text><text class="s" x="170" y="176" text-anchor="middle">options, trade-offs</text><rect class="d-sage" x="70" y="242" width="200" height="44" rx="10" stroke-width="2"/><text x="170" y="269" text-anchor="middle">Close: decide, who, when</text><path class="d-ink" d="M170 230 L170 240" stroke-width="2" fill="none"/></svg>', alt:"A diamond shape. At the top, open: question, purpose, time. In the wide middle, go wide: every view, and test: questions. Lower, narrow: options and trade-offs. Below the diamond, a box: close: decide, who, when.", cap:"A discussion opens wide, then narrows. Many go wrong by narrowing too early, or by never narrowing at all."},
      "Watch where your group is. If people are already deciding before every view is out, slow down: “Before we choose, has everyone said what they need?” If time is running out and the group is still going wide, start narrowing: “We have ten minutes. Which two options are strongest?”"
    ]},
    {h:"Your turn 1: better opening questions", body:[
      {h:"Your turn 1"},
      "Rewrite each opening question so that it is open, specific and real.",
      {ol:["“Any comments on the new website?” (A small business team.)","“Was the trip good?” (A school committee, after a class trip.)","“We all agree the rules are fine, right?” (A sports club.)"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Model rewrites for Your turn 1.**",
      {ol:["“What is one thing a customer can do more easily on the new website, and one thing that’s harder?”","“What should we keep and what should we change for next year’s trip?”","“Which club rule causes the most problems in practice, and for whom?”"]},
      "Each rewrite asks for specifics, and question 3 no longer tells people what answer you want."
    ]},
    {h:"Keeping the balance", body:[
      {lead:"In most groups, a few people do most of the talking. A leader can change that without embarrassing anyone."},
      {list:["**Make a speaking order:** “Sofia, then Amir, then Leila.” People relax when they know they’ll get a turn.","**Invite by name, with an easy question:** “Kenji, you work on the late shift. How would this affect you?”","**Hold back a strong speaker kindly:** “Thanks, Bruno. Let me hold that and hear from a few others first.”","**Ask for doubts directly:** “What would make this a bad idea?” This is the leader’s answer to the Abilene paradox from lesson 6.","**Use writing:** for a big or sensitive question, give everyone two minutes to write their view first. Then go around."]},
      {tip:"Don’t put a quiet person on the spot with a hard question. Ask them something they know about, or let them pass: “Kenji, anything to add, or shall we come back to you?”"}
    ]},
    {h:"Keeping it on track", body:[
      {list:["**Bring back the question:** “That’s interesting. How does it help us decide about the room?”","**Use a [[discussion-parking-lot|parking lot]]:** write side topics on a list everyone can see, and come back to them at the end or at another meeting. Unit 9 (“Explaining and informing”) used the same idea for audience questions.","**Summarize at turning points:** “So far, three needs: bikes, tools and the garden chairs. Anything missing?”","**Check the time out loud:** “We have ten minutes left. Let’s move to choosing.”","**Cool it down:** if the talk turns into a quarrel, use the moves from lesson 1. Name the question and ask for reasons."]}
    ]},
    {h:"Closing well", body:[
      "A discussion that just stops when time runs out leaves people unsure what was decided. Close on purpose, in four steps:",
      {ol:["**Summarize** what the group said, briefly and fairly, including disagreement.","**State the outcome:** a decision, the options to choose between later, or “no decision yet, and here’s why”.","**Name next steps:** who does what, by when.","**Thank people,** especially for disagreeing usefully."]},
      {ex:"“Let me sum up. We agreed bikes need most of the room. Tools and chairs can share the back wall, though Mónica isn’t sure there’s space. So we’ll try that for a month. Andrés will draw a plan by Friday, and we’ll check in on the first of the month. Thanks, everyone, and thanks, Mónica, for raising the space question.”", label:"A closing (about 30 seconds)"}
    ]},
    {h:"Worked example: the tenants’ bike storage", body:[
      "Abebe leads a short tenants’ meeting about where to keep bicycles. Here are four moments.",
      {ex:"Opening: “We have twenty minutes to choose a place for bikes. Rule: one at a time. Let’s go around once: where would you put them, and why?”\nBalance: “Thanks, Carla. We’ve heard from four people. Liang, you live on the top floor. What would work for you?”\nOn track: “Rent is important, but it’s not for tonight. I’ll put it on the parking lot list.”\nClose: “So: the basement, with a rack, for a two-month trial. I’ll ask the owner about the rack this week.”", label:"Abebe leads"},
      "Notice what Abebe doesn’t do: he never says which place he prefers. His job is to make sure every view is heard and that the meeting ends with a decision."
    ]},
    {h:"Your turn 2: plan a discussion", body:[
      {h:"Your turn 2"},
      "You will lead a 20-minute discussion. Your choice of topic: a book club picking next season’s books, a team choosing how to welcome new staff, or a family planning a shared vacation. On a card, write:",
      {list:["your purpose and the outcome you want by the end;","an opening question that is open, specific and real;","one or two ground rules;","how you will get every voice in early;","one question to ask for doubts;","how you will close."]},
      "A model plan is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Purpose: choose how to welcome new staff. Outcome: one plan for the next new person, starting in May.\nOpening question: “Think back to your first week here. What helped most, and what was missing?”\nGround rules: one at a time; criticize ideas, not people.\nEvery voice: a round, one sentence each; then invite the two newest people by name.\nDoubts: “What could go wrong with this plan for someone who works remotely?”\nClose: summarize; one plan; who prepares the welcome pack, by when; thank people.", label:"Model plan: welcoming new staff"},
      "Check your plan: does the opening question have a real answer the group doesn’t know yet? Is the outcome something you can actually reach in 20 minutes?"
    ]},
    {h:"Your turn 3: open and close", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u11-l7-s1", t:"Your turn 3: open and close a discussion", prompt:"Lead the discussion on the card in two parts, about 60 seconds in all. First, open it: purpose, time and outcome, one ground rule, the opening question, and how the first round will go. Then skip to the end and close it: a fair summary that includes the disagreement, the outcome, and who does what by when.", seconds:60, textLabel:"Your card", text:"**The group:** a community choir of 25 people.\n\n**The question:** how to choose songs for the spring concert.\n\n**Time:** 20 minutes. **Outcome wanted:** a way of choosing songs that everyone can accept.\n\n**For the closing, here is what was said:** most people want a vote on a shortlist. Two members worry that a vote will always pick the same popular style. The group agreed to try a shortlist from three different members, then a vote. Grace will collect the shortlist by next Tuesday.\n\n**Your task (about 60 seconds):** first, open the discussion: give the purpose, the time, the outcome you want, one rule, the question and how the round will work. Then close it: sum up, including the disagreement, and say the outcome and who does what by when.", rubric:["I said the purpose, the time, the outcome wanted and one ground rule","I asked an open, specific question","I explained how the first round would work","My closing summary included the disagreement fairly","I said who does what by when","Both parts together took about 60 seconds (50 to 75)"], model:"Thanks for coming, everyone. We have twenty minutes to agree on how we’ll choose songs for the spring concert."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Opening: “Thanks for coming, everyone. We have twenty minutes to agree on how we’ll choose songs for the spring concert, not the songs themselves. One rule: let’s criticize ideas, not people’s taste! Here’s the question: what has worked, or not worked, in how we’ve chosen songs before? We’ll go around once, one sentence each, starting on my left.”\n\nClosing: “Let me sum up. Most of us want a vote on a shortlist. Two of you worried that a vote always picks the same popular style, and that’s a fair point. So we’ll try a shortlist from three different members, then vote. Grace will collect the shortlist by next Tuesday. Thanks, all.”", label:"Model answer (about 60 seconds)"},
      "Your words will be different. Check that your summary was fair to the people who disagreed: would they recognize their view?"
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“Any thoughts?”","An open, specific, real question"],["Giving your own view first","Hear the group first; your view can come late, or not at all"],["Letting the same three people talk","A round, a speaking order, invitations by name"],["Treating silence as agreement","Ask for doubts: “What would make this a bad idea?”"],["Stopping when time runs out","Summarize, state the outcome, name next steps"]]}
    ]},
    {h:"Key words", body:[
      {terms:["facilitator","ground-rules","round-robin","collective-intelligence","wait-time","discussion-parking-lot"]}
    ]}
   ],
   try:[
    {id:"a1u11-l7-x1", after:0, type:"sort", q:"Is each one part of the discussion leader’s job?", buckets:["Leader’s job","Not the leader’s job"], items:[
      {t:"Making sure every voice is heard", b:0, why:"Balance is a core part of the job."},
      {t:"Answering every point people make", b:1, why:"The group discusses; the leader looks after the process."},
      {t:"Setting a time limit", b:0, why:"Time is part of the process."},
      {t:"Giving their own view first", b:1, why:"It can steer the group before others have spoken."},
      {t:"Ending with a clear outcome", b:0, why:"The outcome can be a decision, options or a next step."}]},
    {id:"a1u11-l7-x2", after:1, type:"mcq", q:"Which opening question is most likely to start a real discussion?", options:[
      {t:"“Any thoughts on the new schedule?”", why:"It is too vague: it’s easy to say nothing."},
      {t:"“What would a better schedule need to do for you?”", ok:true, why:"It is open, specific and real: everyone has an answer, and the leader doesn’t know it yet."},
      {t:"“Isn’t the new schedule better than the old one we had last year?”", why:"It is a leading question: it tells people which answer you want."},
      {t:"“Do you like the schedule?”", why:"It is a yes-or-no question, and it invites a short answer."}]},
    {id:"a1u11-l7-x3", after:2, type:"mcq", q:"Why start with a round, one short answer from each person?", options:[
      {t:"It gets every voice in early", ok:true, why:"Early balance makes later contributions easier for everyone."},
      {t:"It saves time, so the meeting can finish early", why:"It takes a few minutes; the point is balance, not speed."},
      {t:"It lets the leader skip the discussion and decide alone", why:"The round starts the discussion; it doesn’t replace it."},
      {t:"It shows who is the best speaker", why:"It isn’t a contest."}]},
    {id:"a1u11-l7-x4", after:3, type:"order", q:"Put the stages of a discussion in order.", items:[
      {t:"Open: question, purpose, time", why:"Everyone needs to know what the talk is for."},
      {t:"Go wide: hear every view", why:"Before choosing, get all the views out."},
      {t:"Test: ask questions about the ideas", why:"Check the ideas before narrowing."},
      {t:"Narrow: compare options and trade-offs", why:"Then move toward a choice."},
      {t:"Close: decide, who does what, by when", why:"End with a clear outcome."}]},
    {id:"a1u11-l7-x5", after:6, type:"mcq", q:"Bruno has spoken five times in ten minutes. Two people haven’t spoken. What is the best thing for the leader to say?", options:[
      {t:"“Bruno, you talk too much.”", why:"It embarrasses him and may start a quarrel."},
      {t:"“Thanks, Bruno. Let me hold that and hear from a few others first.”", ok:true, why:"It is kind and clear, and it makes room."},
      {t:"Nothing: the people who haven’t spoken can always choose to speak up", why:"Some people need an invitation, especially in a fast discussion."},
      {t:"“Let’s end the meeting.”", why:"That doesn’t solve the balance problem."}]},
    {id:"a1u11-l7-x6", after:6, type:"mcq", q:"Everyone seems to agree with a plan, but nobody looks excited. Which question best checks for hidden doubts?", options:[
      {t:"“So we all agree?”", why:"People who stayed silent may simply nod again."},
      {t:"“What would make this a bad idea?”", ok:true, why:"It makes doubts the expected answer, not a challenge."},
      {t:"“Great, does anyone have any objections at all? No? Good, let’s move on.”", why:"It is too fast: silence is taken as agreement."},
      {t:"“Who disagrees with me?”", why:"It makes disagreeing feel like opposing the leader."}]},
    {id:"a1u11-l7-x7", after:7, type:"mcq", q:"In a discussion about the storage room, someone starts talking about the rent increase. What should the leader do?", options:[
      {t:"Discuss the rent now, since it is important too", why:"The group would lose the storage question."},
      {t:"Put the rent on a parking lot list for later, and bring back the question", ok:true, why:"The topic is respected, and the discussion stays on track."},
      {t:"Tell the person firmly that rent is off topic and not important enough for this group", why:"It may be important; it’s just not for now."},
      {t:"Ignore it and hope they stop", why:"The person may feel unheard and raise it again."}]},
    {id:"a1u11-l7-x8", after:8, type:"spot", q:"Tap the parts of this closing that do the four closing jobs: summarize, outcome, next step, thanks.", ask:"does a closing job", parts:[
      {t:"“So, most of us prefer Saturdays, and two people prefer Sundays.", flag:true, why:"This is a fair summary, including the disagreement."},
      " ",{t:"I’m a Saturday person myself.", flag:false, why:"The leader’s own view isn’t one of the closing jobs."},
      " ",{t:"We’ll try Saturdays for two months.", flag:true, why:"This is the outcome."},
      " ",{t:"Lucía will book the hall by Friday.", flag:true, why:"This says who does what by when."},
      " ",{t:"Thanks, everyone.”", flag:true, why:"This thanks the group."}]}
   ],
   apply:{intro:"Lead one short discussion this week, or one part of one: a family decision, a group chat, a team meeting, a club. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Lead a short discussion", how:[
       "Plan it on a card: purpose and outcome, an opening question, one ground rule, a round, one question for doubts, a closing.",
       "Lead it. Try not to give your own view first.",
       "Close with a summary, the outcome, and who does what by when.",
       "Afterward, note who spoke and who didn’t, and what you would change. Don’t write names or private details."],
      write:"The discussion (short label)… My opening question… How I got every voice in… My question for doubts… The outcome and next steps… What I’d change…"}],
    proof:"One discussion you led, from an opening question to a clear outcome."},
   read:[{book:"commprac", where:"Chapter 16 “Group Communication & Decision-Making”, Section 16.4 “Decision-Making”", note:"Rational and non-rational ways groups make decisions."}]
  },
  /* ===================== LESSON 8 · Debate formats and roles ===================== */
  {id:"a1u11-l8", title:"Debate formats and roles", minutes:65,
   hook:{q:"In British Parliamentary debating, the format used at the World Universities Debating Championship, how many teams take part in one debate?", options:["Two","Three","Four","Six"], answer:2,
     reveal:"**Four teams of two:** two on each side. The teams are ranked first to fourth, so each team has to beat the other team on its own side as well as the two teams opposite. This lesson compares three real formats (British Parliamentary, Lincoln–Douglas and Karl Popper) and a simple mini-debate you can run anywhere, and explains the roles people play."},
   goals:[
     "Explain what makes a debate different from a discussion",
     "Describe British Parliamentary, Lincoln–Douglas and Karl Popper debates: who speaks, in what order, for how long",
     "Run a simple mini-debate with a chair, a timekeeper and an audience vote",
     "Open a debate as the first speaker, and offer or answer a point of information"
   ],
   learn:[
    {h:"What makes a debate different", body:[
      {lead:"A discussion looks for the best answer together. A debate tests two sides against each other, under rules."},
      "In a formal debate, people speak in a fixed order for a fixed time, about a [[debate-motion|motion]]: a statement such as “This house would make public libraries open on Sundays.” One side, the [[proposition-side|proposition]] (also called government or affirmative), argues for it. The other side, the [[opposition-side|opposition]] (or negative), argues against it. An [[adjudicator]], a judge, or the audience decides which side argued better.",
      {table:[["","Discussion","Debate"],["Goal","The best answer, together","Test two sides fairly"],["Sides","People can change sides any time","Sides are fixed, often assigned"],["Turns","Open","Fixed order and times"],["End","A decision or next step","A judgment of who argued better"]]},
      "In many competitions, sides are assigned. You may argue a view you don’t hold. That is part of the training: it makes you understand the other side from the inside."
    ]},
    {h:"British Parliamentary", body:[
      "British Parliamentary, or BP, is the format of the World Universities Debating Championship. According to its debating and judging manual:",
      {list:["**Four teams of two.** Opening Government and Closing Government argue for the motion. Opening Opposition and Closing Opposition argue against it.","**Eight speeches of seven minutes,** alternating between the sides.","**Fifteen minutes to prepare,** after the motion is announced, with your partner only.","**[[point-of-information|Points of information]]:** short interruptions from the other side, up to 15 seconds, allowed between minute 1 and minute 6. The first and last minute are protected. Each speaker should accept one or two.","**Ranking:** teams get 3, 2, 1 or 0 points for first to fourth place."]},
      "The closing teams must bring something new for their side, different from their opening team’s material. The last speaker on each side, the whip, sums up the debate instead of adding new arguments."
    ]},
    {h:"BP: who speaks when", body:[
      {fig:'<svg viewBox="0 0 340 270"><rect class="d-panel" x="110" y="6" width="120" height="34" rx="8" stroke-width="2"/><text x="170" y="28" text-anchor="middle">Speaker (chair)</text><text x="86" y="62" text-anchor="middle">Government</text><text x="254" y="62" text-anchor="middle">Opposition</text><rect class="d-sage" x="8" y="72" width="156" height="86" rx="10" stroke-width="2"/><text x="86" y="92" text-anchor="middle">Opening Gov.</text><text class="s" x="86" y="116" text-anchor="middle">1 Prime Minister</text><text class="s" x="86" y="138" text-anchor="middle">3 Deputy PM</text><rect class="d-rose" x="176" y="72" width="156" height="86" rx="10" stroke-width="2"/><text x="254" y="92" text-anchor="middle">Opening Opp.</text><text class="s" x="254" y="116" text-anchor="middle">2 Leader of Opp.</text><text class="s" x="254" y="138" text-anchor="middle">4 Deputy Leader</text><rect class="d-sage" x="8" y="170" width="156" height="86" rx="10" stroke-width="2"/><text x="86" y="190" text-anchor="middle">Closing Gov.</text><text class="s" x="86" y="214" text-anchor="middle">5 Member of Gov.</text><text class="s" x="86" y="236" text-anchor="middle">7 Government Whip</text><rect class="d-rose" x="176" y="170" width="156" height="86" rx="10" stroke-width="2"/><text x="254" y="190" text-anchor="middle">Closing Opp.</text><text class="s" x="254" y="214" text-anchor="middle">6 Member of Opp.</text><text class="s" x="254" y="236" text-anchor="middle">8 Opposition Whip</text></svg>', alt:"British Parliamentary layout. The chair sits at the top. Government on the left: Opening Government with 1 Prime Minister and 3 Deputy Prime Minister; Closing Government with 5 Member of Government and 7 Government Whip. Opposition on the right: Opening Opposition with 2 Leader of the Opposition and 4 Deputy Leader; Closing Opposition with 6 Member of the Opposition and 8 Opposition Whip.", cap:"The numbers show the speaking order. The sides alternate: government, opposition, government, opposition."},
      "Each speaker has a job. The Prime Minister defines the motion and sets out the government’s case. The Leader of the Opposition answers it and sets out the opposition’s case. The deputies rebuild their own case and rebut. The closing teams add new material, and the whips sum up."
    ]},
    {h:"Lincoln–Douglas", body:[
      "Lincoln–Douglas debate is named after the 1858 debates between Abraham Lincoln and Stephen Douglas, who were competing for a US Senate seat in Illinois. Today it is a one-on-one high school format in the United States.",
      "The National Speech & Debate Association describes it as a debate about values: questions of what is right, just or best. Debaters usually build their case on a **value** (a goal, such as justice) and a **criterion** (a way to measure it).",
      {table:[["Speech","Time"],["Affirmative constructive","6 min"],["Cross-examination by the negative","3 min"],["Negative constructive","7 min"],["Cross-examination by the affirmative","3 min"],["First affirmative rebuttal","4 min"],["Negative rebuttal","6 min"],["Second affirmative rebuttal","3 min"]]},
      "Each debater also has four minutes of preparation time to use during the round. A [[constructive-speech|constructive speech]] builds a side’s case. In [[cross-examination]], one debater asks the other questions directly."
    ]},
    {h:"Karl Popper", body:[
      "The Karl Popper format is named after the philosopher Karl Popper, who argued that ideas should be tested openly. It is used in school and university debate programs in a number of countries. Rules differ between organizations; here is one common version for high school teams.",
      {list:["**Two teams of three:** affirmative and negative.","**Six speeches:** the first speakers speak for 6 minutes, the second and third speakers for 5.","**Four cross-examinations of 3 minutes,** after each of the first four speeches.","**The third speakers** answer the other side and close for their team.","**Preparation:** each team has a few minutes during the round, to divide as it chooses."]},
      {table:[["","BP","Lincoln–Douglas","Karl Popper"],["Teams","4 teams of 2","1 against 1","2 teams of 3"],["Speeches","8 × 7 min","5 speeches, 3 to 7 min","6 speeches, 5 or 6 min"],["Questions","Points of information","Cross-examination","Cross-examination"]]}
    ]},
    {h:"A mini-debate you can run anywhere", body:[
      "A formal debate can take most of an hour, or longer. For a class, a club or a team, a short version works well. This is not an official format; adapt it to your group.",
      {table:[["Step","Time"],["First vote: for, against, undecided","1 min"],["Opening for (proposition)","90 s"],["Opening against (opposition)","90 s"],["Questions from the audience","3 min"],["Rebuttals: against, then for","60 s each"],["Closings: against, then for","30 s each"],["Second vote: who moved?","1 min"]]},
      "A **chair** introduces the motion, calls the speakers and keeps order. A **timekeeper** shows time signals: one minute left, then time. The second vote shows which side changed more minds, which is fairer than counting who was already on their side."
    ]},
    {h:"Roles and how to play them", body:[
      {list:["**First speaker:** define the key words fairly, state the side’s main line in one sentence, and preview two or three arguments.","**Middle speakers:** answer the other side, then add new arguments or examples.","**Last speaker:** don’t add new arguments. Sum up the main clashes and explain why your side won each one.","**Chair:** neutral. Introduce, call speakers, keep time and order.","**Judge or audience:** decide on the arguments made, not on which side they already agreed with."]},
      {tip:"The best definition is the one a reasonable person would expect. Defining a motion so narrowly that the other side can’t argue is usually penalized."}
    ]},
    {h:"Your turn 1: open the debate", body:[
      {h:"Your turn 1"},
      "The motion is: **This house would make public libraries open on Sundays.** You are the first proposition speaker. In your notes, write the first four sentences of your speech:",
      {ol:["a greeting to the chair and the house;","a fair definition of the key words;","your side’s main line, in one sentence;","a preview of two arguments."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"“Madam Chair, members of the house. By ‘public libraries’ we mean the town’s free, publicly funded libraries, and by ‘open on Sundays’ we mean at least four hours every Sunday, with extra staff hired for those hours, not taken from weekdays. Our line is simple: a library is for everyone, so it should be open when most people are free. I’ll give you two reasons: working families, and students before Monday exams.”", label:"Model opening"},
      "Notice the definition: it answers the obvious worry (fewer weekday hours) before the other side can raise it, but it doesn’t make the motion impossible to oppose."
    ]},
    {h:"Points of information and cross-examination", body:[
      "In BP and some other formats, the other side can stand and offer a point of information: a short question or comment during your speech. You choose whether to take it.",
      {table:[["To offer","To answer"],["Stand or raise a hand: “On that point?” or “Point of information?”","Accept: “Yes, please.” Decline: “Not at the moment, thank you.”"],["Make it one short question or point, under 15 seconds","Answer in one or two sentences, then go back to your speech"],["Sit down when it is declined, without arguing","Take one or two in a long speech"]]},
      "In cross-examination, the questions are longer and more direct. Ask short questions that get short answers. Don’t make speeches. One useful kind asks the other side to agree to a fact: “Would you agree that most people work on weekdays?”"
    ]},
    {h:"Your turn 2: write the points", body:[
      {h:"Your turn 2"},
      "You are on the opposition for the library motion. Write two points of information you could offer to the proposition speaker. Then write how you would accept one point and decline another, if you were speaking.",
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Point 1: “Who pays for the extra staff, and what gets cut instead?”\nPoint 2: “How many people actually asked for Sunday hours?”\nAccepting: “Yes, please, briefly.” … “Good question. The town’s own survey answers it, and I’ll come to that in a moment.”\nDeclining: “Not at the moment, thank you. I’ll take one later.”", label:"Model points and replies"},
      "Good points of information are short questions that point at a gap. They are not mini-speeches."
    ]},
    {h:"Your turn 3: first speaker", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u11-l8-s1", t:"Your turn 3: an opening speech", prompt:"Give a first-speaker opening for the side on the card, in about 60 seconds. Greet the chair and the house, define the key words fairly, state your side’s line in one sentence, and give two arguments with a reason and a fact each. End with a one-sentence summary.", seconds:60, textLabel:"Your card", text:"**Motion:** This house would replace the school’s end-of-year exams with a final project.\n\n**Your side:** choose proposition or opposition.\n\n**Facts both sides can use (invented):** at this school, 30% of students say exam stress affects their sleep. Projects take about 20 hours of teacher grading per class; exams take about 8. Universities and employers know how to compare exam grades. A project lets students show research and teamwork.\n\n**Your task (about 60 seconds):** greet the chair and the house, and define the key words fairly. Give your line in one sentence, then two arguments, each with a reason and a fact. End with a one-sentence summary.", rubric:["I greeted the chair and the house","I defined the key words fairly","I stated my side’s line in one sentence","I gave two arguments, each with a reason and a fact from the card","I ended with a one-sentence summary","The speech took about 60 seconds"], model:"Madam Chair, members of the house. By “final project”, we mean a piece of work over several weeks, graded by teachers."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Madam Chair, members of the house. By ‘final project’, we mean a piece of research or practical work over several weeks, graded by teachers, instead of the written exams in June. Our line: school should test what students can do, not only how they perform on one day.\nFirst, health. Thirty percent of our students say exam stress affects their sleep. A project spreads the work over weeks, so the pressure is spread too.\nSecond, skills. A project lets students show research and teamwork, which an exam can’t measure.\nSo: less stress, and a fuller picture of what students can do. For these reasons, we support the motion.”", label:"Model answer (proposition, about 60 seconds)"},
      "If you chose the opposition, your arguments might be about fairness and comparison (universities know how to read exam grades) and teacher time (20 hours of grading instead of 8). Check your take against the rubric."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Defining the motion so the other side can’t argue","Define it the way a reasonable person would expect"],["Making a speech as a point of information","One short question, under 15 seconds"],["Adding new arguments in the last speech","Sum up the main clashes"],["Judging by which side you already agreed with","Judge the arguments made in the room"],["Going over time","Watch the timekeeper; finish your sentence and stop"]]}
    ]},
    {h:"Key words: sides and formats", body:[
      {terms:["debate-motion","proposition-side","opposition-side","adjudicator","british-parliamentary","lincoln-douglas","karl-popper-debate"]}
    ]},
    {h:"Key words: speeches and questions", body:[
      {terms:["constructive-speech","point-of-information","cross-examination"]}
    ]}
   ],
   try:[
    {id:"a1u11-l8-x1", after:0, type:"sort", q:"Is each feature more typical of a discussion or of a formal debate?", buckets:["Discussion","Formal debate"], items:[
      {t:"Sides may be assigned", b:1, why:"In many debates, you argue the side you are given."},
      {t:"People can change their view at any time", b:0, why:"A discussion is open; nobody is locked into a side."},
      {t:"Speakers have fixed times", b:1, why:"Debates run on a fixed order and times."},
      {t:"The group looks for the best answer together", b:0, why:"That is the goal of a discussion."},
      {t:"A judge decides who argued better", b:1, why:"Debates end with a judgment."}]},
    {id:"a1u11-l8-x2", after:2, type:"mcq", q:"In British Parliamentary debate, when may the other side offer a point of information?", options:[
      {t:"At any time during a speech", why:"The first and last minute are protected."},
      {t:"Between minute 1 and minute 6 of a seven-minute speech", ok:true, why:"The first and last minute are protected time."},
      {t:"Only after the speech has ended and the speaker is seated", why:"Points of information happen during speeches."},
      {t:"Only in the last minute", why:"The last minute is protected."}]},
    {id:"a1u11-l8-x3", after:2, type:"mcq", q:"What must the Closing Government team do in BP?", options:[
      {t:"Repeat the opening team’s arguments more clearly", why:"Repeating earns little credit; they must add something different."},
      {t:"Add new material for their side", ok:true, why:"The manual says it must be distinct from the opening team’s material."},
      {t:"Argue against Opening Government", why:"They are on the same side and must stay consistent with it."},
      {t:"Stay silent unless asked a question", why:"Both closing speakers give full speeches."}]},
    {id:"a1u11-l8-x4", after:4, type:"match", q:"Match each format with its description.", pairs:[
      ["British Parliamentary","Four teams of two, seven-minute speeches","There are two teams on each side."],
      ["Lincoln–Douglas","One against one, often about values","Debaters often use a value and a criterion."],
      ["Karl Popper","Two teams of three, with cross-examinations","There are six speeches of 5 or 6 minutes."]]},
    {id:"a1u11-l8-x5", after:3, type:"mcq", q:"In the NSDA’s Lincoln–Douglas format, which speech is the longest?", options:[
      {t:"The affirmative constructive", why:"It is 6 minutes."},
      {t:"The negative constructive", ok:true, why:"It is 7 minutes, and it has to both build the negative case and answer the affirmative."},
      {t:"The second affirmative rebuttal", why:"It is the shortest, at 3 minutes."},
      {t:"Each cross-examination period", why:"Each is 3 minutes."}]},
    {id:"a1u11-l8-x6", after:5, type:"mcq", q:"In the mini-debate, why does the audience vote both before and after?", options:[
      {t:"To show which side changed more minds", ok:true, why:"Counting only the final vote mostly counts people who already agreed."},
      {t:"To make the debate take longer", why:"It takes two minutes in total; the point is fairness."},
      {t:"Because official formats require two votes from every member of the audience", why:"This mini-debate is not an official format."},
      {t:"So the chair can vote twice", why:"The chair stays neutral."}]},
    {id:"a1u11-l8-x7", after:6, type:"order", q:"Put the jobs in the order they come in a team’s speeches.", items:[
      {t:"Define the key words and state the main line", why:"The first speaker frames the debate."},
      {t:"Answer the other side and add new arguments", why:"Middle speakers build and rebut."},
      {t:"Sum up the main clashes without new arguments", why:"The last speaker weighs what was said."}]},
    {id:"a1u11-l8-x8", after:9, type:"mcq", q:"You are speaking, and an opponent stands: “Point of information?” You are in the middle of an important argument. What do you say?", options:[
      {t:"“Sit down, please, you’re interrupting me.”", why:"It is too sharp; offering a point is allowed."},
      {t:"“Not at the moment, thank you.”", ok:true, why:"This is a polite decline. You can take one later."},
      {t:"Ignore them completely", why:"A short, polite decline is expected."},
      {t:"Stop your argument and answer at length, then forget where you were before", why:"If you accept, answer briefly and go back to your speech."}]}
   ],
   apply:{intro:"Watch part of a real debate, or run a mini-debate with friends, a class or a club. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Watch or run a debate", how:[
       "Option A: watch part of a recorded debate (many university and school debating societies post them online). Note the format, the speaking order and one point of information or cross-examination question.",
       "Option B: run the mini-debate from this lesson on a light, balanced motion, with a chair, a timekeeper and two votes.",
       "Notice one thing that made a speech easy to follow, and one that didn’t.",
       "Write a few words about it. Don’t write names or private details."],
      write:"Format (or mini-debate)… The motion… One point of information or question I noticed… What made a speech easy to follow… What didn’t…"}],
    proof:"Notes on one debate you watched or ran: its format, its order, and one question asked across the sides."},
   read:[{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.4 “Rebuttal: How to Respond to Opposing Arguments”", note:"Background reading for debating: ways to answer the other side’s evidence and warrants."}]
  },
  /* ===================== LESSON 9 · Rebuttal ===================== */
  {id:"a1u11-l9", title:"Rebuttal: answering the other side", minutes:65,
   hook:{q:"The philosopher Daniel Dennett gave a rule for what to do before you criticize someone’s view. What was the first step?", options:["Find the weakest part of their argument","Restate their view so well they’d thank you","Point out their mistakes, politely but clearly","Check whether an expert agrees with you"], answer:1,
     reveal:"**Restate their view so well that they would thank you.** Dennett credited this rule to the game theorist Anatol Rapoport. Only after that, and after naming points of agreement and what you learned, do you criticize. This lesson shows how to answer the other side: restate it fairly, find where to aim, and weigh your point against theirs."},
   goals:[
     "Restate the other side’s argument fairly, at its strongest",
     "Use a four-step pattern to answer an argument out loud",
     "Aim a rebuttal at the evidence, the warrant or the size of the effect",
     "Weigh your point against theirs with “even if”"
   ],
   learn:[
    {h:"What a rebuttal is", body:[
      {lead:"A rebuttal answers an argument the other side has actually made."},
      "In this lesson, a [[rebuttal]] or [[refutation]] means your answer to the other side’s argument. Lesson 2 used the word in Toulmin’s older sense: the “unless” part of your own argument. Both senses appear in textbooks.",
      "Unit 10 (“Persuasion and rhetoric”) showed how to answer objections early, inside your own talk, with a [[two-sided-message|two-sided message]], before anyone raises them. This lesson is about answering live: in a discussion, a meeting or a debate, after the other side has spoken."
    ]},
    {h:"First, restate it fairly", body:[
      "In his book *Intuition Pumps and Other Tools for Thinking* (2013), Daniel Dennett described what he called [[rapoports-rules|Rapoport’s rules]], after Anatol Rapoport:",
      {ol:["Re-express the other person’s position so clearly, vividly and fairly that they say, “Thanks, I wish I’d thought of putting it that way.”","List any points of agreement, especially ones that aren’t widely shared.","Mention anything you have learned from them.","Only then say a word of rebuttal or criticism."]},
      "Restating the strongest version of the other side is sometimes called a [[steelman]]: the opposite of a straw man (lesson 3). It has two benefits. Listeners trust you more, because you were fair. And you answer the real argument, so your answer actually counts.",
      {tip:"A quick test: after you restate their view, ask, “Is that fair?” If they say yes, you can start your answer."}
    ]},
    {h:"The four-step pattern", body:[
      "Many debate programs, such as the Middle School Public Debate Program in the United States, teach a [[four-step-refutation|four-step pattern]] for answering an argument out loud. It is easy to remember and easy for listeners to follow.",
      {fig:'<svg viewBox="0 0 340 262"><defs><marker id="a11r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-soft" x="20" y="6" width="300" height="50" rx="10" stroke-width="2"/><text x="170" y="28" text-anchor="middle">1 They say…</text><text class="s" x="170" y="46" text-anchor="middle">their point, fairly</text><path class="d-ink" d="M170 56 L170 68" stroke-width="2" fill="none" marker-end="url(#a11r)"/><rect class="d-rose" x="20" y="70" width="300" height="50" rx="10" stroke-width="2"/><text x="170" y="92" text-anchor="middle">2 But…</text><text class="s" x="170" y="110" text-anchor="middle">your answer, in one sentence</text><path class="d-ink" d="M170 120 L170 132" stroke-width="2" fill="none" marker-end="url(#a11r)"/><rect class="d-gold" x="20" y="134" width="300" height="50" rx="10" stroke-width="2"/><text x="170" y="156" text-anchor="middle">3 Because…</text><text class="s" x="170" y="174" text-anchor="middle">your reason or evidence</text><path class="d-ink" d="M170 184 L170 196" stroke-width="2" fill="none" marker-end="url(#a11r)"/><rect class="d-sage" x="20" y="198" width="300" height="56" rx="10" stroke-width="2"/><text x="170" y="222" text-anchor="middle">4 Therefore…</text><text class="s" x="170" y="242" text-anchor="middle">why it matters for the decision</text></svg>', alt:"Four stacked boxes: 1 they say, their point fairly; 2 but, your answer in one sentence; 3 because, your reason or evidence; 4 therefore, why it matters for the decision.", cap:"They say, but, because, therefore. The last step is the one people most often forget."},
      {ex:"“They say a later school start would help teenagers sleep more. But for many families it would make mornings harder, because parents would leave for work before school starts. Therefore, if we change the time, we also need a supervised early room, or the change helps some students and hurts others.”", label:"The four steps in one answer"}
    ]},
    {h:"Where to aim", body:[
      "*Communication in Practice* describes several places to aim a rebuttal. Using lesson 2’s terms:",
      {table:[["Aim at","Ask or say"],["The evidence","“Is that figure current? Where is it from? Is it about our situation?”"],["The warrant","“That assumes cheaper is always better. Is it?”"],["The warrant, taken further","“If that’s true, shouldn’t we also…?”"],["An opposing warrant","“Speed matters, but so does getting it right.”"]]},
      "Rose notes that warrants often come from proverbs or values, and there is usually an opposing one: “Look before you leap” and “He who hesitates is lost”, or freedom and safety. Naming the opposing value is often the fairest rebuttal, because both values are real."
    ]},
    {h:"Weighing: “even if”", body:[
      {lead:"Sometimes the other side is partly right. Then the question is which point matters more."},
      "[[weighing|Weighing]] compares the size of two effects. Useful questions: How big is each effect? How likely? How many people does it affect, and who? For how long? Can it be undone?",
      {ex:"“Even if they’re right that the new system costs a little more to set up, our point matters more. The set-up cost is paid once. The time it saves, about two hours a week for each of twelve people, comes back every week.”", label:"Weighing with “even if”"},
      "Weighing often starts with a [[concession]]: you agree with what is true in their point (“They’re right that…”). That makes your answer more believable, not less."
    ]},
    {h:"Your turn 1: four steps", body:[
      {h:"Your turn 1"},
      "Write a four-step rebuttal (they say, but, because, therefore) for each argument. You may agree with part of it.",
      {ol:["“We should cancel the office party. It costs $3,000, and not everyone comes.”","“Online classes are better, because students save travel time.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. “They say the party costs three thousand dollars and not everyone comes. But canceling it loses one of the few times the whole team meets, because we work on three different floors and two shifts. Therefore, instead of canceling, we could hold it at lunchtime, so more people can come for less money.”\n\n2. “They say online classes save students travel time, and that’s true. But time saved isn’t the only thing that matters, because many students say they speak far less on screen. Therefore, for speaking classes at least, we should keep some lessons in person.”", label:"Model rebuttals"},
      "Notice that the second one weighs: it accepts the time saving and argues that speaking practice matters more for these classes."
    ]},
    {h:"Worked example: hot-desking", body:[
      "A company is debating hot-desking: no fixed desks, people sit wherever there is space. Ana has argued for it. Nikhil answers.",
      {ex:"“Ana’s case, as I understand it, is this: half our desks are empty on most days, so we pay for space we don’t use. With hot-desking, we could rent a smaller floor and save about a fifth of the rent. Is that fair, Ana? (‘Yes.’) I agree we waste space, and I hadn’t realized how much until she showed the numbers.\nBut the saving may be smaller than it looks, because people will lose time finding a desk and setting up each morning. If that’s ten minutes a day for each of eighty people, it adds up to more than thirteen hours of work time every day.\nSo even if the rent saving is real, we should check the time cost first. Could we try it on one floor for a month?”", label:"Nikhil’s rebuttal"},
      "Nikhil followed Rapoport’s rules (restate, agree, learned), then used the four steps, aimed at the evidence (the size of the saving) and weighed with “even if”."
    ]},
    {h:"Delivering a rebuttal", body:[
      {list:["**Signpost the clash:** “Their first argument was about cost. I have two answers.”","**Number your answers:** listeners can count them and remember them.","**Answer their strongest point first,** not the easiest one.","**Take notes in two columns** while they speak: their point on the left, your answer on the right. Many debaters do this.","**Keep your voice calm.** A rebuttal is about the argument, not the speaker. Lesson 5’s polite and firm style applies here too."]},
      {warn:"Answering the weakest point and ignoring the strongest one is a quiet straw man. Listeners notice."}
    ]},
    {h:"Your turn 2: notes in two columns", body:[
      {h:"Your turn 2"},
      "Here is part of a speaker’s argument against a town plan to add a weekly evening market. Take notes in two columns: their point, your answer. Then choose which point to answer first, and say why.",
      {ex:"“The market will bring noise to a quiet street until ten at night. Parking is already hard, and visitors will take residents’ spaces. And the town already has a Saturday market, so we don’t need another one.”", label:"The other side’s argument"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Their point → my answer\nNoise until 10 p.m. → end at 9; music only until 8; check with residents after one month.\nParking → most visitors live within walking distance; temporary parking at the school lot.\nAlready a Saturday market → different customers: people who work on Saturdays.\n\nAnswer first: noise. It affects residents every week, it’s the strongest worry, and it’s the one we can most easily solve.", label:"Model notes"},
      "Your answers may be different. The key decision is the order: the strongest point first."
    ]},
    {h:"Your turn 3: rebut out loud", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u11-l9-s1", t:"Your turn 3: a fair rebuttal", prompt:"Rebut the argument on the card in about 60 seconds. First restate it fairly and ask if that’s fair. Say one thing you agree with. Then use the four steps (they say, but, because, therefore), and finish with one “even if” sentence that weighs your point against theirs.", seconds:60, textLabel:"Your card", text:"**The motion:** our community pool should open at 6 a.m. instead of 8 a.m.\n\n**The other side said:** “Opening at six would cost an extra $9,000 a year for staff. Only about fifteen people have asked for it. That money could repair the locker rooms, which everyone uses.”\n\n**Facts you can use:** several local workers start their shifts at 8 and can’t swim after work because the pool is crowded with classes. A trial at another pool had about 40 early swimmers a day after two months. The locker room repair is already in next year’s budget.\n\n**Your task (about 60 seconds):** restate their argument fairly and ask, “Is that fair?” Say one thing you agree with. Then answer with they say, but, because, therefore, and add one “even if”.", rubric:["I restated their argument fairly and checked it","I said one thing I agree with","I used the four steps: they say, but, because, therefore","I aimed at their evidence or their warrant with a fact from the card","I weighed my point with one “even if” sentence","The rebuttal took about 60 seconds"], model:"As I understand it, the other side says six o’clock would cost nine thousand dollars a year for only fifteen people. Is that fair?"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“As I understand it, the other side says an early opening would cost nine thousand dollars a year for only about fifteen people, money that could fix the locker rooms. Is that fair? … I agree nine thousand is real money. But fifteen people asked before anyone offered it. When another pool tried it, about forty swimmers came every day after two months. That’s because early opening is the only time many shift workers can swim; after work, the pool is full of classes. And the locker rooms are already in next year’s budget. So even if the cost is real, it buys a pool that more of the town can actually use.”", label:"Model answer (about 60 seconds)"},
      "Your words will be different. Check especially the first ten seconds: would the other side say your summary was fair?"
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Answering a weaker version of their point","Restate it fairly, and ask “Is that fair?”"],["Answering the easiest point first","Answer the strongest point first"],["Stopping after “but”","Add “because” and “therefore”"],["Denying everything they said","Concede what is true, then weigh"],["Attacking the speaker","Aim at the evidence or the warrant"]]}
    ]},
    {h:"Key words", body:[
      {terms:["refutation","rapoports-rules","steelman","four-step-refutation","weighing"]}
    ]}
   ],
   try:[
    {id:"a1u11-l9-x1", after:1, type:"order", q:"Put Rapoport’s rules, as Dennett described them, in order.", items:[
      {t:"Restate their position so well they would thank you", why:"Start by showing you understand it at its best."},
      {t:"List points of agreement", why:"Then show where you agree."},
      {t:"Mention what you learned from them", why:"Then give them credit."},
      {t:"Only then, rebut or criticize", why:"Criticism comes last."}]},
    {id:"a1u11-l9-x2", after:1, type:"mcq", q:"What is a steelman?", options:[
      {t:"A very strong attack on the other side", why:"It is about how you restate their view, not how hard you attack."},
      {t:"The strongest, fairest version of the other side’s view", ok:true, why:"A steelman is the opposite of a straw man."},
      {t:"A speaker who never changes their mind, however good the other side’s arguments are", why:"That is stubbornness, not a steelman."},
      {t:"The judge in a debate", why:"A steelman has nothing to do with judging."}]},
    {id:"a1u11-l9-x3", after:2, type:"match", q:"Match each step of the four-step pattern with an example.", pairs:[
      ["They say…","“They say the new bus route saves time.”","It states their point fairly."],
      ["But…","“But it skips the hospital stop.”","It gives your answer in one sentence."],
      ["Because…","“Because the new route uses the highway.”","It gives your reason or evidence."],
      ["Therefore…","“So patients and staff would need two buses.”","It says why your answer matters for the decision."]]},
    {id:"a1u11-l9-x4", after:3, type:"match", q:"Match each rebuttal with where it aims.", pairs:[
      ["“That survey is from 2015. Things have changed.”","The evidence","It questions how current the figure is."],
      ["“That assumes the cheapest option is always best.”","The warrant","It names and questions the hidden link."],
      ["“If that’s true, shouldn’t we also close on Mondays?”","The warrant, taken further","It shows where the warrant leads."],
      ["“Speed matters, but so does getting it right.”","An opposing warrant","It sets a competing value beside theirs."]]},
    {id:"a1u11-l9-x5", after:4, type:"mcq", q:"Which sentence weighs, rather than denies?", options:[
      {t:"“That’s simply not true.”", why:"This denies, with no reason."},
      {t:"“Even if it costs more at first, the savings come back every week.”", ok:true, why:"It accepts part of their point and compares the size of the two effects."},
      {t:"“You don’t understand the issue.”", why:"This is an attack on the person."},
      {t:"“Let me talk about my own argument instead.”", why:"It changes the subject instead of comparing."}]},
    {id:"a1u11-l9-x6", after:4, type:"sort", q:"Is each one a useful weighing question?", buckets:["Useful for weighing","Not useful for weighing"], items:[
      {t:"How many people does each effect reach?", b:0, why:"The size of an effect matters."},
      {t:"How likely is each effect?", b:0, why:"An unlikely harm weighs less."},
      {t:"Which speaker is more popular?", b:1, why:"Popularity says nothing about the effects."},
      {t:"Can the harm be undone?", b:0, why:"Lasting harms weigh more."},
      {t:"Which side spoke first?", b:1, why:"Order says nothing about the effects."}]},
    {id:"a1u11-l9-x7", after:7, type:"mcq", q:"How did Nikhil start his rebuttal of the hot-desking plan?", options:[
      {t:"He said the numbers were wrong", why:"He accepted them and questioned the size of the saving later."},
      {t:"He restated Ana’s case and checked it", ok:true, why:"He followed Rapoport’s rules before he rebutted."},
      {t:"He gave his own plan for the office first", why:"His own suggestion came at the end."},
      {t:"He asked an expert to answer for him", why:"No expert is involved."}]},
    {id:"a1u11-l9-x8", after:8, type:"mcq", q:"The other side made three points: one strong, two weak. Which should you answer first?", options:[
      {t:"The weakest, so you win something quickly", why:"Ignoring the strongest point is a quiet straw man."},
      {t:"The strongest", ok:true, why:"It matters most to the decision, and listeners will be waiting for your answer to it."},
      {t:"None of them: give your own case instead", why:"Unanswered points stand."},
      {t:"Whichever one they made last, because people remember the last thing best", why:"Order of answering should follow importance, not memory."}]}
   ],
   apply:{intro:"Answer one argument this week, in a meeting, a discussion or a friendly debate, using a fair restatement and the four steps. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"One fair rebuttal", how:[
       "When someone makes an argument you disagree with, first restate it: “So your point is… Is that fair?”",
       "Name one thing you agree with.",
       "Answer with they say, but, because, therefore. Add “even if” if you can.",
       "Afterward, note how the other person reacted to your restatement. Don’t write names or private details."],
      write:"Their argument (short label)… My restatement… Their reaction… My four steps… My “even if”…"}],
    proof:"One real rebuttal that started with a fair restatement."},
   read:[{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.4 “Rebuttal: How to Respond to Opposing Arguments”", note:"Questioning evidence, questioning the warrant, taking it further, and arguing an opposing warrant."}]
  },
  /* ===================== LESSON 10 · Changing your mind well ===================== */
  {id:"a1u11-l10", title:"Changing your mind well", minutes:60,
   hook:{q:"Many articles say that correcting a false belief often makes people believe it more strongly: the “backfire effect”. A 2019 report on five experiments with more than 10,000 people tested 52 issues. How many corrections backfired?", options:["Most of them","About half","None of them","Only the ones about politics"], answer:2,
     reveal:"**None.** Thomas Wood and Ethan Porter found no corrections that triggered a backfire. Earlier studies had reported some cases, but the effect turned out to be much rarer than people thought. Evidence does move people, though often slowly. This lesson is about letting it move you, and saying so out loud without losing face."},
   goals:[
     "Explain what intellectual humility is, and what research has found about it",
     "Correct the myth that facts usually make people dig in",
     "Use “consider the opposite” and a confidence scale to update your views",
     "Say out loud that you have changed your mind, fully or partly, and help others do the same"
   ],
   learn:[
    {h:"Firm is not the same as stuck", body:[
      {lead:"Lesson 5 showed how to keep your view under pressure. This lesson is about the other half: letting it change when the reasons are good."},
      "The philosopher Karl Popper summed up his approach to knowledge in one sentence, often quoted as his motto: “I may be wrong and you may be right, and by an effort, we may get nearer to the truth.”",
      "In a good argument, both people may leave with different views from the ones they brought. That isn’t losing. It is the reason to argue at all (lesson 1).",
      {table:[["Firm","Stuck"],["Keeps a view when pushed without new reasons","Keeps a view whatever the reasons"],["Asks “What would change my mind?”","Says “Nothing would”"],["Changes when good evidence appears","Treats changing as defeat"]]}
    ]},
    {h:"Intellectual humility", body:[
      "Psychologists use the term [[intellectual-humility|intellectual humility]] for recognizing the limits of your own knowledge and appreciating other people’s intellectual strengths. It is not low confidence. It is knowing where your knowledge stops.",
      "Mark Leary and colleagues at Duke University published four studies on it in 2017. Among their findings:",
      {list:["More humble people were better at telling strong arguments from weak ones. This was true even on an everyday topic: the benefits of flossing your teeth.","They were less likely to judge a writer’s character, such as honesty or warmth, by whether they agreed with the writer’s view.","People on the political left and right had about the same levels of intellectual humility. So did religious and nonreligious people."]},
      "Tenelle Porter and Karina Schumann (2018) studied people in disagreements. The more humble ones were more willing to learn about the other side. They also chose to read more political views that differed from their own. In one experiment, people read that intelligence can grow with effort. This raised their intellectual humility, and that made them more open to other views."
    ]},
    {h:"How strong is this evidence?", body:[
      "These are a handful of studies, and most of their findings are correlations: humble people *also* tend to judge arguments better. That doesn’t show that becoming humbler causes better judgment. Porter and Schumann’s experiment is one step toward showing cause.",
      "So it is fair to say: intellectual humility is linked with fairer judgment of arguments and more openness to other views, and there is some early evidence that it can be encouraged. It is not fair to say that one article will make anyone humble."
    ]},
    {h:"The backfire myth", body:[
      "The idea that facts make people dig in has been widely repeated. If it were true, there would be little point in giving evidence to anyone who disagrees.",
      "Wood and Porter tested it carefully. Across five experiments, more than 10,100 participants and 52 issues, they found no correction that caused a [[backfire-effect|backfire]]. In general, corrections moved people toward the facts.",
      "That doesn’t mean one fact changes a deep belief. Beliefs tied to identity, values and friendships change slowly. But the lesson for arguing is hopeful: evidence, offered respectfully, usually helps a little and rarely hurts.",
      {warn:"The opposite mistake is also common: thinking that more facts, said louder, will always win. Respect, a fair restatement (lesson 9) and time usually matter as much as the facts."}
    ]},
    {h:"Two tools: consider the opposite, and a dial", body:[
      "In 1984, Charles Lord, Mark Lepper and Elizabeth Preston compared two instructions for judging new evidence. One asked people to be “as fair and unbiased as possible”. The other asked them to [[consider-the-opposite|consider the opposite]]: “What if the result had been the opposite? Would I judge this evidence the same way?” The second instruction reduced their bias more than the first.",
      "It works against [[confirmation-bias|confirmation bias]]: our habit of noticing evidence that supports what we already believe.",
      "A second tool: think of a belief as a dial, not a switch. Instead of “I’m right” or “I’m wrong”, ask “How sure am I, from 0 to 100?” Then let evidence move the dial. This is [[belief-updating|updating]].",
      {fig:'<svg viewBox="0 0 340 210"><rect class="d-panel" x="20" y="40" width="300" height="20" rx="10" stroke-width="2"/><text class="s" x="20" y="30">0 not sure</text><text class="s" x="320" y="30" text-anchor="end">100 certain</text><circle class="d-rose" cx="260" cy="50" r="13" stroke-width="2"/><text x="260" y="88" text-anchor="middle">before: 80</text><path class="d-ink" d="M250 104 Q 200 130 160 108" stroke-width="2" fill="none"/><rect class="d-gold" x="70" y="118" width="200" height="36" rx="10" stroke-width="2"/><text x="170" y="141" text-anchor="middle">new evidence</text><rect class="d-panel" x="20" y="170" width="300" height="20" rx="10" stroke-width="2"/><circle class="d-sage" cx="200" cy="180" r="13" stroke-width="2"/><text class="s" x="232" y="206">after: 60</text></svg>', alt:"Two horizontal scales from 0, not sure, to 100, certain. On the first, a marker at 80, labeled before. Between them, a box labeled new evidence. On the second scale, the marker has moved to 60, labeled after.", cap:"Evidence usually moves a belief part of the way, not from one end to the other."}
    ]},
    {h:"Your turn 1: set your dial", body:[
      {h:"Your turn 1"},
      "Choose one of these claims, or a low-stakes belief of your own (not a deeply personal one).",
      {list:["“Handwritten notes help people remember more than typed notes.”","“Working from home makes most people more productive.”","“Breakfast is the most important meal of the day.”"]},
      {ol:["Write how sure you are that it is true, from 0 to 100.","Consider the opposite: if it were false, what would you expect to see?","Write one piece of evidence that would move your dial down by 20, and one that would move it up by 20."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Claim: handwritten notes help people remember more than typed notes.\nMy dial: 70.\nIf it were false, I’d expect students who type to do as well on tests as students who write by hand, when the content is the same.\nDown by 20: several studies where typed notes did just as well.\nUp by 20: studies in different countries and subjects where handwriting did better, and an explanation of why.", label:"One learner’s notes"},
      "There is no right number. What matters is that you named what would move it. If you couldn’t think of anything that would move your dial down, that is worth noticing."
    ]},
    {h:"Saying it out loud", body:[
      {lead:"Changing your mind in private is half the skill. Saying so is the other half."},
      {table:[["Situation","You could say"],["Fully changed","“You’ve changed my mind. The numbers are clearer than I thought.”"],["Partly changed","“I still think we need a rule, but I’m less sure it should be this strict.”"],["Less sure","“I hadn’t thought of that. I’m less sure now.”"],["Need time","“That’s a good point. Let me check it and come back to you tomorrow.”"]]},
      {list:["**Give the reason:** “I changed my view because of the safety data.” That shows it was evidence, not pressure.","**Give credit:** “Thanks, Thandiwe. That was the piece I was missing.”","**Be specific:** say which part changed and which didn’t."]}
    ]},
    {h:"When not to change", body:[
      "Not every push is a reason. Hold your view, politely, when the only new things are:",
      {list:["**Volume or repetition.** Hearing a claim many times makes it feel true. Digital Foundations, Unit 6 (“Spotting misinformation”), calls this the [[illusory-truth-effect|illusory truth effect]].","**Numbers of people, without reasons.** That is the bandwagon (lesson 3).","**Status alone.** A senior person’s view deserves a hearing. It still needs reasons.","**Tiredness.** “Let’s decide tomorrow” is better than agreeing to end the talk."]}
    ]},
    {h:"Helping others change", body:[
      {list:["**Leave a way out.** “Given what we knew last month, your plan made sense.”","**Don’t demand an admission.** “So you admit you were wrong?” makes people defend their old view.","**Welcome the update.** “That’s generous of you. Thanks.”","**Give it time.** Many people change their minds after the conversation, not during it."]},
      "Notice that these are the same moves that keep a disagreement an argument, not a quarrel (lesson 1)."
    ]},
    {h:"Worked example: the cashless fair", body:[
      "Yusuf, the treasurer of a school parents’ group, argued that this year’s fair should take cards only, no cash. Teresa disagreed.",
      {ex:"Teresa: “Last year about a third of our sales were cash, and many of those were grandparents and children with pocket money. If we go card-only, we may lose most of those sales.”\nYusuf: “I hadn’t looked at who paid cash. That changes things. I still think cash is a lot of work to count and carry, so I’m not going all the way. Could we take cards everywhere, and cash at two tables only? Thanks, Teresa. The grandparents were the part I was missing.”", label:"Yusuf updates, partly"},
      "Yusuf named what changed his mind, said which part he still held, offered a new plan and gave credit. Nobody “won”, and the fair got a better plan."
    ]},
    {h:"Your turn 2: graceful updates", body:[
      {h:"Your turn 2"},
      "Rewrite each line so that the speaker changes their mind gracefully: with a reason, specific about what changed, and with credit where it fits.",
      {ol:["“Fine. Whatever. You win.”","“OK, maybe you have a point, but I was basically right.”","“So you admit your plan was wrong?” (Said to someone who has just changed their mind.)"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Model rewrites for Your turn 2.**",
      {ol:["“You’ve changed my mind. The waiting-list numbers are clearer than I expected. Thanks for bringing them.”","“You’re right about the cost, and I was wrong there. I still think the timing works, so let’s keep that part.”","“Thanks for being open about it. With the new numbers, your updated plan makes sense to me.”"]}
    ]},
    {h:"Your turn 3: change your mind out loud", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u11-l10-s1", t:"Your turn 3: an honest update", prompt:"You argued for the plan on the card. Now you have heard new information. In about 45 seconds, say how your view has changed (fully or partly), give the reason, say what you still think, credit the person who raised it, and suggest what to do next.", seconds:45, textLabel:"Your card", text:"**What you argued last week:** your apartment building should replace the old washing machines with cheaper new ones, model A, to save $1,200.\n\n**New information from your neighbor Tobiah:** model A uses about twice as much water. Over five years, the extra water would cost about $1,500. Model B costs $1,200 more but uses less water.\n\n**What you still think:** the old machines must go soon; two have broken this year.\n\n**Your task (about 45 seconds):** say how your view changed and why, and what you still think. Give credit to Tobiah, and suggest a next step.", rubric:["I said clearly how my view had changed, fully or partly","I gave the reason: the water cost","I said what I still think","I gave credit to the person who raised it","I suggested a next step","The update took about 45 seconds"], model:"Tobiah’s numbers have changed my mind about which machines to buy. I hadn’t looked at the water."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Tobiah’s numbers have changed my mind about which machines to buy. I hadn’t looked at the water. If model A costs about fifteen hundred dollars more in water over five years, the twelve hundred we’d save at the start disappears. So I now think model B is the better deal. I still think we need to replace them soon: two machines broke this year. Thanks, Tobiah. That was the part I missed. Could we ask for a price for model B this week and decide at the next meeting?”", label:"Model answer (about 45 seconds)"},
      "Listen to your tone: did it sound like a defeat, or like a better decision? The words are the same either way; the tone decides how others hear it."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Treating a change of mind as defeat","Say why: “because of the new numbers”"],["Changing because of pressure, not reasons","Ask: is there a new reason, or just more volume?"],["All or nothing","Move the dial: say which part changed"],["Making others admit they were wrong","Leave a way out, and welcome the update"],["Thinking facts always make people dig in","Evidence usually helps a little; respect and time help too"]]}
    ]},
    {h:"Key words", body:[
      {terms:["intellectual-humility","backfire-effect","consider-the-opposite","belief-updating","confirmation-bias"]}
    ]}
   ],
   try:[
    {id:"a1u11-l10-x1", after:0, type:"sort", q:"Is each behavior firm or stuck?", buckets:["Firm","Stuck"], items:[
      {t:"Keeping a view when pushed with no new reason", b:0, why:"Pressure alone is not a reason to change."},
      {t:"Answering “What would change your mind?” with “Nothing”", b:1, why:"No evidence could move the view."},
      {t:"Changing a view when good new evidence appears", b:0, why:"Firm views still respond to reasons."},
      {t:"Treating any change of mind as losing", b:1, why:"It turns arguments into contests."}]},
    {id:"a1u11-l10-x2", after:1, type:"mcq", q:"In Leary and colleagues’ studies, what did people higher in intellectual humility do better?", options:[
      {t:"Win more arguments", why:"The studies were about judging arguments, not winning them."},
      {t:"Tell strong arguments from weak ones", ok:true, why:"They did this even with arguments about the benefits of flossing."},
      {t:"Remember more facts about politics", why:"That was not what was measured."},
      {t:"Speak more confidently in public", why:"Intellectual humility is not about speaking confidence."}]},
    {id:"a1u11-l10-x3", after:1, type:"mcq", q:"What did Leary and colleagues find about intellectual humility in different groups?", options:[
      {t:"Liberals were much humbler than conservatives", why:"They found essentially no difference."},
      {t:"Religious people were much less humble", why:"They found essentially no difference."},
      {t:"Levels were about the same across political and religious groups", ok:true, why:"Leary said they didn’t find “a shred of evidence” of a difference."},
      {t:"Only scientists and other researchers showed any real intellectual humility", why:"The studies didn’t compare jobs."}]},
    {id:"a1u11-l10-x4", after:2, type:"mcq", q:"Which is the fairest summary of the evidence on intellectual humility?", options:[
      {t:"It is proven that becoming humbler makes everyone judge better", why:"Most findings are correlations; this claims too much."},
      {t:"It is linked with fairer judgment, and may be possible to encourage", ok:true, why:"This matches the strength of the evidence."},
      {t:"There is no research on it at all, so nothing can be said about it", why:"There are several published studies."},
      {t:"It makes people less confident", why:"It is about knowing where your knowledge stops, not low confidence."}]},
    {id:"a1u11-l10-x5", after:3, type:"mcq", q:"What did Wood and Porter find about the backfire effect?", options:[
      {t:"It happened on most issues", why:"They found no correction that caused it."},
      {t:"No correction triggered it", ok:true, why:"Across 52 issues and more than 10,100 people, corrections generally moved people toward the facts."},
      {t:"It only happened with older people", why:"They found no backfire in any group they tested."},
      {t:"Facts never change anyone’s mind about anything", why:"The opposite: corrections generally helped."}]},
    {id:"a1u11-l10-x6", after:4, type:"mcq", q:"In Lord, Lepper and Preston’s study, which instruction reduced bias more?", options:[
      {t:"“Be as fair and unbiased as possible”", why:"This helped less."},
      {t:"“Consider the opposite”", ok:true, why:"Imagining the opposite result reduced bias more than asking for fairness."},
      {t:"“Trust your first impression”", why:"That was not one of the instructions."},
      {t:"“Ask an expert before you decide anything about the evidence”", why:"That was not one of the instructions."}]},
    {id:"a1u11-l10-x7", after:8, type:"match", q:"Match each situation with a fitting thing to say.", pairs:[
      ["You now fully agree","“You’ve changed my mind. The numbers are clearer than I thought.”","It is a full update, with the reason."],
      ["You agree with part","“I still think we need a rule, but I’m less sure it should be this strict.”","It is a partial update that says which part changed."],
      ["You need to check","“Good point. Let me check it and come back to you.”","It is an honest delay, not a refusal."]]},
    {id:"a1u11-l10-x8", after:9, type:"sort", q:"Is each one a good reason to change your mind, or not a reason?", buckets:["Good reason","Not a reason"], items:[
      {t:"New, reliable figures that contradict your view", b:0, why:"Evidence is exactly what should move your dial."},
      {t:"The same claim repeated more loudly", b:1, why:"Repetition makes things feel true without making them true."},
      {t:"A warrant you hadn’t thought of, that makes sense", b:0, why:"A new reason is a reason."},
      {t:"Everyone else in the room agreeing", b:1, why:"That is the bandwagon, unless they give reasons."},
      {t:"Being tired and wanting to go home", b:1, why:"Better to say, “Let’s decide tomorrow.”"}]}
   ],
   apply:{intro:"This week, notice one moment when your view moves, even a little, and say so out loud. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"One honest update", how:[
       "In a discussion, listen for a reason or a fact you hadn’t considered.",
       "Ask yourself: how sure was I, from 0 to 100? How sure am I now?",
       "Say out loud what changed and why, and give credit if someone helped.",
       "Afterward, note how people responded. Don’t write names or private details."],
      write:"The topic (short label)… My dial before… What I heard… My dial after… What I said… How people responded…"}],
    proof:"One time you said out loud that your view had changed, with the reason."},
   read:[{book:"commprac", where:"Chapter 3 “Ethics”, Section 3.4 “Your Responsibility to Be Skeptical”", note:"Background reading: why a listener has a duty to question claims, including the ones they already agree with."}]
  },
  /* ===================== LESSON 11 · Practice: a recorded mini-debate ===================== */
  {id:"a1u11-l11", title:"Practice: a recorded mini-debate", minutes:75,
   hook:{q:"Before a mini-debate, the audience voted: 12 for the motion, 10 against, 8 undecided. After: 14 for, 15 against, 1 undecided. Which side changed more minds?", options:["The side for the motion, because it started ahead","The side against the motion","Neither: the votes are almost the same","You can’t tell without knowing who spoke first"], answer:1,
     reveal:"**The side against.** It gained 5 votes; the side for gained 2. Counting the change, not the final total, is fairer, because many people arrive with a view. In this lesson you plan and record your own side of a mini-debate: an opening, a rebuttal and a closing. Then you repeat your starting recording from lesson 1 and compare the two."},
   goals:[
     "Plan one side of a debate on a card, with warrants and likely objections",
     "Record a 90-second opening speech for your side",
     "Record a rebuttal and a closing against the other side’s opening",
     "Repeat your starting recording and compare the two takes"
   ],
   learn:[
    {h:"Putting it together", body:[
      {lead:"Each lesson gave you one tool. A debate uses most of them in a few minutes."},
      {table:[["Part","Tools from this unit"],["Planning","Claim, grounds, warrant, qualifier and “unless” (lesson 2); critical questions for your own case (lesson 4)"],["Opening","A fair definition, your line and two arguments (lesson 8)"],["Rebuttal","A fair restatement, four steps, weighing (lesson 9); questions instead of labels for fallacies (lesson 3)"],["Tone","Polite and firm (lesson 5); an argument, not a quarrel (lesson 1)"],["Afterward","Moving your dial, and saying so (lesson 10)"]]},
      "You will play one side of the mini-debate from lesson 8, on your own: an opening, then a rebuttal and closing against a written speech from the other side."
    ]},
    {h:"The motion and the facts", body:[
      "The motion is: **This town would make its main shopping street car-free on Saturdays.** The town and all the figures are invented. Both sides can use every fact.",
      {ex:"Residents’ survey (400 people): 52% for, 38% against, 10% unsure.\nStore owners on the street: 6 of 30 for, 15 against, 9 unsure.\nSummer trial (4 Saturdays): about 18% more people walking on the street. Cafés reported higher sales. Two stores that sell heavy goods (hardware, furniture) reported lower sales.\nDeliveries: allowed before 10 a.m.\nDisabled parking: 4 spaces would move about 150 meters to a side street.\nBuses: one route would go around the street, adding about 4 minutes.\nParking garage: 300 meters away, 200 spaces, usually about half empty on Saturdays.", label:"The fact card"},
      "Choose a side now. If you can, choose the side you agree with less. Lesson 8 explained why: arguing it from the inside is one of the best ways to understand it."
    ]},
    {h:"Your turn 1: plan your side", body:[
      {h:"Your turn 1"},
      "Plan your side on one card, in key words, not full sentences:",
      {list:["**Definition:** what “car-free on Saturdays” means (hours? deliveries? exceptions?);","**Your line** in one sentence;","**Two arguments,** each with grounds from the card and the warrant said in a few words;","**A qualifier** and one “unless” for your main claim;","**The other side’s two strongest arguments,** stated fairly, and your answer to each;","**One “even if”** sentence."]},
      "A checklist is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Check your card against this list.**",
      {list:["The definition is fair: a reasonable person on the other side would accept it.","Your line fits in one sentence.","Each argument has a fact from the card and a warrant (“that matters because…”).","You have a qualifier (“for most visitors”, “probably”) and an “unless”.","You wrote the other side’s strongest arguments, not their weakest.","Your “even if” compares the size of two effects."]},
      "If one line is missing, add it now. Ask your own case the critical questions from lesson 4: how many cases, could something else explain it, how are the places different?"
    ]},
    {h:"Your turn 2: the opening speech", body:[
      {h:"Your turn 2"},
      "Record your opening speech from your card.",
      {lab:"speak", task:"a1u11-l11-s1", t:"Your turn 2: opening speech", prompt:"Give the opening speech for your side of the motion, in about 90 seconds. Greet the chair and audience, define the motion fairly, state your line, give two arguments with facts from the card and their warrants, use a qualifier or an “unless”, and end with a one-sentence summary.", seconds:90, textLabel:"Your card", text:"**Motion:** This town would make its main shopping street car-free on Saturdays.\n\n**The facts (invented):**\n\n- Residents’ survey (400): 52% for, 38% against, 10% unsure.\n\n- Store owners (30): 6 for, 15 against, 9 unsure.\n\n- Summer trial: about 18% more people walking; cafés’ sales up; two stores selling heavy goods reported lower sales.\n\n- Deliveries allowed before 10 a.m.\n\n- 4 disabled parking spaces move about 150 meters to a side street.\n\n- One bus route goes around the street: about 4 minutes longer.\n\n- Parking garage 300 meters away, 200 spaces, usually about half empty on Saturdays.\n\n**Your opening (about 90 seconds):** greet the chair and audience, define the motion fairly and give your line. Then give two arguments, each with a fact and its warrant. Use a qualifier or an “unless”, and end with a one-sentence summary.", rubric:["I defined the motion fairly","I stated my side’s line in one sentence","I gave two arguments, each with a fact from the card","I said the warrant for at least one argument","I used a qualifier or an “unless”","I finished with a one-sentence summary in about 90 seconds (75 to 105)"], model:"Chair, friends. By car-free on Saturdays, we mean from ten in the morning to six in the evening, with deliveries before ten."},
      "Play it back once and use the rubric. A model opening for the side for the motion is at the start of the next part."
    ]},
    {h:"Model opening (for)", body:[
      {ex:"“Chair, friends. By ‘car-free on Saturdays’, we mean from ten in the morning to six in the evening, with deliveries allowed before ten and the disabled parking moved to the nearest side street. Our line: on the one day most people come to shop for pleasure, the street should belong to people on foot.\nFirst, people came. In the summer trial, about eighteen percent more people walked on the street. That matters because, for most stores, more people passing means more people coming in. The cafés already saw it in their sales.\nSecond, parking isn’t lost, it moves. The garage is three hundred meters away and usually half empty on Saturdays. So drivers can still come; they walk the last few minutes.\nWe aren’t saying every store will gain. Stores selling heavy goods may lose some sales unless we offer pickup from the side street, and we propose that.\nSo: more people, the same parking a short walk away, and help for the stores that need it.”", label:"Model opening, for the motion (about 90 seconds)"},
      "Notice the qualifier (“We aren’t saying every store will gain”) and the “unless”. They make the speech harder to attack, not weaker. If you argued against, your opening might stress the store owners’ vote, heavy goods, the disabled parking and the bus delay."
    ]},
    {h:"Your turn 3: rebuttal and closing", body:[
      {h:"Your turn 3"},
      "Now answer the other side. Read the opening on the card that argues **against your side**. Then record a rebuttal and a closing.",
      {lab:"speak", task:"a1u11-l11-s2", t:"Your turn 3: rebuttal and closing", prompt:"Answer the other side’s opening on the card, in about 90 seconds: about 60 seconds of rebuttal and about 30 seconds of closing. Restate their strongest argument fairly, concede what is true, answer it with the four steps, weigh with “even if”, and answer any fallacy with a question, not a label. Then close: the main clash and why your side wins it, with no new arguments.", seconds:90, textLabel:"The other side’s opening", text:"**If you argued FOR, answer this (against):**\n\n“Half of the store owners on this street are against this plan, and they know their customers. The two stores selling heavy goods lost sales in the trial: you can’t carry a bookcase 300 meters. Disabled drivers would park 150 meters away. And honestly, either we keep the street open to cars, or we watch it turn into a street of cafés and nothing else.”\n\n**If you argued AGAINST, answer this (for):**\n\n“The trial brought about 18% more people onto the street, and cafés sold more. The parking garage is half empty on Saturdays, so nobody loses parking. And every successful town center has done this, so we should too.”\n\n**Your rebuttal and closing (about 90 seconds):** restate their strongest argument fairly, concede what is true, and answer with the four steps and an “even if”. Answer any fallacy with a question. Then close on the main clash.", rubric:["I restated their strongest argument fairly","I conceded something true","I used the four steps (they say, but, because, therefore)","I weighed with an “even if” sentence","I answered a fallacy with a question, not a label","My closing named the main clash and added no new arguments"], model:"Their strongest point is the heavy-goods stores. They lost sales in the trial, and that’s real."},
      "A model rebuttal and closing (for the motion) is at the start of the next part."
    ]},
    {h:"Model rebuttal and closing (for)", body:[
      {ex:"“Their strongest point is the heavy-goods stores. They lost sales in the trial, and that’s real. They say you can’t carry a bookcase three hundred meters. But you wouldn’t have to, because the side street is closer, and we’ve proposed pickup there. Therefore those stores keep their customers, and they get the extra people walking past.\nOn disabled parking: they’re right that 150 meters is farther. Even if it is, the spaces stay, and we could add more on the side street than the four we move. That’s a real cost, but a small one next to eighteen percent more people on the street.\nThey also said it’s either cars, or a street of nothing but cafés. Are those really the only two options? The trial was four Saturdays, and every store on the street was still open.\nSo the main clash is this: does a car-free Saturday help the street, or hurt it? The trial says more people came, and the stores that struggled can be helped. That’s why we propose.”", label:"Model rebuttal and closing (about 90 seconds)"},
      "The model concedes twice, uses the four steps once in full, weighs with “even if”, answers the false dilemma with a question, and closes on one clash. If you argued against, you might answer the bandwagon (“every successful town”) with “Is it right for our street?” and question the warrant that more walkers means more sales for every store."
    ]},
    {h:"The same task, again", body:[
      {lead:"Now repeat the starting task from lesson 1."},
      "The card and the task are the same as in lesson 1: the community center newsletter, in about 90 seconds. This time, you may plan for a minute first: your claim with a qualifier, one reason with its warrant, the other side’s strongest point, and your answer.",
      {lab:"speak", task:"a1u11-l1-s0-after", t:"Final recording: the newsletter question", prompt:"Give your view on the question on the card in about 90 seconds. Say which side you take, give a reason with evidence from the card and say why it supports your side, then state the strongest point on the other side fairly and answer it calmly. This is the same task as your starting recording in lesson 1.", seconds:90, textLabel:"The question and the facts", text:"**The question (an invented case):** should the Maple Street Community Center replace its printed monthly newsletter with an email newsletter?\n\n**Facts both sides agree on**\n\n- The printed newsletter costs about $540 a month to print and deliver: about $6,500 a year.\n\n- An email newsletter service would cost about $30 a month.\n\n- In a survey of 300 members, 58% said they read the printed newsletter most months.\n\n- 71% of members have an email address on file with the center.\n\n- About one member in four is over 70. Some older members have said they don’t use email.\n\n- Volunteers deliver the printed copies. Some say it is how they meet their neighbors.\n\n- The email version could link straight to class sign-ups.\n\n**Your task (about 90 seconds):** say which side you take, give at least one reason with evidence from this card, say why that evidence supports your side, and answer the strongest point on the other side.", compare:"a1u11-l1-s0", rubric:["I said which side I take in my first two sentences","I gave at least one reason with evidence from the card","I said why the evidence supports my side","I stated the other side’s strongest point fairly","I answered it calmly, without attacking anyone","The talk took about 90 seconds (75 to 105)"], model:"I think the center should probably move to email, but not for everyone. The printed newsletter costs about sixty-five hundred dollars a year."},
      "Play both takes, the start and this one, one after the other. A model and a model comparison are at the start of the next part."
    ]},
    {h:"Compare the two takes", body:[
      {ex:"“I think the center should probably move to email, but not for everyone. The printed newsletter costs about sixty-five hundred dollars a year, and email would cost under four hundred. That matters because the money could pay for more classes, which is what the center is for. Seventy-one percent of members already have an email address on file, and the email could link straight to sign-ups.\nThe strongest point on the other side is the older members. About one in four is over seventy, and some don’t use email. That’s real, and we shouldn’t leave them out. So even if we switch, we should keep a small print run for members who ask, and the volunteers could still deliver those. That would keep most of the savings and nobody would lose the newsletter. Before we decide, I’d like us to ask the older members directly what they’d prefer. So: email for most, print for those who want it.”", label:"Model final take (about 90 seconds)"},
      {ex:"Start: I said “email is obviously better” and gave the cost, but not why it mattered. I said older people should “just learn”, which sounded dismissive. No qualifier.\nFinal: claim with “probably”, the cost with a warrant (more classes), the other side’s strongest point stated fairly, a concession and an “even if” plan.\nImproved: the warrant, the fair restatement, the calmer tone.\nKeep practicing: I still rushed the numbers.", label:"Model comparison (one learner’s notes)"},
      "Every comparison is different. Small, specific changes are real progress. If you took the other side in the final take, that is fine too: what matters is how you argued."
    ]},
    {h:"Keeping the skill", body:[
      "You argue, discuss and decide things with other people every week. Some habits to keep:",
      {list:["**Ask “Why do you think so?”** before you answer.","**Say your warrant** when people agree on the facts but still disagree.","**Answer fallacies with questions,** not labels.","**Restate the other side** until they say “Yes, that’s it.”","**Move your dial,** and say so out loud when you do."]},
      "A fast discussion often asks you to speak without much preparation. You will practice that next, in Unit 12 (“Stories, impromptu speaking and nerves”)."
    ]},
    {h:"Key words from the unit", body:[
      {terms:["warrant","qualifier","steelman","four-step-refutation","weighing","intellectual-humility"]}
    ]}
   ],
   try:[
    {id:"a1u11-l11-x1", after:0, type:"match", q:"Match each part of a debate speech with the lesson tool that fits it best.", pairs:[
      ["Defining the motion","A fair definition a reasonable person would accept","Lesson 8 covers fair definitions."],
      ["Answering the other side","Restate fairly, then four steps","Lesson 9 covers fair restatement and the four steps."],
      ["Making your claim harder to attack","A qualifier and an “unless”","Lesson 2 covers qualifiers and the “unless”."],
      ["Hearing “Either… or…”","Ask: “Are those the only two options?”","Lesson 3 covers answering a fallacy with a question."]]},
    {id:"a1u11-l11-x2", after:1, type:"mcq", q:"Using the fact card, which is a warrant for the side for the motion?", options:[
      {t:"“About 18% more people walked on the street during the four Saturdays of the trial.”", why:"That is grounds: a fact."},
      {t:"“More people passing usually means more people coming into stores.”", ok:true, why:"It links the fact (more walkers) to the claim (good for the street)."},
      {t:"“The town should make the street car-free.”", why:"That is the claim."},
      {t:"“Probably”", why:"That is a qualifier."}]},
    {id:"a1u11-l11-x3", after:1, type:"mcq", q:"Which is the fairest statement of the strongest argument against the motion?", options:[
      {t:"“They just hate cyclists.”", why:"It is a straw man and an attack."},
      {t:"“Some stores that sell heavy goods lost sales, and customers may not carry heavy items 300 meters.”", ok:true, why:"It uses a fact from the card and a clear reason, stated fairly."},
      {t:"“They want everyone to drive everywhere, all the time, even for short trips around the corner.”", why:"It is an extreme version of their view."},
      {t:"“A few people disagree.”", why:"It is too weak: 15 of 30 store owners are against."}]},
    {id:"a1u11-l11-x4", after:3, type:"mcq", q:"You argue for the motion. Which sentence is a good qualifier?", options:[
      {t:"“Every store will gain.”", why:"It is too strong; the trial shows some stores lost sales."},
      {t:"“We aren’t saying every store will gain.”", ok:true, why:"It limits the claim to what the evidence supports."},
      {t:"“Cars are terrible.”", why:"That is not a qualifier, and not about this street."},
      {t:"“Obviously this is right.”", why:"The opposite of a qualifier; and 38% of residents are against."}]},
    {id:"a1u11-l11-x5", after:5, type:"mcq", q:"The other side says, “Every successful town center has done this, so we should too.” What is the best reply?", options:[
      {t:"“That’s a bandwagon fallacy.”", why:"It is a label, and a question works better."},
      {t:"“Is it right for our street, with our stores?”", ok:true, why:"This question points at the gap without a label."},
      {t:"“No, they haven’t.”", why:"It is a flat denial, with no evidence."},
      {t:"“You always exaggerate everything you say in these debates.”", why:"It is an attack on the person."}]},
    {id:"a1u11-l11-x6", after:7, type:"sort", q:"Does each belong in a closing speech?", buckets:["Belongs in a closing","Doesn’t belong in a closing"], items:[
      {t:"The main clash, in one sentence", b:0, why:"A closing sums up what the debate was about."},
      {t:"Why your side wins that clash", b:0, why:"This is the closing’s main job."},
      {t:"A brand-new argument", b:1, why:"New arguments in the last speech can’t be answered."},
      {t:"A short final summary line", b:0, why:"Listeners remember the last line."},
      {t:"An attack on the other speaker", b:1, why:"Aim at arguments, not people."}]},
    {id:"a1u11-l11-x7", after:9, type:"mcq", q:"Why does the final recording use the same task as the starting one?", options:[
      {t:"So you can compare the two takes and hear what changed", ok:true, why:"The same task makes the comparison fair."},
      {t:"Because there was no time to write a new one", why:"The repeat is on purpose."},
      {t:"So you can memorize the answer word for word before the second recording", why:"The goal is to argue well, not to memorize."},
      {t:"Because the first take was wrong", why:"The first take is a starting point, not a mistake."}]},
    {id:"a1u11-l11-x8", after:9, type:"mcq", q:"In your final take, you argue for a different side from your starting take. What does that mean?", options:[
      {t:"Your final take doesn’t count", why:"What matters is how you argued, not which side."},
      {t:"Nothing bad: the comparison is about how you argued", ok:true, why:"Changing sides after thinking about it can be a sign of lesson 10’s skill."},
      {t:"You should record it again on your first side", why:"There is no need."},
      {t:"Your first take was a quarrel", why:"Which side you took says nothing about that."}]}
   ],
   apply:{intro:"Use this unit in a real discussion or debate this week: a meeting, a class, a family decision or a friendly debate. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"One real discussion or debate, prepared", how:[
       "Choose a real question that you will discuss with others soon, or run the mini-debate from lesson 8 with friends.",
       "Plan your view on a card: claim with a qualifier, grounds, warrant, an “unless”, the other side’s strongest point and your answer.",
       "In the discussion, restate the other side fairly before you answer it.",
       "Afterward, note one tool that helped and one thing to practice. Don’t write names or private details."],
      write:"The question (short label)… My claim and warrant… The other side’s strongest point… How I restated it… One tool that helped… One thing to practice…"}],
    proof:"A recorded opening, a recorded rebuttal and closing, and two takes of the same opinion task to compare."},
   read:[{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Sections 7.2 to 7.4", note:"A review of the unit’s main ideas: warrants, fallacies and rebuttal."}]
  },
  ],
  cpBank:[
   {id:"a1u11-cp01", lesson:"a1u11-l1", level:2, q:"A neighbor says, “You’re always so negative.” You want to keep the talk about the question of where to put the new bench. What do you say first?", options:[
     {t:"“And you’re always so pushy.”", why:"A counterattack turns it into a quarrel."},
     {t:"“Let’s leave that aside. Where would the bench be most useful?”", ok:true, why:"It sets the label aside and names the question."},
     {t:"“Fine, put it wherever you like.”", why:"It ends the talk without settling anything."},
     {t:"“I’m not negative, I promise. Ask anyone.”", why:"Defending yourself keeps the focus on you."}]},
   {id:"a1u11-cp02", lesson:"a1u11-l2", level:2, q:"“We should hire Lena. She went to a famous university.” Which is the warrant?", options:[
     {t:"We should hire Lena", why:"That is the claim."},
     {t:"She went to a famous university", why:"That is the grounds."},
     {t:"Famous universities produce better staff", ok:true, why:"It is the hidden link, and one worth questioning."},
     {t:"The word “probably”, which the speaker left out", why:"That would be a qualifier, and the speaker doesn’t say it."}]},
   {id:"a1u11-cp03", lesson:"a1u11-l3", level:2, q:"“My grandfather smoked and lived to 95, so smoking can’t be that bad.” What is the main problem?", options:[
     {t:"It attacks the person", why:"No one is attacked."},
     {t:"One case is used as proof of a general rule", ok:true, why:"It is a hasty generalization from one example."},
     {t:"It offers only two options", why:"There is no either-or choice here."},
     {t:"It appeals to tradition: smoking was normal then", why:"It doesn’t appeal to habit."}]},
   {id:"a1u11-cp04", lesson:"a1u11-l4", level:2, q:"A celebrity on a talk show says one brand of solar panels is the best value. Which critical question matters most?", options:[
     {t:"Is the celebrity an expert on solar panels?", ok:true, why:"This is the field question, because fame in one area isn’t expertise in another."},
     {t:"Is the celebrity well liked?", why:"Popularity isn’t expertise."},
     {t:"Was the show watched by many people?", why:"Audience size doesn’t test the claim."},
     {t:"Did the celebrity speak clearly and with confidence?", why:"Confidence isn’t evidence."}]},
   {id:"a1u11-cp05", lesson:"a1u11-l5", level:2, q:"Which reply shows partial agreement and a clear disagreement?", options:[
     {t:"“You’re completely right, it’s cheaper and better in every way.”", why:"It shows agreement only, with no disagreement."},
     {t:"“True, it’s cheaper. But it breaks more often.”", ok:true, why:"It agrees with part, then signals the disagreement with a reason."},
     {t:"“That’s nonsense.”", why:"It is too hard, and it gives no reason."},
     {t:"“Whatever.”", why:"It is too soft, and it gives no view."}]},
   {id:"a1u11-cp06", lesson:"a1u11-l6", level:2, q:"Which contribution connects two points?", options:[
     {t:"“That fits with Omar’s point about the budget.”", ok:true, why:"It links two things already said."},
     {t:"“I agree with that, and I think we should do it.”", why:"It only agrees and doesn’t connect two points."},
     {t:"“What do you mean by ‘later’?”", why:"It is a question, not a connection."},
     {t:"“I see it differently.”", why:"It is a disagreement, not a connection."}]},
   {id:"a1u11-cp07", lesson:"a1u11-l7", level:2, q:"You lead a discussion. Three people have done most of the talking. What is the best next move?", options:[
     {t:"End the meeting", why:"It doesn’t fix the balance."},
     {t:"Invite a quiet member by name with an easy question", ok:true, why:"It makes room without embarrassing anyone."},
     {t:"Tell the three people to stop talking", why:"It embarrasses them."},
     {t:"Give your own view at length first", why:"The leader looks after the process, not the content."}]},
   {id:"a1u11-cp08", lesson:"a1u11-l8", level:2, q:"In British Parliamentary debate, which minutes of a speech are protected from points of information?", options:[
     {t:"The first and the last minute", ok:true, why:"Points are allowed between minute 1 and minute 6."},
     {t:"The whole speech", why:"Points are allowed in the middle five minutes."},
     {t:"Only the middle minute", why:"The middle is when points are allowed."},
     {t:"None: points can be offered at any time, as often as the other side likes", why:"The first and last minute are protected."}]},
   {id:"a1u11-cp09", lesson:"a1u11-l9", level:2, q:"Before you criticize someone’s argument, Rapoport’s rules say you should first…", options:[
     {t:"find its weakest point and answer that first", why:"That leads to a straw man."},
     {t:"restate it so well they would thank you", ok:true, why:"This is the first of the four rules."},
     {t:"ask an expert", why:"That is not one of the rules."},
     {t:"list its fallacies", why:"That is not one of the rules."}]},
   {id:"a1u11-cp10", lesson:"a1u11-l10", level:2, q:"Which is the fairest statement about the “backfire effect”?", options:[
     {t:"Facts usually make people believe false claims more strongly", why:"Wood and Porter found no backfire in 52 issues."},
     {t:"Large tests found it to be rare", ok:true, why:"This matches the evidence."},
     {t:"It has never been studied", why:"It has been studied a lot."},
     {t:"It happens to everyone who hears a correction", why:"That is the opposite of the finding."}]},
   {id:"a1u11-cp11", lesson:"a1u11-l11", level:2, q:"Before the debate: 20 for, 15 against, 10 undecided. After: 22 for, 21 against, 2 undecided. Which side changed more minds?", options:[
     {t:"For, because it finished ahead", why:"It gained only 2."},
     {t:"Against", ok:true, why:"It gained 6 votes, more than “for” gained."},
     {t:"Neither", why:"Both sides gained, but not equally."},
     {t:"You can’t tell from votes, only from what the judges say at the end of the debate", why:"The change in votes shows it."}]},
   {id:"a1u11-cp12", lesson:"a1u11-l11", level:3, q:"In a debate, the other side’s strongest point is partly true. What is the best answer?", options:[
     {t:"Deny all of it firmly, so you don’t look weak", why:"Listeners will notice what is true in it."},
     {t:"Concede what is true, then weigh the two", ok:true, why:"A concession plus weighing is believable and strong."},
     {t:"Ignore it and talk about something else", why:"Unanswered points stand."},
     {t:"Call it a fallacy", why:"A partly true point isn’t a fallacy."}]}
  ],
  codex:[
   {id:"arguments-and-quarrels", title:"Arguments and quarrels", aka:["argument vs quarrel","eristic dialogue","persuasion dialogue","reasoning together"], tags:["speaking","argument","discussion"], summary:"The difference between an argument (a claim with reasons, aimed at a better answer) and a quarrel (a fight aimed at the person), and how to turn one back into the other.",
    levels:{
     starter:["In everyday English, “an argument” often means a fight. In careful speaking, an **argument** is a claim with reasons: “We should leave at six, because the roads are busy after seven.”",
      "A **quarrel** is different. People attack each other, use words like “always” and “never”, bring up old cases and keep score. Reasons stop mattering.",
      {key:"The fastest way back from a quarrel: name the question you are deciding, and ask, “Why do you think so?”"}],
     builder:["The philosophers Douglas Walton and Erik Krabbe (1995) described six main kinds of dialogue, each with its own goal: persuasion, inquiry, information-seeking, negotiation, deliberation and the eristic dialogue, or quarrel. A persuasion dialogue tries to settle a difference of opinion with reasons. In a quarrel, as Walton later described it, each side’s goal is to hit out at the other; at best it lets out feelings and shows that there is a deeper conflict.",
      "Reasoning together can work very well. David Moshman and Molly Geil (1998) gave a well-known logic task, the Wason selection task, to university students. About 9% of students working alone chose the right answer; 75% of groups of five or six who discussed it did. The authors credited the groups’ collaborative reasoning, not imitation or pressure."],
     pro:["Signs that a discussion is sliding into a quarrel: labels for the person; “always” and “never”; old cases; scorekeeping (“Ha, you admit it!”); no more questions; faster, louder speech with no pauses.",
      "Moves that bring it back: name the question; separate the point from the person (“I’m not saying you’re careless; I’m saying the deadline is close”); ask for the reason; give your own reason once; agree on what would settle it; pause if needed.",
      "Limits of the evidence: the 1998 study used a puzzle with one right answer. Most real disagreements are about values and choices, where a group can reach a clearer view without a single right answer."]},
    related:["toulmin-warrant","changing-your-mind","joining-discussions"],
    read:[{book:"commprac", where:"Chapter 17 “Conflict”, Section 17.2 “A Definition of Conflict, and Why It’s Healthy”"}],
    sources:[{t:"Moshman and Geil (1998), Collaborative reasoning: evidence for collective rationality (University of Nebraska–Lincoln)", url:"https://digitalcommons.unl.edu/edpsychpapers/52"},{t:"Dialogue types, argumentation schemes and mathematical practice: Douglas Walton and mathematics (arXiv)", url:"https://arxiv.org/pdf/2011.13845"}], checked:"2026-12"},

   {id:"toulmin-warrant", title:"The Toulmin model and the warrant", aka:["Toulmin model","warrant","grounds","backing","qualifier","enthymeme"], tags:["speaking","argument","reasoning"], summary:"Stephen Toulmin’s six parts of an argument, and why the hidden warrant is often where people really disagree.",
    levels:{
     starter:["Every argument has a claim and a reason. Between them there is usually a hidden link: the **warrant**. “Kenji will be late. The trains are on strike.” Listeners assume that Kenji travels by train, and that a train strike delays people who travel by train. That general link is the warrant.",
      "Warrants are usually unsaid. That keeps speech short, but it also means people don’t notice them, or question them.",
      {key:"When people agree on the facts but still disagree, look for the warrant. Say yours out loud: “I’m assuming that… Is that fair?”"}],
     builder:["The British philosopher Stephen Toulmin described six parts of an argument in *The Uses of Argument* (1958): the **claim**; the **grounds** or data (the facts you start from); the **warrant** (the general rule linking grounds to claim); **backing** (support for the warrant); the **qualifier** (how sure you are); and the **rebuttal** (the conditions in which the claim would not hold).",
      "His example: Harry was born in Bermuda (grounds), so, presumably (qualifier), Harry is a British subject (claim), since a person born in Bermuda will generally be British (warrant), on account of the nationality laws (backing), unless both his parents were foreigners or he has become an American citizen (rebuttal).",
      "In *Communication in Practice*, Jeremy Rose notes that an argument with an unstated part, an enthymeme, can be more persuasive, because listeners fill in the missing part themselves and rarely question it."],
     pro:["Qualifiers make claims harder to knock down. “Everyone hates long meetings” falls with one counterexample; “most of our team finds the Monday meeting too long” doesn’t.",
      "Two people can share the grounds and reach opposite claims through different warrants: 20 fewer parking spaces is bad for stores (shoppers drive) or good for stores (walkers stay longer). The useful question then is which warrant fits the facts.",
      "Terms differ between books. Toulmin’s rebuttal is the “unless” inside your own argument. Many textbooks also use “rebuttal” for your answer to the other side’s argument."]},
    related:["arguments-and-quarrels","rebuttal-speaking","critical-questions"],
    read:[{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.2 “The Parts of an Argument”"}],
    sources:[{t:"Layout of argument (Toulmin), Dictionary of Argumentation (ICAR, CNRS)", url:"https://icar.cnrs.fr/dicoplantin/layout-of-argument-toulmin-e/"},{t:"Rose, Communication in Practice (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}], checked:"2026-12"},

   {id:"fallacies-in-speech", title:"Fallacies in everyday speech", aka:["logical fallacies","straw man","ad hominem","false dilemma","slippery slope","red herring","bandwagon"], tags:["speaking","argument","critical thinking"], summary:"Ten common fallacies as people really say them, why not every case is a fallacy, and how to answer with a question instead of a label.",
    levels:{
     starter:["A **fallacy** is a mistake in reasoning that can still sound convincing. In conversation, fallacies are short and fast: “So you’re saying…”, “Everyone’s doing it”, “Either we… or…”.",
      "You don’t need the Latin names. Notice the move, and answer with a calm question: “Are those the only two options?”",
      {key:"Use the name in your head; use a question out loud."}],
     builder:["Five that change the subject: straw man (“So you’re saying we should never…”); attack on the person (“Well, you would say that”); red herring (“But what about…?”); bandwagon (“Everyone’s doing it”); appeal to tradition (“We’ve always done it this way”).",
      "Five that bend cause and choice: false dilemma (“Either… or…”); slippery slope (“Next they’ll…”); false cause, post hoc (“Since X, Y happened”); hasty generalization (“My cousin tried it”); misused authority (a famous person on a topic outside their field).",
      "Questions that answer them: “That’s not quite what I said”; “Is the point itself right?”; “Can we finish this one first?”; “Is it right for us?”; “What did the old way do well?”; “Are those the only options?”; “What makes the next step likely?”; “Could something else explain it?”; “How many cases?”; “Is that person an expert on this?”"],
     pro:["Rose warns in *Communication in Practice* that there is no sharp line between a good argument and a fallacy. A slope can be real if each step is likely; citing an expert in their own field is reasonable; a person’s record on the same topic can be a fair question.",
      "The fallacy fallacy: a weak argument does not make its conclusion false. Only the argument is weak.",
      "Most everyday fallacies come from haste and strong feeling, not deliberate trickery. Answering them kindly keeps the discussion an argument rather than a quarrel. *Exploring Public Speaking* lists eighteen fallacies with short examples."]},
    related:["critical-questions","arguments-and-quarrels","rebuttal-speaking"],
    read:[{book:"eps", where:"Chapter 14 “Logical Reasoning”, Section 14.4 “Logical Fallacies”"},{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.3 “Logic”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"},{t:"Rose, Communication in Practice (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}], checked:"2026-12"},

   {id:"critical-questions", title:"Critical questions", aka:["argument schemes","argument from expert opinion","burden of proof","Walton"], tags:["speaking","argument","critical thinking"], summary:"Douglas Walton’s idea that each common pattern of argument comes with questions that test it, and how to ask them with curiosity.",
    levels:{
     starter:["Arguments come in common patterns: an expert says so; it happened in these cases; X caused Y; if we do this, that will follow; it worked somewhere else.",
      "Each pattern has questions that test it. “Is she an expert in this field?” “How many cases?” “Could something else explain it?”",
      {key:"One question fits almost every argument: “What would change your mind?”"}],
     builder:["The philosopher Douglas Walton called these patterns **argument schemes**, and the matching questions **critical questions**. If a critical question has a good answer, the argument gets stronger; if not, it gets weaker, without automatically becoming false.",
      "For an argument from expert opinion, Walton listed six basic questions (1997): **expertise** (how credible is the expert?), **field** (is the expert in this field?), **opinion** (what exactly did they say?), **trustworthiness** (are they reliable on this?), **consistency** (do other experts agree?) and **backup evidence** (is the opinion based on evidence?)."],
     pro:["The person who makes a claim usually carries the burden of proof. “You can’t prove it’s false, so it’s true” shifts that burden; it is often called an appeal to ignorance.",
      "Tone decides how questions land. Ask one at a time; ask about the claim, not the motive; accept “I don’t know” and suggest a way to find out. “That’s interesting. Where did you read it?” and “Says who?” ask the same question with very different effects.",
      "Ask your own argument the questions first. It is the cheapest way to find its weak points."]},
    related:["fallacies-in-speech","toulmin-warrant"],
    read:[{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.3 “Logic”"}],
    sources:[{t:"Walton, Justification of argument schemes, Australasian Journal of Logic (2005)", url:"https://ojs.victoria.ac.nz/ajl/article/download/1769/1620/2283"}], checked:"2026-12"},

   {id:"disagreeing-across-cultures", title:"Disagreeing politely and firmly", aka:["polite disagreement","partial agreement","disagreement across cultures","devil’s advocate"], tags:["speaking","discussion","culture"], summary:"How to disagree so that both your respect and your view are clear, and how to adjust between groups without stereotypes.",
    levels:{
     starter:["Polite is about how you say it; firm is about whether your view is still clear at the end. You can be both.",
      "Four parts: show you heard (“You’re right that…”); signal the disagreement (“I see it differently”); give a reason; invite a reply (“What am I missing?”).",
      {key:"Soften the delivery, not the content."}],
     builder:["Phrases run from soft to strong: “I wonder if we could…”, “I’m not sure that’s right”, “I see it differently”, “I disagree, because…”, “I strongly disagree.” The middle ones fit most everyday disagreements.",
      "In *The Culture Map* (2014), Erin Meyer places cultures on a scale from more open to confrontation to more careful to avoid it. She stresses that positions are relative. Her advice for mixed groups includes separating the idea from the person, preparing before meetings where open disagreement is uncomfortable, choosing softer words than “totally” or “absolutely”, and explaining your intent when you play devil’s advocate."],
     pro:["Use cultural patterns as a first guess. In *Communication in Practice*, Jeremy Rose describes Indrei Ratiu’s finding that the most internationally skilled managers used ideas about cultures “self-consciously and tentatively”, “forever testing” them against the person in front of them.",
      "Age, role, field, personality and topic often matter as much as where someone grew up. Watch how a group disagrees, ask (“How do people here usually raise concerns?”), and explain your own style.",
      "Staying firm: when someone pushes with no new reason, acknowledge and repeat your reason. Firm is not stubborn: a new, good reason is a reason to change."]},
    related:["arguments-and-quarrels","changing-your-mind","joining-discussions"],
    read:[{book:"commprac", where:"Chapter 15 “Intercultural Communication”, Sections 15.3 and 15.4"}],
    sources:[{t:"INSEAD Knowledge: The most productive ways to disagree across cultures (Erin Meyer)", url:"https://knowledge.insead.edu/leadership-organisations/most-productive-ways-disagree-across-cultures"},{t:"Rose, Communication in Practice (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}], checked:"2026-12"},

   {id:"joining-discussions", title:"Joining a discussion", aka:["discussion moves","building on","Abilene paradox","speaking up"], tags:["speaking","discussion","groups"], summary:"Why silence is taken as agreement, five useful discussion moves, and how to come in, make one point and hand back.",
    levels:{
     starter:["In a discussion, silence is usually heard as agreement. If you have a doubt or a fact, say it.",
      "Five moves: **build** (agree and add), **disagree** (with a reason), **ask**, **connect** (link two points) and **summarize**.",
      {key:"Signal, link to the last point, one point with one reason, then hand back."}],
     builder:["The management professor Jerry Harvey called it the **Abilene paradox**: a group agrees to something nobody wants, because each person assumes the others want it. He, his wife and her parents made a 106-mile round trip to Abilene, Texas, for dinner, and afterward found that nobody had wanted to go. *Communication in Practice* uses the story to show how groups go wrong.",
      "Getting in: listen for a pause at the end of a point; signal (“Can I add something?”); link (“On the cost question…”); make one point with one reason; hand back (“What do others think?”). Most contributions take 20 to 40 seconds."],
     pro:["If you tend to stay quiet: prepare one point, speak early, start with a question, and use a short signal rather than waiting for a perfect gap. If cut off: “Can I just finish this point?”",
      "If you tend to speak a lot: count your turns, ask before adding, invite others by name and let pauses be pauses.",
      "Online: raise a hand or say your name first, keep it shorter, and if two people start together, offer, “Go ahead, I’ll come after you.”"]},
    related:["leading-discussions","disagreeing-across-cultures"],
    read:[{book:"commprac", where:"Chapter 16 “Group Communication & Decision-Making”, Section 16.5 “When Decision-Making Goes Wrong”"}],
    sources:[{t:"Rose, Communication in Practice (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}], checked:"2026-12"},

   {id:"leading-discussions", title:"Leading a discussion", aka:["facilitation","facilitator","round-robin","ground rules","collective intelligence"], tags:["speaking","discussion","groups","leadership"], summary:"What a discussion leader does, how to open with a real question, keep the talk balanced and on track, and close with a clear outcome.",
    levels:{
     starter:["A discussion leader looks after the process: the question, the time, who speaks and the ending. The group looks after the content.",
      "Open with a question that is open, specific and real: “What is the biggest problem with how we book rooms now?” is better than “Any thoughts?”",
      {key:"Close on purpose: summarize, state the outcome, name who does what by when."}],
     builder:["Anita Williams Woolley and colleagues (2010) studied 699 people in small groups. A group’s performance across many tasks was not strongly linked to its members’ average or highest intelligence, but was linked to their social sensitivity, to how evenly they took turns speaking, and to the share of women in the group. Later research has questioned how general the effect is.",
      "Tools for balance: a round at the start (one sentence each); a speaking order; inviting quiet members by name with an easy question; holding back a strong speaker kindly; asking for doubts directly (“What would make this a bad idea?”); writing before speaking for sensitive topics."],
     pro:["A discussion usually opens wide (every view), tests ideas, then narrows (options and trade-offs) before closing. Many go wrong by narrowing too early, or never narrowing.",
      "Keep it on track: bring back the question, use a parking lot for side topics, summarize at turning points and say the time out loud.",
      "Avoid leading questions (“Isn’t the new system great?”). They tell people which answer you want, and doubts stay hidden."]},
    related:["joining-discussions","arguments-and-quarrels"],
    read:[{book:"commprac", where:"Chapter 16 “Group Communication & Decision-Making”, Section 16.4 “Decision-Making”"}],
    sources:[{t:"Woolley and others (2010), Evidence for a collective intelligence factor in the performance of human groups (PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/20929725/"}], checked:"2026-12"},

   {id:"debate-formats", title:"Debate formats and roles", aka:["British Parliamentary","Lincoln–Douglas","Karl Popper debate","point of information","cross-examination","motion"], tags:["speaking","debate"], summary:"How British Parliamentary, Lincoln–Douglas and Karl Popper debates work, a simple mini-debate format, and the roles people play.",
    levels:{
     starter:["A debate tests two sides of a **motion** (“This house would…”) under rules: fixed speakers, fixed order and fixed times. The proposition argues for, the opposition against, and a judge or the audience decides who argued better.",
      "Sides are often assigned. Arguing a side you don’t hold is a way to understand it from the inside.",
      {key:"First speakers define and frame; middle speakers rebut and add; last speakers sum up the clashes, with no new arguments."}],
     builder:["**British Parliamentary** (World Universities Debating Championship): four teams of two, eight speeches of seven minutes, 15 minutes’ preparation. Points of information of up to 15 seconds are allowed between minute 1 and minute 6. Closing teams must add material distinct from their opening team; whips sum up. Teams are ranked 3, 2, 1, 0 points.",
      "**Lincoln–Douglas** (National Speech & Debate Association): one against one, often about values, with a value and a criterion. Affirmative constructive 6 min, cross-examination 3, negative constructive 7, cross-examination 3, affirmative rebuttal 4, negative rebuttal 6, affirmative rebuttal 3; four minutes’ prep each.",
      "**Karl Popper** (one common version): two teams of three; speeches of 6, 5 and 5 minutes per side, with four 3-minute cross-examinations; a few minutes of team prep. Rules vary by organization."],
     pro:["A short mini-debate for classes and clubs (not an official format): vote; 90-second openings; questions from the floor; 60-second rebuttals; 30-second closings; second vote. Counting the change in votes is fairer than the final total.",
      "Fair definitions: define the motion the way a reasonable person would expect. Definitions that leave the other side nothing to argue are usually penalized.",
      "Points of information: “On that point?” to offer; “Yes, please” or “Not at the moment, thank you” to answer. Keep them under 15 seconds."]},
    related:["rebuttal-speaking","toulmin-warrant"],
    sources:[{t:"WUDC Debating and Judging Manual (SSMU Debating Union copy)", url:"https://debatingunion.ssmu.ca/wp-content/uploads/2023/10/WUDC-Debating-and-Judging-Manual.pdf"},{t:"National Speech & Debate Association: Lincoln–Douglas competition events guide", url:"https://speechanddebate.org/wp-content/uploads/Competition-Events-Guide-LD.pdf"},{t:"Karl Popper debate rules (University of Vermont debate resources)", url:"https://www.uvm.edu/~debate/dcpdf/KPDRules_Mead.com.pdf"}], checked:"2026-12"},

   {id:"rebuttal-speaking", title:"Rebuttal out loud", aka:["refutation","Rapoport’s rules","steelman","four-step refutation","weighing"], tags:["speaking","argument","debate"], summary:"How to answer the other side: restate it fairly, use they say, but, because, therefore, aim at the evidence or the warrant, and weigh.",
    levels:{
     starter:["A rebuttal answers an argument the other side actually made. Start by restating it fairly, and ask, “Is that fair?”",
      "Then use four steps: **they say** (their point), **but** (your answer), **because** (your reason), **therefore** (why it matters).",
      {key:"Answer their strongest point first, not the easiest one."}],
     builder:["In *Intuition Pumps and Other Tools for Thinking* (2013), the philosopher Daniel Dennett described what he called Rapoport’s rules, after the game theorist Anatol Rapoport: restate the other view so well that they thank you; list points of agreement; mention what you learned from them; only then criticize. Restating the strongest version of a view is often called a **steelman**.",
      "*Communication in Practice* describes where to aim: question the evidence (is it current, relevant, from a reliable source?), question the warrant, follow the warrant further (“If that’s true, shouldn’t we also…?”), or set an opposing warrant beside it (speed and accuracy, freedom and safety)."],
     pro:["Weighing compares effects: how big, how likely, how many people, for how long, and whether the harm can be undone. “Even if…, our point matters more because…” lets you concede what is true and still win the comparison.",
      "Delivery: signpost the clash (“Their first argument was about cost; I have two answers”), number your answers, take notes in two columns (their point, your answer) and keep your voice calm.",
      "Answering only the weakest point is a quiet straw man; listeners notice."]},
    related:["toulmin-warrant","debate-formats","fallacies-in-speech"],
    read:[{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.4 “Rebuttal: How to Respond to Opposing Arguments”"}],
    sources:[{t:"The Marginalian: Daniel Dennett on Rapoport’s rules", url:"https://www.themarginalian.org/2014/03/28/daniel-dennett-rapoport-rules-criticism/"},{t:"Rose, Communication in Practice (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}], checked:"2026-12"},

   {id:"changing-your-mind", title:"Changing your mind well", aka:["intellectual humility","backfire effect","consider the opposite","updating beliefs"], tags:["speaking","argument","thinking"], summary:"What research says about intellectual humility, why the “backfire effect” is rarer than people think, and how to update your view out loud.",
    levels:{
     starter:["Firm is not the same as stuck. Keep your view when people push with no new reason; change it when the reasons are good.",
      "Think of a belief as a dial from 0 to 100, not a switch. Evidence usually moves it part of the way.",
      {key:"Say it out loud: what changed, why, what you still think, and who helped."}],
     builder:["**Intellectual humility** means recognizing the limits of your knowledge and valuing other people’s intellectual strengths. In four studies, Mark Leary and colleagues (2017) found that more humble people were better at telling strong arguments from weak ones and less likely to judge a writer’s character by the writer’s views; levels were about the same across political and religious groups. Tenelle Porter and Karina Schumann (2018) linked it with more openness to opposing views, and in one experiment a growth-mindset message raised it.",
      "Most of these findings are correlations, so they show links more than causes."],
     pro:["The **backfire effect**, the idea that corrections make people believe false claims more, turned out to be rare. Thomas Wood and Ethan Porter (2019) tested 52 issues with more than 10,100 people and found no correction that caused it.",
      "Charles Lord, Mark Lepper and Elizabeth Preston (1984) found that asking people to **consider the opposite** reduced biased judgment more than asking them to be fair and unbiased.",
      "Karl Popper’s motto, as it is often quoted: “I may be wrong and you may be right, and by an effort, we may get nearer to the truth.” Help others change too: leave a way out, don’t demand an admission, and welcome the update."]},
    related:["arguments-and-quarrels","disagreeing-across-cultures","rebuttal-speaking"],
    sources:[{t:"Duke Today: Modest personality trait, intellectual humility, packs a punch (2017)", url:"https://today.duke.edu/2017/03/modest-personality-trait-intellectual-humility-packs-punch"},{t:"Wood and Porter, The elusive backfire effect (SSRN)", url:"https://papers.ssrn.com/abstract=2819073"},{t:"Lord, Lepper and Preston (1984), Considering the opposite (CAUSE)", url:"https://www.causeweb.org/cause/node/7638"}], checked:"2026-12"}
  ],
  terms:[
   {id:"persuasion-dialogue", term:"Persuasion dialogue", def:"A conversation that starts with a difference of opinion, where each side gives reasons and the shared goal is to settle the difference.", codex:"arguments-and-quarrels"},
   {id:"eristic-dialogue", term:"Eristic dialogue (quarrel)", def:"A fight with words, where each person’s goal is to hit out at the other. Reasons matter little, and the question gets lost.", codex:"arguments-and-quarrels"},
   {id:"collaborative-reasoning", term:"Collaborative reasoning", def:"People giving and testing reasons together to find a better answer than each would find alone.", codex:"arguments-and-quarrels"},
   {id:"toulmin-model", term:"Toulmin model", def:"Stephen Toulmin’s six parts of an argument: claim, grounds, warrant, backing, qualifier and rebuttal.", codex:"toulmin-warrant"},
   {id:"grounds", term:"Grounds (data)", def:"In Toulmin’s model, the facts or evidence an argument starts from.", codex:"toulmin-warrant"},
   {id:"warrant", term:"Warrant", def:"The general idea that links the grounds to the claim. It is usually unsaid, as in “People who travel by train are delayed by a train strike.”", codex:"toulmin-warrant"},
   {id:"backing", term:"Backing", def:"Support for the warrant, for listeners who may not accept it.", codex:"toulmin-warrant"},
   {id:"qualifier", term:"Qualifier", def:"A word or phrase that says how sure you are or where a claim holds: “probably”, “in most cases”, “for small teams”.", codex:"toulmin-warrant"},
   {id:"enthymeme", term:"Enthymeme", def:"An argument with an unstated part that the listener fills in, often the warrant.", codex:"toulmin-warrant"},
   {id:"logical-fallacy", term:"Fallacy", def:"A mistake in reasoning that can still sound convincing.", codex:"fallacies-in-speech"},
   {id:"straw-man", term:"Straw man", def:"Answering an extreme or weak version of someone’s view instead of the view they actually hold. Often starts “So you’re saying…”.", codex:"fallacies-in-speech"},
   {id:"ad-hominem", term:"Ad hominem (attack on the person)", def:"Attacking the person who makes an argument instead of the argument itself.", codex:"fallacies-in-speech"},
   {id:"red-herring", term:"Red herring", def:"Bringing in another topic to draw attention away from the question.", codex:"fallacies-in-speech"},
   {id:"bandwagon-fallacy", term:"Bandwagon", def:"Arguing that something is right or good because it is popular: “Everyone’s doing it.”", codex:"fallacies-in-speech"},
   {id:"appeal-to-tradition", term:"Appeal to tradition", def:"Arguing for something only because it has always been done that way.", codex:"fallacies-in-speech"},
   {id:"false-dilemma", term:"False dilemma (either-or)", def:"Offering only two options when there are more.", codex:"fallacies-in-speech"},
   {id:"slippery-slope", term:"Slippery slope", def:"Claiming that one step will lead to a chain of bad results, without evidence that each step is likely.", codex:"fallacies-in-speech"},
   {id:"post-hoc-fallacy", term:"False cause (post hoc)", def:"Assuming that because B happened after A, A caused B.", codex:"fallacies-in-speech"},
   {id:"hasty-generalization", term:"Hasty generalization", def:"Drawing a general rule from one or a few cases.", codex:"fallacies-in-speech"},
   {id:"fallacy-fallacy", term:"Fallacy fallacy", def:"Thinking a conclusion must be false because the argument for it contains a fallacy.", codex:"fallacies-in-speech"},
   {id:"argument-scheme", term:"Argument scheme", def:"A common pattern of everyday argument, such as arguing from an expert, from examples or from a cause. Douglas Walton’s term.", codex:"critical-questions"},
   {id:"critical-question", term:"Critical question", def:"A question that tests a particular kind of argument, such as “Is she an expert in this field?” for an argument from an expert.", codex:"critical-questions"},
   {id:"expert-opinion-argument", term:"Argument from expert opinion", def:"“This person is an expert and says X, so X is probably true.” Walton gave six critical questions to test it.", codex:"critical-questions"},
   {id:"burden-of-proof", term:"Burden of proof", def:"Who is expected to support a claim. Usually the person who makes it.", codex:"critical-questions"},
   {id:"partial-agreement", term:"Partial agreement", def:"Agreeing with the part of someone’s view you accept, before saying where you differ: “You’re right that it’s slow, but…”", codex:"disagreeing-across-cultures"},
   {id:"confrontation-scale", term:"Disagreement scale", def:"Erin Meyer’s scale of how openly groups tend to disagree, from more open to confrontation to more careful to avoid it. Positions are relative.", codex:"disagreeing-across-cultures"},
   {id:"idea-person-separation", term:"Separating idea and person", def:"Making clear that you disagree with an idea, not with the person who suggested it.", codex:"disagreeing-across-cultures"},
   {id:"devils-advocate", term:"Devil’s advocate", def:"Arguing against an idea on purpose, to test it, even if you may agree with it. Say that this is what you are doing.", codex:"disagreeing-across-cultures"},
   {id:"discussion-move", term:"Discussion move", def:"One kind of useful contribution to a discussion: build, disagree, ask, connect or summarize.", codex:"joining-discussions"},
   {id:"building-on", term:"Building on", def:"Agreeing with what someone said and adding something new to it: “Building on that, …”.", codex:"joining-discussions"},
   {id:"facilitator", term:"Facilitator", def:"The person who leads a discussion by looking after the process: the question, time, balance and ending.", codex:"leading-discussions"},
   {id:"ground-rules", term:"Ground rules", def:"A few simple rules agreed at the start of a discussion, such as one person at a time and criticizing ideas, not people.", codex:"leading-discussions"},
   {id:"discussion-parking-lot", term:"Parking lot (in a discussion)", def:"A list of side topics that come up in a discussion, written where everyone can see it, so the group can come back to them at the end or at another meeting.", codex:"leading-discussions"},
   {id:"round-robin", term:"Round (round-robin)", def:"Going around the group once, with each person giving one short answer, so every voice is heard early.", codex:"leading-discussions"},
   {id:"collective-intelligence", term:"Collective intelligence", def:"A group’s general ability to perform well across many tasks. One 2010 study linked it with even turn-taking and social sensitivity.", codex:"leading-discussions"},
   {id:"debate-motion", term:"Motion", def:"The statement a debate is about, such as “This house would make libraries open on Sundays.”", codex:"debate-formats"},
   {id:"proposition-side", term:"Proposition (government, affirmative)", def:"The side in a debate that argues for the motion.", codex:"debate-formats"},
   {id:"opposition-side", term:"Opposition (negative)", def:"The side in a debate that argues against the motion.", codex:"debate-formats"},
   {id:"adjudicator", term:"Adjudicator", def:"A judge in a debate, who decides which side argued better.", codex:"debate-formats"},
   {id:"british-parliamentary", term:"British Parliamentary", def:"A debate format with four teams of two and seven-minute speeches, used at the World Universities Debating Championship.", codex:"debate-formats"},
   {id:"lincoln-douglas", term:"Lincoln–Douglas debate", def:"A one-against-one debate format, often about values, named after the 1858 Lincoln–Douglas debates.", codex:"debate-formats"},
   {id:"karl-popper-debate", term:"Karl Popper debate", def:"A team debate format with two teams of three and cross-examinations, used in school and university debate programs in a number of countries.", codex:"debate-formats"},
   {id:"point-of-information", term:"Point of information", def:"A short question or comment, up to 15 seconds, offered by the other side during a speech. The speaker can accept or decline it.", codex:"debate-formats"},
   {id:"cross-examination", term:"Cross-examination", def:"A period in a debate when one speaker asks the other questions directly.", codex:"debate-formats"},
   {id:"constructive-speech", term:"Constructive speech", def:"A debate speech that builds a side’s case, usually the first speech for each side.", codex:"debate-formats"},
   {id:"refutation", term:"Refutation", def:"Answering the other side’s argument by showing it is wrong, weaker than it looks, or outweighed.", codex:"rebuttal-speaking"},
   {id:"rapoports-rules", term:"Rapoport’s rules", def:"Before criticizing a view: restate it so well its holder would thank you, list points of agreement, mention what you learned, and only then criticize. Described by Daniel Dennett.", codex:"rebuttal-speaking"},
   {id:"steelman", term:"Steelman", def:"The strongest, fairest version of a view you disagree with. The opposite of a straw man.", codex:"rebuttal-speaking"},
   {id:"four-step-refutation", term:"Four-step refutation", def:"A pattern for answering an argument out loud: they say, but, because, therefore.", codex:"rebuttal-speaking"},
   {id:"weighing", term:"Weighing", def:"Comparing the size of two effects, often with “even if”: how big, how likely, how many people, for how long.", codex:"rebuttal-speaking"},
   {id:"intellectual-humility", term:"Intellectual humility", def:"Recognizing the limits of your own knowledge and appreciating other people’s intellectual strengths.", codex:"changing-your-mind"},
   {id:"backfire-effect", term:"Backfire effect", def:"The idea that correcting a false belief makes people believe it more. Large tests found it to be rare.", codex:"changing-your-mind"},
   {id:"consider-the-opposite", term:"Consider the opposite", def:"Asking yourself how you would judge the evidence if the opposite were true. It reduced biased judgment in a 1984 study.", codex:"changing-your-mind"},
   {id:"belief-updating", term:"Updating (a belief)", def:"Moving how sure you are about something, up or down, as new evidence comes in.", codex:"changing-your-mind"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"a1u11-q01", lesson:"a1u11-l1", level:1, q:"In this unit, what does “an argument” mean?", options:[
     {t:"A fight with raised voices", why:"That is a quarrel."},
     {t:"A claim with reasons", ok:true, why:"An argument in this sense can happen calmly, between friends."},
     {t:"Any conversation in which two people want different things at the same time", why:"Wanting different things is a conflict; an argument gives reasons."},
     {t:"A speech with no questions", why:"A speech with no questions has nothing to do with this meaning."}]},
   {id:"a1u11-q02", lesson:"a1u11-l1", level:2, q:"Which line shows that a discussion is turning into a quarrel?", options:[
     {t:"“What makes you think the train is faster?”", why:"Asking for reasons keeps it an argument."},
     {t:"“The train takes forty minutes; the bus takes an hour.”", why:"It states a fact about the question."},
     {t:"“You always have to be right about everything.”", ok:true, why:"It uses “always” and judges the person."},
     {t:"“Could we check the schedule?”", why:"It suggests a way to settle the question."}]},
   {id:"a1u11-q03", lesson:"a1u11-l1", level:1, q:"In Walton and Krabbe’s list, which kind of dialogue starts with a practical problem: “What should we do?”", options:[
     {t:"Deliberation", ok:true, why:"Its goal is a decision people can act on."},
     {t:"Eristic dialogue", why:"That is a quarrel."},
     {t:"Information-seeking", why:"That is asking for facts."},
     {t:"Persuasion dialogue", why:"That starts with a difference of opinion."}]},
   {id:"a1u11-q04", lesson:"a1u11-l1", level:2, q:"In Moshman and Geil’s 1998 study, what share of the discussion groups solved the logic task?", options:[
     {t:"About 9%", why:"That was the share of individuals working alone."},
     {t:"About 25%", why:"That is much lower than the result."},
     {t:"About 50%", why:"That is lower than the result."},
     {t:"About 75%", ok:true, why:"That is far more than the 9% of individuals who solved it."}]},
   {id:"a1u11-q05", lesson:"a1u11-l1", level:3, q:"Two roommates disagree about a cleaning schedule. One says, “You never clean anything.” What is the best reply to bring it back to an argument?", options:[
     {t:"“Well, you never wash the dishes.”", why:"It is a counterattack, so the quarrel grows."},
     {t:"“Let’s leave that aside. Which jobs need doing each week?”", ok:true, why:"It sets the label aside and names the question."},
     {t:"“Fine, I’ll do everything myself from now on, and you can do nothing.”", why:"Giving in angrily doesn’t settle anything."},
     {t:"Leave the room without a word", why:"A pause can help, but say so: “Can we talk about it tomorrow?”"}]},
   {id:"a1u11-q06", lesson:"a1u11-l1", level:2, q:"Which ending shows a good argument, even without agreement?", options:[
     {t:"One person gives up to end the talk", why:"Nothing is clearer."},
     {t:"Each side knows the other’s reasons", ok:true, why:"Both sides get a clearer view and a next step."},
     {t:"Both are too tired to continue", why:"That is just an ending."},
     {t:"One person is proved wrong in front of others", why:"That is a win, not necessarily a better answer."}]},
   /* ---- Lesson 2 ---- */
   {id:"a1u11-q07", lesson:"a1u11-l2", level:1, q:"Who described the warrant as part of a model of everyday argument in *The Uses of Argument* (1958)?", options:[
     {t:"Aristotle", why:"Aristotle wrote about argument long before; the warrant model is modern."},
     {t:"Stephen Toulmin", ok:true, why:"This was the British philosopher Stephen Toulmin."},
     {t:"Karl Popper", why:"Popper wrote about testing ideas, not this model."},
     {t:"Douglas Walton", why:"Walton is known for argument schemes and critical questions."}]},
   {id:"a1u11-q08", lesson:"a1u11-l2", level:2, q:"“Let’s buy the bigger pack. It’s cheaper per kilo.” What is the warrant?", options:[
     {t:"Let’s buy the bigger pack", why:"That is the claim."},
     {t:"It’s cheaper per kilo", why:"That is the grounds."},
     {t:"Cheaper per kilo means the better buy", ok:true, why:"It is the general idea that links the price to the choice."},
     {t:"“Probably”: a word the speaker left out", why:"That would be a qualifier, and the speaker doesn’t say it."}]},
   {id:"a1u11-q09", lesson:"a1u11-l2", level:2, q:"Two colleagues agree that a new tool takes two weeks to learn. One says that’s a reason to wait; the other says it’s a reason to start now. Where is their disagreement?", options:[
     {t:"In the facts: how long the tool takes to learn", why:"They agree on the facts."},
     {t:"In the warrants: what the two weeks mean", ok:true, why:"They share the same grounds but use different warrants."},
     {t:"In the qualifier", why:"Neither has given one."},
     {t:"There is no disagreement", why:"They reach opposite claims."}]},
   {id:"a1u11-q10", lesson:"a1u11-l2", level:1, q:"What does a qualifier do?", options:[
     {t:"It says how sure you are, or where the claim holds", ok:true, why:"Examples are “probably” and “for small teams”."},
     {t:"It supports the warrant", why:"That is backing."},
     {t:"It names the facts you start from", why:"Those are the grounds."},
     {t:"It attacks the other side", why:"That is not a part of Toulmin’s model."}]},
   {id:"a1u11-q11", lesson:"a1u11-l2", level:3, q:"Which version of the claim is hardest for one counterexample to knock down?", options:[
     {t:"“Nobody reads the newsletter.”", why:"One reader disproves it."},
     {t:"“The newsletter is completely useless to every single member.”", why:"It is very strong, so it is easy to challenge."},
     {t:"“Fewer than half of our members read it most months.”", ok:true, why:"It is limited and checkable, so one keen reader doesn’t disprove it."},
     {t:"“Everyone hates the newsletter.”", why:"One fan disproves it."}]},
   {id:"a1u11-q12", lesson:"a1u11-l2", level:2, q:"Which phrase invites others to check your warrant?", options:[
     {t:"“Obviously…”", why:"It discourages checking."},
     {t:"“I’m assuming that… Is that fair?”", ok:true, why:"It states the warrant and asks for a check."},
     {t:"“Everyone knows this, so there’s no need to check.”", why:"It is a bandwagon phrase."},
     {t:"“Trust me.”", why:"It asks for trust instead of a check."}]},
   /* ---- Lesson 3 ---- */
   {id:"a1u11-q13", lesson:"a1u11-l3", level:1, q:"“So you’re saying we should never spend money on anything?” This usually signals which fallacy?", options:[
     {t:"Bandwagon", why:"Bandwagon appeals to what is popular."},
     {t:"Straw man", ok:true, why:"It makes the other view more extreme than it is."},
     {t:"Slippery slope", why:"No chain of steps is described."},
     {t:"Appeal to tradition", why:"It makes no appeal to habit."}]},
   {id:"a1u11-q14", lesson:"a1u11-l3", level:2, q:"“Since the new manager arrived, two people have left. She’s driving people away.” What is the best question to ask?", options:[
     {t:"“Isn’t that a classic false cause fallacy, though?”", why:"It is a label, not a question that helps."},
     {t:"“Could something else explain why they left?”", ok:true, why:"It points at the post hoc problem without a label."},
     {t:"“Why do you always blame managers?”", why:"It is an attack on the person."},
     {t:"“How long has she worked here?”", why:"It doesn’t test the cause."}]},
   {id:"a1u11-q15", lesson:"a1u11-l3", level:2, q:"Which is a reasonable argument, not a slippery slope?", options:[
     {t:"“If we allow one late payment, soon nobody will pay rent at all.”", why:"It describes a long chain with no evidence for each step."},
     {t:"“If we skip the safety check, the inspector may fine us, as happened last year.”", ok:true, why:"It describes one likely step, with evidence."},
     {t:"“If kids play video games, they’ll end up doing nothing else for the rest of their lives.”", why:"It describes a chain with no evidence."},
     {t:"“If we change the logo, the company will collapse.”", why:"It jumps to an extreme result with no steps shown."}]},
   {id:"a1u11-q16", lesson:"a1u11-l3", level:2, q:"What is the fallacy fallacy?", options:[
     {t:"Using two or more fallacies inside the same short argument", why:"That is not the definition."},
     {t:"Deciding a claim is false because its argument is weak", ok:true, why:"A bad argument can still have a true conclusion."},
     {t:"Pointing out a fallacy by its correct name", why:"That is fine."},
     {t:"Repeating a fallacy until people start to believe it", why:"That is repetition, not the fallacy fallacy."}]},
   {id:"a1u11-q17", lesson:"a1u11-l3", level:3, q:"In a team meeting, Wanjiru says, “Either we hire someone now, or the project fails.” You think there are other options. What should you say?", options:[
     {t:"“That’s a false dilemma, Wanjiru.”", why:"A label may make her defend herself."},
     {t:"“Are those the only two options? Could we borrow someone?”", ok:true, why:"It asks a question and offers a real alternative."},
     {t:"“You always panic about projects when deadlines get close.”", why:"It is an attack on the person."},
     {t:"Agree with her, so the meeting doesn’t run over time", why:"It accepts an either-or that may be false."}]},
   {id:"a1u11-q18", lesson:"a1u11-l3", level:1, q:"Which phrase is a warning sign of a fallacy in your own speech?", options:[
     {t:"“Do you mean…?”", why:"It is a fair check, not a warning sign."},
     {t:"“In most cases…”", why:"It is a qualifier, not a warning sign."},
     {t:"“Either… or…”", ok:true, why:"Check whether there are really only two options."},
     {t:"“What makes you think so?”", why:"It is a question that asks for reasons."}]},
   /* ---- Lesson 4 ---- */
   {id:"a1u11-q19", lesson:"a1u11-l4", level:1, q:"Which is one of Walton’s six critical questions for an argument from an expert?", options:[
     {t:"Is the expert famous?", why:"Fame isn’t on the list."},
     {t:"Is the expert an expert in this field?", ok:true, why:"This is the field question."},
     {t:"Does the expert speak clearly and confidently?", why:"Confidence isn’t on the list."},
     {t:"Has the expert written a best-selling book?", why:"Age isn’t on the list."}]},
   {id:"a1u11-q20", lesson:"a1u11-l4", level:2, q:"“The new park opened, and crime in the area fell.” Which critical question fits best?", options:[
     {t:"“Is the speaker an expert?”", why:"No expert is cited."},
     {t:"“Could something else explain the fall?”", ok:true, why:"An argument from cause needs other causes ruled out."},
     {t:"“How are the two places different?”", why:"No comparison of places is made."},
     {t:"“Who designed the park, and what did it cost?”", why:"It doesn’t test the argument."}]},
   {id:"a1u11-q21", lesson:"a1u11-l4", level:2, q:"Who usually has the burden of proof in a discussion?", options:[
     {t:"The person who makes a claim", ok:true, why:"They are expected to support it."},
     {t:"The person who doubts the claim", why:"Doubting doesn’t require proof."},
     {t:"Whoever speaks last", why:"Order doesn’t decide it."},
     {t:"The most senior person in the room, because they are responsible for the final decision", why:"Seniority doesn’t decide it."}]},
   {id:"a1u11-q22", lesson:"a1u11-l4", level:2, q:"Which question sounds curious rather than hostile?", options:[
     {t:"“Says who?”", why:"It is short and sounds challenging."},
     {t:"“Where did you even get that idea from, anyway?”", why:"“Even” makes it sound like an attack."},
     {t:"“That’s interesting. Where did you read it?”", ok:true, why:"It asks for the source with interest."},
     {t:"“Prove it.”", why:"It is a demand, not a question."}]},
   {id:"a1u11-q23", lesson:"a1u11-l4", level:3, q:"A neighbor says, “Three friends tried this app to learn Spanish and loved it. It works.” Which two questions test this argument best?", options:[
     {t:"“How many cases? Are they typical?”", ok:true, why:"An argument from examples needs enough typical cases."},
     {t:"“Is the app expensive? Is it easy to use?”", why:"These don’t test whether it works."},
     {t:"“Do you like Spanish? Have you been to Spain?”", why:"These are about the neighbor, not the argument."},
     {t:"“Who made it? What is the company’s name?”", why:"These don’t test the examples."}]},
   {id:"a1u11-q24", lesson:"a1u11-l4", level:2, q:"Someone can’t answer your critical question. What is the fairest conclusion?", options:[
     {t:"Their argument has been shown to be wrong", why:"Unanswered is not the same as false."},
     {t:"It is weaker, not necessarily wrong", ok:true, why:"A gap weakens an argument without proving it false."},
     {t:"You should stop asking questions", why:"Asking was fair."},
     {t:"You have won and can move on", why:"Discussions aren’t won by one gap."}]},
   /* ---- Lesson 5 ---- */
   {id:"a1u11-q25", lesson:"a1u11-l5", level:1, q:"What does “polite and firm” mean in this unit?", options:[
     {t:"Agreeing with everyone politely", why:"Then your view disappears."},
     {t:"Respectful delivery and a clear view", ok:true, why:"Soften how you say it, not what you say."},
     {t:"Saying what you think as strongly as possible", why:"The respect may disappear."},
     {t:"Speaking quietly and slowly", why:"Volume and pace aren’t the point."}]},
   {id:"a1u11-q26", lesson:"a1u11-l5", level:2, q:"Which reply is polite and firm?", options:[
     {t:"“Whatever you think is fine.”", why:"It is too soft, if you have a view."},
     {t:"“That’s a stupid plan.”", why:"It is too hard, so the respect disappears."},
     {t:"“I see why you like it. I see it differently: the room’s too small.”", ok:true, why:"It shows the person was heard, signals the difference clearly, gives a reason and invites a reply."},
     {t:"“Sorry, sorry, it’s probably just me, but maybe the room is a little small?”", why:"The apology hides the view."}]},
   {id:"a1u11-q27", lesson:"a1u11-l5", level:2, q:"According to Erin Meyer, how do groups differ in disagreement?", options:[
     {t:"They form a scale, and positions are relative", ok:true, why:"A group can seem direct to one visitor and indirect to another."},
     {t:"All groups disagree in the same way", why:"Meyer describes real differences."},
     {t:"Only individuals differ, never groups", why:"Meyer describes group tendencies."},
     {t:"Every person in a country disagrees in the same way", why:"That is a stereotype."}]},
   {id:"a1u11-q28", lesson:"a1u11-l5", level:3, q:"You are new in a team where people seem uncomfortable disagreeing openly in meetings. You have a serious concern about a plan. What fits best?", options:[
     {t:"Say nothing, to fit in", why:"The concern goes unheard."},
     {t:"Raise it strongly in the meeting, because honesty matters most", why:"You may be heard as attacking someone."},
     {t:"Raise it one to one first, or as a question", ok:true, why:"You stay firm about the content but adjust how and when you raise it."},
     {t:"Complain about the plan to other teams", why:"That avoids the people who decide."}]},
   {id:"a1u11-q29", lesson:"a1u11-l5", level:2, q:"How did the internationally skilled managers in Ratiu’s study use ideas about cultures?", options:[
     {t:"They never used them", why:"They did use them."},
     {t:"Tentatively, as a first guess they kept testing", ok:true, why:"They kept testing their ideas, and one described himself as “forever testing.”"},
     {t:"As fixed rules for each country", why:"That was how the less skilled managers used them."},
     {t:"Only after living in a country for several years", why:"That is not related to the finding."}]},
   {id:"a1u11-q30", lesson:"a1u11-l5", level:2, q:"Someone repeats their view louder, with no new reason. What do you do?", options:[
     {t:"Give in", why:"Volume is not a reason."},
     {t:"Acknowledge, repeat your reason calmly, and ask if you’ve missed something", ok:true, why:"It is firm and polite, and it stays open to a real reason."},
     {t:"Raise your voice too", why:"That turns it into a quarrel."},
     {t:"Walk away without a word", why:"Avoidance leaves it unsettled."}]},
   /* ---- Lesson 6 ---- */
   {id:"a1u11-q31", lesson:"a1u11-l6", level:1, q:"What is the Abilene paradox?", options:[
     {t:"A group agrees to a plan that nobody really wants", ok:true, why:"Jerry Harvey’s family trip is the classic example."},
     {t:"A group argues so much that it never decides", why:"That is a different problem."},
     {t:"A leader decides alone", why:"That is not the paradox."},
     {t:"A leader who decides alone and then asks for comments", why:"Abilene is just the name of the town in the story."}]},
   {id:"a1u11-q32", lesson:"a1u11-l6", level:2, q:"Which contribution is a build?", options:[
     {t:"“I agree, and the other branch found the same.”", ok:true, why:"It agrees and adds something new."},
     {t:"“I agree.”", why:"Agreement alone adds nothing new."},
     {t:"“I see it differently, because the other branch didn’t.”", why:"That is a disagreement."},
     {t:"“What do you mean by ‘soon’?”", why:"That is a question."}]},
   {id:"a1u11-q33", lesson:"a1u11-l6", level:2, q:"Which opening links best to the discussion?", options:[
     {t:"“On Maya’s point about the budget, …”", ok:true, why:"It names the last point."},
     {t:"“Totally different thing, but…”", why:"It changes the topic."},
     {t:"“Um, so, anyway…”", why:"It has no link to what was just said."},
     {t:"“I have five points I’d like to make, and I’ll go through them in order.”", why:"There are too many points, with no links between them."}]},
   {id:"a1u11-q34", lesson:"a1u11-l6", level:3, q:"You often stay quiet in fast discussions at work. Which plan helps most?", options:[
     {t:"Wait for a perfect gap", why:"It may never come."},
     {t:"Prepare one point and come in early", ok:true, why:"Preparation and an early, short signal make joining easier."},
     {t:"Send all your ideas by email after the meeting", why:"It is useful sometimes, but by then the discussion has already decided."},
     {t:"Speak louder than everyone else", why:"That is not the problem to solve."}]},
   {id:"a1u11-q35", lesson:"a1u11-l6", level:2, q:"What should a contribution usually end with?", options:[
     {t:"Handing the turn back", ok:true, why:"You can ask “What do others think?” or leave a clear pause."},
     {t:"A second and third point, while you have everyone’s attention", why:"Make one point, then stop."},
     {t:"An apology", why:"It is not needed, and it weakens your point."},
     {t:"A joke", why:"A joke is optional, not part of the shape."}]},
   {id:"a1u11-q36", lesson:"a1u11-l6", level:2, q:"On a video call, which helps you join in a large group?", options:[
     {t:"Starting to speak the moment someone pauses", why:"Delays cause talk-over."},
     {t:"Using the raise-hand button, or saying your name first", ok:true, why:"It signals clearly and reduces talk-over."},
     {t:"Turning off your camera", why:"It makes joining harder."},
     {t:"Writing your whole point in the chat instead", why:"The chat can help, but it isn’t joining the spoken discussion."}]},
   /* ---- Lesson 7 ---- */
   {id:"a1u11-q37", lesson:"a1u11-l7", level:1, q:"What is a discussion leader’s main job?", options:[
     {t:"Give the best answer to the question", why:"The group works on the content."},
     {t:"Look after the process, not the content", ok:true, why:"The leader manages how the group thinks together."},
     {t:"Talk most of the time", why:"Then it is a talk, not a discussion."},
     {t:"Decide alone, then announce it to the group", why:"That skips the discussion."}]},
   {id:"a1u11-q38", lesson:"a1u11-l7", level:2, q:"Which opening question is open, specific and real?", options:[
     {t:"“Any thoughts?”", why:"It is too vague, so it’s easy to say nothing."},
     {t:"“Did you like the book?”", why:"It invites a yes or no answer."},
     {t:"“Which character’s choice surprised you most, and why?”", ok:true, why:"Everyone has an answer, and the leader doesn’t know it."},
     {t:"“Wasn’t the ending brilliant, especially the last chapter?”", why:"It is a leading question."}]},
   {id:"a1u11-q39", lesson:"a1u11-l7", level:2, q:"In Woolley and colleagues’ 2010 study, which factor was linked with better group performance?", options:[
     {t:"The highest individual intelligence in the group", why:"This was not strongly linked."},
     {t:"How evenly members took turns speaking", ok:true, why:"It was one of the links, along with social sensitivity and the share of women."},
     {t:"Group size", why:"That was not one of the reported links."},
     {t:"How long the meeting lasted", why:"That was not one of the reported links."}]},
   {id:"a1u11-q40", lesson:"a1u11-l7", level:2, q:"A side topic comes up that matters but isn’t for today. What does the leader do?", options:[
     {t:"Discuss it now, since it clearly matters to people", why:"The main question gets lost."},
     {t:"Say it’s not important", why:"It may be important."},
     {t:"Park it on a list and return to the question", ok:true, why:"The topic is respected and saved for later."},
     {t:"Ignore it", why:"The person may feel unheard."}]},
   {id:"a1u11-q41", lesson:"a1u11-l7", level:3, q:"Everyone nods at a plan, but nobody looks happy. What should the leader ask?", options:[
     {t:"“Great, so we all agree?”", why:"Silent people may nod again."},
     {t:"“What would make this a bad idea?”", ok:true, why:"It makes doubts the expected answer, against the Abilene paradox."},
     {t:"“Who disagrees with me?”", why:"Disagreeing then means opposing the leader."},
     {t:"“Can we vote right now, with a show of hands, before anyone leaves the room?”", why:"A rushed public vote may hide doubts."}]},
   {id:"a1u11-q42", lesson:"a1u11-l7", level:2, q:"Which belongs in a good closing?", options:[
     {t:"The leader’s own long opinion", why:"That is not a closing job."},
     {t:"Who does what, by when", ok:true, why:"Next steps make the outcome real."},
     {t:"A new topic for discussion", why:"A new topic opens a discussion instead of closing it."},
     {t:"Nothing: just stop when time runs out", why:"People leave unsure what was decided."}]},
   /* ---- Lesson 8 ---- */
   {id:"a1u11-q43", lesson:"a1u11-l8", level:1, q:"In a debate, what is a motion?", options:[
     {t:"The statement the two sides argue about", ok:true, why:"That is right. Motions often start “This house would…”."},
     {t:"A formal request to change the speaking order", why:"That is not the meaning here."},
     {t:"The judge’s final decision", why:"That is the result."},
     {t:"A request from the floor to end the debate early", why:"That is not the meaning here."}]},
   {id:"a1u11-q44", lesson:"a1u11-l8", level:2, q:"In British Parliamentary debate, how long is each speech at the World Universities Debating Championship?", options:[
     {t:"3 minutes", why:"That is much shorter than the rule."},
     {t:"5 minutes", why:"That is shorter than the rule."},
     {t:"7 minutes", ok:true, why:"There are eight speeches of seven minutes each."},
     {t:"15 minutes", why:"That is the preparation time."}]},
   {id:"a1u11-q45", lesson:"a1u11-l8", level:2, q:"Which describes a Lincoln–Douglas debate?", options:[
     {t:"Four teams of two", why:"That is British Parliamentary."},
     {t:"One against one, often about values", ok:true, why:"It also has cross-examination and a value and criterion."},
     {t:"Two teams of three with cross-examination", why:"That is Karl Popper."},
     {t:"A whole class voting on every point", why:"That is not a Lincoln–Douglas feature."}]},
   {id:"a1u11-q46", lesson:"a1u11-l8", level:2, q:"What should the last speaker on a side do?", options:[
     {t:"Bring a brand-new argument", why:"It can’t be answered."},
     {t:"Sum up the main clashes", ok:true, why:"The last speech weighs the arguments and doesn’t add new ones."},
     {t:"Repeat the first speech word for word", why:"Repetition adds nothing."},
     {t:"Ask the judge questions", why:"That is not the role."}]},
   {id:"a1u11-q47", lesson:"a1u11-l8", level:3, q:"A first speaker defines “public libraries open on Sundays” as “one library, for ten minutes, once a year”. What is the problem?", options:[
     {t:"Nothing: speakers can define motions as they like", why:"Unfair definitions are usually penalized."},
     {t:"The definition is too narrow for a reasonable debate", ok:true, why:"A fair definition is one a reasonable person would expect."},
     {t:"It is too long", why:"Length is not the problem."},
     {t:"It should come at the end of the speech", why:"Definitions come first."}]},
   {id:"a1u11-q48", lesson:"a1u11-l8", level:2, q:"How should you offer a point of information?", options:[
     {t:"Interrupt at once with a long explanation of your view", why:"Points are short."},
     {t:"Stand: “On that point?”, then ask briefly", ok:true, why:"It is short and polite, and it takes under 15 seconds."},
     {t:"Shout it from your seat", why:"That is not how points are offered."},
     {t:"Wait until the speaker has finished", why:"Points of information happen during speeches."}]},
   /* ---- Lesson 9 ---- */
   {id:"a1u11-q49", lesson:"a1u11-l9", level:1, q:"In Rapoport’s rules, as Dennett described them, what comes last?", options:[
     {t:"Restating the other view", why:"That comes first."},
     {t:"Listing points of agreement", why:"That comes second."},
     {t:"Criticism or rebuttal", ok:true, why:"Criticism comes only after the other three steps."},
     {t:"Mentioning what you learned", why:"That comes third."}]},
   {id:"a1u11-q50", lesson:"a1u11-l9", level:2, q:"What are the four steps of the refutation pattern in this unit?", options:[
     {t:"First, second, third, finally", why:"Those are signposts, not the pattern."},
     {t:"They say, but, because, therefore", ok:true, why:"The steps are their point, your answer, your reason and why it matters."},
     {t:"Claim, grounds, warrant, backing", why:"These are parts of Toulmin’s model."},
     {t:"Open, wide, narrow, close", why:"This is the shape of a discussion."}]},
   {id:"a1u11-q51", lesson:"a1u11-l9", level:2, q:"“That assumes the most popular option is the best one.” Where does this rebuttal aim?", options:[
     {t:"At the evidence", why:"It doesn’t question a figure or source."},
     {t:"At the warrant", ok:true, why:"It names and questions the hidden link."},
     {t:"At the speaker", why:"It isn’t personal."},
     {t:"At the qualifier", why:"No qualifier is discussed."}]},
   {id:"a1u11-q52", lesson:"a1u11-l9", level:2, q:"Which sentence weighs?", options:[
     {t:"“You’re wrong.”", why:"It is a denial, with no comparison."},
     {t:"“Even if the cost is real, the time saved comes back every week.”", ok:true, why:"It compares the size of two effects."},
     {t:"“I don’t like your tone.”", why:"It is about the speaker, not the argument."},
     {t:"“Let me talk about something more interesting.”", why:"It changes the subject."}]},
   {id:"a1u11-q53", lesson:"a1u11-l9", level:3, q:"The other side made one strong point and two weak ones. You have one minute. What is the best plan?", options:[
     {t:"Answer the two weak ones quickly", why:"Ignoring the strongest point is a quiet straw man."},
     {t:"Answer the strong one first", ok:true, why:"It matters most, and listeners are waiting for it."},
     {t:"Ignore all three and give your own case", why:"Unanswered points stand."},
     {t:"Say they are all fallacies", why:"It is only a label, and probably not true."}]},
   {id:"a1u11-q54", lesson:"a1u11-l9", level:2, q:"What is the quickest test that your restatement of the other side is fair?", options:[
     {t:"Ask them: “Is that fair?”", ok:true, why:"If they agree, you can answer the real argument."},
     {t:"Say it louder", why:"Volume doesn’t test fairness."},
     {t:"Ask the audience who agrees with you", why:"That tests popularity, not fairness."},
     {t:"Check that it is shorter than their original argument and easier to answer", why:"A version that is easier to answer may be weaker, which makes it a straw man."}]},
   /* ---- Lesson 10 ---- */
   {id:"a1u11-q55", lesson:"a1u11-l10", level:1, q:"What is intellectual humility?", options:[
     {t:"Low confidence in yourself", why:"It is not low confidence."},
     {t:"Knowing where your knowledge stops", ok:true, why:"This is the definition used in the research."},
     {t:"Never giving your opinion", why:"Humble people still give opinions."},
     {t:"Agreeing with experts on every question, whatever the evidence", why:"That is not the definition."}]},
   {id:"a1u11-q56", lesson:"a1u11-l10", level:2, q:"What did Wood and Porter’s experiments suggest about correcting false beliefs?", options:[
     {t:"Corrections usually make people believe the false claim more", why:"They found no correction that did this."},
     {t:"They generally moved people toward the facts", ok:true, why:"They did, across 52 issues and more than 10,100 people."},
     {t:"Corrections only work on experts", why:"That is not what they found."},
     {t:"Corrections have no effect at all", why:"They generally helped."}]},
   {id:"a1u11-q57", lesson:"a1u11-l10", level:2, q:"Which instruction reduced bias more in Lord, Lepper and Preston’s 1984 study?", options:[
     {t:"“Be as fair and unbiased as possible.”", why:"This helped less."},
     {t:"“Consider the opposite.”", ok:true, why:"Imagining the opposite result reduced bias more."},
     {t:"“Decide quickly.”", why:"That was not one of the instructions."},
     {t:"“Ask a friend before you decide anything about the new evidence.”", why:"That was not one of the instructions."}]},
   {id:"a1u11-q58", lesson:"a1u11-l10", level:2, q:"Which is the best way to say you have partly changed your mind?", options:[
     {t:"“Fine, you win.”", why:"It sounds like defeat and gives no reason."},
     {t:"“You’re right about the cost, but not the timing.”", ok:true, why:"It is specific about what changed and what didn’t."},
     {t:"“I was basically right anyway.”", why:"It hides the change."},
     {t:"Say nothing now, and quietly change your plan later on", why:"Others don’t learn what moved you."}]},
   {id:"a1u11-q59", lesson:"a1u11-l10", level:3, q:"A colleague has just changed her mind in a meeting. What helps most?", options:[
     {t:"“So you admit you were wrong?”", why:"It makes people defend their old view."},
     {t:"“Thanks for being open about it. The new plan makes sense to me.”", ok:true, why:"It welcomes the update and leaves her face intact."},
     {t:"Say nothing, so nobody notices", why:"A short welcome helps."},
     {t:"Tell others later that she gave in", why:"That punishes changing your mind."}]},
   {id:"a1u11-q60", lesson:"a1u11-l10", level:2, q:"Which is NOT a good reason to change your mind?", options:[
     {t:"New, reliable figures", why:"That is a good reason."},
     {t:"A warrant you hadn’t considered", why:"That is a good reason."},
     {t:"The same claim repeated more loudly", ok:true, why:"Repetition makes things feel true without making them true."},
     {t:"A strong counterexample from a reliable source", why:"That is a good reason."}]},
   /* ---- Lesson 11 ---- */
   {id:"a1u11-q61", lesson:"a1u11-l11", level:2, q:"Why compare votes before and after a mini-debate?", options:[
     {t:"To see which side changed more minds", ok:true, why:"The change is fairer than the final total."},
     {t:"To make the debate longer", why:"That is not the reason."},
     {t:"Because official rules always require it", why:"It is a feature of this mini-debate."},
     {t:"So the chair can vote twice and decide the result if the two sides finish with the same score", why:"The chair stays neutral."}]},
   {id:"a1u11-q62", lesson:"a1u11-l11", level:2, q:"In your opening, which sentence makes your claim harder to attack?", options:[
     {t:"“Every store will gain.”", why:"It is too strong for the evidence."},
     {t:"“We aren’t saying every store will gain.”", ok:true, why:"It uses a qualifier that fits the evidence."},
     {t:"“Anyone who disagrees hasn’t thought about it.”", why:"It is an attack on the other side."},
     {t:"“This is obviously right.”", why:"It gives no support, so it is easy to challenge."}]},
   {id:"a1u11-q63", lesson:"a1u11-l11", level:3, q:"The other side says, “Either we keep cars on the street, or it turns into a street of cafés and nothing else.” What is the best rebuttal move?", options:[
     {t:"“That’s a false dilemma, and everyone in this room can see it.”", why:"It is only a label, and a question works better."},
     {t:"“Only two options? All the stores stayed open in the trial.”", ok:true, why:"It asks a question and adds a fact."},
     {t:"“You just don’t like cafés.”", why:"It is an attack on the person."},
     {t:"Ignore it", why:"Unanswered points stand."}]},
   {id:"a1u11-q64", lesson:"a1u11-l11", level:2, q:"What should a closing speech NOT include?", options:[
     {t:"The main clash", why:"That belongs in a closing."},
     {t:"Why your side wins the clash", why:"That belongs in a closing."},
     {t:"A brand-new argument", ok:true, why:"The other side can’t answer it."},
     {t:"A short summary line", why:"That belongs in a closing."}]},
   {id:"a1u11-q65", lesson:"a1u11-l11", level:3, q:"In your final recording you notice that you stated the other side’s strongest point fairly, but rushed the numbers. What is the most useful note?", options:[
     {t:"“Everything is worse.”", why:"It is too general to act on."},
     {t:"“Better: fair restatement. Next: slower numbers.”", ok:true, why:"It is specific about progress and the next step."},
     {t:"“Delete both takes and record them again from the start.”", why:"Both takes are useful for comparison."},
     {t:"“I should always argue the same side.”", why:"Which side doesn’t matter here."}]},
   {id:"a1u11-q66", lesson:"a1u11-l11", level:2, q:"Why might you choose the side you agree with less in a practice debate?", options:[
     {t:"To understand that side from the inside", ok:true, why:"Arguing it makes you see its strongest reasons."},
     {t:"Because it is easier to win", why:"That is not the reason."},
     {t:"To show you have no fixed opinions", why:"That is not the reason."},
     {t:"Because the rules require it", why:"In this practice, you choose."}]}
  ],
});

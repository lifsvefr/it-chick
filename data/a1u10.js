/* Articulation · Unit 10 · Persuasion and rhetoric */
ICA.addUnit({
  id:"a1u10", track:"a1", n:10, title:"Persuasion and rhetoric", icon:"⚖️",
  blurb:"How to change minds honestly, and how to notice when someone is working on yours. You learn the line between persuasion and manipulation, the three appeals from Aristotle, how to meet listeners where they stand, how to build claims with reasons and evidence, Monroe’s motivated sequence, stories and numbers, rhetorical devices, answering objections early and asking for action. Two lessons show the pressure tactics people use on you, and what to say back. The unit ends with a 5-minute persuasive talk, and you record one short pitch at the start and again at the end.",
  goals:[
    "Tell persuasion apart from manipulation, and check your own talk with simple ethical questions",
    "Use ethos, pathos and logos honestly, and build credibility through what you say",
    "Find where listeners stand on your idea and set a goal you can reach in one talk",
    "Build a persuasive case from a clear claim, reasons and evidence, and organize it with Monroe’s motivated sequence",
    "Combine stories and numbers, and use rhetorical devices to make true points memorable",
    "Answer objections before listeners raise them, and end with a specific, easy call to action",
    "Recognize common influence principles and pressure tactics used on you, and slow a decision down"
  ],
  read:[
    {book:"eps", where:"Chapter 13 “Persuasive Speaking”, Sections 13.1 to 13.5", note:"What persuasion is, why it is hard, ethos, logos and pathos, types of propositions, and Monroe’s motivated sequence."},
    {book:"commprac", where:"Chapter 6 “Persuasion”", note:"Models of persuasion, including dual processing (the elaboration likelihood model), with a box on sales techniques to watch for."}
  ],
  checkpoint:["a1u10-q02","a1u10-q08","a1u10-q14","a1u10-q20","a1u10-q26","a1u10-q32","a1u10-q38","a1u10-q44","a1u10-q50","a1u10-q56","a1u10-q62","a1u10-q68"],
  lessons:[
  /* ===================== LESSON 1 · Persuasion or manipulation? ===================== */
  {id:"a1u10-l1", title:"Persuasion or manipulation?", minutes:65,
   hook:{q:"Two gyms want you to join. The first says: “Here are our prices and a free trial week. Think it over.” The second says: “This price ends at midnight, and only two places are left.” Neither of the second gym’s claims is true. What makes the second one manipulation?", options:["It uses emotion to make you want to join","It is about money","It is false, and it rushes you","It is shorter, so you get less information"], answer:2,
     reveal:"**It is false, and it rushes you.** Emotion is not the problem: honest persuasion uses feelings too. The problem is the lie and the pressure. Together they take away your chance to think and choose. This lesson shows where the line between persuasion and manipulation is, so you can stay on the right side of it, and notice when someone else doesn’t."},
   goals:[
     "Record a short persuasive pitch to compare with at the end of the unit",
     "Say what persuasion is, and how it differs from manipulation and force",
     "Spot trickery, pressure and appeals that skip the listener’s judgment",
     "Check your own message with four questions before you persuade"
   ],
   learn:[
    {h:"Your starting recording", body:[
      {lead:"This unit is about persuading: asking people to believe something or do something, in a way that respects them."},
      "Before you learn anything new, record how you persuade today. You will do the same task in lesson 12 and compare the two takes. Read the card, then record once, without practicing first.",
      {lab:"speak", task:"a1u10-l1-s0", t:"Starting recording: the repair café", prompt:"In about 60 seconds, persuade your neighbors at a residents’ meeting to vote for a three-month trial of a repair café. Say clearly what you want, give two reasons with facts from the card, answer the worry about noise and strangers, and end with exactly what you want them to do. Use only the facts on the card. Do it once, without practicing first.", seconds:60, textLabel:"Your card", text:"**The Linden Court repair café (an invented proposal)**\n\n**The idea:** a free repair café in the building’s community room, on the first Saturday of each month, 10 a.m. to 1 p.m. Volunteers help people fix small electrical items, clothes, toys and bikes. You learn to fix things with them.\n\n**The trial:** three months, then the residents vote again.\n\n**Cost:** $150 for tools and insurance for the three months, from the residents’ fund, which has $2,400.\n\n**Volunteers so far:** six, including a retired electrician, two people who sew and a bike mechanic.\n\n**From a nearby town:** their repair café fixes about 7 out of 10 items that people bring.\n\n**The worry some neighbors have:** noise and strangers in the building. The community room has its own street door, visitors sign in, and it ends at 1 p.m.\n\n**What you want tonight:** a yes vote for the three-month trial.\n\n**Your task (about 60 seconds):** persuade the meeting.", rubric:["I said clearly what I wanted, near the start","I gave two reasons, each with a fact from the card","I answered the worry about noise and strangers","I ended with one clear request: a yes vote for the trial tonight","I used only facts from the card, with nothing made bigger than it is","It took about 60 seconds (45 to 75)"]},
      "Play your take once. Check off only the points you can really hear. Then keep it and leave it: you will need it in lesson 12."
    ]},
    {h:"What persuasion is", body:[
      {lead:"You persuade people every day: a friend to try a new restaurant, a manager to give you a day off, a child to wear a coat."},
      "The textbook *Exploring Public Speaking* is by Barbara Tucker, Kristin Barton and co-authors. It gives a simple definition from another textbook writer, Stephen Lucas: persuasion is “the process of creating, reinforcing, or changing people’s beliefs or actions.” The authors sum up the difference from informing in one line: information plus change equals persuasion.",
      "They also quote a fuller definition from the persuasion researcher Richard Perloff. In his words, persuasion is “a symbolic process in which communicators try to convince other people to change their attitudes or behavior regarding an issue through the transmission of a message, in an atmosphere of free choice.”",
      {list:["**Symbolic:** it works through words, pictures and other signs, not force.","**Try to convince:** it is an attempt. It can fail.","**Free choice:** the listener can say no. They decide whether you succeed."]},
      "Unit 9 (“Explaining and informing”) was about helping people understand. This unit is about asking them to change. Both need clear words and true facts."
    ]},
    {h:"Persuasion, manipulation and force", body:[
      "The open textbook *Communication in Practice* (Jeremy Rose) starts its persuasion chapter with three ways to stop people from doing something unsafe: put up a barrier, punish them, or persuade them. Only persuasion gets real agreement. He calls it “buy-in”. People who are forced stop as soon as nobody is watching. People who are persuaded keep going.",
      "Philosophers describe a third kind of influence, between persuasion and force. The *Stanford Encyclopedia of Philosophy* says that [[manipulation]] is often described as influence that is “neither coercion nor rational persuasion”.",
      {table:[["","How it works","The listener’s choice"],["[[persuasion|Persuasion]]","True reasons and honest feelings that the listener can judge","Free. They can weigh it and say no."],["[[manipulation|Manipulation]]","Tricks, hidden pressure, or feelings that have nothing to do with the decision","Looks free, but the choice is bent"],["[[coercion|Coercion]]","Threats or force: “Do it, or else.”","Not free"]]},
      {key:"Persuasion gives people better reasons to choose. Manipulation gets the choice without good reasons."}
    ]},
    {h:"Three signs of manipulation", body:[
      "The *Stanford Encyclopedia of Philosophy* describes three main ideas about what makes influence manipulative. Philosophers still argue about the exact line, but the three ideas give you a practical checklist:",
      {table:[["Sign","What it looks like","Example"],["Trickery","False or misleading claims, or facts left out on purpose","“Everyone on the team has already agreed.” (They haven’t.)"],["Pressure","Pushing harder than the situation needs: guilt, rushing, nagging, embarrassing","“If you cared about the team, you’d sign now.”"],["Skipping judgment","Using a weakness or a feeling that has nothing to do with the question","Pushing someone to decide when they are tired, scared or grieving"]]},
      "Emotion alone is not manipulation. The same encyclopedia notes that a graphic warning about the dangers of smoking is “not obviously manipulative”, even when it adds no new facts. The feeling fits the truth. An appeal becomes manipulative when the feeling is false, out of proportion, or used to stop people thinking."
    ]},
    {h:"Worked example: Leila’s two pitches", body:[
      "Leila wants her team to switch to a new shared calendar app. Here is a version that crosses the line.",
      {ex:"“OK, everyone else in the company has already switched. If we don’t sign up today, we lose the discount forever. Honestly, only someone who enjoys wasting time would say no to this.”", label:"Before"},
      "Three problems: “everyone else” is not true (only two teams have switched); the discount ends in a month, not today; and the last line shames anyone who has a question.",
      {ex:"“I’d like us to try the new calendar app for one month. Two other teams use it, and they say booking rooms takes about half the time. The discount lasts until the end of the month, so there’s time to try it first. If it doesn’t work for us, we go back. What questions do you have?”", label:"After"},
      "The second version asks for something clear, gives a true reason, states the deadline honestly and invites questions. It may persuade fewer people today. It will not make anyone feel tricked tomorrow."
    ]},
    {h:"Your turn 1: label the lines", body:[
      {h:"Your turn 1"},
      "A salesperson phones Mr. Okafor about solar panels for his roof. In your notes, label each line **H** (honest persuasion), **T** (trickery), **P** (pressure) or **S** (skipping judgment).",
      {ol:["“Panels like these usually cut a home’s electricity bill. Our customers on your street save about $40 a month.” (This is true.)","“The government grant ends tonight.” (The grant runs until next year.)","“I’ve already told my manager you’re interested, so you can’t really back out now.”","“I know your wife passed away last month. She’d want you to do this.”","“Here’s our written quote. Take a week, and compare it with two other companies.”","“There’s no catch at all.” (The contract has a 20-year lease that he doesn’t mention.)"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:["**H:** a true, relevant reason he can check.","**T:** a false deadline.","**P:** it makes him feel he owes the caller something he never agreed to.","**S:** it uses his grief, which has nothing to do with the quality of the panels.","**H:** it gives him time and invites a comparison.","**T:** a fact left out on purpose. A 20-year lease is a big “catch”."]},
      "Lines 1 and 5 show that a seller can persuade without crossing the line. The others work, when they work, by stopping Mr. Okafor from thinking clearly."
    ]},
    {h:"Four questions before you persuade", body:[
      {lead:"Unit 1 (lesson 9) gave three ethical questions for any message: honesty, respect and responsibility. Persuasion needs them most."},
      "Before an important request, ask yourself four questions:",
      {ol:["**Is it true, and is it the whole picture?** No invented numbers, no important facts left out. (See {{ethical-communication}}.)","**Would it still work if they knew exactly what I am doing and why?** Honest reasons still work when people see them. Tricks stop working.","**Can they say no without a cost that I created?** No invented deadlines, guilt or embarrassment.","**Am I giving reasons they can judge?** Facts they can check, feelings that fit the facts."]},
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-sage" x="10" y="8" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="30" text-anchor="middle">1 True and complete?</text><text class="s" x="170" y="46" text-anchor="middle">nothing invented, nothing hidden</text><rect class="d-soft" x="10" y="64" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="86" text-anchor="middle">2 Works if they knew?</text><text class="s" x="170" y="102" text-anchor="middle">no hidden methods</text><rect class="d-gold" x="10" y="120" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="142" text-anchor="middle">3 Free to say no?</text><text class="s" x="170" y="158" text-anchor="middle">no invented cost for saying no</text><rect class="d-rose" x="10" y="176" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="198" text-anchor="middle">4 Reasons they can judge?</text><text class="s" x="170" y="214" text-anchor="middle">facts to check, feelings that fit</text></svg>', alt:"Four stacked boxes: 1 true and complete, nothing invented or hidden; 2 would it work if they knew, no hidden methods; 3 free to say no, no invented cost; 4 reasons they can judge, facts to check and feelings that fit.", cap:"If the answer to any question is no, change the message before you use it."},
      "Aristotle, whose ideas you meet in lesson 2, already saw the danger. According to the *Stanford Encyclopedia of Philosophy*, he thought the skill of persuasion could serve good or bad causes. The skill doesn’t make a message right or wrong. The speaker’s choices do."
    ]},
    {h:"When it is used on you", body:[
      "The same four questions protect you. When someone wants a quick yes from you, notice these warning signs:",
      {list:["**Hurry:** “Today only.” “I need an answer now.”","**Secrecy:** “This offer is just for you; don’t mention it to anyone.”","**No straight answers:** your questions get a joke, a compliment or a new topic.","**Guilt or shame:** you start to feel bad for wanting to think.","**A feeling that doesn’t fit:** fear, flattery or sadness that has nothing to do with the decision."]},
      "One sign does not prove manipulation. Real deadlines exist. But two or three together are a good reason to slow down. A simple, polite line helps: “I don’t decide on the same day. I’ll get back to you.” Lessons 10 and 11 show the most common techniques and more ways to respond."
    ]},
    {h:"Your turn 2: rewrite the pressure", body:[
      {h:"Your turn 2"},
      "Each line below crosses the line. In your notes, rewrite each one as honest persuasion. Keep the request; change how it is asked. You can invent true details.",
      {ol:["A volunteer to a neighbor: “Everyone on the street has signed the petition except you.” (About half have signed.)","A manager to a team: “Anyone who doesn’t stay late on Friday obviously doesn’t care about this company.”","A friend selling cosmetics online: “Buy it now, before the price goes up!” (She has no plan to raise the price.)"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. “About half the street has signed the petition for a safer crossing. Would you like to read it? No pressure if it’s not for you.”\n2. “We need three people to stay until seven on Friday to finish the order. I know Fridays are hard. Who could do it? I’ll make sure you can leave early next week.”\n3. “I’m selling this cream for $18. Here’s what’s in it. If you’d like to try it, I can bring a sample first.”", label:"Models for Your turn 2"},
      "Each model keeps the request, uses true facts and leaves room to say no. Model 2 also offers something fair in return, which is honest exchange, not pressure."
    ]},
    {h:"Your turn 3: an honest pitch", body:[
      {h:"Your turn 3"},
      "The old script for a community concert uses false urgency and guilt. Read the card, then record an honest version.",
      {lab:"speak", task:"a1u10-l1-s1", t:"Your turn 3: the concert pitch, made honest", prompt:"In about 45 seconds, invite your coworkers to buy tickets for a community concert. Say clearly what you are asking, give two true reasons from the card, state the deadline honestly, use no false urgency or guilt, and make it easy to say no.", seconds:45, textLabel:"Your card", text:"**The old script (don’t use it):** “Tickets are almost gone, so you have to buy one right now. If you don’t come, you don’t care about the kids.”\n\n**The true facts:**\n\n- A concert by the city youth orchestra, Saturday the 14th, 7 p.m., at the Lakeside Library hall.\n\n- Tickets: $12. About 80 of 200 tickets are left.\n\n- Ticket money pays for instrument repairs. Last year it paid for 15 repaired violins.\n\n- The program: film music and two pieces written by the students.\n\n- Tickets are on sale until Friday at noon, from you or at the library desk.\n\n**Your task (about 45 seconds):** an honest invitation.", rubric:["I said clearly what I was asking","I gave two true reasons from the card","I stated the deadline honestly: Friday at noon","I used no false urgency, guilt or shame","I made it easy to say no","It took about 45 seconds"], model:"I’m selling tickets for the city youth orchestra’s concert on Saturday the 14th, and I’d love some of you to come."},
      "Play it back once and use the rubric. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“I’m selling tickets for the city youth orchestra’s concert on Saturday the 14th, and I’d love some of you to come. It’s at seven, in the Lakeside Library hall, and tickets are twelve dollars. Two reasons. First, the music: they’re playing film music, and two pieces the students wrote themselves. Second, the money pays for instrument repairs. Last year it fixed fifteen violins. There are about eighty tickets left, and I’m selling them until Friday at noon. If you’d like one, come and find me. And if it’s not your kind of evening, that’s completely fine.”", label:"Model answer (about 45 seconds)"},
      "The model gives the request first, two true reasons, the real deadline and an easy way out. Notice that “about eighty left” is honest information, not pressure: it is true, and the speaker doesn’t use it to rush anyone."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking all emotion is manipulation","Use feelings that fit the true facts"],["An invented deadline or “last chance”","Say the real deadline, or none"],["“Everyone else has already…” (when they haven’t)","Give the real number"],["Making people feel bad for asking questions","Invite questions"],["Leaving out the fact that would change their mind","Say it, and answer it (lesson 8 shows how)"]]}
    ]},
    {h:"Key words", body:[
      {terms:["persuasion","manipulation","coercion"]}
    ]}
   ],
   try:[
    {id:"a1u10-l1-x1", after:1, type:"mcq", q:"According to Perloff’s definition, which of these is NOT persuasion?", options:[
      {t:"A friend gives you three reasons to watch a film", why:"It gives reasons in words and leaves you a free choice, so it is persuasion."},
      {t:"A landlord threatens to raise your rent unless you vote his way", ok:true, why:"A threat removes free choice. That is coercion, not persuasion."},
      {t:"A poster shows a photo of a clean beach and asks you to pick up litter", why:"Pictures are symbols too, and you can ignore the poster."},
      {t:"A doctor explains the evidence for a vaccine, then lets you decide for yourself", why:"It gives evidence and leaves the decision to you, so it is persuasion."}]},
    {id:"a1u10-l1-x2", after:2, type:"sort", q:"Is each one mainly persuasion, manipulation or coercion?", buckets:["Persuasion","Manipulation","Coercion"], items:[
      {t:"“Here’s the data from the trial. What do you think?”", b:0, why:"It gives reasons the listener can judge, and it asks a real question."},
      {t:"“Only three left!” (There are fifty.)", b:1, why:"It is a false claim that rushes the choice."},
      {t:"“Sign, or you lose your job.”", b:2, why:"It is a threat, so the choice is not free."},
      {t:"“A good daughter would lend me the money.”", b:1, why:"It uses guilt as pressure instead of giving a reason."},
      {t:"“I think the earlier train is better: it’s cheaper and less crowded.”", b:0, why:"It is an opinion with true reasons."},
      {t:"“Give me your phone, or you’re not leaving this room.”", b:2, why:"It uses force, or the threat of force."}]},
    {id:"a1u10-l1-x3", after:3, type:"mcq", q:"A road-safety video shows a real crash and says that seat belts save lives. Is the emotion in it manipulation?", options:[
      {t:"Yes: any strong emotion in a message is a form of manipulation", why:"Emotion alone is not the test. Honest persuasion uses feelings too."},
      {t:"Not necessarily: the feeling fits the facts", ok:true, why:"Viewers can still judge the message. The *Stanford Encyclopedia* gives graphic smoking warnings as an example that is not obviously manipulative."},
      {t:"No: anything shown on video is persuasion", why:"Videos can manipulate too, for example with false facts."},
      {t:"Yes, because it is about safety", why:"The topic doesn’t decide it. Truth, pressure and fit do."}]},
    {id:"a1u10-l1-x4", after:6, type:"spot", q:"Tap the parts of this car seller’s pitch that cross the line into manipulation.", ask:"crosses the line", parts:[
      {t:"“It’s a 2018 model with 60,000 miles.", flag:false, why:"This is a fact you can check."},
      " ",{t:"Here are the service records.", flag:false, why:"This is evidence you can read."},
      " ",{t:"Three other buyers are coming this afternoon,", flag:true, why:"The seller invents competition to rush you. Nobody else is coming."},
      " ",{t:"and you look like someone who can make a quick decision.", flag:true, why:"This is flattery that pushes you to skip thinking."},
      " ",{t:"You’re welcome to take it to a mechanic first.”", flag:false, why:"The seller invites you to check the car, which is a sign of honest selling."}]},
    {id:"a1u10-l1-x5", after:7, type:"match", q:"Match each question from the lesson with what it protects against.", pairs:[
      ["Is it true, and is it the whole picture?","Lies, and facts left out","Honesty comes first."],
      ["Would it still work if they knew what I’m doing?","Hidden methods","Tricks fail when people see them."],
      ["Can they say no without a cost I created?","Pressure","Invented deadlines and guilt add a cost."],
      ["Am I giving reasons they can judge?","Skipping judgment","Reasons and fitting feelings keep thinking switched on."]]},
    {id:"a1u10-l1-x6", after:8, type:"mcq", q:"A caller offers Mei a “special loan rate” and adds, “This is just for you. Please don’t discuss it with your family first.” Which warning sign is this?", options:[
      {t:"Secrecy", ok:true, why:"It cuts her off from people who could help her think. Honest offers survive a conversation with family."},
      {t:"Hurry", why:"Nothing in this line rushes her, though the caller may do that too."},
      {t:"A real deadline", why:"No deadline is mentioned."},
      {t:"Honest persuasion, because it gives a good reason", why:"Asking her not to talk to her family is a warning sign, not a reason."}]},
    {id:"a1u10-l1-x7", after:10, type:"mcq", q:"Which rewrite of “Sign up now, or you’ll regret it forever!” is honest persuasion?", options:[
      {t:"“Sign up now, or you’ll really regret it!”", why:"It is still a threat of regret, with no reason."},
      {t:"“Most smart people in your situation have already signed up, so you should too.”", why:"It is a vague claim that suggests you are not smart if you wait."},
      {t:"“The course starts on June 3. Early sign-up saves $20 until May 20.”", ok:true, why:"It gives true dates and a real saving, and the choice stays free."},
      {t:"“I can’t believe you’re still thinking about it.”", why:"It uses shame instead of a reason."}]},
    {id:"a1u10-l1-x8", after:12, type:"mcq", q:"A charity shows a real photo of a flooded village and says that $20 buys clean water for one family for a month. You can give or not. Is this manipulation?", options:[
      {t:"Yes, because the photo makes people sad", why:"A sad feeling that fits true facts is not manipulation by itself."},
      {t:"Yes, because it asks for money", why:"Asking for money is not manipulation."},
      {t:"No: it passes the four questions", ok:true, why:"The photo and the number are true, the feeling fits, and the choice is free."},
      {t:"It can’t be judged without first knowing the charity’s name and its yearly report", why:"You can judge the message itself with the four questions."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Check a request before you make it", how:[
       "Choose a real request you will make soon: at work, at home or in a group.",
       "Before you ask, run the four questions: true and complete? would it work if they knew? free to say no? reasons they can judge?",
       "Change anything that fails. Then make the request.",
       "Afterward, write a few words about how it went. Don’t write names or private details."],
      write:"My request (a short label)… Anything I changed after the four questions… How it went…"},
     {t:"Notice one attempt on you", how:[
       "This week, notice one time someone tries to persuade you: an ad, a sales call, a message, a friend.",
       "Check it for the warning signs: hurry, secrecy, no straight answers, guilt, a feeling that doesn’t fit.",
       "Decide whether it was persuasion or manipulation, and why."],
      write:"What they wanted me to do… Warning signs I noticed (or none)… My verdict and why…"}],
    proof:"A starting recording, a request checked with the four questions, and one persuasion attempt you noticed and judged."},
   read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.2 “A Definition of Persuasion”", note:"The two definitions from this lesson, and the idea of persuasion as a scale."},{book:"commprac", where:"Chapter 6 “Persuasion”, Section 6.2 “What Is Persuasion?”", note:"Why force works only while someone is watching, and what “buy-in” means."}]
  },
  /* ===================== LESSON 2 · Ethos, pathos and logos ===================== */
  {id:"a1u10-l2", title:"Ethos, pathos and logos", minutes:65,
   hook:{q:"Aristotle wrote about persuasion more than 2,300 years ago. Where did he say a speaker’s trustworthiness should come from, as part of the skill of speaking?", options:["Their reputation before they speak","Their title and their degrees","What they say in the speech itself","The quality of their clothes"], answer:2,
     reveal:"**From the speech itself.** According to the *Stanford Encyclopedia of Philosophy*, Aristotle thought a good reputation before the speech was not part of the speaker’s skill. The skill was to show good sense, good character and goodwill through what you say. Reputation still matters, of course. But his idea is useful for anyone without a title: you can build trust with your words. This lesson shows how, and how to use feelings and reasons honestly."},
   goals:[
     "Name Aristotle’s three appeals and say what each one is based on",
     "Build credibility in what you say: knowledge, honesty and goodwill",
     "Use feelings that fit the facts, including fear, without crossing the line",
     "Combine all three appeals in a short spoken request"
   ],
   learn:[
    {h:"Three ways to persuade", body:[
      {lead:"In the fourth century BCE, the Greek philosopher Aristotle studied speakers in the assemblies and law courts of Athens, and wrote a book called *Rhetoric*."},
      "He defined rhetoric as the ability to see what could persuade in each case. He also described three kinds of persuasion that a speaker creates in a speech. Public-speaking courses still teach them by their Greek names:",
      {table:[["Appeal","Based on","The listener asks"],["[[ethos|Ethos]]","The speaker’s character","“Can I trust this person?”"],["[[pathos|Pathos]]","The listeners’ feelings","“How do I feel about this?”"],["[[logos|Logos]]","The argument itself","“Does this make sense?”"]]},
      {fig:'<svg viewBox="0 0 340 236"><path class="d-ink" d="M170 40 L60 196 L280 196 Z" fill="none" stroke-width="2"/><circle class="d-sage" cx="170" cy="40" r="30" stroke-width="2"/><text x="170" y="45" text-anchor="middle">Ethos</text><circle class="d-rose" cx="60" cy="196" r="30" stroke-width="2"/><text x="60" y="201" text-anchor="middle">Pathos</text><circle class="d-soft" cx="280" cy="196" r="30" stroke-width="2"/><text x="280" y="201" text-anchor="middle">Logos</text><text class="s" x="170" y="88" text-anchor="middle">the speaker</text><text class="s" x="60" y="146" text-anchor="middle">the listeners</text><text class="s" x="280" y="146" text-anchor="middle">the message</text><text class="s" x="170" y="160" text-anchor="middle">a good case</text><text class="s" x="170" y="176" text-anchor="middle">uses all three</text></svg>', alt:"A triangle with ethos at the top (the speaker), pathos at the bottom left (the listeners) and logos at the bottom right (the message). In the middle: a good case uses all three.", cap:"Each appeal points to one part of the situation: who speaks, who listens, and what is said."},
      "A strong case usually uses all three. Facts without trust are ignored. Trust without facts is empty. Feelings without either can turn into manipulation (lesson 1)."
    ]},
    {h:"Ethos: why listeners trust you", body:[
      "According to the *Stanford Encyclopedia of Philosophy*, Aristotle named three things a speaker must show: **practical wisdom** (good sense), **virtue** (good character) and **goodwill** toward the listeners. If one is missing, listeners can doubt the advice.",
      "Modern researchers still use similar parts. *Communication in Practice* combines character and goodwill into one dimension, trustworthiness, while the researchers James McCroskey and Jason Teven argued in 1999 that goodwill should stay a separate part. The three questions are useful either way:",
      {table:[["Part of [[credibility]]","The listener wonders","Show it in words"],["Competence","“Do you know what you’re talking about?”","Relevant experience; named sources"],["Character","“Are you honest with me?”","Admit limits; mention the other side; say whether you gain anything"],["Goodwill","“Do you care about us?”","Show you know their interests"]]},
      {key:"Credibility is not something you have. It is something listeners give you, moment by moment."}
    ]},
    {h:"Building ethos with words", body:[
      "Kwame drives a city bus. He wants the city council to put a shelter at one bus stop. Here are two ways he could start.",
      {ex:"“Hi. I’m just a bus driver, so I don’t really know much about this, but I think maybe a shelter would be nice.”", label:"Before"},
      {ex:"“I’ve driven the number 12 route for nine years. Every weekday morning I see about 30 people waiting at Elm Street, with no shelter, in the rain. Many of them are older people going to the clinic. I know the budget is tight, so I’ll keep this short and ask for one thing.”", label:"After"},
      "The second opening shows competence (nine years, a number he has seen himself), character (he admits the budget problem) and goodwill (he thinks of the riders and of the council’s time). He didn’t need a title.",
      {list:["**Use what you really know:** experience, a role, something you saw yourself.","**Borrow credibility honestly:** *Exploring Public Speaking* advises citing sources your audience trusts. Say who found it and when.","**Never invent it.** The same authors warn that it is wrong to make up stories of personal involvement, even for a good cause."]}
    ]},
    {h:"Your turn 1: stronger openings", body:[
      {h:"Your turn 1"},
      "Each opening below weakens the speaker’s ethos. In your notes, say which part is weak (competence, character or goodwill), then rewrite the opening. You can invent true-sounding details about yourself.",
      {ol:["At a parents’ meeting: “I’m not an expert or anything, but I kind of think the school trip is too expensive.”","To a new team: “Trust me, I know what I’m doing. Just follow the plan.”","To neighbors: “As the building manager, I’ve decided that bikes can’t be kept in the hallway anymore. That’s it.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Weak competence: the speaker undercuts herself. “I’ve helped plan the trip for three years, and this year the price went from $180 to $290. I think we can bring it down.”\n2. Weak character: “trust me” asks for trust instead of earning it. “Before I explain the plan, here’s why I chose it, and one risk I’m still worried about.”\n3. Weak goodwill: no sign that she cares about the neighbors. “I know many of you have no other place for your bikes. The fire inspector told us the hallway must stay clear. Let’s look at the options together.”", label:"Models for Your turn 1"},
      "Notice that model 2 builds trust by admitting a risk. Showing the limits of your case usually makes listeners trust you more, not less. Lesson 8 returns to this."
    ]},
    {h:"Pathos: feelings that fit", body:[
      {lead:"For Aristotle, persuasion also works through the listeners’ feelings: anger, fear, pity, joy, love of their community."},
      "*Exploring Public Speaking* adds practical advice. Strong stories and pictures move people more than a request alone. But emotions can also hide weak logic. The authors warn that name-calling and angry, inflammatory language are often unethical, or at least backfire. In their view, anger and guilt can work but can also backfire, and positive emotions such as pride, sympathy and contentment are usually more productive.",
      "Three habits keep pathos honest:",
      {list:["**Fit:** the feeling matches the true size of the problem.","**Show, don’t announce:** “It’s very sad” moves no one. “She waited 40 minutes in the rain with her walker” does.","**Leave room to think:** feeling and facts together, so listeners can still judge."]}
    ]},
    {h:"Fear appeals", body:[
      "A [[fear-appeal|fear appeal]] warns listeners about a danger. Many people think fear always backfires. Research says otherwise. In 2015, Melanie Tannenbaum and colleagues published a large review of fear-appeal experiments in *Psychological Bulletin*: 127 articles, with more than 27,000 participants. They found that fear appeals changed attitudes, intentions and behavior, though the effects were small. They worked better when the message also said how to avoid the danger, and they found no evidence that fear appeals backfire on average.",
      "*Exploring Public Speaking*, drawing on the researcher Daniel O’Keefe, gives four things a speaker must prove when using fear:",
      {ol:["The danger is real.","It applies to these listeners.","The solution works.","The solution is available to them."]},
      {warn:"A fear appeal that exaggerates the danger is trickery, however good the cause. Use real numbers, and always give the way out."}
    ]},
    {h:"Logos: reasons people accept", body:[
      "Logos is the argument: claims, reasons and evidence. Lesson 4 shows how to build them.",
      "One idea from Aristotle helps with spoken arguments. According to the *Stanford Encyclopedia of Philosophy*, his main tool, the **enthymeme**, starts from opinions the audience already accepts, and is usually shorter than a full logical proof. Listeners fill in the missing step themselves.",
      {ex:"Spoken: “This plan cuts our heating bill by a third, so let’s approve it.”\nUnstated step that listeners supply: “We should approve plans that save money.”", label:"Example: the unstated step"},
      "This is efficient when the listeners really share the unstated idea. It fails when they don’t. If some neighbors care more about comfort than cost, say the step out loud and give a reason for it."
    ]},
    {h:"Worked example: one request, three appeals", body:[
      "Sione asks his sports club to buy a defibrillator, a machine that can restart a heart, for the clubhouse.",
      {ex:"Ethos: “I’ve been the club’s first-aid volunteer for four years, and I did the defibrillator training last spring.”\nPathos: “Last year, a player at a club across town collapsed during a game. An ambulance took twelve minutes. A bystander with a defibrillator kept him alive.”\nLogos: “The nearest ambulance station is fifteen minutes away. The machine talks you through each step, so any of us could use it. It costs about $1,500: less than we spend on new balls in two seasons.”\nRequest: “I’d like us to vote tonight to buy one.”", label:"Worked example: Sione’s request"},
      "Each appeal does a different job. Ethos earns a hearing. Pathos makes the risk real. Logos shows that the request is reasonable. The story is true and typical, and the request is specific."
    ]},
    {h:"Your turn 2: label the appeals", body:[
      {h:"Your turn 2"},
      "Ana asks her company to offer one free language class a week. In your notes, label each sentence **E** (ethos), **P** (pathos) or **L** (logos).",
      {ol:["“I’ve taught Spanish in evening classes for six years, so I’ve seen what one hour a week can do.”","“Last month, a customer cried with relief when Jun answered her in her own language.”","“A third of our customers say on our survey that they prefer another language to English.”","“The class would cost about $3,000 a year, less than one week of temporary staff.”","“I know many of you are worried about time, so I’ve planned it for lunch hour.”"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {ol:["**E:** relevant experience (competence).","**P:** a true story that shows the feeling.","**L:** survey evidence.","**L:** a cost comparison.","**E:** goodwill: she shows she understands the listeners’ worry."]},
      "Sentence 5 is a little different from sentence 1. It builds ethos through goodwill, not knowledge. Some sentences do two jobs at once; that is normal."
    ]},
    {h:"Your turn 3: all three appeals", body:[
      {h:"Your turn 3"},
      "Read the card, then record a short request that uses all three appeals.",
      {lab:"speak", task:"a1u10-l2-s1", t:"Your turn 3: brighter stairs", prompt:"In about 60 seconds, ask your building’s residents’ board to replace the lights on the back stairs. Use all three appeals: one sentence that shows why they can trust you, one feeling that fits the facts, and at least two facts. End with your request.", seconds:60, textLabel:"Your card", text:"**The back-stairs lights (an invented building)**\n\n- You have lived in the building for six years and use the back stairs every evening.\n\n- Two of the five lights on the back stairs have been broken since October.\n\n- Last winter, two residents fell on the stairs in the dark. One broke a wrist.\n\n- A quote from an electrician: $900 for five new LED lights with motion sensors.\n\n- The new lights use less electricity: the quote says they save about $200 a year.\n\n- The maintenance budget has $3,500 left this year.\n\n**Your request:** that the board approve the $900 at its next meeting.\n\n**Your task (about 60 seconds):** use ethos, pathos and logos.", rubric:["I said one thing that shows why they can trust me","I used a feeling that fits the facts, with no exaggeration","I gave at least two facts from the card","I made my request clearly at the end","It took about 60 seconds"], model:"I’ve lived here for six years, and I use the back stairs every evening."},
      "Play it back. Which appeal was strongest? Which was weakest? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“I’ve lived here for six years, and I use the back stairs every evening, so I know them well. Since October, two of the five lights have been broken. In the dark, the steps are hard to see. Last winter, two of our neighbors fell there, and one of them broke her wrist. I don’t want anyone else to get hurt. An electrician has quoted nine hundred dollars for five new lights with motion sensors. They use less electricity, so they’d save about two hundred dollars a year. The maintenance budget still has about thirty-five hundred dollars this year. So I’d like to ask the board to approve the nine hundred dollars at your next meeting.”", label:"Model answer (about 60 seconds)"},
      "Ethos: six years and daily use. Pathos: two real falls and a plain “I don’t want anyone else to get hurt”, with no drama. Logos: the cost, the saving and the budget. The request is specific: the amount and the meeting."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“I’m not an expert, but…”","Say what you do know: your experience or your source"],["“Trust me.”","Earn trust: show your reasons and admit a limit"],["Announcing a feeling: “This is so sad.”","Show one true detail"],["A scary story with no way out","The danger, then the solution and how to get it"],["Facts only, with no sign you care about the listeners","Add goodwill: show you know their interests"]]}
    ]},
    {h:"Key words", body:[
      {terms:["ethos","pathos","logos","credibility","fear-appeal"]}
    ]}
   ],
   try:[
    {id:"a1u10-l2-x1", after:0, type:"match", q:"Match each term from Aristotle with what it is based on.", pairs:[
      ["Ethos","The speaker’s character, as shown in the speech","It answers “Can I trust this person?”"],
      ["Pathos","The listeners’ feelings","It answers “How do I feel about this?”"],
      ["Logos","The argument itself","It answers “Does this make sense?”"],
      ["Rhetoric","The ability to see what could persuade in each case","This is Aristotle’s definition of the skill."]]},
    {id:"a1u10-l2-x2", after:1, type:"sort", q:"Which part of credibility does each line mainly show?", buckets:["Competence","Character","Goodwill"], items:[
      {t:"“I’ve repaired these machines for ten years.”", b:0, why:"Experience shows knowledge."},
      {t:"“According to the city’s 2025 traffic count…”", b:0, why:"A named source adds competence."},
      {t:"“I’ll be honest: this plan has one weak point.”", b:1, why:"Admitting a limit shows honesty."},
      {t:"“To be clear, I gain nothing from this: I don’t own a business near the park.”", b:1, why:"Saying whether you gain anything is honesty about your motive."},
      {t:"“I know you’re all busy, so I’ll take five minutes.”", b:2, why:"It shows care for the listeners."},
      {t:"“This plan was built around what parents told us they need.”", b:2, why:"It puts the listeners’ interests first."}]},
    {id:"a1u10-l2-x3", after:2, type:"mcq", q:"Priya, a pharmacist, asks her town to fund a medicine take-back box. Which first sentence builds ethos best?", options:[
      {t:"“Trust me on this one, I really know what I’m talking about.”", why:"It asks for trust without giving a reason for it."},
      {t:"“I’m not sure I’m the right person to talk about this, so sorry in advance.”", why:"It weakens her own competence."},
      {t:"“At my pharmacy, people ask me every week where old pills should go.”", ok:true, why:"It shows real, relevant experience: she sees the need herself."},
      {t:"“Everyone agrees this is a great idea.”", why:"It is a claim about others, with no evidence, and it is probably not true."}]},
    {id:"a1u10-l2-x4", after:5, type:"mcq", q:"Which emotions do the authors of *Exploring Public Speaking* say can work but can also backfire?", options:[
      {t:"Pride and contentment", why:"The authors call positive emotions like these usually more productive."},
      {t:"Anger and guilt", ok:true, why:"They say these can be effective but can backfire."},
      {t:"Sympathy and pride", why:"These are on their list of more productive emotions."},
      {t:"All emotions equally, so it is safest to leave feelings out of a persuasive talk completely", why:"They don’t advise leaving feelings out; they advise choosing them carefully."}]},
    {id:"a1u10-l2-x5", after:6, type:"mcq", q:"What did Tannenbaum and colleagues’ 2015 review find about fear appeals?", options:[
      {t:"They usually backfire, so speakers should never use them", why:"The review found no evidence that they backfire on average."},
      {t:"They work, with small effects, better when the message gives a way out", ok:true, why:"This is the main finding: the effects were small, and fear appeals worked better when the message gave a clear way out."},
      {t:"They work only for very frightening messages, such as photos of serious injuries", why:"The review compared many kinds of messages; it did not find that only extreme ones work."},
      {t:"They change attitudes but never behavior", why:"The review found effects on behavior too."}]},
    {id:"a1u10-l2-x6", after:6, type:"order", q:"Put the four things a fear appeal must prove in the order *Exploring Public Speaking* gives them.", items:[
      {t:"The danger is real", why:"Without this, the appeal is trickery."},
      {t:"It applies to these listeners", why:"Otherwise they think, “Not my problem.”"},
      {t:"The solution works", why:"A way out must be effective."},
      {t:"The solution is available to them", why:"They must be able to act on it."}]},
    {id:"a1u10-l2-x7", after:7, type:"mcq", q:"A speaker says, “The new bus line reaches the hospital in ten minutes, so the city should build it.” Which unstated idea must listeners accept for this to persuade them?", options:[
      {t:"That buses are better than trains", why:"Nothing in the argument compares buses with trains."},
      {t:"That fast access to the hospital is worth building for", ok:true, why:"This is the missing step that links the fact to the request."},
      {t:"That the speaker drives a bus on that route and knows it well", why:"The speaker’s job is not part of the argument."},
      {t:"That ten minutes is too long", why:"The argument assumes ten minutes is good, not too long."}]},
    {id:"a1u10-l2-x8", after:10, type:"spot", q:"Tap the sentence in this request that is mainly an appeal to feeling (pathos).", ask:"mainly pathos", parts:[
      {t:"“I’ve coached the junior team for five years.", flag:false, why:"This is experience, so it is ethos."},
      " ",{t:"Last Saturday, eight-year-old Lina waited alone in the dark parking lot for forty minutes.", flag:true, why:"This is a true detail that makes listeners feel the problem."},
      " ",{t:"Training ends at 7 p.m., after sunset from October to March.", flag:false, why:"This is a fact, so it is logos."},
      " ",{t:"Two lights would cost $600.”", flag:false, why:"This is a cost, so it is logos."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Three appeals in a real request", how:[
       "Choose a request you will make soon: to a manager, a landlord, a teacher, a group.",
       "Plan one sentence for each appeal: why they can trust you, one true detail that shows the feeling, and your best fact.",
       "Make the request. Notice which part the listener reacted to.",
       "Write a few words afterward. Don’t write names or private details."],
      write:"My request… Ethos sentence… Pathos detail… Logos fact… What the listener reacted to…"},
     {t:"Find the appeals in an ad", how:[
       "Watch or read one ad, fundraising message or speech this week.",
       "Find one example of each appeal, if it has one.",
       "Decide whether the pathos fits the facts or is bigger than them."]}],
    proof:"Three planned sentences for a real request, and one message you analyzed for ethos, pathos and logos."},
   read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.4 “Traditional Views of Persuasion”", note:"Ethos, logos and pathos, with advice on fear appeals and on emotions that backfire."},{book:"commprac", where:"Chapter 9 “Credibility”, Section 9.2 “The Dimensions of Credibility”", note:"Knowledge and trustworthiness, with the example of choosing a car mechanic."}]
  },
  /* ===================== LESSON 3 · Where your listeners stand ===================== */
  {id:"a1u10-l3", title:"Where your listeners stand", minutes:60,
   hook:{q:"You have five minutes to speak to a group that strongly disagrees with your idea. According to *Exploring Public Speaking*, what is a realistic goal?", options:["Get them to agree strongly by the end","Move them one or two steps closer to your view","Get them to sign up for your plan today","Change their minds completely, if your facts are good enough"], answer:1,
     reveal:"**One or two steps.** The authors picture an audience on a scale from strongly against to strongly for. Moving people from one end to the other in a single talk is “just about impossible”, they write. Any move toward your side is a win. This lesson shows how to find where listeners stand and set a goal you can reach."},
   goals:[
     "Place listeners on a scale from strongly against to strongly for",
     "Choose a goal that fits: create, reinforce or change a view",
     "Find out where listeners stand without guessing from stereotypes",
     "Open a talk for people who disagree, starting from common ground"
   ],
   learn:[
    {h:"Persuasion as a scale", body:[
      {lead:"In a persuasive talk, your central idea is a claim that some listeners don’t accept yet. *Exploring Public Speaking* calls it a [[proposition]]."},
      "The authors suggest picturing every listener somewhere on a scale, from −3 (strongly against) to +3 (strongly for, and acting on it). This is a [[persuasion-scale|persuasion scale]]. Persuading means moving people along it toward your side.",
      {fig:'<svg viewBox="0 0 340 170"><defs><marker id="a10s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><path class="d-ink" d="M20 60 L320 60" stroke-width="2"/><g><circle class="d-rose" cx="30" cy="60" r="14" stroke-width="2"/><text x="30" y="65" text-anchor="middle">−3</text><circle class="d-rose" cx="76" cy="60" r="14" stroke-width="2"/><text x="76" y="65" text-anchor="middle">−2</text><circle class="d-rose" cx="122" cy="60" r="14" stroke-width="2"/><text x="122" y="65" text-anchor="middle">−1</text><circle class="d-panel" cx="170" cy="60" r="14" stroke-width="2"/><text x="170" y="65" text-anchor="middle">0</text><circle class="d-sage" cx="218" cy="60" r="14" stroke-width="2"/><text x="218" y="65" text-anchor="middle">+1</text><circle class="d-sage" cx="264" cy="60" r="14" stroke-width="2"/><text x="264" y="65" text-anchor="middle">+2</text><circle class="d-sage" cx="310" cy="60" r="14" stroke-width="2"/><text x="310" y="65" text-anchor="middle">+3</text></g><text class="s" x="30" y="28" text-anchor="start">strongly against</text><text class="s" x="310" y="28" text-anchor="end">for, and acting</text><text class="s" x="170" y="98" text-anchor="middle">no opinion</text><path class="d-ink" d="M76 126 Q 99 106 120 124" stroke-width="2" fill="none" marker-end="url(#a10s)"/><text class="s" x="98" y="152" text-anchor="middle">a realistic move</text><path class="d-ink" d="M218 126 Q 264 98 306 124" stroke-width="2" fill="none" marker-end="url(#a10s)"/><text class="s" x="262" y="152" text-anchor="middle">from belief to action</text></svg>', alt:"A scale from minus 3, strongly against, through 0, no opinion, to plus 3, for and acting on it. One arrow shows a realistic move from minus 2 to minus 1. Another arrow shows a move from plus 1 to plus 3, from belief to action.", cap:"Every move to the right counts. One talk rarely moves anyone from one end to the other."},
      "Unit 8 (lesson 2) showed how to learn what an audience knows and feels. This lesson uses one question from that list, “How do they feel about my idea?”, to plan the whole talk."
    ]},
    {h:"Create, reinforce or change", body:[
      "Recall the definition from lesson 1: persuasion creates, reinforces or changes beliefs and actions. *Exploring Public Speaking* matches each verb to a place on the scale:",
      {table:[["Goal","Where listeners are","What the talk needs"],["Create","0: no opinion, or too little information","Show that something important is at stake, then give reasons"],["Reinforce","+1 or +2: they agree but don’t act","Steps, reminders and an easy first action"],["Change","−1 or −2: mildly against","Credibility first; evidence; why their current view is incomplete"]]},
      "Most real audiences are mixed. Plan for the largest group you can realistically move, and don’t forget the others."
    ]},
    {h:"A realistic goal", body:[
      "The authors give three reasons to think in steps: you can picture where your audience is; any move toward your side is a win; and you won’t try the impossible. Moving people from −3 to −2 is progress.",
      "They also name a [[target-audience|target audience]]: listeners who disagree with you or have no opinion, but who are willing to listen. These are the people your talk is really for. Listeners at −3 may not give you a fair hearing today, and listeners at +3 don’t need persuading.",
      "An older theory explains why big jumps fail. In social judgment theory, from the psychologists Muzafer Sherif and Carl Hovland (1961), each person has a range of positions they find acceptable, a range they are unsure about, and a range they reject. A message inside the [[latitude-of-acceptance|latitude of acceptance]], or close to it, can move them. A message far outside it is likely to be dismissed, however good your facts are.",
      {key:"Ask for the next step, not the last one."}
    ]},
    {h:"Worked example: one idea, three audiences", body:[
      "The town council will discuss closing Main Street to cars on Sunday mornings. This is a real kind of local debate, and reasonable people disagree. Supporters talk about safe walking, outdoor café tables and less noise. Opponents talk about deliveries, customers who drive, and neighbors who need a car to get around. We use it here only as practice material.",
      "Valentina supports the idea. She has to speak to three groups, so she sets three different goals.",
      {table:[["Audience","Where most stand","Her goal"],["The walking club","+2: they like it, but haven’t done anything","Reinforce: come to the council meeting on the 12th and say so"],["Parents at the school fair","0: they haven’t thought about it","Create: see why it matters to families, and support a trial"],["Main Street store owners","−2: worried about losing customers","Change one step: agree to a one-month trial with delivery hours"]]},
      "Her central idea is the same in all three talks. Her request is different, because each group starts in a different place. Asking the store owners to “love the plan” would put it far outside what they can accept today."
    ]},
    {h:"Your turn 1: place the listeners", body:[
      {h:"Your turn 1"},
      "A school proposes starting the high school day at 9:00 instead of 8:00. At a parents’ meeting, you hear these comments. In your notes, place each person on the scale (−3 to +3), and write a realistic goal for that person: create, reinforce or change, and in what direction.",
      {ol:["“I haven’t heard about this. What’s the reason?”","“Great idea. My son is a zombie at 8 a.m. I keep meaning to write to the principal.”","“I can see the sleep argument, but I start work at 8:30. Who drives my daughter?”","“This is a total waste of time. Kids should just go to bed earlier.”","“I support it, and I’ve already joined the parents’ group that’s organizing it.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. **0.** Create: explain why it matters, so the parent has a reason to form a view.\n2. **+2.** Reinforce: turn agreement into action. “The principal’s email is on the handout. Could you write this week?”\n3. **−1.** Change one step: take the transport worry seriously. Could a before-school program solve it? Aim for “I’d support it if there’s a drop-off option.”\n4. **−3.** Probably not your target today. Be respectful, listen, and maybe aim only for “I’ll read the sleep research.”\n5. **+3.** No persuading needed. Ask for help with the others.", label:"Model answers to Your turn 1"},
      "Your numbers may differ by one. What matters is that each goal fits where the person starts."
    ]},
    {h:"Finding out where they stand", body:[
      "Guessing is risky. A guess based on who people are (“older people will hate this”, “young people will love it”) is a stereotype, and Unit 8 showed why it misleads. Ask instead.",
      {list:["**Before:** ask the organizer; send a one-question survey; talk to two or three people who will be there.","**Listen:** in meetings and messages, people often say where they stand: “I’m not sure”, “I just don’t see why…”, “We tried this before.”","**At the start:** a quick question works in an informal setting: “Who has heard about the plan? Who has a worry about it?”"]},
      {tip:"When you ask, listen for the reason behind the position. “I’m against it” tells you less than “I’m against it because I start work at 8:30.” The reason is what your talk can answer."}
    ]},
    {h:"Opening for each position", body:[
      "Where listeners stand changes how you begin:",
      {table:[["Listeners are mostly…","Start with","Avoid"],["For (+1 to +3)","Thanks, and the next step","Long arguments they already accept"],["Unsure (0)","Why it matters to them","A list of facts with no reason to care"],["Against (−1 to −3)","Common ground and their concern, said fairly","Telling them they are wrong in your first sentence"]]},
      "With listeners who disagree, common ground comes first: something you really share. “We all want Main Street businesses to do well” is true for both sides. Then name their concern in words they would accept: “Many of you worry that customers who drive won’t come.” Only then give your reasons."
    ]},
    {h:"A reasonable proposition", body:[
      "The wording of your proposition can put it inside or outside what listeners can accept. *Exploring Public Speaking* gives an example. “Elderly people should not be licensed to drive” is unclear (what is “elderly”?), unreasonable (no license at all?) and negative.",
      {ex:"“Drivers over the age of 75 in our state should be required to pass a vision and health test every two years to renew their licenses.”", label:"The authors’ better version"},
      "In their words, the second version is “specific, reasonable, doable, and positive”. Listeners may still disagree, but they can’t dismiss it as extreme.",
      {list:["**Specific:** who, what, when.","**Limited:** a trial, a part, a first step.","**Positive:** what to do, not only what to stop."]}
    ]},
    {h:"Your turn 2: make it reasonable", body:[
      {h:"Your turn 2"},
      "Each proposition below will be dismissed by many listeners. In your notes, rewrite each one so that it is specific, limited and positive. These are practice topics; choose the side given, even if you would argue the other.",
      {ol:["“Phones should be banned from schools.”","“Our office should stop all meetings.”","“Everyone in this town should give up their car.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. “Our school should try phone-free lunch breaks for one term, with phones kept in bags, and then ask students and teachers what they noticed.”\n2. “Our team should try one meeting-free morning a week, on Wednesdays, for two months.”\n3. “Our town should add three protected bike lanes downtown, so that people who want to leave the car at home can do it safely.”", label:"Models for Your turn 2"},
      "Each model asks for a step that a doubtful listener could still accept. Someone at −1 might say no to “ban phones” but yes to “try it for one term”."
    ]},
    {h:"Your turn 3: open for doubters", body:[
      {h:"Your turn 3"},
      "Read the card, then record the opening of a talk to listeners who mostly disagree with you.",
      {lab:"speak", task:"a1u10-l3-s1", t:"Your turn 3: opening for the store owners", prompt:"In about 45 seconds, open a talk to Main Street store owners who are worried about a car-free Sunday morning. Start with common ground, name their concern fairly, give one reason that matters to them, and ask for a small step: a one-month trial. Don’t tell them they are wrong.", seconds:45, textLabel:"Your card", text:"**Your listeners:** about 20 store and café owners on Main Street. Most are worried (about −2 on the scale).\n\n**Their concern:** customers who drive won’t come, and deliveries will be harder.\n\n**Facts you can use:**\n\n- The plan: Main Street closed to cars on Sundays from 8 a.m. to 1 p.m. Deliveries allowed before 8.\n\n- A town nearby tried the same thing. Their café owners’ group reported more Sunday customers, not fewer. (Results in another town may differ here.)\n\n- The parking lot behind the library, two minutes away, stays open.\n\n**Your request:** support a one-month trial in May, then vote again.\n\n**Your task (about 45 seconds):** open the talk. Don’t try to win everything.", rubric:["I started with common ground we really share","I named their concern fairly, in words they would accept","I gave one reason that matters to store owners","I asked for a small step: a one-month trial","I didn’t tell them they were wrong","It took about 45 seconds"], model:"We all want Main Street to be busy on Sundays. I do too: I shop here every weekend."},
      "Play it back. Would a worried store owner keep listening after your first two sentences? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“We all want Main Street to be busy on Sundays. I do too: I shop here every weekend. Many of you are worried: if customers can’t drive to your door, will they still come? And how do deliveries get in? Those are fair questions. A town near us tried this, and their café owners reported more Sunday customers, not fewer. I can’t promise that will happen here. So I’m not asking you to agree with the whole plan tonight. I’m asking for one month, in May, with deliveries before eight. Then we look at the numbers together and vote again.”", label:"Model answer (about 45 seconds)"},
      "The model starts from shared ground, states the worry in the store owners’ own terms, admits the evidence comes from somewhere else, and asks for one month, not a permanent change. The same approach would work for a speaker on the other side, talking to supporters of the plan."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Trying to move people from −3 to +3 in one talk","Ask for the next step"],["Guessing positions from age, job or background","Ask, and listen for reasons"],["Arguing with supporters who already agree","Give them an action"],["Starting with “You’re wrong”","Start with common ground and their concern"],["An extreme or vague proposition","Specific, limited and positive"]]}
    ]},
    {h:"Key words", body:[
      {terms:["proposition","persuasion-scale","target-audience","latitude-of-acceptance"]}
    ]}
   ],
   try:[
    {id:"a1u10-l3-x1", after:0, type:"mcq", q:"On the persuasion scale in *Exploring Public Speaking*, what does −1 mean?", options:[
      {t:"Strongly against, and won’t listen", why:"That describes −3, the far end of the scale."},
      {t:"Mildly against, but willing to listen", ok:true, why:"The authors describe −1 as mildly opposed but open to hearing the other side."},
      {t:"No opinion yet", why:"That describes 0, the middle of the scale."},
      {t:"Agrees, but hasn’t done anything about it yet", why:"That is about +2."}]},
    {id:"a1u10-l3-x2", after:1, type:"match", q:"Match each audience with the goal that fits it.", pairs:[
      ["Neighbors who have never heard of the plan","Create","They have no view yet."],
      ["Members who like the idea but have done nothing","Reinforce","The goal is to turn agreement into action."],
      ["Colleagues who are mildly against it","Change","The goal is to move them a step toward your side."]]},
    {id:"a1u10-l3-x3", after:2, type:"mcq", q:"Who is the target audience of a persuasive talk, as *Exploring Public Speaking* uses the term?", options:[
      {t:"Everyone in the room, equally, whether they agree, disagree or have never heard of it", why:"The authors single out one group as the real focus."},
      {t:"Listeners who already agree", why:"They don’t need persuading, though they may need an action."},
      {t:"Listeners who disagree or are unsure, but will listen", ok:true, why:"These are the people the talk can really move."},
      {t:"Listeners who strongly oppose you", why:"The authors note that they may not give you a fair hearing today."}]},
    {id:"a1u10-l3-x4", after:2, type:"mcq", q:"In social judgment theory, what usually happens to a message that falls far inside the range a listener rejects?", options:[
      {t:"It is dismissed, even if the facts are good", ok:true, why:"Messages far from what people can accept tend to be rejected."},
      {t:"It changes their mind more, because it is surprising", why:"The theory predicts the opposite."},
      {t:"It moves them to “no opinion”", why:"The theory predicts rejection, not neutrality."},
      {t:"It works if it is repeated three times", why:"Repetition is not what the theory is about."}]},
    {id:"a1u10-l3-x5", after:6, type:"mcq", q:"Tomás will speak to a seniors’ club about a new online booking system for the community pool. How should he find out where they stand?", options:[
      {t:"Assume they will be against anything online", why:"That is a stereotype. Many older people use online systems."},
      {t:"Ask the club organizer and talk to a few members first", ok:true, why:"Asking gives real positions and the reasons behind them."},
      {t:"Skip it: good facts work on every audience", why:"Where listeners start changes what the talk needs."},
      {t:"Ask everyone at the start to vote for or against the system before he explains it", why:"A show of hands can help, but a forced vote before any information mostly measures confusion."}]},
    {id:"a1u10-l3-x6", after:7, type:"sort", q:"Which audience does each opening suit best?", buckets:["Mostly for","Mostly unsure","Mostly against"], items:[
      {t:"“Thanks for all your support. Here’s the next step.”", b:0, why:"Supporters need action, not more arguments."},
      {t:"“Here’s what this means for your water bill.”", b:1, why:"Unsure listeners need a reason to care."},
      {t:"“We all want safe streets. Many of you worry this plan goes too far.”", b:2, why:"It starts with common ground, then names their concern."},
      {t:"“You signed up last month; now we need two hours of your time.”", b:0, why:"It asks for an action from people who are already committed."},
      {t:"“Most people haven’t heard about this yet, so let me start with why it matters.”", b:1, why:"It creates a reason to listen."},
      {t:"“I know some of you voted against this last year, and I understand why.”", b:2, why:"It names their position fairly."}]},
    {id:"a1u10-l3-x7", after:10, type:"mcq", q:"Which proposition is most likely to stay inside a doubtful audience’s range of acceptance?", options:[
      {t:"“All junk food should be banned.”", why:"It is extreme and vague. What counts as “junk food”?"},
      {t:"“Our office vending machine should add three healthy snacks for a six-month trial.”", ok:true, why:"It is specific, limited and positive."},
      {t:"“People who eat junk food don’t care about their health.”", why:"It is an insult, not a proposition people can accept."},
      {t:"“Healthy eating is good for everyone, at work and at home.”", why:"Almost everyone agrees, so it asks for nothing."}]},
    {id:"a1u10-l3-x8", after:12, type:"order", q:"Put these planning steps for a talk to doubtful listeners in a sensible order.", items:[
      {t:"Find out where they stand, and why", why:"Everything else depends on this."},
      {t:"Set a goal one step from where they are", why:"A realistic goal comes from their starting point."},
      {t:"Open with common ground", why:"Shared ground earns a hearing."},
      {t:"Name their concern fairly", why:"They need to hear that you understand it."},
      {t:"Ask for a small step", why:"The request matches the goal."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Map a real audience", how:[
       "Think of something you want a group to agree to: a family plan, a change at work, a club decision.",
       "Talk to two or three people first. Ask what they think and why.",
       "Place each person on the scale, and write one realistic goal for the group.",
       "If you speak to them, open with common ground. Don’t write names or private details."],
      write:"What I want… Where people stand, and why (no names)… My realistic goal… My common-ground opening…"}],
    proof:"A short audience map for a real situation, with a goal one step from where people start."},
   read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.2 “A Definition of Persuasion”", note:"The persuasion scale, the target audience, and the example of a reasonable proposition about older drivers."},{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.3 “Why is Persuasion Hard?”", note:"Why people resist change, and why small steps work."}]
  },
  /* ===================== LESSON 4 · Claims, reasons and evidence ===================== */
  {id:"a1u10-l4", title:"Claims, reasons and evidence", minutes:65,
   hook:{q:"In a 1981 study, students heard a proposal that final-year students should pass a big exam before they graduate. Some were told the rule would start next year, at their own university. For those students, what mattered most in whether they agreed?", options:["Whether the speaker was presented as an expert","How strong the arguments were","How long the message was","Whether the speaker sounded confident"], answer:1,
     reveal:"**The strength of the arguments.** Richard Petty, John Cacioppo and Rachel Goldman found that when the rule would affect the students themselves, strong arguments persuaded and weak ones didn’t. When it would start in ten years, the arguments mattered much less, and the expert source mattered more. People who care about a decision listen to the reasons. This lesson shows how to build reasons that hold up."},
   goals:[
     "Build a persuasive case from a claim, reasons and evidence",
     "Tell claims of fact, value and policy apart, and give each what it needs",
     "Choose evidence that this audience will find credible, new, relevant and recent",
     "Explain the two routes to persuasion, and why careful listeners need strong arguments"
   ],
   learn:[
    {h:"Claim, reason, evidence", body:[
      {lead:"Logos (lesson 2) is built from three parts."},
      {list:["**The claim:** what you want listeners to accept. “The library should open on Sunday afternoons.”","**A reason:** why they should accept it. “Many students work on weekdays.”","**Evidence:** what shows the reason is true. “In the library’s spring survey, four in ten students said they work at least 20 hours a week.”"]},
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-sage" x="70" y="8" width="200" height="44" rx="10" stroke-width="2"/><text x="170" y="35" text-anchor="middle">Claim</text><rect class="d-soft" x="20" y="84" width="140" height="44" rx="10" stroke-width="2"/><text x="90" y="111" text-anchor="middle">Reason 1</text><rect class="d-soft" x="180" y="84" width="140" height="44" rx="10" stroke-width="2"/><text x="250" y="111" text-anchor="middle">Reason 2</text><rect class="d-gold" x="20" y="160" width="140" height="44" rx="10" stroke-width="2"/><text x="90" y="187" text-anchor="middle">Evidence</text><rect class="d-gold" x="180" y="160" width="140" height="44" rx="10" stroke-width="2"/><text x="250" y="187" text-anchor="middle">Evidence</text><path class="d-ink" d="M90 84 L130 52 M250 84 L210 52 M90 160 L90 128 M250 160 L250 128" stroke-width="2"/></svg>', alt:"A claim at the top, held up by two reasons, each held up by its own evidence.", cap:"A claim stands on reasons. Each reason stands on evidence."},
      "Unit 2 (lesson 7) showed how to listen for claims and evidence in someone else’s talk; see {{critical-listening}}. This lesson builds them for your own talk. Unit 11 goes further, into the hidden links between reasons and claims and the common faults in arguments."
    ]},
    {h:"Three kinds of claims", body:[
      "*Exploring Public Speaking* sorts persuasive claims (it calls them propositions) into types. Three are common in everyday life, and each one needs something different:",
      {table:[["Kind","Example","What it needs"],["[[claim-of-fact|Fact]]","“Solar panels can save homeowners money.”","Evidence that it is true"],["[[claim-of-value|Value]]","“A hybrid car is the best choice for city driving.”","First, what “best” means here; then evidence"],["[[claim-of-policy|Policy]]","“The city should repair the river path.”","A problem, a solution, and why it works"]]},
      "A claim of fact is not an undisputed fact like the boiling point of water. It is a statement that people disagree about, with evidence on both sides. A claim of value has a judging word: *best, fair, wrong, harmful*. The authors advise defining that word first, because “best” can mean safest, cheapest or greenest. A claim of policy usually has *should*. Lesson 5 shows a full pattern for it."
    ]},
    {h:"Reasons: the “because” test", body:[
      "A reason answers the listener’s question “Why should I accept that?” Test each one by saying it after the claim with *because*:",
      {ex:"“The library should open on Sunday afternoons, **because** many students work on weekdays.” (A reason.)\n“The library should open on Sunday afternoons, **because** Sunday opening is needed.” (Not a reason: it repeats the claim.)\n“The library should open on Sunday afternoons, **because** I like Sundays.” (A reason for you, not for them.)", label:"The because test"},
      {list:["**Two or three reasons** are enough for a short talk (Unit 8, lesson 4 showed why).","**Reasons that matter to these listeners.** The council cares about cost and use; students care about time.","**Strongest last.** *Exploring Public Speaking* suggests putting your strongest reason last in a list of reasons."]}
    ]},
    {h:"Worked example: Arjun’s case", body:[
      "Arjun wants his company to let staff work from home on Fridays. Here is his first draft.",
      {ex:"“Working from home on Fridays is just better. Everybody wants it, and honestly it’s the future. Other companies do it. I really think we should.”", label:"Before"},
      "The reasons are vague, and there is no evidence.",
      {ex:"Claim: “We should try working from home on Fridays for three months.”\nReason 1: “It would give staff back hours they now spend commuting.” Evidence: “Our staff survey last month: 60 of our 90 staff travel more than an hour each way.”\nReason 2: “It costs us almost nothing to try.” Evidence: “Everyone already has a company laptop, and the IT team says the systems can handle it.”\nReason 3, strongest: “It helps us keep good people.” Evidence: “Three of the five people who left last year said in their exit interviews that the commute was the main reason.”", label:"After"},
      "Each reason passes the because test, matters to the managers who decide, and has evidence they can check. The claim is limited to a three-month trial (lesson 3)."
    ]},
    {h:"Your turn 1: build the chain", body:[
      {h:"Your turn 1"},
      "The claim: **“Our community center should offer free swimming lessons for adults.”** Below are six facts. In your notes, (a) choose two reasons that pass the because test, (b) match each reason with the best evidence, and (c) say which facts you would leave out, and why.",
      {ol:["“The pool is empty on weekday mornings from 9 to 12.”","“A city health survey found that about one adult in five here can’t swim.”","“I love swimming; it’s my favorite sport.”","“Two instructors have offered to teach for free.”","“Swimming lessons are a great idea.”","“Last summer, two adults had to be rescued at the town lake.”"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Reason A: “Many adults here can’t swim, and that is dangerous.” Evidence: fact 2 (one adult in five), with fact 6 (two rescues) as a short example.\nReason B: “It would cost very little.” Evidence: fact 1 (the pool is empty) and fact 4 (free instructors).\nLeave out: fact 3 (a reason for you, not for the center) and fact 5 (it repeats the claim).", label:"Model answer to Your turn 1"},
      "Fact 6 is one event. It makes the risk real, but on its own it can’t show how common the problem is. Paired with the survey, it works well. Lesson 6 looks at stories and numbers together."
    ]},
    {h:"Evidence that persuades", body:[
      "*Exploring Public Speaking* gives four tests for evidence in a persuasive talk:",
      {table:[["Test","Ask yourself","Example"],["Credible to them","Will these listeners trust the source?","Use a public health agency rather than an anonymous website"],["New to them","Have they heard it before?","A local number they don’t know, not the slogan they’ve heard for years"],["Relevant, in context","Does it support this reason, as the source meant it?","Don’t quote half a sentence"],["Recent","Is it still true?","Last year’s survey, not one from 2009"]]},
      "The authors note that evidence the audience has already heard and rejected adds little. New, credible evidence is more persuasive, and it makes you look better informed.",
      "Say the source out loud, briefly: who, what kind of source, and when (Unit 1, lesson 9). For how to say numbers so listeners can follow them, see Unit 9, lesson 5 ({{numbers-out-loud}})."
    ]},
    {h:"Two routes to yes", body:[
      "The psychologists Richard Petty and John Cacioppo explained the hook study with the [[elaboration-likelihood-model|elaboration likelihood model]] (they set it out fully in 1986). People can respond to a persuasive message in two ways:",
      {list:["The [[central-route|central route]]: thinking carefully about the arguments. Strong arguments persuade; weak ones don’t, or even push people away.","The [[peripheral-route|peripheral route]]: deciding on quick cues instead of the arguments. The speaker seems like an expert, sounds confident, gives a long list, looks good, or “everyone” agrees."]},
      {fig:'<svg viewBox="0 0 340 230"><defs><marker id="a10e" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-panel" x="95" y="8" width="150" height="40" rx="10" stroke-width="2"/><text x="170" y="33" text-anchor="middle">A message</text><text class="s" x="170" y="72" text-anchor="middle">Do they care, and can they follow?</text><path class="d-ink" d="M140 80 L80 116" stroke-width="2" marker-end="url(#a10e)"/><path class="d-ink" d="M200 80 L260 116" stroke-width="2" marker-end="url(#a10e)"/><text class="s" x="92" y="96" text-anchor="end">yes</text><text class="s" x="248" y="96" text-anchor="start">no</text><rect class="d-sage" x="10" y="120" width="150" height="50" rx="10" stroke-width="2"/><text x="85" y="141" text-anchor="middle">Central route</text><text class="s" x="85" y="160" text-anchor="middle">weighs the arguments</text><rect class="d-gold" x="180" y="120" width="150" height="50" rx="10" stroke-width="2"/><text x="255" y="141" text-anchor="middle">Peripheral route</text><text class="s" x="255" y="160" text-anchor="middle">follows quick cues</text><text class="s" x="85" y="194" text-anchor="middle">strong arguments</text><text class="s" x="85" y="210" text-anchor="middle">matter most</text><text class="s" x="255" y="194" text-anchor="middle">expert, confident,</text><text class="s" x="255" y="210" text-anchor="middle">“everyone agrees”</text></svg>', alt:"A message leads to a question: do they care, and can they follow? Yes leads to the central route, which weighs the arguments, where strong arguments matter most. No leads to the peripheral route, which follows quick cues such as an expert, confidence or everyone agreeing.", cap:"Which route people take depends mainly on their motivation and their ability to think about the message."},
      "In the hook study, 145 students at the University of Missouri heard the exam proposal. When the rule would affect them next year, argument quality decided their attitude. When it would start in ten years, the arguments mattered much less, and a source presented as an expert commission persuaded more than one presented as a high-school class."
    ]},
    {h:"What the two routes mean for you", body:[
      "Which route listeners take depends on **motivation** (does it matter to them?) and **ability** (can they follow it, or are they tired, rushed or confused?). *Communication in Practice* adds a personal factor: some people simply enjoy thinking things through.",
      {list:["**Make it matter to them,** early: how it affects their money, time, safety or community. Listeners who care use the central route.","**Then give strong arguments,** because those listeners will weigh them.","**Make it easy to follow** (Unit 9): plain words and one idea at a time. Confused listeners fall back on cues.","**Don’t rely on cues alone.** According to Petty and Cacioppo, views formed through careful thought tend to last longer and resist counterarguments better than views formed through cues."]},
      "The same model protects you. When you are tired, rushed or not very interested, you are more likely to say yes because of a title, a smile or a long list. Lesson 10 shows the cues that persuaders use most."
    ]},
    {h:"Your turn 2: strong or weak?", body:[
      {h:"Your turn 2"},
      "The claim: **“Our school should replace paper textbooks with tablets.”** For each line, write in your notes whether it is a **strong argument** that a careful listener would weigh, or only a **cue** that might sway someone who isn’t thinking hard. Give a short reason.",
      {ol:["“A professor of education supports this.” (No details given.)","“In a two-year trial in our district, students with tablets scored about the same on tests, and the district saved $40 per student per year on books.”","“Tablets are modern and exciting.”","“Most schools in the country already do it.” (No source.)","“Our teachers’ survey found that 70% want digital books for the updates, but 55% worry about screen time.”"]},
      "These are practice lines. A strong argument can support either side, as line 5 shows. The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {ol:["**Cue:** expertise with no argument attached. Which professor? What evidence?","**Strong:** local, recent, specific, and it includes a result that doesn’t favor tablets (same scores). That honesty makes it more believable.","**Cue:** an attractive word, not a reason.","**Cue:** “everyone does it”, and with no source we can’t check it.","**Strong**, for both sides: a specific survey of the people who would use the tablets. It supports updates and raises a fair concern."]},
      "A careful listener needs lines like 2 and 5. A speaker who offers only lines like 1, 3 and 4 is hoping the audience won’t think hard."
    ]},
    {h:"Your turn 3: claim, reasons, evidence", body:[
      {h:"Your turn 3"},
      "Read the card, then record a short case with a clear claim, two reasons and evidence for each.",
      {lab:"speak", task:"a1u10-l4-s1", t:"Your turn 3: museum passes", prompt:"In about 60 seconds, persuade the library board to lend free museum passes. State your claim first, give two reasons that pass the because test, support each reason with evidence from the card, and say each source out loud.", seconds:60, textLabel:"Your card", text:"**The idea (invented):** the city library lends free family passes to the four local museums, like books, for one day at a time.\n\n**Facts and sources:**\n\n- A family ticket to the science museum costs $60. (Museum website, this year.)\n\n- In the library’s own survey of 400 users in March, 6 in 10 families said they had not visited a museum in the past year. The most common reason: cost.\n\n- The four museums have offered 10 passes each, free, for one year. (Letter from the museums, April.)\n\n- In a nearby city, a similar program brought new people to the library: about 1,200 new library cards in its first year. (That library’s annual report.)\n\n**Your claim:** the library should start lending museum passes this summer.\n\n**Your task (about 60 seconds):** claim, two reasons, evidence for each, sources said out loud.", rubric:["I stated my claim first","I gave two reasons, and each one passes the because test","I supported each reason with evidence from the card","I said the source of my evidence out loud","It took about 60 seconds"], model:"I’d like the library to start lending free museum passes this summer, and I have two reasons."},
      "Play it back. Could a listener repeat your two reasons? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“I’d like the library to start lending free museum passes this summer, and I have two reasons. First, it would help families who can’t afford museums now. In our own survey of four hundred library users in March, six in ten families said they hadn’t visited a museum in the past year, and the most common reason was cost. A family ticket to the science museum is sixty dollars. Second, it would bring new people to the library at almost no cost to us. The four museums have offered ten passes each, free, for a year. They put it in writing in April. And when a nearby city did this, its annual report shows about twelve hundred new library cards in the first year. So, let’s start this summer.”", label:"Model answer (about 60 seconds)"},
      "Claim first. Each reason is said in one sentence, then supported. The sources (our survey, the museums’ letter, the other library’s report) take only a few words each."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A reason that repeats the claim","Use the because test"],["“Studies show…” with no source","Who found it, and when"],["Old evidence they have already heard and rejected","New, recent, local evidence"],["A value claim with no definition","Say what “best” or “fair” means first"],["Relying on confidence or a title","Give arguments a careful listener can weigh"]]}
    ]},
    {h:"Key words", body:[
      {terms:["claim-of-fact","claim-of-value","claim-of-policy","elaboration-likelihood-model","central-route","peripheral-route"]}
    ]}
   ],
   try:[
    {id:"a1u10-l4-x1", after:0, type:"mcq", q:"“The city should add a crossing at Oak Street, because children walk there to school. Last year, the city counted 300 children crossing there each morning.” Which part is the evidence?", options:[
      {t:"“The city should add a crossing at Oak Street”", why:"This is the claim."},
      {t:"“because children walk there to school”", why:"This is the reason."},
      {t:"“the city counted 300 children there each morning”", ok:true, why:"It is a count that shows the reason is true."},
      {t:"There is no evidence in it, only a claim and a reason", why:"The count is evidence."}]},
    {id:"a1u10-l4-x2", after:1, type:"sort", q:"Is each one a claim of fact, value or policy?", buckets:["Fact","Value","Policy"], items:[
      {t:"“Most of our customers come on weekends.”", b:0, why:"It can be shown true or false with evidence."},
      {t:"“Online classes are better than classroom classes for adults.”", b:1, why:"“Better” is a judging word."},
      {t:"“The club should raise its fee by $5.”", b:2, why:"“Should” asks for an action."},
      {t:"“The new road reduced traffic on Elm Street.”", b:0, why:"It is a disputed statement that evidence can settle."},
      {t:"“It is unfair to charge students full price.”", b:1, why:"“Unfair” is a judgment."},
      {t:"“Our office should switch to recycled paper.”", b:2, why:"“Should” asks the office to change what it does."}]},
    {id:"a1u10-l4-x3", after:1, type:"mcq", q:"Fatima will argue that “the old cinema is the town’s most valuable building”. What do the authors of *Exploring Public Speaking* advise her to do first?", options:[
      {t:"Say what “most valuable” means: history, use, beauty or money", ok:true, why:"A value claim needs its judging word defined before the arguments."},
      {t:"Give the most emotional story she has about the cinema and the families who have loved it", why:"A story may help later, but the definition comes first."},
      {t:"List every building in town", why:"That doesn’t clarify her claim."},
      {t:"Ask for money to repair it", why:"That is a policy claim, a different talk."}]},
    {id:"a1u10-l4-x4", after:2, type:"mcq", q:"Which reason passes the because test for “Our team should move the weekly meeting to Tuesday”?", options:[
      {t:"“…because a Tuesday meeting is what we need.”", why:"It repeats the claim."},
      {t:"“…because on Mondays half of us are still on weekend emails.”", ok:true, why:"It gives a real reason the team can check."},
      {t:"“…because I prefer Tuesdays, personally, and I always have.”", why:"It is a reason for the speaker, not for the team."},
      {t:"“…because Tuesday is a better day.”", why:"It restates the claim with a judging word."}]},
    {id:"a1u10-l4-x5", after:6, type:"mcq", q:"Dmitri found the same number in two places: a blog with no author and the national statistics office. He is speaking to doubtful listeners. What should he do?", options:[
      {t:"Quote the blog, because it is easier to read", why:"Ease of reading doesn’t make a source credible to doubters."},
      {t:"Quote both, to show he did a lot of research", why:"The anonymous blog adds nothing and may weaken trust."},
      {t:"Quote the statistics office, and say so", ok:true, why:"Use the source your audience will trust, and name it."},
      {t:"Leave the number out, because numbers bore people", why:"A credible number can be strong evidence."}]},
    {id:"a1u10-l4-x6", after:7, type:"mcq", q:"In Petty, Cacioppo and Goldman’s study, what persuaded students when the exam rule would start in ten years?", options:[
      {t:"Mainly the strength of the arguments in the message", why:"That was true when the rule affected them next year."},
      {t:"Mainly whether the source seemed expert", ok:true, why:"When the rule didn’t affect them personally, a cue (the expert source) mattered more."},
      {t:"Nothing: no one changed their view", why:"The expert source did shift attitudes in this group."},
      {t:"Mainly the length of the message they heard", why:"Length was not what the study varied."}]},
    {id:"a1u10-l4-x7", after:8, type:"sort", q:"Is each one something a careful listener weighs (central route), or a quick cue (peripheral route)?", buckets:["Central: an argument","Peripheral: a cue"], items:[
      {t:"A local survey with its sample size", b:0, why:"This is evidence that can be judged."},
      {t:"A famous person in the ad", b:1, why:"Fame says nothing about the product."},
      {t:"A cost comparison over five years", b:0, why:"This is an argument you can check."},
      {t:"The speaker’s confident voice", b:1, why:"Confidence is not evidence."},
      {t:"“Nine out of ten people agree” with no source", b:1, why:"This is a popularity cue that can’t be checked."},
      {t:"Results of a trial, including what didn’t work", b:0, why:"This is evidence that a careful listener can weigh."}]},
    {id:"a1u10-l4-x8", after:12, type:"spot", q:"Tap the parts of this pitch that give no real evidence.", ask:"no real evidence", parts:[
      {t:"“Our café should stay open until 9 p.m.", flag:false, why:"This is the claim. The evidence should come after it."},
      " ",{t:"Studies show that people love evening cafés.", flag:true, why:"Which studies? It gives no source, and “love” is vague."},
      " ",{t:"Last month we counted about 25 people a night knocking on the door after 6.", flag:false, why:"This is a specific local count."},
      " ",{t:"Everybody says it’s a great idea.", flag:true, why:"“Everybody” is a popularity cue with no evidence."},
      " ",{t:"The extra hours would cost about $400 a week in staff pay.”", flag:false, why:"This is a specific cost, which listeners can weigh."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Build a case on one page", how:[
       "Choose a real request: something at work, at home, in your community.",
       "Write the claim in one sentence. Is it fact, value or policy?",
       "Write two or three reasons. Test each with “because”.",
       "Find one piece of evidence for each reason, and check it against the four tests: credible to them, new, relevant, recent.",
       "Use it in a real conversation if you can. Don’t write names or private details."],
      write:"Claim… Kind (fact, value, policy)… Reason 1 + evidence + source… Reason 2 + evidence + source… What the listener asked about…"}],
    proof:"A one-page case: a claim, two or three reasons, and checked evidence for each."},
   read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.5 “Constructing a Persuasive Speech”", note:"Propositions of fact, definition, value and policy, and what makes evidence persuasive."},{book:"commprac", where:"Chapter 6 “Persuasion”, Section 6.5 “Dual Processing Models”", note:"The elaboration likelihood model next to two similar models, with everyday examples."}]
  },
  /* ===================== LESSON 5 · Monroe’s motivated sequence ===================== */
  {id:"a1u10-l5", title:"Monroe’s motivated sequence", minutes:70,
   hook:{q:"Speech courses around the world still teach a five-step pattern for talks that ask people to act: Monroe’s motivated sequence. When was it first described?", options:["In the 1930s","In the 1960s","In the 1990s","In the 2010s"], answer:0,
     reveal:"**In the 1930s.** Alan H. Monroe, who taught speech at Purdue University in the United States, described it in his textbook *Principles and Types of Speech*, first published in 1935. *Exploring Public Speaking* says the pattern is based on the philosopher John Dewey’s steps for thinking through a problem. It has lasted because it follows the questions listeners ask, in the order they ask them."},
   goals:[
     "Name the five steps of Monroe’s motivated sequence and the listener question each one answers",
     "Write a need step and a satisfaction step that are supported by evidence",
     "Use positive or negative visualization honestly",
     "Plan and give a short talk with all five steps"
   ],
   learn:[
    {h:"A pattern for asking people to act", body:[
      {lead:"Unit 8 (lesson 5) showed the problem–solution pattern: describe a problem, then a way to solve it. Many persuasive talks need a little more."},
      "*Exploring Public Speaking* separates two kinds of policy talk. A “think” talk asks listeners to agree with a policy. A “do” talk asks them to act: sign, give, join, vote, change a habit. The second kind is sometimes called a [[speech-to-actuate|speech to actuate]]. For it, the authors recommend [[motivated-sequence|Monroe’s motivated sequence]].",
      "Alan H. Monroe taught speech at Purdue University and described the sequence in his 1935 textbook *Principles and Types of Speech*. The book went through many later editions. *Exploring Public Speaking* notes that the five steps are not the same as main points: one step can take two main points, and a short step can take one sentence."
    ]},
    {h:"The five steps", body:[
      {table:[["Step","The listener thinks","You…"],["1 Attention","“Why should I listen?”","Open with something that matters to them, and say why you care"],["2 Need","“Is there really a problem? Does it affect me?”","Show the problem, with evidence, and who it affects"],["3 Satisfaction","“What is the solution? Will it work?”","Explain the solution and why it works"],["4 Visualization","“What will it be like?”","Show the future with the solution, or without it"],["5 Action","“What can I do now?”","Give specific steps, as easy as possible"]]},
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-soft" x="10" y="176" width="110" height="50" rx="8" stroke-width="2"/><text x="65" y="206" text-anchor="middle">Attention</text><rect class="d-rose" x="65" y="134" width="110" height="50" rx="8" stroke-width="2"/><text x="120" y="164" text-anchor="middle">Need</text><rect class="d-sage" x="120" y="92" width="110" height="50" rx="8" stroke-width="2"/><text x="175" y="122" text-anchor="middle">Satisfaction</text><rect class="d-gold" x="175" y="50" width="110" height="50" rx="8" stroke-width="2"/><text x="230" y="80" text-anchor="middle">Visualization</text><rect class="d-panel" x="230" y="8" width="100" height="50" rx="8" stroke-width="2"/><text x="280" y="38" text-anchor="middle">Action</text></svg>', alt:"Five boxes rising like stairs: attention, need, satisfaction, visualization, action.", cap:"Each step answers the question the last one raised. Skipping a step leaves listeners with a question."}
    ]},
    {h:"Need and satisfaction", body:[
      "The [[need-step|need step]] is the heart of the talk. *Exploring Public Speaking* says it should show how serious the problem is and how it affects the listeners, their families or their community, with evidence. It can take two main points: the problem and its cause. A solution should deal with the cause, not only the symptoms.",
      "The [[satisfaction-step|satisfaction step]] answers the need. The authors say it does two jobs: it explains the solution, and it shows that the solution works and deals with the cause.",
      {ex:"Need: “Our office kitchen fridge is full of old food every Friday. Last month, two people got sick after eating from a container with no date. The cause: nobody knows whose food is whose, or how old it is.”\nSatisfaction: “A simple rule: name and date on everything, and the fridge is emptied every Friday at 4. The design team tried it in their kitchen in March, and they haven’t had a problem since.”", label:"Example: need and satisfaction"},
      "Notice that the solution matches the cause (no names, no dates). The evidence that it works is small but real."
    ]},
    {h:"Visualization: with or without", body:[
      "The [[visualization-step|visualization step]] helps listeners picture the future. *Exploring Public Speaking* describes two kinds:",
      {list:["**Positive:** the benefits once the solution is in place. “Imagine opening the fridge on Monday and finding space for your lunch.”","**Negative:** what happens if nothing changes. “Without a rule, someone else will get sick, and we’ll be cleaning a smelly fridge every month.”"]},
      "Some speakers use both, one after the other. The authors note that the step can be skipped when time is very short.",
      {warn:"Keep the picture realistic. A visualization that promises more than the solution can deliver, or a negative picture much worse than the real risk, crosses into manipulation (lesson 1)."}
    ]},
    {h:"Action: make it concrete", body:[
      "The action step gives listeners something specific to do, as soon as possible. *Exploring Public Speaking* separates it from the satisfaction step. Satisfaction explains the solution in general. Action gives the first concrete steps.",
      "The authors cite research by Daniel O’Keefe: people are more likely to act when they know how easy the action is to reach. Their example is a vaccination talk that ends with the address and opening hours of a clinic that offers the shot at low cost.",
      {ex:"Weak: “So, please think about the fridge.”\nStrong: “There’s a roll of labels and a pen on top of the fridge now. Label your food before you leave today. I’ll empty it this Friday at 4.”", label:"Example: the action step"},
      "Lesson 9 shows more ways to make an action easy to take."
    ]},
    {h:"Worked example: Hana’s blood drive talk", body:[
      "Hana has two minutes at a staff meeting to ask colleagues to give blood. Her facts come from the regional blood center, an invented organization for this example.",
      {ex:"**Attention:** “Two years ago, my father needed six bags of blood during an operation. Six strangers gave them. I never met them, but I think about them often.”\n**Need:** “The regional blood center says it keeps about three days of blood in stock, and it aims for seven. Summer is the hardest time, because regular donors are on vacation.”\n**Satisfaction:** “A blood bus will park outside our building on the 20th. Giving takes about an hour, including a short health check, and the actual donation is about ten minutes. The center says one donation can help up to three patients.”\n**Visualization:** “Picture it: if just fifteen of us go, that’s up to forty-five patients helped, from one afternoon in our parking lot.”\n**Action:** “The sign-up sheet is going around now. Choose a time, and eat a good lunch that day. If you can’t give blood, you can still help: share the date with your team.”", label:"Worked example: the five steps in two minutes"},
      "Each step is short. The story in the attention step is true and typical, not the most dramatic one she could find. The action step is concrete and offers a second option for people who can’t donate."
    ]},
    {h:"Your turn 1: name the steps", body:[
      {h:"Your turn 1"},
      "Sentences from Chen’s talk to his neighbors are mixed up below. In your notes, label each one **A** (attention), **N** (need), **S** (satisfaction), **V** (visualization) or **Act** (action), then write them in Monroe’s order.",
      {ol:["“Imagine walking home on a winter evening and seeing every step of the path clearly.”","“The city will put in four solar lights if 50 residents sign a request by May 1.”","“How many of you have walked through the park after dark this winter?”","“Sign the request on my clipboard tonight. It takes thirty seconds.”","“The path through the park has no working lights. Since January, three people have fallen there.”"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.** The order is 3, 5, 2, 1, 4.",
      {ol:["Sentence 3, **A:** a question that connects to the listeners’ own evenings.","Sentence 5, **N:** the problem, with evidence.","Sentence 2, **S:** the solution and how it will happen.","Sentence 1, **V:** a positive picture of the future.","Sentence 4, **Act:** one concrete, easy step."]},
      "In a real talk, each step would be longer. Chen could add the cause in the need step (old wiring) and say how the solar lights avoid it."
    ]},
    {h:"Fitting it to the time", body:[
      "The sequence works for a one-minute request and for a long talk. The need and satisfaction steps usually take most of the time.",
      {table:[["Step","In a 90-second talk","In a 5-minute talk"],["Attention","One or two sentences","A short story or question"],["Need","Two or three sentences, one piece of evidence","The problem and its cause, with evidence"],["Satisfaction","Two or three sentences","The solution, how it works, why it fits the cause"],["Visualization","One or two sentences","A short picture, positive or negative"],["Action","One or two sentences","Specific steps, and a closing line"]]},
      "Sometimes listeners already accept the problem. Then a long need step wastes their time. *Exploring Public Speaking* suggests another pattern for this case, called comparative advantages: two or three reasons why your solution is better than the others."
    ]},
    {h:"Your turn 2: plan a sequence", body:[
      {h:"Your turn 2"},
      "Read these facts (an invented town). You will persuade the town’s swimmers to support keeping the outdoor pool open on September weekends.",
      {list:["The outdoor pool closes every year on August 31.","Last September, the average afternoon temperature was 26 °C (79 °F).","Last year, 200 people signed a letter asking for longer opening.","The plan: open on weekends only, September 1 to 14. Cost: $4,000 for lifeguards; ticket sales would cover about half, the pool manager estimates.","The council decides at its meeting on August 18. You want listeners to sign the request at the pool’s front desk by August 15, and come to the meeting if they can.","You swim at the pool every week."]},
      "In your notes, write **one or two lines for each of the five steps**. Use key words, not full sentences. Keep it to about 90 seconds of speaking.",
      "A model plan is at the start of the next part. You will use your plan in Your turn 3."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"A: “Who swam at the outdoor pool this summer?” + I swim there every week.\nN: pool closes Aug 31, but September was warm last year (avg 26 °C); last year 200 people signed a letter asking for longer hours.\nS: keep it open weekends only, Sept 1–14; cost $4,000 for lifeguards; ticket sales would cover about half.\nV: families swimming on warm September weekends, instead of a locked gate.\nAct: sign the request at the front desk by Aug 15; tell the council at its meeting on the 18th.", label:"Model plan for Your turn 2"},
      "Check your plan: is the need supported with evidence? Does the solution fit it? Is the action specific: what, where and by when?"
    ]},
    {h:"Your turn 3: give the talk", body:[
      {h:"Your turn 3"},
      "Give your talk from your plan. The facts are on the card above the Record button.",
      {lab:"speak", task:"a1u10-l5-s1", t:"Your turn 3: the September pool", prompt:"In about 90 seconds, persuade your town’s swimmers to support keeping the outdoor pool open on September weekends. Use all five steps in order: attention, need with evidence, satisfaction, visualization and a specific action.", seconds:90, textLabel:"Your card", text:"**The outdoor pool (invented town facts)**\n\n- The town’s outdoor pool closes every year on August 31.\n\n- Last September, the average afternoon temperature was 26 °C (79 °F).\n\n- Last year, 200 people signed a letter asking for longer opening.\n\n- The plan: open on weekends only, September 1 to 14.\n\n- Cost: $4,000 for lifeguards. Ticket sales would cover about half, the pool manager estimates.\n\n- The council decides at its meeting on August 18.\n\n**What you want listeners to do:** sign the request at the pool’s front desk by August 15, and, if they can, come to the council meeting.\n\n**You:** you swim at the pool every week.\n\n**Your task (about 90 seconds):** use all five steps.", rubric:["My opening gave listeners a reason to listen","My need step showed the problem with evidence from the card","My satisfaction step explained the plan and its cost","I gave a short, realistic picture of the future","My action step said exactly what to do, where and by when","It took about 90 seconds"], model:"Who swam at the outdoor pool this summer? I swim there every week, and I don’t want it to close on August 31."},
      "Play it back. Could you hear each step change to the next? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Who swam at the outdoor pool this summer? I swim there every week, and I don’t want it to close on August 31. Here’s the problem. Last September was warm: the average afternoon was twenty-six degrees. But the gates were locked. And we’re not the only ones who noticed: last year two hundred people signed a letter asking for longer hours. Every year it’s the same: warm weather, and nowhere to swim.\n\nSo here’s a simple plan. Keep the pool open on weekends only, for the first two weeks of September. It would cost about four thousand dollars for lifeguards, and the pool manager thinks ticket sales would cover about half of that.\n\nImagine a warm Saturday in September: kids in the water, people reading on the grass, the snack bar open, instead of a locked gate and a sign that says “See you next summer.”\n\nThe council decides on August 18. So please do two things. Sign the request at the front desk by August 15. And if you can, come to the meeting on the 18th and tell the council yourself. Two weekends of swimming. That’s all we’re asking for.”", label:"Model answer (about 90 seconds)"},
      "The model moves through the steps with clear signals: “Here’s the problem”, “So here’s a simple plan”, “Imagine”, “So please do two things”. The visualization is short and realistic. Your version can be different; check it against the rubric."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A long attention step, then a rushed need","Most of the time goes to need and satisfaction"],["A need with no evidence","One clear fact or number, with its source"],["A solution that doesn’t match the cause","Show how it fixes the cause"],["A fantasy visualization","A realistic picture, positive or negative"],["“Please think about it.”","A specific action: what, where, by when"]]}
    ]},
    {h:"Key words", body:[
      {terms:["speech-to-actuate","motivated-sequence","need-step","satisfaction-step","visualization-step"]}
    ]}
   ],
   try:[
    {id:"a1u10-l5-x1", after:0, type:"mcq", q:"Which kind of talk do the authors of *Exploring Public Speaking* recommend Monroe’s motivated sequence for?", options:[
      {t:"A talk that explains how a machine works", why:"That is informing (Unit 9)."},
      {t:"A talk that asks listeners to do something", ok:true, why:"This is a speech to actuate, or a “do” talk."},
      {t:"A thank-you speech at a retirement party", why:"That talk connects; it doesn’t ask for action."},
      {t:"A talk that only asks listeners to agree a fact is true", why:"A claim of fact usually uses a topical pattern instead."}]},
    {id:"a1u10-l5-x2", after:1, type:"order", q:"Put the five steps of Monroe’s motivated sequence in order.", items:[
      {t:"Attention", why:"First, the speaker gives a reason to listen."},
      {t:"Need", why:"Next comes the problem, with evidence."},
      {t:"Satisfaction", why:"Then the speaker gives the solution."},
      {t:"Visualization", why:"Then listeners see a picture of the future."},
      {t:"Action", why:"Finally, listeners hear what to do now."}]},
    {id:"a1u10-l5-x3", after:1, type:"match", q:"Match each step with the listener question it answers.", pairs:[
      ["Attention","“Why should I listen?”","It earns a hearing."],
      ["Need","“Is there really a problem?”","It shows the problem with evidence."],
      ["Satisfaction","“Will this solution work?”","It explains the solution and why it works."],
      ["Visualization","“What will it be like?”","It pictures the future."],
      ["Action","“What can I do now?”","It gives specific steps."]]},
    {id:"a1u10-l5-x4", after:2, type:"mcq", q:"Kenji’s need step shows that a bus is late every morning because it waits behind delivery trucks. Which satisfaction step fits best?", options:[
      {t:"“We should buy a new bus.”", why:"A new bus would still wait behind the trucks."},
      {t:"“Deliveries on Station Road should be moved to after 10 a.m., when the bus has passed.”", ok:true, why:"It deals with the cause he showed."},
      {t:"“People should just be more patient in the morning, and leave home ten or fifteen minutes earlier.”", why:"It ignores the cause and moves the problem to the riders."},
      {t:"“The driver should drive faster.”", why:"It is unsafe, and it doesn’t deal with the trucks."}]},
    {id:"a1u10-l5-x5", after:3, type:"mcq", q:"Which line is a negative visualization?", options:[
      {t:"“Imagine the school garden full of vegetables and flowers by July.”", why:"This is a positive picture."},
      {t:"“If we do nothing, the playground will stay closed for another year.”", ok:true, why:"It pictures the future without the solution."},
      {t:"“The repair costs $2,000, and the council has the money.”", why:"These are facts for the satisfaction step."},
      {t:"“Sign up at the desk by Friday.”", why:"This is an action step."}]},
    {id:"a1u10-l5-x6", after:4, type:"mcq", q:"Which action step would *Exploring Public Speaking* consider strongest?", options:[
      {t:"“So please take action on this important issue.”", why:"It is too general: what action?"},
      {t:"“Think about whether you might want to help someday.”", why:"It gives no step and no time."},
      {t:"“Text YES to 5050 before Sunday to join the cleanup.”", ok:true, why:"It is concrete and easy, with a deadline."},
      {t:"“There are many ways you could get involved, if you have some time and energy this year.”", why:"It is vague, and it puts all the work on the listener."}]},
    {id:"a1u10-l5-x7", after:7, type:"spot", q:"Tap the sentence that is the visualization step in this short talk.", ask:"the visualization step", parts:[
      {t:"“Ever tried to find a seat in the library at exam time?", flag:false, why:"This is the attention step."},
      " ",{t:"Last May, students waited up to an hour for a desk.", flag:false, why:"This is the need step, with evidence."},
      " ",{t:"Opening the empty classrooms on the second floor would add 80 desks.", flag:false, why:"This is the satisfaction step."},
      " ",{t:"Picture exam week with a free desk for everyone who needs one.", flag:true, why:"It pictures the future with the solution, so it is positive visualization."},
      " ",{t:"Sign the student council’s request online by Friday.”", flag:false, why:"This is the action step."}]},
    {id:"a1u10-l5-x8", after:8, type:"mcq", q:"Everyone in the meeting already agrees the office printer is a problem. What does *Exploring Public Speaking* suggest instead of a long need step?", options:[
      {t:"A longer attention step", why:"Attention is not the issue; they already care."},
      {t:"Comparative advantages: why your solution is better than the others", ok:true, why:"When the problem is accepted, compare solutions."},
      {t:"Skipping the action step", why:"They still need to know what to do."},
      {t:"A negative visualization of the printer breaking down", why:"They already accept the problem."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"A real request in five steps", how:[
       "Choose a real request where you need people to do something: join, sign, give, change a habit.",
       "Write one or two lines for each step on a card.",
       "Check the need for evidence, and the action for what, where and by when.",
       "Use it in a meeting, a message or a conversation. Don’t write names or private details."],
      write:"Attention… Need (with evidence)… Satisfaction… Visualization… Action (what, where, by when)… What happened…"}],
    proof:"A five-step plan for a real request, and one recorded 90-second talk."},
   read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.5 “Constructing a Persuasive Speech”", note:"The part on propositions of policy: “think” and “do” speeches, Monroe’s five steps, and comparative advantages."},{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.8 “Sample Outline: Persuasive Speech Using Monroe’s Motivated Sequence Pattern”", note:"A full student outline that uses the five steps."}]
  },
  /* ===================== LESSON 6 · Stories, examples and numbers ===================== */
  {id:"a1u10-l6", title:"Stories, examples and numbers", minutes:65,
   hook:{q:"In a 2007 experiment, people were given $5 and a charity letter. One letter told the story of Rokia, a 7-year-old girl in Mali. One gave statistics about food shortages in Africa. One gave both. Which letter led to the highest average donation?", options:["The statistics alone","Rokia’s story alone","Rokia’s story plus the statistics","All three were about the same"], answer:1,
     reveal:"**Rokia’s story alone.** Deborah Small, George Loewenstein and Paul Slovic found that people gave an average of $2.38 after reading about Rokia, $1.14 after the statistics, and $1.43 when the story came with the statistics. One person moved people more than millions, and adding the numbers did not help. But numbers have their own strengths. This lesson shows how to use stories and numbers together, honestly."},
   goals:[
     "Tell narrative evidence and statistical evidence apart, and say what each does best",
     "Explain the identifiable victim effect and what it means for persuading",
     "Combine one true story with a number that shows it is typical",
     "Choose stories and numbers that are honest, typical and used with permission"
   ],
   learn:[
    {h:"Two kinds of support", body:[
      {lead:"Evidence in a persuasive talk usually comes in two forms: stories about one case, and numbers about many."},
      {table:[["","Narrative evidence","Statistical evidence"],["What it is","A story or example about one person, place or event","Numbers about many cases"],["Strength","Easy to picture and remember; moves feelings","Shows how big or common something is"],["Risk","One case may not be typical","Hard to remember; can feel cold"]]},
      "[[narrative-evidence|Narrative evidence]] answers “What is it like?” [[statistical-evidence|Statistical evidence]] answers “How much? How often?” Unit 9 (lesson 3) used examples to explain; here they help to persuade. Unit 2 (lesson 7) warned listeners that one story can’t show how often something happens ([[anecdotal-evidence]]). A good speaker uses both, so that each covers the other’s weakness."
    ]},
    {h:"The power of one story", body:[
      "The hook study was published in 2007 in the journal *Organizational Behavior and Human Decision Processes*. In each version of the experiment, participants received five one-dollar bills for filling in a survey, and then a letter from a children’s charity. They could give any part of the money.",
      {table:[["Letter","Average gift (of $5)"],["Rokia’s story, with her photo","$2.38"],["Statistics about food shortages","$1.14"],["Rokia’s story plus the statistics","$1.43"]]},
      "This pattern is called the [[identifiable-victim-effect|identifiable victim effect]]: people often respond more to one named person than to large numbers of unnamed people. In the same paper, when the researchers taught people about this effect, or got them thinking in a calculating way first, gifts to Rokia went down, and gifts for the statistical victims did not go up. In their words, “Insight, in this situation, seems to breed callousness.” In plain words: knowing about the effect made people less kind, not fairer.",
      {tip:"For you as a listener, this is a warning too. One moving story can make a big decision feel obvious. Ask what the numbers say (lesson 11)."}
    ]},
    {h:"What numbers do better", body:[
      "Stories don’t win every time. In 2015, Simon Zebregs and colleagues combined many studies on health messages in a meta-analysis (a study of studies). They found that statistical evidence had more effect on people’s **beliefs and attitudes**, and narrative evidence had more effect on their **intentions**, what they planned to do.",
      "The authors explain this by the kind of reaction each one causes. Numbers work through thinking. Stories work through feeling. They advise matching the evidence to the goal.",
      {table:[["If you want listeners to…","Lead with"],["Believe a fact (“This is common.”)","A number, with its source"],["Change their opinion","Numbers, with an example to make them real"],["Do something","A story, with a number that shows it is typical"]]},
      "In most persuasive talks you want all three, so you need both. The Rokia study shows one risk: a pile of numbers can bury the person. Keep the story whole, and make the numbers short and clear."
    ]},
    {h:"One person, one number, one meaning", body:[
      "A simple pattern combines the two:",
      {ol:["**One person or case:** a short, true story with one concrete detail.","**One number that shows it is typical:** “She is one of about 300 families on the waiting list.”","**What it means for these listeners:** “That’s roughly one family on every street in our neighborhood.”"]},
      {fig:'<svg viewBox="0 0 340 214"><defs><marker id="a10n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><circle class="d-rose" cx="60" cy="60" r="44" stroke-width="2"/><text x="60" y="56" text-anchor="middle">One</text><text x="60" y="74" text-anchor="middle">person</text><circle class="d-soft" cx="170" cy="60" r="44" stroke-width="2"/><text x="170" y="56" text-anchor="middle">One</text><text x="170" y="74" text-anchor="middle">number</text><circle class="d-sage" cx="280" cy="60" r="44" stroke-width="2"/><text x="280" y="56" text-anchor="middle">What it</text><text x="280" y="74" text-anchor="middle">means</text><path class="d-ink" d="M106 60 L122 60" stroke-width="2" marker-end="url(#a10n)"/><path class="d-ink" d="M216 60 L232 60" stroke-width="2" marker-end="url(#a10n)"/><text class="s" x="60" y="130" text-anchor="middle">feeling</text><text class="s" x="170" y="130" text-anchor="middle">size</text><text class="s" x="280" y="130" text-anchor="middle">relevance</text><text class="s" x="60" y="150" text-anchor="middle">“What is it like?”</text><text class="s" x="170" y="150" text-anchor="middle">“How common?”</text><text class="s" x="280" y="150" text-anchor="middle">“Why me?”</text><text class="s" x="170" y="196" text-anchor="middle">then your request</text></svg>', alt:"Three circles in a row with arrows: one person (feeling, what is it like), one number (size, how common), what it means (relevance, why me), then your request.", cap:"The story makes listeners care, the number shows the story is not a rare case, and the meaning connects it to them."},
      "For how to say the number so that listeners can hold it, see Unit 9, lesson 5: round it, give a comparison, and say what it means."
    ]},
    {h:"Worked example: Bongani’s request", body:[
      "Bongani asks his company to give volunteers two paid hours a month to read with children at the local elementary school.",
      {ex:"“Reading levels in our district are low. The district’s 2024 report shows 38% of third graders reading below grade level, compared with 31% across the state. Research shows reading with an adult helps. Our company has 400 employees. If 10% volunteered, that would be 40 volunteers.”", label:"Before: numbers only"},
      {ex:"“Last spring I read with a boy called Sam every Tuesday. In September he couldn’t finish a page without stopping. By June he read me a whole chapter, and he was so proud he asked to read it again. Sam isn’t unusual: in our district, about four in ten third graders read below their grade level. If forty of us gave two hours a month, every child on the school’s waiting list would have a reading partner. I’m asking for two paid hours a month, so that people can say yes.”", label:"After: one person, one number, one meaning"},
      "In the second version, Sam makes listeners care, the number shows he is typical, and “every child on the waiting list” connects the request to them. Bongani changed the boy’s name and asked his parents first."
    ]},
    {h:"Your turn 1: choose the story", body:[
      {h:"Your turn 1"},
      "Mateo wants his town to add a bus stop near the new health clinic. He has three possible stories. In your notes, choose the one he should use, and give two reasons. Then say what is wrong with each of the other two.",
      {ol:["A neighbor, Mrs. Ito, who uses a walker, spends 25 minutes walking from the nearest stop to the clinic every week. She agreed to let him tell it.","A man he read about online, in another country, who missed a heart appointment because of a bus strike and died.","His own story: once, he was late for a dentist appointment because he missed the bus."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Choose story 1. It is local, true, typical of the people the stop would serve (clinic patients who don’t drive), and he has permission.\nStory 2: far away, a different cause (a strike, not a missing stop), and much more dramatic than the real local problem. It would make the risk look bigger than it is.\nStory 3: true, but weak. It is about a dentist, not the clinic, and missing a bus is a different problem from having no stop.", label:"Model answer to Your turn 1"},
      "The best story is not the most dramatic one. It is the one that is true, typical and about this problem."
    ]},
    {h:"Honest stories", body:[
      "Stories move people, so they need extra care:",
      {list:["**Typical, not the best case.** Choosing the most extreme story is a form of [[cherry-picking]]. If it is unusual, say so.","**Permission and privacy.** Ask before you tell someone’s story, and change names and details that could identify them (Unit 1, lesson 9).","**Real or imagined, say which.** “Imagine a nurse finishing a night shift…” is fine, if listeners know it is imagined. Presenting an invented person as real is trickery.","**Not proof on its own.** One story shows that something happens. A number shows how often."]}
    ]},
    {h:"Honest numbers", body:[
      "Numbers feel objective, which makes misleading ones powerful. Four checks:",
      {table:[["Check","Misleading","Honest"],["A real source","“Studies show 80%…”","“The city’s 2025 survey of 1,000 residents found…”"],["The starting point","“The risk doubled!”","“The risk went from 1 in 10,000 to 2 in 10,000.”"],["No “up to”","“Save up to 70%!”","“Most customers save 10 to 20%.”"],["Fair rounding","“Almost half” for 38%","“Almost four in ten”"]]},
      "Unit 9 (lesson 5) showed how a big percentage can hide a small change. Unit 2 (lesson 7) showed how listeners can spot [[weasel-words]] like “up to”. As a speaker, give the number you would want to hear."
    ]},
    {h:"Your turn 2: fix the support", body:[
      {h:"Your turn 2"},
      "Each line below misuses a story or a number. In your notes, name the problem, then rewrite the line honestly. Invent reasonable details.",
      {ol:["“Our new reading app works. Look at Lily: she went from the bottom of her class to the top in one month!” (Lily was the only student out of 200 who improved that much.)","“If we don’t fix the crossing, the accident rate will double!” (It went from one accident in five years to two.)","“Picture Ahmed, a father of three, who lost his job because he couldn’t get to work on time.” (Ahmed is invented, but the speaker presents him as real.)"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Problem: a cherry-picked best case. Honest: “Lily’s results were the best we saw. Across all 200 students, the average reading score went up by about 5 points.”\n2. Problem: a relative change (“double”) without the starting point. Honest: “There have been two accidents there in five years, and both involved children. One more is too many.”\n3. Problem: an invented person presented as real. Honest: “Imagine a parent who works an early shift. With the bus as it is now, they would arrive twenty minutes late every day.”", label:"Models for Your turn 2"},
      "Notice that the honest versions can still move people. Model 2 keeps the feeling (“one more is too many”) and gives the real size of the risk."
    ]},
    {h:"Your turn 3: story, number, meaning", body:[
      {h:"Your turn 3"},
      "Read the card, then record a short appeal that uses one person, one number and one meaning.",
      {lab:"speak", task:"a1u10-l6-s1", t:"Your turn 3: the food bank Saturday", prompt:"In about 60 seconds, ask your coworkers to volunteer for one Saturday morning at the food bank. Tell Joanne’s story briefly, give one number that shows she is typical, say what the number means for your listeners, and end with the request. Use only the facts on the card.", seconds:60, textLabel:"Your card", text:"**The food bank (invented facts)**\n\n**A story (shared with permission; the name is changed):** Joanne, 71, a retired school cook. Her rent went up last year. She comes to the food bank every second Saturday and says, “I used to feed 300 children a day. Now I need a little help myself.”\n\n**Numbers:**\n\n- The food bank now helps about 1,200 households a month. Two years ago it was about 800.\n\n- On Saturdays it is short of about 10 volunteers.\n\n- 10 volunteers for 3 hours pack about 300 bags of food.\n\n**The request:** volunteer for one Saturday morning, 9 to 12, on the 18th. Sign up with you by Wednesday.\n\n**Your task (about 60 seconds):** one person, one number, one meaning, the request.", rubric:["I told Joanne’s story briefly, with one concrete detail","I gave one number that shows she is typical","I said what the number means for my listeners","I made a clear request: the date, the time and how to sign up","I used only the facts on the card","It took about 60 seconds"], model:"Joanne is seventy-one. For thirty years she was a school cook, feeding three hundred children a day."},
      "Play it back. Did the story come first and stay short? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Joanne is seventy-one. For thirty years she was a school cook, feeding three hundred children a day. Last year her rent went up, and now she comes to the food bank every second Saturday. She told one of the volunteers, ‘I used to feed three hundred children. Now I need a little help myself.’ Joanne isn’t unusual. The food bank now helps about twelve hundred households a month. Two years ago it was eight hundred. On Saturdays they’re short of about ten volunteers. And ten of us, for three hours, can pack about three hundred bags of food. So here’s my request: one Saturday morning, the 18th, from nine to twelve. Sign up with me by Wednesday.”", label:"Model answer (about 60 seconds)"},
      "Joanne’s quote carries the feeling, and the speaker doesn’t add drama to it. The numbers show the size, and “ten of us … three hundred bags” turns them into something listeners can do."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A list of statistics with no person","One true story first"],["The most extreme story you can find","A typical one, or say it is unusual"],["Burying the story in numbers","One or two clear numbers"],["Someone’s story without asking","Permission, and changed details"],["“The risk doubled!”","The starting point and the new level"]]}
    ]},
    {h:"Key words", body:[
      {terms:["narrative-evidence","statistical-evidence","identifiable-victim-effect"]}
    ]}
   ],
   try:[
    {id:"a1u10-l6-x1", after:0, type:"sort", q:"Is each piece of support narrative evidence or statistical evidence?", buckets:["Narrative","Statistical"], items:[
      {t:"“My neighbor waited three hours in the emergency room.”", b:0, why:"It is one person’s experience."},
      {t:"“The average wait last year was 95 minutes.”", b:1, why:"It is a number about many cases."},
      {t:"“One in four patients waited more than two hours.”", b:1, why:"It gives a share of many patients."},
      {t:"“Last winter, a nurse I know worked three double shifts in a week.”", b:0, why:"It is one case, told as a story."},
      {t:"“The hospital has 40 fewer nurses than five years ago.”", b:1, why:"It is a count that compares two points in time."},
      {t:"“A boy fell asleep in the waiting room in his school uniform.”", b:0, why:"It is a concrete scene about one person."}]},
    {id:"a1u10-l6-x2", after:1, type:"mcq", q:"In Small, Loewenstein and Slovic’s study, what happened when Rokia’s story came together with the statistics?", options:[
      {t:"Gifts were the highest of all", why:"The story alone got the most."},
      {t:"Gifts were lower than for the story alone", ok:true, why:"Gifts averaged $1.43, compared with $2.38 for the story alone."},
      {t:"Gifts were exactly the same as for the story alone", why:"They were clearly lower."},
      {t:"Nobody gave anything at all, because the numbers made the problem feel too big to solve", why:"People still gave: $1.43 on average."}]},
    {id:"a1u10-l6-x3", after:2, type:"mcq", q:"According to Zebregs and colleagues’ meta-analysis, which kind of evidence had more effect on what people intended to do?", options:[
      {t:"Narrative evidence", ok:true, why:"Stories had more effect on intentions; numbers had more effect on beliefs and attitudes."},
      {t:"Statistical evidence", why:"Numbers had more effect on beliefs and attitudes, not intentions."},
      {t:"Neither had any effect on what people intended to do afterward", why:"Both had effects; they differed in what they changed."},
      {t:"Only evidence from experts", why:"The study compared stories with numbers, not types of source."}]},
    {id:"a1u10-l6-x4", after:3, type:"order", q:"Put the parts of this short appeal in the order the lesson suggests.", items:[
      {t:"“Last week, Kofi carried his bike up four floors because the bike room was full.”", why:"It starts with one person and a concrete detail."},
      {t:"“He’s one of about 60 residents on the waiting list for a bike space.”", why:"Next, a number shows that he is typical."},
      {t:"“That’s one person on almost every floor of our building.”", why:"Then it says what the number means for these listeners."},
      {t:"“So I’m asking the board to turn the old storage room into bike parking.”", why:"The request comes last."}]},
    {id:"a1u10-l6-x5", after:4, type:"mcq", q:"Why does Bongani’s second version work better than his first?", options:[
      {t:"It has more statistics than the first version", why:"It has fewer."},
      {t:"A true story makes people care, and one number shows it is typical", ok:true, why:"It tells a story, adds a number, and then says what it means for the listeners."},
      {t:"It is longer", why:"Length is not what makes it work."},
      {t:"It leaves out the request, so that nobody feels any pressure to say yes", why:"It ends with a clear request."}]},
    {id:"a1u10-l6-x6", after:7, type:"mcq", q:"Leila wants to tell her team how a colleague’s illness showed the need for better sick-leave rules. What should she do first?", options:[
      {t:"Tell it in full, with the colleague’s name, so it feels real", why:"That shares private health information without consent."},
      {t:"Ask the colleague for permission, and change identifying details", ok:true, why:"Privacy comes first, and a story can stay powerful without a name."},
      {t:"Make up a different person with the same story", why:"Presenting an invented person as real is trickery."},
      {t:"Exaggerate the illness so that the need for better rules feels more urgent", why:"Exaggeration is trickery."}]},
    {id:"a1u10-l6-x7", after:8, type:"mcq", q:"Accidents at a crossing went from 2 last year to 3 this year. Which sentence is honest?", options:[
      {t:"“Accidents went up by 50%!”", why:"True, but without the small starting point it sounds like many more accidents."},
      {t:"“Accidents at the crossing are exploding.”", why:"It uses a dramatic word for one extra accident."},
      {t:"“There were three accidents this year, one more than last year.”", ok:true, why:"It gives the real numbers. The speaker can still say why even one matters."},
      {t:"“Up to three people a year could be hurt, possibly more, if nobody does anything about it soon.”", why:"“Up to” and “possibly more” are vague and push toward fear."}]},
    {id:"a1u10-l6-x8", after:10, type:"spot", q:"Tap the parts of this appeal that use stories or numbers dishonestly. (One fact you need: the speaker made up Ella. No child broke an arm on the slide.)", ask:"dishonest support", parts:[
      {t:"“Studies show that 9 out of 10 people love our new playground design.", flag:true, why:"Which studies? The number has no source."},
      " ",{t:"Our own survey of 120 parents in May found 70 in favor.", flag:false, why:"This is a real number with a source, even though it is less impressive."},
      " ",{t:"Little Ella, a girl from our street, broke her arm on the old slide last week,", flag:true, why:"The speaker made Ella up but tells her story as if it really happened."},
      " ",{t:"and the city’s report lists four injuries there in two years.”", flag:false, why:"This count has a source."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Find one story and one number", how:[
       "Choose something you want to persuade people about.",
       "Find one true, typical story, and ask permission if it is someone else’s. Change names and details.",
       "Find one number from a real source that shows the story is typical.",
       "Write one sentence that says what the number means for your listeners. Use all three in a real conversation if you can."],
      write:"The story (no real names)… Permission asked? … The number and its source… What it means for my listeners…"},
     {t:"Notice the identifiable victim effect", how:[
       "This week, notice one appeal (a charity, a news story, an ad) built around one person.",
       "Ask: is the person typical? What do the numbers say?"]}],
    proof:"One story, one number and one meaning ready for a real request, and one appeal you checked."},
   read:[{book:"eps", where:"Chapter 7 “Supporting Your Speech Ideas”, Section 7.2 “Types of Supporting Materials”", note:"Examples, narratives, statistics and testimony, with advice on using each."},{book:"commprac", where:"Chapter 8 “Emotions”, Section 8.4 “Creating Emotional Appeals”", note:"How speakers create emotional appeals, and how to keep them in proportion."}]
  },
  /* ===================== LESSON 7 · Rhetorical devices ===================== */
  {id:"a1u10-l7", title:"Rhetorical devices", minutes:60,
   hook:{q:"In the early 1980s, the British sociologist Max Atkinson studied recordings of political speeches to find out which lines drew applause. Two kinds of lines came up again and again. Which two?", options:["Jokes and long quotations","Contrasts and lists of three","Statistics and charts","Questions to the audience and personal stories"], answer:1,
     reveal:"**Contrasts and lists of three.** In his book *Our Masters’ Voices* (1984), Atkinson described how these patterns make a point easy to hear and show listeners exactly when it is complete. They work in a staff meeting as well as at a rally. This lesson shows the most useful devices, how to say them, and why they make a point memorable but never make it true."},
   goals:[
     "Say what a rhetorical device is and why speech needs them more than writing",
     "Use a list of three, a contrast, repetition and a rhetorical question",
     "Deliver a device with pauses and stress so that listeners hear it",
     "Use devices only on true points, without creating false choices"
   ],
   learn:[
    {h:"What a rhetorical device is", body:[
      {lead:"A [[rhetorical-device|rhetorical device]] is a pattern of words that makes a point easier to notice and remember."},
      "Listeners can’t reread a sentence, so speech needs extra signals. Unit 8 (lesson 9) showed how writing for the ear uses short sentences and planned repetition. Rhetorical devices go one step further: they give a key line a shape that the ear recognizes.",
      "*Exploring Public Speaking* (Chapter 10) lists several devices, including alliteration, contrast, parallelism and anaphora. You don’t need the Greek names to use them. You need a few patterns, and the judgment to use them on the right lines. This lesson shows four main ones (the list of three, contrast, repetition and the rhetorical question) and two extras (metaphor and alliteration)."
    ]},
    {h:"The list of three", body:[
      "A [[tricolon|list of three]] puts three parallel items together: “clean, safe and open to everyone.” Three items feel complete. Two can feel unfinished; four or more become a list to remember.",
      {ex:"Plain: “The park would be good for the neighborhood.”\nWith a list of three: “The park would give our children a place to play, our older neighbors a place to sit, and all of us a place to meet.”", label:"Example: a list of three"},
      "Atkinson noticed that listeners can hear the third item coming, so they know when to react. You will also hear lists of three in ads and slogans, because they stick.",
      {tip:"Make the three items the same shape: “a place to play … a place to sit … a place to meet.” Matching grammar is called parallelism."}
    ]},
    {h:"Contrast", body:[
      "A contrast puts two opposite ideas side by side. *Exploring Public Speaking* describes the usual shape of a [[contrast-device|contrast]]: not this, but this. The authors quote one of the best-known examples, from President John F. Kennedy’s 1961 inaugural address:",
      {ex:"“Ask not what your country can do for you; ask what you can do for your country.”", label:"A contrast, quoted in *Exploring Public Speaking*"},
      "Contrasts work in everyday talks too:",
      {ex:"“This isn’t a cost. It’s an investment.”\n“We don’t need more meetings. We need better ones.”\n“The question isn’t whether we can afford to fix the roof. It’s whether we can afford not to.”", label:"Everyday contrasts"},
      "A contrast makes your point sharp, because listeners hear what you are **not** saying as well as what you are."
    ]},
    {h:"Repetition", body:[
      "[[anaphora|Anaphora]] repeats the same words at the start of several sentences or phrases. *Exploring Public Speaking* gives Kennedy’s inaugural address as an example: he began several paragraphs with “To those…”. Martin Luther King Jr.’s repeated “I have a dream” is probably the most famous example in English.",
      {ex:"“We can make this street safer. We can make it greener. And we can do it this year.”", label:"Example: anaphora in a short talk"},
      "Repetition helps listeners who missed the first sentence and gives your talk a rhythm. Three repeats are usually enough."
    ]},
    {h:"Questions and pictures", body:[
      "A [[rhetorical-question|rhetorical question]] is asked for effect, not for an answer. It makes listeners answer silently in their heads: “How many times this year have you waited for the elevator?” Ask it, pause, then give your point.",
      "Two more devices help:",
      {list:["**A picture in words (a metaphor):** “Our inbox is a river that never stops.” One clear image can carry an idea. Check that it fits, and that it doesn’t carry the wrong meaning (Unit 9, lesson 3 showed where comparisons break).","**Alliteration:** repeating the first sound: “safe, simple and sensible.” Use it lightly. Too much sounds like an advertisement."]}
    ]},
    {h:"Worked example: Esperanza’s closing", body:[
      "Esperanza asks her library’s board to stay open until 8 p.m. two evenings a week. Here is her first closing.",
      {ex:"“So, yeah, I think it would be good to stay open later. A lot of people would use it. Thanks.”", label:"Before"},
      {ex:"“Right now, the library closes at six, just when many people finish work. Longer hours would give students a quiet place to study, parents a place to bring their children after school, and workers a place to read after their shift. This isn’t about more hours. It’s about the right hours. Two evenings a week. Let’s try it this spring.”", label:"After"},
      "She uses a list of three (students, parents, workers, each with the same shape), a contrast (“not more hours … the right hours”), and a short, final request. Every claim is something she can support with her survey."
    ]},
    {h:"Your turn 1: name the device", body:[
      {h:"Your turn 1"},
      "In your notes, name the main device in each line: **list of three**, **contrast**, **anaphora**, **rhetorical question** or **metaphor**.",
      {ol:["“This plan doesn’t take time away from teaching. It gives time back to teaching.”","“Who here has never lost a receipt?”","“Every child deserves a safe walk to school, a warm classroom and a good lunch.”","“We tried it in March. We tried it in June. And we’ll try it again in September.”","“Our old software is a leaky bucket: we keep pouring data in, and it keeps running out.”","“Not louder. Clearer.”"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:["**Contrast:** “doesn’t take time away … gives time back.”","**Rhetorical question:** nobody is expected to answer aloud.","**List of three:** three things, in the same shape.","**Anaphora:** “We tried it…” repeated at the start. (It is also a list of three.)","**Metaphor:** the leaky bucket.","**Contrast,** in its shortest form."]},
      "Line 4 shows that devices often combine. That’s fine, as long as the line stays easy to say."
    ]},
    {h:"Devices don’t make it true", body:[
      "A device makes a point sound complete and confident. That is useful for a true point, and dangerous for a false one. Slogans use the same patterns to make weak claims feel obvious.",
      {list:["**Use devices on points you can support.** The device is the packaging, not the evidence.","**Don’t turn a contrast into a false choice.** “Either we build the new road, or this town dies” leaves out every other option. Unit 11 covers this and other common faults in arguments.","**Use them sparingly.** One or two in a short talk, at the key moments: the opening, the main point, the closing. A talk full of devices sounds like a performance, not a conversation."]},
      {key:"A device makes a true point easier to remember. It doesn’t make a weak point true."},
      "As a listener, notice when a line sounds powerful. Then ask what it actually claims, and whether you have evidence for it (lesson 11)."
    ]},
    {h:"Saying it out loud", body:[
      "A device only works if listeners hear it. Your voice does half the job:",
      {list:["**List of three:** a short pause before the third item, and a falling tone on it to show the list is complete (Unit 4, lesson 8).","**Contrast:** stress the two contrasting words: “not **more** hours … the **right** hours” (Unit 4, lesson 6, and Unit 3, lesson 8).","**Rhetorical question:** pause after it, long enough for listeners to answer in their heads.","**Repetition:** say the repeated words the same way each time, so the pattern is clear."]},
      {ex:"“Longer hours would give students a place to study, | parents a place for their children, | and workers… | a place to read.”", label:"Pauses in a list of three ( | = short pause)"}
    ]},
    {h:"Your turn 2: write three devices", body:[
      {h:"Your turn 2"},
      "The claim: **“Our company should give every employee one paid volunteering day a year.”** In your notes, write one line for each device: a **list of three**, a **contrast** and a **rhetorical question**. Keep them true and simple.",
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"List of three: “One day a year could plant a garden, paint a school or feed a hundred families.”\nContrast: “It’s not a day off. It’s a day on, for our community.”\nRhetorical question: “When did you last do something at work that you told your family about at dinner?”", label:"Models for Your turn 2"},
      "Check yours: are the three items the same shape? Do the two halves of the contrast match? Does the question make listeners think of something real?"
    ]},
    {h:"Your turn 3: a closing with devices", body:[
      {h:"Your turn 3"},
      "Read the card, then record a closing that uses at least two devices.",
      {lab:"speak", task:"a1u10-l7-s1", t:"Your turn 3: the street trees closing", prompt:"In about 45 seconds, give the closing of a talk asking your neighbors to support planting 20 trees on your street. Use at least two devices from this lesson, such as a list of three and a contrast. Deliver them with pauses and stress, use only true points from the card, and end with the request.", seconds:45, textLabel:"Your card", text:"**Street trees (an invented street)**\n\n- The city will plant 20 young trees on Willow Street for free, if 30 households sign up by June 1. So far, 18 have signed.\n\n- Trees on the street give shade in summer, and the city says they can make the street a few degrees cooler on hot days.\n\n- Neighbors would water them in the first two summers. The city provides water bags.\n\n- Some neighbors worry about leaves in the fall. The city sweeps the street twice each fall.\n\n**Your task (about 45 seconds):** the closing of your talk. Sum up, use at least two devices, and ask for 12 more sign-ups.", rubric:["I used at least two devices, such as a list of three or a contrast","I paused before the last item or stressed the contrasting words","Every point I made was true to the card","I ended with the request: 12 more households by June 1","It took about 45 seconds"], model:"So, let me sum up. Twenty trees."},
      "Play it back. Can you hear the pause and the stress? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“So, let me sum up. Twenty trees. | Shade in summer, | a cooler street on hot days, | and something green outside every window. Yes, there’ll be leaves in the fall, and the city sweeps twice. And yes, we’ll need to water them for two summers, with bags the city gives us. This isn’t a favor we’re asking from the city. It’s a gift the city is offering us. Eighteen households have signed. We need twelve more by June first. If you haven’t signed yet, the form is on my clipboard, and it takes one minute.”", label:"Model answer (about 45 seconds)"},
      "The model uses a list of three with pauses, a contrast (“not a favor … a gift”), and repeated “Yes, …” to answer two worries honestly. Every point comes from the card."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Devices in every sentence","One or two, at key moments"],["Three items with different shapes","The same grammar for each item"],["Rushing the device","Pause before the last item; stress the contrast"],["A contrast that hides other options","Contrast true opposites, not a false choice"],["A strong line with no evidence behind it","Use devices on points you can support"]]}
    ]},
    {h:"Key words", body:[
      {terms:["rhetorical-device","tricolon","contrast-device","anaphora","rhetorical-question"]}
    ]}
   ],
   try:[
    {id:"a1u10-l7-x1", after:0, type:"mcq", q:"Why do rhetorical devices matter more in speech than in writing?", options:[
      {t:"Because spoken words are less important than written ones, so they need decoration", why:"Spoken words matter just as much."},
      {t:"Because listeners can’t reread, so key lines need a shape the ear knows", ok:true, why:"Devices act as signals for the ear."},
      {t:"Because devices make a speech longer", why:"Most devices make a line shorter and sharper."},
      {t:"Because devices are required in every formal speech", why:"They are a choice, not a rule."}]},
    {id:"a1u10-l7-x2", after:1, type:"mcq", q:"According to the lesson, why does a list of three often get a reaction?", options:[
      {t:"Listeners hear the end coming, so they know when to react", ok:true, why:"Atkinson described how these patterns signal the end of a point."},
      {t:"Three is a lucky number in most cultures", why:"The lesson doesn’t claim this."},
      {t:"Lists of three always contain more facts and numbers than other kinds of sentences", why:"They contain the same facts in a clearer shape."},
      {t:"It makes the speech shorter", why:"Length is not the reason."}]},
    {id:"a1u10-l7-x3", after:4, type:"match", q:"Match each line with its device.", pairs:[
      ["“Fast, fair and free.”","List of three","It has three items in the same shape."],
      ["“It’s not the price. It’s the value.”","Contrast","It puts two opposites side by side."],
      ["“We listened. We learned. We changed.”","Anaphora","“We” is repeated at the start."],
      ["“Who wants to wait an hour for a bus?”","Rhetorical question","It is asked for effect, not for an answer."],
      ["“This project is a seed, not a tree.”","Metaphor","It uses an image to carry the idea."]]},
    {id:"a1u10-l7-x4", after:4, type:"mcq", q:"What should a speaker do right after a rhetorical question?", options:[
      {t:"Ask someone in the front row to answer it", why:"A rhetorical question doesn’t ask for a spoken answer."},
      {t:"Move quickly to the next point", why:"Listeners need a moment to answer it in their heads."},
      {t:"Pause briefly, then give the point", ok:true, why:"The pause lets listeners think of their own answer."},
      {t:"Repeat the question two more times, a little louder each time", why:"Repeating it adds nothing; the pause does the work."}]},
    {id:"a1u10-l7-x5", after:7, type:"spot", q:"Tap the line in this closing that is a contrast.", ask:"a contrast", parts:[
      {t:"“So, three things:", flag:false, why:"This is a signpost."},
      " ",{t:"a shorter wait, a lower cost, and a happier team.", flag:false, why:"This is a list of three."},
      " ",{t:"We don’t need a bigger office; we need a smarter schedule.", flag:true, why:"It has the shape “not this, but this”, so it is a contrast."},
      " ",{t:"Let’s try it from Monday.”", flag:false, why:"This is the request."}]},
    {id:"a1u10-l7-x6", after:8, type:"mcq", q:"“Either we close the old pool, or the town goes bankrupt.” What is wrong with this contrast?", options:[
      {t:"It is too short", why:"Short contrasts can be strong."},
      {t:"It leaves out every other option, so it is a false choice", ok:true, why:"There are other options: repair, new funding, shorter hours."},
      {t:"It doesn’t use a list of three", why:"A contrast doesn’t need one."},
      {t:"Contrasts should never be used about money, because money topics need numbers instead", why:"Contrasts can be used on any topic, if they are true."}]},
    {id:"a1u10-l7-x7", after:9, type:"mcq", q:"How should Sunita say “Not more rules. Better rules.” so that listeners hear the contrast?", options:[
      {t:"Fast, all in one breath", why:"Listeners won’t hear the two halves."},
      {t:"Stress “more” and “better”, with a pause between", ok:true, why:"Stress marks the contrasting words; the pause separates the two ideas."},
      {t:"With strong stress on the word “rules”, both times she says it", why:"“Rules” is the same in both halves; the contrast is in the other words."},
      {t:"Very quietly", why:"Volume is not the signal; stress and pause are."}]},
    {id:"a1u10-l7-x8", after:11, type:"mcq", q:"Arjun’s 3-minute talk has eight rhetorical devices. What would this lesson suggest?", options:[
      {t:"Add more, so it sounds like a famous speech", why:"Too many devices sound like a performance."},
      {t:"Cut to one or two, at key moments such as the closing", ok:true, why:"Devices work best at a few key moments."},
      {t:"Remove all of them, because devices are manipulative", why:"Devices are honest when they carry true points."},
      {t:"Keep them all, but speak faster so the talk is still three minutes long", why:"Speed makes devices harder to hear."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"One device in a real moment", how:[
       "Choose one moment this week where you want a point to stick: the end of a meeting, a toast, a request.",
       "Prepare one line with a list of three or a contrast. Check that it is true.",
       "Say it with a pause before the last item, or stress on the contrasting words.",
       "Notice whether anyone repeats your line later."],
      write:"The moment… My line… Did it feel natural? … Did anyone repeat it?"},
     {t:"Collect devices", how:[
       "Listen to one speech, ad or podcast this week.",
       "Write down two devices you hear, and what each one claims. Is the claim supported?"]}],
    proof:"One line with a device, used in a real moment, and two devices you noticed in someone else’s message."},
   read:[{book:"eps", where:"Chapter 10 “Language”, Section 10.2 “Standards for Language in Public Speaking”", note:"Alliteration, contrast, parallelism and anaphora, with famous examples."}]
  },
  /* ===================== LESSON 8 · Answering objections early ===================== */
  {id:"a1u10-l8", title:"Answering objections early", minutes:65,
   hook:{q:"Researchers have compared three kinds of persuasive messages: (A) only your side; (B) your side, plus a mention of the other side’s arguments; (C) your side, plus the other side’s arguments and your answers to them. On topics other than advertising, which was usually most persuasive?", options:["A: only your side","B: mention the other side","C: mention the other side and answer it","All three worked about the same"], answer:2,
     reveal:"**C: mention it and answer it.** In a 1999 review of many studies, the communication researcher Daniel O’Keefe found that messages that raised the other side and answered it were more persuasive, and seen as more credible, than one-sided messages. Messages that only mentioned the other side without answering it were less persuasive than one-sided ones. So the rule is: if you raise an objection, answer it. This lesson shows how."},
   goals:[
     "Predict the silent “yeah, but…” that listeners think while you speak",
     "Explain what research says about one-sided and two-sided messages",
     "Answer an objection in four steps, fairly and with evidence",
     "Decide which objections to answer and where in the talk"
   ],
   learn:[
    {h:"The silent “yeah, but…”", body:[
      {lead:"Listeners don’t only listen. They talk back to you in their heads."},
      "*Exploring Public Speaking* describes persuasion as a silent dialogue. While you speak, listeners think of reasons against your idea. The authors call these [[audience-reservation|reservations]], or the “yeah-buts”: “Yeah, I see your point, but…”",
      "Reservations can be stronger than your best reasons, because most people resist change. The authors note that people often care more about avoiding a loss than about getting something new. A change can feel like a loss.",
      {key:"If you don’t answer the “yeah, but”, listeners answer it for you, usually against you."}
    ]},
    {h:"One side or two?", body:[
      "A [[one-sided-message|one-sided message]] gives only your side. A [[two-sided-message|two-sided message]] also mentions the other side’s arguments. Two-sided messages come in two kinds: some answer the other side’s arguments (researchers call this refuting), and some only mention them.",
      "In 1999, Daniel O’Keefe combined the results of many experiments that compared these messages. For topics other than advertising, he found:",
      {table:[["Kind of message","Compared with one-sided"],["Two-sided, with answers","More persuasive and seen as more credible"],["Two-sided, without answers","Less persuasive"]]},
      "For ads the results were different, and there were fewer studies. For a talk at work, at school or in your community, the message is clear: raise the strongest objection, then answer it. Mentioning it and moving on leaves the doubt in the room."
    ]},
    {h:"How to answer an objection", body:[
      "*Exploring Public Speaking* advises that you first acknowledge an objection, then answer it, with evidence. The authors also warn against “and that is wrong” or “if you believe this, you are wrong”. Call it a common concern or a common misunderstanding instead. Four steps put this into practice:",
      {ol:["**Name it fairly,** in words the other side would accept: “A common concern is the cost.”","**Grant what is true in it:** “It’s true that the first year costs more.”","**Answer it, with evidence:** “But the city’s figures show it pays for itself in three years.”","**Link back to your claim:** “So in the long run, this saves us money.”"]},
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-soft" x="10" y="8" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="30" text-anchor="middle">1 Name it fairly</text><text class="s" x="170" y="46" text-anchor="middle">“A common concern is…”</text><rect class="d-gold" x="10" y="64" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="86" text-anchor="middle">2 Grant what is true</text><text class="s" x="170" y="102" text-anchor="middle">“It’s true that…”</text><rect class="d-sage" x="10" y="120" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="142" text-anchor="middle">3 Answer, with evidence</text><text class="s" x="170" y="158" text-anchor="middle">“But… (source)”</text><rect class="d-rose" x="10" y="176" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="198" text-anchor="middle">4 Link back</text><text class="s" x="170" y="214" text-anchor="middle">“So…”</text></svg>', alt:"Four stacked boxes: 1 name it fairly, a common concern is; 2 grant what is true, it’s true that; 3 answer with evidence, but, with a source; 4 link back, so.", cap:"Fair, honest, supported, and back to your point."},
      "Step 2 matters more than it looks. *Communication in Practice* notes that being 100% sure you are right about everything looks like weakness, not strength. Granting a true point shows character (lesson 2), and it makes your answer easier to accept."
    ]},
    {h:"Worked example: Ingrid’s car-share plan", body:[
      "Ingrid proposes that her company replace five of its ten staff parking spaces with two shared cars that anyone can book for work trips. She knows the main “yeah, but”.",
      {ex:"“Some people will say, ‘What if I need a car and they’re both booked?’ Honestly, that’s just negative thinking. It’ll be fine.”", label:"Before"},
      {ex:"“A fair question is: what if you need a car and both are booked? That could happen, especially on Mondays. Here’s what the booking data from our trial month shows: both cars were booked at the same time on only two mornings, and both times a taxi voucher covered it. So you won’t be stuck, and we free five parking spaces for visitors.”", label:"After"},
      "The first version dismisses the concern and insults the people who have it. The second version names it fairly, grants that it could happen, answers with evidence from a trial, and links back to the benefit."
    ]},
    {h:"Your turn 1: predict the “yeah, buts”", body:[
      {h:"Your turn 1"},
      "Your sports club wants to raise its yearly fee from $60 to $75 to repair the locker rooms. In your notes, write **three objections** that different members might have. Then choose the **one** you would answer in a short talk, and say why.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. A student or retired member: “I can’t afford another $15.”\n2. A long-time member: “The locker rooms are fine. Why fix what isn’t broken?”\n3. A member who comes once a month: “I hardly use the locker rooms, so why should I pay for them?”\nAnswer in the talk: objection 1. It is probably the most common and the most serious, because it could make people leave. Answer it with a fact (for example, a reduced fee for students and retired members) and admit the increase is real.", label:"Model answer to Your turn 1"},
      "Your three objections may differ. Good answers come from different kinds of listeners, and the chosen one is the one most likely to stop people from agreeing."
    ]},
    {h:"Which objections, and where", body:[
      "You can’t answer every objection in a short talk. Choose one or two:",
      {list:["**The most common:** what most listeners are thinking.","**The most serious:** what would stop them even if they like the rest.","**Not a weak one you can easily knock down.** Answering a weak version of the other side, and ignoring the real one, is called a straw man. Listeners notice."]},
      "Where you answer depends on where listeners stand (lesson 3):",
      {table:[["Listeners are mostly…","Answer the objection…"],["Against","Early, right after common ground. Otherwise they won’t hear your reasons."],["Unsure","After your reasons. *Exploring Public Speaking* says a refutation section usually comes after the arguments for your side."],["For","Briefly, so they can answer others later"]]},
      {tip:"Answering an objection before anyone asks it is easier than defending against it in the questions afterward. You choose the words and the evidence, and you look prepared."}
    ]},
    {h:"Inoculation", body:[
      "In 1961, the social psychologists William McGuire and Demetrios Papageorgis described [[inoculation-theory|inoculation theory]]. It compares resisting persuasion to a vaccine. People are warned that an argument is coming, hear a weakened version of it, and hear it answered. Later, when they meet the full argument, they resist it better.",
      "Speakers use this when listeners will hear the other side later: “You may hear that the new system loses data. Here’s what actually happened in the trial…” Researchers have also used the same idea to help people resist misinformation (lesson 11).",
      "Inoculation is fair only if you state the other side’s argument at its real strength. If you inoculate against a straw man, your listeners will feel misled when they hear the real argument, and your credibility will suffer."
    ]},
    {h:"Your turn 2: fair answers", body:[
      {h:"Your turn 2"},
      "Each answer below handles an objection badly. In your notes, rewrite each one with the four steps: name it fairly, grant what is true, answer with evidence, link back. Invent reasonable evidence.",
      {ol:["“Some people say a four-day schedule will hurt customer service. They’re wrong.”","“I know a few complainers think the new app is too complicated, but they just need to try harder.”","“Some people are worried about the noise from the new playground. Anyway, moving on.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. “A fair concern is customer service: will customers be able to reach us? It’s true that fewer people would be in the office on any one day. In our two-month trial, we kept two people on every day, and response times stayed under four hours. So customers won’t notice a difference.”\n2. “Some of you have said the new app feels complicated, and the first week is confusing. That’s true. In the first week, everyone in the pilot team needed help. By week three, they were booking rooms in under a minute. So I’ll run two short training sessions next week.”\n3. “Some neighbors worry about noise. That’s fair: children are loud. The playground would close at 7 p.m., and it would be on the side of the park farthest from the houses. So evenings would stay quiet.”", label:"Models for Your turn 2"},
      "Model 3 shows what was missing from the original: it raised the objection and didn’t answer it. That kind of message, as O’Keefe found, is less persuasive than saying nothing."
    ]},
    {h:"Your turn 3: answer the strongest objection", body:[
      {h:"Your turn 3"},
      "Read the card, then record a short case that answers the main objection early.",
      {lab:"speak", task:"a1u10-l8-s1", t:"Your turn 3: the task board", prompt:"In about 60 seconds, persuade your team to try a shared online task board for one month. Give one reason with evidence, then answer the main objection with the four steps: name it fairly, grant what is true, answer with evidence and link back. End with your request.", seconds:60, textLabel:"Your card", text:"**The task board (invented team facts)**\n\n- Your team of eight shares tasks by email. Last quarter, three deadlines were missed because a task got lost in a long email thread.\n\n- The proposal: a shared online task board, where each task has an owner and a date. Free for teams under ten people.\n\n- **The main objection:** “Another tool to learn, more work for everyone.”\n\n- What is true: it takes about an hour to set up, and people need to check the board.\n\n- Evidence: the design team switched last year. In their survey, 6 of 7 people said it saved them time within two weeks, mainly because they wrote fewer “Who’s doing this?” emails.\n\n**Your request:** try it for one month, starting Monday, then decide together.\n\n**Your task (about 60 seconds):** one reason, the objection answered in four steps, the request.", rubric:["I gave one reason with evidence from the card","I named the objection fairly, without mocking it","I granted what is true in it","I answered it with evidence","I linked back to my claim and made the request","It took about 60 seconds"], model:"I’d like us to try a shared task board for one month, starting Monday."},
      "Play it back. Would someone who holds the objection feel it was stated fairly? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“I’d like us to try a shared task board for one month, starting Monday. Here’s why. Last quarter, we missed three deadlines, and every time, the task was lost in a long email thread. On a board, every task has a name and a date next to it, so nothing disappears.\n\nI know what some of you are thinking: another tool to learn, more work. That’s fair. Setting it up takes about an hour, and we’d all need to check it. But the design team switched last year, and in their survey six out of seven said it saved them time within two weeks, mostly because they stopped writing ‘Who’s doing this?’ emails. So it should give us time back, not take it. One month. Then we decide together.”", label:"Model answer (about 60 seconds)"},
      "The model gives the reason first, then turns to the objection with “I know what some of you are thinking”. It grants the hour of setup, answers with the other team’s survey, and links back: “give us time back, not take it”. The request is small and has an end date."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Ignoring the objection everyone is thinking","Name it and answer it"],["Mentioning an objection without answering it","Answer it, or don’t raise it"],["“They’re wrong.” “Some complainers say…”","“A common concern is…”"],["Answering a weak version (a straw man)","Answer the strongest version"],["Denying anything true in it","Grant what is true, then answer"]]}
    ]},
    {h:"Key words", body:[
      {terms:["audience-reservation","one-sided-message","two-sided-message","inoculation-theory"]}
    ]}
   ],
   try:[
    {id:"a1u10-l8-x1", after:0, type:"mcq", q:"What do the authors of *Exploring Public Speaking* mean by listeners’ reservations?", options:[
      {t:"Seats they have booked in advance", why:"That is another meaning of the word."},
      {t:"The reasons against your idea that they think while you speak", ok:true, why:"These are the silent “yeah, buts” in their heads."},
      {t:"Questions they write down to ask after the talk", why:"Reservations are often never said aloud."},
      {t:"The parts of the talk they agree with most strongly, which they will repeat to their friends", why:"Reservations are doubts, not agreements."}]},
    {id:"a1u10-l8-x2", after:1, type:"mcq", q:"In O’Keefe’s review, how did two-sided messages that only mentioned the other side, without answering it, compare with one-sided messages?", options:[
      {t:"They were more persuasive", why:"That was true only for two-sided messages that answered the other side."},
      {t:"They were less persuasive", ok:true, why:"Raising doubts without answering them weakened the message."},
      {t:"They were the same", why:"They were less persuasive on topics other than advertising."},
      {t:"They weren’t part of the review at all", why:"They were one of the main comparisons."}]},
    {id:"a1u10-l8-x3", after:2, type:"order", q:"Put the four steps for answering an objection in order.", items:[
      {t:"Name it fairly", why:"Listeners must recognize their own concern."},
      {t:"Grant what is true in it", why:"Honesty earns a hearing for your answer."},
      {t:"Answer it, with evidence", why:"The answer needs support, like any reason."},
      {t:"Link back to your claim", why:"Show what the answer means for your idea."}]},
    {id:"a1u10-l8-x4", after:2, type:"mcq", q:"Which opening to an objection follows the advice in *Exploring Public Speaking*?", options:[
      {t:"“Some people say it’s too expensive, but that’s wrong.”", why:"The authors advise against calling an objection simply “wrong”."},
      {t:"“A common concern is the cost.”", ok:true, why:"It names the objection respectfully."},
      {t:"“Only people who don’t understand the numbers think it’s too expensive.”", why:"It insults the people who hold the objection."},
      {t:"“I won’t waste time on the people who complain about the cost.”", why:"It dismisses the concern and the people."}]},
    {id:"a1u10-l8-x5", after:6, type:"mcq", q:"Wei has time to answer only one objection to her plan for a weekly farmers’ market in the school parking lot. Which should she choose?", options:[
      {t:"The one she can answer most easily, even if few people hold it", why:"That risks a straw man and leaves the real doubt unanswered."},
      {t:"The one most neighbors have: parking and traffic on Saturdays", ok:true, why:"The most common and serious objection is the one that blocks agreement."},
      {t:"A rare objection one person raised online last year", why:"Few listeners are thinking it."},
      {t:"None: objections make her plan look weak, so she should keep the talk positive", why:"Research suggests answered objections make a message stronger."}]},
    {id:"a1u10-l8-x6", after:7, type:"mcq", q:"What does inoculation theory say?", options:[
      {t:"A weak dose of an argument, answered, builds resistance to it", ok:true, why:"Like a vaccine: people who hear a weakened argument with an answer resist the full argument better later."},
      {t:"People change their minds faster if they hear one side only", why:"That is not what the theory says."},
      {t:"Speakers should never mention the other side’s arguments, so listeners don’t learn them", why:"The theory is about mentioning them, and answering them."},
      {t:"Medical words make speeches more persuasive", why:"The vaccine is only a comparison."}]},
    {id:"a1u10-l8-x7", after:7, type:"mcq", q:"A speaker says, “Opponents of the bike lane just hate cyclists.” The real objection is about losing 30 parking spaces. What is the problem?", options:[
      {t:"It is too polite", why:"It isn’t polite at all."},
      {t:"It attacks a straw man, not the real objection", ok:true, why:"Listeners will notice. It ignores the parking concern and insults the people who hold it."},
      {t:"It is too long", why:"Length is not the problem."},
      {t:"It uses too much evidence about cyclists and parking", why:"It uses no evidence at all."}]},
    {id:"a1u10-l8-x8", after:9, type:"spot", q:"Tap the parts of this answer to an objection that follow the four steps well.", ask:"good steps", parts:[
      {t:"“Some of you worry the new cleaning schedule isn’t fair to part-time staff.", flag:true, why:"It names the concern fairly."},
      " ",{t:"That’s a reasonable worry: part-timers are here fewer hours.", flag:true, why:"It grants what is true."},
      " ",{t:"Honestly, though, people always complain about change.", flag:false, why:"This is a dismissive line that doesn’t answer anything."},
      " ",{t:"So the plan gives each person jobs in proportion to their hours, and the list is public.", flag:true, why:"It answers with specifics."},
      " ",{t:"So nobody does more than their fair share.”", flag:true, why:"It links back to the claim."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Answer the objection before it comes", how:[
       "Before your next request or proposal, write down the “yeah, buts” that different listeners might have.",
       "Choose the most common or most serious one.",
       "Prepare an answer in four steps, with one piece of evidence.",
       "Use it early in the conversation, before anyone raises it. Notice how people react."],
      write:"My request… Possible “yeah, buts”… The one I answered… My four steps… How people reacted…"}],
    proof:"A list of likely objections to a real request, and one answer in four steps that you used."},
   read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.3 “Why is Persuasion Hard?”", note:"Reservations, the “yeah-buts”, and how to answer them with evidence."},{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.4 “Rebuttal: How to Respond to Opposing Arguments”", note:"Questioning evidence, conceding some points, and why overstating your case is a weakness."}]
  },
  /* ===================== LESSON 9 · Calls to action ===================== */
  {id:"a1u10-l9", title:"Calls to action", minutes:60,
   hook:{q:"A large company offered free flu shots at clinics in its offices. Employees who were 50 or older, or had a health condition that raises flu risk, got a reminder letter. Some letters also asked them to write down the date and time they planned to go. What did writing down a date and time do?", options:["Nothing measurable","It raised the vaccination rate by about 4 percentage points","It doubled the vaccination rate","It lowered the rate, because people felt pressured"], answer:1,
     reveal:"**About 4 percentage points.** In a study published in 2011, Katherine Milkman and colleagues found that 33.1% of employees in the reminder-only group got the shot. Among those who were asked to write down a date and a time, the rate was 4.2 points higher. Writing only a date made a smaller difference, too small to be sure of. A small planning prompt, at almost no cost, turned more good intentions into action. This lesson shows how to end a talk so that people really act."},
   goals:[
     "Explain why people who agree with you often don’t act",
     "Write a call to action that is specific and easy",
     "Help listeners plan when, where and how they will act",
     "Ask for a step of the right size, and make “no” easy too"
   ],
   learn:[
    {h:"Agreeing is not acting", body:[
      {lead:"Many talks persuade people and still change nothing. Listeners agree, clap, go home, and forget."},
      "A [[call-to-action|call to action]] asks listeners to do something specific. Unit 8 (lesson 8) showed how to end a talk with one: who does what, and when. Lesson 5 of this unit placed it at the end of Monroe’s motivated sequence. This lesson is about the gap between “I agree” and “I did it”, and how to make it smaller.",
      "People don’t act for ordinary reasons: they forget, they are busy, they don’t know the next step, or the step looks harder than it is. A good call to action deals with each of these."
    ]},
    {h:"Make it specific", body:[
      "*Exploring Public Speaking* says that the more concrete the action step, the better. The authors cite research by Daniel O’Keefe: people are more likely to act when they know how easy the action is to reach.",
      {table:[["Vague","Specific"],["“Support the library.”","“Come to the council meeting on Tuesday at 7, in Room 2, and say one sentence about why you use the library.”"],["“Think about volunteering.”","“Sign up for one Saturday shift on this sheet before you leave.”"],["“Save energy.”","“Tonight, set your heating one degree lower.”"]]},
      {key:"Specific means listeners know exactly what to do, where, and by when."}
    ]},
    {h:"Make it easy", body:[
      "Every extra step loses some people. We call these extra steps [[friction|friction]]: forms, passwords, trips, waiting, not knowing where to go.",
      "*Communication in Practice* describes an idea from Chip and Dan Heath’s book *Switch* (2010): besides reasons and feelings, change needs a clear path, meaning changes to the situation that make the right behavior a little easier. For a speaker, this often means bringing the action into the room.",
      {list:["**The sheet, the pen, the link:** pass around the sign-up sheet during the talk, not “online later”.","**One ask, not five.** A list of five possible actions gives people five reasons to do none.","**Do the hard part for them:** a pre-written email they only need to send; the form already half filled; the date already in a calendar invitation."]}
    ]},
    {h:"Help people plan", body:[
      "The psychologist Peter Gollwitzer described [[implementation-intention|implementation intentions]]: plans in the form “If (or when) situation X happens, then I will do Y.” They say when, where and how. In 2006, Gollwitzer and Paschal Sheeran combined 94 studies and found a medium-to-large effect on reaching goals.",
      "The flu study in the hook used the same idea. The reminder letter that asked for a date **and a time** worked best. As a speaker, you can ask listeners to make the plan before they leave:",
      {ex:"“Take out your phone now and put a reminder for Thursday at 6: ‘Text the code to the city alerts number.’ When the reminder comes, it takes thirty seconds.”\n“Before you leave, write on this card which Saturday you’ll come. When you get home, put it on your fridge.”", label:"Planning prompts"},
      "A plan turns “I should” into “On Thursday at 6, I will.”"
    ]},
    {h:"Worked example: Kenji’s cleanup", body:[
      "Kenji ends a short talk at a neighborhood meeting about a river cleanup.",
      {ex:"“So, yeah, if anyone’s interested, there might be a cleanup sometime soon. Check the website or something. Thanks!”", label:"Before"},
      {ex:"“So here’s what I’m asking. Come to the river cleanup on Saturday the 9th, from 9 to 11, at the footbridge. Gloves, bags and coffee are provided. All you need is boots. The sign-up sheet is going around now: just your first name and a phone number for the reminder. And before you leave, put it in your calendar: Saturday, 9 a.m., footbridge. If you can’t come, you can still help: tell one neighbor about it.”", label:"After"},
      "The second ending is specific: a date, a time and a place. It is easy: everything is provided, and the sheet is in the room. It includes a planning prompt (put it in your calendar now). And it offers a smaller option for people who can’t come."
    ]},
    {h:"Your turn 1: fix the calls to action", body:[
      {h:"Your turn 1"},
      "Each ending below is weak. In your notes, name the problem (vague, too hard, too many asks, no plan) and rewrite it. Invent reasonable details.",
      {ol:["“Please help the animal shelter in any way you can.”","“You can volunteer, donate, foster a dog, share our posts, write to the council, or join our committee.”","“If you want to join the choir, find our email address and send us a message with your voice type and experience.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Vague. “This month we need people to walk dogs. Choose one Saturday morning on this sheet, from 9 to 10. We’ll show you everything on your first day.”\n2. Too many asks. “I’m asking for one thing: foster a dog for two weeks this summer. Talk to me after the meeting, and I’ll tell you how it works.”\n3. Too hard. “Rehearsals are Thursdays at 7 in the school hall. No audition. Just come next Thursday. Put it in your phone now.”", label:"Models for Your turn 1"},
      "Each model has one clear ask, a time and a place, and removes at least one step that would stop people."
    ]},
    {h:"Ask for the right size", body:[
      "Lesson 3 showed that people move one step at a time. The same is true for action.",
      {table:[["Listeners are…","A fitting ask"],["Unsure or doubtful","A small first step: read the flyer, come to an information session, try it once"],["Supportive but inactive","A real action with a date: sign, attend, give"],["Already active","A bigger role: lead, organize, bring a friend"]]},
      "An honest small step is fine. A small step that is really a trap for a hidden, bigger request is not. Lesson 11 shows how that trick works, so that you can notice it.",
      {tip:"Offer a second, smaller option for people who can’t do the main one: “If you can’t come, share the date with one friend.” More people take part, and nobody feels shut out."}
    ]},
    {h:"Make “no” easy too", body:[
      "A call to action is still persuasion, not pressure (lesson 1). A few habits keep it honest:",
      {list:["**Real deadlines only.** “The bus leaves on Friday” is true. “Today only!” when it isn’t is false urgency.","**No public pressure.** Asking a room to raise hands for a donation makes people give from embarrassment. A sheet or a link lets people decide privately.","**Thank everyone,** including those who say no or say nothing."]},
      {ex:"“If you’d like to join, the sheet is by the door. If it’s not for you right now, no problem. Thanks for listening.”", label:"An easy way out"}
    ]},
    {h:"Your turn 2: add a plan", body:[
      {h:"Your turn 2"},
      "Write a call to action of three or four sentences for this situation. It must be specific, easy, and include a planning prompt that asks listeners to decide when they will act.",
      {ex:"A free health center runs blood pressure checks every Wednesday, 4 to 7 p.m., at the community center on Park Road. No appointment needed; it takes ten minutes. You are speaking to a group of adults at a community meeting.", label:"Your turn 2: the situation"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“Here’s my one ask. Get your blood pressure checked in the next two weeks. It’s free, every Wednesday from four to seven, at the community center on Park Road, and it takes ten minutes, with no appointment. Before you leave tonight, choose which Wednesday you’ll go, and put it in your phone or your calendar now. If you already know your numbers, bring someone who doesn’t.”", label:"Model for Your turn 2"},
      "Check yours: one ask; where and when; how easy it is; a planning prompt that asks for a choice now; and, if you can, a smaller option."
    ]},
    {h:"Your turn 3: a strong call to action", body:[
      {h:"Your turn 3"},
      "Read the card, then record only the call to action at the end of a talk.",
      {lab:"speak", task:"a1u10-l9-s1", t:"Your turn 3: emergency alerts", prompt:"In about 30 seconds, give the call to action at the end of a talk asking neighbors to sign up for the city’s emergency text alerts. Make one specific ask, show how easy it is, ask listeners to do it or plan it now, and make it easy to say no.", seconds:30, textLabel:"Your card", text:"**City emergency alerts (invented details)**\n\n- Free text messages from the city about floods, storms and water problems.\n\n- To sign up: text the word ALERT to 5-5-0-1-0. It takes about 30 seconds.\n\n- You can stop at any time by texting STOP.\n\n- You are speaking to about 30 neighbors at a building meeting.\n\n**Your task (about 30 seconds):** only the call to action.", rubric:["I made one specific ask","I said exactly how to do it: text ALERT to 55010","I showed how easy it is: about 30 seconds, free, stop any time","I asked listeners to do it or plan it now","I made it easy to say no","It took about 30 seconds"], model:"So here’s my one ask: sign up for the city’s free emergency alerts."},
      "Play it back. Could someone act on it without asking a question? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“So here’s my one ask: sign up for the city’s free emergency alerts. Text the word ALERT to five, five, zero, one, zero. It takes about thirty seconds, and you can stop any time by texting STOP. If you have your phone with you, let’s do it right now. I’ll wait. And if you’d rather not, that’s fine too.”", label:"Model answer (about 30 seconds)"},
      "The model gives one ask, says the number slowly, digit by digit, shows how easy it is, and invites people to act in the room, which removes the biggest friction of all: forgetting. It still leaves people free to say no."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“Please support this.”","What, where, by when"],["Five possible actions","One ask, plus a smaller option"],["“Find us online later.”","The sheet, the link or the number, now"],["No plan","Ask listeners to choose a time before they leave"],["Pressure in public","A private way to say yes, and an easy way to say no"]]}
    ]},
    {h:"Key words", body:[
      {terms:["friction","implementation-intention"]}
    ]}
   ],
   try:[
    {id:"a1u10-l9-x1", after:0, type:"mcq", q:"Fifty neighbors agreed at a meeting that the park needs cleaning. Three came to the cleanup. Which is the most likely reason, according to this lesson?", options:[
      {t:"They were lying when they agreed", why:"People often agree honestly and still don’t act."},
      {t:"They forgot, were busy, or didn’t know the next step", ok:true, why:"Ordinary reasons create the gap between agreeing and acting."},
      {t:"The talk was not persuasive enough to change their opinion", why:"They already agreed; the gap is in acting."},
      {t:"Cleanups never work", why:"The issue is how the action was asked for."}]},
    {id:"a1u10-l9-x2", after:1, type:"sort", q:"Is each call to action vague or specific?", buckets:["Vague","Specific"], items:[
      {t:"“Get involved!”", b:0, why:"Involved how? Where? When? It doesn’t say."},
      {t:"“Come to Room 4 at 6 p.m. on Monday.”", b:1, why:"It gives the place, the time and the day."},
      {t:"“Think about your health.”", b:0, why:"It asks for no action at all."},
      {t:"“Book your free eye test at the front desk before Friday.”", b:1, why:"It says what, where and by when."},
      {t:"“Help make our town better.”", b:0, why:"It gives no specific step."},
      {t:"“Reply ‘yes’ to my email by noon tomorrow.”", b:1, why:"It gives one clear step and a deadline."}]},
    {id:"a1u10-l9-x3", after:2, type:"mcq", q:"Isabel wants colleagues to sign a letter to management. Which plan has the least friction?", options:[
      {t:"Tell them the letter will be online somewhere next week", why:"They must find it, remember it and log in."},
      {t:"Pass the printed letter and a pen around the room during the meeting", ok:true, why:"The action happens in the room, in seconds."},
      {t:"Ask them to write their own letters at home", why:"It is a big task that most people will put off."},
      {t:"Ask them to email her first, and she will send them the letter to sign some time later", why:"It adds two extra steps and a wait."}]},
    {id:"a1u10-l9-x4", after:3, type:"mcq", q:"In Milkman and colleagues’ flu study, which letter worked best?", options:[
      {t:"A reminder only", why:"This was the comparison group: 33.1%."},
      {t:"A reminder that asked for a planned date", why:"It gave a smaller increase, too small to be sure of."},
      {t:"A reminder that asked for a date and a time", ok:true, why:"Its rate was about 4.2 percentage points higher than with the reminder only."},
      {t:"A reminder that warned of serious illness, with frightening photos of hospital patients", why:"This was not one of the letters in the study."}]},
    {id:"a1u10-l9-x5", after:3, type:"mcq", q:"Which sentence is an implementation intention?", options:[
      {t:"“I really should exercise more.”", why:"It is a goal, with no when, where or how."},
      {t:"“When I get off the bus on Monday, I’ll walk to the pool and swim for 20 minutes.”", ok:true, why:"It has the form “When situation X happens, I will do Y.”"},
      {t:"“Exercise is good for you.”", why:"It is a belief, not a plan."},
      {t:"“Maybe one day, when life is less busy and the weather is better, I’ll join a gym.”", why:"It names no specific situation or action."}]},
    {id:"a1u10-l9-x6", after:7, type:"mcq", q:"Ravi speaks to parents who are unsure about a new after-school coding club. What is the best-sized ask?", options:[
      {t:"“Sign your child up for the full year today.”", why:"It is a big step for people who are unsure."},
      {t:"“Come to a free trial session on Thursday with your child.”", ok:true, why:"It is a small, real first step that fits where they stand."},
      {t:"“Join the committee that runs the club.”", why:"That suits people who are already active."},
      {t:"“Pay the deposit now so your child gets a place, before all the places are gone for good.”", why:"It asks for a big commitment, and it may be false urgency."}]},
    {id:"a1u10-l9-x7", after:8, type:"mcq", q:"At the end of a fundraising talk, which ask respects the listeners’ freedom best?", options:[
      {t:"“Raise your hand if you’re going to give $50 tonight.”", why:"This is public pressure: people may give from embarrassment."},
      {t:"“The link is on the screen and on the cards. Give if you can, and thank you either way.”", ok:true, why:"It is private and easy, and saying no costs nothing."},
      {t:"“Everyone else at this table has already given.”", why:"It is pressure, and it may not be true."},
      {t:"“I’ll be standing at the door at the end, so I can see who gives and thank each of you personally.”", why:"Watching people creates pressure."}]},
    {id:"a1u10-l9-x8", after:10, type:"order", q:"Put the parts of this call to action in a sensible order.", items:[
      {t:"“Here’s my one ask: try the Tuesday walking group once this month.”", why:"The ask comes first and clearly."},
      {t:"“We meet at 6 p.m. at the park gate, and walk for 40 minutes.”", why:"Next, it says where and when."},
      {t:"“No sign-up needed, just comfortable shoes.”", why:"Then it shows how easy it is."},
      {t:"“Before you leave, choose which Tuesday, and put it in your phone.”", why:"Then a planning prompt asks listeners to choose a day."},
      {t:"“And if walking isn’t for you, thanks for listening.”", why:"An easy way to say no comes at the end."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"One specific ask", how:[
       "The next time you need people to do something (reply to a message, come to an event, sign a form), write one specific ask: what, where, by when.",
       "Remove one step of friction: send the link, bring the form, give the exact time.",
       "Add a planning prompt: ask them to choose a time now.",
       "Compare how many people act with what usually happens. Don’t write names or private details."],
      write:"My ask… The friction I removed… My planning prompt… How many people acted…"}],
    proof:"One real call to action that was specific, easy and included a planning prompt, and what happened."},
   read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.5 “Constructing a Persuasive Speech”", note:"The part on the action step: why concrete, easy-to-reach actions work better."},{book:"commprac", where:"Chapter 6 “Persuasion”, Section 6.3 “The Elephant-Rider-Path model”", note:"Reasons, feelings and the path: why making an action easier matters."}]
  },
  /* ===================== LESSON 10 · Shortcuts persuaders use ===================== */
  {id:"a1u10-l10", title:"Shortcuts persuaders use", minutes:65,
   hook:{q:"A hotel put different cards in its bathrooms, asking guests to reuse their towels. Which card led to the most reuse?", options:["“Help save the environment.”","“Most guests at this hotel reuse their towels.”","“Most guests who stayed in this room reused their towels.”","All three cards worked about the same"], answer:2,
     reveal:"**“Most guests who stayed in this room…”** In a study published in 2008, Noah Goldstein, Robert Cialdini and Vladas Griskevicius found that about 37% of guests reused towels with the standard environmental card, and about half did with the card about guests in the same room. People follow what others like them do, especially others in their own situation. This shortcut is called social proof. This lesson shows the shortcuts persuaders use most, so you can notice them and decide with your eyes open."},
   goals:[
     "Name Cialdini’s seven principles of influence and give an example of each",
     "Tell a real, relevant cue from a fake or irrelevant one",
     "Notice when you are most likely to decide by shortcut, and slow down",
     "Use the principles honestly in your own requests"
   ],
   learn:[
    {h:"Shortcuts we all use", body:[
      {lead:"Nobody has time to think carefully about every decision. So we use shortcuts: “Lots of people chose it, so it’s probably fine.”"},
      "The social psychologist Robert Cialdini described the most common shortcuts in his book *Influence*, first published in 1984. He named six principles; a new edition in 2021 added a seventh. Each principle usually leads to good decisions, which is why we rely on it. And each one can be triggered by a persuader who has no good reason on their side.",
      "Lesson 4 described the peripheral route: deciding by cues instead of arguments. These principles are the cues persuaders use most. *Communication in Practice* gives everyday examples: perfume ads that show attractive people living exciting lives but say almost nothing about the perfume, and yard signs that tell you what your neighbors think."
    ]},
    {h:"Four of the principles", body:[
      {table:[["Principle","The shortcut","Fake or pushy use"],["[[reciprocity-principle|Reciprocity]]","We feel we should give back what we receive","A “free gift” that makes you feel you owe a purchase"],["[[commitment-consistency|Commitment and consistency]]","We like to act in line with what we said or did before","“You said you care about your health, so you’ll sign today, right?”"],["[[social-proof|Social proof]]","We follow what people like us do","Fake reviews; “Everyone is buying it”"],["[[authority-principle|Authority]]","We follow credible experts","An actor in a white coat; a title from another field"]]},
      "Notice that each shortcut makes sense. Returning favors keeps relationships fair. Being consistent makes us reliable. Following others is often wise when we don’t know much. Experts usually know more. The problem starts when the cue is faked, or when it has nothing to do with this decision."
    ]},
    {h:"Three more principles", body:[
      {table:[["Principle","The shortcut","Fake or pushy use"],["[[liking-principle|Liking]]","We say yes to people we like","Flattery, or a friendly seller pushing a bad deal"],["[[scarcity-principle|Scarcity]]","We want things more when they are rare or running out","“Only 2 left!” when there are plenty; fake countdown clocks"],["[[unity-principle|Unity]]","We say yes to people who share an identity with us","“As a fellow parent, you’ll understand…” used to skip the facts"]]},
      "Unity is the newest: the 2021 edition of *Influence* added it as the seventh principle. It is about shared identity, the feeling of “one of us”, not only liking.",
      {key:"A shortcut is a reasonable guess. Persuaders can fake the clue the guess is based on."}
    ]},
    {h:"Social proof in the towel study", body:[
      "In the hook study, the researchers randomly placed different cards in the rooms of a hotel. The standard card asked guests to help the environment, and about 37% reused their towels. A card saying that most guests at the hotel reused their towels did better. A card saying that most guests who had stayed **in this room** reused theirs did best: about half of guests reused their towels. Later studies in other hotels had mixed results.",
      "The message was honest: it described what guests really did. That is social proof used well. The same shortcut can be faked: fake reviews, bought followers, invented crowds. As a listener, ask two questions: Is it true? And are these people really like me, in my situation?"
    ]},
    {h:"Worked example: the timeshare evening", body:[
      "Amara and her partner accept a free dinner at a hotel. After the meal, a salesperson presents vacation apartments. Here is part of the pitch, with the principle behind each line.",
      {table:[["What the salesperson says","Principle"],["“I hope you enjoyed the free dinner!”","Reciprocity"],["“You told me you love traveling with your kids, right? So this is perfect for you.”","Consistency"],["“Over 500 families signed up this year.”","Social proof"],["“Our travel expert, Dr. Lane, says this is the best value on the market.”","Authority"],["“You two are so much fun. I wish all my clients were like you.”","Liking"],["“This price is only for tonight.”","Scarcity"],["“We’re all parents here; we want the best for our families.”","Unity"]]},
      "Not one line says what the apartments cost over ten years, what the yearly fees are, or how hard it is to cancel. Every line is a cue. The arguments that a careful buyer needs are missing."
    ]},
    {h:"Your turn 1: name the principle", body:[
      {h:"Your turn 1"},
      "In your notes, name the main principle in each line: reciprocity, commitment and consistency, social proof, authority, liking, scarcity or unity.",
      {ol:["A supermarket gives you a free sample, and the staff member smiles and waits while you taste it.","An online store shows: “14 people are looking at this item right now.”","A petition volunteer asks, “Do you agree that clean air matters?”, and then, “Great, so you’ll sign?”","An ad for toothpaste shows a dentist recommending it.","A charity letter begins, “As a member of our town, you know we look after our own.”","A salesperson says, “I love your jacket! You clearly have great taste.”"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:["**Reciprocity:** a gift creates a small feeling that you owe something.","**Social proof** (and some scarcity): others want it, so it must be good, and it may run out.","**Commitment and consistency:** a small yes first, then a request in line with it.","**Authority:** an expert. Is it a real dentist, and is the claim specific?","**Unity:** “we look after our own”: a shared identity.","**Liking:** a compliment makes you like the seller."]},
      "Some of these are harmless. A free sample is a fair way to let you try something. The question is always whether the cue replaces the facts you need."
    ]},
    {h:"Real cue or fake cue?", body:[
      "For each principle, one question shows whether the cue deserves your trust:",
      {table:[["Principle","Ask yourself"],["Reciprocity","“Did I agree to a trade, or did they just give me something?”"],["Consistency","“Is this request really the same as what I said before?”"],["Social proof","“Is it true, and are these people like me?”"],["Authority","“Expert in what? Do they gain from my yes?”"],["Liking","“Would I say yes to this offer from someone I didn’t like?”"],["Scarcity","“Is it really running out? Would I want it if it weren’t?”"],["Unity","“Is being ‘one of us’ a reason to accept this?”"]]},
      "If a cue passes its question, it can be a fair part of your decision. If it fails, set it aside and look for the arguments."
    ]},
    {h:"When you are most open to shortcuts", body:[
      "Recall the elaboration likelihood model from lesson 4. People use the peripheral route when they are not motivated or not able to think hard about a message. That is when shortcuts work best.",
      {list:["**Tired, hungry or stressed:** late at night, after a long day, after a free dinner.","**Rushed:** a countdown clock, a seller who is “about to leave”.","**Distracted:** children around you, music, a crowded room.","**Not very interested:** a decision that feels small but has long-term costs, like a subscription."]},
      "The protection is to move back to the central route. Give yourself time and ask for the arguments: “What does it cost in total? How do I cancel? Can I see that in writing?” A good offer is still good tomorrow.",
      {tip:"Separate the person from the offer. You can like the seller, thank them for the dinner, and still say, “I don’t decide on the same day.”"}
    ]},
    {h:"Using the principles honestly", body:[
      "As a speaker, you can use every principle without crossing the line from lesson 1, as long as the cue is true and relevant:",
      {list:["**Social proof:** “Two other teams use this board, and both say it saved time.” (True, and similar people.)","**Authority:** “The city’s engineer checked the plan.” (A real expert in the right field.)","**Reciprocity:** help first, with no strings. Don’t give in order to create a debt.","**Consistency:** remind people of a value they really hold, then show honestly how your idea fits it.","**Scarcity:** say the real deadline or the real number of places. Never invent one."]}
    ]},
    {h:"Your turn 2: questions to ask", body:[
      {h:"Your turn 2"},
      "A salesperson at a gym says the four lines below. In your notes, name the principle in each line, then write the question you would ask yourself (or the salesperson) before you decide.",
      {ol:["“Here’s a free protein bar. Now, about our membership…”","“Our head trainer, who used to play professional football, designed every program.”","“This joining fee is waived, but only if you sign before you leave today.”","“Most people from your office already train here.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Reciprocity. “Did I agree to a trade for this bar? No. I can enjoy it and still compare prices.”\n2. Authority. “Is a football career the same as expertise in training people like me? Ask: what qualifications do the trainers have?”\n3. Scarcity, maybe false urgency. “Will the fee really come back tomorrow? Ask: can you write that offer down with a date?”\n4. Social proof. “Is it true? Ask a colleague. And even if it is, does this gym suit my schedule and budget?”", label:"Models for Your turn 2"},
      "Your questions can be different. A good question moves the decision from the cue to the facts: cost, fit, qualifications, the contract."
    ]},
    {h:"Your turn 3: talk a friend through it", body:[
      {h:"Your turn 3"},
      "A friend sends you a sales video and asks what you think. Read the card, then record a short, kind voice message.",
      {lab:"speak", task:"a1u10-l10-s1", t:"Your turn 3: a voice message to a friend", prompt:"In about 60 seconds, record a voice message to a friend who is about to pay for an online course. Name two principles of influence the sales video uses, say what your friend should check for each one, suggest one practical step before paying, and stay kind: don’t make your friend feel foolish.", seconds:60, textLabel:"Your card", text:"**Your friend’s message:** “Look at this course! I’m going to sign up tonight. What do you think?”\n\n**What the sales video says (an invented course):**\n\n- “Join 10,000 happy students!”\n\n- “I’m a millionaire, and I’ll teach you my exact system.”\n\n- “The price goes from $49 to $499 at midnight.”\n\n- “Watch my free 3-hour training first, as my gift to you.”\n\n**What the video doesn’t say:** what the course contains week by week, who the students are, or how to get a refund.\n\n**Your task (about 60 seconds):** a kind voice message to your friend.", rubric:["I named two principles the video uses","For each one, I said what my friend should check","I suggested one practical step before paying","I stayed kind and didn’t make my friend feel foolish","It took about 60 seconds"], model:"Hi! Thanks for sending this. It looks exciting, and I can see why you like it."},
      "Play it back. Would your friend feel helped or judged? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Hi! Thanks for sending this. It looks exciting, and I can see why you like it. Two things I noticed, though. First, the ‘ten thousand happy students’. That’s social proof, but we can’t check it. Are there reviews somewhere else, from people like you? Second, the price going up to four hundred and ninety-nine dollars at midnight. That’s scarcity, and it’s there to rush you. Ask yourself: if there were no deadline, would you still want it? And the video doesn’t say what’s in the course or how refunds work. So my suggestion: sleep on it, and look for the refund policy in writing. If it’s still good tomorrow, go for it!”", label:"Model answer (about 60 seconds)"},
      "The model starts warmly, names two principles in plain words, gives a question for each, and suggests a practical step: wait one night and find the refund policy. It leaves the decision with the friend."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking “I’m too smart to be persuaded by cues”","Everyone uses shortcuts, especially when tired or rushed"],["Treating every cue as a trick","Ask if it is true and relevant"],["Deciding while rushed, after a gift","“I don’t decide on the same day.”"],["Thinking that liking the seller means liking the offer","Separate the person from the offer"],["Using an invented cue in your own talk","Real numbers, real experts, real deadlines"]]}
    ]},
    {h:"Key words", body:[
      {terms:["reciprocity-principle","commitment-consistency","social-proof","authority-principle","liking-principle","scarcity-principle","unity-principle"]}
    ]}
   ],
   try:[
    {id:"a1u10-l10-x1", after:0, type:"mcq", q:"Why do Cialdini’s shortcuts work on people?", options:[
      {t:"Because most people are not very intelligent", why:"Shortcuts work on everyone, including experts."},
      {t:"Because in everyday life they usually work well", ok:true, why:"We rely on them because they normally work, which is what persuaders exploit."},
      {t:"Because they are always based on strong evidence", why:"The cue can be faked, so the evidence may be missing."},
      {t:"Because the law requires sellers to use them", why:"No law requires them."}]},
    {id:"a1u10-l10-x2", after:2, type:"match", q:"Match each line with the principle it uses.", pairs:[
      ["“Here’s a free tote bag. Now, have you heard about our magazine?”","Reciprocity","A gift comes first, then a request."],
      ["“9 out of 10 of your neighbors recycle.”","Social proof","It tells you what similar people do."],
      ["“Recommended by the national association of pediatricians.”","Authority","It names a credible group of experts."],
      ["“Last day of the sale!”","Scarcity","Time is running out."],
      ["“You signed our petition last month. Would you volunteer for an hour?”","Commitment and consistency","The request fits an earlier action."],
      ["“As fellow nurses, we stand together.”","Unity","It appeals to a shared identity."]]},
    {id:"a1u10-l10-x3", after:3, type:"mcq", q:"In the hotel towel study, which card led to the most towel reuse?", options:[
      {t:"The standard card about helping the environment", why:"About 37% reused their towels with this card, the lowest of the three."},
      {t:"The card about most guests at the hotel", why:"It did better than the standard card, but not the best."},
      {t:"The card about guests who had stayed in the same room", ok:true, why:"About half reused their towels: social proof from people in the same situation."},
      {t:"All the cards had the same effect, because guests did not read them", why:"The cards made a measurable difference."}]},
    {id:"a1u10-l10-x4", after:7, type:"mcq", q:"An ad shows a smiling actor in a white coat saying, “Doctors recommend Brightsmile.” Which question best tests the authority cue?", options:[
      {t:"“Is the actor attractive?”", why:"That is about liking, and it doesn’t test the claim."},
      {t:"“Which doctors, how many, and based on what evidence?”", ok:true, why:"It checks whether a real expert claim is behind the costume."},
      {t:"“Is the ad long enough?”", why:"Length doesn’t test authority."},
      {t:"“Do I like the color of the toothpaste box and the music in the ad?”", why:"That has nothing to do with the authority claim."}]},
    {id:"a1u10-l10-x5", after:7, type:"mcq", q:"A seller says, “Only three left at this price!” What is the most useful question to ask yourself?", options:[
      {t:"“Would I want it if there were plenty left?”", ok:true, why:"It separates the product’s value from the pressure of scarcity."},
      {t:"“How fast can I pay?”", why:"That is exactly the reaction the cue is designed to cause."},
      {t:"“Does the seller like me?”", why:"That is a different principle."},
      {t:"“How many have already been sold today to other people in this store?”", why:"That is social proof, and it doesn’t test whether the scarcity is real."}]},
    {id:"a1u10-l10-x6", after:8, type:"mcq", q:"When is Sione most likely to decide by shortcut instead of by arguments?", options:[
      {t:"On a quiet morning, comparing two written offers", why:"That is when people use the central route."},
      {t:"Late at night, tired, with a countdown clock on the screen", ok:true, why:"Low ability (tired) and pressure (rushed) push people to the peripheral route."},
      {t:"When he has a whole week to decide and can ask friends for advice", why:"Time and advice help careful thinking."},
      {t:"When the topic matters a lot to him", why:"High motivation tends to lead to the central route."}]},
    {id:"a1u10-l10-x7", after:9, type:"mcq", q:"Which line uses social proof honestly in Comfort’s talk to her team?", options:[
      {t:"“Everyone in the industry uses this software.”", why:"It is vague, and probably not true."},
      {t:"“Both teams on our floor switched in spring; both say reports take half the time.”", ok:true, why:"It is true and specific, and it comes from people in a similar situation."},
      {t:"“Thousands of happy users can’t be wrong.”", why:"It is an unchecked number and a slogan."},
      {t:"“You’ll look very old-fashioned to the rest of the company if you don’t switch to it soon.”", why:"It is pressure, not social proof."}]},
    {id:"a1u10-l10-x8", after:13, type:"spot", q:"Tap the parts of this phone call that use a shortcut instead of giving you facts.", ask:"a shortcut, not a fact", parts:[
      {t:"“Hi! I’m calling because you’re one of our most valued customers.", flag:true, why:"This is flattery, which uses liking."},
      " ",{t:"Your current plan costs $45 a month.", flag:false, why:"This is a fact you can check."},
      " ",{t:"Thousands of customers have already upgraded.", flag:true, why:"This is social proof with no source."},
      " ",{t:"The new plan costs $55 and adds 20 GB of data.", flag:false, why:"These are facts you can compare."},
      " ",{t:"But this offer ends when we hang up.”", flag:true, why:"This uses scarcity to rush you."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Spot the principles", how:[
       "Over a few days, notice persuasion around you: ads, stores, apps, emails, sales calls.",
       "Find at least three of the seven principles.",
       "For each one, ask its question: is the cue true and relevant?"],
      write:"Where I saw it… Principle… True and relevant? …"},
     {t:"One slow decision", how:[
       "The next time someone wants a quick yes from you (a subscription, an upgrade, a purchase), say, “I don’t decide on the same day.”",
       "The next day, look only at the facts: total cost, how to cancel, what you really need.",
       "Notice whether your answer changed."]}],
    proof:"Three principles you noticed in real life, checked with their questions, and one decision you slowed down."},
   read:[{book:"commprac", where:"Chapter 6 “Persuasion”, Section 6.5 “Dual Processing Models”", note:"Peripheral cues in ads, and the box “How to sell your old car”, with sales techniques to watch for."}]
  },
  /* ===================== LESSON 11 · Pressure tactics and how to answer them ===================== */
  {id:"a1u10-l11", title:"Pressure tactics and how to answer them", minutes:65,
   hook:{q:"In a 1966 study, researchers asked homeowners to put a large, ugly “Drive Carefully” sign on their front lawn. Among people who had been asked two weeks earlier to display a small “Be a safe driver” sign, how many said yes?", options:["About 17%","About 45%","About 76%","About 95%"], answer:2,
     reveal:"**About 76%.** Jonathan Freedman and Scott Fraser found that only about 17% of homeowners who were asked directly agreed to the big sign. Among those who had been asked to put up the small sign first, about 76% agreed. A small first request made the big yes much easier. This is called the foot-in-the-door technique. This lesson shows the tactics that turn shortcuts into pressure, and what you can say when someone uses them on you."},
   goals:[
     "Recognize foot-in-the-door, anchoring, low-balling, false urgency, loaded language and dark patterns",
     "Analyze persuasive messages from both sides of an issue with the same questions",
     "Explain what research says about learning manipulation techniques in advance",
     "Use a calm routine and set phrases to slow down a pressured decision"
   ],
   learn:[
    {h:"Tactics built on shortcuts", body:[
      {lead:"Lesson 10 showed the shortcuts. A tactic is a planned sequence that uses them to get a yes before you have thought it through."},
      "Some tactics are harmless and common. Others cross the line from lesson 1: they trick, they pressure, or they skip your judgment. *Communication in Practice* has a short list of sales techniques for selling a used car, and warns that some of them are close to manipulation. This lesson covers five tactics that you will meet in stores, on the phone, online and in political messages, and the tricks that some websites and apps build into their design.",
      "The aim is not to suspect everyone. It is to notice the pattern, so that you decide on the facts."
    ]},
    {h:"Foot in the door", body:[
      "In the [[foot-in-the-door|foot-in-the-door]] technique, a small request comes first, and a bigger one follows. Freedman and Fraser’s 1966 study in the hook showed how strong this can be.",
      {table:[["Homeowners who…","Agreed to the big sign"],["Were asked directly","About 17%"],["Had been asked two weeks earlier to put up a small safe-driving sign","About 76%"]]},
      "It works through commitment and consistency (lesson 10): once you have said yes, you see yourself as someone who supports the cause.",
      {ex:"“Can you answer three quick questions about your energy bill?” … “Great. Since you care about saving money, can I book an engineer to visit your home on Thursday?”", label:"Foot in the door on the phone"},
      {tip:"Judge each request on its own. Saying yes to a small thing doesn’t mean you owe a yes to a big one: “I was happy to answer the questions. I don’t want a visit.”"}
    ]},
    {h:"Anchors, low prices and add-ons", body:[
      "The first number you hear pulls your judgment toward it. This is the [[anchoring-effect|anchoring effect]]. In a famous experiment by Amos Tversky and Daniel Kahneman (1974), people first saw a number from a wheel of fortune, then estimated the percentage of African countries in the United Nations. People who saw 10 guessed about 25%; people who saw 65 guessed about 45%. A random number changed their answers.",
      "Sellers use anchors on purpose:",
      {list:["**A high first price:** “Was $400, now $199!” The $400 makes $199 feel cheap, even if nobody ever paid $400.","**High-balling:** *Communication in Practice* describes asking a very high price, then “kindly” coming down.","**Low-balling:** the same book describes the opposite: a low price to get you interested, then fees added once you have decided. Concert tickets with “service fees” are an everyday example."]},
      {tip:"Decide your own number before you see theirs. Then ask: “What is the total, with every fee?”"}
    ]},
    {h:"False urgency and loaded words", body:[
      "[[false-urgency|False urgency]] invents a reason to decide now: a countdown that restarts, “My manager only approves this today”, “Someone else is interested”. *Communication in Practice* also describes “good cop, bad cop” selling: a friendly seller who seems to fight a strict manager for you. Real deadlines exist, and they can be shown in writing.",
      "[[loaded-language|Loaded language]] uses words with strong feelings attached, so that you react before you think. Compare:",
      {table:[["Loaded","Neutral"],["“A shameful waste of taxpayers’ money”","“The project costs $2 million”"],["“Heroes who keep our streets safe”","“The city’s police officers”"],["“A reckless scheme”","“The plan”"]]},
      "Loaded words are common in ads and in political messages from every side. They aren’t lies, but they replace a fact with a feeling. When you notice one, translate it into neutral words, then judge the facts."
    ]},
    {h:"Tricks built into a design", body:[
      "Some pressure doesn’t come from a person at all. It is built into a website, an app or a form. A design that tricks or pushes you into a choice you wouldn’t otherwise make is called a [[dark-pattern|dark pattern]]. Three common examples:",
      {list:["**A pre-checked box:** “Yes, send me offers from partners” is already checked, so you get the offers unless you notice the box and uncheck it.","**A hidden exit:** “Cancel subscription” is small gray text at the bottom of the page, while “Stay” is a big, bright button.","**A guilt button:** the way to say no reads “No thanks, I don’t like saving money.”"]},
      "The answer is the same as with a pushy seller: slow down, read every box before you click, and look for the choice the design is hiding."
    ]},
    {h:"Worked example: two flyers", body:[
      "An invented town will vote on Measure 4: a library expansion paid for by a property tax increase. The town’s official information says it would add about $38 a year to the average home’s tax bill for ten years. Reasonable people disagree about it: supporters value the new reading rooms and children’s space; opponents worry about costs for people on fixed incomes, and about whether the town can afford it. We use it only as practice.",
      {ex:"“Every child who can’t read is a child we failed. Don’t let a greedy few vote against our children’s future. Only a heartless neighbor would say no!”", label:"A flyer for Measure 4"},
      {ex:"“Your money, their vanity project! City Hall wants another blank check, and they’ll be back for more next year. Wake up before it’s too late!”", label:"A flyer against Measure 4"},
      "Both flyers use the same kinds of tactics: loaded words (“greedy”, “heartless”, “vanity project”, “blank check”), guilt or fear, and claims with no evidence (“they’ll be back for more next year”). Neither one mentions the $38 a year, or what the expansion would include. A fair listener asks the same questions of both."
    ]},
    {h:"Your turn 1: name the tactic", body:[
      {h:"Your turn 1"},
      "In your notes, name the main tactic in each situation: **foot in the door**, **anchoring**, **low-balling**, **false urgency**, **loaded language** or a **[[dark-pattern|dark pattern]]**.",
      {ol:["A sofa is labeled “Was $2,000. Now $899.” The store never sold it for $2,000.","A website shows a flight for $89. At the last step, a $35 seat fee and a $40 bag fee appear.","A volunteer asks you to sign a petition, then asks for a monthly donation “since you agree with us”.","A campaign email calls a proposed road “a monstrous highway that will destroy our town”.","A box that says “Yes, send me offers from partners” is already checked when you buy a ticket.","A salesperson says, “This price is only good until I leave the store in ten minutes.”"]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:["**Anchoring:** the invented “was” price makes $899 feel cheap.","**Low-balling:** a low price first, the fees after you have decided.","**Foot in the door:** a small yes, then a bigger request that uses it.","**Loaded language:** “monstrous” and “destroy” replace facts with feelings.","**A dark pattern:** a pre-checked box counts on you not noticing.","**False urgency:** a deadline that exists only to rush you."]},
      "Some situations use more than one tactic. Naming even one is enough to slow down and look at the facts."
    ]},
    {h:"Learning the tricks first", body:[
      "Lesson 8 described inoculation theory: a weak dose of an argument, with an answer, builds resistance. Researchers have used the same idea against manipulation. They call it [[prebunking]]: teaching people a technique before they meet it.",
      "In a 2022 study in *Science Advances*, Jon Roozenbeek, Sander van der Linden and colleagues made five short, light-hearted videos. Each one explained one technique: emotionally manipulative language, incoherence, false choices between two options, scapegoating, and attacking the person instead of the argument. In six experiments with about 6,400 people, viewers got better at spotting these techniques. The team then ran two of the videos as ads on YouTube, with about 22,600 people answering a test question within a day of seeing one. Recognition went up by about 5% compared with people who didn’t see a video.",
      "The effect was small. The researchers tested recognition and what people said they would share, not what they really did, and they could not measure how long the effect lasted. Still, it supports the idea behind this lesson: knowing the names of the tricks helps you notice them."
    ]},
    {h:"A routine for pressure", body:[
      "When you notice pressure, a routine you have practiced is easier to use than a decision made in the moment:",
      {ol:["**Notice.** Hurry, a gift before a request, a small yes before a big one, a feeling that doesn’t fit (lesson 1).","**Buy time** with a set phrase. You don’t need a reason.","**Check the facts:** the total cost, the contract, how to cancel, an independent source.","**Talk to someone you trust,** away from the seller.","**Decide by your own rule,** not theirs."]},
      {table:[["Situation","A phrase that works"],["Any pressure to decide now","“I don’t decide on the same day.”"],["A spoken offer","“Can you send that in writing?”"],["A price","“What’s the total, with every fee?”"],["A friendly but pushy seller","“Thanks, I’ve enjoyed talking. The answer is no.”"],["A caller who says they’re from your bank","“I’ll call back on the number on my card.”"]]},
      {warn:"Never give personal details, passwords or payment information to someone who contacted you and is pushing you to act fast. Hang up and contact the organization yourself, using a number or website you already know. If you think you have already given details to a scammer, call your bank at once on the number on your card."}
    ]},
    {h:"Your turn 2: your own phrases", body:[
      {h:"Your turn 2"},
      "Write one short phrase you could really say in each situation. Use your own words, so that they feel natural to you.",
      {ol:["A seller at your door: “I can only give you this discount if you sign right now.”","A relative: “You agreed to help with the party, so you’ll lend me $500 for it, right?”","An online form where the “Cancel subscription” button is hidden and the “Stay” button is big and bright."]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. “I don’t sign anything on the doorstep. Leave me a written quote, and I’ll call you if I’m interested.”\n2. “I’m happy to help with the party. Lending money is a separate question, and my answer is no.”\n3. (To yourself) “The design wants me to click ‘Stay’. I’m looking for ‘Cancel’.” Search the help pages for “cancel”, or contact customer service and ask for written confirmation.", label:"Models for Your turn 2"},
      "Phrase 2 separates the two requests, the answer to foot in the door. Phrase 3 is a sentence you say to yourself: naming the trick is often enough to resist it."
    ]},
    {h:"Your turn 3: hold your ground", body:[
      {h:"Your turn 3"},
      "Role-play. Read the caller’s lines on the card, then record **your side only**, as if you were answering each line in turn.",
      {lab:"speak", task:"a1u10-l11-s1", t:"Your turn 3: the pushy phone call", prompt:"In about 45 seconds, record your side of a phone call with a pushy salesperson. Stay calm and polite, buy time without giving a reason, ask for the total and the terms in writing, refuse to give any personal details, and end the call clearly.", seconds:45, textLabel:"Your card", text:"**The caller (an invented internet company):**\n\n1. “Congratulations! You’ve been selected for our premium internet package. It’s just $19.99 a month!”\n\n2. “I just need your date of birth and bank details to lock in this price.”\n\n3. “This offer ends when we hang up. My manager won’t approve it again.”\n\n4. “Don’t you want faster internet for your family?”\n\n**Your side:** answer each line, briefly. Stay calm and polite. Don’t give any personal details. End the call.\n\n**Your task (about 45 seconds):** your side only, with a short pause after each of your answers, where the caller would speak.", rubric:["I stayed calm and polite","I bought time without needing to give a reason","I asked for the total cost and the terms in writing","I refused to give any personal or bank details","I ended the call clearly","It took about 45 seconds"], model:"Thanks for calling."},
      "Play it back. Did you sound calm? Did you give any details by accident? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. “Thanks for calling. Before anything else, what is the total cost per month after the first year, with every fee?”\n2. “I don’t give personal or bank details on a call I didn’t make. Please send the offer and the full terms in writing.”\n3. “That’s fine. I don’t decide on the same day, so if the offer ends, it ends.”\n4. “I’ll compare it with my current plan when I have it in writing. Thank you. Goodbye.”", label:"Model answer (about 45 seconds, with pauses for the caller)"},
      "The model never argues and never explains. It asks for the facts (the total, the terms), refuses details, answers the false urgency calmly, and ends the call. The emotional question about the family gets a factual answer."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Feeling you must explain your “no”","“No, thank you” is a full answer"],["Comparing with their “was” price","Compare with your own budget and other offers"],["Judging the second request by the first","Judge each request on its own"],["Checking only one side’s flyer for tricks","Ask the same questions of every side"],["Giving details to a caller who is rushing you","Hang up; call back on a number you know"]]}
    ]},
    {h:"Key words", body:[
      {terms:["foot-in-the-door","anchoring-effect","false-urgency","loaded-language","dark-pattern"]}
    ]}
   ],
   try:[
    {id:"a1u10-l11-x1", after:1, type:"mcq", q:"Why does the foot-in-the-door technique work, according to the lesson?", options:[
      {t:"People forget the first request", why:"The first request is remembered; that is why it works."},
      {t:"After a small yes, people see themselves as supporters and want to stay consistent", ok:true, why:"This is commitment and consistency (lesson 10)."},
      {t:"The second request is always cheaper", why:"The second request is bigger."},
      {t:"People feel sorry for the person asking, especially if it is the same person both times", why:"In Freedman and Fraser’s study, a different person made the second request."}]},
    {id:"a1u10-l11-x2", after:2, type:"mcq", q:"In Tversky and Kahneman’s wheel-of-fortune experiment, what did the number on the wheel change?", options:[
      {t:"Nothing, because people knew it was random", why:"It changed their estimates, even though it was random."},
      {t:"Their estimates: higher numbers led to higher guesses", ok:true, why:"People guessed about 25% after a 10, and about 45% after a 65."},
      {t:"Only the estimates of people who were bad at math", why:"The study didn’t find this."},
      {t:"How long people took to answer the question", why:"The finding was about the size of the estimates."}]},
    {id:"a1u10-l11-x3", after:2, type:"mcq", q:"Svetlana books a hotel room advertised at $79 a night. At checkout, a $25 “resort fee” and a $10 “service charge” appear. Which tactic is this?", options:[
      {t:"Foot in the door", why:"There was no small request followed by a bigger one."},
      {t:"Low-balling", ok:true, why:"A low price gets her to decide, and the fees appear once she has."},
      {t:"Social proof", why:"Nothing here is about what other people do."},
      {t:"Loaded language, because the word “resort” makes the fee sound more attractive than it is", why:"The tactic is the timing of the fees, not the word."}]},
    {id:"a1u10-l11-x4", after:3, type:"sort", q:"Is each description loaded or neutral?", buckets:["Loaded","Neutral"], items:[
      {t:"“A job-killing regulation”", b:0, why:"“Job-killing” is a strong judgment without evidence."},
      {t:"“A rule that limits night deliveries”", b:1, why:"It says what the rule does."},
      {t:"“A gift to greedy developers”", b:0, why:"“Gift” and “greedy” carry judgment."},
      {t:"“A plan to build 200 apartments”", b:1, why:"It is a factual description."},
      {t:"“Common-sense reform that every decent person supports”", b:0, why:"It implies that anyone who disagrees isn’t decent."},
      {t:"“A change to the school start time, from 8:00 to 8:45”", b:1, why:"It is specific and neutral."}]},
    {id:"a1u10-l11-x9", after:4, type:"mcq", q:"Tomás tries to leave a shopping app’s mailing list. The page shows a large green “Keep my benefits” button. Below it, in small gray text: “No thanks, I don’t care about deals.” What is this?", options:[
      {t:"A dark pattern", ok:true, why:"The design hides the way out and adds guilt to it."},
      {t:"Anchoring, because the big green button is the first thing he sees on the page", why:"Anchoring is about a first number pulling your judgment."},
      {t:"Low-balling, because the deals look cheap at first and cost more later on", why:"Nothing here adds a cost after a decision."},
      {t:"Fair persuasion, because both choices are still there on the page", why:"Both are there, but the design hides one and shames him for choosing it."}]},
    {id:"a1u10-l11-x5", after:5, type:"mcq", q:"After reading the two Measure 4 flyers, what is the fairest conclusion?", options:[
      {t:"The flyer against the measure is manipulative, and the one for it is fine", why:"Both use loaded words and claims without evidence."},
      {t:"Both use pressure tactics; check the facts for both sides", ok:true, why:"The same questions apply to every side."},
      {t:"The measure must be bad, because its supporters use guilt", why:"A weak flyer doesn’t make the measure itself good or bad."},
      {t:"Flyers are never worth reading", why:"Some flyers give useful facts. These two don’t."}]},
    {id:"a1u10-l11-x6", after:9, type:"mcq", q:"What did Roozenbeek, van der Linden and colleagues find when they showed short prebunking videos as YouTube ads?", options:[
      {t:"Viewers became completely immune to manipulation", why:"The effect was small, about 5% better recognition."},
      {t:"Viewers spotted the techniques somewhat better", ok:true, why:"Compared with people who didn’t see a video, recognition improved a little: a small but measurable effect."},
      {t:"The videos made viewers trust all news less", why:"The study measured recognition of techniques, not general trust."},
      {t:"Nothing changed", why:"Recognition improved, by about 5%."}]},
    {id:"a1u10-l11-x7", after:9, type:"order", q:"Put the steps of the pressure routine in order.", items:[
      {t:"Notice the pressure", why:"You can’t respond to what you don’t see."},
      {t:"Buy time with a set phrase", why:"Time moves you back to careful thinking."},
      {t:"Check the facts", why:"Check the total cost, the contract and an independent source."},
      {t:"Talk to someone you trust", why:"Do this away from the seller."},
      {t:"Decide by your own rule", why:"The last step is yours."}]},
    {id:"a1u10-l11-x8", after:13, type:"mcq", q:"Mr. Haddad gets a call: “This is your bank’s fraud team. Your account is at risk. Tell me your card number now so we can protect it.” What should he do?", options:[
      {t:"Give the number quickly, because the account is at risk", why:"Urgency and a request for details are both warning signs."},
      {t:"Ask the caller to prove who they are by telling him his address", why:"A scammer may already have his address; it proves nothing."},
      {t:"Hang up and call the number on the back of his card", ok:true, why:"He contacts the bank through a number he already knows."},
      {t:"Give only half of the card number to be safe, and the rest later if they can prove who they are", why:"Any part of the number helps a scammer."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Two sides, same questions", how:[
       "Find two messages on opposite sides of the same issue: a local decision, a product comparison, a public debate.",
       "For each one, list any loaded words, claims without evidence and pressure tactics.",
       "Translate one loaded phrase from each into neutral words.",
       "Notice: did you judge your own side’s message as strictly as the other one?"],
      write:"The issue… Message A: tactics I found… Message B: tactics I found… One loaded phrase from each, in neutral words…"},
     {t:"Practice your phrases", how:[
       "Choose two phrases from this lesson, or your own, and say them out loud a few times.",
       "The next time you feel pressure to decide quickly, use one."]}],
    proof:"Two messages from opposite sides checked with the same questions, and two pressure phrases you have practiced aloud."},
   read:[{book:"commprac", where:"Chapter 3 “Ethics”, Section 3.4 “Your Responsibility to Be Skeptical”", note:"Why listeners share responsibility for checking what they hear."},{book:"commprac", where:"Chapter 3 “Ethics”, Section 3.8 “Context #3: Advertising”", note:"Ethical questions about persuasion in advertising."}]
  },
  /* ===================== LESSON 12 · Practice: a 5-minute persuasive talk ===================== */
  {id:"a1u10-l12", title:"Practice: a 5-minute persuasive talk", minutes:85,
   hook:{q:"You will give a 5-minute talk that asks people to act, using Monroe’s motivated sequence. Which steps should get most of the time?", options:["Attention and action","Need and satisfaction","Visualization","All five steps should get exactly one minute each"], answer:1,
     reveal:"**Need and satisfaction.** The problem and the solution carry the reasons and the evidence, so they need the most time. The opening, the picture of the future and the request can be short, if they are sharp. In this lesson you plan a 5-minute persuasive talk on one card, record it, review it for honesty as well as strength, and then repeat your starting recording from lesson 1."},
   goals:[
     "Plan a 5-minute persuasive talk on one card, using the tools from this unit",
     "Record the talk with evidence, an answered objection and a specific call to action",
     "Review your talk for strength and for honesty",
     "Repeat your starting recording and compare the two takes"
   ],
   learn:[
    {h:"Putting it together", body:[
      {lead:"Each lesson gave you one tool. A persuasive talk uses most of them."},
      {table:[["Part of the talk","Tools from this unit"],["Before","The four questions (lesson 1); where listeners stand and a realistic goal (lesson 3)"],["Attention","Ethos: why they can trust you (lesson 2); a reason to care"],["Need","Claim, reasons, evidence (lesson 4); one person, one number (lesson 6)"],["Satisfaction","The solution and why it works (lesson 5); the main objection, answered (lesson 8)"],["Visualization","A realistic picture; one rhetorical device (lesson 7)"],["Action","Specific, easy, with a planning prompt (lesson 9)"]]},
      "Unit 8 (“Planning what you say”) covered the frame of any talk: purpose, openings, signposts and closings. Use it. This lesson fills that frame with persuasion."
    ]},
    {h:"Choose a topic and a goal", body:[
      "Choose something you really want people to do, for a group you can picture:",
      {list:["**From your life:** a change at work, a project in your neighborhood, a habit you want friends or family to try.","**The Fifth Street garden:** a community garden on an empty lot. All the facts you need are on the card in Your turn 2."]},
      "*Exploring Public Speaking* warns that some topics are too divisive or too big for a short talk. A specific, local proposition works better than a national debate. If your topic is political, state the other side fairly, as in lessons 3 and 11, and ask for a step that a doubtful listener could accept.",
      {warn:"Use only facts you can check. Don’t use private details about real people, and don’t share anything confidential from your work."}
    ]},
    {h:"The planning card", body:[
      "Plan the whole talk on one card or one page, in key words.",
      {ex:"Listeners: who, where they stand (−3 to +3), and why\nGoal: create, reinforce or change; the step I’m asking for\nProposition: one specific, reasonable sentence\nAttention: why they can trust me + why it matters to them\nNeed: reason + evidence; one person + one number\nSatisfaction: the plan; why it fixes the cause\nObjection: name it, grant, answer with evidence, link back\nVisualization: a realistic picture\nAction: what, where, by when + a planning prompt\nOne device line: list of three or contrast\nCheck: true and complete? would it work if they knew? free to say no? reasons they can judge?", label:"The planning card"},
      "Five minutes is about 650 to 750 words at a comfortable pace. If your card has more than two reasons in the need step, cut one."
    ]},
    {h:"A model planning card", body:[
      "Here is a card for the community garden topic. You can use it, change it, or make your own.",
      {ex:"Listeners: town council meeting, open to residents. Mixed: some for, many unsure (0), a few against (−1: cost, mess).\nGoal: create support among the unsure; ask for a two-year trial, not forever.\nProposition: “The town should turn the empty Fifth Street lot into a community garden for a two-year trial.”\nAttention: I’ve had a plot at the Riverside garden for 4 years; 45 people on its waiting list.\nNeed: lot empty 6 years, $3,000 a year to mow and clear trash; Mrs. Alvarez (permission given), 82, waits for a plot.", label:"Model planning card, part 1: listeners to need"}
    ]},
    {h:"A model planning card: plan to check", body:[
      {ex:"Satisfaction: 40 plots; $8,000 setup; $30 plot fee pays for water; the school gets 2 plots.\nObjection: “Rats and mess.” True risk. Sealed compost bins; rules signed by every gardener; Riverside: 12 years, no complaints on record.\nVisualization: Saturday morning, kids from the school planting beans.\nAction: speak at the meeting on the 21st, or sign the letter at the library desk by the 18th. Put it in your phone now.\nDevice: “Not an empty lot. A shared garden.”\nCheck: all facts from the town and the Riverside garden; other side stated fairly.", label:"Model planning card, part 2: satisfaction to check"}
    ]},
    {h:"Your turn 1: your planning card", body:[
      {h:"Your turn 1"},
      "Write your own planning card, for your topic or for the Fifth Street garden (the facts are on the card in Your turn 2). Use key words. Then say the talk once to yourself, softly, without recording, and check the time. Cut if you go over five and a half minutes.",
      "A checklist for your card is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Check your card against this list.**",
      {list:["You know where most listeners stand, and your goal is one step from there.","Your proposition is specific, reasonable and positive.","The need has evidence: one person and one number, with a source.","The satisfaction shows how the plan fixes the cause.","You answer the strongest objection in four steps.","The visualization is realistic.","The action is specific and easy, with a planning prompt.","Your card passes the four questions from lesson 1."]},
      "If a line is missing, add it now. If the trial run was much longer than five minutes, shorten the attention and visualization steps first. If it was under four and a half minutes, add to the need and satisfaction steps: one more fact from the card, a sentence on what the number means, or a little more of the story."
    ]},
    {h:"Your turn 2: record the talk", body:[
      {h:"Your turn 2"},
      "Record the talk once, from your card. The garden facts are above the Record button. Speak to imagined listeners: after a question, pause as if they answer.",
      {lab:"speak", task:"a1u10-l12-s1", t:"Your turn 2: a 5-minute persuasive talk", prompt:"Give your persuasive talk, about 5 minutes, from your planning card: your own topic or the Fifth Street garden. Use Monroe’s five steps, support the need with evidence, answer the main objection in four steps, and end with a specific, easy call to action.", seconds:300, textLabel:"Your card", text:"**Option: the Fifth Street garden (invented town)**\n\n- The lot on Fifth Street belongs to the town and has been empty for 6 years. The town spends about $3,000 a year to mow it and clear trash.\n\n- The proposal: a community garden with 40 plots, for a two-year trial.\n\n- Setup cost: $8,000 for soil, a fence and a water tap. Each gardener pays $30 a year, which covers the water.\n\n- The Riverside community garden, across town, has run for 12 years. It has 45 people on its waiting list.\n\n- The elementary school next to the lot has asked for 2 plots for its classes.\n\n- A story you may use (with permission): Mrs. Alvarez, 82, gardened all her life and has been on the Riverside waiting list for 3 years.\n\n- The main worry: rats and mess. The plan: sealed compost bins only, and rules that every gardener signs. Riverside has no complaints on record with the town.\n\n- The council votes on the 21st. A letter of support is at the library desk until the 18th.\n\n- You have had a plot at Riverside for 4 years.\n\n**Your planning card (key words)**\n\nListeners and goal · Proposition · Attention · Need (evidence, one person, one number) · Satisfaction · Objection in four steps · Visualization · Action + planning prompt", rubric:["I used Monroe’s five steps in order","My need step had evidence: at least one fact and one person","My satisfaction step explained the plan and why it works","I answered the main objection: named it fairly, granted, answered, linked back","My call to action was specific and easy","The talk took about 5 minutes (4½ to 5½)"]},
      "Play it back once. Use the rubric. A model talk on the garden is at the start of the next part."
    ]},
    {h:"Model talk: attention", body:[
      {ex:"“Good evening. My name is on a small piece of land across town: plot 17 at the Riverside community garden. I’ve grown tomatoes there for four years. And every spring, I meet people at the gate who ask me the same question: ‘How do I get a plot?’ The honest answer is: you wait. There are forty-five people on the Riverside waiting list.\n\nTonight I’m asking you to support one proposal: turn the empty lot on Fifth Street into a community garden, for a two-year trial.”", label:"Model talk, part 1"}
    ]},
    {h:"Model talk: the need", body:[
      {ex:"“Let me start with the lot itself. It belongs to the town, and it has been empty for six years. That isn’t free. The town spends about three thousand dollars a year to mow it and clear the trash. So right now, we pay to keep an empty lot empty. I walked past it on my way here tonight. There’s a broken chair in the corner, a lot of plastic bags in the fence, and a sign that says ‘No Dumping’, which nobody reads.\n\nAnd here is who is waiting. Mrs. Alvarez is eighty-two. She has gardened her whole life, and she has been on the Riverside waiting list for three years. She said I could tell you that. She is one of forty-five people. That’s forty-five neighbors who want to grow food and can’t, while a lot downtown grows weeds. And it isn’t only adults who would gain, as you’ll hear in a moment.”", label:"Model talk, part 2"}
    ]},
    {h:"Model talk: the plan and the objection", body:[
      {ex:"“So here’s the plan. Forty plots on the Fifth Street lot. Setting it up would cost about eight thousand dollars: soil, a fence and a water tap. After that, each gardener pays thirty dollars a year, and that covers the water. The elementary school next door has already asked for two plots for its classes. So children could learn where food comes from, right next to their classroom. And because it’s a two-year trial, the council can look at the results and decide again. If it doesn’t work, the town can take the fence down and go back to mowing. If it does work, the town stops paying to mow an empty lot.\n\nNow, I know what some of you are thinking: rats and mess. That’s a fair worry. A garden with food in it can attract pests, and nobody wants that next to their home. So the plan allows sealed compost bins only, no open piles, and every gardener signs a set of rules before they get a plot. And there’s a test case. Riverside has run for twelve years, and the town has no complaints about it on record. So the risk is real, but it can be managed, and it has been, across town, for twelve years.”", label:"Model talk, part 3"}
    ]},
    {h:"Model talk: the picture and the request", body:[
      {ex:"“Picture a Saturday morning next spring on Fifth Street. Children from the school planting beans. Mrs. Alvarez in a sun hat, finally with her own plot. Neighbors who never met, talking over a fence about tomatoes, and swapping the extra zucchini that every gardener always has. Instead of trash in the fence, there’s food. Not an empty lot. A shared garden.\n\nThe council votes on the twenty-first. So I’m asking you for one of two things. If you can, come to the meeting on the twenty-first and say one sentence about why you support the trial. If you can’t come, sign the letter of support at the library desk. It’s there until the eighteenth. Take out your phone now, and put a reminder for this week: ‘Sign the garden letter.’\n\nIf you’re not convinced yet, that’s fine. I’d rather you came to see it than took my word for it. Come and visit Riverside on any Saturday morning. Ask for plot 17, and I’ll show you around and give you a tomato. Thank you.”", label:"Model talk, part 4 (about 5 minutes in all)"},
      "Notice the tools. Ethos comes from four years of gardening. The proposition is limited to a trial. The need has a number and a person. The plan says what it costs and how it is paid. The objection is named fairly and answered with evidence. There is one contrast. The ask has two options and a planning prompt, and doubters get an easy way out."
    ]},
    {h:"Review your talk", body:[
      "Listen to your take a second time, this time for honesty. A persuasive talk can be strong and still cross a line without the speaker noticing.",
      {list:["**Numbers:** were they all from your card or a source you can name? Did any grow on the way (“about 40” becoming “hundreds”)?","**Words:** did any loaded words slip in (lesson 11)? Translate them into neutral ones.","**The other side:** did you state the objection in words its holders would accept?","**Pressure:** did you invent urgency, or make it hard to say no?"]},
      "If you find something, fix it in your card. A talk that would survive a fact-check by someone on the other side is a talk you can give with confidence."
    ]},
    {h:"Your turn 3: the final recording", body:[
      {h:"Your turn 3"},
      "Now repeat the task from lesson 1: the same card, the same time. Then play your starting take and this one, one after the other.",
      {lab:"speak", task:"a1u10-l1-s0-after", t:"Final recording: the repair café", prompt:"In about 60 seconds, persuade your neighbors at a residents’ meeting to vote for a three-month trial of a repair café. Say clearly what you want, give two reasons with facts from the card, answer the worry about noise and strangers, and end with exactly what you want them to do. Use only the facts on the card. This is the same task as your starting recording in lesson 1.", seconds:60, textLabel:"Your card", text:"**The Linden Court repair café (an invented proposal)**\n\n**The idea:** a free repair café in the building’s community room, on the first Saturday of each month, 10 a.m. to 1 p.m. Volunteers help people fix small electrical items, clothes, toys and bikes. You learn to fix things with them.\n\n**The trial:** three months, then the residents vote again.\n\n**Cost:** $150 for tools and insurance for the three months, from the residents’ fund, which has $2,400.\n\n**Volunteers so far:** six, including a retired electrician, two people who sew and a bike mechanic.\n\n**From a nearby town:** their repair café fixes about 7 out of 10 items that people bring.\n\n**The worry some neighbors have:** noise and strangers in the building. The community room has its own street door, visitors sign in, and it ends at 1 p.m.\n\n**What you want tonight:** a yes vote for the three-month trial.\n\n**Your task (about 60 seconds):** persuade the meeting.", compare:"a1u10-l1-s0", rubric:["I said clearly what I wanted, near the start","I gave two reasons, each with a fact from the card","I answered the worry about noise and strangers","I ended with one clear request: a yes vote for the trial tonight","I used only facts from the card, with nothing made bigger than it is","It took about 60 seconds (45 to 75)"], model:"I’d like us to vote yes tonight to a three-month trial of a repair café in our community room."},
      "A model and questions for comparing the two takes are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“I’d like us to vote yes tonight to a three-month trial of a repair café in our community room. Two reasons. First, it saves us money and waste: a repair café in a nearby town fixes about seven out of ten things people bring in. Second, it costs very little: a hundred and fifty dollars for three months, from a fund that has twenty-four hundred. Six neighbors have already volunteered, including a retired electrician. I know some of you are worried about noise and strangers. That’s fair. The room has its own street door, visitors sign in, and it ends at one. So it’s three Saturday mornings, and then we vote again. Please vote yes to the trial tonight.”", label:"Model answer (about 60 seconds)"},
      "Now compare your two takes. Listen for these changes:",
      {list:["**The request:** is it clearer, and earlier?","**Evidence:** does each reason now have a fact?","**The worry:** did you name it fairly and answer it, instead of skipping it?","**The ending:** a specific request instead of “so… yeah”?","**Honesty:** nothing made bigger than the card says?"]},
      "Write one sentence about what improved most, and one thing you want to keep working on. Progress in one or two points is real progress."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Five reasons, each with no evidence","Two reasons, each with evidence"],["Skipping the objection everyone is thinking","Answer it in four steps"],["A long attention step, a rushed request","Most time on need and satisfaction; a clear, unhurried request"],["Numbers that grow while you speak","Only what is on your card"],["Ending with “So, yeah, think about it”","One specific ask, a plan, and a thank-you"]]}
    ]}
   ],
   try:[
    {id:"a1u10-l12-x1", after:0, type:"match", q:"Match each tool with the part of the talk where it is most useful.", pairs:[
      ["Ethos: why listeners can trust you","Attention","It earns a hearing at the start."],
      ["One person and one number","Need","They show the problem is real and common."],
      ["The four steps for an objection","Satisfaction","The objection is usually about the plan."],
      ["A planning prompt","Action","It turns agreement into a plan to act."]]},
    {id:"a1u10-l12-x2", after:1, type:"mcq", q:"Which topic suits a 5-minute persuasive talk best?", options:[
      {t:"“The world should solve climate change.”", why:"It is too big and too vague for five minutes."},
      {t:"“Our office should switch its lights to motion sensors this year.”", ok:true, why:"It is specific, local and reasonable, with a clear action."},
      {t:"“Everyone should change their religion.”", why:"It is far outside most listeners’ range of acceptance, and too personal for a short talk."},
      {t:"“Things should be better in general, at work and at home, starting next year.”", why:"It has no specific claim or action."}]},
    {id:"a1u10-l12-x3", after:2, type:"mcq", q:"What should the planning card say about the listeners?", options:[
      {t:"Their ages and jobs only", why:"That can be useful, but the card needs their position and reasons."},
      {t:"Where they stand on the scale, and why", ok:true, why:"Position and reasons decide the goal and the objection to answer."},
      {t:"Nothing: the card is only for the speaker’s points", why:"Every choice depends on the listeners."},
      {t:"Their names, so the speaker can mention each person by name during the talk", why:"Names are not needed, and the card shouldn’t hold private details."}]},
    {id:"a1u10-l12-x4", after:4, type:"mcq", q:"Why does the model card ask for a two-year trial instead of a permanent garden?", options:[
      {t:"Because gardens only last two years", why:"The Riverside garden has lasted twelve."},
      {t:"Because a trial is a step that unsure listeners can accept", ok:true, why:"It keeps the proposition inside their range of acceptance (lesson 3)."},
      {t:"Because it sounds more exciting", why:"A trial is less exciting, but easier to agree to."},
      {t:"Because the speaker plans to move away from the town in two years", why:"Nothing on the card says this."}]},
    {id:"a1u10-l12-x5", after:6, type:"order", q:"Put these lines from a planning card in Monroe’s order.", items:[
      {t:"“I’ve had a plot at Riverside for four years.”", why:"This is the attention step: ethos and a reason to listen."},
      {t:"“The lot has been empty for six years and costs $3,000 a year to maintain.”", why:"This is the need step, with evidence."},
      {t:"“Forty plots, $8,000 to set up, water paid by plot fees.”", why:"This is the satisfaction step: the plan."},
      {t:"“Picture children from the school planting beans.”", why:"This is the visualization step."},
      {t:"“Sign the letter at the library desk by the 18th.”", why:"This is the action step."}]},
    {id:"a1u10-l12-x6", after:12, type:"mcq", q:"Reviewing his take, Yusuf hears himself say, “Everyone in town wants this garden.” His card says 45 people are on a waiting list. What should he change?", options:[
      {t:"Nothing, because it makes the talk stronger", why:"It is not true, and a doubtful listener will notice."},
      {t:"Say “45 people are on the waiting list at Riverside” instead", ok:true, why:"The real number is honest, and it is still strong."},
      {t:"Say “Thousands of people want this garden” to be even more persuasive", why:"An invented number is trickery."},
      {t:"Remove all numbers", why:"The real number is good evidence."}]},
    {id:"a1u10-l12-x7", after:14, type:"mcq", q:"What is the fairest way to compare your starting and final recordings?", options:[
      {t:"Check whether the second one is perfect", why:"Progress, not perfection, is the measure."},
      {t:"Use the same rubric for both, and note what changed", ok:true, why:"The same task and the same rubric make the comparison fair."},
      {t:"Compare only which take sounded more confident", why:"Confidence alone is a cue, not the whole picture."},
      {t:"Ask a friend which one they liked more, without telling them anything about the task or the rubric", why:"An opinion without the rubric doesn’t show what changed."}]}
   ],
   apply:{intro:"Give a persuasive talk for real. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Persuade for real", how:[
       "Choose a real request where a short talk could help: a meeting at work, a club, your building, your family.",
       "Plan it on one card with the tools from this unit. Run the four questions from lesson 1.",
       "Give it, or a shorter version of it.",
       "Afterward, note what worked and what you would change. Don’t write names or private details."],
      write:"Where and to whom (no names)… My proposition… The objection I answered… My call to action… What happened… What I’d change next time…"}],
    proof:"A planning card, a recorded 5-minute talk reviewed for strength and honesty, and two takes of the same 60-second pitch, compared."},
   read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.8 “Sample Outline: Persuasive Speech Using Monroe’s Motivated Sequence Pattern”", note:"A full student outline to compare with your planning card."},{book:"eps", where:"Appendix I “Sample Outlines and Formats”, Section 24.2 “Persuasive Speech on Reading During Leisure Time”", note:"Another sample persuasive speech outline."}]
  }
  ],
  cpBank:[
   {id:"a1u10-cp01", lesson:"a1u10-l1", level:2, q:"A neighbor collecting for a school trip says, “Every other family on the street has already given $50.” In fact, three of twenty families have. What makes this manipulation rather than persuasion?", options:[
     {t:"It asks for money", why:"Asking for money can be honest persuasion."},
     {t:"It is false, and it uses invented pressure", ok:true, why:"The claim is untrue, which is trickery, and it pushes people to conform, which is pressure."},
     {t:"It mentions what other families on the street did", why:"Saying what others really did can be honest social proof."},
     {t:"It is about a school", why:"The topic doesn’t decide it."}]},
   {id:"a1u10-cp02", lesson:"a1u10-l2", level:2, q:"Which opening shows goodwill, the third part of Aristotle’s ethos?", options:[
     {t:"“I have a degree in engineering, so I know this well.”", why:"That shows competence, not goodwill."},
     {t:"“I know many of you work night shifts, so I’ve planned this around your hours.”", ok:true, why:"It shows care for the listeners’ interests."},
     {t:"“I’ll be honest with you: there’s one risk in this plan that I’m still checking.”", why:"That mainly shows character, through honesty."},
     {t:"“According to the city’s survey from last spring…”", why:"A source adds competence."}]},
   {id:"a1u10-cp03", lesson:"a1u10-l3", level:2, q:"Most of Tariq’s listeners mildly oppose his plan for a later office start time. What is a realistic goal for one talk?", options:[
     {t:"Make them strong supporters who will campaign for it", why:"It is too big a move for one talk."},
     {t:"Move them toward accepting a one-month trial", ok:true, why:"It aims for one step, inside what they might accept."},
     {t:"Ignore them and talk only to the people who already agree", why:"The mildly opposed are his target audience."},
     {t:"Tell them their current view is wrong in the first minute, then explain why", why:"That pushes them away before they hear his reasons."}]},
   {id:"a1u10-cp04", lesson:"a1u10-l4", level:3, q:"A town is deciding whether to build a new swimming pool. Residents care a lot about it and will pay for it. According to the elaboration likelihood model, what will persuade them most?", options:[
     {t:"A famous athlete in the campaign ad", why:"It is a peripheral cue, and motivated listeners look past it."},
     {t:"Strong arguments: costs, use and evidence from other towns", ok:true, why:"High personal relevance leads to the central route, where argument quality matters."},
     {t:"A long list of reasons, whatever their quality or their source", why:"Careful listeners judge the quality of the reasons, not their number."},
     {t:"A confident speaker", why:"Confidence is a cue, not an argument."}]},
   {id:"a1u10-cp05", lesson:"a1u10-l5", level:2, q:"In a talk using Monroe’s motivated sequence, where does “Imagine our school with a safe crossing at every gate” belong?", options:[
     {t:"Attention", why:"It pictures the future, which comes after the solution."},
     {t:"Need", why:"The need step shows the problem now."},
     {t:"Visualization", ok:true, why:"It gives a positive picture of the future with the solution in place."},
     {t:"Action", why:"It doesn’t ask listeners to do anything."}]},
   {id:"a1u10-cp06", lesson:"a1u10-l6", level:2, q:"Kwame wants a firm to fund a youth sports program. Which support is most likely to make the managers want to act, and still be honest?", options:[
     {t:"Only national statistics about youth sport", why:"Numbers inform beliefs, but on their own they move fewer people to act."},
     {t:"One true local story, then a number that shows it is typical", ok:true, why:"The story drives intention; the number shows the story isn’t a rare case."},
     {t:"The most dramatic story he can find online, from another country", why:"That is not typical and not local: a form of cherry-picking."},
     {t:"An invented child, presented as real", why:"That is trickery."}]},
   {id:"a1u10-cp07", lesson:"a1u10-l7", level:2, q:"Which line is a contrast?", options:[
     {t:"“Clean, safe and close to home.”", why:"This is a list of three, not a contrast."},
     {t:"“We don’t need a bigger budget. We need a smarter one.”", ok:true, why:"It sets a bigger budget against a smarter one, which is a contrast."},
     {t:"“Who here has ever missed a bus?”", why:"This is a rhetorical question, not a contrast."},
     {t:"“We listened to you. We planned with you. We delivered for you.”", why:"This uses anaphora and a list of three, not a contrast."}]},
   {id:"a1u10-cp08", lesson:"a1u10-l8", level:2, q:"Mei mentions that some colleagues worry her plan will cost too much, then moves on without answering. What does O’Keefe’s review suggest?", options:[
     {t:"This makes her message more persuasive than saying nothing", why:"Mentioning without answering was less persuasive than a one-sided message."},
     {t:"She should answer the worry, or not raise it", ok:true, why:"Two-sided messages that answered the other side did best."},
     {t:"It makes no difference", why:"The review found a difference."},
     {t:"She should raise more worries without answering them, to look fair", why:"Unanswered doubts weaken a message."}]},
   {id:"a1u10-cp09", lesson:"a1u10-l9", level:2, q:"Which call to action has the least friction?", options:[
     {t:"“Look us up online sometime and see if there’s a way you could help.”", why:"It asks for several steps and gives no time."},
     {t:"“Write your email on this sheet now, and we’ll send you one date to choose.”", ok:true, why:"The action happens in the room, in seconds."},
     {t:"“Call the office during working hours to ask how to register.”", why:"It adds an extra call that people can make only at limited times."},
     {t:"“Download our app, create an account, and then look for the volunteer page.”", why:"It needs three steps before anything happens."}]},
   {id:"a1u10-cp10", lesson:"a1u10-l10", level:2, q:"A website says, “Only 2 rooms left at this price!” Which principle is it using, and what should you ask?", options:[
     {t:"Authority; ask who the expert is", why:"No expert is involved."},
     {t:"Scarcity; ask if it is true, and if you’d want it anyway", ok:true, why:"That separates the room’s value from the pressure."},
     {t:"Reciprocity; ask what gift you received", why:"No gift is involved."},
     {t:"Liking; ask whether you like the website and the people behind it", why:"That is not the principle at work."}]},
   {id:"a1u10-cp11", lesson:"a1u10-l11", level:2, q:"A volunteer gets you to sign a short survey, then says, “Since you care about animals, can you give $20 a month?” What is a calm answer?", options:[
     {t:"“Yes, since I already signed.”", why:"The first yes doesn’t oblige the second."},
     {t:"“I was happy to do the survey. I don’t give money on the street.”", ok:true, why:"It judges each request on its own, without a long explanation."},
     {t:"“You’re trying to trick me, and I’m reporting you.”", why:"It is hostile, and the volunteer may not mean harm."},
     {t:"“Let me give you my bank details now, and I’ll decide about it later.”", why:"Never give your bank details while you are still deciding."}]},
   {id:"a1u10-cp12", lesson:"a1u10-l12", level:3, q:"Reviewing his 5-minute talk, Arjun notices he never mentioned the main worry his listeners have: the cost. What should he do?", options:[
     {t:"Leave it out, so the talk stays positive", why:"The worry stays in listeners’ heads, unanswered."},
     {t:"Answer it in four steps, in the satisfaction step", ok:true, why:"That answers the main objection before anyone asks."},
     {t:"Mention it at the very end, without answering it, so the talk ends on a fair note", why:"Unanswered objections weaken a message."},
     {t:"Make the cost sound smaller than it is", why:"That is trickery."}]}
  ],
  codex:[
   {id:"persuasion-ethics", title:"Persuasion and manipulation", aka:["persuasion","manipulation","coercion","ethics of persuasion"], tags:["speaking","persuasion","ethics"], summary:"What persuasion is, how it differs from manipulation and force, and four questions to check a message before you use it.",
    levels:{
     starter:["Persuasion is trying to change what people believe or do, with words, pictures and reasons, while they stay free to say no. You do it every day: asking for a day off, inviting friends to an event, suggesting a better plan.",
      "Manipulation gets the yes without good reasons: with lies, hidden pressure, or feelings that have nothing to do with the decision. Coercion uses threats or force.",
      {key:"Persuasion gives people better reasons to choose. Manipulation gets the choice without them."}],
     builder:["*Exploring Public Speaking* quotes Richard Perloff’s definition: persuasion is a symbolic process in which communicators try to convince others to change attitudes or behavior “in an atmosphere of free choice”. The listener decides whether you succeed.",
      "The *Stanford Encyclopedia of Philosophy* describes manipulation as influence that is often seen as neither coercion nor rational persuasion, and gives three main accounts: it bypasses reason, it uses trickery, or it applies pressure. Philosophers still debate the exact line.",
      "Emotion alone is not manipulation. A feeling that fits the true facts, such as fear of a real danger, can be part of honest persuasion."],
     pro:["Four questions to check a message: Is it true, and the whole picture? Would it still work if the listener knew exactly what I am doing and why? Can they say no without a cost I created? Am I giving reasons they can judge?",
      "Warning signs when it is used on you: hurry, secrecy, no straight answers, guilt or shame, a feeling that doesn’t fit the decision. One sign proves little; two or three are a reason to slow down. A useful sentence: “I don’t decide on the same day.”",
      "According to the *Stanford Encyclopedia*, Aristotle held that the skill of persuasion can serve good or bad ends. The responsibility is the speaker’s."]},
    related:["rhetorical-appeals","influence-principles","pressure-tactics","ethical-communication"],
    read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Sections 13.1 and 13.2"},{book:"commprac", where:"Chapter 6 “Persuasion”, Section 6.2 “What Is Persuasion?”"}],
    sources:[{t:"Noggle, The Ethics of Manipulation (Stanford Encyclopedia of Philosophy)", url:"https://plato.stanford.edu/archives/fall2024/entries/ethics-manipulation/"},{t:"Tucker, Barton and others, Exploring Public Speaking (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}], checked:"2026-12"},

   {id:"rhetorical-appeals", title:"Ethos, pathos and logos", aka:["Aristotle’s appeals","credibility","emotional appeal","fear appeal","rhetoric"], tags:["speaking","persuasion"], summary:"Aristotle’s three kinds of persuasion: the speaker’s character, the listeners’ feelings and the argument, and how to use each honestly.",
    levels:{
     starter:["Aristotle, writing in Athens in the fourth century BCE, described three kinds of persuasion that a speaker creates: **ethos** (trust in the speaker), **pathos** (the listeners’ feelings) and **logos** (the argument).",
      "A strong case uses all three. Facts without trust are ignored; trust without facts is empty; feelings without either can become manipulation.",
      {key:"Build trust with what you say: what you know, how honest you are, and that you care about your listeners."}],
     builder:["According to the *Stanford Encyclopedia of Philosophy*, Aristotle thought the speaker should show practical wisdom, virtue and goodwill, and that this trust should come from the speech itself. Modern researchers use similar parts: competence, trustworthiness and goodwill.",
      "Pathos works when the feeling fits the facts. Show it with one true detail rather than announcing it. *Exploring Public Speaking* warns that anger and guilt can backfire, and that positive emotions such as pride and sympathy are usually more productive.",
      "Fear appeals: a 2015 review by Melanie Tannenbaum and colleagues (127 articles, over 27,000 participants) found that fear appeals change attitudes, intentions and behavior, with small effects, and work better when the message says how to avoid the danger. It found no evidence that they backfire on average."],
     pro:["*Exploring Public Speaking*, drawing on Daniel O’Keefe, lists four things a fear appeal must prove: the danger is real, it applies to these listeners, the solution works, and the solution is available to them.",
      "Aristotle’s enthymeme is an argument built from opinions the audience already accepts, often with one step left unsaid. It works when listeners really share the unstated step; when they might not, say it aloud and support it.",
      "*Communication in Practice* (Chapter 9) treats credibility as two main dimensions, knowledge and trustworthiness, and notes that it can belong to the source or to the message, and can be lent by one person to another, as in a recommendation."]},
    related:["persuasion-ethics","persuasive-arguments","stories-and-numbers"],
    read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.4 “Traditional Views of Persuasion”"},{book:"commprac", where:"Chapter 9 “Credibility”, Section 9.2 “The Dimensions of Credibility”"}],
    sources:[{t:"Aristotle’s Rhetoric (Stanford Encyclopedia of Philosophy)", url:"https://plato.stanford.edu/entries/aristotle-rhetoric/"},{t:"American Psychological Association, Fear-based appeals effective at changing attitudes, behaviors after all (2015)", url:"https://www.apa.org/news/press/releases/2015/10/fear-based-appeals"}], checked:"2026-12"},

   {id:"audience-position", title:"Where listeners stand", aka:["persuasion scale","target audience","latitude of acceptance","social judgment theory","proposition"], tags:["speaking","persuasion","audience"], summary:"How to find where listeners stand on your idea, and set a goal one step from there.",
    levels:{
     starter:["Every listener stands somewhere between strongly against your idea and strongly for it. Persuading means moving them toward your side, usually one step at a time.",
      "Find out where people stand by asking, not guessing from their age, job or background. Listen for the reason behind the position: that is what your talk can answer.",
      {key:"Ask for the next step, not the last one."}],
     builder:["*Exploring Public Speaking* uses a scale from −3 (strongly against) to +3 (for, and acting on it). Three goals fit three positions: **create** a view (0), **reinforce** it into action (+1, +2), or **change** it (−1, −2). The **target audience** is the group that disagrees or is unsure but will listen.",
      "Open differently for each: supporters need a next step; unsure listeners need a reason to care; opponents need common ground and their concern stated fairly before your reasons."],
     pro:["Social judgment theory (Muzafer Sherif and Carl Hovland, 1961) describes a latitude of acceptance, a latitude of noncommitment and a latitude of rejection. Messages far inside the rejection range are likely to be dismissed, however good the evidence.",
      "Word the proposition so that it is specific, limited and positive. *Exploring Public Speaking* contrasts “Elderly people should not be licensed to drive” with a proposal that drivers over 75 pass a vision and health test every two years: the second is specific, reasonable and doable.",
      "For political or social topics, state each side’s concerns in words its holders would accept, and ask for a step a doubtful listener could take."]},
    related:["persuasive-arguments","answering-objections","audience-analysis-talks"],
    read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Sections 13.2 and 13.3"}],
    sources:[{t:"Theories of Persuasive Communication, in Fundamentals of Public Speaking (Oklahoma State University Libraries)", url:"https://open.library.okstate.edu/speech2713/chapter/17-5-theories-of-persuasive-communication/"},{t:"Tucker, Barton and others, Exploring Public Speaking (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}], checked:"2026-12"},

   {id:"persuasive-arguments", title:"Claims, reasons and evidence", aka:["proposition of fact","proposition of value","proposition of policy","elaboration likelihood model","central route","peripheral route"], tags:["speaking","persuasion","argument"], summary:"How to build a persuasive case from a claim, reasons and evidence, and why careful listeners need strong arguments.",
    levels:{
     starter:["A persuasive case has three parts: the **claim** (what you want accepted), **reasons** (why), and **evidence** (what shows each reason is true).",
      "Test each reason with “because”: “We should open on Sundays, because many students work on weekdays.” A reason that repeats the claim, or matters only to you, fails the test.",
      {key:"Two or three reasons, each with evidence, beat a long list of opinions."}],
     builder:["*Exploring Public Speaking* sorts claims into fact (disputed statements that evidence can settle), value (with a judging word such as best or fair, which must be defined first) and policy (usually with should). A fourth type, definition, appears in legal and academic arguments.",
      "Good evidence for a persuasive talk is credible to this audience, new to them, relevant and used in context, and recent. Say the source out loud: who, what kind of source, and when."],
     pro:["Richard Petty and John Cacioppo’s elaboration likelihood model (set out fully in 1986) describes two routes. On the **central route**, people weigh the arguments; on the **peripheral route**, they follow cues such as expertise, confidence or popularity. Motivation and ability decide the route.",
      "In Petty, Cacioppo and Goldman’s 1981 study, 145 University of Missouri students heard a proposal for senior exams. When it would start next year, argument quality decided their attitudes; when it would start in ten years, a source presented as expert mattered more.",
      "According to the model, attitudes formed on the central route tend to last longer and resist counterarguments better. So make the topic relevant early, then give arguments that hold up."]},
    related:["rhetorical-appeals","critical-listening","influence-principles"],
    read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.5 “Constructing a Persuasive Speech”"},{book:"commprac", where:"Chapter 6 “Persuasion”, Section 6.5 “Dual Processing Models”"}],
    sources:[{t:"Petty, Cacioppo and Goldman (1981), Personal involvement as a determinant of argument-based persuasion, Journal of Personality and Social Psychology", url:"https://www.uni-muenster.de/imperia/md/content/psyifp/aeechterhoff/wintersemester2011-12/attitudesandsocialjudgment/petty_cacioppo_goldman_1981_jpsp.pdf"},{t:"Theories of Persuasive Communication, in Fundamentals of Public Speaking (Oklahoma State University Libraries)", url:"https://open.library.okstate.edu/speech2713/chapter/17-5-theories-of-persuasive-communication/"}], checked:"2026-12"},

   {id:"monroes-sequence", title:"Monroe’s motivated sequence", aka:["motivated sequence","speech to actuate","attention need satisfaction visualization action"], tags:["speaking","persuasion","structure"], summary:"A five-step pattern for talks that ask people to act: attention, need, satisfaction, visualization, action.",
    levels:{
     starter:["Monroe’s motivated sequence is a pattern for talks that ask people to do something. It follows the questions listeners ask, in order:",
      {ol:["**Attention:** Why should I listen?","**Need:** Is there really a problem?","**Satisfaction:** What is the solution, and will it work?","**Visualization:** What will it be like?","**Action:** What can I do now?"]}],
     builder:["Alan H. Monroe, who taught at Purdue University, described the sequence in his 1935 textbook *Principles and Types of Speech*. *Exploring Public Speaking* says it is based on John Dewey’s steps for thinking through a problem, and recommends it for “do” talks (speeches to actuate).",
      "The need step shows the problem, with evidence, and how it affects listeners; it may include the cause. The satisfaction step explains the solution and shows that it works and deals with the cause."],
     pro:["Visualization can be positive (the benefits of the solution) or negative (what happens without it), and can be skipped when time is short. Keep it realistic: an exaggerated picture is manipulation.",
      "The action step should be concrete. *Exploring Public Speaking* cites Daniel O’Keefe: people are more likely to act when they know how accessible the action is.",
      "Steps are not main points: need and satisfaction may each take two points, and they usually take most of the time. When listeners already accept the problem, a comparative-advantages pattern (why this solution beats the others) may fit better."]},
    related:["calls-to-action","organizational-patterns","persuasive-arguments"],
    read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Sections 13.5 and 13.8"}],
    sources:[{t:"Monroe’s Motivated Sequence (Grand Valley State University Speech Lab)", url:"https://www.gvsu.edu/speechlab/monroes-motivated-sequence-46.htm"},{t:"Organizing Persuasive Speeches (Monroe), in a Kirkwood Community College open textbook", url:"https://kirkwood.pressbooks.pub/emcworthy/chapter/organizing-persuasive-speeches-monroe/"}], checked:"2026-12"},

   {id:"stories-and-numbers", title:"Stories and numbers in persuasion", aka:["narrative evidence","statistical evidence","identifiable victim effect"], tags:["speaking","persuasion","evidence"], summary:"What stories and numbers each do best, and how to combine them honestly: one person, one number, one meaning.",
    levels:{
     starter:["A story about one person makes listeners care. A number about many people shows how big or common the problem is. Use both.",
      "A simple pattern: **one person** (a short, true story), **one number** that shows the story is typical, and **what it means** for these listeners.",
      {key:"The best story is not the most dramatic one. It is true, typical and about this problem."}],
     builder:["In Deborah Small, George Loewenstein and Paul Slovic’s 2007 study, people gave an average of $2.38 (of $5) after reading about one girl, Rokia, $1.14 after statistics about food shortages, and $1.43 when the story came with the statistics. This is the identifiable victim effect.",
      "A 2015 meta-analysis by Simon Zebregs and colleagues found that statistical evidence had more effect on beliefs and attitudes, and narrative evidence more effect on intentions."],
     pro:["Honest stories: typical, not cherry-picked; told with permission, with identifying details changed; and clearly labeled when imagined.",
      "Honest numbers: a real source; the starting point for any change (“from 1 in 10,000 to 2 in 10,000”, not just “doubled”); no “up to”; fair rounding.",
      "As a listener, remember that one moving story can make a big decision feel obvious. Ask what the numbers say."]},
    related:["rhetorical-appeals","numbers-out-loud","persuasive-arguments"],
    read:[{book:"eps", where:"Chapter 7 “Supporting Your Speech Ideas”, Section 7.2 “Types of Supporting Materials”"}],
    sources:[{t:"Small, Loewenstein and Slovic (2007), Sympathy and callousness, Organizational Behavior and Human Decision Processes", url:"https://www.andrew.cmu.edu/user/gl20/GeorgeLoewenstein/Papers_files/pdf/SympathyCallousness.pdf"},{t:"Zebregs and others (2015), The differential impact of statistical and narrative evidence on beliefs, attitude, and intention (PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/24836931/"}], checked:"2026-12"},

   {id:"rhetorical-devices", title:"Rhetorical devices", aka:["tricolon","list of three","contrast","anaphora","rhetorical question","parallelism"], tags:["speaking","persuasion","language"], summary:"Patterns of words that make key lines easy to hear and remember: lists of three, contrasts, repetition and rhetorical questions.",
    levels:{
     starter:["A rhetorical device gives a key line a shape that the ear recognizes. Four are enough for most talks: a **list of three**, a **contrast** (“not this, but this”), **repetition** at the start of lines, and a **rhetorical question**.",
      {key:"A device makes a true point easier to remember. It doesn’t make a weak point true."}],
     builder:["The sociologist Max Atkinson, in *Our Masters’ Voices* (1984), described how contrasts and three-part lists in political speeches show listeners when a point is complete, and often draw applause.",
      "*Exploring Public Speaking* (Chapter 10) defines a contrast as opposite ideas in balanced words, and quotes President Kennedy’s 1961 line: “Ask not what your country can do for you; ask what you can do for your country.” Anaphora repeats words at the start of several sentences."],
     pro:["Delivery: pause before the third item of a list, with a falling tone on it; stress the two contrasting words; pause after a rhetorical question.",
      "Use one or two devices per short talk, at the opening, the main point and the closing. Keep the items in the same grammatical shape.",
      "Watch for misuse: a contrast that leaves out every other option is a false choice, and slogans use devices to make weak claims feel obvious."]},
    related:["writing-for-the-ear","speech-closings","pressure-tactics"],
    read:[{book:"eps", where:"Chapter 10 “Language”, Section 10.2 “Standards for Language in Public Speaking”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}], checked:"2026-12"},

   {id:"answering-objections", title:"Answering objections", aka:["two-sided message","refutation","reservations","inoculation theory","straw man"], tags:["speaking","persuasion","argument"], summary:"Why and how to answer the strongest objection before listeners raise it: name it, grant what is true, answer with evidence, link back.",
    levels:{
     starter:["While you speak, listeners think “yeah, but…”. If you don’t answer the main doubt, they answer it for you, usually against you.",
      "Answer it in four steps: **name it fairly**, **grant what is true**, **answer with evidence**, **link back** to your claim.",
      {key:"If you raise an objection, answer it."}],
     builder:["*Exploring Public Speaking* calls these doubts reservations and advises acknowledging them, then refuting them with evidence, calling them common concerns rather than saying they are wrong.",
      "Daniel O’Keefe’s 1999 review found that, on topics other than advertising, two-sided messages that answered the other side were more persuasive and more credible than one-sided messages; two-sided messages that only mentioned the other side were less persuasive."],
     pro:["Choose the most common or most serious objection. Answering a weak version while ignoring the real one (a straw man) costs credibility.",
      "Place the answer early for opposed listeners, after your reasons for unsure ones, and briefly for supporters.",
      "Inoculation theory (William McGuire and Demetrios Papageorgis, 1961): a warning plus a weakened, answered version of an argument builds resistance to it later. It is fair only if the other side is stated at its real strength."]},
    related:["audience-position","persuasive-arguments","pressure-tactics"],
    read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.3 “Why is Persuasion Hard?”"},{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.4 “Rebuttal: How to Respond to Opposing Arguments”"}],
    sources:[{t:"O’Keefe (1999), How to handle opposing arguments in persuasive messages (abstract)", url:"https://scispace.com/papers/how-to-handle-opposing-arguments-in-persuasive-messages-a-2bcmhajwgo"},{t:"Roozenbeek and others (2022), Psychological inoculation improves resilience against misinformation on social media, Science Advances (PubMed Central)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9401631"}], checked:"2026-12"},

   {id:"calls-to-action", title:"Calls to action that work", aka:["call to action","implementation intention","friction","action step"], tags:["speaking","persuasion"], summary:"How to close the gap between agreeing and acting: one specific ask, made easy, with a plan, and an easy no.",
    levels:{
     starter:["Many people agree with a talk and still don’t act. They forget, they are busy, or they don’t know the next step.",
      "A strong call to action is **specific** (what, where, by when), **easy** (the sheet, the link or the number is right there), and asks listeners to **plan** when they will do it.",
      {key:"One ask, made easy, with a time. And an easy way to say no."}],
     builder:["*Exploring Public Speaking* says the more concrete the action step, the better, citing Daniel O’Keefe’s finding that people act more when they know how accessible the action is.",
      "Friction is anything that makes an action harder: forms, logins, trips, waiting. *Communication in Practice* describes Chip and Dan Heath’s idea of shaping the path: change the situation so that the right action is a little easier."],
     pro:["Peter Gollwitzer’s implementation intentions are if-then plans: “When X happens, I will do Y.” Gollwitzer and Paschal Sheeran’s 2006 meta-analysis of 94 studies found a medium-to-large effect on reaching goals.",
      "In Katherine Milkman and colleagues’ 2011 field study, 33.1% of employees who got a reminder letter had a flu shot; asking them to write down a date and time raised this by 4.2 percentage points.",
      "Ask for a step that fits where listeners stand, offer a smaller option, and avoid public pressure or invented deadlines."]},
    related:["monroes-sequence","speech-closings","persuasion-ethics"],
    read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.5 “Constructing a Persuasive Speech”"}],
    sources:[{t:"Milkman and others (2011), Using implementation intentions prompts to enhance influenza vaccination rates (NBER)", url:"https://www.nber.org/papers/w17183"},{t:"National Cancer Institute, Implementation intentions", url:"https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions"}], checked:"2026-12"},

   {id:"influence-principles", title:"Principles of influence", aka:["Cialdini","reciprocity","commitment and consistency","social proof","authority","liking","scarcity","unity"], tags:["persuasion","listening","decisions"], summary:"Seven shortcuts people use to decide, how persuaders trigger them, and the question that tests each one.",
    levels:{
     starter:["We all use shortcuts: we follow experts, we return favors, we do what people like us do. Robert Cialdini’s book *Influence* (1984) described these shortcuts as principles of influence.",
      "Each shortcut usually works, which is why persuaders use it. The trouble starts when the cue is faked, or has nothing to do with this decision.",
      {key:"A shortcut is a reasonable guess. Persuaders can fake the clue it is based on."}],
     builder:["The seven principles: **reciprocity** (we give back), **commitment and consistency** (we act in line with what we said), **social proof** (we follow people like us), **authority** (we follow experts), **liking** (we say yes to people we like), **scarcity** (we want what is rare) and **unity** (we say yes to people who share our identity). Unity was added in the 2021 edition.",
      "In a 2008 hotel study by Noah Goldstein, Robert Cialdini and Vladas Griskevicius, about 37% of guests reused towels with a standard environmental card, and about half did with a card saying most guests in the same room had reused theirs."],
     pro:["Questions that test each cue: Did I agree to a trade? Is this really the same as what I said before? Is it true, and are these people like me? Expert in what, and do they gain? Would I say yes to someone I didn’t like? Would I want it if it weren’t rare? Is “one of us” a reason?",
      "Shortcuts work best when people are tired, rushed, distracted or not very interested: the peripheral route of the elaboration likelihood model. The protection is time and a request for the arguments.",
      "Used honestly, the principles are fair: real social proof, real experts, real deadlines, help without strings."]},
    related:["pressure-tactics","persuasive-arguments","persuasion-ethics"],
    read:[{book:"commprac", where:"Chapter 6 “Persuasion”, Section 6.5 “Dual Processing Models”"}],
    sources:[{t:"Influence at Work, The Science of Persuasion", url:"https://www.influenceatwork.com/6-principles-of-persuasion/"},{t:"Stanford SPARQ, A simple message saves water (hotel towel study)", url:"https://sparq.stanford.edu/solutions/simple-message-saves-water"}], checked:"2026-12"},

   {id:"pressure-tactics", title:"Pressure tactics and how to answer them", aka:["foot in the door","anchoring","low-balling","false urgency","loaded language","prebunking"], tags:["persuasion","listening","decisions","safety"], summary:"Common tactics that turn shortcuts into pressure, and a calm routine with set phrases for slowing a decision down.",
    levels:{
     starter:["Some persuaders use planned tactics: a small yes before a big request, a high “was” price, fees added at the end, invented deadlines, words loaded with feeling.",
      "Notice the pattern, buy time, check the facts, talk to someone you trust, and decide by your own rule.",
      {key:"“No, thank you” is a full answer. So is “I don’t decide on the same day.”"}],
     builder:["**Foot in the door:** in Jonathan Freedman and Scott Fraser’s 1966 study, about 17% of homeowners agreed to a large “Drive Carefully” lawn sign when asked directly, and about 76% when they had been asked two weeks earlier to put up a small safe-driving sign.",
      "**Anchoring:** in Amos Tversky and Daniel Kahneman’s 1974 experiment, a random number from a wheel of fortune (10 or 65) pulled people’s estimates of the share of African countries in the UN to about 25% or 45%.",
      "**Low-balling** adds fees after you have decided; **false urgency** invents a deadline; **loaded language** replaces facts with feelings, in ads and in political messages from every side."],
     pro:["Prebunking: in a 2022 *Science Advances* study, Jon Roozenbeek, Sander van der Linden and colleagues found that short videos explaining manipulation techniques improved recognition of them; in a YouTube field test with about 22,600 people, recognition rose about 5%. The effect was small, and the field test measured only recognition, within a day of viewing.",
      "Useful phrases: “Can you send that in writing?” “What’s the total, with every fee?” “I’ll call back on the number on my card.”",
      "Never give personal or payment details to someone who contacted you and is rushing you; contact the organization through a number or website you already know."]},
    related:["influence-principles","persuasion-ethics","attention-design"],
    read:[{book:"commprac", where:"Chapter 3 “Ethics”, Section 3.4 “Your Responsibility to Be Skeptical”"}],
    sources:[{t:"Freedman and Fraser (1966), Compliance without pressure: the foot-in-the-door technique", url:"https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Influence_Compliance/Freedman_Fraser_Foot-in-the-door.pdf"},{t:"Roozenbeek and others (2022), Psychological inoculation improves resilience against misinformation on social media (PubMed Central)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9401631"},{t:"Anchoring, in Cognitive Psychology (LibreTexts)", url:"https://socialsci.libretexts.org/Bookshelves/Psychology/Cognitive_Psychology/Cognitive_Psychology_(Andrade_and_Walker)/09%3A_Decision_Making/9.03%3A_Anchoring"}], checked:"2026-12"}
  ],
  terms:[
   {id:"persuasion", term:"Persuasion", def:"Trying to create, strengthen or change what people believe or do, through words, pictures and reasons, while they stay free to say no.", codex:"persuasion-ethics"},
   {id:"manipulation", term:"Manipulation", def:"Influence that gets a choice without good reasons: through trickery, hidden pressure, or feelings that have nothing to do with the decision.", codex:"persuasion-ethics"},
   {id:"coercion", term:"Coercion", def:"Getting people to do something with threats or force (“Do it, or else”), so that the choice is not free.", codex:"persuasion-ethics"},
   {id:"ethos", term:"Ethos", def:"Persuasion through the speaker’s character: listeners trust you because you show knowledge, honesty and goodwill in what you say.", codex:"rhetorical-appeals"},
   {id:"pathos", term:"Pathos", def:"Persuasion through the listeners’ feelings. Honest pathos uses feelings that fit the true facts.", codex:"rhetorical-appeals"},
   {id:"logos", term:"Logos", def:"Persuasion through the argument itself: claims, reasons and evidence that make sense to the listeners.", codex:"rhetorical-appeals"},
   {id:"credibility", term:"Credibility", def:"How far listeners believe and trust a speaker or a message. It is usually described as competence, trustworthiness and goodwill.", codex:"rhetorical-appeals"},
   {id:"fear-appeal", term:"Fear appeal", def:"A message that warns about a danger. It works best, and stays honest, when the danger is real and the message says how to avoid it.", codex:"rhetorical-appeals"},
   {id:"proposition", term:"Proposition", def:"The central idea of a persuasive talk: the claim you want listeners to accept, such as “The town should open the pool in September.”", codex:"audience-position"},
   {id:"persuasion-scale", term:"Persuasion scale", def:"A way to picture listeners from −3 (strongly against your idea) to +3 (for it, and acting on it). Persuading moves them toward your side.", codex:"audience-position"},
   {id:"target-audience", term:"Target audience (persuasion)", def:"The listeners a persuasive talk is really for: those who disagree or are unsure, but are willing to listen.", codex:"audience-position"},
   {id:"latitude-of-acceptance", term:"Latitude of acceptance", def:"In social judgment theory, the range of positions a person can accept. Messages far outside it are likely to be dismissed.", codex:"audience-position"},
   {id:"claim-of-fact", term:"Claim of fact", def:"A disputed statement that evidence can show to be true or false, such as “Solar panels save homeowners money.”", codex:"persuasive-arguments"},
   {id:"claim-of-value", term:"Claim of value", def:"A claim with a judging word, such as best, fair or harmful. Define the judging word first, then support it.", codex:"persuasive-arguments"},
   {id:"claim-of-policy", term:"Claim of policy", def:"A claim that something should be done, usually with the word “should”.", codex:"persuasive-arguments"},
   {id:"elaboration-likelihood-model", term:"Elaboration likelihood model", def:"Petty and Cacioppo’s model of two routes to persuasion: careful thinking about arguments (central) or quick cues (peripheral).", codex:"persuasive-arguments"},
   {id:"central-route", term:"Central route", def:"Being persuaded by thinking carefully about the arguments. Likely when people care about the topic and can follow it.", codex:"persuasive-arguments"},
   {id:"peripheral-route", term:"Peripheral route", def:"Being persuaded by quick cues, such as a title, confidence or popularity, instead of the arguments. Likely when people are tired, rushed or not interested.", codex:"persuasive-arguments"},
   {id:"speech-to-actuate", term:"Speech to actuate", def:"A persuasive talk that asks listeners to do something, not only to agree. Also called a “do” speech.", codex:"monroes-sequence"},
   {id:"motivated-sequence", term:"Monroe’s motivated sequence", def:"A five-step pattern for talks that ask for action: attention, need, satisfaction, visualization and action. Described by Alan Monroe in 1935.", codex:"monroes-sequence"},
   {id:"need-step", term:"Need step", def:"The part of the motivated sequence that shows the problem, with evidence, and how it affects the listeners.", codex:"monroes-sequence"},
   {id:"satisfaction-step", term:"Satisfaction step", def:"The part of the motivated sequence that explains the solution and shows that it works and deals with the cause.", codex:"monroes-sequence"},
   {id:"visualization-step", term:"Visualization step", def:"The part of the motivated sequence that pictures the future, with the solution (positive) or without it (negative).", codex:"monroes-sequence"},
   {id:"narrative-evidence", term:"Narrative evidence", def:"Support in the form of a story or example about one person, place or event. Easy to picture, but one case may not be typical.", codex:"stories-and-numbers"},
   {id:"statistical-evidence", term:"Statistical evidence", def:"Support in the form of numbers about many cases. It shows how big or common something is.", codex:"stories-and-numbers"},
   {id:"identifiable-victim-effect", term:"Identifiable victim effect", def:"People often respond more strongly to one named person in need than to large numbers of unnamed people.", codex:"stories-and-numbers"},
   {id:"rhetorical-device", term:"Rhetorical device", def:"A pattern of words, such as a list of three or a contrast, that makes a point easier to notice and remember.", codex:"rhetorical-devices"},
   {id:"tricolon", term:"List of three (tricolon)", def:"Three parallel items in a row: “clean, safe and open to everyone.” Three items feel complete.", codex:"rhetorical-devices"},
   {id:"contrast-device", term:"Contrast (rhetorical device)", def:"Two opposite ideas side by side, in balanced words: “not this, but this.”", codex:"rhetorical-devices"},
   {id:"anaphora", term:"Anaphora", def:"Repeating the same words at the start of several sentences or phrases: “We can… We can… We can…”", codex:"rhetorical-devices"},
   {id:"rhetorical-question", term:"Rhetorical question", def:"A question asked for effect, not for an answer. Listeners answer it silently in their heads.", codex:"rhetorical-devices"},
   {id:"audience-reservation", term:"Reservation (audience)", def:"A reason against your idea that a listener thinks while you speak: the silent “yeah, but…”.", codex:"answering-objections"},
   {id:"one-sided-message", term:"One-sided message", def:"A persuasive message that gives only the speaker’s side and doesn’t mention the other side’s arguments.", codex:"answering-objections"},
   {id:"two-sided-message", term:"Two-sided message", def:"A persuasive message that also mentions the other side’s arguments. It works best when it answers them.", codex:"answering-objections"},
   {id:"inoculation-theory", term:"Inoculation theory", def:"The idea that hearing a weakened argument, with an answer to it, helps people resist the full argument later, like a vaccine.", codex:"answering-objections"},
   {id:"friction", term:"Friction (action)", def:"Anything that makes an action harder to take: extra steps, forms, logins, trips or waiting.", codex:"calls-to-action"},
   {id:"implementation-intention", term:"Implementation intention", def:"An if-then plan that says when, where and how you will act: “When I get home on Monday, I’ll book the appointment.”", codex:"calls-to-action"},
   {id:"reciprocity-principle", term:"Reciprocity (influence)", def:"The shortcut of giving back what we receive. A persuader may give a small gift so that you feel you owe them.", codex:"influence-principles"},
   {id:"commitment-consistency", term:"Commitment and consistency", def:"The shortcut of acting in line with what we said or did before. A small yes can lead to a bigger one.", codex:"influence-principles"},
   {id:"social-proof", term:"Social proof", def:"The shortcut of following what other people, especially people like us, do or believe.", codex:"influence-principles"},
   {id:"authority-principle", term:"Authority (influence)", def:"The shortcut of following credible experts. It can be faked with titles, uniforms or experts from another field.", codex:"influence-principles"},
   {id:"liking-principle", term:"Liking (influence)", def:"The shortcut of saying yes to people we like. Compliments and friendliness can make an offer seem better than it is.", codex:"influence-principles"},
   {id:"scarcity-principle", term:"Scarcity (influence)", def:"The shortcut of wanting things more when they are rare or running out. Often faked with false deadlines and stock counts.", codex:"influence-principles"},
   {id:"unity-principle", term:"Unity (influence)", def:"The shortcut of saying yes to people who share an identity with us: family, place, group. Added to Cialdini’s list in 2021.", codex:"influence-principles"},
   {id:"foot-in-the-door", term:"Foot in the door", def:"A tactic: a small request first, so that people are more likely to agree to a bigger one later.", codex:"pressure-tactics"},
   {id:"anchoring-effect", term:"Anchoring effect", def:"The pull of the first number you hear on your later judgments, even when that number is random or invented.", codex:"pressure-tactics"},
   {id:"false-urgency", term:"False urgency", def:"An invented reason to decide now, such as a fake deadline or a countdown that restarts.", codex:"pressure-tactics"},
   {id:"loaded-language", term:"Loaded language", def:"Words with strong feelings attached (“reckless”, “heroic”, “waste”), used so that people react before they think.", codex:"pressure-tactics"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"a1u10-q01", lesson:"a1u10-l1", level:1, q:"Which definition of persuasion does *Exploring Public Speaking* quote from Stephen Lucas?", options:[
     {t:"Winning an argument against someone who disagrees", why:"Persuasion is about beliefs and actions, not winning."},
     {t:"The process of creating, reinforcing, or changing people’s beliefs or actions", ok:true, why:"This is Lucas’s definition, as the textbook quotes it."},
     {t:"Giving people facts and explanations without taking sides on any question that divides them", why:"That describes informing."},
     {t:"Making people do what you want by any means that works", why:"That would include force and tricks, which are not persuasion."}]},
   {id:"a1u10-q02", lesson:"a1u10-l1", level:2, q:"What is the main difference between persuasion and manipulation?", options:[
     {t:"Persuasion never uses emotion; manipulation always does", why:"Honest persuasion can use feelings that fit the facts."},
     {t:"Persuasion gives reasons people can judge; manipulation gets a yes by tricks or pressure", ok:true, why:"The difference is whether the listener’s judgment is respected."},
     {t:"Manipulation is used only by salespeople and advertisers, never by friends, family or colleagues", why:"Anyone can manipulate, in any setting."},
     {t:"Persuasion always works", why:"Persuasion is an attempt; it can fail."}]},
   {id:"a1u10-q03", lesson:"a1u10-l1", level:2, q:"In Perloff’s definition, what does “an atmosphere of free choice” mean?", options:[
     {t:"The talk must be free to attend", why:"It is about the listener’s decision, not the price."},
     {t:"The listener can decide not to be persuaded", ok:true, why:"Without free choice, it isn’t persuasion."},
     {t:"The speaker can say anything they like", why:"Free choice belongs to the listener."},
     {t:"Listeners must be allowed to leave the room at any time during the talk", why:"The point is the freedom of the decision, not the room."}]},
   {id:"a1u10-q04", lesson:"a1u10-l1", level:3, q:"A manager tells Hana, “If you were really a team player, you’d give up your weekend.” Which sign of manipulation is this?", options:[
     {t:"Trickery: a false fact", why:"No false fact is stated."},
     {t:"Pressure: guilt instead of a reason", ok:true, why:"It makes saying no feel like a failure of character."},
     {t:"Honest persuasion", why:"It gives no reason Hana can weigh."},
     {t:"Coercion: a threat of force or punishment", why:"There is no threat of force or punishment here, only guilt."}]},
   {id:"a1u10-q05", lesson:"a1u10-l1", level:2, q:"Which question from lesson 1 checks for hidden methods?", options:[
     {t:"“Is it true, and is it the whole picture, with nothing important left out?”", why:"That checks honesty."},
     {t:"“Would it still work if they knew exactly what I am doing and why?”", ok:true, why:"Tricks stop working when people see them."},
     {t:"“Can they say no without a cost I created?”", why:"That checks pressure."},
     {t:"“Is the talk short enough?”", why:"That is not one of the four questions."}]},
   {id:"a1u10-q06", lesson:"a1u10-l1", level:3, q:"Ngozi gets a message: “Your parcel is held. Pay $2 in the next hour, and don’t share this link.” Which warning signs does it show?", options:[
     {t:"None: small amounts are always safe", why:"A small payment can be a way to collect card details."},
     {t:"Hurry and secrecy", ok:true, why:"“In the next hour” rushes her; “don’t share this link” keeps others from helping her check."},
     {t:"Only guilt", why:"Nothing in it makes her feel guilty."},
     {t:"Only a feeling that doesn’t fit, because parcels are exciting", why:"The clearer signs are the hurry and the secrecy."}]},
   /* ---- Lesson 2 ---- */
   {id:"a1u10-q07", lesson:"a1u10-l2", level:1, q:"What is pathos?", options:[
     {t:"Persuasion through the speaker’s character", why:"That is ethos."},
     {t:"Persuasion through the listeners’ feelings", ok:true, why:"This is Aristotle’s second appeal."},
     {t:"Persuasion through the argument", why:"That is logos."},
     {t:"Persuasion through the length of the talk, so that listeners get tired and agree", why:"Length is not one of Aristotle’s appeals."}]},
   {id:"a1u10-q08", lesson:"a1u10-l2", level:2, q:"According to the *Stanford Encyclopedia of Philosophy*, where did Aristotle think a speaker’s ethos should come from?", options:[
     {t:"Their fame before the speech", why:"He didn’t count reputation as part of the skill."},
     {t:"What they show in the speech itself", ok:true, why:"Aristotle meant good sense, character and goodwill that speakers show through what they say."},
     {t:"Their wealth", why:"Wealth is not part of his account."},
     {t:"Their family name and the important people they know", why:"Family and connections are not part of the skill he described."}]},
   {id:"a1u10-q09", lesson:"a1u10-l2", level:2, q:"Which line builds a speaker’s character (honesty)?", options:[
     {t:"“I have twenty years of experience.”", why:"That shows competence."},
     {t:"“This plan has one weakness, and I want to be open about it.”", ok:true, why:"Admitting a limit shows honesty."},
     {t:"“I know you’re all tired after a long day, so I’ll be quick and keep to time.”", why:"That shows goodwill."},
     {t:"“A national survey found…”", why:"A source adds competence."}]},
   {id:"a1u10-q10", lesson:"a1u10-l2", level:2, q:"Which use of pathos is honest?", options:[
     {t:"Calling the other side “monsters”", why:"Name-calling is inflammatory and often unethical."},
     {t:"One true detail: “She waited 40 minutes in the rain with her walker.”", ok:true, why:"The feeling fits the facts."},
     {t:"Inventing a sad story to make people give", why:"An invented story presented as real is trickery."},
     {t:"Describing a small risk as a terrible danger that will hurt everyone in the room", why:"It creates an exaggerated feeling that doesn’t fit the facts."}]},
   {id:"a1u10-q11", lesson:"a1u10-l2", level:3, q:"Lucía’s talk about home smoke alarms shows a frightening house fire, then ends. What does research on fear appeals suggest she add?", options:[
     {t:"A second, even more frightening example", why:"More fear is not what makes fear appeals work."},
     {t:"How listeners can avoid the danger: where to get an alarm and how to fit it", ok:true, why:"Fear appeals work better with a clear way out."},
     {t:"Nothing: fear works on its own", why:"The way out is part of what makes it work."},
     {t:"A joke at the end, to relieve the tension and make the audience like her more", why:"A joke doesn’t give listeners a way to act."}]},
   {id:"a1u10-q12", lesson:"a1u10-l2", level:2, q:"A speaker says, “This plan saves money, so let’s approve it.” Some listeners care more about comfort than cost. What should the speaker do?", options:[
     {t:"Repeat the argument louder", why:"The problem is the unstated step, not volume."},
     {t:"Say the unstated step aloud and give a reason for it", ok:true, why:"An enthymeme fails when listeners don’t share the missing step."},
     {t:"Leave out the money argument", why:"It may still be a good reason; it needs support."},
     {t:"Tell the comfort group they are wrong to care about comfort when the budget is so tight", why:"That dismisses their values instead of answering them."}]},
   /* ---- Lesson 3 ---- */
   {id:"a1u10-q13", lesson:"a1u10-l3", level:1, q:"On the persuasion scale, what does 0 mean?", options:[
     {t:"Strongly against", why:"That describes −3, the far end of the scale."},
     {t:"No opinion yet", ok:true, why:"Zero is the middle of the scale, between for and against."},
     {t:"Agrees and acts on it", why:"That describes +3, the other end of the scale."},
     {t:"The speaker has failed", why:"0 describes a listener’s position."}]},
   {id:"a1u10-q14", lesson:"a1u10-l3", level:2, q:"Why does *Exploring Public Speaking* call moving an audience from −3 to +3 in one talk “just about impossible”?", options:[
     {t:"Because talks are too short to include any evidence, examples or stories at all", why:"Short talks can include evidence."},
     {t:"Because people change their views step by step, and big jumps are resisted", ok:true, why:"Any move toward your side is a win."},
     {t:"Because audiences never change their minds", why:"Audiences do change their minds, but gradually."},
     {t:"Because −3 listeners never come to talks", why:"They may come; they may not listen fairly."}]},
   {id:"a1u10-q15", lesson:"a1u10-l3", level:2, q:"Which audience needs a “reinforce” goal?", options:[
     {t:"Neighbors who have never heard about the plan", why:"They need a view created."},
     {t:"Members who agree but haven’t done anything yet", ok:true, why:"Reinforcing turns agreement into action."},
     {t:"Colleagues who are mildly against the plan", why:"They need a view changed."},
     {t:"People who are strongly against the plan and will not listen", why:"They are not the target audience today."}]},
   {id:"a1u10-q16", lesson:"a1u10-l3", level:3, q:"Joon-ho will speak to parents who mostly oppose a later school start. Which first sentence fits best?", options:[
     {t:"“You’re wrong about this, and I’ll show you why.”", why:"It pushes them away immediately."},
     {t:"“We all want our children rested. Many of you worry about getting to work, and that’s real.”", ok:true, why:"It starts from common ground, then states their concern fairly."},
     {t:"“The science on sleep is completely clear, so there’s really nothing left for us to discuss tonight.”", why:"It dismisses them before they hear anything."},
     {t:"“Thanks for your support.”", why:"These parents are not supporters, so thanking them for support doesn’t fit."}]},
   {id:"a1u10-q17", lesson:"a1u10-l3", level:2, q:"Which proposition is specific, limited and positive?", options:[
     {t:"“Cars are ruining our town.”", why:"This is a complaint, not a specific proposal."},
     {t:"“Our street should try a 20 mph speed limit for six months.”", ok:true, why:"It says what, where and for how long, and it is only a trial."},
     {t:"“Drivers should stop being so selfish.”", why:"It is insulting and vague."},
     {t:"“Something must be done about traffic, and it must be done immediately by somebody.”", why:"It doesn’t make a specific proposal."}]},
   {id:"a1u10-q18", lesson:"a1u10-l3", level:3, q:"Before a talk, Aroha learns that most listeners oppose her plan “because it will raise rents”. How should she use this?", options:[
     {t:"Avoid mentioning rents, so nobody gets upset", why:"The worry stays unanswered."},
     {t:"Name the rent worry fairly early on, and answer it", ok:true, why:"The reason behind a position is what the talk can answer."},
     {t:"Assume they are just against change", why:"She knows their real reason; she should use it."},
     {t:"Speak only to the few listeners who already support the plan", why:"The others are her target audience."}]},
   /* ---- Lesson 4 ---- */
   {id:"a1u10-q19", lesson:"a1u10-l4", level:1, q:"In a persuasive case, what does evidence do?", options:[
     {t:"It states what you want listeners to accept", why:"That is the claim."},
     {t:"It shows that a reason is true", ok:true, why:"Evidence supports the reasons, and the reasons support the claim."},
     {t:"It makes the talk longer", why:"Length is not its job."},
     {t:"It replaces the need for reasons", why:"Evidence supports reasons; it doesn’t replace them."}]},
   {id:"a1u10-q20", lesson:"a1u10-l4", level:2, q:"Which is a claim of value?", options:[
     {t:"“The bus is late on most mornings.”", why:"This is a claim of fact."},
     {t:"“The city should add a bus.”", why:"This is a claim of policy."},
     {t:"“Our bus service is the worst in the region.”", ok:true, why:"“Worst” is a judging word."},
     {t:"“About 400 people ride the bus each morning, according to the city.”", why:"This is a fact with a source, not a judgment of value."}]},
   {id:"a1u10-q21", lesson:"a1u10-l4", level:2, q:"Which piece of evidence is most likely to persuade a doubtful local audience?", options:[
     {t:"A slogan they have heard many times", why:"Old, familiar evidence adds little."},
     {t:"A recent local count from the town council, which they haven’t heard yet", ok:true, why:"It is credible, new, relevant and recent."},
     {t:"A quote from an anonymous website", why:"An anonymous source is not credible to doubters."},
     {t:"A study from twenty years ago about a different country with a different climate and economy", why:"It is old, and it is not relevant to this town."}]},
   {id:"a1u10-q22", lesson:"a1u10-l4", level:2, q:"According to the elaboration likelihood model, what two things decide whether listeners take the central route?", options:[
     {t:"The speaker’s age and voice", why:"These can be peripheral cues."},
     {t:"Motivation and ability", ok:true, why:"The model asks whether listeners care and whether they can follow."},
     {t:"The length and title of the talk", why:"These are not the factors the model names."},
     {t:"The room and the time of day, along with the number of slides used", why:"These can affect ability, but the model names motivation and ability."}]},
   {id:"a1u10-q23", lesson:"a1u10-l4", level:3, q:"Fatima’s listeners are tired at the end of a long meeting, and her topic doesn’t affect them much. What does the model predict?", options:[
     {t:"They will weigh each of her arguments carefully and check every source she gives", why:"Tired, uninvolved listeners are less likely to."},
     {t:"They will be swayed more by cues, such as her confidence or a famous name", ok:true, why:"Low motivation and ability lead to the peripheral route."},
     {t:"They will not be affected by anything she says or does", why:"Cues can still affect them."},
     {t:"They will remember every number she gives", why:"That is unlikely when they are tired."}]},
   {id:"a1u10-q24", lesson:"a1u10-l4", level:2, q:"Which reason fails the because test for “The café should offer smaller portions”?", options:[
     {t:"“…because a third of our food is thrown away.”", why:"This is a real reason, so it passes the test."},
     {t:"“…because smaller portions are what we should offer.”", ok:true, why:"It only repeats the claim."},
     {t:"“…because many of our customers ask us for a half plate.”", why:"This is a real reason, so it passes the test."},
     {t:"“…because it would lower our food costs.”", why:"This is a real reason, so it passes the test."}]},
   /* ---- Lesson 5 ---- */
   {id:"a1u10-q25", lesson:"a1u10-l5", level:1, q:"Nadia’s short talk to her team: “Did you know we lost thirty hours to the printer last month? It jams about ten times a week. A new one costs $300 and would pay for itself within a year. Can we order it by Friday?” Which step of the motivated sequence is missing?", options:[
     {t:"Attention", why:"The question about thirty lost hours gets attention."},
     {t:"Need", why:"Ten jams a week is the need."},
     {t:"Visualization", ok:true, why:"She never helps listeners picture the result, for example a Monday morning with no jams."},
     {t:"Action", why:"“Can we order it by Friday?” is a specific action."}]},
   {id:"a1u10-q26", lesson:"a1u10-l5", level:2, q:"What must the satisfaction step do, according to *Exploring Public Speaking*?", options:[
     {t:"Get the audience’s attention with a story", why:"That is the attention step."},
     {t:"Explain the solution and show that it works and deals with the cause", ok:true, why:"It has two jobs: to describe the solution and to defend it."},
     {t:"Tell listeners exactly what to do tonight, and where and when to do it", why:"That is the action step."},
     {t:"Describe the future if nothing changes", why:"That is negative visualization."}]},
   {id:"a1u10-q27", lesson:"a1u10-l5", level:2, q:"Which is a positive visualization?", options:[
     {t:"“Without new lights, more people will fall on the path this winter.”", why:"This is negative visualization, because it shows the future without the solution."},
     {t:"“Picture walking home through a bright, safe park.”", ok:true, why:"It shows a good future with the solution in place."},
     {t:"“The lights cost $4,000.”", why:"This is a fact for the satisfaction step."},
     {t:"“Sign the request tonight.”", why:"This is an action step."}]},
   {id:"a1u10-q28", lesson:"a1u10-l5", level:3, q:"Dmitri’s 3-minute talk spends two minutes on a funny opening story and thirty seconds on the problem and the solution together. What should he change?", options:[
     {t:"Nothing: a good story is the most important part", why:"The need and satisfaction carry the reasons."},
     {t:"Shorten the opening and give most of the time to need and satisfaction", ok:true, why:"These steps usually take most of the time."},
     {t:"Cut the action step completely, to make more time for the story at the start", why:"He would lose the request."},
     {t:"Add a second opening story", why:"The balance would get worse."}]},
   {id:"a1u10-q29", lesson:"a1u10-l5", level:2, q:"Which action step is most concrete?", options:[
     {t:"“Help us make a difference.”", why:"It doesn’t name a specific action."},
     {t:"“Bring one bag of clothes to the school gym on Saturday between 9 and 12.”", ok:true, why:"It says what to do, where and when."},
     {t:"“Consider supporting our cause in the future.”", why:"It is vague, and it gives no time."},
     {t:"“Do what you can, whenever you can, in whatever way feels really right to you.”", why:"It gives no concrete step."}]},
   {id:"a1u10-q30", lesson:"a1u10-l5", level:3, q:"Valentina’s need step shows that the office kitchen is dirty because nobody is responsible for it. Which solution fits the cause?", options:[
     {t:"Buy a new, bigger fridge", why:"It doesn’t deal with responsibility."},
     {t:"A weekly cleaning list, with one person’s name for each week", ok:true, why:"It fixes the cause, which is that nobody is responsible."},
     {t:"Close the kitchen", why:"It removes the kitchen, not the cause."},
     {t:"Put up a large, bright poster in the kitchen saying “Please keep it clean”", why:"It doesn’t give anyone responsibility."}]},
   /* ---- Lesson 6 ---- */
   {id:"a1u10-q31", lesson:"a1u10-l6", level:1, q:"What is the identifiable victim effect?", options:[
     {t:"People respond more to one named person than to many unnamed ones", ok:true, why:"This is the pattern behind the Rokia study."},
     {t:"Victims are easy to identify in statistics", why:"The effect is about how people respond, not about statistics."},
     {t:"People only help people they already know personally, such as friends and family", why:"Participants didn’t know Rokia."},
     {t:"Charities must name every person they help", why:"That is not what the effect describes."}]},
   {id:"a1u10-q32", lesson:"a1u10-l6", level:2, q:"Mara wants her neighbors to believe the crossing is dangerous, and then to sign a petition. Based on Zebregs and colleagues’ review, what mix of support fits best?", options:[
     {t:"Only a story, because stories always persuade better than any number does", why:"Numbers had more effect on beliefs and attitudes."},
     {t:"Only numbers, because stories are emotional and so they don’t belong in a fair talk", why:"Stories had more effect on intentions, and an honest story is fair."},
     {t:"A sourced number for the belief and a true story for the action", ok:true, why:"Numbers worked more on beliefs, stories more on intentions, so she uses both."},
     {t:"Neither: she should just repeat the request several times", why:"Repetition alone gives no reason to believe or to act."}]},
   {id:"a1u10-q33", lesson:"a1u10-l6", level:2, q:"Which sentence turns a number into “what it means” for listeners in an apartment building?", options:[
     {t:"“About 120 residents use the laundry room each week.”", why:"It gives a number, but not yet its meaning for listeners."},
     {t:"“That’s about one person from every apartment on your floor, every week.”", ok:true, why:"It connects the number to the listeners’ own building."},
     {t:"“The data comes from the building manager.”", why:"It gives a source, not a meaning."},
     {t:"“Numbers can be hard to understand, so I’ll keep this part short and move on.”", why:"It avoids the meaning."}]},
   {id:"a1u10-q34", lesson:"a1u10-l6", level:3, q:"Sione wants to tell the story of a colleague who was injured by a broken step at work. What should he do first?", options:[
     {t:"Tell it with the colleague’s full name and medical details", why:"That shares private information without consent."},
     {t:"Ask the colleague’s permission, and leave out details that identify him", ok:true, why:"Privacy comes first, and the story can still work."},
     {t:"Make the injury sound worse, to get faster action", why:"Exaggeration is trickery."},
     {t:"Use a similar story from another company instead, but say it happened here", why:"That is a false claim."}]},
   {id:"a1u10-q35", lesson:"a1u10-l6", level:2, q:"Which statement about a change in risk is honest?", options:[
     {t:"“The risk doubled!”", why:"It may be true, but without the starting point it misleads."},
     {t:"“The risk went from 1 in 5,000 to 2 in 5,000.”", ok:true, why:"It gives the real starting point and the new level."},
     {t:"“Up to twice as many people may be at risk.”", why:"“Up to” and “may” are vague."},
     {t:"“The risk is exploding, and experts are worried about where it will end.”", why:"It uses dramatic words but no numbers."}]},
   {id:"a1u10-q36", lesson:"a1u10-l6", level:3, q:"Priya has three stories for a talk about a dangerous road. Which should she choose?", options:[
     {t:"A terrible crash on a busy highway in another country, which was widely reported in the news", why:"It is not local, and not typical of this road."},
     {t:"A local cyclist nearly hit twice this year on this road, who agreed to be mentioned", ok:true, why:"The story is true, typical and local, and she has permission."},
     {t:"A story she made up that sounds realistic", why:"An invented case presented as real is trickery."},
     {t:"Her own story about a traffic jam on a different road", why:"Her story is about a different problem."}]},
   /* ---- Lesson 7 ---- */
   {id:"a1u10-q37", lesson:"a1u10-l7", level:1, q:"What is anaphora?", options:[
     {t:"A question asked for effect", why:"That is a rhetorical question."},
     {t:"Repeating the same words at the start of several sentences", ok:true, why:"For example, a speaker can start three sentences with “We can…”."},
     {t:"Two opposite ideas side by side", why:"That is a contrast."},
     {t:"A comparison of two things using the words “like” or “as”, as in a simile", why:"That is a simile, not anaphora."}]},
   {id:"a1u10-q38", lesson:"a1u10-l7", level:2, q:"What did Max Atkinson notice about many lines that drew applause in political speeches?", options:[
     {t:"They were very long", why:"Many were short and sharp."},
     {t:"They often used contrasts or lists of three", ok:true, why:"These patterns signal when a point is complete."},
     {t:"They always contained statistics or other numbers", why:"That was not his finding."},
     {t:"They were read from notes", why:"That was not his finding."}]},
   {id:"a1u10-q39", lesson:"a1u10-l7", level:2, q:"Which list of three has the items in the same shape (parallel)?", options:[
     {t:"“It’s cheap, the location is good, and also people like the staff.”", why:"The three items have different shapes."},
     {t:"“Cheaper to run, easier to fix, safer to use.”", ok:true, why:"Each item has the same pattern."},
     {t:"“Cheap, and then there’s the location.”", why:"It has only two items, and they have different shapes."},
     {t:"“Running costs are lower; repairs; and in terms of safety it’s better too.”", why:"The items have mixed shapes."}]},
   {id:"a1u10-q40", lesson:"a1u10-l7", level:3, q:"A campaign slogan says, “Build the bypass, or lose the town.” What should a careful listener ask?", options:[
     {t:"“Is the slogan short enough?”", why:"Length isn’t the problem."},
     {t:"“Are these really the only two options?”", ok:true, why:"The contrast may be a false choice."},
     {t:"“Does it rhyme?”", why:"Sound doesn’t test truth."},
     {t:"“Who designed the poster, and who paid for it?”", why:"That is not the most useful question about the claim."}]},
   {id:"a1u10-q41", lesson:"a1u10-l7", level:2, q:"How should a speaker deliver a list of three so that listeners hear it?", options:[
     {t:"As fast as possible", why:"The items run together."},
     {t:"With a short pause before the last item and a falling tone on it", ok:true, why:"It signals that the list is complete."},
     {t:"With a rising tone on every item, including the last one, to sound friendly", why:"A rise on the last item sounds unfinished."},
     {t:"Whispering the last item", why:"It may not be heard."}]},
   {id:"a1u10-q42", lesson:"a1u10-l7", level:2, q:"Why should a speaker use only one or two devices in a short talk?", options:[
     {t:"Because devices are dishonest", why:"They are honest when they carry true points."},
     {t:"Because too many sound like a performance, and the key lines stop standing out", ok:true, why:"Devices work at a few key moments."},
     {t:"Because audiences can’t hear them", why:"They can, if they are delivered well."},
     {t:"Because there is a rule against more than two in every public-speaking course and textbook", why:"There is no such rule."}]},
   /* ---- Lesson 8 ---- */
   {id:"a1u10-q43", lesson:"a1u10-l8", level:1, q:"What is a two-sided message?", options:[
     {t:"A message given by two speakers", why:"It is about content, not speakers."},
     {t:"A message that also mentions the other side’s arguments", ok:true, why:"It may or may not answer them."},
     {t:"A message printed on both sides of a page", why:"That is not the meaning here."},
     {t:"A message that supports both sides equally and doesn’t choose", why:"It still argues for one side."}]},
   {id:"a1u10-q44", lesson:"a1u10-l8", level:2, q:"In O’Keefe’s review, which messages were more persuasive than one-sided messages on topics other than advertising?", options:[
     {t:"Two-sided messages that mentioned the other side without answering it", why:"These were less persuasive."},
     {t:"Two-sided messages that answered the other side", ok:true, why:"They were more persuasive and seen as more credible."},
     {t:"Messages that attacked the other side’s character", why:"That is not a category in the review."},
     {t:"Messages that were much shorter than the others", why:"Length was not the comparison."}]},
   {id:"a1u10-q45", lesson:"a1u10-l8", level:2, q:"Which is step 2, “grant what is true”, when answering “Won’t the new schedule mean less family time?”", options:[
     {t:"“That’s just not true.”", why:"It denies instead of granting."},
     {t:"“It’s true that two evenings a week would end later.”", ok:true, why:"It admits the real cost."},
     {t:"“Our survey shows that most people preferred the new schedule.”", why:"That is the answer with evidence, step 3."},
     {t:"“So overall, it gives families more time.”", why:"That is the link back, step 4."}]},
   {id:"a1u10-q46", lesson:"a1u10-l8", level:3, q:"Rahul’s listeners mostly oppose his plan. Where should he answer their main objection?", options:[
     {t:"At the very end, if there’s time", why:"By then they may have stopped listening."},
     {t:"Early, right after common ground", ok:true, why:"Opposed listeners need their concern answered before they hear the reasons."},
     {t:"Only in the questions afterward", why:"He loses the chance to choose the words and evidence."},
     {t:"Nowhere: raising it might remind them", why:"They are already thinking it."}]},
   {id:"a1u10-q47", lesson:"a1u10-l8", level:2, q:"What makes inoculation fair?", options:[
     {t:"Stating the other side’s argument at its real strength before answering it", ok:true, why:"Inoculating against a straw man misleads listeners."},
     {t:"Making the other side’s argument sound foolish, so that listeners laugh at it", why:"That is a straw man."},
     {t:"Never mentioning the other side", why:"Inoculation requires mentioning it."},
     {t:"Using medical words", why:"The vaccine is only a comparison."}]},
   {id:"a1u10-q48", lesson:"a1u10-l8", level:3, q:"A speaker says, “Opponents of the new library just don’t care about kids.” Most opponents are worried about the cost. What is the problem?", options:[
     {t:"It is too long", why:"Length isn’t the issue."},
     {t:"It attacks a straw man and insults the real objectors", ok:true, why:"The real objection, cost, is never answered."},
     {t:"It uses too much evidence about the library and its costs", why:"It uses none."},
     {t:"It is too polite", why:"It isn’t polite."}]},
   /* ---- Lesson 9 ---- */
   {id:"a1u10-q49", lesson:"a1u10-l9", level:1, q:"What is an implementation intention?", options:[
     {t:"A general goal, such as “I want to be healthier”", why:"That is a goal without when, where or how."},
     {t:"An if-then plan that says when, where and how you will act", ok:true, why:"This is Gollwitzer’s term for such a plan."},
     {t:"A promise made in public", why:"That is not the definition."},
     {t:"A deadline that someone else, such as a manager, sets for you", why:"It is a plan you make."}]},
   {id:"a1u10-q50", lesson:"a1u10-l9", level:2, q:"Which last line of a flu-shot reminder email uses a planning prompt, like the most effective letter in Milkman and colleagues’ study?", options:[
     {t:"“Flu can be dangerous, so please don’t forget your shot this year.”", why:"It gives a reason, but no plan."},
     {t:"“Write down the day and time you’ll go: ________”", ok:true, why:"Writing down when you will act was what raised vaccination."},
     {t:"“Most of your colleagues got their shot last year.”", why:"That is social proof, not a plan."},
     {t:"“The clinic is open all month, so there’s no need to rush.”", why:"It removes urgency without helping anyone plan."}]},
   {id:"a1u10-q51", lesson:"a1u10-l9", level:2, q:"Which change removes the most friction from “Please register for the training”?", options:[
     {t:"Saying it more loudly", why:"Volume doesn’t remove steps."},
     {t:"Sending a calendar invitation that people only need to accept", ok:true, why:"People need one click instead of several steps."},
     {t:"Adding three more reasons to register", why:"Reasons don’t remove steps."},
     {t:"Asking people to find the registration page on the company website themselves", why:"That adds steps."}]},
   {id:"a1u10-q52", lesson:"a1u10-l9", level:3, q:"Ana asks her book club to do five things: read more, recruit members, raise money, write reviews and plan a trip. Nothing happens. What should she change?", options:[
     {t:"Add a sixth request", why:"More asks make it worse."},
     {t:"Make one specific ask, with a time, and a smaller option", ok:true, why:"One clear ask is easier to act on."},
     {t:"Say the same five requests again, faster, at the next meeting", why:"Speed doesn’t help."},
     {t:"Stop asking", why:"A better ask can work."}]},
   {id:"a1u10-q53", lesson:"a1u10-l9", level:2, q:"Which ending respects listeners’ freedom?", options:[
     {t:"“I’ll call each of you tomorrow evening to find out why you didn’t sign.”", why:"It puts pressure on people after the talk."},
     {t:"“The form is by the door. If it’s not for you, thanks for listening.”", ok:true, why:"It makes it easy to say yes and easy to say no."},
     {t:"“Everyone in this room has to sign before leaving.”", why:"It is pressure, close to coercion."},
     {t:"“Raise your hand if you refuse to help.”", why:"It puts public pressure on people."}]},
   {id:"a1u10-q54", lesson:"a1u10-l9", level:2, q:"Which is a planning prompt?", options:[
     {t:"“Please remember this talk.”", why:"It asks for memory, not a plan with a time."},
     {t:"“Before you leave, choose which Saturday you’ll come.”", ok:true, why:"It asks listeners to decide when, now."},
     {t:"“This is very important.”", why:"It stresses importance but asks for no plan."},
     {t:"“There will be plenty of other chances to come later in the year.”", why:"It removes any reason to plan now."}]},
   /* ---- Lesson 10 ---- */
   {id:"a1u10-q55", lesson:"a1u10-l10", level:1, q:"Which principle is “We want things more when they are rare or running out”?", options:[
     {t:"Reciprocity", why:"Reciprocity means giving back what we receive."},
     {t:"Scarcity", ok:true, why:"Rarity makes things feel more valuable."},
     {t:"Liking", why:"Liking means saying yes to people we like."},
     {t:"Unity", why:"Unity is about shared identity."}]},
   {id:"a1u10-q56", lesson:"a1u10-l10", level:2, q:"Why are Cialdini’s principles called shortcuts?", options:[
     {t:"They let us decide quickly by relying on a cue", ok:true, why:"They are usually useful, but people sometimes exploit them."},
     {t:"They are always wrong", why:"They usually lead to reasonable decisions."},
     {t:"They are used only in short talks and quick conversations", why:"That is not what “shortcut” means here."},
     {t:"They save sellers money", why:"That is not the meaning."}]},
   {id:"a1u10-q57", lesson:"a1u10-l10", level:2, q:"A seller gives Kenji a free coffee, then asks him to look at a car. Which question tests the reciprocity cue?", options:[
     {t:"“Is the coffee good?”", why:"It doesn’t test the feeling of obligation."},
     {t:"“Did I agree to a trade, or did they just give me something?”", ok:true, why:"A gift he didn’t ask for doesn’t create a debt."},
     {t:"“How many other people have bought cars from this seller today?”", why:"That is social proof."},
     {t:"“Is the seller an expert?”", why:"That is authority."}]},
   {id:"a1u10-q58", lesson:"a1u10-l10", level:3, q:"An ad says, “As a fellow farmer, I know you’ll trust this seed.” The seller grew up on a farm but gives no yield data. Which principle is at work, and what is missing?", options:[
     {t:"Authority; a uniform", why:"No expert claim is made."},
     {t:"Unity; evidence about the seed itself", ok:true, why:"Shared identity is offered instead of facts."},
     {t:"Scarcity; a deadline for ordering the seed", why:"Nothing is running out."},
     {t:"Reciprocity; a gift", why:"No gift is given."}]},
   {id:"a1u10-q59", lesson:"a1u10-l10", level:2, q:"Which use of authority is honest in a talk about a bridge repair?", options:[
     {t:"“A famous actor says the bridge is unsafe.”", why:"The actor is famous, but in the wrong field."},
     {t:"“The city’s engineer inspected the bridge in March.”", ok:true, why:"It names a real expert in the right field, with a source."},
     {t:"“Experts agree.”", why:"It doesn’t say which experts."},
     {t:"“I’ve read a lot about bridges online, so I know what I’m talking about.”", why:"That is not an expert source."}]},
   {id:"a1u10-q60", lesson:"a1u10-l10", level:3, q:"Oluwaseun likes a friendly salesperson and feels bad saying no. What does the lesson suggest?", options:[
     {t:"Buy something small, to be polite", why:"Liking the person isn’t a reason to buy."},
     {t:"Ask, “Would I say yes to this offer from someone I didn’t like?”", ok:true, why:"It separates the person from the offer."},
     {t:"Be a little rude, so that the salesperson stops being so friendly to her", why:"That is unnecessary, because a polite no works."},
     {t:"Avoid all friendly salespeople", why:"Friendliness itself isn’t a trick."}]},
   /* ---- Lesson 11 ---- */
   {id:"a1u10-q61", lesson:"a1u10-l11", level:1, q:"What is low-balling?", options:[
     {t:"Asking a very high price, then coming down", why:"That is high-balling."},
     {t:"A low price to get you to decide, then extra fees once you have", ok:true, why:"The real price appears after the decision."},
     {t:"Speaking in a low voice", why:"That is not the meaning."},
     {t:"Offering a small gift before making a request, so the buyer feels they owe something", why:"That is reciprocity."}]},
   {id:"a1u10-q62", lesson:"a1u10-l11", level:2, q:"In Freedman and Fraser’s study, how did a first request to put up a small sign affect agreement to a big sign two weeks later?", options:[
     {t:"It lowered it", why:"Agreement went up."},
     {t:"It raised it, from about 17% to about 76%", ok:true, why:"This is the foot-in-the-door effect."},
     {t:"It made no difference", why:"The difference was large."},
     {t:"It raised it only when the same person asked both times", why:"A different person made the second request."}]},
   {id:"a1u10-q63", lesson:"a1u10-l11", level:2, q:"A store marks a jacket “Was $300, now $120”, but it was never sold for $300. Which tactic is this?", options:[
     {t:"Anchoring", ok:true, why:"The invented high price pulls your sense of value."},
     {t:"Foot in the door", why:"There is no small request first."},
     {t:"Reciprocity", why:"No gift is given before the request."},
     {t:"Unity", why:"There is no appeal to shared identity."}]},
   {id:"a1u10-q64", lesson:"a1u10-l11", level:2, q:"Which is the neutral version of “a reckless waste of taxpayers’ money”?", options:[
     {t:"“A shameful project”", why:"It is still loaded."},
     {t:"“The project, which costs $3 million”", ok:true, why:"It states the fact without a judgment."},
     {t:"“A bold, exciting vision for our town’s future”", why:"It is loaded in the other direction."},
     {t:"“A scandal”", why:"It is still loaded, because it is a judgment, not a fact."}]},
   {id:"a1u10-q65", lesson:"a1u10-l11", level:3, q:"Leila supports a ballot measure. She finds loaded language in a flyer from her own side. What is the fairest response?", options:[
     {t:"Ignore it, because her side is right", why:"The same questions should apply to every side."},
     {t:"Notice it, translate it into neutral words, and judge the facts", ok:true, why:"Fair listeners check their own side too."},
     {t:"Change her vote immediately", why:"A weak flyer doesn’t make a measure good or bad."},
     {t:"Share the flyer more widely with friends, because it seems to work", why:"That spreads the tactic."}]},
   {id:"a1u10-q66", lesson:"a1u10-l11", level:2, q:"A friend says, “I watched a short video about manipulation tricks, so nobody can fool me now.” Based on the 2022 prebunking research, what is a fair reply?", options:[
     {t:"“That’s right: those videos make people immune to manipulation for good.”", why:"The effect was small, and nobody measured how long it lasted."},
     {t:"“It may help you spot tricks a bit more often, so keep checking.”", ok:true, why:"Recognition went up by about 5%, which is a real but small help."},
     {t:"“Those videos actually make people easier to fool than before.”", why:"Recognition went up, not down."},
     {t:"“Only long courses work; short videos don’t change anything at all.”", why:"Short videos did improve recognition a little."}]},
   /* ---- Lesson 12 ---- */
   {id:"a1u10-q67", lesson:"a1u10-l12", level:1, q:"In a 5-minute persuasive talk using Monroe’s sequence, which steps usually take most of the time?", options:[
     {t:"Attention and action", why:"These can be short and sharp."},
     {t:"Need and satisfaction", ok:true, why:"They carry the reasons and the evidence."},
     {t:"Visualization only", why:"Visualization is usually short."},
     {t:"All steps equally", why:"Need and satisfaction need more."}]},
   {id:"a1u10-q68", lesson:"a1u10-l12", level:2, q:"Why review your recorded talk a second time, for honesty?", options:[
     {t:"To make it longer", why:"That is not the purpose."},
     {t:"Numbers, loaded words and pressure can slip in without your noticing", ok:true, why:"A second listen catches what the speaker missed."},
     {t:"Because the first review is always wrong", why:"It checks different things."},
     {t:"To memorize it word for word before giving it again to a real audience", why:"That is not the purpose."}]},
   {id:"a1u10-q69", lesson:"a1u10-l12", level:2, q:"Which line belongs on a planning card under “Listeners”?", options:[
     {t:"“Mostly unsure (0); main worry: cost.”", ok:true, why:"It gives their position and the reason behind it."},
     {t:"“Plot 17 at Riverside.”", why:"That is about the speaker."},
     {t:"“Sign the letter by the 18th.”", why:"That is the action."},
     {t:"“Not an empty lot. A shared garden.”", why:"That is a device line."}]},
   {id:"a1u10-q70", lesson:"a1u10-l12", level:3, q:"Kwame’s topic is a national political debate, and he has five minutes. What does the lesson suggest?", options:[
     {t:"Cover every argument on his side as quickly as possible", why:"It is too much for five minutes, and one-sided."},
     {t:"Pick a specific, local proposition and state the other side fairly", ok:true, why:"A short talk works best with a limited, fair proposition."},
     {t:"Use loaded words, because they save time and make the point stronger", why:"That is a pressure tactic."},
     {t:"Avoid all evidence, because the topic is emotional", why:"Evidence matters most on disputed topics."}]},
   {id:"a1u10-q71", lesson:"a1u10-l12", level:2, q:"Why does the final recording use the same task as the starting one?", options:[
     {t:"So the comparison is fair and you can hear what changed", ok:true, why:"The same task and rubric make the comparison fair."},
     {t:"Because there was no time to write a new task for the last lesson", why:"The repeat is deliberate."},
     {t:"So you can memorize it", why:"Memorizing is not the goal."},
     {t:"Because the first one was wrong", why:"It is a baseline, not a mistake."}]},
   {id:"a1u10-q72", lesson:"a1u10-l12", level:3, q:"In the model garden talk, the speaker ends, “If you’re not convinced yet, that’s fine. Come and visit Riverside.” Why?", options:[
     {t:"To make the talk longer", why:"That is not the reason."},
     {t:"It makes “no” easy and offers doubters a small next step", ok:true, why:"It respects free choice and fits listeners who are still unsure."},
     {t:"Because the speaker has given up on persuading the doubters in the room", why:"It is a deliberate second option."},
     {t:"To create false urgency", why:"It does the opposite."}]}
  ]
});

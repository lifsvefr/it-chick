/* Articulation · Unit 6 · Conversation */
ICA.addUnit({
  id:"a1u6", track:"a1", n:6, title:"Conversation", icon:"💬",
  blurb:"How everyday conversation works and how to take part in it with ease: taking turns, fixing misunderstandings, starting and ending, small talk, questions and sharing, showing interest, interruptions, groups, phone and video calls, and differences between cultures. Each lesson ends with a short role-play you record in the Speaking Lab.",
  goals:["Explain how turns, answer pairs and repair keep a conversation moving, and fix a misunderstanding quickly","Start a conversation with a stranger or colleague, and keep small talk going without interviewing the other person","Balance asking and sharing, and show interest in ways the speaker can hear","Take, keep and give the turn, and handle interruptions politely and firmly","Change the topic smoothly and end a conversation kindly","Include everyone in a group, run a clear phone or video call, and adjust to people whose conversation habits differ from yours"],
  read:[{book:"commprac", where:"Chapter 4 “Listening”, Section 4.4 “Becoming A Better Listener” (“Conversations with Friends and Family”)", note:"Short, practical advice on listening in everyday conversations."},{book:"eling", where:"Chapter 8 “Pragmatics”, Section 8.2 “Cross-community differences in discourse”", note:"A linguist explains, with her own story, how conversation rules differ between communities."}],
  checkpoint:["a1u6-q02","a1u6-q09","a1u6-q14","a1u6-q20","a1u6-q26","a1u6-q33","a1u6-q39","a1u6-q40","a1u6-q45","a1u6-q50","a1u6-q56","a1u6-q62"],
  cpBank:[
   {id:"a1u6-cp01", lesson:"a1u6-l1", level:2, q:"Your manager asks, “Can you present at Friday’s meeting?” You want to say no. Which answer follows the pattern of a dispreferred response?", options:[
     {t:"“No.”", why:"A bare, instant “no” can sound abrupt."},
     {t:"Silence for a while, then a change of topic, hoping your manager forgets the question", why:"The invitation gets no answer at all."},
     {t:"“Hmm… thanks for asking, but I’m on leave on Friday. Could I do the next one?”", ok:true, why:"It has a short delay, thanks for the invitation, a reason and an offer."},
     {t:"“Yes, of course,” even though you can’t go, and then explaining on Friday morning", why:"That creates a bigger problem later."}]},
   {id:"a1u6-cp02", lesson:"a1u6-l1", level:2, q:"On the phone, you hear, “Your table is booked for [noise] people at eight.” What is the most specific repair?", options:[
     {t:"“Pardon?”", why:"This is an open request, so the speaker may repeat everything."},
     {t:"“Sorry, for how many people?”", ok:true, why:"It asks for only the missing part."},
     {t:"“Great, thanks!”", why:"You still don’t know the number."},
     {t:"“Could you please call me back later?”", why:"A callback isn’t needed for one missing word."}]},
   {id:"a1u6-cp03", lesson:"a1u6-l2", level:2, q:"At a library book club, you sit next to someone you don’t know. Which opener fits best?", options:[
     {t:"“Your accent is unusual. Where did you learn your English?”", why:"Comments on accent can feel personal."},
     {t:"“How old are you?”", why:"This is too personal for a first question."},
     {t:"“I don’t usually talk to strangers, but you seem okay, I suppose.”", why:"It makes the next line hard."},
     {t:"“Did you finish the book? I couldn’t put it down.”", ok:true, why:"It is a situational opener about something you both share."}]},
   {id:"a1u6-cp04", lesson:"a1u6-l3", level:2, q:"“Do you like living here?” Which answer keeps small talk going best?", options:[
     {t:"“Yes! The park by the river is my favorite part. Have you been there?”", ok:true, why:"It answers, adds a detail and asks a question back."},
     {t:"“It’s fine, I guess, I don’t know, maybe, yes, it’s fine, I suppose, yes.”", why:"It is long, but it gives no detail for the other person to pick up."},
     {t:"“Yes.”", why:"It only answers, so the other person has nothing to build on."},
     {t:"“Why are you asking?”", why:"This sounds suspicious and doesn’t answer."}]},
   {id:"a1u6-cp05", lesson:"a1u6-l4", level:3, q:"A friend says, “I just ran my first 10K!” You also ran one last year. What is the best order?", options:[
     {t:"Tell your 10K story first, then ask about hers", why:"This is a shift response, and it comes too early."},
     {t:"React, ask about her race, then share briefly and hand it back", ok:true, why:"You support her first, share second and then return the turn."},
     {t:"Change the topic to something else", why:"It ignores her news."},
     {t:"Only ask questions and never mention yours", why:"This is possible, but sharing back at the right moment helps connection."}]},
   {id:"a1u6-cp06", lesson:"a1u6-l5", level:2, q:"Your colleague tells a story on the phone. At its high point she says, “And the client signed the contract right there!” What fits best?", options:[
     {t:"“Right there? That’s amazing!”", ok:true, why:"It echoes her words and reacts at the high point."},
     {t:"Silence, so you don’t interrupt", why:"On the phone, silence can sound like you’ve gone."},
     {t:"“Mm.”", why:"It is too small for the high point."},
     {t:"“Contracts are boring.”", why:"This dismisses her news."}]},
   {id:"a1u6-cp07", lesson:"a1u6-l6", level:2, q:"Two colleagues keep talking while you try to add a point at a fast-moving team lunch. What is your best move?", options:[
     {t:"Wait for a full minute of silence, however long that takes, so you don’t interrupt", why:"In a lively group, it may never come."},
     {t:"Start in the middle of someone’s word, so you don’t lose your chance", why:"That is a competitive interruption."},
     {t:"At the end of a sentence, lean in and say, “Can I add something?”", ok:true, why:"It uses a transition point and a short opener."},
     {t:"Give up and say nothing", why:"Your point is lost."}]},
   {id:"a1u6-cp08", lesson:"a1u6-l7", level:2, q:"You have chatted with a neighbor for twenty minutes and need to leave. Which ending is kind and complete?", options:[
     {t:"Keep listening for another hour out of politeness, even though you need to go", why:"You can end kindly."},
     {t:"“Bye.”", why:"It is too sudden, with no reason or thanks."},
     {t:"Walk off while they are speaking", why:"This is abrupt and can hurt the other person."},
     {t:"“Well, I should start dinner. Lovely to catch up! See you on Monday. Bye!”", ok:true, why:"It has a pre-closing, a reason, thanks, a plan and a goodbye."}]},
   {id:"a1u6-cp09", lesson:"a1u6-l8", level:2, q:"At a party, three people are in a loose circle with a gap, talking about a concert. You saw it too. What should you do first?", options:[
     {t:"Stand at the gap, listen, then add to the concert topic", ok:true, why:"You join their topic first, before you introduce yourself."},
     {t:"Start a new topic you prefer", why:"It pushes their topic aside."},
     {t:"Wait outside the group all evening", why:"The open circle invites you."},
     {t:"Introduce yourself fully before anything else", why:"A long introduction can stop their conversation."}]},
   {id:"a1u6-cp10", lesson:"a1u6-l9", level:2, q:"You call a garage. Which first line is clearest?", options:[
     {t:"“Hi, it’s me.”", why:"They may not know who “me” is."},
     {t:"“Hi, this is Omar Saleh. I left a gray van for new tires. Is it ready?”", ok:true, why:"Who, which car and why you are calling."},
     {t:"“Hello, is it ready?”", why:"They don’t know who you are or what “it” is."},
     {t:"“Hello, how’s your day going? Busy? I bet you get a lot of calls in the morning.”", why:"Fine for friends, but the reason should come early."}]},
   {id:"a1u6-cp11", lesson:"a1u6-l10", level:3, q:"Your new colleague never says “mm-hm” while you talk, and you start to think he is uninterested. What is the best response?", options:[
     {t:"Decide he doesn’t like you", why:"This is a quick judgment based on one habit."},
     {t:"Tell him he should say “mm-hm” more often, so people know he is listening", why:"It judges his habit before you understand it."},
     {t:"Observe other signs, think of possible reasons, and ask if it’s unclear", ok:true, why:"Quiet listening can show respect or concentration."},
     {t:"Stop talking to him", why:"The misunderstanding stays."}]},
   {id:"a1u6-cp12", lesson:"a1u6-l11", level:2, q:"You compare two role-plays. Which note is most useful for your next practice?", options:[
     {t:"“The second one was better.”", why:"It is too general to act on."},
     {t:"“I sounded nervous.”", why:"It describes a feeling, not a habit you can practice."},
     {t:"“The first one was longer than the second one.”", why:"Length isn’t the goal."},
     {t:"“No questions in either take. Next: ask back.”", ok:true, why:"You can count it, and it names one next step."}]}
  ],
  lessons:[
  /* ===================== LESSON 1 · Turns, pairs and repair ===================== */
  {id:"a1u6-l1", title:"Turns, answer pairs and repair", minutes:45,
   hook:{q:"In everyday conversation, how long is the usual silence between one person finishing and the next person starting?", options:["About two seconds","About one second","About a fifth of a second","There is no gap: people talk over each other most of the time"], answer:2,
     reveal:"**About a fifth of a second.** In a 2009 study, Tanya Stivers and colleagues timed answers to yes/no questions in ten languages from five continents. The average gap was about 0.2 seconds, and the most common gap was zero. Overlap was usually short. So the next speaker must start getting ready **before** the first speaker stops. This lesson shows how people manage that, and how they fix small problems along the way."},
   goals:[
     "Record a short starting role-play, to compare with at the end of the unit",
     "Explain how listeners know when a turn is ending, and why gaps are so short",
     "Recognize answer pairs, and the signs that an answer will be “no”",
     "Fix a misunderstanding with the most specific repair you can"
   ],
   learn:[
    {h:"Your starting recording", body:[
      {lead:"This unit is about everyday conversation: the back-and-forth talk you have with friends, neighbors, colleagues and strangers."},
      "Before you learn anything new, record a short role-play. You will record the same one in lesson 11 and compare the two takes. Don’t practice first.",
      "**How it works:** the Speaking Lab records only you. The other person’s lines are written on the card above the Record button. Read each line (silently is fine), then answer out loud as yourself. Your recording will have short gaps while you read. That is normal.",
      "**The scene:** you are at a one-day workshop. In the coffee break, a stranger called Jordan sits next to you. Talk for about 2 minutes in total, including reading time.",
      {lab:"speak", task:"a1u6-l1-s0", textLabel:"Your card", t:"Starting recording: coffee break with Jordan", prompt:"Role-play a coffee-break chat with Jordan, a stranger at a workshop. Read each of Jordan’s lines on the card and answer out loud as yourself, without long pauses: greet Jordan and give your name, answer with more than a word or two, react to Jordan’s news, ask at least one question, and close politely. Speak for about 2 minutes, including reading time. Don’t practice first.", seconds:120, text:"**Role-play: a coffee break at a one-day workshop.** You haven’t met Jordan before. Read each line (silently is fine), then answer out loud as yourself.\n\n**1. Jordan:** “Hi! Is this seat free? I’m Jordan, by the way.”\n\n**2. Jordan:** “So, what brings you to this workshop?”\n\n**3. Jordan:** “Oh, nice. I almost didn’t come today. I was up half the night helping my daughter finish a science project.”\n\n**4. Jordan:** “It was a volcano. There’s baking soda all over the kitchen. What about you? Are you more of a busy-weekend person or a quiet-weekend person?”\n\n**5. Jordan:** “Oh, it looks like the next session is starting.”\n\n**Now close the conversation politely.**", rubric:["I greeted Jordan and gave my name","My answers were more than one or two words","I asked Jordan at least one question of my own","I reacted to Jordan’s news about the science project","I started each answer without a long silence after reading the line","I ended the conversation politely, not suddenly"]},
      "Play your take once. Check off only the points you can really hear. Keep it: you will need it in lesson 11."
    ]},
    {h:"A conversation is made of turns", body:[
      "A **turn** is one person’s stretch of talk, from a single “Yeah?” to a long story. Researchers who study recorded everyday talk call their field **conversation analysis**. Its founders, Harvey Sacks, Emanuel Schegloff and Gail Jefferson, described in 1974 how people share turns with very little silence and very little overlap. The idea is called [[turn-taking]]; the entry {{seminar-discussion}} applies it to seminars.",
      "Turns are built from units: a sentence, a phrase, or even one word. At the end of each unit there is a [[transition-point|transition point]], a moment where another person could start. Listeners hear these points coming. Four signals help them:",
      {list:[
        "**Grammar:** the sentence is complete. “I went to the market and…” is not finished; “I went to the market” could be.",
        "**Intonation:** the voice falls at the end of a statement, or rises on many questions (see {{intonation-for-clarity}}).",
        "**Eyes:** many speakers look at the listener as they finish (see {{eye-contact}}).",
        "**Content:** a question, an invitation or the end of a story makes an answer expected."
      ]},
      "Because listeners predict the end, the [[turn-gap]] is very short: about 0.2 seconds on average in the Stivers study. Planning a reply takes longer than that, so people start planning while the other person is still talking.",
      {tip:"If you need more time to think in English, that is normal. Fill the gap with a short starter that shows you are answering: “Hmm, good question…”, “Let me think…”, “Well, it depends.” Lesson 6 has more of these."}
    ]},
    {h:"Pairs that belong together", body:[
      "Many turns come in pairs. A greeting expects a greeting back. A question expects an answer. An invitation expects a yes or a no. Conversation analysts call these [[adjacency-pair|adjacency pairs]]: the first part makes one kind of second part expected next. If the second part doesn’t come, people notice. Think of a “Hi!” that gets no reply.",
      {table:[["First part","Expected second part"],["Greeting: “Hi, Mira!”","Greeting: “Oh, hi!”"],["Question: “Is this seat free?”","Answer: “Yes, go ahead.”"],["Offer: “Want some tea?”","Accept or decline"],["Invitation: “Lunch on Friday?”","Accept or decline"],["Thanks: “Thanks for your help.”","Response: “You’re welcome.” or “No problem.”"]]},
      "Some second parts are easy to give, like accepting or agreeing. Others are harder, like saying no or disagreeing. The harder one is called a [[dispreferred-response|dispreferred response]]. People usually deliver it differently:",
      {list:[
        "It comes **later**, after a short pause, “um” or “well”.",
        "It is **softened**: “I’d love to…”, “That’s kind of you…”.",
        "It has a **reason**: “…but I have a dentist appointment.”",
        "It often has an **offer**: “Can we do next week instead?”"
      ]},
      "The timing data agree. In all ten languages in the Stivers study, answers that confirmed (“yes”, “that’s right”) came faster on average than answers that didn’t. So listeners hear a delay as a sign that “no” may be coming. If you only need time to think, say so (“Let me check my calendar”), so your pause isn’t heard as a refusal."
    ]},
    {h:"Find the pairs", body:[
      {h:"Your turn 1"},
      "Read the conversation. In your notes, write the **three** adjacency pairs (first part and second part). Then answer: which reply is dispreferred, and which **three** signs show it?",
      {ex:"1 Ayesha: Hi, Ben!\n2 Ben: Oh, hi, Ayesha.\n3 Ayesha: Are you coming to Sam’s farewell lunch on Friday?\n4 Ben: Um… well… I’d love to, but I have a dentist appointment at one.\n5 Ayesha: Oh, that’s a shame. Do you want me to save you a piece of cake?\n6 Ben: Yes, please!", label:"Your turn 1: the farewell lunch"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:[
        "**Greeting and greeting:** lines 1 and 2.",
        "**Invitation and decline:** lines 3 and 4.",
        "**Offer and accept:** the second sentence of line 5, and line 6."
      ]},
      "Line 4 is dispreferred. The signs are the **delay** (“Um… well…”), the **softener** (“I’d love to”) and the **reason** (the dentist). Compare line 6: the acceptance comes at once, short and simple.",
      "Ayesha’s “Oh, that’s a shame” shows she understood the “no” without any trouble. The delay and the reason made the refusal easy to hear and easy to accept."
    ]},
    {h:"Repair: fixing trouble as you go", body:[
      "Problems happen in every conversation: a word is lost in noise, a name is new, someone uses the wrong word. The ways people fix these problems are called [[we-repair|repair]]. There are two main kinds.",
      {list:[
        "[[self-repair|Self-repair]]: the speaker fixes their own words. “I’ll see you Tuesday, sorry, Thursday.” In 1977, Schegloff, Jefferson and Sacks observed that speakers get the first chance to fix their own trouble, and most trouble is fixed this way, often in the same turn.",
        "[[other-initiated-repair|Other-initiated repair]]: the listener signals a problem, and the speaker fixes it. “Sorry, Tuesday or Thursday?”"
      ]},
      "Other-initiated repair is common. Mark Dingemanse and colleagues (2015) studied everyday conversations in 12 languages. On average, a listener asked for repair about **once every 1.4 minutes**. Asking is a normal part of talk, not a sign of poor English.",
      "They found three main ways to ask:",
      {table:[["Way to ask","Example","What it tells the speaker"],["[[open-repair-request|Open request]]","“Sorry?” “Huh?” “Pardon?”","“Something went wrong,” but not what"],["Specific request","“Sorry, what time?” “Next to the what?”","Which part was missed"],["[[candidate-understanding|Check a guess]]","“The twentieth?” “You mean the one by the door?”","What you think you heard, to confirm"]]},
      "In all 12 languages, people preferred the **most specific** way they could. A specific request saves time: the speaker repeats only the missing part, instead of the whole turn."
    ]},
    {h:"Label the repairs", body:[
      {h:"Your turn 2"},
      "Chidi is collecting a prescription for his mother. Read the conversation. In your notes, label each numbered repair: **self-repair**, **open request**, **specific request** or **check a guess**. Then write a more specific version of repair 2, for a pharmacist who heard “March 3rd” but missed the year.",
      {ex:"Chidi: Hi, I’m picking up a prescription for my mother, Grace Obi… (1) sorry, Grace Okafor.\nPharmacist: Okay. And her date of birth?\nChidi: March 3rd, 1958.\nPharmacist: (2) Sorry?\nChidi: March 3rd. Nineteen fifty-eight.\nPharmacist: Thanks. It’ll be ready at the side window in twenty minutes.\nChidi: (3) At which window?\nPharmacist: The side window.\nChidi: (4) The one next to the exit?\nPharmacist: That’s it.", label:"Your turn 2: at the pharmacy"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {ol:[
        "**Self-repair.** Chidi fixes his own words in the same turn.",
        "**Open request.** “Sorry?” shows a problem but not which part.",
        "**Specific request.** “At which window?” asks only for the missing part.",
        "**Check a guess.** Chidi offers what he thinks is meant and asks the pharmacist to confirm."
      ]},
      "A more specific repair 2: “March 3rd, and what year?” or “Sorry, March 3rd, nineteen fifty…?” The pharmacist gets the missing part without asking Chidi to repeat everything."
    ]},
    {h:"Repair out loud", body:[
      "Repair works in both directions. When **you** miss something, ask for the exact part: “Sorry, what time?” When **they** miss something you said, don’t just say it again louder. Try one of these:",
      {list:[
        "**Say it another way:** “Logistics. I organize how products get from factories to stores.”",
        "**Slow down and break it up:** say names and numbers in small groups (see {{names-numbers-spelling}}).",
        "**Spell it or give a hint:** “Okafor: O, K, A, F, O, R.” “Okafor, like ‘OK’ plus ‘for’.”"
      ]},
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u6-l1-s1", textLabel:"Your card", t:"Your turn 3: quick, specific repairs", prompt:"Read each line on the card. In Part A, part of the line is lost: ask for only that part, or check a guess. In Part B, the other person didn’t understand you: fix it with different words, slower, or spelled. Take about one minute in total.", seconds:60, text:"**Part A: part of the line is lost. Ask for only that part.**\n\n1. “The team lunch moved to [noise] o’clock.”\n\n2. “Can you send the file to [noise] before Friday?”\n\n3. “The bus leaves from the stop next to the [noise].”\n\n4. “The deadline is the twent[noise], so we have about two weeks.” (Check a guess.)\n\n**Part B: they didn’t understand you. Fix it.**\n\n5. You said, “I work in logistics.” They say: “Sorry, you work in what?”\n\n6. You said your full name. They say: “Sorry, I didn’t catch your name.”", rubric:["In Part A, each question asked only for the missing part","For line 4, I checked a guess, like “The twentieth?”","In line 5, I explained my work in different words instead of saying it louder","In line 6, I said my name slowly and spelled it or gave a hint"], model:"Sorry, the lunch moved to what time?"},
      "Play it back. Did each question ask for the missing piece only? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. “Sorry, what time?”\n2. “Sorry, send it to who?”\n3. “Next to the what?”\n4. “The twentieth? Two weeks from today?”\n5. “Logistics. I plan how products get from factories to stores, like deliveries and warehouses.”\n6. “It’s Ana Duarte. Ana, A-N-A, and Duarte, D-U-A-R-T-E.”", label:"Model answer to Your turn 3"},
      "Notice how short the Part A questions are. In everyday talk, “Send it to who?” is normal and polite enough with “Sorry”. In line 5, the new words do the work, not a louder voice. If your take used “Sorry?” or “What?” for every line, record it again with specific questions."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Waiting for a long silence before you speak","Listen for the end of the sentence and the falling voice; start soon after"],["Saying a plain “no” at once to an invitation","Soften it, give a reason, offer another time if you want one"],["Pausing to think, so the other person hears a “no”","Say that you are thinking: “Let me check…”"],["Saying “Sorry?” every time","Ask for the exact part you missed"],["Pretending to understand","Ask early. Repair is normal in every language."],["Repeating the same word louder","Say it another way, slow down, or spell it"]]},
      "You met the [[turn-gap]] in Unit 5, and [[backchannel|backchannels]] in Unit 2. Lesson 5 of this unit goes deeper into how listeners show interest."
    ]},
    {h:"Key words", body:[
      {terms:["transition-point","adjacency-pair","dispreferred-response","self-repair","other-initiated-repair","open-repair-request","candidate-understanding"]}
    ]}
   ],
   try:[
    {id:"a1u6-l1-x1", after:1, type:"mcq", q:"In the 2009 study of ten languages by Stivers and colleagues, what was the average gap between a question and its answer?", options:[
      {t:"About 0.2 seconds", ok:true, why:"The average was about a fifth of a second, and the most common gap was zero."},
      {t:"About two seconds", why:"That would feel like a long silence in most conversations."},
      {t:"About one second in English, but very different in other languages", why:"All ten languages were close together, within about a quarter of a second of the average."},
      {t:"There was no gap, because people mostly overlapped", why:"Overlap was usually brief. People avoided both overlap and long silence."}]},
    {id:"a1u6-l1-x2", after:1, type:"mcq", q:"How can the next speaker start so quickly after the first speaker stops?", options:[
      {t:"They wait for silence, then answer fast", why:"A fifth of a second is too short to start planning a reply."},
      {t:"They predict where the turn will end and plan while listening", ok:true, why:"Grammar, intonation, eyes and content show the end coming, so planning starts early."},
      {t:"They start talking before the other person has finished, on purpose", why:"Most quick starts aren’t interruptions. They come at the end of a turn."},
      {t:"They always use the same answers", why:"Answers change with every conversation."}]},
    {id:"a1u6-l1-x3", after:2, type:"match", q:"Match each first part with the second part it makes expected.", pairs:[
      ["“Morning, Lin!”","“Morning!”","A greeting expects a greeting."],
      ["“Is the printer working?”","“Yes, it’s fixed now.”","A question expects an answer."],
      ["“Want me to carry that?”","“Oh, thanks, that would help.”","An offer expects acceptance or a decline."],
      ["“Thanks for waiting.”","“No problem.”","Thanks expects a response."],
      ["“Sorry I’m late.”","“Don’t worry about it.”","An apology expects a response that accepts it."]]},
    {id:"a1u6-l1-x4", after:2, type:"spot", q:"Kenji invites two colleagues to his birthday dinner. Tap the parts that signal a “no” is coming.", ask:"signals a “no”", parts:[
      "Kenji: “Dinner at my place on Saturday?” Femi: ",
      {t:"“Yes!",flag:false, why:"It is a quick, short acceptance."}," ",
      {t:"I’ll bring dessert.”",flag:false, why:"She accepts and makes an offer, with no sign of a refusal."},
      " Rosa: ",
      {t:"“Oh… hmm…",flag:true, why:"A delay often comes before a dispreferred answer."}," ",
      {t:"that’s so kind of you,",flag:true, why:"Appreciation first is a typical softener before a “no”."}," ",
      {t:"but my parents are visiting that weekend.",flag:true, why:"A reason usually comes with a refusal."}," ",
      {t:"Happy birthday, though!”",flag:false, why:"It is a friendly closing, and it doesn’t signal the refusal itself."}]},
    {id:"a1u6-l1-x5", after:2, type:"mcq", q:"Your manager asks, “Can you take the Friday shift?” You need to check your calendar first. What is the best reply?", options:[
      {t:"Say nothing for a few seconds while you think", why:"A long silence is often heard as a “no” coming."},
      {t:"“No.”", why:"You don’t know yet, and a bare “no” sounds abrupt."},
      {t:"“Let me check my calendar and tell you in a minute.”", ok:true, why:"It explains the delay, so it isn’t heard as a refusal."},
      {t:"“Yes,” and check later", why:"You may have to take it back, which is harder."}]},
    {id:"a1u6-l1-x6", after:5, type:"sort", q:"Who starts each repair: the speaker or the listener?", buckets:["Self-repair (speaker)","Other-initiated (listener)"], items:[
      {t:"“It’s on the third floor, no, the fourth.”", b:0, why:"The speaker fixes their own words."},
      {t:"“Sorry, which floor?”", b:1, why:"The listener asks for the missing part."},
      {t:"“I met her in 2019, I mean 2018.”", b:0, why:"The speaker corrects the year."},
      {t:"“Pardon?”", b:1, why:"The listener signals a problem."},
      {t:"“You mean the new manager?”", b:1, why:"The listener checks a guess."},
      {t:"“Bring the blue form, the green one, sorry.”", b:0, why:"The speaker fixes the color."}]},
    {id:"a1u6-l1-x7", after:5, type:"match", q:"Match each repair to its type.", pairs:[
      ["“Huh?”","Open request","It signals a problem but not where."],
      ["“Meet at the what?”","Specific request","It asks for one missing part."],
      ["“You said Gate 12?”","Checking a guess","It offers what the listener thinks they heard."],
      ["“Ten, sorry, eleven people.”","Self-repair","The speaker fixes their own number."]]},
    {id:"a1u6-l1-x8", after:5, type:"mcq", q:"A colleague says, “The training is in room [noise] at nine.” You heard everything except the room. Based on the 2015 study, which repair do people usually prefer?", options:[
      {t:"“Sorry?”", why:"It works, but the colleague may repeat the whole sentence. People prefer the most specific way."},
      {t:"“Can you repeat everything more slowly, please?”", why:"You only missed the room. This asks for more than you need."},
      {t:"Nodding and asking someone else later", why:"Pretending to understand delays the problem, and you may go to the wrong room."},
      {t:"“Sorry, which room?”", ok:true, why:"It asks for only the missing part, so the fix is quick."}]},
    {id:"a1u6-l1-x9", after:8, type:"mcq", q:"You say, “I’m a sonographer.” The other person looks confused and says, “A what?” What helps most?", options:[
      {t:"“I do ultrasound scans at the hospital.”", ok:true, why:"Different, simpler words fix the problem."},
      {t:"Say “sonographer” again, a little louder and more slowly this time", why:"Louder and slower doesn’t help if the word itself is new to them."},
      {t:"Change the topic", why:"The other person still doesn’t know what you do."},
      {t:"“It’s a very common job these days, lots of people do it.”", why:"That doesn’t say what the job is."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Listen for the turn endings", how:[
       "In one conversation, or a podcast or TV interview, notice how fast people start after each other.",
       "Notice one “no” or disagreement. Was it delayed, softened, or given a reason?"]},
     {t:"Use one specific repair", how:[
       "The next time you miss part of what someone says, ask for just that part: “Sorry, what time?”, “Which room?”, “You mean the…?”",
       "Notice how quickly the problem is fixed."]},
     {t:"Reflect", how:[
       "Did I start my turns soon after the other person finished, or wait for a long silence?",
       "When I had to say no, did I soften it and give a reason?",
       "Did I ask for repair early, and as specifically as I could?"]}],
    proof:"A starting recording, notes on one real “no” you heard, and one specific repair you used."},
   read:[{book:"commprac", where:"Chapter 12 “Nonverbal Communication”, Section 12.6 “Six Purposes of Nonverbal Communication”", note:"Includes how the body signals “your turn now” and “I’m not done speaking”."}]
  },
  /* ===================== LESSON 2 · Opening ===================== */
  {id:"a1u6-l2", title:"Starting a conversation", minutes:40,
   hook:{q:"Researchers asked commuters to talk to a stranger on their train or bus. Before the ride, what did most people predict?", options:["Talking would be more pleasant than sitting alone","Talking would be less pleasant than sitting alone","The stranger would start the conversation","They would get no work done either way"], answer:1,
     reveal:"**Less pleasant.** Nicholas Epley and Juliana Schroeder (2014) found the opposite. Commuters who talked to a stranger reported a more positive ride than those who sat alone, and they were no less productive. People expected others to be unwilling to talk, but most were happy to. Starting is usually the hardest part. This lesson gives you simple ways to do it."},
   goals:[
     "Explain why starting a conversation usually feels harder than it is",
     "Open with a comment or question about the shared situation",
     "Introduce yourself with your name and one detail the other person can use",
     "Catch and use the other person’s name, and open warmly with people you already know"
   ],
   learn:[
    {h:"Why starting feels harder than it is", body:[
      {lead:"Most people worry more about starting a conversation than they need to."},
      "In the commuter study, people predicted that others would not want to talk. They were wrong: most people were willing, and both sides enjoyed it. In a lab study by the same researchers, the people who were approached enjoyed the conversation as much as the people who started it.",
      "A second finding helps after the conversation. Erica Boothby and colleagues (2018) paired strangers for short conversations, then asked each person two questions: “How much did you like your partner?” and “How much do you think your partner liked you?” People **underestimated** how much their partner liked them. The researchers called this the [[liking-gap|liking gap]]. Among first-year students sharing college housing, it lasted for several months.",
      {key:"The other person is often more open, and likes you more, than you expect."},
      "This doesn’t mean everyone wants to talk all the time. Look for signals first. Headphones, a book, a fast walk or a closed posture usually mean “not now”. In some places and situations, people rarely chat with strangers, for example on a quiet train. If a short reply comes back, smile and let it go. Lesson 10 looks at these differences."
    ]},
    {h:"The parts of an opening", body:[
      "Most openings with a new person follow the same simple path:",
      {ol:[
        "**Greet:** “Hi.” “Morning.” A smile does part of the work.",
        "**Open:** make a comment or ask a question about something you both share right now.",
        "**Introduce yourself:** give your name and one useful detail.",
        "**Get their name and use it once:** “Nice to meet you, Samir.”",
        "**Ask a first question** that they can answer easily."
      ]},
      "The order can change. Sometimes you open first and introduce yourselves later, or not at all, as in a short chat in a line at a store.",
      {ex:"Before: Priya joins a neighborhood clean-up. She stands next to a man filling a bag and says nothing for ten minutes. Then: “Hello. What is your job?” He answers, “Uh, I’m an electrician,” and the talk stops.\n\nAfter: “Hi! They gave us a lot of bags, didn’t they?” He laughs: “I think they expect us to find a lot.” “I’m Priya, by the way. I live just up the hill.” “Marco. Nice to meet you.” “You too, Marco. Have you done one of these before?”", label:"Worked example: the clean-up, before and after"},
      "In the second version, Priya opens with something they both see, gives her name and a detail (“up the hill”), uses his name, and asks an easy question about the event. Her question about his job wasn’t wrong, but as a first line it felt like a form to fill in."
    ]},
    {h:"Openers that work", body:[
      "The easiest opener is a [[situational-opener|situational opener]]: a comment or question about the place, the event or the moment you share. It needs no special skill, and the other person can always answer it.",
      {table:[["Kind","Examples"],["A comment on the situation","“Busy today, isn’t it?” “This is a great view.” “The music’s a bit loud!”"],["A small question or request","“Do you know if this line is for tickets?” “Is anyone sitting here?”"],["Asking their opinion","“Have you tried the soup? Is it any good?” “What did you think of the first talk?”"],["Noticing a choice they made","“Is that the new library app? Is it worth getting?”"]]},
      "Openers that often go wrong:",
      {list:[
        "**Comments on someone’s body, looks or accent**, even kind ones. With a stranger, they can feel personal.",
        "**Heavy or private questions** (“Are you married?” “How much do you earn?”).",
        "**Long, rehearsed lines.** People can tell, and they have nothing easy to answer.",
        "**Complaints about people nearby.** The listener may know them."
      ]},
      {h:"Your turn 1"},
      "Each opener below is weak. In your notes, rewrite each one as a situational opener for that place.",
      {ol:[
        "At a friend’s birthday party, to a guest you don’t know: “Hello. Where are you from?”",
        "In a long line at the post office: “I hate waiting.”",
        "On the first evening of a pottery class: “You look very artistic.”",
        "At a work conference, during the coffee break: “Hi. What’s your salary range?”"
      ]},
      "Possible answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1** (examples; many others work).",
      {ol:[
        "“Hi! How do you know Mai?” This uses the one thing every guest shares: the host. “Where are you from?” can feel like a question about belonging, especially for people who are often asked it.",
        "“This line is moving slowly today. Do you know if there’s a machine for stamps?” It is the same situation, but with a question the other person can answer.",
        "“Have you done pottery before? I have no idea what I’m doing.” It is about the class, not the person’s looks, and a little honesty invites a reply.",
        "“Hi. What did you think of the first session?” Money is private in many places. The event is shared."
      ]}
    ]},
    {h:"Introducing yourself", body:[
      "A name alone gives the other person nothing to say next. Add **one detail** that links you to the situation or invites a question:",
      {list:[
        "“I’m Tomás. I’m Lena’s neighbor, the one with the noisy dog.”",
        "“I’m Aiko. I joined the finance team last month, so everything’s still new.”",
        "“I’m Kwame. I’m here because my sister is running in the race.”"
      ]},
      "**Names.** Say yours clearly, a little slower than the rest. Many people miss a name the first time, so give it again if you see a puzzled face (see {{names-numbers-spelling}}). When you hear their name, say it back once: “Nice to meet you, Samir.” If you didn’t catch it, ask at once. “Sorry, how do you say your name?” is much easier now than in twenty minutes.",
      {tip:"“What do you do?” is fine in many places, but some people don’t like to be defined by work, and some aren’t working. A wider version works for everyone: “What keeps you busy these days?”"}
    ]},
    {h:"Write your introduction", body:[
      {h:"Your turn 2"},
      "Write a short introduction (two sentences, about 10 seconds) for each setting: your name plus one detail that gives the other person something to ask about.",
      {ol:[
        "A colleague from another department, at a training day",
        "A new neighbor, at the mailboxes",
        "Another parent or guest, at a child’s birthday party"
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. “Hi, I’m Rania. I’m in customer support, so I’m the person who answers when the website breaks.”\n2. “Hello! I’m Ji-ho, from apartment 3B. I moved in on Saturday, so I’m still learning where everything is.”\n3. “Hi, I’m Dev, Arjun’s dad. Arjun and your daughter are in the same swimming class, I think.”", label:"Model answers to Your turn 2"},
      "Each detail invites an easy question: “Oh, so what breaks most often?”, “How do you like the building so far?”, “Oh, which class?” Check your own: could a stranger ask you something from your detail?"
    ]},
    {h:"Opening with people you already know", body:[
      "With colleagues, classmates and neighbors you already know, the best opener often comes from **memory**: something they told you last time.",
      {list:[
        "“How did the move go?”",
        "“Was your daughter’s school concert good?”",
        "“Did you finish that report in the end?”"
      ]},
      "Remembering shows that you listened. It also gives the other person an easy story to tell. If you remember nothing, a general question works: “How was your weekend?” Then follow up on the answer (lesson 4).",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u6-l2-s1", textLabel:"Your card", t:"Your turn 3: three openings", prompt:"For each of the three scenes on the card, say an opener out loud about the shared situation. In scenes 1 and 2, introduce yourself with one detail. In scene 3, open with something Hana told you. Then read each reply and answer it with a comment or a question, using the person’s name at least once. Take about 90 seconds in total, including reading time.", seconds:90, text:"**Scene 1.** A neighborhood clean-up by the river. A stranger is picking up litter next to you. Open, and introduce yourself.\n\n**Reply:** “Nice to meet you! I’m Samir. I live in the blue house on the corner.”\n\n**Scene 2.** The first evening of a cooking class. The person next to you is reading the recipe card. Open, and introduce yourself.\n\n**Reply:** “Nice to meet you! I’m Ines. I’ve never made pasta from scratch. Have you?”\n\n**Scene 3.** Your colleague Hana is back after a week off. Last time, she told you she was moving apartments. Open.\n\n**Reply:** “Tiring, but we’re in! We’re still living out of boxes, though.”", rubric:["Each opener was about the shared situation, not the person’s looks","In scenes 1 and 2, I gave my name and one detail","I used the other person’s name at least once","In scene 3, I asked about Hana’s move","After each reply, I made a comment or asked a question"], model:"Hi! There’s a lot more litter than I expected. I’m Leila, by the way."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Scene 1: “Hi! There’s a lot more litter than I expected. I’m Leila, by the way. I just moved in on Elm Street.” … “Nice to meet you, Samir. The blue house with the big tree? I walk past it every day.”\n\nScene 2: “Hi! This recipe looks long. I’m Leila.” … “Nice to meet you, Ines. Never! I’ve only made it from a packet. Do you cook a lot?”\n\nScene 3: “Hana! Welcome back. How did the move go?” … “Oh, the boxes stage. Which room are you unpacking first?”", label:"Model answer to Your turn 3 (about 90 seconds with reading)"},
      "Notice that every reply ends with something easy to answer. If your take had a long silence after a reply, try the scene again with a comment plus a question."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Waiting until you have a perfect first line","Comment on what you both see or share"],["Starting with personal questions or comments on looks","Start with the place, the event or the moment"],["Giving only your name","Add one detail the other person can ask about"],["Not catching a name and hoping it won’t matter","Ask at once: “Sorry, how do you say your name?”"],["Treating a short reply as rejection","People often warm up after a minute; if not, let it go kindly"]]}
    ]},
    {h:"Key words", body:[
      {terms:["situational-opener","liking-gap"]},
      "Unit 5 covers the face, eyes and distance you bring to an opening: see {{eye-contact}} and {{personal-space-distance}}."
    ]}
   ],
   try:[
    {id:"a1u6-l2-x1", after:0, type:"mcq", q:"In Epley and Schroeder’s 2014 commuter study, what happened to people who talked to a stranger?", options:[
      {t:"They had a less pleasant ride, as they had expected", why:"They had expected that, but the result was the opposite."},
      {t:"Only people who knew each other enjoyed it", why:"The partners were strangers."},
      {t:"Most strangers refused to talk", why:"Most people were willing to talk."},
      {t:"They reported a more positive ride than people who sat alone", ok:true, why:"They were also no less productive."}]},
    {id:"a1u6-l2-x2", after:0, type:"mcq", q:"After a first conversation, Ade thinks, “She probably found me boring.” What does the liking gap research suggest?", options:[
      {t:"Ade is probably right; first impressions are accurate", why:"The research found the opposite tendency."},
      {t:"He should not talk to new people", why:"The research suggests the worry is usually too strong."},
      {t:"His partner probably liked him more than he thinks", ok:true, why:"People tend to underestimate how much their partners like them."},
      {t:"The gap only appears in long conversations", why:"It appeared after short, five-minute conversations too."}]},
    {id:"a1u6-l2-x3", after:0, type:"sort", q:"Which signals usually mean “happy to chat”, and which usually mean “not now”?", buckets:["Probably open to a chat","Probably “not now”"], items:[
      {t:"Wearing headphones and looking at a screen", b:1, why:"Headphones are a common “not now” sign."},
      {t:"Looking around, catching your eye and smiling", b:0, why:"Eye contact and a smile invite talk."},
      {t:"Walking fast toward the exit", b:1, why:"They are busy or in a hurry."},
      {t:"Standing alone at a party with a drink", b:0, why:"At a social event, most people are glad to be included."},
      {t:"Answering in one word and turning back to a book", b:1, why:"Short replies plus turning away usually mean “not now”."}]},
    {id:"a1u6-l2-x4", after:1, type:"order", q:"Put a typical opening with a stranger in order.", items:[
      {t:"“Hi!”", why:"A greeting comes first."},
      {t:"“The music’s great tonight, isn’t it?”", why:"Then comes a comment about the shared situation."},
      {t:"“I’m Ines, by the way. I came with my cousin.”", why:"Then give your name and one detail."},
      {t:"“Nice to meet you, Paolo.”", why:"Use their name once you hear it."},
      {t:"“So how do you know the band?”", why:"An easy first question keeps it going."}]},
    {id:"a1u6-l2-x5", after:2, type:"sort", q:"Which openers are situational, and which are risky with a stranger?", buckets:["Situational opener","Risky opener"], items:[
      {t:"“Is this the line for the 42 bus?”", b:0, why:"It is a small question about the shared situation."},
      {t:"“You have beautiful eyes.”", b:1, why:"A comment on someone’s looks can feel personal from a stranger."},
      {t:"“Have you tried the dumplings? Are they good?”", b:0, why:"It asks for an opinion about something you share."},
      {t:"“Are you married?”", b:1, why:"It is a private question."},
      {t:"“What a view from up here!”", b:0, why:"It is a comment on what you both see."},
      {t:"“Your accent is interesting. Where are you really from?”", b:1, why:"It can make someone feel they don’t belong."}]},
    {id:"a1u6-l2-x6", after:3, type:"mcq", q:"You are sitting next to a stranger at a wedding dinner. Which opener is likely to work best?", options:[
      {t:"“What do you think of the bride’s dress?”", why:"An opinion question about someone’s appearance can be risky."},
      {t:"“How do you know the couple?”", ok:true, why:"Every guest shares this, and anyone can answer it."},
      {t:"“How old are you?”", why:"It is too personal for a first question."},
      {t:"Wait for them to speak first, however long it takes", why:"You may wait all evening. Most people are glad when someone starts."}]},
    {id:"a1u6-l2-x7", after:4, type:"spot", q:"Tap the details in these introductions that give the listener something easy to ask about.", ask:"gives something to ask about", parts:[
      {t:"“Hi, I’m Nadia.",flag:false, why:"A name alone gives little to ask about."}," ",
      {t:"I teach the beginners’ swimming class here.”",flag:true, why:"The listener can ask about the class or swimming."},
      " ", {t:"“I’m Oleg.”",flag:false, why:"It is only a name."}," ",
      {t:"“Hello, I’m Yusuf. I’m the one who brought the giant cake.”",flag:true, why:"It gives an easy, friendly hook: “Did you make it?”"}," ",
      {t:"“My name is Carmen and I am here.”",flag:false, why:"“I am here” adds nothing the listener can use."}]},
    {id:"a1u6-l2-x8", after:4, type:"mcq", q:"A new colleague tells you her name, but you don’t catch it. What is the best thing to do?", options:[
      {t:"Smile and avoid using her name for the rest of the week", why:"It gets harder to ask the longer you wait."},
      {t:"Ask someone else later", why:"That is possible, but asking her now is quicker and friendlier."},
      {t:"Give her a nickname", why:"Using a name she didn’t choose can feel disrespectful."},
      {t:"Ask at once: “Sorry, how do you say your name?”", ok:true, why:"Asking at once is normal and shows you care about getting it right."}]},
    {id:"a1u6-l2-x9", after:7, type:"mcq", q:"Last week, your neighbor said her son had a job interview. Today you meet her at the mailboxes. Which opener is warmest?", options:[
      {t:"“Hi. Nice weather.”", why:"It is friendly, but it misses a chance to show you remembered."},
      {t:"“Hi. Did your son fail the interview?”", why:"This assumes a bad result."},
      {t:"“Hi! How did your son’s interview go?”", ok:true, why:"Remembering what she told you shows you listened."},
      {t:"Say nothing, in case she doesn’t want to talk about it", why:"A friendly question gives her the choice."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Open one conversation with a situational opener", how:[
       "Choose a low-risk place: a line, a waiting room, a class, a team event.",
       "Check the signals first. If the person looks open, comment on or ask about something you both share.",
       "If it goes well, introduce yourself with one detail."]},
     {t:"Open with memory", how:[
       "With someone you know, start with something they told you last time."]},
     {t:"Reflect", how:[
       "Did the other person respond more warmly than I expected?",
       "Did my opener use the shared situation?",
       "Did I catch their name and use it once?"]}],
    proof:"Notes on one conversation you started: your opener, the reply and what happened next."},
   read:[{book:"commprac", where:"Chapter 1 “What is Communication?”, Section 1.3 “Perception and Metaperception”", note:"How we guess what others think of us. This connects to the liking gap."}]
  },
  /* ===================== LESSON 3 · Small talk ===================== */
  {id:"a1u6-l3", title:"Small talk that goes somewhere", minutes:40,
   hook:{q:"Two neighbors meet on the stairs. One says, “Cold again today!” What is the main job of this sentence?", options:["To share a weather report","To show friendliness and open a short connection","To complain about the building","To test the other person’s English"], answer:1,
     reveal:"**To show friendliness.** Both neighbors already know it is cold. In 1923 the anthropologist Bronisław Malinowski described talk like this as “phatic communion”: talk whose main job is to create a feeling of connection, not to pass on facts. Small talk is that kind of talk. This lesson shows how to do it well and how to move from it to a real conversation."},
   goals:[
     "Explain what small talk is for, and why it is not “empty”",
     "Answer ritual questions like “How are you?” in the expected way",
     "Keep small talk going with answer, add, ask",
     "Choose topics that fit the person and the place, and move one step deeper"
   ],
   learn:[
    {h:"What small talk does", body:[
      {lead:"[[small-talk|Small talk]] is light, friendly conversation about everyday topics: the weather, the weekend, food, the event you are at."},
      "Some people call it shallow or fake. But it does real work. It is a form of [[phatic-communication|phatic communication]]: talk that builds connection more than it shares information.",
      {list:[
        "It shows that you are friendly and safe to talk to.",
        "It lets two people find out if they want to talk more.",
        "It eases the start and end of meetings, calls and visits.",
        "It keeps up weak ties: neighbors, colleagues in other teams, the person at the café counter."
      ]},
      "Small talk is a **bridge**, not a place to stay. Michael Kardas, Amit Kumar and Nicholas Epley (2021) ran 12 experiments with over 1,800 people, mostly strangers. People expected deeper conversations to feel more awkward than they did, and they underestimated how interested their partners would be. Many people stay in small talk longer than they need to. The last part of this lesson shows how to go one step further."
    ]},
    {h:"Ritual questions", body:[
      "Some questions are part of a greeting, not a real request for information. These [[ritual-question|ritual questions]] expect a short, positive answer, often with the question back.",
      {table:[["Question","In passing (a hallway, a store)","In a longer chat"],["“How are you?”","“Good, thanks. You?”","“Pretty good. Busy week, but a good one.”"],["“How’s it going?”","“Not bad. You?”","“Good! I just started a new project.”"],["“What’s up?”","“Not much. You?”","“Not much. Just planning the weekend.”"],["“Did you have a good weekend?”","“Yes, thanks. You?”","An answer with a detail (next section)"]]},
      "In passing, a long, honest health report can surprise people. They asked as a greeting and are still walking. With a friend, or when someone stops and asks again (“No, really, how are you?”), it becomes a real question.",
      {tip:"You don’t have to say “fine” if you are not. A short, true answer works: “Okay, thanks. It’s been a long week.” The other person can then choose to ask more."},
      "Ritual questions differ between places and languages. In many English-speaking workplaces, “How are you?” is a greeting. In some other places, the usual greeting asks “Have you eaten?” or “Where are you going?” and expects a short, friendly reply in the same way. Lesson 10 looks at these differences."
    ]},
    {h:"Answer, add, ask", body:[
      "The most common way small talk dies is a one-word answer. The other person has to think of a new question, and the conversation turns into an interview. A simple pattern prevents this. We call it [[answer-add-ask|answer, add, ask]]:",
      {ol:[
        "**Answer** the question.",
        "**Add** one detail: a fact, a reason, a feeling, a short story.",
        "**Ask** something back, often linked to your detail."
      ]},
      {ex:"Flat: “Did you have a good weekend?” “Yes.” (Silence.)\n\nAnswer, add, ask: “Yes, thanks! I finally tried the new climbing gym on Fifth Street. My arms still hurt. Do you do any sports?”", label:"Worked example: one answer, two ways"},
      "The detail gives the other person several easy ways to continue: the gym, climbing, sore arms, Fifth Street. The question passes the turn back. You don’t need the “ask” every time; sometimes the detail is enough.",
      {h:"Your turn 1"},
      "Rewrite each flat answer using answer, add, ask.",
      {ol:[
        "“How was your trip?” “Good.”",
        "“Are you enjoying the course?” “Yes.”",
        "“Busy day?” “Yes, very.”",
        "“Have you been here before?” “No.”"
      ]},
      "Possible answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1** (examples).",
      {ol:[
        "“Good, thanks! The train was late, but the hiking was beautiful. Have you been to the coast up there?”",
        "“Yes, a lot. The group work is the best part. How about you? Is it your first course here?”",
        "“Yes, very. Three meetings before lunch. How’s yours going?”",
        "“No, it’s my first time. A friend said the food is great. What do you recommend?”"
      ]},
      "Each detail is short: one sentence. You don’t need a long story to keep small talk alive."
    ]},
    {h:"Choosing topics", body:[
      "Good small-talk topics are **shared**, **easy** and **low-risk**. What counts as low-risk depends on the place, the relationship and the person. This table is a starting point for a first conversation in many workplaces and public places.",
      {table:[["Usually easy","Depends on the person","Usually wait (first meetings)"],["The event, the place, the food, the weather","Work and studies","Money and salary"],["Travel, the commute, weekend plans","Family and children","Religion and politics"],["Movies, TV series, books, music","Where someone grew up; their home","Health details, weight, looks, age"],["Sports, hobbies, local news","Their language background","Relationship status"]]},
      "Topics that depend on the person are often welcome, but follow their lead: if they say little, move on. The “usually wait” topics aren’t forbidden, and friends discuss them all the time. In some places, questions about age, family or income are a normal, friendly part of meeting someone. With someone new, let them raise these topics first."
    ]},
    {h:"Where small talk dies", body:[
      {h:"Your turn 2"},
      "This small talk at a parent-teacher night stops three times. In your notes, find the **three** places where it dies, say why, and write a better line for each.",
      {ex:"1 Leon: Hi. Cold in here, isn’t it?\n2 Shirin: Yes.\n3 Leon: So… which class is your son in?\n4 Shirin: Ms. Ito’s class.\n5 Leon: Oh. Okay.\n6 Shirin: …\n7 Leon: How much do you pay for after-school care?\n8 Shirin: Um, I’d rather not say.", label:"Your turn 2: the parent-teacher night"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (examples).",
      {ol:[
        "**Line 2:** Shirin gives a one-word answer. Better: “Yes! I nearly kept my coat on. Is this your first parent-teacher night here?”",
        "**Line 5:** Leon gets an answer but doesn’t use it. Better: “Oh, Ms. Ito! My daughter had her last year. She loved the science projects.”",
        "**Line 7:** Leon jumps to money, a topic many people keep private with someone new. Better: “Does your son go to the after-school club? We’re trying to decide.”"
      ]},
      "Both speakers share the work. Shirin could add a detail in line 2; Leon could use her answer in line 5. Neither needs a clever line."
    ]},
    {h:"One step deeper", body:[
      "Small talk usually stays with facts: where, when, what. To move toward a real conversation, ask about **reasons**, **feelings** or **favorites**:",
      {table:[["Fact question","One step deeper"],["“Where did you go on vacation?”","“What was the best part?”"],["“What do you do?”","“What do you enjoy most about it?”"],["“How long have you lived here?”","“What made you choose this area?”"],["“Do you play any sports?”","“How did you get into it?”"]]},
      "The Kardas study suggests the other person is usually more interested in this kind of talk than you expect. Go one step at a time, and follow their lead. A short answer to a deeper question means “not today”.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u6-l3-s1", textLabel:"Your card", t:"Your turn 3: small talk with answer, add, ask", prompt:"A colleague from another team chats with you while you wait for a meeting to start. Read each question on the card and answer out loud with answer, add, ask. For the last question, ask one deeper question back. Take about one minute in total.", seconds:60, text:"**Small talk before a meeting.** Your colleague Teo, from another team, is waiting with you. Read each line, then answer with **answer, add, ask**.\n\n**1. Teo:** “Morning! How are you?”\n\n**2. Teo:** “Did you do anything nice on the weekend?”\n\n**3. Teo:** “Busy week for you?”\n\n**4. Teo:** “I just got back from a week of hiking in the mountains. Totally offline.”\n\n**For line 4, ask Teo one deeper question: a reason, a feeling or a favorite.**", rubric:["My answer to “How are you?” was short and asked back","My other answers had one added detail each","After at least two answers, I asked Teo something back","For line 4, I asked about a reason, a feeling or a favorite","I didn’t give any one-word answers"], model:"Good, thanks. A bit sleepy, but the coffee’s helping. How about you?"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. “Good, thanks. A bit sleepy, but the coffee’s helping. How about you?”\n2. “Yes! I went to a friend’s barbecue. Too much food, but great company. Did you do anything fun?”\n3. “Pretty busy. We have a big deadline on Thursday. How about yours?”\n4. “A whole week offline? That sounds amazing. What was the best moment?”", label:"Model answer to Your turn 3 (about one minute)"},
      "The details are small and true-sounding: sleepy, too much food, a Thursday deadline. The deeper question in line 4 asks for a favorite moment, which invites a story. If your answers were one or two words, record again and add one detail to each."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["One-word answers","Answer, add a detail, and often ask back"],["A long health report to “How are you?” in passing","Give a short answer, and more if they stop and ask again"],["Asking question after question with no sharing","Mix questions with your own details (lesson 4)"],["Starting with private topics","Start with shared, easy topics; let the other person raise private ones"],["Staying on the weather for ten minutes","Move one step deeper: reasons, feelings, favorites"]]}
    ]},
    {h:"Key words", body:[
      {terms:["small-talk","phatic-communication","ritual-question","answer-add-ask"]},
      "Unit 2 covers the question types behind small talk: see {{questions-in-conversation}}."
    ]}
   ],
   try:[
    {id:"a1u6-l3-x1", after:0, type:"mcq", q:"Which statement about small talk fits this lesson?", options:[
      {t:"It is empty talk that wastes time people could spend on real topics", why:"It builds connection, eases meetings and keeps up weak ties."},
      {t:"Its main job is to build connection, not to pass on facts", ok:true, why:"This is what Malinowski called phatic communion."},
      {t:"It is only for strangers", why:"Colleagues, neighbors and friends use it every day."},
      {t:"It should always last at least ten minutes, or it doesn’t count as real talk", why:"It can be ten seconds, and it can lead to deeper talk."}]},
    {id:"a1u6-l3-x2", after:0, type:"mcq", q:"In the Kardas, Kumar and Epley experiments, what did people misjudge about deeper conversations with strangers?", options:[
      {t:"They expected them to be more awkward than they were", ok:true, why:"They also underestimated how interested their partners would be."},
      {t:"They expected them to be easier than they were", why:"It was the other way around."},
      {t:"They expected strangers to refuse to take part", why:"The study was about expected awkwardness and interest, not refusal."},
      {t:"They expected small talk to be more fun", why:"The finding was about deeper talk feeling better than expected."}]},
    {id:"a1u6-l3-x3", after:1, type:"mcq", q:"A colleague passes you in the hallway and says, “Hi! How are you?” without stopping. What reply is expected?", options:[
      {t:"A detailed update on your health and your week", why:"In passing, this is a greeting; a long answer can surprise people."},
      {t:"No reply, since it’s not a real question", why:"It still expects a reply, as a greeting does."},
      {t:"“Good, thanks. You?”", ok:true, why:"It gives a short, positive answer and asks the question back."},
      {t:"“Why do you ask?”", why:"This treats a greeting as a strange question."}]},
    {id:"a1u6-l3-x4", after:2, type:"order", q:"Put the parts of this answer in the answer, add, ask order.", items:[
      {t:"“Yes, it was great.”", why:"First, answer the question."},
      {t:"“We went to the night market, and I tried durian for the first time.”", why:"Then add one detail."},
      {t:"“Have you ever tried it?”", why:"Then ask something linked to your detail."}]},
    {id:"a1u6-l3-x5", after:3, type:"mcq", q:"“Do you live near here?” Which answer keeps the conversation going best?", options:[
      {t:"“Yes, about ten minutes’ walk, near the park. How about you?”", ok:true, why:"It gives an answer, a detail and a question back."},
      {t:"“Yes.”", why:"The other person must now find a new topic."},
      {t:"“Why?”", why:"This can sound suspicious."},
      {t:"“Yes, I do, I live near here, yes, quite near here, I think.”", why:"It is longer, but adds nothing new to talk about."}]},
    {id:"a1u6-l3-x6", after:4, type:"sort", q:"For a first chat with a new colleague, sort the topics.", buckets:["Usually easy","Usually wait"], items:[
      {t:"The team lunch place", b:0, why:"It is shared and easy."},
      {t:"Their salary", b:1, why:"Money is private for many people."},
      {t:"A series you’re both watching", b:0, why:"It is a shared interest, with low risk."},
      {t:"Their religious beliefs", b:1, why:"Let them raise it if they want to."},
      {t:"How their commute was", b:0, why:"It is an everyday, shared topic."},
      {t:"Their weight", b:1, why:"Comments on bodies can hurt, even when meant kindly."}]},
    {id:"a1u6-l3-x7", after:4, type:"spot", q:"Tap the lines where this small talk dies.", ask:"small talk dies here", parts:[
      {t:"Ana: “Nice day, isn’t it?”",flag:false, why:"It is a normal situational opener."}," ",
      {t:"Eli: “Yes.”",flag:true, why:"A one-word answer gives Ana nothing to use."}," ",
      {t:"Ana: “Are you going to the festival on Saturday?”",flag:false, why:"It is a fair new question."}," ",
      {t:"Eli: “Yes, my band is playing at four!”",flag:false, why:"It is a great detail that Ana can use."}," ",
      {t:"Ana: “Okay.”",flag:true, why:"Ana ignores the detail. “Oh, what kind of music?” would keep it alive."}]},
    {id:"a1u6-l3-x8", after:7, type:"match", q:"Match each fact question with a question that goes one step deeper.", pairs:[
      ["“Where did you study?”","“What made you choose that subject?”","It asks for a reason."],
      ["“Have you been to Lisbon?”","“What did you like most about it?”","It asks for a favorite."],
      ["“What do you do?”","“What’s the best part of your work?”","It asks for a feeling about work."],
      ["“Do you play the guitar?”","“How did you get into it?”","It asks for the story behind it."]]},
    {id:"a1u6-l3-x9", after:7, type:"mcq", q:"You ask a new acquaintance, “What do you enjoy most about your job?” She answers, “Oh, it’s fine,” and looks away. What is the best next move?", options:[
      {t:"Ask the same question again, more strongly", why:"A short answer and looking away often mean “not today”."},
      {t:"Move back to an easy topic", ok:true, why:"Follow her lead. You can go deeper another time."},
      {t:"Tell her she should enjoy her job", why:"That judges her and makes it more awkward."},
      {t:"End the conversation at once", why:"There is no need. An easier topic keeps it friendly."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Answer, add, ask", how:[
       "In three short conversations this week, answer each small-talk question with one added detail.",
       "Notice what the other person picks up from your detail."]},
     {t:"One step deeper", how:[
       "Once, with someone you know a little, ask a reason, feeling or favorite question.",
       "Follow their lead: if the answer is short, go back to an easy topic."]},
     {t:"Reflect", how:[
       "Did I avoid one-word answers?",
       "Did I share as well as ask?",
       "Did the deeper question go better or worse than I expected?"]}],
    proof:"Short notes on three small-talk moments: the question, your detail, and what happened next."},
   read:[{book:"commprac", where:"Chapter 4 “Listening”, Section 4.4 “Becoming A Better Listener” (“Conversations with Friends and Family”)", note:"Practical listening advice for everyday talk."}]
  },
  /* ===================== LESSON 4 · Follow-up and sharing back ===================== */
  {id:"a1u6-l4", title:"Follow-up questions and sharing back", minutes:40,
   hook:{q:"Your friend says, “I just got a puppy!” Which reply keeps the attention on her news?", options:["“Oh, I had a dog once. He was a beagle.”","“A puppy! What kind?”","“I’m thinking of getting a cat.”","“Puppies are a lot of work.”"], answer:1,
     reveal:"**“A puppy! What kind?”** The other three replies move the attention to you or to a general opinion. The sociologist Charles Derber (1979) called these two moves a **support response** and a **shift response**. Both are normal in conversation. Trouble starts when one person keeps shifting the talk to themselves. This lesson shows how to support first, then share back, so the conversation stays two-way."},
   goals:[
     "Tell a support response from a shift response",
     "Ask follow-up questions that use the other person’s words",
     "Share something of your own at a similar level, then hand the turn back",
     "Notice the balance of talking and listening in a conversation"
   ],
   learn:[
    {h:"Support or shift", body:[
      {lead:"When someone tells you something, your reply either keeps the attention on them or moves it to you."},
      "In his book *The Pursuit of Attention* (1979), Charles Derber described two kinds of reply:",
      {list:[
        "A [[support-response|support response]] keeps the focus on the speaker: a question, a reaction, an encouragement. “Really? How did it go?”",
        "A [[shift-response|shift response]] moves the focus to the responder: “Oh, that happened to me too. Last year I…”"
      ]},
      "Derber noticed that some people use shift responses again and again, so every topic ends up being about them. He called this habit “conversational narcissism”. Shift responses are not wrong. Conversations need them, or nobody would share anything. The problem is a shift that comes **too early**, before the other person has finished.",
      {ex:"Mei: I failed my driving test this morning.\n\nVersion A (shift):\nCarlos: Oh, I failed mine twice! The first time I hit a cone, and the second time…\n(Mei listens to Carlos’s story for two minutes.)\n\nVersion B (support, then share):\nCarlos: Oh no! What happened?\nMei: I was too slow at a traffic circle. The examiner said I was “too careful”.\nCarlos: That’s so frustrating. When can you take it again?\nMei: In six weeks.\nCarlos: For what it’s worth, I failed mine twice, and I’m a fine driver now. You’ll get there.", label:"Worked example: the driving test, two versions"},
      "In Version B, Carlos shares the same fact about failing twice. But he shares it **after** Mei has told her story, and he uses it to support her."
    ]},
    {h:"Follow-up questions", body:[
      "A [[follow-up-question|follow-up question]] builds on what the other person just said. Unit 2 explains the types of question: see {{questions-in-conversation}}. Here the focus is on using them to keep the talk on the other person’s topic.",
      "The easiest way: pick up **one word** from their answer and ask about it.",
      {table:[["They say","Words you can pick up","Follow-up"],["“We spent the weekend at my aunt’s farm.”","aunt, farm, weekend","“A farm! What does she grow?”"],["“I’ve started volunteering at the food bank.”","volunteering, food bank, started","“What made you start?”"],["“Work’s been crazy since the merger.”","crazy, merger","“Crazy how? More work, or just a lot of change?”"]]},
      "Follow-up questions can ask for **more detail** (“What happened next?”), a **feeling** (“How did that feel?”), a **reason** (“Why did you choose that?”) or an **example** (“Like what?”).",
      {h:"Your turn 1"},
      "For each reply, write **support** or **shift**. Then rewrite the two shift responses as support responses.",
      {ol:[
        "“I’m training for a half-marathon.” Reply: “Wow, how far do you run in a week?”",
        "“My son started school this week.” Reply: “Mine starts next year. I’m so nervous about it.”",
        "“I’m learning to play the cello.” Reply: “The cello! What made you choose it?”",
        "“We’re moving to Montreal.” Reply: “Oh, I went to Montreal once. It was freezing.”",
        "“I finally fixed my bike.” Reply: “Nice! What was wrong with it?”"
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {ol:[
        "**Support.** It asks for detail about her training.",
        "**Shift.** It moves to the responder’s child and feelings. Support version: “Oh, how did the first week go?”",
        "**Support.** It picks up “cello” and asks for a reason.",
        "**Shift.** It moves to the responder’s trip. Support version: “Montreal! What’s taking you there?”",
        "**Support.** It reacts and asks for detail."
      ]},
      "The shift responses in 2 and 4 aren’t rude. They could work later, as a way to share back. First, give the other person room for their news."
    ]},
    {h:"Sharing back", body:[
      "If you only ask questions, the conversation becomes an interview. The other person shares a lot and learns nothing about you. Many people find this uncomfortable.",
      "Susan Sprecher and colleagues (2013) paired students who had just met, on video calls. In some pairs, the two people took turns sharing about themselves, back and forth. In other pairs, one person shared for a whole conversation while the other listened, and then they switched. The pairs who took turns liked each other more. Researchers call this back-and-forth [[reciprocal-disclosure|reciprocal self-disclosure]].",
      "Three habits make sharing back easy:",
      {ol:[
        "**Support first, share second.** Let them finish their story before you add yours.",
        "**Match the level.** If they share something small (“I love this café”), share something small. If they share something personal, a short personal reply fits. A much bigger story can take over.",
        "**Hand it back.** After your share, return the turn: “Anyway, so how was the first lesson?”"
      ]}
    ]},
    {h:"Share and hand back", body:[
      {h:"Your turn 2"},
      "For each statement, write four short parts: a **support** reaction, a **follow-up** question, a **short share** of your own (one or two sentences, at a similar level), and a line that **hands it back**.",
      {ol:[
        "A colleague: “I just got back from my first trip to Seoul.”",
        "A neighbor: “I’ve started growing tomatoes on my balcony.”"
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Support: “Oh, welcome back!” Follow-up: “What was the highlight?” … Share: “I’ve only been there once, for work, but I loved the night markets.” Hand back: “Did you get to any markets?”\n\n2. Support: “That’s great!” Follow-up: “Are they growing well?” … Share: “I tried herbs last summer. The basil was fine, but the mint took over everything.” Hand back: “Do you have any tips for a beginner?”", label:"Model answers to Your turn 2"},
      "Each share is short and at the same level: a trip for a trip, a plant for a plant. Each one ends by passing the turn back."
    ]},
    {h:"Keeping the balance", body:[
      "Over a whole conversation, a rough balance of talking and listening usually feels best. It doesn’t need to be fifty-fifty every minute. A friend with big news, or someone who is upset, needs more listening than talking (see {{empathic-listening}}).",
      "Signs you may be talking too much:",
      {list:[
        "The other person has stopped asking you questions.",
        "Their answers are getting shorter.",
        "They look away, check the time or step back.",
        "You can’t remember the last time you asked them something."
      ]},
      "Signs you may be sharing too little: they keep asking and you keep answering in one sentence, with no question back.",
      {tip:"A quick self-check: “Have I asked about them lately?” If not, ask now."},
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u6-l4-s1", textLabel:"Your card", t:"Your turn 3: support, follow up, share back", prompt:"A friend tells you three pieces of news, written on the card. After lines 1 and 2, react first, then ask a follow-up question that uses her words. After line 3, react, share something short of your own (one or two sentences), then hand the turn back with a question about the dog. Take about one minute in total.", seconds:60, text:"**Your friend Zainab has news.** Read each line, then reply out loud.\n\n**1. Zainab:** “Guess what, I got the job at the hospital!”\n\n**2. Zainab:** “I start in March. It’s night shifts at first, which is a bit scary.”\n\n**3. Zainab:** “And we’re finally getting a dog. My kids have been asking for years.”\n\n**After lines 1 and 2:** react, then ask a follow-up question.\n\n**After line 3:** react, share something short of your own (one or two sentences), then ask Zainab a question about the dog.", rubric:["After lines 1 and 2, I reacted before I asked","My follow-up questions used Zainab’s words (job, night shifts)","I didn’t start a story about myself before line 3","My share was short, one or two sentences","After line 3, I reacted, shared, then asked about the dog"], model:"Zainab, that’s wonderful! Which department will you be in?"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. “Zainab, that’s wonderful! Congratulations! Which department will you be in?”\n2. “Night shifts, wow. That’s a big change. How are you planning to sleep in the day?”\n3. “A dog! The kids must be so excited. We had a dog when I was little, and I still think about him. What kind are you getting?”", label:"Model answer to Your turn 3 (about one minute)"},
      "The first two replies stay on Zainab’s news. The share comes once, short and warm, and the final question returns the turn. If your take started with “I…” after line 1 or 2, try again with support first."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“That happened to me too!” before they finish","Support first; share after their story"],["Only asking, never sharing","Share something short, then hand it back"],["Sharing a much bigger or sadder story","Match their level"],["General questions that ignore what they said","Pick up one of their words"],["Talking for minutes without checking","Ask yourself: “Have I asked about them lately?”"]]}
    ]},
    {h:"Key words", body:[
      {terms:["support-response","shift-response","reciprocal-disclosure"]},
      "The [[follow-up-question]] and the question funnel come from Unit 2."
    ]}
   ],
   try:[
    {id:"a1u6-l4-x1", after:0, type:"sort", q:"Sort each reply to “I’ve just started a pottery class.”", buckets:["Support response","Shift response"], items:[
      {t:"“Oh fun! What have you made so far?”", b:0, why:"It keeps the focus on her class."},
      {t:"“I did pottery at school. I was terrible.”", b:1, why:"It moves the focus to the responder."},
      {t:"“How do you like the teacher?”", b:0, why:"It is a follow-up on her experience."},
      {t:"“I prefer painting, myself.”", b:1, why:"It turns to the responder’s preference."},
      {t:"“That sounds relaxing. Is it?”", b:0, why:"It is a reaction and a question about her."}]},
    {id:"a1u6-l4-x2", after:0, type:"mcq", q:"In the driving test example, what made Version B work better than Version A?", options:[
      {t:"Carlos never mentioned his own driving test at any point in the conversation", why:"He did mention it, at the end."},
      {t:"Carlos talked for longer, so Mei had more time to calm down before answering", why:"In Version B he talked less and listened more."},
      {t:"Carlos gave Mei driving advice", why:"He asked and supported; he didn’t give advice."},
      {t:"Carlos shared his story after Mei finished, and used it to support her", ok:true, why:"He shares the same fact, but at a better time and for her benefit."}]},
    {id:"a1u6-l4-x3", after:0, type:"mcq", q:"What did Charles Derber call the habit of turning conversation after conversation toward yourself?", options:[
      {t:"Active listening, from Rogers and Farson", why:"That is the opposite: listening that shows and checks understanding."},
      {t:"Small talk", why:"Small talk is light talk that builds connection."},
      {t:"Turn-taking, from conversation analysis", why:"Turn-taking is how all speakers share the talk."},
      {t:"Conversational narcissism", ok:true, why:"It is Derber’s term, from *The Pursuit of Attention* (1979)."}]},
    {id:"a1u6-l4-x4", after:1, type:"mcq", q:"Your colleague says, “I spent the weekend helping my brother move into his new café.” Which follow-up picks up her words best?", options:[
      {t:"“A café! When does it open?”", ok:true, why:"It picks up “café” and asks for detail."},
      {t:"“Did you have a good weekend?”", why:"She just told you about it."},
      {t:"“I love cafés.”", why:"It shifts to your own taste."},
      {t:"“What did you do on Sunday?”", why:"It ignores the café and the brother."}]},
    {id:"a1u6-l4-x5", after:1, type:"match", q:"Match each follow-up question with what it asks for.", pairs:[
      ["“What happened after that?”","More detail","It asks the story to continue."],
      ["“How did that feel?”","A feeling","It asks about emotion."],
      ["“Why did you choose that school?”","A reason","It asks for the why."],
      ["“Like what?”","An example","It asks for a specific case."]]},
    {id:"a1u6-l4-x6", after:3, type:"mcq", q:"In Sprecher and colleagues’ 2013 study, which pairs liked each other more?", options:[
      {t:"Pairs where one person shared for the whole first conversation", why:"These pairs liked each other less, even after they switched roles."},
      {t:"Pairs who took turns sharing back and forth", ok:true, why:"Reciprocal self-disclosure led to more liking."},
      {t:"Pairs who shared nothing personal", why:"Pairs in the study did share; the difference was the back-and-forth."},
      {t:"There was no difference", why:"The back-and-forth pairs liked each other more."}]},
    {id:"a1u6-l4-x7", after:3, type:"mcq", q:"A new acquaintance says, “I really love this neighborhood. The bakery on the corner is amazing.” What share matches her level?", options:[
      {t:"Nothing; just ask her another question", why:"That is possible, but one more question with no share can start to feel like an interview."},
      {t:"“My marriage is falling apart, so I need comfort food.”", why:"It is much more personal than her comment. It can make her uncomfortable."},
      {t:"“I go there every Saturday. Their bread is the best.”", ok:true, why:"It is small and friendly, like her comment."},
      {t:"A ten-minute story about every bakery you have known", why:"It is too long. It takes over the conversation."}]},
    {id:"a1u6-l4-x8", after:3, type:"order", q:"Put Kofi’s replies in a good order after his friend says, “We just got back from Peru! We saw Machu Picchu.”", items:[
      {t:"“Welcome back! How was it?”", why:"Support comes first."},
      {t:"“Machu Picchu! Did you hike up or take the bus?”", why:"Then comes a follow-up on her words."},
      {t:"“I’ve always wanted to go. I saw a documentary about it last year.”", why:"Then comes a short share."},
      {t:"“What should I see if I go?”", why:"Finally, hand the turn back."}]},
    {id:"a1u6-l4-x9", after:6, type:"mcq", q:"Which sign suggests you may be talking too much?", options:[
      {t:"The other person’s answers are getting shorter and they check the time", ok:true, why:"Shorter answers and time checks are common signs."},
      {t:"The other person asks you a follow-up question", why:"That suggests they are interested."},
      {t:"The other person laughs at your story and adds a joke of their own", why:"That is a good sign, not a warning."},
      {t:"The other person tells a story of their own", why:"That is normal sharing back."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Support first", how:[
       "In two conversations, when someone shares news, give a support response and one follow-up before you say anything about yourself."]},
     {t:"Share back and hand back", how:[
       "In one conversation where you have been asking a lot, share one short thing of your own, then hand the turn back."]},
     {t:"Reflect", how:[
       "Did I notice when I wanted to shift the focus to myself?",
       "Did my follow-up questions use the other person’s words?",
       "Was the balance of talking and listening about right?"]}],
    proof:"Notes on two conversations: one support response, one follow-up and one share you used."},
   read:[{book:"commprac", where:"Chapter 4 “Listening”, Section 4.3 “Understanding Listening to Become a Better Communicator”", note:"Background on why good listening makes conversations work."}]
  },
  /* ===================== LESSON 5 · Showing interest ===================== */
  {id:"a1u6-l5", title:"Showing interest as a listener", minutes:40,
   hook:{q:"In an experiment, listeners were distracted while a speaker told them a story about a close call. What happened to the stories?", options:["Nothing: the speakers told their stories just as well","The stories got longer and more detailed","The speakers told their stories less well, especially the endings","The speakers stopped halfway"], answer:2,
     reveal:"**The stories got worse, especially at the ending.** Janet Bavelas, Linda Coates and Trudy Johnson (2000) found that distracted listeners gave fewer small responses, especially specific ones like wincing or saying “Oh no!”. The storytellers then told their stories less well, most of all at the dramatic ending. Listeners help to tell the story. This lesson shows what good listeners say and do."},
   goals:[
     "Explain why a speaker needs small signals from the listener",
     "Use continuers, reactions, “Really?” and echoes at the right moments",
     "Make interest audible on the phone and visible on video",
     "Show you understood with a short summary or by naming the feeling"
   ],
   learn:[
    {h:"The listener’s part", body:[
      {lead:"A good listener is not silent. Short signals tell the speaker, “I’m with you. Go on.”"},
      "These small signals are called [[backchannel|backchannels]]: “mm-hm”, “yeah”, “right”, a nod. They don’t take the turn. They come at small pauses while the speaker continues.",
      "In the Bavelas study, the researchers separated two kinds of listener response. **Generic** responses, like nodding and “mhm”, fit any story. **Specific** responses, like wincing or “Oh no!”, fit one moment of this story. Distracted listeners gave fewer responses, especially specific ones, and the stories suffered.",
      "Here are four useful kinds of listener response:",
      {table:[["Kind","Examples","What it tells the speaker"],["[[continuer|Continuer]]","“Mm-hm.” “Uh-huh.” “Yeah.” A nod","“Go on.”"],["[[assessment-response|Reaction]]","“Wow.” “Oh no!” “That’s awful.” “How lovely!”","“I feel something about this.”"],["[[newsmark|News marker]]","“Really?” “Oh, did you?” “No way!”","“That’s news to me. Tell me more.”"],["Echo","“Three hours?” “Your boss said that?”","“I caught that detail, and it surprised me.”"]]},
      "Continuers are generic. The other three are specific: they show you followed **this** story."
    ]},
    {h:"Timing: when to respond", body:[
      "Listener responses fit at small pauses: the end of a phrase, a breath, a falling voice. They sound wrong in the middle of a word or a name. The biggest moment, the high point of the story, needs a specific response.",
      {ex:"Grace: So on Friday I got home late, [1]\nTomasz: Mm-hm.\nGrace: and I couldn’t find my keys anywhere. [2]\nTomasz: Oh no.\nGrace: I called my landlord, and he said he was at his cousin’s wedding, two hours away. [3]\nTomasz: Two hours?\nGrace: Yes! So I sat on the steps in the rain until midnight. [4]\nTomasz: That’s awful. Were you okay?\nGrace: Then my neighbor came home and said, “Oh, are these yours? They were in the door.” [5]\nTomasz: No way! In the door the whole time?", label:"Worked example: locked out"},
      "At [1], Tomasz uses a continuer: the story has only started. At [2], a reaction. At [3], an echo of the surprising detail. At [4], a reaction plus a question. At [5], the high point, a news marker and an echo. Without these, Grace would have nothing to tell her the story is landing.",
      {h:"Your turn 1"},
      "Read Daniel’s story. For each numbered pause, choose a kind of response (continuer, reaction, news marker or echo) and write the words you would say.",
      {ex:"Daniel: I had my first driving lesson yesterday. [1] The instructor was really calm at first. [2] Then I pressed the gas instead of the brake in the parking lot. [3] We stopped about ten centimeters from a wall. [4] And he just said, very quietly, “Let’s try that again.” [5]", label:"Your turn 1: the first driving lesson"},
      "Possible answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1** (examples).",
      {ol:[
        "Continuer or news marker: “Oh yeah?” The story is just starting.",
        "Continuer: “Mm-hm.” Nothing surprising has happened yet.",
        "Reaction: “Oh no!” Something has gone wrong.",
        "Echo or reaction: “Ten centimeters?” or “Wow, that was close.” This is the high point.",
        "Reaction: “Ha! That’s so calm.” or news marker: “Really? He didn’t shout?”"
      ]},
      "Many answers fit. Check two things: the continuers came early, and the high point (pause 4) got a specific response."
    ]},
    {h:"Interest you can hear and see", body:[
      "Face to face, much of your interest shows in your face and your nods (see {{facial-expression}}). On the phone, none of that reaches the speaker. Use more short vocal signals, or the speaker may ask, “Are you still there?” On video, nods and expressions help, but small faces and delays hide some of them. Lesson 9 covers calls.",
      "The **voice** carries interest too. Compare “Really?” with a rising, lively voice and “really” with a flat, falling voice. The words are the same, but the flat one sounds bored.",
      "Some listener habits backfire:",
      {list:[
        "**“Yeah, yeah, yeah”** said fast can sound impatient: “Hurry up.”",
        "**The same “wow” every time,** in the same tone, sounds automatic.",
        "**“I know!”** at a surprising moment can sound like the story isn’t news to you.",
        "**Pretending to listen** while you look at your phone. Unit 2 calls this [[pseudo-listening]]. People usually notice."
      ]},
      "How often people give these signals differs between places. In one well-known study, Sheida White (1989) found that Japanese listeners gave backchannels far more often than American listeners. In some families and cultures, listeners show respect by staying quiet and still. Neither way is wrong. Lesson 10 shows how to adjust."
    ]},
    {h:"Spot the uninterested listener", body:[
      {h:"Your turn 2"},
      "Rafael tells his colleague about his weekend. In your notes, find **three** listener responses that make Helen sound uninterested or impatient, and say why. Then write a better response for each.",
      {ex:"Rafael: My sister got married on Saturday.\nHelen: Mm.\nRafael: It was outside, by a lake, and then it started to rain.\nHelen: Yeah yeah yeah.\nRafael: So everyone ran into the boathouse, and the band played in there.\nHelen: (looking at her phone) Cool.\nRafael: My grandmother danced until two in the morning!\nHelen: Ha! Wow, she sounds amazing.", label:"Your turn 2: the wedding"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (examples).",
      {ol:[
        "**“Mm.”** comes after big news. A wedding needs more than a continuer. Better: “Oh, congratulations to her! How was it?”",
        "**“Yeah yeah yeah.”** said fast sounds like “hurry up”. Better: “Oh no, rain!”",
        "**“Cool.”** comes while she looks at her phone. This is pretend listening. Better: put the phone down and say, “The band played in the boathouse? That sounds fun.”"
      ]},
      "Helen’s last response is good: a laugh and a specific reaction at the high point. One good response at the end doesn’t undo three poor ones."
    ]},
    {h:"Showing you understood", body:[
      "Signals show attention. To show **understanding**, use a short summary or name the feeling:",
      {list:[
        "**A short summary:** “So you sat outside for three hours, and the keys were in the door?” (Unit 2 practices this: see {{paraphrase-summary-spoken}}.)",
        "**Naming the feeling:** “That sounds stressful.” “You must have been so relieved.”"
      ]},
      "Use a summary at the end of a story or a long explanation, not after every sentence. Then add a follow-up question (lesson 4).",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u6-l5-s1", textLabel:"Your card", t:"Your turn 3: listen and respond", prompt:"Your friend tells you a story in four parts, written on the card. After each part, give one listener response out loud, in an interested voice: a short “go on” signal at the start, then reactions or echoes when something happens. After the last part, summarize in one sentence or name the feeling, then ask a follow-up question. Take about one minute in total.", seconds:60, text:"**Your friend Lucía tells you about her job interview.** Read each part, then respond.\n\n**1.** “So I had that interview yesterday, for the museum job.”\n\n**2.** “I got there early, but the receptionist said the interview was online. Online! I was standing in the lobby.”\n\n**3.** “So I ran to a café, opened my laptop and joined the call, five minutes late and out of breath.”\n\n**4.** “And at the end, the manager laughed and said, ‘Well, you clearly think fast.’ They called this morning. I got the job!”\n\n**After part 4:** a one-sentence summary or name the feeling, then one follow-up question.", rubric:["After part 1, I gave a short “go on” signal","After parts 2 and 3, I reacted to what happened (a reaction, “Really?” or an echo)","My voice sounded interested, not flat","After part 4, I named the feeling or summarized in one sentence","I ended with a follow-up question"], model:"Online? And you were in the lobby? Oh no!"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. “Oh yeah? How did it go?”\n2. “Online? And you were in the lobby? Oh no!”\n3. “Five minutes late! What did they say?”\n4. “No way! Lucía, congratulations! So you went from the wrong place to the job offer in one day. You must be so happy. When do you start?”", label:"Model answer to Your turn 3 (about one minute)"},
      "Notice the change from a generic “Oh yeah?” at the start to specific responses later. If every response in your take was “Mm-hm” or “Wow”, try again with an echo of a detail (“Online?”) at the surprising moment."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Listening in complete silence","Give short signals at the pauses, especially on the phone"],["Only “mm-hm”, even at the high point","Use a reaction, news marker or echo at the big moment"],["“Yeah yeah yeah” said fast","One calm “yeah”, or a specific reaction"],["A flat voice on “Really?”","Let the voice rise and sound curious"],["Checking your phone while saying “cool”","Put it away; people notice"]]}
    ]},
    {h:"Key words", body:[
      {terms:["continuer","assessment-response","newsmark"]},
      "Unit 2 covers the bigger skill around these signals: see {{active-listening}} and {{empathic-listening}}."
    ]}
   ],
   try:[
    {id:"a1u6-l5-x1", after:0, type:"mcq", q:"In the Bavelas study, what happened when listeners were distracted?", options:[
      {t:"They gave more responses to make up for it", why:"They gave fewer responses."},
      {t:"Nothing changed", why:"Both the listening and the storytelling changed."},
      {t:"The storytellers spoke louder and faster to get their attention back", why:"The finding was about story quality, not volume."},
      {t:"They gave fewer responses, and the stories were told less well", ok:true, why:"This was especially true at the dramatic ending."}]},
    {id:"a1u6-l5-x2", after:0, type:"match", q:"Match each listener response with its kind.", pairs:[
      ["“Uh-huh.”","Continuer","It is a generic “go on”."],
      ["“Oh, that’s terrible.”","Reaction","It shows a feeling about the content."],
      ["“Really? Did she?”","News marker","It treats the point as news and invites more."],
      ["“Forty people?”","Echo","It repeats a surprising detail."]]},
    {id:"a1u6-l5-x3", after:0, type:"sort", q:"Generic or specific? Sort the listener responses.", buckets:["Generic (fits any story)","Specific (fits this moment)"], items:[
      {t:"A nod", b:0, why:"A nod fits almost any moment."},
      {t:"“Mhm.”", b:0, why:"A continuer is generic."},
      {t:"Wincing as they describe the fall", b:1, why:"It reacts to this exact moment."},
      {t:"“In your pajamas?”", b:1, why:"It is an echo of one detail."},
      {t:"“Yeah.”", b:0, why:"It is a generic signal."},
      {t:"“Oh no, the cake!”", b:1, why:"It reacts to a specific event."}]},
    {id:"a1u6-l5-x4", after:2, type:"mcq", q:"Your friend says, “And then the bus driver stopped the bus, walked back and gave me my wallet.” This is the high point of the story. Which response fits best?", options:[
      {t:"“Mm-hm.”", why:"A continuer is too small for the high point."},
      {t:"“Your wallet? That’s so kind!”", ok:true, why:"It is an echo and a reaction, both specific to the moment."},
      {t:"“Buses are often late around here, especially in the mornings.”", why:"It is off topic and ignores the wallet story."},
      {t:"Silence, so you don’t interrupt the end of the story", why:"The speaker gets no sign that the story landed."}]},
    {id:"a1u6-l5-x5", after:1, type:"mcq", q:"Where do continuers like “mm-hm” fit best?", options:[
      {t:"In the middle of a word", why:"It cuts into the speaker’s word."},
      {t:"Only at the end of the whole story", why:"They are most useful during the story."},
      {t:"At small pauses, like the end of a phrase or a breath", ok:true, why:"That’s where they support without taking the turn."},
      {t:"As often as possible, even while the speaker is saying a name", why:"Too many, at the wrong moments, get in the way."}]},
    {id:"a1u6-l5-x6", after:3, type:"spot", q:"Tap the listener responses that may sound impatient or uninterested.", ask:"sounds uninterested", parts:[
      {t:"“Oh really? What happened?”",flag:false, why:"It is curious and specific."}," ",
      {t:"“Yeah yeah yeah yeah.”",flag:true, why:"Fast repeated “yeah” can mean “hurry up”."}," ",
      {t:"“Wow, that sounds hard.”",flag:false, why:"It is a reaction that names a feeling."}," ",
      {t:"“Cool.” (eyes on a screen)",flag:true, why:"It is pretend listening."}," ",
      {t:"“Mm-hm.” (with a nod)",flag:false, why:"It is a normal continuer."}]},
    {id:"a1u6-l5-x7", after:3, type:"mcq", q:"You are listening to a long story on the phone. What should you change compared with face to face?", options:[
      {t:"Give more short vocal signals, since the speaker can’t see your nods", ok:true, why:"Your voice must carry what your face would show."},
      {t:"Stay quieter than usual, so you don’t interrupt the speaker on a bad line", why:"Silence on the phone can sound like you have gone."},
      {t:"Ask a question after every sentence, so the speaker knows you are still there", why:"Too many questions break the story."},
      {t:"Nothing changes", why:"Without the face and nods, the voice must do more."}]},
    {id:"a1u6-l5-x8", after:3, type:"mcq", q:"What did Sheida White’s 1989 study find about Japanese and American listeners?", options:[
      {t:"American listeners gave backchannels far more often", why:"It was the other way around."},
      {t:"Japanese listeners gave backchannels far more often", ok:true, why:"She linked this partly to language and partly to culture."},
      {t:"Neither group used backchannels", why:"Both did; the frequency differed."},
      {t:"Japanese listeners never interrupt, so they don’t use backchannels", why:"Backchannels don’t take the turn, and they were frequent."}]},
    {id:"a1u6-l5-x9", after:6, type:"mcq", q:"Your colleague finishes explaining a complicated problem with a client. Which response shows understanding as well as attention?", options:[
      {t:"“Mm-hm.”", why:"A continuer shows attention, not understanding."},
      {t:"“Yeah, clients are like that. Ours always want everything yesterday.”", why:"It is a general comment, not a check of understanding."},
      {t:"“So the client wants it sooner, but the budget hasn’t changed?”", ok:true, why:"A short summary lets them check that you understood."},
      {t:"“Wow, that sounds like a very difficult client. They always are!”", why:"It is a reaction, but it doesn’t show you followed the details."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Notice listener signals", how:[
       "In one conversation, or a video of two people talking, notice the listener’s signals: continuers, reactions, news markers, echoes.",
       "Notice what happens to the speaker when the signals stop."]},
     {t:"Respond at the high point", how:[
       "The next time someone tells you a story, give a specific response at the high point: an echo or a reaction.",
       "End with a one-sentence summary or by naming the feeling."]},
     {t:"Reflect", how:[
       "Did I give signals at the pauses, not in the middle of words?",
       "Did my voice sound interested?",
       "Did I show that I understood?"]}],
    proof:"Notes on one story you listened to: two signals you used and how the speaker responded."},
   read:[{book:"commprac", where:"Chapter 4 “Listening”, Section 4.4 “Becoming A Better Listener” (“Conversations with Friends and Family”)", note:"Covers nodding, “Mm-hm” and other ways to show you are listening."}]
  },
  /* ===================== LESSON 6 · Turn-taking and interruptions ===================== */
  {id:"a1u6-l6", title:"Taking turns and handling interruptions", minutes:40,
   hook:{q:"Two friends talk over each other all evening. Afterward, both say it was a great conversation. How is that possible?", options:["They didn’t really hear each other","For some speakers, talking along is a way to show enthusiasm","They were angry but too polite to say so","It isn’t possible: overlap is always rude"], answer:1,
     reveal:"**Talking along can show enthusiasm.** The linguist Deborah Tannen recorded a dinner with friends and published her analysis in 1984. Some guests often spoke at the same time as others, to agree, to add or to show excitement. Among themselves, this felt warm. Guests who were used to waiting for a pause felt interrupted. Not every overlap is an interruption. This lesson shows how to take, keep and give turns, and how to handle real interruptions."},
   goals:[
     "Get into a conversation at the right moment, and buy time politely",
     "Keep your turn when you are not finished",
     "Hand the turn to someone else by name",
     "Tell supportive overlap from interruption, and handle interruptions politely and firmly"
   ],
   learn:[
    {h:"Taking a turn", body:[
      {lead:"In lesson 1, you saw that the next speaker starts very soon after the last one stops. In a group, or with a fast talker, this can make it hard to get in."},
      "Watch for a [[transition-point|transition point]]: a finished sentence, a falling voice, a look around. Then get ready **before** it comes:",
      {list:[
        "**Show you want to speak:** take a breath, lean in a little, look at the speaker, or lift a hand slightly.",
        "**Start with a short opener:** “So…”, “Can I add something?”, “That reminds me…”, “Just to build on that…”",
        "**Buy time if you need it:** “That’s a good question. I think…” or “Hmm, let me think. Probably…” The opener holds the turn while you plan."
      ]},
      {tip:"If you wait for a long silence in a lively group, it may never come. Start at the end of a sentence, with a short opener, and speak a little louder for the first few words."},
      "For seminars and study groups, see also {{seminar-discussion}}."
    ]},
    {h:"Keeping your turn", body:[
      "Sometimes you need to pause in the middle of a point, for example to find a word. Listeners may hear the pause as the end of your turn. [[turn-holding|Turn-holding]] signals tell them you are not finished:",
      {list:[
        "**An unfinished sentence:** stop on “and”, “but”, “so” or “because”, not after a full sentence.",
        "**A level or rising voice** at the pause, instead of a fall.",
        "**“Um” or “uh”:** Herbert Clark and Jean Fox Tree (2002) argued that speakers use these to signal a delay is coming, with “um” for longer ones. See {{pauses-and-fillers}}.",
        "**Announce the shape:** “Two things. First… And second…” Listeners wait for the second.",
        "**Your hand:** a raised hand or finger can say “one moment”."
      ]},
      "Holding your turn is fine while you finish a point. Holding it for a long time, with no space for others, is not. When you finish, let your voice fall and look at the others."
    ]},
    {h:"Giving the turn", body:[
      "A turn can end in an open way (anyone can speak next) or be handed to one person. The clearest handover uses a **name** and a **question**:",
      {list:[
        "“What do you think, Ana?”",
        "“Tariq, you’ve done this before. How did it go for you?”",
        "“I’ll stop there. Questions?”"
      ]},
      "Handing over by name helps people who wait for a clear invitation, and quieter people in a group (lesson 8). It also avoids two people starting at the same time, which is common on calls (lesson 9).",
      {h:"Your turn 1"},
      "Write one short line for each situation.",
      {ol:[
        "**Get in:** at a team lunch, three colleagues are talking fast about a new café. You have been there and want to add something.",
        "**Buy time:** your manager asks, “What would you change about the process?” You need a moment.",
        "**Keep your turn:** you are explaining two problems with a plan. After the first, a colleague starts to answer.",
        "**Hand over:** you have given your opinion in a meeting. Bea, who knows the topic well, hasn’t spoken yet."
      ]},
      "Possible answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1** (examples).",
      {ol:[
        "At the end of someone’s sentence: “Oh, I’ve been there! The noodles are great.”",
        "“That’s a good question. Let me think… I’d probably start with the forms.”",
        "“Just a second, there’s one more problem. Second…” with a small raised hand.",
        "“Bea, you know this area well. What do you think?”"
      ]}
    ]},
    {h:"Overlap is not always interruption", body:[
      "Two kinds of overlap sound alike but do different jobs.",
      {table:[["","Supportive overlap","Interruption"],["What it does","Supports the speaker: agrees, adds, finishes together","Takes the turn away"],["Topic","Stays on the speaker’s topic","Often changes or challenges the topic"],["Length","Short","The interrupter keeps talking"],["The first speaker","Keeps going","Stops"],["Example","“…and the view was—” “Amazing, right?” “Amazing!”","“…and the view was—” “Anyway, did you see the game?”"]]},
      "Researchers often call the first kind [[cooperative-overlap|cooperative overlap]] and the second [[competitive-interruption|competitive interruption]]. Not every interruption is competitive or rude. Someone may cut in to fix a misunderstanding or because time is short. Look at what the overlap does."
    ]},
    {h:"Two styles of overlap", body:[
      "Tannen called the style of the talk-along guests **high-involvement** and the style of the wait-for-a-pause guests **high-considerateness**. Both are polite in their own way. Lesson 10 returns to these styles. For now, remember this: if someone talks along with you and then lets you finish, they may be showing enthusiasm.",
      {h:"Your turn 2"},
      "In this conversation, a bracket [ marks where the next speaker starts while the first is still talking. Label each overlap (1 to 4) **supportive** or **interruption**, and give a reason.",
      {ex:"Ines: We’re planning a trip to the coast in [May, maybe the—\nOmar: (1) [Oh, May is perfect.\nInes: Yes! Maybe the second week. We want to rent a [small house near—\nOmar: (2) [A house, nice.\nInes: Near the old harbor. And my sister [says the—\nKatya: (3) [Speaking of sisters, mine just got a new job in Berlin. She starts on Monday, and…\nOmar: (4) Sorry, Katya, one second. Ines, your sister says what?", label:"Your turn 2: the trip"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {ol:[
        "**Supportive.** It is short and agrees, and Ines keeps going.",
        "**Supportive.** It is a short reaction on her topic. Ines finishes her sentence.",
        "**Interruption.** Katya takes the turn and changes the topic before Ines finishes.",
        "**Interruption, but a helpful one.** Omar cuts in to give the turn back to Ines. He uses Katya’s name and a short apology."
      ]},
      "Overlap 4 shows that interrupting can be kind when it protects someone else’s turn."
    ]},
    {h:"Interrupting well, and being interrupted", body:[
      "**When you need to interrupt**, keep it short and clear: a name, a short apology, a reason, and a way back.",
      {list:[
        "“Sorry, Paul, can I jump in? We have five minutes left.”",
        "“Sorry to interrupt, but I think we mean different things by ‘launch’.”",
        "After your point: “Sorry, go on.” or “Back to you.”"
      ]},
      "**When someone interrupts you**, you have three good options:",
      {list:[
        "**Keep going** for a few words, a little louder, then finish your sentence.",
        "**Ask for time:** “Hold on, let me finish this point, then I’d like to hear yours.”",
        "**Let them speak, then come back:** “Going back to what I was saying…”"
      ]},
      "Choose by situation. A quick, enthusiastic overlap needs nothing. An interruption that changes the topic can be handled with the second option. Say it calmly; firm doesn’t mean angry.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u6-l6-s1", textLabel:"Your card", t:"Your turn 3: hold, give and take the turn", prompt:"Role-play a team meeting using the card. Answer each line out loud: buy time, then give the two points about the schedule on the card; keep your turn calmly when Leo cuts in; hand the turn to Mina by name with a question; and interrupt Leo politely with a name, a short apology and a reason. Take about one minute in total.", seconds:60, text:"**A team meeting about the new schedule.** Read each line, then answer out loud.\n\n**1. Your manager:** “What do you think of the new schedule?”\n(Buy a little time, then give your first point.)\n\n**Your two points:** you like knowing your shifts two weeks ahead, and the late shift ends at 11 p.m., which is too late for people who take the bus.\n\n**2. Leo, cutting in after your first point:** “Yeah, but the old one was worse—”\n(Keep your turn politely and give your second point.)\n\n**3. (Silence.)** Mina knows the schedule well but hasn’t spoken.\n(Hand the turn to Mina.)\n\n**4. Leo, five minutes before the end:** “…and then on Sunday we drove to the lake, and my cousin’s car broke down, so…”\n(Interrupt politely and bring the meeting back.)", rubric:["In line 1, I used a short opener to buy time","In line 2, I kept my turn calmly, without sounding angry","I gave two clear points about the schedule","In line 3, I handed over to Mina by name with a question","In line 4, my interruption had a name, a short apology and a reason"], model:"Hold on, Leo, let me finish this point. Second, the late shift is too long."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. “Good question. Let me think… I have two points. First, I like that we know our shifts two weeks ahead.”\n2. “Hold on, Leo, let me finish this point, then I’d like to hear yours. Second, the late shift ends at eleven, which is too late for people who take the bus.”\n3. “Mina, you’ve worked with schedules before. What do you think?”\n4. “Sorry, Leo, can I jump in? We have five minutes left, and we still need to decide about Fridays.”", label:"Model answer to Your turn 3 (about one minute)"},
      "Notice the calm tone in line 2 and the reason in line 4. If you sounded sharp, try again more slowly: being firm comes from clear words, not volume."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Waiting for a silence that never comes","Start at the end of a sentence with a short opener"],["Going silent while you think, so others take the turn","Buy time: “Let me think…” or stop on “and…”"],["Treating every overlap as rude","Ask what it does: support or take over?"],["Holding the turn too long","Finish, let your voice fall, hand over by name"],["Snapping when interrupted","“Let me finish this point, then I’d like to hear yours.”"]]}
    ]},
    {h:"Key words", body:[
      {terms:["turn-holding","cooperative-overlap","competitive-interruption"]},
      "The {{pauses-and-fillers}} entry from Unit 3 explains when “um” helps and when it gets in the way."
    ]}
   ],
   try:[
    {id:"a1u6-l6-x1", after:0, type:"mcq", q:"Your friends are talking fast about a movie you’ve seen. You want to join in. What works best?", options:[
      {t:"Wait for a long silence, then start", why:"In a lively group, a long silence may not come."},
      {t:"Raise your hand and wait until someone in the group calls on you by name", why:"That is fine in a class, but unusual among friends."},
      {t:"Start in the middle of someone’s sentence with a new topic", why:"That is a competitive interruption."},
      {t:"Start at the end of someone’s sentence with a short opener: “Oh, I saw it too!”", ok:true, why:"A transition point plus an opener gets you in naturally."}]},
    {id:"a1u6-l6-x2", after:0, type:"mcq", q:"A colleague asks you a hard question in a meeting. You need a moment. What should you say?", options:[
      {t:"“That’s a good question. Let me think…”", ok:true, why:"It holds the turn and explains the pause."},
      {t:"Nothing, until you have the full answer", why:"Others may hear the silence as the end of your turn, or as a “no”."},
      {t:"“I don’t know.”", why:"You may know; you just need time."},
      {t:"“Next question.”", why:"This avoids the question."}]},
    {id:"a1u6-l6-x3", after:1, type:"sort", q:"Which pauses invite someone else to speak, and which hold the turn?", buckets:["Invites the next speaker","Holds the turn"], items:[
      {t:"“…so that’s my view.” (voice falls)", b:0, why:"It is a finished sentence with a fall."},
      {t:"“…and the other thing is…” (pause)", b:1, why:"The sentence is unfinished."},
      {t:"“Two things. First, the price.” (pause)", b:1, why:"Listeners wait for the second thing."},
      {t:"“What do you think, Ana?”", b:0, why:"It is a handover by name."},
      {t:"“Um…” (level voice)", b:1, why:"“Um” signals a delay is coming."}]},
    {id:"a1u6-l6-x4", after:3, type:"mcq", q:"In a meeting, Ji-woo has said nothing. You want to hear her view. What is the clearest way?", options:[
      {t:"“Does anyone else want to say something before we move on to the next item?”", why:"It is open, but people who wait for a clear invitation may not answer."},
      {t:"“Ji-woo, you worked on the last version. What do you think?”", ok:true, why:"A name plus a question hands the turn clearly."},
      {t:"Look at her across the table and wait until she decides to speak", why:"She may not notice, or others may speak first."},
      {t:"“Ji-woo never talks.”", why:"This puts her on the spot unkindly."}]},
    {id:"a1u6-l6-x5", after:4, type:"match", q:"Match each overlap with what it is doing.", pairs:[
      ["“…and we won!” “You won! Amazing!”","Supportive overlap","It is short and on the speaker’s topic."],
      ["“…the budget is—” “Forget the budget, what about the party?”","Interruption that changes the topic","It takes the turn and moves away."],
      ["“…the meeting is on the fifth—” “The fifth or the fifteenth?”","Interruption to fix a misunderstanding","It cuts in, but helps the conversation."],
      ["“…it was so—” “—so cold, I know!” “So cold!”","Finishing together","Saying the end together shows involvement."]]},
    {id:"a1u6-l6-x6", after:5, type:"mcq", q:"According to Tannen’s analysis, why did some dinner guests feel interrupted while others enjoyed the same conversation?", options:[
      {t:"Some of the guests had poor English and couldn’t follow the fast conversation", why:"The difference was about conversational style, not language level."},
      {t:"Some guests were rude on purpose, to show they were more important than others", why:"The talk-along guests meant to be warm."},
      {t:"They had different styles: some talked along, others waited for pauses", ok:true, why:"These are the high-involvement and high-considerateness styles."},
      {t:"The room was too noisy", why:"Noise was not the explanation."}]},
    {id:"a1u6-l6-x7", after:7, type:"order", q:"Put the parts of a polite interruption in order.", items:[
      {t:"“Sorry, Paul,”", why:"The name and a short apology come first."},
      {t:"“can I jump in?”", why:"Ask for the turn."},
      {t:"“We have five minutes left, and we still need to decide the date.”", why:"Give the reason."},
      {t:"“After that, back to you.”", why:"Offer a way back."}]},
    {id:"a1u6-l6-x8", after:7, type:"mcq", q:"You are explaining a plan, and a colleague cuts in with a different topic. Which reply is polite and firm?", options:[
      {t:"“Excuse me! I was talking! Please wait until I have completely finished!”", why:"It is firm, but it sounds angry."},
      {t:"Stop talking, let them take over, and never return to the point you were making", why:"Your point is lost."},
      {t:"Talk louder and louder until they stop", why:"It turns into a contest."},
      {t:"“Hold on, let me finish this point, then I’d like to hear yours.”", ok:true, why:"It is calm and clear, and it promises them a turn."}]},
    {id:"a1u6-l6-x9", after:7, type:"spot", q:"Tap the lines where Ravi handles turns well.", ask:"handles the turn well", parts:[
      {t:"“Sorry, Dana, one second: did you say Tuesday or Thursday?”",flag:true, why:"It is a short interruption, with a name, to fix a misunderstanding."}," ",
      {t:"(Ravi talks for six minutes without a pause.)",flag:false, why:"Holding the turn too long leaves no space."}," ",
      {t:"“Hold on, let me finish, then I’d like to hear yours.”",flag:true, why:"It holds the turn calmly and makes a promise."}," ",
      {t:"“Whatever. Anyway, my vacation…”",flag:false, why:"It is a dismissive topic change."}," ",
      {t:"“Malik, what’s your view?”",flag:true, why:"It is a clear handover by name."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Get in, hold, hand over", how:[
       "In one group conversation or meeting, use one opener to get in, one turn-holding signal, and one handover by name."]},
     {t:"Watch the overlaps", how:[
       "In a lively conversation, notice two overlaps. Was each supportive or an interruption? How did the first speaker react?"]},
     {t:"Reflect", how:[
       "Did I start at transition points instead of waiting for silence?",
       "When I was interrupted, did I stay calm and clear?",
       "Did I give quieter people a clear turn?"]}],
    proof:"Notes on one conversation: an opener you used, one overlap you noticed and how you handed over a turn."},
   read:[{book:"commprac", where:"Chapter 12 “Nonverbal Communication”, Section 12.6 “Six Purposes of Nonverbal Communication”", note:"How the body regulates turns: “your turn now” and “let me finish”."}]
  },
  /* ===================== LESSON 7 · Changing topic and ending ===================== */
  {id:"a1u6-l7", title:"Changing the topic and ending well", minutes:40,
   hook:{q:"In a lab study, pairs of strangers chatted until one of them wanted to stop. Afterward, each person said when they had wanted the conversation to end. How often did it end when both people wanted it to?", options:["About 70% of the time","About half of the time","Under 2% of the time","It never ended at all"], answer:2,
     reveal:"**Under 2% of the time.** Adam Mastroianni and colleagues (2021) reported this in a study of 126 pairs of strangers. In another study, people described their last conversation, most often with a family member, partner or friend. In both studies, the length people wanted was far from the real length, and people also misjudged when their partner wanted to stop. Nobody can see the other person’s wishes. Clear, kind topic changes and endings help both sides."},
   goals:[
     "Change the topic smoothly, using a link or a short signal",
     "Explain why people often misjudge when a conversation should end",
     "End a conversation with a pre-closing signal, a reason, thanks and a goodbye",
     "Leave a group or a talkative person kindly"
   ],
   learn:[
    {h:"Changing the topic", body:[
      {lead:"Topics run out, or a new one is needed. How you move to it decides whether the change feels natural or rude."},
      "The smoothest change is a [[stepwise-topic-shift|stepwise topic shift]]: you move through a link to something just said.",
      {list:[
        "“Speaking of trips, are you going anywhere this summer?”",
        "“That reminds me, did you hear about the new library?”",
        "“You mentioned your daughter plays soccer. Does she play on weekends?”"
      ]},
      "When there is no link, use a short signal that tells people a change is coming:",
      {list:[
        "“On a different note…”",
        "“By the way…”",
        "“Can I change the subject for a second?”",
        "“Before I forget…”"
      ]},
      "Change the topic when it has run out (short answers, repeated “yeah”), when someone looks uncomfortable, or when someone can’t join in. A sudden change with no link and no signal can feel like you weren’t listening.",
      {ex:"Before: Selin: “…and the hospital finally said my dad can come home on Friday.” Arturo: “Did you see the game last night?”\n\nAfter: Selin: “…and the hospital finally said my dad can come home on Friday.” Arturo: “Oh, that’s great news. You must be relieved.” (Selin talks a little more.) Arturo: “On a different note, are you still coming to the game on Saturday? It might be a nice break.”", label:"Worked example: from the hospital to the game"},
      "Arturo’s second version responds to Selin’s news first, waits until she has finished, then signals the change."
    ]},
    {h:"Smooth the changes", body:[
      {h:"Your turn 1"},
      "Each topic change below is abrupt. Rewrite the second line with a link or a signal, and respond to the first line if it needs it.",
      {ol:[
        "“My cat has been sick all week.” Next line: “What time is the meeting tomorrow?”",
        "At a work lunch, after ten minutes on the weather: “Who do you think will get the manager job?”",
        "“I just finished a book about bees, it was fascinating.” Next line: “I need to buy honey.”"
      ]},
      "Possible answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1** (examples).",
      {ol:[
        "“Oh no, poor thing. Is she any better?” (Listen.) “I hope she recovers soon. Before I forget, what time is the meeting tomorrow?”",
        "“On a different note, has anyone tried the new place across the street?” The manager question may be sensitive at a work lunch; a lighter topic is safer.",
        "“Bees! What was the most surprising part?” Later: “Speaking of bees, I need to buy honey. Do you know a good local one?”"
      ]},
      "In number 3, the second line had a natural link. It only needed to come later, after a follow-up."
    ]},
    {h:"Why endings are hard", body:[
      "In the Mastroianni study, conversations almost never ended when both people wanted them to. On average, the gap between the length people wanted and the real length was about **half** the conversation. Some people wanted to stop sooner, some wanted to go on, and in many pairs both wanted to stop earlier.",
      "People also guessed their partner’s wishes badly. In the lab study, they misjudged by a lot. One likely reason is that politeness hides what we want. People keep talking because they think the other person wants to, or stop because they think the other person is bored.",
      {key:"Ending a conversation is normal, not rude. A clear, warm ending helps both people."},
      "This also means: if someone ends a conversation with you, it doesn’t mean they disliked it. It may simply be time."
    ]},
    {h:"The shape of a good ending", body:[
      "Endings in English, as in many languages, rarely happen in one line. In a 1973 study of closings, Emanuel Schegloff and Harvey Sacks described [[pre-closing|pre-closing]] words like “Okay…”, “Well…” or “So…”, said with a falling voice. They signal “I’m ready to finish” and give the other person a chance to add anything last.",
      "A complete ending often has five steps:",
      {ol:[
        "**Pre-closing:** “Well…”, “Okay, so…”",
        "**A short reason:** “I should go and find my team.” “I need to catch my train.”",
        "**Appreciation:** “It was great to meet you.” “Thanks for telling me about the course.”",
        "**A plan or wish:** “See you at the next meeting.” “Good luck with the move!”",
        "**Goodbye:** “Bye!” “Take care.”"
      ]},
      "The reason should be true and short. Lines like “I’m going to get some food” or “I promised to say hello to a colleague” are fine. An [[exit-line|exit line]] that is honest and kind ends the conversation without hurting anyone.",
      {h:"Your turn 2"},
      "Rewrite this abrupt ending with all five steps.",
      {ex:"(Diego and Laila have been chatting at a community fair for twenty minutes. Diego wants to go to the food stands.)\nDiego: “Okay, bye.” (He walks away.)", label:"Your turn 2: the community fair"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Diego: “Well… (pause) I think I’ll go and find some food before the lines get long. It was really nice talking to you, Laila. Thanks for the tip about the bike repair stand. Maybe see you at the next fair? Bye!”", label:"Model answer to Your turn 2"},
      "It has a pre-closing (“Well…”), a reason (food), appreciation (nice talking, the tip), a plan (next fair) and a goodbye. It is still short. Laila knows the conversation went well."
    ]},
    {h:"Endings in different settings", body:[
      {table:[["Setting","A kind way out"],["A party or event","Introduce them to someone: “Have you met Sam? He also cycles.” Then leave them talking."],["A colleague at their desk","“I’ll let you get back to work. Thanks for the help.”"],["A neighbor in the hallway","“Anyway, I’d better get these bags inside. Have a good evening!”"],["Someone who doesn’t notice your signals","Be kind and more direct: “I’m sorry, I have to go now. Let’s talk more another time.”"]]},
      "If the other person keeps talking after your pre-closing, say your reason again and start moving: stand up, pick up your bag, take a step back. Unit 5 explains these body signals (see {{posture-and-movement}}).",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u6-l7-s1", textLabel:"Your card", t:"Your turn 3: three endings", prompt:"End each of the three conversations on the card politely, out loud. In scenes 1 and 2, use a pre-closing word (“Well…”, “Okay…”), a short true reason, thanks or a kind word, a plan or wish, and goodbye. In scene 3, you already used a pre-closing and the other person didn’t take the hint, so skip it: be kind but more direct, with a reason. Take about one minute in total.", seconds:60, text:"**Scene 1.** At a networking event, you have talked with Felipe for fifteen minutes. You want to meet other people.\n\n**Felipe:** “…so that’s how I ended up in marketing.”\n\n**Scene 2.** Your neighbor Mrs. Adeyemi stops you in the hallway. You are carrying heavy grocery bags.\n\n**Mrs. Adeyemi:** “…and the new plants by the door look lovely, don’t they?”\n\n**Scene 3.** A colleague keeps talking about his vacation photos. You have a meeting in two minutes. You already said, “Well, I should…” once.\n\n**Colleague:** “Oh, and wait, here’s one more from the beach!”", rubric:["In scenes 1 and 2, the ending started with a pre-closing word like “Well” or “Okay”","Each ending gave a short reason","Each ending had thanks or a kind word","In scenes 1 and 2, I added a plan or a wish","In scene 3, I was more direct but still kind"], model:"Well, I should go and say hello to a few more people. It was great to meet you, Felipe."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. “Well, I should go and say hello to a few more people. It was great to meet you, Felipe. Thanks for the story! Let’s connect online. Enjoy the evening.”\n\n2. “They do! Okay, I’d better get these groceries inside before the ice cream melts. Have a good evening, Mrs. Adeyemi!”\n\n3. “It looks beautiful. I’m sorry, I really have to go now. My meeting starts in two minutes. Show me the rest at lunch?”", label:"Model answer to Your turn 3 (about one minute)"},
      "In scene 3, the speaker is direct (“I have to go now”) but keeps it warm with a plan for later. If your take ended with a sudden “Bye”, add a reason and a kind word."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Changing the topic with no link or signal","Link to what was said, or signal: “On a different note…”"],["Changing the topic away from someone’s important news","Respond first, then change"],["Staying in a conversation you want to leave, out of politeness","End it kindly. The other person may want to end too."],["“Okay, bye” and walking away","Use a pre-closing, a reason, thanks, a plan and a goodbye"],["Inventing a big excuse","A short, true reason is enough"]]}
    ]},
    {h:"Key words", body:[
      {terms:["stepwise-topic-shift","pre-closing","exit-line"]},
      "Lesson 9 shows how to end phone and video calls, where nobody can see you pick up your bag."
    ]}
   ],
   try:[
    {id:"a1u6-l7-x1", after:0, type:"mcq", q:"Your friend has just talked about her garden. You want to ask about her new job. What is the smoothest change?", options:[
      {t:"“So, the new job?”", why:"It is a bit sudden, with no link or signal."},
      {t:"“Gardens are boring. Tell me about your job.”", why:"This dismisses her topic."},
      {t:"“On a different note, how’s the new job going?”", ok:true, why:"A signal prepares her for the change."},
      {t:"Wait until she stops talking about gardens forever", why:"You can change the topic politely when it has run its course."}]},
    {id:"a1u6-l7-x2", after:0, type:"sort", q:"Sort the topic changes.", buckets:["Link to what was said","Signal with no link"], items:[
      {t:"“Speaking of rain, did your roof get fixed?”", b:0, why:"It picks up “rain” from the conversation."},
      {t:"“By the way, are you free on Thursday?”", b:1, why:"It is a signal, with no link."},
      {t:"“You mentioned Spain. Have you been to Seville?”", b:0, why:"It links to something mentioned."},
      {t:"“Can I change the subject for a second?”", b:1, why:"It is a clear signal of a change."},
      {t:"“Your story about the interview reminds me of my first job.”", b:0, why:"It links to her interview story."}]},
    {id:"a1u6-l7-x3", after:3, type:"mcq", q:"What did Mastroianni and colleagues find about when conversations end?", options:[
      {t:"Most conversations end at exactly the moment when both people want them to end", why:"Almost none did."},
      {t:"They rarely end when both want, and people misjudge their partner’s wishes", ok:true, why:"The gap was about half the conversation’s length on average."},
      {t:"People always want conversations to be longer", why:"Some wanted longer, many wanted shorter."},
      {t:"Strangers always end conversations too early, but friends end them at the right time", why:"The finding was about a mismatch in both directions."}]},
    {id:"a1u6-l7-x4", after:3, type:"mcq", q:"A colleague ends your chat with, “Well, I should get back to my emails. Great talking to you!” What should you conclude?", options:[
      {t:"It’s time for them to go, and they ended kindly", ok:true, why:"It is a warm ending, nothing more."},
      {t:"You talked too much", why:"That is not necessarily true. People end conversations for many reasons."},
      {t:"They didn’t enjoy the conversation", why:"Ending is normal; it doesn’t show dislike."},
      {t:"You should keep talking, to be polite", why:"They have signaled the end."}]},
    {id:"a1u6-l7-x5", after:5, type:"order", q:"Put the parts of this ending in order.", items:[
      {t:"“Okay, so…”", why:"A pre-closing word comes first."},
      {t:"“I should go and catch my bus.”", why:"Then comes a short reason."},
      {t:"“It was lovely to see you, Bongani.”", why:"Then comes appreciation."},
      {t:"“Let’s get coffee next week.”", why:"Then comes a plan."},
      {t:"“Bye!”", why:"The goodbye comes last."}]},
    {id:"a1u6-l7-x6", after:4, type:"mcq", q:"What is the job of a pre-closing word like “Well…” said with a falling voice?", options:[
      {t:"To start a new topic, so the conversation doesn’t end too soon after a silence", why:"It signals the opposite: the end is near."},
      {t:"To ask the other person to repeat the last thing they said, more clearly this time", why:"That would be a repair."},
      {t:"To show you are angry", why:"It is a neutral signal."},
      {t:"To signal you are ready to finish, and let the other person add anything", ok:true, why:"This is how Schegloff and Sacks described pre-closings."}]},
    {id:"a1u6-l7-x7", after:5, type:"spot", q:"Tap the parts of Haruto’s ending that make it kind and complete.", ask:"makes the ending kind", parts:[
      {t:"“Well,",flag:true, why:"It is a pre-closing word."}," ",
      {t:"I should find my seat before the movie starts.",flag:true, why:"It is a short, true reason."}," ",
      {t:"Thanks for the recommendation!",flag:true, why:"It shows appreciation."}," ",
      {t:"I hate long trailers.",flag:false, why:"It is an extra comment that doesn’t help close."}," ",
      {t:"Enjoy the movie!”",flag:true, why:"It is a kind wish."}]},
    {id:"a1u6-l7-x8", after:6, type:"mcq", q:"At a party, you want to leave a conversation with a guest who knows nobody else. What is the kindest way?", options:[
      {t:"Say you need the bathroom, then don’t come back, so you avoid an awkward goodbye", why:"It leaves them alone with no one to talk to."},
      {t:"Introduce them to someone with a shared interest, then leave them talking", ok:true, why:"They aren’t left alone, and you can go."},
      {t:"Stay with them all evening, since leaving a guest alone at a party is always rude", why:"You can be kind and still move on."},
      {t:"Walk away during their sentence", why:"It is abrupt and hurtful."}]},
    {id:"a1u6-l7-x9", after:6, type:"mcq", q:"You said, “Well, I should go,” but your neighbor keeps talking. What next?", options:[
      {t:"Give up and stay another hour", why:"You can be kind and still leave."},
      {t:"Pretend your phone is ringing, so you have a reason to walk away", why:"A made-up excuse isn’t needed; a true reason works."},
      {t:"Say the reason again, be a little more direct, and start moving", ok:true, why:"Clear words plus movement make the ending clear."},
      {t:"Stop answering and look at your phone until they stop", why:"Silence feels cold."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"One smooth topic change", how:[
       "In one conversation, change the topic with a link (“Speaking of…”) or a signal (“On a different note…”)."]},
     {t:"One complete ending", how:[
       "End one conversation with all five steps: pre-closing, reason, thanks, plan, goodbye.",
       "Notice how the other person responds."]},
     {t:"Reflect", how:[
       "Did I respond to the other person’s topic before changing it?",
       "Did I stay longer than I wanted, out of politeness?",
       "Was my ending warm and clear?"]}],
    proof:"Notes on one topic change and one ending you used, and how the other person reacted."},
   read:[{book:"eling", where:"Chapter 8 “Pragmatics”, Section 8.5 “The Cooperative Principle”", note:"Why listeners expect each turn to be relevant to the last, which is one reason sudden topic changes puzzle people."}]
  },
  /* ===================== LESSON 8 · Groups ===================== */
  {id:"a1u6-l8", title:"Group conversations: joining in and including others", minutes:40,
   hook:{q:"Researchers watched people chatting in groups at social gatherings. What was the usual upper limit on the number of people in one conversation?", options:["About four","About eight","About twelve","There was no limit"], answer:0,
     reveal:"**About four.** Robin Dunbar, Neil Duncan and Daniel Nettle (1995) observed freely forming conversation groups and found an upper limit of about four people in one conversation. Larger groups tended to split into smaller ones. They linked this limit to how speech is produced and heard. So at a table of seven, expect two conversations. This lesson shows how to join a group, and how to make sure nobody is left out."},
   goals:[
     "Explain why bigger groups split into smaller conversations",
     "Join a group conversation in a natural way",
     "Notice when someone is left out, and bring them in",
     "Balance a group: give quieter people space and redirect someone who talks a lot"
   ],
   learn:[
    {h:"How groups work", body:[
      {lead:"A conversation between two people is a back-and-forth. In a group, everyone competes for the same turns."},
      "In the Dunbar study, a single conversation rarely had more than about four people. When more joined, the group usually split. This happens without anyone deciding it. At a big dinner table, the people at each end often end up in separate conversations.",
      "This has three practical results:",
      {list:[
        "**In a large group, small circles are normal.** Joining one circle is easier than speaking to everyone.",
        "**In a group of five or more, someone is often left out** of every conversation. Watch for them.",
        "**Meetings with many people need someone to manage turns.** Unit 13 covers chairing a meeting."
      ]}
    ]},
    {h:"Joining a group", body:[
      "People talking together usually stand in a rough circle, facing a shared space. The researcher Adam Kendon called this shape an [[f-formation|F-formation]]. Its shape tells you whether you can join:",
      {list:[
        "**An open circle,** with a gap or people half turned outward, usually welcomes newcomers.",
        "**A closed circle,** shoulders together and faces close, often means a private talk. Wait, or find another group."
      ]},
      "To join an open group:",
      {ol:[
        "**Approach** at the open side, and stand at the edge.",
        "**Catch someone’s eye** and smile. Often someone makes space.",
        "**Listen first** for a minute. Nod, laugh, react, so people know you are with them.",
        "**Add to the current topic,** not a new one: a comment, a question, a short experience.",
        "**Introduce yourself** at a natural pause, if people don’t know you."
      ]},
      {ex:"Three colleagues are talking about a new coffee machine. Ngozi stands at the open side and smiles. Kai steps back a little to make room. Ngozi listens and laughs at a joke about the milk button. When Kai says, “Nobody knows how to clean it,” she adds: “There’s a video on the side panel, I watched it yesterday. It takes two minutes.” Kai: “Oh, nice! Sorry, we haven’t met. I’m Kai.” “Ngozi. I just joined IT.”", label:"Worked example: joining the coffee group"},
      "Ngozi doesn’t start with “Hi, I’m Ngozi,” which would stop the conversation. She joins the topic first, and the introduction follows."
    ]},
    {h:"Join two groups", body:[
      {h:"Your turn 1"},
      "For each scene, decide whether to join now, and write what you would do and say.",
      {ol:[
        "At a neighborhood party, four people stand in a loose circle with a gap, talking about a local soccer team. You follow the team.",
        "At a conference, two people stand close together, facing each other, speaking quietly.",
        "At a wedding, a group at the next table is laughing about a dance class. You took the same class last year."
      ]},
      "Possible answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1** (examples).",
      {ol:[
        "**Join.** Stand at the gap, listen, react. Then add on their topic: “Did you see the last goal? I still can’t believe it.” Introduce yourself at a pause.",
        "**Wait.** A closed pair speaking quietly may be private. Find another group, or wait until they open up.",
        "**Join.** Listen first, then: “The salsa class at the community center? I took it last year. Is the teacher still the one with the red shoes?”"
      ]}
    ]},
    {h:"Including others", body:[
      "Being left out of a group conversation is common, and it hurts. Signs that someone is outside: they stand at the edge, others’ backs face them, they haven’t spoken, they laugh a moment late.",
      "Small moves bring them in:",
      {list:[
        "**Open the circle:** take a small step back so there is room.",
        "**Give a short catch-up:** a [[catch-up-summary|catch-up summary]] tells a newcomer what the group is talking about. “We were just arguing about the best pizza in town. Where do you go?”",
        "**Ask an easy question by name:** “Emeka, you lived in Lagos. What do you miss most about it?”",
        "**Explain inside jokes,** or leave them out.",
        "**Share your eye contact** around the whole group, including people you don’t know yet.",
        "**Mind the language:** if people switch to a language not everyone speaks, switch back or give a quick summary. [[code-switching|Code-switching]] is a normal skill, but it can leave people out."
      ]},
      {h:"Your turn 2"},
      "Wen joins three classmates at a study-group dinner. In your notes, find **three** moves that leave her out. Then write a better line for each.",
      {ex:"Wen arrives and stands behind Marta’s chair.\nMarta: …so then Andre said “the spoon incident” again! (Laughs.)\nAndre: Never again! (They all laugh. Nobody looks at Wen.)\nDev: Anyway, did you two finish the slides?\nMarta: Almost. Andre, you’re doing the chart, right?\nWen: (quietly) Hi, everyone.\nDev: Oh, hi. (He turns back.) So, the chart…", label:"Your turn 2: the study-group dinner"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (examples).",
      {ol:[
        "**The inside joke** (“the spoon incident”) with no explanation, and nobody looks at Wen. Better: “Wen! Come sit. Long story: Andre dropped a spoon in the soup at the last dinner.”",
        "**Nobody makes room** while Wen stands behind a chair. Better: Marta moves her chair: “Here, there’s space.”",
        "**Dev’s “Oh, hi” and turning back.** Better: “Hi, Wen! We’re talking about the slides. You did the research part, right? Did you find the numbers?”"
      ]},
      "None of the classmates are unkind on purpose. Leaving people out usually happens through small habits, and small moves fix it."
    ]},
    {h:"Balancing the group", body:[
      "In many groups, one or two people do most of the talking. Others wait for a gap that never comes. You don’t have to be in charge to help:",
      {list:[
        "**For a quieter person:** ask an easy question by name, about something they know. Don’t push if they prefer to listen. Some people enjoy a group most as listeners.",
        "**For someone who talks a lot:** acknowledge, then move on. “That’s a good point, Raj. Tomoko, what do you think?”",
        "**For a new person:** give a catch-up and introduce them to one other person: “Lina, this is Ahmed. He also runs.”"
      ]},
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u6-l8-s1", textLabel:"Your card", t:"Your turn 3: welcome, include, balance", prompt:"You are in a small group at a work party. Follow the card: welcome the newcomer, Lina, by name with a catch-up summary and an easy question; bring in a quiet colleague by name; then kindly redirect someone who has talked for a long time, acknowledging him first. Take about one minute in total.", seconds:60, text:"**A work party.** You, Raj and Tomoko are talking about vacation plans. Raj has talked the most.\n\n**1.** Lina, who started last week, walks up to the group and smiles.\n(Welcome her: a catch-up summary and an easy question.)\n\n**2. Lina:** “I’m going to visit my grandparents in Chile.”\n(React, then bring in Tomoko, who hasn’t spoken. You know she lived in Chile for a year.)\n\n**3. Raj:** “Chile! When I was in Peru, I did this amazing trek, and the first day we… [he talks for two minutes]”\n(Kindly redirect the conversation back to Tomoko and Lina.)", rubric:["I welcomed Lina by name","My catch-up told her what we were talking about","I asked Lina an easy question","I brought Tomoko in by name with a question about Chile","I redirected Raj kindly: I acknowledged him, then moved on"], model:"Hi, Lina! We’re talking about vacation plans. Are you going anywhere?"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. “Hi, Lina! Come join us. We’re talking about vacation plans. Raj is going hiking, and I’m staying home and sleeping. Are you going anywhere?”\n2. “Oh, how lovely. Tomoko, you lived in Chile, didn’t you? Where should Lina go?”\n3. “That trek sounds amazing, Raj. You’ll have to show us the photos sometime. Tomoko, sorry, what were you going to say about Chile?”", label:"Model answer to Your turn 3 (about one minute)"},
      "The catch-up is short and gives Lina something to answer. Tomoko’s question is about something she knows. Raj gets a warm acknowledgment before the turn moves on."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Joining a group with a new topic or a long introduction","Listen, then add to their topic"],["Pushing into a closed pair","Look for an open circle"],["Inside jokes with a newcomer present","Explain in one sentence, or skip it"],["Talking only to the person you know","Share your eye contact around the group"],["Putting a quiet person on the spot with a hard question","Ask an easy question about something they know"],["Cutting off a talkative person coldly","Acknowledge, then move on: “Good point. Tomoko?”"]]}
    ]},
    {h:"Key words", body:[
      {terms:["f-formation","catch-up-summary"]},
      "Unit 5 explains how distance and body position change in groups: see {{personal-space-distance}}."
    ]}
   ],
   try:[
    {id:"a1u6-l8-x1", after:0, type:"mcq", q:"Nine friends sit around a long table at a restaurant. Based on the Dunbar study, what is most likely?", options:[
      {t:"One conversation that everyone joins", why:"One conversation rarely holds more than about four people."},
      {t:"Only the oldest person talks", why:"The study found nothing like that."},
      {t:"Nobody talks", why:"People talk; they just split up."},
      {t:"Two or three smaller conversations", ok:true, why:"Larger groups tend to split into smaller ones."}]},
    {id:"a1u6-l8-x2", after:1, type:"sort", q:"Which groups are usually easy to join, and which are better left for now?", buckets:["Usually easy to join","Better to wait"], items:[
      {t:"Four people in a loose circle with a gap", b:0, why:"It is an open circle."},
      {t:"Two people facing each other closely, speaking quietly", b:1, why:"It is a closed, possibly private talk."},
      {t:"A group where someone catches your eye and steps back", b:0, why:"They are making room for you."},
      {t:"Someone crying while a friend comforts them", b:1, why:"It is a private moment."},
      {t:"Three people laughing, half turned toward the room", b:0, why:"Half turned outward usually means open."}]},
    {id:"a1u6-l8-x3", after:1, type:"order", q:"Put the steps for joining a group in order.", items:[
      {t:"Approach at the open side", why:"First, find the way in."},
      {t:"Catch someone’s eye and smile", why:"It is a friendly signal before you speak."},
      {t:"Listen and react for a minute", why:"Show you are with them."},
      {t:"Add something to the current topic", why:"Join their conversation, not a new one."},
      {t:"Introduce yourself at a pause", why:"The introduction comes once you are part of the talk."}]},
    {id:"a1u6-l8-x4", after:1, type:"mcq", q:"You join a group talking about a movie. What is the best first thing to say?", options:[
      {t:"“Which movie? I saw it last week. That ending!”", ok:true, why:"It joins their topic and gives them something to answer."},
      {t:"“Hi, I’m Petra. I’m an engineer, I live in the city and I have two cats.”", why:"A long introduction stops their conversation."},
      {t:"“Does anyone want to talk about football?”", why:"A new topic pushes theirs aside."},
      {t:"Nothing at all for the whole conversation", why:"Listening first is good, but at some point add something."}]},
    {id:"a1u6-l8-x5", after:5, type:"spot", q:"Tap the moves that include the newcomer, Farid.", ask:"includes Farid", parts:[
      {t:"Ana steps back to make room.",flag:true, why:"Opening the circle invites him in."}," ",
      {t:"Ben tells an inside joke without explaining it.",flag:false, why:"Inside jokes leave newcomers out."}," ",
      {t:"Ana: “We were talking about the new bike lanes. Do you cycle, Farid?”",flag:true, why:"It gives a catch-up and an easy question by name."}," ",
      {t:"Ben and Ana switch to a language Farid doesn’t speak.",flag:false, why:"It can leave him out."}," ",
      {t:"Ben looks at Farid as well as Ana while he talks.",flag:true, why:"Sharing eye contact includes him."}]},
    {id:"a1u6-l8-x6", after:5, type:"mcq", q:"A colleague joins your group halfway through a conversation about a team trip. What is a catch-up summary?", options:[
      {t:"“We were just talking about the team trip. Have you been to the lake before?”", ok:true, why:"It tells her the topic and gives her a way in."},
      {t:"A full report of everything that everyone said in the last ten minutes, in order", why:"It is too long. A catch-up is one or two sentences."},
      {t:"Ignoring her until she understands", why:"She may never find a way in."},
      {t:"“You missed everything, sorry. It was a long story, and it’s hard to explain now.”", why:"It shuts her out."}]},
    {id:"a1u6-l8-x7", after:5, type:"mcq", q:"Three of five friends at dinner start speaking Tagalog. The other two don’t speak it. What helps most?", options:[
      {t:"Never speak Tagalog with friends again when anyone else is at the table", why:"Code-switching is a normal skill. The issue is who is left out."},
      {t:"Do nothing; the other two will understand most of it from the tone and the laughter", why:"They may feel left out."},
      {t:"The two others should learn Tagalog", why:"That is not a fix for tonight’s dinner."},
      {t:"Switch back to a shared language, or give a quick summary", ok:true, why:"Everyone can follow again."}]},
    {id:"a1u6-l8-x8", after:6, type:"mcq", q:"In a group, Raj has talked for ten minutes and Mai hasn’t spoken. Which line redirects kindly?", options:[
      {t:"“Raj, stop talking.”", why:"It is direct but harsh."},
      {t:"“Mai, say something! You’ve been sitting there all evening without saying a word.”", why:"It puts Mai on the spot."},
      {t:"“That’s a great story, Raj. Mai, you’ve been to Hanoi too. What did you think?”", ok:true, why:"It acknowledges Raj, then hands over by name."},
      {t:"Wait for Raj to finish, however long it takes, then ask Mai if she has anything to add", why:"Mai may never get a turn."}]},
    {id:"a1u6-l8-x9", after:6, type:"mcq", q:"Arnav is quiet in group conversations. You ask him an easy question, and he answers briefly and smiles. What should you do?", options:[
      {t:"Ask him harder questions until he talks more", why:"Pushing can make him uncomfortable."},
      {t:"Accept that he may prefer to listen, and keep the door open", ok:true, why:"Some people enjoy groups most as listeners."},
      {t:"Tell the group he is shy", why:"Labeling him in front of others can embarrass him."},
      {t:"Stop including him", why:"Keep offering easy ways in."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Join one group", how:[
       "At an event, a break or a class, find an open circle.",
       "Listen first, then add to the current topic before you introduce yourself."]},
     {t:"Bring someone in", how:[
       "In a group, notice someone on the edge. Give them a catch-up or an easy question by name."]},
     {t:"Reflect", how:[
       "Did I read the shape of the group before joining?",
       "Did anyone get left out, and what did I do?",
       "Did I balance my own talking with others’?"]}],
    proof:"Notes on one group you joined and one person you brought in."},
   read:[{book:"commprac", where:"Chapter 16 “Group Communication & Decision-Making”, Section 16.3 “Norms and Roles”", note:"How groups develop habits and roles, including who talks and who listens."}]
  },
  /* ===================== LESSON 9 · Phone and video calls ===================== */
  {id:"a1u6-l9", title:"Conversations on the phone and on video", minutes:40,
   hook:{q:"Researchers compared conversations on Zoom with conversations in person. What happened to the gaps between turns on Zoom?", options:["They were shorter","They were longer","They were the same","They disappeared"], answer:1,
     reveal:"**They were longer.** Julie Boland and colleagues at the University of Michigan reported in 2021 that people took longer to start their turns on Zoom, even though the delays in their setup were small, about 30 to 70 thousandths of a second. Small, changing delays seem to upset the quick timing from lesson 1. On the phone, the body and face disappear completely. This lesson shows how to adjust both kinds of call."},
   goals:[
     "Say what changes in conversation on the phone and on video",
     "Open a call by saying who you are and why you are calling",
     "Check names, numbers and plans by reading them back",
     "Avoid talk-over on video, and end a call with a clear summary"
   ],
   learn:[
    {h:"What changes on a call", body:[
      {lead:"Calls take away some of the signals that make face-to-face talk easy."},
      {table:[["","Phone","Video"],["The face and body","Gone. The voice carries everything.","Small, sometimes frozen or delayed"],["Turn timing","Close to face to face, if the line is good","Delays make gaps longer and cause talk-over"],["Understanding","More repair is needed, because of noise and no lip-reading","Better, but sound can still drop"],["Listener signals","Must be spoken: “Mm-hm”, “Right”","Nods help, but speak them too"]]},
      "On the phone, everything your hands and face would show must move into words, as in Unit 5 (see {{verbal-and-nonverbal}}). Silence sounds like you have gone, so give short vocal signals (lesson 5).",
      "On video, two people often start at the same moment and then both stop. Unit 2 calls this [[talk-over]] and explains how to listen on calls: see {{listening-on-calls}}. Unit 5 covers looking at the lens: see {{on-camera-presence}}."
    ]},
    {h:"Opening a call", body:[
      "Emanuel Schegloff studied the openings of recorded phone calls in the late 1960s and 1970s. He found a regular pattern. The phone rings and is answered (“Hello?”). The callers say who they are and greet each other, and they often exchange “How are you?”. Only then does the caller give the reason for the call.",
      "With friends, people often recognize each other’s voices. With anyone else, a clear [[call-opening|call opening]] does three jobs early: **who you are**, **why you are calling**, and, if needed, **a check** that it’s a good time.",
      {ex:"Before:\nReceptionist: Good morning, Riverside Dental.\nCaller: Yes, hello, um, I have a thing on Thursday, I think, and maybe I can’t come.\n\nAfter:\nReceptionist: Good morning, Riverside Dental.\nCaller: Hi, this is Kemal Aydın. I’m calling about my appointment on Thursday at ten. I need to change it, if possible.", label:"Worked example: calling the dentist"},
      "In the second version, the receptionist knows who is calling, which appointment, and what the caller wants, in two sentences. For a personal call, add a time check: “Hi, it’s Aisha. Is now a good time? I wanted to ask about Saturday.”",
      {h:"Your turn 1"},
      "Rewrite each opening so the listener knows who you are and why you are calling.",
      {ol:[
        "Calling a colleague you rarely speak to: “Hi, it’s me. So, the thing.”",
        "Calling an auto repair shop about your car: “Hello, is my car ready?”",
        "Calling a friend during her workday: “Hey! So I was thinking about the trip, and there are a lot of options, and…”"
      ]},
      "Possible answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1** (examples).",
      {ol:[
        "“Hi, Olga, it’s Sam Okonkwo from the design team. I’m calling about the poster for the open day.”",
        "“Hello, this is Mei Lin. I left a blue Toyota with you yesterday for a brake check. I’m calling to ask if it’s ready.”",
        "“Hey, it’s Rosa! Is now a good time, or are you at work? I wanted to talk about the trip, five minutes at most.”"
      ]},
      "Each opening says who, why and, where it helps, a detail the listener needs to find the right thing: the team, the car, the topic."
    ]},
    {h:"During the call", body:[
      "On calls, small misunderstandings happen more often. Three habits prevent most of them:",
      {list:[
        "**Read back important details:** “So that’s Tuesday the 14th at 3:30, with Dr. Osei?” The other person confirms or corrects. Say names and numbers in small groups (see {{names-numbers-spelling}}).",
        "**Say what you are doing during a silence:** “I’m just checking my calendar.” “One moment, I’m writing that down.” Otherwise the other person may think the line has dropped.",
        "**Ask for repair early and specifically** (lesson 1): “Sorry, you broke up. Was that fifteen or fifty?”"
      ]},
      "On **video**, add three more:",
      {list:[
        "**Wait a beat** after someone finishes before you start. It reduces talk-over.",
        "**Hand over by name:** “Lars, what do you think?” Then only Lars starts.",
        "**Use the tools:** the raise-hand button or the chat in a large meeting, and mute when you are not speaking in a noisy place."
      ]},
      {tip:"If you and another person start together and both stop, don’t start a “No, you go”, “No, you go” loop. Decide: “Go ahead, Priya.” or “Sorry, let me just finish this one point.”"},
      {h:"Your turn 2"},
      "Read this video call. In your notes, find **three** problems and say how to fix each one.",
      {ex:"Jonas: …so we need to choose a date for the launch. Thoughts?\nAmira and Felix: (at the same time) I think— / Well—\nAmira: Oh, sorry, you go.\nFelix: No, no, you go.\nAmira: No, please.\n(Silence for four seconds.)\nJonas: Okay… Felix?\nFelix: I’d say the 15th or the 16th.\nJonas: Great, the 16th it is. Bye!\n(Later, Felix prints posters for the 15th.)", label:"Your turn 2: choosing a launch date"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {ol:[
        "**An open question on video** (“Thoughts?”) led to talk-over. Better: “Thoughts? Felix, you first, then Amira.”",
        "**The “you go” loop.** Better: Amira says, “Go ahead, Felix,” and waits.",
        "**No read-back of the decision.** Jonas chose the 16th, but nobody confirmed it. Better: “So, to confirm: the launch is on the 16th. Felix, can you update the posters?”"
      ]},
      "Amira’s idea was also lost: she never got her turn. A named order (“Felix, then Amira”) would have saved it."
    ]},
    {h:"Ending a call", body:[
      "On a call, nobody can see you stand up or pick up your bag. Endings depend on words. Use the steps from lesson 7, with one extra: a **summary** of what you agreed.",
      {ex:"“Okay, so, to sum up: I’ll send you the form today, and you’ll call me back on Friday. Thanks so much for your help, Mr. Petrov. Have a good day. Bye!”", label:"Worked example: closing a call"},
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u6-l9-s1", textLabel:"Your card", t:"Your turn 3: call to change an appointment", prompt:"Phone the clinic to change your appointment. Read each line from the receptionist on the card and answer out loud: say who you are, which appointment you have and why you are calling; read back the new time; give a made-up date of birth in clear groups; and close with a summary, thanks and goodbye. Use a made-up name. Take about one minute in total.", seconds:60, text:"**You have an appointment on Thursday at 10:00 with Dr. Haddad. You need to move it.** Use a made-up name and date of birth.\n\n**1. Receptionist:** “Good morning, Lakeside Clinic, this is Tom speaking.”\n\n**2. Receptionist:** “Sure, let me look… I have Monday the 14th at 3:30, or Wednesday the 16th at 9:15.”\n\n**3. Receptionist:** “Okay, one moment… Can I have your date of birth, please?”\n\n**4. Receptionist:** “That’s all done. Is there anything else?”\n\n**Close the call:** a summary of the new time, thanks and goodbye.", rubric:["In my first line, I said my name and why I was calling","I named my current appointment (Thursday at 10:00)","I chose a time and read it back to check","I said my date of birth in clear groups","I closed with a summary, thanks and goodbye"], model:"Hi, this is Ana Duarte. I’m calling to change my appointment on Thursday at ten."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. “Hi, Tom, this is Ana Duarte. I have an appointment with Dr. Haddad on Thursday at ten, and I need to change it, if possible.”\n2. “Monday the 14th at 3:30 would be great. So, Monday the 14th, 3:30?”\n3. “Sure, it’s May 9th… 1987. May nine, nineteen eighty-seven.”\n4. “No, that’s everything. So, just to confirm: Monday the 14th at 3:30, with Dr. Haddad. Thanks so much for your help, Tom. Bye!”", label:"Model answer to Your turn 3 (about one minute)"},
      "The read-back in line 2 and the summary in line 4 repeat the new time twice. On a call, that is not too much: it is how both sides make sure. In the Speaking Lab, notice whether your date of birth came in clear groups."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting a call without saying who you are","“Hi, this is… I’m calling about…”"],["Long silences while you check something","Say what you are doing: “Just checking my calendar.”"],["Agreeing to a time without reading it back","“So that’s Monday the 14th at 3:30?”"],["Open questions to a group on video","Name the order: “Felix, then Amira.”"],["The “No, you go” loop","Decide: “Go ahead, Priya.”"],["Ending a call with just “Bye”","Summarize, thank, then say goodbye"]]}
    ]},
    {h:"Key words", body:[
      {terms:["call-opening"]},
      "The [[talk-over]] and [[video-call-fatigue]] terms come from Unit 2. For giving a talk on video, see {{presenting-online}}."
    ]}
   ],
   try:[
    {id:"a1u6-l9-x1", after:0, type:"mcq", q:"What did Boland and colleagues find about turn-taking on Zoom?", options:[
      {t:"People answered faster than in person, to make up for the delay", why:"Their turns came more slowly."},
      {t:"There was no difference", why:"There was a difference in timing."},
      {t:"People took longer to start their turns than in person", ok:true, why:"Even small, changing delays upset the quick timing."},
      {t:"People stopped taking turns and mostly talked at the same time", why:"Turns continued, but the timing changed."}]},
    {id:"a1u6-l9-x2", after:0, type:"sort", q:"Sort the habits for phone calls.", buckets:["Helps on the phone","Causes problems on the phone"], items:[
      {t:"Saying “mm-hm” while the other person talks", b:0, why:"Without a face, the voice shows you are listening."},
      {t:"Nodding silently to show you agree", b:1, why:"Nobody can see the nod."},
      {t:"“It’s over there, on that side”", b:1, why:"Words that need gestures don’t work on the phone."},
      {t:"“I’m just writing that down”", b:0, why:"It explains a silence."},
      {t:"Reading back a phone number", b:0, why:"It catches mistakes early."}]},
    {id:"a1u6-l9-x3", after:1, type:"order", q:"Put the parts of a typical phone-call opening in the order Schegloff described.", items:[
      {t:"The phone rings, and the other person answers: “Hello?”", why:"The ring and the answer come first."},
      {t:"“Hi, it’s Hamid.”", why:"Then the caller says who they are."},
      {t:"“Oh, hi, Hamid!”", why:"Then they greet each other."},
      {t:"“How are you?” “Good, you?”", why:"They often ask each other how they are."},
      {t:"“I’m calling about Saturday.”", why:"Then the caller gives the reason for the call."}]},
    {id:"a1u6-l9-x4", after:2, type:"mcq", q:"You call a hotel to ask about a booking. Which first line is clearest?", options:[
      {t:"“Hello, I have a question about something. Is this the right number to call?”", why:"The receptionist still doesn’t know who you are or what it’s about."},
      {t:"“Hi, this is Laura Kim. I’d like to add a night to my March 3rd booking.”", ok:true, why:"It says who you are, which booking and what you want."},
      {t:"“Hi, is it raining there?”", why:"Small talk first can confuse a business call."},
      {t:"“It’s me again, from yesterday. I called about the thing we talked about.”", why:"The receptionist may not know who “me” is."}]},
    {id:"a1u6-l9-x5", after:4, type:"mcq", q:"On the phone, a delivery company says, “We can come on the twenty-third between nine and eleven.” What should you say next?", options:[
      {t:"“So that’s the twenty-third, between nine and eleven in the morning?”", ok:true, why:"A read-back catches mistakes, like 23rd and 30th, or a.m. and p.m."},
      {t:"“Okay.”", why:"If you misheard, nobody will notice."},
      {t:"“Can you send a letter instead, so I have the time and date in writing?”", why:"That isn’t needed; a read-back is quicker."},
      {t:"Say nothing while you write it down, so you don’t interrupt the person speaking", why:"A silence on the phone can sound like the line dropped."}]},
    {id:"a1u6-l9-x6", after:4, type:"mcq", q:"On a video call, you and a colleague start talking at the same time and both stop. What is the best next move?", options:[
      {t:"“No, you go.” “No, you go.” until someone gives in", why:"The loop wastes time."},
      {t:"Leave the call", why:"It is too much for a small problem."},
      {t:"Both start again at once", why:"Talk-over happens again."},
      {t:"Decide clearly: “Go ahead, Priya,” and then wait", ok:true, why:"A clear decision ends the confusion."}]},
    {id:"a1u6-l9-x7", after:4, type:"match", q:"Match each video-call problem with a fix.", pairs:[
      ["Two people keep starting at once","Hand over by name","Only the named person starts."],
      ["Nobody is sure who should speak next","Name an order: “Felix, then Amira”","Everyone knows the sequence."],
      ["A barking dog in the background","Mute when you aren’t speaking","It keeps the call clear."],
      ["A large meeting with many voices","Use the raise-hand button","People wait their turn without talking over each other."]]},
    {id:"a1u6-l9-x8", after:5, type:"mcq", q:"Why does a summary matter more at the end of a call than at the end of a face-to-face chat?", options:[
      {t:"With fewer signals and more mishearing, a summary checks that both sides agree", ok:true, why:"It catches mistakes before the call ends."},
      {t:"Calls are always about business, and business calls must always end with a formal summary", why:"Many calls are personal."},
      {t:"Summaries are required by law", why:"No law requires them."},
      {t:"It makes the call longer, which sounds more polite and professional to the other person", why:"Length isn’t the goal; agreement is."}]},
    {id:"a1u6-l9-x9", after:5, type:"spot", q:"Tap the parts of Dario’s call ending that help both sides agree.", ask:"helps both sides agree", parts:[
      {t:"“Okay, so,",flag:false, why:"It is a pre-closing signal. It starts the ending, but doesn’t check details."}," ",
      {t:"just to confirm: Friday the 9th, 2 p.m., at your office.",flag:true, why:"It sums up the plan so both sides can check it."}," ",
      {t:"I’ll bring the signed contract.",flag:true, why:"It says the next step out loud."}," ",
      {t:"Thanks a lot!",flag:false, why:"It is polite, but it doesn’t check the plan."}," ",
      {t:"Bye!”",flag:false, why:"It is the goodbye, which doesn’t check anything."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"One clear call", how:[
       "On your next call to a business, clinic or office, say who you are and why you are calling in your first two sentences.",
       "Read back at least one important detail, and close with a summary."]},
     {t:"One video call", how:[
       "In your next video call, wait a beat before you speak, and hand over at least once by name."]},
     {t:"Reflect", how:[
       "Did the other person understand my reason for calling at once?",
       "Did I read back the details that mattered?",
       "Was there talk-over, and how did we solve it?"]}],
    proof:"Notes on one call: your first two sentences, one read-back and your closing summary."},
   read:[{book:"commprac", where:"Chapter 19 “Media II - How to Use Media”, Section 19.2 “Effective Media Use: Four Considerations”", note:"Choosing between face to face, phone, video and text, and what each one loses."}]
  },
  /* ===================== LESSON 10 · Across cultures ===================== */
  {id:"a1u6-l10", title:"Conversation across cultures", minutes:40,
   hook:{q:"In the ten-language study from lesson 1, how far apart were the language with the shortest average gap and the one with the longest?", options:["About five seconds","About two seconds","Less than half a second","There was no difference at all"], answer:2,
     reveal:"**Less than half a second.** Japanese had the shortest average gap, about 7 thousandths of a second, and Danish the longest, about 470 thousandths. All ten languages avoided long silence and long overlap. The system is shared, but small differences are real, and people feel them. A pause that seems normal to one speaker can feel slow to another. This lesson looks at differences like these without turning them into stereotypes."},
   goals:[
     "Describe conversation habits that differ between groups: pauses, listener signals, overlap, directness, topics and names",
     "Explain why these are tendencies, not rules for every person",
     "Turn a quick judgment into an observation and a question",
     "Talk about conversation habits openly, and adjust a little toward the other person"
   ],
   learn:[
    {h:"Same system, different settings", body:[
      {lead:"Everywhere people have been studied, conversation runs on turns, answer pairs and repair. The settings differ."},
      "In the Stivers study, the average gap in each language was within about a quarter of a second of the overall average. That is a small range. But people are very sensitive to timing. If you are used to quick replies, a half-second pause can sound like doubt. If you are used to longer pauses, quick replies can feel rushed.",
      "Two warnings before we look at differences:",
      {list:[
        "**These are averages.** Inside every language and country, people vary a lot: by region, age, family, job, personality and situation.",
        "**A habit is not a character.** A person who pauses longer is not slow; a person who talks along is not rude. They are following the habits they learned."
      ]},
      "*Communication in Practice* has a short section on this: how to use what you know about groups without assuming it fits every person (see the reading at the end of this lesson)."
    ]},
    {h:"Where habits differ", body:[
      {table:[["Habit","In some groups","In other groups"],["Pauses","Quick replies show interest","A longer pause shows you are thinking about the answer"],["Listener signals","Frequent “mm-hm” and nods","Quiet, still listening shows respect"],["Overlap","Talking along shows involvement","Waiting for the speaker to finish shows respect"],["Directness","Say it plainly: “I disagree.”","Hint, and let context carry the meaning"],["Topics","Age, family or income are friendly first questions","These wait until people know each other"],["Names","First names from the start","Titles and family names until invited"]]}
    ]},
    {h:"What the research shows", body:[
      "Researchers have documented several of these. Sheida White (1989) found that Japanese listeners gave backchannels far more often than American listeners. Deborah Tannen (1984) described **high-involvement** and **high-considerateness** styles among six friends at one dinner: three New Yorkers, two Californians and one friend from England. One group talked along, the other waited for pauses. The styles differed even between Americans from different regions.",
      "Unit 1 introduced [[high-context-communication|high-context]] and [[low-context-communication|low-context]] communication, the idea that groups differ in how much meaning they leave to the situation: see {{communication-competence-cultures}}."
    ]},
    {h:"Two styles meet", body:[
      "Two styles that each work well can still clash. People with a [[high-involvement-style|high-involvement style]] tend to talk fast, overlap to show interest and expect quick replies. People with a [[high-considerateness-style|high-considerateness style]] tend to wait for a clear pause, avoid overlap and give others space. Each can misread the other.",
      {ex:"Gabriela and Lukas start a project together. Gabriela talks fast and often says “Yes, yes, and…” while Lukas is still speaking. Lukas waits for the end of a sentence before he speaks, and he pauses to think.\n\nAfter a week, Gabriela thinks: “Lukas never says anything. Maybe he isn’t interested.”\nLukas thinks: “Gabriela never lets me finish. Maybe she doesn’t care what I think.”\n\nBoth are wrong. Gabriela overlaps to show interest. Lukas pauses out of respect.", label:"Worked example: two styles on one project"},
      "Nothing is wrong with either person. The problem is the gap between their habits, and the stories each one tells about the other.",
      {h:"Your turn 1"},
      "Read the scene. In your notes, write what each person may be thinking, and one small change each could make.",
      {ex:"In a video meeting, Leyla listens with frequent “Mm-hm” and “Yes, yes.” Her new colleague Ben is used to quiet listeners. At the end, Ben says, “Great, so you agree with the plan!” Leyla is surprised. She had several doubts.", label:"Your turn 1: the video meeting"},
      "Possible answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1** (examples).",
      {list:[
        "**Ben may think:** “She said ‘yes’ many times, so she agrees.” **Change:** ask before he decides: “What do you think? Any concerns?”",
        "**Leyla may think:** “I was only showing I was listening. Why does he think I agreed?” **Change:** say her view in words: “I’m following, but I have a few questions about the budget.”"
      ]},
      "Backchannels like “yes” often mean “I’m listening”, not “I agree”. *Communication in Practice* makes the same point: “Mm-hm” can be heard as agreement when it isn’t."
    ]},
    {h:"Judge less, ask more", body:[
      "When someone’s conversation habits surprise you, the first thought is often a judgment: “She’s rude,” “He’s cold.” A better habit has three steps:",
      {ol:[
        "**Observe:** what did they do? “She started speaking before I finished.”",
        "**Think of more than one reason:** “Maybe she was excited. Maybe that’s normal in her team. Maybe she didn’t hear me.”",
        "**Ask or adjust:** “Sorry, I wasn’t quite finished.” or ask later, kindly."
      ]},
      "Talking about how you talk is called [[meta-talk]]. A few sentences can save weeks of misunderstanding:",
      {list:[
        "“If I go quiet, I’m thinking, not disagreeing.”",
        "“In my last team, we always waited for people to finish. Is it okay to jump in here?”",
        "“I say ‘yes, yes’ a lot when I listen. It means I’m following, not always that I agree.”"
      ]},
      {h:"Your turn 2"},
      "Rewrite each judgment with the three steps: observe, two possible reasons, and a question or adjustment.",
      {ol:[
        "“My new colleague is cold. He never says ‘mm-hm’ when I talk.”",
        "“Our client is pushy. She asked my age in the first meeting.”",
        "“The new intern is rude. He calls the director by her first name.”"
      ]},
      "Possible answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (examples).",
      {ol:[
        "Observe: he listens without sounds. Reasons: in his family or culture, quiet listening may show respect; he may be concentrating. Adjust: watch for other signs (nods, questions), or ask, “Did that make sense?”",
        "Observe: she asked my age at once. Reasons: in some places it’s a friendly question; it may help her choose how to address me. Adjust: answer if I’m comfortable, or smile and move on: “Old enough to remember dial-up internet!”",
        "Observe: he uses her first name. Reasons: in his last workplace, everyone may have used first names; nobody told him the habit here. Adjust: tell him kindly: “Here we usually say Dr. Mensah until she tells us otherwise.”"
      ]}
    ]},
    {h:"Adjusting both ways", body:[
      "Adjusting your speech toward the other person is called [[we-accommodation|accommodation]] (see {{we-accommodation-theory}}). In conversation, it can be small:",
      {list:[
        "With someone who waits for pauses: leave a slightly longer pause, and hand over by name.",
        "With someone who expects many listener signals: give a few more “mm-hm”s, especially on calls.",
        "With someone who is more indirect: listen for softeners and reasons (lesson 1), and check gently: “So it sounds like Friday is hard for you?”"
      ]},
      "Adjust a little, not completely. You don’t need to copy anyone’s style, and too much adjusting can feel like an act ([[we-over-accommodation]]). When English is the shared language between people from many backgrounds, both sides adjust. For the research on English as a shared language, see {{we-elf-research}}.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u6-l10-s1", textLabel:"Your card", t:"Your turn 3: talk about how you talk", prompt:"A new colleague asks about working together. Using the card, describe one conversation habit of your own, give a possible reason for it, say what it means and doesn’t mean, and ask about their habits. Talk about yourself, without judging other styles. Speak for about 45 seconds.", seconds:45, text:"**A new colleague, Ana, says:** “We’re going to work together a lot. Is there anything I should know about how you like to talk in meetings?”\n\n**Say, in your own words (about 45 seconds):**\n\n1. One habit of yours: for example, how long you pause, how much you say “mm-hm”, whether you jump in or wait, or how direct you are.\n\n2. Where it may come from: your family, a language, a past workplace.\n\n3. What it means and doesn’t mean: “If I go quiet, it means… not…”\n\n4. A question about Ana’s habits.", rubric:["I described one specific habit of mine","I gave a possible reason for it","I said what the habit means and what it doesn’t mean","I asked Ana about her habits","I spoke about myself without judging other styles"], model:"If I go quiet in a meeting, I’m thinking, not disagreeing. What about you?"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Thanks for asking! One thing: I usually wait until people finish before I speak, and I pause before I answer. I think it comes from my first job, where interrupting a manager was a big deal. So if I go quiet in a meeting, I’m thinking, not disagreeing. And if I haven’t said anything, feel free to ask me directly. How about you? Is there anything I should know about how you like to talk?”", label:"Model answer to Your turn 3 (about 45 seconds)"},
      "The model describes the habit without saying it is better or worse than other styles. It gives Ana a way to help (“ask me directly”) and invites her to share. If your take sounded like a rule (“People from my country always…”), try again about **you**."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“People from X always…”","Describe tendencies; expect individuals to differ"],["Reading a habit as a character trait","Observe, think of two reasons, then ask"],["Hearing “mm-hm” as agreement","Ask for their view in words"],["Copying someone’s style completely","Adjust a little; keep being clear"],["Never talking about styles","Use a little meta-talk: “If I go quiet, I’m thinking.”"]]}
    ]},
    {h:"Key words", body:[
      {terms:["high-involvement-style","high-considerateness-style","meta-talk"]},
      "For English across cultures more widely, see the course unit on English as a shared language, especially {{we-accommodation-theory}}."
    ]}
   ],
   try:[
    {id:"a1u6-l10-x1", after:0, type:"mcq", q:"What did the Stivers study show about turn-taking across ten languages?", options:[
      {t:"Each language had completely different rules", why:"All languages avoided long gaps and long overlap."},
      {t:"Every speaker of a language pauses for the same length of time before answering", why:"Individuals vary a lot; these were averages."},
      {t:"A shared system, with small but real differences in average gap", ok:true, why:"The averages were all within about a quarter of a second of the overall average."},
      {t:"Only English speakers answer quickly; the other nine languages had much longer gaps", why:"Japanese had the shortest average gap."}]},
    {id:"a1u6-l10-x2", after:0, type:"mcq", q:"Which statement about cultural differences in conversation fits this lesson best?", options:[
      {t:"Everyone from one country talks the same way", why:"People vary by region, age, family, job and personality."},
      {t:"Differences are tendencies in groups, and individuals vary", ok:true, why:"Use them as possibilities to check, not rules."},
      {t:"Differences are too small to matter", why:"People feel even small timing differences."},
      {t:"One style is the correct one", why:"Each style works well among people who share it."}]},
    {id:"a1u6-l10-x3", after:1, type:"match", q:"Match each habit with a meaning it may have in some groups.", pairs:[
      ["Frequent “mm-hm” and “yes, yes”","“I’m listening and following”","It often shows attention, not agreement."],
      ["A longer pause before answering","“I’m thinking about your question”","It does not necessarily show doubt."],
      ["Talking along with the speaker","“I’m interested and involved”","This is part of a high-involvement style."],
      ["Quiet, still listening","“I respect you and won’t interrupt”","This is common in some families and cultures."]]},
    {id:"a1u6-l10-x4", after:2, type:"mcq", q:"What did Tannen’s 1984 study of a dinner among friends show?", options:[
      {t:"Styles differed between countries only, never between friends from the same country", why:"Her New York and California friends, all American, had different styles."},
      {t:"Overlap is always a sign of anger", why:"In her analysis, overlap often showed enthusiasm."},
      {t:"Everyone at the dinner felt interrupted, including the people who did the interrupting", why:"Only the guests used to waiting for pauses felt that."},
      {t:"Two different styles existed among friends at one table", ok:true, why:"These are the high-involvement and high-considerateness styles."}]},
    {id:"a1u6-l10-x5", after:4, type:"mcq", q:"After a meeting, Ben thinks Leyla agreed because she said “yes, yes” many times. What should he do next time?", options:[
      {t:"Assume “yes” always means agreement", why:"Many people say “yes” to show they are listening."},
      {t:"Ask for her view in words before deciding", ok:true, why:"“What do you think? Any concerns?” checks instead of guessing."},
      {t:"Tell her to stop saying “yes”", why:"Her listening habit isn’t the problem; the misreading is."},
      {t:"Never work with her again", why:"A small check solves it."}]},
    {id:"a1u6-l10-x6", after:6, type:"order", q:"Put the steps for responding to a surprising conversation habit in order.", items:[
      {t:"Observe what the person did", why:"Start with facts, not labels."},
      {t:"Think of more than one possible reason", why:"This slows down the quick judgment."},
      {t:"Ask, or adjust a little", why:"Then act on what you learn."}]},
    {id:"a1u6-l10-x7", after:6, type:"sort", q:"Sort these statements.", buckets:["Judgment","Observation"], items:[
      {t:"“He’s cold.”", b:0, why:"It is a label about character."},
      {t:"“He listens without saying ‘mm-hm’.”", b:1, why:"It describes behavior."},
      {t:"“She’s pushy.”", b:0, why:"It is a label."},
      {t:"“She asked my age in our first meeting.”", b:1, why:"It says what happened."},
      {t:"“They’re rude.”", b:0, why:"It is a label."},
      {t:"“They started speaking before I finished.”", b:1, why:"It describes what happened."}]},
    {id:"a1u6-l10-x8", after:6, type:"mcq", q:"Which line is an example of meta-talk?", options:[
      {t:"“Let’s start the meeting, since everyone is here now and we have a lot to do.”", why:"This organizes the meeting, but doesn’t talk about how you talk."},
      {t:"“The report is due Friday, so please send your parts by Thursday.”", why:"It is a fact about work."},
      {t:"“If I go quiet, I’m thinking, not disagreeing.”", ok:true, why:"It explains your own conversation habit."},
      {t:"“Mm-hm.”", why:"It is a listener signal."}]},
    {id:"a1u6-l10-x9", after:8, type:"mcq", q:"Ama talks with a colleague who always waits for a clear pause. What is a good small adjustment?", options:[
      {t:"Copy his style completely and stop talking along", why:"A little adjustment is enough; copying completely can feel forced."},
      {t:"Ask him to change his style", why:"Both sides can adjust; asking him alone puts it all on him."},
      {t:"Talk faster so he has to keep up", why:"That makes it harder for him to get in."},
      {t:"Leave slightly longer pauses and hand over by name sometimes", ok:true, why:"Small changes give him space without losing her own voice."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"Notice one difference", how:[
       "In a conversation with someone whose background differs from yours (another country, region, generation or workplace), notice one habit that differs: pauses, listener signals, overlap, directness, topics or names.",
       "Write it down as an observation, with two possible reasons."]},
     {t:"Use one line of meta-talk", how:[
       "With a colleague, classmate or friend, explain one of your own conversation habits in one sentence."]},
     {t:"Reflect", how:[
       "Did I catch myself judging a habit, and change it to an observation?",
       "Did I adjust a little toward the other person?",
       "Did talking about styles make anything easier?"]}],
    proof:"One observation with two possible reasons, and one line of meta-talk you used."},
   read:[{book:"eling", where:"Chapter 8 “Pragmatics”, Section 8.2 “Cross-community differences in discourse”", note:"A linguist describes learning new conversation rules after moving countries as a child."},{book:"commprac", where:"Chapter 15 “Intercultural Communication”, sections 15.3 “How To Use Stereotypes” and 15.4 “Differences in Language: Directness vs. Indirectness”", note:"How to use group patterns carefully, and how directness varies."}]
  },
  /* ===================== LESSON 11 · Practice ===================== */
  {id:"a1u6-l11", title:"Practice: recorded role-plays", minutes:45,
   hook:{q:"Soon you will compare your starting and final role-plays. What is the most useful thing to listen for?", options:["Whether you sound like someone from another country","Specific habits from this unit, like answer, add, ask and a polite ending","Whether the second recording is longer","Grammar mistakes, and nothing else"], answer:1,
     reveal:"**Specific habits from this unit.** A general feeling (“better” or “worse”) is hard to act on. Countable habits are easy to check: how many one-word answers, how many questions you asked, whether you supported before you shared, whether your ending had a reason and thanks. Sounding like anyone else was never the goal. Being easy to talk to is. This lesson gives you one new role-play, a checklist and your final recording."},
   goals:[
     "Use the whole unit in one recorded role-play",
     "Check a recording with a checklist of countable habits",
     "Record the starting role-play again and compare the two takes",
     "Choose one conversation habit to keep practicing"
   ],
   learn:[
    {h:"Your conversation toolkit", body:[
      {lead:"Here is the unit as one checklist."},
      {table:[["Lesson","The habit"],["1 Turns and repair","Start soon after a turn ends, and ask for exactly the part you missed"],["2 Opening","Use a situational opener, and give your name plus one detail"],["3 Small talk","Use answer, add, ask, and go one step deeper"],["4 Follow-up and sharing","Support first, share at the same level, hand it back"],["5 Showing interest","Give continuers early, and specific responses at the high point"],["6 Turns and interruptions","Buy time, hold your turn, hand over by name"],["7 Topic and ending","Link or signal a change, and end with a pre-closing, a reason, thanks, a plan and a goodbye"],["8 Groups","Join the topic first, then give catch-ups and bring others in"],["9 Calls","Say who you are and why you are calling first, read back details, and summarize at the end"],["10 Across cultures","Observe, think of two reasons and ask, and use a little meta-talk"]]},
      "Read the table once. You don’t need to remember it all for the role-play. Choose two habits to focus on."
    ]},
    {h:"Role-play: the community event", body:[
      "You are at a community event before a talk about local gardens. A stranger, Nia, starts talking to you. Her lines are on the card. Read each one, then answer out loud. Use the habits from this unit. If you don’t garden, answer as yourself anyway: you can say you don’t!",
      {h:"Your turn 1"},
      {lab:"speak", task:"a1u6-l11-s1", textLabel:"Your card", t:"Your turn 1: conversation at a community event", prompt:"Role-play a conversation with Nia, a stranger at a community event. Read her lines on the card and answer out loud: give your name and one detail, react to her news and ask a follow-up before you share, use answer, add, ask, ask for only the missing part when a word is lost, and close with a pre-closing, a reason, thanks and goodbye. Speak for about 2 minutes, including reading time.", seconds:120, text:"**Role-play: before a talk at a community event.** Read each of Nia’s lines, then answer out loud as yourself.\n\n**1. Nia:** “Hi! Are you here for the talk on community gardens too?”\n\n**2. Nia:** “I’m Nia, by the way. I help run the garden on Oak Street. What brings you here?”\n\n**3. Nia:** “We’re looking for volunteers. We had forty people last year, and only twelve this year.”\n\n**4. Nia:** “…so that’s why we started Saturday mornings. Sorry, I’ve been talking a lot! Tell me about you. Do you have a garden?”\n\n**5. Nia:** “Oh, I think the talk starts in [noise] minutes.”\n\n**6.** You see your friend waving from the seats. **Close the conversation politely.**", rubric:["I gave my name and one detail about me","I reacted to the drop in volunteers and asked a follow-up question","My answer about gardens used answer, add, ask","For line 5, I asked only for the missing part","I ended with a pre-closing, a reason, thanks and goodbye","I gave no one-word answers"], model:"Only twelve this year? What do you think changed?"},
      "Keep the recording. You will check it with a checklist in the next part, after the model."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. “Yes! I’ve wanted to start growing vegetables for ages, so I thought I’d come and learn.”\n2. “Nice to meet you, Nia. I’m Sana. I live near the library, and I just have a small balcony. Oak Street, is that the one with the sunflowers?”\n3. “Only twelve this year? That’s a big drop. What do you think changed?”\n4. “Not really, just two tomato plants on my balcony, and one of them is not doing well! What do you do when the leaves go yellow?”\n5. “Sorry, in how many minutes?”\n6. “Okay, my friend is waving at me. I should go and sit with her. It was really nice to meet you, Nia. Thanks for the tomato tip! Maybe I’ll see you on a Saturday morning. Bye!”", label:"Model answer to Your turn 1 (about 2 minutes, with reading time)"},
      "Notice the moves: an answer with a detail (1), a name and a detail plus a follow-up (2), support before sharing (3), answer, add, ask (4), a specific repair (5), and a full ending (6)."
    ]},
    {h:"Check your own recording", body:[
      {h:"Your turn 2"},
      "Play your role-play once. In your notes, count or answer each item. This is your checklist for the rest of the lesson.",
      {ol:[
        "**One-word answers:** how many? (Goal: none.)",
        "**Questions you asked Nia:** how many? (Goal: at least two.)",
        "**Line 3:** did you react and ask a follow-up before talking about yourself?",
        "**Line 4:** did you answer, add a detail and ask back?",
        "**Line 5:** did you ask for only the missing part?",
        "**Line 6:** which of the five ending steps did you use? (pre-closing, reason, thanks, plan, goodbye)",
        "**Timing:** were there long silences after you read a line?"
      ]},
      "Then choose **one** item to improve, and record the role-play again if you want to. The Speaking Lab keeps your takes, so you can compare them. A worked check is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. One-word answers: one (“No.” to the garden question).\n2. Questions I asked: one (“What do you think changed?”).\n3. Yes: “Wow, that’s a big drop. Why?”\n4. No: I said “No” and stopped. Next time: “No, but I’d love a small one. Do you need experience to volunteer?”\n5. Yes: “Sorry, how many minutes?”\n6. I used a pre-closing, a reason and a goodbye. I forgot thanks and a plan.\n7. There was one long silence before line 4.\nMy one change is to use answer, add, ask in line 4.", label:"Worked example: Bruno’s checklist"},
      "Bruno doesn’t try to fix everything at once. One change per take is enough. If your list looks like his, that is a normal place to be."
    ]},
    {h:"Your final recording", body:[
      "Now record the role-play from lesson 1 again: the coffee break with Jordan. Don’t listen to your starting take until you have finished this one.",
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u6-l1-s0-after", textLabel:"Your card", t:"Final recording: coffee break with Jordan", prompt:"Role-play a coffee-break chat with Jordan, a stranger at a workshop. Read each of Jordan’s lines on the card and answer out loud as yourself, without long pauses: greet Jordan and give your name, answer with more than a word or two, react to Jordan’s news, ask at least one question, and close politely. Speak for about 2 minutes, including reading time. This is the same role-play as in lesson 1.", seconds:120, text:"**Role-play: a coffee break at a one-day workshop.** You haven’t met Jordan before. Read each line (silently is fine), then answer out loud as yourself.\n\n**1. Jordan:** “Hi! Is this seat free? I’m Jordan, by the way.”\n\n**2. Jordan:** “So, what brings you to this workshop?”\n\n**3. Jordan:** “Oh, nice. I almost didn’t come today. I was up half the night helping my daughter finish a science project.”\n\n**4. Jordan:** “It was a volcano. There’s baking soda all over the kitchen. What about you? Are you more of a busy-weekend person or a quiet-weekend person?”\n\n**5. Jordan:** “Oh, it looks like the next session is starting.”\n\n**Now close the conversation politely.**", compare:"a1u6-l1-s0", rubric:["I greeted Jordan and gave my name","My answers were more than one or two words","I asked Jordan at least one question of my own","I reacted to Jordan’s news about the science project","I started each answer without a long silence after reading the line","I ended the conversation politely, not suddenly"], model:"Oh no, half the night? What was the project?"},
      "The Speaking Lab plays your starting take next to this one."
    ]},
    {h:"Compare your two takes", body:[
      "Play your starting recording, then your final one. Use the checklist from Your turn 2 on both. In your notes, answer:",
      {ol:[
        "How many one-word answers in each take?",
        "How many questions did you ask Jordan in each take?",
        "Did you react to the science project before talking about yourself?",
        "Which ending steps did you use in each take?",
        "What is the one habit you most want to keep practicing?"
      ]},
      {ex:"Start: I gave two one-word answers (“Yes.” “Work.”), asked no questions, didn’t react to the project, and ended with “Okay, bye.”\nFinal: I gave no one-word answers, asked two questions (“What was the project?” and “Do you have more kids?”), said “Oh no, half the night!” first, and ended with “Well, I’d better find my seat. Nice to meet you, Jordan. Good luck with the cleaning! Bye.”\nMy next habit is answer, add, ask. I still forget the “ask”.", label:"Model: Kaveh’s comparison"},
      "If your two takes sound similar, that is useful information too. Conversation habits change through use in real life more than through recordings. Choose one habit and use it on purpose this week."
    ]},
    {h:"Keep it going", body:[
      "Three small habits keep these skills growing after the unit:",
      {list:[
        "**One habit a week.** Choose one line from the toolkit table, and use it in every conversation for a week.",
        "**One new conversation a week.** Talk to a neighbor, a colleague from another team or someone at a class. The commuter study suggests it will go better than you expect.",
        "**A quick review.** After an important conversation, ask: “Did I support before I shared? Did I end well?”"
      ]},
      "Unit 7 builds on this unit with difficult conversations: saying no, giving feedback and calming a heated moment."
    ]},
    {h:"Common mistakes in practice", body:[
      {table:[["Mistake","Better"],["Trying to fix every habit at once","One change per take"],["Judging a take as “good” or “bad”","Count specific habits"],["Practicing only with recordings","Use one habit in a real conversation this week"],["Comparing yourself with other speakers","Compare your final take with your own start"]]}
    ]},
    {h:"Key words", body:[
      {terms:["answer-add-ask","support-response","pre-closing","other-initiated-repair"]},
      "These four habits come up most often in the role-plays. The rest of the unit’s words are in the glossary."
    ]}
   ],
   try:[
    {id:"a1u6-l11-x1", after:0, type:"match", q:"Match each problem with the lesson habit that fixes it.", pairs:[
      ["“Yes.” (silence)","Answer, add, ask","Add a detail and ask back."],
      ["“Me too! When I…” before they finish","Support first, then share","Let their story land first."],
      ["“Okay, bye.” and walking away","Use a pre-closing, a reason, thanks, a plan and a goodbye","It gives a kind, complete ending."],
      ["“What?” every time you miss a word","A specific repair","Ask for only the missing part."],
      ["“Thoughts?” on a video call with six people","Hand over by name","It avoids talk-over."]]},
    {id:"a1u6-l11-x2", after:2, type:"mcq", q:"In the role-play, Nia says the talk starts in “[noise] minutes”. Why is “Sorry, in how many minutes?” a good reply?", options:[
      {t:"It asks for only the missing part", ok:true, why:"Nia can just say the number."},
      {t:"It is the most polite word in English", why:"Politeness comes from “Sorry”; the strength is that it is specific."},
      {t:"It changes the topic", why:"It stays on the topic."},
      {t:"It ends the conversation", why:"It is a repair, not an ending."}]},
    {id:"a1u6-l11-x3", after:2, type:"spot", q:"In this reply to Nia’s line 3, tap the parts that support her before sharing.", ask:"supports Nia", parts:[
      {t:"“Only twelve?",flag:true, why:"It is an echo of the surprising detail."}," ",
      {t:"That’s a big drop.",flag:true, why:"It is a reaction to her news."}," ",
      {t:"What do you think changed?",flag:true, why:"It is a follow-up on her topic."}," ",
      {t:"I volunteered at a library once.”",flag:false, why:"This is a share. It may fit later, after she answers."}]},
    {id:"a1u6-l11-x4", after:4, type:"mcq", q:"Bruno’s checklist shows five problems. What does the lesson suggest?", options:[
      {t:"Fix all five in the next take", why:"Too many changes at once are hard to keep."},
      {t:"Stop recording; it isn’t helping", why:"The checklist shows exactly what to work on."},
      {t:"Choose one change for the next take", ok:true, why:"One change per take is easier to hear and to keep."},
      {t:"Re-record until there are no problems", why:"Progress, not a perfect take, is the goal."}]},
    {id:"a1u6-l11-x5", after:4, type:"sort", q:"Which checklist items can you count or check on a recording?", buckets:["Countable or checkable","Too general to check"], items:[
      {t:"Number of one-word answers", b:0, why:"You can count them."},
      {t:"“I sounded better.”", b:1, why:"Better in what way?"},
      {t:"Whether my ending had a reason and thanks", b:0, why:"You can hear both."},
      {t:"“It felt more natural.”", b:1, why:"It is a feeling, not a habit you can check."},
      {t:"Number of questions I asked", b:0, why:"You can count them."},
      {t:"Whether I asked for only the missing part", b:0, why:"You can hear the repair question."}]},
    {id:"a1u6-l11-x6", after:6, type:"mcq", q:"Your two takes sound similar. What is the most useful conclusion?", options:[
      {t:"The unit didn’t work for you, so there is no need to keep practicing", why:"Habits change slowly, often more in real conversations than in recordings."},
      {t:"Choose one habit and use it on purpose in real conversations this week", ok:true, why:"Specific, real practice changes habits."},
      {t:"Record the same take twenty more times today until it sounds different", why:"Real conversations help more than many takes in a row."},
      {t:"Stop practicing conversation", why:"One similar take says little about progress over weeks."}]},
    {id:"a1u6-l11-x7", after:6, type:"order", q:"Put Kaveh’s final ending in order.", items:[
      {t:"“Well,”", why:"It is the pre-closing."},
      {t:"“I’d better find my seat.”", why:"It is a short reason."},
      {t:"“Nice to meet you, Jordan.”", why:"It shows appreciation."},
      {t:"“Good luck with the cleaning!”", why:"It is a wish."},
      {t:"“Bye.”", why:"It is the goodbye."}]}
   ],
   apply:{intro:"Use this lesson in real life this week. You can do it at any time and come back to the lesson later.",
    tasks:[
     {t:"One habit, every conversation", how:[
       "Choose the habit from your comparison.",
       "Use it on purpose in every conversation for a week."]},
     {t:"One new conversation", how:[
       "Start one conversation with someone new: a neighbor, a colleague from another team, someone at a class or event."]},
     {t:"Reflect", how:[
       "Which habit did I choose, and did I use it?",
       "Did the new conversation go better or worse than I expected?",
       "What would I record again?"]}],
    proof:"Two recordings of the same role-play, your checklist notes, and one habit you used in real life."},
   read:[{book:"commprac", where:"Chapter 4 “Listening”, Section 4.4 “Becoming A Better Listener” (“Conversations with Friends and Family”)", note:"Worth rereading before your final recording: the listening side of everyday conversation."}]
  }
  ],
  codex:[
   {id:"conversation-turns-repair", title:"Turns, answer pairs and repair in conversation", aka:["turn-taking","adjacency pairs","dispreferred responses","conversational repair","conversation analysis"], tags:["speaking","conversation","listening"], summary:"How people share turns with very short gaps, why some answers come late, and how speakers fix misunderstandings.",
    levels:{
     starter:["A conversation is a chain of turns. One person speaks, then another. Listeners can tell when a turn is about to end: the sentence is complete, the voice falls, the speaker looks at them. So the next person can start almost at once.",
      "Many turns come in pairs: a greeting and a greeting back, a question and an answer, an invitation and a yes or no. A “yes” usually comes quickly. A “no” often comes a little later, with “well”, a thank-you and a reason.",
      "When something goes wrong, people fix it. This is called repair. You can fix your own words (“Tuesday, sorry, Thursday”) or ask for the part you missed (“Sorry, what time?”).",
      {key:"Start soon after a turn ends, and ask for exactly the part you missed."}],
     builder:["Conversation analysis studies recordings of everyday talk. Sacks, Schegloff and Jefferson (1974) described turns as built from units (a sentence, a phrase, a word), each ending at a point where another speaker may start. Grammar, intonation, gaze and content help listeners predict these points.",
      "Stivers and colleagues (2009) timed answers to yes/no questions in ten languages. The average gap was about 0.2 seconds, the most common gap was zero, and every language avoided both long silence and long overlap. Answers that confirmed came faster than answers that didn’t.",
      "An adjacency pair is a first part that makes a certain second part expected. Some second parts are preferred (accepting, agreeing) and others dispreferred (declining, disagreeing). Dispreferred responses are typically delayed, softened, explained and sometimes followed by an offer.",
      "Repair can be started by the speaker (self-repair) or by the listener (other-initiated repair). Schegloff, Jefferson and Sacks (1977) observed that speakers get the first chance to fix their own trouble, and most trouble is fixed that way."],
     pro:["Dingemanse and colleagues (2015) studied other-initiated repair in 12 languages from 8 language families. Across 2,053 cases in about 48.5 hours of talk, a listener started a repair about once every 1.4 minutes. Three formats made up about 92% of cases: open requests (“Huh?”), restricted requests (“Who?”) and restricted offers that check a candidate understanding (“She had a boy?”). In every language, speakers preferred the most specific format available.",
      "The timing of second parts carries meaning. Because confirmations tend to come fast, a delay is heard as a possible problem. In practice, a speaker who needs time can mark the delay as thinking (“Let me check”) so that it is not heard as a refusal.",
      "For second-language speakers, the short gaps can feel like pressure. Turn-initial words (“Well…”, “Hmm, good question…”) start the turn on time while planning continues. Asking for repair is normal in every language studied, not a sign of weak skills."]},
    related:["seminar-discussion","touch-time-silence","we-accommodation-theory","names-numbers-spelling"],
    read:[{book:"commprac", where:"Chapter 12 “Nonverbal Communication”, Section 12.6 “Six Purposes of Nonverbal Communication”"}],
    sources:[{t:"Stivers et al. (2009), Universals and cultural variation in turn-taking in conversation, PNAS 106(26) (PubMed Central)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2705608/"},{t:"Dingemanse et al. (2015), Universal principles in the repair of communication problems, PLOS ONE (PubMed Central)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4573759/"}], checked:"2026-12"},

   {id:"opening-small-talk", title:"Opening a conversation and small talk", aka:["conversation starters","icebreakers","small talk","phatic communion","liking gap"], tags:["speaking","conversation","social"], summary:"How to start a conversation, why it usually goes better than expected, and how to keep small talk going.",
    levels:{
     starter:["Starting a conversation feels risky, but research suggests most people are more willing to talk, and like us more, than we expect.",
      "The easiest opener is about something you share right now: the place, the event, the food, the weather. “Busy today, isn’t it?” “Have you tried the soup?” Then give your name and one detail: “I’m Tomás. I live just up the road.”",
      "Small talk keeps the conversation friendly. Answer, add one detail, and ask something back. “Did you have a good weekend?” “Yes, thanks! I tried a new climbing gym. Do you do any sports?”",
      {key:"Open with the shared situation. Answer, add, ask."}],
     builder:["Epley and Schroeder (2014) asked commuters to talk to a stranger, sit alone, or do as they normally would. People expected talking to be less pleasant; those who talked reported a more positive commute, with no loss in productivity. People underestimated how willing others would be to talk.",
      "Boothby and colleagues (2018) found a “liking gap”: after conversations with strangers, people underestimated how much their partner liked them. Among first-year students sharing college housing, the gap lasted for several months.",
      "Small talk is what the anthropologist Bronisław Malinowski (1923) called phatic communion: talk whose main job is connection. Ritual questions such as “How are you?” are often part of a greeting and expect a short answer, with the question back.",
      {list:["Situational openers: a comment, a small question, a question about their opinion, or a question about a choice they made.","Introductions: give your name plus one detail the listener can ask about.","Topics that usually wait in first meetings: money, religion, politics, health details, looks, age."]}],
     pro:["Kardas, Kumar and Epley (2021) ran 12 experiments with over 1,800 participants. People expected deeper conversations with strangers to be more awkward than they were, and underestimated their partners’ interest in deeper topics. In one experiment, people who had both a deep and a shallow conversation expected to prefer the shallow one but ended up preferring the deep one.",
      "Taken together, these studies suggest that people tend to start too few conversations and stay too shallow. A practical sequence: a situational opener, answer-add-ask exchanges, then one question about reasons, feelings or favorites, while following the other person’s lead.",
      "Norms for openers and topics vary by place, setting and person. Greetings like “Have you eaten?” work as ritual questions in some languages. Questions about age, family or income are friendly in some settings and private in others. Read the signals, and let the other person raise private topics."]},
    related:["questions-in-conversation","eye-contact","conversation-balance","conversation-across-cultures"],
    read:[{book:"commprac", where:"Chapter 4 “Listening”, Section 4.4 “Becoming A Better Listener”"}],
    sources:[{t:"Epley & Schroeder (2014), Mistakenly seeking solitude, Journal of Experimental Psychology: General (PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/25019381/"},{t:"Boothby, Cooney, Sandstrom & Clark (2018), The liking gap in conversations, Psychological Science (author copy)", url:"https://faculty.wharton.upenn.edu/wp-content/uploads/2020/05/The-Liking-Gap-in-Conversations.pdf"},{t:"American Psychological Association press release on Kardas, Kumar & Epley (2021), Overly shallow?", url:"https://www.apa.org/news/press/releases/2021/09/deep-conversations-strangers"}], checked:"2026-12"},

   {id:"conversation-balance", title:"Follow-up questions, sharing back and balance", aka:["support response","shift response","conversational narcissism","reciprocal self-disclosure"], tags:["speaking","conversation","listening"], summary:"Keeping a conversation two-way: support before you shift, share at a similar level, and hand the turn back.",
    levels:{
     starter:["When someone tells you something, you can keep the attention on them (“Really? How did it go?”) or move it to yourself (“That happened to me too!”). Both are normal. The trouble starts when you move it to yourself too early, again and again.",
      "A good pattern: react, ask a follow-up question that uses their words, then share something short of your own, then hand the turn back.",
      {key:"Support first, share second, then hand it back."}],
     builder:["The sociologist Charles Derber, in *The Pursuit of Attention* (1979), called these replies support responses and shift responses. He described a habit of frequent shift responses as “conversational narcissism”.",
      "A follow-up question picks up something the other person just said: a word, a detail, a feeling. It can ask for more detail, a feeling, a reason or an example. Unit 2 covers question types more fully.",
      "Sprecher and colleagues (2013) paired students who had just met. Pairs who took turns sharing about themselves liked each other more than pairs where one person shared for a whole conversation and then the other did. Back-and-forth sharing is called reciprocal self-disclosure."],
     pro:["Matching matters. A share at a similar level of personal detail supports the exchange; a much bigger or sadder story can take over, and a much smaller one can feel distant. Timing matters too: the same story told after the other person has finished can work as support.",
      "Balance is measured over the whole conversation, not each minute. Someone with big news, or someone who is upset, needs more listening. Signs that one side is talking too much include shrinking answers, no questions back and glances at the time. A simple self-check (“Have I asked about them lately?”) helps.",
      "Many people overcorrect by only asking questions. A conversation of questions without sharing can feel like an interview, and the person answering may feel exposed."]},
    related:["questions-in-conversation","empathic-listening","opening-small-talk","showing-interest"],
    sources:[{t:"Conversational narcissism (Wikipedia overview of Derber’s 1979 book)", url:"https://www.wikipedia.org/wiki/Conversational_narcissism"},{t:"Psychology Today (2014), summary of Sprecher and colleagues (2013), “Taking turns”, Journal of Experimental Social Psychology, on reciprocal self-disclosure", url:"https://www.psychologytoday.com/us/blog/fulfillment-at-any-age/201404/the-secret-to-revealing-your-secrets"}], checked:"2026-12"},

   {id:"showing-interest", title:"Showing interest as a listener", aka:["backchannels","continuers","assessments","news markers","listener responses"], tags:["listening","conversation"], summary:"The small signals listeners give, when to give them, and why they make the speaker’s story better.",
    levels:{
     starter:["Good listeners are not silent. They say “mm-hm”, nod, react (“Oh no!”), and repeat surprising details (“Three hours?”). These small signals tell the speaker: “I’m with you. Go on.”",
      "Give them at small pauses, not in the middle of words. At the most important moment of a story, give a specific reaction, not only “mm-hm”. On the phone, use your voice more, because nobody can see you nod.",
      {key:"Give continuers early, and a specific reaction at the high point."}],
     builder:["Bavelas, Coates and Johnson (2000) separated generic listener responses (nods, “mhm”) from specific ones (wincing, exclaiming) that fit one moment of a story. When listeners were distracted, they gave fewer responses, especially specific ones, and narrators told their stories significantly less well, especially at the dramatic ending.",
      {table:[["Kind","Example"],["Continuer","“Mm-hm.” “Uh-huh.”"],["Reaction (assessment)","“That’s awful.” “How lovely!”"],["News marker","“Really?” “Did you?”"],["Echo","“Forty people?”"]]},
      "A short summary (“So the keys were in the door the whole time?”) or naming the feeling (“You must have been relieved”) shows understanding, not only attention."],
     pro:["Listener signals can backfire: rapid “yeah yeah yeah” can signal impatience, one flat “wow” repeated sounds automatic, and signals given while looking at a phone are easily read as pretend listening.",
      "Frequency differs between groups. White (1989) found Japanese listeners gave backchannels far more often than American listeners, which she linked partly to language structure and partly to culture. In some settings, quiet listening shows respect. A frequent “yes” can also be misread as agreement when it means “I’m following”; asking for the other person’s view in words prevents this."]},
    related:["active-listening","empathic-listening","facial-expression","conversation-across-cultures"],
    read:[{book:"commprac", where:"Chapter 4 “Listening”, Section 4.4 “Becoming A Better Listener” (“Conversations with Friends and Family”)"}],
    sources:[{t:"Bavelas, Coates & Johnson (2000), Listeners as co-narrators, Journal of Personality and Social Psychology 79(6)", url:"https://www.responsebasedpractice.com/wp-content/uploads/2020/04/Listeners-as-Co-Narrators.pdf"},{t:"White (1989), Backchannels across cultures: a study of Americans and Japanese, Language in Society (abstract)", url:"https://www.cambridge.org/core/journals/language-in-society/article/abs/backchannels-across-cultures-a-study-of-americans-and-japanese1/B26AC3C44C237B9A380A5494EA5693ED"}], checked:"2026-12"},

   {id:"interruptions-overlap", title:"Taking turns, overlap and interruptions", aka:["interrupting politely","holding the floor","cooperative overlap","high-involvement style"], tags:["speaking","conversation","meetings"], summary:"How to get into a conversation, keep and give the turn, and tell supportive overlap from interruption.",
    levels:{
     starter:["To get into a fast conversation, start at the end of someone’s sentence with a short opener: “Can I add something?” To keep your turn while you think, stop on “and…” or say “Let me think…”. To give the turn, use a name and a question: “What do you think, Ana?”",
      "Not every overlap is rude. A short “Yes!” or “Amazing!” while someone talks can show enthusiasm. An interruption takes the turn away or changes the topic.",
      {key:"Ask what the overlap does: support the speaker, or take over?"}],
     builder:["Turn-holding signals include an unfinished sentence, a level or rising voice at a pause, “um” or “uh” (which Clark and Fox Tree (2002) argued signal a coming delay), announcing a structure (“Two things…”) and a raised hand.",
      "Deborah Tannen’s *Conversational Style* (1984) analyzed a two-and-a-half-hour Thanksgiving dinner among six friends (three New Yorkers, two Californians and one from England). She described a high-involvement style (fast pace, talking along to show enthusiasm) and contrasted it with speakers who expected others to wait for pauses. Among speakers who shared the style, overlap felt warm; others heard it as interruption.",
      {list:["To interrupt well, use a name, a short apology, a reason and a way back.","When you are interrupted, keep going briefly, ask for time (“Let me finish this point”), or let them speak and come back later."]}],
     pro:["Researchers often distinguish cooperative overlap from competitive interruption. Overlap alone doesn’t show which it is: look at whether the overlapping speaker stays on topic, how long they continue and whether the first speaker loses the turn. Some interruptions help, for example to fix a misunderstanding or to protect someone else’s turn.",
      "In groups, turn distribution is rarely equal. Handing over by name helps speakers who wait for a clear invitation, and reduces simultaneous starts on calls. Firmness comes from clear wording, not volume."]},
    related:["seminar-discussion","pauses-and-fillers","conversation-turns-repair","conversation-across-cultures"],
    read:[{book:"commprac", where:"Chapter 12 “Nonverbal Communication”, Section 12.6 “Six Purposes of Nonverbal Communication”"}],
    sources:[{t:"Deborah Tannen, Conversational Style (the Thanksgiving dinner study, high-involvement style)", url:"https://deborahtannen.com/conversational-style"},{t:"Clark & Fox Tree (2002), Using uh and um in spontaneous speaking, Cognition 84", url:"https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf"}], checked:"2026-12"},

   {id:"topic-change-closings", title:"Changing the topic and ending a conversation", aka:["topic shift","pre-closing","exit lines","ending conversations"], tags:["speaking","conversation","social"], summary:"How to move to a new topic smoothly and end a conversation kindly, and why endings are hard to time.",
    levels:{
     starter:["To change the topic, link it to something just said (“Speaking of trips…”) or give a signal (“On a different note…”). Respond to important news before you change the topic.",
      "To end a conversation, use five steps: a word like “Well…”, a short true reason, thanks, a plan or wish, and goodbye. “Well, I should catch my bus. It was great to see you. Let’s get coffee next week. Bye!”",
      {key:"Ending is normal, not rude. End clearly and warmly."}],
     builder:["Schegloff and Sacks (1973) described pre-closings: words such as “Okay” or “Well” with a falling voice that signal readiness to finish and give the other person a chance to add anything.",
      "Mastroianni and colleagues (2021) asked people when they had wanted their conversations to end. In a lab study of 126 pairs of strangers, conversations ended when both wanted in under 2% of cases. Across their two studies, the average gap between desired and actual length was roughly half the conversation, and people misjudged when their partner wanted to stop.",
      "A stepwise topic shift moves through a link to what was just said; a signaled shift announces the change. Sudden shifts without either can feel like you weren’t listening."],
     pro:["The Mastroianni findings cut both ways: many people stay longer than they want, and many stop earlier than their partner wants. Because neither side can see the other’s wishes, a clear and warm ending is a kindness, and being ended with is not evidence of being disliked.",
      "At events, introducing a person to someone else is a graceful exit. With someone who doesn’t respond to pre-closings, repeat the reason, be more direct, and add movement. On calls, where movement is invisible, a spoken summary of what was agreed does the work."]},
    related:["conversation-turns-repair","phone-video-conversation","posture-and-movement","opening-small-talk"],
    sources:[{t:"Mastroianni et al. (2021), Do conversations end when people want them to?, PNAS (PubMed Central)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7958231/"}], checked:"2026-12"},

   {id:"group-conversations", title:"Group conversations", aka:["joining a group","F-formation","including others","conversation group size"], tags:["speaking","conversation","groups"], summary:"Why groups split, how to join one, and how to include people who are left out.",
    levels:{
     starter:["One conversation rarely holds more than about four people. Bigger groups split into smaller ones.",
      "To join a group, look for an open circle. Stand at the gap, listen and react, add to their topic, and introduce yourself at a pause.",
      "To include someone, open the circle, give a short catch-up (“We were just talking about…”) and ask them an easy question by name.",
      {key:"Join the topic first. Then bring others in."}],
     builder:["Dunbar, Duncan and Nettle (1995) observed freely forming conversation groups and found an upper limit of about four people in one conversation. They linked it to how speech is produced and heard.",
      "Adam Kendon described the F-formation: people in a conversation arrange themselves around a shared space. An open arrangement with a gap welcomes newcomers; a closed one suggests a private talk.",
      {list:["Signs that someone is left out: they stand at the edge, face others’ backs, get no turns or laugh a moment late.","Fixes: open the circle, give a catch-up summary, ask an easy question by name, explain inside jokes, share eye contact, and switch to a shared language."]}],
     pro:["In a group of five or more, splitting is likely, and someone may fall between two conversations. Watching for this is a simple, useful habit for hosts and team members.",
      "Balancing turns: acknowledge a dominant speaker before moving on (“Good point, Raj. Tomoko?”); give quieter people easy, specific invitations; accept that some people prefer to listen. Code-switching is a normal skill, but in mixed groups a quick summary or a switch back keeps everyone in. Formal meetings need a chair; see the unit on speaking at work."]},
    related:["personal-space-distance","interruptions-overlap","seminar-discussion","conversation-balance"],
    read:[{book:"commprac", where:"Chapter 16 “Group Communication & Decision-Making”, Section 16.3 “Norms and Roles”"}],
    sources:[{t:"Dunbar, Duncan & Nettle (1995), Size and structure of freely forming conversational groups, Human Nature", url:"https://link.springer.com/article/10.1007/BF02734136"}], checked:"2026-12"},

   {id:"phone-video-conversation", title:"Conversation on the phone and on video", aka:["phone calls","video calls","call openings","read-back","talk-over"], tags:["speaking","conversation","online"], summary:"What calls take away, how to open and close a call clearly, and how to avoid talk-over on video.",
    levels:{
     starter:["On the phone, nobody can see your face or hands. Say who you are and why you are calling at the start: “Hi, this is Ana Duarte. I’m calling about my appointment on Thursday.”",
      "Read back important details: “So that’s Monday the 14th at 3:30?” Say what you are doing during a silence: “I’m just checking.” At the end, summarize what you agreed.",
      "On video, wait a moment before you speak, and hand over by name so two people don’t start at once.",
      {key:"Say who you are and why you are calling first, read back details, and summarize at the end."}],
     builder:["Emanuel Schegloff’s studies of recorded phone calls described a regular opening. The phone rings and is answered (“Hello?”), the callers say who they are and greet each other, they often ask how the other is, and then the caller gives the reason for the call.",
      "Boland and colleagues at the University of Michigan reported in 2021 that people took longer to start their turns on Zoom than in person, even with small delays of about 30 to 70 thousandths of a second in their setup. Variable delays seem to upset the fast timing of face-to-face turn-taking.",
      {list:["On the phone, give listener signals with your voice, expect more repair, and put into words everything your gestures would show.","On video, wait a beat, name the next speaker, use the raise-hand button and the chat, and mute in noisy places."]}],
     pro:["Read-backs and closing summaries are standard in settings where errors are costly, such as medical appointments and deliveries, because pairs like 13 and 30, or “a.m.” and “p.m.”, are easy to mishear on a line.",
      "Talk-over on video often turns into a “you go” loop. A clear decision (“Go ahead, Priya”) or a named order (“Felix, then Amira”) ends it. In large meetings, the raise-hand tool puts competing speakers in order."]},
    related:["listening-on-calls","on-camera-presence","names-numbers-spelling","presenting-online"],
    read:[{book:"commprac", where:"Chapter 19 “Media II - How to Use Media”, Section 19.2 “Effective Media Use: Four Considerations”"}],
    sources:[{t:"University of Michigan, Zoom disrupts the rhythm of conversation, study shows (2021)", url:"https://record.umich.edu/articles/zoom-disrupts-the-rhythm-of-conversation-study-shows"}], checked:"2026-12"},

   {id:"conversation-across-cultures", title:"Conversation across cultures", aka:["conversational style","pauses across cultures","backchannels across cultures","meta-talk"], tags:["speaking","conversation","culture"], summary:"Which conversation habits differ between groups, and how to adjust without stereotypes.",
    levels:{
     starter:["People everywhere take turns, answer questions and fix misunderstandings. But habits differ: how long people pause, how often listeners say “mm-hm”, whether people talk along or wait, how direct they are, and which topics are fine with new people.",
      "These are tendencies, not rules for every person. When a habit surprises you, describe what happened, think of two reasons, then ask or adjust.",
      {key:"Observe, think of two reasons, then ask."}],
     builder:["In the Stivers study of ten languages, average gaps were all within about a quarter of a second of the overall average: Japanese was about 7 thousandths of a second, and Danish just under half a second. The system is shared; the small differences are still noticeable.",
      "White (1989) found Japanese listeners gave backchannels far more often than American listeners. Tannen (1984) described a high-involvement style among friends at one dinner in California, and contrasted it with a high-considerateness style. Three guests were New Yorkers, two were from Los Angeles and one was from England, so the styles differed even between Americans.",
      "Meta-talk, talking about how you talk, prevents many misunderstandings: “If I go quiet, I’m thinking, not disagreeing.”"],
     pro:["Group-level findings describe averages. Region, age, gender, profession, workplace culture, personality and setting all shape a person’s style, so a pattern is a possibility to check, not a prediction.",
      "Accommodation theory describes adjusting toward a partner. Small adjustments (a slightly longer pause, a few more listener signals, a gentle check with an indirect speaker) help; copying a style completely can feel like an act. When English is a shared language among people from many backgrounds, both sides adjust."]},
    related:["communication-competence-cultures","we-accommodation-theory","showing-interest","interruptions-overlap"],
    read:[{book:"eling", where:"Chapter 8 “Pragmatics”, Section 8.2 “Cross-community differences in discourse”"},{book:"commprac", where:"Chapter 15 “Intercultural Communication”, Section 15.3 “How To Use Stereotypes”"}],
    sources:[{t:"Stivers et al. (2009), Universals and cultural variation in turn-taking in conversation, PNAS (PubMed Central)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2705608/"},{t:"White (1989), Backchannels across cultures, Language in Society (abstract)", url:"https://www.cambridge.org/core/journals/language-in-society/article/abs/backchannels-across-cultures-a-study-of-americans-and-japanese1/B26AC3C44C237B9A380A5494EA5693ED"}], checked:"2026-12"}
  ],
  terms:[
   {id:"transition-point", term:"Transition point", def:"A moment at the end of a sentence or phrase where another person could start speaking. Grammar, a falling voice and the speaker’s look help listeners predict it.", codex:"conversation-turns-repair"},
   {id:"adjacency-pair", term:"Adjacency pair", def:"Two turns that belong together, where the first makes the second expected: a greeting and a greeting back, a question and an answer, an invitation and a yes or no.", codex:"conversation-turns-repair"},
   {id:"dispreferred-response", term:"Dispreferred response", def:"A harder second part, such as declining or disagreeing. It usually comes later, softened and with a reason.", codex:"conversation-turns-repair"},
   {id:"self-repair", term:"Self-repair", def:"A speaker fixing their own words, often in the same turn: “See you Tuesday, sorry, Thursday.”", codex:"conversation-turns-repair"},
   {id:"other-initiated-repair", term:"Other-initiated repair", def:"A repair the listener starts by showing a problem, such as “Sorry, what time?”. The speaker then fixes it.", codex:"conversation-turns-repair"},
   {id:"open-repair-request", term:"Open repair request", def:"A short request like “Sorry?” or “Huh?” that shows there is a problem but not which part was missed.", codex:"conversation-turns-repair"},
   {id:"candidate-understanding", term:"Checking a guess (candidate understanding)", def:"A repair where the listener offers what they think was meant and asks the speaker to confirm: “The twentieth?”", codex:"conversation-turns-repair"},
   {id:"situational-opener", term:"Situational opener", def:"A first comment or question about something both people share right now: the place, the event, the food, the weather.", codex:"opening-small-talk"},
   {id:"liking-gap", term:"Liking gap", def:"The tendency to underestimate how much a new conversation partner liked you. Boothby and colleagues described it in 2018.", codex:"opening-small-talk"},
   {id:"small-talk", term:"Small talk", def:"Light, friendly conversation about everyday topics. Its main job is to build connection, and it can lead to deeper talk.", codex:"opening-small-talk"},
   {id:"phatic-communication", term:"Phatic communication", def:"Talk whose main job is social connection rather than information, like “Cold today!”. Malinowski (1923) called it phatic communion.", codex:"opening-small-talk"},
   {id:"ritual-question", term:"Ritual question", def:"A question that is part of a greeting, such as “How are you?” in passing. It expects a short answer, often with the question back.", codex:"opening-small-talk"},
   {id:"answer-add-ask", term:"Answer, add, ask", def:"A pattern for small talk: answer the question, add one detail, and ask something back.", codex:"opening-small-talk"},
   {id:"support-response", term:"Support response", def:"A reply that keeps the attention on the speaker, such as a reaction or a follow-up question. The term comes from Charles Derber (1979).", codex:"conversation-balance"},
   {id:"shift-response", term:"Shift response", def:"A reply that moves the attention to the responder: “That happened to me too…”. It is normal, but a problem when it comes too early or too often.", codex:"conversation-balance"},
   {id:"reciprocal-disclosure", term:"Reciprocal self-disclosure", def:"Two people taking turns sharing about themselves, back and forth. In a 2013 study, it led to more liking than one-sided sharing.", codex:"conversation-balance"},
   {id:"continuer", term:"Continuer", def:"A small listener signal, such as “mm-hm” or a nod, that means “go on” without taking the turn.", codex:"showing-interest"},
   {id:"assessment-response", term:"Reaction (assessment)", def:"A listener response that shows a feeling about what was said: “Oh no!”, “That’s wonderful!”", codex:"showing-interest"},
   {id:"newsmark", term:"News marker", def:"A listener response such as “Really?” or “Did you?” that treats what was said as news and invites more.", codex:"showing-interest"},
   {id:"turn-holding", term:"Turn-holding", def:"Signals that tell listeners you are not finished: an unfinished sentence, a level voice, “um”, or “Two things…”.", codex:"interruptions-overlap"},
   {id:"cooperative-overlap", term:"Cooperative overlap", def:"Speaking at the same time as someone to support them: a short agreement or reaction that stays on their topic and lets them finish.", codex:"interruptions-overlap"},
   {id:"competitive-interruption", term:"Competitive interruption", def:"Starting to speak in a way that takes the turn away, often changing or challenging the topic.", codex:"interruptions-overlap"},
   {id:"stepwise-topic-shift", term:"Stepwise topic shift", def:"Moving to a new topic through a link to something just said: “Speaking of trips…”.", codex:"topic-change-closings"},
   {id:"pre-closing", term:"Pre-closing", def:"A word like “Well…” or “Okay, so…” with a falling voice that signals you are ready to end the conversation.", codex:"topic-change-closings"},
   {id:"exit-line", term:"Exit line", def:"A short, true and kind reason for ending a conversation: “I should go and find my seat.”", codex:"topic-change-closings"},
   {id:"f-formation", term:"F-formation", def:"The shape people form when they talk together, around a shared space. An open shape with a gap usually welcomes newcomers. Described by Adam Kendon.", codex:"group-conversations"},
   {id:"catch-up-summary", term:"Catch-up summary", def:"One or two sentences that tell a newcomer what a group is talking about, often with an easy question: “We were just talking about pizza. Where do you go?”", codex:"group-conversations"},
   {id:"call-opening", term:"Call opening", def:"The start of a phone call. A clear one says who you are and why you are calling in the first two sentences.", codex:"phone-video-conversation"},
   {id:"high-involvement-style", term:"High-involvement style", def:"A conversational style with a fast pace, quick replies and talking along to show interest. Described by Deborah Tannen (1984).", codex:"conversation-across-cultures"},
   {id:"high-considerateness-style", term:"High-considerateness style", def:"A conversational style that waits for clear pauses and avoids overlap, to give others space. Tannen contrasted it with high-involvement style.", codex:"conversation-across-cultures"},
   {id:"meta-talk", term:"Meta-talk", def:"Talking about how you talk: “If I go quiet, I’m thinking, not disagreeing.”", codex:"conversation-across-cultures"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"a1u6-q01", lesson:"a1u6-l1", level:1, q:"What is a transition point in conversation?", options:[
     {t:"A place at the end of a sentence or phrase where another person could start", ok:true, why:"Listeners predict these points from grammar, intonation, gaze and content."},
     {t:"The moment a speaker changes topic and moves the conversation somewhere new", why:"That is a topic shift."},
     {t:"The end of the whole conversation", why:"Transition points come many times inside a conversation."},
     {t:"A long pause of several seconds, after which anyone in the group is free to speak", why:"Transition points are usually followed by very short gaps."}]},
   {id:"a1u6-q02", lesson:"a1u6-l1", level:2, q:"Emre invites Saskia to a concert. She answers after a pause: “Oh… that’s so nice of you, but I’m working that night.” Which features show a dispreferred response?", options:[
     {t:"Only the word “but”", why:"The pause and the appreciation are signs too."},
     {t:"There are no such features; it is a plain answer", why:"The delay, softener and reason are all typical features."},
     {t:"The fact that she said “oh”", why:"“Oh” alone doesn’t mark the answer; the whole pattern does."},
     {t:"The pause, the appreciation and the reason", ok:true, why:"Declines are typically delayed, softened and explained."}]},
   {id:"a1u6-q03", lesson:"a1u6-l1", level:1, q:"In the Stivers study, which answers came faster on average in all ten languages?", options:[
     {t:"Answers that confirmed (“yes”)", ok:true, why:"Confirmations came faster than non-confirmations in all ten languages."},
     {t:"Answers that disagreed", why:"These were slower on average."},
     {t:"Answers from older speakers, who had more practice", why:"The study didn’t report this."},
     {t:"Answers in English only", why:"The pattern held in all ten languages."}]},
   {id:"a1u6-q04", lesson:"a1u6-l1", level:2, q:"Dingemanse and colleagues found that a listener asks for repair about once every 1.4 minutes. What does this suggest for a learner of English?", options:[
     {t:"Repair should be avoided where possible, because it slows the conversation down", why:"It keeps conversation on track."},
     {t:"Learners ask for repair too often", why:"The study looked at everyday talk in 12 languages, not at learners."},
     {t:"Asking for repair is a normal part of talk in every language", ok:true, why:"Repair is frequent among all speakers, not only learners."},
     {t:"Only open requests like “Huh?” are acceptable, since they sound the most natural", why:"People preferred the most specific format."}]},
   {id:"a1u6-q05", lesson:"a1u6-l1", level:2, q:"A colleague says, “The parcel goes to the office on Elm [noise].” Which repair checks a guess?", options:[
     {t:"“Sorry?”", why:"This is an open request, and it doesn’t check a guess."},
     {t:"“The office on Elm what? Can you say that last part again?”", why:"This is a specific request, but it doesn’t offer a guess."},
     {t:"Nodding as if you understood, and finding out the street later", why:"That is not a repair."},
     {t:"“Elm Street, next to the bank?”", ok:true, why:"It offers what you think was meant, for the speaker to confirm."}]},
   {id:"a1u6-q06", lesson:"a1u6-l1", level:3, q:"Thandi says, “I work in actuarial science,” and her listener says, “Sorry, in what?” Which reply fixes the problem best?", options:[
     {t:"“Actuarial science.” (louder, and with more stress on each syllable)", why:"Louder doesn’t help if the term itself is new."},
     {t:"“I use statistics to work out risks for insurance companies.”", ok:true, why:"New, simpler words explain the job."},
     {t:"“Actuarial science. It’s a field, you know, a type of science, a field of work.”", why:"It repeats the word without explaining it."},
     {t:"“Never mind.”", why:"It leaves the misunderstanding in place."}]},
   /* ---- Lesson 2 ---- */
   {id:"a1u6-q07", lesson:"a1u6-l2", level:1, q:"What is a situational opener?", options:[
     {t:"A comment or question about the shared moment", ok:true, why:"For example, you can comment on the place, the event, the food or the weather."},
     {t:"A prepared line that works in any situation", why:"Situational openers come from the shared moment, not a script."},
     {t:"A compliment on someone’s appearance", why:"Comments on looks can feel personal from a stranger."},
     {t:"Your name and job title", why:"That is an introduction."}]},
   {id:"a1u6-q08", lesson:"a1u6-l2", level:1, q:"What did Boothby and colleagues call the tendency to underestimate how much a new partner likes you?", options:[
     {t:"The turn gap", why:"That is the silence between turns."},
     {t:"The speech–thought gap", why:"That is about listening speed, from Unit 2."},
     {t:"The liking gap", ok:true, why:"People rated their partner’s liking lower than the partner did."},
     {t:"Phatic communion", why:"That is talk for connection."}]},
   {id:"a1u6-q09", lesson:"a1u6-l2", level:2, q:"At a training day, which introduction gives a colleague the most to work with?", options:[
     {t:"“Hi, I’m Ola.”", why:"A name alone gives little to ask about."},
     {t:"“Hi, I’m Ola. I work in the warehouse, so this is my first time upstairs!”", ok:true, why:"The detail gives the other person easy questions to ask."},
     {t:"“Hi, I’m Ola. What’s your salary? I’m trying to compare offers at the moment.”", why:"A private question is a poor way to open a conversation."},
     {t:"“Hi. I don’t want to be here at all, but my manager said I had to come today.”", why:"A complaint makes it hard to continue."}]},
   {id:"a1u6-q10", lesson:"a1u6-l2", level:2, q:"A stranger at a bus stop has headphones on and is looking at her phone. What does this lesson suggest?", options:[
     {t:"Tap her shoulder and start a conversation", why:"Headphones usually signal “not now”."},
     {t:"Wait until she takes off her headphones, then ask why she wore them", why:"That question would be strange and personal."},
     {t:"Talk loudly so she can hear you", why:"This ignores her signal."},
     {t:"Read it as a “not now” signal and leave her alone", ok:true, why:"Check the signals before you open."}]},
   {id:"a1u6-q11", lesson:"a1u6-l2", level:3, q:"Why might “Where are you from?” be a weaker opener than “How do you know the host?” at a party?", options:[
     {t:"It is grammatically wrong, because “where” needs a different verb after it in English", why:"The grammar is fine."},
     {t:"It is too short", why:"Length is not the issue."},
     {t:"It can feel like a question about belonging, and it isn’t about the shared moment", ok:true, why:"People who are often asked it may find it tiring; the host is something every guest shares."},
     {t:"Nobody likes talking about places, so the question usually makes people uncomfortable", why:"Many do; the problem is how it can feel as a first question."}]},
   {id:"a1u6-q12", lesson:"a1u6-l2", level:2, q:"In the Epley and Schroeder study, what did commuters predict, and what happened?", options:[
     {t:"They predicted talking would be pleasant, and it turned out to be very pleasant", why:"They predicted it would be less pleasant."},
     {t:"They predicted talking would be unpleasant, and it turned out exactly as unpleasant", why:"Talking turned out more positive than sitting alone."},
     {t:"They predicted strangers would talk first, and they did", why:"The study asked the participants to start."},
     {t:"They predicted talking would be less pleasant, but it was more positive", ok:true, why:"People underestimated others’ willingness to talk."}]},
   /* ---- Lesson 3 ---- */
   {id:"a1u6-q13", lesson:"a1u6-l3", level:1, q:"What is the main job of phatic communication, such as “Nice day!”?", options:[
     {t:"To build connection", ok:true, why:"Malinowski called this phatic communion."},
     {t:"To share new information", why:"Both people usually already know it."},
     {t:"To start an argument", why:"It is meant to be friendly."},
     {t:"To test the listener’s knowledge", why:"It isn’t a test."}]},
   {id:"a1u6-q14", lesson:"a1u6-l3", level:2, q:"“Have you been busy today?” Which answer follows answer, add, ask?", options:[
     {t:"“Yes.”", why:"It gives only the answer, with no detail and no question back."},
     {t:"“Yes, very. I had four deliveries before ten! How about you?”", ok:true, why:"It gives an answer, a detail and a question back."},
     {t:"“Why do you want to know? Are you checking how hard I work?”", why:"This sounds suspicious and doesn’t answer."},
     {t:"“Busy, busy, busy, so busy, yes, very busy, the busiest day ever.”", why:"It repeats without adding a detail."}]},
   {id:"a1u6-q15", lesson:"a1u6-l3", level:2, q:"A colleague passes you and says, “How’s it going?” What reply fits best?", options:[
     {t:"No reply", why:"A greeting expects a greeting back."},
     {t:"A five-minute account of your week", why:"In passing, a long answer can surprise people."},
     {t:"“That’s a personal question.”", why:"It is a greeting, not a personal question."},
     {t:"“Not bad, you?”", ok:true, why:"A short answer and the question back fit a greeting in passing."}]},
   {id:"a1u6-q16", lesson:"a1u6-l3", level:2, q:"Which question moves one step deeper than “Where did you go on vacation?”", options:[
     {t:"“How many days were you there?”", why:"This is another question about facts, so it doesn’t go deeper."},
     {t:"“What was the best part?”", ok:true, why:"It asks for a favorite, which invites a story."},
     {t:"“Did you fly?”", why:"This is another question about facts, so it doesn’t go deeper."},
     {t:"“How much did it cost?”", why:"This asks about money, which many people keep private."}]},
   {id:"a1u6-q17", lesson:"a1u6-l3", level:3, q:"In a first conversation, a new colleague asks your age. In her previous workplace this was a normal friendly question. What does the lesson suggest?", options:[
     {t:"Answer if you are comfortable, or move on with a smile", ok:true, why:"Let people raise topics, and respond in the way you are comfortable with."},
     {t:"You must answer exactly, since she asked directly", why:"You can answer, or move on politely."},
     {t:"Report her to a manager after the meeting", why:"This is a difference in habit, not misconduct."},
     {t:"She is being rude on purpose", why:"In some places it is a normal, friendly question."}]},
   {id:"a1u6-q18", lesson:"a1u6-l3", level:1, q:"In the Kardas, Kumar and Epley experiments, people underestimated how much their partner would be interested in…", options:[
     {t:"…the weather and other safe, easy topics", why:"The finding was about deeper topics."},
     {t:"…their job titles and how long they had worked there", why:"Job titles were not the focus of the study."},
     {t:"…their deeper thoughts and feelings", ok:true, why:"Deeper conversations also felt less awkward than expected."},
     {t:"…long silences", why:"Silences were not the focus of the study."}]},
   /* ---- Lesson 4 ---- */
   {id:"a1u6-q19", lesson:"a1u6-l4", level:1, q:"What is a shift response?", options:[
     {t:"A change of work shift, for example from mornings to nights", why:"The term doesn’t mean a work shift here."},
     {t:"A reply that moves the attention to the responder", ok:true, why:"Derber used this term for replies like “That happened to me too…”."},
     {t:"A question that asks the speaker for more detail about their story", why:"That is a support response."},
     {t:"A listener’s nod", why:"That is a continuer."}]},
   {id:"a1u6-q20", lesson:"a1u6-l4", level:2, q:"Your friend says, “My grandmother turns 100 next week!” Which reply is a support response?", options:[
     {t:"“My grandmother is 92, and she still swims every day.”", why:"This shifts to your family."},
     {t:"“I don’t like birthday parties.”", why:"This shifts the attention to your own taste."},
     {t:"“Wow, 100! How are you going to celebrate?”", ok:true, why:"It reacts and asks about her news."},
     {t:"“That’s nice. Anyway, about the report we need to finish by Friday…”", why:"It moves away from her news too fast."}]},
   {id:"a1u6-q21", lesson:"a1u6-l4", level:2, q:"Which follow-up best uses the speaker’s words? “I just got back from a cooking course in Oaxaca.”", options:[
     {t:"“Oaxaca! What did you learn to cook?”", ok:true, why:"It picks up her words and asks for detail."},
     {t:"“Nice. Do you like movies? I saw a great one last week.”", why:"It ignores everything she said."},
     {t:"“I can’t cook at all.”", why:"This shifts the attention to yourself."},
     {t:"“Did you have a good week? Mine was so busy, I hardly slept.”", why:"This general question ignores her detail, and then it shifts the attention to you."}]},
   {id:"a1u6-q22", lesson:"a1u6-l4", level:3, q:"Yaw asks his new colleague question after question for twenty minutes and says almost nothing about himself. What may happen?", options:[
     {t:"She will like him more because he asked so many questions", why:"Questions help, but with no sharing it can feel like an interview."},
     {t:"Nothing; this is the ideal balance", why:"Back-and-forth sharing usually works better."},
     {t:"She will start asking him nothing", why:"That is not necessarily true; the problem is the one-sided pattern."},
     {t:"She may feel interviewed, and learn nothing about him", ok:true, why:"Reciprocal sharing tends to build more liking."}]},
   {id:"a1u6-q23", lesson:"a1u6-l4", level:2, q:"A neighbor says, “I’ve been feeling a bit lonely since my kids moved away.” Which share best matches her level?", options:[
     {t:"“I know what you mean. When my brother moved abroad, the house felt very quiet for a while.”", ok:true, why:"It is a short, personal share at a similar level."},
     {t:"“Anyway, did you see the game?”", why:"It moves away from her feelings."},
     {t:"“I’ve been lonely all my life, and let me tell you about my childhood, my divorce and my job…”", why:"A much bigger story takes over the conversation."},
     {t:"“Kids always leave.”", why:"This general comment doesn’t connect with what she said."}]},
   {id:"a1u6-q24", lesson:"a1u6-l4", level:1, q:"What did Sprecher and colleagues (2013) find?", options:[
     {t:"People who share nothing are liked most", why:"That is not their finding."},
     {t:"Only the listener’s liking matters", why:"Both partners rated each other."},
     {t:"Sharing about yourself always makes new people uncomfortable", why:"Back-and-forth sharing increased liking."},
     {t:"Taking turns sharing led to more liking", ok:true, why:"Back-and-forth pairs liked each other more."}]},
   /* ---- Lesson 5 ---- */
   {id:"a1u6-q25", lesson:"a1u6-l5", level:1, q:"What does a continuer like “mm-hm” tell the speaker?", options:[
     {t:"“I disagree.”", why:"It doesn’t show disagreement."},
     {t:"“I want the turn now.”", why:"Continuers don’t take the turn."},
     {t:"“Go on.”", ok:true, why:"It shows you are following and lets them continue."},
     {t:"“Please repeat that.”", why:"That would be a repair."}]},
   {id:"a1u6-q26", lesson:"a1u6-l5", level:2, q:"Your friend says, “And then the dog ate my whole birthday cake.” Which response is specific to this moment?", options:[
     {t:"“Mm-hm.”", why:"This is generic, so it could fit any moment."},
     {t:"“The whole cake? Oh no!”", ok:true, why:"It echoes her words and reacts to this moment."},
     {t:"“Yeah, dogs do that sometimes.”", why:"This is generic, and it doesn’t react to losing the cake."},
     {t:"“Okay. And then what happened after that?”", why:"This is a generic prompt, and it doesn’t react to the cake."}]},
   {id:"a1u6-q27", lesson:"a1u6-l5", level:1, q:"Which is a news marker?", options:[
     {t:"“Really? Did she?”", ok:true, why:"It treats what was said as news and invites more."},
     {t:"“Mm-hm.”", why:"“Mm-hm” is a continuer, not a news marker."},
     {t:"“That’s awful, I’m so sorry to hear it.”", why:"This is a reaction to the content, not a news marker."},
     {t:"A nod and a small smile", why:"A nod and a smile work as a continuer, not a news marker."}]},
   {id:"a1u6-q28", lesson:"a1u6-l5", level:3, q:"In the Bavelas study, when were the stories hurt most by distracted listeners?", options:[
     {t:"At the beginning", why:"The study found the biggest effect elsewhere."},
     {t:"Only in very long stories, after about ten minutes", why:"Length wasn’t the reported factor."},
     {t:"At what should have been the dramatic ending", ok:true, why:"Without specific responses, the high point fell flat."},
     {t:"Never; the stories were told the same way in every group", why:"The stories were told less well."}]},
   {id:"a1u6-q29", lesson:"a1u6-l5", level:2, q:"Your colleague explains a long problem. Which response shows understanding as well as attention?", options:[
     {t:"“Uh-huh.”", why:"This shows attention, but not understanding."},
     {t:"“So the printer works, but only from the old laptops?”", ok:true, why:"A short summary lets them confirm."},
     {t:"“Wow.”", why:"This is a reaction, but it doesn’t check understanding."},
     {t:"“Printers are terrible. Ours breaks every single week, too.”", why:"This is a general comment and a shift, and it doesn’t check understanding."}]},
   {id:"a1u6-q30", lesson:"a1u6-l5", level:2, q:"Why do you need more vocal signals on the phone than face to face?", options:[
     {t:"Phone calls are always shorter", why:"That is not the reason."},
     {t:"It is a rule of phone etiquette that most people learn at work", why:"It’s practical, not a formal rule."},
     {t:"Phone lines often remove continuers, so you have to add them again", why:"They don’t; you just have to say them."},
     {t:"They can’t see your nods, so silence sounds like you’ve gone", ok:true, why:"Your voice must carry your attention."}]},
   /* ---- Lesson 6 ---- */
   {id:"a1u6-q31", lesson:"a1u6-l6", level:1, q:"Which is a turn-holding signal?", options:[
     {t:"A falling voice at the end of a full sentence", why:"That usually invites the next speaker."},
     {t:"“What do you think, Sven?”", why:"That hands the turn over."},
     {t:"Stopping on “and…” with a level voice", ok:true, why:"An unfinished sentence tells listeners you are not done."},
     {t:"Looking around the group and smiling", why:"That often invites others to speak."}]},
   {id:"a1u6-q32", lesson:"a1u6-l6", level:2, q:"Someone says “Yes! Exactly!” while you are talking, then lets you finish. What is this most likely?", options:[
     {t:"A competitive interruption", why:"They didn’t take your turn."},
     {t:"Cooperative overlap", ok:true, why:"Short, on your topic, and you keep the turn."},
     {t:"A repair", why:"They didn’t signal a problem."},
     {t:"A pre-closing", why:"They weren’t ending the conversation."}]},
   {id:"a1u6-q33", lesson:"a1u6-l6", level:2, q:"In a meeting, Luis interrupts you to change the topic. Which reply is polite and firm?", options:[
     {t:"“Stop interrupting me!”", why:"This is firm, but it sounds angry."},
     {t:"Stay silent for the rest of the meeting and email your point later", why:"Your point is lost in the meeting."},
     {t:"“Fine, whatever, go ahead, it doesn’t matter.”", why:"It gives up and sounds annoyed."},
     {t:"“Luis, let me finish this point, then I’d like to hear yours.”", ok:true, why:"It uses calm words and promises Luis his turn."}]},
   {id:"a1u6-q34", lesson:"a1u6-l6", level:3, q:"Which interruption is most likely to help the conversation?", options:[
     {t:"“Sorry, Ada, one second: did you say the 13th or the 30th?”", ok:true, why:"It is short, it uses her name, and it fixes a misunderstanding."},
     {t:"“Anyway, enough about that. My trip last week was amazing, let me tell you…”", why:"It takes the turn for your own topic."},
     {t:"“No, no, you’re wrong,” said before she has finished her sentence", why:"This is competitive and dismissive."},
     {t:"Talking louder until she stops", why:"This turns the talk into a contest and fixes nothing."}]},
   {id:"a1u6-q35", lesson:"a1u6-l6", level:1, q:"In Tannen’s analysis, what did the high-involvement speakers often do?", options:[
     {t:"Wait for long pauses before speaking, to be polite", why:"That fits the other style."},
     {t:"Avoid talking about themselves, and keep the focus on the host", why:"That is not part of the description."},
     {t:"Speak only when invited by name", why:"That is not part of the description."},
     {t:"Talk along with others to show enthusiasm", ok:true, why:"Among people who shared the style, this felt warm."}]},
   {id:"a1u6-q36", lesson:"a1u6-l6", level:2, q:"You need a few seconds to think after a question in a meeting. What should you say?", options:[
     {t:"Nothing, until you are completely ready with a full answer", why:"Silence may be taken as the end of your turn, or as a “no”."},
     {t:"“That’s a good question. Let me think…”", ok:true, why:"It holds the turn while you plan."},
     {t:"“Ask someone else.”", why:"You may have a good answer."},
     {t:"“Um, um, um, um, um.” until the answer comes", why:"One “um” signals a delay; many in a row can distract."}]},
   /* ---- Lesson 7 ---- */
   {id:"a1u6-q37", lesson:"a1u6-l7", level:1, q:"Which is a stepwise topic shift?", options:[
     {t:"“You mentioned your sister lives in Accra. Have you visited her there?”", ok:true, why:"It moves through a link to something just said."},
     {t:"“Okay, new topic: taxes. Has everyone here filed their tax forms this year?”", why:"This signals the change, but it has no link to what was said."},
     {t:"“Bye!”", why:"This is an ending, not a topic shift."},
     {t:"Silence for a while, then a completely new subject with no link or signal", why:"This change is abrupt."}]},
   {id:"a1u6-q38", lesson:"a1u6-l7", level:2, q:"Your friend just told you her father is in the hospital. You want to talk about weekend plans. What should you do first?", options:[
     {t:"Change the topic at once to the weekend, to cheer her up and take her mind off it", why:"Changing too fast can feel like you weren’t listening."},
     {t:"Ask her to stop talking about it", why:"This is unkind, because she needs to be heard."},
     {t:"Respond to her news, listen, and change topic later with a signal", ok:true, why:"Respond first, then signal the change."},
     {t:"Leave without saying anything, so she has some time alone to think", why:"This leaves her alone with her news."}]},
   {id:"a1u6-q39", lesson:"a1u6-l7", level:2, q:"Which ending includes a pre-closing, a reason, thanks, a plan and a goodbye?", options:[
     {t:"“Bye.”", why:"It has only the goodbye."},
     {t:"“I have to go now, my bus is coming. Bye.”", why:"It has a reason and a goodbye, but no pre-closing, thanks or plan."},
     {t:"“Thanks. Thanks so much for the coffee. Really, thanks a lot.”", why:"It has only thanks."},
     {t:"“Okay, so, I should head home. Thanks! See you Thursday. Bye!”", ok:true, why:"It includes all five steps."}]},
   {id:"a1u6-q40", lesson:"a1u6-l7", level:3, q:"Based on Mastroianni and colleagues’ results, why is it kind to end a conversation clearly?", options:[
     {t:"Because people can’t see each other’s wishes, and politeness keeps both talking", ok:true, why:"A clear, warm ending helps both sides."},
     {t:"Because most people want every conversation to be very short", why:"Some people want a longer conversation, and some want a shorter one."},
     {t:"Because long conversations are always unpleasant", why:"The study didn’t find that."},
     {t:"Because the other person always wants to leave first, even if they don’t say so", why:"People misjudged in both directions."}]},
   {id:"a1u6-q41", lesson:"a1u6-l7", level:1, q:"What is a pre-closing?", options:[
     {t:"The first greeting of a conversation", why:"That is an opening."},
     {t:"A goodbye", why:"The goodbye comes after the pre-closing."},
     {t:"A word like “Well…” that signals you are ready to finish", ok:true, why:"Schegloff and Sacks described these in 1973."},
     {t:"A question that moves the talk to a new topic near the end", why:"That is a topic shift."}]},
   {id:"a1u6-q42", lesson:"a1u6-l7", level:2, q:"At a networking event, you want to leave a conversation with someone who knows nobody else. What works best?", options:[
     {t:"Say you need to make an important phone call, and leave them on their own quickly", why:"It leaves them alone."},
     {t:"Introduce them to someone with a shared interest, then leave them talking", ok:true, why:"They have company, and you can go."},
     {t:"Walk away when they look away", why:"This is abrupt, and there is no goodbye."},
     {t:"Stay with them all night", why:"You can be kind and still move on."}]},
   /* ---- Lesson 8 ---- */
   {id:"a1u6-q43", lesson:"a1u6-l8", level:1, q:"According to Dunbar, Duncan and Nettle (1995), what is the usual upper limit of people in one conversation?", options:[
     {t:"Two", why:"Groups of three or four were common."},
     {t:"There is no limit", why:"They found a limit of about four."},
     {t:"About ten", why:"It is too high; such groups split."},
     {t:"About four", ok:true, why:"Larger groups tended to split."}]},
   {id:"a1u6-q44", lesson:"a1u6-l8", level:2, q:"What does an open F-formation usually look like?", options:[
     {t:"Two people standing very close and facing each other", why:"That is usually closed."},
     {t:"Everyone sitting in rows facing the front", why:"That is an audience, not a conversation group."},
     {t:"People in a loose circle with a gap, some half turned outward", ok:true, why:"The gap invites newcomers."},
     {t:"One person speaking to a large crowd", why:"That is a talk."}]},
   {id:"a1u6-q45", lesson:"a1u6-l8", level:2, q:"Tobi joins a group halfway through. Which line is a catch-up summary?", options:[
     {t:"“You missed it.”", why:"It shuts him out."},
     {t:"“Tobi! We were just comparing the best places to swim. Do you swim?”", ok:true, why:"It tells him the topic and gives him a way in."},
     {t:"“Remember the spoon incident? Ha! That was the best moment of the trip!”", why:"This is an inside joke that he may not know."},
     {t:"A ten-minute summary of everything said so far, so he doesn’t miss anything", why:"It is too long; one or two sentences is enough."}]},
   {id:"a1u6-q46", lesson:"a1u6-l8", level:3, q:"At dinner, two of four friends start telling inside jokes from a trip the others weren’t on. What is the smallest helpful fix?", options:[
     {t:"Explain the joke in a sentence, or move to a topic everyone shares", ok:true, why:"Small moves bring the others back in."},
     {t:"Ban jokes at dinner, since jokes can always leave someone out of the talk", why:"This does far more than is needed."},
     {t:"Let the others leave", why:"They feel left out."},
     {t:"Tell the jokes louder and more slowly, so the other two can hear them better", why:"It doesn’t include anyone."}]},
   {id:"a1u6-q47", lesson:"a1u6-l8", level:2, q:"When joining a group, what should usually come before your introduction?", options:[
     {t:"Listening, and then adding to their current topic", ok:true, why:"Join their talk first; introduce yourself at a pause."},
     {t:"Your full job history, so they know who they are talking to", why:"It is too long and off topic."},
     {t:"A new topic of your own", why:"It pushes their conversation aside."},
     {t:"A question about their salaries, to find common ground", why:"Salaries are a private topic."}]},
   {id:"a1u6-q48", lesson:"a1u6-l8", level:2, q:"In your group, Hye-jin has been quiet. What is a good way to include her?", options:[
     {t:"“Hye-jin, why are you so quiet tonight? Is something wrong with you?”", why:"This puts her on the spot."},
     {t:"“Hye-jin, you said you’ve been to Lisbon. What should we see there?”", ok:true, why:"It asks her an easy question by name, about something she knows."},
     {t:"Talk about her to the others", why:"That is not inclusion."},
     {t:"Ignore her for the rest of the evening, so she isn’t embarrassed in front of others", why:"She stays left out."}]},
   /* ---- Lesson 9 ---- */
   {id:"a1u6-q49", lesson:"a1u6-l9", level:1, q:"What should a clear call opening include in the first two sentences?", options:[
     {t:"A long how-are-you exchange, before anything else", why:"This is fine with friends, but the reason should come early."},
     {t:"An apology for calling at a bad time", why:"That is not necessary."},
     {t:"The weather", why:"The weather isn’t needed for a clear opening."},
     {t:"Who you are and why you are calling", ok:true, why:"The listener can help you straight away."}]},
   {id:"a1u6-q50", lesson:"a1u6-l9", level:2, q:"The receptionist says, “Your new appointment is the 13th at 4:15.” What should you say?", options:[
     {t:"“Great, bye.”", why:"If you misheard 13th or 30th, nobody would know."},
     {t:"“Could you email me instead, so I have the time in writing?”", why:"This is possible, but a read-back is quicker."},
     {t:"“So that’s the thirteenth, one three, at four fifteen?”", ok:true, why:"A read-back catches mistakes."},
     {t:"Silence while you write", why:"Say what you’re doing, or they may think the line dropped."}]},
   {id:"a1u6-q51", lesson:"a1u6-l9", level:2, q:"On a video call, the host asks, “Thoughts?” Four people start at once and then all stop. What would have prevented this?", options:[
     {t:"Naming who goes first: “Thoughts? Femi, then Ana.”", ok:true, why:"A named order prevents simultaneous starts."},
     {t:"Speaking more loudly, so that one voice is clearer than the others", why:"Volume doesn’t decide who speaks."},
     {t:"Turning off all cameras, so the connection is faster", why:"Cameras don’t cause people to talk over each other."},
     {t:"Asking no questions", why:"Questions are fine; the order needs to be clear."}]},
   {id:"a1u6-q52", lesson:"a1u6-l9", level:1, q:"What did Boland and colleagues report about turns on Zoom?", options:[
     {t:"There was no difference at all between Zoom and in-person talk", why:"There was a difference."},
     {t:"People started turns faster, because they wanted to avoid long silences", why:"It was slower."},
     {t:"People took longer to start their turns than in person", ok:true, why:"Even small delays upset the quick timing."},
     {t:"Turns were impossible", why:"Turns continued, with longer gaps."}]},
   {id:"a1u6-q53", lesson:"a1u6-l9", level:3, q:"Why is a closing summary more useful on a phone call than at the end of a chat in person?", options:[
     {t:"It makes the call sound more formal", why:"Formality is not the reason."},
     {t:"Calls have more mishearing, so a summary checks agreement", ok:true, why:"It catches mistakes before you hang up."},
     {t:"People on the phone forget everything they hear after a few minutes", why:"This is an exaggeration."},
     {t:"It is required by phone companies", why:"Phone companies have no such rule."}]},
   {id:"a1u6-q54", lesson:"a1u6-l9", level:2, q:"You need ten seconds to check your calendar during a phone call. What should you say?", options:[
     {t:"Nothing", why:"The silence can sound like the line dropped."},
     {t:"“Hello? Hello? Can you hear me? I think the line is bad.”", why:"That asks if they are there; you need to explain your own silence."},
     {t:"“Call me back.”", why:"A callback isn’t needed for ten seconds."},
     {t:"“One moment, I’m just checking my calendar.”", ok:true, why:"It explains the silence."}]},
   /* ---- Lesson 10 ---- */
   {id:"a1u6-q55", lesson:"a1u6-l10", level:1, q:"In the Stivers study, which language had the shortest average gap, and which the longest?", options:[
     {t:"English shortest, Japanese longest", why:"Japanese had the shortest average gap."},
     {t:"All languages had exactly the same gap", why:"They were close, but not the same."},
     {t:"Danish shortest, Italian longest", why:"Danish had the longest."},
     {t:"Japanese shortest, Danish longest", ok:true, why:"The average gaps were about 7 ms in Japanese and about 470 ms in Danish."}]},
   {id:"a1u6-q56", lesson:"a1u6-l10", level:2, q:"Which sentence describes a cultural difference without stereotyping?", options:[
     {t:"“People from that country never say what they mean.”", why:"This turns a tendency into a rule about every person."},
     {t:"“In some families and workplaces, quiet listening shows respect.”", ok:true, why:"It describes a tendency in some groups, not a rule for everyone."},
     {t:"“They are all slow to answer.”", why:"This puts one label on a whole group."},
     {t:"“Everyone from my region interrupts.”", why:"This is a generalization about everyone."}]},
   {id:"a1u6-q57", lesson:"a1u6-l10", level:2, q:"A colleague pauses for a long time before answering your questions. What is a good first step?", options:[
     {t:"Observe, and think of more than one reason before you judge", ok:true, why:"He may be thinking carefully, or used to longer pauses."},
     {t:"Answer for him", why:"It takes his turn."},
     {t:"Decide he doesn’t know the answer, and move on to someone else", why:"A pause may be thinking time."},
     {t:"Tell him to answer faster, because pauses waste everyone’s time", why:"This judges a habit before you understand it."}]},
   {id:"a1u6-q58", lesson:"a1u6-l10", level:3, q:"Leyla says “yes, yes” as she listens. Ben takes this as agreement, but she has doubts. Which line of meta-talk could prevent this?", options:[
     {t:"“Yes, yes.”", why:"This is the habit itself, not an explanation of it."},
     {t:"“Let’s start the meeting.”", why:"This isn’t about how she talks."},
     {t:"“I say ‘yes’ a lot when I listen. It means I’m following, not always that I agree.”", ok:true, why:"It explains her habit openly."},
     {t:"“Ben always misunderstands what people mean in meetings, so it isn’t my problem at all.”", why:"This is a judgment, not meta-talk."}]},
   {id:"a1u6-q59", lesson:"a1u6-l10", level:2, q:"What did White (1989) find?", options:[
     {t:"American listeners gave backchannels far more often than Japanese listeners did", why:"It was the opposite."},
     {t:"Neither group used backchannels", why:"Both groups used them."},
     {t:"Backchannels only happen on the phone, where nobody can see the listener’s face", why:"That is not the finding."},
     {t:"Japanese listeners gave backchannels far more often than American listeners", ok:true, why:"She linked this partly to language and partly to culture."}]},
   {id:"a1u6-q60", lesson:"a1u6-l10", level:2, q:"You usually talk along with people to show interest. Your new teammate waits for clear pauses. What is a good adjustment?", options:[
     {t:"Copy her style completely, so she always feels comfortable with you", why:"It is better to adjust a little, not completely."},
     {t:"Leave slightly longer pauses and sometimes hand over by name", ok:true, why:"A small change gives her space."},
     {t:"Talk even faster", why:"It leaves her even less space."},
     {t:"Tell her she is too slow, and ask her to speak up more in meetings", why:"This judges her habit instead of adjusting to it."}]},
   /* ---- Lesson 11 ---- */
   {id:"a1u6-q61", lesson:"a1u6-l11", level:1, q:"Why does the unit use countable habits to compare your two recordings?", options:[
     {t:"Because the Speaking Lab counts them for you", why:"You check them yourself."},
     {t:"Because feelings about a recording don’t matter at all", why:"Feelings matter, but they are hard to act on."},
     {t:"Because they are easier to check and act on", ok:true, why:"You can count one-word answers or questions."},
     {t:"Because longer recordings are better", why:"Length isn’t the goal."}]},
   {id:"a1u6-q62", lesson:"a1u6-l11", level:2, q:"Your checklist shows three one-word answers, no questions and an ending of just “Bye.” What should you do next?", options:[
     {t:"Choose one habit, such as answer, add, ask, and focus on it", ok:true, why:"It is easier to make one change in each take."},
     {t:"Fix all three in the next take", why:"This is possible, but one change at a time is easier to keep."},
     {t:"Delete the recording and start again from lesson 1", why:"It shows exactly what to work on."},
     {t:"Stop practicing until the habits improve by themselves", why:"The checklist gives you a clear next step."}]},
   {id:"a1u6-q63", lesson:"a1u6-l11", level:2, q:"In a role-play, the partner says, “The talk starts in [noise] minutes.” Which reply uses the habit from lesson 1?", options:[
     {t:"“What?”", why:"This is an open request. It works, but less well."},
     {t:"“Okay.”", why:"This pretends to understand."},
     {t:"“Can you say all of that again?”", why:"This asks for more than you need."},
     {t:"“Sorry, in how many minutes?”", ok:true, why:"It asks for only the missing part."}]},
   {id:"a1u6-q64", lesson:"a1u6-l11", level:3, q:"Your final role-play sounds similar to your starting one. What is the most useful conclusion?", options:[
     {t:"Choose one habit and use it on purpose in real conversations", ok:true, why:"Real use changes habits more than repeated recordings."},
     {t:"The recordings are broken", why:"There is no sign of that."},
     {t:"Conversation habits can’t change", why:"They change with practice, often slowly."},
     {t:"You should copy a native speaker’s recording", why:"The goal is being easy to talk to, not sounding like someone else."}]},
   {id:"a1u6-q65", lesson:"a1u6-l11", level:1, q:"In the role-play with Nia, what should you do before sharing your own experience after she mentions the drop in volunteers?", options:[
     {t:"End the conversation", why:"It is too early; she just shared news."},
     {t:"Change the topic", why:"Her news deserves a response first."},
     {t:"React and ask a follow-up about her news", ok:true, why:"You support her first and share second."},
     {t:"Tell her about your own volunteering at once", why:"That is a shift response too early."}]},
   {id:"a1u6-q66", lesson:"a1u6-l11", level:2, q:"Which habit from this unit is most useful at the end of a phone call to book a repair?", options:[
     {t:"A situational opener about the weather or the time of day", why:"That belongs at the start."},
     {t:"A summary of what was agreed, then thanks and goodbye", ok:true, why:"It checks the details before you hang up."},
     {t:"A news marker, like “Really?”, to show interest in the repair", why:"A news marker is a listener signal, not an ending."},
     {t:"Cooperative overlap", why:"That is not relevant to ending a call."}]}
  ]
});

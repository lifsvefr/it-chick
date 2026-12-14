/* Articulation · Unit 14 · Capstone: your speaking portfolio */
ICA.addUnit({
  id:"a1u14", track:"a1", n:14, title:"Capstone: your speaking portfolio", icon:"🏁",
  blurb:"The last unit of the track brings everything together. You build a six-part speaking rubric from the whole track and use it on your own recordings. You choose your topics, then record a 4 to 5 minute informative talk, a 5 to 6 minute persuasive talk, a five-question mock interview and a role-played meeting that you lead. You review your recordings with the rubric and a feedback partner, repeat your very first self-introduction from Unit 1 to hear how far you have come, and make a plan to keep your skills growing.",
  goals:[
    "Use a six-part speaking rubric with clear levels to judge any talk, including your own",
    "Choose and narrow topics that suit your listeners, the time and your purpose",
    "Plan, rehearse and record a 4 to 5 minute informative talk and a 5 to 6 minute persuasive talk",
    "Answer five interview questions in a recorded mock interview",
    "Open, guide and close a role-played meeting as its chair",
    "Review your recordings with evidence, and turn feedback into one clear next step",
    "Compare your speaking now with your first recording in Unit 1, and plan regular practice that keeps your skills growing"
  ],
  read:[
    {book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.4 “Guidelines for Preparing an Informative Speech”", note:"Planning a clear informative talk, from topic to delivery."},
    {book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.5 “Constructing a Persuasive Speech”", note:"Building a persuasive talk step by step."}
  ],
  checkpoint:["a1u14-q02","a1u14-q05","a1u14-q09","a1u14-q16","a1u14-q23","a1u14-q30","a1u14-q37","a1u14-q44","a1u14-q47","a1u14-q51","a1u14-q58","a1u14-q61"],
  lessons:[
  /* ===================== LESSON 1 · The rubric ===================== */
  {id:"a1u14-l1", title:"A speaking rubric for everything you say", minutes:60,
   hook:{q:"In 2012, Lisa Schreiber and two colleagues published a rubric for judging public speeches in the journal Communication Education. It has 11 items. How many levels does each item have?", options:["Two: pass or fail","Three","Five","Ten"], answer:2,
     reveal:"**Five,** from 0 (“deficient”) to 4 (“advanced”). Teachers use rubrics like this so that two people who hear the same talk give it about the same score. A rubric for your own practice can be simpler. This lesson builds one with six parts and three levels, drawn from the whole track. You will use it for every recording in this unit."},
   goals:[
     "Record a short talk to compare with at the end of the unit",
     "Name the six parts of the speaking rubric and what each one checks",
     "Tell the three levels apart by what you can hear or see",
     "Score a short talk with evidence, one part at a time"
   ],
   learn:[
    {h:"Your starting recording", body:[
      {lead:"This is the last unit of the track. You will record four longer pieces, review them, and compare your speaking now with your very first recording."},
      "Before you learn anything new, record one short talk the way you would give it today. You will do the same task in lesson 9 and compare the two takes. Read the card, then record once, without practicing first.",
      {lab:"speak", task:"a1u14-l1-s0", t:"Starting recording: recommend one thing", prompt:"Recommend one thing to a group of new classmates or colleagues, in about 90 seconds. Say what it is and who it helps. Give two reasons, each with an example. End with one thing they could do this week. Do it once, without practicing first.", seconds:90, textLabel:"Your card", text:"**Your listeners:** a group of new classmates or colleagues. You are meeting them for the second time.\n\n**Choose one thing to recommend:** a habit, a place, a book, a podcast, an app or a tool. If nothing comes to mind, recommend a short walk at lunchtime.\n\n**Your talk (about 90 seconds):** what it is and who it helps · reason 1 with an example · reason 2 with an example · one thing they could do this week · a clear last line.", rubric:["Within 15 seconds, listeners knew what I recommend and who it helps","I gave two reasons, each with an example, and a signpost for each","On playback, every word was clear and my pace was steady","I spoke to the listeners, using “you” and something from their world","I ended with one thing to do this week and a clear last line","The talk took about 90 seconds (75 to 105)"]},
      "Play your take once and check off only the points you can clearly hear. Then leave it: you will need it in lesson 9."
    ]},
    {h:"From a checklist to a rubric", body:[
      "Every unit in this track gave you a [[speaking-rubric|rubric]]: a short checklist for one task. A checklist says yes or no. Did I preview my points? Did I end with a clear line?",
      "A full rubric does more. It names the parts of good speaking, and for each part it describes what you hear at different levels. Each part is a [[rubric-criterion|criterion]]. The short text for each level is a [[rubric-descriptor|descriptor]].",
      {table:[["Kind","What it gives you","Good for"],["Checklist","Yes or no for each point","One short task"],["Holistic rubric","One overall score for the whole talk","A quick judgment"],["Analytic rubric","A level for each part","Finding what to practice next"]]},
      "This unit uses an [[analytic-rubric|analytic rubric]]. A [[holistic-rubric|holistic rubric]] might tell you a talk was “good”. An analytic rubric tells you which part was strong and which part needs work."
    ]},
    {h:"Six parts, three levels", body:[
      "The rubric has six parts. Together they cover the whole track.",
      {fig:'<svg viewBox="0 0 340 292"><rect class="d-panel" x="4" y="4" width="332" height="284" rx="12" stroke-width="2"/><text x="16" y="30">Part</text><text x="232" y="30" text-anchor="middle">1</text><text x="272" y="30" text-anchor="middle">2</text><text x="312" y="30" text-anchor="middle">3</text><rect class="d-soft" x="14" y="42" width="312" height="36" rx="8" stroke-width="2"/><text x="24" y="65">Content and purpose</text><rect class="d-gold" x="14" y="82" width="312" height="36" rx="8" stroke-width="2"/><text x="24" y="105">Organization</text><rect class="d-sage" x="14" y="122" width="312" height="36" rx="8" stroke-width="2"/><text x="24" y="145">Voice and clarity</text><rect class="d-rose" x="14" y="162" width="312" height="36" rx="8" stroke-width="2"/><text x="24" y="185">Body and presence</text><rect class="d-lup" x="14" y="202" width="312" height="36" rx="8" stroke-width="2"/><text x="24" y="225">Connection</text><rect class="d-soft" x="14" y="242" width="312" height="36" rx="8" stroke-width="2"/><text x="24" y="265">Language</text><g class="d-ink" fill="none" stroke-width="2"><circle cx="232" cy="60" r="9"/><circle cx="272" cy="60" r="9"/><circle cx="312" cy="60" r="9"/><circle cx="232" cy="100" r="9"/><circle cx="272" cy="100" r="9"/><circle cx="312" cy="100" r="9"/><circle cx="232" cy="140" r="9"/><circle cx="272" cy="140" r="9"/><circle cx="312" cy="140" r="9"/><circle cx="232" cy="180" r="9"/><circle cx="272" cy="180" r="9"/><circle cx="312" cy="180" r="9"/><circle cx="232" cy="220" r="9"/><circle cx="272" cy="220" r="9"/><circle cx="312" cy="220" r="9"/><circle cx="232" cy="260" r="9"/><circle cx="272" cy="260" r="9"/><circle cx="312" cy="260" r="9"/></g></svg>', alt:"A score sheet with six rows: content and purpose, organization, voice and clarity, body and presence, connection, and language. Each row has three circles for levels 1, 2 and 3.", cap:"The score sheet: one level for each part."},
      "Each part has three levels:",
      {list:["**3, Strong:** you can hear or see every sign of this part, through the whole talk.","**2, Developing:** some signs are there, but they come late, or they disappear in places.","**1, Not yet:** the signs are mostly missing, and a listener notices."]},
      {tip:"Three levels are enough for your own practice. With more levels, it gets hard to tell them apart on a recording."}
    ]},
    {h:"Part 1: content and purpose", body:[
      "Does the talk have a clear purpose and something worth hearing? This part draws on Unit 1 (purpose), Unit 8 (the [[specific-purpose|specific purpose]] and the [[central-idea|central idea]]), Unit 9 (examples) and Unit 10 (evidence).",
      {table:[["Level","What you can hear"],["3 Strong","The purpose and main idea are clear in the first 30 seconds. Every main point has an example, a fact or a short story. Claims that need a source have one. Nothing is off topic."],["2 Developing","A listener can find the main idea, but it comes late or stays vague. Some points have no support, or one part wanders."],["1 Not yet","After one listen, a listener can’t say the main idea in one sentence. Most points are claims with no support."]]},
      {key:"Quick test: after one listen, say the main idea in one sentence. Then count the main points that have an example, a fact or a story."}
    ]},
    {h:"Part 2: organization", body:[
      "Can a listener follow the order? This part draws on Unit 8: openings, the [[preview-statement|preview]], patterns, [[connective|signposts]] and closings.",
      {table:[["Level","What you can hear"],["3 Strong","There is an opening that gets attention, a preview, two or three main points in a clear pattern, a signpost at each move, and a closing that sums up and ends with a clear last line."],["2 Developing","There is an opening and there are points, but the preview or some signposts are missing. The end stops suddenly or repeats itself."],["1 Not yet","There is no clear order, and the points are mixed together. The talk ends by trailing off (“So… yeah”)."]]},
      {key:"Quick test: from the recording, write down the main points in order. If you can’t, the organization isn’t clear yet."}
    ]},
    {h:"Your turn 1: score a short talk", body:[
      {h:"Your turn 1"},
      "Tomasz recorded the starting task from this lesson. Read his transcript. In your notes, give him a level for **content and purpose** and for **organization**. For each level, copy one short quote as evidence.",
      {ex:"“Um, okay. So last year I was tired all the time, and I didn’t know why. My sister said maybe it was the bus, because the bus takes forty minutes and it’s always full. And so I started cycling, but not on the main road, on the river path. It’s really nice. There are ducks. And also it’s cheaper, I think. I don’t know exactly how much. And my sister does it too now. The weather is a problem sometimes, but you get used to it. So yeah, the river path. I think you should try it, if you live near it. So… yeah.”", label:"Tomasz’s talk (about 50 seconds)"},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {list:["**Content and purpose: 2, Developing.** The main idea is there, but it only comes at the end: “I think you should try it.” There is some support: “the bus takes forty minutes and it’s always full.” Other points stay vague: “it’s cheaper, I think. I don’t know exactly how much.”","**Organization: 1, Not yet.** There is no preview and no signpost for each reason. The talk follows the order of his memories, not an order for the listener. It ends by trailing off: “So… yeah.”"]},
      "If you gave content a 1, that is close. The test is the quote: a listener can find the main idea, but only at the end. That is the sign of level 2."
    ]},
    {h:"Part 3: voice and clarity", body:[
      "Can listeners hear and understand every word? This part draws on Units 3 and 4: [[speaking-rate|pace]], pauses, emphasis, [[vocal-variety|vocal variety]] and clear speech.",
      {table:[["Level","What you can hear"],["3 Strong","Every word is clear on playback. The pace is steady and suits the listeners. There are pauses before key points. Key words are stressed. The voice stays strong to the end of each sentence."],["2 Developing","Speech is mostly clear, but the speaker rushes or trails off in places. Some [[filled-pause|fillers]] fall inside key facts. Some stretches sound flat."],["1 Not yet","Words are lost. The pace is far too fast or too slow. Fillers come in most sentences, or the voice stays on one note."]]},
      "The Speaking Lab shows your words per minute and possible fillers. Use them as clues, then listen to check.",
      {warn:"An accent is not a fault. This part scores clarity: can a listener understand you? Unit 4 showed that a speaker with a strong accent can be very clear."}
    ]},
    {h:"Part 4: body and presence", body:[
      "Does the body help the message? This part draws on Unit 5: eye contact, gestures, posture and being on camera.",
      {table:[["Level","What you can see"],["3 Strong","The speaker looks at listeners, or at the lens, for most of each thought. Gestures match the words, then rest. The stance is steady, and any movement has a purpose. The face fits the message."],["2 Developing","The speaker looks down at notes often. There are some nervous movements, such as swaying or touching the face, or gestures that never rest."],["1 Not yet","The speaker reads from notes almost all the time, or movements pull attention away from the words."]]},
      {key:"Quick test: watch a video of your talk once with the sound off. What does your body say?"},
      "The Speaking Lab records sound only. To score this part, also film one take with your phone’s camera app, and watch it with the sound off. For an audio-only take, leave this part out. Don’t guess. Remember from Unit 5 that customs for eye contact differ. Score what helps these listeners, not one “correct” style."
    ]},
    {h:"Part 5: connection with the audience", body:[
      "Is the talk for these listeners, or could it be for anyone? This part draws on Unit 1 (audience), Unit 9 (what listeners need) and Unit 10 (where listeners stand).",
      {table:[["Level","What you can hear"],["3 Strong","The speaker says why the topic matters to these listeners. Examples come from their world. The speaker checks understanding or invites questions, and answers any questions calmly."],["2 Developing","The talk is about the topic, but it seldom speaks to these listeners. There are one or two links to them, but no check."],["1 Not yet","The talk would be the same for any audience. Listeners get no reason to care."]]},
      {key:"Quick test: find the sentence that tells listeners why this matters to them. Is it in the first minute?"}
    ]},
    {h:"Part 6: language", body:[
      "Are the words easy to follow by ear, and right for the setting? This part draws on Unit 1 (register and ethics), Unit 8 ([[oral-style|writing for the ear]]), Unit 9 ([[jargon]]) and Unit 10 (rhetorical devices).",
      {table:[["Level","What you can hear"],["3 Strong","Sentences are short and sound spoken. Every special term is explained. The level of formality fits the setting. There are a few vivid words or one well-placed device. The words are fair and respectful."],["2 Developing","There are some long, written-style sentences or unexplained terms. The formality slips in places."],["1 Not yet","Listeners lose the thread because of long sentences, unexplained terms or the wrong register."]]},
      "Grammar counts here only when a mistake blocks the meaning. “She go to work at seven” is clear. Don’t lower the level for it."
    ]},
    {h:"Your turn 2: make vague lines checkable", body:[
      {h:"Your turn 2"},
      "People often give feedback with words like these. You can’t hear or count any of them. In your notes, rewrite each one as something a listener could check on a recording, and name the rubric part it belongs to.",
      {ol:["“Good energy.”","“Be more confident.”","“Engaging.”","“Nice language.”","“Well organized.”"]},
      "Model rewrites are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (model rewrites; yours will be different):",
      {ol:["“Your voice went up and down on the key words, and you never trailed off.” (Voice and clarity)","“You looked up at the end of each sentence, and you paused before your main point instead of saying ‘um’.” (Body and presence; voice and clarity)","“You asked us a question in the first minute, and your examples came from our office.” (Connection)","“You used short sentences, and you explained ‘tool library’ the first time you used it.” (Language)","“You previewed two points, and said ‘first’ and ‘second’ before each one.” (Organization)"]},
      "Check that each of your rewrites names something you could point to at a time in the recording."
    ]},
    {h:"Using the rubric well", body:[
      {list:["**Evidence first, then the level.** Write what you heard, with the time if you can (“no preview; points start at 0:20”). Then choose the level that matches.","**One or two parts per listen.** Unit 1 showed the “three listens” method. Nobody can listen for six things at once.","**Read the profile, not the total.** Two talks can both score 12 out of 18. One may be strong everywhere except voice. The other may be weak in content. They need different practice.","**Be fair to yourself.** Score the recording, not what you meant to do, and not how you felt while speaking."]},
      {tip:"Use the same rubric for every recording in this unit. Then the scores can be compared."}
    ]},
    {h:"Which parts matter most for each task", body:[
      "All six parts count in every task, but some carry more weight in one task than another.",
      {table:[["Task","Parts to watch most"],["Informative talk (lesson 3)","Content, organization, connection"],["Persuasive talk (lesson 4)","Content (evidence), connection, language (fair words)"],["Mock interview (lesson 5)","Content (examples), organization, voice"],["Leading a meeting (lesson 6)","Connection, organization"],["Self-introduction (lesson 8)","Organization, voice, connection"]]}
    ]},
    {h:"Your turn 3: explain one part", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u14-l1-s1", t:"Your turn 3: the part I want to improve", prompt:"In about 60 seconds, explain to a friend the rubric part you most want to improve. Name the part. Say what “Strong” sounds like, with one sign a listener can hear. Give one piece of evidence from your starting recording. Say one step you will take, and end with a clear last line.", seconds:60, textLabel:"Your card", text:"**Your listener:** a friend who has never seen the rubric.\n\n**The six parts:** content and purpose · organization · voice and clarity · body and presence · connection with the audience · language.\n\n**Your explanation (about 60 seconds):** the part I want to improve · what “Strong” sounds like, with one sign you can hear · evidence from my starting recording · one step I will take · a clear last line.", rubric:["I named one part of the rubric","I described “Strong” with one sign a listener can hear","I gave one piece of evidence from my starting recording","I said one step I will take","I ended with a clear last line, not a trailing “so…”","It took about 60 seconds"], model:"The part I most want to improve is organization. When it’s strong, you hear a preview and a signpost before each point."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“The part I most want to improve is organization. When it’s strong, you hear a preview at the start, like ‘I have two reasons’, and then a signpost before each point: ‘first’, ‘second’. In my starting recording, I gave two reasons, but I never said how many. The second reason started with ‘and also’, so it sounded like an extra thought, not a main point. My last line was ‘So… yeah’, which is another sign that the shape wasn’t clear, even to me. So this week, before every recording, I’ll write the preview sentence at the top of my card and say it out loud first. Then I’ll write one word for each signpost. If you hear me say ‘I have two reasons’ in my next talk, you’ll know it’s working.”", label:"Model answer (about 60 seconds)"},
      "Your answer will be different. Check that your evidence is something you could point to in the recording, not a feeling."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Giving a level without evidence","Write what you heard first, then choose the level"],["Listening for all six parts at once","One or two parts per listen"],["Adding up the score and stopping there","Read the profile: which part is lowest?"],["Scoring an accent as a fault","Score clarity: was every word understood?"],["Guessing body and presence from audio","Leave it out, or record a video"]]}
    ]},
    {h:"Key words", body:[
      {terms:["analytic-rubric","holistic-rubric","rubric-criterion","rubric-descriptor","speaking-rubric"]}
    ]}
   ],
   try:[
    {id:"a1u14-l1-x1", after:1, type:"mcq", q:"What does an analytic rubric give you that a holistic rubric does not?", options:[
      {t:"A separate level for each part of speaking", ok:true, why:"It lets you see which part is strong and which needs work."},
      {t:"One overall score that is quick to give", why:"That is what a holistic rubric gives."},
      {t:"A yes or no for each point", why:"That is a checklist."},
      {t:"A score from a teacher instead of from yourself", why:"Anyone can use either kind of rubric."}]},
    {id:"a1u14-l1-x2", after:3, type:"sort", q:"Sort each note about a talk into level 3 (Strong) or level 1 (Not yet) for content and purpose.", buckets:["3 Strong","1 Not yet"], items:[
      {t:"“I could say the main idea after 20 seconds.”", b:0, why:"The purpose is clear early."},
      {t:"“Each of her two points had a real example.”", b:0, why:"Every main point has support."},
      {t:"“After the talk, I still didn’t know what he wanted us to think.”", b:1, why:"A listener can’t say the main idea."},
      {t:"“Most of it was opinions with nothing to back them up.”", b:1, why:"These are claims with no support."},
      {t:"“She gave the source for the one number she used.”", b:0, why:"A claim that needs a source has one."}]},
    {id:"a1u14-l1-x3", after:10, type:"match", q:"Match each thing you notice in a recording with the rubric part it belongs to.", pairs:[
      ["“I have two reasons” at the start","Organization","It is a preview."],
      ["A word you can’t understand on playback","Voice and clarity","Clarity is part 3."],
      ["Reading from notes for most of the talk","Body and presence","Eye contact is part 4."],
      ["An abbreviation nobody explains","Language","Unexplained terms are part 6."],
      ["“This matters to you because…”","Connection","It gives these listeners a reason to care."],
      ["A claim with no example","Content and purpose","Support is part 1."]]},
    {id:"a1u14-l1-x4", after:8, type:"mcq", q:"Valentina reviews an audio-only recording of her talk. What should she do with body and presence?", options:[
      {t:"Give it a 2, because it is the middle level", why:"A guess isn’t evidence."},
      {t:"Leave it out for this take", ok:true, why:"She can’t see her body in an audio recording. Next time, she can record a video."},
      {t:"Give it the same level as voice and clarity", why:"The two parts are separate."},
      {t:"Give it a 1, because nobody could see her", why:"The lack of a video isn’t her fault, and it tells nothing about her body."}]},
    {id:"a1u14-l1-x5", after:10, type:"mcq", q:"Which of these should lower a speaker’s level for language?", options:[
      {t:"A strong regional accent that some listeners notice at first", why:"Accent isn’t scored. Clarity is part 3, and an accent can be very clear."},
      {t:"“He don’t like it,” in a sentence everyone understood", why:"Grammar counts only when it blocks the meaning."},
      {t:"A 40-word written sentence that listeners lose track of", ok:true, why:"Long, written-style sentences are hard to follow by ear."},
      {t:"Short, plain sentences", why:"These are a sign of level 3."}]},
    {id:"a1u14-l1-x6", after:12, type:"spot", q:"Tap the parts of this feedback that a listener could check on the recording.", ask:"checkable", parts:[
      {t:"“Great talk!", flag:false, why:"It is friendly, but there is nothing to check."},
      " ",{t:"You previewed three points at 0:15.", flag:true, why:"It is a clear sign, with a time."},
      " ",{t:"You seemed confident.", flag:false, why:"It is a feeling, not something you can point to."},
      " ",{t:"You said ‘um’ before both numbers.", flag:true, why:"You can hear and count it."},
      " ",{t:"Really engaging style.”", flag:false, why:"It is vague. Engaging in what way?"}]},
    {id:"a1u14-l1-x7", after:13, type:"mcq", q:"Anil and Beatriz both score 12 out of 18. Anil has a 1 for voice and 3s or 2s elsewhere. Beatriz has a 1 for content and 3s or 2s elsewhere. What does this tell you?", options:[
      {t:"They are at the same level, so they should practice the same things", why:"The total hides the profile."},
      {t:"They need different practice: Anil on voice, Beatriz on content", ok:true, why:"The analytic rubric shows where each one is weakest."},
      {t:"The rubric is not working, because the totals are the same", why:"The rubric is working: the profiles differ."},
      {t:"Beatriz is the better speaker, because content matters most", why:"The lesson doesn’t rank the parts this way."}]},
    {id:"a1u14-l1-x8", after:14, type:"mcq", q:"According to the lesson, which parts should you watch most in a mock interview?", options:[
      {t:"Body and presence and language", why:"They count, but the lesson names other parts first."},
      {t:"Connection and organization", why:"These are the main parts for leading a meeting."},
      {t:"Content (examples), organization and voice", ok:true, why:"Interview answers need real examples, a clear shape and a clear voice."},
      {t:"Only content, because an interviewer listens for facts and nothing else", why:"All six parts count; some carry more weight."}]}
   ],
   apply:{intro:"Use the rubric on one talk you hear this week: a colleague’s update, a lecture, a video or a podcast. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Score one talk you hear", how:[
       "Choose one talk of two minutes or more.",
       "Listen once as a listener. Afterward, say its main idea in one sentence.",
       "Listen again for two parts of the rubric. Write one piece of evidence for each.",
       "Choose a level for each part.",
       "Write one thing the speaker did that you would like to copy. Don’t write names or private details."],
      write:"The talk (short label)… Its main idea… Part and evidence… Part and evidence… Levels… One thing to copy…"}],
    proof:"Levels for two parts of one real talk, each with a piece of evidence."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.4 “Practicing Your Delivery” (“Practice Your Speech by Recording Yourself”)", note:"Why recording yourself helps, and what to watch for."}]
  },
  /* ===================== LESSON 2 · Choosing topics ===================== */
  {id:"a1u14-l2", title:"Choosing your topics", minutes:55,
   hook:{q:"You have 4 to 5 minutes to inform a group of adults in an evening class. Which topic is most likely to become a clear talk?", options:["The history of the internet","How to plan a week of meals so less food goes in the trash","Everything about healthy eating","My life story"], answer:1,
     reveal:"**The meal plan.** It is narrow enough for two or three main points, it is useful to the listeners, and the speaker can explain it from experience. The other three are too big for five minutes. Speakers often choose a topic that is too wide and then rush. This lesson helps you choose topics for the talks in this unit, and narrow them until they fit."},
   goals:[
     "Know the pieces of your speaking portfolio and their lengths",
     "Find topics where what you know, what you care about and what your listeners need overlap",
     "Narrow a broad topic until it fits the time",
     "Write a purpose and a central idea for an informative and a persuasive talk"
   ],
   learn:[
    {h:"Your speaking portfolio", body:[
      {lead:"A [[speaking-portfolio|speaking portfolio]] is a set of your recordings and notes that shows how your speaking has changed over time."},
      "In this unit you add four longer pieces, and you repeat two earlier tasks:",
      {list:["**Informative talk** (lesson 3): 4 to 5 minutes","**Persuasive talk** (lesson 4): 5 to 6 minutes","**Mock interview** (lesson 5): five answers, about 5 minutes in all","**Leading a meeting** (lesson 6): an opening and a role-play, about 3 minutes","**Your Unit 1 self-introduction, again** (lesson 8): about 2 minutes","**Starting and final recordings** (lessons 1 and 9): about 90 seconds each"]},
      "The Speaking Lab keeps your takes in this browser, on this device. For each piece, mark your best take with the star (“Keep as best”). Keep your notes and scores in your own notebook or notes app."
    ]},
    {h:"Three questions for finding a topic", body:[
      "Good topics usually come from the place where three things overlap. Ask yourself three questions, and write three answers to each:",
      {list:["**What do I know?** It might come from work, study, a hobby, a place you have lived or a problem you have solved.","**What do I care about?** This is something you would happily talk about for a long time.","**What do my listeners need?** This is something useful, interesting or important to them. Unit 8 called this [[audience-analysis|audience analysis]]."]},
      "The three lists together are your [[topic-inventory|topic inventory]]. Look for an item that appears in two or three lists. A topic you know and care about is easier to explain, and your voice sounds more alive. A topic your listeners need keeps them listening.",
      {fig:'<svg viewBox="0 0 340 250"><circle class="d-soft" cx="125" cy="95" r="78" stroke-width="2"/><circle class="d-gold" cx="215" cy="95" r="78" stroke-width="2"/><circle class="d-sage" cx="170" cy="165" r="78" stroke-width="2"/><text x="100" y="70" text-anchor="middle">What I</text><text x="100" y="86" text-anchor="middle">know</text><text x="240" y="70" text-anchor="middle">What I</text><text x="240" y="86" text-anchor="middle">care about</text><text x="170" y="212" text-anchor="middle">What listeners</text><text x="170" y="228" text-anchor="middle">need</text><text x="170" y="124" text-anchor="middle">Best</text><text x="170" y="140" text-anchor="middle">topics</text></svg>', alt:"Three overlapping circles labeled what I know, what I care about, and what listeners need. The best topics are where all three overlap.", cap:"Look for topics where the three lists overlap."}
    ]},
    {h:"Worked example: Inés’s topic inventory", body:[
      "Inés is a bus mechanic who coaches a youth basketball team and cooks for a big family. Her listeners are adults in an evening class.",
      {table:[["Question","Inés’s answers"],["What I know","How buses are checked for safety · coaching 12-year-olds · cooking for ten people on a budget"],["What I care about","Sport for teenagers · wasting less food · good public transport"],["What listeners need","Saving money on food · staying calm with teenagers · getting around without a car"]]},
      "Two items appear in all three lists in some form: **food on a budget** and **teenagers and sport**. Inés chooses food for her informative talk, because she can explain it step by step. She chooses teenagers and sport for her persuasive talk, because she wants something to change."
    ]},
    {h:"Your turn 1: your topic inventory", body:[
      {h:"Your turn 1"},
      "In your notes, write down the listeners you will speak to in this unit. They can be real (your team, a class, a club) or imagined. Then answer the three questions with three items each. Circle any item that appears in two or three lists.",
      "Checks are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Checks for Your turn 1.** Your inventory is ready when:",
      {list:["you have named your listeners, so the third list has someone to be about;","each list has at least three items;","at least two items overlap, one for each talk."]},
      {ex:"Listeners: my team at a small accounting office.\nKnow: tax deadlines · running · learning Portuguese\nCare: less stress at work · running · travel on a small budget\nNeed: fewer mistakes before deadlines · ways to stay healthy at a desk · cheap vacation ideas\nOverlap: stress before deadlines (informative) · a team walk at lunch (persuasive)", label:"Another model inventory"}
    ]},
    {h:"Narrowing to fit the time", body:[
      "A topic from your inventory is usually too broad at first. Unit 8 showed [[topic-narrowing|narrowing]]: step down from a broad area to one part you can cover well.",
      {ex:"Food → food waste → food waste at home → how to plan a week of meals so less food goes in the trash", label:"Inés narrows her topic"},
      "Stop when the topic passes this test: **can I cover it well, with two or three main points and an example for each, in the time I have?** For Inés, the three points are: plan from what is already in the fridge, cook once and eat twice, and store and label leftovers.",
      {tip:"A narrow topic is not a small topic. A clear, useful talk about one thing helps listeners more than a rushed talk about everything."}
    ]},
    {h:"Informative or persuasive?", body:[
      "Each talk needs a different kind of purpose. Unit 8 showed the [[general-purpose|general purpose]], the [[specific-purpose|specific purpose]] and the [[central-idea|central idea]].",
      {table:[["","Informative talk","Persuasive talk"],["Goal","Listeners understand something or can do it","Listeners believe or do something"],["Specific purpose","To inform my class how to plan a week of meals so less food is wasted","To persuade the community center board to open the gym for teenagers on Friday evenings"],["Central idea","Three habits cut food waste: plan from the fridge, cook once and eat twice, and label leftovers","A free Friday gym night gives teenagers a safe place to go, costs little, and other centers already do it"]]},
      "A persuasive topic needs two things. Reasonable people could disagree with it. And your listeners can do something about it. Unit 10 called this kind of claim a [[claim-of-policy|claim of policy]]: something should be done."
    ]},
    {h:"Topics to avoid, or to handle with care", body:[
      {list:["**Too big:** “climate”, “technology”, “my country”. Narrow them.","**Too private:** your health, money or family problems, unless you are happy for everyone to know. You can always use an invented example.","**Not your story to tell:** a colleague’s illness, a friend’s divorce. Ask first, or change the details.","**Too technical for these listeners:** if you need ten new terms, choose a narrower part.","**Too divisive for the setting:** some topics can split a team or a class. In a practice talk, choose a topic where you can treat the other side fairly, and check whether the setting suits it.","**Facts you can’t check:** if you can’t find a source, choose another point."]}
    ]},
    {h:"Your turn 2: narrow and aim", body:[
      {h:"Your turn 2"},
      "Here are three broad topics. Choose **two**. For each one, narrow it in three or four steps. Then write a specific purpose: make one informative and one persuasive.",
      {ol:["Sleep","Money","Technology at work"]},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (models; yours will be different):",
      {list:["**Sleep → sleep and shift work → sleep after a night shift → a daytime sleep routine for night workers.** Informative: “To inform new night-shift staff how to set up a daytime sleep routine.”","**Money → saving → saving on a small income → reading your pay stub.** Informative: “To inform first-year employees how to read the main lines on a pay stub.”","**Technology at work → messages → messages after work hours → a team rule for evening messages.** Persuasive: “To persuade my team to agree that nobody expects replies to work messages after 7 p.m.”"]},
      "Check your persuasive purpose: could a reasonable person disagree, and can your listeners act on it?"
    ]},
    {h:"Choosing your interview and your meeting", body:[
      "Lessons 5 and 6 come with their own cards: an invented job and an invented meeting. You can use them as they are.",
      "If you have a real interview or a real meeting coming up, you can use it instead. Change names and private details, and keep your notes in your own notebook or notes app, not in any website."
    ]},
    {h:"A six-question topic test", body:[
      "Before you start planning, check each topic:",
      {ol:["Can I say the purpose in one sentence?","Can I name two or three main points?","Do I have an example, a fact or a story for each point?","Why would these listeners care? Can I say it in one sentence?","Will it fit the time without rushing?","Am I comfortable with everyone hearing it?"]},
      {key:"If a topic fails a question, narrow it, change the listeners, or choose another item from your inventory."}
    ]},
    {h:"Your turn 3: pitch your two topics", body:[
      {h:"Your turn 3"},
      {lab:"speak", task:"a1u14-l2-s1", t:"Your turn 3: pitch your two topics", prompt:"In about 60 seconds, tell a friend about the two talks you plan for this unit. Name your listeners. Give your informative topic and its purpose. Give your persuasive claim and the action you want. Say why these listeners will care, and end with a clear last line.", seconds:60, textLabel:"Your card", text:"**Your listener:** a friend who will hear both talks later.\n\n**Your pitch (about 60 seconds):** my listeners · informative topic and purpose · persuasive claim and the action I want · why these listeners will care · a clear last line.\n\n**If you don’t have topics yet,** use Inés’s: informative, how to plan a week of meals so less food goes in the trash; persuasive, a free Friday gym night for teenagers at the community center.", rubric:["I named my listeners","I gave my informative topic and its purpose","I gave my persuasive claim and the action I want","I said why these listeners will care","I ended with a clear last line","It took about 60 seconds"], model:"My listeners are the adults in my evening class. Most of them work, and many cook for a family."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“My listeners are the adults in my evening class. Most of them work, and many cook for a family. My first talk is informative. I want them to know how to plan a week of meals so less food goes in the trash. I’ll show three habits: plan from what’s already in the fridge, cook once and eat twice, and label your leftovers. My second talk is persuasive. I think our community center should open the gym for teenagers on Friday evenings, and I want the class to sign our request to the board. Why will they care? The first talk saves them money every week. And many of them have teenagers who have nowhere to go on a Friday night. So that’s my plan: one talk for their kitchens, and one for their kids.”", label:"Model answer, by Inés (about 60 seconds)"},
      "Your pitch will be different. Check that a friend could repeat your two purposes after one listen."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing a topic only because it sounds impressive","Choose what you know, care about and listeners need"],["Keeping the topic broad","Narrow until two or three points fit the time"],["A persuasive “topic” that nobody disagrees with","A claim reasonable people could disagree with"],["No action for listeners","Say what you want them to do"],["Sharing private stories you may regret","Use an invented example or change the details"]]}
    ]},
    {h:"Key words", body:[
      {terms:["speaking-portfolio","topic-inventory","topic-narrowing","specific-purpose","central-idea"]}
    ]}
   ],
   try:[
    {id:"a1u14-l2-x1", after:1, type:"mcq", q:"What three questions make a topic inventory?", options:[
      {t:"What do I know, what do I care about, and what do my listeners need?", ok:true, why:"Good topics are where the three overlap."},
      {t:"What is popular right now, what is new in the news, and what can I keep short?", why:"Popularity doesn’t make a talk clear or useful."},
      {t:"What did others choose, what did my teacher like, and what is easy?", why:"The inventory starts with you and your listeners."},
      {t:"What do I want to learn, what do I fear, and what do I dislike?", why:"These are not the lesson’s three questions."}]},
    {id:"a1u14-l2-x2", after:5, type:"order", q:"Put these steps in order, from the broadest topic to the narrowest.", items:[
      {t:"Work", why:"This is the broad area."},
      {t:"Meetings at work", why:"This is one part of work."},
      {t:"Short daily team meetings", why:"This is one kind of meeting."},
      {t:"How to give a 30-second update at a daily team meeting", why:"This is narrow enough for two or three points."}]},
    {id:"a1u14-l2-x3", after:6, type:"sort", q:"Sort these specific purposes into informative and persuasive.", buckets:["Informative","Persuasive"], items:[
      {t:"To inform new volunteers how the food sorting line works", b:0, why:"Listeners understand a process."},
      {t:"To persuade my neighbors to join the street cleanup on Saturday", b:1, why:"Listeners are asked to act."},
      {t:"To explain to my class how a credit score is calculated", b:0, why:"The goal is understanding, not action."},
      {t:"To convince the club to move meetings to Thursday", b:1, why:"It is a claim of policy."},
      {t:"To show new staff how to file an expense claim", b:0, why:"It is a how-to talk."}]},
    {id:"a1u14-l2-x4", after:6, type:"mcq", q:"Which is the best claim for a 5 to 6 minute persuasive talk to a residents’ group?", options:[
      {t:"“Clean streets are nice.”", why:"Nobody disagrees, and there is no action."},
      {t:"“Our building should set up a shared shelf for unwanted books and toys.”", ok:true, why:"Reasonable people could disagree, and the group can act on it."},
      {t:"“Everything about recycling around the world, and why it matters for all of us.”", why:"It is too big, and not a clear claim."},
      {t:"“I moved here in 2019.”", why:"It is a fact about the speaker, not a claim."}]},
    {id:"a1u14-l2-x5", after:7, type:"mcq", q:"Jun wants to give an informative talk about his coworker’s rare illness, using her name. What should he do?", options:[
      {t:"Go ahead: it is an interesting topic", why:"It isn’t his story to tell."},
      {t:"Ask her first, or change the details", ok:true, why:"Other people’s private stories need their agreement."},
      {t:"Use her name, but only give the talk to his closest colleagues, who know her well", why:"Stories travel, and it is still her private information."},
      {t:"Talk about it, but say that it might not be true", why:"That doesn’t solve the privacy problem."}]},
    {id:"a1u14-l2-x6", after:10, type:"mcq", q:"Kamala has a real job interview next month. How can she use it for lesson 5?", options:[
      {t:"Type the company name, the interviewer’s name and her own details into the lesson’s notes box", why:"Never enter personal data into a website for practice."},
      {t:"Use the real job with names changed, and keep her notes private", ok:true, why:"It gives real practice and keeps her details private."},
      {t:"She can’t: she must use the invented job, even though a real job is coming", why:"The lesson allows a real job."},
      {t:"Skip the lesson until after the real interview", why:"The practice is most useful before it."}]},
    {id:"a1u14-l2-x7", after:11, type:"mcq", q:"Tariq’s topic is “Why sleep matters.” He can’t name his main points, and he would need about 20 minutes. Which of these tests does it clearly fail?", options:[
      {t:"Will it fit the time without rushing?", ok:true, why:"Twenty minutes for a five-minute slot means it is too broad. Narrowing will also give him points to name."},
      {t:"Am I comfortable with everyone hearing it?", why:"Sleep is not a private topic here."},
      {t:"Can I say the purpose in one sentence?", why:"He has a general idea; the problem is the size."},
      {t:"Why would these listeners care?", why:"Sleep matters to most listeners."}]}
   ],
   apply:{intro:"Test one topic on a real person this week. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"A quick topic test", how:[
       "Choose one of your two topics.",
       "Tell a friend, a family member or a colleague the purpose in one sentence.",
       "Ask: “Would you want to hear five minutes on this? What would you want to know?”",
       "Write down their questions. They may become your main points.",
       "If they look lost or bored, narrow the topic or change it."],
      write:"My topic… My purpose sentence… What they wanted to know… What I will change…"}],
    proof:"One topic tested on a real listener, with their questions written down."},
   read:[{book:"eps", where:"Chapter 4 “Developing Topics for Your Speech”, Section 4.1 “Getting Started with Your Topic and Purpose”", note:"How to find, narrow and focus a topic."}]
  },
  /* ===================== LESSON 3 · Informative talk (4–5 min) ===================== */
  {id:"a1u14-l3", title:"Your informative talk (4 to 5 minutes)", minutes:80,
   hook:{q:"Unit 3 gave a typical pace for talks of about 125 to 150 words per minute. About how many words fill a talk of four and a half minutes?", options:["About 300","About 600","About 1,200","About 2,000"], answer:1,
     reveal:"**About 600** (4.5 × 130 is about 585). That is less than most people expect: about two pages of a short story. If you write 1,200 words of notes, you will rush or run out of time. In this lesson you plan a 4 to 5 minute informative talk on one card, rehearse it, and record it."},
   goals:[
     "Plan an informative talk with a time budget",
     "Fill a planning card with an opening, two or three points with support, a check and a closing",
     "Rehearse in short sessions, out loud, with a timer",
     "Record a 4 to 5 minute informative talk and review it"
   ],
   learn:[
    {h:"What this talk is for", body:[
      {lead:"An [[informative-speech|informative talk]] helps listeners understand something or do something. At the end, they should be able to explain it or try it."},
      "Unit 9 taught how to explain clearly: start from what listeners know, use examples and analogies, give numbers in a way people can follow, and check understanding ({{clear-explanations}}). This lesson puts those skills into one longer talk.",
      "When you review it, three rubric parts matter most: **content and purpose**, **organization** and **connection**. The other three still count."
    ]},
    {h:"A time budget", body:[
      "A [[time-budget|time budget]] gives each part of a talk a planned number of seconds. For a talk of 4 to 5 minutes, aim for about four and a half minutes. Then a slow start or a question from the audience won’t push you over.",
      {fig:'<svg viewBox="0 0 340 226"><text x="12" y="20">Part</text><text x="330" y="20" text-anchor="end">Seconds</text><text x="12" y="48">Opening</text><rect class="d-soft" x="104" y="34" width="92" height="20" rx="4" stroke-width="2"/><text x="330" y="48" text-anchor="end">40</text><text x="12" y="80">Point 1</text><rect class="d-gold" x="104" y="66" width="150" height="20" rx="4" stroke-width="2"/><text x="330" y="80" text-anchor="end">65</text><text x="12" y="112">Point 2</text><rect class="d-gold" x="104" y="98" width="150" height="20" rx="4" stroke-width="2"/><text x="330" y="112" text-anchor="end">65</text><text x="12" y="144">Point 3</text><rect class="d-gold" x="104" y="130" width="150" height="20" rx="4" stroke-width="2"/><text x="330" y="144" text-anchor="end">65</text><text x="12" y="176">Check</text><rect class="d-sage" x="104" y="162" width="35" height="20" rx="4" stroke-width="2"/><text x="330" y="176" text-anchor="end">15</text><text x="12" y="208">Closing</text><rect class="d-rose" x="104" y="194" width="58" height="20" rx="4" stroke-width="2"/><text x="330" y="208" text-anchor="end">25</text></svg>', alt:"A bar chart of a time budget: opening 40 seconds, points 1 to 3 at 65 seconds each, a check of 15 seconds and a closing of 25 seconds, about 275 seconds in all.", cap:"About 4 minutes 35 seconds in all. With two points, give each about 90 seconds."},
      "At about 130 words per minute, that is roughly 600 words. You don’t write those words down. You speak them from short notes."
    ]},
    {h:"The planning card", body:[
      "Unit 8 showed that a [[speaking-outline|speaking outline]] on a card works better than a full script for most talks. You speak from keywords, so you sound like yourself and can look at your listeners. This lesson’s card has seven lines:",
      {ol:["**Purpose:** one sentence, such as “To inform… how…”","**Opening (about 40 seconds):** an attention line, why it matters to these listeners, and a preview of your points.","**Point 1:** a keyword, and an example, number, analogy or story.","**Point 2:** the same.","**Point 3 (optional):** the same.","**Check (about 15 seconds):** one question that checks understanding.","**Closing (about 25 seconds):** a short summary and a clear last line."]},
      {tip:"Write the first and last sentences in full. Use keywords for everything else."}
    ]},
    {h:"Worked example: Inés’s planning card", body:[
      "Inés chose her informative topic in lesson 2. Here is her card.",
      {ex:"Purpose: to inform my evening class how to plan a week of meals so less food goes in the trash.\nOpening: “Hands up if you’ve ever found something in your fridge that you forgot you bought.” · my list of what we threw away · preview: three habits\nPoint 1: plan from the fridge, not the store · photo of the fridge on Sunday\nPoint 2: cook once, eat twice · relay race · chicken → soup, rice → fried rice\nPoint 3: store and label · clear boxes at eye level · tape: what and when\nCheck: “Tell the person next to you the three habits.”\nClosing: plan, cook twice, label · our trash bag went from almost full to a quarter · “Tonight, open your fridge and take one photo.”", label:"Inés’s card"},
      "Notice that each point has its own support: an example, an analogy, a detail you can see. The opening and the last line are written in full. The rest is keywords."
    ]},
    {h:"Your turn 1: plan your talk", body:[
      {h:"Your turn 1"},
      "In your notes, fill a planning card for your own informative talk, using the seven lines. Add the number of seconds next to each line. They should add up to between 240 and 300.",
      "No topic yet? Use Inés’s topic. Or choose another “how to” topic you know well, such as how to start running or how to look after a houseplant.",
      "Checks are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Checks for Your turn 1.** Your card is ready when:",
      {list:["the purpose starts “To inform… how…” or “To inform… what…”, and names your listeners;","the opening has an attention line, a reason for these listeners to care and a preview;","every point has its own example, number, analogy or story;","the check is a real question, not “Any questions?” alone;","the closing has a summary and a written last line;","the seconds add up to between 240 and 300."]}
    ]},
    {h:"Your turn 2: fix a weak card", body:[
      {h:"Your turn 2"},
      "Bogdan has to give a 4 to 5 minute informative talk to a group of retired people at a library. Here is his card. In your notes, find **four** problems and suggest a fix for each.",
      {ex:"Topic: everything about smartphones\nOpening: “Today I will talk about smartphones.”\nPoint 1: history of cell phones\nPoint 2: how a touchscreen works\nPoint 3: Android and iPhone\nPoint 4: apps\nPoint 5: security\nPoint 6: the future of phones\nClosing: “That’s all. Thank you.”\nTime: about 9 minutes", label:"Bogdan’s card"},
      "Model answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.** Any four of these:",
      {list:["**Too broad, and no purpose.** Narrow it for these listeners: “To inform library members how to make video calls to family on a smartphone.”","**Too many points.** Six points can’t fit. Choose two or three, such as: start a call, see and hear well, end a call.","**No support.** Add an example, a story or a comparison to each point.","**A flat opening.** Start with attention and a reason to care: “Who here has a grandchild who lives far away?”","**No check.** Add a question, or ask people to try one step on their own phones.","**A weak closing.** Add a summary and a last line with an action.","**The time is double the limit.** A narrower topic with fewer points will fit."]}
    ]},
    {h:"Rehearse in short sessions", body:[
      "Unit 12 showed that practice spread over several days works better than one long session the night before ([[spaced-practice|spaced practice]], {{rehearsal-that-works}}). A plan for this talk:",
      {table:[["When","What to do"],["Day 1","Say the talk out loud twice from your card, with the Lab timer. Note the time. Change the card."],["Day 2","Stand up, as you will on the day. Record one run-through. Listen to the opening and the closing only."],["Day 3","One full run-through, recorded. This can be your take."]]},
      {list:["**Too long?** Cut a sub-point or a second example from the middle. Keep the opening, the check and the closing.","**Too short?** Add an example, or a short story to one point.","**Practice the first and last 30 seconds most.** A strong start calms you, and a strong end is what people remember."]}
    ]},
    {h:"On the day", body:[
      {list:["**Use the card, not a script.** Glance down for the keyword, then look up and speak.","**Start the timer, then breathe once** before your first line.","**If you lose your place,** pause, look at the card, and use a short summary to get back in: “So far we’ve seen… Next…” Unit 12 covered this ({{mind-blank-recovery}}).","**If you are recording alone,** imagine three real people from your listener group, and speak to them."]}
    ]},
    {h:"Your turn 3: record your informative talk", body:[
      {h:"Your turn 3"},
      "Rehearse at least once first. Then record your talk in one take, from your card. The timer is set for 5 minutes. Aim to finish between 4 and 5 minutes.",
      {lab:"speak", task:"a1u14-l3-s1", t:"Lesson 3: your informative talk", prompt:"Give your informative talk from your planning card, in 4 to 5 minutes. Get attention, give your purpose and preview your points. Give two or three main points, each with support, and signpost each move. Link to your listeners and check understanding once. Close with a summary and a clear last line.", seconds:300, textLabel:"Your card", text:"**Purpose:** To inform… how… (one sentence)\n\n**Opening (about 40 seconds):** attention line · why it matters to these listeners · preview of my points\n\n**Point 1 (about 1 minute):** keyword · example, number, analogy or story\n\n**Point 2 (about 1 minute):** keyword · support\n\n**Point 3 (optional, about 1 minute):** keyword · support\n\n**Check (about 15 seconds):** one question for listeners\n\n**Closing (about 25 seconds):** short summary · last line, written in full\n\n**No topic yet? Use Inés’s notes:** plan a week of meals so less food goes in the trash · 1 plan from the fridge (photo on Sunday) · 2 cook once, eat twice (chicken → soup) · 3 store and label (clear boxes, tape with what and when) · last line: “Tonight, open your fridge and take one photo.”", rubric:["In the first 40 seconds, I got attention, gave my purpose and previewed my points","I gave two or three main points, with a signpost at each move","Each main point had an example, a number, an analogy or a story","I linked the topic to my listeners and checked their understanding once","I closed with a short summary and a clear last line","The talk took 4 to 5 minutes"], model:"Hands up if you’ve ever found something in your fridge that you forgot you bought. Me too."},
      "A model talk is at the start of the next part, in four pieces."
    ]},
    {h:"Check Your turn 3: the model talk, opening", body:[
      {ex:"“Hands up if you’ve ever found something in your fridge that you forgot you bought. … Me too. Last year, I started writing down what my family threw away each week. In the first month, it was mostly food I had bought with a plan and then forgotten: half a cabbage, some yogurt, a whole bag of spinach. That’s money in the trash, and it’s time we spent shopping for nothing.\n\nTonight I want to show you how to plan a week of meals so that less food goes in the trash. You don’t need an app or special skills. You need three habits. First, plan from your fridge, not from the store. Second, cook once and eat twice. Third, store and label your leftovers. Let’s start with the fridge.”", label:"Model talk by Inés, part 1: the opening (about 1 minute)"}
    ]},
    {h:"The model talk: habit one", body:[
      {ex:"“Habit one: plan from what you already have. Most of us plan the other way around. We think, ‘What do I want to cook this week?’ Then we buy everything on the list. Instead, before you plan, open the fridge and the cupboard. Write down what needs to be eaten soon. Then plan your first two dinners around those things. In our house, on Sunday evening, I take a photo of the inside of the fridge. Then, in the store, I can check it before I buy a second bag of carrots. That photo alone stopped most of our double buying.”", label:"Model talk, part 2: habit one (about 45 seconds)"}
    ]},
    {h:"The model talk: habits two and three", body:[
      {ex:"“So that’s habit one: plan from the fridge. Habit two is to cook once and eat twice. When you cook, make a bigger amount on purpose, and plan a second meal from it. Think of it like a relay race: Monday’s dinner passes something on to Tuesday. Roast chicken on Monday becomes chicken soup on Tuesday. A big pot of rice on Wednesday becomes fried rice with vegetables on Thursday. You cook less often, and the leftovers have a job before they’re even cooked. Plan the second meal for your busiest day. In our house that’s Thursday, when I get home late from practice, so Thursday is always a leftover night.\n\nWhich brings me to habit three: store and label your leftovers. A leftover you can’t see is a leftover you will throw away. Put them in clear boxes, at eye level, at the front of the fridge. Then put a piece of tape on the lid with two things: what it is and the day you cooked it. ‘Chicken soup, Tuesday.’ It takes ten seconds. How long leftovers stay safe depends on the food, so check the food-safety advice where you live. The label tells you at a glance what to eat first.”", label:"Model talk, part 3: habits two and three (about 1 minute 35 seconds)"}
    ]},
    {h:"The model talk: check and closing", body:[
      {ex:"“Let me check that this is clear. Turn to the person next to you and name the three habits. … Plan from the fridge, cook once and eat twice, label your leftovers. Good. Any questions so far? … Yes: what if your family doesn’t like eating the same thing twice? That’s why the second meal is a different meal. Chicken becomes soup; rice becomes fried rice. Nobody eats the same dinner two days in a row, and nobody in my house has noticed that they’re eating leftovers.\n\nSo, to sum up. Before you plan, open the fridge. When you cook, cook for two meals. And when you store, label. After three months of these habits, our bag of food waste went from almost full each week to about a quarter, and our shopping bill went down too. Tonight, when you get home, open your fridge and take one photo. That’s your first plan. Thank you.”", label:"Model talk, part 4: check and closing (about 1 minute 15 seconds)"},
      "The whole model is about 600 words: about four and a half minutes with pauses. Your talk will be different. Compare its shape: an opening with a preview, a signpost before each habit, support for each one, a check, and a closing with an action."
    ]},
    {h:"Review your take", body:[
      {ol:["Play your take once as a listener. Say its main idea in one sentence.","Check off the task rubric in the Lab.","Then score the three main parts on the six-part rubric from lesson 1: content and purpose, organization and connection. Write one piece of evidence for each.","If it is your best take, mark it with the star. You will use it again in lesson 7."]},
      {tip:"If the take went badly, record it again on another day. A second take after a break often goes much better."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Writing a full script and reading it","A card with keywords; first and last lines in full"],["Five or six main points","Two or three, each with support"],["Rehearsing only in your head","Out loud, standing, with a timer"],["Cutting the closing when time is short","Cut a sub-point from the middle instead"],["Ending with “That’s all”","A summary and a last line with an action"]]}
    ]},
    {h:"Key words", body:[
      {terms:["time-budget","informative-speech","speaking-outline","spaced-practice"]}
    ]}
   ],
   try:[
    {id:"a1u14-l3-x1", after:0, type:"mcq", q:"What should listeners be able to do at the end of an informative talk?", options:[
      {t:"Explain the idea or try it themselves", ok:true, why:"An informative talk helps people understand or do something."},
      {t:"Vote for the speaker’s plan at the next meeting of the group", why:"That is the goal of a persuasive talk."},
      {t:"Repeat every fact in the order it was given", why:"Understanding matters more than repeating every fact."},
      {t:"Feel entertained, even if they learned nothing", why:"Entertainment can help, but it isn’t the goal."}]},
    {id:"a1u14-l3-x2", after:1, type:"number", q:"Paola speaks at about 130 words per minute. Her talk should last about 4.5 minutes. About how many words will she say?", answer:585, tol:20, unit:"words", why:"130 × 4.5 = 585. That is about 600 words, spoken from a card.", wrongs:[{v:520, tol:5, why:"That is 130 × 4. Use 4.5 minutes."},{v:650, tol:5, why:"That is 130 × 5, the maximum time, not the target."}]},
    {id:"a1u14-l3-x3", after:2, type:"order", q:"Put the parts of the planning card in the order you will speak them.", items:[
      {t:"Opening: attention, why it matters, preview", why:"Listeners first need a reason to listen and a map."},
      {t:"Point 1 with support", why:"This is the first main point."},
      {t:"Point 2 with support", why:"This is the next main point."},
      {t:"Check: one question for listeners", why:"Check understanding before you close."},
      {t:"Closing: summary and last line", why:"This is the end people remember."}]},
    {id:"a1u14-l3-x4", after:7, type:"mcq", q:"Grace’s card for a 4 to 5 minute talk has five main points, and her first run-through took eight minutes. What is the best fix?", options:[
      {t:"Practice speaking faster, so that all five points fit on the day", why:"Rushing hurts clarity, and it still won’t save three minutes."},
      {t:"Keep two or three points and give each one support", ok:true, why:"Fewer points, each well supported, fit the time."},
      {t:"Drop the opening and the closing to save time", why:"Those are the parts listeners need most."},
      {t:"Keep all five points but leave out the examples", why:"Points without support are hard to remember."}]},
    {id:"a1u14-l3-x5", after:8, type:"mcq", q:"Which rehearsal plan does the lesson recommend?", options:[
      {t:"Read the card silently many times the night before", why:"Silent reading isn’t the same as speaking, and one night is not spaced."},
      {t:"Short run-throughs out loud, with a timer, on three different days", ok:true, why:"This is spaced, spoken practice in conditions like the real talk."},
      {t:"No rehearsal at all, so that the talk sounds fresh and natural on the day", why:"Without a run-through, timing and order are a guess."},
      {t:"Memorize a full script word for word", why:"A memorized script can break when you lose one word."}]},
    {id:"a1u14-l3-x6", after:9, type:"mcq", q:"Halfway through his talk, Oluwaseun loses his place. What is the best move?", options:[
      {t:"Apologize several times and start again from the beginning", why:"That wastes time and draws attention to the problem."},
      {t:"Pause, look at the card, and say, “So far we’ve seen… Next…”", ok:true, why:"A short summary gets him and the listeners back on track."},
      {t:"Keep talking about anything until he remembers", why:"Listeners will lose the thread too."},
      {t:"Skip straight to “Thank you” and sit down, since the talk is already halfway done", why:"The listeners would miss the rest of the talk and the closing."}]},
    {id:"a1u14-l3-x7", after:14, type:"spot", q:"Tap the signposts in these lines from Inés’s talk.", ask:"a signpost", parts:[
      {t:"“Habit one: plan from what you already have.", flag:true, why:"It tells listeners a new main point is starting."},
      " ",{t:"Most of us plan the other way around.", flag:false, why:"This is part of the explanation."},
      " ",{t:"Which brings me to habit three.", flag:true, why:"This is a transition to the next point."},
      " ",{t:"It takes ten seconds.", flag:false, why:"This is a detail."},
      " ",{t:"So, to sum up.”", flag:true, why:"It signals the closing."}]},
    {id:"a1u14-l3-x8", after:14, type:"match", q:"Match each line from Inés’s talk with what it does.", pairs:[
      ["“Think of it like a relay race.”","An analogy","It compares one meal passing to the next with a race."],
      ["“Half a cabbage, some yogurt, a whole bag of spinach.”","A concrete detail","Listeners can picture it."],
      ["“Turn to the person next to you and name the three habits.”","A check of understanding","Listeners say the points back."],
      ["“Tonight, when you get home, open your fridge and take one photo.”","A last line with an action","It gives a small first step to remember."]]}
   ],
   apply:{intro:"Give a short informative talk to a real listener this week: a two-minute version of your talk is enough. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"One real listener", how:[
       "Choose a listener who could use the information: a friend, a family member or a colleague.",
       "Give a two-minute version: the opening, your best point and the closing.",
       "Ask them to tell you the main idea in one sentence.",
       "Ask what they would like to know more about.",
       "Write down what you will keep and what you will change."],
      write:"My listener (no name needed)… Their one-sentence version of my idea… What they wanted to know… Keep… Change…"}],
    proof:"A short informative talk given to a real listener, who could say the main idea back."},
   read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.4 “Guidelines for Preparing an Informative Speech”", note:"Planning a clear informative talk, from topic to delivery."}]
  },
  /* ===================== LESSON 4 · Persuasive talk (5–6 min) ===================== */
  {id:"a1u14-l4", title:"Your persuasive talk (5 to 6 minutes)", minutes:85,
   hook:{q:"Unit 10 described a 1999 review by Daniel O’Keefe. Which messages were more persuasive than one-sided ones?", options:["Messages that never mention the other side","Messages that mention the other side and answer it","Messages that mention the other side but don’t answer it","Messages that repeat the main claim many times"], answer:1,
     reveal:"**Messages that mention the other side and answer it.** They were also seen as more credible. On topics other than advertising, messages that only mentioned the other side, without answering it, did worse than one-sided messages. So in your persuasive talk you will name one fair objection and answer it. This lesson puts Unit 10 into one 5 to 6 minute talk: plan it, keep it fair, and record it."},
   goals:[
     "Plan a 5 to 6 minute persuasive talk with Monroe’s motivated sequence and a time budget",
     "Use evidence your listeners can check, and avoid unfair pressure",
     "Name one fair objection and answer it",
     "Record the talk, ending with a specific call to action"
   ],
   learn:[
    {h:"What changes in a persuasive talk", body:[
      {lead:"An informative talk helps people understand. A persuasive talk asks them to believe or do something."},
      "Unit 10 showed that persuasion starts with your listeners: where they stand, what worries them, and what they can do ({{audience-position}}). It also showed the line between [[persuasion]] and [[manipulation]] ({{persuasion-ethics}}). Fair persuasion gives people good reasons and leaves the choice to them.",
      "When you review this talk, watch **content** (is the evidence real and checkable?), **connection** (does it speak to these listeners’ concerns?) and **language** (are the words fair?)."
    ]},
    {h:"Monroe’s sequence, with a time budget", body:[
      "Unit 10 taught [[motivated-sequence|Monroe’s motivated sequence]]. It suits a [[speech-to-actuate|talk that asks for action]]. For a 5 to 6 minute talk, aim for about five and a half minutes:",
      {table:[["Step (seconds)","What it does"],["Attention (35)","A reason to listen, then your claim"],["Need (75)","The problem, with evidence"],["Satisfaction (90)","Your plan, and how it solves the problem"],["Objection (45)","One fair worry, answered"],["Visualization (45)","The future with and without the plan"],["Action (40)","One specific step, and a last line"]]},
      "That adds up to 330 seconds: about 720 words at 130 words per minute. The objection is part of the satisfaction step in many textbooks. Here it gets its own line, so you don’t forget it."
    ]},
    {h:"Worked example: Kwame’s planning card", body:[
      "Kwame wants new members of his six-person support team to get a buddy for their first month. He will speak to his teammates and their manager.",
      {ex:"Claim: every new team member should get a buddy for their first month.\nAttention: “Think back to your first week here.” · my 40 minutes looking for a form\nNeed: 8 joined in 2 years, 3 left within a year · 2 of 3 said “never knew who to ask” · mistakes we fix later\nSatisfaction: buddy, not the manager · coffee on day 1 · 15-minute check-in twice a week · “always OK to ask” · my one-page guide\nObjection: “We’re too busy.” → about 2¼ hours a month · cheaper than fixing mistakes or rehiring · shared, once or twice a year each\nVisualization: next person, week 2, answer in 2 minutes · or alone with a list of links\nAction: try it for the next 2 people · guide by Friday · one volunteer today · review after each month\nLast line: “Let’s make sure the next person never has to look for that form alone.”", label:"Kwame’s card"},
      "His evidence comes from his own team, so his listeners can check it. For a talk to people outside the team, he would also name outside sources."
    ]},
    {h:"Your turn 1: plan your persuasive talk", body:[
      {h:"Your turn 1"},
      "In your notes, fill a planning card for your persuasive talk with the six steps: attention, need, satisfaction, objection, visualization, action. Write your claim at the top, and your first and last lines in full. Add seconds next to each step. They should add up to between 300 and 360.",
      "If you don’t have a topic, use Inés’s from lesson 2: a free Friday gym night for teenagers at the community center.",
      "Checks and a second model card are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Checks for Your turn 1.** Your card is ready when the claim is one sentence that reasonable people could disagree with, the need has evidence, the objection is one your listeners might really have, and the action is one specific step.",
      {ex:"Claim: the community center should open the gym for teenagers on Friday evenings.\nAttention: “Where were the teenagers on our street at nine o’clock last Friday?”\nNeed: nothing open for teens after 6 p.m. on Fridays · groups waiting in the parking lot · our survey of 30 families: 22 want a Friday activity\nSatisfaction: gym open 7–10 p.m. · basketball and music · one staff member and two trained volunteers\nObjection: “Who pays?” → lights and one staff member · volunteers from the parents’ group\nVisualization: teens playing inside, parents who know where they are · or another winter in the parking lot\nAction: sign the request to the board before its meeting next month\nLast line: “Let’s give them somewhere to go.”", label:"Model card for Inés’s topic"}
    ]},
    {h:"Fair evidence, fair pressure", body:[
      "Strong persuasion is also fair persuasion. Before you record, check your card against this list:",
      {table:[["Fair","Unfair"],["Evidence listeners can check, with its source","“Studies show…” with no study named"],["A true story that fits the point","A rare, extreme story used as if it were typical"],["A real deadline, explained","[[false-urgency|False urgency]]: “Decide now or it’s too late forever”"],["Plain, respectful words about people who disagree","[[loaded-language|Loaded language]]: “Only lazy people would say no”"],["Reasons about the idea","Attacks on the person ([[ad-hominem]])"]]},
      "Unit 10 also covered numbers and stories in persuasion ({{stories-and-numbers}}). Use both, and be honest about where they come from."
    ]},
    {h:"Your turn 2: spot the problems", body:[
      {h:"Your turn 2"},
      "Here is part of a first draft for a talk to a sports club. In your notes, find **four** unfair moves and name each one. Then rewrite one sentence so it is fair.",
      {ex:"“Studies show that 90 percent of clubs already have a members’ app. Everyone has one now. If we don’t vote yes tonight, the club will die. And honestly, the only people against this are the ones who can’t use a phone. Rafael argued against the website too, and look how that turned out.”", label:"A first draft"},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {list:["“Studies show that 90 percent…” is a number with no source. Name the study, or leave the number out.","“Everyone has one now” is a [[bandwagon-fallacy|bandwagon]] argument: popularity is not a reason.","“If we don’t vote yes tonight, the club will die” is false urgency.","“The only people against this are the ones who can’t use a phone” is loaded language that insults the other side.","“Rafael argued against the website too” attacks a person, not the idea."]},
      {ex:"“Some members have told us they miss messages about training changes. An app could send those messages to everyone at once. I’d like us to try one for three months.”", label:"A fair rewrite"}
    ]},
    {h:"One objection, answered", body:[
      "Choose the objection your listeners are most likely to have. Unit 10 called this an [[audience-reservation|audience reservation]]. Then use four short moves:",
      {ol:["**Name it fairly,** in words the other side would accept: “Some of you are thinking: we’re already busy.”","**Agree with what is true:** “It’s a fair question.”","**Answer with evidence or a reason:** “I counted. It’s about two and a quarter hours a month.”","**Return to your claim:** “So the buddy time is the cheaper option.”"]},
      {tip:"Don’t make the objection weaker than it is. Listeners notice, and you lose trust. Unit 11 called the fair version a [[steelman]]."}
    ]},
    {h:"Delivery: conviction without pressure", body:[
      {list:["**Slow down for the need and the action.** These are the parts people must hear.","**Pause before your call to action.** Silence tells listeners that something important is coming.","**Look at your listeners when you ask.** On camera, look at the lens.","**Make the action easy and specific.** “Sign the request before the meeting on the 15th” is easier to act on than “please support this.” Unit 10 called a plan that says when and where you will act an [[implementation-intention|implementation intention]].","**Sound sure, but leave the choice to them.** “I’m asking you to…” is strong. “You have no choice” is pressure."]}
    ]},
    {h:"Your turn 3: record your persuasive talk", body:[
      {h:"Your turn 3"},
      "Rehearse at least twice, on different days if you can. Then record your talk in one take, from your card. The timer is set for 6 minutes. Aim to finish between 5 and 6 minutes.",
      {lab:"speak", task:"a1u14-l4-s1", t:"Lesson 4: your persuasive talk", prompt:"Give your persuasive talk from your planning card, in 5 to 6 minutes. Get attention and state your claim. Show the need with evidence your listeners can check. Give your plan and answer one objection fairly. Help listeners picture the result. End with one specific action and a clear last line.", seconds:360, textLabel:"Your card", text:"**Claim:** (one sentence that reasonable people could disagree with)\n\n**Attention (about 35 seconds):** first line in full · my claim\n\n**Need (about 75 seconds):** the problem · evidence listeners can check\n\n**Satisfaction (about 90 seconds):** my plan · how it solves the problem\n\n**Objection (about 45 seconds):** name it fairly · agree with what is true · answer · back to my claim\n\n**Visualization (about 45 seconds):** the future with the plan · and without it\n\n**Action (about 40 seconds):** one specific step, with when and where · last line in full\n\n**No topic yet? Use Inés’s notes:** a free Friday gym night for teenagers · nothing open after 6 p.m. on Fridays; our survey of 30 families: 22 want a Friday activity · gym 7–10 p.m., one staff member and two trained volunteers · objection: “Who pays?” → lights and one staff member; volunteers from the parents’ group · picture teens inside, parents who know where they are · action: sign the request before the board meets next month · last line: “Let’s give them somewhere to go.”", rubric:["I got attention and stated my claim in the first 40 seconds","I showed the need with evidence my listeners can check","I gave a clear plan and answered one objection fairly","I helped listeners picture the result, with and without the plan","I ended with one specific action and a clear last line","The talk took 5 to 6 minutes"], model:"Think back to your first week here. Do you remember the moment you needed something simple, and had no idea who to ask?"},
      "A model talk is at the start of the next part, in six short pieces."
    ]},
    {h:"Check Your turn 3: the model talk, attention", body:[
      {ex:"“Think back to your first week here. Do you remember the moment you needed something simple, like how to log a refund, and you had no idea who to ask? … I remember mine. I spent forty minutes looking for a form that Mónica could have shown me in two. I didn’t ask her, because she looked busy, and I didn’t want to look slow.\n\nToday I’d like to ask you to try one small change: every new person on our team gets a buddy for their first month. I’ll explain the problem, the plan, one worry you might have, and what I’m asking for today.”", label:"Model talk by Kwame, part 1: attention (about 45 seconds)"}
    ]},
    {h:"The model talk: the need", body:[
      {ex:"“First, the problem. In the last two years, eight people joined our team. Three of them left within their first year. When our manager talked with those three before they left, two of them said almost the same thing: they never knew who they were allowed to ask. One said, ‘Everyone was kind, but everyone was busy.’\n\nAnd it isn’t only the people who leave. New people who don’t ask take longer to learn the job. They make small mistakes with refunds, and the rest of us fix those mistakes later. Last month alone, I counted six refunds that I had to correct for people in their first weeks. They just didn’t ask. So the cost of not asking comes back to all of us.”", label:"Model talk, part 2: the need (about 1 minute)"}
    ]},
    {h:"The model talk: the plan", body:[
      {ex:"“So here’s my plan. For the first four weeks, every new team member gets a buddy: one person from the team who is not their manager. The buddy has three jobs. One: a fifteen-minute coffee on day one. Two: a fifteen-minute check-in twice a week: ‘What’s confusing? What can I show you?’ Three: be the person it’s always OK to ask, even about small things. That’s it. No reports, no training course. I’ll write a one-page guide with the check-in questions, so nobody has to invent them. Before each buddy starts, we’ll have a ten-minute chat about the questions new people usually ask in their first weeks, so the buddy isn’t guessing either.\n\nWhy a buddy and not the manager? Because many new people don’t want the boss to see what they don’t know yet. A buddy is safer to ask. The warehouse team already does this, and their supervisor told me that new hires now ask questions in their first week instead of their third.”", label:"Model talk, part 3: the plan (about 1 minute 20 seconds)"}
    ]},
    {h:"The model talk: the objection", body:[
      {ex:"“Now, I know what some of you are thinking: ‘We’re already busy. Where does the time come from?’ It’s a fair question, so I counted. Coffee on day one, plus two short check-ins a week for four weeks, is about two and a quarter hours in a whole month. Compare that with the time we spend fixing a new person’s mistakes, or training someone again when a person leaves. The buddy time is the cheaper option. And we’d share it: each of us would be a buddy once or twice a year at most. That’s less time than one long meeting.”", label:"Model talk, part 4: the objection (about 50 seconds)"}
    ]},
    {h:"The model talk: the picture", body:[
      {ex:"“Picture the next person who joins us. On their first morning, someone they know by name takes them for coffee and says, ‘Ask me anything. There are no silly questions this month.’ In week two, they’re stuck on a refund. Instead of searching for forty minutes, they send their buddy a message and get an answer in two. By week four, they’re answering customers on their own, and they already feel like part of the team. Now picture the other way: the same person, alone with a list of links, trying not to look slow. Which first month would you want for the next person who joins us?”", label:"Model talk, part 5: the picture (about 45 seconds)"}
    ]},
    {h:"The model talk: the ask", body:[
      {ex:"“So here is what I’m asking. … Let’s try buddies for the next two people who join us. That’s all: two people, one month each. I’ll write the one-page guide by Friday and share it in our team chat. And I need one volunteer today to be the first buddy, with me as the second. At the end of each month, we’ll ask the new person and the buddy two questions: did it help, and was the time worth it? If the answer is no, we stop, and I’ll be the first to say so. If it’s yes, we can decide together whether to keep it.\n\nWho will be our first buddy? … Thank you. Let’s make sure the next person never has to look for that form alone.”", label:"Model talk, part 6: the ask (about 1 minute)"},
      "The whole model is about 750 words: a little under six minutes with pauses. Notice the order: attention, need with checkable evidence, a plan, one fair objection answered, a picture of both futures, and an ask that is small, specific and easy to review."
    ]},
    {h:"Review your take", body:[
      {ol:["Play your take once as a listener. Would you agree to the action? Why, or why not?","Check off the task rubric in the Lab.","Score content, connection and language on the six-part rubric, with one piece of evidence each.","Mark your best take with the star. You will use it in lesson 7."]},
      {tip:"Play the last 40 seconds again. Could a listener repeat exactly what you asked them to do?"}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A long need, then no time for the plan","Follow the time budget; the plan gets the most time"],["Evidence nobody can check","Your own data, or a named source"],["Ignoring the obvious worry","Name one objection fairly and answer it"],["A vague ask: “Please support this”","One specific step, with when and where"],["Pressure: “You have no choice”","A strong ask that leaves the choice to listeners"]]}
    ]},
    {h:"Key words", body:[
      {terms:["motivated-sequence","speech-to-actuate","audience-reservation","two-sided-message","implementation-intention"]}
    ]}
   ],
   try:[
    {id:"a1u14-l4-x1", after:1, type:"order", q:"Put the steps of the persuasive talk in the order this lesson uses.", items:[
      {t:"Attention", why:"It gives a reason to listen, then the claim."},
      {t:"Need", why:"It shows the problem, with evidence."},
      {t:"Satisfaction", why:"It gives the plan that solves it."},
      {t:"Objection", why:"It names one fair worry and answers it."},
      {t:"Visualization", why:"It shows the future with and without the plan."},
      {t:"Action", why:"It asks for one specific step."}]},
    {id:"a1u14-l4-x2", after:1, type:"mcq", q:"In the time budget for a 5 to 6 minute persuasive talk, which step gets the most time?", options:[
      {t:"Attention: the opening", why:"It gets about 35 seconds, which is enough to get attention and state the claim."},
      {t:"Satisfaction: the plan", ok:true, why:"It gets about 90 seconds, because listeners need to understand what you propose."},
      {t:"Action: the ask at the end", why:"It gets about 40 seconds, because it should be short and specific."},
      {t:"Visualization: the picture", why:"It gets about 45 seconds, less than the plan and the need."}]},
    {id:"a1u14-l4-x3", after:2, type:"match", q:"Match each line from Kwame’s card with its step.", pairs:[
      ["“Think back to your first week here.”","Attention","It gets listeners to remember their own experience."],
      ["“3 of 8 left within a year”","Need","It is evidence of the problem."],
      ["“Coffee on day 1, check-in twice a week”","Satisfaction","It is the plan."],
      ["“We’re too busy.” → about 2¼ hours a month","Objection","It names a fair worry and answers it."],
      ["“Try it for the next 2 people”","Action","It is a small, specific step."]]},
    {id:"a1u14-l4-x4", after:7, type:"sort", q:"Sort these moves into fair and unfair persuasion.", buckets:["Fair","Unfair"], items:[
      {t:"“In our survey of 30 families, 22 wanted a Friday activity.”", b:0, why:"Evidence with a source listeners can check."},
      {t:"“Vote now, or it’s too late forever.”", b:1, why:"This is false urgency."},
      {t:"“Some of you worry about the cost. That’s fair. Here’s what I found.”", b:0, why:"It names an objection and answers it."},
      {t:"“Only selfish people would vote against this.”", b:1, why:"It is loaded language that insults the other side."},
      {t:"“Everyone else is doing it.”", b:1, why:"Popularity is not a reason."}]},
    {id:"a1u14-l4-x5", after:7, type:"mcq", q:"Your draft says, “Studies show that most people prefer four-day weeks.” You can’t find the study. What should you do?", options:[
      {t:"Keep it: most listeners won’t check", why:"An unchecked claim is unfair, and it can cost you trust."},
      {t:"Find a named source, use evidence you can check, or cut the claim", ok:true, why:"Fair evidence can be checked."},
      {t:"Say it more confidently, so nobody doubts it", why:"Confidence doesn’t make a claim true."},
      {t:"Change “most” to “almost all”, to make the point stronger and more memorable", why:"That makes an unchecked claim even bigger."}]},
    {id:"a1u14-l4-x6", after:8, type:"mcq", q:"Which way of handling an objection follows the four moves in the lesson?", options:[
      {t:"“Some people say it’s too expensive, but they’re wrong, and I think most of you already know that they’re wrong.”", why:"It names the objection but doesn’t answer it with evidence."},
      {t:"“Some of you worry about cost. That’s fair. The materials are $200, which our fund covers. So we can afford it.”", ok:true, why:"It names the worry fairly, agrees with what is true, answers it and returns to the claim."},
      {t:"Ignore it, because mentioning a worry only gives people new ideas for saying no to the plan", why:"Listeners who already have the worry will keep it."},
      {t:"“Only people who don’t care about the club would worry about cost.”", why:"It is loaded language, not an answer."}]},
    {id:"a1u14-l4-x7", after:9, type:"mcq", q:"Which call to action is easiest for listeners to act on?", options:[
      {t:"“Please think about supporting this.”", why:"It is vague, with no step and no time."},
      {t:"“Sign the request at the front desk before the board meets on the 15th.”", ok:true, why:"It gives one specific step, with where and when."},
      {t:"“We all need to do more for our community, in every way we can, starting now.”", why:"It may inspire, but listeners don’t know what to do."},
      {t:"“You have no choice but to agree.”", why:"It is pressure, not a fair ask."}]},
    {id:"a1u14-l4-x8", after:16, type:"spot", q:"The lesson gives four moves for an objection. Tap the two sentences where Kwame does moves 3 and 4: he answers with evidence, then returns to his claim.", ask:"move 3 or move 4", parts:[
      {t:"“Where does the time come from?”", flag:false, why:"Move 1: he names the objection fairly."},
      " ",{t:"It’s a fair question, so I counted.", flag:false, why:"Move 2: he agrees with what is true. The evidence comes in the next sentence."},
      " ",{t:"It’s about two and a quarter hours in a whole month.", flag:true, why:"This is move 3: evidence that answers the worry."},
      " ",{t:"The buddy time is the cheaper option.", flag:true, why:"Move 4: he returns to his claim."},
      " ",{t:"Picture the next person who joins us.”", flag:false, why:"This is the visualization step."}]}
   ],
   apply:{intro:"Use the persuasive shape for one real request this week, at work, at home or in a group. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"A short real request", how:[
       "Choose one small change you want: a new routine, a shared rule, a trial of something new.",
       "Plan it in six lines: attention, need, plan, objection, picture, action.",
       "Make the request in two or three minutes, face to face or in a call.",
       "Ask for one specific step, with a time to review it.",
       "Afterward, note how people reacted to your answer to the objection."],
      write:"The change I asked for… My evidence… The objection and my answer… The action I asked for… What happened…"}],
    proof:"One real request made with a need, a plan, an answered objection and a specific action."},
   read:[{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.8 “Sample Outline: Persuasive Speech Using Monroe’s Motivated Sequence Pattern”", note:"A full sample outline that uses Monroe’s motivated sequence."}]
  },
  /* ===================== LESSON 5 · Mock interview (5 questions) ===================== */
  {id:"a1u14-l5", title:"A five-question mock interview", minutes:75,
   hook:{q:"Unit 13 reported a 2022 review of hiring methods by Paul Sackett and colleagues. Which kind of interview predicted job performance best?", options:["Unstructured interviews, where the interviewer asks whatever comes to mind","Structured interviews, with planned questions scored against a guide","Group interviews with several candidates at once","Phone interviews"], answer:1,
     reveal:"**Structured interviews.** In the review, they predicted job performance better, on average, than any of the other methods compared. Many employers now use them, so the same kinds of questions come up again and again: tell me about yourself, tell me about a time, what would you do if. That is good news: you can practice them. In this lesson you plan and record a five-question mock interview, then review it."},
   goals:[
     "Read a job card and plan five answers in keywords",
     "Match each kind of question with the right answer shape",
     "Record five interview answers one after another, against a timer",
     "Review the answers and choose one to record again"
   ],
   learn:[
    {h:"How this mock interview works", body:[
      {lead:"A [[mock-interview|mock interview]] is a practice interview that feels as real as possible. Unit 13 ended with three questions. This one has five, and they cover the main kinds of question."},
      {ol:["Read the job card and plan your answers (Your turn 1).","Record five answers, one after another, without stopping to practice in between (Your turn 2). They take a little over five minutes in all.","Review them with the rubrics, and choose one answer to record again (Your turn 3)."]},
      "If you have a real interview coming, use that job instead. Change names and private details, and keep your notes private."
    ]},
    {h:"The job card", body:[
      {ex:"Customer support team leader, Greenline Bikes (an invented city bike-share company)\n\nYou will lead a team of eight who help riders by phone, chat and email. You will handle difficult calls, train new staff, and report each week on response times and customer satisfaction.\n\nWe are looking for someone who is calm under pressure, explains things clearly, enjoys coaching others, and uses data to improve service. Some weekend shifts.", label:"The job card"},
      "Underline the words that show what they want: **calm under pressure**, **explains things clearly**, **coaching others**, **uses data**, **weekend shifts**. Every answer should give evidence for at least one of them."
    ]},
    {h:"Five questions, five shapes", body:[
      "Unit 13 taught a shape for each kind of question. Here they are together, with the time for each answer.",
      {table:[["Question","Shape","Time"],["1 “Tell me about yourself.”","Present, past, future, ending with this job ({{short-pitch}})","60 s"],["2 “Tell me about a time you helped a colleague improve their work.”","[[star-method|STAR]] for a [[behavioral-question|behavioral question]]: short situation and task, a long action with “I”, a result","90 s"],["3 “Tell me about a mistake you made at work.”","What happened, owning it, the fix, what you do now ({{hard-interview-questions}})","60 s"],["4 “A customer is shouting at one of your team on the phone. What would you do?”","A plan for a [[situational-question|situational question]]: first, then, why; a real example if you have one","60 s"],["5 “Why this role? And what questions do you have for us?”","Two reasons linked to the job card, then one or two [[reverse-questions|questions for them]]","45 s"]]}
    ]},
    {h:"Your turn 1: plan your five answers", body:[
      {h:"Your turn 1"},
      "In your notes, plan all five answers in keywords, not full sentences. For each answer, write which word from the job card it gives evidence for. Use stories from your own story bank from Unit 13, or invent realistic ones for practice.",
      "A model plan is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Now: hotel front desk shift supervisor, team of 5 · Before: 3 years phone support, internet company · wrote the new-staff checklist · Future: support + teaching → team leader (coaching)\n2. S/T: new colleague’s check-ins too slow, complaints; help him without making him feel watched · A: asked, listened · showed the copy shortcut · steps out loud · one sentence for waiting guests · R: 8 → 4 minutes, complaints stopped, he trains others (coaching, data)\n3. Gave away a booked suite · my mistake · apologized, best room, dinner · told my manager first · now: check the system before promising, added to checklist (calm under pressure)\n4. First: be there for the team member · offer to take the call · listen, name the feeling, say what I can do · afterward: check on them · policy for abuse · hotel example (calm)\n5. Problems + teaching · I ride your bikes · data mention · Q: success in 3 months? how do you share what you learn from complaints?", label:"Model plan, by Amara"},
      "Your plan will be different. Check that every answer links to a word on the job card, and that answer 2 has more action than background."
    ]},
    {h:"Before you record", body:[
      {list:["**Sit or stand as you would in the interview.** For a video interview, look at the lens ({{on-camera-presence}}).","**Keep the plan beside you,** but glance at it. Don’t read.","**Pause before each answer.** Two seconds looks thoughtful. If you need more, use a [[holding-phrase|holding phrase]] from Unit 12: “That’s a good question. Let me think for a second.”","**Record the five answers in a row.** In a real interview you can’t stop and practice in between."]}
    ]},
    {h:"Your turn 2: the mock interview", body:[
      {h:"Your turn 2"},
      "Record the five answers one after another. Each card shows the job and the question again.",
      "Each question has its own Lab page. Record answer 1, then go back to the lesson, move to the next card and open question 2. Keep going to question 5 without stopping to practice in between.",
      {lab:"speak", task:"a1u14-l5-s1", t:"Mock interview, question 1: tell me about yourself", prompt:"Answer “Tell me about yourself” for the job on the card, in about 60 seconds. Say what you do now, what you did before that matters for this job, and why this job is your next step.", seconds:60, textLabel:"Your card", text:"**The job (invented):** customer support team leader at Greenline Bikes. You lead a team of eight who help riders by phone, chat and email. You handle difficult calls, train new staff and report on data each week. They want someone who is calm under pressure, explains clearly, enjoys coaching and uses data. There are some weekend shifts.\n\n**The interviewer asks:** “Tell me about yourself.”\n\n**Your answer (about 60 seconds):** present · past · future, ending with this job.", rubric:["I said what I do now","I said what I did before that matters for this job","I ended with why this job is my next step","I linked to at least one word from the job card","The answer took about 60 seconds"], model:"I’m a shift supervisor at the front desk of a busy city hotel, where I lead a team of five on the evening shift."}
    ]},
    {h:"Mock interview: question 2", body:[
      {lab:"speak", task:"a1u14-l5-s2", t:"Mock interview, question 2: helping a colleague", prompt:"Answer the question on the card in about 90 seconds, using STAR. Keep the situation short and say your task. Give your own actions with “I” as the longest part. Give a specific result, and say what it shows about how you would coach a team.", seconds:90, textLabel:"Your card", text:"**The job (invented):** customer support team leader at Greenline Bikes. They want someone who is calm under pressure, explains clearly, enjoys coaching and uses data.\n\n**The interviewer asks:** “Tell me about a time you helped a colleague improve their work.”\n\n**Your answer (about 90 seconds):** situation and task, short · actions with “I” · a specific result · what it shows about how you coach.", rubric:["I kept the situation short and said my task","I described my own actions with “I”, as the longest part","I gave a specific result","I said what it shows about how I would coach a team","The answer took about 90 seconds (75 to 105)"], model:"Last year, a new colleague at the front desk was getting complaints because his check-ins took too long."}
    ]},
    {h:"Mock interview: question 3", body:[
      {lab:"speak", task:"a1u14-l5-s3", t:"Mock interview, question 3: a mistake", prompt:"Answer “Tell me about a mistake you made at work” in about 60 seconds. Describe a real mistake briefly, say clearly that it was yours, say how you fixed it, and say what you learned and do differently now.", seconds:60, textLabel:"Your card", text:"**The job (invented):** customer support team leader at Greenline Bikes. They want someone who is calm under pressure, explains clearly, enjoys coaching and uses data.\n\n**The interviewer asks:** “Tell me about a mistake you made at work.”\n\n**Your answer (about 60 seconds):** what happened, briefly · “That was my mistake.” · how I fixed it · what I do differently now.", rubric:["I described a real mistake briefly, without blaming others","I said clearly that it was my mistake","I said how I fixed it","I said what I learned and what I do differently now","The answer took about 60 seconds"], model:"In my first month as a supervisor, I approved a room upgrade without checking the system. That was my mistake."}
    ]},
    {h:"Mock interview: question 4", body:[
      {lab:"speak", task:"a1u14-l5-s4", t:"Mock interview, question 4: a shouting customer", prompt:"Answer the situational question on the card in about 60 seconds. Say what you would do first and why, give the next steps in order, include how you would look after your team member, and link your plan to a real example or to the job.", seconds:60, textLabel:"Your card", text:"**The job (invented):** customer support team leader at Greenline Bikes. They want someone who is calm under pressure, explains clearly and enjoys coaching.\n\n**The interviewer asks:** “A customer is shouting at one of your team on the phone. What would you do?”\n\n**Your answer (about 60 seconds):** first, and why · then · after the call · a real example, if you have one.", rubric:["I said what I would do first, and why","I gave the next steps in order","I included looking after my team member","I linked my plan to a real example or to the job","The answer took about 60 seconds"], model:"First, I would make sure my team member wasn’t alone. Then I’d offer to take the call myself."}
    ]},
    {h:"Mock interview: question 5", body:[
      {lab:"speak", task:"a1u14-l5-s5", t:"Mock interview, question 5: why this role?", prompt:"Answer the question on the card in about 45 seconds. Give two reasons for wanting the role, link at least one to the job card, and then ask one or two real questions about the job.", seconds:45, textLabel:"Your card", text:"**The job (invented):** customer support team leader at Greenline Bikes. You lead a team of eight. They want someone who is calm under pressure, explains clearly, enjoys coaching and uses data to improve service.\n\n**The interviewer asks:** “Why do you want this role? And what questions do you have for us?”\n\n**Your answer (about 45 seconds):** two reasons, linked to the job card · one or two questions for them.", rubric:["I gave two reasons for wanting the role","I linked at least one reason to the job card","I asked one or two real questions about the job","The answer took about 45 seconds"], model:"I want this role because it brings together the two things I do best: solving problems for customers and helping a team get better."},
      "Model answers for all five questions are at the start of the next part."
    ]},
    {h:"Check Your turn 2: answers 1 and 2", body:[
      {ex:"“I’m a shift supervisor at the front desk of a busy city hotel, where I lead a team of five on the evening shift. Most of my job is solving problems quickly and calmly: a lost booking, a broken key card, a guest who has just had a twelve-hour flight. Before that, I worked for three years in phone support for an internet company, so I know what forty calls a day feels like. What I’ve enjoyed most in both jobs is training new people. At the hotel, I wrote the checklist we use for new front desk staff. So now I’d like to bring those things together: support, teaching and a team I can help grow. That’s why a team leader role in customer support at Greenline is the step I’m looking for.”", label:"Model answer 1, by Amara (about 60 seconds)"},
      {ex:"“Last year, a new colleague at the front desk was getting complaints because his check-ins took too long. Guests were waiting in a long line every evening, and he was getting stressed and apologizing to everyone. As his supervisor, my task was to help him get faster without making him feel watched. First, I asked him what slowed him down, and I listened. He was typing every guest’s details again, because he didn’t know the system could copy them from the booking. So I sat with him for two check-ins and showed him the shortcut. Then I asked him to say the steps out loud, so I could see where he hesitated. I also gave him one sentence for guests who were waiting: ‘Thanks for waiting, I’ll be with you in two minutes.’ Within two weeks, his average check-in went from about eight minutes to about four, and the complaints stopped. He now helps train new staff himself. It showed me that slow work is often a missing piece of knowledge, not a lack of effort. That’s how I’d coach a support team: ask first, then show.”", label:"Model answer 2 (about 90 seconds)"}
    ]},
    {h:"Model answers 3 and 4", body:[
      {ex:"“In my first month as a supervisor, I approved a guest’s room upgrade without checking the system, and I gave away a suite that was already booked. When the other guest arrived, we had no suite for them. That was my mistake. I apologized to the guest myself, found them the best room we had, and offered them dinner, and they stayed. Then I told my manager what had happened before she heard it from anyone else. Since then, I check the booking system before I promise anything, even when a guest is in a hurry, and I added that step to our checklist for new staff. In a support team I’d do the same: own the mistake quickly, fix it for the customer, and change the process so it doesn’t happen again.”", label:"Model answer 3 (about 60 seconds)"},
      {ex:"“First, I would make sure my team member wasn’t alone. I’d listen in, or stand beside them, and let them know I’m there. If the customer kept shouting, I’d offer to take the call and introduce myself as the team leader. Then I’d let the customer speak, name what they’re feeling, and say what I can do: ‘I can hear this has been really frustrating. Here’s what I can do today.’ After the call, I’d check on my team member, because a call like that stays with you. If the abuse continued, I’d follow the company’s policy on ending abusive calls. I did something similar at the hotel, when a guest shouted at a new receptionist. She told me later that just having me there made the difference.”", label:"Model answer 4 (about 60 seconds)"}
    ]},
    {h:"Model answer 5, and what to notice", body:[
      {ex:"“I want this role because it brings together the two things I do best: solving problems for customers and helping a team get better. Your job card also mentions using data to improve service, and that’s something I’d enjoy learning more about. And I like what Greenline does: I ride your bikes to work myself, so I’ve been one of your customers for two years. I have two questions for you. First, what does success look like for the team leader in the first three months? And second, how does the team share what it learns from customer complaints?”", label:"Model answer 5 (about 45 seconds)"},
      {list:["Every answer gives evidence for a word on the job card: coaching, calm, explaining, data.","Answer 2 spends most of its time on actions with “I”.","Answer 3 says “That was my mistake” in plain words, then moves to the fix.","Answer 4 is a plan, in order, with a real example at the end."]}
    ]},
    {h:"Your turn 3: review your interview", body:[
      {h:"Your turn 3"},
      "Play your five answers. Each one is on its own Lab page, so open the five Lab links from Your turn 2 again, one at a time. For each answer, check off the task rubric in the Lab. Then, in your notes, score the whole interview on three parts of the six-part rubric: **content** (real examples), **organization** (the right shape) and **voice and clarity**. Write one piece of evidence for each.",
      "Finally, choose **one** answer to record again, and write why you chose it.",
      "A model review is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Content: 3. Every answer had a real example. Answer 5 linked to “coaching” and “data”.\nOrganization: 2. Answers 1, 3 and 5 had the right shape. In answer 2, the situation took 40 seconds, so the actions were rushed. Answer 4 had no example at the end.\nVoice and clarity: 2. Clear overall, but I sped up in answer 2 (about 175 words per minute in the Lab) and said “um” before both numbers.\nRecord again: answer 2. Situation in two sentences, then slow down for the actions.", label:"Model review"},
      "Choose the answer where the weak part matters most for interviews. A short, clear situation and a strong action usually matter more than a perfect last line."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A long situation, then a rushed action","Two sentences of situation; most of the time on what you did"],["“We did…” in every sentence","“I did…”: the interviewer is hiring you"],["Hiding the mistake in question 3","Say “That was my mistake,” then the fix"],["Answering a situational question with a general statement","A plan in order: first, then, after"],["No questions for them","One or two real questions about the job"]]}
    ]},
    {h:"Key words", body:[
      {terms:["mock-interview","star-method","behavioral-question","situational-question","reverse-questions"]}
    ]}
   ],
   try:[
    {id:"a1u14-l5-x1", after:1, type:"mcq", q:"What should you do with the job card before you plan your answers?", options:[
      {t:"Underline the words that show what they want, and plan evidence for each", ok:true, why:"Then every answer can speak to their needs."},
      {t:"Learn it by heart so that you can quote it back to them during the interview", why:"Quoting the card is not evidence."},
      {t:"Ignore it, since the questions will be the same for every job", why:"Answers work best when they are linked to this job."},
      {t:"Count the requirements and say you meet all of them", why:"A claim without evidence doesn’t convince."}]},
    {id:"a1u14-l5-x2", after:2, type:"match", q:"Match each interview question with its answer shape.", pairs:[
      ["“Tell me about yourself.”","Present, past, future, ending with this job","It is a short story of you that points to the job."],
      ["“Tell me about a time you…”","STAR, with “I”","A behavioral question needs a real story."],
      ["“What would you do if…?”","A plan in order: first, then, why","This shape fits a situational question."],
      ["“Tell me about a mistake.”","What happened, owning it, the fix, what you do now","It is honest and short, and it ends on what changed."],
      ["“What questions do you have for us?”","One or two real questions about the job","It shows interest and helps you decide."]]},
    {id:"a1u14-l5-x3", after:2, type:"mcq", q:"Which of these is a situational question?", options:[
      {t:"“Tell me about a time you missed an important deadline at work, and what happened next.”", why:"That asks about the past, so it is a behavioral question."},
      {t:"“What would you do if two team members asked for the same day off?”", ok:true, why:"It asks about a possible future situation."},
      {t:"“Tell me about yourself, starting with your current job.”", why:"That is an opening question."},
      {t:"“Why do you want this role, and why now?”", why:"That asks about your motivation."}]},
    {id:"a1u14-l5-x4", after:5, type:"mcq", q:"The interviewer asks a hard question, and Daniela needs a few seconds to think. What should she do?", options:[
      {t:"Start talking at once, even before she has an idea", why:"She may wander and lose the shape."},
      {t:"Say, “That’s a good question. Let me think for a second,” and pause", ok:true, why:"A holding phrase and a short pause are normal and look thoughtful."},
      {t:"Ask to skip the question and come back to it at the very end of the interview", why:"Most interviewers expect an answer now."},
      {t:"Look at her notes for a long time without saying anything", why:"A long silence with no signal can confuse the interviewer."}]},
    {id:"a1u14-l5-x5", after:12, type:"spot", q:"Tap the sentences in model answer 3 where Amara says the mistake was hers, or says what she does differently now.", ask:"says it was hers, or what she does now", parts:[
      {t:"“When the other guest arrived, we had no suite for them.", flag:false, why:"This says what happened."},
      " ",{t:"That was my mistake.", flag:true, why:"She owns it in plain words."},
      " ",{t:"I apologized to the guest myself.", flag:false, why:"This is part of the fix: what she did for that guest on the day. She said the mistake was hers one sentence earlier."},
      " ",{t:"Since then, I check the booking system before I promise anything.", flag:true, why:"This is what she does differently now."},
      " ",{t:"I added that step to our checklist for new staff.”", flag:true, why:"This is a change to the process, so others won’t make the same mistake."}]},
    {id:"a1u14-l5-x6", after:12, type:"mcq", q:"In model answer 4, why does Amara check on her team member after the call?", options:[
      {t:"To find out who was to blame for the customer’s anger", why:"The answer is about support, not blame."},
      {t:"Because a hard call can stay with a person, and a leader looks after the team", ok:true, why:"It shows she coaches and supports people, as the job card asks."},
      {t:"Because the company policy requires a written report after every phone call", why:"The answer doesn’t say this."},
      {t:"To make the answer longer, so that it fills the full minute the interviewer expects", why:"Every step in her plan has a reason."}]},
    {id:"a1u14-l5-x7", after:15, type:"mcq", q:"Femi’s review: answer 1 had a weak last line. In answer 2, the situation took 45 seconds and the actions were rushed. Which answer should he record again first?", options:[
      {t:"Answer 1, because the last line is the part people remember", why:"It matters, but it is a smaller problem."},
      {t:"Answer 2, because the action is the heart of a STAR answer", ok:true, why:"The interviewer scores what he did, and that part was rushed."},
      {t:"Both at once, in the same take", why:"One clear change at a time works better."},
      {t:"Neither of them, because one take of each answer is enough for a mock interview", why:"A second take on the weakest answer is good practice."}]}
   ],
   apply:{intro:"Hold a mock interview with a partner this week: a friend, a family member or a colleague. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"A five-question mock interview with a partner", how:[
       "Give your partner a job card (real or invented) and the five questions from this lesson.",
       "Ask them to read the questions in order and keep time.",
       "Answer out loud. Record only if you both agree.",
       "Ask your partner: “Which answer was clearest, and which one should I practice?”",
       "Afterward, write your notes. Don’t write names or private details."],
      write:"The job (short label)… My partner’s clearest answer… The answer to practice… What I will change…"}],
    proof:"A five-question mock interview with a partner, and one answer chosen to practice."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.4 “Practicing Your Delivery”", note:"How to practice out loud, in conditions like the real event."}]
  },
  /* ===================== LESSON 6 · Leading a role-played meeting ===================== */
  {id:"a1u14-l6", title:"Leading a meeting: a role-play", minutes:70,
   hook:{q:"Anita Williams Woolley and colleagues (2010) studied 699 people working in small groups. Which of these was linked to how well a group did across many tasks?", options:["The intelligence of the smartest member","How evenly members took turns speaking","How long the group had known each other","How loudly the leader spoke"], answer:1,
     reveal:"**How evenly members took turns speaking.** Social sensitivity and the share of women in the group mattered too. The average or highest intelligence of the members was not strongly linked to the result. Later studies have questioned how general the effect is, but a chair can always work on balance. In this lesson you lead a role-played meeting: you open it, handle four hard moments, and close it with a decision."},
   goals:[
     "Plan a meeting with a question, an outcome, a decision rule and times",
     "Open a meeting in about one minute",
     "Handle four common moments: a long talker, a quiet member, a side topic and a strong disagreement",
     "Close with a decision, owners and dates"
   ],
   learn:[
    {h:"The chair’s four moves", body:[
      {lead:"Units 11 and 13 showed how to lead a discussion and chair a meeting ({{leading-discussions}}, {{chairing-meetings}}). This lesson puts it all into one role-play."},
      "A [[meeting-chair|chair]] looks after the process, so the others can think about the content. The job has four moves:",
      {ol:["**Open:** why we are here, what we will leave with, the plan, how we will decide, and who does what.","**Guide:** keep to the question and the time.","**Include:** make sure the people who know something get heard, as well as the loudest.","**Close:** say the decision, who does what, and by when."]},
      "You will review this piece at the end of the lesson. Watch **connection**: did everyone get a turn? Watch **organization**: did the meeting move from opening to decision? Also listen for **voice and clarity**."
    ]},
    {h:"The role-play", body:[
      {ex:"Riverside Community Center, volunteer committee (all invented)\n\nThe summer festival’s budget has been cut by a third. Five activities were planned: a music stage, a children’s art tent, a food market, a sports tournament and a film night. Today the committee must decide which two to cut. The meeting has 30 minutes.\n\nRosa loves the music stage, and she talks a lot.\nKen is quiet. Last year he counted the visitors at each activity.\nAmaru is worried about parking, which is not on today’s agenda.\nEwa strongly wants to keep the children’s art tent.\n\nYou are the chair.", label:"The meeting"}
    ]},
    {h:"Your turn 1: plan the meeting", body:[
      {h:"Your turn 1"},
      "In your notes, write the agenda for this meeting in four lines: the question (as a question), the outcome, the plan with times, and the [[decision-rule|decision rule]]. Then add one ground rule and the roles (who takes notes, who keeps time).",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Question: Which two activities do we cut from the festival?\nOutcome: a decision, and who tells the people involved.\nPlan: 10 min, each person’s view · 10 min, compare the options against two criteria (visitors last year, cost) · 10 min, decide and agree next steps.\nDecision rule: consent: we go ahead unless someone has a serious objection they can explain.\nGround rule: one person at a time, short points.\nRoles: Ken takes notes; I keep time.", label:"Model agenda"},
      "Your decision rule may be different, such as a vote. Any rule works if you say it at the start. The two criteria matter most: they give the group a fair way to compare."
    ]},
    {h:"Opening in one minute", body:[
      "A good opening answers five questions in about a minute: why we are here, what we will leave with, the plan and the times, how we will decide, and who does what. Here is an opening for a different meeting.",
      {ex:"“Thanks for coming, everyone. We’re here to choose this year’s fundraising event for the school library. Last year’s book sale raised less than we hoped, so we want to try something new. By the end of this meeting, we’ll have one event and a date. First, ten minutes for ideas; please keep each one short. Then fifteen minutes to compare the top three, by cost and by how much each could raise. Then five minutes to decide. We’ll take a vote, and the majority wins. Paulo will take notes, and I’ll keep time, so you don’t have to watch the clock. One ground rule: let’s build on ideas before we criticize them. Who would like to start?”", label:"A one-minute opening for a parents’ group"},
      {tip:"Say the decision rule out loud. Many meetings go wrong because some people expect a vote and others expect the chair to decide."}
    ]},
    {h:"Your turn 2: open the meeting", body:[
      {h:"Your turn 2"},
      {lab:"speak", task:"a1u14-l6-s1", t:"Your turn 2: open the festival meeting", prompt:"You are the chair. Open the meeting on the card in about 60 seconds. Say why you are meeting and what the group will leave with. Give the plan with times and the two criteria. Say how the group will decide. Name the roles and one ground rule.", seconds:60, textLabel:"Your card", text:"**The meeting (invented):** Riverside Community Center volunteer committee. The festival budget has been cut by a third. There are five activities: a music stage, a children’s art tent, a food market, a sports tournament and a film night. The committee must decide which two to cut. The meeting has 30 minutes.\n\n**People:** Rosa, Ken, Amaru, Ewa.\n\n**Use your agenda from Your turn 1,** or this one: 10 min views · 10 min compare (visitors last year, cost) · 10 min decide · consent · Ken takes notes, you keep time · one person at a time, short points.\n\n**Your opening (about 60 seconds):** why we’re here · what we’ll leave with · the plan, times and criteria · how we’ll decide · roles and one ground rule.", rubric:["I said why we are meeting","I said what we will leave with","I gave the plan with times and the two criteria","I said how the group will decide","I named the roles and one ground rule","The opening took about 60 seconds"], model:"Good evening, everyone, and thanks for coming. We’re here because the festival budget has been cut by a third."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"“Good evening, everyone, and thanks for coming. We’re here because the festival budget has been cut by a third, so we can’t run all five activities. By eight o’clock, we’ll leave with a decision: which two activities we cut, and who tells the people involved. Here’s the plan. Ten minutes to hear what each of you thinks. Ten minutes to compare the options, using two questions: how many people came to each activity last year, and what does it cost? Then ten minutes to decide and agree on next steps. We’ll decide by consent: we go ahead unless someone has a serious objection they can explain. Ken has agreed to take notes, and I’ll keep time. One ground rule: one person speaks at a time, with short points, so everyone gets a turn. Let’s start.”", label:"Model opening (about 60 seconds)"}
    ]},
    {h:"The middle: four moments, four moves", body:[
      "Most meetings have at least one of these moments. Each one has a short, polite move.",
      {table:[["Moment","Move","Words you can use"],["Someone talks for a long time","Thank, sum up in one sentence, move on","“Thanks, Rosa. So your point is… Let’s hear from others.”"],["Someone with useful knowledge is quiet","Invite by name, with a reason","“Ken, you counted visitors last year. What did you see?”"],["A side topic","Put it on the [[discussion-parking-lot|parking lot]], and say when it returns","“Parking matters. Let’s put it first on next week’s agenda.”"],["A strong disagreement","Sum up both views fairly, then go back to the criteria","“Ewa, you want… Rosa, you want… Both are about bringing people in. So let’s check the numbers.”"]]},
      "To hear everyone quickly, you can also use a [[round-robin|round-robin]]: each person speaks once, in turn, before anyone speaks twice."
    ]},
    {h:"Closing well", body:[
      "Unit 13 showed that many meetings end without anyone saying what happens next. A good close takes about 30 seconds:",
      {list:["**The decision,** in one sentence: “We’ll cut the film night and the tournament.”","**Who does what, by when:** “Ken will tell the sports club by Friday.”","**What is parked,** and when it returns: “Parking is first on next week’s agenda.”","**Thanks,** with something specific: “That was a hard choice, and we made it together.”"]},
      {tip:"Before you close, test the decision: “Does anyone have a serious objection?” Then wait. A short silence gives people a real chance to speak."}
    ]},
    {h:"Your turn 3: the role-play", body:[
      {h:"Your turn 3"},
      "Now run the middle and the end of the meeting. Read each moment on the card, then say your reply as the chair. Keep recording from the first moment to the close, with a short pause where the others would speak.",
      "On the Lab page, tap “Show the whole card” before you press Record, so you can see all four moments and the close without scrolling back.",
      {lab:"speak", task:"a1u14-l6-s2", t:"Your turn 3: the role-played meeting", prompt:"You are the chair. In about 2 minutes, reply to the four moments on the card, one after another, then close the meeting. Sum up and move on from Rosa, invite Ken, park Amaru’s topic, and sum up Ewa’s and Rosa’s views before going back to the criteria. Close with the decision, who does what, and by when.", seconds:120, textLabel:"Your card", text:"**You are the chair.** Open the whole card before you record. Read each moment, then reply out loud. Don’t stop the recording.\n\n**Moment 1. Rosa** (has talked for three minutes): “…and that’s why the music stage is the heart of the festival, and the sound last year was amazing, and…”\n\n**Moment 2.** Ken hasn’t spoken. He counted visitors at each activity last year. (When you ask, he says: the film night and the sports tournament had the fewest visitors, and together they cost about a third of the budget.)\n\n**Moment 3. Amaru:** “Before we decide anything, can we talk about parking? It was a disaster last year.”\n\n**Moment 4. Ewa:** “I won’t agree to cutting the children’s tent. Families come for it.” **Rosa:** “But the music brings the crowds!”\n\n**Then close:** propose cutting the film night and the sports tournament · test for serious objections (there are none) · Ken tells the sports club by Friday · you send the notes, with parking, by Wednesday · thanks.\n\n**Your replies and close (about 2 minutes).**", rubric:["I thanked Rosa, summed up her point and moved the discussion on","I invited Ken by name, with a reason","I parked Amaru’s topic and said when it would come back","I summed up Ewa’s and Rosa’s views fairly and went back to the criteria","I closed with the decision, who does what, and by when","It took about 2 minutes"], model:"Rosa, thank you. So your point is that the music stage brings the biggest crowds."},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"“Rosa, thank you. So your point is that the music stage brings the biggest crowds, and the sound was great last year. I’ve got that. Let’s hear from others now, because we have ten minutes for this part.\n\nKen, you counted the visitors at each activity last year. What did the numbers show? … Thank you, Ken. That’s really useful.\n\nAmaru, parking is a real problem, and I don’t want to lose it. It isn’t on today’s agenda, so I’ll put it on our parking lot, and it will be the first item next week. Is that OK? … Thanks.”", label:"Model role-play, moments 1 to 3 (about 50 seconds)"}
    ]},
    {h:"The model: the disagreement and the close", body:[
      {ex:"“Ewa, Rosa, let me check I’ve understood you both. Ewa, you want to keep the children’s tent because families come for it. Rosa, you want to keep the music because it brings the crowds. Both of those are about bringing people in. So let’s go back to our two questions: how many came, and what does it cost? Ken’s numbers show that the film night and the tournament had the fewest visitors, and together they cost about a third of the budget.\n\nSo here’s a proposal: we cut the film night and the tournament, and we keep the music and the children’s tent. Does anyone have a serious objection? … No? Then that’s our decision. Ken will tell the sports club by Friday. I’ll send the notes, with the parking question, by Wednesday. Thank you all. That was a hard choice, and we made it together.”", label:"Model role-play, moment 4 and the close (about 70 seconds)"},
      "Notice that the chair never argues for one activity. The criteria and Ken’s numbers do that work, and both Ewa and Rosa keep what they care about most."
    ]},
    {h:"Review your take", body:[
      {ol:["Play your role-play take once as a listener. Did the meeting move from the first moment to a decision?","Check off the task rubric in the Lab.","Score three parts of the six-part rubric from lesson 1: **connection**, **organization**, and **voice and clarity**. Write one piece of evidence for each, with a time.","Mark your best take with the star. These three levels are your **meeting score**. You will use it in lessons 7 and 8."]},
      {ex:"Connection: 3. At 0:25 I invited Ken by name, with a reason.\nOrganization: 3. A reply to each moment, then a close at 1:30 with the decision, owners and dates.\nVoice and clarity: 2. Clear words, but I sped up in the close.", label:"A model meeting score"}
    ]},
    {h:"Online and hybrid meetings", body:[
      "In a [[hybrid-meeting|hybrid meeting]], people online are easy to forget. Say their names early and often: “Let’s start with the people online. Lan?” Read the chat out loud at each step, and ask online people to use the raise-hand button. If the sound is poor, sum up each point before you move on."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting with “So… what does everyone think?”","A one-minute opening with outcome, plan and decision rule"],["Letting the loudest person decide","Invite quiet members by name, with a reason"],["Following every side topic","Park it, and say when it returns"],["Taking sides as the chair","Sum up both views and go back to the criteria"],["Ending when time runs out","Close with the decision, owners and dates"]]}
    ]},
    {h:"Key words", body:[
      {terms:["meeting-chair","decision-rule","discussion-parking-lot","round-robin","hybrid-meeting"]}
    ]}
   ],
   try:[
    {id:"a1u14-l6-x1", after:0, type:"order", q:"Put the chair’s four moves in order.", items:[
      {t:"Open", why:"It covers why we are here, the outcome, the plan, the decision rule and the roles."},
      {t:"Guide", why:"Keep to the question and the time."},
      {t:"Include", why:"Bring in the people who know something."},
      {t:"Close", why:"It gives the decision, owners and dates."}]},
    {id:"a1u14-l6-x2", after:4, type:"mcq", q:"A chair opens: “Thanks for coming. We need to pick a new supplier today. Let’s go round and hear ideas, and Mei will take notes.” What is most clearly missing?", options:[
      {t:"How the group will decide, and the times", ok:true, why:"Without a decision rule and times, people may expect different things."},
      {t:"A joke to relax everyone before the first idea is heard", why:"A joke is optional, and it is not the main gap."},
      {t:"The purpose of the meeting", why:"She said it: pick a new supplier."},
      {t:"A note-taker", why:"Mei will take notes."}]},
    {id:"a1u14-l6-x3", after:7, type:"match", q:"Match each moment with the chair’s move.", pairs:[
      ["Someone talks for five minutes","Thank, sum up, move on","The move is short and polite."],
      ["A quiet member knows the numbers","Invite by name, with a reason","The reason makes it easy to speak."],
      ["Someone raises a topic not on the agenda","Park it and say when it returns","It is kept, not lost."],
      ["Two people strongly disagree","Sum up both views, then go back to the criteria","The criteria give a fair way to decide."]]},
    {id:"a1u14-l6-x4", after:7, type:"mcq", q:"Hamid hasn’t spoken. He runs the café that the festival uses. Which invitation is best?", options:[
      {t:"“Hamid, you’re very quiet today. Are you OK?”", why:"It points at his silence, not his knowledge."},
      {t:"“Hamid, you run the café. Which activities brought you the most customers?”", ok:true, why:"It uses his name, a reason and a clear question."},
      {t:"“Does anyone else want to say anything before we move on?”", why:"Quiet people often stay quiet after an open question."},
      {t:"Wait until he decides to speak on his own, since some people prefer to listen first", why:"He may never speak, and the group would lose what he knows."}]},
    {id:"a1u14-l6-x5", after:7, type:"mcq", q:"Ewa and Rosa disagree strongly. What should the chair do first?", options:[
      {t:"Choose the better argument and decide for the group, so that the meeting can end on time", why:"That isn’t the decision rule they agreed, and the chair would be taking sides."},
      {t:"Sum up both views fairly, then go back to the agreed criteria", ok:true, why:"Both feel heard, and the criteria give a fair way forward."},
      {t:"Ask them to discuss it after the meeting", why:"The meeting exists to make this decision."},
      {t:"Move to a vote at once", why:"A vote may be the rule, but it comes after the views and the criteria are heard."}]},
    {id:"a1u14-l6-x6", after:8, type:"mcq", q:"Which close does everything the lesson asks for?", options:[
      {t:"“Great meeting, everyone. See you next week!”", why:"It has no decision, no owners and no dates."},
      {t:"“We’ll cut the film night and the tournament. Ken tells the sports club by Friday; I send notes by Wednesday; parking is first next week. Thanks.”", ok:true, why:"It has the decision, owners, dates, the parked topic and thanks."},
      {t:"“I think we mostly agree on most things, so let’s talk about it again soon, maybe next week or the week after, and see how everyone feels about the festival by then.”", why:"It has no clear decision or next step."},
      {t:"“Ken, can you sort out the rest?”", why:"It gives one person everything, with no clear task."}]},
    {id:"a1u14-l6-x7", after:13, type:"mcq", q:"Three people join a hybrid meeting online. What helps them most?", options:[
      {t:"Say their names early, read the chat out loud, and ask them to use the raise-hand button", ok:true, why:"People online are easy to forget; these steps bring them in."},
      {t:"Talk only to the people in the room, and send the people online a copy of the full notes afterward, so they still know what was decided", why:"Then they can’t take part."},
      {t:"Ask everyone in the room to speak faster so the meeting ends sooner", why:"Faster speech is harder to hear online."},
      {t:"Turn off the camera in the room to save bandwidth", why:"The people online would lose what they can see."}]}
   ],
   apply:{intro:"Chair or co-chair one real meeting this week, even a short one: a team check-in, a family plan, a club decision. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Open and close one meeting", how:[
       "Before the meeting, write the question, the outcome, the plan with times and the decision rule.",
       "Open with those four things and one ground rule.",
       "During the meeting, invite one quiet person by name, with a reason.",
       "Close with the decision, who does what, and by when.",
       "Afterward, note what went well. Don’t write names or private details."],
      write:"The meeting (short label)… My question and outcome… My decision rule… Who I invited, and why… The decision and next steps…"}],
    proof:"One real meeting opened with an outcome and a decision rule, and closed with owners and dates."},
   read:[{book:"commprac", where:"Chapter 16 “Group Communication & Decision-Making”, Section 16.4 “Decision-Making”", note:"How groups make decisions, and the ways they can do it."}]
  },
  /* ===================== LESSON 7 · Self-review with the rubric ===================== */
  {id:"a1u14-l7", title:"Reviewing your recordings with the rubric", minutes:70,
   hook:{q:"In 2004, David Dunning, Chip Heath and Jerry Suls reviewed research on how well people judge their own skills. What did they find?", options:["Self-ratings match real performance very closely","Self-ratings and real performance are linked only moderately, or weakly","People almost always underrate themselves","Self-ratings are accurate once people are adults"], answer:1,
     reveal:"**Only moderately, or weakly.** They described the link as “moderate to meager” in many areas. Sometimes other people predicted a person’s results better than the person did. This doesn’t mean you can’t judge yourself. It means you need help: a recording, a rubric with clear levels, evidence, and a second listener. This lesson shows how to use all four on your portfolio pieces."},
   goals:[
     "Review a long recording in three focused listens",
     "Score each rubric part with evidence and a time",
     "Get useful feedback from a partner and compare it with your own scores",
     "Turn your scores into one priority and an if–then plan"
   ],
   learn:[
    {h:"Why judging yourself is hard", body:[
      {lead:"[[self-assessment|Self-assessment]] means judging your own work. Speakers find it especially hard, because they hear their talk from the inside."},
      "While you speak, you know what you meant to say, so you hear your plan, not your talk. And many people find their own recorded voice uncomfortable at first (Unit 1). Both pull your judgment away from what the listeners heard.",
      "Three things bring your self-view closer to reality, or improve your [[self-assessment-calibration|calibration]]:",
      {list:["**A recording,** so you hear the talk from the outside.","**Evidence for every level:** what you heard, and when.","**A second listener,** so you can compare their levels with yours."]}
    ]},
    {h:"Three listens for a long recording", body:[
      "Unit 1 taught the “three listens” method. For a 4 to 6 minute talk, adapt it like this. Keep a notes page open and write the time of anything you notice.",
      {ol:["**As a listener.** Don’t stop the recording. Afterward, say the main idea in one sentence. Note any time when your own attention dropped.","**With the rubric.** Listen for two or three parts only. For each one, write evidence with a time, then choose the level.","**For delivery.** Check the Lab’s words per minute and possible fillers. Then listen to the opening, the closing and one point in the middle. If you have a video, watch it once with the sound off for body and presence."]},
      {tip:"Do the three listens on different days if you can. After a break, you hear the talk more like a listener does."}
    ]},
    {h:"Evidence notes", body:[
      "An evidence note has three parts: the rubric part, what you heard with its time, and then the level. Here is Leila’s review of her informative talk on choosing running shoes. Her take was audio only.",
      {table:[["Part and level","Evidence (time)"],["Content: 3","Main idea at 0:20: “three questions to ask before you buy”. Each point has an example."],["Organization: 3","Preview at 0:25; “first”, “second”, “third”; summary and last line at 4:10."],["Voice: 2","About 160 words per minute in point 2 (2:00 to 2:50); “um” before 4 of 6 numbers."],["Body: not scored","Audio only."],["Connection: 2","Examples use “you”, but no check of understanding."],["Language: 3","Short sentences; explains “cushioning” the first time she uses it."]]},
      {key:"Evidence first, then the level. If you can’t write the evidence, you aren’t ready to choose the level."}
    ]},
    {h:"Your turn 1: score an excerpt", body:[
      {h:"Your turn 1"},
      "Pedro gives an informative talk to a group of retired people at a library. Here is his first minute. In your notes, give levels for **organization**, **connection** and **language**, each with one piece of evidence.",
      {ex:"“How many of you have lost photos when a phone broke? … Quite a few hands. Losing photos is awful. OK, so, a NAS is basically a small server on your home network, and you can also do cloud sync, which is incremental, so it only uploads changes. My NAS has two drives in RAID 1, which I really recommend. You can set it up in about an hour if you know the admin panel. The cloud is easier, but there’s the subscription, and the privacy question, and the free tiers are small. Anyway, the main thing is to have a backup.”", label:"Pedro’s first minute"},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1.**",
      {list:["**Organization: 2, Developing.** The opening question gets attention. But there is no purpose or preview, and the talk jumps from the home server to the cloud with no signposts. The main idea comes last: “the main thing is to have a backup.”","**Connection: 2, Developing.** The opening question links to the listeners’ own lost photos. After that, he talks about his own setup, not what these listeners need, and there is no check.","**Language: 1, Not yet.** “NAS”, “server”, “incremental”, “RAID 1”, “admin panel” and “tiers” are not explained. Most of these listeners would lose the thread."]},
      "If you gave organization a 1, look again at the opening: it does get attention, which is a sign of level 2. The clearest problem is language, so that is where Pedro should start."
    ]},
    {h:"A second listener", body:[
      "A [[feedback-partner|feedback partner]] is a person who listens to your recordings and gives specific feedback, and you do the same for them. Choose someone who will be honest and kind. They don’t need to be an expert.",
      "John Hattie and Helen Timperley (2007) reviewed research on feedback in learning. They found that feedback can have a strong effect, but that some feedback helps and some does not. In their model, useful feedback answers three questions:",
      {table:[["Question","Ask your partner"],["Where am I going?","“Here are the two rubric parts I’m working on.”"],["How am I going?","“What did you hear for those parts? Where?”"],["Where to next?","“What one thing should I change next time?”"]]},
      {list:["**Give your partner the rubric,** and ask them to score two or three parts.","**Compare their levels with yours.** Where you differ by a whole level, listen to that part again together.","**When you give feedback,** use the SBI shape from Unit 7: the situation (the time in the recording), the behavior (what you heard) and the impact on you as a listener ([[sbi-feedback]]).","**When you receive it,** listen, thank them, ask for an example, and decide later what to use ({{feedback-conversations}})."]}
    ]},
    {h:"Your turn 2: make feedback useful", body:[
      {h:"Your turn 2"},
      "A partner wrote these comments on a persuasive talk. In your notes, rewrite each one so it answers “How am I going?” with evidence, and “Where to next?” with one change.",
      {ol:["“It was good.”","“Too fast.”","“Your ending was weak.”","“Be more confident.”"]},
      "Model rewrites are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2** (models; yours will be different):",
      {ol:["“Your need step was strong: the three numbers at 1:10 made the problem clear. Next time, keep that and give the plan the same kind of detail.”","“In the plan, from 2:00 to 2:40, I lost two of the steps. Next time, pause after each step.”","“At 5:20 you said ‘So, yeah, that’s it.’ I didn’t know what you wanted me to do. Next time, end with the action: what, where and by when.”","“You looked at your notes for most of the objection, from 3:30 to 4:10. Next time, learn the first sentence of that part, and look up while you say it.”"]},
      "Check that each rewrite names a time or a moment, and one change."
    ]},
    {h:"From scores to one priority", body:[
      "You scored three parts of each piece when you reviewed it in lessons 3, 4, 5 and 6. Put those levels side by side and look for a pattern. Here is Leila’s portfolio sheet. A dash means she didn’t score that part.",
      {table:[["Part","Talks · interview · meeting"],["Content","3, 3 · 3 · –"],["Organization","3, 2 · 2 · 3"],["Voice and clarity","2, 2 · 2 · 3"],["Connection","2, 3 · 3 · 2"],["Language","3, 3 · 3 · 3"]]},
      "Voice and clarity scored 2 in three of the four pieces. In each one, the evidence was the same: she sped up and said “um” before numbers. That pattern is her priority.",
    ]},
    {h:"Choosing your priority", body:[
      "Use four tests to choose a priority:",
      {list:["**Low:** the part scores 1 or 2.","**Repeated:** it shows up in more than one piece.","**Useful:** it matters for the speaking you do most.","**Doable:** you can practice it this week."]},
      {key:"Choose one priority, not six. One clear change you can hear is worth more than a long list."}
    ]},
    {h:"An if–then plan", body:[
      "Unit 10 showed that a plan for when and where makes action more likely ([[implementation-intention|implementation intention]]). Turn your priority into one “if–then” sentence:",
      {ex:"“If a number is coming, then I pause, and say it slowly.”\n“If I start a talk, then I say my preview before 30 seconds.”\n“If I finish a point, then I look up and say a signpost before the next one.”", label:"If–then plans"},
      "You will write your own in Your turn 3."
    ]},
    {h:"Your turn 3: your sheet, priority and plan", body:[
      {h:"Your turn 3"},
      "Now do this for your own four pieces. You don’t need to listen to whole talks again: use the scores from your reviews in lessons 3 to 6. In your notes:",
      {ol:["**Fill your portfolio sheet.** Make a table like Leila’s: one row for each rubric part, one column for each piece. Copy in your levels, with a dash for any part you didn’t score.","**Check one doubt.** If a level feels unsure, play only that part of the take again, a minute or two, and write the evidence.","**Choose one priority** with the four tests: low, repeated, useful, doable. Write one line for each test.","**Write one if–then sentence** for that priority."]},
      "Skipped a review? Score that piece now on three parts, from its first two minutes only. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Low: voice and clarity is 2 in three of my four pieces.\nRepeated: in all three, I sped up and said “um” before numbers.\nUseful: I give numbers in every team update.\nDoable: I can practice pausing before numbers this week.\nPriority: voice and clarity, pausing before numbers.\nIf–then: “If a number is coming, then I pause, and say it slowly.”", label:"Model: Leila’s priority and plan"},
      "Check that your priority passes all four tests, and that your if–then sentence names a moment (“If…”) and one action you can hear (“then…”). Keep both. You will use them in Your turn 4 and again in lesson 9."
    ]},
    {h:"Your turn 4: record the change", body:[
      {h:"Your turn 4"},
      "Record the first minute of the talk you chose again, with the change from your if–then plan.",
      {lab:"speak", task:"a1u14-l7-s1", t:"Your turn 4: the first minute, again", prompt:"Record the first 60 seconds of your informative or persuasive talk again, with your one change from your if–then plan. Get attention with your first sentence, make your purpose clear within 30 seconds, preview your points, and make the change easy to hear.", seconds:60, textLabel:"Your card", text:"**Before you record,** write your if–then plan at the top of your planning card, for example: “If a number is coming, then I pause and say it slowly.”\n\n**Your first minute (about 60 seconds):** attention line · purpose and why it matters to these listeners · preview of your points · the start of point 1.\n\n**After you record,** go back to the lesson. The next card links to the Lab pages for lesson 3 and lesson 4, where your old take is. Play it, then this one. Listen only for your one change.", rubric:["My first sentence got attention","My purpose was clear within 30 seconds","I previewed my main points","I made the one change I chose, and I can hear it","It took about 60 seconds"], model:"Who here has bought running shoes that hurt after a week? Today I’ll give you three questions to ask before you buy."},
      "Then play your old take: the links are on the next card."
    ]},
    {h:"Your turn 4: find your old take", body:[
      "Your old take is on the Lab page where you recorded it: lesson 3 for the informative talk, lesson 4 for the persuasive talk. Open the one you chose, scroll down to your takes, and play the first minute of your ★ best take. Then play the take you just recorded. Listen only for your one change.",
      "**Lesson 3, your informative talk:**",
      {lab:"speak", task:"a1u14-l3-s1", t:"Lesson 3: your informative talk", prompt:"Give your informative talk from your planning card, in 4 to 5 minutes. Get attention, give your purpose and preview your points. Give two or three main points, each with support, and signpost each move. Link to your listeners and check understanding once. Close with a summary and a clear last line.", seconds:300, textLabel:"Your card", text:"**Purpose:** To inform… how… (one sentence)\n\n**Opening (about 40 seconds):** attention line · why it matters to these listeners · preview of my points\n\n**Point 1 (about 1 minute):** keyword · example, number, analogy or story\n\n**Point 2 (about 1 minute):** keyword · support\n\n**Point 3 (optional, about 1 minute):** keyword · support\n\n**Check (about 15 seconds):** one question for listeners\n\n**Closing (about 25 seconds):** short summary · last line, written in full\n\n**No topic yet? Use Inés’s notes:** plan a week of meals so less food goes in the trash · 1 plan from the fridge (photo on Sunday) · 2 cook once, eat twice (chicken → soup) · 3 store and label (clear boxes, tape with what and when) · last line: “Tonight, open your fridge and take one photo.”", rubric:["In the first 40 seconds, I got attention, gave my purpose and previewed my points","I gave two or three main points, with a signpost at each move","Each main point had an example, a number, an analogy or a story","I linked the topic to my listeners and checked their understanding once","I closed with a short summary and a clear last line","The talk took 4 to 5 minutes"], model:"Hands up if you’ve ever found something in your fridge that you forgot you bought. Me too."},
      "**Lesson 4, your persuasive talk:**",
      {lab:"speak", task:"a1u14-l4-s1", t:"Lesson 4: your persuasive talk", prompt:"Give your persuasive talk from your planning card, in 5 to 6 minutes. Get attention and state your claim. Show the need with evidence your listeners can check. Give your plan and answer one objection fairly. Help listeners picture the result. End with one specific action and a clear last line.", seconds:360, textLabel:"Your card", text:"**Claim:** (one sentence that reasonable people could disagree with)\n\n**Attention (about 35 seconds):** first line in full · my claim\n\n**Need (about 75 seconds):** the problem · evidence listeners can check\n\n**Satisfaction (about 90 seconds):** my plan · how it solves the problem\n\n**Objection (about 45 seconds):** name it fairly · agree with what is true · answer · back to my claim\n\n**Visualization (about 45 seconds):** the future with the plan · and without it\n\n**Action (about 40 seconds):** one specific step, with when and where · last line in full\n\n**No topic yet? Use Inés’s notes:** a free Friday gym night for teenagers · nothing open after 6 p.m. on Fridays; our survey of 30 families: 22 want a Friday activity · gym 7–10 p.m., one staff member and two trained volunteers · objection: “Who pays?” → lights and one staff member; volunteers from the parents’ group · picture teens inside, parents who know where they are · action: sign the request before the board meets next month · last line: “Let’s give them somewhere to go.”", rubric:["I got attention and stated my claim in the first 40 seconds","I showed the need with evidence my listeners can check","I gave a clear plan and answered one objection fairly","I helped listeners picture the result, with and without the plan","I ended with one specific action and a clear last line","The talk took 5 to 6 minutes"], model:"Think back to your first week here. Do you remember the moment you needed something simple, and had no idea who to ask?"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 4", body:[
      {ex:"“Who here has bought running shoes that hurt after a week? … I have. Twice. Today I’ll give you three questions to ask before you buy, so your next pair feels good from the first run. First, what kind of ground do you run on? Second, how does your foot land? And third, how does the shoe feel at the end of the day, not the start? Let’s take the first question. If you run on roads, you need more cushioning: soft material under your heel. A road shoe might weigh … about two hundred and fifty grams. A trail shoe weighs … about three hundred grams, and it has a deeper grip on the bottom, for mud and stones. So before anything else, think about where you run.”", label:"Model: Leila’s first minute, with pauses before the numbers"},
      "Leila’s change was to pause before each number. Listen for your own change only. If you can hear it, keep the habit in every recording from now on."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Scoring from memory of how it felt","Score the recording, with evidence and times"],["Reviewing only once, right after recording","Three listens, on different days if possible"],["Asking a partner “Was it OK?”","Ask about two rubric parts: what did you hear, and where?"],["Arguing with feedback","Listen, thank, ask for an example, decide later"],["Choosing five things to fix","One priority, one if–then plan"]]}
    ]},
    {h:"Key words", body:[
      {terms:["self-assessment","self-assessment-calibration","feedback-partner","sbi-feedback","implementation-intention"]}
    ]}
   ],
   try:[
    {id:"a1u14-l7-x1", after:0, type:"mcq", q:"What does the research by Dunning, Heath and Suls suggest for reviewing your own talks?", options:[
      {t:"You can’t judge yourself at all, so only experts should score talks", why:"Self-review can work, with help."},
      {t:"Use recordings, evidence and a second listener", ok:true, why:"They found self-ratings were only moderately or weakly linked to performance."},
      {t:"Trust your feeling right after the talk, because it is usually right", why:"That feeling is often far from what listeners heard."},
      {t:"Always rate yourself one level lower than you think, just to be safe", why:"Guessing low is still guessing. Evidence is better."}]},
    {id:"a1u14-l7-x2", after:1, type:"order", q:"Put the three listens for a long recording in order.", items:[
      {t:"As a listener: say the main idea in one sentence", why:"First, hear it as the audience did."},
      {t:"With the rubric: two or three parts, evidence and times", why:"Then score, with evidence."},
      {t:"For delivery: pace, fillers, opening, closing, and video with the sound off", why:"Finally, check how it sounded and looked."}]},
    {id:"a1u14-l7-x3", after:2, type:"spot", q:"Tap the review notes that give real evidence.", ask:"real evidence", parts:[
      {t:"“Organization: preview at 0:25, three points.”", flag:true, why:"It says what was heard, and when."},
      " ",{t:"“Voice: felt nervous.”", flag:false, why:"It is a feeling, not something a listener can hear."},
      " ",{t:"“Connection: no check of understanding.”", flag:true, why:"It names a clear thing that was missing."},
      " ",{t:"“Language: pretty good overall.”", flag:false, why:"It is vague. What was good, and where?"},
      " ",{t:"“Voice: about 160 words per minute from 2:00 to 2:50.”", flag:true, why:"It is a measured fact with a time."}]},
    {id:"a1u14-l7-x4", after:5, type:"match", q:"Match each partner question with the feedback question it answers.", pairs:[
      ["“I’m working on my opening and my pace.”","Where am I going?","It states the goal."],
      ["“What did you hear in my opening? Where did I rush?”","How am I going?","It asks about progress, with evidence."],
      ["“What one thing should I change next time?”","Where to next?","It asks for the next step."]]},
    {id:"a1u14-l7-x5", after:5, type:"mcq", q:"Hyun-woo’s partner says, “You rushed the plan.” Hyun-woo thinks he didn’t. What should he do first?", options:[
      {t:"Explain why the partner is wrong", why:"Arguing makes partners stop giving honest feedback."},
      {t:"Thank them and ask, “Where did you hear it?”, then listen to that part together", ok:true, why:"Listen, thank, ask for an example, decide later."},
      {t:"Find a new partner who agrees with him", why:"Then he loses the second view that helps calibration."},
      {t:"Accept it without listening to the part again, and change his whole talk to be slower everywhere", why:"Check the evidence before deciding what to change."}]},
    {id:"a1u14-l7-x6", after:9, type:"mcq", q:"Babajide’s sheet: organization 2 in all four pieces; language 1 in one piece only; everything else 3. Which priority fits the lesson best?", options:[
      {t:"Organization, because it is low in every piece", ok:true, why:"It is low and repeated, so it is a pattern worth one clear plan."},
      {t:"Language, because it has the single lowest score", why:"It is worth a look, but it appeared only once. Organization is a pattern."},
      {t:"All six parts equally, so that nothing is left out of the plan", why:"One priority works better than six."},
      {t:"Body and presence, because it is easy", why:"It already scores 3."}]},
    {id:"a1u14-l7-x7", after:10, type:"mcq", q:"Which is an if–then plan?", options:[
      {t:"“I will be a better speaker this year.”", why:"It has no situation and no action."},
      {t:"“If I reach the end of a point, then I pause and say a signpost.”", ok:true, why:"It has a clear situation and a clear action."},
      {t:"“Speaking is important for my career and my future in many different ways.”", why:"It is a reason, not a plan."},
      {t:"“I should stop saying ‘um’.”", why:"It has no situation, and no action to do instead."}]}
   ],
   apply:{intro:"Find a feedback partner this week, and swap one recording each. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Swap one recording with a partner", how:[
       "Ask a friend, a classmate or a colleague to be your feedback partner. Offer to do the same for them.",
       "Choose one recording each. Share it only if you are both comfortable.",
       "Give each other two rubric parts to listen for.",
       "Give feedback with a time, what you heard, and one change.",
       "Compare their levels with yours. Note where you differed by a whole level."],
      write:"My two parts… My partner’s evidence… Where we differed… My one change… My if–then plan…"}],
    proof:"Feedback from a partner on two rubric parts, compared with your own levels, and one if–then plan."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.4 “Practicing Your Delivery” (“Practice Your Speech by Recording Yourself”)", note:"What to listen and watch for when you review a recording."}]
  },
  /* ===================== LESSON 8 · Before and after ===================== */
  {id:"a1u14-l8", title:"Before and after: your whole track", minutes:60,
   hook:{q:"You want to know how much your speaking has changed since Unit 1. Which comparison tells you most?", options:["Your newest talk next to a famous speaker’s talk","Your Unit 1 self-introduction next to the same self-introduction recorded today","Your newest talk next to a model answer","Two different talks recorded on the same day"], answer:1,
     reveal:"**The same task, then and now.** A famous speaker or a model answer shows where you might go, not how far you have come. Two different tasks can’t be compared fairly. In this lesson you record your Unit 1 self-introduction again, with the same prompt and the same checklist, and compare it with your Unit 1 take. Then you look across all your recordings and write a short portfolio page."},
   goals:[
     "Find and listen to your starting and final recordings from the whole track",
     "Compare two takes fairly: same task, same conditions, same rubric",
     "Record the Unit 1 self-introduction again and compare it with your Unit 1 take",
     "Write a portfolio page with strengths, evidence and two goals"
   ],
   learn:[
    {h:"Your track portfolio: Units 1 to 7", body:[
      {lead:"Every unit of this track began and ended with the same short task. Together, those pairs are the backbone of your [[speaking-portfolio|speaking portfolio]]."},
      {table:[["Unit","Starting and final task"],["1 How communication works","A two-minute self-introduction"],["2 Listening well","Summarize a short talk for a friend"],["3 Your voice","Read the garden notice aloud"],["4 Clear speech","Read a short news brief"],["5 Body, face and space","Explain a task or a route"],["6 Conversation","A coffee-break chat"],["7 Difficult conversations","Raise a problem directly"]]}
    ]},
    {h:"Your track portfolio: Units 8 to 14", body:[
      {table:[["Unit","Starting and final task"],["8 Planning what you say","Advice for newcomers"],["9 Explaining and informing","Explain a shared bike system"],["10 Persuasion and rhetoric","Persuade neighbors to try a repair café"],["11 Argument, discussion and debate","Give your view on a question"],["12 Stories, impromptu speaking and nerves","A plan that changed"],["13 Speaking at work and online","An interview answer"],["14 This unit","Recommend one thing (lessons 1 and 9)"]]},
      "To hear a pair, open the final task’s Speaking Lab link in that unit’s last lesson. The Lab plays your starting take next to your final take. It keeps your first take, your best take and your ten latest takes for each task, in this browser on this device. If you skipped some recordings, that’s fine: compare the pairs you have."
    ]},
    {h:"A fair comparison", body:[
      "A comparison is only fair if the only thing that changed is you. Keep the rest the same:",
      {list:["**The same task:** the same prompt and the same length.","**The same conditions:** the same device and microphone, and a similar quiet place.","**The same rubric:** the task’s own checklist, and the six-part rubric from lesson 1.","**The same way of listening:** the three listens from Unit 1, for both takes."]},
      "For an extra check, try a [[blind-comparison|blind comparison]]. Ask a partner to listen to both takes without knowing which is older. Then ask which one is clearer, and why. If they pick your new take without knowing, that is strong evidence of progress."
    ]},
    {h:"Your turn 1: Unit 1, again", body:[
      {h:"Your turn 1"},
      "Now record the very first task of the track again: the same prompt and the same checklist as in Unit 1. Before you record, plan for one minute, as you learned in Unit 1. Write a one-sentence purpose (“After I speak, the group will know…”), think about who is listening, and choose a few keywords. Don’t write a script.",
      {lab:"speak", task:"a1u14-l8-s1", compare:"a1u1-l1-s1", t:"Unit 1 again: the two-minute self-introduction", prompt:"Introduce yourself to a new group: a class, a team or a club. Say who you are and what you do. Share one thing you enjoy, with a detail people will remember. Say what you hope to get from the group, and end with a clear closing line. Speak clearly, for about two minutes. You can use made-up details if you prefer.", seconds:120, rubric:["I said who I am in the first few sentences","I gave at least one detail people could remember","I said what I hope to get from the group","I ended with a clear closing line, not a trailing “so… yeah”","On playback, I could understand every word"], model:"Hi, everyone. I’m Sione, and I test the water that comes out of your faucets."},
      "The Lab will play your Unit 1 starting take (your best take of it, or else the latest) next to this one. No Unit 1 take on this device? Record today’s take anyway: the card before Your turn 2 explains what to do.",
      "A model and a guide for comparing are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"“Hi, everyone. I’m Sione, and I test the water that comes out of your faucets. I’m a lab technician at the city’s water treatment plant. Every day, I check about forty samples from all over the city. So if you had a glass of water this morning and didn’t think about it at all, that’s my job going well.\n\nI grew up on a small island, in a big family, where every weekend meant a long walk up the hill behind our village. When I moved here for work, I stopped walking. I stopped doing much outside at all, to be honest. Then last month I saw your poster at the library: ‘Saturday hikes, all levels welcome.’ I read the words ‘all levels’ three times.”", label:"Model self-introduction, by Sione, part 1 (about 55 seconds)"}
    ]},
    {h:"The model: why Sione joined", body:[
      {ex:"“So that’s why I’m here. I want to get outside again, and I’d like to see more of the hills around the city with people who know them. I’m fit enough for an easy walk, but please be patient with me on the steep parts for the first few weeks. I also hope to learn how to read a map properly. On the island, we just followed the goats.\n\nOutside work and walking, I cook. Every Sunday I make a big pot of something for my neighbors, so if you ever need someone to bring food on a long hike, I’m your person.\n\nThank you for the welcome. I’m looking forward to Saturday, and to learning the hills from all of you.”", label:"Model self-introduction, part 2 (about 65 seconds)"},
      "Your introduction will be different. Play your Unit 1 take first, then today’s take, and check off the checklist for each."
    ]},
    {h:"If you have no Unit 1 take", body:[
      "Your Unit 1 recording plays beside today’s take on the Lab page. It only plays if you recorded it in this browser on this device, because takes stay where you recorded them.",
      "If you didn’t record in Unit 1, or your take is on another device, that’s fine. Record today’s take anyway. Listen to it with the rubric, and mark it with the star. It is your new starting point: in a few months, record the same task on this Lab page again and compare the two.",
      {tip:"Don’t record the Unit 1 task again today just to have a “before” take. A take from today can’t show how far you have come since Unit 1."}
    ]},
    {h:"Your turn 2: compare your two takes", body:[
      {h:"Your turn 2"},
      "In your notes, compare your Unit 1 take and today’s take in four lines:",
      {ol:["**The Unit 1 checklist:** how many of the five points can you hear in each take?","**The six-part rubric:** a level for each part, then and now. Leave out body and presence if you have no video.","**The Lab’s numbers:** the length, the words per minute and the possible fillers for each take.","**One sentence** that says what changed most."]},
      "**No Unit 1 take?** Do the “now” side only: the checklist, a level for each part, and the Lab’s numbers for today’s take. If you kept Unit 1 notes, such as your checklist score, use them for “then”. For the last line, write the one thing you most want to hear change in your next take.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Checklist: Unit 1 take, 2 of 5 (who I am; clear words). Today, 5 of 5.\nRubric, then → now: content 1 → 3 · organization 1 → 3 · voice 2 → 3 · connection 2 → 3 · language 2 → 3 · body: not scored (audio only).\nLab: length 1:10 → 1:58 · about 170 → 140 words per minute · 14 → 4 possible fillers.\nWhat changed most: my introduction now has a shape and a detail people remember, and I give listeners time to hear it.", label:"Model comparison, by Sione"},
      "Check that every line of yours compares the **same** thing in both takes. If one level went down, write it too. It shows you what to practice.",
      {ex:"Checklist: today, 4 of 5 (no clear closing line).\nRubric now: content 3 · organization 2 · voice 3 · connection 3 · language 3 · body: not scored.\nLab: 1:52 · about 145 words per minute · 5 possible fillers.\nNext take: a real closing line, not “so, yeah”.", label:"Model without a Unit 1 take"}
    ]},
    {h:"What change sounds like", body:[
      "Some changes are easy to hear after a few months: a clearer opening, a preview, signposts, a real last line, fewer fillers in key facts, a calmer pace. Others take longer, such as a habit of rushing when nervous, or a voice that drops at the end of sentences.",
      {list:["**An accent is not something to “fix”.** Unit 4 showed that the goal is to be understood. If your accent sounds the same but every word is clear, that is success.","**Progress is uneven.** One part may jump while another stays the same. That is normal.","**If you hear little change,** check the conditions first: same task, same device, same rubric. Then choose one priority, as in lesson 7, and record again in a month."]},
      {key:"Compare yourself with your earlier self, not with anyone else. The question is: is today’s take clearer than the first?"}
    ]},
    {h:"Your turn 3: your portfolio page", body:[
      {h:"Your turn 3"},
      "In your own notebook or notes app, write a one-page summary of your portfolio. Keep it private unless you choose to share it.",
      {ol:["**Three strengths,** each with evidence from a recording: which piece, and the time if you can.","**Two goals,** each linked to a rubric part, with the evidence that shows you need it.","**The recording you are proudest of,** and why.","**A date** to record the Unit 1 self-introduction again."]},
      "A model page is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Strengths\n1. I preview my points. All four portfolio pieces had a preview in the first 30 seconds.\n2. I answer objections fairly. Persuasive talk, 3:10: I named the cost worry and answered it with numbers.\n3. I bring quiet people in. Meeting role-play, 0:25: I invited Ken by name, with a reason.\nGoals\n1. Voice: pause before numbers. I sped up and said “um” before numbers in three of four pieces.\n2. Connection: one check of understanding in every informative talk. My informative talk had none.\nProudest of: my persuasive talk, final take. My voice slowed down for the ask, and I can hear that I meant it.\nRecord again: the first Sunday of next month.", label:"Model portfolio page"},
      "Check that every strength and goal points to a recording. A portfolio page without evidence is just a list of hopes."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Comparing two different tasks","The same task, then and now"],["Recording on a different device in a noisy place","The same conditions as the first take"],["Listening only for what’s still wrong","Note what improved too, with evidence"],["Judging your accent","Judge clarity: was every word understood?"],["Deleting your first take","Keep it: it is your starting point"]]}
    ]},
    {h:"Key words", body:[
      {terms:["speaking-portfolio","blind-comparison","speaking-baseline"]}
    ]}
   ],
   try:[
    {id:"a1u14-l8-x1", after:1, type:"mcq", q:"Where are your Speaking Lab takes kept?", options:[
      {t:"In this browser, on this device", ok:true, why:"They are never uploaded, so use the same browser and device to find them."},
      {t:"In an online account that every device can open", why:"The Lab doesn’t upload recordings."},
      {t:"Nowhere: each take is deleted after you listen", why:"The Lab keeps your first take, your best take and your ten latest takes for each task."},
      {t:"In your phone’s photo and video gallery, next to your other recordings", why:"They stay inside the browser’s own storage."}]},
    {id:"a1u14-l8-x2", after:2, type:"sort", q:"Sort each choice into fair or unfair for a before-and-after comparison.", buckets:["Fair","Unfair"], items:[
      {t:"The same prompt both times", b:0, why:"It is the same task, so the change is in you."},
      {t:"A laptop microphone the first time, a headset the second", b:1, why:"The sound may change because of the microphone."},
      {t:"The same checklist for both takes", b:0, why:"It uses the same rubric."},
      {t:"A self-introduction then, a persuasive talk now", b:1, why:"Different tasks can’t be compared fairly."},
      {t:"A similar quiet room both times", b:0, why:"The conditions are the same."}]},
    {id:"a1u14-l8-x3", after:2, type:"mcq", q:"What is a blind comparison?", options:[
      {t:"A partner hears both takes without knowing which is older, and says which is clearer", ok:true, why:"They can’t be swayed by knowing which take is new."},
      {t:"Listening to your takes with your eyes closed so that you can hear every detail better", why:"That is a way of listening, not a blind comparison."},
      {t:"Comparing your take with a famous speaker’s", why:"That compares you with someone else."},
      {t:"Recording without looking at your notes", why:"That is about notes, not comparison."}]},
    {id:"a1u14-l8-x4", after:8, type:"mcq", q:"Mariana’s Lab numbers went from about 175 to about 140 words per minute, and from 12 to 3 possible fillers. What do they suggest?", options:[
      {t:"She speaks at a calmer pace now, with far fewer fillers", ok:true, why:"About 140 words per minute is within the typical range for talks, and fewer fillers usually means clearer speech."},
      {t:"Her talk now has less content", why:"Pace and fillers don’t measure content. Check that with the rubric."},
      {t:"She is less confident now", why:"Nothing in these numbers shows that."},
      {t:"The Lab made a mistake, because numbers never change this much in a few months of practice", why:"Changes like this are common with practice."}]},
    {id:"a1u14-l8-x5", after:9, type:"mcq", q:"Which of these should not be a goal when you compare your takes?", options:[
      {t:"Every word understood on playback", why:"That is the goal for voice and clarity."},
      {t:"A clear preview at the start and a real last line at the end, instead of trailing off", why:"Those are signs of good organization."},
      {t:"Sounding like a speaker from one country", ok:true, why:"An accent is not a fault. The goal is to be understood."},
      {t:"Fewer fillers inside key facts", why:"That makes key facts easier to hear."}]},
    {id:"a1u14-l8-x6", after:9, type:"mcq", q:"Sophie hears almost no difference between her two takes. What should she do first?", options:[
      {t:"Decide that practice doesn’t work for her", why:"It is too early: check the comparison first."},
      {t:"Check that the comparison was fair, then choose one priority", ok:true, why:"First make sure the comparison is fair, then focus."},
      {t:"Start every unit of the track again from Unit 1, and redo every recording before comparing again", why:"One clear priority is a better next step."},
      {t:"Delete the first take", why:"Then she loses her starting point."}]},
    {id:"a1u14-l8-x7", after:11, type:"mcq", q:"Which strength on a portfolio page is written well?", options:[
      {t:"“I’m a much better speaker now.”", why:"It has no evidence and no rubric part."},
      {t:"“Organization: a preview in every piece, by 0:30.”", ok:true, why:"It names a rubric part, with evidence from the recordings."},
      {t:"“Everyone says I sound good.”", why:"Who, and about what? There is no evidence from a recording."},
      {t:"“I worked really hard on this whole track for many months.”", why:"Effort matters, but it isn’t evidence of a skill."}]}
   ],
   apply:{intro:"Share one before-and-after pair with someone you trust, if you want to. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"A blind comparison", how:[
       "Choose one pair: your Unit 1 self-introduction and today’s take work well.",
       "Play them to a friend in a random order, without saying which is older.",
       "Ask: “Which one is clearer? Why?”",
       "Write down what they noticed.",
       "Only share recordings you are comfortable sharing."],
      write:"The pair I chose… Which one they picked… What they noticed… What surprised me…"}],
    proof:"One before-and-after pair compared by a listener who didn’t know which take was older."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.4 “Practicing Your Delivery” (“Practice Your Speech by Recording Yourself”)", note:"Using recordings to see how your delivery is changing."}]
  },
  /* ===================== LESSON 9 · Keeping your skills ===================== */
  {id:"a1u14-l9", title:"Keeping your skills growing", minutes:60,
   hook:{q:"In 2014, Brooke Macnamara, David Hambrick and Frederick Oswald combined 88 studies of practice and performance in areas such as music, games, sports and education. About how much of the difference between people’s performance did deliberate practice explain, overall?", options:["Almost all of it, about 90%","About half","About 12%","None at all"], answer:2,
     reveal:"**About 12%.** The share was higher for games (about 26%), music (about 21%) and sports (about 18%), and much lower for education (about 4%) and professions (under 1%). So practice matters, but the popular “10,000-hour rule” makes it too simple. What you practice, how you get feedback and how often you use the skill in real life all count. This lesson helps you plan practice that keeps your speaking growing after the track ends. Then you record your final take."},
   goals:[
     "Explain what deliberate and purposeful practice are, and what the 10,000-hour rule gets wrong",
     "Turn a vague goal into a focused practice task with feedback",
     "Plan four weeks of short, spaced practice and keep a practice log",
     "Choose places to practice, and record your final take for this unit"
   ],
   learn:[
    {h:"What keeps a skill growing", body:[
      {lead:"Speaking is a skill, like cooking or driving. It stays sharp with use, and it grows with the right kind of practice."},
      "You now have the tools: a rubric, a recording lab, a portfolio and an if–then plan. This lesson is about using them after the track ends: what kind of practice helps, how often, and where."
    ]},
    {h:"Deliberate and purposeful practice", body:[
      "In 1993, the psychologists K. Anders Ericsson, Ralf Krampe and Clemens Tesch-Römer studied violin students at a music academy in Berlin. They described [[deliberate-practice|deliberate practice]] as activities designed to improve performance, usually planned by a teacher.",
      "Later, Ericsson and the writer Robert Pool, in the book *Peak* (2016), described a wider idea, [[purposeful-practice|purposeful practice]], which you can do without a teacher. In the book, and in an interview about it, they named its main features:",
      {list:["**A specific goal:** improving one particular part of your performance.","**The edge of your comfort zone:** a little harder than what you can already do easily.","**Feedback:** knowing what went wrong, so you can correct it.","**Full attention,** not practice on autopilot."]},
      {ex:"Not purposeful: “I’ll give my talk five more times.”\nPurposeful: “I’ll record five 30-second openings on five different topics. For each one, I’ll check one thing: is my purpose clear in 15 seconds? Then I’ll redo the weakest one.”", label:"The same time, used two ways"}
    ]},
    {h:"What the 10,000-hour rule gets wrong", body:[
      "The [[ten-thousand-hour-rule|“10,000-hour rule”]] says that about 10,000 hours of practice make anyone an expert. Malcolm Gladwell made the idea popular in his 2008 book *Outliers*, drawing on the Berlin violin study.",
      "Ericsson and Pool disagreed with the simple version. In their interview they said there is “nothing magical about 10,000 hours”: the number depends on the field. And the 2014 review by Macnamara and colleagues found that practice explained only part of the differences between people, from about 26% in games to under 1% in professions.",
      {key:"Practice matters, but the kind of practice matters more than the number of hours. And your goal isn’t to become a world champion. It is to speak clearly and confidently in your own life."}
    ]},
    {h:"Your turn 1: make goals purposeful", body:[
      {h:"Your turn 1"},
      "Rewrite each vague goal as a purposeful practice task. For each one, write the specific goal, the task, where the feedback comes from, and how you will know it improved.",
      {ol:["“Get better at presentations.”","“Stop being nervous.”","“Speak more clearly.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Answers to Your turn 1** (models; yours will be different):",
      {list:["**Presentations:** goal, a clear preview in every talk. Task: three 60-second talks a week on Lab topics, each starting with “I have two points.” Feedback: the recording. Measure: a preview within 20 seconds in every take.","**Nerves:** goal, a calm first 30 seconds. Task: practice the opening of each talk three times, standing up, with one slow breath first. Feedback: the Lab’s words per minute for the first 30 seconds. Measure: under 150 words per minute at the start. (Unit 12 covered methods for nerves with evidence: {{speech-anxiety-methods}}.)","**Clarity:** goal, clear final consonants on key words. Task: read a short news paragraph aloud three times a week, marking key words first. Feedback: a partner writes down any word they miss. Measure: no missed key words."]},
      "Check that each of your tasks names one specific goal and a way to get feedback."
    ]},
    {h:"Short, spaced and logged", body:[
      "Unit 12 described a review of memory studies by Nicholas Cepeda and colleagues (2006): study spread over time led to better long-term memory than the same study all at once ([[spaced-practice|spaced practice]]). Speaking teachers apply the same idea. Ten or fifteen minutes, three times a week, is easier to keep up than one long session, and it gives you more fresh starts.",
      "A [[practice-log|practice log]] keeps you honest. One line per session is enough:",
      {table:[["Day and task","Part","What I heard","Next"],["Mon: two Lab topics, 60 s","Organization","Preview both times; no signpost for point 2","Say “second” out loud"],["Wed: opening of the team update","Voice","Fast start, about 165 words per minute","Breathe, then the first line"]]}
    ]},
    {h:"A four-week plan", body:[
      "Here is one plan. Change it to fit your life and your priority from lesson 7.",
      {table:[["Week","Practice (about 15 minutes, three times)","Real use"],["1","Five 30-second openings on Lab topics; check one rubric part each","Make one prepared point in a meeting or class"],["2","Three impromptu topics from the Lab; check your priority","Leave one voice message with the main point first"],["3","One 3-minute talk from a card, recorded twice on different days","Give a short update or a toast"],["4","Record one portfolio piece again; compare with the first take","Ask a partner for feedback on two rubric parts"]]},
      "The “real use” column matters as much as the practice. Every meeting, call and conversation is a chance to try your priority."
    ]},
    {h:"Your turn 2: plan your four weeks", body:[
      {h:"Your turn 2"},
      "In your notes, write your own four-week plan. Use your priority and your if–then plan from lesson 7. For each week, write one practice task, one real-life use, and when in the week you will do them.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Priority: voice and clarity, pausing before numbers. If–then: “If a number is coming, I pause and say it slowly.”\nWeek 1: read one news paragraph with numbers aloud, Mon, Wed, Fri at lunch · real use: the Tuesday team update.\nWeek 2: two Lab topics that need numbers (prices, times) on the bus home · real use: phone the dentist and give my details.\nWeek 3: three-minute talk on my budget app, recorded Monday and Thursday · real use: explain the new schedule at the club.\nWeek 4: record my informative talk again; compare the number parts · real use: feedback from Lan on voice and connection.", label:"Model plan, by Leila"},
      "Check that your plan is small enough to do in a busy week. A plan you follow is better than a perfect plan you don’t."
    ]},
    {h:"Places to practice", body:[
      {list:["**Everyday life:** meetings, calls, voice messages, toasts, questions in class. These are free, and they are where the skill is used.","**A feedback partner** (lesson 7) and the Speaking Lab’s impromptu topics. These are enough to keep going on your own.","**A [[speaking-club|speaking club]].** Toastmasters International is one large option: a nonprofit with clubs in many countries. Its own figures for 2026 give more than 260,000 members in about 14,000 clubs in about 150 countries, and its website says guests can visit a club meeting for free. Members give prepared talks, answer impromptu topics and get feedback from other members.","**Other options** include a speaking class at a community college or adult education center, storytelling nights, discussion or debate groups, improv classes and language exchanges. Volunteer roles that involve speaking also help, such as guiding tours or reading to children."]},
      {tip:"Before you join any group, visit once as a guest. Look for three things: regular meetings, specific and kind feedback, and people who make newcomers welcome. Clubs differ a lot, even within one organization."}
    ]},
    {h:"Your turn 3: your final recording", body:[
      {h:"Your turn 3"},
      "Now repeat the task from lesson 1. Do it once, with the skills from the whole unit. The Lab will play your starting take next to this one.",
      {lab:"speak", task:"a1u14-l1-s0-after", compare:"a1u14-l1-s0", t:"Final recording: recommend one thing", prompt:"Recommend one thing to a group of new classmates or colleagues, in about 90 seconds. Say what it is and who it helps. Give two reasons, each with an example. End with one thing they could do this week. This is the same task as your starting recording in lesson 1.", seconds:90, textLabel:"Your card", text:"**Your listeners:** a group of new classmates or colleagues. You are meeting them for the second time.\n\n**Choose one thing to recommend:** a habit, a place, a book, a podcast, an app or a tool. If nothing comes to mind, recommend a short walk at lunchtime.\n\n**Your talk (about 90 seconds):** what it is and who it helps · reason 1 with an example · reason 2 with an example · one thing they could do this week · a clear last line.", rubric:["Within 15 seconds, listeners knew what I recommend and who it helps","I gave two reasons, each with an example, and a signpost for each","On playback, every word was clear and my pace was steady","I spoke to the listeners, using “you” and something from their world","I ended with one thing to do this week and a clear last line","The talk took about 90 seconds (75 to 105)"], model:"I’d like to recommend one small habit for anyone who takes work worries home at night: a three-line shutdown list."},
      "A model and a guide for comparing your takes are at the start of the next part."
    ]},
    {h:"Check Your turn 3: comparing your takes", body:[
      {ex:"“Hi again, everyone. I’d like to recommend one small habit for anyone who takes work worries home at night: a three-line shutdown list. Before you leave work, you write down three things: what you finished today, what’s still open, and the first thing you’ll do tomorrow. It takes about two minutes, and it works for any kind of job. I have two reasons. First, it helps you stop thinking about work. Last spring, I used to lie awake going over my to-do list. Now it’s on paper, so my head doesn’t have to hold it. Second, it makes the next morning faster. When I sit down, the first task is already waiting. Last Monday, I started a report at five past nine instead of half past, because I didn’t have to decide what to do first. You can use a sticky note, a notebook or the notes app on your phone. Nobody else needs to see it. So here’s my suggestion for this week: on Friday, before you leave, write your three lines. Then see how your weekend feels. Two minutes on Friday for a quieter weekend: I think that’s a good trade.”", label:"Model answer, by Hana (about 90 seconds)"},
      "Play your starting take and your final take, one after the other. Check off the checklist for each. Then answer three questions in your notes:",
      {list:["Which checklist points can you hear now that you couldn’t hear in lesson 1?","Which rubric part changed most, and what is your evidence?","Which part will you practice next, and when?"]}
    ]},
    {h:"Where to go next", body:[
      "This is the end of the Articulation track. Other parts of the site build on it:",
      {list:["**Listening and speaking for study:** Academic Language, Unit 4 (seminars and lectures).","**Slides that help a talk:** Digital Foundations, Unit 10, “Presentations people remember”.","**Pronunciation in depth:** How English Works, Units 2 and 3 (the sounds of English; stress, rhythm and connected speech).","**English across cultures:** World Englishes, Unit 8, “English as a shared language”."]},
      "Keep your portfolio. In six months, open the Lab link in lesson 8 and record your self-introduction again. That page lists all your takes of it, and plays your Unit 1 take beside the newest, so you can hear how far you have come."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Practicing the whole talk again and again in the same way","Purposeful practice: one goal, feedback, a little harder each time"],["Counting hours","Counting what improved, with evidence"],["One long session before a big talk","Short sessions, spread over the week"],["Practicing only alone","Real use, a partner, or a club"],["Stopping when the course ends","A four-week plan, then another"]]}
    ]},
    {h:"Key words", body:[
      {terms:["deliberate-practice","purposeful-practice","ten-thousand-hour-rule","practice-log","speaking-club"]}
    ]}
   ],
   try:[
    {id:"a1u14-l9-x1", after:1, type:"sort", q:"Sort each plan into purposeful practice or not purposeful.", buckets:["Purposeful","Not purposeful"], items:[
      {t:"Record five openings; check each for a clear purpose in 15 seconds; redo the weakest", b:0, why:"It has a specific goal, feedback and a correction."},
      {t:"Give the same talk to the mirror ten times in a row", b:1, why:"It has no specific goal and no feedback."},
      {t:"Read a news paragraph aloud while a partner notes any word they miss", b:0, why:"It has a clear goal, with feedback from a listener."},
      {t:"Watch famous speeches for an hour", b:1, why:"Watching can help, but it isn’t practicing your own speaking."},
      {t:"Say a toast out loud three times, a little faster each time, without listening back", b:1, why:"It has no goal for improvement and no feedback."}]},
    {id:"a1u14-l9-x2", after:2, type:"mcq", q:"What did the 2014 review by Macnamara and colleagues find about deliberate practice?", options:[
      {t:"It explained almost all of the differences between people", why:"It explained about 12% overall."},
      {t:"It explained part of the differences, more in some areas than others", ok:true, why:"It explained about 26% in games, 21% in music, 4% in education and under 1% in professions."},
      {t:"It made no difference at all", why:"It did explain part of the differences."},
      {t:"Exactly 10,000 hours of practice made anyone an expert, in any area of life", why:"That is the popular rule the review questioned."}]},
    {id:"a1u14-l9-x3", after:2, type:"mcq", q:"Ericsson and Pool said there is “nothing magical about 10,000 hours.” What did they mean?", options:[
      {t:"Practice doesn’t matter at all", why:"They argued that practice matters a lot."},
      {t:"The hours needed depend on the field", ok:true, why:"The number isn’t a fixed rule."},
      {t:"Experts in every field need exactly 5,000 hours of practice, not 10,000", why:"They didn’t give a new fixed number."},
      {t:"Only children can become experts", why:"They didn’t say this."}]},
    {id:"a1u14-l9-x4", after:5, type:"sort", q:"Sort these schedules into spaced and not spaced.", buckets:["Spaced","Not spaced"], items:[
      {t:"Fifteen minutes on Monday, Wednesday and Friday", b:0, why:"These are short sessions spread through the week."},
      {t:"Three hours on Sunday, then nothing all week", b:1, why:"This is one long session."},
      {t:"Ten minutes on the bus home, four days a week", b:0, why:"The sessions are short and spread out."},
      {t:"Practice only on the morning of the talk", b:1, why:"It puts everything at once, at the last moment."}]},
    {id:"a1u14-l9-x5", after:5, type:"mcq", q:"Which line belongs in a practice log?", options:[
      {t:"“Practiced. Went OK.”", why:"It has no task, no evidence and no next step."},
      {t:"“Wed · Lab topics · organization · no signpost for point 2 · say ‘second’”", ok:true, why:"It gives the day, the task, the part, the evidence and the next step."},
      {t:"“I really need to be better at speaking, starting tomorrow, every single day.”", why:"It is a wish, not a record."},
      {t:"“About an hour, I think.”", why:"Time alone tells you little."}]},
    {id:"a1u14-l9-x6", after:9, type:"mcq", q:"Wanjiru is thinking about joining a speaking club. What does the lesson suggest?", options:[
      {t:"Join the first one she finds and stay for a year, whatever it is like", why:"Clubs differ, so check first."},
      {t:"Visit as a guest first, and check how it gives feedback", ok:true, why:"These show whether a club will help her."},
      {t:"Avoid clubs completely, because only a trained teacher can really help her speaking improve", why:"Clubs, partners and real use can all help."},
      {t:"Join only if every member is an expert", why:"Members don’t need to be experts to give useful feedback."}]},
    {id:"a1u14-l9-x7", after:9, type:"mcq", q:"What does the lesson say about Toastmasters International?", options:[
      {t:"It is the only way to keep speaking skills after a course, and everyone should join", why:"It is one option among many."},
      {t:"It is a nonprofit network of clubs where members practice and get feedback", ok:true, why:"The lesson presents it as one large option."},
      {t:"It is a paid online course", why:"It is a network of clubs."},
      {t:"It is open only to professional speakers", why:"Guests can visit a club meeting for free."}]},
    {id:"a1u14-l9-x8", after:11, type:"mcq", q:"After comparing his starting and final takes, Ravi writes one note. Which is most useful?", options:[
      {t:"“Both takes are fine.”", why:"It is too general to guide practice."},
      {t:"“Now: reasons signposted and a real last line. Next: slow down for the examples.”", ok:true, why:"It names specific progress and a specific next step."},
      {t:"“My final take was longer, so I must have improved a lot since the start of this unit.”", why:"Length isn’t the goal; the checklist is."},
      {t:"“I’ll never sound perfect.”", why:"Perfect isn’t the goal; clearer than before is."}]}
   ],
   apply:{intro:"Start your four-week plan this week. You can do this at any time and come back to the lesson later.",
    tasks:[
     {t:"Week 1 of your plan", how:[
       "Choose three times this week for 15 minutes of practice, and put them in your calendar.",
       "Do the practice task from week 1 of your plan.",
       "Use your priority once in real life: a meeting, a call or a message.",
       "Write one line in your practice log after each session.",
       "At the end of the week, decide what to change for week 2."],
      write:"My priority… The three practice times… What I did in real life… My log lines… What I will change for week 2…"}],
    proof:"One week of short, logged practice and one real-life use of your priority."},
   read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.4 “Practicing Your Delivery”", note:"How to practice out loud, with feedback, in conditions like the real event."}]
  },
  ],
  cpBank:[
   {id:"a1u14-cp01", lesson:"a1u14-l1", level:2, q:"Which note is written the way the lesson recommends for scoring a rubric part?", options:[
     {t:"“Organization 3.”", why:"It gives a level with no evidence."},
     {t:"“Organization: preview at 0:20, signposts for both points, clear last line, so a 3.”", ok:true, why:"It gives evidence first, with times, then the level."},
     {t:"“Organization felt fine to me while I was speaking, so probably a 3 or maybe a 2.”", why:"It is a feeling, not evidence."},
     {t:"“Organization: same as last time.”", why:"It gives no evidence from this recording."}]},
   {id:"a1u14-cp02", lesson:"a1u14-l2", level:2, q:"Which persuasive claim works best for a 5 to 6 minute talk to a parents’ group?", options:[
     {t:"“Children are important.”", why:"Nobody disagrees, and there is no action."},
     {t:"“Our school should start a walking bus on Monday and Friday mornings.”", ok:true, why:"People could disagree, and parents can act."},
     {t:"“The history of schools in our country, from the beginning until today.”", why:"It is too broad, and not a claim."},
     {t:"“I have two children.”", why:"It is a fact, not a claim."}]},
   {id:"a1u14-cp03", lesson:"a1u14-l3", level:2, q:"At about 130 words per minute, roughly how many words fit in an informative talk of about four and a half minutes?", options:[
     {t:"About 250", why:"That is under two minutes."},
     {t:"About 600", ok:true, why:"4.5 × 130 is about 585."},
     {t:"About 1,500", why:"That would take over eleven minutes."},
     {t:"About 3,000", why:"That is far too many."}]},
   {id:"a1u14-cp04", lesson:"a1u14-l3", level:3, q:"Valeria’s informative talk has a strong opening and three points, each with an example. She ends: “That’s all. Thanks.” What should she add?", options:[
     {t:"A fourth point", why:"Three points are enough."},
     {t:"A short summary and a clear last line", ok:true, why:"The closing is what people remember."},
     {t:"A longer opening", why:"The opening is already strong."},
     {t:"A joke about how nervous she was, to make the listeners laugh at the end", why:"It doesn’t fix the weak close."}]},
   {id:"a1u14-cp05", lesson:"a1u14-l4", level:1, q:"In the lesson’s persuasive time budget, which step comes right after the need?", options:[
     {t:"Attention: the opening", why:"Attention comes first."},
     {t:"Satisfaction: the plan", ok:true, why:"After the problem comes the plan that solves it."},
     {t:"Visualization: the picture", why:"It comes after the plan and the objection."},
     {t:"Action: the ask", why:"Action comes last."}]},
   {id:"a1u14-cp06", lesson:"a1u14-l4", level:3, q:"Inés wants to answer the worry “Who pays?” in her talk about a Friday gym night. Which answer follows the lesson’s four moves?", options:[
     {t:"“Money isn’t important when children’s safety is at stake, so let’s not talk about it.”", why:"It avoids the question."},
     {t:"“Some of you are asking who pays. Fair question. It’s lights and one staff member, and parents will volunteer. So the cost is small.”", ok:true, why:"It names the worry, agrees with what is true, answers it and returns to the claim."},
     {t:"“The people asking about money just don’t like teenagers.”", why:"This is an attack on people, not an answer."},
     {t:"She should leave the cost out of the talk completely, so that nobody in the room starts to think about it", why:"Listeners who already worry about it will keep the worry."}]},
   {id:"a1u14-cp07", lesson:"a1u14-l5", level:2, q:"Which opening fits the question “Tell me about a mistake you made at work”?", options:[
     {t:"“I don’t really make mistakes.”", why:"That is not believable, and it avoids the question."},
     {t:"“Last year I sent a price list with the wrong figures to a client. That was my mistake.”", ok:true, why:"It is brief and real, and it owns the mistake in plain words."},
     {t:"“My manager gave me unclear instructions that week, so in my view it wasn’t really my fault at all.”", why:"It blames others."},
     {t:"“Can we skip this one?”", why:"Most interviewers expect an answer."}]},
   {id:"a1u14-cp08", lesson:"a1u14-l6", level:2, q:"Which invitation to a quiet member works best?", options:[
     {t:"“Anyone else?”", why:"Quiet people often stay quiet."},
     {t:"“Ngozi, you handled last year’s bookings. What do you think about the dates?”", ok:true, why:"It uses her name, a reason and a clear question."},
     {t:"“Ngozi, you haven’t said a word all meeting.”", why:"It points at her silence."},
     {t:"Wait for her to speak up on her own, because pushing quiet people can make them uncomfortable", why:"She may never speak."}]},
   {id:"a1u14-cp09", lesson:"a1u14-l7", level:2, q:"According to Hattie and Timperley, useful feedback answers three questions. Which set is it?", options:[
     {t:"Where am I going? How am I going? Where to next?", ok:true, why:"They ask about the goal, progress and the next step."},
     {t:"What did I say? How did I sound? Did they like it?", why:"That is not their model, and it has no next step."},
     {t:"What went well? What went badly? Whose fault was it?", why:"That is not their model, and blame doesn’t help."},
     {t:"Where did I start? Where did I stop? How long was it?", why:"That is not their model."}]},
   {id:"a1u14-cp10", lesson:"a1u14-l8", level:2, q:"Which before-and-after pair can be compared most fairly?", options:[
     {t:"Your Unit 1 self-introduction and a persuasive talk from this unit", why:"These are different tasks."},
     {t:"Your Unit 1 self-introduction and the same task recorded in lesson 8, on the same device", ok:true, why:"The task and the conditions are the same."},
     {t:"Your lesson 8 take and a model answer", why:"That compares you with someone else."},
     {t:"Two takes of the same task, recorded with different microphones in two very different rooms", why:"The conditions changed."}]},
   {id:"a1u14-cp11", lesson:"a1u14-l9", level:2, q:"What did the 2014 review of 88 studies by Macnamara and colleagues show about deliberate practice?", options:[
     {t:"It explained about 12% of the differences in performance overall", ok:true, why:"It explained more in games and music, and very little in professions."},
     {t:"It explained all of the differences", why:"It explained far from all of them."},
     {t:"It explained none of the differences", why:"It explained a part."},
     {t:"It proved that the 10,000-hour rule is correct in every area of life it studied", why:"It questioned the simple rule."}]},
   {id:"a1u14-cp12", lesson:"a1u14-l9", level:3, q:"Omar wants to keep improving his speaking after the course. He has 45 minutes a week. Which plan fits the lesson best?", options:[
     {t:"One 45-minute session every Sunday evening, rereading all of the course notes from the very beginning", why:"It is not spaced, and reading isn’t speaking."},
     {t:"Three 15-minute sessions with one goal each, a line in a practice log, and one real-life use", ok:true, why:"The practice is short, spaced, focused and used in real life."},
     {t:"Watch famous speakers for 45 minutes", why:"Watching isn’t practicing his own speaking."},
     {t:"Wait until he has more time", why:"Small, regular practice is enough to keep growing."}]}
  ],
  codex:[
   {id:"speaking-rubric-six-parts", title:"A six-part speaking rubric", aka:["speaking rubric","analytic rubric","public speaking rubric","rubric levels"], tags:["speaking","feedback","practice"], summary:"A rubric with six parts (content and purpose, organization, voice and clarity, body and presence, connection, language) and three levels you can hear or see, for judging any talk, including your own.",
    levels:{
     starter:["A rubric is a checklist with levels. It names the parts of good speaking, and for each part it says what you hear at different levels. This makes feedback specific: instead of “good talk”, you can say “strong organization, but the voice rushed in the middle.”",
      "This rubric has six parts: content and purpose, organization, voice and clarity, body and presence, connection with the audience, and language. Each part has three levels: 3 Strong, 2 Developing, 1 Not yet.",
      {key:"Write what you heard first, with the time if you can. Then choose the level. If you can’t write the evidence, you aren’t ready to score that part."}],
     builder:["An analytic rubric gives each part its own level. A holistic rubric gives one overall score. For practice, the analytic kind is more useful, because it shows which part to work on next.",
      {table:[["Part","Strong (3) sounds like"],["Content and purpose","Main idea clear in 30 seconds; support for every point"],["Organization","Opening, preview, signposts, summary and a clear last line"],["Voice and clarity","Every word clear; steady pace; pauses before key points"],["Body and presence","Eye contact for each thought; gestures that match, then rest"],["Connection","Why it matters to these listeners; a check of understanding"],["Language","Short spoken sentences; terms explained; fair words"]]},
      "Use one or two parts per listen. Read the profile as well as the total: two talks with the same total may need very different practice. For an audio-only take, leave body and presence out."],
     pro:["Rubrics for public speaking are widely used in teaching. One published example is the Public Speaking Competence Rubric by Lisa Schreiber and two colleagues (2012, *Communication Education*). It has eleven items: nine core items and two additional ones for visual aids and persuasion. Each is scored from 0 (deficient) to 4 (advanced).",
      "A practice rubric can be simpler. Fewer levels are easier to tell apart on a recording, and fewer parts are easier to remember. The six parts here bring together the whole Articulation track: purpose and audience (Unit 1), listening and checking (Unit 2), voice and clear speech (Units 3 and 4), the body (Unit 5), planning (Unit 8), explaining (Unit 9), persuasion and fair language (Unit 10).",
      "Two fairness rules matter. An accent is not scored: voice and clarity asks whether listeners understood every word. Grammar is scored only when a mistake blocks meaning. And customs for eye contact and gesture differ between cultures, so score what helps these listeners, not one “correct” style.",
      "A rubric has limits. It is only as good as the evidence behind each level. Scores from one listener are a starting point. A second listener, scoring the same parts, makes the levels more reliable."]},
    related:["self-review-speaking","capstone-talks","keeping-speaking-skills"],
    read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.4 “Practicing Your Delivery” (“Practice Your Speech by Recording Yourself”)"}],
    sources:[{t:"Schreiber, L., Public Speaking Rubric (Version 2), as used by Millersville University", url:"https://www.millersville.edu/gened/files/rubric-publicspeaking-fa15.pdf"},{t:"Lumen Learning, Speaking competencies (summary of the Public Speaking Competence Rubric, Schreiber, Paul and Shibley, 2012)", url:"https://courses.lumenlearning.com/suny-ccc-spch-1080-1/chapter/speaking-competencies/"}], checked:"2026-12"},

   {id:"choosing-capstone-topics", title:"Choosing topics for longer talks", aka:["topic inventory","choosing a topic","narrowing a topic"], tags:["speaking","planning"], summary:"How to find topics where what you know, what you care about and what your listeners need overlap, narrow them to fit the time, and write a purpose for an informative or a persuasive talk.",
    levels:{
     starter:["Good topics usually come from the place where three things overlap: what you know, what you care about, and what your listeners need. Write three answers to each question. This is your topic inventory.",
      "Then narrow the topic. “Food” is too big for five minutes. “How to plan a week of meals so less food goes in the trash” is about right: it has two or three main points, each with an example.",
      {key:"Test a topic with one question: can I cover it well, with two or three points and an example for each, in the time I have?"}],
     builder:["An informative talk helps listeners understand or do something: “To inform my class how to plan a week of meals so less food is wasted.” A persuasive talk asks them to believe or do something: “To persuade the board to open the gym for teenagers on Friday evenings.”",
      "A persuasive topic needs a claim that reasonable people could disagree with, and an action that the listeners can take. A claim of policy (“we should…”) works well for a talk that asks for action.",
      "A six-question topic test helps. Can I say the purpose in one sentence? Can I name two or three main points? Do I have support for each? Why would these listeners care? Will it fit the time? Am I comfortable with everyone hearing it?"],
     pro:["Some topics need care: topics too big for the time; private matters you may regret sharing; other people’s stories, which need their agreement or changed details; technical topics that need many new terms; and topics that may divide a group in that setting. In a practice talk, choose a topic where you can treat the other side fairly.",
      "Facts you can’t check are a warning sign. If you can’t find a source for a key point, choose another point or another topic.",
      "Testing a topic on one real listener is quick and useful. Say the purpose in one sentence and ask, “Would you want to hear five minutes on this? What would you want to know?” Their questions often become your main points."]},
    related:["capstone-talks","speaking-rubric-six-parts"],
    read:[{book:"eps", where:"Chapter 4 “Developing Topics for Your Speech”, Section 4.1 “Getting Started with Your Topic and Purpose”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Edition 4.2 (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"}], checked:"2026-12"},

   {id:"capstone-talks", title:"Planning a 4 to 6 minute talk", aka:["time budget","planning card","informative talk","persuasive talk","long talk"], tags:["speaking","planning","presenting"], summary:"How to plan, rehearse and record a 4 to 5 minute informative talk or a 5 to 6 minute persuasive talk, with a time budget and a planning card.",
    levels:{
     starter:["A talk of 4 to 6 minutes is about 550 to 800 words at a typical pace for talks. You don’t write those words down. You speak them from a card with keywords, and write only the first and last sentences in full.",
      "A time budget gives each part a number of seconds. For a 4 to 5 minute informative talk: opening about 40 seconds, two or three points of about one minute each, a check of about 15 seconds and a closing of about 25 seconds.",
      {key:"If a talk runs long, cut a sub-point from the middle. Keep the opening, the check and the closing."}],
     builder:["An informative planning card has seven lines: purpose; opening (attention, why it matters, preview); point 1, 2 and 3, each with an example, a number, an analogy or a story; a check of understanding; and a closing with a summary and a last line.",
      "A persuasive card follows Monroe’s motivated sequence, with one objection on its own line: attention (about 35 seconds), need (75), satisfaction (90), objection (45), visualization (45) and action (40). That is about five and a half minutes.",
      "Rehearse in short sessions on different days, out loud and with a timer. Practice the first and last 30 seconds most. Record one run-through, and listen to the opening and the closing."],
     pro:["Fair persuasion uses evidence listeners can check, true stories that fit the point, real deadlines, respectful words for people who disagree, and reasons about ideas, not people. Avoid false urgency, loaded language, popularity as a reason, and attacks on a person.",
      "One objection, answered, makes a persuasive talk stronger. In a 1999 review, Daniel O’Keefe found that messages that raised the other side and answered it were more persuasive than one-sided messages, while messages that raised it without answering did worse. Use four moves: name it fairly, agree with what is true, answer it with evidence, and return to your claim.",
      "A specific call to action (what, where, by when) is easier to act on than a general request. When you review, ask whether a listener could repeat exactly what you asked them to do."]},
    related:["choosing-capstone-topics","speaking-rubric-six-parts","self-review-speaking"],
    read:[{book:"eps", where:"Chapter 12 “Informative Speaking”, Section 12.4 “Guidelines for Preparing an Informative Speech”"},{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.5 “Constructing a Persuasive Speech”"}],
    sources:[{t:"Tucker, Barton and others, Exploring Public Speaking, Edition 4.2 (GALILEO Open Learning Materials)", url:"https://oer.galileo.usg.edu/communication-textbooks/1/"},{t:"Jeremy Rose, Communication in Practice (University of Minnesota Libraries Publishing)", url:"https://open.lib.umn.edu/commpractice/"}], checked:"2026-12"},

   {id:"self-review-speaking", title:"Reviewing your own speaking", aka:["self-assessment","speaking portfolio","feedback partner","before and after","calibration"], tags:["speaking","feedback","practice"], summary:"How to review recordings with a rubric and evidence, use a feedback partner, compare before and after fairly, and turn the results into one priority.",
    levels:{
     starter:["You hear your own talk from the inside: you know what you meant, so you hear your plan, not your talk. A recording lets you hear it from the outside.",
      "Review a long recording in three listens: as a listener (say the main idea in one sentence), with the rubric (two or three parts, evidence and times), and for delivery (pace, fillers, and video with the sound off).",
      {key:"Compare a take with your own earlier take of the same task, not with another speaker."}],
     builder:["David Dunning, Chip Heath and Jerry Suls (2004) reviewed research on self-assessment. They described the link between people’s ratings of themselves and their real performance as “moderate to meager” in many areas. Sometimes other people predicted a person’s results better than the person did.",
      "So use help: a recording, a rubric with clear levels, evidence for every level, and a feedback partner who scores the same parts. Where your level and theirs differ by a whole level, listen to that part again together.",
      "John Hattie and Helen Timperley (2007) found that feedback can have a strong effect on learning, but not all feedback helps. In their model, useful feedback answers three questions: Where am I going? How am I going? Where to next?"],
     pro:["A speaking portfolio is a set of recordings and notes over time. A fair before-and-after comparison keeps everything the same except the speaker: the same task, the same device and place, the same rubric and the same way of listening. A blind comparison, in which a partner doesn’t know which take is older, gives extra evidence.",
      "To choose a priority, look for a part that is low, repeated across pieces, useful for your life, and practical to work on now. Turn it into an if–then plan: “If a number is coming, then I pause and say it slowly.”",
      "Progress is uneven. Structure (previews, signposts, last lines) often changes quickly. Habits under stress, such as rushing, change more slowly. An accent is not a fault to fix: the goal is clarity."]},
    related:["speaking-rubric-six-parts","keeping-speaking-skills","capstone-talks"],
    read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.4 “Practicing Your Delivery” (“Practice Your Speech by Recording Yourself”)"}],
    sources:[{t:"Dunning, Heath and Suls (2004), Flawed self-assessment: implications for health, education, and the workplace (Psychological Science in the Public Interest)", url:"https://www.psychologicalscience.org/journals/pspi/j.1529-1006.2004.00018.x/"},{t:"Hattie and Timperley (2007), The power of feedback (Review of Educational Research, 77(1), 81–112)", url:"https://doi.org/10.3102/003465430298487"}], checked:"2026-12"},

   {id:"keeping-speaking-skills", title:"Keeping your speaking skills growing", aka:["deliberate practice","purposeful practice","10,000-hour rule","practice log","speaking clubs","Toastmasters"], tags:["speaking","practice"], summary:"What kind of practice helps (purposeful, spaced, with feedback), what the 10,000-hour rule gets wrong, and where to keep practicing after a course.",
    levels:{
     starter:["Speaking stays sharp with use and grows with the right kind of practice. Short sessions spread through the week, each with one clear goal and some feedback, help more than long sessions now and then.",
      "Practice can be small: five recorded 30-second openings, three impromptu topics in the Speaking Lab, one prepared point in a meeting. Write one line in a practice log after each session.",
      {key:"The kind of practice matters more than the number of hours."}],
     builder:["K. Anders Ericsson, Ralf Krampe and Clemens Tesch-Römer (1993) studied violin students in Berlin and described deliberate practice: activities designed to improve performance, usually planned by a teacher. Later, Ericsson and Robert Pool (*Peak*, 2016) described purposeful practice, which you can plan yourself: a specific goal, work at the edge of your comfort zone, full attention, and feedback.",
      "Malcolm Gladwell’s book *Outliers* (2008) made the “10,000-hour rule” popular. Ericsson and Pool said there is “nothing magical about 10,000 hours”: the hours needed depend on the field.",
      "On spacing, a review by Nicholas Cepeda and colleagues (2006) found that study spread over time leads to better long-term memory than the same study all at once. Speaking teachers apply the same idea to practice."],
     pro:["Brooke Macnamara, David Hambrick and Frederick Oswald (2014) combined 88 studies. Deliberate practice explained about 12% of the differences in performance overall: about 26% for games, 21% for music, 18% for sports, 4% for education and under 1% for professions. Practice matters, but other factors matter too, and the effect depends on the field.",
      "You can practice in everyday life (meetings, calls, voice messages), with a feedback partner, in the Speaking Lab and in speaking clubs. Toastmasters International is a nonprofit network of clubs; its own 2026 figures give more than 260,000 members in about 14,000 clubs in about 150 countries, and its website says guests can visit a club meeting for free. A typical meeting includes prepared speeches with evaluations and an impromptu part called Table Topics. Clubs differ, so visit as a guest first.",
      "Other options include classes at community colleges and adult education centers, storytelling nights, discussion and debate groups, improv classes, language exchanges, and volunteer roles that involve speaking."]},
    related:["self-review-speaking","speaking-rubric-six-parts","rehearsal-that-works"],
    read:[{book:"eps", where:"Chapter 11 “Delivery”, Section 11.4 “Practicing Your Delivery”"}],
    sources:[{t:"Macnamara, Hambrick and Oswald (2014), Deliberate practice and performance in music, games, sports, education, and professions: a meta-analysis (PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/24986855/"},{t:"Education Week (2016), “Peak”: an interview with Anders Ericsson and Robert Pool", url:"https://www.edweek.org/teaching-learning/opinion-peak-an-interview-with-anders-ericsson-robert-pool/2016/04"},{t:"Toastmasters International, About", url:"https://www.toastmasters.org/about"},{t:"Toastmasters Magazine (November 2026), Toastmasters by the numbers", url:"https://www.toastmasters.org/magazine/magazine-issues/2026/november/toastmasters-by-the-numbers"}], checked:"2026-12"}
  ],
  terms:[
   {id:"analytic-rubric", term:"Analytic rubric", def:"A rubric that gives a separate level to each part of a performance, so you can see which part is strong and which needs work.", codex:"speaking-rubric-six-parts"},
   {id:"holistic-rubric", term:"Holistic rubric", def:"A rubric that gives one overall score for the whole performance. It is quick, but it doesn’t show what to practice.", codex:"speaking-rubric-six-parts"},
   {id:"rubric-criterion", term:"Criterion (in a rubric)", def:"One part of a performance that a rubric judges, such as organization or voice. The plural is “criteria”.", codex:"speaking-rubric-six-parts"},
   {id:"rubric-descriptor", term:"Descriptor", def:"The short text in a rubric that says what you can hear or see at one level of one part.", codex:"speaking-rubric-six-parts"},
   {id:"speaking-portfolio", term:"Speaking portfolio", def:"A set of your recordings and notes, collected over time, that shows how your speaking has changed.", codex:"self-review-speaking"},
   {id:"topic-inventory", term:"Topic inventory", def:"Three short lists: what you know, what you care about, and what your listeners need. Good topics appear in two or three of them.", codex:"choosing-capstone-topics"},
   {id:"time-budget", term:"Time budget", def:"A plan that gives each part of a talk a number of seconds, so the whole talk fits the time.", codex:"capstone-talks"},
   {id:"self-assessment", term:"Self-assessment", def:"Judging your own work or performance. It is more accurate with a recording, clear levels, evidence and a second opinion.", codex:"self-review-speaking"},
   {id:"self-assessment-calibration", term:"Calibration", def:"How closely your judgment of your own performance matches what really happened, for example what a partner or the recording shows.", codex:"self-review-speaking"},
   {id:"feedback-partner", term:"Feedback partner", def:"A person who listens to your recordings and gives specific feedback, while you do the same for them.", codex:"self-review-speaking"},
   {id:"blind-comparison", term:"Blind comparison", def:"A listener hears two takes without knowing which is older, and says which is clearer. It checks progress without bias.", codex:"self-review-speaking"},
   {id:"deliberate-practice", term:"Deliberate practice", def:"Practice activities designed to improve performance, usually planned by a teacher. The term comes from K. Anders Ericsson and colleagues (1993).", codex:"keeping-speaking-skills"},
   {id:"purposeful-practice", term:"Purposeful practice", def:"Practice you can plan yourself: a specific goal, a little beyond what is easy, full attention and feedback.", codex:"keeping-speaking-skills"},
   {id:"ten-thousand-hour-rule", term:"10,000-hour rule", def:"The popular idea that about 10,000 hours of practice make anyone an expert. Research shows the hours needed vary, and the kind of practice matters.", codex:"keeping-speaking-skills"},
   {id:"practice-log", term:"Practice log", def:"A short record of each practice session: the date, the task, the part you worked on, what you heard, and what to do next.", codex:"keeping-speaking-skills"},
   {id:"speaking-club", term:"Speaking club", def:"A group that meets regularly so members can give talks and get feedback. Toastmasters International is one large example.", codex:"keeping-speaking-skills"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"a1u14-q01", lesson:"a1u14-l1", level:1, q:"Which list gives the six parts of the speaking rubric in this unit?", options:[
     {t:"Content and purpose, organization, voice and clarity, body and presence, connection, language", ok:true, why:"These six parts cover the whole track."},
     {t:"Grammar, vocabulary, accent, speed, volume, length", why:"Accent isn’t scored, and grammar counts only when it blocks meaning."},
     {t:"Opening, middle, closing, questions, slides, handouts", why:"These are parts of a talk, not the rubric’s parts."},
     {t:"Confidence, charm, energy, humor, style, presence", why:"Most of these are vague and hard to hear on a recording."}]},
   {id:"a1u14-q02", lesson:"a1u14-l1", level:2, q:"A listener says: “After one listen, I couldn’t tell you the main idea, and most points were opinions with nothing behind them.” Which level fits content and purpose?", options:[
     {t:"3, Strong", why:"Strong means the main idea is clear early and every point has support."},
     {t:"2, Developing", why:"At level 2, a listener can find the main idea, even if late."},
     {t:"1, Not yet", ok:true, why:"There is no main idea a listener can say, and the claims have no support."},
     {t:"It can’t be scored without a video", why:"Content can be scored from audio."}]},
   {id:"a1u14-q03", lesson:"a1u14-l1", level:1, q:"In a rubric, what is a descriptor?", options:[
     {t:"The name of one part, such as “organization”", why:"That is a criterion."},
     {t:"The short text that says what you hear or see at one level of one part", ok:true, why:"Descriptors make levels checkable."},
     {t:"The total score", why:"The total adds up the levels."},
     {t:"A person who listens to your talk and then describes it to other people afterward", why:"That is not the meaning here."}]},
   {id:"a1u14-q04", lesson:"a1u14-l1", level:2, q:"Which note about voice and clarity gives the best evidence?", options:[
     {t:"“Sounded a bit nervous overall.”", why:"It is a feeling, not evidence."},
     {t:"“From 1:20 to 1:50 the pace rose to about 170 words per minute, and two numbers were lost.”", ok:true, why:"It says what was heard and when, and it gives a measure."},
     {t:"“Good voice.”", why:"It is too vague to check."},
     {t:"“I think the voice part was probably fine, but I’m not sure, because I didn’t really listen for it.”", why:"It gives no evidence at all."}]},
   {id:"a1u14-q05", lesson:"a1u14-l1", level:3, q:"Zhou speaks with a strong accent. On playback, every word is clear and his pace is steady, with pauses before key points. What level fits voice and clarity?", options:[
     {t:"1, because of the accent", why:"An accent isn’t a fault. The rubric scores clarity."},
     {t:"2, because an accent always lowers the level by one", why:"There is no such rule in the rubric."},
     {t:"3, Strong", ok:true, why:"Every word is clear, the pace is steady, and he pauses before key points."},
     {t:"It can’t be scored for someone with an accent", why:"Everyone has an accent. Clarity can always be scored."}]},
   {id:"a1u14-q06", lesson:"a1u14-l1", level:2, q:"Why does the lesson suggest listening for only one or two rubric parts per listen?", options:[
     {t:"Because nobody can listen for six things at once", ok:true, why:"Focused listening finds more evidence."},
     {t:"Because the other parts don’t matter", why:"All six parts count."},
     {t:"Because a long recording can only be played twice in the Speaking Lab", why:"There is no such limit."},
     {t:"Because the total score is all that counts", why:"The profile matters more than the total."}]},
   {id:"a1u14-q07", lesson:"a1u14-l1", level:3, q:"Marta’s talk sounds the same for any listener. She never says why the topic matters to them, and she never checks understanding. Which part is weakest?", options:[
     {t:"Organization", why:"Order and signposts aren’t the problem described."},
     {t:"Connection with the audience", ok:true, why:"It gives these listeners no reason to care, and there is no check."},
     {t:"Language", why:"The problem isn’t her words."},
     {t:"Body and presence", why:"Nothing here is about the body."}]},
   /* ---- Lesson 2 ---- */
   {id:"a1u14-q08", lesson:"a1u14-l2", level:1, q:"What is a speaking portfolio?", options:[
     {t:"A set of your recordings and notes that shows how your speaking has changed", ok:true, why:"It collects your work over time."},
     {t:"A folder with a copy of the slides from every talk you have ever given, in the order you gave them", why:"Slides are not the focus."},
     {t:"A certificate you get at the end of a course", why:"It is your own collection, not a certificate."},
     {t:"A list of famous speeches you like", why:"It is about your own speaking."}]},
   {id:"a1u14-q09", lesson:"a1u14-l2", level:2, q:"Ruth knows a lot about bees, cares about them, and her listeners are gardeners who want more fruit. Why is this a strong topic area?", options:[
     {t:"Because bees are a popular topic in the news", why:"Popularity isn’t the test."},
     {t:"Because what she knows, what she cares about and what her listeners need overlap", ok:true, why:"That overlap is the sign of a good topic."},
     {t:"Because it is short", why:"Length depends on how she narrows it."},
     {t:"Because nobody could disagree with it", why:"That matters for a persuasive claim, not for choosing an area."}]},
   {id:"a1u14-q10", lesson:"a1u14-l2", level:2, q:"Which topic is narrow enough for a 4 to 5 minute informative talk?", options:[
     {t:"“The history of medicine”", why:"It is far too broad."},
     {t:"“How to read the dosage label on a medicine box”", ok:true, why:"Two or three points with examples can fit."},
     {t:"“Health”", why:"It is far too broad."},
     {t:"“Everything about hospitals and how they have changed in the last hundred years”", why:"It is far too broad."}]},
   {id:"a1u14-q11", lesson:"a1u14-l2", level:1, q:"What two things does a persuasive topic need?", options:[
     {t:"A funny story and a quotation", why:"These may help, but they are not what the topic needs."},
     {t:"A claim reasonable people could disagree with, and an action the listeners can take", ok:true, why:"Without both, there is nothing to persuade about."},
     {t:"A long list of statistics from well-known sources, so that nobody in the room can argue back", why:"Evidence helps, but it isn’t what makes a topic persuasive."},
     {t:"A topic nobody has heard of", why:"Newness isn’t needed."}]},
   {id:"a1u14-q12", lesson:"a1u14-l2", level:3, q:"Kofi plans a persuasive talk for his office: “Smoking is bad for you.” What is the main problem?", options:[
     {t:"It is too short", why:"Length isn’t the problem."},
     {t:"Almost nobody disagrees, and it gives no action the listeners can take", ok:true, why:"A persuasive claim needs real disagreement and an action."},
     {t:"It is too technical", why:"It isn’t technical."},
     {t:"It is a claim of policy that asks far too much of the listeners in a single short talk", why:"It is a statement of fact, not a policy."}]},
   {id:"a1u14-q13", lesson:"a1u14-l2", level:2, q:"Which is a well-written specific purpose for an informative talk?", options:[
     {t:"“Recycling.”", why:"It is a topic, not a purpose."},
     {t:"“To inform my neighbors how to sort recycling into the three new bins”", ok:true, why:"It names the listeners and what they will be able to do."},
     {t:"“To persuade my neighbors to recycle more”", why:"That is persuasive."},
     {t:"“I want to talk about some things about recycling that I find interesting and maybe useful.”", why:"It is vague, with no clear listeners or goal."}]},
   {id:"a1u14-q14", lesson:"a1u14-l2", level:3, q:"Mi-rae wants to use her real upcoming meeting for lesson 6. What should she do with the details?", options:[
     {t:"Type everyone’s real names into the lesson’s notes box", why:"Never enter personal data into a website."},
     {t:"Change names and private details, and keep notes in her own notebook or notes app", ok:true, why:"It gives real practice and keeps her details private."},
     {t:"Share the recording with everyone who was in the real meeting first, so they can check it", why:"That is not needed, and it may not be welcome."},
     {t:"She can’t use a real meeting", why:"The lesson says she can."}]},
   /* ---- Lesson 3 ---- */
   {id:"a1u14-q15", lesson:"a1u14-l3", level:1, q:"What is a time budget?", options:[
     {t:"The money you spend preparing a talk", why:"That is not the meaning here."},
     {t:"A plan that gives each part of a talk a number of seconds", ok:true, why:"It helps the whole talk fit the time."},
     {t:"The time listeners spend asking questions", why:"That is only one part."},
     {t:"A rule that says every talk, whatever its topic, must last exactly five minutes", why:"The budget fits whatever time you have."}]},
   {id:"a1u14-q16", lesson:"a1u14-l3", level:2, q:"In the lesson’s time budget for a 4 to 5 minute informative talk, about how long is the opening?", options:[
     {t:"About 10 seconds", why:"It is too short for attention, purpose and a preview."},
     {t:"About 40 seconds", ok:true, why:"That is enough for an attention line, why it matters and a preview."},
     {t:"About two minutes", why:"That would leave little time for the points."},
     {t:"Half of the whole talk, so that the listeners have plenty of time to settle in", why:"The points need most of the time."}]},
   {id:"a1u14-q17", lesson:"a1u14-l3", level:2, q:"Which parts of the planning card should you write in full?", options:[
     {t:"Every sentence, so nothing is forgotten", why:"A full script makes you read instead of speak."},
     {t:"The first and last sentences", ok:true, why:"Write a strong start and end, and use keywords for the rest."},
     {t:"Only the numbers", why:"Numbers help, but the start and end matter most."},
     {t:"Nothing at all; speak without any notes", why:"A card with keywords helps most speakers."}]},
   {id:"a1u14-q18", lesson:"a1u14-l3", level:3, q:"Gabriel’s rehearsal of a 4 to 5 minute talk took 6 minutes 10 seconds. What should he cut first?", options:[
     {t:"The opening", why:"Listeners need it to know where the talk is going."},
     {t:"A sub-point or a second example in the middle", ok:true, why:"The middle has the most room to cut."},
     {t:"The check of understanding", why:"It is short and important."},
     {t:"The closing and last line", why:"That is what people remember."}]},
   {id:"a1u14-q19", lesson:"a1u14-l3", level:2, q:"Which check of understanding does most to show whether listeners followed?", options:[
     {t:"“Any questions?”", why:"Many listeners stay silent, so you learn little."},
     {t:"“Turn to the person next to you and name the three habits.”", ok:true, why:"Listeners say the points back, so you can hear if they understood."},
     {t:"“Is everyone OK?”", why:"It is too general."},
     {t:"“I hope that was all clear for everyone here, and please tell me later if it wasn’t.”", why:"It is a hope, not a check."}]},
   {id:"a1u14-q20", lesson:"a1u14-l3", level:1, q:"Why does the lesson suggest rehearsing on three different days?", options:[
     {t:"Practice spread over time helps more than one long session", ok:true, why:"Unit 12 described spaced practice."},
     {t:"Because the talk changes every day", why:"That is not the reason."},
     {t:"Because the Speaking Lab allows each learner only one recorded take a day", why:"There is no such limit."},
     {t:"To make the talk longer each day", why:"Length isn’t the aim."}]},
   {id:"a1u14-q21", lesson:"a1u14-l3", level:3, q:"Halima explains how to start composting. Her three points are all claims with no example. What does the lesson suggest?", options:[
     {t:"Add more points", why:"More unsupported points won’t help."},
     {t:"Give each point its own example, number, analogy or story", ok:true, why:"Support makes points clear and memorable."},
     {t:"Speak more slowly", why:"Pace isn’t the problem."},
     {t:"Cut the closing completely to make space for three or four more points", why:"The closing should stay."}]},
   /* ---- Lesson 4 ---- */
   {id:"a1u14-q22", lesson:"a1u14-l4", level:1, q:"Which step of the persuasive talk gives listeners a picture of the future with and without the plan?", options:[
     {t:"Need", why:"Need shows the problem."},
     {t:"Satisfaction", why:"Satisfaction gives the plan."},
     {t:"Visualization", ok:true, why:"It helps listeners see the result."},
     {t:"Attention", why:"Attention opens the talk."}]},
   {id:"a1u14-q23", lesson:"a1u14-l4", level:2, q:"Which evidence is fairest for a talk to your own team?", options:[
     {t:"“Experts agree this is the best way.”", why:"It names no experts, so it can’t be checked."},
     {t:"“Three of the last eight new people left within a year; two said they didn’t know who to ask.”", ok:true, why:"This is specific evidence from the team that listeners can check."},
     {t:"“Everyone knows this is true.”", why:"Popularity isn’t evidence."},
     {t:"“Studies show huge improvements.”", why:"No study is named."}]},
   {id:"a1u14-q24", lesson:"a1u14-l4", level:2, q:"Which phrase is loaded language?", options:[
     {t:"“Some of you may worry about the cost, and that’s a fair worry.”", why:"It is fair and respectful."},
     {t:"“Only lazy people would vote against this.”", ok:true, why:"It insults the other side instead of answering them."},
     {t:"“Here is what the trial cost last year.”", why:"It is neutral evidence."},
     {t:"“I’m asking you to sign the request.”", why:"It is a clear, fair ask."}]},
   {id:"a1u14-q25", lesson:"a1u14-l4", level:3, q:"Petra’s talk ends: “So, yeah, think about it.” What should she change?", options:[
     {t:"Nothing: listeners know what to do", why:"They don’t, because there is no action."},
     {t:"End with one specific step, with where and when, and a written last line", ok:true, why:"A clear action is easier to follow."},
     {t:"Add another reason at the very end, so the listeners have one more thing to think about", why:"New content at the end confuses the close."},
     {t:"End with “You have no choice”", why:"That is pressure."}]},
   {id:"a1u14-q26", lesson:"a1u14-l4", level:1, q:"What are the four moves for answering an objection?", options:[
     {t:"Ignore it, repeat your claim, speak louder, move on", why:"These don’t answer it."},
     {t:"Name it fairly, agree with what is true, answer it, return to your claim", ok:true, why:"These are the four moves from the lesson."},
     {t:"Attack the person, change the topic, joke, end", why:"These are unfair moves."},
     {t:"Apologize, agree completely, drop your claim, thank them", why:"That gives up the claim without checking the evidence."}]},
   {id:"a1u14-q27", lesson:"a1u14-l4", level:2, q:"Where should you slow down most in a persuasive talk?", options:[
     {t:"The need and the action", ok:true, why:"These are the parts listeners must hear."},
     {t:"The first word only", why:"The whole need and action matter."},
     {t:"Nowhere: a fast talk sounds more confident", why:"Rushing hides key points."},
     {t:"The visualization only", why:"It helps, but the need and action matter most."}]},
   {id:"a1u14-q28", lesson:"a1u14-l4", level:3, q:"A speaker says, “If we don’t decide tonight, it will be too late forever,” but the real deadline is next month. What is the problem?", options:[
     {t:"It is false urgency", ok:true, why:"It invents pressure that isn’t real."},
     {t:"It is a fair deadline", why:"The real deadline is next month."},
     {t:"It is a two-sided message", why:"It doesn’t raise the other side."},
     {t:"It is a visualization step", why:"It is pressure, not a picture of the future."}]},
   /* ---- Lesson 5 ---- */
   {id:"a1u14-q29", lesson:"a1u14-l5", level:1, q:"Which question is behavioral?", options:[
     {t:"“Tell me about a time you had to learn something new quickly.”", ok:true, why:"It asks about the past, so it needs a real story."},
     {t:"“What would you do if your manager were away on the day of a big delivery?”", why:"That is situational."},
     {t:"“Why do you want this job?”", why:"That asks about motivation."},
     {t:"“Do you have any questions for us?”", why:"That invites your questions."}]},
   {id:"a1u14-q30", lesson:"a1u14-l5", level:2, q:"In a STAR answer, which part should take most of the time?", options:[
     {t:"The situation", why:"Keep it short."},
     {t:"The task", why:"It is usually one sentence."},
     {t:"The actions, with “I”", ok:true, why:"The interviewer wants to hear what you did."},
     {t:"The result", why:"It is important, but it should be short."}]},
   {id:"a1u14-q31", lesson:"a1u14-l5", level:2, q:"In an answer about a mistake, what should come right after a brief description of what happened?", options:[
     {t:"A clear statement that it was your mistake", ok:true, why:"Owning it builds trust before you explain the fix."},
     {t:"A list of who else was involved", why:"That can sound like blame."},
     {t:"A change of topic", why:"It avoids the question."},
     {t:"A reason why the mistake was easy to make", why:"That can sound like an excuse. Own it first."}]},
   {id:"a1u14-q32", lesson:"a1u14-l5", level:3, q:"Asked “What would you do if two team members argued in front of customers?”, Liang says: “I’m good with people, and I believe in teamwork.” What is missing?", options:[
     {t:"A plan in order: what he would do first, then next, and why", ok:true, why:"A situational question needs steps, not general claims."},
     {t:"A longer list of his personal qualities, such as being patient, friendly and hard-working", why:"More claims won’t answer the question."},
     {t:"A question for the interviewer", why:"That comes later, not at this point."},
     {t:"His salary expectations", why:"The question didn’t ask about pay."}]},
   {id:"a1u14-q33", lesson:"a1u14-l5", level:1, q:"Why does the lesson ask you to record the five answers one after another?", options:[
     {t:"Because in a real interview you can’t stop and practice in between", ok:true, why:"It makes the practice feel real."},
     {t:"Because the Speaking Lab can’t save separate takes for different interview questions", why:"It can: each question has its own task."},
     {t:"So the answers sound the same", why:"Each answer needs its own shape."},
     {t:"To make the recording shorter", why:"It doesn’t change the length."}]},
   {id:"a1u14-q34", lesson:"a1u14-l5", level:2, q:"Which is the most useful question to ask the interviewer at the end?", options:[
     {t:"“Did I get the job?”", why:"They usually can’t say yet."},
     {t:"“What does success look like in this role in the first three months?”", ok:true, why:"It shows interest and helps you decide."},
     {t:"“How many days off do I get?”", why:"It is fair to ask later, but it is not the strongest first question."},
     {t:"“No, I think you’ve covered absolutely everything I could possibly want to know.”", why:"It is a missed chance."}]},
   {id:"a1u14-q35", lesson:"a1u14-l5", level:3, q:"Dina’s review: in answer 2 she said “we” in almost every sentence. Which rubric part does this affect most, and why?", options:[
     {t:"Content: the interviewer can’t hear what she did herself", ok:true, why:"Her own actions are the evidence an interviewer needs."},
     {t:"Body and presence: “we” looks unfriendly", why:"It is about content, not the body."},
     {t:"Organization: “we” breaks the STAR order", why:"The order can still be clear. The problem is that the interviewer can’t hear what she did herself."},
     {t:"Nothing: “we” sounds modest, and modesty is always the best choice in any interview", why:"Modest is fine, but her role must be clear."}]},
   /* ---- Lesson 6 ---- */
   {id:"a1u14-q36", lesson:"a1u14-l6", level:1, q:"What does a meeting chair mainly look after?", options:[
     {t:"The process, so others can focus on the content", ok:true, why:"The chair opens, guides, includes people and closes."},
     {t:"Winning the argument", why:"The chair stays neutral."},
     {t:"Taking all the notes", why:"Another person can take notes."},
     {t:"Talking most of the time, so that the meeting never goes quiet", why:"The chair helps others speak."}]},
   {id:"a1u14-q37", lesson:"a1u14-l6", level:2, q:"Which of these belongs in a one-minute opening?", options:[
     {t:"How the group will decide", ok:true, why:"Saying the decision rule prevents confusion later."},
     {t:"Your own view on the answer", why:"The chair keeps to the process at the start."},
     {t:"A full history of the problem", why:"It is too long for an opening."},
     {t:"Everyone’s job titles", why:"That is rarely needed."}]},
   {id:"a1u14-q38", lesson:"a1u14-l6", level:2, q:"Someone raises an important topic that isn’t on today’s agenda. What is the chair’s best move?", options:[
     {t:"Discuss it now, since it is important and the person clearly cares about it a lot", why:"Then today’s decision may not be made."},
     {t:"Put it on the parking lot and say when it will come back", ok:true, why:"It is kept, and the meeting stays on track."},
     {t:"Tell them it isn’t important", why:"That dismisses a real concern."},
     {t:"Ignore it and hope they forget", why:"The person will feel unheard."}]},
   {id:"a1u14-q39", lesson:"a1u14-l6", level:3, q:"Two members disagree strongly. The chair says: “Let me check I understand you both… Both of you want more people to come. So let’s look at last year’s numbers.” What has the chair done?", options:[
     {t:"Summed up both views fairly and gone back to the criteria", ok:true, why:"Both feel heard, and the decision rests on evidence."},
     {t:"Taken one side", why:"The chair stayed neutral."},
     {t:"Ended the meeting early, so that the two of them can calm down before deciding", why:"The meeting continues."},
     {t:"Avoided the disagreement", why:"The chair named it and moved it forward."}]},
   {id:"a1u14-q40", lesson:"a1u14-l6", level:1, q:"What is a round-robin?", options:[
     {t:"Each person speaks once, in turn, before anyone speaks twice", ok:true, why:"It is a quick way to hear everyone."},
     {t:"A vote with a show of hands, in which the side with the most hands wins", why:"That is voting."},
     {t:"A list of topics for later", why:"That is a parking lot."},
     {t:"A meeting held online", why:"That is an online meeting."}]},
   {id:"a1u14-q41", lesson:"a1u14-l6", level:2, q:"Before closing, the chair asks, “Does anyone have a serious objection?” What should the chair do next?", options:[
     {t:"Wait in silence for a few seconds", ok:true, why:"A short silence gives people a real chance to speak."},
     {t:"Move on at once", why:"People need time to respond."},
     {t:"Answer the question themselves", why:"The question is for the group."},
     {t:"Repeat the question louder", why:"Waiting is enough."}]},
   {id:"a1u14-q42", lesson:"a1u14-l6", level:3, q:"A meeting ends with: “Good, so we’re agreed. Thanks, all!” A week later, nothing has happened. What was missing from the close?", options:[
     {t:"Who does what, and by when", ok:true, why:"Without owners and dates, decisions often stay on paper."},
     {t:"A longer thank-you", why:"Thanks are fine; next steps were missing."},
     {t:"A summary of each person’s view", why:"It is useful earlier, but it doesn’t make anything happen."},
     {t:"Another meeting, booked for the following week to discuss it again", why:"Clear owners and dates may make another meeting unnecessary."}]},
   /* ---- Lesson 7 ---- */
   {id:"a1u14-q43", lesson:"a1u14-l7", level:1, q:"Why is it hard to judge your own talk while you give it?", options:[
     {t:"You know what you meant, so you hear your plan rather than your talk", ok:true, why:"A recording lets you hear it from the outside."},
     {t:"Because nobody can hear their own voice", why:"You can; it just sounds different to you."},
     {t:"Because rubrics only work when you use them for other people’s talks, never your own", why:"They work for your own recordings too."},
     {t:"Because talks are too long to remember", why:"Length isn’t the main reason."}]},
   {id:"a1u14-q44", lesson:"a1u14-l7", level:2, q:"In the three listens for a long recording, what do you do in the first listen?", options:[
     {t:"Listen as a listener, then say the main idea in one sentence", ok:true, why:"First, hear it as the audience did."},
     {t:"Score all six parts", why:"That comes later, a few parts at a time."},
     {t:"Count the fillers", why:"That is part of the delivery listen."},
     {t:"Watch the video with the sound off, to check your body and presence first", why:"That is part of the third listen."}]},
   {id:"a1u14-q45", lesson:"a1u14-l7", level:2, q:"Your partner gives you organization 1; you gave yourself 3. What should you do?", options:[
     {t:"Listen to that part again together, and look for the evidence", ok:true, why:"A whole-level gap is where your self-view may be off."},
     {t:"Average the two scores, write down a 2, and move on to the next part of the rubric", why:"That hides the useful difference."},
     {t:"Ignore your partner", why:"Then you lose the second view."},
     {t:"Change your score to 1 without listening", why:"Check the evidence first."}]},
   {id:"a1u14-q46", lesson:"a1u14-l7", level:1, q:"In SBI feedback, what does the “I” stand for?", options:[
     {t:"The impact on you as a listener", ok:true, why:"SBI stands for situation, behavior and impact."},
     {t:"An idea for the speaker’s next topic", why:"That is not part of SBI."},
     {t:"The speaker’s intention", why:"SBI focuses on what you heard and its effect."},
     {t:"An instruction to the speaker", why:"That is not part of SBI."}]},
   {id:"a1u14-q47", lesson:"a1u14-l7", level:3, q:"Yolanda’s sheet: voice 2 in three of four pieces, always for rushing before numbers; language 3 everywhere; connection 2 in one piece. What should her priority be?", options:[
     {t:"Voice and clarity: slow down and pause before numbers", ok:true, why:"It is low, repeated and specific."},
     {t:"Language, to make it even stronger", why:"It is already strong."},
     {t:"Connection, because it is the newest problem and appeared in her most recent piece", why:"It appeared once; voice is a pattern."},
     {t:"Everything at once", why:"One priority works better."}]},
   {id:"a1u14-q48", lesson:"a1u14-l7", level:2, q:"Which feedback answers “Where to next?”", options:[
     {t:"“Next time, pause after each step of the plan.”", ok:true, why:"It gives one clear change."},
     {t:"“You were working on your pace.”", why:"That is the goal, which tells you where you are going."},
     {t:"“At 2:10, you rushed the plan.”", why:"That is evidence, which tells you how you are going."},
     {t:"“Nice job overall.”", why:"It gives no next step."}]},
   {id:"a1u14-q49", lesson:"a1u14-l7", level:2, q:"Ana rushes her openings. Which of these is an if–then plan for her?", options:[
     {t:"“If I stand up to speak, then I breathe once and say my first line slowly.”", ok:true, why:"It has a situation and an action."},
     {t:"“I want to be calmer.”", why:"It is a wish, with no situation or action."},
     {t:"“Slowness is good.”", why:"It is an opinion, with no situation or action."},
     {t:"“I will try much harder next time, I promise, and I will practice every single day.”", why:"It has no specific action."}]},
   /* ---- Lesson 8 ---- */
   {id:"a1u14-q50", lesson:"a1u14-l8", level:1, q:"What makes a before-and-after comparison fair?", options:[
     {t:"The same task, conditions, rubric and way of listening", ok:true, why:"Then the only change is you."},
     {t:"Two different tasks on the same day", why:"Different tasks can’t be compared fairly."},
     {t:"A better microphone for the second take, so that every word is easier to hear", why:"The microphone, not you, may cause the change."},
     {t:"Listening to the newest take only", why:"You need both takes."}]},
   {id:"a1u14-q51", lesson:"a1u14-l8", level:2, q:"Why does lesson 8 use the same prompt and checklist as Unit 1’s self-introduction?", options:[
     {t:"So the comparison with the first take is fair", ok:true, why:"The same task makes change easy to hear."},
     {t:"Because the track ran out of new prompts", why:"That is not the reason."},
     {t:"To make the task easier", why:"The point is comparison, not ease."},
     {t:"Because the Unit 1 take is deleted from the Lab as soon as this lesson starts", why:"Takes are kept."}]},
   {id:"a1u14-q52", lesson:"a1u14-l8", level:2, q:"Which Speaking Lab takes are kept for each task?", options:[
     {t:"Your first take, your best take and your ten latest takes", ok:true, why:"This means your starting point is always there."},
     {t:"Only the latest take", why:"The first take is kept too."},
     {t:"Every take you have ever made, forever, saved online in an account", why:"Takes stay on the device, and older extras are removed."},
     {t:"None: you must download them", why:"The Lab keeps them in the browser."}]},
   {id:"a1u14-q53", lesson:"a1u14-l8", level:3, q:"In a blind comparison, Tom’s partner picks his Unit 1 take as clearer. What is a sensible next step?", options:[
     {t:"Ask why, check the conditions, and choose one priority to practice", ok:true, why:"The answer is useful evidence, not a verdict."},
     {t:"Stop practicing", why:"One comparison is not the end."},
     {t:"Delete the new take", why:"It shows where to work."},
     {t:"Find a different partner who will probably pick the new take, and ask them instead", why:"That ignores the evidence."}]},
   {id:"a1u14-q54", lesson:"a1u14-l8", level:1, q:"Which change does the lesson say is usually easier to hear after a few months?", options:[
     {t:"A clearer opening and a real last line", ok:true, why:"Structure often changes quickly."},
     {t:"A completely different accent from the one you had when you started", why:"An accent isn’t the goal."},
     {t:"No more rushing when you are nervous", why:"The lesson says a habit like this often takes longer to change."},
     {t:"Faster speech", why:"Faster is not the goal; clear is."}]},
   {id:"a1u14-q55", lesson:"a1u14-l8", level:2, q:"Which goal on a portfolio page is written best?", options:[
     {t:"“Connection: add one check of understanding to every informative talk; my last talk had none.”", ok:true, why:"It names a rubric part, a specific change and evidence."},
     {t:"“Be better.”", why:"It has no part, no change and no evidence."},
     {t:"“Sound like a professional speaker.”", why:"It is vague, and you can’t check it."},
     {t:"“Never make mistakes again.”", why:"That is not realistic or specific."}]},
   {id:"a1u14-q56", lesson:"a1u14-l8", level:3, q:"Ahmed’s first take was 1:05 long with 15 possible fillers; today’s is 1:55 with 5. His checklist went from 2 to 5 points. What is the most accurate summary?", options:[
     {t:"His introduction now covers the whole task, with far fewer fillers", ok:true, why:"The checklist and the Lab numbers both show it."},
     {t:"He only got better because his talk was longer, and length is what the checklist rewards", why:"Length alone doesn’t explain the checklist change."},
     {t:"He has nothing left to work on", why:"There is always a next step."},
     {t:"The numbers can’t be compared", why:"It is the same task, so they can be compared."}]},
   /* ---- Lesson 9 ---- */
   {id:"a1u14-q57", lesson:"a1u14-l9", level:1, q:"Which of these is a feature of purposeful practice?", options:[
     {t:"A specific goal and feedback", ok:true, why:"Both appear in Ericsson and Pool’s description."},
     {t:"Doing the same thing the same way many times", why:"Repetition without a goal or feedback isn’t purposeful."},
     {t:"Practice only when you feel like it", why:"That is not a feature they named."},
     {t:"Never making mistakes", why:"Mistakes are part of practice at the edge of your comfort zone."}]},
   {id:"a1u14-q58", lesson:"a1u14-l9", level:2, q:"What is wrong with the popular “10,000-hour rule”?", options:[
     {t:"The hours needed vary by field, and the kind of practice matters", ok:true, why:"Ericsson and Pool said there is “nothing magical” about the number."},
     {t:"It should be 20,000 hours for everyone, not 10,000, whatever the field", why:"There is no fixed number."},
     {t:"Practice doesn’t matter at all", why:"Practice matters; it just isn’t the whole story."},
     {t:"Nothing: it is exactly right", why:"Research doesn’t support a fixed rule."}]},
   {id:"a1u14-q59", lesson:"a1u14-l9", level:2, q:"Which weekly plan is most likely to keep a speaking skill growing?", options:[
     {t:"Three 15-minute sessions with one goal each, plus one real-life use", ok:true, why:"The sessions are short, spaced and focused, and the skill is used in real life."},
     {t:"Reading about speaking every evening", why:"Reading isn’t speaking."},
     {t:"One four-hour session a month", why:"One long session is not spaced practice."},
     {t:"Watching all your old recordings again every weekend, without a rubric or notes", why:"It has no goal or evidence."}]},
   {id:"a1u14-q60", lesson:"a1u14-l9", level:1, q:"What goes in one line of a practice log?", options:[
     {t:"The date, the task, the rubric part, what you heard and the next step", ok:true, why:"That is enough to guide the next session."},
     {t:"Only the number of minutes you practiced, added up at the end of the week", why:"Time alone tells you little."},
     {t:"Your full transcript", why:"It is too long for a log."},
     {t:"A score out of 100", why:"Evidence is more useful than one number."}]},
   {id:"a1u14-q61", lesson:"a1u14-l9", level:3, q:"Chiara wants to keep practicing but has little time. Which plan fits the lesson best?", options:[
     {t:"Use her priority in real meetings and calls, and add two short Lab sessions a week", ok:true, why:"It combines real use with short, spaced practice."},
     {t:"Wait until she has a completely free weekend, and then practice for most of the day on Saturday", why:"Long, rare sessions are less useful."},
     {t:"Join three clubs at once", why:"It is too much to keep up."},
     {t:"Stop until her next big presentation", why:"Skills grow with regular use."}]},
   {id:"a1u14-q62", lesson:"a1u14-l9", level:2, q:"What should you look for when you visit a speaking club as a guest?", options:[
     {t:"Regular meetings, specific and kind feedback, and a welcome for newcomers", ok:true, why:"These show whether the club will help you."},
     {t:"Only expert speakers", why:"Members don’t need to be experts."},
     {t:"The biggest club in the area, with the most members and the most famous speakers", why:"Size isn’t the test."},
     {t:"Members who praise every talk", why:"Praise alone doesn’t show what to practice. Look for specific, kind feedback."}]},
   {id:"a1u14-q63", lesson:"a1u14-l9", level:3, q:"Nikhil practices his toast by reading it silently ten times on the train. What would make it purposeful practice?", options:[
     {t:"Say it out loud, record it, check one rubric part, and redo the weakest part", ok:true, why:"It has a goal, feedback and correction."},
     {t:"Read it silently twenty times", why:"More of the same isn’t purposeful."},
     {t:"Memorize it word for word, then read it silently again every morning until the day", why:"It still has no feedback or specific goal."},
     {t:"Stop practicing so it sounds natural", why:"Some focused practice helps."}]}
  ]
});
